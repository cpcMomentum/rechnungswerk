import { $ as e, $t as t, A as n, At as r, B as i, Bn as a, Bt as o, C as s, Cn as c, Ct as l, D as u, Dn as d, Dt as f, E as p, En as m, Et as h, F as g, Fn as _, G as v, Gn as y, Gt as b, H as x, Hn as ee, Ht as S, I as C, In as te, It as w, J as T, Jn as ne, Jt as E, K as re, Kn as ie, Kt as D, L as ae, Ln as O, Mn as oe, Mt as se, Nn as ce, Nt as le, O as k, Ot as ue, P as de, Pn as fe, Pt as A, Q as pe, Qn as me, Qt as j, R as he, Rn as M, Rt as N, S as ge, Sn as P, St as _e, T as ve, Tn as ye, Tt as be, U as xe, Un as Se, Ut as Ce, V as we, Vn as Te, Vt as Ee, W as De, Wn as Oe, Wt as ke, X as Ae, Xn as je, Xt as Me, Y as Ne, Yn as Pe, Yt as F, Z as Fe, Zt as I, _ as L, _n as Ie, _t as Le, an as R, ar as z, at as Re, bn as B, bt as ze, c as Be, cn as Ve, ct as He, d as Ue, dn as We, dt as V, en as H, er as Ge, et as Ke, f as qe, fn as U, ft as Je, g as Ye, gn as Xe, gt as W, h as Ze, hn as Qe, ht as $e, in as G, ir as et, it as tt, jn as nt, jt as rt, k as it, kn as at, kt as ot, l as st, ln as ct, lt, m as ut, mn as dt, mt as ft, n as pt, nr as K, nt as mt, on as ht, ot as gt, p as _t, pn as vt, pt as yt, q as bt, qn as q, qt as xt, r as St, rn as J, rr as Ct, rt as wt, sn as Tt, st as Et, t as Dt, tn as Y, tr as X, tt as Ot, u as kt, un as At, ut as jt, v as Mt, vn as Nt, vt as Pt, w as Ft, wn as It, wt as Lt, x as Rt, xn as zt, xt as Bt, yn as Vt, yt as Ht, z as Ut, zn as Wt, zt as Gt } from "./NcSelect-CB2KtVed.chunk.mjs";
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
	let e = Wt(!0), t = e.run(() => q({})), n = [], r = [], i = Oe({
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
	return !n && a() && y(i), i;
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
		if (Xt(i) && Xt(r) && Object.hasOwn(e, n) && !ee(r) && !Te(r)) {
			e[n] = _n(i, r);
			let t = je(e)[n];
			ee(t) && Se(t) && Ge(t);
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
	return !!(ee(e) && e.effect);
}
function Sn(e, t, n, r) {
	let { state: i, actions: a, getters: o } = t, s = n.state.value[e], c;
	function l() {
		return s || 
		/* istanbul ignore if */
		(n.state.value[e] = i ? i() : {}), bn(me(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = Oe(I(() => {
			Jt(n);
			let t = n._s.get(e);
			return o[r].call(t, t);
		})), t), {}));
	}
	return c = Cn(e, l, t, n, r, !0), c;
}
function Cn(e, t, n = {}, r, i, a) {
	let o, s = bn({ actions: {} }, n), c = { deep: !0 }, l, u, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p, m = r.state.value[e];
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
		}) : (_n(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: p
		});
		let i = h = Symbol();
		vt().then(() => {
			h === i && (l = !0);
		}), u = !0, pn(d, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			bn(e, t);
		});
	} : dn;
	function y() {
		o.stop(), d.clear(), f.clear(), r._s.delete(e);
	}
	let b = (t, n = "") => {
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
			pn(f, {
				args: n,
				name: i[gn],
				store: S,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : S, n);
			} catch (e) {
				throw pn(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (pn(a, e), e)).catch((e) => (pn(o, e), Promise.reject(e))) : (pn(a, l), l);
		};
		return i[hn] = !0, i[gn] = n, i;
	}, x = {
		_p: r,
		$id: e,
		$onAction: fn.bind(null, f),
		$patch: g,
		$reset: v,
		$subscribe(t, n = {}) {
			if (d.has(t)) return dn;
			let i = fn(d, t, n.detached, () => a()), a = o.run(() => _(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? u : l) && t({
					storeId: e,
					type: "direct",
					events: p
				}, r);
			}, bn({}, c, n)));
			return i;
		},
		$dispose: y
	}, S = ie(x);
	r._s.set(e, S);
	let C = (r._a && r._a.runWithContext || mn)(() => r._e.run(() => (o = Wt()).run(() => t({ action: b }))));
	for (let t in C) {
		let n = C[t];
		ee(n) && !xn(n) || Te(n) ? a || (m && yn(n) && (ee(n) ? n.value = m[t] : ((n instanceof Set || n instanceof Map) && n.clear(), _n(n, m[t]))), r.state.value[e][t] = n) : typeof n == "function" && (C[t] = b(n, t), s.actions[t] = n);
	}
	return bn(S, C), bn(je(S), C), Object.defineProperty(S, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			g((t) => {
				bn(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: S,
			app: r._a,
			pinia: r,
			options: s
		}));
		bn(S, t);
	}), m && a && n.hydrate && n.hydrate(S.$state, m), l = !0, u = !0, S;
}
function wn(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = ct();
		return n ||= o ? At(Yt, null) : null, n && Jt(n), n = qt, n._s.has(e) || (i ? Cn(e, t, r, n) : Sn(e, r, n)), n._s.get(e);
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
	return Ht(e) ? rr(e, t) : Ht(t) ? rr(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function rr(e, t) {
	return Ht(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function ir(e, t) {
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
	return ne(t);
}
function sr(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function cr(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function lr(e) {
	let t = At(f), n = At(h), r = I(() => {
		let n = X(e.to);
		return t.resolve(n);
	}), i = I(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(er.bind(null, i));
		if (o > -1) return o;
		let s = hr(e[t - 2]);
		return t > 1 && hr(i) === s && a[a.length - 1].path !== s ? a.findIndex(er.bind(null, e[t - 2])) : o;
	}), a = I(() => i.value > -1 && mr(n.params, r.value.params)), o = I(() => i.value > -1 && i.value === n.matched.length - 1 && tr(n.params, r.value.params));
	function s(n = {}) {
		if (pr(n)) {
			n.preventDefault?.();
			let r = t[X(e.replace) ? "replace" : "push"](X(e.to)).catch(be);
			return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
		}
		return Promise.resolve();
	}
	return {
		route: r,
		href: I(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: s
	};
}
function ur(e) {
	return e.length === 1 ? e[0] : e;
}
var dr = /* @__PURE__ */ R({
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
		let n = ie(lr(e)), { options: r } = At(f), i = I(() => ({
			[gr(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[gr(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && ur(t.default(n));
			return e.custom ? r : Ve("a", {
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
		if (Ht(r)) {
			if (!Ht(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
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
		return W({}, JSON.parse(sessionStorage[Sr]));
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
			Ht(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function jr(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Wn(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (Ht(r) ? r.map((e) => e && Un(e)) : [r && Un(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Mr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = Ht(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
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
	if (At(d, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	Vt(a), Ie(a), dt(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Fr(e) {
	Pr(At(l, {}), "leaveGuards", e);
}
function Ir(e) {
	Pr(At(l, {}), "updateGuards", e);
}
function Lr(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(Le(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : sr(e) ? c(Le(2, {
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
			if (_e(s)) {
				let c = Rr(s, t);
				c && a.push(Lr(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = ze(a) ? a.default : a;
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
	let t = At(ue), n = I(() => e.route || t.value), i = At(r, 0), a = I(() => {
		let e = X(i), { matched: t } = n.value, r;
		for (; (r = t[e]) && !r.components;) e++;
		return e;
	}), o = I(() => n.value.matched[a.value]);
	zt(r, I(() => a.value + 1)), zt(l, o), zt(ue, n), zt(h, or(n));
	let s = /* @__PURE__ */ new Set();
	zt(ot, s);
	let c = Pe(), u = ar;
	return _(() => [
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
			if (u !== e && n.value === e) {
				let t = u;
				u = e;
				for (let n of s) n(e, t);
			}
		}
	];
}
var Ur = /*#__PURE__*/ R({
	name: "RouterView",
	inheritAttrs: !1,
	props: Vr,
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = Hr(e), { app: c } = ht().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return Wr(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances[l] = a.value, vt(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = Ve(d, W({}, m, t, {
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
	return At(f);
}
function qr(e) {
	return At(h);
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
		let o = W({}, t.state, Xr(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
		a(e, o, !0), kr(o.position, !0), r.value = e;
	}
	function s(e, n) {
		let o = W({}, i.value, t.state, { forward: e });
		a(o.current, o, !0), kr(o.position), Dr(o.current), a(e, W({}, Xr(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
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
	let i = W({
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
	let n = W({}, ii, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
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
				if (Ht(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
				let l = Ht(c) ? c.join("/") : c;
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
	let r = oi(ni(e.path), n), i = W(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function fi(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = Lt(ui, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = mi(e);
		s.aliasOf = r && r.record;
		let l = Lt(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(mi(W({}, s, {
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
			if (d = di(t, n, l), r ? r.alias.push(d) : (f ||= d, f !== d && f.alias.push(d), i && e.name && !gi(d) && o(e.name)), xi(d) && c(d), s.children) {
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
			if (i = r.get(e.name), !i) throw Le(1, { location: e });
			s = i.record.name;
			let n = pi(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
			a = W({}, n, e.params && pi(e.params, i.keys.map((e) => e.name))), vi(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw Le(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = W({}, t.params, e.params), vi(i, a, t.params), o = i.stringify(a);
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
	return e.reduce((e, t) => W(e, t.meta), {});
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
	let t = e.matcher || fi(e.routes, e), n = e.parseQuery || Ar, r = e.stringifyQuery || jr, i = e.history, a = Nr(), o = Nr(), s = Nr(), c = Pe(ar), l = Pe(0), u = ar;
	Tn && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = $e.bind(null, (e) => "" + e), p = $e.bind(null, (e) => e == null ? e : Kn(e)), m = $e.bind(null, qn);
	function g(e, n) {
		let r, i;
		cr(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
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
	function y() {
		return t.getRoutes().map((e) => e.record);
	}
	function b(e) {
		return !!t.getRecordMatcher(e);
	}
	function x(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? ar : c.value;
			let r = Xn(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return W(r, o, {
				params: m(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = W({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? ar : c.value));
		let o;
		e.path == null ? (o = W({}, e, { params: p(e.params) }), a.params = p(a.params)) : o = W({}, e, { path: Xn(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(m(s.params));
		let f = Zn(r, W({}, e, {
			hash: Hn(u),
			path: s.path
		})), h = i.createHref(f);
		return W({
			fullPath: f,
			hash: u,
			query: r === jr ? Mr(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function ee(e) {
		return typeof e == "string" ? Xn(n, e, c.value.path) : W({}, e);
	}
	function S(e, t) {
		if (u !== e) return Le(8, {
			from: t,
			to: e
		});
	}
	function C(e) {
		return T(e);
	}
	function te(e) {
		return C(W(ee(e), { replace: !0 }));
	}
	function w(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = ee(i) : { path: i }, i.params = {}), W({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function T(e, t) {
		let n = u = x(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = w(n, i);
		if (l) return T(W(ee(l), {
			state: typeof l == "object" ? W({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n;
		d.redirectedFrom = t;
		let f;
		return !o && $n(r, i, n) && (f = Le(16, {
			to: d,
			from: i
		}), fe(i, i)), (f ? Promise.resolve(f) : re(d, i)).catch((e) => Bt(e) ? Bt(e, 2) ? e : de(e) : le(e, d, i)).then((e) => {
			if (e) {
				if (Bt(e, 2)) return T(W({ replace: s }, ee(e.to), {
					state: typeof e.to == "object" ? W({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = D(d, i, !0, s, a);
			return ie(d, i, e), e;
		});
	}
	function ne(e, t) {
		let n = S(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function E(e) {
		let t = me.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function re(e, t) {
		let n, [r, i, s] = Br(e, t);
		n = zr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Lr(r, e, t));
		});
		let c = ne.bind(null, e, t);
		return n.push(c), he(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Lr(r, e, t));
			return n.push(c), he(n);
		}).then(() => {
			n = zr(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Lr(r, e, t));
			});
			return n.push(c), he(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (Ht(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Lr(i, e, t));
				else n.push(Lr(r.beforeEnter, e, t));
			}
			return n.push(c), he(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = zr(s, "beforeRouteEnter", e, t, E), n.push(c), he(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Lr(r, e, t));
			return n.push(c), he(n);
		}).catch((e) => Bt(e, 8) ? e : Promise.reject(e));
	}
	function ie(e, t, n) {
		s.list().forEach((r) => E(() => r(e, t, n)));
	}
	function D(e, t, n, r, a) {
		let o = S(e, t);
		if (o) return o;
		let s = t === ar, l = Tn && (s || !n) && Or(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, fe(e, t, l), de();
	}
	let ae;
	function O() {
		ae ||= i.listen((e, t, n) => {
			if (!j.listening) return;
			let r = x(e), a = w(r, j.currentRoute.value);
			if (a) {
				T(W(a, {
					replace: !0,
					force: !0
				}), r).catch(be);
				return;
			}
			u = r;
			let o = c.value;
			Tn && n.delta && Dr(o.fullPath, n.delta), re(r, o).catch((e) => Bt(e, 12) ? e : Bt(e, 2) ? (T(W(ee(e.to), { force: !0 }), r).then((e) => {
				Bt(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(be), Promise.reject()) : (n.delta && i.go(-n.delta, !1), le(e, r, o))).then((e) => {
				e ||= D(r, o, !1), e && (n.delta && !Bt(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && Bt(e, 20) && i.go(-1, !1)), ie(r, o, e);
			}).catch(be);
		});
	}
	let oe = Nr(), se = Nr(), ce;
	function le(e, t, n) {
		de(e);
		let r = se.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function k() {
		return ce && c.value !== ar ? Promise.resolve() : new Promise((e, t) => {
			oe.add([e, t]);
		});
	}
	function de(e) {
		return ce || (ce = !e, O(), oe.list().forEach(([t, n]) => e ? n(e) : t()), oe.reset()), e;
	}
	function fe(t, n, r) {
		let { scrollBehavior: i } = e;
		return !Tn || !i ? Promise.resolve() : vt().then(() => i(t, n, r || null)).then((e) => t === c.value && e && xr(e)).catch((e) => t === c.value && le(e, t, n));
	}
	let A = (e) => i.go(e), pe, me = /* @__PURE__ */ new Set(), j = {
		currentRoute: c,
		listening: !0,
		addRoute: g,
		removeRoute: _,
		clearRoutes: v,
		hasRoute: b,
		getRoutes: y,
		resolve: x,
		options: e,
		push: C,
		replace: te,
		go: A,
		back: () => A(-1),
		forward: () => A(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: se.add,
		isReady: k,
		install(e) {
			e.vapor || (e.component("RouterLink", dr), e.component("RouterView", Gr)), e.config.globalProperties.$router = j, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => X(c)
			}), Tn && !pe && c.value === ar && (pe = !0, C(i.location).catch((e) => {})), e.provide(f, j), e.provide(h, or(c)), e.provide(ue, c);
			let t = e.unmount;
			me.add(e), e.unmount = function() {
				me.delete(e), me.size < 1 && (u = ar, ae && ae(), ae = null, c.value = ar, pe = !1, ce = !1), t();
			};
		}
	};
	function he(e) {
		return e.reduce((e, t) => e.then(() => E(t)), Promise.resolve());
	}
	return j;
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var Ci = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), wi = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
pe(Et);
var Ti = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Ei = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Di = { class: "vue-skip-actions__container" }, Oi = { class: "vue-skip-actions__headline" }, ki = { class: "vue-skip-actions__buttons" }, Ai = /* @__PURE__ */ Je(/* @__PURE__ */ R({
	__name: "NcContent",
	props: { appName: {} },
	setup(n) {
		let r = n;
		zt(Ci, u), zt(wi, "#content-vue"), zt("appName", I(() => r.appName));
		let i = lt(), a = q(!1), o = q(), s = I(() => o.value === "navigation" ? Ei : Ti);
		Qe(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function l() {
			rt("toggle-navigation", { open: !0 }), vt(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		function u(e) {
			a.value = e, o.value ||= "navigation";
		}
		return (r, u) => (B(), Y("div", {
			id: "content-vue",
			class: K(["content", [`app-${n.appName.toLowerCase()}`, { "content--legacy": X(ft) }]])
		}, [(B(), t(Me, { to: "#skip-actions" }, [j("div", Di, [
			j("div", Oi, z(X(e)("Keyboard navigation help")), 1),
			j("div", ki, [M(G(V, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: E(l, ["prevent"]),
				onFocusin: u[0] ||= (e) => o.value = "navigation",
				onMouseover: u[1] ||= (e) => o.value = "navigation"
			}, {
				default: O(() => [J(z(X(e)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[D, a.value]]), G(V, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: u[2] ||= (e) => o.value = "content",
				onMouseover: u[3] ||= (e) => o.value = "content"
			}, {
				default: O(() => [J(z(X(e)("Skip to main content")), 1)]),
				_: 1
			})]),
			M(G(jt, {
				class: "vue-skip-actions__image",
				svg: s.value,
				size: "auto"
			}, null, 8, ["svg"]), [[D, !X(i)]])
		])])), c(r.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), ji = { name: "NcAppNavigationList" }, Mi = { class: "app-navigation-list" };
function Ni(e, t, n, r, i, a) {
	return B(), Y("ul", Mi, [c(e.$slots, "default", {}, void 0, !0)]);
}
var Pi = /* @__PURE__ */ Je(ji, [["render", Ni], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
pe(mt);
var Fi = { class: "app-navigation-toggle-wrapper" }, Ii = /* @__PURE__ */ Je(/* @__PURE__ */ R({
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
		let n = nt(t, "open"), r = I(() => n.value ? e("Close navigation") : e("Open navigation"));
		return (e, t) => (B(), Y("div", Fi, [G(X(V), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": n.value ? "true" : "false",
			"aria-label": r.value,
			title: r.value,
			variant: "tertiary",
			onClick: t[0] ||= (e) => n.value = !n.value
		}, {
			icon: O(() => [G(jt, {
				path: X(bt),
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
], Ri = { class: "app-navigation__search" }, zi = /* @__PURE__ */ Je(/* @__PURE__ */ R({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let n = e, r, i = At(Ci, () => fe("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = ce("appNavigationContainer"), o = lt(), s = q(!o.value), l = I(() => o.value && s.value);
		te(() => {
			!n.ariaLabel && !n.ariaLabelledby && fe("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), _(o, (e) => {
			s.value = !e, rt("navigation-toggled", { open: s.value });
		}), _(l, () => {
			f();
		}), Nt(() => {
			i(!0), se("toggle-navigation", d), rt("navigation-toggled", { open: s.value }), r = Fe(a.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (o.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: a.value,
				trapStack: Ut(),
				escapeDeactivates: !1
			}), f();
		}), Vt(() => {
			i(!1), le("toggle-navigation", d), r.deactivate();
		});
		function u(e) {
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
		function d({ open: e }) {
			return u(e);
		}
		function f() {
			l.value ? r.activate() : r.deactivate();
		}
		function p() {
			o.value && u(!1);
		}
		return (n, r) => (B(), Y("div", {
			ref: "appNavigationContainer",
			class: K(["app-navigation", {
				"app-navigation--closed": !s.value,
				"app-navigation--legacy": X(ft)
			}])
		}, [j("nav", {
			id: "app-navigation-vue",
			"aria-hidden": s.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !s.value || void 0,
			onKeydown: xt(p, ["esc"])
		}, [
			j("div", Ri, [c(n.$slots, "search", {}, void 0, !0)]),
			j("div", { class: K(["app-navigation__body", { "app-navigation__body--no-list": !n.$slots.list }]) }, [c(n.$slots, "default", {}, void 0, !0)], 2),
			n.$slots.list ? (B(), t(Pi, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: O(() => [c(n.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : H("", !0),
			c(n.$slots, "footer", {}, void 0, !0)
		], 40, Li), G(Ii, {
			open: s.value,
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
function Wi(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Ui, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Hi))], 16, Vi);
}
var Gi = /* @__PURE__ */ Je(Bi, [["render", Wi]]), Ki = {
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
function Xi(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Yi, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Ji))], 16, qi);
}
var Zi = /* @__PURE__ */ Je(Ki, [["render", Xi]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
pe(Ot);
var Qi = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Zi,
		IconClose: ae,
		NcButton: V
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
		return { isLegacy34: ft };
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
}, $i = ["placeholder"];
function ea(e, t, n, r, i, a) {
	let o = It("IconArrowRight"), s = It("NcButton"), c = It("IconClose");
	return B(), Y("div", { class: K(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": r.isLegacy34 }]) }, [j("form", {
		onSubmit: t[1] ||= E((...e) => a.confirm && a.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= xt(E((...e) => a.cancel && a.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= E(() => {}, ["stop", "prevent"])
	}, [
		M(j("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => a.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: n.placeholder
		}, null, 8, $i), [[b, a.valueModel]]),
		G(s, {
			"aria-label": i.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: E(a.confirm, ["stop", "prevent"])
		}, {
			icon: O(() => [G(o, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		G(s, {
			"aria-label": i.labelCancel,
			type: "reset",
			variant: n.primary ? "primary" : "tertiary",
			onClick: E(a.cancel, ["stop", "prevent"])
		}, {
			icon: O(() => [G(c, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}
var ta = /* @__PURE__ */ Je(Qi, [["render", ea], ["__scopeId", "data-v-6926a0b8"]]), na = /* @__PURE__ */ R({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let n = e, r = oe();
		function i() {
			let e = n.vnodes || r.default?.({});
			return Array.isArray(e) ? a(e) : e;
		}
		function a(e) {
			return e.length === 1 ? e[0] : e;
		}
		return (e, n) => (B(), t(m(i)));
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
function sa(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", oa, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, aa))], 16, ia);
}
var ca = /* @__PURE__ */ Je(ra, [["render", sa]]), la = {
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
function pa(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", fa, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, da))], 16, ua);
}
var ma = /* @__PURE__ */ Je(la, [["render", pa]]);
pe(wt);
var ha = {
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: V,
		ChevronDown: he,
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
		return { isLegacy34: ft };
	},
	computed: { labelButton() {
		return this.open ? e("Collapse menu") : e("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
};
function ga(e, n, r, i, a, o) {
	let s = It("ChevronUp"), c = It("ChevronDown"), l = It("NcButton");
	return B(), t(l, {
		class: K(["icon-collapse", {
			"icon-collapse--active": r.active,
			"icon-collapse--open": r.open
		}]),
		"aria-label": o.labelButton,
		variant: r.active && i.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: o.onClick
	}, {
		icon: O(() => [r.open ? (B(), t(s, {
			key: 0,
			size: 20
		})) : (B(), t(c, {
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
var _a = /* @__PURE__ */ Je(ha, [["render", ga], ["__scopeId", "data-v-cfbd3794"]]);
pe(tt, He);
var va = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: u,
		NcActionButton: g,
		NcAppNavigationIconCollapsible: _a,
		NcInputConfirmCancel: ta,
		NcLoadingIcon: p,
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
			default: () => C(),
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
			isMobile: lt(),
			isLegacy34: ft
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
function Ea(e, n, r, i, a, o) {
	let s = It("NcLoadingIcon"), l = It("NcInputConfirmCancel"), u = It("Pencil"), d = It("NcActionButton"), f = It("Undo"), p = It("NcActions"), h = It("NcAppNavigationIconCollapsible");
	return B(), Y("li", {
		id: r.id,
		class: K([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(B(), t(m(o.isRouterLink ? "router-link" : "NcVNodes"), Ct(Tt({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: O(({ href: m, navigate: g, isActive: _ }) => [j("div", { class: K(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && _ || r.active
		}]) }, [
			r.undo ? H("", !0) : (B(), Y("a", {
				key: 0,
				class: "app-navigation-entry-link",
				"aria-current": r.active || r.to && _ ? "page" : void 0,
				"aria-description": r.ariaDescription,
				"aria-expanded": e.$slots.default ? a.opened.toString() : void 0,
				href: r.href || m || "#",
				target: o.isExternal(r.href) ? "_blank" : void 0,
				title: r.title || r.name,
				onBlur: n[1] ||= (...e) => o.handleBlur && o.handleBlur(...e),
				onClick: (e) => o.onClick(e, g, m),
				onFocus: n[2] ||= (...e) => o.handleFocus && o.handleFocus(...e),
				onKeydown: n[3] ||= xt(E((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				j("div", { class: K(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (B(), t(s, { key: 0 })) : c(e.$slots, "icon", { active: r.active || r.to && _ }, void 0, !0, 1)], 2),
				j("span", { class: K(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, z(r.name), 3),
				a.editingActive ? (B(), Y("div", xa, [G(l, {
					ref: "editingInput",
					modelValue: a.editingValue,
					"onUpdate:modelValue": n[0] ||= (e) => a.editingValue = e,
					placeholder: r.editPlaceholder === "" ? r.name : r.editPlaceholder,
					primary: r.to && _ || r.active,
					onCancel: o.cancelEditing,
					onConfirm: o.handleEditingDone
				}, null, 8, [
					"modelValue",
					"placeholder",
					"primary",
					"onCancel",
					"onConfirm"
				])])) : H("", !0)
			], 40, ba)),
			r.undo ? (B(), Y("div", Sa, [j("div", Ca, z(r.name), 1)])) : H("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (B(), Y("div", {
				key: 2,
				class: K(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (B(), Y("div", wa, [c(e.$slots, "counter", {}, void 0, !0)])) : H("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (B(), t(p, {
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
				icon: O(() => [c(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: O(() => [
					r.editable && !a.editingActive ? (B(), t(d, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: O(() => [G(u, { size: 20 })]),
						default: O(() => [J(" " + z(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : H("", !0),
					r.undo ? (B(), t(d, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: O(() => [G(f, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : H("", !0),
					c(e.$slots, "actions", {}, void 0, !0)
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
			])) : H("", !0)], 2)) : H("", !0),
			r.allowCollapse && e.$slots.default ? (B(), t(h, {
				key: 3,
				active: r.to && _ || r.active,
				open: a.opened,
				onClick: E(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : H("", !0),
			c(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (B(), Y("ul", Ta, [c(e.$slots, "default", {}, void 0, !0)])) : H("", !0)], 10, ya);
}
var Da = /* @__PURE__ */ Je(va, [["render", Ea], ["__scopeId", "data-v-b0315290"]]), Oa = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let r = n, i = e, a = at(), o = oe(), s = q([]), c = I(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = I(() => s.value.length), u = q(null), d = q(!1), f = q({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), p = q({
			splitter: null,
			timeoutId: null
		}), h = I(() => ({
			[`splitpanes splitpanes--${i.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": f.value.dragging,
			"splitpanes--ready": d.value
		})), g = () => {
			document.addEventListener("mousemove", b, { passive: !1 }), document.addEventListener("mouseup", x), "ontouchstart" in window && (document.addEventListener("touchmove", b, { passive: !1 }), document.addEventListener("touchend", x));
		}, v = () => {
			document.removeEventListener("mousemove", b, { passive: !1 }), document.removeEventListener("mouseup", x), "ontouchstart" in window && (document.removeEventListener("touchmove", b, { passive: !1 }), document.removeEventListener("touchend", x));
		}, y = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: r } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				f.value.cursorOffset = i.horizontal ? o - r : a - t;
			}
			g(), f.value.mouseDown = !0, f.value.activeSplitter = t, document.documentElement.style.cursor = i.horizontal ? "row-resize" : "col-resize";
		}, b = (e) => {
			f.value.mouseDown && (e.preventDefault(), f.value.dragging || (window.getSelection()?.removeAllRanges(), f.value.dragging = !0), requestAnimationFrame(() => {
				ne(w(e)), N("resize", { event: e }, !0);
			}));
		}, x = (e) => {
			f.value.dragging && (window.getSelection()?.removeAllRanges(), N("resized", { event: e }, !0)), f.value.mouseDown = !1, f.value.activeSplitter = null, setTimeout(() => {
				f.value.dragging = !1, v(), document.documentElement.style.cursor = "";
			}, 100);
		}, ee = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), p.value.splitter === t ? (clearTimeout(p.value.timeoutId), p.value.timeoutId = null, S(e, t), p.value.splitter = null) : (p.value.splitter = t, p.value.timeoutId = setTimeout(() => p.value.splitter = null, 500))), f.value.dragging || N("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, S = (e, t) => {
			if (N("splitter-dblclick", {
				event: e,
				index: t
			}, !0), i.maximizePanes) {
				let n = 0;
				s.value = s.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), s.value[t].size -= n, N("pane-maximize", {
					event: e,
					index: t,
					pane: s.value[t]
				}), N("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, C = (e, t) => {
			if (!i.keyboardStep) return;
			let n = i.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", r = i.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !r) return;
			e.preventDefault(), f.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (i.rtl && !i.horizontal ? -1 : 1), o = ie(t) + s.value[t].size;
			E(Math.min(Math.max(o + a * i.keyboardStep, 0), 100)), N("resize", { event: e }, !0), N("resized", { event: e }, !0), f.value.activeSplitter = null;
		}, te = (e, t) => {
			let n = c.value[t];
			n && N("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, w = (e) => {
			let t = u.value.getBoundingClientRect(), { clientX: n, clientY: r } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (i.horizontal ? 0 : f.value.cursorOffset) - t.left,
				y: r - (i.horizontal ? f.value.cursorOffset : 0) - t.top
			};
		}, T = (e) => {
			e = e[i.horizontal ? "y" : "x"];
			let t = u.value[i.horizontal ? "clientHeight" : "clientWidth"];
			return i.rtl && !i.horizontal && (e = t - e), e * 100 / t;
		}, ne = (e) => {
			E(T(e));
		}, E = (e) => {
			let t = f.value.activeSplitter;
			if (t === null || t >= s.value.length - 1) return;
			let n = {
				prevPanesSize: ie(t),
				nextPanesSize: D(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, r = 0 + (i.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (i.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), r);
			let o = [t, t + 1], c = s.value[o[0]] || null, l = s.value[o[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, d = l !== null && l.max < 100 && e <= 100 - (l.max + D(t + 1));
			if (u || d) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - D(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (i.pushOtherPanes) {
					let t = re(n, e);
					if (!t) return;
					({sums: n, panesToResize: o} = t), c = s.value[o[0]] || null, l = s.value[o[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, re = (e, t) => {
			let n = f.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + s.value[r[0]].min) {
				if (r[0] = ae(n).index, e.prevReachedMinPanes = 0, r[0] < n && s.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, s.value[0].size = s.value[0].min, s.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), s.value[r[1]].size = 100 - e.prevReachedMinPanes - s.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = ie(r[0]);
			}
			return t > 100 - e.nextPanesSize - s.value[r[1]].min && (r[1] = O(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && s.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : D(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, s.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (s.value[r[0]].size = 100 - e.prevPanesSize - D(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, ie = (e) => s.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), D = (e) => s.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), ae = (e) => [...s.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, O = (e) => s.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, se = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, ce = (e, t, n = !1) => {
			let r = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => y(e, r), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => y(e, r)), a.onclick = (e) => ee(e, r + 1), i.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", i.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => C(e, r))), a.ondblclick = (e) => S(e, r + 1), t.parentNode.insertBefore(a, t);
		}, le = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, k = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && le(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && i.firstSplitter ? ce(t, n, !0) : t && ce(t, n), t++);
		}, ue = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, de = !1, fe = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !de && (de = !0, vt(() => {
				k(), pe({ addedPane: s.value[t] }), N("pane-add", { pane: s.value[t] }), de = !1;
			}));
		}, A = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), vt(() => {
				k(), N("pane-remove", { pane: n }), pe({ removedPane: {
					...n,
					index: t
				} });
			});
		}, pe = (e = {}) => {
			!e.addedPane && !e.removedPane ? j() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? he(e) : me(), d.value && N("resized");
		}, me = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && M(t, n, r);
		}, j = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && M(i, t, n);
			}
		}, he = ({ addedPane: e, removedPane: t } = {}) => {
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
		}, N = (e, t = void 0, n = !1) => {
			let a = t?.index ?? f.value.activeSplitter ?? null;
			r(e, {
				...t,
				...a !== null && { index: a },
				...n && a !== null && {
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
		_(() => i.firstSplitter, () => k()), _(() => i.horizontal, (e) => vt(() => {
			r("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), Nt(() => {
			se(), k(), pe(), N("ready"), d.value = !0;
		}), Xe(() => d.value = !1);
		let ge = () => {
			let { class: e, ...t } = a;
			return Ve("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return zt("panes", s), zt("indexedPanes", c), zt("horizontal", I(() => i.horizontal)), zt("requestUpdate", ue), zt("onPaneAdd", fe), zt("onPaneRemove", A), zt("onPaneClick", te), (e, n) => (B(), t(m(ge)));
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
		let t = e, n = At("requestUpdate"), r = At("onPaneAdd"), i = At("horizontal"), a = At("onPaneRemove"), o = At("onPaneClick"), s = ht()?.uid, l = At("indexedPanes"), u = I(() => l.value[s]), d = q(null), f = I(() => {
			let e = isNaN(t.size) || t.size === void 0 ? 0 : parseFloat(t.size);
			return Math.max(Math.min(e, m.value), p.value);
		}), p = I(() => {
			let e = parseFloat(t.minSize);
			return isNaN(e) ? 0 : e;
		}), m = I(() => {
			let e = parseFloat(t.maxSize);
			return isNaN(e) ? 100 : e;
		}), h = I(() => {
			let e = u.value?.size ?? (t.size === void 0 ? void 0 : f.value);
			return e === void 0 ? "" : `${i.value ? "height" : "width"}: ${e}%`;
		});
		return _(() => f.value, (e) => n({
			uid: s,
			size: e
		})), _(() => p.value, (e) => n({
			uid: s,
			min: e
		})), _(() => m.value, (e) => n({
			uid: s,
			max: e
		})), Nt(() => {
			r({
				id: s,
				el: d.value,
				min: p.value,
				max: m.value,
				givenSize: t.size === void 0 ? null : f.value,
				size: f.value
			});
		}), Xe(() => a(s)), (e, t) => (B(), Y("div", {
			ref_key: "paneEl",
			ref: d,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => X(o)(t, e._.uid),
			style: et(h.value)
		}, [c(e.$slots, "default")], 4));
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
	n.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var Ma = ja;
function Na() {
	return X(At("appName", Ma));
}
var Pa = Aa(() => {
	let e = s("core", "apps", []), t = Na();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
pe(gt);
var Fa = /* @__PURE__ */ Je(/* @__PURE__ */ R({
	__name: "NcAppContentDetailsToggle",
	setup(n) {
		let r = lt();
		_(r, i), Nt(() => {
			i(r.value);
		}), Xe(() => {
			r.value && i(!1);
		});
		function i(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && rt("toggle-navigation", { open: !1 }));
		}
		return (n, i) => (B(), t(X(V), {
			"aria-label": X(e)("Go back to the list"),
			class: K(["app-details-toggle", { "app-details-toggle--mobile": X(r) }]),
			title: X(e)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: O(() => [G(X(jt), {
				directional: "",
				path: X(xe)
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
}, za = de("nextcloud").persist().build(), Ba = ge().theming?.name ?? "Nextcloud", Va = /* @__PURE__ */ Je(/* @__PURE__ */ R({
	__name: "NcAppContent",
	props: /* @__PURE__ */ We({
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
	emits: /* @__PURE__ */ We(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: r }) {
		let i = nt(e, "showDetails"), a = r, o = Na(), s = Pa(), l = lt(), u = Ft(), d = ve(() => e.disableSwipe ? void 0 : u.value, { onSwipeEnd(e, t) {
			Math.abs(d.lengthX.value) > 70 && (d.coordsStart.x < 150 && t === "right" ? rt("toggle-navigation", { open: !0 }) : d.coordsStart.x < 450 && t === "left" && rt("toggle-navigation", { open: !1 }));
		} }), f = q(), p = I(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), m = I(() => ({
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
		})), h = I(() => f.value ? 100 - f.value : m.value.details.size), g = I(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(s);
			} else return null;
			return t.add(Ba), [...t.values()].join(" - ");
		});
		_(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), _(() => e.paneConfigKey, y, { immediate: !0 }), Nt(y);
		function v(e) {
			let t = Math.trunc(e.panes[0].size);
			za.setItem(p.value, JSON.stringify(t)), f.value = t, a("resizeList", { size: t }), n.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function y() {
			let e = parseInt(za.getItem(p.value) ?? "", 10);
			!isNaN(e) && e !== f.value && (n.debug("[NcAppContent] pane config", { listPaneSize: e }), f.value = e);
		}
		return (n, r) => (B(), Y("main", {
			id: "app-content-vue",
			class: K(["app-content no-snapper", { "app-content--has-list": !!n.$slots.list }])
		}, [
			e.pageHeading ? (B(), Y("h1", Ia, z(e.pageHeading), 1)) : H("", !0),
			n.$slots.list ? (B(), Y(F, { key: 1 }, [X(l) || e.layout === "no-split" ? (B(), Y("div", {
				key: 0,
				class: K(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": i.value,
					"app-content-wrapper--show-list": !i.value,
					"app-content-wrapper--mobile": X(l)
				}])
			}, [
				i.value ? (B(), t(Fa, {
					key: 0,
					onClick: r[0] ||= E((e) => i.value = !1, ["stop", "prevent"])
				})) : H("", !0),
				M(j("div", La, [c(n.$slots, "list", {}, void 0, !0)], 512), [[D, !i.value]]),
				i.value ? c(n.$slots, "default", {}, void 0, !0, 1) : H("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (B(), Y("div", Ra, [G(X(Oa), {
				horizontal: e.layout === "horizontal-split",
				class: K(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: X(it),
				onResized: v
			}, {
				default: O(() => [G(X(ka), {
					class: "splitpanes__pane-list",
					size: f.value || m.value.list.size,
					minSize: m.value.list.min,
					maxSize: m.value.list.max
				}, {
					default: O(() => [c(n.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), G(X(ka), {
					class: "splitpanes__pane-details",
					size: h.value,
					minSize: m.value.details.min,
					maxSize: m.value.details.max
				}, {
					default: O(() => [c(n.$slots, "default", {}, void 0, !0)]),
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
			])])) : H("", !0)], 64)) : H("", !0),
			n.$slots.list ? H("", !0) : c(n.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Z = (e, t) => {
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
function Ka(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Ga, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, Wa))], 16, Ua);
}
var qa = /*#__PURE__*/ Z(Ha, [["render", Ka]]), Ja = {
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
function Qa(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Za, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Xa))], 16, Ya);
}
var $a = /*#__PURE__*/ Z(Ja, [["render", Qa]]), eo = {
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
function io(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", ro, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, no))], 16, to);
}
var ao = /*#__PURE__*/ Z(eo, [["render", io]]), oo = {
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
function uo(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", lo, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, co))], 16, so);
}
var fo = /*#__PURE__*/ Z(oo, [["render", uo]]), po = {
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
function _o(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", go, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, ho))], 16, mo);
}
var vo = /*#__PURE__*/ Z(po, [["render", _o]]), yo = {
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
function Co(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", So, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, xo))], 16, bo);
}
var wo = /*#__PURE__*/ Z(yo, [["render", Co]]), To = {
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
function ko(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Oo, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Do))], 16, Eo);
}
var Ao = /*#__PURE__*/ Z(To, [["render", ko]]), jo = {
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
function Fo(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Po, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, No))], 16, Mo);
}
var Io = /*#__PURE__*/ Z(jo, [["render", Fo]]), Lo = {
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
function Vo(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Bo, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, zo))], 16, Ro);
}
var Ho = /*#__PURE__*/ Z(Lo, [["render", Vo]]), Uo = {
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
function qo(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Ko, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, Go))], 16, Wo);
}
var Jo = /*#__PURE__*/ Z(Uo, [["render", qo]]), Yo = {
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
function $o(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Qo, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, Zo))], 16, Xo);
}
var es = /*#__PURE__*/ Z(Yo, [["render", $o]]), ts = {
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
function as(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", is, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, rs))], 16, ns);
}
var os = /*#__PURE__*/ Z(ts, [["render", as]]), ss = {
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
function ds(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", us, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, ls))], 16, cs);
}
var fs = /*#__PURE__*/ Z(ss, [["render", ds]]), ps = {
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
function _s(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", gs, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, hs))], 16, ms);
}
var vs = /*#__PURE__*/ Z(ps, [["render", _s]]), ys = {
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
function Cs(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Ss, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, xs))], 16, bs);
}
var ws = /*#__PURE__*/ Z(ys, [["render", Cs]]), Ts = {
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
function ks(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Os, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, Ds))], 16, Es);
}
var As = /*#__PURE__*/ Z(Ts, [["render", ks]]), js = {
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
function Fs(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Ps, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, Ns))], 16, Ms);
}
var Is = /*#__PURE__*/ Z(js, [["render", Fs]]);
// src/api/client.ts
function Ls(e) {
	return N(`/apps/rechnungswerk/api/v1${e}`);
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
		let { data: t } = await L.get(Ls(e));
		return t;
	} catch (e) {
		throw Rs(e);
	}
}
async function Bs(e, t) {
	try {
		let { data: n } = await L.post(Ls(e), t);
		return n;
	} catch (e) {
		throw Rs(e);
	}
}
async function Vs(e, t) {
	try {
		let { data: n } = await L.patch(Ls(e), t);
		return n;
	} catch (e) {
		throw Rs(e);
	}
}
async function Hs(e, t) {
	try {
		let { data: n } = await L.put(Ls(e), t);
		return n;
	} catch (e) {
		throw Rs(e);
	}
}
async function Us(e) {
	try {
		let { data: t } = await L.delete(Ls(e));
		return t;
	} catch (e) {
		throw Rs(e);
	}
}
async function Ws(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await L.post(Ls(e), r, { onUploadProgress: (e) => {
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
	return s("rechnungswerk", "werkplusLinks", {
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
}, ac = { key: 0 }, oc = ["href"], sc = { class: "actions" }, cc = "whatsnew-title", lc = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "WhatsNewDialog",
	setup(e, { expose: n }) {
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
		}, a = q(!1), o = q([]), s = q(!1), c = w("rechnungswerk", "Was ist neu in RechnungsWerk");
		function l(e) {
			return i[e] ?? As;
		}
		Nt(async () => {
			try {
				let e = await Gs();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function u() {
			try {
				let e = await Ks();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		}
		async function d() {
			if (a.value = !1, !s.value) try {
				await qs();
			} catch {}
		}
		return n({ openArchive: u }), (e, n) => a.value ? (B(), t(X(Mt), {
			key: 0,
			labelId: cc,
			onKeydown: n[0] ||= xt((e) => X(Js)(e, d), ["esc"]),
			onClose: d
		}, {
			default: O(() => [j("div", Xs, [
				j("h2", { id: cc }, z(X(c)), 1),
				s.value && o.value.length === 0 ? (B(), Y("p", Zs, z(X(w)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : H("", !0),
				(B(!0), Y(F, null, P(o.value, (e) => (B(), Y("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [j("p", Qs, z(X(w)("rechnungswerk", "Version {version}", { version: e.version })), 1), (B(!0), Y(F, null, P(e.entries, (n, i) => (B(), Y("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [j("div", $s, [(B(), t(m(l(n.icon)), { size: 22 }))]), j("div", ec, [
					j("h3", tc, [J(z(n.title) + " ", 1), n.plus ? (B(), Y("span", nc, "WerkPlus")) : H("", !0)]),
					j("p", rc, z(n.text), 1),
					n.where ? (B(), Y("p", ic, [
						J(z(X(w)("rechnungswerk", "Zu finden unter")) + " ", 1),
						j("b", null, z(n.where), 1),
						n.adminOnly ? (B(), Y("span", ac, z(" " + X(w)("rechnungswerk", "(nur für Administratoren)")), 1)) : H("", !0)
					])) : H("", !0),
					n.plus ? (B(), Y("a", {
						key: 1,
						class: "whatsnew__link",
						href: X(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, z(X(w)("rechnungswerk", "Mehr zu WerkPlus")), 9, oc)) : H("", !0)
				])]))), 128))]))), 128)),
				j("div", sc, [G(X(V), {
					variant: "primary",
					onClick: d
				}, {
					default: O(() => [J(z(s.value ? X(w)("rechnungswerk", "Schließen") : X(w)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : H("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), uc = () => zs("/permission-info"), dc = () => zs("/permissions"), fc = (e) => Hs("/permissions", e), pc = (e) => zs(`/principals/search?query=${encodeURIComponent(e)}`), mc = wn("permissions", () => {
	let e = q(null), t = q(!1);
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
}), hc = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "App",
	setup(e) {
		let n = mc(), r = I(() => n.info?.hasAccess ?? !1), i = I(() => n.info?.isAdmin ?? !1), a = q(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return Nt(() => {
			n.fetch();
		}), (e, s) => {
			let c = It("router-view");
			return B(), t(X(Ai), { appName: "rechnungswerk" }, {
				default: O(() => [X(n).loaded ? r.value ? (B(), Y(F, { key: 2 }, [
					G(X(zi), null, {
						footer: O(() => [
							G(X(Da), {
								name: X(w)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: O(() => [G(Jo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							G(X(Da), {
								name: X(w)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: O(() => [G(wo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							G(X(Da), {
								name: X(w)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: O(() => [G(Io, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (B(), t(X(Da), {
								key: 0,
								name: X(w)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: O(() => [G(Ho, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : H("", !0)
						]),
						default: O(() => [
							G(X(Da), {
								name: X(w)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: O(() => [G(qa, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							G(X(Da), {
								name: X(w)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: O(() => [G($a, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							G(X(Da), {
								name: X(w)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: O(() => [G(ao, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							G(X(Da), {
								name: X(w)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: O(() => [G(fo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							G(X(Da), {
								name: X(w)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: O(() => [G(vo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							G(X(Da), {
								name: X(w)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: O(() => [G(Ao, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					G(X(Va), null, {
						default: O(() => [G(c)]),
						_: 1
					}),
					G(lc, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (B(), t(X(Va), { key: 1 }, {
					default: O(() => [G(X(Rt), {
						name: X(w)("rechnungswerk", "Kein Zugriff"),
						description: X(w)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: O(() => [G(es, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (B(), t(X(Va), { key: 0 }, {
					default: O(() => [G(X(p), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-64349ca9"]]), gc = ["role"], _c = { class: "notecard__content" }, vc = {
	key: 0,
	class: "notecard__heading"
}, yc = { class: "notecard__text" }, bc = {
	key: 0,
	class: "notecard__actions"
}, Q = /* @__PURE__ */ Je(/* @__PURE__ */ R({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, n = oe(), r = I(() => t.showAlert || t.type === "error"), a = I(() => {
			switch (t.type) {
				case "error": return we;
				case "success": return v;
				case "info": return Ne;
				case "neutral": return Ae;
				default: return i;
			}
		});
		return (t, i) => (B(), Y("div", {
			class: K(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": X(yt),
				"notecard--with-actions": n.actions
			}]),
			role: r.value ? "alert" : "note"
		}, [
			c(t.$slots, "icon", {}, () => [G(X(jt), {
				path: a.value,
				class: K(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			j("div", _c, [e.heading ? (B(), Y("p", vc, z(e.heading), 1)) : H("", !0), c(t.$slots, "default", {}, () => [j("p", yc, z(e.text), 1)], !0)]),
			n.actions ? (B(), Y("div", bc, [c(t.$slots, "actions", {}, void 0, !0)])) : H("", !0)
		], 10, gc));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), xc = {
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
}, Sc = ["aria-hidden", "aria-label"], Cc = [
	"fill",
	"width",
	"height"
], wc = { key: 0 };
function Tc(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", wc, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, Cc))], 16, Sc);
}
var Ec = /*#__PURE__*/ Z(xc, [["render", Tc]]), Dc = { class: "info-icon-wrapper" }, Oc = {
	class: "info-popup",
	tabindex: "0"
}, kc = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (B(), Y("span", Dc, [G(X(k), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: O(() => [G(Ec, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: O(() => [j("div", Oc, [c(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), Ac = {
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
}, jc = ["aria-hidden", "aria-label"], Mc = [
	"fill",
	"width",
	"height"
], Nc = { key: 0 };
function Pc(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Nc, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, Mc))], 16, jc);
}
var Fc = /*#__PURE__*/ Z(Ac, [["render", Pc]]), Ic = {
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
}, Lc = ["aria-hidden", "aria-label"], Rc = [
	"fill",
	"width",
	"height"
], zc = { key: 0 };
function Bc(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", zc, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, Rc))], 16, Lc);
}
var Vc = /*#__PURE__*/ Z(Ic, [["render", Bc]]), Hc = {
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
}, Uc = ["aria-hidden", "aria-label"], Wc = [
	"fill",
	"width",
	"height"
], Gc = { key: 0 };
function Kc(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Gc, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, Wc))], 16, Uc);
}
var qc = /*#__PURE__*/ Z(Hc, [["render", Kc]]), Jc = {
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
}, Yc = ["aria-hidden", "aria-label"], Xc = [
	"fill",
	"width",
	"height"
], Zc = { key: 0 };
function Qc(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Zc, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, Xc))], 16, Yc);
}
var $c = /*#__PURE__*/ Z(Jc, [["render", Qc]]), el = {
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
}, tl = ["aria-hidden", "aria-label"], nl = [
	"fill",
	"width",
	"height"
], rl = { key: 0 };
function il(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", rl, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, nl))], 16, tl);
}
var al = /*#__PURE__*/ Z(el, [["render", il]]), ol = {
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
}, sl = ["aria-hidden", "aria-label"], cl = [
	"fill",
	"width",
	"height"
], ll = { key: 0 };
function ul(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", ll, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, cl))], 16, sl);
}
var dl = /*#__PURE__*/ Z(ol, [["render", ul]]), fl = {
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
}, pl = ["aria-hidden", "aria-label"], ml = [
	"fill",
	"width",
	"height"
], hl = { key: 0 };
function gl(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", hl, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, ml))], 16, pl);
}
var _l = /*#__PURE__*/ Z(fl, [["render", gl]]), vl = {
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
}, yl = ["aria-hidden", "aria-label"], bl = [
	"fill",
	"width",
	"height"
], xl = { key: 0 };
function Sl(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", xl, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, bl))], 16, yl);
}
var Cl = /*#__PURE__*/ Z(vl, [["render", Sl]]), wl = {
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
}, Tl = ["aria-hidden", "aria-label"], El = [
	"fill",
	"width",
	"height"
], Dl = { key: 0 };
function Ol(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Dl, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, El))], 16, Tl);
}
var kl = /*#__PURE__*/ Z(wl, [["render", Ol]]), Al = {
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
}, jl = ["aria-hidden", "aria-label"], Ml = [
	"fill",
	"width",
	"height"
], Nl = { key: 0 };
function Pl(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Nl, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, Ml))], 16, jl);
}
var Fl = /*#__PURE__*/ Z(Al, [["render", Pl]]), Il = {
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
}, Ll = ["aria-hidden", "aria-label"], Rl = [
	"fill",
	"width",
	"height"
], zl = { key: 0 };
function Bl(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", zl, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, Rl))], 16, Ll);
}
var Vl = /*#__PURE__*/ Z(Il, [["render", Bl]]), Hl = {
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
}, Ul = ["aria-hidden", "aria-label"], Wl = [
	"fill",
	"width",
	"height"
], Gl = { key: 0 };
function Kl(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Gl, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, Wl))], 16, Ul);
}
var ql = /*#__PURE__*/ Z(Hl, [["render", Kl]]), Jl = {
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
}, Yl = ["aria-hidden", "aria-label"], Xl = [
	"fill",
	"width",
	"height"
], Zl = { key: 0 };
function Ql(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Zl, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, Xl))], 16, Yl);
}
var $l = /*#__PURE__*/ Z(Jl, [["render", Ql]]), eu = () => zs("/invoices"), tu = (e) => zs(`/invoices/${e}`), nu = (e) => Bs("/invoices", { data: e }), ru = (e, t) => Vs(`/invoices/${e}`, { data: t }), iu = (e) => Us(`/invoices/${e}`), au = (e) => Bs(`/invoices/${e}/commit`, {}), ou = (e) => Bs(`/invoices/${e}/cancel`, {}), su = (e) => Bs(`/invoices/${e}/duplicate`, {}), cu = (e, t) => Bs(`/invoices/${e}/pay`, t ? { date: t } : {}), lu = (e) => Bs(`/invoices/${e}/unpay`, {}), uu = (e) => Ls(`/invoices/${e}/pdf`), du = (e) => Ls(`/invoices/${e}/preview`) + "?t=" + Date.now(), fu = (e) => {
	let t = document.createElement("a");
	t.href = uu(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, pu = (e, t) => Bs(`/invoices/${e}/send`, t), mu = (e) => Bs(`/invoices/${e}/datev`, {}), hu = wn("invoice", () => {
	let e = q([]), t = q(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await eu();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => tu(e);
	async function i(e) {
		let t = await nu(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await ru(e, t);
		return await n(), r;
	}
	async function o(t) {
		await iu(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await au(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await ou(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await su(e);
		return await n(), t;
	}
	async function u(e, t) {
		let r = await cu(e, t);
		return await n(), r;
	}
	async function d(e) {
		let t = await lu(e);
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
}), gu = [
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
], _u = {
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
}, vu = [
	1900,
	700,
	0
], yu = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", bu = {
	invoice: "Rechnung",
	quote: "Angebot"
}, xu = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, Su = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, Cu = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot"
}, wu = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, Tu = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], Eu = (e) => Bs("/smtp/test", e), Du = () => zs("/settings"), Ou = (e) => Hs("/settings", { data: e }), ku = (e) => Hs("/settings/logo", { path: e }), Au = () => Us("/settings/logo"), ju = (e) => `${Ls("/settings/logo")}?v=${e}`, Mu = (e) => Hs("/settings/archive-folder", { path: e }), Nu = () => Us("/settings/archive-folder"), Pu = wn("settings", () => {
	let e = q(null), t = q(!1), n = q(!1), r = I(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : vu.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	async function i() {
		t.value = !0;
		try {
			e.value = await Du();
		} finally {
			t.value = !1;
		}
	}
	async function a(t) {
		n.value = !0;
		try {
			return e.value = await Ou(t), e.value;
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
function Fu(e) {
	return e.includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(e) : /^\d*$/.test(e);
}
function Iu(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/[\s  ]+/g, "");
	if (r === "") return null;
	let i = !1;
	if (r.startsWith("-") ? (i = !0, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1)), r === "" || !/^[0-9.,]+$/.test(r)) return null;
	let a = r.indexOf(","), o, s;
	if (a >= 0) {
		if (r.includes(",", a + 1) || (o = r.slice(0, a), s = r.slice(a + 1), s.includes("."))) return null;
	} else o = r, s = "";
	if (!Fu(o) || (o = o.split(".").join(""), o === "" && s === "") || (o === "" && (o = "0"), !/^\d+$/.test(o)) || s !== "" && !/^\d+$/.test(s) || s.length > t || (o = o.replace(/^0+/, ""), o === "" && (o = "0"), o.length > n)) return null;
	s = s.replace(/0+$/, "");
	let c = o + (s === "" ? "" : "." + s);
	return i && c !== "0" ? "-" + c : c;
}
function Lu(e) {
	return e == null || String(e).trim() === "" ? "1" : Iu(e, 3, 9);
}
function Ru(e) {
	return e == null || String(e).trim() === "" ? "0" : Iu(e, 4, 9);
}
function zu(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function Bu(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return zu((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function Vu(e) {
	return e == null ? "" : zu((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function Hu(e) {
	let t = Ru(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function Uu(e) {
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
function Wu(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function Gu(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
function Ku(e) {
	let t = e / 100;
	return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var qu = { class: "rw-view" }, Ju = { class: "rw-view__head" }, Yu = { key: 2 }, Xu = { class: "rw-filterbar" }, Zu = ["onClick"], Qu = { class: "rw-chip__n" }, $u = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, ed = { class: "rw-table-wrap" }, td = { class: "rw-table" }, nd = { class: "rw-th-info" }, rd = { class: "rw-info-popup" }, id = { class: "rw-info-popup__hint" }, ad = { class: "rw-info-popup__group" }, od = { class: "rw-legend__label" }, sd = { class: "rw-legend__item" }, cd = { class: "rw-legend__item" }, ld = { class: "rw-legend__item" }, ud = {
	key: 0,
	class: "rw-info-popup__group"
}, dd = { class: "rw-legend__label" }, fd = { class: "rw-legend__item" }, pd = { class: "rw-legend__item" }, md = { class: "rw-legend__item" }, hd = { class: "rw-legend__item" }, gd = { class: "rw-legend__item" }, _d = { class: "num" }, vd = { class: "rw-col-paid" }, yd = ["onClick"], bd = { class: "rw-status-cell" }, xd = { class: "rw-nowrap" }, Sd = {
	key: 0,
	class: "rw-pill"
}, Cd = { class: "num" }, wd = ["aria-label", "onKeyup"], Td = ["title", "onClick"], Ed = { class: "rw-col-paid" }, Dd = [
	"aria-label",
	"title",
	"onClick"
], Od = { class: "rw-col-actions" }, kd = { class: "rw-actions" }, Ad = 864e5, jd = /* @__PURE__ */ R({
	__name: "InvoicesView",
	setup(e) {
		let n = Kr(), r = hu(), i = Pu(), a = q(""), o = I(() => !!i.settings?.imapHost), s = I(() => r.invoices.some((e) => !!e.datevStatus)), c = I(() => o.value || s.value), l = [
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
		], u = q("all"), d = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", f = I(() => {
			let e = {
				all: r.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of r.invoices) d(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), p = I(() => r.invoices.reduce((e, t) => e + (d(t) ? t.totalCents : 0), 0)), h = I(() => {
			switch (u.value) {
				case "open": return r.invoices.filter(d);
				case "overdue": return r.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return r.invoices.filter((e) => e.paymentStatus === "paid");
				default: return r.invoices;
			}
		});
		function g(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function _(e) {
			let t = g(e);
			t.setHours(0, 0, 0, 0);
			let n = /* @__PURE__ */ new Date();
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / Ad);
		}
		function v(e) {
			return e ? g(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let y = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function x(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? w("rechnungswerk", "bezahlt am {date}", { date: v(e.paidAt) }) : w("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = _(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? w("rechnungswerk", "1 Tag überfällig") : w("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? w("rechnungswerk", "fällig heute") : t === 1 ? w("rechnungswerk", "fällig morgen ({date})", { date: v(e.dueDate) }) : w("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: v(e.dueDate)
			}) : "";
		}
		let ee = (e) => e.paymentStatus === "paid" ? w("rechnungswerk", "Als unbezahlt markieren") : w("rechnungswerk", "Als bezahlt markieren");
		function S(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? w("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: v(e.paidAt) }) : w("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : w("rechnungswerk", "Als bezahlt markieren");
		}
		async function C(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? w("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let te = q(null), T = q("");
		function ne(e) {
			let t = e ? g(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
			return `${t.getFullYear()}-${n}-${r}`;
		}
		function re(e) {
			a.value = "", T.value = ne(e.paidAt), te.value = e.id;
		}
		function ie() {
			te.value = null;
		}
		async function D(e) {
			if (!T.value) ie();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, T.value), te.value = null;
				} catch (e) {
					a.value = e.message ?? w("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let ae = {
			draft: $c,
			committed: es,
			cancelled: al
		}, oe = {
			pending: _l,
			confirmed: dl,
			unknown: Cl,
			failed: al,
			send_failed: kl,
			sending: Cl
		}, se = (e) => ae[e] ?? qa, ce = (e) => e ? oe[e] ?? null : null, le = {
			pending: w("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: w("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: w("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: w("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: w("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: w("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, k = (e) => le[e] ?? "", ue = (e) => w("rechnungswerk", Su[e] ?? e), de = (e) => w("rechnungswerk", Cu[e] ?? e), fe = (e) => e.relatedNumber ? w("rechnungswerk", "{type} zu Rechnung {number}", {
			type: de(e.invoiceType),
			number: e.relatedNumber
		}) : de(e.invoiceType);
		function A(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Nt(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? w("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function pe() {
			n.push({ name: "invoice-new" });
		}
		function me(e) {
			n.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		function he(e) {
			fu(e);
		}
		async function N(e) {
			a.value = "";
			try {
				let t = await r.duplicate(e);
				n.push({
					name: "invoice-detail",
					params: { id: String(t.id) }
				});
			} catch (e) {
				a.value = e.message ?? w("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, n) => {
			let i = ye("tooltip");
			return B(), Y("div", qu, [
				j("div", Ju, [j("h2", null, z(X(w)("rechnungswerk", "Rechnungen")), 1), G(X(V), {
					variant: "primary",
					onClick: pe
				}, {
					icon: O(() => [G(Fc, { size: 20 })]),
					default: O(() => [J(" " + z(X(w)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (B(), t(X(Q), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : H("", !0),
				!X(r).loading && X(r).invoices.length === 0 ? (B(), t(X(Rt), {
					key: 1,
					name: X(w)("rechnungswerk", "Noch keine Rechnungen"),
					description: X(w)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: O(() => [G(qa, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : X(r).invoices.length > 0 ? (B(), Y("div", Yu, [j("div", Xu, [(B(), Y(F, null, P(l, (e) => j("button", {
					key: e.key,
					class: K(["rw-chip", {
						"rw-chip--active": u.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => u.value = e.key
				}, [J(z(X(w)("rechnungswerk", e.label)) + " ", 1), j("span", Qu, z(f.value[e.key]), 1)], 10, Zu)), 64)), p.value > 0 ? (B(), Y("span", $u, [J(z(X(w)("rechnungswerk", "Offen gesamt:")) + " ", 1), j("strong", null, z(X($)(p.value)), 1)])) : H("", !0)]), j("div", ed, [j("table", td, [j("thead", null, [j("tr", null, [
					j("th", null, [j("span", nd, [J(z(X(w)("rechnungswerk", "Status")) + " ", 1), G(kc, null, {
						default: O(() => [j("div", rd, [
							j("p", id, z(X(w)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							j("div", ad, [
								j("span", od, z(X(w)("rechnungswerk", "Rechnung")), 1),
								j("span", sd, [G(es, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), J(" " + z(X(w)("rechnungswerk", "Festgeschrieben")), 1)]),
								j("span", cd, [G($c, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), J(" " + z(X(w)("rechnungswerk", "Entwurf")), 1)]),
								j("span", ld, [G(al, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), J(" " + z(X(w)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (B(), Y("div", ud, [
								j("span", dd, z(X(w)("rechnungswerk", "DATEV-Übergabe")), 1),
								j("span", fd, [G(dl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), J(" " + z(X(w)("rechnungswerk", "bestätigt")), 1)]),
								j("span", pd, [G(_l, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), J(" " + z(X(w)("rechnungswerk", "gesendet")), 1)]),
								j("span", md, [G(Cl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), J(" " + z(X(w)("rechnungswerk", "Antwort prüfen")), 1)]),
								j("span", hd, [G(kl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), J(" " + z(X(w)("rechnungswerk", "nicht gesendet")), 1)]),
								j("span", gd, [G(Cl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), J(" " + z(X(w)("rechnungswerk", "Versand unklar")), 1)])
							])) : H("", !0)
						])]),
						_: 1
					})])]),
					j("th", null, z(X(w)("rechnungswerk", "Nummer")), 1),
					j("th", null, z(X(w)("rechnungswerk", "Empfänger")), 1),
					j("th", null, z(X(w)("rechnungswerk", "Datum")), 1),
					j("th", _d, z(X(w)("rechnungswerk", "Brutto")), 1),
					j("th", vd, z(X(w)("rechnungswerk", "Bezahlt")), 1),
					n[2] ||= j("th", { class: "rw-col-actions" }, null, -1)
				])]), j("tbody", null, [(B(!0), Y(F, null, P(h.value, (e) => (B(), Y("tr", {
					key: e.id,
					class: K(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => me(e.id)
				}, [
					j("td", null, [j("span", bd, [(B(), t(m(se(e.status)), {
						size: 20,
						class: K(["rw-sicon", `rw-sicon--${e.status}`]),
						title: ue(e.status)
					}, null, 8, ["class", "title"])), c.value && e.datevStatus && ce(e.datevStatus) ? (B(), t(m(ce(e.datevStatus)), {
						key: 0,
						size: 18,
						class: K(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: k(e.datevStatus)
					}, null, 8, ["class", "title"])) : H("", !0)])]),
					j("td", xd, [J(z(e.number ?? X(w)("rechnungswerk", "(Entwurf)")) + " ", 1), e.invoiceType === "invoice" ? H("", !0) : M((B(), Y("span", Sd, [J(z(de(e.invoiceType)), 1)])), [[i, fe(e)]])]),
					j("td", null, z(e.recipientName ?? "—"), 1),
					j("td", null, z(A(e.issueDate ?? e.createdAt)), 1),
					j("td", Cd, [j("span", { class: K(y(e)) }, z(X($)(e.totalCents)), 3), te.value === e.id ? (B(), Y("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: n[1] ||= E(() => {}, ["stop"])
					}, [
						M(j("input", {
							"onUpdate:modelValue": n[0] ||= (e) => T.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": X(w)("rechnungswerk", "Zahldatum"),
							onKeyup: [xt((t) => D(e), ["enter"]), xt(ie, ["esc"])]
						}, null, 40, wd), [[b, T.value]]),
						G(X(V), {
							variant: "primary",
							"aria-label": X(w)("rechnungswerk", "Zahldatum speichern"),
							title: X(w)("rechnungswerk", "Zahldatum speichern"),
							onClick: E((t) => D(e), ["stop"])
						}, {
							icon: O(() => [G(ql, { size: 18 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]),
						G(X(V), {
							variant: "tertiary",
							"aria-label": X(w)("rechnungswerk", "Abbrechen"),
							title: X(w)("rechnungswerk", "Abbrechen"),
							onClick: E(ie, ["stop"])
						}, {
							icon: O(() => [G($l, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (B(), Y("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: X(w)("rechnungswerk", "Zahldatum ändern"),
						onClick: E((t) => re(e), ["stop"])
					}, z(x(e)), 9, Td)) : x(e) ? (B(), Y("div", {
						key: 2,
						class: K(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, z(x(e)), 3)) : H("", !0)]),
					j("td", Ed, [e.paymentStatus ? (B(), Y("button", {
						key: 0,
						class: K(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": ee(e),
						title: S(e),
						onClick: E((t) => C(e), ["stop"])
					}, [(B(), t(m(e.paymentStatus === "paid" ? Vl : Fl), { size: 22 }))], 10, Dd)) : H("", !0)]),
					j("td", Od, [j("div", kd, [e.invoiceType === "cancellation" ? H("", !0) : (B(), t(X(V), {
						key: 0,
						variant: "tertiary",
						"aria-label": X(w)("rechnungswerk", "Duplizieren"),
						title: X(w)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: E((t) => N(e.id), ["stop"])
					}, {
						icon: O(() => [G(qc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? H("", !0) : (B(), t(X(V), {
						key: 1,
						variant: "tertiary",
						"aria-label": X(w)("rechnungswerk", "PDF herunterladen"),
						title: X(w)("rechnungswerk", "PDF herunterladen"),
						onClick: E((t) => he(e.id), ["stop"])
					}, {
						icon: O(() => [G(Vc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, yd))), 128))])])])])) : H("", !0)
			]);
		};
	}
}), Md = {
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
}, Nd = ["aria-hidden", "aria-label"], Pd = [
	"fill",
	"width",
	"height"
], Fd = { key: 0 };
function Id(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Fd, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Pd))], 16, Nd);
}
var Ld = /*#__PURE__*/ Z(Md, [["render", Id]]), Rd = {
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
}, zd = ["aria-hidden", "aria-label"], Bd = [
	"fill",
	"width",
	"height"
], Vd = { key: 0 };
function Hd(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Vd, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, Bd))], 16, zd);
}
var Ud = /*#__PURE__*/ Z(Rd, [["render", Hd]]), Wd = {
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
}, Gd = ["aria-hidden", "aria-label"], Kd = [
	"fill",
	"width",
	"height"
], qd = { key: 0 };
function Jd(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", qd, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, Kd))], 16, Gd);
}
var Yd = /*#__PURE__*/ Z(Wd, [["render", Jd]]), Xd = {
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
}, Zd = ["aria-hidden", "aria-label"], Qd = [
	"fill",
	"width",
	"height"
], $d = { key: 0 };
function ef(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", $d, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, Qd))], 16, Zd);
}
var tf = /*#__PURE__*/ Z(Xd, [["render", ef]]), nf = {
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
}, rf = ["aria-hidden", "aria-label"], af = [
	"fill",
	"width",
	"height"
], of = { key: 0 };
function sf(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", of, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, af))], 16, rf);
}
var cf = /*#__PURE__*/ Z(nf, [["render", sf]]), lf = {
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
}, uf = ["aria-hidden", "aria-label"], df = [
	"fill",
	"width",
	"height"
], ff = { key: 0 };
function pf(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", ff, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, df))], 16, uf);
}
var mf = /*#__PURE__*/ Z(lf, [["render", pf]]), hf = (e) => zs(`/contacts/search?q=${encodeURIComponent(e)}`), gf = () => zs("/me"), _f = { class: "contact-picker" }, vf = ["value", "placeholder"], yf = {
	key: 0,
	class: "contact-picker__list"
}, bf = ["onMousedown"], xf = {
	key: 0,
	class: "muted"
}, Sf = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let n = t, r = q([]), i = q(!1), a = null;
		function o(e) {
			n("update:modelValue", e), a && clearTimeout(a), e.trim().length < 2 ? (r.value = [], i.value = !1) : a = setTimeout(async () => {
				try {
					r.value = await hf(e.trim()), i.value = r.value.length > 0;
				} catch {
					r.value = [], i.value = !1;
				}
			}, 300);
		}
		function s(e) {
			n("update:modelValue", e.name), n("select", e), i.value = !1, r.value = [];
		}
		function c() {
			setTimeout(() => {
				i.value = !1;
			}, 150);
		}
		return Xe(() => {
			a && clearTimeout(a);
		}), (t, n) => (B(), Y("div", _f, [j("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: X(w)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: n[0] ||= (e) => o(e.target.value),
			onFocus: n[1] ||= (e) => i.value = r.value.length > 0,
			onBlur: c
		}, null, 40, vf), i.value && r.value.length > 0 ? (B(), Y("ul", yf, [(B(!0), Y(F, null, P(r.value, (e, t) => (B(), Y("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: E((t) => s(e), ["prevent"])
		}, [j("strong", null, z(e.name), 1), e.email ? (B(), Y("span", xf, z(e.email), 1)) : H("", !0)], 40, bf))), 128))])) : H("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), Cf = null, wf = () => (Cf === null && (Cf = zs("/countries").catch((e) => {
	throw Cf = null, e;
})), Cf), Tf = ["disabled", "title"], Ef = ["value"], Df = ["value"], Of = /* @__PURE__ */ R({
	__name: "CountrySelect",
	props: /*@__PURE__*/ We({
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
		let t = nt(e, "modelValue"), n = q([]), r = I(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = I(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return Nt(async () => {
			try {
				n.value = await wf();
			} catch {
				n.value = [];
			}
		}), (a, o) => M((B(), Y("select", {
			"onUpdate:modelValue": o[0] ||= (e) => t.value = e,
			class: K(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [i.value === "" ? H("", !0) : (B(), Y("option", {
			key: 0,
			value: i.value
		}, z(i.value), 9, Ef)), (B(!0), Y(F, null, P(n.value, (e) => (B(), Y("option", {
			key: e.code,
			value: e.code
		}, z(e.label) + " (" + z(e.code) + ")", 9, Df))), 128))], 10, Tf)), [[ke, t.value]]);
	}
}), kf = () => zs("/customers"), Af = (e) => Bs("/customers", { data: e }), jf = (e, t) => Vs(`/customers/${e}`, { data: t }), Mf = (e) => Us(`/customers/${e}`), Nf = wn("customer", () => {
	let e = q([]), t = q(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await kf();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await Af(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await jf(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Mf(t);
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
}), Pf = { class: "customer-picker" }, Ff = ["value", "placeholder"], If = {
	key: 0,
	class: "customer-picker__list"
}, Lf = ["onMousedown"], Rf = { class: "muted" }, zf = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = t, r = Nf(), i = q(""), a = q([]), o = q(!1);
		Nt(() => {
			r.customers.length === 0 && r.fetchAll().catch((e) => console.error("[rechnungswerk] customer picker:", e));
		});
		function s(e) {
			i.value = e;
			let t = e.trim().toLowerCase();
			t === "" ? (a.value = [], o.value = !1) : (a.value = r.customers.filter((e) => `${e.name} ${e.customerNumber} ${e.city ?? ""} ${e.vatId ?? ""}`.toLowerCase().includes(t)).slice(0, 20), o.value = a.value.length > 0);
		}
		function c(e) {
			i.value = "", a.value = [], o.value = !1, n("select", e);
		}
		function l() {
			setTimeout(() => {
				o.value = !1;
			}, 150);
		}
		return (e, t) => (B(), Y("div", Pf, [j("input", {
			value: i.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: X(w)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => s(e.target.value),
			onFocus: t[1] ||= (e) => o.value = a.value.length > 0,
			onBlur: l
		}, null, 40, Ff), o.value && a.value.length > 0 ? (B(), Y("ul", If, [(B(!0), Y(F, null, P(a.value, (e) => (B(), Y("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: E((t) => c(e), ["prevent"])
		}, [j("strong", null, z(e.name), 1), j("span", Rf, z([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, Lf))), 128))])) : H("", !0)]));
	}
}), [["__scopeId", "data-v-4ad9c538"]]), Bf = { class: "product-picker" }, Vf = ["value", "placeholder"], Hf = {
	key: 0,
	class: "product-picker__panel"
}, Uf = { class: "product-picker__head" }, Wf = { class: "product-picker__list" }, Gf = ["onMousedown"], Kf = { class: "muted" }, qf = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(""), a = q([]), o = q(!1), s = null, c = I(() => i.value.trim() === "" ? w("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: n.products.length }) : w("rechnungswerk", "{treffer} Treffer", { treffer: a.value.length }));
		function l(e) {
			return [`${Vu(e.defaultPriceE4)} €`, e.defaultUnitLabel || w("rechnungswerk", _u[e.defaultUnitCode])].filter(Boolean).join(" · ");
		}
		function u(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? n.products : n.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function d(e) {
			i.value = e, a.value = u(e), o.value = a.value.length > 0;
		}
		function f() {
			s !== null && (clearTimeout(s), s = null), a.value = u(i.value), o.value = a.value.length > 0;
		}
		function p(e) {
			i.value = "", a.value = [], o.value = !1, r("select", e);
		}
		function m() {
			s = window.setTimeout(() => {
				o.value = !1, s = null;
			}, 150);
		}
		return (e, t) => (B(), Y("div", Bf, [j("input", {
			value: i.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: X(w)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => d(e.target.value),
			onFocus: f,
			onClick: f,
			onBlur: m
		}, null, 40, Vf), o.value && a.value.length > 0 ? (B(), Y("div", Hf, [j("div", Uf, z(c.value), 1), j("ul", Wf, [(B(!0), Y(F, null, P(a.value, (e) => (B(), Y("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: E((t) => p(e), ["prevent"])
		}, [j("strong", null, z(e.name), 1), j("span", Kf, z(l(e)), 1)], 40, Gf))), 128))])])) : H("", !0)]));
	}
}), [["__scopeId", "data-v-6469714c"]]);
// src/types/editor.ts
function Jf(e = 1900) {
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
function Yf(e, t) {
	return {
		productId: e.id,
		name: e.name,
		description: e.description ?? "",
		quantity: "1",
		unitCode: e.defaultUnitCode,
		unitLabel: e.defaultUnitLabel ?? "",
		priceInput: Vu(e.defaultPriceE4),
		taxRateBp: t ? 0 : e.defaultTaxRateBp
	};
}
function Xf(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: Bu(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: Vu(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function Zf(e, t) {
	let n = Lu(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function Qf(e, t = !1, n = 0) {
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
var $f = { class: "rw-table-wrap" }, ep = { class: "rw-table rw-table--positions" }, tp = {
	key: 0,
	class: "rw-col-actions"
}, np = { class: "num" }, rp = { class: "num" }, ip = { class: "num" }, ap = { class: "rw-sum" }, op = { key: 0 }, sp = { class: "rw-pos-main" }, cp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], lp = { class: "num" }, up = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], dp = ["onUpdate:modelValue", "disabled"], fp = ["value"], pp = { class: "num" }, mp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], hp = { class: "num" }, gp = ["onUpdate:modelValue", "disabled"], _p = ["value"], vp = { class: "rw-sum" }, yp = {
	key: 0,
	class: "num"
}, bp = {
	key: 0,
	class: "rw-pos-desc"
}, xp = ["colspan"], Sp = { class: "rw-sub-row" }, Cp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], wp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Tp = { key: 0 }, Ep = ["colspan"], Dp = {
	key: 1,
	class: "rw-toolbar"
}, Op = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ We({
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
		let n = nt(e, "items"), r = Pu(), i = e, a = I(() => n.value.some((e) => e.taxRateBp === 0)), o = (e) => Zf(e.quantity, Hu(e.priceInput));
		function s(e) {
			let t = Lu(e.quantity);
			t !== null && (e.quantity = zu(t));
		}
		function c(e) {
			Ru(e.priceInput) !== null && (e.priceInput = Vu(Hu(e.priceInput)));
		}
		_(() => i.smallBusiness, (e) => {
			if (e) for (let e of n.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let l = Kr();
		function u() {
			l.push({ name: "products" });
		}
		function d(e) {
			return e.name.trim() === "" && e.description.trim() === "";
		}
		function f() {
			let e = n.value.length - 1;
			return e >= 0 && d(n.value[e]) ? e : -1;
		}
		function p() {
			f() === -1 && n.value.push(Jf(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
		}
		function m(e) {
			let t = Yf(e, i.smallBusiness ?? !1), r = f();
			r === -1 ? n.value.push(t) : n.value.splice(r, 1, t);
		}
		function h(e) {
			n.value.splice(e, 1);
		}
		return (i, l) => (B(), Y("div", null, [
			j("div", $f, [j("table", ep, [
				j("colgroup", null, [
					l[0] ||= j("col", null, null, -1),
					l[1] ||= j("col", { class: "rw-col-qty" }, null, -1),
					l[2] ||= j("col", { class: "rw-col-unit" }, null, -1),
					l[3] ||= j("col", { class: "rw-col-price" }, null, -1),
					l[4] ||= j("col", { class: "rw-col-tax" }, null, -1),
					l[5] ||= j("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? H("", !0) : (B(), Y("col", tp))
				]),
				j("thead", null, [j("tr", null, [
					j("th", null, z(X(w)("rechnungswerk", "Bezeichnung")), 1),
					j("th", np, z(X(w)("rechnungswerk", "Menge")), 1),
					j("th", null, z(X(w)("rechnungswerk", "Einheit")), 1),
					j("th", rp, z(X(w)("rechnungswerk", "Einzelpreis (€)")), 1),
					j("th", ip, z(X(w)("rechnungswerk", "USt")), 1),
					j("th", ap, z(X(w)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? H("", !0) : (B(), Y("th", op))
				])]),
				j("tbody", null, [(B(!0), Y(F, null, P(n.value, (t, n) => (B(), Y(F, { key: n }, [j("tr", sp, [
					j("td", null, [M(j("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: X(w)("rechnungswerk", "Leistung")
					}, null, 8, cp), [[b, t.name]])]),
					j("td", lp, [M(j("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => s(t)
					}, null, 40, up), [[b, t.quantity]])]),
					j("td", null, [M(j("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(B(!0), Y(F, null, P(X(gu), (e) => (B(), Y("option", {
						key: e,
						value: e
					}, z(X(w)("rechnungswerk", X(_u)[e])), 9, fp))), 128))], 8, dp), [[ke, t.unitCode]])]),
					j("td", pp, [M(j("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => c(t)
					}, null, 40, mp), [[b, t.priceInput]])]),
					j("td", hp, [M(j("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(B(!0), Y(F, null, P(X(r).rateOptions(t.taxRateBp), (e) => (B(), Y("option", {
						key: e.rateBp,
						value: e.rateBp
					}, z(e.rateBp === 0 ? X(w)("rechnungswerk", "0 % (Nullsteuersatz)") : X(Wu)(e.rateBp)), 9, _p))), 128))], 8, gp), [[
						ke,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					j("td", vp, z(X($)(o(t))), 1),
					e.readonly ? H("", !0) : (B(), Y("td", yp, [G(X(V), {
						variant: "tertiary",
						"aria-label": X(w)("rechnungswerk", "Position entfernen"),
						onClick: (e) => h(n)
					}, {
						icon: O(() => [G(Ld, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (B(), Y("tr", bp, [j("td", { colspan: e.readonly ? 6 : 7 }, [j("div", Sp, [!e.readonly || t.unitLabel ? M((B(), Y("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: X(w)("rechnungswerk", "eigene Einheit"),
					title: X(w)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, Cp)), [[b, t.unitLabel]]) : H("", !0), !e.readonly || t.description ? M((B(), Y("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: X(w)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, wp)), [[b, t.description]]) : H("", !0)])], 8, xp)])) : H("", !0)], 64))), 128)), n.value.length === 0 ? (B(), Y("tr", Tp, [j("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, z(X(w)("rechnungswerk", "Noch keine Positionen.")), 9, Ep)])) : H("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (B(), t(X(Q), {
				key: 0,
				type: "info",
				text: X(w)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : H("", !0),
			e.readonly ? H("", !0) : (B(), Y("div", Dp, [G(X(V), { onClick: p }, {
				icon: O(() => [G(Fc, { size: 20 })]),
				default: O(() => [J(" " + z(X(w)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (B(), t(qf, {
				key: 0,
				products: e.products,
				onSelect: m
			}, null, 8, ["products"])) : (B(), t(X(V), {
				key: 1,
				variant: "tertiary",
				onClick: u
			}, {
				icon: O(() => [G(fo, { size: 20 })]),
				default: O(() => [J(" " + z(X(w)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), kp = { class: "confirm-dialog" }, Ap = { class: "confirm-dialog__message" }, jp = /*#__PURE__*/ Z(/* @__PURE__ */ R({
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
	setup(e, { emit: n }) {
		let r = n;
		function i(e) {
			e || r("close");
		}
		return (n, r) => (B(), t(X(Ye), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: O(() => [G(X(V), {
				variant: "secondary",
				onClick: r[0] ||= (e) => n.$emit("close")
			}, {
				default: O(() => [J(z(e.cancelLabel || X(w)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), G(X(V), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => n.$emit("confirm")
			}, {
				default: O(() => [J(z(e.confirmLabel || X(w)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: O(() => [j("div", kp, [j("p", Ap, z(e.message), 1), c(n.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), Mp = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], Np = ["height", "width"], Pp = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], Fp = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], Ip = {
	key: 1,
	class: "progress-bar-container"
}, Lp = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], Rp = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, zp = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), Bp = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), Vp = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), Hp = /* @__PURE__ */ Je(/* @__PURE__ */ R({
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
		S((e) => ({
			v737c16c0: e.color,
			v0630ed12: i.value
		}));
		let t = e, n = I(() => Math.max(0, Math.min(100, t.value)) / 100), r = I(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? Bp : Vp : t.size === "medium" ? 1.5 * zp : zp), i = I(() => `${r.value}px`), a = I(() => Math.max(zp, r.value / Bp * zp)), o = I(() => r.value / 2), s = I(() => r.value / 2 - a.value), c = I(() => s.value * 2 * Math.PI);
		return (t, i) => e.type === "circular" ? (B(), Y("span", {
			key: 0,
			class: K(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(B(), Y("svg", {
			height: r.value,
			width: r.value
		}, [j("circle", {
			stroke: "currentColor",
			fill: "transparent",
			"stroke-dasharray": `${n.value * c.value} ${(1 - n.value) * c.value}`,
			"stroke-dashoffset": .25 * c.value,
			"stroke-width": a.value,
			r: s.value,
			cx: o.value,
			cy: o.value
		}, null, 8, Pp), j("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - n.value) * c.value} ${n.value * c.value}`,
			"stroke-dashoffset": (.25 - n.value) * c.value,
			"stroke-width": a.value,
			r: s.value,
			cx: o.value,
			cy: o.value
		}, null, 8, Fp)], 8, Np))], 10, Mp)) : (B(), Y("div", Ip, [j("progress", {
			class: K(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, Lp), e.showValue ? (B(), Y("span", Rp, z(e.value) + "%", 1)) : H("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), Up = {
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
}, Wp = ["aria-hidden", "aria-label"], Gp = [
	"fill",
	"width",
	"height"
], Kp = { key: 0 };
function qp(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Kp, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, Gp))], 16, Wp);
}
var Jp = /*#__PURE__*/ Z(Up, [["render", qp]]);
// src/api/attachments.ts
function Yp(e, t) {
	return e === "quote" ? `/quotes/${t}/attachments` : `/invoices/${t}/attachments`;
}
var Xp = (e, t) => zs(Yp(e, t)), Zp = (e, t, n, r) => Ws(Yp(e, t), n, r), Qp = (e, t, n) => Us(`${Yp(e, t)}?name=${encodeURIComponent(n)}`), $p = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function em(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${$p[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < $p.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(A(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${$p[n]}`;
}
// src/stores/attachmentStore.ts
function tm(e, t) {
	return `${e}:${t}`;
}
function nm(e, t) {
	return e.name.localeCompare(t.name);
}
function rm(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : w("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var im = wn("attachments", () => {
	let e = q({}), t = q(null), n = q({}), r = q({}), i = q({});
	function a(t, n) {
		return e.value[tm(t, n)] ?? [];
	}
	function o(e, t) {
		return r.value[tm(e, t)] ?? "";
	}
	function s(e, t) {
		return i.value[tm(e, t)] === !0;
	}
	function c(e, t) {
		return (n.value[tm(e, t)] ?? []).length > 0;
	}
	function l(e, t) {
		return n.value[tm(e, t)] ?? [];
	}
	async function u(n, a) {
		let o = tm(n, a);
		i.value[o] = !0;
		try {
			let i = await Xp(n, a);
			e.value[o] = [...i.attachments].sort(nm), t.value = i.limits, delete r.value[o];
		} catch (e) {
			r.value[o] = rm(e);
		} finally {
			i.value[o] = !1;
		}
	}
	async function d(i, a, o) {
		let s = tm(i, a);
		for (let c of o) {
			let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
			if (t.value !== null && !t.value.extensions.includes(o)) {
				r.value[s] = w("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
				continue;
			}
			if (t.value !== null && c.size > t.value.maxFileSize) {
				r.value[s] = w("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: em(t.value.maxFileSize) });
				continue;
			}
			n.value[s] = [...n.value[s] ?? [], {
				fileName: c.name,
				progress: 0
			}];
			let l = n.value[s][n.value[s].length - 1];
			try {
				let t = await Zp(i, a, c, (e) => {
					l.progress = e;
				});
				e.value[s] = [...e.value[s] ?? [], t].sort(nm), delete r.value[s];
			} catch (e) {
				let t = e;
				r.value[s] = t.status === 413 ? w("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : rm(e);
			} finally {
				n.value[s] = n.value[s].filter((e) => e !== l);
			}
		}
	}
	async function f(t, n, i) {
		let a = tm(t, n);
		try {
			await Qp(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
		} catch (e) {
			r.value[a] = rm(e);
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
}), am = { class: "attachments" }, om = {
	key: 1,
	class: "attachments__list"
}, sm = { class: "attachments__name" }, cm = { class: "attachments__size" }, lm = {
	key: 2,
	class: "attachments__hint"
}, um = {
	key: 3,
	class: "attachments__pending"
}, dm = { class: "attachments__name" }, fm = {
	key: 5,
	class: "attachments__limits"
}, pm = ["accept"], mm = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {}
	},
	setup(e) {
		let n = e, r = im(), i = q(null), a = I(() => r.attachmentsFor(n.kind, n.documentId)), o = I(() => r.pendingUploadsFor(n.kind, n.documentId)), s = I(() => r.errorsFor(n.kind, n.documentId)), c = I(() => r.isLoading(n.kind, n.documentId)), l = I(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		_(() => n.documentId, () => {
			r.load(n.kind, n.documentId);
		}, { immediate: !0 });
		function u() {
			i.value?.click();
		}
		function d(e) {
			let t = e.target, i = Array.from(t.files ?? []);
			t.value = "", i.length > 0 && r.upload(n.kind, n.documentId, i);
		}
		function f(e) {
			r.remove(n.kind, n.documentId, e);
		}
		return (e, n) => (B(), Y("div", am, [
			c.value ? (B(), t(X(p), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (B(), Y("ul", om, [(B(!0), Y(F, null, P(a.value, (e) => (B(), Y("li", {
				key: e.name,
				class: "attachments__item"
			}, [
				j("span", sm, z(e.name), 1),
				j("span", cm, z(X(em)(e.size)), 1),
				G(X(V), {
					variant: "tertiary",
					"aria-label": X(w)("rechnungswerk", "Anhang {name} entfernen", { name: e.name }),
					onClick: (t) => f(e.name)
				}, {
					icon: O(() => [G(Ld, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"])
			]))), 128))])) : s.value ? H("", !0) : (B(), Y("p", lm, z(X(w)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (B(), Y("div", um, [(B(!0), Y(F, null, P(o.value, (e) => (B(), Y("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [j("span", dm, z(e.fileName), 1), G(X(Hp), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : H("", !0),
			s.value ? (B(), t(X(Q), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : H("", !0),
			X(r).limits === null ? H("", !0) : (B(), Y("p", fm, z(X(w)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: X(r).limits.maxCount,
				total: X(em)(X(r).limits.maxTotalSize),
				size: X(em)(X(r).limits.maxFileSize)
			})), 1)),
			G(X(V), {
				variant: "secondary",
				onClick: u
			}, {
				icon: O(() => [G(Jp, { size: 20 })]),
				default: O(() => [J(" " + z(X(w)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			}),
			j("input", {
				ref_key: "fileInput",
				ref: i,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: l.value,
				onChange: d
			}, null, 40, pm)
		]));
	}
}), [["__scopeId", "data-v-cc2ca6b6"]]), hm = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung"
}, gm = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung"
};
function _m(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? gm[e] : `${hm[e]} ${n}`;
}
function vm(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var ym = { class: "send-modal" }, bm = { class: "send-modal__hint" }, xm = { class: "field" }, Sm = { class: "field" }, Cm = { class: "field" }, wm = {
	key: 0,
	class: "attachments-block"
}, Tm = { class: "attachments-block__label" }, Em = { class: "actions" }, Dm = /*#__PURE__*/ Z(/* @__PURE__ */ R({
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
		let r = e, i = im(), a = I(() => r.kind === "quote"), o = I(() => a.value ? "quote" : "invoice"), s = I(() => r.invoice?.id ?? null), c = I(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = I(() => s.value !== null && i.isUploading(o.value, s.value)), u = I(() => a.value ? w("rechnungswerk", "Angebot an Kunde senden") : w("rechnungswerk", "Rechnung an Kunde senden")), d = I(() => c.value === 1 ? a.value ? w("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : w("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? w("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : w("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? w("rechnungswerk", "Das Angebot wird als PDF angehängt.") : w("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = n, p = q(null), m = ie({
			to: "",
			subject: "",
			body: ""
		}), h = I(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		_(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = _m(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, vt(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (n, r) => e.open ? (B(), t(X(Mt), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= xt((e) => X(Js)(e, () => n.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => n.$emit("close")
		}, {
			default: O(() => [j("div", ym, [
				j("h2", null, z(u.value), 1),
				j("p", bm, z(d.value), 1),
				j("label", xm, [j("span", null, z(X(w)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), M(j("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[b, m.to]])]),
				j("label", Sm, [j("span", null, z(X(w)("rechnungswerk", "Betreff")) + " *", 1), M(j("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[b, m.subject]])]),
				j("label", Cm, [j("span", null, z(X(w)("rechnungswerk", "Nachricht")), 1), M(j("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[b, m.body]])]),
				s.value === null ? H("", !0) : (B(), Y("div", wm, [j("span", Tm, z(X(w)("rechnungswerk", "Anhänge für den Kundenversand")), 1), G(mm, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				j("div", Em, [G(X(V), { onClick: r[3] ||= (e) => n.$emit("close") }, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), G(X(V), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: O(() => [G(Ud, { size: 20 })]),
					default: O(() => [J(" " + z(X(w)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : H("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), Om = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function km(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? Am(e.datevStatusAt ?? null, t) : Om.has(e.datevStatus ?? "");
}
function Am(e, t) {
	let n = e ? Date.parse(e) : NaN;
	return Number.isNaN(n) || t - n > 12e5;
}
// src/api/audit.ts
var jm = (e) => zs(`/audit/documents/${e}`), Mm = (e, t, n) => zs(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function Nm(e) {
	switch (e) {
		case "create": return w("rechnungswerk", "Angelegt");
		case "update": return w("rechnungswerk", "Geändert");
		case "delete": return w("rechnungswerk", "Gelöscht");
		case "commit": return w("rechnungswerk", "Festgeschrieben");
		case "send": return w("rechnungswerk", "Versendet");
		case "pay": return w("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return w("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return w("rechnungswerk", "Storniert");
		case "cancel_document": return w("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return w("rechnungswerk", "Als Kopie angelegt");
		case "revise": return w("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return w("rechnungswerk", "Als angenommen markiert");
		case "reject": return w("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return w("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return w("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return w("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return w("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return w("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return w("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return w("rechnungswerk", "DATEV-Antwort prüfen");
		default: return e;
	}
}
function Pm(e) {
	let t = e.userDisplayName ?? w("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return w("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function Fm(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "quote" ? w("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : w("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function Im(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(A(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var Lm = { class: "rw-audit-trail" }, Rm = {
	key: 1,
	class: "rw-hint"
}, zm = {
	key: 2,
	class: "rw-audit-trail__list"
}, Bm = { class: "rw-audit-trail__time" }, Vm = { class: "rw-audit-trail__action" }, Hm = { class: "rw-muted" }, Um = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "AuditTrail",
	props: {
		documentId: {},
		refreshKey: {}
	},
	setup(e) {
		let n = e, r = q([]), i = q(!1), a = q(""), o = 0;
		async function s() {
			let e = ++o;
			a.value = "";
			try {
				let t = await jm(n.documentId);
				e === o && (r.value = t);
			} catch {
				e === o && (a.value = w("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}
		return _(() => [n.documentId, n.refreshKey], s, { immediate: !0 }), (e, n) => (B(), Y("div", Lm, [a.value ? (B(), t(X(Q), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (B(), Y("p", Rm, z(X(w)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (B(), Y("ul", zm, [(B(!0), Y(F, null, P(r.value, (e) => (B(), Y("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			j("span", Bm, z(X(Im)(e.createdAt)), 1),
			j("span", Vm, z(X(Nm)(e.action)), 1),
			j("span", Hm, z(X(Pm)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-080f49f3"]]), Wm = () => zs("/quotes"), Gm = (e) => zs(`/quotes/${e}`), Km = (e) => Bs("/quotes", { data: e }), qm = (e, t) => Vs(`/quotes/${e}`, { data: t }), Jm = (e) => Us(`/quotes/${e}`), Ym = (e) => Bs(`/quotes/${e}/commit`, {}), Xm = (e) => Bs(`/quotes/${e}/accept`, {}), Zm = (e) => Bs(`/quotes/${e}/reject`, {}), Qm = (e) => Bs(`/quotes/${e}/convert`, {}), $m = (e) => Bs(`/quotes/${e}/revise`, {}), eh = (e) => Ls(`/quotes/${e}/pdf`), th = (e) => Ls(`/quotes/${e}/preview`) + "?t=" + Date.now(), nh = (e) => {
	let t = document.createElement("a");
	t.href = eh(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, rh = (e, t) => Bs(`/quotes/${e}/send`, t), ih = wn("quote", () => {
	let e = q([]), t = q(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Wm();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Gm(e);
	async function i(e) {
		let t = await Km(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await qm(e, t);
		return await n(), r;
	}
	async function o(t) {
		await Jm(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Ym(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Xm(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await Zm(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await Qm(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await $m(e);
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
}), ah = () => zs("/products"), oh = (e) => Bs("/products", { data: e }), sh = (e, t) => Vs(`/products/${e}`, { data: t }), ch = (e) => Us(`/products/${e}`), lh = wn("product", () => {
	let e = q([]), t = q(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await ah();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await oh(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await sh(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await ch(t);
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
}), uh = () => zs("/text-snippets"), dh = (e) => Bs("/text-snippets", { data: e }), fh = (e, t) => Vs(`/text-snippets/${e}`, { data: t }), ph = (e) => Us(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function mh(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var hh = wn("textSnippet", () => {
	let e = q([]), t = q(!1), n = q(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await uh(), n.value = !0;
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
		let n = await dh(t);
		return e.value.push(n), a(n), mh(e.value), n;
	}
	async function s(t, n) {
		let r = await fh(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), mh(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await ph(t);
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
}), gh = () => zs("/me/contact"), _h = (e) => Hs("/me/contact", { data: e }), vh = { class: "rw-view rw-view--narrow" }, yh = { class: "rw-editor-head" }, bh = {
	key: 0,
	class: "rw-status-group"
}, xh = { class: "rw-status-tag" }, Sh = {
	key: 0,
	class: "rw-pill"
}, Ch = {
	key: 1,
	class: "rw-pill"
}, wh = ["title"], Th = { class: "rw-section" }, Eh = { class: "rw-form-row" }, Dh = { class: "rw-field invoice-no" }, Oh = ["value"], kh = { class: "rw-field" }, Ah = ["readonly"], jh = { class: "rw-field" }, Mh = ["readonly"], Nh = { class: "rw-hint" }, Ph = ["open"], Fh = { class: "rw-form-row" }, Ih = { class: "rw-field" }, Lh = ["readonly"], Rh = { class: "rw-field" }, zh = ["readonly"], Bh = {
	key: 0,
	class: "rw-field"
}, Vh = ["readonly", "placeholder"], Hh = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, Uh = { class: "rw-form-row" }, Wh = { class: "rw-field" }, Gh = ["readonly"], Kh = { class: "rw-field" }, qh = ["readonly"], Jh = { class: "rw-section" }, Yh = {
	key: 0,
	class: "rw-form-row"
}, Xh = { class: "rw-field" }, Zh = { class: "rw-hint" }, Qh = { class: "rw-form-row" }, $h = { class: "rw-field" }, eg = ["value"], tg = { class: "rw-field" }, ng = ["readonly"], rg = { class: "rw-form-row" }, ig = { class: "rw-field" }, ag = ["readonly"], og = { class: "rw-hint" }, sg = { class: "rw-form-row" }, cg = { class: "rw-field" }, lg = ["readonly"], ug = { class: "rw-field rw-field--narrow" }, dg = ["readonly"], fg = { class: "rw-field" }, pg = ["readonly"], mg = { class: "rw-field rw-field--country" }, hg = { class: "rw-form-row" }, gg = { class: "rw-field" }, _g = ["readonly"], vg = { class: "rw-field" }, yg = ["readonly"], bg = { class: "rw-field" }, xg = ["readonly"], Sg = { class: "rw-form-row" }, Cg = { class: "rw-field" }, wg = ["readonly"], Tg = { class: "rw-field" }, Eg = ["readonly"], Dg = { class: "rw-section" }, Og = { class: "rw-form-row" }, kg = { class: "rw-field" }, Ag = ["readonly"], jg = { class: "rw-field" }, Mg = ["readonly"], Ng = { class: "rw-field" }, Pg = ["readonly"], Fg = { class: "rw-hint" }, Ig = { class: "rw-section" }, Lg = { class: "rw-section-head" }, Rg = { class: "rw-field" }, zg = ["readonly", "placeholder"], Bg = { class: "rw-section" }, Vg = { class: "rw-section" }, Hg = { class: "rw-form-row" }, Ug = { class: "rw-field" }, Wg = ["disabled"], Gg = { value: "" }, Kg = { value: "reverse_charge" }, qg = { value: "intra_community" }, Jg = { value: "export" }, Yg = { value: "exempt_domestic" }, Xg = {
	key: 0,
	class: "rw-form-row"
}, Zg = { class: "rw-field" }, Qg = ["disabled"], $g = { class: "rw-form-row" }, e_ = { class: "rw-field" }, t_ = ["readonly", "placeholder"], n_ = { class: "rw-totals" }, r_ = { class: "rw-kpi-card" }, i_ = { class: "rw-kpi-row" }, a_ = {
	key: 0,
	class: "rw-kpi-row"
}, o_ = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, s_ = { class: "rw-kpi-row rw-kpi-row--grand" }, c_ = {
	key: 4,
	class: "rw-section"
}, l_ = { class: "rw-form-row" }, u_ = { class: "rw-field payterm-days" }, d_ = ["readonly"], f_ = { class: "rw-field" }, p_ = ["value"], m_ = { class: "rw-field" }, h_ = ["readonly", "placeholder"], g_ = {
	key: 5,
	class: "rw-section"
}, __ = { class: "rw-form-row" }, v_ = { class: "rw-field payterm-days" }, y_ = ["readonly"], b_ = { class: "rw-field rw-checkbox-field" }, x_ = { class: "rw-checkbox-row" }, S_ = ["disabled"], C_ = { class: "rw-hint" }, w_ = { class: "rw-section" }, T_ = { class: "rw-section-head" }, E_ = { class: "rw-field" }, D_ = ["readonly", "placeholder"], O_ = {
	key: 6,
	class: "rw-section"
}, k_ = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], A_ = { class: "rw-hint" }, j_ = { class: "rw-section" }, M_ = {
	key: 1,
	class: "rw-hint"
}, N_ = {
	key: 7,
	class: "rw-section"
}, P_ = { class: "rw-action-bar" }, F_ = ["src", "title"], I_ = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let n = e, r = qr(), i = Kr(), a = hu(), o = ih(), s = lh(), c = Pu(), l = hh(), d = I(() => typeof r.name == "string" && r.name.startsWith("quote")), f = I(() => d.value ? o : a), p = I(() => d.value ? "quote" : "invoice"), h = I(() => l.forSlot(p.value, "opening")), v = I(() => l.forSlot(p.value, "closing"));
		function y(e) {
			A.greeting = e.content ?? "";
		}
		function x(e) {
			A.extraText = e.content ?? "";
		}
		let ee = I(() => d.value ? "quotes" : "invoices"), S = I(() => d.value ? "quote-detail" : "invoice-detail"), C = q(null), te = q(0);
		_(C, () => {
			te.value++;
		});
		let T = q([Jf()]), ne = q([]), E = q(""), re = q(""), D = q(!1), ae = q(!1), oe = q(!1), se = q(!1), ce = q(!1), le = q(""), k = q(null), ue = q(!1), de = null, fe = () => ({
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
		}), A = ie(fe()), pe = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], me = I(() => (c.settings?.smallBusiness ?? !1) || pe.includes(A.specialTaxCase));
		_(() => A.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && A.taxExemptionReason.trim() === "") {
				let e = (c.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (A.taxExemptionReason = e);
			}
		});
		let he = I(() => {
			let e = Number.parseInt(String(A.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (C.value?.dueDate) return t(C.value.dueDate).toLocaleDateString();
			let n = C.value?.issueDate ? t(C.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), N = I(() => C.value !== null && C.value.status !== "draft"), ge = {
			draft: $c,
			committed: es,
			cancelled: al
		}, _e = {
			pending: _l,
			confirmed: dl,
			unknown: Cl,
			failed: al,
			send_failed: kl,
			sending: Cl
		}, ve = (e) => ge[e] ?? $c, be = (e) => _e[e] ?? Cl, xe = I(() => C.value ? d.value && C.value.quoteStatus ? w("rechnungswerk", wu[C.value.quoteStatus] ?? C.value.status) : w("rechnungswerk", Su[C.value.status]) : ""), Se = I(() => C.value ? w("rechnungswerk", Cu[C.value.invoiceType]) : ""), we = I(() => {
			let e = {
				pending: w("rechnungswerk", "DATEV: gesendet"),
				confirmed: w("rechnungswerk", "DATEV: bestätigt"),
				failed: w("rechnungswerk", "DATEV: abgelehnt"),
				unknown: w("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: w("rechnungswerk", "DATEV: nicht gesendet"),
				sending: w("rechnungswerk", "DATEV: Versand unklar")
			}, t = C.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), Te = q(Date.now()), Ee = window.setInterval(() => {
			Te.value = Date.now();
		}, 3e4), De = I(() => C.value ? km({
			status: C.value.status,
			invoiceType: C.value.invoiceType,
			datevStatus: C.value.datevStatus,
			datevStatusAt: C.value.datevStatusAt,
			hasUploadMail: !!(c.settings?.datevUploadMail ?? "").trim()
		}, Te.value) : !1), Oe = I(() => C.value ? C.value.relatedNumber ? w("rechnungswerk", "{type} zu Rechnung {number}", {
			type: Se.value,
			number: C.value.relatedNumber
		}) : Se.value : ""), Ae = I(() => {
			let e = c.settings;
			return !d.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), je = I(() => {
			if (d.value) return w("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = w("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = c.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + w("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), Me = I(() => {
			let e = (C.value?.greeting ?? l.defaultContent(p.value, "opening")).trim(), t = (C.value?.extraText ?? l.defaultContent(p.value, "closing")).trim(), n = vm(d.value);
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), Ne = I(() => C.value ? C.value.number ?? w("rechnungswerk", "Entwurf") : d.value ? w("rechnungswerk", "Neues Angebot") : w("rechnungswerk", "Neue Rechnung")), Pe = I(() => {
			if (A.roundingAdjustmentCents === "") return 0;
			let e = Number(A.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Fe = I(() => Math.abs(Pe.value) > 99), L = I(() => Qf(T.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: Zf(e.quantity, Hu(e.priceInput))
		})), me.value, Pe.value)), Ie = I(() => L.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), Le = 0;
		Nt(async () => {
			let e = ++Le;
			try {
				if (await Promise.all([
					s.fetchAll(),
					c.fetch(),
					l.ensureLoaded()
				]), e !== Le) return;
				n.id ? await ze(Number(n.id), e) : await Re(e);
			} catch (e) {
				bt(e, w("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), _(() => [r.name, n.id], async ([, e]) => {
			let t = ++Le;
			try {
				if (!e) R(), await Re(t);
				else {
					let n = C.value !== null && C.value.invoiceType === "quote" !== d.value;
					(C.value?.id !== Number(e) || n) && (R(), await ze(Number(e), t));
				}
			} catch (e) {
				bt(e, w("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function R() {
			C.value = null, T.value = [Jf()], ne.value = [], E.value = "", re.value = "", se.value = !1, ce.value = !1, le.value = "", k.value = null, ue.value = !1, Object.assign(A, fe()), de = null;
		}
		async function Re(e = Le) {
			let t = c.settings;
			A.greeting = l.defaultContent(p.value, "opening"), A.extraText = l.defaultContent(p.value, "closing"), A.paymentTermDays = d.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = {
				person: "",
				phone: "",
				email: ""
			};
			try {
				n = await gh();
			} catch {}
			e === Le && (A.sellerContactPerson = n.person || (t?.contactPerson ?? ""), A.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), A.sellerContactEmail = n.email || (t?.contactEmail ?? ""), Ke());
		}
		async function ze(e, t = Le) {
			let n = await f.value.get(e);
			t === Le && (C.value = n, A.customerId = n.customerId ?? null, A.recipientName = n.recipientName ?? "", A.recipientEmail = n.recipientEmail ?? "", A.recipientAddressAddition = n.recipientAddressAddition ?? "", A.recipientAddress = n.recipientAddress ?? "", A.recipientPostalCode = n.recipientPostalCode ?? "", A.recipientCity = n.recipientCity ?? "", A.recipientCountry = n.recipientCountry ?? "DE", A.recipientVatId = n.recipientVatId ?? "", A.supplierNumber = n.supplierNumber ?? "", A.recipientCustomerNumber = n.recipientCustomerNumber ?? "", A.recipientContactId = n.recipientContactId ?? "", A.recipientContactPerson = n.recipientContactPerson ?? "", A.recipientPhone = n.recipientPhone ?? "", A.sellerContactPerson = n.sellerContactPerson ?? "", A.sellerContactPhone = n.sellerContactPhone ?? "", A.sellerContactEmail = n.sellerContactEmail ?? "", A.performancePeriodStart = n.performancePeriodStart ?? n.performanceDate ?? "", A.performancePeriodEnd = n.performancePeriodEnd ?? "", A.referenceNumber = n.referenceNumber ?? "", A.orderNumber = n.orderNumber ?? "", A.buyerReference = n.buyerReference ?? "", A.contractNumber = n.contractNumber ?? "", A.projectReference = n.projectReference ?? "", ue.value = [
				A.referenceNumber,
				A.orderNumber,
				d.value ? "" : A.buyerReference,
				A.contractNumber,
				A.projectReference
			].some((e) => e.trim() !== ""), ne.value = [...n.notes ?? []], A.specialTaxCase = n.specialTaxCase ?? "", A.taxExemptionReason = n.taxExemptionReason ?? "", A.greeting = n.greeting ?? "", A.extraText = n.extraText ?? "", A.paymentTermDays = n.paymentTermDays ?? "", A.roundingAdjustmentCents = n.roundingAdjustmentCents ? (n.roundingAdjustmentCents / 100).toFixed(2) : "", A.discountTerms = n.discountTerms ?? "", A.validUntil = n.validUntil ?? "", A.offerFreeform = n.offerFreeform ?? !1, T.value = n.items.length > 0 ? n.items.map(Xf) : [Jf()], Ke());
		}
		function Be() {
			ne.value.push("");
		}
		function Ve(e) {
			ne.value.splice(e, 1);
		}
		function He(e) {
			A.customerId = e.id, A.recipientName = e.name, A.recipientContactId = "", A.recipientEmail = e.email ?? "", A.recipientAddressAddition = e.addressAddition ?? "", A.recipientAddress = e.address ?? "", A.recipientPostalCode = e.postalCode ?? "", A.recipientCity = e.city ?? "", A.recipientCountry = e.country ?? "DE", A.recipientVatId = e.vatId ?? "", A.supplierNumber = e.supplierNumber ?? "", A.recipientCustomerNumber = e.customerNumber ?? "", A.recipientContactPerson = e.contactPerson ?? "", A.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (A.paymentTermDays = e.defaultPaymentTermDays);
		}
		function Ue(e) {
			A.customerId = null, A.recipientName = e.name, A.recipientEmail = e.email, e.phone && (A.recipientPhone = e.phone), A.recipientAddressAddition = "", A.supplierNumber = "", A.recipientCustomerNumber = "", A.recipientAddress = e.address, A.recipientPostalCode = e.postalCode, A.recipientCity = e.city, e.country && (A.recipientCountry = e.country);
		}
		function We() {
			let e = A.performancePeriodStart, t = A.performancePeriodEnd, n = e && t ? {
				performanceDate: "",
				performancePeriodStart: e,
				performancePeriodEnd: t
			} : {
				performanceDate: e || t || "",
				performancePeriodStart: "",
				performancePeriodEnd: ""
			}, r = {
				...A,
				...n,
				paymentTermDays: A.paymentTermDays === "" ? null : Number(A.paymentTermDays),
				roundingAdjustmentCents: Pe.value,
				notes: ne.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: T.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return d.value ? (r.validUntil = A.validUntil === "" ? null : A.validUntil, r.offerFreeform = A.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let Ge = null;
		function Ke(e = JSON.stringify(We())) {
			de = e;
		}
		function qe() {
			return !N.value && de !== null && JSON.stringify(We()) !== de;
		}
		function U(e) {
			return !qe() || (Ge = e.fullPath, k.value = "leave", !1);
		}
		function Je(e) {
			k.value = null;
			let t = Ge;
			Ge = null, e && t !== null && (de = null, i.push(t));
		}
		Fr(U), Ir(U);
		function Xe(e) {
			qe() && e.preventDefault();
		}
		Nt(() => window.addEventListener("beforeunload", Xe)), Vt(() => {
			window.removeEventListener("beforeunload", Xe), window.clearInterval(Ee);
		});
		async function W() {
			E.value = "", D.value = !0;
			try {
				let e = We(), t = !C.value, n = C.value ? await f.value.update(C.value.id, e) : await f.value.create(e);
				return C.value = n, Ke(JSON.stringify(e)), t && i.replace({
					name: S.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return bt(e, w("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				D.value = !1;
			}
		}
		async function Qe() {
			let e = await W();
			e && (le.value = d.value ? th(e.id) : du(e.id), ce.value = !0);
		}
		function $e(e) {
			e || (ce.value = !1, le.value = "");
		}
		function et() {
			k.value = "finalize";
		}
		function tt() {
			k.value = "delete";
		}
		function nt() {
			k.value = "cancel";
		}
		function rt() {
			k.value = "convert";
		}
		function it() {
			k.value = "revise";
		}
		let at = I(() => d.value && C.value?.status === "committed" && !["converted", "superseded"].includes(C.value?.quoteStatus ?? "")), ot = I(() => d.value && C.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(C.value?.quoteStatus ?? "")), st = I(() => d.value && C.value?.status === "committed" && ["open", "expired"].includes(C.value?.quoteStatus ?? ""));
		function ct() {
			C.value && (d.value ? nh(C.value.id) : fu(C.value.id));
		}
		async function lt() {
			k.value = null;
			let e = await W();
			if (e) {
				D.value = !0;
				try {
					let t = await f.value.commit(e.id);
					if (C.value = t, re.value = "", d.value) re.value = w("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? re.value = w("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (E.value = w("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					bt(e, w("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function dt() {
			if (C.value) {
				D.value = !0, E.value = "";
				try {
					C.value = await o.accept(C.value.id), re.value = w("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					bt(e, w("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function ft() {
			if (C.value) {
				D.value = !0, E.value = "";
				try {
					C.value = await o.reject(C.value.id), re.value = w("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					bt(e, w("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function pt() {
			if (k.value = null, C.value) {
				D.value = !0, E.value = "";
				try {
					let e = await o.convert(C.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					bt(e, w("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function mt() {
			if (k.value = null, C.value) {
				D.value = !0, E.value = "";
				try {
					let e = await o.revise(C.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					bt(e, w("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function ht(e) {
			if (C.value) {
				ae.value = !0, E.value = "";
				try {
					let t = d.value ? await rh(C.value.id, e) : await pu(C.value.id, e);
					te.value++, se.value = !1, re.value = sendNotice(d.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					bt(e, w("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ae.value = !1;
				}
			}
		}
		async function gt() {
			if (k.value = null, !C.value) yt();
			else {
				D.value = !0;
				try {
					await f.value.remove(C.value.id), de = null, yt();
				} catch (e) {
					bt(e, w("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function _t() {
			if (k.value = null, C.value) {
				D.value = !0;
				try {
					let e = await a.cancel(C.value.id), t = e.datevMailSent;
					await ze(e.id), re.value = "", t === !0 ? re.value = w("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (E.value = w("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					bt(e, w("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function vt() {
			if (C.value) {
				oe.value = !0, E.value = "", re.value = "";
				try {
					let e = await mu(C.value.id);
					await ze(C.value.id), e.sent ? re.value = w("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : E.value = w("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					bt(e, w("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					oe.value = !1;
				}
			}
		}
		function yt() {
			i.push({ name: ee.value });
		}
		function bt(e, t) {
			E.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, n) => {
			let r = ye("tooltip");
			return B(), Y("div", vh, [
				j("div", yh, [G(X(ut), null, {
					default: O(() => [G(X(Ze), {
						name: d.value ? X(w)("rechnungswerk", "Angebote") : X(w)("rechnungswerk", "Rechnungen"),
						to: { name: ee.value }
					}, null, 8, ["name", "to"]), G(X(Ze), { name: Ne.value }, null, 8, ["name"])]),
					_: 1
				}), C.value ? (B(), Y("span", bh, [
					j("span", xh, [(B(), t(m(ve(C.value.status)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--${C.value.status}`])
					}, null, 8, ["class"])), J(" " + z(xe.value), 1)]),
					!d.value && C.value.invoiceType !== "invoice" ? M((B(), Y("span", Sh, [J(z(Se.value), 1)])), [[r, Oe.value]]) : H("", !0),
					d.value && C.value.relatedQuoteNumber ? (B(), Y("span", Ch, z(X(w)("rechnungswerk", "Revision von {number}", { number: C.value.relatedQuoteNumber })), 1)) : H("", !0),
					C.value.datevStatus && we.value ? (B(), Y("span", {
						key: 2,
						class: "rw-status-tag",
						title: X(w)("rechnungswerk", "DATEV-Übergabe")
					}, [(B(), t(m(be(C.value.datevStatus)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--datev-${C.value.datevStatus}`])
					}, null, 8, ["class"])), J(" " + z(we.value), 1)], 8, wh)) : H("", !0)
				])) : H("", !0)]),
				E.value ? (B(), t(X(Q), {
					key: 0,
					type: "error",
					text: E.value
				}, null, 8, ["text"])) : H("", !0),
				re.value ? (B(), t(X(Q), {
					key: 1,
					type: "success",
					text: re.value
				}, null, 8, ["text"])) : H("", !0),
				N.value ? (B(), t(X(Q), {
					key: 2,
					type: "info",
					text: d.value ? X(w)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : X(w)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : H("", !0),
				!d.value && C.value?.documentBackfilled ? (B(), t(X(Q), {
					key: 3,
					type: "info",
					text: X(w)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : H("", !0),
				j("section", Th, [
					j("h3", null, z(d.value ? X(w)("rechnungswerk", "Angebotsdaten") : X(w)("rechnungswerk", "Rechnungsdaten")), 1),
					j("div", Eh, [
						j("label", Dh, [j("span", null, z(d.value ? X(w)("rechnungswerk", "Angebotsnummer") : X(w)("rechnungswerk", "Rechnungsnummer")), 1), j("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: C.value?.number ?? X(w)("rechnungswerk", "(wird vergeben)")
						}, null, 8, Oh)]),
						j("label", kh, [j("span", null, z(d.value ? X(w)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : X(w)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), M(j("input", {
							"onUpdate:modelValue": n[0] ||= (e) => A.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: N.value
						}, null, 8, Ah), [[b, A.performancePeriodStart]])]),
						j("label", jh, [j("span", null, z(X(w)("rechnungswerk", "bis (optional)")), 1), M(j("input", {
							"onUpdate:modelValue": n[1] ||= (e) => A.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: N.value
						}, null, 8, Mh), [[b, A.performancePeriodEnd]])])
					]),
					j("p", Nh, z(d.value ? X(w)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : X(w)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					j("details", {
						class: "more",
						open: ue.value,
						onToggle: n[7] ||= (e) => ue.value = e.target.open
					}, [
						j("summary", null, z(d.value ? X(w)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : X(w)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						j("div", Fh, [
							j("label", Ih, [j("span", null, z(X(w)("rechnungswerk", "Referenznummer")), 1), M(j("input", {
								"onUpdate:modelValue": n[2] ||= (e) => A.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: N.value
							}, null, 8, Lh), [[b, A.referenceNumber]])]),
							j("label", Rh, [j("span", null, z(X(w)("rechnungswerk", "Bestellnummer")), 1), M(j("input", {
								"onUpdate:modelValue": n[3] ||= (e) => A.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: N.value
							}, null, 8, zh), [[b, A.orderNumber]])]),
							d.value ? (B(), Y("span", Hh)) : (B(), Y("label", Bh, [j("span", null, z(X(w)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), M(j("input", {
								"onUpdate:modelValue": n[4] ||= (e) => A.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: N.value,
								placeholder: X(w)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, Vh), [[b, A.buyerReference]])]))
						]),
						j("div", Uh, [
							j("label", Wh, [j("span", null, z(X(w)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), M(j("input", {
								"onUpdate:modelValue": n[5] ||= (e) => A.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: N.value
							}, null, 8, Gh), [[b, A.contractNumber]])]),
							j("label", Kh, [j("span", null, z(X(w)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), M(j("input", {
								"onUpdate:modelValue": n[6] ||= (e) => A.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: N.value
							}, null, 8, qh), [[b, A.projectReference]])]),
							n[43] ||= j("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, Ph)
				]),
				j("section", Jh, [
					j("h3", null, z(X(w)("rechnungswerk", "Empfänger")), 1),
					N.value ? H("", !0) : (B(), Y("div", Yh, [j("label", Xh, [
						j("span", null, z(X(w)("rechnungswerk", "Kunde übernehmen")), 1),
						G(zf, { onSelect: He }),
						j("span", Zh, z(X(w)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					j("div", Qh, [j("label", $h, [j("span", null, z(X(w)("rechnungswerk", "Name")), 1), N.value ? (B(), Y("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: A.recipientName
					}, null, 8, eg)) : (B(), t(Sf, {
						key: 0,
						modelValue: A.recipientName,
						"onUpdate:modelValue": n[8] ||= (e) => A.recipientName = e,
						onSelect: Ue
					}, null, 8, ["modelValue"]))]), j("label", tg, [j("span", null, z(X(w)("rechnungswerk", "E-Mail")), 1), M(j("input", {
						"onUpdate:modelValue": n[9] ||= (e) => A.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: N.value
					}, null, 8, ng), [[b, A.recipientEmail]])])]),
					j("div", rg, [j("label", ig, [
						j("span", null, z(X(w)("rechnungswerk", "Adresszusatz")), 1),
						M(j("input", {
							"onUpdate:modelValue": n[10] ||= (e) => A.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, ag), [[b, A.recipientAddressAddition]]),
						j("span", og, z(X(w)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					j("div", sg, [
						j("label", cg, [j("span", null, z(X(w)("rechnungswerk", "Straße")), 1), M(j("input", {
							"onUpdate:modelValue": n[11] ||= (e) => A.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, lg), [[b, A.recipientAddress]])]),
						j("label", ug, [j("span", null, z(X(w)("rechnungswerk", "PLZ")), 1), M(j("input", {
							"onUpdate:modelValue": n[12] ||= (e) => A.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, dg), [[b, A.recipientPostalCode]])]),
						j("label", fg, [j("span", null, z(X(w)("rechnungswerk", "Ort")), 1), M(j("input", {
							"onUpdate:modelValue": n[13] ||= (e) => A.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, pg), [[b, A.recipientCity]])]),
						j("label", mg, [j("span", null, z(X(w)("rechnungswerk", "Land")), 1), G(Of, {
							modelValue: A.recipientCountry,
							"onUpdate:modelValue": n[14] ||= (e) => A.recipientCountry = e,
							disabled: N.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					j("div", hg, [
						j("label", gg, [j("span", null, z(X(w)("rechnungswerk", "USt-IdNr. (optional)")), 1), M(j("input", {
							"onUpdate:modelValue": n[15] ||= (e) => A.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, _g), [[b, A.recipientVatId]])]),
						j("label", vg, [j("span", null, z(X(w)("rechnungswerk", "Ansprechpartner (optional)")), 1), M(j("input", {
							"onUpdate:modelValue": n[16] ||= (e) => A.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, yg), [[b, A.recipientContactPerson]])]),
						j("label", bg, [j("span", null, z(X(w)("rechnungswerk", "Telefon (optional)")), 1), M(j("input", {
							"onUpdate:modelValue": n[17] ||= (e) => A.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, xg), [[b, A.recipientPhone]])])
					]),
					j("div", Sg, [j("label", Cg, [j("span", null, z(X(w)("rechnungswerk", "Kundennummer (optional)")), 1), M(j("input", {
						"onUpdate:modelValue": n[18] ||= (e) => A.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: N.value
					}, null, 8, wg), [[b, A.recipientCustomerNumber]])]), j("label", Tg, [j("span", null, z(X(w)("rechnungswerk", "Lieferantennummer (optional)")), 1), M(j("input", {
						"onUpdate:modelValue": n[19] ||= (e) => A.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: N.value
					}, null, 8, Eg), [[b, A.supplierNumber]])])])
				]),
				j("section", Dg, [
					j("h3", null, z(d.value ? X(w)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : X(w)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					j("div", Og, [
						j("label", kg, [j("span", null, z(X(w)("rechnungswerk", "Name")), 1), M(j("input", {
							"onUpdate:modelValue": n[20] ||= (e) => A.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, Ag), [[b, A.sellerContactPerson]])]),
						j("label", jg, [j("span", null, z(X(w)("rechnungswerk", "Telefon")), 1), M(j("input", {
							"onUpdate:modelValue": n[21] ||= (e) => A.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: N.value
						}, null, 8, Mg), [[b, A.sellerContactPhone]])]),
						j("label", Ng, [j("span", null, z(X(w)("rechnungswerk", "E-Mail")), 1), M(j("input", {
							"onUpdate:modelValue": n[22] ||= (e) => A.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: N.value
						}, null, 8, Pg), [[b, A.sellerContactEmail]])])
					]),
					j("p", Fg, z(d.value ? X(w)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : X(w)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				j("section", Ig, [j("div", Lg, [j("h3", null, z(X(w)("rechnungswerk", "Anrede & Einleitung")), 1), !N.value && h.value.length > 0 ? (B(), t(X(u), {
					key: 0,
					menuName: X(w)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: O(() => [G(vo, { size: 18 })]),
					default: O(() => [(B(!0), Y(F, null, P(h.value, (e) => (B(), t(X(g), {
						key: e.id,
						onClick: (t) => y(e)
					}, {
						default: O(() => [J(z(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : H("", !0)]), j("label", Rg, [j("span", null, z(X(w)("rechnungswerk", "Anrede & Einleitung")), 1), M(j("textarea", {
					"onUpdate:modelValue": n[23] ||= (e) => A.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: N.value,
					placeholder: X(w)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, zg), [[b, A.greeting]])])]),
				j("section", Bg, [j("h3", null, z(X(w)("rechnungswerk", "Positionen")), 1), G(Op, {
					items: T.value,
					"onUpdate:items": n[24] ||= (e) => T.value = e,
					products: X(s).products,
					readonly: N.value,
					smallBusiness: X(c).settings?.smallBusiness ?? !1,
					specialTaxCase: A.specialTaxCase,
					defaultTaxRateBp: X(c).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				j("section", Vg, [
					j("h3", null, z(X(w)("rechnungswerk", "Steuer & Summen")), 1),
					j("div", Hg, [j("label", Ug, [j("span", null, z(X(w)("rechnungswerk", "Steuerfall")), 1), M(j("select", {
						"onUpdate:modelValue": n[25] ||= (e) => A.specialTaxCase = e,
						class: "rw-input",
						disabled: N.value
					}, [
						j("option", Gg, z(X(w)("rechnungswerk", "Regelbesteuerung")), 1),
						j("option", Kg, z(X(w)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						j("option", qg, z(X(w)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						j("option", Jg, z(X(w)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						j("option", Yg, z(X(w)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, Wg), [[ke, A.specialTaxCase]])]), n[44] ||= j("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					A.specialTaxCase === "exempt_domestic" ? (B(), Y("div", Xg, [j("label", Zg, [j("span", null, z(X(w)("rechnungswerk", "Befreiungsgrund")), 1), M(j("input", {
						"onUpdate:modelValue": n[26] ||= (e) => A.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: N.value
					}, null, 8, Qg), [[b, A.taxExemptionReason]])]), n[45] ||= j("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)])) : H("", !0),
					A.specialTaxCase === "" ? H("", !0) : (B(), t(X(Q), {
						key: 1,
						type: "info",
						text: X(w)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					j("div", $g, [j("label", e_, [j("span", null, z(X(w)("rechnungswerk", "Rundungsausgleich")), 1), M(j("input", {
						"onUpdate:modelValue": n[27] ||= (e) => A.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: N.value,
						placeholder: X(w)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, t_), [[b, A.roundingAdjustmentCents]])]), n[46] ||= j("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					Fe.value ? (B(), t(X(Q), {
						key: 2,
						type: "error",
						text: X(w)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : H("", !0),
					j("div", n_, [j("div", r_, [
						j("div", i_, [j("span", null, z(X(w)("rechnungswerk", "Zwischensumme (netto)")), 1), j("strong", null, z(X($)(L.value.subtotalCents)), 1)]),
						(B(!0), Y(F, null, P(L.value.taxBreakdown, (e) => (B(), Y("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [j("span", null, z(X(w)("rechnungswerk", "USt {rate}", { rate: X(Wu)(e.rateBp) })) + " (" + z(X($)(e.netCents)) + ")", 1), j("span", null, z(X($)(e.taxCents)), 1)]))), 128)),
						L.value.roundingAdjustmentCents === 0 ? H("", !0) : (B(), Y("div", a_, [j("span", null, z(X(w)("rechnungswerk", "Gesamtbetrag")), 1), j("strong", null, z(X($)(L.value.subtotalCents + Ie.value)), 1)])),
						L.value.roundingAdjustmentCents === 0 ? H("", !0) : (B(), Y("div", o_, [j("span", null, z(X(w)("rechnungswerk", "Rundungsausgleich")), 1), j("span", null, z(X($)(L.value.roundingAdjustmentCents)), 1)])),
						j("div", s_, [j("span", null, z(L.value.roundingAdjustmentCents === 0 ? X(w)("rechnungswerk", "Gesamt (brutto)") : X(w)("rechnungswerk", "Zahlbetrag")), 1), j("strong", null, z(X($)(L.value.totalCents)), 1)])
					])])
				]),
				d.value ? (B(), Y("section", g_, [
					j("h3", null, z(X(w)("rechnungswerk", "Gültigkeit")), 1),
					j("div", __, [j("label", v_, [j("span", null, z(X(w)("rechnungswerk", "Gültig bis")), 1), M(j("input", {
						"onUpdate:modelValue": n[30] ||= (e) => A.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: N.value
					}, null, 8, y_), [[b, A.validUntil]])]), j("label", b_, [j("span", x_, [M(j("input", {
						"onUpdate:modelValue": n[31] ||= (e) => A.offerFreeform = e,
						type: "checkbox",
						disabled: N.value
					}, null, 8, S_), [[Ce, A.offerFreeform]]), J(" " + z(X(w)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					j("p", C_, z(X(w)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (B(), Y("section", c_, [j("h3", null, z(X(w)("rechnungswerk", "Zahlungsbedingungen")), 1), j("div", l_, [
					j("label", u_, [j("span", null, z(X(w)("rechnungswerk", "Zahlungsziel (Tage)")), 1), M(j("input", {
						"onUpdate:modelValue": n[28] ||= (e) => A.paymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						readonly: N.value
					}, null, 8, d_), [[b, A.paymentTermDays]])]),
					j("label", f_, [j("span", null, z(X(w)("rechnungswerk", "Fällig am")), 1), j("input", {
						class: "rw-input",
						type: "text",
						readonly: "",
						value: he.value || "—"
					}, null, 8, p_)]),
					j("label", m_, [j("span", null, z(X(w)("rechnungswerk", "Skonto")), 1), M(j("input", {
						"onUpdate:modelValue": n[29] ||= (e) => A.discountTerms = e,
						class: "rw-input",
						type: "text",
						readonly: N.value,
						placeholder: X(w)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
					}, null, 8, h_), [[b, A.discountTerms]])])
				])])),
				j("section", w_, [j("div", T_, [j("h3", null, z(X(w)("rechnungswerk", "Schlusstext")), 1), !N.value && v.value.length > 0 ? (B(), t(X(u), {
					key: 0,
					menuName: X(w)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: O(() => [G(vo, { size: 18 })]),
					default: O(() => [(B(!0), Y(F, null, P(v.value, (e) => (B(), t(X(g), {
						key: e.id,
						onClick: (t) => x(e)
					}, {
						default: O(() => [J(z(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : H("", !0)]), j("label", E_, [j("span", null, z(X(w)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), M(j("textarea", {
					"onUpdate:modelValue": n[32] ||= (e) => A.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: N.value,
					placeholder: X(w)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, D_), [[b, A.extraText]])])]),
				!N.value || ne.value.length > 0 ? (B(), Y("section", O_, [
					j("h3", null, z(d.value ? X(w)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : X(w)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(B(!0), Y(F, null, P(ne.value, (e, n) => (B(), Y("div", {
						key: n,
						class: "rw-note-row"
					}, [M(j("input", {
						"onUpdate:modelValue": (e) => ne.value[n] = e,
						class: "rw-input",
						type: "text",
						readonly: N.value,
						"aria-label": X(w)("rechnungswerk", "Notiz {index}", { index: n + 1 })
					}, null, 8, k_), [[b, ne.value[n]]]), N.value ? H("", !0) : (B(), t(X(V), {
						key: 0,
						variant: "tertiary",
						"aria-label": X(w)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => Ve(n)
					}, {
						icon: O(() => [G(Ld, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					N.value ? H("", !0) : (B(), t(X(V), {
						key: 0,
						variant: "tertiary",
						onClick: Be
					}, {
						icon: O(() => [G(Fc, { size: 20 })]),
						default: O(() => [J(" " + z(X(w)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					j("p", A_, z(d.value ? X(w)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : X(w)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : H("", !0),
				j("section", j_, [j("h3", null, z(X(w)("rechnungswerk", "Anhänge für den Kundenversand")), 1), C.value ? (B(), t(mm, {
					key: 0,
					kind: d.value ? "quote" : "invoice",
					documentId: C.value.id
				}, null, 8, ["kind", "documentId"])) : (B(), Y("p", M_, z(X(w)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))]),
				C.value ? (B(), Y("section", N_, [j("h3", null, z(X(w)("rechnungswerk", "Verlauf")), 1), G(Um, {
					documentId: C.value.id,
					refreshKey: te.value
				}, null, 8, ["documentId", "refreshKey"])])) : H("", !0),
				j("div", P_, [N.value ? C.value ? (B(), Y(F, { key: 1 }, [
					G(X(V), { onClick: ct }, {
						icon: O(() => [G(Vc, { size: 20 })]),
						default: O(() => [J(" " + z(X(w)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					G(X(V), {
						variant: d.value ? "secondary" : "primary",
						disabled: ae.value,
						onClick: n[34] ||= (e) => se.value = !0
					}, {
						icon: O(() => [G(Ud, { size: 20 })]),
						default: O(() => [J(" " + z(X(w)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					De.value ? (B(), t(X(V), {
						key: 0,
						disabled: oe.value,
						onClick: vt
					}, {
						icon: O(() => [G(Yd, { size: 20 })]),
						default: O(() => [J(" " + z(X(w)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : H("", !0),
					C.value.invoiceType === "invoice" && C.value.status === "committed" ? (B(), t(X(V), {
						key: 1,
						variant: "error",
						disabled: D.value,
						onClick: nt
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : H("", !0),
					d.value ? (B(), Y(F, { key: 2 }, [
						st.value ? (B(), t(X(V), {
							key: 0,
							disabled: D.value,
							onClick: dt
						}, {
							icon: O(() => [G(ql, { size: 20 })]),
							default: O(() => [J(" " + z(X(w)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : H("", !0),
						st.value ? (B(), t(X(V), {
							key: 1,
							disabled: D.value,
							onClick: ft
						}, {
							icon: O(() => [G($l, { size: 20 })]),
							default: O(() => [J(" " + z(X(w)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : H("", !0),
						at.value ? (B(), t(X(V), {
							key: 2,
							disabled: D.value,
							onClick: it
						}, {
							icon: O(() => [G(mf, { size: 20 })]),
							default: O(() => [J(" " + z(X(w)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : H("", !0),
						ot.value ? (B(), t(X(V), {
							key: 3,
							variant: "primary",
							disabled: D.value,
							onClick: rt
						}, {
							icon: O(() => [G(cf, { size: 20 })]),
							default: O(() => [J(" " + z(X(w)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : H("", !0)
					], 64)) : H("", !0)
				], 64)) : H("", !0) : (B(), Y(F, { key: 0 }, [
					G(X(V), {
						disabled: D.value,
						onClick: n[33] ||= (e) => W()
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					G(X(V), {
						disabled: D.value,
						onClick: Qe
					}, {
						icon: O(() => [G(tf, { size: 20 })]),
						default: O(() => [J(" " + z(X(w)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					G(X(V), {
						variant: "primary",
						disabled: D.value,
						onClick: et
					}, {
						icon: O(() => [G(es, { size: 20 })]),
						default: O(() => [J(" " + z(X(w)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					C.value ? (B(), t(X(V), {
						key: 0,
						variant: "error",
						disabled: D.value,
						onClick: tt
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : H("", !0)
				], 64))]),
				G(jp, {
					open: k.value === "finalize",
					name: d.value ? X(w)("rechnungswerk", "Angebot festschreiben") : X(w)("rechnungswerk", "Rechnung festschreiben"),
					message: je.value,
					confirmLabel: X(w)("rechnungswerk", "Festschreiben"),
					onClose: n[35] ||= (e) => k.value = null,
					onConfirm: lt
				}, {
					default: O(() => [Ae.value ? (B(), t(X(Q), {
						key: 0,
						type: "warning",
						heading: X(w)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: X(w)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : H("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				G(jp, {
					open: k.value === "delete",
					name: d.value ? X(w)("rechnungswerk", "Angebot löschen") : X(w)("rechnungswerk", "Entwurf löschen"),
					message: d.value ? X(w)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : X(w)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: X(w)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: n[36] ||= (e) => k.value = null,
					onConfirm: gt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				G(jp, {
					open: k.value === "cancel",
					name: X(w)("rechnungswerk", "Rechnung stornieren"),
					message: X(w)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: X(w)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: n[37] ||= (e) => k.value = null,
					onConfirm: _t
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				G(jp, {
					open: k.value === "convert",
					name: X(w)("rechnungswerk", "In Rechnung übernehmen"),
					message: X(w)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: X(w)("rechnungswerk", "Rechnung erstellen"),
					onClose: n[38] ||= (e) => k.value = null,
					onConfirm: pt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				G(jp, {
					open: k.value === "revise",
					name: X(w)("rechnungswerk", "Angebot revidieren"),
					message: X(w)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: X(w)("rechnungswerk", "Revision erstellen"),
					onClose: n[39] ||= (e) => k.value = null,
					onConfirm: mt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				G(jp, {
					open: k.value === "leave",
					name: X(w)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: X(w)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: X(w)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: X(w)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: n[40] ||= (e) => Je(!1),
					onConfirm: n[41] ||= (e) => Je(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				G(Dm, {
					open: se.value,
					invoice: C.value,
					defaultBody: Me.value,
					saving: ae.value,
					kind: d.value ? "quote" : "invoice",
					onClose: n[42] ||= (e) => se.value = !1,
					onSend: ht
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				]),
				G(X(Ye), {
					open: ce.value,
					name: X(w)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": $e
				}, {
					default: O(() => [le.value ? (B(), Y("iframe", {
						key: 0,
						src: le.value,
						class: "preview-frame",
						title: X(w)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, F_)) : H("", !0)]),
					_: 1
				}, 8, ["open", "name"])
			]);
		};
	}
}), [["__scopeId", "data-v-b1547258"]]), L_ = { class: "rw-view" }, R_ = { class: "rw-view__head" }, z_ = { key: 2 }, B_ = { class: "rw-filterbar" }, V_ = ["onClick"], H_ = { class: "rw-chip__n" }, U_ = { class: "rw-table-wrap" }, W_ = { class: "rw-table" }, G_ = { class: "num" }, K_ = ["onClick"], q_ = { class: "rw-status-cell" }, J_ = { class: "rw-qstatus-text" }, Y_ = { class: "rw-nowrap" }, X_ = { class: "num" }, Z_ = { class: "rw-col-actions" }, Q_ = { class: "rw-actions" }, $_ = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "QuotesView",
	setup(e) {
		let n = Kr(), r = ih(), i = q(""), a = [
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
		], o = q("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = I(() => {
			let e = {
				all: r.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of r.quotes) s(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), l = I(() => {
			switch (o.value) {
				case "open": return r.quotes.filter(s);
				case "accepted": return r.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return r.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return r.quotes.filter((e) => e.quoteStatus === "converted");
				default: return r.quotes;
			}
		}), u = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), d = {
			draft: $c,
			open: _l,
			expired: kl,
			accepted: dl,
			rejected: al,
			converted: cf,
			superseded: mf
		}, f = (e) => e ? d[e] ?? $c : $c, p = (e) => e ? w("rechnungswerk", wu[e] ?? e) : "";
		function h(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Nt(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? w("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function g() {
			n.push({ name: "quote-new" });
		}
		function _(e) {
			n.push({
				name: "quote-detail",
				params: { id: String(e) }
			});
		}
		function v(e) {
			nh(e);
		}
		async function y(e) {
			i.value = "";
			try {
				let t = await r.convert(e);
				n.push({
					name: "invoice-detail",
					params: { id: String(t.id) }
				});
			} catch (e) {
				i.value = e.message ?? w("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, n) => (B(), Y("div", L_, [
			j("div", R_, [j("h2", null, z(X(w)("rechnungswerk", "Angebote")), 1), G(X(V), {
				variant: "primary",
				onClick: g
			}, {
				icon: O(() => [G(Fc, { size: 20 })]),
				default: O(() => [J(" " + z(X(w)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : H("", !0),
			!X(r).loading && X(r).quotes.length === 0 ? (B(), t(X(Rt), {
				key: 1,
				name: X(w)("rechnungswerk", "Noch keine Angebote"),
				description: X(w)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: O(() => [G($a, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : X(r).quotes.length > 0 ? (B(), Y("div", z_, [j("div", B_, [(B(), Y(F, null, P(a, (e) => j("button", {
				key: e.key,
				class: K(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [J(z(X(w)("rechnungswerk", e.label)) + " ", 1), j("span", H_, z(c.value[e.key]), 1)], 10, V_)), 64))]), j("div", U_, [j("table", W_, [j("thead", null, [j("tr", null, [
				j("th", null, z(X(w)("rechnungswerk", "Status")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Nummer")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Empfänger")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Datum")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Gültig bis")), 1),
				j("th", G_, z(X(w)("rechnungswerk", "Brutto")), 1),
				n[0] ||= j("th", { class: "rw-col-actions" }, null, -1)
			])]), j("tbody", null, [(B(!0), Y(F, null, P(l.value, (e) => (B(), Y("tr", {
				key: e.id,
				class: K(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => _(e.id)
			}, [
				j("td", null, [j("span", q_, [(B(), t(m(f(e.quoteStatus)), {
					size: 20,
					class: K(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: p(e.quoteStatus)
				}, null, 8, ["class", "title"])), j("span", J_, z(p(e.quoteStatus)), 1)])]),
				j("td", Y_, z(e.number ?? X(w)("rechnungswerk", "(Entwurf)")), 1),
				j("td", null, z(e.recipientName ?? "—"), 1),
				j("td", null, z(h(e.issueDate ?? e.createdAt)), 1),
				j("td", null, [j("span", { class: K({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, z(h(e.validUntil)), 3)]),
				j("td", X_, z(X($)(e.totalCents)), 1),
				j("td", Z_, [j("div", Q_, [u(e) ? (B(), t(X(V), {
					key: 0,
					variant: "tertiary",
					"aria-label": X(w)("rechnungswerk", "In Rechnung übernehmen"),
					title: X(w)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: E((t) => y(e.id), ["stop"])
				}, {
					icon: O(() => [G(cf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : H("", !0), e.status === "draft" ? H("", !0) : (B(), t(X(V), {
					key: 1,
					variant: "tertiary",
					"aria-label": X(w)("rechnungswerk", "PDF herunterladen"),
					title: X(w)("rechnungswerk", "PDF herunterladen"),
					onClick: E((t) => v(e.id), ["stop"])
				}, {
					icon: O(() => [G(Vc, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, K_))), 128))])])])])) : H("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), e1 = {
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
}, t1 = ["aria-hidden", "aria-label"], n1 = [
	"fill",
	"width",
	"height"
], r1 = { key: 0 };
function i1(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", r1, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, n1))], 16, t1);
}
var a1 = /*#__PURE__*/ Z(e1, [["render", i1]]), o1 = {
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
}, s1 = ["aria-hidden", "aria-label"], c1 = [
	"fill",
	"width",
	"height"
], l1 = { key: 0 };
function u1(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", l1, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, c1))], 16, s1);
}
var d1 = /*#__PURE__*/ Z(o1, [["render", u1]]), f1 = {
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
}, p1 = ["aria-hidden", "aria-label"], m1 = [
	"fill",
	"width",
	"height"
], h1 = { key: 0 };
function g1(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", h1, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, m1))], 16, p1);
}
var _1 = /*#__PURE__*/ Z(f1, [["render", g1]]), v1 = {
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
}, y1 = ["aria-hidden", "aria-label"], b1 = [
	"fill",
	"width",
	"height"
], x1 = { key: 0 };
function S1(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", x1, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, b1))], 16, y1);
}
var C1 = /*#__PURE__*/ Z(v1, [["render", S1]]), w1 = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), T1 = (e) => zs("/reports" + w1(e)), E1 = (e, t) => {
	let n = document.createElement("a");
	n.href = Ls(`/reports/${e}`) + w1(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function D1(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function O1(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function k1(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: D1(new Date(n, 0, 1, 12)),
			to: D1(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: D1(new Date(n, e, 1, 12)),
				to: D1(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: D1(new Date(n, r, 1, 12)),
			to: D1(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: D1(i),
				to: D1(a)
			};
		}
	}
}
function A1(e, t, n) {
	let r = O1(t.from);
	switch (e) {
		case "year": return k1(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return k1(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return k1(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return k1(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function j1(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function M1(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var N1 = { class: "rw-view" }, P1 = { class: "rw-view__head" }, F1 = { class: "rw-toolbar" }, I1 = ["aria-label"], L1 = ["aria-pressed", "onClick"], R1 = ["aria-label"], z1 = ["aria-pressed", "onClick"], B1 = {
	key: 0,
	class: "rw-toolbar__nav"
}, V1 = ["aria-label"], H1 = ["aria-label"], U1 = {
	key: 1,
	class: "rw-toolbar__nav"
}, W1 = {
	class: "rw-period",
	"aria-live": "polite"
}, G1 = { class: "rw-period__label" }, K1 = { class: "rw-hint" }, q1 = { class: "rw-hint" }, J1 = ["aria-busy"], Y1 = { class: "rw-kpi" }, X1 = { class: "rw-kpi__lab" }, Z1 = { class: "rw-kpi__num" }, Q1 = { class: "rw-kpi" }, $1 = { class: "rw-kpi__lab" }, e0 = { class: "rw-kpi__num" }, t0 = { class: "rw-kpi" }, n0 = { class: "rw-kpi__lab" }, r0 = { class: "rw-kpi__num" }, i0 = { class: "rw-kpi" }, a0 = { class: "rw-kpi__lab" }, o0 = { class: "rw-kpi__num" }, s0 = ["aria-busy"], c0 = { class: "rw-section" }, l0 = { class: "rw-table-wrap" }, u0 = { class: "rw-table" }, d0 = { class: "num" }, f0 = { class: "num" }, p0 = { class: "num" }, m0 = { class: "num" }, h0 = { class: "num" }, g0 = { class: "num" }, _0 = { class: "rw-report-sum" }, v0 = { class: "num" }, y0 = { class: "num" }, b0 = { class: "num" }, x0 = {
	key: 0,
	class: "rw-section"
}, S0 = { class: "rw-table-wrap" }, C0 = { class: "rw-table" }, w0 = { class: "num" }, T0 = { class: "num" }, E0 = { class: "num" }, D0 = { class: "num" }, O0 = { class: "num" }, k0 = { class: "num" }, A0 = { class: "num" }, j0 = { class: "num" }, M0 = { class: "rw-section" }, N0 = { class: "rw-table-wrap" }, P0 = { class: "rw-table" }, F0 = { class: "num" }, I0 = { class: "num" }, L0 = { class: "num" }, R0 = ["onClick"], z0 = {
	key: 0,
	class: "rw-pill"
}, B0 = {
	key: 1,
	class: "rw-pill"
}, V0 = {
	key: 0,
	class: "rw-subline"
}, H0 = { class: "num" }, U0 = { class: "num" }, W0 = { class: "num" }, G0 = /* @__PURE__ */ R({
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
		}], i = Kr(), a = Pu(), o = q(/* @__PURE__ */ new Date()), s = q("year"), c = q("issue"), l = q(k1("year", o.value)), d = q(l.value.from), f = q(l.value.to), m = q(null), h = q(!1), v = q(""), y = I(() => s.value === "custom" ? !d.value || !f.value || d.value > f.value ? null : {
			from: d.value,
			to: f.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), x = I(() => s.value === "custom" && !!d.value && !!f.value && d.value > f.value), ee = I(() => y.value !== null && !!m.value && m.value.rows.length > 0);
		function S(e) {
			e === "custom" ? s.value !== "custom" && (d.value = l.value.from, f.value = l.value.to) : l.value = k1(e, o.value), s.value = e;
		}
		function C(e) {
			s.value !== "custom" && (l.value = A1(s.value, l.value, e));
		}
		let te = I(() => s.value === "custom" || l.value.from === k1(s.value, o.value).from), T = (e) => O1(e).toLocaleDateString();
		function ne(e) {
			return O1(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let E = I(() => {
			let e = O1(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return w("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(M1(e)),
					year: String(e.getFullYear())
				});
				case "month": return ne(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = j1(e);
					return w("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), re = I(() => `${T(l.value.from)} – ${T(l.value.to)}`), ie = I(() => c.value === "payment" ? w("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : w("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), D = I(() => c.value === "payment" ? w("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : w("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = y.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, v.value = "";
			try {
				let n = await T1(e);
				t === ae && (m.value = n);
			} catch (e) {
				t === ae && (m.value = null, v.value = e.message ?? w("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (h.value = !1);
			}
		}
		Nt(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = O1(e), s.value !== "custom" && (l.value = k1(s.value, o.value))), _(y, oe), await oe();
		});
		function se(e) {
			y.value !== null && E1(e, y.value);
		}
		function ce(e) {
			i.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, i) => (B(), Y("div", N1, [
			j("div", P1, [j("h2", null, z(X(w)("rechnungswerk", "Auswertung")), 1), G(X(u), {
				menuName: X(w)("rechnungswerk", "Exportieren"),
				disabled: !ee.value
			}, {
				icon: O(() => [G(Vc, { size: 20 })]),
				default: O(() => [G(X(g), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => se("csv")
				}, {
					icon: O(() => [G(_1, { size: 20 })]),
					default: O(() => [J(" " + z(X(w)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), G(X(g), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => se("pdf")
				}, {
					icon: O(() => [G(C1, { size: 20 })]),
					default: O(() => [J(" " + z(X(w)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			j("div", F1, [
				j("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": X(w)("rechnungswerk", "Zeitraum")
				}, [(B(), Y(F, null, P(n, (e) => j("button", {
					key: e.key,
					type: "button",
					class: K(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => S(e.key)
				}, z(X(w)("rechnungswerk", e.label)), 11, L1)), 64))], 8, I1),
				j("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": X(w)("rechnungswerk", "Grundlage")
				}, [(B(), Y(F, null, P(r, (e) => j("button", {
					key: e.key,
					type: "button",
					class: K(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, z(X(w)("rechnungswerk", e.label)), 11, z1)), 64))], 8, R1),
				s.value === "custom" ? (B(), Y("div", B1, [
					M(j("input", {
						"onUpdate:modelValue": i[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": X(w)("rechnungswerk", "Von")
					}, null, 8, V1), [[b, d.value]]),
					i[7] ||= j("span", null, "–", -1),
					M(j("input", {
						"onUpdate:modelValue": i[3] ||= (e) => f.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": X(w)("rechnungswerk", "Bis")
					}, null, 8, H1), [[b, f.value]])
				])) : (B(), Y("div", U1, [
					G(X(V), {
						variant: "tertiary",
						"aria-label": X(w)("rechnungswerk", "Vorheriger Zeitraum"),
						title: X(w)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => C(-1)
					}, {
						icon: O(() => [G(a1, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					j("div", W1, [j("span", G1, z(E.value), 1), j("span", K1, z(re.value), 1)]),
					G(X(V), {
						variant: "tertiary",
						"aria-label": X(w)("rechnungswerk", "Nächster Zeitraum"),
						title: X(w)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => C(1)
					}, {
						icon: O(() => [G(d1, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					te.value ? H("", !0) : (B(), t(X(V), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => S(s.value)
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			j("p", q1, z(ie.value), 1),
			c.value === "payment" ? (B(), t(X(Q), {
				key: 0,
				type: "info",
				text: X(w)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : H("", !0),
			x.value ? (B(), t(X(Q), {
				key: 1,
				type: "warning",
				text: X(w)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : H("", !0),
			v.value ? (B(), t(X(Q), {
				key: 2,
				type: "error",
				text: v.value
			}, null, 8, ["text"])) : H("", !0),
			h.value && !m.value ? (B(), t(X(p), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : H("", !0),
			m.value ? (B(), Y(F, { key: 4 }, [j("div", {
				class: K(["rw-kpis", { "rw-report--stale": h.value || x.value }]),
				"aria-busy": h.value
			}, [
				j("div", Y1, [j("div", X1, z(X(w)("rechnungswerk", "Netto")), 1), j("div", Z1, z(X($)(m.value.totals.netCents)), 1)]),
				j("div", Q1, [j("div", $1, z(X(w)("rechnungswerk", "USt")), 1), j("div", e0, z(X($)(m.value.totals.taxCents)), 1)]),
				j("div", t0, [j("div", n0, z(X(w)("rechnungswerk", "Brutto")), 1), j("div", r0, z(X($)(m.value.totals.grossCents)), 1)]),
				j("div", i0, [j("div", a0, z(X(w)("rechnungswerk", "Belege")), 1), j("div", o0, z(m.value.totals.count), 1)])
			], 10, J1), m.value.rows.length === 0 ? (B(), t(X(Rt), {
				key: 0,
				name: X(w)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: D.value
			}, {
				icon: O(() => [G(Ao, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (B(), Y("div", {
				key: 1,
				class: K({ "rw-report--stale": h.value || x.value }),
				"aria-busy": h.value
			}, [
				j("section", c0, [j("h3", null, z(X(w)("rechnungswerk", "Nach Steuersatz")), 1), j("div", l0, [j("table", u0, [j("thead", null, [j("tr", null, [
					j("th", null, z(X(w)("rechnungswerk", "Steuerfall")), 1),
					j("th", d0, z(X(w)("rechnungswerk", "Netto")), 1),
					j("th", f0, z(X(w)("rechnungswerk", "USt")), 1),
					j("th", p0, z(X(w)("rechnungswerk", "Brutto")), 1)
				])]), j("tbody", null, [(B(!0), Y(F, null, P(m.value.taxGroups, (e) => (B(), Y("tr", { key: `${e.category}:${e.rateBp}` }, [
					j("td", null, z(e.label), 1),
					j("td", m0, z(X($)(e.netCents)), 1),
					j("td", h0, z(X($)(e.taxCents)), 1),
					j("td", g0, z(X($)(e.netCents + e.taxCents)), 1)
				]))), 128)), j("tr", _0, [
					j("td", null, z(X(w)("rechnungswerk", "Summe")), 1),
					j("td", v0, z(X($)(m.value.totals.netCents)), 1),
					j("td", y0, z(X($)(m.value.totals.taxCents)), 1),
					j("td", b0, z(X($)(m.value.totals.grossCents)), 1)
				])])])])]),
				m.value.months.length > 1 ? (B(), Y("section", x0, [j("h3", null, z(X(w)("rechnungswerk", "Nach Monat")), 1), j("div", S0, [j("table", C0, [j("thead", null, [j("tr", null, [
					j("th", null, z(X(w)("rechnungswerk", "Monat")), 1),
					j("th", w0, z(X(w)("rechnungswerk", "Belege")), 1),
					j("th", T0, z(X(w)("rechnungswerk", "Netto")), 1),
					j("th", E0, z(X(w)("rechnungswerk", "USt")), 1),
					j("th", D0, z(X(w)("rechnungswerk", "Brutto")), 1)
				])]), j("tbody", null, [(B(!0), Y(F, null, P(m.value.months, (e) => (B(), Y("tr", { key: e.month }, [
					j("td", null, z(ne(e.month)), 1),
					j("td", O0, z(e.count), 1),
					j("td", k0, z(X($)(e.netCents)), 1),
					j("td", A0, z(X($)(e.taxCents)), 1),
					j("td", j0, z(X($)(e.grossCents)), 1)
				]))), 128))])])])])) : H("", !0),
				j("section", M0, [j("h3", null, z(X(w)("rechnungswerk", "Belege")), 1), j("div", N0, [j("table", P0, [j("thead", null, [j("tr", null, [
					j("th", null, z(c.value === "payment" ? X(w)("rechnungswerk", "Zahldatum") : X(w)("rechnungswerk", "Rechnungsdatum")), 1),
					j("th", null, z(X(w)("rechnungswerk", "Nummer")), 1),
					j("th", null, z(X(w)("rechnungswerk", "Empfänger")), 1),
					j("th", F0, z(X(w)("rechnungswerk", "Netto")), 1),
					j("th", I0, z(X(w)("rechnungswerk", "USt")), 1),
					j("th", L0, z(X(w)("rechnungswerk", "Brutto")), 1)
				])]), j("tbody", null, [(B(!0), Y(F, null, P(m.value.rows, (e) => (B(), Y("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => ce(e.id)
				}, [
					j("td", null, z(T(e.date)), 1),
					j("td", null, [J(z(e.number) + " ", 1), e.invoiceType === "cancellation" ? (B(), Y("span", z0, z(X(w)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (B(), Y("span", B0, z(X(w)("rechnungswerk", "Storniert")), 1)) : H("", !0)]),
					j("td", null, [J(z(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (B(), Y("div", V0, z(e.taxLabel), 1)) : H("", !0)]),
					j("td", H0, z(X($)(e.netCents)), 1),
					j("td", U0, z(X($)(e.taxCents)), 1),
					j("td", W0, z(X($)(e.grossCents)), 1)
				], 8, R0))), 128))])])])])
			], 10, s0))], 64)) : H("", !0)
		]));
	}
}), K0 = { class: "product-modal" }, q0 = { class: "field" }, J0 = { class: "field" }, Y0 = { class: "field-row" }, X0 = { class: "field" }, Z0 = ["value"], Q0 = { class: "field" }, $0 = { class: "field" }, ev = ["value"], tv = { class: "field" }, nv = ["placeholder"], rv = { class: "hint" }, iv = { class: "actions" }, av = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: n }) {
		let r = Pu(), i = e, a = n, o = q(null), s = ie({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = q("0,00");
		function l() {
			Ru(c.value) !== null && (c.value = Vu(Hu(c.value)));
		}
		let u = I(() => i.product ? w("rechnungswerk", "Produkt bearbeiten") : w("rechnungswerk", "Produkt anlegen")), d = I(() => s.name.trim() !== "");
		_(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = Vu(t?.defaultPriceE4 ?? 0), vt(() => o.value?.focus());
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
		return (n, i) => e.open ? (B(), t(X(Mt), {
			key: 0,
			name: u.value,
			onKeydown: i[7] ||= xt((e) => X(Js)(e, () => n.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => n.$emit("close")
		}, {
			default: O(() => [j("div", K0, [
				j("h2", null, z(u.value), 1),
				j("label", q0, [j("span", null, z(X(w)("rechnungswerk", "Name")) + " *", 1), M(j("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[b, s.name]])]),
				j("label", J0, [j("span", null, z(X(w)("rechnungswerk", "Beschreibung")), 1), M(j("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[b, s.description]])]),
				j("div", Y0, [
					j("label", X0, [j("span", null, z(X(w)("rechnungswerk", "Einheit")), 1), M(j("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(B(!0), Y(F, null, P(X(gu), (e) => (B(), Y("option", {
						key: e,
						value: e
					}, z(X(w)("rechnungswerk", X(_u)[e])), 9, Z0))), 128))], 512), [[ke, s.defaultUnitCode]])]),
					j("label", Q0, [j("span", null, z(X(w)("rechnungswerk", "Standard-Preis (€)")), 1), M(j("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[b, c.value]])]),
					j("label", $0, [j("span", null, z(X(w)("rechnungswerk", "USt-Satz")), 1), M(j("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(B(!0), Y(F, null, P(X(r).rateOptions(s.defaultTaxRateBp), (e) => (B(), Y("option", {
						key: e.rateBp,
						value: e.rateBp
					}, z(X(Wu)(e.rateBp)), 9, ev))), 128))], 512), [[
						ke,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				j("label", tv, [
					j("span", null, z(X(w)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					M(j("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: X(w)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, nv), [[b, s.defaultUnitLabel]]),
					j("span", rv, z(X(w)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				j("div", iv, [G(X(V), { onClick: i[6] ||= (e) => n.$emit("close") }, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), G(X(V), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : H("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), ov = { class: "rw-view" }, sv = { class: "rw-view__head" }, cv = {
	key: 2,
	class: "rw-table-wrap"
}, lv = { class: "rw-table" }, uv = { class: "num" }, dv = { class: "num" }, fv = ["onClick"], pv = {
	key: 0,
	class: "rw-muted"
}, mv = { class: "num" }, hv = { class: "num" }, gv = { class: "rw-col-actions" }, _v = { class: "rw-actions" }, vv = /* @__PURE__ */ R({
	__name: "ProductsView",
	setup(e) {
		let n = lh(), r = q(!1), i = q(null), a = q(null), o = q(""), s = (e) => _u[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		Nt(() => {
			n.fetchAll().catch((e) => c(e, w("rechnungswerk", "Laden fehlgeschlagen")));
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
				i.value ? await n.update(i.value.id, e) : await n.create(e), r.value = !1;
			} catch (e) {
				c(e, w("rechnungswerk", "Speichern fehlgeschlagen"));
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
					await n.remove(e.id);
				} catch (e) {
					c(e, w("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, c) => (B(), Y("div", ov, [
			j("div", sv, [j("h2", null, z(X(w)("rechnungswerk", "Produkte")), 1), G(X(V), {
				variant: "primary",
				onClick: l
			}, {
				icon: O(() => [G(Fc, { size: 20 })]),
				default: O(() => [J(" " + z(X(w)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : H("", !0),
			!X(n).loading && X(n).products.length === 0 ? (B(), t(X(Rt), {
				key: 1,
				name: X(w)("rechnungswerk", "Noch keine Produkte"),
				description: X(w)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: O(() => [G(fo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : X(n).products.length > 0 ? (B(), Y("div", cv, [j("table", lv, [j("thead", null, [j("tr", null, [
				j("th", null, z(X(w)("rechnungswerk", "Name")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Einheit")), 1),
				j("th", uv, z(X(w)("rechnungswerk", "Preis")), 1),
				j("th", dv, z(X(w)("rechnungswerk", "USt")), 1),
				c[2] ||= j("th", { class: "num" }, null, -1)
			])]), j("tbody", null, [(B(!0), Y(F, null, P(X(n).products, (e) => (B(), Y("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => u(e)
			}, [
				j("td", null, [J(z(e.name) + " ", 1), e.description ? (B(), Y("div", pv, z(e.description), 1)) : H("", !0)]),
				j("td", null, z(e.defaultUnitLabel || X(w)("rechnungswerk", s(e.defaultUnitCode))), 1),
				j("td", mv, z(X(Uu)(e.defaultPriceE4)), 1),
				j("td", hv, z(X(Wu)(e.defaultTaxRateBp)), 1),
				j("td", gv, [j("div", _v, [G(X(V), {
					variant: "tertiary",
					"aria-label": X(w)("rechnungswerk", "Löschen"),
					title: X(w)("rechnungswerk", "Löschen"),
					onClick: E((t) => f(e), ["stop"])
				}, {
					icon: O(() => [G(Ld, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, fv))), 128))])])])) : H("", !0),
			G(av, {
				open: r.value,
				product: i.value,
				saving: X(n).loading,
				onClose: c[0] ||= (e) => r.value = !1,
				onSave: d
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			G(jp, {
				open: a.value !== null,
				name: X(w)("rechnungswerk", "Produkt löschen"),
				message: a.value ? X(w)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: X(w)("rechnungswerk", "Löschen"),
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
}), yv = {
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
}, bv = ["aria-hidden", "aria-label"], xv = [
	"fill",
	"width",
	"height"
], Sv = { key: 0 };
function Cv(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Sv, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, xv))], 16, bv);
}
var wv = /*#__PURE__*/ Z(yv, [["render", Cv]]), Tv = { class: "snippet-modal" }, Ev = { class: "field" }, Dv = ["placeholder"], Ov = { class: "field-row" }, kv = { class: "field" }, Av = ["value"], jv = { class: "field" }, Mv = ["value"], Nv = { class: "field" }, Pv = { class: "hint" }, Fv = { class: "actions" }, Iv = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: n }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = n, s = q(null), c = ie({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), l = I(() => a.snippet ? w("rechnungswerk", "Textbaustein bearbeiten") : w("rechnungswerk", "Textbaustein anlegen")), u = I(() => c.label.trim() !== "");
		_(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, vt(() => s.value?.focus());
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
		return (n, a) => e.open ? (B(), t(X(Mt), {
			key: 0,
			name: l.value,
			onKeydown: a[6] ||= xt((e) => X(Js)(e, () => n.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => n.$emit("close")
		}, {
			default: O(() => [j("div", Tv, [
				j("h2", null, z(l.value), 1),
				j("label", Ev, [j("span", null, z(X(w)("rechnungswerk", "Name")) + " *", 1), M(j("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: X(w)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, Dv), [[b, c.label]])]),
				j("div", Ov, [j("label", kv, [j("span", null, z(X(w)("rechnungswerk", "Dokument")), 1), M(j("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(B(), Y(F, null, P(r, (e) => j("option", {
					key: e,
					value: e
				}, z(X(w)("rechnungswerk", X(bu)[e])), 9, Av)), 64))], 512), [[ke, c.docType]])]), j("label", jv, [j("span", null, z(X(w)("rechnungswerk", "Textbereich")), 1), M(j("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(B(), Y(F, null, P(i, (e) => j("option", {
					key: e,
					value: e
				}, z(X(w)("rechnungswerk", X(xu)[e])), 9, Mv)), 64))], 512), [[ke, c.slot]])])]),
				j("label", Nv, [j("span", null, z(X(w)("rechnungswerk", "Text")), 1), M(j("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[b, c.content]])]),
				G(X(_t), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				j("p", Pv, z(X(w)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				j("div", Fv, [G(X(V), { onClick: a[5] ||= (e) => n.$emit("close") }, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), G(X(V), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : H("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), Lv = { class: "rw-view" }, Rv = { class: "rw-view__head" }, zv = { class: "rw-muted rw-intro" }, Bv = {
	key: 2,
	class: "rw-snippet-groups"
}, Vv = { class: "rw-snippet-group__head" }, Hv = { class: "rw-table-wrap" }, Uv = { class: "rw-table" }, Wv = ["onClick"], Gv = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, Kv = { class: "rw-snippet-actions" }, qv = { class: "rw-actions" }, Jv = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "TextSnippetsView",
	setup(e) {
		let n = hh(), r = ["invoice", "quote"], i = ["opening", "closing"], a = I(() => {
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
		}), o = q(!1), s = q(null), c = q(null), l = q("");
		function u(e, t) {
			let n = e.message ?? t;
			l.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		Nt(() => {
			n.fetchAll().catch((e) => u(e, w("rechnungswerk", "Laden fehlgeschlagen")));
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
					await n.update(e.id, { isDefault: !0 });
				} catch (e) {
					u(e, w("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function m(e) {
			l.value = "";
			try {
				s.value ? await n.update(s.value.id, e) : await n.create(e), o.value = !1;
			} catch (e) {
				u(e, w("rechnungswerk", "Speichern fehlgeschlagen"));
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
					await n.remove(e.id);
				} catch (e) {
					u(e, w("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, r) => (B(), Y("div", Lv, [
			j("div", Rv, [j("h2", null, z(X(w)("rechnungswerk", "Textbausteine")), 1), G(X(V), {
				variant: "primary",
				onClick: d
			}, {
				icon: O(() => [G(Fc, { size: 20 })]),
				default: O(() => [J(" " + z(X(w)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			j("p", zv, z(X(w)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : H("", !0),
			!X(n).loading && X(n).snippets.length === 0 ? (B(), t(X(Rt), {
				key: 1,
				name: X(w)("rechnungswerk", "Noch keine Textbausteine"),
				description: X(w)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: O(() => [G(vo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : X(n).snippets.length > 0 ? (B(), Y("div", Bv, [(B(!0), Y(F, null, P(a.value, (e) => (B(), Y("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [j("h3", Vv, [
				J(z(X(w)("rechnungswerk", X(bu)[e.docType])) + " ", 1),
				r[2] ||= j("span", { class: "rw-snippet-group__sep" }, "–", -1),
				J(" " + z(X(w)("rechnungswerk", X(xu)[e.slot])), 1)
			]), j("div", Hv, [j("table", Uv, [j("tbody", null, [(B(!0), Y(F, null, P(e.items, (e) => (B(), Y("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => f(e)
			}, [j("td", null, [j("strong", null, z(e.label), 1), e.content ? (B(), Y("div", Gv, z(e.content), 1)) : H("", !0)]), j("td", Kv, [j("div", qv, [G(X(V), {
				variant: "tertiary",
				"aria-label": e.isDefault ? X(w)("rechnungswerk", "Standard-Vorlage") : X(w)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? X(w)("rechnungswerk", "Standard-Vorlage") : X(w)("rechnungswerk", "Als Standard festlegen"),
				onClick: E((t) => p(e), ["stop"])
			}, {
				icon: O(() => [e.isDefault ? (B(), t(As, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (B(), t(wv, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), G(X(V), {
				variant: "tertiary",
				"aria-label": X(w)("rechnungswerk", "Löschen"),
				title: X(w)("rechnungswerk", "Löschen"),
				onClick: E((t) => h(e), ["stop"])
			}, {
				icon: O(() => [G(Ld, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, Wv))), 128))])])])]))), 128))])) : H("", !0),
			G(Iv, {
				open: o.value,
				snippet: s.value,
				saving: X(n).loading,
				onClose: r[0] ||= (e) => o.value = !1,
				onSave: m
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			G(jp, {
				open: c.value !== null,
				name: X(w)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? X(w)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: X(w)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-c438c8e2"]]), Yv = {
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
}, Xv = ["aria-hidden", "aria-label"], Zv = [
	"fill",
	"width",
	"height"
], Qv = { key: 0 };
function $v(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Qv, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, Zv))], 16, Xv);
}
var ey = /*#__PURE__*/ Z(Yv, [["render", $v]]), ty = { class: "customer-modal" }, ny = { class: "form-section" }, ry = { class: "row" }, iy = { class: "field" }, ay = { class: "field" }, oy = { class: "row" }, sy = { class: "field" }, cy = { class: "field" }, ly = { class: "hint" }, uy = { class: "form-section" }, dy = { class: "field" }, fy = ["placeholder"], py = { class: "hint" }, my = { class: "field" }, hy = { class: "row" }, gy = { class: "field" }, _y = { class: "field" }, vy = { class: "row" }, yy = { class: "field" }, by = { class: "form-section" }, xy = { class: "row" }, Sy = { class: "field" }, Cy = { class: "field" }, wy = { class: "field" }, Ty = { class: "form-section" }, Ey = { class: "field" }, Dy = { class: "row" }, Oy = { class: "field" }, ky = { class: "field" }, Ay = { class: "field" }, jy = { class: "form-section" }, My = { class: "row" }, Ny = { class: "field" }, Py = { class: "field" }, Fy = { value: "" }, Iy = ["value"], Ly = { class: "field" }, Ry = { class: "actions" }, zy = /*#__PURE__*/ Z(/* @__PURE__ */ R({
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
		let r = Pu(), i = e, a = n, o = q(null), s = () => ({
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
		}), c = ie(s()), l = q(""), u = q(""), d = I(() => i.customer ? w("rechnungswerk", "Kunde bearbeiten") : w("rechnungswerk", "Kunde anlegen")), f = I(() => {
			let e = c.customerNumber.trim().toLowerCase();
			return e !== "" && (i.takenNumbers ?? []).includes(e);
		}), p = I(() => c.customerNumber.trim() !== "" && c.name.trim() !== "" && !f.value);
		_(() => i.open, (e) => {
			if (!e) return;
			let t = i.customer;
			Object.assign(c, s()), t ? (c.customerNumber = t.customerNumber ?? "", c.name = t.name ?? "", c.vatId = t.vatId ?? "", c.supplierNumber = t.supplierNumber ?? "", c.addressAddition = t.addressAddition ?? "", c.address = t.address ?? "", c.postalCode = t.postalCode ?? "", c.city = t.city ?? "", c.country = t.country ?? "DE", c.contactPerson = t.contactPerson ?? "", c.phone = t.phone ?? "", c.email = t.email ?? "", c.bankAccountHolder = t.bankAccountHolder ?? "", c.iban = t.iban ?? "", c.bic = t.bic ?? "", c.bankName = t.bankName ?? "", c.note = t.note ?? "", l.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), u.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : i.prefill && Object.assign(c, {
				...s(),
				...m(i.prefill)
			}), vt(() => o.value?.focus());
		}, { immediate: !0 });
		function m(e) {
			let t = {};
			for (let [n, r] of Object.entries(e)) typeof r == "string" && (t[n] = r);
			return t;
		}
		function h(e) {
			let t = e.trim();
			return t === "" ? null : t;
		}
		function g() {
			p.value && a("save", {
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
				defaultPaymentTermDays: String(l.value).trim() === "" ? null : Math.max(0, Number(l.value)),
				defaultTaxRateBp: u.value === "" ? null : Number(u.value),
				note: h(c.note)
			});
		}
		return (n, i) => e.open ? (B(), t(X(Mt), {
			key: 0,
			name: d.value,
			onKeydown: i[20] ||= xt((e) => X(Js)(e, () => n.$emit("close")), ["esc"]),
			onClose: i[21] ||= (e) => n.$emit("close")
		}, {
			default: O(() => [j("div", ty, [
				j("h2", null, z(d.value), 1),
				j("div", ny, [
					j("h3", null, z(X(w)("rechnungswerk", "Stammdaten")), 1),
					j("div", ry, [j("label", iy, [j("span", null, z(X(w)("rechnungswerk", "Kundennr.")) + " *", 1), M(j("input", {
						ref_key: "numberInput",
						ref: o,
						"onUpdate:modelValue": i[0] ||= (e) => c.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.customerNumber]])]), j("label", ay, [j("span", null, z(X(w)("rechnungswerk", "Name / Firma")) + " *", 1), M(j("input", {
						"onUpdate:modelValue": i[1] ||= (e) => c.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.name]])])]),
					f.value ? (B(), t(X(Q), {
						key: 0,
						type: "error",
						text: X(w)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: c.customerNumber.trim() })
					}, null, 8, ["text"])) : H("", !0),
					j("div", oy, [j("label", sy, [j("span", null, z(X(w)("rechnungswerk", "USt-IdNr.")), 1), M(j("input", {
						"onUpdate:modelValue": i[2] ||= (e) => c.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.vatId]])]), j("label", cy, [
						j("span", null, z(X(w)("rechnungswerk", "Lieferantennummer")), 1),
						M(j("input", {
							"onUpdate:modelValue": i[3] ||= (e) => c.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[b, c.supplierNumber]]),
						j("span", ly, z(X(w)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				j("div", uy, [
					j("h3", null, z(X(w)("rechnungswerk", "Anschrift")), 1),
					j("label", dy, [
						j("span", null, z(X(w)("rechnungswerk", "Adresszusatz")), 1),
						M(j("input", {
							"onUpdate:modelValue": i[4] ||= (e) => c.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: X(w)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, fy), [[b, c.addressAddition]]),
						j("span", py, z(X(w)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					j("label", my, [j("span", null, z(X(w)("rechnungswerk", "Straße & Hausnummer")), 1), M(j("input", {
						"onUpdate:modelValue": i[5] ||= (e) => c.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.address]])]),
					j("div", hy, [j("label", gy, [j("span", null, z(X(w)("rechnungswerk", "PLZ")), 1), M(j("input", {
						"onUpdate:modelValue": i[6] ||= (e) => c.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.postalCode]])]), j("label", _y, [j("span", null, z(X(w)("rechnungswerk", "Ort")), 1), M(j("input", {
						"onUpdate:modelValue": i[7] ||= (e) => c.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.city]])])]),
					j("div", vy, [j("label", yy, [j("span", null, z(X(w)("rechnungswerk", "Land")), 1), G(Of, {
						modelValue: c.country,
						"onUpdate:modelValue": i[8] ||= (e) => c.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				j("div", by, [
					j("h3", null, z(X(w)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					j("div", xy, [j("label", Sy, [j("span", null, z(X(w)("rechnungswerk", "Ansprechpartner")), 1), M(j("input", {
						"onUpdate:modelValue": i[9] ||= (e) => c.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.contactPerson]])]), j("label", Cy, [j("span", null, z(X(w)("rechnungswerk", "Telefon")), 1), M(j("input", {
						"onUpdate:modelValue": i[10] ||= (e) => c.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.phone]])])]),
					j("label", wy, [j("span", null, z(X(w)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), M(j("input", {
						"onUpdate:modelValue": i[11] ||= (e) => c.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[b, c.email]])])
				]),
				j("div", Ty, [
					j("h3", null, z(X(w)("rechnungswerk", "Bankverbindung")), 1),
					j("label", Ey, [j("span", null, z(X(w)("rechnungswerk", "Kontoinhaber")), 1), M(j("input", {
						"onUpdate:modelValue": i[12] ||= (e) => c.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.bankAccountHolder]])]),
					j("div", Dy, [j("label", Oy, [j("span", null, z(X(w)("rechnungswerk", "IBAN")), 1), M(j("input", {
						"onUpdate:modelValue": i[13] ||= (e) => c.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.iban]])]), j("label", ky, [j("span", null, z(X(w)("rechnungswerk", "BIC")), 1), M(j("input", {
						"onUpdate:modelValue": i[14] ||= (e) => c.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.bic]])])]),
					j("label", Ay, [j("span", null, z(X(w)("rechnungswerk", "Bank")), 1), M(j("input", {
						"onUpdate:modelValue": i[15] ||= (e) => c.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[b, c.bankName]])])
				]),
				j("div", jy, [
					j("h3", null, z(X(w)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					j("div", My, [j("label", Ny, [j("span", null, z(X(w)("rechnungswerk", "Zahlungsziel (Tage)")), 1), M(j("input", {
						"onUpdate:modelValue": i[16] ||= (e) => l.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[b, l.value]])]), j("label", Py, [j("span", null, z(X(w)("rechnungswerk", "Standard-Steuersatz")), 1), M(j("select", {
						"onUpdate:modelValue": i[17] ||= (e) => u.value = e,
						class: "input"
					}, [j("option", Fy, z(X(w)("rechnungswerk", "— keine Vorgabe —")), 1), (B(!0), Y(F, null, P(X(r).rateOptions(u.value === "" ? null : Number(u.value)), (e) => (B(), Y("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, z(X(Wu)(e.rateBp)), 9, Iy))), 128))], 512), [[ke, u.value]])])]),
					j("label", Ly, [j("span", null, z(X(w)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), M(j("textarea", {
						"onUpdate:modelValue": i[18] ||= (e) => c.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[b, c.note]])])
				]),
				j("div", Ry, [G(X(V), { onClick: i[19] ||= (e) => n.$emit("close") }, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), G(X(V), {
					variant: "primary",
					disabled: e.saving || !p.value,
					onClick: g
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : H("", !0);
	}
}), [["__scopeId", "data-v-63e0786b"]]), By = { class: "rw-view" }, Vy = { class: "rw-view__head" }, Hy = { class: "rw-view__actions" }, Uy = {
	key: 2,
	class: "rw-table-wrap"
}, Wy = { class: "rw-table" }, Gy = ["onClick"], Ky = { class: "rw-muted" }, qy = {
	key: 0,
	class: "rw-muted"
}, Jy = { class: "rw-col-actions" }, Yy = { class: "rw-actions" }, Xy = { class: "rw-import" }, Zy = { class: "rw-muted" }, Qy = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "CustomersView",
	setup(e) {
		let n = Nf(), r = q(!1), i = q(null), a = q(null), o = q(null), s = q(!1), c = q(""), l = q(""), u = q(!1), d = I(() => n.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function f(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Nt(() => {
			n.fetchAll().catch((e) => f(e, w("rechnungswerk", "Laden fehlgeschlagen")));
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
				i.value ? await n.update(i.value.id, e) : await n.create(e), r.value = !1, a.value = null;
			} catch (e) {
				f(e, w("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				u.value = !1;
			}
		}
		function v(e) {
			o.value = e;
		}
		async function y() {
			let e = o.value;
			if (o.value = null, e) {
				l.value = "";
				try {
					await n.remove(e.id);
				} catch (e) {
					f(e, w("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, f) => (B(), Y("div", By, [
			j("div", Vy, [j("h2", null, z(X(w)("rechnungswerk", "Kunden")), 1), j("div", Hy, [G(X(V), { onClick: h }, {
				icon: O(() => [G(ey, { size: 20 })]),
				default: O(() => [J(" " + z(X(w)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), G(X(V), {
				variant: "primary",
				onClick: p
			}, {
				icon: O(() => [G(Fc, { size: 20 })]),
				default: O(() => [J(" " + z(X(w)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			l.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : H("", !0),
			!X(n).loading && X(n).customers.length === 0 ? (B(), t(X(Rt), {
				key: 1,
				name: X(w)("rechnungswerk", "Noch keine Kunden"),
				description: X(w)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: O(() => [G(ao, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : X(n).customers.length > 0 ? (B(), Y("div", Uy, [j("table", Wy, [j("thead", null, [j("tr", null, [
				j("th", null, z(X(w)("rechnungswerk", "Kundennr.")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Kunde")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Ort")), 1),
				f[5] ||= j("th", { class: "num" }, null, -1)
			])]), j("tbody", null, [(B(!0), Y(F, null, P(X(n).customers, (e) => (B(), Y("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => m(e)
			}, [
				j("td", Ky, z(e.customerNumber), 1),
				j("td", null, [J(z(e.name) + " ", 1), e.contactPerson || e.vatId ? (B(), Y("div", qy, z([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : H("", !0)]),
				j("td", null, z([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				j("td", Jy, [j("div", Yy, [G(X(V), {
					variant: "tertiary",
					"aria-label": X(w)("rechnungswerk", "Löschen"),
					title: X(w)("rechnungswerk", "Löschen"),
					onClick: E((t) => v(e), ["stop"])
				}, {
					icon: O(() => [G(Ld, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, Gy))), 128))])])])) : H("", !0),
			G(zy, {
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
			s.value ? (B(), t(X(Mt), {
				key: 3,
				name: X(w)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: f[2] ||= xt((e) => X(Js)(e, () => s.value = !1), ["esc"]),
				onClose: f[3] ||= (e) => s.value = !1
			}, {
				default: O(() => [j("div", Xy, [j("p", Zy, z(X(w)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), G(Sf, {
					modelValue: c.value,
					"onUpdate:modelValue": f[1] ||= (e) => c.value = e,
					onSelect: g
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : H("", !0),
			G(jp, {
				open: o.value !== null,
				name: X(w)("rechnungswerk", "Kunde löschen"),
				message: o.value ? X(w)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: X(w)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: f[4] ||= (e) => o.value = null,
				onConfirm: y
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-1eff74a5"]]), $y = {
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
}, e2 = ["aria-hidden", "aria-label"], t2 = [
	"fill",
	"width",
	"height"
], n2 = { key: 0 };
function r2(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", n2, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, t2))], 16, e2);
}
var i2 = /*#__PURE__*/ Z($y, [["render", r2]]), a2 = {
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
}, o2 = ["aria-hidden", "aria-label"], s2 = [
	"fill",
	"width",
	"height"
], c2 = { key: 0 };
function l2(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", c2, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, s2))], 16, o2);
}
var u2 = /*#__PURE__*/ Z(a2, [["render", l2]]), d2 = {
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
}, f2 = ["aria-hidden", "aria-label"], p2 = [
	"fill",
	"width",
	"height"
], m2 = { key: 0 };
function h2(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", m2, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, p2))], 16, f2);
}
var g2 = /*#__PURE__*/ Z(d2, [["render", h2]]), _2 = {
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
}, v2 = ["aria-hidden", "aria-label"], y2 = [
	"fill",
	"width",
	"height"
], b2 = { key: 0 };
function x2(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", b2, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, y2))], 16, v2);
}
var S2 = /*#__PURE__*/ Z(_2, [["render", x2]]), C2 = ["aria-label"], w2 = { class: "rw-subnav__group" }, T2 = ["aria-current", "onClick"], E2 = /* @__PURE__ */ R({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: n }) {
		let r = n;
		return (n, i) => (B(), Y("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || X(w)("rechnungswerk", "Bereiche")
		}, [(B(!0), Y(F, null, P(e.groups, (n) => (B(), Y(F, { key: n.label }, [j("div", w2, z(n.label), 1), (B(!0), Y(F, null, P(n.items, (n) => (B(), Y("button", {
			key: n.key,
			type: "button",
			class: K(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === n.key }]),
			"aria-current": e.modelValue === n.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", n.key)
		}, [(B(), t(m(n.icon), { size: 18 })), J(" " + z(n.label), 1)], 10, T2))), 128))], 64))), 128))], 8, C2));
	}
});
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function D2(e, t = {}, n = {}) {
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
var O2 = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", k2 = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", A2 = class extends Error {}, j2 = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-DxIXfaOK.chunk.mjs"), t = await D2(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new A2("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, M2 = class {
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
		return typeof this.buttons == "function" && (Be.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || St(n);
			if (e === 1) {
				let e = qe("Choose");
				t.length === 1 ? e = qe("Choose {file}", { file: i }) : this.multiSelect && (e = st("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? qe("Copy to {target}", { target: i }) : qe("Copy"),
				icon: k2,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? qe("Move to {target}", { target: i }) : qe("Move"),
				icon: O2,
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
		return new j2(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function N2(e) {
	return new M2(e);
}
// src/utils/passwordConfirmation.ts
var P2 = class extends Error {
	constructor() {
		super(w("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function F2() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new P2()));
	});
}
// src/api/mcpKeys.ts
var I2 = N("/apps/rechnungswerk/api/v1/mcp/keys"), L2 = {
	async list() {
		return (await L.get(I2)).data;
	},
	async create(e, t) {
		return await F2(), (await L.post(I2, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await L.delete(`${I2}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function R2(e) {
	try {
		await navigator.clipboard.writeText(e), Ue(w("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		kt(w("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function z2(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(A(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var B2 = ["href"], V2 = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = Ys().buy;
		return (e, n) => X(t) ? (B(), Y("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: X(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, z(X(w)("rechnungswerk", "Mit WerkPlus freischalten")), 9, B2)) : H("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), H2 = { class: "mcp-keys" }, U2 = { class: "mcp-keys__hint" }, W2 = { class: "mcp-keys__block" }, G2 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, K2 = { class: "mcp-keys__row" }, q2 = { class: "mcp-keys__subheading" }, J2 = { class: "mcp-keys__row" }, Y2 = { class: "mcp-keys__block" }, X2 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, Z2 = { class: "mcp-keys__hint" }, Q2 = { class: "mcp-keys__subheading" }, $2 = {
	key: 4,
	class: "mcp-keys__hint"
}, e4 = {
	key: 5,
	class: "mcp-keys__scroll"
}, t4 = { class: "mcp-keys__table" }, n4 = { scope: "col" }, r4 = { scope: "col" }, i4 = { scope: "col" }, a4 = { scope: "col" }, o4 = { class: "hidden-visually" }, s4 = { scope: "row" }, c4 = { class: "mcp-keys__sub" }, l4 = { class: "mcp-keys__sub" }, u4 = {
	key: 0,
	class: "mcp-keys__expired"
}, d4 = { class: "mcp-keys__hint" }, f4 = { class: "mcp-keys__subheading" }, p4 = { class: "mcp-keys__hint" }, m4 = { class: "mcp-keys__code" }, h4 = { class: "mcp-keys__code" }, g4 = { class: "mcp-keys__hint" }, _4 = { key: 0 }, v4 = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "McpKeysSettings",
	setup(e) {
		let n = q(null), r = q(!1), i = q(""), a = q(""), o = q(""), s = q(!1), c = q(""), l = q(null), u = I(() => w("rechnungswerk", "DEIN_SCHLÜSSEL")), d = I(() => `claude mcp add --transport http rechnungswerk ${n.value?.url ?? ""} --header "Authorization: Bearer ${u.value}"`), f = I(() => JSON.stringify({ mcpServers: { rechnungswerk: {
			url: n.value?.url ?? "",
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
				n.value = await L2.list();
			} catch (e) {
				let { status: t, message: n } = p(e);
				i.value = t === 403 && n ? n : w("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function h() {
			try {
				n.value = await L2.list();
			} catch {
				kt(w("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function g() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await L2.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await h();
				} catch (e) {
					let { status: t, message: n } = p(e);
					e instanceof P2 ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : kt(w("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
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
					await L2.revoke(e.id), l.value = null, await h();
				} catch {
					kt(w("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return Nt(m), Xe(() => {
			c.value = "";
		}), (e, p) => (B(), Y("div", H2, [
			j("p", U2, z(X(w)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : H("", !0),
			n.value ? (B(), Y(F, { key: 1 }, [
				n.value.licensed ? n.value.enabled ? H("", !0) : (B(), t(X(Q), {
					key: 1,
					type: "info",
					text: X(w)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (B(), t(X(Q), {
					key: 0,
					type: "info"
				}, {
					default: O(() => [j("p", null, z(X(w)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), G(V2)]),
					_: 1
				})),
				j("div", W2, [j("label", G2, z(X(w)("rechnungswerk", "Server-Adresse")), 1), j("div", K2, [G(X(pt), {
					id: "mcp-keys-url",
					modelValue: n.value.url,
					labelOutside: !0,
					label: X(w)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), G(X(V), {
					disabled: n.value.url === "",
					onClick: p[0] ||= (e) => X(R2)(n.value.url)
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				j("h4", q2, z(X(w)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? H("", !0) : (B(), t(X(Q), {
					key: 2,
					type: "success"
				}, {
					default: O(() => [j("p", null, z(X(w)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), j("div", J2, [
						G(X(pt), {
							modelValue: c.value,
							labelOutside: !0,
							label: X(w)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						G(X(V), { onClick: p[1] ||= (e) => X(R2)(c.value) }, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						G(X(V), { onClick: p[2] ||= (e) => c.value = "" }, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (B(), t(X(Q), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : H("", !0),
				j("div", Y2, [j("label", X2, z(X(w)("rechnungswerk", "Name des Schlüssels")), 1), G(X(pt), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": p[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: X(w)("rechnungswerk", "Name des Schlüssels"),
					placeholder: X(w)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: xt(g, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				G(X(_t), {
					modelValue: s.value,
					"onUpdate:modelValue": p[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				j("p", Z2, z(X(w)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				G(X(V), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: g
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				j("h4", Q2, z(X(w)("rechnungswerk", "Deine Schlüssel")), 1),
				n.value.keys.length === 0 ? (B(), Y("p", $2, z(X(w)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (B(), Y("div", e4, [j("table", t4, [j("thead", null, [j("tr", null, [
					j("th", n4, z(X(w)("rechnungswerk", "Name")), 1),
					j("th", r4, z(X(w)("rechnungswerk", "Läuft ab")), 1),
					j("th", i4, z(X(w)("rechnungswerk", "Zuletzt benutzt")), 1),
					j("th", a4, [j("span", o4, z(X(w)("rechnungswerk", "Aktionen")), 1)])
				])]), j("tbody", null, [(B(!0), Y(F, null, P(n.value.keys, (e) => (B(), Y("tr", { key: e.id }, [
					j("th", s4, [
						J(z(e.name) + " ", 1),
						j("span", c4, z(e.readOnly ? X(w)("rechnungswerk", "Nur lesen") : X(w)("rechnungswerk", "Lesen und schreiben")), 1),
						j("span", l4, z(X(w)("rechnungswerk", "Erstellt")) + " " + z(X(z2)(e.createdAt)), 1)
					]),
					j("td", null, [e.expired ? (B(), Y("span", u4, z(X(w)("rechnungswerk", "Abgelaufen")), 1)) : (B(), Y(F, { key: 1 }, [J(z(X(z2)(e.expiresAt)), 1)], 64))]),
					j("td", null, z(e.lastUsedAt === null ? X(w)("rechnungswerk", "Noch nie") : X(z2)(e.lastUsedAt)), 1),
					j("td", null, [G(X(V), {
						disabled: r.value,
						onClick: (t) => l.value = e
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				j("p", d4, z(X(w)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(n.value.maxKeys) })) + " " + z(X(w)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(n.value.keyDays) })), 1),
				j("h4", f4, z(X(w)("rechnungswerk", "Werkzeug einrichten")), 1),
				j("p", p4, z(X(w)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: u.value })), 1),
				p[7] ||= j("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				j("pre", m4, z(d.value), 1),
				p[8] ||= j("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				j("pre", h4, z(f.value), 1),
				p[9] ||= j("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				j("p", g4, z(X(w)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : H("", !0),
			G(X(Ye), {
				open: l.value !== null,
				name: X(w)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": p[6] ||= (e) => l.value = null
			}, {
				actions: O(() => [G(X(V), {
					disabled: r.value,
					onClick: p[5] ||= (e) => l.value = null
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), G(X(V), {
					variant: "error",
					disabled: r.value,
					onClick: _
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: O(() => [l.value === null ? H("", !0) : (B(), Y("p", _4, z(X(w)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), y4 = { class: "rw-view rw-view--narrow" }, b4 = { class: "rw-mysettings-title" }, x4 = {
	key: 1,
	class: "rw-settingspage"
}, S4 = { class: "rw-settingspage__content" }, C4 = { class: "rw-section" }, w4 = { class: "rw-hint" }, T4 = { class: "rw-form-row" }, E4 = { class: "rw-field" }, D4 = { class: "rw-field" }, O4 = { class: "rw-field" }, k4 = { class: "rw-mysettings-actions" }, A4 = { class: "rw-section" }, j4 = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "MyContactView",
	setup(e) {
		let n = q(null), r = q(""), i = q(""), a = q(!1), o = q("ansprechpartner"), s = [{
			label: w("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: w("rechnungswerk", "Ansprechpartner"),
				icon: g2
			}, {
				key: "ki",
				label: w("rechnungswerk", "KI-Zugriff"),
				icon: S2
			}]
		}];
		Nt(async () => {
			try {
				n.value = await gh();
			} catch (e) {
				r.value = e.message ?? w("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await gf();
				n.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				r.value = e.message ?? w("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (n.value) {
				r.value = "", i.value = "", a.value = !0;
				try {
					n.value = await _h(n.value), i.value = w("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? w("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (B(), Y("div", y4, [
			j("h2", b4, z(X(w)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : H("", !0),
			n.value ? (B(), Y("div", x4, [G(E2, {
				groups: s,
				modelValue: o.value,
				ariaLabel: X(w)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), j("div", S4, [M(j("section", C4, [
				j("h3", null, z(X(w)("rechnungswerk", "Ansprechpartner")), 1),
				j("p", w4, z(X(w)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (B(), t(X(Q), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : H("", !0),
				j("div", T4, [
					j("label", E4, [j("span", null, z(X(w)("rechnungswerk", "Name")), 1), M(j("input", {
						"onUpdate:modelValue": u[1] ||= (e) => n.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, n.value.person]])]),
					j("label", D4, [j("span", null, z(X(w)("rechnungswerk", "Telefon")), 1), M(j("input", {
						"onUpdate:modelValue": u[2] ||= (e) => n.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, n.value.phone]])]),
					j("label", O4, [j("span", null, z(X(w)("rechnungswerk", "E-Mail")), 1), M(j("input", {
						"onUpdate:modelValue": u[3] ||= (e) => n.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[b, n.value.email]])])
				]),
				j("div", k4, [G(X(V), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: O(() => [G(i2, { size: 20 })]),
					default: O(() => [J(" " + z(X(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), G(X(V), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: O(() => [G(u2, { size: 20 })]),
					default: O(() => [J(" " + z(X(w)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[D, o.value === "ansprechpartner"]]), M(j("section", A4, [j("h3", null, z(X(w)("rechnungswerk", "KI-Zugriff")), 1), G(v4)], 512), [[D, o.value === "ki"]])])])) : H("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function M4(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var N4 = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, P4 = {}, F4 = {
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
		return { "background-image": `url(${L4(this.white, this.grey, this.size)})` };
	} }
};
function I4(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function L4(e, t, n) {
	let r = `${e},${t},${n}`;
	if (P4[r]) return P4[r];
	let i = I4(e, t, n);
	return P4[r] = i, i;
}
M4(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), F4.render = function(e, t, n, r, i, a) {
	return B(), Y("div", {
		class: "vc-checkerboard",
		style: et(a.bgStyle)
	}, null, 4);
}, F4.__file = "src/components/checkboard/checkboard.vue", F4.install = N4;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var R4 = {
	name: "Alpha",
	components: { Checkboard: F4 },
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
}, z4 = { class: "vc-alpha" }, B4 = { class: "vc-alpha-checkboard-wrap" }, V4 = [/* @__PURE__ */ j("div", { class: "vc-alpha-picker" }, null, -1)];
M4(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), R4.render = function(e, t, n, r, i, a) {
	let o = It("Checkboard");
	return B(), Y("div", z4, [
		j("div", B4, [G(o)]),
		j("div", {
			class: "vc-alpha-gradient",
			style: et({ background: a.gradientColor })
		}, null, 4),
		j("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
		}, [j("div", {
			class: "vc-alpha-pointer",
			style: et({ left: `${a.colors.a * 100}%` })
		}, V4, 4)], 544)
	]);
}, R4.__file = "src/components/alpha/alpha.vue", R4.install = N4;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function H4(e, t) {
	W4(e) && (e = "100%");
	var n = G4(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : (e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t)), e);
}
function U4(e) {
	return Math.min(1, Math.max(0, e));
}
function W4(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function G4(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function K4(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function q4(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function J4(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function Y4(e, t, n) {
	return {
		r: H4(e, 255) * 255,
		g: H4(t, 255) * 255,
		b: H4(n, 255) * 255
	};
}
function X4(e, t, n) {
	e = H4(e, 255), t = H4(t, 255), n = H4(n, 255);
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
function Z4(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Q4(e, t, n) {
	var r, i, a;
	if (e = H4(e, 360), t = H4(t, 100), n = H4(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = Z4(s, o, e + 1 / 3), i = Z4(s, o, e), a = Z4(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function $4(e, t, n) {
	e = H4(e, 255), t = H4(t, 255), n = H4(n, 255);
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
function e3(e, t, n) {
	e = H4(e, 360) * 6, t = H4(t, 100), n = H4(n, 100);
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
function t3(e, t, n, r) {
	var i = [
		J4(Math.round(e).toString(16)),
		J4(Math.round(t).toString(16)),
		J4(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function n3(e, t, n, r, i) {
	var a = [
		J4(Math.round(e).toString(16)),
		J4(Math.round(t).toString(16)),
		J4(Math.round(n).toString(16)),
		J4(r3(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function r3(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function i3(e) {
	return a3(e) / 255;
}
function a3(e) {
	return parseInt(e, 16);
}
function o3(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var s3 = {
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
function c3(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = p3(e)), typeof e == "object" && (m3(e.r) && m3(e.g) && m3(e.b) ? (t = Y4(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : m3(e.h) && m3(e.s) && m3(e.v) ? (r = q4(e.s), i = q4(e.v), t = e3(e.h, r, i), o = !0, s = "hsv") : m3(e.h) && m3(e.s) && m3(e.l) && (r = q4(e.s), a = q4(e.l), t = Q4(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = K4(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var l3 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", u3 = `[\\s|\\(]+(${l3})[,|\\s]+(${l3})[,|\\s]+(${l3})\\s*\\)?`, d3 = `[\\s|\\(]+(${l3})[,|\\s]+(${l3})[,|\\s]+(${l3})[,|\\s]+(${l3})\\s*\\)?`, f3 = {
	CSS_UNIT: new RegExp(l3),
	rgb: RegExp("rgb" + u3),
	rgba: RegExp("rgba" + d3),
	hsl: RegExp("hsl" + u3),
	hsla: RegExp("hsla" + d3),
	hsv: RegExp("hsv" + u3),
	hsva: RegExp("hsva" + d3),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function p3(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if (s3[e]) e = s3[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = f3.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = f3.rgba.exec(e), n ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = f3.hsl.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = f3.hsla.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = f3.hsv.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = f3.hsva.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = f3.hex8.exec(e), n ? {
		r: a3(n[1]),
		g: a3(n[2]),
		b: a3(n[3]),
		a: i3(n[4]),
		format: t ? "name" : "hex8"
	} : (n = f3.hex6.exec(e), n ? {
		r: a3(n[1]),
		g: a3(n[2]),
		b: a3(n[3]),
		format: t ? "name" : "hex"
	} : (n = f3.hex4.exec(e), n ? {
		r: a3(n[1] + n[1]),
		g: a3(n[2] + n[2]),
		b: a3(n[3] + n[3]),
		a: i3(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = f3.hex3.exec(e), n ? {
		r: a3(n[1] + n[1]),
		g: a3(n[2] + n[2]),
		b: a3(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1)))))))));
}
function m3(e) {
	return !!f3.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var h3 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = o3(t)), this.originalInput = t;
		var r = c3(t);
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
		return this.a = K4(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = $4(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = $4(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = X4(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = X4(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), t3(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), n3(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(H4(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(H4(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + t3(this.r, this.g, this.b, !1), t = 0, n = Object.entries(s3); t < n.length; t++) {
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
		return n.l += t / 100, n.l = U4(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = U4(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = U4(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = U4(n.s), new e(n);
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
function g3(...e) {
	return new h3(...e);
}
function _3(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? g3(e.hsl) : e && e.hex && e.hex.length > 0 ? g3(e.hex) : e && e.hsv ? g3(e.hsv) : e && e.rgba ? g3(e.rgba) : e && e.rgb ? g3(e.rgb) : g3(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var v3 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: _3(this.modelValue) };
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
		this.val = _3(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = _3(e, t || this.oldHue);
		},
		isValidHex(e) {
			return g3(e).isValid;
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
			return g3(e).getAlpha() === 0;
		}
	}
}, y3 = {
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
}, b3 = { class: "vc-editable-input" }, x3 = ["aria-labelledby"], S3 = ["id", "for"], C3 = { class: "vc-input__desc" };
M4(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), y3.render = function(e, t, n, r, i, a) {
	return B(), Y("div", b3, [
		M(j("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => a.val = e,
			"aria-labelledby": a.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => a.handleKeyDown && a.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => a.update && a.update(...e)
		}, null, 40, x3), [[b, a.val]]),
		j("span", {
			id: a.labelId,
			for: n.label,
			class: "vc-input__label"
		}, z(a.labelSpanText), 9, S3),
		j("span", C3, z(n.desc), 1)
	]);
}, y3.__file = "src/components/editable-input/editable-input.vue", y3.install = N4;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function w3(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var T3 = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = w3(s - a, 0, r), u = w3(c - o, 0, i), d = l / r, f = w3(-(u / i) + 1, 0, 1);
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
}, E3 = /*#__PURE__*/ j("div", { class: "vc-saturation--white" }, null, -1), D3 = /*#__PURE__*/ j("div", { class: "vc-saturation--black" }, null, -1), O3 = [/* @__PURE__ */ j("div", { class: "vc-saturation-circle" }, null, -1)];
M4(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), T3.render = function(e, t, n, r, i, a) {
	return B(), Y("div", {
		ref: "container",
		class: "vc-saturation",
		style: et({ background: a.bgColor }),
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [
		E3,
		D3,
		j("div", {
			class: "vc-saturation-pointer",
			style: et({
				top: a.pointerTop,
				left: a.pointerLeft
			})
		}, O3, 4)
	], 36);
}, T3.__file = "src/components/saturation/saturation.vue", T3.install = N4;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var k3 = {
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
}, A3 = ["aria-valuenow"], j3 = [/* @__PURE__ */ j("div", { class: "vc-hue-picker" }, null, -1)];
M4(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), k3.render = function(e, t, n, r, i, a) {
	return B(), Y("div", { class: K(["vc-hue", [a.directionClass]]) }, [j("div", {
		ref: "container",
		class: "vc-hue-container",
		role: "slider",
		"aria-valuenow": a.colors.hsl.h,
		"aria-valuemin": "0",
		"aria-valuemax": "360",
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [j("div", {
		class: "vc-hue-pointer",
		style: et({
			top: a.pointerTop,
			left: a.pointerLeft
		}),
		role: "presentation"
	}, j3, 4)], 40, A3)], 2);
}, k3.__file = "src/components/hue/hue.vue", k3.install = N4;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var M3 = {
	name: "Chrome",
	components: {
		Saturation: T3,
		Hue: k3,
		Alpha: R4,
		EdIn: y3,
		Checkboard: F4
	},
	mixins: [v3],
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
}, N3 = { class: "vc-chrome-saturation-wrap" }, P3 = { class: "vc-chrome-body" }, F3 = { class: "vc-chrome-controls" }, I3 = { class: "vc-chrome-color-wrap" }, L3 = ["aria-label"], R3 = { class: "vc-chrome-sliders" }, z3 = { class: "vc-chrome-hue-wrap" }, B3 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, V3 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, H3 = { class: "vc-chrome-fields" }, U3 = { class: "vc-chrome-field" }, W3 = { class: "vc-chrome-fields" }, G3 = { class: "vc-chrome-field" }, K3 = { class: "vc-chrome-field" }, q3 = { class: "vc-chrome-field" }, J3 = {
	key: 0,
	class: "vc-chrome-field"
}, Y3 = { class: "vc-chrome-fields" }, X3 = { class: "vc-chrome-field" }, Z3 = { class: "vc-chrome-field" }, Q3 = { class: "vc-chrome-field" }, $3 = {
	key: 0,
	class: "vc-chrome-field"
}, e6 = { class: "vc-chrome-toggle-icon" }, t6 = [/* @__PURE__ */ j("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], n6 = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
M4(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), M3.render = function(e, n, r, i, a, o) {
	let s = It("Saturation"), c = It("Checkboard"), l = It("Hue"), u = It("Alpha"), d = It("EdIn");
	return B(), Y("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: K(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [j("div", N3, [G(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), j("div", P3, [j("div", F3, [j("div", I3, [j("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: et({ background: o.activeColor })
	}, null, 12, L3), r.disableAlpha ? H("v-if", !0) : (B(), t(c, { key: 0 }))]), j("div", R3, [j("div", z3, [G(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? H("v-if", !0) : (B(), Y("div", B3, [G(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? H("v-if", !0) : (B(), Y("div", V3, [
		M(j("div", H3, [H(" hex "), j("div", U3, [o.hasAlpha ? H("v-if", !0) : (B(), t(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (B(), t(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : H("v-if", !0)])], 512), [[D, a.fieldsIndex === "hex"]]),
		M(j("div", W3, [
			H(" rgba "),
			j("div", G3, [G(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			j("div", K3, [G(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			j("div", q3, [G(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? H("v-if", !0) : (B(), Y("div", J3, [G(d, {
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
		], 512), [[D, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		M(j("div", Y3, [
			H(" hsla "),
			j("div", X3, [G(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			j("div", Z3, [G(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			j("div", Q3, [G(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? H("v-if", !0) : (B(), Y("div", $3, [G(d, {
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
		], 512), [[D, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		H(" btn "),
		j("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: n[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [j("div", e6, [(B(), Y("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: n[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: n[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: n[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, t6, 32))]), M(j("div", n6, null, 512), [[D, a.highlight]])]),
		H(" btn ")
	]))])], 2);
}, M3.__file = "src/components/chrome/chrome.vue", M3.install = N4, pe(Re);
var r6 = class {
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
}, i6 = new r6(182, 70, 157, e("Purple")), a6 = new r6(221, 203, 85, e("Gold")), o6 = new r6(0, 130, 201, e("Nextcloud blue")), s6 = new r6(0, 0, 0, e("Black")), c6 = new r6(255, 255, 255, e("White")), l6 = [
	i6,
	new r6(191, 103, 139, e("Rosy brown")),
	new r6(201, 136, 121, e("Feldspar")),
	new r6(211, 169, 103, e("Whiskey")),
	a6,
	new r6(165, 184, 114, e("Olivine")),
	new r6(110, 166, 143, e("Acapulco")),
	new r6(55, 148, 172, e("Boston Blue")),
	o6,
	new r6(45, 115, 190, e("Mariner")),
	new r6(91, 100, 179, e("Blue Violet")),
	new r6(136, 85, 168, e("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
pe(Ke);
var u6 = ["aria-label"], d6 = {
	key: 0,
	class: "color-picker__simple"
}, f6 = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], p6 = ["title"], m6 = [
	"aria-label",
	"name",
	"checked"
], h6 = {
	key: 0,
	class: "color-picker__navigation"
}, g6 = /* @__PURE__ */ Je(/* @__PURE__ */ R({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ We({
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
	emits: /* @__PURE__ */ We(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(r, { emit: i }) {
		let a = nt(r, "modelValue"), s = nt(r, "open"), l = r, u = i, d = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, f = C(), p = q(!1), m = I(() => {
			let t = l.palette;
			for (let e of t) if (typeof e == "string" && !e.match(d) || typeof e == "object" && !e.color?.match(d)) {
				n.error("[NcColorPicker] Invalid palette passed", { color: e }), t = [];
				break;
			}
			return t.length === 0 && (t = l.clearable ? [
				...l6,
				s6,
				c6
			] : [...l6]), t.map((t) => ({
				color: typeof t == "object" ? t.color : t,
				name: typeof t == "object" && t.name ? t.name : e("A color with a HEX value {hex}", { hex: typeof t == "string" ? t : t.color })
			}));
		});
		function h(e) {
			u("submit", a.value), e(), p.value = !1;
		}
		function g(e) {
			e = typeof e == "string" ? e : e.color, l.clearable && a.value === e ? a.value = void 0 : a.value = e;
		}
		function _(e) {
			a.value = e.hex;
		}
		function v(e) {
			return y(e) > .5 ? s6.color : c6.color;
		}
		function y(e) {
			let [t, n, r] = b(e);
			return (.2126 * t + .7152 * n + .0722 * r) / 255;
		}
		function b(e) {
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
		return (n, i) => (B(), t(X(k), {
			shown: s.value,
			"onUpdate:shown": i[3] ||= (e) => s.value = e,
			container: r.container,
			popupRole: "dialog",
			onApplyHide: i[4] ||= (e) => u("closed")
		}, {
			trigger: O((e) => [c(n.$slots, "default", Ct(Tt(e)), void 0, !0)]),
			default: O((n) => [j("div", {
				role: "dialog",
				class: K(["color-picker", {
					"color-picker--advanced-fields": p.value && r.advancedFields,
					"color-picker--clearable": r.clearable
				}]),
				"aria-modal": "true",
				"aria-label": X(e)("Color picker")
			}, [G(o, {
				name: "slide",
				mode: "out-in"
			}, {
				default: O(() => [p.value ? (B(), t(X(M3), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !r.advancedFields,
					modelValue: a.value ?? "#000000",
					"onUpdate:modelValue": _
				}, null, 8, ["disableFields", "modelValue"])) : (B(), Y("div", d6, [(B(!0), Y(F, null, P(m.value, ({ color: e, name: n }, r) => (B(), Y("label", {
					key: r,
					class: K(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === a.value }]),
					style: et({
						backgroundColor: e,
						color: v(e)
					})
				}, [e === a.value ? (B(), t(X(jt), {
					key: 0,
					path: X(De)
				}, null, 8, ["path"])) : H("", !0), j("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": n,
					name: `color-picker-${X(f)}`,
					checked: e === a.value,
					onClick: (t) => g(e)
				}, null, 8, f6)], 6))), 128)), r.clearable ? (B(), Y("label", {
					key: 0,
					class: "color-picker__clear",
					title: X(e)("No color")
				}, [G(X(jt), {
					size: a.value ? 28 : 34,
					path: X(re)
				}, null, 8, ["size", "path"]), j("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": X(e)("No color"),
					name: `color-picker-${X(f)}`,
					checked: !a.value,
					onClick: i[0] ||= (e) => a.value = void 0
				}, null, 8, m6)], 8, p6)) : H("", !0)]))]),
				_: 1
			}), r.paletteOnly ? H("", !0) : (B(), Y("div", h6, [p.value ? (B(), t(X(V), {
				key: 0,
				"aria-label": X(e)("Back"),
				title: X(e)("Back"),
				variant: "tertiary",
				onClick: i[1] ||= (e) => p.value = !1
			}, {
				icon: O(() => [G(X(jt), {
					directional: "",
					path: X(x)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (B(), t(X(V), {
				key: 1,
				"aria-label": X(e)("More options"),
				title: X(e)("More options"),
				variant: "tertiary",
				onClick: i[2] ||= (e) => p.value = !0
			}, {
				icon: O(() => [G(X(jt), { path: X(T) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), G(X(V), {
				variant: "primary",
				onClick: (e) => h(n.hide)
			}, {
				default: O(() => [J(z(X(e)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, u6)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function _6(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var v6 = {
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
}, y6 = ["aria-hidden", "aria-label"], b6 = [
	"fill",
	"width",
	"height"
], x6 = { key: 0 };
function S6(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", x6, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, b6))], 16, y6);
}
var C6 = /*#__PURE__*/ Z(v6, [["render", S6]]), w6 = {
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
}, T6 = ["aria-hidden", "aria-label"], E6 = [
	"fill",
	"width",
	"height"
], D6 = { key: 0 };
function O6(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", D6, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, E6))], 16, T6);
}
var k6 = /*#__PURE__*/ Z(w6, [["render", O6]]), A6 = {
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
}, j6 = ["aria-hidden", "aria-label"], M6 = [
	"fill",
	"width",
	"height"
], N6 = { key: 0 };
function P6(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", N6, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, M6))], 16, j6);
}
var F6 = /*#__PURE__*/ Z(A6, [["render", P6]]), I6 = {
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
}, L6 = ["aria-hidden", "aria-label"], R6 = [
	"fill",
	"width",
	"height"
], z6 = { key: 0 };
function B6(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", z6, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, R6))], 16, L6);
}
var V6 = /*#__PURE__*/ Z(I6, [["render", B6]]), H6 = {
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
}, U6 = ["aria-hidden", "aria-label"], W6 = [
	"fill",
	"width",
	"height"
], G6 = { key: 0 };
function K6(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", G6, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, W6))], 16, U6);
}
var q6 = /*#__PURE__*/ Z(H6, [["render", K6]]), J6 = {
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
}, Y6 = ["aria-hidden", "aria-label"], X6 = [
	"fill",
	"width",
	"height"
], Z6 = { key: 0 };
function Q6(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Z6, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, X6))], 16, Y6);
}
var $6 = /*#__PURE__*/ Z(J6, [["render", Q6]]), eb = {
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
}, tb = ["aria-hidden", "aria-label"], nb = [
	"fill",
	"width",
	"height"
], rb = { key: 0 };
function ib(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", rb, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, nb))], 16, tb);
}
var ab = /*#__PURE__*/ Z(eb, [["render", ib]]), ob = {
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
}, sb = ["aria-hidden", "aria-label"], cb = [
	"fill",
	"width",
	"height"
], lb = { key: 0 };
function ub(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", lb, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, cb))], 16, sb);
}
var db = /*#__PURE__*/ Z(ob, [["render", ub]]), fb = {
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
}, pb = ["aria-hidden", "aria-label"], mb = [
	"fill",
	"width",
	"height"
], hb = { key: 0 };
function gb(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", hb, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, mb))], 16, pb);
}
var _b = /*#__PURE__*/ Z(fb, [["render", gb]]), vb = {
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
}, yb = ["aria-hidden", "aria-label"], bb = [
	"fill",
	"width",
	"height"
], xb = { key: 0 };
function Sb(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", xb, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, bb))], 16, yb);
}
var Cb = /*#__PURE__*/ Z(vb, [["render", Sb]]), wb = {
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
}, Tb = ["aria-hidden", "aria-label"], Eb = [
	"fill",
	"width",
	"height"
], Db = { key: 0 };
function Ob(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Db, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, Eb))], 16, Tb);
}
var kb = /*#__PURE__*/ Z(wb, [["render", Ob]]), Ab = {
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
}, jb = ["aria-hidden", "aria-label"], Mb = [
	"fill",
	"width",
	"height"
], Nb = { key: 0 };
function Pb(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Nb, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, Mb))], 16, jb);
}
var Fb = /*#__PURE__*/ Z(Ab, [["render", Pb]]), Ib = {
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
}, Lb = ["aria-hidden", "aria-label"], Rb = [
	"fill",
	"width",
	"height"
], zb = { key: 0 };
function Bb(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", zb, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, Rb))], 16, Lb);
}
var Vb = /*#__PURE__*/ Z(Ib, [["render", Bb]]), Hb = {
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
}, Ub = ["aria-hidden", "aria-label"], Wb = [
	"fill",
	"width",
	"height"
], Gb = { key: 0 };
function Kb(e, t, n, r, i, a) {
	return B(), Y("span", U(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(B(), Y("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (B(), Y("title", Gb, z(n.title), 1)) : H("", !0), t[1] ||= j("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, Wb))], 16, Ub);
}
var qb = /*#__PURE__*/ Z(Hb, [["render", Kb]]), Jb = () => zs("/api-keys"), Yb = (e, t, n = null) => Bs("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), Xb = (e) => Us(`/api-keys/${e}`), Zb = { class: "rw-api-keys" }, Qb = { class: "rw-hint" }, $b = { class: "rw-api-keys__plaintext" }, e8 = {
	key: 2,
	class: "rw-api-keys__table"
}, t8 = { class: "rw-api-keys__actions-head" }, n8 = { class: "rw-api-keys__scopes" }, r8 = {
	key: 3,
	class: "rw-hint"
}, i8 = { class: "rw-api-keys__modal" }, a8 = { class: "field" }, o8 = ["placeholder"], s8 = { class: "rw-hint" }, c8 = { class: "field" }, l8 = ["value"], u8 = { class: "field" }, d8 = ["placeholder"], f8 = { class: "rw-api-keys__actions" }, p8 = 1e4, m8 = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "ApiKeysSection",
	setup(e) {
		let n = [
			"invoices:create",
			"invoices:commit",
			"invoices:send",
			"invoices:pay",
			"invoices:cancel",
			"invoices:read",
			"invoices:pdf",
			"invoices:delete"
		], r = {
			"invoices:create": w("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": w("rechnungswerk", "Festschreiben"),
			"invoices:send": w("rechnungswerk", "Versenden"),
			"invoices:pay": w("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": w("rechnungswerk", "Stornieren"),
			"invoices:read": w("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": w("rechnungswerk", "PDF abrufen"),
			"invoices:delete": w("rechnungswerk", "Eigene Entwürfe löschen")
		}, i = q([]), a = q(!1), o = q(""), s = q([]), c = q(""), l = q(!1), u = q(""), d = q(""), f = q(!1), p = q(""), m = q(!1), h = q(null), g = q(null), _ = I(() => o.value.trim() !== "" && s.value.length > 0);
		function v(e) {
			return r[e] ?? e;
		}
		function y(e) {
			return e.map(v);
		}
		function x(e) {
			return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
		}
		async function ee() {
			try {
				i.value = await Jb(), u.value = "";
			} catch (e) {
				u.value = e.message ?? w("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function S() {
			l.value = !0, d.value = "", f.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await Yb(o.value.trim(), [...s.value], e);
				p.value = t.plaintext, m.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await ee();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				d.value = t ?? w("rechnungswerk", "Anlegen fehlgeschlagen."), f.value = n === !0;
			} finally {
				l.value = !1;
			}
		}
		async function C() {
			let e = h.value;
			if (h.value = null, e !== null) {
				l.value = !0;
				try {
					await Xb(e), await ee();
				} catch (e) {
					u.value = e.message ?? w("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					l.value = !1;
				}
			}
		}
		async function te() {
			try {
				await navigator.clipboard.writeText(p.value);
			} catch {}
			m.value = !0;
		}
		return Nt(ee), (e, r) => (B(), Y("div", Zb, [
			j("p", Qb, z(X(w)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			u.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : H("", !0),
			p.value ? (B(), t(X(Q), {
				key: 1,
				type: "success"
			}, {
				default: O(() => [
					j("p", null, z(X(w)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					j("p", null, [j("code", $b, z(p.value), 1)]),
					j("p", null, z(X(w)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					G(X(V), { onClick: te }, {
						default: O(() => [J(z(m.value ? X(w)("rechnungswerk", "Kopiert") : X(w)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : H("", !0),
			i.value.length > 0 ? (B(), Y("table", e8, [j("thead", null, [j("tr", null, [
				j("th", null, z(X(w)("rechnungswerk", "Name")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Schlüssel")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Rechte")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Anfragen pro Minute")), 1),
				j("th", null, z(X(w)("rechnungswerk", "Zuletzt verwendet")), 1),
				j("th", null, [j("span", t8, z(X(w)("rechnungswerk", "Aktionen")), 1)])
			])]), j("tbody", null, [(B(!0), Y(F, null, P(i.value, (e) => (B(), Y("tr", {
				key: e.id,
				class: K({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				j("td", null, z(e.name), 1),
				j("td", null, [j("code", null, z(e.keyPrefix) + "…", 1)]),
				j("td", null, [j("span", n8, z(y(e.scopes).join(", ")), 1)]),
				j("td", null, z(e.rateLimit ?? X(w)("rechnungswerk", "Standard (60)")), 1),
				j("td", null, [e.revokedAt === null ? e.lastUsedAt ? (B(), Y(F, { key: 1 }, [J(z(x(e.lastUsedAt)), 1)], 64)) : (B(), Y(F, { key: 2 }, [J(z(X(w)("rechnungswerk", "nie")), 1)], 64)) : (B(), Y(F, { key: 0 }, [J(z(X(w)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				j("td", null, [e.revokedAt === null ? (B(), t(X(V), {
					key: 0,
					variant: "tertiary",
					disabled: l.value,
					onClick: (t) => h.value = e.id
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : H("", !0)])
			], 2))), 128))])])) : (B(), Y("p", r8, z(X(w)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			G(X(V), {
				variant: "primary",
				disabled: l.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: O(() => [J(z(X(w)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (B(), t(X(Mt), {
				key: 4,
				name: X(w)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: O(() => [j("div", i8, [
					j("h3", null, z(X(w)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					j("label", a8, [
						j("span", null, z(X(w)("rechnungswerk", "Name")), 1),
						M(j("input", {
							ref_key: "nameInput",
							ref: g,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: X(w)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, o8), [[b, o.value]]),
						j("span", s8, z(X(w)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					j("div", c8, [j("span", null, z(X(w)("rechnungswerk", "Rechte")), 1), (B(), Y(F, null, P(n, (e) => j("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [M(j("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, l8), [[Ce, s.value]]), J(" " + z(v(e)), 1)])), 64))]),
					j("label", u8, [j("span", null, z(X(w)("rechnungswerk", "Anfragen pro Minute")), 1), M(j("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: p8,
						placeholder: X(w)("rechnungswerk", "Standard: 60")
					}, null, 8, d8), [[b, c.value]])]),
					d.value ? (B(), t(X(Q), {
						key: 0,
						type: "error"
					}, {
						default: O(() => [j("p", null, z(d.value), 1), f.value ? (B(), t(V2, { key: 0 })) : H("", !0)]),
						_: 1
					})) : H("", !0),
					j("div", f8, [G(X(V), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), G(X(V), {
						variant: "primary",
						disabled: l.value || !_.value,
						onClick: S
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : H("", !0),
			G(jp, {
				open: h.value !== null,
				name: X(w)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: X(w)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: X(w)("rechnungswerk", "Widerrufen"),
				onClose: r[6] ||= (e) => h.value = null,
				onConfirm: C
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e6f14bea"]]), h8 = N("/apps/rechnungswerk/api/v1/settings/mcp"), g8 = {
	async get() {
		return (await L.get(h8)).data;
	},
	async setSwitchedOn(e) {
		return (await L.put(h8, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await L.put(h8, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await L.post(`${h8}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await L.post(`${h8}/accesses/${e}/unblock`)).data;
	}
}, _8 = { class: "mcp" }, v8 = { class: "mcp__hint" }, y8 = { class: "mcp__hint mcp__hint--small" }, b8 = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, x8 = { class: "mcp__subheading" }, S8 = { class: "mcp__row" }, C8 = { class: "mcp__hint mcp__hint--small" }, w8 = { class: "mcp__subheading" }, T8 = {
	key: 5,
	class: "mcp__hint"
}, E8 = {
	key: 6,
	class: "mcp__scroll"
}, D8 = { class: "mcp__table" }, O8 = { scope: "col" }, k8 = { scope: "col" }, A8 = { scope: "col" }, j8 = { scope: "col" }, M8 = { scope: "col" }, N8 = { class: "hidden-visually" }, P8 = { scope: "row" }, F8 = { class: "mcp__sub" }, I8 = {
	key: 0,
	class: "mcp__blocked"
}, L8 = { class: "mcp__hint mcp__hint--small" }, R8 = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "McpSettings",
	setup(e) {
		let n = q(null), r = q(!1), i = q(""), a = q(""), o = q(""), s = q("");
		async function c() {
			try {
				n.value = await g8.get(), o.value = String(n.value.keyDays);
			} catch (e) {
				i.value = e.response?.status === 403 ? w("rechnungswerk", "Den KI-Zugriff schalten nur Nextcloud-Administratoren ein.") : w("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function l(e) {
			r.value = !0, a.value = "";
			try {
				n.value = await g8.setSwitchedOn(e);
			} catch (e) {
				a.value = u(e);
			} finally {
				r.value = !1;
			}
		}
		function u(e) {
			return e.response?.data?.error ?? w("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function d() {
			s.value = "";
			let e = Number(o.value);
			if (o.value.trim() === "" || !Number.isInteger(e)) s.value = w("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					n.value = await g8.setKeyDays(e), o.value = String(n.value.keyDays);
				} catch (e) {
					s.value = u(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function f(e) {
			if (e.via === "key") return e.keyName === null ? w("rechnungswerk", "Schlüssel (gelöscht)") : w("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return w("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function p(e, t) {
			r.value = !0, a.value = "";
			try {
				n.value = t ? await g8.blockAccess(e.id) : await g8.unblockAccess(e.id);
			} catch (e) {
				a.value = u(e);
			} finally {
				r.value = !1;
			}
		}
		return Nt(c), (e, c) => (B(), Y("div", _8, [
			j("p", v8, z(X(w)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : H("", !0),
			n.value ? (B(), Y(F, { key: 1 }, [
				n.value.licensed ? H("", !0) : (B(), t(X(Q), {
					key: 0,
					type: "info"
				}, {
					default: O(() => [j("p", null, z(X(w)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), G(V2)]),
					_: 1
				})),
				G(X(_t), {
					modelValue: n.value.switchedOn,
					disabled: r.value || !n.value.licensed && !n.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": l
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				a.value ? (B(), t(X(Q), {
					key: 1,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : H("", !0),
				n.value.switchedOn && n.value.ready ? (B(), t(X(Q), {
					key: 2,
					type: "success"
				}, {
					default: O(() => [j("p", null, z(X(w)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), j("p", null, [j("code", null, z(n.value.resourceUrl), 1)])]),
					_: 1
				})) : n.value.switchedOn && n.value.problems.length ? (B(), t(X(Q), {
					key: 3,
					type: "warning"
				}, {
					default: O(() => [(B(!0), Y(F, null, P(n.value.problems, (e) => (B(), Y("p", {
						key: e,
						class: "mcp__problem"
					}, z(e), 1))), 128))]),
					_: 1
				})) : H("", !0),
				j("p", y8, [J(z(X(w)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), j("a", b8, z(X(w)("rechnungswerk", "Anleitung öffnen")), 1)]),
				j("h4", x8, z(X(w)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				s.value ? (B(), t(X(Q), {
					key: 4,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : H("", !0),
				j("div", S8, [G(X(pt), {
					id: "mcp-key-days",
					modelValue: o.value,
					"onUpdate:modelValue": c[0] ||= (e) => o.value = e,
					class: "mcp__days",
					type: "number",
					min: n.value.minKeyDays,
					max: n.value.maxKeyDays,
					labelOutside: !0,
					label: X(w)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: r.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), G(X(V), {
					disabled: r.value || o.value === String(n.value.keyDays),
					onClick: d
				}, {
					default: O(() => [J(z(X(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				j("p", C8, z(X(w)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(n.value.minKeyDays),
					max: String(n.value.maxKeyDays)
				})), 1),
				j("h4", w8, z(X(w)("rechnungswerk", "Zugänge")), 1),
				n.value.accesses.length === 0 ? (B(), Y("p", T8, z(X(w)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (B(), Y("div", E8, [j("table", D8, [j("thead", null, [j("tr", null, [
					j("th", O8, z(X(w)("rechnungswerk", "Person")), 1),
					j("th", k8, z(X(w)("rechnungswerk", "Seit")), 1),
					j("th", A8, z(X(w)("rechnungswerk", "Zuletzt benutzt")), 1),
					j("th", j8, z(X(w)("rechnungswerk", "Status")), 1),
					j("th", M8, [j("span", N8, z(X(w)("rechnungswerk", "Aktionen")), 1)])
				])]), j("tbody", null, [(B(!0), Y(F, null, P(n.value.accesses, (e) => (B(), Y("tr", { key: e.id }, [
					j("th", P8, [J(z(e.displayName) + " ", 1), j("span", F8, z(f(e)), 1)]),
					j("td", null, z(X(z2)(e.firstSeen)), 1),
					j("td", null, z(X(z2)(e.lastUsed)), 1),
					j("td", null, [e.blockedAt === null ? (B(), Y(F, { key: 1 }, [J(z(X(w)("rechnungswerk", "Aktiv")), 1)], 64)) : (B(), Y("span", I8, z(X(w)("rechnungswerk", "Gesperrt")), 1))]),
					j("td", null, [e.blockedAt === null ? (B(), t(X(V), {
						key: 1,
						disabled: r.value,
						onClick: (t) => p(e, !0)
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (B(), t(X(V), {
						key: 0,
						disabled: r.value,
						onClick: (t) => p(e, !1)
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				j("p", L8, z(X(w)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : H("", !0)
		]));
	}
}), [["__scopeId", "data-v-811d8800"]]), z8 = () => zs("/license"), B8 = (e) => Hs("/license", { key: e }), V8 = () => Bs("/license/trial", {}), H8 = () => Bs("/license/refresh", {}), U8 = () => Us("/license"), W8 = { class: "rw-werkplus" }, G8 = { class: "rw-hint" }, K8 = ["href"], q8 = { key: 0 }, J8 = { key: 1 }, Y8 = ["href"], X8 = {
	key: 6,
	class: "rw-werkplus__facts"
}, Z8 = {
	key: 7,
	class: "rw-hint"
}, Q8 = {
	key: 8,
	class: "rw-field"
}, $8 = ["placeholder"], ex = {
	key: 9,
	class: "rw-hint"
}, tx = { class: "rw-werkplus__actions" }, nx = { class: "rw-werkplus__privacy" }, rx = { class: "rw-werkplus__label" }, ix = { class: "rw-hint" }, ax = { class: "rw-hint" }, ox = { class: "rw-hint" }, sx = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "WerkPlusSettings",
	setup(e) {
		let n = Ys(), r = q(null), i = q(""), a = q(!1), o = q(""), s = q(""), c = q(""), l = q(""), u = q(""), d = q(!1), f = q(!1), p = ["TRIAL_ALREADY_USED"], m = I(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = I(() => r.value?.state === "valid" || r.value?.state === "grace"), g = I(() => r.value?.trial === !0 && h.value), _ = I(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = I(() => r.value?.tier === "werkplus" ? r.value.trial ? w("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : w("rechnungswerk", "Frei")), y = I(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? w("rechnungswerk", "Jetzt kaufen") : "" : w("rechnungswerk", "WerkPlus kaufen");
		}), x = I(() => g.value || _.value), ee = I(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? w("rechnungswerk", "noch 1 Tag") : w("rechnungswerk", "noch {days} Tage", { days: t });
		}), S = I(() => {
			let e = r.value;
			if (!e) return null;
			if (_.value) return {
				type: "warning",
				text: w("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: w("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: w("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? C(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: w("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: w("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
				};
				default: return null;
			}
		});
		function C(e) {
			return new Date(e).toLocaleDateString();
		}
		function te(e) {
			return new Date(e).getTime() <= Date.now();
		}
		function T(e) {
			return new Date(e).toLocaleString();
		}
		async function ne() {
			try {
				r.value = await z8(), o.value = "";
			} catch (e) {
				o.value = e.message ?? w("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function E(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? w("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await ne();
			} finally {
				a.value = !1;
			}
		}
		function re() {
			return u.value = "", E(() => B8(i.value.trim()));
		}
		function ie() {
			return f.value = !1, u.value = "", E(async () => {
				let e = await V8();
				return u.value = e.key, e.status;
			});
		}
		function D() {
			return E(H8);
		}
		function ae() {
			return d.value = !1, u.value = "", E(U8);
		}
		return Nt(ne), (e, p) => (B(), Y("div", W8, [
			j("p", G8, [J(z(X(w)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + z(X(w)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), X(n).features ? (B(), Y("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: X(n).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, z(X(w)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, K8)) : H("", !0)]),
			o.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : H("", !0),
			r.value ? (B(), Y(F, { key: 1 }, [
				r.value.storeTooNew ? (B(), t(X(Q), {
					key: 0,
					type: "warning",
					text: X(w)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : H("", !0),
				S.value ? (B(), t(X(Q), {
					key: 1,
					type: S.value.type,
					text: S.value.text
				}, null, 8, ["type", "text"])) : H("", !0),
				u.value ? (B(), t(X(Q), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: O(() => [
						h.value ? (B(), Y("p", q8, z(X(w)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (B(), Y("p", J8, z(X(w)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						j("p", null, [j("code", null, z(u.value), 1)]),
						j("p", null, z(X(w)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : H("", !0),
				l.value ? (B(), t(X(Q), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : H("", !0),
				s.value ? (B(), t(X(Q), {
					key: 4,
					type: "error"
				}, {
					default: O(() => [j("p", null, z(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && X(n).trial ? (B(), Y("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: X(n).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, z(X(w)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, Y8)) : H("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (B(), t(X(Q), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : H("", !0),
				r.value.keySet ? (B(), Y("dl", X8, [
					j("dt", null, z(X(w)("rechnungswerk", "Tarif")), 1),
					j("dd", null, z(v.value), 1),
					g.value && r.value.licenseValidUntil ? (B(), Y(F, { key: 0 }, [j("dt", null, z(X(w)("rechnungswerk", "Testzeitraum läuft bis")), 1), j("dd", null, z(C(r.value.licenseValidUntil)) + " (" + z(ee.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (B(), Y(F, { key: 1 }, [te(r.value.licenseValidUntil) ? (B(), Y(F, { key: 0 }, [j("dt", null, z(X(w)("rechnungswerk", "Laufzeit")), 1), j("dd", null, z(X(w)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? C(r.value.graceUntil) : "" })), 1)], 64)) : (B(), Y(F, { key: 1 }, [j("dt", null, z(X(w)("rechnungswerk", "Laufzeit bis")), 1), j("dd", null, z(C(r.value.licenseValidUntil)), 1)], 64))], 64)) : H("", !0),
					r.value.licensedEmployees ? (B(), Y(F, { key: 2 }, [j("dt", null, z(X(w)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), j("dd", null, z(r.value.licensedEmployees), 1)], 64)) : H("", !0),
					j("dt", null, z(X(w)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					j("dd", null, z(r.value.lastCheckAt ? T(r.value.lastCheckAt) : X(w)("rechnungswerk", "noch keine")), 1),
					j("dt", null, z(X(w)("rechnungswerk", "Schlüssel")), 1),
					j("dd", null, z(r.value.keyHint), 1)
				])) : H("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (B(), Y("p", Z8, z(X(w)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : H("", !0),
				m.value ? (B(), Y("label", Q8, [j("span", null, z(X(w)("rechnungswerk", "WerkPlus-Schlüssel")), 1), M(j("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? X(w)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, $8), [[b, i.value]])])) : H("", !0),
				x.value ? (B(), Y("p", ex, z(X(w)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : H("", !0),
				j("div", tx, [
					m.value ? (B(), t(X(V), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: re
					}, {
						default: O(() => [J(z(r.value.keySet ? X(w)("rechnungswerk", "Speichern und prüfen") : X(w)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : H("", !0),
					m.value && !r.value.keySet ? (B(), t(X(V), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : H("", !0),
					y.value && X(n).buy ? (B(), t(X(V), {
						key: 2,
						href: X(n).buy,
						target: "_blank"
					}, {
						default: O(() => [J(z(y.value), 1)]),
						_: 1
					}, 8, ["href"])) : H("", !0),
					r.value.keySet && !r.value.storeTooNew ? (B(), t(X(V), {
						key: 3,
						disabled: a.value,
						onClick: D
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : H("", !0),
					m.value && r.value.keySet ? (B(), t(X(V), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : H("", !0)
				]),
				j("div", nx, [
					j("span", rx, z(X(w)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					j("p", ix, z(X(w)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					j("p", ax, z(X(w)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					j("p", ox, [J(z(X(w)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), j("code", null, z(r.value.instanceUuid), 1)])
				])
			], 64)) : H("", !0),
			G(jp, {
				open: f.value,
				name: X(w)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: X(w)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: X(w)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: ie
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			G(jp, {
				open: d.value,
				name: X(w)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: X(w)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: X(w)("rechnungswerk", "Entfernen"),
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
function cx(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function lx(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function ux(e) {
	let t = cx(e);
	return t === null ? "#000000" : lx(t, 1) >= lx(t, 0) ? "#ffffff" : "#000000";
}
function dx(e) {
	let t = cx(e);
	return t !== null && lx(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function fx(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var px = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function mx(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => px[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var hx = { class: "rw-view rw-view--narrow" }, gx = { class: "rw-settings-title" }, _x = {
	key: 0,
	class: "rw-settingspage"
}, vx = { class: "rw-settingspage__content" }, yx = { class: "rw-section" }, bx = { class: "rw-field" }, xx = { class: "rw-field" }, Sx = { class: "rw-form-row" }, Cx = { class: "rw-field" }, wx = { class: "rw-field" }, Tx = { class: "rw-form-row" }, Ex = { class: "rw-field" }, Dx = ["placeholder"], Ox = { class: "rw-field" }, kx = ["placeholder"], Ax = { class: "rw-form-row" }, jx = { class: "rw-field" }, Mx = ["placeholder"], Nx = { class: "rw-field" }, Px = ["placeholder"], Fx = { class: "rw-field" }, Ix = ["placeholder"], Lx = { class: "rw-hint" }, Rx = { class: "rw-form-row" }, zx = { class: "rw-field" }, Bx = { class: "rw-field" }, Vx = { class: "rw-field" }, Hx = { class: "rw-hint" }, Ux = { class: "rw-field" }, Wx = ["value"], Gx = { class: "rw-hint" }, Kx = { class: "rw-section" }, qx = { class: "rw-form-row" }, Jx = { class: "rw-field" }, Yx = { class: "rw-field" }, Xx = { class: "rw-field" }, Zx = { class: "rw-hint" }, Qx = { class: "rw-section" }, $x = { class: "rw-field rw-field--inline" }, e5 = { class: "rw-accent" }, t5 = ["aria-label"], n5 = { class: "rw-field" }, r5 = { class: "rw-accent-preview" }, i5 = { class: "rw-hint" }, a5 = {
	key: 0,
	class: "rw-hint"
}, o5 = { class: "rw-field" }, s5 = { class: "rw-logo" }, c5 = ["src", "alt"], l5 = {
	key: 1,
	class: "rw-logo__empty"
}, u5 = { class: "rw-logo__actions" }, d5 = { class: "rw-hint" }, f5 = { class: "rw-field" }, p5 = { class: "rw-hint" }, m5 = { class: "rw-field" }, h5 = { class: "rw-hint" }, g5 = { class: "rw-field" }, _5 = ["placeholder"], v5 = { class: "rw-hint" }, y5 = { class: "rw-section" }, b5 = { class: "rw-field" }, x5 = { class: "rw-hint" }, S5 = { class: "rw-field" }, C5 = { class: "rw-hint" }, w5 = { class: "rw-field rw-reset-mode" }, T5 = { class: "rw-hint" }, E5 = { class: "rw-section" }, D5 = { class: "rw-field" }, O5 = { class: "rw-hint" }, k5 = { class: "rw-field rw-reset-mode" }, A5 = { class: "rw-hint" }, j5 = { class: "rw-section" }, M5 = { class: "rw-field" }, N5 = { class: "rw-hint" }, P5 = { class: "rw-section" }, F5 = {
	key: 0,
	class: "rw-field"
}, I5 = ["placeholder"], L5 = { class: "rw-hint" }, R5 = {
	key: 1,
	class: "rw-field tax-rate-field"
}, z5 = ["value"], B5 = { class: "rw-field" }, V5 = ["onUpdate:modelValue", "aria-label"], H5 = ["onUpdate:modelValue", "placeholder"], U5 = { class: "rw-hint" }, W5 = { class: "rw-field" }, G5 = ["placeholder"], K5 = { class: "rw-section" }, q5 = { class: "rw-field rw-field--narrow" }, J5 = { class: "rw-hint" }, Y5 = { class: "rw-section" }, X5 = { class: "rw-field" }, Z5 = { class: "rw-hint" }, Q5 = { class: "rw-form-row" }, $5 = { class: "rw-field" }, e7 = { class: "rw-field" }, t7 = { class: "rw-section" }, n7 = { class: "rw-field" }, r7 = { class: "rw-archive-folder" }, i7 = {
	key: 0,
	class: "rw-archive-folder__path"
}, a7 = {
	key: 1,
	class: "rw-archive-folder__empty"
}, o7 = { class: "rw-field" }, s7 = ["placeholder"], c7 = { class: "rw-hint" }, l7 = { class: "rw-section" }, u7 = { class: "rw-hint" }, d7 = { class: "rw-form-row" }, f7 = { class: "rw-field" }, p7 = { class: "rw-field rw-field--narrow" }, m7 = { class: "rw-field rw-field--narrow" }, h7 = { value: "none" }, g7 = { class: "rw-form-row" }, _7 = { class: "rw-field" }, v7 = { class: "rw-field" }, y7 = ["placeholder"], b7 = { class: "smtp-test" }, x7 = { class: "rw-section" }, S7 = { class: "rw-hint" }, C7 = { class: "rw-form-row" }, w7 = { class: "rw-field" }, T7 = { class: "rw-field rw-field--narrow" }, E7 = { class: "rw-field rw-field--narrow" }, D7 = { class: "rw-form-row" }, O7 = { class: "rw-field" }, k7 = { class: "rw-field" }, A7 = ["placeholder"], j7 = { class: "rw-section" }, M7 = { class: "rw-hint" }, N7 = { class: "rw-section" }, P7 = { class: "rw-hint rw-access-intro" }, F7 = { class: "rw-access-group" }, I7 = { class: "rw-access-label" }, L7 = { class: "rw-hint rw-access-desc" }, R7 = { class: "rw-access-group" }, z7 = { class: "rw-access-label" }, B7 = { class: "rw-hint rw-access-desc" }, V7 = { class: "rw-section" }, H7 = { class: "rw-section" }, U7 = { class: "rw-section" }, W7 = { class: "rw-action-bar" }, G7 = /*#__PURE__*/ Z(/* @__PURE__ */ R({
	__name: "SettingsView",
	setup(e) {
		let n = Kr(), r = Pu(), i = q([]);
		_(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions;
			i.value = e.map((e) => ({
				percentInput: Ku(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let a = q(null), o = [
			{
				value: "left",
				label: w("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: w("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: w("rechnungswerk", "Rechts")
			}
		], s = {
			customerNumber: w("rechnungswerk", "Kundennummer"),
			contactPerson: w("rechnungswerk", "Ansprechpartner"),
			orderNumber: w("rechnungswerk", "Bestellnummer"),
			referenceNumber: w("rechnungswerk", "Referenznummer"),
			buyerReference: w("rechnungswerk", "Leitweg-ID"),
			contractNumber: w("rechnungswerk", "Vertragsnummer"),
			projectReference: w("rechnungswerk", "Projekt"),
			supplierNumber: w("rechnungswerk", "Lieferantennummer")
		}, c = Tu.map((e) => ({
			value: e,
			label: s[e]
		}));
		function l(e, t) {
			a.value && (a.value.infoHidden = _6(a.value.infoHidden, e, t));
		}
		let u = q([]), d = I(() => {
			let e = u.value, t = a.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: w("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), f = I({
			get: () => a.value?.timezone ?? "",
			set(e) {
				a.value && (a.value.timezone = e || null);
			}
		}), p = I(() => !!a.value?.vatId?.trim() || !!a.value?.registerNumber?.trim()), m = I(() => [
			{
				label: w("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: w("rechnungswerk", "Firma"),
						icon: C6
					},
					{
						key: "bank",
						label: w("rechnungswerk", "Bankverbindung"),
						icon: k6
					},
					{
						key: "branding",
						label: w("rechnungswerk", "Branding"),
						icon: F6
					}
				]
			},
			{
				label: w("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: w("rechnungswerk", "Rechnungsnummer"),
						icon: os
					},
					{
						key: "angebotsnummer",
						label: w("rechnungswerk", "Angebotsnummer"),
						icon: V6
					},
					{
						key: "dateiname",
						label: w("rechnungswerk", "PDF-Dateiname"),
						icon: $a
					},
					{
						key: "texte",
						label: w("rechnungswerk", "Standardtexte"),
						icon: q6
					}
				]
			},
			{
				label: w("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: w("rechnungswerk", "Steuer"),
					icon: $6
				}, {
					key: "zahlung",
					label: w("rechnungswerk", "Zahlung"),
					icon: ab
				}]
			},
			{
				label: w("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: w("rechnungswerk", "Versand"),
						icon: db
					},
					{
						key: "smtp",
						label: w("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: _b
					},
					{
						key: "datev",
						label: w("rechnungswerk", "DATEV-Rückmeldung"),
						icon: Cb
					}
				]
			},
			{
				label: w("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: w("rechnungswerk", "Ablage in Nextcloud"),
					icon: kb
				}, {
					key: "zugriff",
					label: w("rechnungswerk", "Zugriff & Administration"),
					icon: Fb
				}]
			},
			{
				label: w("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: w("rechnungswerk", "WerkPlus"),
						icon: Vb
					},
					{
						key: "apikeys",
						label: w("rechnungswerk", "API-Schlüssel"),
						icon: qb
					},
					{
						key: "mcp",
						label: w("rechnungswerk", "KI-Zugriff über MCP"),
						icon: S2
					}
				]
			}
		]), h = q("firma");
		function g() {
			n.push({ name: "text-snippets" });
		}
		let v = q(null), y = q(!1), x = q(""), ee = q(null);
		async function S(e) {
			x.value = e, await vt(), ee.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let C = q(!1), te = q(!1), T = q(!1), ne = q(!1), E = q(!1), re = q(0), ie = q((/* @__PURE__ */ new Date()).getFullYear()), ae = q((/* @__PURE__ */ new Date()).getMonth() + 1), oe = q((/* @__PURE__ */ new Date()).getDate()), se = q(null), ce = q(0), le = q(null), k = q(null), ue = I(() => a.value?.accentColor || "#2c3e50"), de = I(() => ({
			background: ue.value,
			color: ux(ue.value)
		})), fe = I(() => dx(ue.value));
		function A(e) {
			a.value && (a.value.accentColor = e ?? null);
		}
		let pe = q([]), me = q([]), he = q([]), N = q(!1), ge = q(!1), _e = q(""), ve = null, ye = q(""), be = q(""), xe = q(!1), Se = q(""), Ce = q(!1), we = q(!1), Te = I(() => a.value?.logoFileId ? ju(a.value.logoFileId) : ""), Ee = I(() => N.value ? w("rechnungswerk", "Suche läuft\xA0…") : _e.value.trim().length < 2 ? w("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : w("rechnungswerk", "Keine Treffer.")), De = I(() => a.value?.numberResetMode === "continuous" || ie.value === se.value ? re.value : 0), Oe = I(() => De.value + 1), Ae = I(() => {
			if (!a.value) return "";
			let e = k.value && k.value > 0 ? k.value : Oe.value;
			return fx(a.value.numberFormat || "RE-{YYYY}-{####}", e, ie.value, ae.value, oe.value);
		}), je = I(() => {
			if (!a.value) return "";
			let e = a.value.quoteNumberResetMode === "continuous" || ie.value === le.value ? ce.value : 0;
			return fx(a.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ie.value, ae.value, oe.value);
		}), Me = I(() => a.value ? mx(a.value.fileNameFormat || "{nummer}", {
			nummer: Ae.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Nt(async () => {
			try {
				await r.fetch(), Fe();
				let e = await dc();
				pe.value = Ne(e.admins), me.value = Ne(e.users);
			} catch (e) {
				Ye(e, w("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Ne(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Pe(e) {
			_e.value = e, ve && clearTimeout(ve), e.trim().length < 2 ? (he.value = [], N.value = !1) : (N.value = !0, ve = setTimeout(async () => {
				try {
					he.value = await pc(e.trim());
				} catch {
					he.value = [];
				} finally {
					N.value = !1;
				}
			}, 300));
		}
		function Fe() {
			let e = r.settings;
			if (e) {
				re.value = e.numberCounter, se.value = e.numberCounterYear, ce.value = e.quoteNumberCounter, le.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || ie.value === e.numberCounterYear ? e.numberCounter : 0;
					k.value = t + 1;
				}
				v.value = e.archiveFolderPath ?? null, u.value = e.timezones ?? [], a.value = {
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
		function L(e) {
			a.value && (e ? C.value = !0 : a.value.smallBusiness = !1);
		}
		function Ie() {
			C.value = !1, a.value && (a.value.smallBusiness = !0);
		}
		function Le(e) {
			a.value && (e ? te.value = !0 : a.value.datevAutoSend = !1);
		}
		function R() {
			te.value = !1, a.value && (a.value.datevAutoSend = !0);
		}
		function Re(e) {
			a.value && (e ? T.value = !0 : a.value.archiveEnabled = !1);
		}
		function ze() {
			T.value = !1, a.value && (a.value.archiveEnabled = !0);
		}
		function Be(e) {
			a.value && e !== a.value.numberResetMode && (e === "continuous" ? ne.value = !0 : a.value.numberResetMode = "yearly");
		}
		function Ve() {
			ne.value = !1, a.value && (a.value.numberResetMode = "continuous");
		}
		function He(e) {
			a.value && e !== a.value.quoteNumberResetMode && (e === "continuous" ? E.value = !0 : a.value.quoteNumberResetMode = "yearly");
		}
		function Ue() {
			E.value = !1, a.value && (a.value.quoteNumberResetMode = "continuous");
		}
		async function We() {
			let e;
			try {
				e = await N2(w("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: w("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof A2) return;
				Ye(e, w("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				y.value = !0, x.value = "";
				try {
					let t = await Mu(e);
					a.value && (a.value.archiveFolderId = t.archiveFolderId), v.value = t.archiveFolderPath;
				} catch (e) {
					Ye(e, w("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					y.value = !1;
				}
			}
		}
		async function Ge() {
			y.value = !0, x.value = "";
			try {
				await Nu(), a.value && (a.value.archiveFolderId = null, a.value.archiveEnabled = !1), v.value = null;
			} catch (e) {
				Ye(e, w("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				y.value = !1;
			}
		}
		async function Ke() {
			let e;
			try {
				e = await N2(w("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: w("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof A2) return;
				Ye(e, w("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				we.value = !0, x.value = "";
				try {
					let t = await ku(e);
					a.value && (a.value.logoFileId = t.logoFileId);
				} catch (e) {
					Ye(e, w("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					we.value = !1;
				}
			}
		}
		async function qe() {
			we.value = !0, x.value = "";
			try {
				await Au(), a.value && (a.value.logoFileId = null);
			} catch (e) {
				Ye(e, w("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				we.value = !1;
			}
		}
		async function U() {
			if (!a.value) return;
			x.value = "";
			let e = (a.value.numberFormat || "").trim();
			if (a.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				S(w("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = k.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				S(w("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < Oe.value) {
				S(w("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: Oe.value,
					issued: De.value
				}));
				return;
			}
			let n = (a.value.quoteNumberFormat || "").trim();
			if (a.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				S(w("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let o = (a.value.fileNameFormat || "").trim();
			if (o !== "" && !o.includes("{nummer}")) {
				S(w("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let s = [
				{
					value: a.value.contactEmail,
					label: w("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: a.value.smtpFromEmail,
					label: w("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: a.value.datevUploadMail,
					label: w("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of s) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					S(w("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let c = [];
			for (let e of i.value) {
				let t = Gu(e.percentInput);
				if (t === null) {
					S(w("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				c.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!a.value.smallBusiness && !c.some((e) => e.rateBp === a.value.defaultTaxRateBp)) S(w("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				ge.value = !0;
				try {
					let e = { ...a.value };
					e.taxRates = c, t > Oe.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, ye.value !== "" && (e.smtpPassword = ye.value), be.value !== "" && (e.imapPassword = be.value);
					try {
						await r.save(e);
					} catch (e) {
						Ye(e, w("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await fc({
							admins: pe.value.map((e) => e.id),
							users: me.value.map((e) => e.id)
						});
					} catch (e) {
						Ye(e, w("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					ye.value = "", be.value = "", Fe();
				} finally {
					ge.value = !1;
				}
			}
		}
		async function Je() {
			if (a.value?.smtpHost) {
				xe.value = !0, Se.value = "";
				try {
					await Eu({
						host: a.value.smtpHost,
						port: a.value.smtpPort ?? 587,
						security: a.value.smtpSecurity || "starttls",
						user: a.value.smtpUser ?? "",
						password: ye.value
					}), Ce.value = !0, Se.value = w("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					Ce.value = !1, Se.value = e.message ?? w("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					xe.value = !1;
				}
			}
		}
		function Ye(e, t) {
			S(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, n) => (B(), Y("div", hx, [
			j("h2", gx, z(X(w)("rechnungswerk", "Verwaltung")), 1),
			j("div", {
				ref_key: "errorAnchor",
				ref: ee
			}, [x.value ? (B(), t(X(Q), {
				key: 0,
				type: "error",
				text: x.value
			}, null, 8, ["text"])) : H("", !0)], 512),
			a.value ? (B(), Y("div", _x, [G(E2, {
				groups: m.value,
				modelValue: h.value,
				ariaLabel: X(w)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": n[0] ||= (e) => h.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), j("div", vx, [
				M(j("section", yx, [
					j("h3", null, z(X(w)("rechnungswerk", "Firma")), 1),
					j("label", bx, [j("span", null, z(X(w)("rechnungswerk", "Firmenname")), 1), M(j("input", {
						"onUpdate:modelValue": n[1] ||= (e) => a.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.companyName]])]),
					j("label", xx, [j("span", null, z(X(w)("rechnungswerk", "Adresse")), 1), M(j("textarea", {
						"onUpdate:modelValue": n[2] ||= (e) => a.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[b, a.value.companyAddress]])]),
					j("div", Sx, [j("label", Cx, [j("span", null, z(X(w)("rechnungswerk", "USt-IdNr.")), 1), M(j("input", {
						"onUpdate:modelValue": n[3] ||= (e) => a.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.vatId]])]), j("label", wx, [j("span", null, z(X(w)("rechnungswerk", "Steuernummer")), 1), M(j("input", {
						"onUpdate:modelValue": n[4] ||= (e) => a.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.taxNumber]])])]),
					j("div", Tx, [j("label", Ex, [j("span", null, z(X(w)("rechnungswerk", "Registergericht")), 1), M(j("input", {
						"onUpdate:modelValue": n[5] ||= (e) => a.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: X(w)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, Dx), [[b, a.value.registerCourt]])]), j("label", Ox, [j("span", null, z(X(w)("rechnungswerk", "Registernummer")), 1), M(j("input", {
						"onUpdate:modelValue": n[6] ||= (e) => a.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: X(w)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, kx), [[b, a.value.registerNumber]])])]),
					j("div", Ax, [j("label", jx, [j("span", null, z(X(w)("rechnungswerk", "Sitz")), 1), M(j("input", {
						"onUpdate:modelValue": n[7] ||= (e) => a.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: X(w)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, Mx), [[b, a.value.registeredOffice]])]), j("label", Nx, [j("span", null, z(X(w)("rechnungswerk", "Webseite")), 1), M(j("input", {
						"onUpdate:modelValue": n[8] ||= (e) => a.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: X(w)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, Px), [[b, a.value.website]])])]),
					j("label", Fx, [j("span", null, z(X(w)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), M(j("input", {
						"onUpdate:modelValue": n[9] ||= (e) => a.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: X(w)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, Ix), [[b, a.value.management]])]),
					j("p", Lx, z(X(w)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					p.value ? H("", !0) : (B(), t(X(Q), {
						key: 0,
						type: "warning",
						heading: X(w)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: X(w)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					j("div", Rx, [
						j("label", zx, [j("span", null, z(X(w)("rechnungswerk", "Ansprechpartner")), 1), M(j("input", {
							"onUpdate:modelValue": n[10] ||= (e) => a.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[b, a.value.contactPerson]])]),
						j("label", Bx, [j("span", null, z(X(w)("rechnungswerk", "Telefon")), 1), M(j("input", {
							"onUpdate:modelValue": n[11] ||= (e) => a.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[b, a.value.contactPhone]])]),
						j("label", Vx, [j("span", null, z(X(w)("rechnungswerk", "Kontakt-E-Mail")), 1), M(j("input", {
							"onUpdate:modelValue": n[12] ||= (e) => a.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[b, a.value.contactEmail]])])
					]),
					j("p", Hx, z(X(w)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					j("label", Ux, [j("span", null, z(X(w)("rechnungswerk", "Zeitzone")), 1), M(j("select", {
						"onUpdate:modelValue": n[13] ||= (e) => f.value = e,
						class: "rw-input"
					}, [(B(!0), Y(F, null, P(d.value, (e) => (B(), Y("option", {
						key: e.id,
						value: e.id
					}, z(e.label), 9, Wx))), 128))], 512), [[ke, f.value]])]),
					j("p", Gx, z(X(w)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[D, h.value === "firma"]]),
				M(j("section", Kx, [
					j("h3", null, z(X(w)("rechnungswerk", "Bankverbindung")), 1),
					j("div", qx, [j("label", Jx, [j("span", null, z(X(w)("rechnungswerk", "IBAN")), 1), M(j("input", {
						"onUpdate:modelValue": n[14] ||= (e) => a.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.iban]])]), j("label", Yx, [j("span", null, z(X(w)("rechnungswerk", "BIC")), 1), M(j("input", {
						"onUpdate:modelValue": n[15] ||= (e) => a.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.bic]])])]),
					j("label", Xx, [j("span", null, z(X(w)("rechnungswerk", "Bankname")), 1), M(j("input", {
						"onUpdate:modelValue": n[16] ||= (e) => a.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.bankName]])]),
					G(X(_t), {
						type: "switch",
						modelValue: a.value.girocodeEnabled,
						disabled: !a.value.iban && !a.value.girocodeEnabled,
						"onUpdate:modelValue": n[17] ||= (e) => {
							a.value && (a.value.girocodeEnabled = e);
						}
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					j("p", Zx, z(X(w)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen mit positivem Betrag, nicht auf Stornobelegen.")), 1)
				], 512), [[D, h.value === "bank"]]),
				M(j("section", Qx, [
					j("h3", null, z(X(w)("rechnungswerk", "Branding")), 1),
					j("div", $x, [j("span", null, z(X(w)("rechnungswerk", "Akzentfarbe")), 1), j("div", e5, [G(X(g6), {
						modelValue: ue.value,
						advancedFields: "",
						"onUpdate:modelValue": A
					}, {
						default: O(() => [j("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": X(w)("rechnungswerk", "Akzentfarbe") + ": " + ue.value.toUpperCase(),
							style: et(de.value)
						}, z(ue.value.toUpperCase()), 13, t5)]),
						_: 1
					}, 8, ["modelValue"]), a.value.accentColor ? (B(), t(X(V), {
						key: 0,
						variant: "tertiary",
						onClick: n[18] ||= (e) => a.value.accentColor = null
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : H("", !0)])]),
					j("div", n5, [
						j("table", r5, [j("thead", null, [j("tr", { style: et(de.value) }, [...n[52] ||= [
							j("th", null, "Beschreibung", -1),
							j("th", { class: "num" }, "Menge", -1),
							j("th", { class: "num" }, "Einzelpreis", -1),
							j("th", { class: "num" }, "Betrag", -1)
						]], 4)]), n[53] ||= j("tbody", null, [j("tr", null, [
							j("td", null, "Beratungsleistung"),
							j("td", { class: "num" }, "2"),
							j("td", { class: "num" }, "95,00 €"),
							j("td", { class: "num" }, "190,00 €")
						])], -1)]),
						j("p", i5, z(X(w)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						fe.value ? (B(), Y("p", a5, z(X(w)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : H("", !0)
					]),
					j("div", o5, [
						j("span", null, z(X(w)("rechnungswerk", "Firmenlogo")), 1),
						j("div", s5, [a.value.logoFileId ? (B(), Y("img", {
							key: 0,
							src: Te.value,
							alt: X(w)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, c5)) : (B(), Y("span", l5, z(X(w)("rechnungswerk", "Kein Logo gewählt")), 1)), j("div", u5, [G(X(V), {
							disabled: we.value,
							onClick: Ke
						}, {
							default: O(() => [J(z(a.value.logoFileId ? X(w)("rechnungswerk", "Logo ändern") : X(w)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), a.value.logoFileId ? (B(), t(X(V), {
							key: 0,
							variant: "tertiary",
							disabled: we.value,
							onClick: qe
						}, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : H("", !0)])]),
						j("p", d5, z(X(w)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					j("div", f5, [
						j("span", null, z(X(w)("rechnungswerk", "Position des Logos")), 1),
						(B(), Y(F, null, P(o, (e) => G(X(_t), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: a.value.logoPosition,
							"onUpdate:modelValue": n[19] ||= (e) => {
								a.value && (a.value.logoPosition = e);
							}
						}, {
							default: O(() => [J(z(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						j("p", p5, z(X(w)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					j("div", m5, [
						j("span", null, z(X(w)("rechnungswerk", "Angaben im Infoblock")), 1),
						(B(!0), Y(F, null, P(X(c), (e) => (B(), t(X(_t), {
							key: e.value,
							modelValue: !a.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => l(e.value, t)
						}, {
							default: O(() => [J(z(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						j("p", h5, z(X(w)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					j("label", g5, [j("span", null, z(X(w)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), M(j("textarea", {
						"onUpdate:modelValue": n[20] ||= (e) => a.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: X(w)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, _5), [[b, a.value.footerText]])]),
					j("p", v5, z(X(w)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[D, h.value === "branding"]]),
				M(j("section", y5, [
					j("h3", null, z(X(w)("rechnungswerk", "Rechnungsnummer")), 1),
					j("label", b5, [j("span", null, z(X(w)("rechnungswerk", "Format")), 1), M(j("input", {
						"onUpdate:modelValue": n[21] ||= (e) => a.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.numberFormat]])]),
					j("p", x5, [
						J(z(X(w)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						n[54] ||= j("br", null, null, -1),
						J(" " + z(X(w)("rechnungswerk", "Vorschau: {preview}", { preview: Ae.value })), 1)
					]),
					j("label", S5, [j("span", null, z(X(w)("rechnungswerk", "Nächste Rechnungsnummer")), 1), M(j("input", {
						"onUpdate:modelValue": n[22] ||= (e) => k.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						b,
						k.value,
						void 0,
						{ number: !0 }
					]])]),
					j("p", C5, z(X(w)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					j("div", w5, [
						j("span", null, z(X(w)("rechnungswerk", "Nummernkreis")), 1),
						G(X(_t), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: a.value.numberResetMode,
							"onUpdate:modelValue": Be
						}, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						G(X(_t), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: a.value.numberResetMode,
							"onUpdate:modelValue": Be
						}, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					j("p", T5, z(X(w)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[D, h.value === "rechnungsnummer"]]),
				M(j("section", E5, [
					j("h3", null, z(X(w)("rechnungswerk", "Angebotsnummer")), 1),
					j("label", D5, [j("span", null, z(X(w)("rechnungswerk", "Format")), 1), M(j("input", {
						"onUpdate:modelValue": n[23] ||= (e) => a.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[b, a.value.quoteNumberFormat]])]),
					j("p", O5, [
						J(z(X(w)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						n[55] ||= j("br", null, null, -1),
						J(" " + z(X(w)("rechnungswerk", "Vorschau: {preview}", { preview: je.value })), 1)
					]),
					j("div", k5, [
						j("span", null, z(X(w)("rechnungswerk", "Nummernkreis")), 1),
						G(X(_t), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: a.value.quoteNumberResetMode,
							"onUpdate:modelValue": He
						}, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						G(X(_t), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: a.value.quoteNumberResetMode,
							"onUpdate:modelValue": He
						}, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					j("p", A5, z(X(w)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[D, h.value === "angebotsnummer"]]),
				M(j("section", j5, [
					j("h3", null, z(X(w)("rechnungswerk", "PDF-Dateiname")), 1),
					j("label", M5, [j("span", null, z(X(w)("rechnungswerk", "Schema")), 1), M(j("input", {
						"onUpdate:modelValue": n[24] ||= (e) => a.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.fileNameFormat]])]),
					j("p", N5, [
						J(z(X(w)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						n[56] ||= j("br", null, null, -1),
						J(" " + z(X(w)("rechnungswerk", "Vorschau: {preview}", { preview: Me.value })), 1)
					])
				], 512), [[D, h.value === "dateiname"]]),
				M(j("section", P5, [
					j("h3", null, z(X(w)("rechnungswerk", "Steuer")), 1),
					G(X(_t), {
						type: "switch",
						modelValue: a.value.smallBusiness,
						"onUpdate:modelValue": L
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					a.value.smallBusiness ? (B(), Y("label", F5, [
						j("span", null, z(X(w)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						M(j("textarea", {
							"onUpdate:modelValue": n[25] ||= (e) => a.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: X(yu)
						}, null, 8, I5), [[b, a.value.smallBusinessNote]]),
						j("span", L5, z(X(w)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : H("", !0),
					a.value.smallBusiness ? H("", !0) : (B(), Y("label", R5, [j("span", null, z(X(w)("rechnungswerk", "Standard-USt-Satz")), 1), M(j("select", {
						"onUpdate:modelValue": n[26] ||= (e) => a.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(B(!0), Y(F, null, P(X(r).rateOptions(a.value.defaultTaxRateBp), (e) => (B(), Y("option", {
						key: e.rateBp,
						value: e.rateBp
					}, z(X(Wu)(e.rateBp)), 9, z5))), 128))], 512), [[
						ke,
						a.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					j("div", B5, [
						j("span", null, z(X(w)("rechnungswerk", "Steuersätze")), 1),
						(B(!0), Y(F, null, P(i.value, (e, t) => (B(), Y("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							M(j("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": X(w)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, V5), [[b, e.percentInput]]),
							M(j("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: X(w)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, H5), [[b, e.label]]),
							G(X(V), {
								variant: "tertiary",
								disabled: i.value.length <= 1,
								"aria-label": X(w)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => i.value.splice(t, 1)
							}, {
								icon: O(() => [G(Ld, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						G(X(V), {
							variant: "tertiary",
							onClick: n[27] ||= (e) => i.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: O(() => [G(Fc, { size: 20 })]),
							default: O(() => [J(" " + z(X(w)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						j("span", U5, z(X(w)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					j("label", W5, [j("span", null, z(X(w)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), M(j("input", {
						"onUpdate:modelValue": n[28] ||= (e) => a.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: X(w)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, G5), [[b, a.value.exemptDomesticReasonDefault]])])
				], 512), [[D, h.value === "steuer"]]),
				M(j("section", K5, [
					j("h3", null, z(X(w)("rechnungswerk", "Zahlung")), 1),
					j("label", q5, [j("span", null, z(X(w)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), M(j("input", {
						"onUpdate:modelValue": n[29] ||= (e) => a.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						b,
						a.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					j("p", J5, z(X(w)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[D, h.value === "zahlung"]]),
				M(j("section", Y5, [
					j("h3", null, z(X(w)("rechnungswerk", "Versand")), 1),
					j("label", X5, [j("span", null, z(X(w)("rechnungswerk", "DATEV-Upload-Mail")), 1), M(j("input", {
						"onUpdate:modelValue": n[30] ||= (e) => a.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[b, a.value.datevUploadMail]])]),
					G(X(_t), {
						type: "switch",
						modelValue: a.value.datevAutoSend,
						disabled: !a.value.datevUploadMail,
						"onUpdate:modelValue": Le
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					j("p", Z5, z(X(w)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					j("div", Q5, [j("label", $5, [j("span", null, z(X(w)("rechnungswerk", "Absender-Name")), 1), M(j("input", {
						"onUpdate:modelValue": n[31] ||= (e) => a.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.smtpFromName]])]), j("label", e7, [j("span", null, z(X(w)("rechnungswerk", "Absender-E-Mail")), 1), M(j("input", {
						"onUpdate:modelValue": n[32] ||= (e) => a.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[b, a.value.smtpFromEmail]])])])
				], 512), [[D, h.value === "versand"]]),
				M(j("section", t7, [
					j("h3", null, z(X(w)("rechnungswerk", "Ablage in Nextcloud")), 1),
					j("div", n7, [j("span", null, z(X(w)("rechnungswerk", "Zielordner")), 1), j("div", r7, [
						v.value ? (B(), Y("span", i7, z(v.value), 1)) : (B(), Y("span", a7, z(X(w)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						G(X(V), {
							disabled: y.value,
							onClick: We
						}, {
							default: O(() => [J(z(v.value ? X(w)("rechnungswerk", "Ordner ändern") : X(w)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						v.value ? (B(), t(X(V), {
							key: 2,
							variant: "tertiary",
							disabled: y.value,
							onClick: Ge
						}, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : H("", !0)
					])]),
					G(X(_t), {
						type: "switch",
						modelValue: a.value.archiveEnabled,
						disabled: !a.value.archiveFolderId,
						"onUpdate:modelValue": Re
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					j("label", o7, [j("span", null, z(X(w)("rechnungswerk", "Unterordner (optional)")), 1), M(j("input", {
						"onUpdate:modelValue": n[33] ||= (e) => a.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: X(w)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, s7), [[b, a.value.archiveSubfolder]])]),
					j("p", c7, [
						J(z(X(w)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						n[57] ||= j("br", null, null, -1),
						J(" " + z(X(w)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[D, h.value === "ablage"]]),
				M(j("section", l7, [
					j("h3", null, z(X(w)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					j("p", u7, z(X(w)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					j("div", d7, [
						j("label", f7, [j("span", null, z(X(w)("rechnungswerk", "Server (Host)")), 1), M(j("input", {
							"onUpdate:modelValue": n[34] ||= (e) => a.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[b, a.value.smtpHost]])]),
						j("label", p7, [j("span", null, z(X(w)("rechnungswerk", "Port")), 1), M(j("input", {
							"onUpdate:modelValue": n[35] ||= (e) => a.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							b,
							a.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						j("label", m7, [j("span", null, z(X(w)("rechnungswerk", "Verschlüsselung")), 1), M(j("select", {
							"onUpdate:modelValue": n[36] ||= (e) => a.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							n[58] ||= j("option", { value: "starttls" }, "STARTTLS", -1),
							n[59] ||= j("option", { value: "ssl" }, "SSL/TLS", -1),
							j("option", h7, z(X(w)("rechnungswerk", "Keine")), 1)
						], 512), [[ke, a.value.smtpSecurity]])])
					]),
					j("div", g7, [j("label", _7, [j("span", null, z(X(w)("rechnungswerk", "Benutzer")), 1), M(j("input", {
						"onUpdate:modelValue": n[37] ||= (e) => a.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.smtpUser]])]), j("label", v7, [j("span", null, z(X(w)("rechnungswerk", "Passwort")), 1), M(j("input", {
						"onUpdate:modelValue": n[38] ||= (e) => ye.value = e,
						class: "rw-input",
						type: "password",
						placeholder: a.value.smtpPasswordSet ? X(w)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, y7), [[b, ye.value]])])]),
					j("div", b7, [G(X(V), {
						disabled: !a.value.smtpHost || xe.value,
						onClick: Je
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), Se.value ? (B(), Y("span", {
						key: 0,
						class: K(["smtp-test__result", Ce.value ? "rw-ok" : "rw-err"])
					}, z(Se.value), 3)) : H("", !0)])
				], 512), [[D, h.value === "smtp"]]),
				M(j("section", x7, [
					j("h3", null, z(X(w)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					j("p", S7, z(X(w)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					j("div", C7, [
						j("label", w7, [j("span", null, z(X(w)("rechnungswerk", "Server (Host)")), 1), M(j("input", {
							"onUpdate:modelValue": n[39] ||= (e) => a.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[b, a.value.imapHost]])]),
						j("label", T7, [j("span", null, z(X(w)("rechnungswerk", "Port")), 1), M(j("input", {
							"onUpdate:modelValue": n[40] ||= (e) => a.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							b,
							a.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						j("label", E7, [j("span", null, z(X(w)("rechnungswerk", "Verschlüsselung")), 1), M(j("select", {
							"onUpdate:modelValue": n[41] ||= (e) => a.value.imapSecurity = e,
							class: "rw-input"
						}, [...n[60] ||= [
							j("option", { value: "ssl" }, "SSL/TLS", -1),
							j("option", { value: "starttls" }, "STARTTLS", -1),
							j("option", { value: "tls" }, "TLS", -1)
						]], 512), [[ke, a.value.imapSecurity]])])
					]),
					j("div", D7, [j("label", O7, [j("span", null, z(X(w)("rechnungswerk", "Benutzer")), 1), M(j("input", {
						"onUpdate:modelValue": n[42] ||= (e) => a.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[b, a.value.imapUser]])]), j("label", k7, [j("span", null, z(X(w)("rechnungswerk", "Passwort")), 1), M(j("input", {
						"onUpdate:modelValue": n[43] ||= (e) => be.value = e,
						class: "rw-input",
						type: "password",
						placeholder: a.value.imapPasswordSet ? X(w)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, A7), [[b, be.value]])])]),
					G(X(_t), {
						modelValue: a.value.imapCleanup,
						disabled: !a.value.imapHost,
						"onUpdate:modelValue": n[44] ||= (e) => a.value.imapCleanup = e
					}, {
						default: O(() => [J(z(X(w)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[D, h.value === "datev"]]),
				M(j("section", j7, [
					j("h3", null, z(X(w)("rechnungswerk", "Standardtexte")), 1),
					j("p", M7, z(X(w)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					G(X(V), { onClick: g }, {
						icon: O(() => [G(vo, { size: 20 })]),
						default: O(() => [J(" " + z(X(w)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[D, h.value === "texte"]]),
				M(j("section", N7, [
					j("h3", null, z(X(w)("rechnungswerk", "Zugriff & Administration")), 1),
					j("p", P7, z(X(w)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					j("div", F7, [
						j("span", I7, z(X(w)("rechnungswerk", "App-Administratoren")), 1),
						j("p", L7, z(X(w)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						G(X(Dt), {
							modelValue: pe.value,
							"onUpdate:modelValue": n[45] ||= (e) => pe.value = e,
							options: he.value,
							loading: N.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: X(w)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Pe
						}, {
							"no-options": O(() => [J(z(Ee.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					j("div", R7, [
						j("span", z7, z(X(w)("rechnungswerk", "Berechtigte Nutzer")), 1),
						j("p", B7, z(X(w)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						G(X(Dt), {
							modelValue: me.value,
							"onUpdate:modelValue": n[46] ||= (e) => me.value = e,
							options: he.value,
							loading: N.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: X(w)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Pe
						}, {
							"no-options": O(() => [J(z(Ee.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[D, h.value === "zugriff"]]),
				M(j("section", V7, [j("h3", null, z(X(w)("rechnungswerk", "WerkPlus")), 1), G(sx)], 512), [[D, h.value === "werkplus"]]),
				M(j("section", H7, [j("h3", null, z(X(w)("rechnungswerk", "API-Schlüssel")), 1), G(m8)], 512), [[D, h.value === "apikeys"]]),
				M(j("section", U7, [j("h3", null, z(X(w)("rechnungswerk", "KI-Zugriff über MCP")), 1), G(R8)], 512), [[D, h.value === "mcp"]]),
				M(j("div", W7, [G(X(V), {
					variant: "primary",
					disabled: X(r).saving || ge.value,
					onClick: U
				}, {
					icon: O(() => [G(i2, { size: 20 })]),
					default: O(() => [J(" " + z(X(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[D, !["werkplus", "mcp"].includes(h.value)]])
			])])) : H("", !0),
			G(jp, {
				open: C.value,
				name: X(w)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: X(w)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: X(w)("rechnungswerk", "Aktivieren"),
				onClose: n[47] ||= (e) => C.value = !1,
				onConfirm: Ie
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			G(jp, {
				open: te.value,
				name: X(w)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: X(w)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: X(w)("rechnungswerk", "Aktivieren"),
				onClose: n[48] ||= (e) => te.value = !1,
				onConfirm: R
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			G(jp, {
				open: T.value,
				name: X(w)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: X(w)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: X(w)("rechnungswerk", "Aktivieren"),
				onClose: n[49] ||= (e) => T.value = !1,
				onConfirm: ze
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			G(jp, {
				open: ne.value,
				name: X(w)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: X(w)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: X(w)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: n[50] ||= (e) => ne.value = !1,
				onConfirm: Ve
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			G(jp, {
				open: E.value,
				name: X(w)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: X(w)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: X(w)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: n[51] ||= (e) => E.value = !1,
				onConfirm: Ue
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-5452c0bd"]]), K7 = { class: "rw-view" }, q7 = { class: "rw-view__head" }, J7 = { class: "rw-view__actions" }, Y7 = ["placeholder", "aria-label"], X7 = { class: "rw-hint" }, Z7 = {
	key: 2,
	class: "rw-table-wrap"
}, Q7 = { class: "rw-table" }, $7 = { class: "rw-muted" }, e9 = 50, t9 = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: jd
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: I_
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: I_,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: $_
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: I_
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: I_,
		props: !0
	},
	{
		path: "/customers",
		name: "customers",
		component: Qy
	},
	{
		path: "/reports",
		name: "reports",
		component: G0
	},
	{
		path: "/products",
		name: "products",
		component: vv
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: Jv
	},
	{
		path: "/me",
		name: "my-contact",
		component: j4
	},
	{
		path: "/audit",
		name: "audit",
		component: /* @__PURE__ */ R({
			__name: "AuditView",
			setup(e) {
				let n = q([]), r = q(""), i = q(!1), a = q(!1), o = q(!1), s = q("");
				function c(e) {
					return {
						name: e.documentType === "quote" ? "quote-detail" : "invoice-detail",
						params: { id: String(e.documentId) }
					};
				}
				let l = 0;
				async function u(e) {
					let t = ++l;
					i.value = !0, s.value = "";
					try {
						let i = await Mm(r.value.trim(), e9, e);
						if (t !== l) return;
						let a = new Set(n.value.map((e) => e.id));
						n.value = e === 0 ? i : [...n.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === e9;
					} catch {
						t === l && (s.value = w("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
					} finally {
						t === l && (i.value = !1, a.value = !0);
					}
				}
				function d() {
					u(n.value.length);
				}
				let f;
				return _(r, () => {
					clearTimeout(f), f = setTimeout(() => u(0), 300);
				}), Nt(() => u(0)), (e, l) => {
					let u = It("router-link");
					return B(), Y("div", K7, [
						j("div", q7, [j("h2", null, z(X(w)("rechnungswerk", "Protokoll")), 1), j("div", J7, [M(j("input", {
							"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
							class: "rw-input",
							type: "search",
							placeholder: X(w)("rechnungswerk", "Nach Nummer filtern"),
							"aria-label": X(w)("rechnungswerk", "Nach Nummer filtern")
						}, null, 8, Y7), [[b, r.value]])])]),
						j("p", X7, z(X(w)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
						s.value ? (B(), t(X(Q), {
							key: 0,
							type: "error",
							text: s.value
						}, null, 8, ["text"])) : H("", !0),
						a.value && n.value.length === 0 && !s.value ? (B(), t(X(Rt), {
							key: 1,
							name: X(w)("rechnungswerk", "Keine Einträge")
						}, {
							icon: O(() => [G(Jo, { size: 20 })]),
							_: 1
						}, 8, ["name"])) : n.value.length > 0 ? (B(), Y("div", Z7, [j("table", Q7, [j("thead", null, [j("tr", null, [
							j("th", null, z(X(w)("rechnungswerk", "Zeitpunkt")), 1),
							j("th", null, z(X(w)("rechnungswerk", "Beleg")), 1),
							j("th", null, z(X(w)("rechnungswerk", "Vorgang")), 1),
							j("th", null, z(X(w)("rechnungswerk", "Durch")), 1)
						])]), j("tbody", null, [(B(!0), Y(F, null, P(n.value, (e) => (B(), Y("tr", { key: e.id }, [
							j("td", $7, z(X(Im)(e.createdAt)), 1),
							j("td", null, [e.documentExists ? (B(), t(u, {
								key: 0,
								to: c(e)
							}, {
								default: O(() => [J(z(X(Fm)(e)), 1)]),
								_: 2
							}, 1032, ["to"])) : (B(), Y(F, { key: 1 }, [J(z(X(Fm)(e)), 1)], 64))]),
							j("td", null, z(X(Nm)(e.action)), 1),
							j("td", null, z(X(Pm)(e)), 1)
						]))), 128))])])])) : H("", !0),
						o.value ? (B(), t(X(V), {
							key: 3,
							disabled: i.value,
							onClick: d
						}, {
							default: O(() => [J(z(X(w)("rechnungswerk", "Mehr laden")), 1)]),
							_: 1
						}, 8, ["disabled"])) : H("", !0)
					]);
				};
			}
		})
	},
	{
		path: "/settings",
		name: "settings",
		component: G7
	}
], n9 = Si({
	history: $r(),
	routes: t9
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = Ee(hc);
	e.use(un()), e.use(n9), e.use(Gt, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
