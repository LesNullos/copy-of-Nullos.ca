// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), E = 1e4, D = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > E && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, O = /-\w/g, k = /* @__PURE__ */ D((e) => e.replace(O, (e) => e.slice(1).toUpperCase())), A = /\B([A-Z])/g, j = /* @__PURE__ */ D((e) => e.replace(A, "-$1").toLowerCase()), ee = /* @__PURE__ */ D((e) => e.charAt(0).toUpperCase() + e.slice(1)), te = /* @__PURE__ */ D((e) => e ? `on${ee(e)}` : ""), M = (e, t) => !Object.is(e, t), N = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ne = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, P = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, F = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, re, ie = () => re ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ae(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? le(r) : ae(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var oe = /;(?![^(]*\))/g, se = /:([^]+)/, ce = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function le(e) {
	let t = {};
	return e.replace(ce, (e) => e.startsWith("/*") ? "" : e).split(oe).forEach((e) => {
		if (e) {
			let n = e.split(se);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function I(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = I(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function ue(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !g(t) && (e.class = I(t)), n && (e.style = ae(n)), e;
}
var L = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", de = /* @__PURE__ */ e(L);
L + "";
function fe(e) {
	return !!e || e === "";
}
function R(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = he(e[i], t[i], n);
	return r;
}
function z(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && he(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function pe(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? z(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !he(e[r], t[r], n)) return !1;
	}
	return ge(e) === ge(t);
}
function me(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function he(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? me(e, t, n, R) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : me(e, t, n, pe) : String(e) === String(t))));
}
function ge(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var _e = (e) => !!(e && e.__v_isRef === !0), B = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? _e(e) ? B(e.value) : JSON.stringify(e, ve, 2) : String(e), ve = (e, t) => _e(t) ? ve(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ye(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ye(e)) } : _(t) ? ye(t) : v(t) && !d(t) && !C(t) ? String(t) : t, ye = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, V, be = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && V && (V.active ? (this.parent = V, this.index = (V.scopes || (V.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = V;
			try {
				return V = this, e();
			} finally {
				V = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = V, V = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (V === this) V = this.prevScope;
			else {
				let e = V;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function xe() {
	return V;
}
function Se(e, t = !1) {
	V && (V.active ? V.cleanups.push(e) : e());
}
var H, Ce = /* @__PURE__ */ new WeakSet(), we = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, V && (V.active ? V.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ce.has(this) && (Ce.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || tt(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, mt(this), it(this);
		let e = H, t = ut;
		H = this, ut = !0;
		try {
			return this.fn();
		} finally {
			at(this), H = e, ut = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ct(e);
			this.deps = this.depsTail = void 0, mt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ce.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ot(this) && this.run();
	}
	get dirty() {
		return ot(this);
	}
}, Te = 0, Ee, et;
function tt(e, t = !1) {
	e.flags |= 8, t ? (e.next = et, et = e) : (e.next = Ee, Ee = e);
}
function nt() {
	Te++;
}
function rt() {
	if (--Te > 0) return;
	if (et) {
		let e = et;
		for (et = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ee;) {
		let t = Ee;
		for (Ee = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function it(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function at(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ct(r), lt(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ot(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (st(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function st(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ht) || (e.globalVersion = ht, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ot(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = H, r = ut;
	H = e, ut = !0;
	try {
		it(e);
		let n = e.fn(e._value);
		(t.version === 0 || M(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		H = n, ut = r, at(e), e.flags &= -3;
	}
}
function ct(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ct(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function lt(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ut = !0, dt = [];
function ft() {
	dt.push(ut), ut = !1;
}
function pt() {
	let e = dt.pop();
	ut = e === void 0 || e;
}
function mt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = H;
		H = void 0;
		try {
			t();
		} finally {
			H = e;
		}
	}
}
var ht = 0, gt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, _t = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!H || !ut || H === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== H) t = this.activeLink = new gt(H, this), H.deps ? (t.prevDep = H.depsTail, H.depsTail.nextDep = t, H.depsTail = t) : H.deps = H.depsTail = t, vt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = H.depsTail, t.nextDep = void 0, H.depsTail.nextDep = t, H.depsTail = t, H.deps === t && (H.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, ht++, this.notify(e);
	}
	notify(e) {
		nt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			rt();
		}
	}
};
function vt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) vt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var yt = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ Symbol(""), xt = /* @__PURE__ */ Symbol(""), St = /* @__PURE__ */ Symbol("");
function Ct(e, t, n) {
	if (ut && H) {
		let t = yt.get(e);
		t || yt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new _t()), r.map = t, r.key = n), r.track();
	}
}
function wt(e, t, n, r, i, a) {
	let o = yt.get(e);
	if (!o) {
		ht++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (nt(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === St || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(St)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(bt)), f(e) && s(o.get(xt)));
				break;
			case "delete":
				i || (s(o.get(bt)), f(e) && s(o.get(xt)));
				break;
			case "set": f(e) && s(o.get(bt));
		}
	}
	rt();
}
function Tt(e) {
	let t = /* @__PURE__ */ U(e);
	return t === e || (Ct(t, "iterate", St), /* @__PURE__ */ fr(e)) ? t : /* @__PURE__ */ dr(e) ? /* @__PURE__ */ ur(e) ? t.map((e) => hr(mr(e))) : t.map(hr) : t.map(mr);
}
function Et(e) {
	return Ct(e = /* @__PURE__ */ U(e), "iterate", St), e;
}
var en = (e) => hr(mr(e));
function tn(e) {
	return /* @__PURE__ */ dr(e) ? /* @__PURE__ */ ur(e) ? en : hr : mr;
}
var nn = {
	__proto__: null,
	[Symbol.iterator]() {
		return rn(this, Symbol.iterator, tn(this));
	},
	concat(...e) {
		return Tt(this).concat(...e.map((e) => d(e) ? Tt(e) : e));
	},
	entries() {
		let e = tn(this);
		return rn(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return sn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return sn(this, "filter", e, t, (e) => e.map(tn(this)), arguments);
	},
	find(e, t) {
		return sn(this, "find", e, t, (e) => tn(this)(e), arguments);
	},
	findIndex(e, t) {
		return sn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return sn(this, "findLast", e, t, (e) => tn(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return sn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return sn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ln(this, "includes", e);
	},
	indexOf(...e) {
		return ln(this, "indexOf", e);
	},
	join(e) {
		return Tt(this).join(e);
	},
	lastIndexOf(...e) {
		return ln(this, "lastIndexOf", e);
	},
	map(e, t) {
		return sn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return un(this, "pop");
	},
	push(...e) {
		return un(this, "push", e);
	},
	reduce(e, ...t) {
		return cn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return cn(this, "reduceRight", e, t);
	},
	shift() {
		return un(this, "shift");
	},
	some(e, t) {
		return sn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return un(this, "splice", e);
	},
	toReversed() {
		return Tt(this).toReversed();
	},
	toSorted(e) {
		return Tt(this).toSorted(e);
	},
	toSpliced(...e) {
		return Tt(this).toSpliced(...e);
	},
	unshift(...e) {
		return un(this, "unshift", e);
	},
	values() {
		return rn(this, "values", tn(this));
	}
};
function rn(e, t, n) {
	let r = Et(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ fr(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => an(a.next(), n), i !== on[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => an(a._next(), n);
	}
	return a;
}
function an(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var on = Array.prototype;
function sn(e, t, n, r, i, a) {
	let o = Et(e), s = o !== e && !/* @__PURE__ */ fr(e), c = o[t];
	if (c !== on[t]) {
		let t = c.apply(e, a);
		return s ? mr(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = tn(e);
			l = function(r, i) {
				return n.call(this, t(r), i, e);
			};
		} else n.length > 2 && (l = function(t, r) {
			return n.call(this, t, r, e);
		});
	}
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function cn(e, t, n, r) {
	let i = Et(e), a = i !== e && !/* @__PURE__ */ fr(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = tn(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? tn(e)(c) : c;
}
function ln(e, t, n) {
	let r = /* @__PURE__ */ U(e);
	Ct(r, "iterate", St);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ pr(n[0]) ? (n[0] = /* @__PURE__ */ U(n[0]), r[t](...n)) : i;
}
function un(e, t, n = []) {
	ft(), nt();
	let r = (/* @__PURE__ */ U(e))[t].apply(e, n);
	return rt(), pt(), r;
}
var dn = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), fn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function pn(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ U(this);
	return Ct(t, "has", e), t.hasOwnProperty(e);
}
var mn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? ar : ir : i ? rr : nr).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = nn[t])) return e;
			if (t === "hasOwnProperty") return pn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ gr(e) ? e : n);
		if ((_(t) ? fn.has(t) : dn(t)) || (r || Ct(e, "get", t), i)) return o;
		if (/* @__PURE__ */ gr(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ cr(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ cr(o) : /* @__PURE__ */ sr(o) : o;
	}
}, hn = class extends mn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ dr(i);
			if (!/* @__PURE__ */ fr(n) && !/* @__PURE__ */ dr(n) && (i = /* @__PURE__ */ U(i), n = /* @__PURE__ */ U(n)), !a && /* @__PURE__ */ gr(i) && !/* @__PURE__ */ gr(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ gr(e) ? e : r);
		return e === /* @__PURE__ */ U(r) && s && (o ? M(n, i) && wt(e, "set", t, n, i) : wt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && wt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && fn.has(t) || Ct(e, "has", t), n;
	}
	ownKeys(e) {
		return Ct(e, "iterate", d(e) ? "length" : bt), Reflect.ownKeys(e);
	}
}, gn = class extends mn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, _n = /* @__PURE__ */ new hn(), vn = /* @__PURE__ */ new gn(), yn = /* @__PURE__ */ new hn(!0), bn = (e) => e, xn = (e) => Reflect.getPrototypeOf(e);
function Sn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ U(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? bn : t ? hr : mr;
		return !t && Ct(a, "iterate", l ? xt : bt), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Cn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function wn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ U(r), a = /* @__PURE__ */ U(n);
			e || (M(n, a) && Ct(i, "get", n), Ct(i, "get", a));
			let { has: o } = xn(i), s = t ? bn : e ? hr : mr;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && Ct(/* @__PURE__ */ U(t), "iterate", bt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ U(n), i = /* @__PURE__ */ U(t);
			return e || (M(t, i) && Ct(r, "has", t), Ct(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ U(a), s = t ? bn : e ? hr : mr;
			return !e && Ct(o, "iterate", bt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Cn("add"),
		set: Cn("set"),
		delete: Cn("delete"),
		clear: Cn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ U(this), r = xn(n), i = /* @__PURE__ */ U(e), a = !t && !/* @__PURE__ */ fr(e) && !/* @__PURE__ */ dr(e) ? i : e;
			return r.has.call(n, a) || M(e, a) && r.has.call(n, e) || M(i, a) && r.has.call(n, i) || (n.add(a), wt(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ fr(n) || /* @__PURE__ */ dr(n) || (n = /* @__PURE__ */ U(n));
			let r = /* @__PURE__ */ U(this), { has: i, get: a } = xn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ U(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? M(n, s) && wt(r, "set", e, n, s) : wt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ U(this), { has: n, get: r } = xn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ U(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && wt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ U(this), t = e.size !== 0, n = e.clear();
			return t && wt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Sn(r, e, t);
	}), n;
}
function Tn(e, t) {
	let n = wn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var En = { get: /* @__PURE__ */ Tn(!1, !1) }, er = { get: /* @__PURE__ */ Tn(!1, !0) }, tr = { get: /* @__PURE__ */ Tn(!0, !1) }, nr = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), ar = /* @__PURE__ */ new WeakMap();
function or(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function sr(e) {
	return /* @__PURE__ */ dr(e) ? e : lr(e, !1, _n, En, nr);
}
// @__NO_SIDE_EFFECTS__
function cr(e) {
	return lr(e, !0, vn, tr, ir);
}
function lr(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = or(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function ur(e) {
	return /* @__PURE__ */ dr(e) ? /* @__PURE__ */ ur(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function fr(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function pr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function U(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ U(t) : e;
}
var mr = (e) => v(e) ? /* @__PURE__ */ sr(e) : e, hr = (e) => v(e) ? /* @__PURE__ */ cr(e) : e;
// @__NO_SIDE_EFFECTS__
function gr(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function W(e) {
	return _r(e, !1);
}
function _r(e, t) {
	return /* @__PURE__ */ gr(e) ? e : new vr(e, t);
}
var vr = class {
	constructor(e, t) {
		this.dep = new _t(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ U(e), this._value = t ? e : mr(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ fr(e) || /* @__PURE__ */ dr(e);
		e = n ? e : /* @__PURE__ */ U(e), M(e, t) && (this._rawValue = e, this._value = n ? e : mr(e), this.dep.trigger());
	}
};
function G(e) {
	return /* @__PURE__ */ gr(e) ? e.value : e;
}
var yr = {
	get: (e, t, n) => t === "__v_raw" ? e : G(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ gr(i) && !/* @__PURE__ */ gr(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function br(e) {
	return /* @__PURE__ */ ur(e) ? e : new Proxy(e, yr);
}
var xr = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new _t(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
}, Sr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new _t(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ht - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && H !== this) return tt(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return st(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Cr(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new Sr(r, i, n);
}
var wr = {}, Tr = /* @__PURE__ */ new WeakMap(), Er = void 0;
function ei(e, t = !1, n = Er) {
	if (n) {
		let t = Tr.get(n);
		t || Tr.set(n, t = []), t.push(e);
	}
}
function ti(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ fr(e) || o === !1 || o === 0 ? ni(e, 1) : ni(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ gr(e) ? (_ = () => e.value, b = /* @__PURE__ */ fr(e)) : /* @__PURE__ */ ur(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ ur(e) || /* @__PURE__ */ fr(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ gr(e)) return e.value;
		if (/* @__PURE__ */ ur(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			ft();
			try {
				v();
			} finally {
				pt();
			}
		}
		let t = Er;
		Er = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			Er = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => ni(e(), x ? t + 1 : t);
	}
	let S = xe(), C = () => {
		g.stop(), S && S.active && c(S.effects, g);
	}, w = !1;
	if (s && n) {
		let e = n;
		n = (...t) => {
			w = !0;
			try {
				return e(...t);
			} finally {
				C();
			}
		};
	}
	let T = x ? Array(e.length).fill(wr) : wr, E = (e) => {
		if (!w && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => M(e, T[t])) : M(t, T))) {
					let e = Er;
					ft();
					try {
						v && v(), Er = g;
						let e = [
							t,
							T === wr ? void 0 : x && T[0] === wr ? [] : T,
							y
						];
						T = t, f ? f(n, 3, e) : n(...e);
					} finally {
						Er = e, pt();
					}
				}
			} else g.run();
		}
	};
	return u && u(E), g = new we(_), g.scheduler = l ? () => l(E, !1) : E, y = (e) => ei(e, !1, g), v = g.onStop = () => {
		let e = Tr.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			Tr.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? E(!0) : T = g.run() : l ? l(E.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function ni(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ gr(e)) ni(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ ur(e) && !/* @__PURE__ */ dr(e) && !/* @__PURE__ */ fr(e)) {
			let r = /* @__PURE__ */ U(e);
			Ct(r, "iterate", St);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				ni(/* @__PURE__ */ gr(i) ? i : mr(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) ni(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		ni(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) ni(e[r], t, n);
		let r = /* @__PURE__ */ U(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && ni(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function ri(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ai(e, t, n);
	}
}
function ii(e, t, n, r) {
	if (h(e)) {
		let i = ri(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			ai(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(ii(e[a], t, n, r));
		return i;
	}
}
function ai(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			ft(), ri(s, null, 10, [
				e,
				i,
				o
			]), pt();
			return;
		}
	}
	oi(e, r, o, i, c);
}
function oi(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var si = [], ci = -1, li = [], ui = null, di = 0, fi = /* @__PURE__ */ Promise.resolve(), pi = null;
function mi(e) {
	let t = pi || fi;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function hi(e) {
	let t = ci + 1, n = si.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = si[r], a = Ci(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function gi(e) {
	if (!(e.flags & 1)) {
		let t = Ci(e), n = si[si.length - 1];
		!n || !(e.flags & 2) && t >= Ci(n) ? si.push(e) : si.splice(hi(t), 0, e), e.flags |= 1, _i();
	}
}
function _i() {
	pi ||= fi.then(wi);
}
function vi(e) {
	if (!d(e)) ui && e.id === -1 ? ui.splice(di + 1, 0, e) : e.flags & 1 || (li.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) li.push(e[t]);
	_i();
}
function yi(e, t, n, r = ci + 1) {
	for (; r < si.length; r++) {
		let n = si[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			si.splice(r, 1), r = e ? r - 1 : ci, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function bi(e, t, n = 0) {
	if (li.length) {
		let e = li, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < li.length; i++) {
				let a = li[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? li[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Ci(e) - Ci(t));
		if (li.length = r, ui) {
			for (let e = 0; e < i.length; e++) ui.push(i[e]);
			return;
		}
		for (ui = i, di = 0; di < ui.length; di++) {
			let e = ui[di];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		ui = null, di = 0;
	}
}
var xi = !1;
function Si(e, t) {
	if (xi) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(li);
	e(), xi = !0;
	try {
		yi(void 0, t), bi(void 0, n, t);
	} finally {
		xi = !1;
	}
}
var Ci = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function wi(e) {
	try {
		for (ci = 0; ci < si.length; ci++) {
			let e = si[ci];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), ri(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; ci < si.length; ci++) {
			let e = si[ci];
			e && (e.flags &= -2);
		}
		ci = -1, si.length = 0, bi(e), pi = null, (si.length || li.length) && wi(e);
	}
}
var Ti = null, Ei = null;
function ea(e) {
	let t = Ti;
	return Ti = e, Ei = e && e.type.__scopeId || null, t;
}
function ta(e, t = Ti, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && xl(-1);
		let i = ea(t), a = _l.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = _l.length; e > a; e--) yl();
			ea(i), r._d && xl(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function na(e, n) {
	if (Ti === null) return e;
	let r = wu(Ti), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let a = n[e], o = a[0], s = a[1], c = a[2], l = a[3] === void 0 ? t : a[3];
		o && (h(o) && (o = {
			mounted: o,
			updated: o
		}), o.deep && ni(s), i.push({
			dir: o,
			instance: r,
			value: s,
			oldValue: void 0,
			arg: c,
			modifiers: l
		}));
	}
	return e;
}
function ra(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (ft(), ii(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), pt());
	}
}
function ia(e, t) {
	if (uu) {
		let n = uu.provides, r = uu.parent && uu.parent.provides;
		r === n && (n = uu.provides = Object.create(r)), n[e] = t;
	}
}
function aa(e, t, n = !1) {
	let r = du();
	if (r || ws) {
		let i = ws ? ws._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var oa = /* @__PURE__ */ Symbol.for("v-scx"), sa = () => aa(oa);
function ca(e, t, n) {
	return la(e, t, n);
}
function la(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (_u) {
		if (c === "sync") {
			let e = sa();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = uu, m;
	if (p && xe() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new be());
			e.run(() => Se(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => ii(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, rl(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : gi(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = ti(e, n, u);
	return _u && (f ? f.push(g) : d && g()), g;
}
function ua(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? da(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = mu(this), s = la(i, a.bind(r), n);
	return o(), s;
}
function da(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var fa = /* @__PURE__ */ Symbol("_vte"), pa = (e) => e.__isTeleport, ma = /* @__PURE__ */ Symbol("_leaveCb"), ha = /* @__PURE__ */ Symbol("_enterCb");
function ga() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return mo(() => {
		e.isMounted = !0;
	}), _o(() => {
		e.isUnmounting = !0;
	}), e;
}
var _a = [Function, Array], va = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: _a,
	onEnter: _a,
	onAfterEnter: _a,
	onEnterCancelled: _a,
	onBeforeLeave: _a,
	onLeave: _a,
	onAfterLeave: _a,
	onLeaveCancelled: _a,
	onBeforeAppear: _a,
	onAppear: _a,
	onAfterAppear: _a,
	onAppearCancelled: _a
};
function ya(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== hl) {
			t = n;
			break;
		}
	}
	return t;
}
function ba(e, t, n, r) {
	let { appear: i, mode: a, persisted: o = !1, onBeforeEnter: s, onEnter: c, onAfterEnter: l, onEnterCancelled: u, onBeforeLeave: f, onLeave: p, onAfterLeave: m, onLeaveCancelled: h, onBeforeAppear: g, onAppear: _, onAfterAppear: v, onAppearCancelled: y } = t, b = String(e.key), x = function(e, t) {
		let { leavingVNodes: n } = e, r = n.get(t.type);
		return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
	}(n, e), S = (e, t) => {
		e && ii(e, r, 9, t);
	}, C = (e, t) => {
		let n = t[1];
		S(e, t), d(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, w = {
		mode: a,
		persisted: o,
		beforeEnter(t) {
			let r = s;
			if (!n.isMounted) {
				if (i) r = g || s;
				else return;
			}
			t[ma] && t[ma](!0);
			let a = x[b];
			if (a && Tl(e, a)) {
				let e = a.el[ma];
				if (!e) {
					let t = wa(a);
					e = t && t.el[ma];
				}
				e && e();
			}
			S(r, [t]);
		},
		enter(e) {
			if (e[ma]) {
				w.delayedLeave && w.delayedLeave();
				return;
			}
			let t = c, r = l, a = u;
			if (!n.isMounted) {
				if (i) t = _ || c, r = v || l, a = y || u;
				else return;
			}
			let o = !1;
			e[ha] = (t) => {
				o || (o = !0, S(t ? a : r, [e]), w.delayedLeave && w.delayedLeave(), e[ha] = void 0);
			};
			let s = e[ha].bind(null, !1);
			t ? C(t, [e, s]) : s();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[ha] && t[ha](!0), n.isUnmounting) return r();
			S(f, [t]);
			let a = !1;
			t[ma] = (n) => {
				a || (a = !0, r(), S(n ? h : m, [t]), t[ma] = void 0, x[i] === e && delete x[i]);
			};
			let o = t[ma].bind(null, !1);
			x[i] = e, p ? C(p, [t, o]) : o();
		},
		clone(e) {
			let i = ba(e, t, n, r);
			return i.afterLeave = () => {
				w.afterLeave && w.afterLeave();
			}, i.delayLeave = (e, t, n) => {
				w.delayLeave ? w.delayLeave(e, t, n) : n();
			}, i.delayedLeave = () => {
				w.delayedLeave && w.delayedLeave();
			}, i;
		}
	};
	return w;
}
function xa(e) {
	if (!ao(e)) return pa(e.type) && e.children ? ya(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Sa(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Sa(pa(n.type) && xa(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Sa(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === K && d(e.children)) {
		let n = ac(e.children, !1);
		n && Sa(n, t);
	}
}
function Ca(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === K ? (o.patchFlag & 128 && i++, r = r.concat(Ca(o.children, t, s))) : (t || o.type !== hl) && r.push(s == null ? o : tu(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
function wa(e) {
	if (e.component) return wa(e.component.subTree);
	if (e.type === K) {
		let t = d(e.children) && ac(e.children, !1);
		return t ? wa(t) : void 0;
	}
	if (e.type !== hl) return e;
}
// @__NO_SIDE_EFFECTS__
function Ta(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Ea(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function eo(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var to = /* @__PURE__ */ new WeakMap();
function no(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => no(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (io(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && no(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? wu(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ U(v), b = v === t ? i : (e) => !eo(_, e) && u(y, e), x = (e, t) => !(t && eo(_, t));
	if (m != null && m !== p) {
		if (ro(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ gr(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) ri(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ gr(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), to.delete(e);
				};
				t.id = -1, to.set(e, t), rl(t, r);
			} else ro(e), i();
		}
	}
}
function ro(e) {
	let t = to.get(e);
	t && (t.flags |= 8, to.delete(e));
}
ie().requestIdleCallback, ie().cancelIdleCallback;
var io = (e) => !!e.type.__asyncLoader, ao = (e) => e.type.__isKeepAlive;
function oo(e, t) {
	co(e, "a", t);
}
function so(e, t) {
	co(e, "da", t);
}
function co(e, t, n = uu) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (uo(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) ao(e.parent.vnode) && lo(r, t, n, e), e = e.parent;
	}
}
function lo(e, t, n, r) {
	let i = uo(t, e, r, !0), a = uo("um", () => c(r[t], i), n);
	a.flags = 16;
}
function uo(e, t, n = uu, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ft();
			let i = mu(n), a = ii(t, n, e, r);
			return i(), pt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var fo = (e) => (t, n = uu) => {
	_u && e !== "sp" || uo(e, (...e) => t(...e), n);
}, po = fo("bm"), mo = fo("m"), ho = fo("bu"), go = fo("u"), _o = fo("bum"), vo = fo("um"), yo = fo("sp"), bo = fo("rtg"), xo = fo("rtc");
function So(e, t = uu) {
	uo("ec", e, t);
}
var Co = "components", wo = /* @__PURE__ */ Symbol.for("v-ndc");
function To(e, t, n = !0, r = !1) {
	let i = Ti || uu;
	if (i) {
		let n = i.type;
		if (e === Co) {
			let e = Tu(n, !1);
			if (e && (e === t || e === k(t) || e === ee(k(t)))) return n;
		}
		let a = Eo(i[e] || n[e], t) || Eo(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Eo(e, t) {
	return e && (e[t] || e[k(t)] || e[ee(k(t))]);
}
function es(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ ur(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ fr(e), s = /* @__PURE__ */ dr(e), e = Et(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? hr(mr(e[n])) : mr(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function ts(e, t, n, r, i, a) {
	if (n ??= {}, Ti.ce || Ti.parent && io(Ti.parent) && Ti.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), q(), Cl(K, null, [X("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = _l.length, l;
	q();
	try {
		let i = o && ns(o(n)), s = n.key || a || i && i.key;
		l = Cl(K, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = _l.length; e > c; e--) yl();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function ns(e) {
	return e.some((e) => !wl(e) || !(e.type === hl || e.type === K && !ns(e.children))) ? e : null;
}
var rs = (e) => e ? gu(e) ? wu(e) : rs(e.parent) : null, is = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => rs(e.parent),
	$root: (e) => rs(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ps(e),
	$forceUpdate: (e) => e.f ||= () => {
		gi(e.update);
	},
	$nextTick: (e) => e.n ||= mi.bind(e.proxy),
	$watch: (e) => ua.bind(e)
}), as = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), os = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (as(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else cs && (s[n] = 0);
		}
		let d = is[n], f, p;
		if (d) return n === "$attrs" && Ct(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return as(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || as(n, c) || u(o, c) || u(i, c) || u(is, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function ss(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var cs = !0;
function ls(e) {
	let t = ps(e), n = e.proxy, i = e.ctx;
	cs = !1, t.beforeCreate && ds(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: O, serverPrefetch: k, expose: A, inheritAttrs: j, components: ee, directives: te, filters: M } = t;
	if (u && us(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ sr(t));
	}
	if (cs = !0, o) for (let e in o) {
		let t = o[e], a = Eu({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) fs(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			ia(t, e[t]);
		});
	}
	f && ds(f, e, "c");
	function N(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (N(po, p), N(mo, m), N(ho, g), N(go, _), N(oo, y), N(so, b), N(So, O), N(xo, E), N(bo, D), N(_o, S), N(vo, w), N(yo, k), d(A)) {
		if (A.length) {
			let t = e.exposed ||= {};
			A.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === r && (e.render = T), j != null && (e.inheritAttrs = j), ee && (e.components = ee), te && (e.directives = te), k && Ea(e);
}
function us(e, t, n = r) {
	d(e) && (e = _s(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? aa(r.from || n, r.default, !0) : aa(r.from || n) : aa(r), /* @__PURE__ */ gr(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ds(e, t, n) {
	ii(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function fs(e, t, n, r) {
	let i = r.includes(".") ? da(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && ca(i, n);
	} else if (h(e)) ca(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => fs(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && ca(i, r, e);
		}
	}
}
function ps(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ms(c, e, o, !0)), ms(c, t, o)), v(t) && a.set(t, c), c;
}
function ms(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ms(e, a, n, !0), i && i.forEach((t) => ms(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = hs[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var hs = {
	data: gs,
	props: bs,
	emits: bs,
	methods: ys,
	computed: ys,
	beforeCreate: vs,
	created: vs,
	beforeMount: vs,
	mounted: vs,
	beforeUpdate: vs,
	updated: vs,
	beforeDestroy: vs,
	beforeUnmount: vs,
	destroyed: vs,
	unmounted: vs,
	activated: vs,
	deactivated: vs,
	errorCaptured: vs,
	serverPrefetch: vs,
	components: ys,
	directives: ys,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = vs(e[r], t[r]);
		return n;
	},
	provide: gs,
	inject: function(e, t) {
		return ys(_s(e), _s(t));
	}
};
function gs(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function _s(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function vs(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ys(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function bs(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), ss(e), ss(t ?? {})) : t;
}
function xs() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Ss = 0;
function Cs(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = xs(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Ss++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: td,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || X(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, wu(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (ii(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = ws;
				ws = l;
				try {
					return e();
				} finally {
					ws = t;
				}
			}
		};
		return l;
	};
}
var ws = null;
function Ts(e, n, r = t) {
	let i = du(), a = k(n), o = j(n), s = Es(e, a), c = function(e) {
		return new xr(e);
	}((s, c) => {
		let l, u = t, d;
		return function(e, t) {
			return la(e, null, { flush: "sync" });
		}(() => {
			let t = e[a];
			M(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!M(s, l) && !(u !== t && M(e, u))) return;
				let f = i.vnode.props, p = !!(f && (n in f || a in f || o in f) && (`onUpdate:${n}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${n}`, s), M(e, u) && (M(e, s) && !M(s, d) || p && u !== t && !M(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || t : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var Es = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${k(t)}Modifiers`] || e[`${j(t)}Modifiers`];
function ec(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Es(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(P)));
	let c, l = i[c = te(n)] || i[c = te(k(n))];
	!l && o && (l = i[c = te(j(n))]), l && ii(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, ii(u, e, 6, a);
	}
}
var tc = /* @__PURE__ */ new WeakMap();
function nc(e, t, n = !1) {
	let r = n ? tc : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = nc(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function rc(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, j(t)) || u(e, t));
}
function ic(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = ea(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = nu(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = nu(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : oc(c);
		}
	} catch (t) {
		_l.length = 0, ai(t, e, 1), v = X(hl);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = sc(y, a)), b = tu(b, y, !1, !0));
	}
	return n.dirs && (b = tu(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Sa(pa(b.type) && xa(b) || b, n.transition), v = b, ea(_), v;
}
function ac(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (wl(r)) {
			if (r.type !== hl || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var oc = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, sc = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function cc(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? lc(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (uc(o, r, n) && !rc(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || lc(r, o, l) : !!o;
	return !1;
}
function lc(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || uc(t, e, a) && !rc(n, a)) return !0;
	}
	return !1;
}
function uc(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !he(r, i) : r !== i;
}
function dc({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var fc = {}, pc = () => Object.create(fc), mc = (e) => Object.getPrototypeOf(e) === fc;
function hc(e, t, n, r = !1) {
	let i = {}, a = pc();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), _c(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return lr(e, !1, yn, er, rr);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function gc(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ U(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (rc(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = k(o);
						i[t] = vc(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		_c(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = j(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = vc(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && wt(e.attrs, "set", "");
}
function _c(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = k(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : rc(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ U(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = vc(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function vc(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = mu(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === j(n)) && (r = !0));
	}
	return r;
}
var yc = /* @__PURE__ */ new WeakMap();
function bc(e, r, i = !1) {
	let a = i ? yc : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = bc(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = k(c[e]);
		xc(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = k(e);
		if (xc(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function xc(e) {
	return e[0] !== "$" && !T(e);
}
var Sc = (e) => e === "_" || e === "_ctx" || e === "$stable", Cc = (e) => d(e) ? e.map(nu) : [nu(e)], wc = (e, t, n) => {
	if (t._n) return t;
	let r = ta((...e) => Cc(t(...e)), n);
	return r._c = !1, r;
}, Tc = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Sc(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = wc(n, i, r);
		else if (i != null) {
			let e = Cc(i);
			t[n] = () => e;
		}
	}
}, Ec = (e, t) => {
	let n = Cc(t);
	e.slots.default = () => n;
}, el = (e, t, n) => {
	for (let r in t) (n || !Sc(r)) && (e[r] = t[r]);
}, tl = (e, t, n) => {
	let r = e.slots = pc();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (el(r, t, n), n && ne(r, "_", e, !0)) : Tc(t, r);
	} else t && Ec(e, t);
}, nl = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : el(a, n, r) : (o = !n.$stable, Tc(n, a)), s = n;
	} else n && (Ec(e, n), s = { default: 1 });
	if (o) for (let e in a) !Sc(e) && s[e] == null && delete a[e];
}, rl = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : vi(e);
};
function il(e, i) {
	let a = ie();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Tl(e, t) && (i = de(e), ce(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case ml:
				y(e, t, r, i);
				break;
			case hl:
				b(e, t, r, i);
				break;
			case gl:
				e ?? x(t, r, i, s);
				break;
			case K:
				ee(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? te(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, R);
		}
		d != null && a ? no(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && no(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) E(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), k(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, E = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, al(e, a), s, u), _ && ra(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ou(f, r, e);
		}
		_ && ra(e, null, r, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[pl] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && rl(() => {
			try {
				f && ou(f, r, e), v && g.enter(d), _ && ra(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || fl(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ru(e[l]) : nu(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, k = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && ol(r, !1), (g = h.onVnodeBeforeUpdate) && ou(g, r, n, e), f && ra(n, e, r, "beforeUpdate"), r && ol(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, r, i, al(n, a), o) : s || re(e, n, l, null, r, i, al(n, a), o, !1), u > 0) {
			if (u & 16) j(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && j(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && rl(() => {
			g && ou(g, r, n, e), f && ra(n, e, r, "updated");
		}, i);
	}, A = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || dl(c), d = u && (c.type === K || !Tl(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, j = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ee = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && sl(e, t, !0)) : re(e, t, n, f, i, a, s, c, l);
	}, te = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : M(t, n, r, i, a, o, c) : ne(e, t, c);
	}, M = (e, t, n, r, i, a, o) => {
		let s = e.component = lu(e, r, i);
		if (ao(e) && (s.ctx.renderer = R), vu(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, P, o, a), !e.el) {
				let r = s.subTree = X(hl);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else P(s, e, t, n, i, a, o);
	}, ne = (e, t, n) => {
		let r = t.component = e.component;
		if (cc(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, F(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, P = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ll(e);
					if (n) {
						t && (t.el = c.el, F(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? rl(t, i) : l());
							};
							t.flags = 48, rl(t, i);
						});
						return;
					}
				}
				let u = t, d;
				ol(e, !1), t ? (t.el = c.el, F(e, t, o)) : t = c, n && N(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ou(d, s, t, c), ol(e, !0);
				let f = ic(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || dl(p)), de(p), e, i, a), t.el = f.el, u === null && dc(e, f.el), r && rl(r, i), (d = t.props && t.props.onVnodeUpdated) && rl(() => ou(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = io(t);
				if (ol(e, !1), l && N(l), !m && (o = c && c.onVnodeBeforeMount) && ou(o, d, t), ol(e, !0), s && pe) {
					let t = () => {
						e.subTree = ic(e), pe(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ic(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && rl(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					rl(() => ou(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && io(d.vnode) && d.vnode.shapeFlag & 256) && e.a && rl(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new we(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => gi(u), ol(e, !0), l();
	}, F = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, gc(e, t.props, r, n), nl(e, t.children, n), ft(), yi(e), pt();
	}, re = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				oe(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ae(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && L(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? oe(l, d, n, r, i, a, o, s, c) : L(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, ae = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? ru(t[p]) : nu(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? L(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, oe = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ru(t[u]) : nu(t[u]);
			if (Tl(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ru(t[p]) : nu(t[p]);
			if (Tl(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ru(t[u]) : nu(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ce(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ru(t[u]) : nu(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u], i;
				if (y >= b) ce(n, a, o, !0);
				else {
					if (n.key != null) i = g.get(n.key);
					else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Tl(n, t[_])) {
						i = _;
						break;
					}
					i === void 0 ? ce(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
				}
			}
			let w = x ? cl(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || dl(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? se(n, r, p, 2) : _--);
			}
		}
	}, se = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) se(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, R);
		else if (c === K) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) se(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === gl) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[ma] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), rl(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[ma];
					a._isLeaving && a[ma](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, ce = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ft(), no(s, null, n, e, !0), pt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !io(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ou(_, t, e), u & 6) ue(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && ra(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, R, r) : l && !l.hasOnce && (a !== K || d > 0 && d & 64) ? L(l, t, n, !1, !0) : (a === K && d & 384 || !i && u & 16) && L(c, t, n), r && le(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && rl(() => {
			_ && ou(_, t, e), h && ra(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, le = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === K;
		if (a && !i) {
			I(n, r);
			return;
		}
		if (t === gl) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? wa(e) : e, c = () => {
			a ? m(n) && I(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, I = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ue = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ul(c), ul(l), r && N(r), i.stop(), a ? (a.flags |= 8, ce(o, e, t, n)) : o && (o.transition = e.vnode.transition, ce(o, e, t, n)), s && rl(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, rl(u, t);
	}, L = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ce(e[o], t, n, r, i);
	}, de = (e) => {
		if (e.shapeFlag & 6) return de(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[fa];
		return n ? h(n) : t;
	}, fe = (e, t, n) => {
		Si(() => {
			e == null ? t._vnode && ce(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : cu);
	}, R = {
		p: v,
		um: ce,
		m: se,
		r: le,
		mt: M,
		mc: O,
		pc: re,
		pbc: A,
		n: de,
		o: e
	}, z, pe;
	return i && ([z, pe] = i(R)), {
		render: fe,
		hydrate: z,
		createApp: Cs(fe, z)
	};
}
function al({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ol({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function sl(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ru(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && sl(t, a)), a.type === ml && (a.patchFlag === -1 && (a = i[e] = ru(a)), a.el = t.el), a.type === gl && (a = i[e] = ru(a), a.el = t.el, a.anchor = t.anchor), a.type === hl && !a.el && (a.el = t.el);
	}
}
function cl(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function ll(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ll(t);
}
function ul(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function dl(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return dl(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? dl(n.activeBranch) : null;
}
var fl = (e) => e.__isSuspense, pl = /* @__PURE__ */ Symbol("_deferredEnter"), K = /* @__PURE__ */ Symbol.for("v-fgt"), ml = /* @__PURE__ */ Symbol.for("v-txt"), hl = /* @__PURE__ */ Symbol.for("v-cmt"), gl = /* @__PURE__ */ Symbol.for("v-stc"), _l = [], vl = null;
function q(e = !1) {
	_l.push(vl = e ? null : []);
}
function yl() {
	_l.pop(), vl = _l[_l.length - 1] || null;
}
var bl = 1;
function xl(e, t = !1) {
	bl += e, e < 0 && vl && t && (vl.hasOnce = !0);
}
function Sl(e) {
	return e.dynamicChildren = bl > 0 ? vl || n : null, yl(), bl > 0 && vl && vl.push(e), e;
}
function J(e, t, n, r, i, a) {
	return Sl(Y(e, t, n, r, i, a, !0));
}
function Cl(e, t, n, r, i) {
	return Sl(X(e, t, n, r, i, !0));
}
function wl(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Tl(e, t) {
	return e.type === t.type && e.key === t.key;
}
var El = ({ key: e }) => e ?? null, eu = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ gr(e) || h(e) ? {
	i: Ti,
	r: e,
	k: t,
	f: !!n
} : e);
function Y(e, t = null, n = null, r = 0, i = null, a = e === K ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && El(t),
		ref: t && eu(t),
		scopeId: Ei,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: Ti
	};
	return s ? (iu(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), bl > 0 && !o && vl && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && vl.push(c), c;
}
var X = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== wo || (e = hl), wl(e)) {
		let r = tu(e, t, !0);
		if (n && iu(r, n), bl > 0 && !a && vl) {
			let t = r.shapeFlag & 6 ? vl.indexOf(e) : -1;
			t > -1 ? vl[t] = r : vl.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ pr(e) ? s({}, e) : mc(e) ? s({}, e[Su] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = I(e)), v(n) && (/* @__PURE__ */ pr(n) && !d(n) && (n = s({}, n)), t.style = ae(n));
	}
	let c = g(e) ? 1 : fl(e) ? 128 : pa(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return Y(e, t, n, r, i, c, a, !0);
};
function tu(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? au(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && El(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(eu(t)) : [a, eu(t)] : eu(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== K ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && tu(e.ssContent),
		ssFallback: e.ssFallback && tu(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Sa(u, c.clone(u)), u;
}
function Z(e = " ", t = 0) {
	return X(ml, null, e, t);
}
function Q(e = "", t = !1) {
	return t ? (q(), Cl(hl, null, e)) : X(hl, null, e);
}
function nu(e) {
	return e == null || typeof e == "boolean" ? X(hl) : d(e) ? X(K, null, e.slice()) : wl(e) ? ru(e) : X(ml, null, String(e));
}
function ru(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : tu(e);
}
function iu(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), iu(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !mc(t) ? t._ctx = Ti : r === 3 && Ti && (Ti.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			iu(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Ti
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Z(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function au(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = I([t.class, r.class]));
		else if (e === "style") t.style = ae([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ou(e, t, n, r = null) {
	ii(e, t, 7, [n, r]);
}
var su = /* @__PURE__ */ xs(), cu = 0;
function lu(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || su, o = {
		uid: cu++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new be(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: bc(i, a),
		emitsOptions: nc(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = ec.bind(null, o), e.ce && e.ce(o), o;
}
var uu = null, du = () => uu || Ti, fu, pu;
{
	let e = ie(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	fu = t("__VUE_INSTANCE_SETTERS__", (e) => uu = e), pu = t("__VUE_SSR_SETTERS__", (e) => _u = e);
}
var mu = (e) => {
	let t = uu;
	return fu(e), e.scope.on(), () => {
		e.scope.off(), fu(t);
	};
}, hu = () => {
	uu && uu.scope.off(), fu(null);
};
function gu(e) {
	return e.vnode.shapeFlag & 4;
}
var _u = !1;
function vu(e, t = !1, n = !1) {
	t && pu(t);
	let { props: r, children: i } = e.vnode, a = gu(e);
	hc(e, r, a, t), tl(e, i, n || t);
	let o = a ? yu(e, t) : void 0;
	return t && pu(!1), o;
}
function yu(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, os);
	let { setup: r } = n;
	if (r) {
		ft();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, Cu),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = mu(e), a = ri(r, e, 0, [e.props, n]), o = y(a);
		if (pt(), i(), (o || e.sp) && !io(e) && Ea(e), o) {
			if (a.then(hu, hu), t) return a.then((n) => {
				pu(!0);
				try {
					bu(e, n, t);
				} finally {
					pu(!1);
				}
			}).catch((t) => {
				ai(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else bu(e, a, t);
	} else xu(e, t);
}
function bu(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = br(t)), xu(e, n);
}
function xu(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = mu(e);
		ft();
		try {
			ls(e);
		} finally {
			pt(), t();
		}
	}
}
var Su = /* @__PURE__ */ Symbol(), Cu = { get(e, t) {
	return Ct(e, "get", ""), t === Su ? e : e[t];
} };
function wu(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(br((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && ne(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in is) return is[n](e);
		},
		has(e, t) {
			return t in e || t in is;
		}
	}) : e.proxy;
}
function Tu(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
var Eu = (e, t) => /* @__PURE__ */ Cr(e, t, _u);
function ed(e, t, n) {
	try {
		xl(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? wl(t) ? X(e, null, [t]) : X(e, t) : X(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && wl(n) && (n = [n]), X(e, t, n));
	} finally {
		xl(1);
	}
}
var td = "3.5.48", nd = void 0, rd = typeof window < "u" && window.trustedTypes;
if (rd) try {
	nd = /* @__PURE__ */ rd.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var id = nd ? (e) => nd.createHTML(e) : (e) => e, ad = "http://www.w3.org/2000/svg", od = "http://www.w3.org/1998/Math/MathML", sd = typeof document < "u" ? document : null, cd = sd && /* @__PURE__ */ sd.createElement("template"), ld = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? sd.createElementNS(ad, e) : t === "mathml" ? sd.createElementNS(od, e) : n ? sd.createElement(e, { is: n }) : sd.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => sd.createTextNode(e),
	createComment: (e) => sd.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => sd.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			cd.innerHTML = id(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = cd.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ud = "transition", dd = "animation", fd = /* @__PURE__ */ Symbol("_vtc"), pd = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, md = /* @__PURE__ */ s({}, va, pd), hd = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, gd = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function _d(e) {
	let t = {};
	for (let n in e) n in pd || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = vd(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, xd(e, t ? d : c), xd(e, t ? u : o), n && n();
	}, D = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, xd(e, f), xd(e, m), xd(e, p), t && t();
	}, O = (e) => (t, n) => {
		let i = e ? w : y, o = () => {
			t._enterResolve === o && E(t, e, n);
		};
		t._enterResolve = o, hd(i, [t, o]), Sd(() => {
			xd(t, e ? l : a), t._enterResolve === o && (bd(t, e ? d : c), gd(i) || wd(t, r, g, o));
		});
	};
	return s(t, {
		onBeforeEnter(e) {
			hd(v, [e]), bd(e, a), bd(e, o);
		},
		onBeforeAppear(e) {
			hd(C, [e]), bd(e, l), bd(e, u);
		},
		onEnter: O(!1),
		onAppear: O(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && D(e, t);
			};
			e._leaveResolve = n, bd(e, f), e._enterCancelled ? (bd(e, p), tf(e)) : (tf(e), bd(e, p)), Sd(() => {
				e._leaveResolve === n && (xd(e, f), bd(e, m), gd(x) || wd(e, r, _, n));
			}), hd(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), hd(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), hd(T, [e]);
		},
		onLeaveCancelled(e) {
			D(e), hd(S, [e]);
		}
	});
}
function vd(e) {
	if (e == null) return null;
	if (v(e)) return [yd(e.enter), yd(e.leave)];
	{
		let t = yd(e);
		return [t, t];
	}
}
function yd(e) {
	return F(e);
}
function bd(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[fd] || (e[fd] = /* @__PURE__ */ new Set())).add(t);
}
function xd(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[fd];
	n && (n.delete(t), n.size || (e[fd] = void 0));
}
function Sd(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var Cd = 0;
function wd(e, t, n, r) {
	let i = e._endId = ++Cd, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = Td(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function Td(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${ud}Delay`), a = r(`${ud}Duration`), o = Ed(i, a), s = r(`${dd}Delay`), c = r(`${dd}Duration`), l = Ed(s, c), u = null, d = 0, f = 0;
	t === ud ? o > 0 && (u = ud, d = o, f = a.length) : t === dd ? l > 0 && (u = dd, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? ud : dd : null, f = u ? u === ud ? a.length : c.length : 0);
	let p = u === ud && /\b(?:transform|all)(?:,|$)/.test(r(`${ud}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Ed(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => ef(t) + ef(e[n])));
}
function ef(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function tf(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
var nf = /* @__PURE__ */ Symbol("_vod"), rf = /* @__PURE__ */ Symbol("_vsh"), af = {
	name: "show",
	beforeMount(e, { value: t }, n) {
		e[nf] = cf(e, n);
		let { transition: r } = n;
		r && t ? r.beforeEnter(e) : of(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), of(e, !0), r.enter(e)) : r.leave(e, () => {
			of(e, !1);
		}) : of(e, t));
	},
	beforeUnmount(e, { value: t }) {
		of(e, t);
	}
};
function of(e, t) {
	e.style.display = t ? e[nf] : "none", e[rf] = !t;
}
var sf;
function cf(e, { props: t }) {
	let n = e.style.display, r = t && t.style;
	return n === "none" && r && (df(sf ||= document.createElement("div"), null, r), n = sf.style.display, sf.style.cssText = ""), n === "none" ? "" : n;
}
var lf = /* @__PURE__ */ Symbol(""), uf = /(?:^|;)\s*display\s*:/;
function df(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? pf(r, t, "");
			}
			else for (let e in t) n[e] ?? pf(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? pf(r, i, "") : _f(e, i, !g(t) && t ? t[i] : void 0, o) || pf(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[lf];
			e && (n += ";" + e), r.cssText = n, a = uf.test(n);
		}
	} else t && e.removeAttribute("style");
	nf in e && (i && t === n || (e[nf] = a ? r.display : ""), e[rf] && (r.display = "none"));
}
var ff = /\s*!important$/;
function pf(e, t, n) {
	if (d(n)) n.forEach((n) => pf(e, t, n));
	else if (n ??= "", t.startsWith("--")) ff.test(n) ? e.setProperty(t, n.replace(ff, ""), "important") : e.setProperty(t, n);
	else {
		let r = gf(e, t);
		ff.test(n) ? e.setProperty(j(r), n.replace(ff, ""), "important") : e[r] = n;
	}
}
var mf = [
	"Webkit",
	"Moz",
	"ms"
], hf = {};
function gf(e, t) {
	let n = hf[t];
	if (n) return n;
	let r = k(t);
	if (r !== "filter" && r in e) return hf[t] = r;
	r = ee(r);
	for (let n = 0; n < mf.length; n++) {
		let i = mf[n] + r;
		if (i in e) return hf[t] = i;
	}
	return t;
}
function _f(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var vf = "http://www.w3.org/1999/xlink";
function yf(e, t, n, r, i, a = de(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(vf, t.slice(6, t.length)) : e.setAttributeNS(vf, t, n) : n == null || a && !fe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function bf(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? id(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = fe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
var xf = /* @__PURE__ */ Symbol("_vei");
function Sf(e, t, n, r, i = null) {
	let a = e[xf] || (e[xf] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Tf(t);
		r ? function(e, t, n, r) {
			e.addEventListener(t, n, r);
		}(e, n, a[t] = np(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var Cf = /(Once|Passive|Capture)$/, wf = /^on:?(?:Once|Passive|Capture)$/;
function Tf(e) {
	let t, n;
	for (; (n = e.match(Cf)) && !wf.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : j(e.slice(2)), t];
}
var Ef = 0, ep = /* @__PURE__ */ Promise.resolve(), tp = () => Ef ||= (ep.then(() => Ef = 0), Date.now());
function np(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && ii(e, t, 5, a);
			}
		} else ii(r, t, 5, [e]);
	};
	return n.value = e, n.attached = tp(), n;
}
var rp = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ip = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[fd];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? df(e, n, r) : a(t) ? o(t) || Sf(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : ap(e, t, r, c)) ? (bf(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || yf(e, t, r, c, s, t !== "value")) : e._isVueCE && (op(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? bf(e, k(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), yf(e, t, r, c));
};
function ap(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && rp(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return rp(t) && g(n) ? !1 : t in e;
}
function op(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = k(t);
	return Array.isArray(n) ? n.some((e) => k(e) === r) : Object.keys(n).some((e) => k(e) === r);
}
var sp = /* @__PURE__ */ new WeakMap(), cp = /* @__PURE__ */ new WeakMap(), lp = /* @__PURE__ */ Symbol("_moveCb"), up = /* @__PURE__ */ Symbol("_enterCb"), dp = /* @__PURE__ */ new WeakMap(), fp = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, md, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = du(), r = ga(), i, a, o, s, c = () => (s === void 0 && (s = i.length > 0 && yp(i[0].el, n.vnode.el, mp(e))), s);
		return go(() => {
			if (dp.delete(n), !c()) {
				i = [], o = void 0;
				return;
			}
			let t = mp(e);
			i.forEach(pp);
			let r = o && function(e, t) {
				let n = e.find((e) => e.willMove() && e.item.contains(t));
				return n && gp(n.item, n);
			}(o, n.vnode.el);
			o = void 0, i.forEach((e) => function(e, t) {
				cp.set(e, gp(e.el, t));
			}(e, r));
			let a = i.filter(hp);
			tf(n.vnode.el), a.forEach((e) => {
				let n = e.el, r = n.style;
				bd(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[lp] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[lp] = null, xd(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let l = /* @__PURE__ */ U(e), u = _d(l), d = l.tag || K;
			if (i = [], s = void 0, a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[rf] && (i.push(t), Sa(t, ba(t, u, r, n)), sp.set(t, gp(t.el)));
			}
			a = t.default ? Ca(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && Sa(t, ba(t, u, r, n));
			}
			return i.length && (o = _p(n), dp.set(n, c)), X(d, null, a);
		};
	}
});
function pp(e) {
	let t = e.el;
	t[lp] && t[lp](), t[up] && t[up]();
}
function mp(e) {
	return e.moveClass || `${e.name || "v"}-move`;
}
function hp(e) {
	let t = sp.get(e), n = cp.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), Number.isFinite(o) && o !== 0 || (o = 1), Number.isFinite(s) && s !== 0 || (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function gp(e, t) {
	let n = e.getBoundingClientRect();
	return {
		left: n.left - (t ? t.left : 0),
		top: n.top - (t ? t.top : 0)
	};
}
function _p(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let r = dp.get(n);
		if (r) {
			let i = vp(n.vnode.el, e.vnode.el);
			i && (t ||= []).push(s(gp(i), {
				item: i,
				willMove: r
			}));
		}
	}
	return t;
}
function vp(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
}
function yp(e, t, n) {
	let r = e.cloneNode(), i = e[fd];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = Td(r);
	return a.removeChild(r), o;
}
var bp = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], xp = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => bp.some((n) => e[`${n}Key`] && !t.includes(n))
}, Sp = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = xp[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Cp = /* @__PURE__ */ s({ patchProp: ip }, ld), wp, Tp = ((...e) => {
	let t = (wp ||= function(e) {
		return il(e);
	}(Cp)).createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = g(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ep(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ep(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// games/shared/club.ts
var em = ["🔥", "💀"], tm = [
	.5,
	.3,
	.2
], nm = (e, t) => Math.floor(e * (tm[t - 1] ?? 0) + 1e-9);
function rm(e, t, n, r) {
	let { best: i, text: a, streak: o, bestStreak: s } = e ?? {
		best: 0,
		text: "",
		streak: 0,
		bestStreak: 0
	}, c = r === void 0 ? o : r ? o + 1 : 0, l = r !== !1 && t > i;
	return {
		best: l ? t : i,
		text: l ? n : a,
		streak: c,
		bestStreak: Math.max(s, c)
	};
}
var im = (e, t, n, r = `${Number((n / t).toFixed(2))}x`) => n === t ? rm(e, 0, "") : rm(e, n / t, r, n > t), am = 3e3;
function om(e) {
	let t = 0, n = 0, r = 0;
	async function i(e) {
		let n = t, r = await e();
		s.data && r.serverNow < s.data.serverNow || (s.data = r, !s.pending && n === t && (s.coins = r.coins, s.records = r.records));
	}
	let a = () => i(() => e.state()).catch(() => {}), o = () => void (document.hidden || a()), s = /* @__PURE__ */ sr({
		data: void 0,
		coins: 0,
		records: {},
		pending: 0,
		refresh: a,
		react: (t, n) => i(() => e.react(t, n)),
		refuse: (e) => s.data && s.coins < e ? `You need ${e - s.coins} more coins.${s.coins >= 10 ? " Try a smaller bet." : ""}` : "",
		play(e, n) {
			let r = !0, i = 0;
			s.coins -= n, s.pending++, t++;
			let o = () => {
				r && (r = !1, s.pending--, t++, a());
			};
			return {
				win(e) {
					r && (s.coins += e, i += e);
				},
				done() {
					r && (s.records[e] = im(s.records[e], n, i)), o();
				},
				leave: o,
				cancel() {
					r && (s.coins += n), o();
				}
			};
		},
		watch() {
			return n++ || (o(), r = window.setInterval(o, am), document.addEventListener("visibilitychange", o)), () => {
				--n || (clearInterval(r), document.removeEventListener("visibilitychange", o));
			};
		}
	});
	return s;
}
var sm = Symbol("club"), cm = () => aa(sm, void 0), lm = { class: "flex gap-2" }, um = ["aria-label"], dm = ["aria-pressed", "onClick"], fm = {
	class: "grid flex-1 grid-cols-4 gap-2",
	role: "group",
	"aria-label": "Your bet"
}, pm = [
	"aria-pressed",
	"disabled",
	"onClick"
], mm = ["disabled"], hm = /* @__PURE__ */ Ta({
	__name: "BetPicker",
	props: /*@__PURE__*/ function(e, t) {
		return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, ss(e), ss(t));
	}({
		bets: {},
		disabled: { type: Boolean },
		autos: {},
		autoText: { type: Function },
		autoLabel: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {},
		auto: { default: 0 },
		autoModifiers: {}
	}),
	emits: ["update:modelValue", "update:auto"],
	setup(e) {
		let t = Ts(e, "modelValue"), n = Ts(e, "auto"), r = cm(), i = /* @__PURE__ */ W(!1);
		return (a, o) => (q(), J("div", lm, [i.value ? (q(), J("div", {
			key: 0,
			class: "grid flex-1 auto-cols-fr grid-flow-col gap-1.5",
			role: "group",
			"aria-label": e.autoLabel
		}, [(q(!0), J(K, null, es([0, ...e.autos], (t) => (q(), J("button", {
			key: t,
			type: "button",
			class: I(["min-h-11 rounded-full border-[3px] border-black text-sm font-black", n.value === t ? "bg-black text-white" : "bg-white"]),
			"aria-pressed": n.value === t,
			onClick: (e) => function(e) {
				n.value = e, i.value = !1;
			}(t)
		}, B(t ? e.autoText(t) : "Off"), 11, dm))), 128))], 8, um)) : (q(), J(K, { key: 1 }, [
			Y("div", fm, [(q(!0), J(K, null, es(e.bets, (n) => (q(), J("button", {
				key: n,
				type: "button",
				class: I(["min-h-11 rounded-xl border-[3px] border-black font-black", [t.value === n ? "bg-black text-white" : "bg-white", G(r)?.data && G(r).coins < n && "opacity-40"]]),
				"aria-pressed": t.value === n,
				disabled: e.disabled,
				onClick: (e) => t.value = n
			}, B(n), 11, pm))), 128))]),
			e.autos ? (q(), J("button", {
				key: 0,
				type: "button",
				class: I(["min-h-11 w-20 rounded-full border-[3px] border-black text-sm leading-tight font-black", n.value ? "bg-greeny" : "bg-white"]),
				disabled: e.disabled,
				onClick: o[0] ||= (e) => i.value = !0
			}, [
				o[1] ||= Z(" Auto", -1),
				o[2] ||= Y("br", null, null, -1),
				Z(B(n.value ? e.autoText(n.value) : "off"), 1)
			], 10, mm)) : Q("", !0),
			ts(a.$slots, "default")
		], 64))]));
	}
}), gm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function _m(e, t = 8) {
	if (!e || gm()) return;
	let n = Array.from({ length: 9 }, (e, n) => {
		let r = t * (1 - n / 8);
		return { transform: `translate(${(n % 2 ? 1 : -1) * r}px, ${(n % 3 ? .5 : -.5) * r}px)` };
	});
	e.animate(n, { duration: 380 });
}
function vm(e, t = .5) {
	e && !gm() && e.animate([
		{ transform: `scale(${t})` },
		{
			transform: "scale(1.18)",
			offset: .55
		},
		{ transform: "scale(1)" }
	], {
		duration: 320,
		easing: "ease-out"
	});
}
var ym = {
	mounted: (e) => vm(e),
	updated: (e, { value: t, oldValue: n }) => {
		t !== n && vm(e, .8);
	}
}, bm = /* @__PURE__ */ Ta({
	__name: "ConfettiLayer",
	setup(e, { expose: t }) {
		let n = /* @__PURE__ */ W(), r = [
			"#ff9cdd",
			"#5fd0b4",
			"#ffe927",
			"#70acfe",
			"#ffa24b",
			"#ffffff"
		], i = [], a = 0, o = 0;
		function s(e) {
			let t = n.value, r = t?.getContext("2d");
			if (!t || !r) return;
			let c = Math.min(.05, Math.max(0, (e - o) / 1e3));
			o = e;
			let l = Math.min(2, window.devicePixelRatio || 1), u = Math.round(t.clientWidth * l), d = Math.round(t.clientHeight * l);
			(t.width !== u || t.height !== d) && (t.width = u, t.height = d), r.setTransform(l, 0, 0, l, 0, 0), r.clearRect(0, 0, t.clientWidth, t.clientHeight), i = i.filter((e) => (e.age += c) < e.life);
			for (let e of i) e.vx *= Math.exp(-c * 1.8), e.vy = e.vy * Math.exp(-c * 1.2) + 620 * c, e.x += e.vx * c, e.y += e.vy * c, r.save(), r.translate(e.x, e.y), r.rotate(e.turn + e.age * 7), r.scale(1, Math.cos(e.age * 11 + e.turn)), r.globalAlpha = Math.min(1, (e.life - e.age) * 3), r.fillStyle = e.color, r.fillRect(-e.size / 2, -e.size / 2, e.size, e.size), r.restore();
			a = i.length ? requestAnimationFrame(s) : 0;
		}
		return _o(() => cancelAnimationFrame(a)), t({ burst: function(e = .5, t = .5, c = 80, l = r) {
			let u = n.value;
			if (u && !gm()) {
				for (let n = 0; n < c; n++) {
					let r = Math.random() * Math.PI * 2, a = (.25 + Math.random() * .75) * (260 + c * 3);
					i.push({
						x: e * u.clientWidth,
						y: t * u.clientHeight,
						vx: Math.cos(r) * a,
						vy: Math.sin(r) * a - 160,
						turn: Math.random() * 6,
						age: 0,
						life: .9 + Math.random() * .8,
						size: 5 + Math.random() * 7,
						color: l[n % l.length]
					});
				}
				i = i.slice(-400), a ||= (o = performance.now(), requestAnimationFrame(s));
			}
		} }), (e, t) => (q(), J("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "pointer-events-none absolute inset-0 z-20 h-full w-full",
			"aria-hidden": "true"
		}, null, 512));
	}
}), xm = {
	key: 0,
	role: "alert",
	class: "pointer-events-none absolute inset-x-0 bottom-full z-40 mx-auto mb-3 w-fit max-w-[92%] rounded-2xl border-[3px] border-black bg-white px-4 py-1.5 text-center font-black text-red-700 shadow-cartoon"
}, Sm = /* @__PURE__ */ Ta({
	__name: "GameError",
	props: { text: {} },
	setup(e) {
		return (t, n) => e.text ? (q(), J("p", xm, B(e.text), 1)) : Q("", !0);
	}
});
// games/shared/shareCard.ts
function Cm(e) {
	let t = document.createElement("canvas");
	t.width = t.height = 1080;
	let n = t.getContext("2d");
	n.fillStyle = "#ffe927", n.fillRect(0, 0, 1080, 1080), n.translate(540, 560), n.fillStyle = "#ffc233";
	for (let e = 0; e < 16; e++) n.rotate(Math.PI / 8), n.beginPath(), n.moveTo(0, 0), n.lineTo(1100, -110), n.lineTo(1100, 110), n.fill();
	n.textAlign = "center", n.textBaseline = "middle", n.lineJoin = "round", n.strokeStyle = "#000";
	let r = (e, t, r, i) => {
		n.font = `${r}px tusker-7600, Impact, sans-serif`, r = Math.min(r, r * 940 / n.measureText(e).width), n.font = `${r}px tusker-7600, Impact, sans-serif`, n.lineWidth = r * .2, n.strokeText(e, 0, t), n.fillStyle = i, n.fillText(e, 0, t);
	};
	return r(e.name.toUpperCase(), -380, 120, "#fff"), r(e.text.toUpperCase(), -90, 330, "#ff9cdd"), r(`+${e.won} COINS`, 190, 150, "#5fd0b4"), r(e.game.toUpperCase(), 350, 90, "#fff"), r("NULLOS.CA", 455, 50, "#fff"), new Promise((e) => t.toBlob((t) => e(t ? new File([t], "nullos-win.png", { type: "image/png" }) : void 0)));
}
async function wm(e) {
	if (navigator.canShare?.({ files: [e] })) return navigator.share({ files: [e] }).catch(() => {});
	let t = document.createElement("a");
	t.href = URL.createObjectURL(e), t.download = e.name, t.click(), setTimeout(() => URL.revokeObjectURL(t.href), 1e4);
}
// games/shared/ClubNews.vue?vue&type=script&setup=true&lang.ts
var Tm = { key: 0 }, Em = {
	key: 0,
	class: "text-sm font-bold"
}, eh = { class: "mt-2 space-y-1" }, th = { class: "truncate" }, nh = {
	key: 0,
	class: "font-bold"
}, rh = { class: "space-y-1" }, ih = { class: "min-w-0 flex-1 truncate" }, ah = { key: 0 }, oh = { class: "min-w-14 text-right font-tusker-7600 text-xl leading-none" }, sh = { class: "space-y-1" }, ch = { class: "min-w-0 flex-1 py-1 leading-tight" }, lh = { class: "block truncate" }, uh = { class: "text-emerald-700" }, dh = [
	"disabled",
	"aria-label",
	"onClick"
], fh = {
	key: 0,
	class: "font-bold"
}, ph = {
	key: 3,
	role: "alert",
	class: "mt-2 font-bold text-red-700"
}, mh = /* @__PURE__ */ Ta({
	__name: "ClubNews",
	props: { club: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ W(""), r = /* @__PURE__ */ W(), i = (e) => e > 0 ? `+${e}` : String(e);
		async function a(e) {
			n.value = "", await e.catch((e) => n.value = e.message);
		}
		let o = (e, n) => a(t.club.react(e, n));
		return ca(() => t.club.data?.best?.id, async () => {
			let e = t.club.data?.best;
			r.value = e && await Cm(e);
		}, { immediate: !0 }), (t, a) => e.club.data ? (q(), J("div", Tm, [
			e.club.data.lastWeek ? (q(), J("p", Em, " Last week: 👑 " + B(e.club.data.lastWeek.best ?? "nobody") + ", 🤡 " + B(e.club.data.lastWeek.worst ?? "nobody"), 1)) : Q("", !0),
			Y("ol", eh, [(q(!0), J(K, null, es(e.club.data.week, (t, n) => (q(), J("li", {
				key: n,
				class: I(["flex justify-between rounded-xl border-2 border-black px-3 py-1 font-black", t.mine ? "bg-yellowy" : "bg-white"])
			}, [Y("span", th, B(n === 0 && t.profit > 0 ? "👑" : n === e.club.data.week.length - 1 && t.profit < 0 ? "🤡" : `${n + 1}.`) + " " + B(t.mine ? "You" : t.name), 1), Y("span", { class: I(["tabular-nums", t.profit > 0 ? "text-emerald-700" : t.profit < 0 ? "text-red-700" : ""]) }, B(i(t.profit)), 3)], 2))), 128)), e.club.data.week.length ? Q("", !0) : (q(), J("li", nh, "Nobody has played yet. The crown is free!"))]),
			e.club.data.best && r.value ? (q(), J("button", {
				key: 1,
				type: "button",
				class: "mt-3 min-h-12 w-full rounded-xl border-[3px] border-black bg-pinky font-black shadow-cartoon active:translate-y-0.5",
				onClick: a[0] ||= (e) => G(wm)(r.value)
			}, " Share my best win: " + B(e.club.data.best.text) + ", +" + B(e.club.data.best.won), 1)) : Q("", !0),
			Object.keys(e.club.records).length ? (q(), J(K, { key: 2 }, [a[1] ||= Y("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "My records", -1), Y("ul", rh, [(q(!0), J(K, null, es(e.club.records, (e, t) => (q(), J("li", {
				key: t,
				class: "flex items-center gap-2 rounded-xl border-2 border-black px-3 py-1 text-sm font-bold"
			}, [
				Y("span", ih, B(t), 1),
				e.bestStreak > 1 ? (q(), J("span", ah, B(e.bestStreak) + " wins in a row", 1)) : Q("", !0),
				Y("span", oh, B(e.text || "No win yet"), 1)
			]))), 128))])], 64)) : Q("", !0),
			a[2] ||= Y("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "Big wins", -1),
			Y("ul", sh, [(q(!0), J(K, null, es(e.club.data.wins, (e) => (q(), J("li", {
				key: e.id,
				class: "flex items-center gap-2 rounded-xl border-2 border-black pl-3 text-sm font-bold"
			}, [Y("span", ch, [Y("span", lh, B(e.mine ? "You" : e.name) + ": " + B(e.text) + " on " + B(e.game), 1), Y("span", uh, "+" + B(e.won), 1)]), (q(!0), J(K, null, es(G(em), (t) => (q(), J("button", {
				key: t,
				type: "button",
				class: I(["min-h-11 min-w-11 rounded-lg disabled:opacity-60", e.reactions[t].includes("You") && "bg-yellowy"]),
				disabled: e.mine,
				"aria-label": `${t} from ${e.reactions[t].join(", ") || "nobody"}`,
				onClick: (n) => o(e.id, t)
			}, B(t) + B(e.reactions[t].length || ""), 11, dh))), 128))]))), 128)), e.club.data.wins.length ? Q("", !0) : (q(), J("li", fh, "No big wins yet."))]),
			n.value ? (q(), J("p", ph, B(n.value), 1)) : Q("", !0)
		])) : Q("", !0);
	}
}), hh = {
	key: 0,
	class: "col-start-2 row-start-3 flex min-h-0 flex-col bg-white"
}, gh = {
	key: 0,
	class: "mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-2xl border-[3px] border-black p-3",
	"aria-label": "The club"
}, _h = { class: "mt-auto pt-2 text-center text-sm font-bold text-black/60" }, vh = /* @__PURE__ */ Ta({
	__name: "ClubSide",
	props: { keys: {} },
	setup(e) {
		let t = cm(), n = window.matchMedia("(min-width: 64rem)"), r = /* @__PURE__ */ W(n.matches), i = () => r.value = n.matches;
		return mo(() => n.addEventListener("change", i)), _o(() => n.removeEventListener("change", i)), (n, i) => r.value ? (q(), J("div", hh, [G(t)?.data ? (q(), J("section", gh, [i[0] ||= Y("h2", { class: "font-tusker-7600 text-2xl uppercase" }, "This week", -1), X(mh, { club: G(t) }, null, 8, ["club"])])) : Q("", !0), Y("p", _h, B(e.keys), 1)])) : Q("", !0);
	}
}), yh = {
	key: 0,
	role: "dialog",
	"aria-label": "The club",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
}, bh = { class: "flex items-center justify-between" }, xh = /* @__PURE__ */ Ta({
	__name: "ClubSheet",
	props: { club: {} },
	emits: ["close", "howTo"],
	setup(e) {
		return (t, n) => (q(), J("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: n[2] ||= Sp((e) => t.$emit("close"), ["self"])
		}, [e.club.data ? (q(), J("div", yh, [
			Y("div", bh, [n[3] ||= Y("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "This week", -1), Y("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			X(mh, { club: e.club }, null, 8, ["club"]),
			Y("button", {
				type: "button",
				class: "mt-3 min-h-11 w-full font-black underline",
				onClick: n[1] ||= (e) => t.$emit("howTo")
			}, "How to play")
		])) : Q("", !0)]));
	}
}), Sh = ["aria-pressed"], Ch = {
	viewBox: "0 0 24 24",
	class: "size-6",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, wh = ["d"], Th = /* @__PURE__ */ Ta({
	__name: "SoundButton",
	props: { sound: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ W(t.sound.muted);
		function r() {
			t.sound.unlock(), n.value = t.sound.muted = !n.value;
		}
		return (e, t) => (q(), J("button", {
			type: "button",
			class: "flex size-11 items-center justify-center rounded-full border-[3px] border-black bg-white",
			"aria-pressed": !n.value,
			"aria-label": "Sound",
			onClick: r
		}, [(q(), J("svg", Ch, [t[0] ||= Y("path", {
			d: "M4 9v6h4l5 4V5L8 9z",
			fill: "currentColor"
		}, null, -1), Y("path", { d: n.value ? "m17 9 5 6m0-6-5 6" : "M17 9a4 4 0 0 1 0 6m2.5-8.5a8 8 0 0 1 0 11" }, null, 8, wh)]))], 8, Sh));
	}
}), Eh = { class: "relative z-50 shrink-0 lg:col-start-2 lg:row-start-1 lg:bg-white" }, eg = { class: "relative" }, tg = {
	key: 0,
	class: "flex h-11 items-center gap-2 px-2 pb-1"
}, ng = {
	class: "flex items-center gap-1.5 rounded-full border-[3px] border-black bg-white py-0.5 pr-3 pl-1 font-black tabular-nums",
	"aria-label": "My coins"
}, rg = ["aria-label"], ig = { class: "block truncate" }, ag = ["aria-label", "onClick"], og = { class: "pointer-events-none fixed inset-0 z-50" }, sg = {
	key: 0,
	class: "absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-center font-tusker-7600 text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]",
	role: "status"
}, cg = { class: "text-5xl" }, lg = { class: "text-8xl" }, ug = {
	key: 3,
	class: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5"
}, dg = {
	role: "dialog",
	"aria-label": "How to play",
	class: "w-full max-w-sm rounded-2xl border-[3px] border-black bg-white p-5 text-center shadow-cartoon"
}, fg = { class: "mt-2 space-y-2 text-left font-bold" }, pg = { class: "font-tusker-7600 text-2xl leading-none" }, mg = "nullos.games.jackpot", hg = /* @__PURE__ */ Ta({
	__name: "GameHeader",
	props: {
		sound: {},
		game: {},
		howTo: {},
		quiet: { type: Boolean }
	},
	setup(e) {
		let t = e, n = cm(), r = /* @__PURE__ */ W(!1), i = /* @__PURE__ */ W(), a = /* @__PURE__ */ W(), o = /* @__PURE__ */ W(), s = 0, c = 0, l = 0, u, d = !1, f = /* @__PURE__ */ new Set(), p = `nullos.games.seen.${t.game.id}`, m = /* @__PURE__ */ W(localStorage.getItem(p) !== "1");
		function h() {
			t.sound.unlock(), localStorage.setItem(p, "1"), m.value = !1;
		}
		function g(e, n, i = !1) {
			t.quiet || r.value || m.value || (a.value = {
				key: ++l,
				text: e,
				win: n,
				best: i
			}, clearTimeout(s), s = window.setTimeout(() => a.value = void 0, 4500), t.sound.tone(880, 1175, .12, .05));
		}
		function _() {
			g("Pour your daily pint in Split the G to win it. At midnight, the 3 closest pours share it. Every slot spin and Plinko ball adds to it.");
		}
		let v = Eu(() => n?.data);
		ca(v, (e) => {
			if (!e) return;
			let t = e.wins.find((e) => !e.mine && e.id > (u ?? 1e400));
			t && g(`${t.name} hit ${t.text} on ${t.game}! +${t.won}`, t), u = Math.max(u ?? 0, ...e.wins.map((e) => e.id));
			let n = e.wins.filter((e) => e.mine).flatMap((e) => em.flatMap((t) => e.reactions[t].map((n) => ({
				key: `${e.id} ${t} ${n}`,
				text: `${n} ${t} your ${e.text}`
			})))), r = n.find((e) => !f.has(e.key));
			r && d && g(r.text), f = new Set(n.map((e) => e.key)), d = !0;
		}), ca([
			v,
			() => t.quiet,
			m
		], () => {
			let e = v.value?.jackpot, n = e?.shares.find((e) => e.mine)?.won;
			!n || t.quiet || m.value || localStorage.getItem(mg) === e.day || (localStorage.setItem(mg, e.day), o.value = {
				text: "Your part of the jackpot!",
				won: n
			}, a.value = void 0, t.sound.win(!0), i.value?.burst(.5, .4, 400), clearTimeout(c), c = window.setTimeout(() => o.value = void 0, 5e3));
		});
		let y = Eu(() => n?.records[t.game.title]), b, x = !1;
		ca([
			y,
			v,
			() => t.quiet,
			r,
			m
		], () => {
			if (!v.value) return;
			let e = y.value;
			if (x || (x = !0, b = e), !e || t.quiet || r.value || m.value) return;
			let { best: n, streak: a } = b ?? {
				best: 0,
				streak: 0
			};
			b = e, n && e.best > n ? (g(`New best: ${e.text}!`, void 0, !0), i.value?.burst(.5, .2, 90)) : [
				3,
				5,
				10,
				15,
				20,
				25,
				30
			].some((t) => t > a && t <= e.streak) && g(`${e.streak} wins in a row!`, void 0, !0);
		}, { immediate: !0 });
		let S = () => {}, C = (e) => e.metaKey || e.ctrlKey || e.altKey || document.querySelector("[role=dialog]") || (document.activeElement ?? document.body) !== document.body ? null : document.querySelector(`[data-key="${CSS.escape(e.code)}"]`);
		function w(e) {
			let t = C(e);
			t && (e.preventDefault(), e.repeat || (t instanceof HTMLButtonElement ? t.click() : t.dispatchEvent(new PointerEvent("pointerdown", {
				bubbles: !0,
				cancelable: !0
			}))));
		}
		let T = (e) => {
			e.detail && document.activeElement instanceof HTMLButtonElement && document.activeElement.blur();
		}, E;
		return mo(() => {
			document.addEventListener("touchstart", S, { passive: !0 }), document.addEventListener("keydown", w), document.addEventListener("click", T), E = n?.watch();
		}), _o(() => {
			document.removeEventListener("touchstart", S), document.removeEventListener("keydown", w), document.removeEventListener("click", T), clearTimeout(s), clearTimeout(c), E?.();
		}), (t, s) => (q(), J("div", Eh, [
			Y("div", eg, [ts(t.$slots, "default"), X(Th, {
				sound: e.sound,
				class: "absolute top-1/2 right-2 -translate-y-1/2"
			}, null, 8, ["sound"])]),
			G(n)?.data ? (q(), J("div", tg, [
				Y("p", ng, [s[4] ||= Y("span", {
					class: "size-5 rounded-full border-2 border-black bg-gold",
					"aria-hidden": "true"
				}, null, -1), Z(B(G(n).coins.toLocaleString("en-CA")), 1)]),
				y.value && y.value.streak > 1 ? na((q(), J("p", {
					key: 0,
					class: "-ml-1 shrink-0 text-sm font-black tabular-nums",
					"aria-label": `${y.value.streak} wins in a row`
				}, [Z(" 🔥" + B(y.value.streak), 1)], 8, rg)), [[G(ym), y.value.streak]]) : Q("", !0),
				na((q(), J("button", {
					type: "button",
					class: "relative min-w-0 flex-1 rounded-full border-[3px] border-black bg-pinky py-0.5 text-center text-sm leading-6 font-black tabular-nums after:absolute after:-inset-y-2 after:inset-x-0",
					onClick: _
				}, [Y("span", ig, "Jackpot " + B(G(n).data.pot.toLocaleString("en-CA")), 1)])), [[G(ym), G(n).data.pot]]),
				Y("button", {
					type: "button",
					class: "relative rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black after:absolute after:-inset-2 lg:hidden",
					onClick: s[0] ||= (e) => r.value = !0
				}, " 👑 Club "),
				Y("button", {
					type: "button",
					class: "hidden rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black lg:block",
					onClick: s[1] ||= (e) => m.value = !0
				}, " How to play ")
			])) : Q("", !0),
			a.value ? na((q(), J("div", {
				key: a.value.key,
				class: I(["absolute inset-x-2 top-full mt-1 flex items-center gap-1 rounded-2xl border-[3px] border-black pl-3 shadow-cartoon", a.value.best ? "bg-yellowy" : "bg-white"]),
				role: "status"
			}, [Y("span", { class: I(["min-w-0 flex-1 py-2 leading-tight", a.value.best ? "pr-3 text-center font-tusker-7600 text-2xl uppercase" : "text-sm font-black"]) }, B(a.value.text), 3), a.value.win ? (q(!0), J(K, { key: 0 }, es(G(em), (e) => (q(), J("button", {
				key: e,
				type: "button",
				class: "size-11 text-2xl",
				"aria-label": `Send ${a.value.win.name} ${e}`,
				onClick: (t) => function(e) {
					let { win: t } = a.value;
					a.value = void 0, n.react(t.id, e).catch(() => {});
				}(e)
			}, B(e), 9, ag))), 128)) : Q("", !0)], 2)), [[G(ym), a.value.key]]) : Q("", !0),
			Y("div", og, [o.value ? (q(), J("div", sg, [na((q(), J("span", cg, [Z(B(o.value.text), 1)])), [[G(ym), o.value.won]]), na((q(), J("span", lg, [Z("+" + B(o.value.won), 1)])), [[G(ym), o.value.won]])])) : Q("", !0), X(bm, {
				ref_key: "confetti",
				ref: i
			}, null, 512)]),
			r.value && G(n) ? (q(), Cl(xh, {
				key: 2,
				club: G(n),
				onClose: s[2] ||= (e) => r.value = !1,
				onHowTo: s[3] ||= (e) => (r.value = !1, m.value = !0)
			}, null, 8, ["club"])) : Q("", !0),
			m.value ? (q(), J("div", ug, [Y("div", dg, [
				s[5] ||= Y("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "How to play", -1),
				Y("ol", fg, [(q(!0), J(K, null, es(e.howTo, (e, t) => (q(), J("li", {
					key: t,
					class: "flex gap-3"
				}, [Y("span", pg, B(t + 1), 1), Y("span", null, B(e), 1)]))), 128))]),
				Y("button", {
					type: "button",
					class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
					onClick: h
				}, " Let's go! ")
			])])) : Q("", !0)
		]));
	}
}), gg = "nullos.games.muted";
function _g() {
	let e, t, n, r = localStorage.getItem(gg) === "1", i = () => e && !r && !document.hidden && e.state === "running" ? e : void 0;
	function a(e, t, n, r = .12, a = "triangle", o = 0) {
		let s = i();
		if (!s) return;
		let c = s.currentTime + o, l = s.createOscillator(), u = s.createGain();
		l.type = a, l.frequency.setValueAtTime(e, c), l.frequency.exponentialRampToValueAtTime(t, c + n), u.gain.setValueAtTime(r, c), u.gain.exponentialRampToValueAtTime(.001, c + n), l.connect(u).connect(s.destination), l.start(c), l.stop(c + n);
	}
	function o() {
		e && n && n.gain.setTargetAtTime(0, e.currentTime, .15), e && t && (t.gain.gain.setTargetAtTime(0, e.currentTime, .03), t.osc.stop(e.currentTime + .3), t = void 0);
	}
	let s = () => {
		!document.hidden && e && e.state !== "running" && e.resume().catch(() => {});
	};
	return document.addEventListener("visibilitychange", s), {
		get muted() {
			return r;
		},
		set muted(e) {
			r = e, localStorage.setItem(gg, e ? "1" : "0"), r && o();
		},
		unlock() {
			if (!e) {
				let t = navigator.audioSession;
				t && (t.type = "ambient"), e = new AudioContext();
			}
			e.state !== "running" && e.resume().catch(() => {});
		},
		tone: a,
		hum(e, n = .05) {
			let r = i();
			if (r) {
				if (!t) {
					let e = r.createOscillator(), n = r.createGain();
					e.type = "triangle", n.gain.value = 0, e.connect(n).connect(r.destination), e.start(), t = {
						osc: e,
						gain: n
					};
				}
				t.osc.frequency.setTargetAtTime(e, r.currentTime, .05), t.gain.gain.setTargetAtTime(n, r.currentTime, .1);
			}
		},
		crowd(e) {
			let t = i();
			if (t) {
				if (!n) {
					let e = t.createBuffer(1, t.sampleRate * 2, t.sampleRate), r = e.getChannelData(0);
					for (let e = 0; e < r.length; e++) r[e] = Math.random() * 2 - 1;
					let i = t.createBufferSource();
					i.buffer = e, i.loop = !0;
					let a = t.createBiquadFilter();
					a.type = "bandpass", a.frequency.value = 900, a.Q.value = .6, n = t.createGain(), n.gain.value = 0, i.connect(a).connect(n).connect(t.destination), i.start();
				}
				n.gain.setTargetAtTime(e, t.currentTime, .2);
			}
		},
		hush: o,
		tick: (e, t = .1) => a(440 * 1.0905 ** e, 560 * 1.0905 ** e, .09, t),
		heartbeat() {
			a(70, 45, .14, .3, "sine"), a(60, 40, .16, .25, "sine", .18);
		},
		win(e = !1) {
			o(), (e ? [
				523,
				659,
				784,
				1047,
				1319,
				1568,
				2093
			] : [
				523,
				659,
				784,
				1047
			]).forEach((e, t) => a(e, e, .28, .13, "triangle", t * .07));
		},
		lose() {
			o(), a(320, 35, .7, .2, "sawtooth");
		},
		close() {
			o(), document.removeEventListener("visibilitychange", s), e?.close().catch(() => {}), e = n = void 0;
		}
	};
}
// games/blow-the-shack/game.ts
var vg = {
	id: "blow-the-shack",
	title: "Blow the Shack",
	route: "/blow-the-shack"
}, yg = [
	10,
	20,
	50,
	100
], bg = {
	brickPig: [
		7,
		25,
		100
	],
	woodPig: [
		5,
		18,
		60
	],
	strawPig: [
		5,
		12,
		40
	],
	pint: [
		4,
		9,
		25
	],
	brick: [
		3,
		6,
		18
	],
	log: [
		1,
		4,
		10
	],
	hay: [
		1,
		4,
		10
	]
}, xg = {
	mini: 20,
	minor: 50,
	major: 200,
	grand: 500
}, Sg = [
	{
		prize: 5,
		weight: 2e3
	},
	{
		prize: 7.5,
		weight: 1600
	},
	{
		prize: 10,
		weight: 1400
	},
	{
		prize: 15,
		weight: 1e3
	},
	{
		prize: 20,
		weight: 700
	},
	{
		prize: 30,
		weight: 500
	},
	{
		prize: 50,
		weight: 120
	},
	{
		prize: 75,
		weight: 60
	},
	{
		prize: "mini",
		weight: 500
	},
	{
		prize: "minor",
		weight: 120
	},
	{
		prize: "mansions",
		weight: 450
	},
	{
		prize: "home",
		weight: 700
	},
	{
		prize: "touchUp",
		weight: 980
	},
	{
		prize: 100,
		weight: 28
	},
	{
		prize: 125,
		weight: 14
	},
	{
		prize: 150,
		weight: 8
	},
	{
		prize: "major",
		weight: 5
	},
	{
		prize: 250,
		weight: 3
	},
	{
		prize: 300,
		weight: 2
	},
	{
		prize: 400,
		weight: 1.5
	},
	{
		prize: "grand",
		weight: 1.5
	}
], Cg = (e) => typeof e == "string" && !(e in xg), wg = (e) => typeof e == "number" ? e : xg[e], Tg = {
	free: 20,
	climb: 22
}, Eg = (e, t) => e * (t ? Tg[t] : 1), e_ = /* @__PURE__ */ new Map();
document.fonts.load("20px tusker-7600").then(() => e_.clear(), () => {});
function t_(e, t) {
	let n = Math.max(16, Math.round(t)), r = `${e} ${n}`, i = e_.get(r);
	if (!i) {
		e_.size > 80 && e_.clear(), i = document.createElement("canvas"), i.width = i.height = n;
		let t = i.getContext("2d");
		t.scale(n / 100, n / 100), t.translate(50, 50), t.lineJoin = t.lineCap = "round", t.strokeStyle = "#000", t.lineWidth = 4, l_[e](t), e_.set(r, i);
	}
	return i;
}
function $(e, t, n) {
	e.fillStyle = t, e.beginPath(), n(), e.fill(), e.stroke();
}
var n_ = (e, t, n, r, i, a = 0) => e.ellipse(t, n, r, i, a, 0, Math.PI * 2);
function r_(e, ...t) {
	t.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.closePath();
}
function i_(e, t, n, r, i = "#000") {
	e.fillStyle = i, e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fill();
}
function a_(e) {
	$(e, "#ff8fb8", () => r_(e, [-34, -10], [-36, -34], [-12, -24])), $(e, "#ff8fb8", () => r_(e, [34, -10], [36, -34], [12, -24])), $(e, "#ffb3d1", () => n_(e, 0, 8, 37, 33)), i_(e, -24, 18, 6, "#ff8fb8"), i_(e, 24, 18, 6, "#ff8fb8"), $(e, "#ff8fb8", () => n_(e, 0, 14, 15, 11)), i_(e, -5, 14, 3), i_(e, 5, 14, 3), e.beginPath(), e.arc(0, 24, 10, .35, Math.PI - .35), e.stroke();
}
function o_(e) {
	$(e, "#ffd23f", () => {
		e.moveTo(-34, 14), e.bezierCurveTo(-34, -40, 34, -40, 34, 14), e.closePath();
	}), $(e, "#ffe98a", () => e.roundRect(-8, -31, 16, 44, 6)), $(e, "#ffb01f", () => e.roundRect(-44, 11, 88, 13, 6)), e.fillStyle = "#ffffffa0", e.fillRect(-25, -8, 6, 14);
}
function s_(e) {
	for (let t of [-14, 14]) i_(e, t, -2, 5), i_(e, t - 1.5, -4, 1.8, "#fff");
}
function c_(e, t, n, r) {
	$(e, t, () => e.rect(-32, -8, 64, 50)), e.save(), e.beginPath(), e.rect(-30, -6, 60, 46), e.clip(), r(), e.restore(), $(e, n, () => r_(e, [-44, -6], [0, -44], [44, -6])), $(e, "#5b3216", () => e.roundRect(-10, 12, 20, 30, [
		10,
		10,
		0,
		0
	])), i_(e, 5, 28, 2, "#ffc233");
}
var l_ = {
	wild(e) {
		c_(e, "#ffd23f", "#ff9f1c", () => {}), e.font = "900 23px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.lineWidth = 7, e.strokeText("WILD", 0, 2), e.fillStyle = "#fff", e.fillText("WILD", 0, 2);
	},
	wolf(e) {
		$(e, "#5c6784", () => r_(e, [-36, 0], [-40, -44], [-10, -24])), $(e, "#5c6784", () => r_(e, [36, 0], [40, -44], [10, -24])), $(e, "#7d8aa8", () => r_(e, [-38, -4], [-14, -27], [14, -27], [38, -4], [30, 22], [0, 44], [-30, 22])), $(e, "#e3e8f2", () => n_(e, 0, 22, 19, 17)), e.lineWidth = 3;
		for (let t of [-1, 1]) e.fillStyle = "#ffe927", e.beginPath(), n_(e, t * 16, -5, 8, 6, t * .35), e.fill(), e.stroke(), i_(e, t * 14, -4, 3);
		$(e, "#222", () => n_(e, 0, 11, 8, 6)), $(e, "#8c1d2f", () => n_(e, 0, 29, 9, 6)), e.fillStyle = "#fff";
		for (let t of [-5, 5]) e.beginPath(), r_(e, [t - 3, 24], [t + 3, 24], [t, 30]), e.fill();
	},
	brickPig(e) {
		a_(e), $(e, "#ffc233", () => r_(e, [-23, -18], [-27, -45], [-11, -32], [0, -48], [11, -32], [27, -45], [23, -18])), i_(e, 0, -27, 4, "#ff3d6e"), e.fillStyle = "#111", e.beginPath(), e.roundRect(-26, -10, 22, 14, 5), e.roundRect(4, -10, 22, 14, 5), e.rect(-6, -8, 12, 4), e.fill(), e.fillStyle = "#ffffff90", e.fillRect(-21, -7, 7, 3), e.fillRect(9, -7, 7, 3);
	},
	woodPig(e) {
		a_(e), s_(e), $(e, "#e0413a", () => {
			e.moveTo(-28, -14), e.quadraticCurveTo(-24, -45, 0, -45), e.quadraticCurveTo(24, -45, 28, -14), e.closePath();
		}), $(e, "#fff", () => e.roundRect(-31, -21, 62, 11, 5));
	},
	strawPig(e) {
		a_(e), s_(e), $(e, "#ffd86b", () => {
			e.moveTo(-19, -18), e.quadraticCurveTo(-17, -43, 0, -43), e.quadraticCurveTo(17, -43, 19, -18), e.closePath();
		}), $(e, "#ffd86b", () => n_(e, 0, -17, 40, 7)), e.fillStyle = "#5fd0b4", e.fillRect(-17, -29, 34, 6);
	},
	pint(e) {
		$(e, "#21100a", () => r_(e, [-25, -22], [25, -22], [18, 42], [-18, 42])), $(e, "#fff1cf", () => {
			e.moveTo(-28, -18), e.bezierCurveTo(-36, -38, -14, -42, -10, -34), e.bezierCurveTo(-4, -48, 14, -44, 13, -34), e.bezierCurveTo(26, -42, 35, -28, 27, -18), e.closePath();
		}), e.strokeStyle = "#ffffff70", e.lineWidth = 5, e.beginPath(), e.moveTo(-15, -8), e.lineTo(-11, 28), e.stroke();
	},
	brick(e) {
		for (let [t, n] of [
			[-40, 6],
			[2, 6],
			[-19, -22]
		]) $(e, "#e0563f", () => e.roundRect(t, n, 38, 25, 4)), e.fillStyle = "#ffffff50", e.fillRect(t + 5, n + 5, 26, 5);
	},
	log(e) {
		for (let [t, n] of [
			[-20, 16],
			[20, 16],
			[0, -14]
		]) {
			$(e, "#8a5128", () => n_(e, t, n, 20, 20)), e.lineWidth = 2.5, e.strokeStyle = "#8a5128", i_(e, t, n, 14, "#e8b878");
			for (let r of [9, 4]) e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.stroke();
			e.lineWidth = 4, e.strokeStyle = "#000";
		}
	},
	hay(e) {
		$(e, "#ffd23f", () => e.roundRect(-38, -20, 76, 50, 10)), e.strokeStyle = "#d99a1c", e.lineWidth = 3;
		for (let t = 0; t < 11; t++) e.beginPath(), e.moveTo(-31 + t * 6, -12 + t % 3 * 5), e.lineTo(-27 + t * 5.5, 18 + t % 2 * 5), e.stroke();
		e.strokeStyle = "#a1430f", e.lineWidth = 5;
		for (let t of [-16, 16]) e.beginPath(), e.moveTo(t, -19), e.lineTo(t, 29), e.stroke();
	},
	hat: o_,
	builder(e) {
		a_(e), s_(e), e.save(), e.translate(0, -23), e.scale(.8, .8), o_(e), e.restore();
	},
	straw: (e) => c_(e, "#ffe08a", "#f2b632", () => {
		e.strokeStyle = "#d99a1c", e.lineWidth = 2.5;
		for (let t = -28; t < 32; t += 6) e.beginPath(), e.moveTo(t, -8), e.lineTo(t + 3, 42), e.stroke();
		e.strokeStyle = "#000", e.lineWidth = 4;
	}),
	wood: (e) => c_(e, "#c98a4b", "#7a4520", () => {
		e.lineWidth = 2.5;
		for (let t = 4; t < 42; t += 11) e.beginPath(), e.moveTo(-32, t), e.lineTo(32, t), e.stroke();
		e.lineWidth = 4;
	}),
	bricks: (e) => c_(e, "#e0563f", "#5c6784", () => {
		e.strokeStyle = "#ffd9cf", e.lineWidth = 2.5;
		for (let t = 0; t < 5; t++) {
			e.beginPath(), e.moveTo(-32, t * 10), e.lineTo(32, t * 10);
			for (let n = -30 + t % 2 * 9; n < 32; n += 18) e.moveTo(n, t * 10), e.lineTo(n, t * 10 + 10);
			e.stroke();
		}
		e.strokeStyle = "#000", e.lineWidth = 4;
	})
}, u_ = (e, t) => (e % t + t) % t, d_ = (e) => Math.max(0, Math.min(1, e)), f_ = {
	free: "Free spins",
	touchUp: "Fresh paint",
	home: "Big reno",
	mansions: "All brick"
};
function p_(e, t, n, r, i) {
	let a = e.createLinearGradient(0, 0, 0, n);
	a.addColorStop(0, "#0d1b46"), a.addColorStop(.5, "#3a4fa0"), a.addColorStop(.8, "#ff9c7a"), a.addColorStop(1, "#ffd08a"), e.fillStyle = a, e.fillRect(0, 0, t, n), e.fillStyle = "#fff";
	for (let i = 0; i < 24; i++) e.globalAlpha = .35 + .35 * Math.sin(r / 500 + i * 2.1), e.fillRect((i * 79 + 11) % t, (i * 41 + 5) % (n * .45), 2, 2);
	e.globalAlpha = 1, e.fillStyle = "#fff4c7", e.beginPath(), e.arc(t * .16, 74, 20, 0, Math.PI * 2), e.fill();
	for (let [r, i, a] of [[
		.2,
		"#2b5f6e",
		0
	], [
		.12,
		"#1f4a45",
		90
	]]) {
		e.fillStyle = i, e.beginPath(), e.moveTo(0, n);
		for (let i = 0; i <= t + 12; i += 12) e.lineTo(i, n * (1 - r) - Math.sin((i + a) / 58) * 14);
		e.lineTo(t, n), e.fill();
	}
	for (let a = 0; a < 12; a++) {
		let o = u_(a * 97 + r * (.02 + i * .5), t + 40) - 20, s = 30 + u_(a * 67, n - 60) + Math.sin(r / 300 + a) * 12;
		e.save(), e.translate(o, s), e.rotate(r / 260 + a), e.fillStyle = a % 2 ? "#ffa24b" : "#ffe08a", e.beginPath(), e.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2), e.fill(), e.restore();
	}
}
function m_(e, t, n, r, i, a = "#fff") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .28, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function h_(e, t, { total: n, text: r }) {
	m_(e, String(n), t / 2, 36, 44, "#ffe927"), m_(e, r, t / 2, 72, 18);
}
var g_ = [
	"",
	"#ffd23f",
	"#b9743a",
	"#f0503a"
];
function __(e, t, n, r, i, a) {
	let o = Math.max(0, 1 - a / 350), s = r * (.1 + o * .12);
	e.lineWidth = s, e.strokeStyle = "#000", e.strokeRect(t + s / 2, n + s / 2, r - s, r - s), e.lineWidth = s - 3, e.strokeStyle = o > .6 ? "#fff" : g_[i], e.strokeRect(t + s / 2, n + s / 2, r - s, r - s);
}
function v_(e, t, n, r, i, a) {
	let { rows: o, turned: s, symbolAt: c, spinning: l, landedFor: u, tense: d, wins: f, hot: p, frames: m, builtFor: h, thrown: g, throwing: _, sign: v } = a, y = l.some(Boolean);
	p_(e, t, n, i, +!!y);
	let b = Math.min((t - 34) / 5, (n - (a.hud ? 164 : 138)) / o, 132), x = b * 5, S = b * o, C = (t - x) / 2, w = Math.min(n - S - 26, (n - S) / 2 + (a.hud ? 60 : 42));
	e.strokeStyle = "#000", e.lineJoin = e.lineCap = "round";
	let T = d >= 0 || p ? 1 : .55, E = t * (a.hud ? .76 : .5), D = g.length ? "builder" : "wolf";
	e.drawImage(t_(D, 92 * r), E - 46 + (d >= 0 ? Math.sin(i / 40) * 2 : 0), w - 52 - 92 * (g.length ? .95 : T * .72) + Math.sin(i / 500) * 3, 92, 92), e.lineWidth = 4, e.fillStyle = "#a3492c", e.beginPath(), e.moveTo(C - 15, w - 8), e.lineTo(C + 26, w - 54), e.lineTo(C + x - 26, w - 54), e.lineTo(C + x + 15, w - 8), e.closePath(), e.fill(), e.stroke(), e.fillStyle = "#8a5128", e.beginPath(), e.roundRect(C - 11, w - 10, x + 22, S + 22, 12), e.fill(), e.stroke(), e.fillStyle = "#2a1408", e.beginPath(), e.roundRect(C + x * .17, w - 47, x * .66, 34, 9), e.fill(), e.stroke(), m_(e, v, t / 2, w - 29, Math.min(24, x * 1.05 / Math.max(8, v.length)), "#ffe927");
	for (let t = 0; t < 14; t++) {
		let n = f.length || d >= 0 ? Math.floor(i / 90 + t) % 2 == 0 : Math.floor(i / 160) % 4 == t % 4;
		for (let r of [w - 5, w + S + 6]) e.fillStyle = n ? "#ffe927" : "#c07a3e", e.beginPath(), e.arc(C + (t + .5) / 14 * x, r, 2.8, 0, Math.PI * 2), e.fill();
	}
	e.save(), e.beginPath(), e.roundRect(C, w, x, S, 8), e.clip();
	let O = e.createLinearGradient(0, w, 0, w + S);
	O.addColorStop(0, "#e6cf9f"), O.addColorStop(.2, "#fff8e3"), O.addColorStop(.8, "#fff8e3"), O.addColorStop(1, "#e6cf9f"), e.fillStyle = O, e.fillRect(C, w, x, S);
	for (let t = 0; t < 5; t++) {
		let n = C + t * b;
		d === t && (e.fillStyle = `rgba(255,61,110,${.3 + Math.sin(i / 70) * .18})`, e.fillRect(n, w, b, S));
		let a = l[t] ? 0 : Math.sin(Math.min(1, u[t] / 180) * Math.PI) * b * .09, h = s[t];
		for (let s = Math.floor(h) - o; s <= Math.floor(h) + 1; s++) {
			let u = h - s;
			if (u <= -1 || u >= o) continue;
			let d = c(t, s), g = w + u * b + a, _ = !y && f.some((e) => t < e.count && (d === e.symbol || d === "wild")), v = !l[t] && (d === p || d === "hat" && (p === void 0 || !!m)), x = b * (m ? .8 : .9);
			(_ || d === p && !y) && (e.fillStyle = _ ? "#ffe927" : "#ff9db8", e.fillRect(n + 1, g + 1, b - 2, b - 2), x *= 1 + Math.sin(i / 110) * .07), e.globalAlpha = !y && (f.length || p) && !_ && !v ? .32 : 1;
			let S = l[t] && h % 1 != 0 ? 1.12 : 1;
			e.drawImage(t_(d, b * .9 * r), n + (b - x) / 2, g + (b - x * S) / 2, x, x * S), e.globalAlpha = 1;
		}
		t && (e.fillStyle = "rgba(80,40,10,.35)", e.fillRect(n - 1, w, 2, S));
	}
	m?.forEach((t, n) => {
		t && __(e, C + n % 5 * b, w + Math.floor(n / 5) * b, b, t, h[n]);
	}), e.restore(), e.lineWidth = 4, e.strokeStyle = "#000", e.beginPath(), e.roundRect(C, w, x, S, 8), e.stroke(), g.forEach((t, n) => {
		let i = d_(_ * 1.6 - n * .12);
		if (!i) return;
		let a = E + (C + (t % 5 + .5) * b - E) * i, o = w - 80 + (w + (Math.floor(t / 5) + .5) * b - w + 80) * i - Math.sin(i * Math.PI) * 60;
		e.save(), e.translate(a, o), e.rotate((1 - i) * 9), e.drawImage(t_("hat", b * .9 * r), -b * .45, -b * .45, b * .9, b * .9), e.restore();
	}), a.hud && h_(e, t, a.hud);
}
function y_(e, t, n, r, i, a, o, s, c) {
	p_(e, t, n, i, 0), e.fillStyle = `rgba(8,6,40,${d_(a / Sg.length) * .75})`, e.fillRect(0, 0, t, n);
	let l = Math.min(t * .6, 260), u = t * .6 - l / 2, d = n * .62, f = (e) => d - (e - a) * 50;
	e.lineWidth = 4, e.lineJoin = "round", e.strokeStyle = "#000";
	let p = f(-.5);
	p < n && (e.fillStyle = "#5fae5c", e.fillRect(0, p, t, n - p), e.beginPath(), e.moveTo(0, p), e.lineTo(t, p), e.stroke());
	let m = f(Sg.length - .5);
	m > -90 && (e.fillStyle = "#ff61a8", e.beginPath(), e.moveTo(u - 18, m), e.lineTo(u + l / 2, m - 76), e.lineTo(u + l + 18, m), e.closePath(), e.fill(), e.stroke()), Sg.forEach(({ prize: t }, r) => {
		let c = f(r) - 25;
		if (c > n || c < -50) return;
		let d = Math.round(a) === r;
		e.globalAlpha = o && !d ? .45 : 1, e.fillStyle = d && (!o || Math.floor(i / 120) % 2) ? "#ffe927" : typeof t == "number" ? t >= 250 ? "#ffc233" : t >= 100 ? "#70acfe" : "#fff1cf" : Cg(t) ? "#5fd0b4" : t === "grand" ? "#ff6161" : "#ff9cdd", e.fillRect(u, c, l, 50), e.strokeRect(u, c, l, 50);
		for (let t of [u + 13, u + l - 25]) e.fillStyle = d ? "#fff" : "#33406e", e.fillRect(t, c + 14, 12, 20), e.lineWidth = 2, e.strokeRect(t, c + 14, 12, 20), e.lineWidth = 4;
		m_(e, function(e, t) {
			return typeof e == "number" ? String(e * t) : Cg(e) ? f_[e] : `${e} ${wg(e) * t}`;
		}(t, s).toUpperCase(), u + l / 2, c + 25, d ? 26 : 21), e.globalAlpha = 1;
	}), e.save(), e.translate(u - 32, d + Math.sin(a * Math.PI * 2) * 4), e.rotate(o ? 0 : Math.sin(a * Math.PI * 2) * .12), e.drawImage(t_("wolf", 96 * r), -48, -48, 96, 96), e.restore(), e.fillStyle = "rgba(8,6,40,.85)", e.fillRect(0, 0, t, 90), h_(e, t, c);
}
var b_ = [
	"straw",
	"straw",
	"wood",
	"bricks"
];
function x_(e, t, n, r, i, { levels: a, opened: o }, s) {
	let c = [...o.values()].some((e) => e.for < 350);
	p_(e, t, n, i, c ? 2 : 0);
	let l = a.length / 5, u = Math.min((t - 20) / 5, (n - 106) / l, 132), d = (t - u * 5) / 2, f = n - 96 - u * l, p = 92 + Math.min(f * .2, 40);
	a.forEach((t, n) => {
		let r = d + n % 5 * u, i = p + Math.floor(n / 5) * u, a = o.get(n);
		e.lineWidth = 3, e.fillStyle = a ? "#ffe927" : t ? "#6fae5c" : "#3f7a4a", e.strokeStyle = "#000", e.beginPath(), e.roundRect(r + 2, i + 2, u - 4, u - 4, 10), e.fill(), e.stroke(), a && m_(e, a.text, r + u / 2, i + u / 2, Math.min(u * .36, u * 1.7 / a.text.length), "#fff");
	}), a.forEach((i, a) => {
		let s = (o.get(a)?.for ?? 0) / 480;
		if (!i || s >= 1) return;
		let c = u * .84;
		e.save(), e.translate(d + (a % 5 + .5) * u + s * t * .7, p + (Math.floor(a / 5) + .5) * u - s * n * .45), e.rotate(s * 7), e.drawImage(t_(b_[i], c * r), -c / 2, -c / 2, c, c), e.restore();
	});
	let m = Math.min(170, f * .95);
	if (m > 60) {
		let a = n - m * .48;
		if (c) {
			e.strokeStyle = "#fff", e.lineCap = "round";
			for (let r = 0; r < 14; r++) {
				let o = u_(i / 380 + r * .381, 1), s = -.35 - r / 13 * 1.5, c = m * .4 + o * n * .5;
				e.globalAlpha = (1 - o) * .8, e.lineWidth = 3 + r % 3 * 2, e.beginPath(), e.moveTo(t * .24 + Math.cos(s) * c, a + Math.sin(s) * c), e.lineTo(t * .24 + Math.cos(s) * (c + 36), a + Math.sin(s) * (c + 36)), e.stroke();
			}
			e.globalAlpha = 1;
		}
		e.save(), e.translate(t * .24, a), e.rotate(c ? -.2 : 0);
		let o = c ? 1.06 + Math.sin(i / 30) * .03 : 1;
		e.drawImage(t_("wolf", m * r), -m / 2 * o, -m / 2 * o, m * o, m * o), e.restore();
	}
	h_(e, t, s);
}
// games/blow-the-shack/SymbolPicture.vue
var S_ = /* @__PURE__ */ Ta({
	__name: "SymbolPicture",
	props: { symbol: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ W();
		return mo(() => n.value?.getContext("2d")?.drawImage(t_(t.symbol, 96), 0, 0)), (e, t) => (q(), J("canvas", {
			ref_key: "canvas",
			ref: n,
			width: "96",
			height: "96",
			"aria-hidden": "true"
		}, null, 512));
	}
}), C_ = {
	role: "dialog",
	"aria-modal": "true",
	"aria-label": "Prizes",
	class: "flex h-[88svh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border-[3px] border-b-0 border-black bg-[#0d1b46] lg:h-[80svh] lg:rounded-b-3xl lg:border-b-[3px] text-white"
}, w_ = { class: "flex items-center justify-between px-4 pt-3" }, T_ = { class: "text-sm font-bold" }, E_ = {
	class: "mx-4 mt-3 grid shrink-0 grid-cols-3 rounded-2xl border-[3px] border-black bg-black/40 p-1",
	role: "tablist"
}, e1 = ["aria-selected", "onClick"], t1 = ["aria-label"], n1 = { class: "overflow-hidden rounded-2xl border-[3px] border-black bg-[#fff1cf] text-black ring-4 ring-[#8a4f2a] ring-inset" }, r1 = { class: "w-full table-fixed text-center tabular-nums" }, i1 = { class: "bg-[#8a4f2a] text-white" }, a1 = { class: "py-0.5 pl-4" }, o1 = { class: "mt-3 flex items-center gap-3" }, s1 = { class: "rounded-2xl border-[3px] border-black bg-[#fff1cf] p-3 text-black" }, c1 = { class: "flex items-center gap-3" }, l1 = { class: "font-tusker-7600 text-2xl leading-none uppercase" }, u1 = { class: "mt-1 grid grid-cols-3 gap-2 text-center text-sm" }, d1 = {
	viewBox: "0 0 60 48",
	class: "mx-auto h-14",
	stroke: "#000",
	"stroke-width": "3",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, f1 = ["fill"], p1 = ["fill"], m1 = { class: "mt-2 text-sm" }, h1 = { class: "mt-3 rounded-2xl border-[3px] border-black bg-pinky p-3 text-black" }, g1 = { class: "flex items-center gap-3" }, _1 = { class: "font-tusker-7600 text-2xl leading-none uppercase" }, v1 = {
	key: 2,
	class: "mx-auto max-w-sm"
}, y1 = {
	class: "mx-3 border-x-4 border-black text-black",
	"aria-label": "Floors, from the top, with the chance of stopping there"
}, b1 = { class: "min-w-0 flex-1 leading-tight" }, x1 = {
	key: 0,
	class: "block font-tusker-7600 text-xl leading-none uppercase"
}, S1 = {
	key: 1,
	class: "block text-xs"
}, C1 = {
	key: 2,
	class: "text-lg tabular-nums"
}, w1 = {
	key: 0,
	class: "font-tusker-7600 text-2xl leading-none tabular-nums"
}, T1 = { class: "w-14 text-right text-sm tabular-nums" }, E1 = /* @__PURE__ */ Ta({
	__name: "PrizeSheet",
	props: { bet: {} },
	emits: ["close"],
	setup(e) {
		let t = e, n = [
			"Symbols",
			"Bonuses",
			"Mansion"
		], r = /* @__PURE__ */ W("Symbols"), i = [
			{
				name: "Straw",
				color: "#ffc233"
			},
			{
				name: "Wood",
				color: "#b9783f"
			},
			{
				name: "Brick",
				color: "#d9513c"
			}
		], a = {
			free: "",
			touchUp: "Free spins, 2 to 5 reels start with straw",
			home: "Free spins with a 4th row, 5 to 10 spots start with straw",
			mansions: "Free spins, every hat builds brick"
		}, o = {
			grand: "bg-gold",
			major: "bg-pinky",
			minor: "bg-bluey",
			mini: "bg-greeny"
		}, s = Sg.reduce((e, t) => e + t.weight, 0), c = (e) => e.toLocaleString("en-CA"), l = [...Sg].reverse().map(({ prize: e, weight: n }) => {
			let r = Cg(e);
			return {
				prize: e,
				name: r ? f_[e] : typeof e == "string" ? e : "",
				perk: r ? a[e] : "",
				won: r ? "" : c(wg(e) * t.bet),
				color: r ? "bg-purpley" : typeof e == "string" ? o[e] : "bg-[#fff1cf]",
				chance: `${Number((n / s * 100).toPrecision(2))}%`
			};
		});
		return (t, a) => (q(), J("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: a[2] ||= Sp((e) => t.$emit("close"), ["self"])
		}, [Y("div", C_, [
			Y("div", w_, [Y("div", null, [a[3] ||= Y("h2", { class: "font-tusker-7600 text-3xl leading-none text-yellowy uppercase [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill]" }, "Prizes", -1), Y("p", T_, "In coins, for a bet of " + B(e.bet), 1)]), Y("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black bg-white px-4 font-black text-black",
				onClick: a[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			Y("div", E_, [(q(), J(K, null, es(n, (e) => Y("button", {
				key: e,
				type: "button",
				role: "tab",
				class: I(["min-h-11 rounded-xl font-black", r.value === e ? "bg-yellowy text-black" : "text-white"]),
				"aria-selected": r.value === e,
				onClick: (t) => r.value = e
			}, B(e), 11, e1)), 64))]),
			(q(), J("div", {
				key: r.value,
				role: "tabpanel",
				"aria-label": r.value,
				class: "mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] font-bold"
			}, [r.value === "Symbols" ? (q(), J(K, { key: 0 }, [
				Y("div", n1, [Y("table", r1, [Y("thead", i1, [Y("tr", null, [a[4] ||= Y("th", { class: "py-1.5 pl-3 text-left text-sm" }, "Reels in a row", -1), (q(), J(K, null, es(3, (e) => Y("th", {
					key: e,
					class: "w-[22%] font-tusker-7600 text-xl font-normal"
				}, B(e + 2), 1)), 64))])]), Y("tbody", null, [(q(!0), J(K, null, es(G(bg), (t, n) => (q(), J("tr", {
					key: n,
					class: "border-t-2 border-[#8a4f2a]/25 first:border-t-0"
				}, [Y("td", a1, [X(S_, {
					symbol: n,
					class: "size-11"
				}, null, 8, ["symbol"])]), (q(!0), J(K, null, es(t, (t, n) => (q(), J("td", {
					key: n,
					class: I(n === 2 ? "font-tusker-7600 text-2xl" : "text-lg")
				}, B(c(t * e.bet / 10)), 3))), 128))]))), 128))])])]),
				a[6] ||= Y("p", { class: "mt-3 text-sm" }, "Start from the left reel. Every way to line up a symbol pays.", -1),
				Y("div", o1, [X(S_, {
					symbol: "wild",
					class: "size-14 shrink-0"
				}), a[5] ||= Y("p", { class: "text-sm" }, "The wild house stands in for any symbol except hats and wolves.", -1)])
			], 64)) : r.value === "Bonuses" ? (q(), J(K, { key: 1 }, [
				Y("section", s1, [
					Y("div", c1, [X(S_, {
						symbol: "hat",
						class: "size-14 shrink-0"
					}), Y("div", null, [Y("h3", l1, B(G(6)) + " hats", 1), Y("p", null, B(G(6)) + " free spins", 1)])]),
					a[8] ||= Y("p", { class: "mt-2 text-sm" }, "Each hat upgrades the house on its spot:", -1),
					Y("ol", u1, [(q(), J(K, null, es(i, (e) => Y("li", { key: e.name }, [(q(), J("svg", d1, [
						Y("path", {
							d: "M10 22h40v23H10z",
							fill: e.color
						}, null, 8, f1),
						Y("path", {
							d: "M4 23 30 4l26 19z",
							fill: e.color
						}, null, 8, p1),
						a[7] ||= Y("path", {
							d: "M25 31h10v14H25z",
							fill: "#3a1d0c"
						}, null, -1)
					])), Z(" " + B(e.name), 1)])), 64))]),
					a[9] ||= Y("p", { class: "mt-2 text-sm" }, "Then the wolf blows them all down, and you win what's inside. Better houses hide bigger prizes.", -1),
					Y("p", m1, B(G(3)) + " hats in one free spin add another spin. The builder pig can throw in extra hats.", 1)
				]),
				Y("section", h1, [
					Y("div", g1, [X(S_, {
						symbol: "wolf",
						class: "size-14 shrink-0"
					}), Y("div", null, [Y("h3", _1, B(G(3)) + " wolves", 1), a[10] ||= Y("p", null, "Mansion climb", -1)])]),
					a[11] ||= Y("p", { class: "mt-2 text-sm" }, "You win the floor where he stops. A brick house can hide another climb.", -1),
					Y("button", {
						type: "button",
						class: "mt-2 min-h-11 w-full rounded-xl border-[3px] border-black bg-white font-black",
						onClick: a[1] ||= (e) => r.value = "Mansion"
					}, "See every floor")
				]),
				a[12] ||= Y("p", { class: "mt-3 text-sm" }, "About 96% of all bets comes back as prizes over time. For bought bonuses, 94 to 96%.", -1)
			], 64)) : (q(), J("div", v1, [
				a[13] ||= Y("svg", {
					viewBox: "0 0 320 64",
					class: "block w-full",
					"aria-hidden": "true"
				}, [
					Y("path", {
						d: "M236 40V8h26v44",
						fill: "#8a4f2a",
						stroke: "#000",
						"stroke-width": "4"
					}),
					Y("path", {
						d: "M4 62 160 4l156 58z",
						fill: "#c2452f",
						stroke: "#000",
						"stroke-width": "4",
						"stroke-linejoin": "round"
					}),
					Y("circle", {
						cx: "160",
						cy: "39",
						r: "11",
						fill: "#ffe927",
						stroke: "#000",
						"stroke-width": "4"
					})
				], -1),
				Y("ol", y1, [(q(!0), J(K, null, es(G(l), (e) => (q(), J("li", {
					key: e.prize,
					class: I(["flex items-center gap-2 border-b-[3px] border-black px-3", [e.color, e.name ? "min-h-12 py-1" : "h-9"]])
				}, [
					Y("span", b1, [
						e.name ? (q(), J("span", x1, B(e.name), 1)) : Q("", !0),
						e.perk ? (q(), J("span", S1, B(e.perk), 1)) : Q("", !0),
						e.name ? Q("", !0) : (q(), J("span", C1, B(e.won), 1))
					]),
					e.name && e.won ? (q(), J("span", w1, B(e.won), 1)) : Q("", !0),
					Y("span", T1, B(e.chance), 1)
				], 2))), 128))]),
				a[14] ||= Y("div", { class: "h-3 rounded-sm border-[3px] border-black bg-[#2f7d5b]" }, null, -1),
				a[15] ||= Y("p", { class: "mt-2 text-sm" }, "On the right: the chance he stops on that floor.", -1)
			]))], 8, t1))
		])]));
	}
}), e0 = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, t0 = ["aria-pressed"], n0 = { class: "w-full max-w-xs rounded-2xl border-[3px] border-black bg-white p-3 text-center font-bold shadow-cartoon" }, r0 = { class: "relative mx-auto flex w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col gap-3 p-4 text-center" }, i0 = { class: "flex h-20 gap-2" }, a0 = ["aria-pressed"], o0 = { class: "block text-2xl tabular-nums" }, s0 = ["disabled"], c0 = ["disabled"], l0 = .024, u0 = 25, d0 = /* @__PURE__ */ Ta({
	__name: "BlowTheShackPage",
	props: { api: {} },
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Match a symbol on 3 or more reels in a row, from the left.",
			"6 hard hats: free spins that build houses, then the wolf blows them down for the prizes.",
			"3 wolves: climb the mansion. The higher he gets, the more you win."
		], r = e, i = t, a = /* @__PURE__ */ W("idle"), o = /* @__PURE__ */ W(yg[0]), s = /* @__PURE__ */ W(0), c = /* @__PURE__ */ W(), l = /* @__PURE__ */ W(""), u = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(0), f = /* @__PURE__ */ W(!1), p = /* @__PURE__ */ W(!1), m = /* @__PURE__ */ W(!1), h = /* @__PURE__ */ W(), g = /* @__PURE__ */ W(), _ = /* @__PURE__ */ W(), v = _g(), y = [
			[
				"hay",
				"strawPig",
				"brick"
			],
			[
				"pint",
				"woodPig",
				"log"
			],
			[
				"brick",
				"brickPig",
				"pint"
			],
			[
				"log",
				"wild",
				"hay"
			],
			[
				"pint",
				"wolf",
				"brick"
			]
		], b = (e, t) => new Map(e.map((e, n) => [t - n, e])), x = y.map((e) => ({
			turned: 0,
			from: 0,
			to: 0,
			stopAt: 0,
			length: 0,
			spinning: !1,
			landedAt: -9999,
			faces: b(e, 0)
		})), S = [
			"hay",
			"brick",
			"strawPig",
			"log",
			"pint",
			"hat",
			"hay",
			"woodPig",
			"log",
			"brick",
			"brickPig",
			"hay",
			"wolf",
			"log",
			"pint"
		], C, w = cm(), T, E = 0, D = !1, O = -1, k = [], A = "Good luck!", j, ee = 0, te = 0, M = "reels", N = 0, ne = 3, P, F, re, ie = [], ae = [], oe = {
			floor: 0,
			length: 0
		}, se = 0, ce = /* @__PURE__ */ new Map(), le = 0, ue = 0, L = 0, de = 0, fe = [], R = 0, z = (e) => new Promise((t) => fe.push({
			until: R + e,
			done: t
		})), pe = Eu(() => a.value === "spinning" ? "Stop" : a.value === "bonus" ? f.value ? "Fast!" : "Speed up" : `Spin ${o.value}`);
		function me(e, t = 1500) {
			c.value = {
				key: ++le,
				text: e
			}, clearTimeout(ue), ue = window.setTimeout(() => c.value = void 0, t);
		}
		function he() {
			C = void 0, D = !1, k = [];
			for (let e of x) e.spinning = !0, e.length = 0;
			v.tone(180, 420, .18, .12);
		}
		let ge = (e) => new Promise((t) => {
			C = {
				symbols: e,
				done: t
			}, ye();
		}), _e = (e, t) => e.filter((e) => e === t).length, ve = (e, t) => !re && (e >= 2 || t === 5);
		function ye() {
			if (!C) return;
			let e = D || m.value, t = R + (D ? 60 : e ? 130 : 380), n = 0, r = 0;
			x.forEach((i, a) => {
				let o = C.symbols[a];
				if (i.spinning) {
					t += D ? 70 : ve(n, r) ? 1100 : e ? 80 : 210, i.from = i.turned, i.length = t - R, i.stopAt = t, i.to = Math.ceil(i.turned + Math.max(3, l0 * i.length / 2)), i.faces = new Map([...i.faces].filter(([e]) => e <= i.turned + 1));
					for (let [e, t] of b(o, i.to)) i.faces.set(e, t);
				}
				n += _e(o, "wolf"), r += _e(o, "hat");
			});
		}
		function V() {
			d.value = d.value ? 0 : u0, d.value && a.value === "idle" && be();
		}
		async function be(e) {
			p.value = u.value = !1, a.value === "idle" && (!e && d.value && d.value--, await xe(e), d.value && (await z((k.length ? 1e3 : 350) / (m.value ? 2 : 1)), d.value && a.value === "idle" && be()));
		}
		async function xe(e) {
			v.unlock(), H(), l.value = "", c.value = void 0;
			let t = Eg(o.value, e);
			if (l.value = w?.refuse(t) ?? "", l.value) return d.value = 0, i("feel", "error");
			a.value = "spinning", A = "Good luck!", E = o.value, s.value -= t, T = w?.play(vg.title, t), he(), i("feel", "light");
			let n = `${Date.now()}-${Math.random().toString(36).slice(2)}`, u = () => r.api.spin(n, E, e), p;
			try {
				p = await u().catch(() => new Promise((e) => setTimeout(e, 400)).then(u));
			} catch (e) {
				l.value = e.message, s.value += t, T?.cancel(), d.value = 0, a.value = "idle";
				for (let e of x) e.turned = Math.ceil(e.turned), e.spinning = !1;
				return;
			}
			let m = p.reels.map((e) => [...e]);
			for (let { spot: e, under: t } of p.thrown) m[e % 5][Math.floor(e / 5)] = t;
			await ge(m), p.thrown.length && await Se(p);
			let { acts: g } = p, _ = p.won - g.reduce((e, t) => e + t.won, 0);
			(function(e, t) {
				k = e, O = -1, t && (s.value += t, T?.win(t), j = {
					to: t,
					at: R,
					length: Math.min(1400, 300 + t / E * 120)
				}, ee = 0);
			})(p.wins, _), g.length ? (a.value = "bonus", P = g[0].kind === "climb" ? "wolf" : "hat", me(`${_e(p.reels.flat(), P)} ${P === "wolf" ? "wolves" : "hats"}!`, 1600), _m(h.value, 12), v.win(!0), v.tone(90, 45, .8, .3, "sawtooth"), i("feel", "success"), await z(1700), H(), await we(g, t), T?.done(), f.value = !1, a.value = "idle") : (_ ? Ce(_) : A = "Spin again!", T?.done(), a.value = "idle");
		}
		async function Se(e) {
			me("Builder pig!", 1100), ae = e.thrown.map((e) => e.spot), N = R, ae.forEach((e, t) => v.tone(500 + t * 90, 900 + t * 90, .16, .12, "triangle", .1 + t * .1)), i("feel", "success"), await z(1100), x.forEach((t, n) => t.faces = b(e.reels[n], t.turned)), ae = [], _m(h.value, 6), v.tone(150, 60, .14, .3, "square");
		}
		function H() {
			j && (A = `Win ${j.to}`), j = void 0;
		}
		function Ce(e) {
			let t = e / E;
			t >= 10 ? (me(t >= 50 ? "Monster win!" : "Big win!", 2200), _.value?.burst(.5, .5, t >= 50 ? 320 : 200), _m(h.value, 14), v.win(!0), i("feel", "success")) : t > 1 && (_.value?.burst(.5, .55, 24 + t * 12), v.win(), i("feel", "success"));
		}
		async function we(e, t) {
			F = {
				total: 0,
				text: ""
			};
			let n = e.reduce((e, t) => e + t.won, 0);
			for (let [t, n] of e.entries()) n.kind === "climb" ? (t && (me(`Combo ${e.slice(0, t + 1).filter((e) => e.kind === "climb").length}x!`, 1300), v.win(!0)), await Te(n)) : await Ee(n), v.hush();
			F.text = "Total win", s.value += n, T?.win(n), n >= Math.max(t * 1.5, E * 10) ? Ce(n) : (me(`+${n}`, 1700), n > t && (_.value?.burst(.5, .4, 90), v.win()), i("feel", "success")), await z(2300), A = `Win ${n}`, F = re = P = void 0, k = [], ne !== 3 && (ne = 3, x.forEach((e) => e.faces.clear())), M = "reels";
		}
		async function Te({ floor: e, won: t }) {
			M = "climb", N = R, se = 0, oe = {
				floor: e,
				length: 1500 + e * 260
			}, F.text = "How high will he climb?", await z(oe.length + 250);
			let { prize: n } = Sg[e];
			F.text = Cg(n) ? "Let the pigs build!" : "What a view!", F.total += t, me(Cg(n) ? `${f_[n]}!` : typeof n == "number" ? `+${t}` : `${n}! +${t}`, 1600);
			let r = Cg(n) || t >= E * 20;
			_.value?.burst(.5, .4, t >= E * 200 ? 400 : r ? 200 : 60), r && _m(h.value, 14), v.win(r), i("feel", "success"), await z(1800);
		}
		async function Ee({ kind: e, start: t, spins: n, houses: r }) {
			M = "reels", P = void 0, k = [], re = t.map(() => 0), ie = t.map(() => -9999), ne * 5 !== t.length && (ne = t.length / 5, x.forEach((e) => e.faces.clear())), A = `${f_[e]}!`;
			let a = 6;
			F.text = `${a} spins left`, await z(350), et(t), await z(900);
			for (let e of n) a--, F.text = a ? `${a} spin${a > 1 ? "s" : ""} left` : "Last spin!", A = "Hats build houses!", he(), await z(220), await ge(e.reels), et(e.frames), e.more && (a++, F.text = `${a} spin${a > 1 ? "s" : ""} left`, me("+1 spin!", 900), v.win()), k = e.wins, e.won && (F.total += e.won, A = `Win ${e.won}`, v.tick(Math.min(12, Math.round(e.won / E * 4)), .12), e.won > E && (_.value?.burst(.5, .6, Math.min(200, 20 + e.won / E * 15)), v.win(e.won >= E * 10))), await z(e.more ? 1e3 : e.won ? 800 : 350);
			M = "houses", ce = /* @__PURE__ */ new Map(), F.text = "Huff… and puff!", v.tone(120, 420, .8, .12, "sine"), await z(1e3);
			let o = [...r].sort((e, t) => re[e.spot] - re[t.spot]);
			for (let [e, { spot: t, prize: n, won: r }] of o.entries()) {
				let a = re[t] === 3;
				a && (v.heartbeat(), await z(420)), ce.set(t, {
					text: n === "climb" ? "Climb!" : typeof n == "number" ? `+${r}` : n.toUpperCase(),
					at: R
				}), F.total += r, v.crowd(.25), v.tick(Math.min(e, 14), .13), i("feel", "light"), a && (_m(h.value, 6), _.value?.burst(.5, .4, n === "climb" ? 200 : 30)), typeof n == "string" && (me(n === "climb" ? "Climb again!" : `${n}! +${r}`, 1300), v.win(!0), i("feel", "success"), await z(1100)), await z(a ? 480 : 190);
			}
			v.crowd(0), await z(700);
		}
		function et(e) {
			let t = [...e.keys()].filter((t) => e[t] !== re[t]);
			if (!t.length) return;
			let n = t.some((t) => e[t] === 3);
			for (let e of t) ie[e] = R;
			re = [...e], t.forEach((t, n) => v.tone(240 * e[t], 90, .09, .2, "square", n * .05)), n && (v.tick(10, .14), _m(h.value, 7)), i("feel", n ? "success" : "light");
		}
		function tt(e) {
			let t = 0, n = 0;
			if (O = -1, x.forEach((r, a) => {
				let o = C?.symbols[a] ?? [];
				if (r.spinning) {
					if (!C || !r.length) {
						r.turned += l0 * e;
						return;
					}
					ve(t, n) && O < 0 && !D && (O = a);
					let s = Math.min(1, 1 - (r.stopAt - R) / r.length);
					if (r.turned = r.from + (r.to - r.from) * (1 - (1 - s) ** 2), s < 1) return;
					r.turned = r.to, r.spinning = !1, r.landedAt = R, r.faces = b(o, r.to), v.tone(150, 60, .1, .24, "sine");
					let c = _e(o, "wolf") * 2 + _e(o, "hat");
					c && v.tick(3 + c + a, .12), _e(o, "wolf") && !re && _m(h.value, 4), i("feel", "light");
				}
				t += _e(o, "wolf"), n += _e(o, "hat");
			}), O >= 0 ? (A = t >= 2 ? "One more wolf…" : "One more hat…", v.hum(180 + O * 40 + Math.sin(R / 60) * 14, .05), R > te && (te = R + 380, v.heartbeat(), i("feel", "light"))) : v.hush(), C && x.every((e) => !e.spinning)) {
				let { done: e } = C;
				C = void 0, O = -1, v.hush(), e();
			}
		}
		function nt(e) {
			L = requestAnimationFrame(nt);
			let t = Math.min(50, Math.max(0, e - de));
			de = e, f.value && (t *= 3), R += t;
			let n = fe.filter((e) => e.until <= R);
			if (fe = fe.filter((e) => e.until > R), n.forEach((e) => e.done()), x.some((e) => e.spinning) && tt(t), j) {
				let e = Math.min(1, (R - j.at) / j.length);
				A = `Win ${Math.round(j.to * (1 - (1 - e) ** 2))}`, e * 12 > ee && v.tick(ee++, .05), e === 1 && H();
			}
			let r = g.value, a = r?.getContext("2d");
			if (!r || !a) return;
			let o = Math.min(2, window.devicePixelRatio || 1), s = Math.round(r.clientWidth * o), c = Math.round(r.clientHeight * o);
			(r.width !== s || r.height !== c) && (r.width = s, r.height = c), a.setTransform(o, 0, 0, o, 0, 0);
			let l = [
				a,
				r.clientWidth,
				r.clientHeight,
				o,
				R
			];
			if (M === "climb") {
				let e = Math.min(1, (R - N) / oe.length), t = oe.floor * (1 - (1 - e) ** 2.4);
				Math.round(t) > se && (se = Math.round(t), v.tick(se, .12), i("feel", "light")), y_(...l, t, e === 1, E, F);
			} else if (M === "houses") {
				let e = new Map([...ce].map(([e, t]) => [e, {
					text: t.text,
					for: R - t.at
				}]));
				x_(...l, {
					levels: re,
					opened: e
				}, F);
			} else v_(...l, {
				rows: ne,
				turned: x.map((e) => e.turned),
				symbolAt: (e, t) => x[e].faces.get(t) ?? function(e) {
					let t = S[(e % S.length + S.length) % S.length];
					return t === "wolf" && re ? "pint" : t;
				}(t * 7 + e * 4),
				spinning: x.map((e) => e.spinning),
				landedFor: x.map((e) => R - e.landedAt),
				tense: O,
				wins: k,
				hot: P,
				frames: re,
				builtFor: ie.map((e) => R - e),
				thrown: ae,
				throwing: (R - N) / 1e3,
				sign: A,
				hud: F
			});
		}
		function rt() {
			document.hidden && (v.hush(), d.value = 0);
		}
		return mo(() => {
			L = requestAnimationFrame(nt), document.addEventListener("visibilitychange", rt);
		}), _o(() => {
			cancelAnimationFrame(L), clearTimeout(ue), T?.leave(), document.removeEventListener("visibilitychange", rt), v.close();
		}), (e, t) => (q(), J("div", e0, [
			X(hg, {
				sound: G(v),
				game: G(vg),
				"how-to": n,
				quiet: a.value === "bonus"
			}, {
				default: ta(() => [ts(e.$slots, "header", {}, () => [t[10] ||= Y("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Blow the Shack", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			]),
			X(vh, { keys: "Space to spin" }),
			Y("div", {
				ref_key: "box",
				ref: h,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#0d1b46]"
			}, [
				Y("canvas", {
					ref_key: "canvas",
					ref: g,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Slot machine"
				}, null, 512),
				Y("p", {
					class: I(["absolute top-2 left-2 rounded-full border-[3px] border-black px-3 text-lg font-black tabular-nums", s.value > 0 ? "bg-greeny" : s.value < 0 ? "bg-reddy" : "invisible"]),
					"aria-label": "Up or down so far"
				}, B(s.value > 0 ? `+${s.value}` : s.value), 3),
				c.value ? (q(), J("p", {
					key: c.value.key,
					class: "pointer-events-none absolute inset-x-0 top-[38%] z-30 text-center",
					"aria-live": "polite"
				}, [na((q(), J("span", { class: I(["inline-block font-tusker-7600 leading-none text-yellowy uppercase [-webkit-text-stroke:12px_#000] [paint-order:stroke_fill]", c.value.text.length > 9 ? "text-6xl" : "text-8xl"]) }, [Z(B(c.value.text), 1)], 2)), [[G(ym), c.value.key]])])) : Q("", !0),
				X(bm, {
					ref_key: "confetti",
					ref: _
				}, null, 512),
				a.value === "bonus" ? Q("", !0) : (q(), J("button", {
					key: 1,
					type: "button",
					class: I(["absolute top-2 right-2 min-h-11 rounded-full border-[3px] border-black px-3 font-black", m.value ? "bg-yellowy" : "bg-white"]),
					"aria-pressed": m.value,
					onClick: t[0] ||= (e) => m.value = !m.value
				}, " Turbo ", 10, t0)),
				p.value ? (q(), J("div", {
					key: 2,
					class: "absolute inset-0 z-30 flex items-center justify-center bg-black/60 p-4",
					role: "dialog",
					"aria-label": "Buy a bonus",
					onClick: t[4] ||= Sp((e) => p.value = !1, ["self"])
				}, [Y("div", n0, [
					t[11] ||= Y("p", { class: "font-tusker-7600 text-3xl uppercase" }, "Buy a bonus?", -1),
					t[12] ||= Y("p", { class: "text-sm" }, "It can pay less than it costs.", -1),
					Y("button", {
						type: "button",
						class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-yellowy text-lg font-black",
						onClick: t[1] ||= (e) => be("free")
					}, " Free spins for " + B(G(Eg)(o.value, "free")), 1),
					Y("button", {
						type: "button",
						class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-pinky text-lg font-black",
						onClick: t[2] ||= (e) => be("climb")
					}, " Mansion climb for " + B(G(Eg)(o.value, "climb")), 1),
					Y("button", {
						type: "button",
						class: "mt-1 min-h-11 w-full font-black",
						onClick: t[3] ||= (e) => p.value = !1
					}, "No thanks")
				])])) : Q("", !0)
			], 512),
			Y("div", r0, [
				X(Sm, { text: l.value }, null, 8, ["text"]),
				X(hm, {
					modelValue: o.value,
					"onUpdate:modelValue": t[6] ||= (e) => o.value = e,
					bets: G(yg),
					disabled: a.value !== "idle" || d.value > 0
				}, {
					default: ta(() => [Y("button", {
						type: "button",
						class: "min-h-11 rounded-full border-[3px] border-black bg-white px-3 font-black",
						onClick: t[5] ||= (e) => u.value = !0
					}, "Prizes")]),
					_: 1
				}, 8, [
					"modelValue",
					"bets",
					"disabled"
				]),
				Y("div", i0, [
					Y("button", {
						type: "button",
						class: I(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5", d.value ? "bg-reddy" : "bg-white"]),
						"aria-pressed": d.value > 0,
						onClick: V
					}, [d.value ? (q(), J(K, { key: 0 }, [Y("span", o0, B(d.value), 1), t[13] ||= Y("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (q(), J(K, { key: 1 }, [t[14] ||= Z("Auto", -1), Y("span", { class: "block text-xs" }, B(u0) + " spins")], 64))], 10, a0),
					Y("button", {
						type: "button",
						class: I(["min-w-0 flex-1 rounded-2xl border-[3px] border-black font-tusker-7600 text-3xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50", a.value === "spinning" ? "bg-reddy" : "bg-yellowy"]),
						disabled: a.value === "bonus" && f.value,
						"data-key": "Space",
						onClick: t[7] ||= (e) => (a.value === "spinning" ? (D = !0, ye()) : a.value === "bonus" ? f.value = !0 : be(), void 0)
					}, B(pe.value), 11, s0),
					Y("button", {
						type: "button",
						class: "w-18 shrink-0 rounded-2xl border-[3px] border-black bg-pinky leading-tight font-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
						disabled: a.value !== "idle" || d.value > 0,
						onClick: t[8] ||= (e) => p.value = !0
					}, [...t[15] ||= [Z(" Buy", -1), Y("span", { class: "block text-xs" }, "bonus", -1)]], 8, c0)
				])
			]),
			u.value ? (q(), Cl(E1, {
				key: 0,
				bet: o.value,
				onClose: t[9] ||= (e) => u.value = !1
			}, null, 8, ["bet"])) : Q("", !0)
		]));
	}
}), f0 = {
	id: "nullo-crash",
	title: "Nullo Crash",
	route: "/nullo-crash"
}, p0 = [
	10,
	20,
	50,
	100
], m0 = [
	1.5,
	2,
	3,
	5,
	10
], h0 = [
	"🔥",
	"😱",
	"🐔"
], g0 = 15e-5, _0 = (e) => g0 * Math.max(0, e);
function v0(e) {
	return Math.min(50, Math.floor(Math.exp(_0(e)) * 100 + 1e-9) / 100);
}
var y0 = (e) => Math.log(e) / g0, b0 = [
	"#ff9cdd",
	"#5fd0b4",
	"#ffe927",
	"#70acfe",
	"#ffffff"
], x0 = [
	[
		112,
		172,
		254
	],
	[
		255,
		140,
		170
	],
	[
		120,
		60,
		170
	],
	[
		18,
		14,
		48
	]
], S0 = [
	{
		at: 10,
		x: .2,
		size: 46,
		color: "#e9eef3",
		ring: !1
	},
	{
		at: 20,
		x: .82,
		size: 54,
		color: "#ff6161",
		ring: !1
	},
	{
		at: 30,
		x: .2,
		size: 58,
		color: "#ffc233",
		ring: !0
	},
	{
		at: 40,
		x: .8,
		size: 70,
		color: "#5fd0b4",
		ring: !0
	}
], C0 = (e, t) => (e % t + t) % t;
function w0(e) {
	let t = e * (x0.length - 1), n = Math.min(x0.length - 2, Math.floor(t)), r = (e) => Math.round(x0[n][e] + (x0[n + 1][e] - x0[n][e]) * (t - n));
	return `rgb(${r(0)},${r(1)},${r(2)})`;
}
var T0 = (e) => 500 * e + 900 * e * e;
function E0(e) {
	let t = 0, n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = [], d = [];
	function f(e, t, n) {
		for (let r = 0; r < e; r++) {
			let e = Math.random() * Math.PI * 2, r = t * (.3 + Math.random() * .7);
			u.push({
				x: l / 2,
				y: c,
				vx: Math.cos(e) * r,
				vy: Math.sin(e) * r,
				age: 0,
				life: 1,
				size: 7,
				color: "#fff",
				gravity: 500,
				...n()
			});
		}
	}
	let p = (e) => e[Math.floor(Math.random() * e.length)];
	return {
		reset() {
			n = a = o = s = r = i = 0, u = [], d = [];
		},
		jump(e, t) {
			let n = d.length % 2 ? 1 : -1;
			d.push({
				x: l / 2,
				age: 0,
				side: n,
				name: e,
				won: t
			});
		},
		milestone() {
			r = Math.max(r, 5), f(14, 260, () => ({
				color: p(b0),
				life: .6,
				size: 5,
				gravity: 0
			}));
		},
		win() {
			i = .5, f(90, 620, () => ({
				color: p(b0),
				life: 1.6,
				size: 5 + Math.random() * 6
			}));
		},
		crash() {
			r = 22, i = 1, a = -260, f(46, 480, () => ({
				color: p([
					"#ff6161",
					"#ffa24b",
					"#ffe927",
					"#444"
				]),
				life: .9,
				size: 6 + Math.random() * 9
			}));
		},
		draw(f, m, h, g) {
			let { phase: _, climb: v, time: y, picture: b } = g, x = Math.min(.05, Math.max(0, (y - t) / 1e3));
			t = y, l = m;
			let S = Math.min(1, v / 2.5), C = _ === "flying", w = T0(v);
			C && (n += (1 - n) * (1 - Math.exp(-x * 2.2))), r *= Math.exp(-x * 6), i = Math.max(0, i - x * 3);
			let T = e ? 0 : r + (C ? S * 2.5 : 0);
			f.save(), f.fillStyle = w0(S), f.fillRect(0, 0, m, h), f.translate((Math.random() - .5) * T, (Math.random() - .5) * T), f.lineJoin = f.lineCap = "round", f.strokeStyle = "#000", f.fillStyle = "#fff", f.globalAlpha = Math.max(0, S * 1.5 - .5);
			for (let e = 0; e < 45; e++) f.fillRect(e * 97 % m, C0(e * 61 + w * (.08 + e % 3 * .05), h), 2 + e % 2, 2 + e % 2);
			for (let e of S0) {
				let t = h * .45 + (w - T0(Math.log(e.at))) * .3;
				if (t < -120 || t > h + 120) continue;
				let n = e.x * m;
				f.globalAlpha = 1, f.lineWidth = 4, f.fillStyle = e.color, f.beginPath(), f.arc(n, t, e.size, 0, Math.PI * 2), f.fill(), f.stroke(), f.fillStyle = "rgba(0,0,0,.14)";
				for (let [r, i, a] of [
					[
						-.35,
						-.3,
						.2
					],
					[
						.3,
						.1,
						.26
					],
					[
						-.2,
						.45,
						.14
					]
				]) f.beginPath(), f.arc(n + r * e.size, t + i * e.size, a * e.size, 0, Math.PI * 2), f.fill();
				if (e.ring) {
					for (let [r, i] of [[11, "#000"], [6, "#fff4c7"]]) f.lineWidth = r, f.strokeStyle = i, f.beginPath(), f.ellipse(n, t, e.size * 1.6, e.size * .35, -.3, 0, Math.PI), f.stroke();
					f.strokeStyle = "#000";
				}
				f.fillStyle = "#fff";
			}
			for (let e = 0; e < 7; e++) {
				let t = .45 + e % 3 * .35, n = C0(e * 137, m + 80) - 40, r = C0(e * 173 + w * t, h + 200) - 100;
				f.globalAlpha = (1 - S * .85) * (.45 + t * .4), f.beginPath(), f.ellipse(n, r, 40 * t, 14 * t, 0, 0, Math.PI * 2), f.ellipse(n + 14 * t, r - 11 * t, 21 * t, 16 * t, 0, 0, Math.PI * 2), f.fill();
			}
			if (C && !e) {
				f.strokeStyle = "#fff", f.lineWidth = 3;
				for (let e = 0; e < 14; e++) {
					f.globalAlpha = S * (.25 + e % 4 * .12);
					let t = C0(e * 71 + 13, m), n = 30 + S * 110, r = C0(e * 131 + w * 2.2, h + 300) - 150;
					f.beginPath(), f.moveTo(t, r), f.lineTo(t, r + n), f.stroke();
				}
				f.strokeStyle = "#000";
			}
			f.globalAlpha = 1;
			let E = h - 34 + w;
			E < h + 10 && (f.fillStyle = "#5fd0b4", f.lineWidth = 4, f.fillRect(-30, E, m + 60, 90), f.strokeRect(-30, E, m + 60, 90));
			let D = h - 78;
			c = D + (h * .58 - D) * n, C && (c += Math.sin(y / 260) * 7 * n), _ === "ground" && (c += Math.sin(y / 420) * 2), _ === "crashed" && (a += 1900 * x, o += a * x, s += x * 9);
			let O = C ? Math.sin(y / 410) * (4 + S * 12) * n : 0;
			C && !e && Math.random() < x * (25 + S * 60) && u.push({
				x: m / 2 + O + (Math.random() - .5) * 16,
				y: c + 48,
				vx: (Math.random() - .5) * 50,
				vy: 160 + S * 320,
				age: 0,
				life: .7,
				size: 6 + Math.random() * 7,
				color: p([
					"#ffa24b",
					"#ffe927",
					"#ffffff"
				]),
				gravity: 0
			}), u = u.filter((e) => (e.age += x) < e.life);
			for (let e of u) e.vy += e.gravity * x, e.vx *= Math.exp(-x * 1.5), e.x += e.vx * x, e.y += e.vy * x, f.globalAlpha = 1 - e.age / e.life, f.fillStyle = e.color, f.beginPath(), f.arc(e.x, e.y, e.size * (1 - e.age / e.life * .5), 0, Math.PI * 2), f.fill();
			f.globalAlpha = 1, d = d.filter((e) => (e.age += x) < 2.6);
			for (let e of d) {
				let t = Math.max(46, Math.min(m - 46, e.x + e.side * (30 + (1 - Math.exp(-e.age * 2)) * m * .3))), n = c - 20 + e.age * 95;
				f.globalAlpha = Math.min(1, (2.6 - e.age) * 2), f.lineWidth = 3, f.fillStyle = "#5fd0b4", f.beginPath(), f.arc(t, n - 24, 22, Math.PI, 0), f.closePath(), f.fill(), f.stroke(), f.lineWidth = 2, f.beginPath(), f.moveTo(t - 20, n - 24), f.lineTo(t, n), f.lineTo(t + 20, n - 24), f.stroke(), f.textAlign = "center", f.lineWidth = 4, f.fillStyle = "#fff", f.font = "900 14px -apple-system, sans-serif", f.strokeText(e.name, t, n + 14), f.fillText(e.name, t, n + 14), f.fillStyle = "#ffe927", f.font = "900 18px -apple-system, sans-serif", f.strokeText(e.won, t, n + 33), f.fillText(e.won, t, n + 33);
			}
			if (f.globalAlpha = 1, f.save(), f.translate(m / 2 + O, c + o), f.rotate(_ === "crashed" ? s : O * .012), C) {
				let e = 24 + S * 34 + Math.sin(y / 34) * 7;
				f.lineWidth = 3, f.fillStyle = "#ffa24b", f.beginPath(), f.moveTo(-14, 36), f.quadraticCurveTo(-10, 40 + e * .6, 0, 38 + e), f.quadraticCurveTo(10, 40 + e * .6, 14, 36), f.fill(), f.stroke(), f.fillStyle = "#ffe927", f.beginPath(), f.ellipse(0, 40, 6, e * .4, 0, 0, Math.PI * 2), f.fill();
			}
			let k = Math.sin(y / (C ? 70 : 300)) * (C ? 6 : 2);
			if (f.lineWidth = 4, f.fillStyle = "#ff6161", f.beginPath(), f.moveTo(-24, 14), f.quadraticCurveTo(-42, 28, -40 + k, 46), f.quadraticCurveTo(0, 36 - k, 40 + k, 46), f.quadraticCurveTo(42, 28, 24, 14), f.closePath(), f.fill(), f.stroke(), f.beginPath(), f.arc(0, 0, 34, 0, Math.PI * 2), f.fillStyle = "#ffe927", f.fill(), b?.complete && b.naturalWidth) {
				f.save(), f.clip();
				let e = 68 / Math.min(b.naturalWidth, b.naturalHeight), t = b.naturalWidth * e, n = b.naturalHeight * e;
				f.drawImage(b, -t / 2, -n / 2, t, n), f.restore();
			} else {
				f.fillStyle = "#000";
				let e = 4 + S * 2;
				f.beginPath(), f.arc(-11, -6, e, 0, Math.PI * 2), f.arc(11, -6, e, 0, Math.PI * 2), f.fill(), f.beginPath(), _ === "crashed" ? f.arc(0, 14, 7, 0, Math.PI * 2) : f.arc(0, 4, 15, .2, Math.PI - .2), f.stroke();
			}
			f.beginPath(), f.arc(0, 0, 34, 0, Math.PI * 2), f.stroke(), f.restore(), f.restore(), i > 0 && !e && (f.fillStyle = `rgba(255,255,255,${i * .7})`, f.fillRect(0, 0, m, h));
		}
	};
}
// games/nullo-crash/NulloCrashPage.vue?vue&type=script&setup=true&lang.ts
var ev = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, tv = {
	class: "flex h-13 shrink-0 lg:col-start-2 lg:row-start-2 items-center gap-1.5 overflow-x-auto px-2 pb-2",
	"aria-label": "Who's in"
}, nv = {
	key: 0,
	class: "w-full text-center text-sm font-bold text-black/60"
}, rv = { class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px]" }, iv = { class: "pointer-events-none absolute inset-x-0 top-6 text-center" }, av = {
	key: 2,
	class: "mx-auto mt-5 w-fit rounded-full border-[3px] border-black bg-white px-4 py-1 text-xl font-black shadow-cartoon"
}, ov = { class: "inline-block rounded-2xl border-[3px] border-black bg-yellowy px-4 pt-1 font-tusker-7600 text-3xl uppercase shadow-cartoon" }, sv = {
	class: "pointer-events-none absolute inset-0 overflow-hidden",
	"aria-hidden": "true"
}, cv = { class: "text-4xl leading-none" }, lv = { class: "rounded-full border-2 border-black bg-white px-1.5 text-xs font-black" }, uv = {
	key: 0,
	class: "absolute right-2 bottom-2 flex flex-col gap-1",
	role: "group",
	"aria-label": "React to the flight"
}, dv = ["aria-label", "onClick"], fv = {
	class: "pointer-events-none absolute bottom-3 left-2 flex gap-1",
	"aria-label": "Last rounds"
}, pv = { class: "relative mx-auto flex h-56 w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col justify-center gap-2 px-4 py-3 text-center" }, mv = ["disabled"], hv = { class: "block text-2xl" }, gv = { class: "block text-6xl tabular-nums" }, _v = { class: "font-tusker-7600 text-4xl uppercase" }, vv = { class: "font-bold" }, yv = { class: "font-tusker-7600 text-3xl uppercase tabular-nums" }, bv = { class: "text-sm font-bold" }, xv = {
	key: 1,
	class: "font-tusker-7600 text-3xl uppercase"
}, Sv = {
	key: 2,
	class: "font-bold"
}, Cv = ["disabled"], wv = { class: "block font-tusker-7600 text-4xl leading-none uppercase" }, Tv = { class: "text-xs font-bold" }, Ev = {
	key: 3,
	class: "font-bold"
}, ey = /* @__PURE__ */ Ta({
	__name: "NulloCrashPage",
	props: {
		api: {},
		peep: {}
	},
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Bet before takeoff. Everyone rides the same flight.",
			"The higher Peep flies, the more your bet is worth.",
			"Cash out before he falls, or lose your bet. Auto does it for you."
		], r = e, i = t, a = [
			1.5,
			2,
			3,
			5,
			7.5,
			10,
			15,
			20,
			30,
			40
		], o = {
			2: "Double!",
			3: "Triple!",
			5: "Outer space!",
			10: "To the moon!",
			20: "Mars!",
			30: "Unreal!",
			40: "Legendary!"
		}, s = /* @__PURE__ */ W(), c = /* @__PURE__ */ W("loading"), l = /* @__PURE__ */ W(p0[0]), u = /* @__PURE__ */ W(0), d = /* @__PURE__ */ W(1), f = /* @__PURE__ */ W(0), p = /* @__PURE__ */ W(0), m = /* @__PURE__ */ W(0), h = /* @__PURE__ */ W(!1), g = /* @__PURE__ */ W(0), _ = /* @__PURE__ */ W(!1), v = /* @__PURE__ */ W([]), y = /* @__PURE__ */ W(), b = /* @__PURE__ */ W(""), x = /* @__PURE__ */ W(), S = window.matchMedia("(prefers-reduced-motion: reduce)").matches, C = cm(), w = E0(S), T = _g(), E = 0, D = 0, O = 1e400, k = 0, A = 0, j = 0, ee = 1, te = 0, M = 0, N = 0, ne = 0, P = 0, F = 0, re = 0, ie = 0, oe = -1e400, se, ce = 0, le = 0, ue = 0, L = !1, de = 0, fe = !1, R, z = Eu(() => s.value?.players.find((e) => e.mine)), pe = Eu(() => c.value === "flying" && !!z.value && z.value.cashedAt === void 0), me = Eu(() => c.value === "crashed" ? "bg-reddy" : d.value >= 10 ? "bg-pinky" : d.value >= 5 ? "bg-orangey" : d.value >= 2 ? "bg-yellowy" : "bg-white"), he = Eu(() => S ? 1 : 1 + Math.min(.3, Math.log(d.value) * .13) + m.value * .22);
		function ge(e) {
			y.value = {
				key: ++re,
				text: e
			}, clearTimeout(F), F = window.setTimeout(() => y.value = void 0, 1300);
		}
		function _e(e, t) {
			v.value = [...v.value, {
				key: ++ie,
				emoji: e,
				name: t,
				left: 8 + Math.random() * 55
			}].slice(-12);
		}
		let ve = { mounted(e, { value: t }) {
			let n = S ? 0 : -e.parentElement.clientHeight * .6, r = e.animate([
				{
					transform: `scale(${S ? 1 : .4})`,
					opacity: 0
				},
				{
					transform: `translateY(${n * .15}px) scale(1.15)`,
					opacity: 1,
					offset: .12
				},
				{
					transform: `translateY(${n * .75}px)`,
					opacity: 1,
					offset: .75
				},
				{
					transform: `translateY(${n}px)`,
					opacity: 0
				}
			], {
				duration: 2400,
				easing: "linear",
				fill: "both"
			});
			r.onfinish = () => v.value = v.value.filter((e) => e.key !== t);
		} };
		function ye(e) {
			let t = performance.now();
			t - oe < 500 || (oe = t, T.unlock(), T.tone(520, 900, .08, .06), i("feel", "light"), _e(e, "You"), r.api.cheer(e).catch(() => {}));
		}
		function V() {
			_.value = !0, clearTimeout(P), P = window.setTimeout(() => _.value = !1, 900);
		}
		function be(e, t) {
			let n = s.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			O *= 1.05, r - t <= O && (O = r - t, D = e.serverNow - (t + r) / 2, !n || Math.abs(D - E) > 1e3) && (E = D), s.value = e;
			for (let { id: t, emoji: n, name: r, mine: i } of e.cheers) se === void 0 || i || t <= se || (_e(n, r), T.tone(420, 700, .06, .03));
			se = Math.max(se ?? 0, ...e.cheers.map((e) => e.id));
			let o = n?.round !== e.round;
			if (o) {
				w.reset(), b.value = "";
				let t = v0(r + E - e.startAt);
				A = a.filter((e) => e <= t).length;
			}
			if (n && !o && e.players.forEach((e, t) => {
				e.mine || e.cashedAt === void 0 || n.players[t]?.cashedAt !== void 0 || (w.jump(e.name, `+${e.won}`), T.tone(700, 1e3, .1, .06));
			}), e.crashedAt !== void 0 && (o || n?.crashedAt === void 0) && (j = r, ee = o ? e.crashedAt : d.value, k = Math.log(e.crashedAt), n && !document.hidden)) {
				if (w.crash(), T.lose(), V(), y.value = void 0, z.value?.cashedAt !== void 0) {
					let t = y0(e.crashedAt) - y0(z.value.cashedAt);
					t < 1e3 && (ge(`${(Math.max(10, t) / 1e3).toFixed(2)}s to spare!`), w.win(), T.win()), i("feel", "light");
				} else z.value && i("feel", "error");
			}
			z.value?.cashedAt !== void 0 && M !== e.round && (M = e.round, te = r, V(), m.value = 1, w.win(), T.win(z.value.cashedAt >= 5), i("feel", "success"), C?.refresh());
		}
		async function xe() {
			if (!(L || document.hidden)) {
				L = !0, de = performance.now();
				try {
					let e = performance.now();
					be(await r.api.state(), e), fe && (b.value = ""), fe = !1;
				} catch (e) {
					fe = !0, b.value = e.message;
				} finally {
					L = !1;
				}
			}
		}
		async function Se(e) {
			if (!h.value && s.value) {
				T.unlock(), h.value = !0, b.value = "", fe = !1, i("feel", "light");
				try {
					let t = performance.now();
					be(await e(s.value.round), t);
				} catch (e) {
					b.value = e.message;
				} finally {
					h.value = !1, C?.refresh();
				}
			}
		}
		function H() {
			if (!_.value) {
				if (!g.value && (b.value = C?.refuse(l.value) ?? "", b.value)) return i("feel", "error");
				if (T.unlock(), c.value === "betting") {
					let e = l.value;
					Se((t) => r.api.bet(t, e, u.value || void 0));
				} else g.value = g.value ? 0 : l.value, T.tone(330, g.value ? 620 : 220, .1), i("feel", "light");
			}
		}
		function Ce(e) {
			l.value = e, g.value &&= e;
		}
		function we() {
			pe.value && Se((e) => r.api.cashOut(e));
		}
		function Te(e, t) {
			let n = s.value;
			if (!n) return;
			E += Math.max(-t * .05, Math.min(t * .05, D - E));
			let l = e + E - n.startAt;
			if (n.crashedAt !== void 0) c.value = "crashed", d.value = ee + (n.crashedAt - ee) * Math.min(1, Math.max(0, (e - j) / 220));
			else if (l < 0) {
				if (c.value = "betting", g.value && !z.value && !h.value) {
					let e = g.value;
					g.value = 0, Se((t) => r.api.bet(t, e, u.value || void 0));
				}
				d.value = 1, k = 0, f.value = Math.ceil(-l / 1e3), f.value !== ne && (ne = f.value) <= 3 && (T.tone(440, 440, .12, .14), z.value && i("feel", "light"));
			} else if (c.value === "betting" && (ne = 0, ge("Liftoff!"), w.milestone(), T.tone(120, 880, .5, .16)), c.value = "flying", k = _0(l), d.value = v0(l), T.hum(110 * Math.exp(k * .6), .05 + Math.min(.05, k * .02)), pe.value && e > N && (N = e + Math.max(300, 950 - k * 260), T.heartbeat(), i("feel", "light")), d.value >= (a[A] ?? 1e400)) {
				m.value = 1;
				let e = o[a[A]];
				e && ge(e), w.milestone(), T.tick(3 + A++, .12), pe.value && i("feel", "light");
			}
			z.value?.won !== void 0 && (p.value = Math.round(z.value.won * (1 - (1 - Math.min(1, Math.max(0, e - te) / 700)) ** 3)));
		}
		function Ee(e) {
			le = requestAnimationFrame(Ee);
			let t = Math.min(100, Math.max(0, e - ce));
			ce = e, m.value = m.value < .01 ? 0 : m.value * Math.exp(-t / 130), Te(e, t);
			let n = x.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = Math.min(2, window.devicePixelRatio || 1), a = Math.round(n.clientWidth * i), o = Math.round(n.clientHeight * i);
			(n.width !== a || n.height !== o) && (n.width = a, n.height = o), r.setTransform(i, 0, 0, i, 0, 0);
			let s = c.value === "flying" || c.value === "crashed" ? c.value : "ground";
			w.draw(r, n.clientWidth, n.clientHeight, {
				phase: s,
				climb: k,
				time: e,
				picture: R
			});
		}
		function et() {
			performance.now() - de >= (c.value === "flying" ? 240 : c.value === "crashed" ? 400 : 1e3) && xe();
		}
		function tt() {
			document.hidden ? (T.hush(), g.value = 0) : xe();
		}
		return mo(() => {
			r.peep && (R = new Image(), R.src = r.peep), xe(), le = requestAnimationFrame(Ee), ue = window.setInterval(et, 60), document.addEventListener("visibilitychange", tt);
		}), _o(() => {
			cancelAnimationFrame(le), clearInterval(ue), clearTimeout(P), clearTimeout(F), document.removeEventListener("visibilitychange", tt), T.close();
		}), (e, t) => (q(), J("div", ev, [
			X(hg, {
				sound: G(T),
				game: G(f0),
				"how-to": n
			}, {
				default: ta(() => [ts(e.$slots, "header", {}, () => [t[2] ||= Y("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Nullo Crash", -1)])]),
				_: 3
			}, 8, ["sound", "game"]),
			X(vh, { keys: "Space to bet and to cash out" }),
			Y("ul", tv, [s.value?.players.length ? Q("", !0) : (q(), J("li", nv, "Nobody's in yet")), (q(!0), J(K, null, es(s.value?.players, (e, n) => (q(), J("li", {
				key: n,
				class: I(["shrink-0 rounded-xl border-[3px] border-black px-2 text-center text-xs leading-tight font-bold transition-colors", e.cashedAt === void 0 ? c.value === "crashed" ? "bg-reddy" : "bg-white" : "bg-greeny"])
			}, [
				Z(B(e.mine ? "You" : e.name), 1),
				t[3] ||= Y("br", null, null, -1),
				Z(" " + B(e.cashedAt === void 0 ? c.value === "crashed" ? `-${e.bet}` : e.bet : `${e.cashedAt.toFixed(2)}x +${e.won}`), 1)
			], 2))), 128))]),
			Y("div", rv, [
				Y("canvas", {
					ref_key: "canvas",
					ref: x,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Peep flying"
				}, null, 512),
				Y("div", iv, [
					c.value === "betting" ? (q(), J(K, { key: 0 }, [t[4] ||= Y("p", { class: "font-tusker-7600 text-3xl uppercase" }, "Takeoff in", -1), na((q(), J("p", { class: I(["font-tusker-7600 text-8xl", f.value <= 3 && "text-yellowy [-webkit-text-stroke:5px_#000] [paint-order:stroke_fill]"]) }, [Z(B(f.value), 1)], 2)), [[G(ym), f.value]])], 64)) : c.value === "loading" ? Q("", !0) : (q(), J("span", {
						key: 1,
						"data-multiplier": "",
						class: I(["inline-block min-w-40 rounded-2xl border-[3px] border-black px-4 pt-1 font-tusker-7600 text-5xl lg:text-7xl tabular-nums shadow-cartoon transition-colors duration-300 will-change-transform", me.value]),
						style: ae({ transform: `scale(${he.value})` })
					}, B(d.value.toFixed(2)) + "x", 7)),
					c.value === "crashed" ? (q(), J("p", av, B(s.value?.crashedAt === G(50) ? "Peep made it to the top!" : "Peep fell!"), 1)) : Q("", !0),
					y.value ? (q(), J("p", {
						key: y.value.key,
						class: "mt-5",
						"aria-live": "polite"
					}, [na((q(), J("span", ov, [Z(B(y.value.text), 1)])), [[G(ym), y.value.key]])])) : Q("", !0)
				]),
				Y("div", sv, [(q(!0), J(K, null, es(v.value, (e) => na((q(), J("span", {
					key: e.key,
					class: "absolute bottom-10 flex flex-col items-center",
					style: ae({ left: `${e.left}%` })
				}, [Y("span", cv, B(e.emoji), 1), Y("span", lv, B(e.name), 1)], 4)), [[ve, e.key]])), 128))]),
				c.value === "loading" ? Q("", !0) : (q(), J("div", uv, [(q(!0), J(K, null, es(G(h0), (e) => (q(), J("button", {
					key: e,
					type: "button",
					class: "size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90",
					"aria-label": `React ${e}`,
					onClick: (t) => ye(e)
				}, B(e), 9, dv))), 128))])),
				Y("ol", fv, [(q(!0), J(K, null, es(s.value?.history.slice(0, 4), (e, t) => (q(), J("li", {
					key: t,
					class: I(["rounded-full border-2 border-black px-1.5 text-xs font-black", e >= 2 ? "bg-greeny" : "bg-white"])
				}, B(e.toFixed(2)) + "x ", 3))), 128))])
			]),
			Y("div", pv, [X(Sm, { text: b.value }, null, 8, ["text"]), pe.value ? (q(), J("button", {
				key: 0,
				type: "button",
				class: I(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5", d.value >= 10 ? "bg-pinky" : d.value >= 5 ? "bg-orangey" : d.value >= 2 ? "bg-yellowy" : "bg-greeny"]),
				disabled: h.value,
				onPointerdown: Sp(we, ["prevent"]),
				"data-key": "Space",
				onClick: we
			}, [Y("span", hv, B(h.value ? "Cashing out…" : z.value.auto ? `Cash out (auto ${z.value.auto}x)` : "Cash out"), 1), na((q(), J("span", gv, [Z(B(Math.floor(z.value.bet * d.value + 1e-9)), 1)])), [[G(ym), Math.floor(d.value)]])], 42, mv)) : z.value && c.value === "betting" ? (q(), J(K, { key: 1 }, [na((q(), J("p", _v, [Z("You're in for " + B(z.value.bet) + "!", 1)])), [[G(ym), z.value.bet]]), Y("p", vv, B(z.value.auto ? `Cashing out by itself at ${z.value.auto}x.` : "Hold on tight."), 1)], 64)) : c.value === "loading" ? b.value ? Q("", !0) : (q(), J("p", Ev, "Loading…")) : (q(), J(K, { key: 2 }, [
				z.value?.cashedAt === void 0 ? z.value ? (q(), J("p", xv, "You lost " + B(z.value.bet), 1)) : (q(), J("p", Sv, B(c.value === "betting" ? "Get in before takeoff!" : "Get in on the next flight!"), 1)) : (q(), J(K, { key: 0 }, [Y("p", yv, "You got " + B(p.value) + "!", 1), Y("p", bv, " You jumped at " + B(z.value.cashedAt.toFixed(2)) + "x. " + B(c.value === "crashed" ? `Peep went to ${s.value?.crashedAt?.toFixed(2)}x.` : "How far will Peep go?"), 1)], 64)),
				X(hm, {
					auto: u.value,
					"onUpdate:auto": [t[0] ||= (e) => u.value = e, t[1] ||= (e) => i("feel", "light")],
					"model-value": l.value,
					bets: G(p0),
					disabled: h.value || _.value,
					autos: G(m0),
					"auto-text": (e) => `${e}x`,
					"auto-label": "Cash out by itself at",
					"onUpdate:modelValue": Ce
				}, null, 8, [
					"auto",
					"model-value",
					"bets",
					"disabled",
					"autos",
					"auto-text"
				]),
				Y("button", {
					type: "button",
					class: I(["h-20 w-full shrink-0 rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", g.value ? "bg-greeny" : "bg-yellowy"]),
					disabled: h.value || _.value,
					"data-key": "Space",
					onClick: H
				}, [Y("span", wv, B(g.value ? `In for ${g.value}` : `Bet ${l.value}`), 1), Y("span", Tv, B(g.value ? "Next flight. Tap to cancel" : c.value === "betting" ? "On this flight" : "On the next flight"), 1)], 10, Cv)
			], 64))])
		]));
	}
}), ty = {
	id: "plinko",
	title: "Plinko",
	route: "/plinko"
}, ny = [
	10,
	20,
	50,
	100
], ry = [
	30,
	6,
	2.5,
	1.2,
	.5,
	.3,
	.5,
	1.2,
	2.5,
	6,
	30
], iy = (e) => e.filter(Boolean).length, ay = [
	"#ff3d6e",
	"#ff7a3d",
	"#ffc233",
	"#5fd0b4",
	"#70acfe",
	"#a98bff"
], oy = (e) => ay[Math.min(e, 10 - e)];
function sy(e, t) {
	let n = Math.min(e / 11.3, 46), r = t - 40 - 8, i = (r - 78 - 8) / 10, a = Math.min(10, n * .28), o = e / 2;
	return {
		gap: n,
		slotHeight: 40,
		slotTop: r,
		radius: a,
		mouth: {
			x: o,
			y: 40
		},
		peg: (e, t) => ({
			x: o + (t - e / 2) * n,
			y: 78 + e * i
		}),
		spot: (e, t) => ({
			x: o + (t - e / 2) * n,
			y: e === 10 ? r + 4 : 78 + e * i - a - 5
		})
	};
}
var cy = /* @__PURE__ */ new Map();
function ly(e) {
	let t = cy.get(e);
	if (!t) {
		t = document.createElement("canvas"), t.width = t.height = 64;
		let n = t.getContext("2d"), r = n.createRadialGradient(32, 32, 0, 32, 32, 32);
		r.addColorStop(0, e), r.addColorStop(.35, `${e}88`), r.addColorStop(1, `${e}00`), n.fillStyle = r, n.fillRect(0, 0, 64, 64), cy.set(e, t);
	}
	return t;
}
function uy(e) {
	let t = /* @__PURE__ */ new Map(), n = ry.map(() => ({
		age: 9,
		color: "#ffffff"
	})), r = 0, i = 0, a = 0, o, s = (e, t, n, r, i, a) => {
		e.globalAlpha = Math.max(0, Math.min(1, a)), e.drawImage(ly(i), t - r, n - r, r * 2, r * 2), e.globalAlpha = 1;
	};
	function c(e, t, n) {
		let r = document.createElement("canvas");
		r.width = Math.round(e * n), r.height = Math.round(t * n);
		let i = r.getContext("2d");
		i.scale(n, n);
		let { gap: a, slotTop: o } = sy(e, t), s = e / 2, c = i.createLinearGradient(0, 0, 0, t);
		c.addColorStop(0, "#160a3d"), c.addColorStop(.55, "#4b1d8f"), c.addColorStop(1, "#c2408f"), i.fillStyle = c, i.fillRect(0, 0, e, t);
		let l = i.createLinearGradient(0, 30, 0, o);
		return l.addColorStop(0, "rgba(112,172,254,.30)"), l.addColorStop(1, "rgba(22,10,61,.62)"), i.fillStyle = l, i.beginPath(), i.moveTo(s - a * 1.3, 46), i.lineTo(s + a * 1.3, 46), i.lineTo(s + a * 6.1, o + 10), i.lineTo(s - a * 6.1, o + 10), i.closePath(), i.fill(), r;
	}
	return {
		hitPeg(e, n, r) {
			t.set(e * 20 + n, {
				age: 0,
				color: r
			});
		},
		hitSlot(e) {
			n[e] = {
				age: 0,
				color: oy(e)
			}, ry[e] >= 6 && (r = 1);
		},
		release() {
			i = 1;
		},
		draw(l, u, d, f, p, m) {
			let h = Math.min(.05, Math.max(0, (p - a) / 1e3));
			a = p, r = Math.max(0, r - h / 1.6), i = Math.max(0, i - h * 6);
			let { gap: g, slotHeight: _, slotTop: v, radius: y, mouth: b, peg: x } = sy(u, d), S = u / 2;
			o && o.width === Math.round(u * f) && o.height === Math.round(d * f) || (o = c(u, d, f)), l.drawImage(o, 0, 0, u, d), l.fillStyle = "#fff";
			for (let t = 0; t < 12; t++) {
				let n = t / 12 * Math.PI * 2 + (e ? 0 : p / 9e3);
				l.globalAlpha = .035 + r * .1, l.beginPath(), l.moveTo(S, b.y), l.lineTo(S + Math.cos(n) * d * 1.3, b.y + Math.sin(n) * d * 1.3), l.lineTo(S + Math.cos(n + .2) * d * 1.3, b.y + Math.sin(n + .2) * d * 1.3), l.fill();
			}
			for (let e = 0; e < 26; e++) l.globalAlpha = .3 + .35 * Math.sin(p / 600 + e * 1.9), l.fillRect((e * 89 + 17) % u, (e * 53 + 9) % (d * .6), 2, 2);
			l.globalAlpha = 1;
			for (let t = 0; t < 15; t++) {
				let n = t / 14, i = r > 0 ? Math.floor(p / 90 + t) % 2 == 0 : !e && Math.floor(p / 130) % 5 == t % 5;
				for (let e of [-1, 1]) {
					let t = S + e * g * (1.3 + 4.1 * n), r = 46 + (v - 56) * n;
					i && s(l, t, r, 13, "#ffe927", .8), l.fillStyle = i ? "#fff7b0" : "#8a5cc7", l.beginPath(), l.arc(t, r, 3, 0, Math.PI * 2), l.fill();
				}
			}
			l.strokeStyle = "#000";
			for (let n = 0; n < 10; n++) for (let r = 0; r <= n; r++) {
				let { x: i, y: a } = x(n, r), o = t.get(n * 20 + r), c = o ? o.age += h : 9, u = Math.max(0, 1 - c / .35);
				o && c < .5 && (s(l, i, a, 26, o.color, u), e || (l.globalAlpha = 1 - c / .5, l.strokeStyle = o.color, l.lineWidth = 2.5, l.beginPath(), l.arc(i, a, 6 + c * 44, 0, Math.PI * 2), l.stroke(), l.globalAlpha = 1, l.strokeStyle = "#000"));
				let d = 4.5 + u * 2.5;
				l.lineWidth = 2, l.fillStyle = u > 0 ? "#fff" : "#d9c9ff", l.beginPath(), l.arc(i, a, d, 0, Math.PI * 2), l.fill(), l.stroke(), l.fillStyle = "#fff", l.beginPath(), l.arc(i - d * .3, a - d * .35, d * .35, 0, Math.PI * 2), l.fill();
			}
			l.textAlign = "center", l.textBaseline = "middle", ry.forEach((t, r) => {
				let i = n[r];
				i.age += h;
				let a = oy(r), o = Math.max(0, 1 - i.age / .7), c = S + (r - 5) * g, u = g - 3, d = v + (e ? 0 : Math.sin(Math.min(1, i.age / .35) * Math.PI) * 10);
				if (o > 0) {
					let e = t >= 6 ? v - 40 : 150, n = l.createLinearGradient(0, v, 0, v - e);
					n.addColorStop(0, a), n.addColorStop(1, `${a}00`), l.globalAlpha = o * .75, l.fillStyle = n, l.beginPath(), l.moveTo(c - u / 2, v), l.lineTo(c + u / 2, v), l.lineTo(c + u * .9, v - e), l.lineTo(c - u * .9, v - e), l.fill(), l.globalAlpha = 1;
				}
				t >= 30 && s(l, c, d + _ / 2, 40, a, e ? .5 : .55 + Math.sin(p / 260) * .3), l.lineWidth = 2.5, l.fillStyle = "#000", l.beginPath(), l.roundRect(c - u / 2, d + 4, u, _, 8), l.fill(), l.fillStyle = o > .55 ? "#fff" : a, l.beginPath(), l.roundRect(c - u / 2, d, u, _ - 2, 8), l.fill(), l.stroke(), l.fillStyle = "rgba(255,255,255,.4)", l.beginPath(), l.roundRect(c - u / 2 + 3, d + 3, u - 6, 8, 5), l.fill(), l.fillStyle = "#000", l.font = `900 ${Math.min(16, g * .43)}px -apple-system, sans-serif`, l.fillText(String(t), c, d + _ / 2 + 3);
			}), l.globalCompositeOperation = "lighter";
			for (let e of m) e.trail.forEach((t, n) => {
				let r = n / e.trail.length;
				s(l, t.x, t.y, y * (.8 + r * 1.4), e.color, r * .42);
			});
			l.globalCompositeOperation = "source-over";
			for (let t of m) l.save(), l.translate(t.x, t.y), e || l.scale(1 + t.squash * .14, 1 - t.squash * .14), l.fillStyle = t.color, l.strokeStyle = "#000", l.lineWidth = 2.5, l.beginPath(), l.arc(0, 0, y, 0, Math.PI * 2), l.fill(), l.stroke(), l.strokeStyle = "rgba(0,0,0,.22)", l.lineWidth = y * .35, l.beginPath(), l.arc(0, 0, y * .7, .2, 1.7), l.stroke(), l.fillStyle = "#fff", l.beginPath(), l.ellipse(-y * .32, -y * .38, y * .3, y * .2, -.7, 0, Math.PI * 2), l.fill(), l.restore();
			let C = 8 - i * 5;
			l.strokeStyle = "#000", l.lineWidth = 3, l.fillStyle = "#ffc233", l.beginPath(), l.moveTo(S - 30, C), l.lineTo(S + 30, C), l.lineTo(S + 16, C + 26), l.lineTo(S - 16, C + 26), l.closePath(), l.fill(), l.stroke(), l.fillStyle = "rgba(255,255,255,.5)", l.fillRect(S - 22, C + 4, 44, 4), l.fillStyle = "#000", l.fillRect(S - 12, C + 21, 24, 5);
		}
	};
}
// games/plinko/PlinkoPage.vue?vue&type=script&setup=true&lang.ts
var dy = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, fy = { class: "relative mx-auto flex w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col gap-3 p-4 text-center" }, py = { class: "flex h-20 gap-2" }, my = ["aria-pressed"], hy = { class: "block text-2xl tabular-nums" }, gy = ["disabled"], _y = 12, vy = 25, yy = 450, by = /* @__PURE__ */ Ta({
	__name: "PlinkoPage",
	props: { api: {} },
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Pick a bet and drop a ball.",
			"Where it lands multiplies your bet. The edges pay 30x.",
			"Drop up to 12 at once, or let Auto drop 25 for you."
		], r = e, i = t, a = [
			"#ffe927",
			"#ff9cdd",
			"#8fe8ff",
			"#7dffb0",
			"#ffa24b"
		], o = /* @__PURE__ */ W(ny[0]), s = /* @__PURE__ */ W(0), c = /* @__PURE__ */ W(0), l = /* @__PURE__ */ W(0), u = /* @__PURE__ */ W(), d = /* @__PURE__ */ W([]), f = /* @__PURE__ */ W(""), p = /* @__PURE__ */ W(), m = /* @__PURE__ */ W(), h = /* @__PURE__ */ W(), g = cm(), _ = uy(gm()), v = _g(), y = [], b = [], x = 0, S = 0, C = 0, w = 0, T = 0, E = 0;
		function D() {
			c.value = c.value ? 0 : vy, E = 0;
		}
		function O() {
			document.hidden && (c.value = 0);
		}
		async function k() {
			if (y.length >= _y) return;
			if (v.unlock(), f.value = g?.refuse(o.value) ?? "", f.value) return c.value = 0, i("feel", "error");
			let e = {
				bet: o.value,
				ticket: g?.play(ty.title, o.value),
				color: a[w++ % a.length],
				hop: 0,
				t: 0,
				x: 0,
				y: 0,
				squash: 0,
				trail: []
			};
			y.push(e), l.value -= e.bet, s.value = y.length, v.tone(260, 420, .1), i("feel", "light");
			let t = `${Date.now()}-${Math.random().toString(36).slice(2)}`, n = () => r.api.drop(t, e.bet);
			try {
				e.drop = await n().catch(() => new Promise((e) => setTimeout(e, 400)).then(n));
			} catch (t) {
				f.value = t.message, c.value = 0, l.value += e.bet, e.ticket?.cancel(), y = y.filter((t) => t !== e), s.value = y.length;
			}
		}
		function A(e, t, n) {
			let r = iy(e.drop.path), a = ry[r], o = e.drop.won, s = o - e.bet;
			l.value += o, e.ticket?.win(o), e.ticket?.done(), _.hitSlot(r), d.value = [{
				key: ++x,
				slot: r
			}, ...d.value].slice(0, 6), b.push({
				x: t,
				y: n - 26,
				age: 0,
				won: o,
				up: s > 0
			}), a >= 6 ? (u.value = {
				key: w + Math.random(),
				text: `${a}x!`
			}, clearTimeout(T), T = window.setTimeout(() => u.value = void 0, 1500), h.value?.burst(t / p.value.clientWidth, n / p.value.clientHeight, a >= 30 ? 220 : 110), _m(p.value, a >= 30 ? 16 : 9), v.win(a >= 30), i("feel", "success")) : s > 0 ? (h.value?.burst(t / p.value.clientWidth, n / p.value.clientHeight, 18), v.tone(660, 990, .18, .14), i("feel", "success")) : v.tone(190, 120, .15, .12);
		}
		function j(e) {
			S = requestAnimationFrame(j);
			let t = Math.min(50, Math.max(0, e - C));
			C = e, c.value && e >= E && y.length < _y && (E = e + yy, c.value--, k());
			let n = m.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = n.clientWidth, a = n.clientHeight, o = Math.min(2, window.devicePixelRatio || 1);
			(n.width !== Math.round(i * o) || n.height !== Math.round(a * o)) && (n.width = Math.round(i * o), n.height = Math.round(a * o)), r.setTransform(o, 0, 0, o, 0, 0);
			let { mouth: l, spot: u } = sy(i, a), d = [];
			for (let n of y) {
				let r = n.drop?.path;
				if (n.squash = Math.max(0, n.squash - t / 110), !r) {
					n.x = l.x, n.y = l.y + Math.sin(e / 90) * 2;
					continue;
				}
				let i = (e) => r.slice(0, e).filter(Boolean).length;
				n.hop === 0 && n.t === 0 && _.release();
				let a = i(Math.max(0, n.hop - 1)), o = Math.max(a, n.hop - 1 - a), s = n.hop >= 9 && o >= n.hop - 2 && !gm();
				for (n.t += t / (s ? 330 : 150); n.t >= 1 && n.hop <= 10;) --n.t, n.hop < 10 && (_.hitPeg(n.hop, i(n.hop), n.color), n.squash = 1, v.tick(n.hop, .05)), n.hop++;
				if (n.hop > 10) {
					let e = u(10, iy(r));
					d.push([
						n,
						e.x,
						e.y
					]);
					continue;
				}
				let c = n.hop === 0 ? l : u(n.hop - 1, i(n.hop - 1)), f = u(n.hop, i(n.hop)), p = n.hop === 0 ? n.t ** 2 : 1.9 * n.t ** 2 - .9 * n.t;
				n.x = c.x + (f.x - c.x) * n.t, n.y = c.y + (f.y - c.y) * p, n.trail.push({
					x: n.x,
					y: n.y
				}), n.trail.length > 12 && n.trail.shift();
			}
			if (d.length) {
				y = y.filter((e) => !d.some(([t]) => t === e)), s.value = y.length;
				for (let [e, t, n] of d) A(e, t, n);
			}
			_.draw(r, i, a, o, e, y), b = b.filter((e) => (e.age += t / 900) < 1), r.textAlign = "center", r.strokeStyle = "#000", r.lineJoin = "round", r.font = "900 20px -apple-system, sans-serif", r.lineWidth = 5;
			for (let e of b) {
				let t = `+${e.won}`, n = Math.max(28, Math.min(i - 28, e.x));
				r.globalAlpha = Math.min(1, (1 - e.age) * 2), r.strokeText(t, n, e.y - e.age * 46), r.fillStyle = e.up ? "#5fd0b4" : "#d5dce4", r.fillText(t, n, e.y - e.age * 46);
			}
			r.globalAlpha = 1;
		}
		return mo(() => {
			S = requestAnimationFrame(j), document.addEventListener("visibilitychange", O);
		}), _o(() => {
			cancelAnimationFrame(S), clearTimeout(T), document.removeEventListener("visibilitychange", O);
			for (let e of y) e.ticket?.leave();
			v.close();
		}), (e, t) => (q(), J("div", dy, [
			X(hg, {
				sound: G(v),
				game: G(ty),
				"how-to": n
			}, {
				default: ta(() => [ts(e.$slots, "header", {}, () => [t[1] ||= Y("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Plinko", -1)])]),
				_: 3
			}, 8, ["sound", "game"]),
			X(vh, { keys: "Space to drop a ball" }),
			Y("div", {
				ref_key: "box",
				ref: p,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#160a3d]"
			}, [
				Y("canvas", {
					ref_key: "canvas",
					ref: m,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Plinko board"
				}, null, 512),
				Y("p", {
					class: I(["absolute top-2 left-2 rounded-full border-[3px] border-black px-3 text-lg font-black tabular-nums", l.value > 0 ? "bg-greeny" : l.value < 0 ? "bg-reddy" : "invisible"]),
					"aria-label": "Up or down so far"
				}, B(l.value > 0 ? `+${l.value}` : l.value), 3),
				X(fp, {
					tag: "ol",
					class: "pointer-events-none absolute top-2 right-2 flex w-11 flex-col gap-1",
					"enter-from-class": "-translate-y-3 scale-50 opacity-0",
					"enter-active-class": "transition duration-200",
					"move-class": "transition duration-200",
					"aria-label": "Last drops"
				}, {
					default: ta(() => [(q(!0), J(K, null, es(d.value, (e) => (q(), J("li", {
						key: e.key,
						class: "rounded-lg border-2 border-black text-center text-xs font-black",
						style: ae({ background: G(oy)(e.slot) })
					}, B(G(ry)[e.slot]) + "x ", 5))), 128))]),
					_: 1
				}),
				u.value ? (q(), J("p", {
					key: u.value.key,
					class: "pointer-events-none absolute inset-x-0 top-1/3 z-30 text-center",
					"aria-live": "polite"
				}, [na((q(), J("span", { class: I(["inline-block font-tusker-7600 text-yellowy [-webkit-text-stroke:12px_#000] [paint-order:stroke_fill]", u.value.text.length > 3 ? "text-[9rem]" : "text-[7rem]"]) }, [Z(B(u.value.text), 1)], 2)), [[G(ym), u.value.key]])])) : Q("", !0),
				X(bm, {
					ref_key: "confetti",
					ref: h
				}, null, 512)
			], 512),
			Y("div", fy, [
				X(Sm, { text: f.value }, null, 8, ["text"]),
				X(hm, {
					modelValue: o.value,
					"onUpdate:modelValue": t[0] ||= (e) => o.value = e,
					bets: G(ny)
				}, null, 8, ["modelValue", "bets"]),
				Y("div", py, [Y("button", {
					type: "button",
					class: I(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5", c.value ? "bg-reddy" : "bg-white"]),
					"aria-pressed": c.value > 0,
					onClick: D
				}, [c.value ? (q(), J(K, { key: 0 }, [Y("span", hy, B(c.value), 1), t[2] ||= Y("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (q(), J(K, { key: 1 }, [t[3] ||= Z("Auto", -1), Y("span", { class: "block text-xs" }, B(vy) + " drops")], 64))], 10, my), Y("button", {
					type: "button",
					class: "h-20 min-w-0 flex-1 rounded-2xl border-[3px] border-black bg-yellowy font-tusker-7600 text-4xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
					disabled: s.value >= _y,
					"data-key": "Space",
					onClick: k
				}, " Drop " + B(o.value), 9, gy)])
			])
		]));
	}
}), xy = {
	id: "shack-street",
	title: "Shack Street",
	route: "/shack-street"
}, Sy = [
	20,
	50,
	100,
	200
], Cy = 5e4, wy = .03, Ty = 1.5, Ey = [
	10,
	25,
	50
], e2 = (e, t, n) => e === "up" ? n / t : 2 - n / t, t2 = (e, t, n, r) => Math.max(0, Math.floor(t * e2(e, n, r) * .97 + 1e-9)), n2 = [
	{
		ticker: "PEEP",
		name: "Peep Airlines"
	},
	{
		ticker: "PINT",
		name: "Split G Breweries"
	},
	{
		ticker: "ROO",
		name: "Bongaroo Racing"
	},
	{
		ticker: "WOLF",
		name: "Huff & Sons Demolition"
	},
	{
		ticker: "SHAK",
		name: "Shack Real Estate"
	},
	{
		ticker: "GOON",
		name: "Goon Coin Bank"
	}
], r2 = (e) => n2[e % n2.length], i2 = [
	"signs a deal with Costco",
	"finds $40 in an old coat",
	"gets a like from a celebrity",
	"is \"basically free money\", says a cousin",
	"invents a second flavour",
	"wins Employee of the Month"
], a2 = [
	"boss seen crying in the parking lot",
	"forgot to pay the wifi",
	"factory is full of raccoons",
	"loses a lawsuit against a duck",
	"was a shed all along",
	"sends \"u up?\" to every investor"
];
// games/shack-street/scene.ts
function o2(e, t, n, r, i, a = "#fff", o = "center") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = o, e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .3, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function s2(e, t, n, r, i, a) {
	e.save(), e.translate(t, n), e.rotate(-i * .35), e.fillStyle = i > .15 ? "#5fd0b4" : i < -.15 ? "#ff6161" : "#ffe927", e.strokeStyle = "#000", e.lineWidth = 3, e.beginPath(), e.arc(0, 0, r, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = "#000";
	let o = Math.abs(i) > .6 ? 1.6 : 1;
	for (let t of [-1, 1]) e.beginPath(), e.ellipse(t * r * .35, -r * .2, r * .1 * o, r * .16 * o, 0, 0, Math.PI * 2), e.fill();
	e.beginPath(), Math.abs(i) > .6 ? e.ellipse(0, r * .38, r * .28, r * (.2 + .06 * Math.sin(a / 60)), 0, 0, Math.PI * 2) : (e.moveTo(-r * .4, r * .32), e.quadraticCurveTo(0, r * (.32 + i * 1.4 + .1), r * .4, r * .32)), Math.abs(i) > .6 ? e.fill() : e.stroke(), e.restore();
}
function c2() {
	let e = 80, t = 125, n;
	function r(e, t, r) {
		let i = Math.round(e * r), a = Math.round(t * r);
		if (n?.width === i && n.height === a) return n;
		n = document.createElement("canvas"), n.width = i, n.height = a;
		let o = n.getContext("2d");
		o.scale(r, r);
		let s = o.createLinearGradient(0, 0, 0, t);
		s.addColorStop(0, "#12082f"), s.addColorStop(.6, "#3b1a6b"), s.addColorStop(1, "#c2437f"), o.fillStyle = s, o.fillRect(0, 0, e, t);
		for (let [n, r, i] of [[
			0,
			"#2b1457",
			"#ffffff18"
		], [
			1,
			"#170a38",
			"#ffe92755"
		]]) {
			let a = -10;
			for (let s = 0; a < e; s++) {
				let e = 30 + (s * 37 + n * 13) % 28, c = t * (.2 + (s * 53 + n * 29) % 30 / 100) * (n ? .75 : 1.15);
				o.fillStyle = r, o.fillRect(a, t - c, e, c), o.fillStyle = i;
				for (let n = a + 6; n < a + e - 6; n += 9) for (let e = t - c + 8; e < t - 6; e += 13) (Math.round(n * 7 + e * 3) + s) % 5 < 2 && o.fillRect(n, e, 4, 6);
				a += e + 3;
			}
		}
		return n;
	}
	return { draw: function(n, i, a, o, s, c) {
		let { prices: l, tick: u, price: d, trades: f, mine: p, roi: m, time: h } = c;
		if (n.drawImage(r(i, a, o), 0, 0, i, a), !l.length) return;
		let g = 1 - Math.exp(-s / 220), _ = [...l, d];
		e += (Math.min(..._, 88) * .93 - e) * g, t += (Math.max(..._, 114) * 1.07 - t) * g;
		let v = a - 40, y = Math.max(36, Math.min(100, u * 1.12 + 6)), b = (e) => 10 + e / y * (i - 50), x = (n) => v - Math.log(n / e) / Math.log(t / e) * (v - 106);
		n.font = "700 11px sans-serif", n.textAlign = "right", n.textBaseline = "bottom";
		for (let r of [
			5,
			10,
			20,
			35,
			50,
			70,
			100,
			140,
			200,
			300,
			450,
			700,
			1e3,
			1500,
			2500
		]) r < e || r > t || (n.fillStyle = "#ffffff28", n.fillRect(0, x(r), i, 1), n.fillStyle = "#ffffffb0", n.fillText(String(r), i - 6, x(r) - 2));
		let S = p ? m.startsWith("+") ? "#5fd0b4" : "#ff6161" : "#ffe927", C = () => {
			n.beginPath(), l.forEach((e, t) => n.lineTo(b(t), x(e))), n.lineTo(b(u), x(d));
		};
		C(), n.lineTo(b(u), a), n.lineTo(b(0), a), n.closePath(), n.globalAlpha = .28, n.fillStyle = S, n.fill(), n.globalAlpha = 1, n.lineJoin = n.lineCap = "round";
		for (let [e, t, r] of [
			[
				16,
				S,
				.25
			],
			[
				9,
				"#000",
				1
			],
			[
				5,
				S,
				1
			]
		]) C(), n.globalAlpha = r, n.lineWidth = e, n.strokeStyle = t, n.stroke();
		if (n.globalAlpha = 1, p) {
			let e = (e, t, r, a) => {
				let o = Math.max(98, Math.min(v + 8, x(e)));
				n.setLineDash([7, 6]), n.lineWidth = 2.5, n.strokeStyle = t, n.beginPath(), n.moveTo(0, o), n.lineTo(i, o), n.stroke(), n.setLineDash([]), o2(n, r, 26, o + a * 13, 13, t, "left");
			}, r = p.side === "up";
			e(p.price, "#fff", r ? "You bought: go up!" : "You shorted: go down!", d >= p.price ? 1 : -1);
			let a = p.price * Ty;
			!r && a < t * 1.15 && e(a, "#ff6161", "Your short ends here", -1);
		}
		for (let e of f) for (let [t, r] of [[e.openedAt, e.price], [e.closedAt, e.closedPrice]]) {
			if (t === void 0 || r === void 0) continue;
			let a = b(t), o = x(r), s = t === e.closedAt && r === e.closedPrice;
			n.strokeStyle = "#000", n.lineWidth = 2.5, n.fillStyle = e.side === "up" ? "#5fd0b4" : "#ff6161";
			let c = e.side === "up" ? 1 : -1;
			n.beginPath(), s ? n.arc(a, o, 5, 0, Math.PI * 2) : (n.moveTo(a, o + c * 7), n.lineTo(a - 7, o + c * 19), n.lineTo(a + 7, o + c * 19), n.closePath()), n.fill(), n.stroke(), u - t > 8 || t === 100 || o2(n, `${e.mine ? "You" : e.name} ${s ? "out" : e.side === "up" ? "bought" : "shorted"}`, Math.max(46, Math.min(a, i - 60)), o + c * 30, 13, e.mine ? "#ffe927" : "#fff");
		}
		let w = l[Math.max(0, l.length - 5)], T = Math.max(-1, Math.min(1, Math.log(d / w) * 4)), E = b(u), D = x(d), O = h % 900 / 900;
		n.globalAlpha = 1 - O, n.strokeStyle = S, n.lineWidth = 4, n.beginPath(), n.arc(E, D, 15 + O * 26, 0, Math.PI * 2), n.stroke(), n.globalAlpha = 1, s2(n, E, D, 16, T, h), p && o2(n, m, Math.min(E, i - 40), D - 36, 26, S);
	} };
}
// games/shack-street/ShackStreetPage.vue?vue&type=script&setup=true&lang.ts
var l2 = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, u2 = {
	class: "flex h-13 shrink-0 lg:col-start-2 lg:row-start-2 items-center gap-1.5 overflow-x-auto px-2 pb-2",
	"aria-label": "Who's in"
}, d2 = {
	key: 0,
	class: "w-full text-center text-sm font-bold text-black/60"
}, f2 = {
	key: 0,
	class: "pointer-events-none absolute inset-x-0 top-0"
}, p2 = { class: "h-2 bg-black/50" }, m2 = { class: "flex items-start justify-between p-2" }, h2 = { class: "text-center text-white" }, g2 = { class: "text-xs font-bold" }, _2 = {
	"data-price": "",
	class: "font-tusker-7600 text-4xl leading-none tabular-nums [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill]"
}, v2 = { class: "inline-block font-tusker-7600 text-5xl text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]" }, y2 = {
	key: 3,
	class: "absolute inset-x-3 top-20 bottom-2 flex items-center justify-center"
}, b2 = { class: "max-h-full w-full max-w-xs overflow-hidden rounded-2xl border-[3px] border-black bg-white p-2 text-center shadow-cartoon" }, x2 = { class: "mt-1 space-y-0.5" }, S2 = { class: "truncate" }, C2 = {
	key: 0,
	class: "text-sm font-bold"
}, w2 = { class: "relative mx-auto flex h-52 w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col justify-center gap-2 px-4 py-3 text-center" }, T2 = ["disabled"], E2 = { class: "block text-2xl" }, e4 = {
	class: "block text-6xl tabular-nums",
	"data-roi": ""
}, t4 = { class: "block text-xl tabular-nums" }, n4 = {
	key: 0,
	class: "font-black"
}, r4 = {
	key: 1,
	class: "text-sm leading-tight font-bold"
}, i4 = { class: "grid h-20 grid-cols-2 gap-2" }, a4 = [
	"aria-pressed",
	"disabled",
	"data-key",
	"onClick"
], o4 = { class: "block font-tusker-7600 text-3xl leading-none uppercase" }, s4 = { class: "text-xs font-bold" }, c4 = {
	key: 2,
	class: "font-bold"
}, l4 = /* @__PURE__ */ Ta({
	__name: "ShackStreetPage",
	props: { api: {} },
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Buy if you think the price goes up. Short if you think it goes down.",
			"Get out while your return is green. It costs 3%.",
			"Rush hour is twice as wild, then the bell closes everything."
		], r = e, i = t, a = [
			{
				at: 1.25,
				text: "Stonks!"
			},
			{
				at: 1.5,
				text: "Up 50%!"
			},
			{
				at: 2,
				text: "Doubled!"
			},
			{
				at: 3,
				text: "Tripled!"
			},
			{
				at: 5,
				text: "To the moon!"
			}
		], o = /* @__PURE__ */ W(), s = /* @__PURE__ */ W(Sy[0]), c = /* @__PURE__ */ W(0), l = /* @__PURE__ */ W(100), u = /* @__PURE__ */ W("loading"), d = /* @__PURE__ */ W(!1), f = /* @__PURE__ */ W(0), p = /* @__PURE__ */ W(!1), m = /* @__PURE__ */ W(!1), h = /* @__PURE__ */ W(/* @__PURE__ */ new Map()), g = /* @__PURE__ */ W(0), _ = /* @__PURE__ */ W(), v = /* @__PURE__ */ W(), y = /* @__PURE__ */ W(), b = /* @__PURE__ */ W(""), x = /* @__PURE__ */ W(), S = /* @__PURE__ */ W(), C = /* @__PURE__ */ W(), w = cm(), T = c2(), E = _g(), D = 0, O = 0, k = 1e400, A = 0, j = 0, ee = /* @__PURE__ */ new Set(), te = 1, M = 0, N = 0, ne = 0, P = 0, F = 0, re = 0, ie = 0, oe = 0, se = 0, ce = !1, le = !1, ue = Eu(() => o.value?.prices.at(-1) ?? 100), L = Eu(() => o.value?.trades.find((e) => e.mine && e.closedAt === void 0)), de = (e) => e.won ?? t2(e.side, e.amount, e.price, ue.value), fe = Eu(() => L.value ? de(L.value) : 0), R = Eu(() => {
			let e = L.value;
			return e ? `${he(Math.round((fe.value / e.amount - 1) * 100))}%` : "";
		}), z = Eu(() => [...h.value.values()].reduce((e, t) => e + t, 0)), pe = Eu(() => Math.round((ue.value / 100 - 1) * 100)), me = Eu(() => r2(o.value?.day ?? 0)), he = (e) => e > 0 ? `+${e}` : String(e), ge = Eu(() => {
			let e = o.value;
			return e ? e.trades.filter((t) => t.closedAt === void 0 || t.closedAt > e.prices.length - 17).sort((e, t) => Number(e.closedAt !== void 0) - Number(t.closedAt !== void 0) || Number(t.mine) - Number(e.mine)) : [];
		}), _e = Eu(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of o.value?.trades ?? []) {
				let n = t.mine ? "You" : t.name, r = e.get(n) ?? {
					name: n,
					mine: t.mine,
					profit: 0
				};
				r.profit += de(t) - t.amount, e.set(n, r);
			}
			return [...e.values()].sort((e, t) => t.profit - e.profit).map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 3 || e.mine);
		});
		function ve(e) {
			v.value = {
				key: ++N,
				text: e
			}, clearTimeout(ne), ne = window.setTimeout(() => v.value = void 0, 1400);
		}
		function ye() {
			m.value = !0, clearTimeout(F), F = window.setTimeout(() => m.value = !1, 600);
		}
		function V(e) {
			let t = e.won - e.amount;
			if (w?.refresh(), ye(), E.hush(), t > 0) {
				g.value++;
				let n = e.won / e.amount;
				ve(te < .75 ? `Diamond hands! +${t}` : g.value > 2 ? `${g.value} in a row! +${t}` : `+${t}`), C.value?.burst(.5, .5, Math.min(400, 60 + n * 60)), n >= 1.5 && _m(x.value, 14), E.win(n >= 1.4), i("feel", "success");
			} else g.value = 0, e.forced ? (ve(e.side === "down" ? "Short squeezed!" : "Wiped out!"), _m(x.value, 16), E.lose(), i("feel", "error")) : (E.tone(300, 140, .35, .12), i("feel", "light"));
		}
		function be(e, t) {
			let n = o.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			k *= 1.02, r - t <= k && (k = r - t, O = e.serverNow - (t + r) / 2, !n || Math.abs(O - D) > 1e3) && (D = O);
			let i = L.value, s = n?.day !== e.day;
			s && (l.value = n ? 100 : e.prices.at(-1), y.value = void 0, b.value = ""), o.value = e;
			let c = [...e.yesterday, ...e.trades];
			for (let t of c) t.mine && (n ? e.trades.includes(t) || h.value.has(t.id) : t.closedAt === void 0) && h.value.set(t.id, (t.won ?? 0) - t.amount);
			if (s) for (let e of h.value.keys()) !c.find((t) => t.id === e) && ee.has(e) && h.value.delete(e);
			for (let e of c) e.mine && e.closedAt === void 0 ? ee.add(e.id) : ee.delete(e.id);
			let u = e.prices.length - 1;
			if (n && !s && !document.hidden) for (let t = Math.max(n.prices.length, u - 3); t <= u; t++) {
				let n = e.prices[t] / e.prices[t - 1];
				n > 1.2 || n < .8 ? xe(t, n > 1) : t === u && E.tone(n > 1 ? 620 : 380, n > 1 ? 760 : 310, .06, L.value ? .07 : .03);
			}
			let d = L.value;
			if (d && d.id !== i?.id) {
				let e = e2(d.side, d.price, ue.value);
				j = a.filter((t) => e >= t.at).length, te = 1;
			}
			let f = i && c.find((e) => e.id === i.id && e.closedAt !== void 0);
			f && V(f);
		}
		function xe(e, t) {
			y.value = {
				key: e,
				text: function(e, t, n) {
					let r = n ? i2 : a2;
					return `${r2(e).ticker} ${r[(e * 7 + t * 5) % r.length]}`;
				}(o.value.day, e, t),
				up: t
			}, clearTimeout(P), P = window.setTimeout(() => y.value = void 0, 3200);
			let n = L.value && L.value.side === "up" === t;
			_m(x.value, L.value ? 14 : 7), t ? [
				523,
				659,
				784
			].forEach((e, t) => E.tone(e, e * 1.2, .14, .12, "square", t * .06)) : E.tone(420, 60, .5, .2, "sawtooth"), L.value && i("feel", n ? "success" : "error");
		}
		async function Se() {
			if (!(ce || document.hidden)) {
				ce = !0, se = performance.now();
				try {
					let e = performance.now();
					be(await r.api.state(), e), le && (b.value = ""), le = !1;
				} catch (e) {
					le = !0, b.value = e.message;
				} finally {
					ce = !1;
				}
			}
		}
		async function H(e) {
			if (p.value || m.value || !o.value) return;
			E.unlock(), p.value = !0, b.value = "", le = !1, i("feel", "light");
			let t = L.value;
			try {
				let t = performance.now();
				be(await e(), t);
			} catch (e) {
				await Se(), L.value?.id === t?.id && (b.value = e.message);
			} finally {
				p.value = !1, w?.refresh();
			}
		}
		async function Ce(e) {
			if (b.value = w?.refuse(s.value) ?? "", b.value) return i("feel", "error");
			await H(() => r.api.open(e, s.value, c.value || void 0)), L.value && (ye(), e === "up" ? E.tone(300, 900, .18, .14) : E.tone(700, 240, .18, .14));
		}
		function we() {
			let e = L.value;
			e && u.value === "open" && H(() => r.api.close(e.id));
		}
		function Te(e, t) {
			let n = o.value;
			if (!n) return;
			D += (O - D) * (1 - Math.exp(-t / 400));
			let r = e + D, s = r >= n.openAt && r < n.closeAt;
			if (u.value === "open" && !s) {
				for (let e of [
					0,
					.22,
					.44
				]) E.tone(1300, 1250, .5, .12, "triangle", e);
				E.hush(), ye();
			}
			u.value = s ? "open" : "closed", A = Math.min(100, Math.max(n.prices.length - 1, (r - n.openAt) / 500)), l.value += (ue.value - l.value) * (1 - Math.exp(-t / 110));
			let c = Math.max(0, Math.ceil(((s ? n.closeAt : n.nextAt) - r) / 1e3));
			s && c !== f.value && c <= 5 && E.tone(660, 660, .09, .12), f.value = c;
			let h = s && A > 70;
			if (h && !d.value && (ve("Rush hour!"), [
				440,
				554,
				659,
				880
			].forEach((e, t) => E.tone(e, e, .14, .12, "square", t * .08))), d.value = h, s && _.value && !p.value && !m.value) {
				let e = _.value;
				_.value = void 0, L.value || Ce(e);
			}
			if (!s) return;
			let g = L.value;
			if (!g) return;
			let v = e2(g.side, g.price, l.value);
			te = Math.min(te, v), E.hum(150 * Math.min(4, Math.max(.5, v)), .035), v >= (a[j]?.at ?? 1e400) && (ve(a[j].text), C.value?.burst(.7, .45, 30 + j * 30), E.tick(3 + j++ * 2, .14), i("feel", "success"));
			let y = g.side === "down" ? l.value / g.price > 1.3 : v < .4;
			(d.value || v > 1.4 || y) && e > M && (M = e + (y ? 420 : 750), E.heartbeat(), i("feel", "light"));
		}
		function Ee(e) {
			re = requestAnimationFrame(Ee);
			let t = Math.min(100, Math.max(0, e - oe));
			oe = e, Te(e, t);
			let n = S.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = Math.min(2, window.devicePixelRatio || 1), a = Math.round(n.clientWidth * i), s = Math.round(n.clientHeight * i);
			(n.width !== a || n.height !== s) && (n.width = a, n.height = s), r.setTransform(i, 0, 0, i, 0, 0), T.draw(r, n.clientWidth, n.clientHeight, i, t, {
				prices: o.value?.prices ?? [],
				tick: A,
				price: l.value,
				trades: o.value?.trades ?? [],
				mine: L.value,
				roi: R.value,
				time: e
			});
		}
		function et() {
			let e = o.value, t = e && performance.now() + D >= e.nextAt;
			performance.now() - se >= (t ? 200 : u.value === "closed" ? 1e3 : 350) && Se();
		}
		function tt() {
			document.hidden ? (E.hush(), _.value = void 0) : Se();
		}
		return mo(() => {
			Se(), re = requestAnimationFrame(Ee), ie = window.setInterval(et, 60), document.addEventListener("visibilitychange", tt);
		}), _o(() => {
			cancelAnimationFrame(re), clearInterval(ie);
			for (let e of [
				ne,
				P,
				F
			]) clearTimeout(e);
			document.removeEventListener("visibilitychange", tt), E.close();
		}), (e, t) => (q(), J("div", l2, [
			X(hg, {
				sound: G(E),
				game: G(xy),
				"how-to": n
			}, {
				default: ta(() => [ts(e.$slots, "header", {}, () => [t[3] ||= Y("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Shack Street", -1)])]),
				_: 3
			}, 8, ["sound", "game"]),
			X(vh, { keys: "↑ to buy, ↓ to short, Space to close" }),
			Y("ul", u2, [ge.value.length ? Q("", !0) : (q(), J("li", d2, "Nobody's in yet")), (q(!0), J(K, null, es(ge.value, (e) => (q(), J("li", {
				key: e.id,
				class: I(["shrink-0 rounded-xl border-[3px] border-black px-2 text-center text-xs leading-tight font-bold tabular-nums", [de(e) > e.amount ? "bg-greeny" : "bg-reddy", e.closedAt !== void 0 && "opacity-50"]])
			}, [
				Z(B(e.mine ? "You" : e.name), 1),
				t[4] ||= Y("br", null, null, -1),
				Z(" " + B(e.side === "up" ? "▲" : "▼") + " " + B(he(de(e) - e.amount)), 1)
			], 2))), 128))]),
			Y("div", {
				ref_key: "box",
				ref: x,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#12082f]"
			}, [
				Y("canvas", {
					ref_key: "canvas",
					ref: S,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Price chart"
				}, null, 512),
				o.value ? (q(), J("div", f2, [
					Y("div", p2, [Y("div", {
						class: I(["h-full origin-left", d.value ? "bg-reddy" : "bg-yellowy"]),
						style: ae({
							transform: `scaleX(${u.value === "open" ? f.value * 1e3 / G(Cy) : 0})`,
							transition: "transform 1s linear"
						})
					}, null, 6)]),
					Y("div", m2, [
						Y("p", {
							class: I(["min-w-14 rounded-full border-[3px] border-black px-3 text-center text-lg font-black tabular-nums", z.value > 0 ? "bg-greeny" : z.value < 0 ? "bg-reddy" : "invisible"]),
							"aria-label": "Up or down so far"
						}, B(he(z.value)), 3),
						Y("div", h2, [Y("p", g2, B(me.value.name), 1), Y("p", _2, B(me.value.ticker) + " " + B(l.value.toFixed(1)), 1)]),
						Y("p", {
							class: I(["min-w-14 rounded-full border-[3px] border-black px-3 text-center text-lg font-black tabular-nums", pe.value > 0 ? "bg-greeny" : pe.value < 0 ? "bg-reddy" : "bg-white"]),
							"aria-label": "Change today"
						}, B(he(pe.value)) + "% ", 3)
					]),
					y.value && u.value === "open" ? na((q(), J("p", {
						key: y.value.key,
						class: I(["mx-2 rounded-xl border-[3px] border-black px-2 py-0.5 text-center text-sm leading-tight font-black", y.value.up ? "bg-greeny" : "bg-reddy"]),
						"aria-live": "polite"
					}, [Z(B(y.value.text) + "! ", 1)], 2)), [[G(ym), y.value.key]]) : Q("", !0)
				])) : Q("", !0),
				v.value ? (q(), J("p", {
					key: v.value.key,
					class: I(["pointer-events-none absolute inset-x-0 z-30 text-center", u.value === "closed" ? "top-1/2" : "top-[42%]"]),
					"aria-live": "polite"
				}, [na((q(), J("span", v2, [Z(B(v.value.text), 1)])), [[G(ym), v.value.key]])], 2)) : Q("", !0),
				u.value === "open" ? na((q(), J("p", {
					key: 2,
					class: I(["pointer-events-none absolute bottom-2 left-2 rounded-full border-[3px] border-black px-3 text-sm font-black tabular-nums", d.value ? "bg-reddy" : "bg-white"])
				}, [Z(B(d.value ? `Rush hour! ${f.value}` : `Closes in ${f.value}`), 1)], 2)), [[G(ym), d.value ? f.value : 0]]) : Q("", !0),
				X(bm, {
					ref_key: "confetti",
					ref: C
				}, null, 512),
				u.value === "closed" && o.value ? (q(), J("div", y2, [Y("div", b2, [t[5] ||= Y("h2", { class: "font-tusker-7600 text-2xl uppercase" }, "Closing bell!", -1), Y("ol", x2, [(q(!0), J(K, null, es(_e.value, (e) => (q(), J("li", {
					key: e.name,
					class: I(["flex justify-between rounded-lg border-2 border-black px-2 text-sm font-black", e.mine ? "bg-yellowy" : "bg-white"])
				}, [Y("span", S2, B(e.place) + ". " + B(e.name), 1), Y("span", { class: I(["tabular-nums", e.profit > 0 ? "text-emerald-700" : "text-red-700"]) }, B(he(e.profit)), 3)], 2))), 128)), _e.value.length ? Q("", !0) : (q(), J("li", C2, "Nobody traded today."))])])])) : Q("", !0)
			], 512),
			Y("div", w2, [X(Sm, { text: b.value }, null, 8, ["text"]), L.value && u.value === "open" ? (q(), J("button", {
				key: 0,
				type: "button",
				class: I(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon active:translate-y-0.5", fe.value > L.value.amount ? "bg-greeny" : "bg-reddy"]),
				disabled: p.value || m.value,
				onPointerdown: Sp(we, ["prevent"]),
				"data-key": "Space",
				onClick: we
			}, [
				Y("span", E2, B(p.value ? "Closing…" : L.value.side === "up" ? "Sell for" : "Close short for") + " " + B(fe.value), 1),
				Y("span", e4, B(R.value), 1),
				Y("span", t4, B(he(fe.value - L.value.amount)) + " on " + B(L.value.amount) + B(L.value.target ? ` · Auto +${L.value.target}%` : ""), 1)
			], 42, T2)) : o.value ? (q(), J(K, { key: 1 }, [
				u.value === "closed" ? (q(), J("p", n4, "Opens in " + B(f.value) + ". Get in early?", 1)) : (q(), J("p", r4, " Up or down? Getting out costs " + B(G(wy) * 100) + "%. Shorts end by themselves if the price climbs " + B(Math.round((G(Ty) - 1) * 100)) + "%. ", 1)),
				X(hm, {
					modelValue: s.value,
					"onUpdate:modelValue": t[0] ||= (e) => s.value = e,
					auto: c.value,
					"onUpdate:auto": [t[1] ||= (e) => c.value = e, t[2] ||= (e) => i("feel", "light")],
					bets: G(Sy),
					disabled: p.value,
					autos: G(Ey),
					"auto-text": (e) => `+${e}%`,
					"auto-label": "Close by itself at"
				}, null, 8, [
					"modelValue",
					"auto",
					"bets",
					"disabled",
					"autos",
					"auto-text"
				]),
				Y("div", i4, [(q(), J(K, null, es([{
					side: "up",
					name: "Buy",
					hint: "Wins if it goes up",
					color: "bg-greeny"
				}, {
					side: "down",
					name: "Short",
					hint: "Wins if it goes down",
					color: "bg-reddy"
				}], (e) => Y("button", {
					key: e.side,
					type: "button",
					class: I(["rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", [e.color, _.value && _.value !== e.side && "opacity-40"]]),
					"aria-pressed": _.value === e.side,
					disabled: u.value === "open" && (p.value || m.value),
					"data-key": e.side === "up" ? "ArrowUp" : "ArrowDown",
					onClick: (t) => u.value === "open" ? Ce(e.side) : function(e) {
						E.unlock(), _.value = _.value === e ? void 0 : e, E.tone(330, _.value ? 620 : 220, .1), i("feel", "light");
					}(e.side)
				}, [Y("span", o4, B(e.name) + " " + B(e.side === "up" ? "▲" : "▼"), 1), Y("span", s4, B(_.value === e.side ? `In for ${s.value}! Tap to cancel` : e.hint), 1)], 10, a4)), 64))])
			], 64)) : b.value ? Q("", !0) : (q(), J("p", c4, "Loading…"))])
		]));
	}
}), u4 = {
	id: "split-the-g",
	title: "Split the G",
	route: "/split-the-g"
}, d4 = 88.7, f4 = 1e3, p4 = 84, m4 = 7e3, h4 = 180, g4 = 500, _4 = (e, t, n) => {
	let r = Math.max(0, Math.min(1, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, v4 = [
	{
		name: "Tulip",
		base: 2.7,
		belly: [
			1.35,
			.04,
			.8
		],
		neck: [
			-.2,
			.8,
			1
		]
	},
	{
		name: "Nonic",
		base: 2.75,
		cone: .95,
		ring: [
			.42,
			.8,
			.075
		]
	},
	{
		name: "Weizen",
		base: 3,
		belly: [
			1.35,
			.25,
			.8
		],
		neck: [
			-.4,
			.8,
			1
		],
		ring: [
			-.7,
			.22,
			.2
		]
	},
	{
		name: "Shaker",
		base: 2.95,
		cone: 1.35
	},
	{
		name: "Craft",
		base: 2.4,
		belly: [
			1.75,
			.28,
			.62
		],
		neck: [
			-.75,
			.68,
			1
		]
	},
	{
		name: "Stein",
		base: 3.5
	},
	{
		name: "Pilsner",
		base: 2.1,
		cone: 2.4
	},
	{
		name: "Becher",
		base: 2.7,
		belly: [
			1.15,
			0,
			.7
		],
		neck: [
			-.6,
			.7,
			1
		]
	}
], y4 = 577, b4 = 75, x4 = 15 / b4, S4 = (e) => Math.max(.03, Math.tan(e * Math.PI / 180)), C4 = v4.map(function({ name: e, base: t, cone: n = 0, belly: r = [
	0,
	0,
	1
], neck: i = [
	0,
	0,
	1
], ring: a = [
	0,
	0,
	1
] }) {
	let o = (e) => t + n * e + r[0] * _4(r[1], r[2], e) + i[0] * _4(i[1], i[2], e) + a[0] * Math.exp(-(((e - a[1]) / a[2]) ** 2)), s = Array.from({ length: b4 }, (e, t) => (t + .5) / b4), c = Math.sqrt(y4 / s.reduce((e, t) => e + Math.PI * o(t) ** 2 * x4, 0)), l = (e) => c * o(Math.max(0, Math.min(1, e / 15))), u = s.map((e) => c * o(e)), d = u.reduce((e, t) => [...e, e.at(-1) + Math.PI * t * t * x4], [0]), f = l(15);
	return {
		name: e,
		radiusAt: l,
		lip: f,
		widest: Math.max(...u, f),
		numbers: [
			c * t,
			c * n,
			c * r[0],
			r[1],
			r[2],
			c * i[0],
			i[1],
			i[2],
			c * a[0],
			a[1],
			a[2],
			f
		],
		volumeOf(e) {
			let t = Math.max(0, Math.min(b4, e / 100 * b4)), n = Math.min(74, Math.floor(t));
			return d[n] + (d[n + 1] - d[n]) * (t - n);
		},
		levelOf(e) {
			let t = 0;
			for (; t < 74 && d[t + 1] < e;) t++;
			return 100 * (t + (e - d[t]) / (d[t + 1] - d[t])) / b4;
		},
		surfaceOf(e, t, n = 7.5) {
			let r = S4(t), i = n;
			for (let t = 0; t < 12; t++) {
				let t = 0, n = 0;
				for (let e = 0; e < b4; e++) {
					let a = u[e], o = ((e + .5) * x4 - i) / r;
					if (o >= a) continue;
					if (o <= -a) {
						t += Math.PI * a * a * x4;
						continue;
					}
					let s = Math.sqrt(a * a - o * o);
					t += (a * a * Math.acos(o / a) - o * s) * x4, n += 2 * s / r * x4;
				}
				let a = Math.max(-2, Math.min(2, (e - t) / Math.max(4, n)));
				if (i += a, Math.abs(a) < 1e-4) break;
			}
			return i;
		},
		headOf: (e, t) => 10 * (e + f * S4(t) - 15) * Math.cos(t * Math.PI / 180)
	};
}), w4 = (e = 0) => C4[(e % C4.length + C4.length) % C4.length];
function T4(e, t = 0) {
	let n = e >>> 0, r = () => {
		n = n + 0x6d2b79f5 >>> 0;
		let e = n;
		return e = Math.imul(e ^ e >>> 15, e | 1), (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 2 ** 32;
	};
	return {
		shape: w4(t),
		grip: .82 + r() * .4,
		thirst: .85 + r() * .35,
		rhythm: 6.3 + r() * 2.1,
		phase: r() * Math.PI * 2,
		sway: .3 + r() * .5,
		swayRhythm: 2 + r() * 2
	};
}
var E4 = (e) => ({
	ticks: 0,
	beer: e.volumeOf(d4),
	level: d4,
	middle: d4 / 100 * 15,
	foam: 15 * (1 - d4 / 100),
	angle: 0,
	flow: 0,
	drank: 0,
	shirt: 0,
	breath: 0,
	dry: 0,
	over: !1
}), e3 = (e, t) => Math.min(p4, t / f4 * 80 * e.grip);
function t3(e, t, n) {
	if (t.over) return;
	let { shape: r } = e, i = .02, a = ++t.ticks * i;
	t.letGo === void 0 ? n === 0 && t.drank > 0 && (t.letGo = 0) : t.letGo += 20, t.letGo === void 0 ? t.angle += (e3(e, n) - t.angle) * (1 - Math.exp(-.125)) : t.letGo > h4 && (t.angle *= Math.exp(-.02 / .3));
	let o = t.drank > 0 ? e.sway * Math.sin(e.swayRhythm * a + e.phase) : 0, s = Math.max(0, t.angle + o);
	t.middle = r.surfaceOf(t.beer, s, t.middle);
	let c = r.headOf(t.middle, s), l = c > 0 ? 1.8 * c ** 1.5 * e.thirst * (.75 + .25 * Math.sin(e.rhythm * a)) : 0;
	t.flow = Math.min(t.beer / i, l), t.beer -= t.flow * i, t.drank += t.flow * i, t.level = r.levelOf(t.beer), t.foam = Math.max(.5, t.foam - t.flow * i * .003), t.shirt += Math.max(0, t.flow - 60) * i, t.drank > 0 && (t.breath += 20, t.dry = t.flow > 0 ? 0 : t.dry + 20, t.breath >= 7e3 || t.dry >= g4 || t.shirt >= 25) && (t.letGo ??= 0), t.over = t.letGo !== void 0 && t.letGo > h4 && t.flow === 0;
}
// new-games/split-the-g/pov.ts
var n3 = 360, r3 = 470, i3 = 310, a3 = 100 / 15, o3 = 9, s3 = "#f3b98a", c3 = "#fff1cf", l3 = "#21100a", u3 = (e, t, n) => e + (t - e) * n, d3 = (e) => {
	let t = Math.sin(e * 127.1) * 43758.5453;
	return t - Math.floor(t);
}, f3 = (() => {
	let e = 100 / 330, t = [[19, 23]], n = (e, n, r, i) => {
		for (let a = 0; a <= 10; a++) {
			let o = a / 10, s = 1 - o;
			t.push([0, 1].map((t) => s ** 3 * e[t] + 3 * s * s * o * n[t] + 3 * s * o * o * r[t] + o ** 3 * i[t]));
		}
	};
	return n([19, 27], [19, 52], [-19, 52], [-19, 27]), n([-19, -27], [-19, -52], [19, -52], [19, -27]), t.push([19, -7.5], [-1, -7.5]), t.map(([t, n]) => [t * e, n * e]);
})();
function p3(e) {
	let t = [...e].sort((e, t) => e[0] - t[0] || e[1] - t[1]), n = (e) => {
		let t = [];
		for (let n of e) {
			for (; t.length > 1;) {
				let [e, r] = [t.at(-2), t.at(-1)];
				if ((r[0] - e[0]) * (n[1] - e[1]) - (r[1] - e[1]) * (n[0] - e[0]) > 0) break;
				t.pop();
			}
			t.push(n);
		}
		return t.slice(0, -1);
	};
	return [...n(t), ...n(t.reverse())];
}
function m3(e, t) {
	e.beginPath();
	for (let [n, r] of t) e.lineTo(n, r);
	e.closePath();
}
function h3(e, t, n, r, i, a) {
	let o = e.createLinearGradient(0, 0, 0, n);
	o.addColorStop(0, "#3a1430"), o.addColorStop(.55, "#7a3022"), o.addColorStop(1, "#3b1a12"), e.fillStyle = o, e.fillRect(0, 0, t, n);
	let s = n * .42 + i * 90 * r, c = Math.ceil(t / r / 62) + 2;
	for (let [n, i] of [-120, -40].entries()) {
		e.fillStyle = "#00000038", e.fillRect(0, s + i * r, t, 9 * r);
		for (let t = 0; t < c * 2; t++) {
			let a = d3(t + n * 50), o = (t * 31 + a * 8) * r, c = (30 + a * 22) * r;
			e.fillStyle = [
				"#5fd0b430",
				"#ffc23338",
				"#ff616130",
				"#70acfe30"
			][Math.floor(a * 4)], e.beginPath(), e.roundRect(o, s + i * r - c, 17 * r, c, 5 * r), e.roundRect(o + 5 * r, s + i * r - c - 13 * r, 7 * r, 16 * r, 2 * r), e.fill();
		}
	}
	for (let t = 0; t < c * 3; t++) {
		let n = d3(t + 200), i = t * 27 * r + n * 20 * r, o = s + (-200 + d3(t + 300) * 190) * r, c = (9 + n * 17) * r;
		e.globalAlpha = .16 + .1 * Math.sin(a / 900 + t * 2), e.fillStyle = [
			"#ffe927",
			"#ffc233",
			"#ff9cdd",
			"#ffa24b"
		][t % 4];
		for (let t of [1, .72]) e.beginPath(), e.arc(i, o, c * t, 0, Math.PI * 2), e.fill();
	}
	e.globalAlpha = 1, e.fillStyle = "#5c2c17", e.fillRect(0, s + 90 * r, t, n * 2), e.fillStyle = "#ffffff18", e.fillRect(0, s + 90 * r, t, 7 * r);
}
function g3(e, t) {
	let n = (e) => t.shape.radiusAt(e / a3) * a3, r = t.shape.lip * a3, { width: i, height: a, level: o, middle: s, raise: c, time: l } = t, u = Math.min(i / n3, a / r3), d = t.angle * Math.PI / 180, [f, p, m] = [
		Math.cos(d),
		Math.sin(d),
		Math.tan(d)
	], h = t.calm ? 0 : t.dizzy ** 2, g = u3(.4, .42 - .12 * Math.min(1, t.angle / 60), c), [_, v] = [Math.cos(g), Math.sin(g)], y = u3(-12, -44, c) + (t.calm ? 0 : Math.sin(l / 900) * u3(1.2, .3, c)), b = u3(112, 30, c), x = (e, t) => Math.max(6, t * _ - e * v), S = (e, t, o = 0) => {
		let s = n(t) + o, c = s * Math.cos(e) - r, l = y + (t - 100) * f - c * p, d = b - (t - 100) * p - c * f, m = i3 * u / x(l, d);
		return [i / 2 + s * Math.sin(e) * m, a / 2 - (l * _ + d * v) * m];
	}, C = (e, t) => {
		let i = n(t) * Math.cos(e) - r;
		return i3 * u / x(y + (t - 100) * f - i * p, b - (t - 100) * p - i * f);
	}, w = Array.from({ length: 48 }, (e, t) => t / 48 * Math.PI * 2), T = (e, t) => {
		let r = t;
		for (let i = 0; i < 5; i++) r = Math.max(0, Math.min(100, t + n(r) * Math.cos(e) * m));
		return r;
	}, E = (e, t = 0) => w.map((n) => S(n, e(n), t)), D = E(() => 100), O = E(() => 0), k = Math.min(o3, o * .6) * u3(1, .3, c);
	e.save(), h && (e.translate(i / 2, a / 2), e.rotate(Math.sin(l / 420) * .035 * h), e.scale(1 + .06 * h, 1 + .06 * h), e.translate(-i / 2, -a / 2)), h3(e, i, a, u, u3(0, -.2, c) + c * Math.min(1, t.angle / 60), l), e.lineJoin = e.lineCap = "round";
	let A = (t, n, r) => {
		for (let [i, a] of [[n + 8 * u, "#000"], [n, r]]) {
			e.strokeStyle = a, e.lineWidth = i, e.beginPath();
			for (let [n, r] of t) e.lineTo(n, r);
			e.stroke();
		}
	}, j = S(Math.PI / 2, 36, 6);
	A([[i / 2 + 215 * u, a + 60 * u], [j[0] + 14 * u, j[1] + 12 * u]], C(Math.PI / 2, 36) * 24, s3);
	for (let e of [
		22,
		32,
		42,
		52
	]) A([
		1.5,
		1.9,
		2.3,
		2.7,
		3.05 + e % 4 * .08
	].map((t) => S(t, e, 4)), C(2.4, e) * 8.5, s3);
	let ee = p3([...D, ...O]);
	m3(e, ee), e.fillStyle = "#dcebff66", e.fill();
	let te = (t) => {
		let r = ([e, r]) => {
			let i = e / n(62);
			return S(t > 0 ? i : Math.PI - i, 62 + r);
		};
		for (let [t, n, i] of [[
			8.2,
			"#000",
			1.8
		], [
			4.5,
			"#ffc233",
			0
		]]) {
			e.fillStyle = e.strokeStyle = n, e.lineWidth = 1;
			for (let n = 1; n < f3.length; n++) {
				let [a, o] = [f3[n - 1], f3[n]], s = Math.hypot(o[0] - a[0], o[1] - a[1]) || 1, [c, l] = [(o[0] - a[0]) / s, (o[1] - a[1]) / s], u = n === 1 ? i : .5, d = n === f3.length - 1 ? i : n === f3.length - 2 ? t / 2 : .5, f = t / 2;
				m3(e, [
					r([a[0] - c * u - l * f, a[1] - l * u + c * f]),
					r([o[0] + c * d - l * f, o[1] + l * d + c * f]),
					r([o[0] + c * d + l * f, o[1] + l * d - c * f]),
					r([a[0] - c * u + l * f, a[1] - l * u - c * f])
				]), e.fill(), e.stroke();
			}
		}
	}, M = b * f + y * p > 0;
	M || te(-1), e.fillStyle = c3;
	for (let t = 0; t < 46; t++) {
		let n = Math.PI + (d3(t) - .5) * 2.6, r = 98 - d3(t + 70) * 66, i = r - T(n, s + k);
		if (i < 0) continue;
		let a = (1.6 + d3(t + 140) * 3.4) * Math.max(.45, 1 - i / 130), [o, l] = S(n, r - Math.min(5, i * .12)), u = C(n, r);
		e.globalAlpha = .88, e.beginPath(), e.ellipse(o, l, a * u, a * u * u3(1, .7, c), 0, 0, Math.PI * 2), e.fill();
	}
	e.globalAlpha = 1;
	let N = E((e) => T(e, s + k));
	if (o > 0) {
		m3(e, p3([...E((e) => T(e, s)), ...O])), e.fillStyle = l3, e.fill(), m3(e, p3([...E((e) => T(e, s)), ...N])), e.fillStyle = c3, e.fill(), m3(e, N), e.fillStyle = "#ffe9b8", e.fill(), e.save(), e.clip();
		let n = C(Math.PI / 2, o);
		for (let t = 0; t < 30; t++) {
			let r = d3(t + 400) * Math.PI * 2, i = Math.sqrt(d3(t + 500)), [a, o] = [S(r, T(r, s + k)), S(r + Math.PI, T(r + Math.PI, s + k))], c = .5 - i / 2;
			e.fillStyle = t % 3 ? "#fff8e4" : "#e9c98f", e.beginPath(), e.ellipse(u3(a[0], o[0], c), u3(a[1], o[1], c), (1 + d3(t) * 2) * n, (.4 + d3(t) * .8) * n, 0, 0, Math.PI * 2), e.fill();
		}
		if (t.flow > 0) {
			let n = S(0, 100);
			e.fillStyle = l3, e.beginPath(), e.ellipse(n[0], n[1], (26 + 40 * t.flow + Math.sin(l / 60) * 3) * u, (16 + 62 * t.flow) * u, 0, 0, Math.PI * 2), e.fill();
		}
		e.restore();
	}
	if (M) {
		te(1), A([
			1.5,
			1.15,
			.8,
			.5
		].map((e) => S(e, 40 + (1.5 - e) * 8, 4)), C(.6, 45) * 9.5, s3), e.strokeStyle = "#ffffff70", e.lineWidth = 5 * u, e.beginPath();
		for (let t of [
			90,
			70,
			50
		]) e.lineTo(...S(-.95, t));
		e.stroke();
	}
	e.strokeStyle = "#000", e.lineWidth = 4 * u, m3(e, ee), e.stroke();
	for (let [t, n] of [[u3(8, 13, c), "#000"], [u3(3, 6, c), "#eef6ff"]]) e.strokeStyle = n, e.lineWidth = t * u, m3(e, D), e.stroke();
	if (t.spill > 0) for (let n of [-1, 1]) {
		let r = S(n * .55, 100), i = (7 + 16 * t.spill) * u;
		e.fillStyle = l3, e.beginPath(), e.moveTo(r[0] - i / 2, r[1]), e.quadraticCurveTo(r[0] + n * 14 * u, (r[1] + a) / 2 + Math.sin(l / 50) * 4, r[0] + n * 20 * u - i, a + 20), e.lineTo(r[0] + n * 20 * u + i, a + 20), e.quadraticCurveTo(r[0] + n * 22 * u, (r[1] + a) / 2, r[0] + i / 2, r[1]), e.fill();
	}
	e.restore();
	let ne = .25 * c + .65 * t.dizzy ** 2, P = e.createRadialGradient(i / 2, a / 2, Math.min(i, a) * u3(.5, .22, t.dizzy), i / 2, a / 2, Math.hypot(i, a) * .56);
	P.addColorStop(0, "#0000"), P.addColorStop(1, `rgba(0,0,0,${ne})`), e.fillStyle = P, e.fillRect(0, 0, i, a);
}
var _3 = 440, v3 = 180, y3 = (e) => _3 - e / 100 * 330, b3 = y3(62);
function x3(e, t) {
	let n = Array.from({ length: 41 }, (e, n) => [t.radiusAt(n / 40 * 15) * 330 / 15, y3(n * 2.5)]);
	e.beginPath();
	for (let [t, r] of n) e.lineTo(v3 - t, r);
	for (let [t, r] of n.reverse()) e.lineTo(v3 + t, r);
	e.closePath();
}
function S3(e, t, n) {
	let [r, i] = [22, 432], a = (e) => b3 + (y3(e.level) - b3) * n, o = (e) => Math.max(r, Math.min(i, e)), s = [...t].sort((e, t) => t.level - e.level);
	e.lineJoin = e.lineCap = "round", e.textAlign = "center", e.textBaseline = "middle";
	for (let t of [-1, 1]) {
		let c = s.filter((e, n) => n % 2 == (t < 0 ? 0 : 1)), l = c.map((e) => o(a(e)));
		for (let e = 1; e < l.length; e++) l[e] = Math.max(l[e], l[e - 1] + 25);
		let u = c.reduce((e, t, n) => e + l[n] - o(a(t)), 0) / (c.length || 1), d = Math.min(Math.max(u, (l.at(-1) ?? 0) - i), (l[0] ?? 0) - r);
		c.forEach((r, i) => {
			let s = l[i] - d, c = a(r), u = o(c), f = r.mine ? "#ffe927" : r.place === 1 ? "#5fd0b4" : "#fff", p = r.name.length > 9 ? `${r.name.slice(0, 8)}…` : r.name, m = `${[
				"🥇 ",
				"🥈 ",
				"🥉 "
			][r.place - 1] ?? ""}${p}${c < u ? " ↑" : c > u ? " ↓" : ""}`;
			e.globalAlpha = r.dim ? .3 : 1, e.font = "900 14px -apple-system, system-ui, sans-serif";
			let h = e.measureText(m).width + 14, g = t < 0 ? 5 : 355 - h, _ = t < 0 ? g + h : g;
			if (c === u) for (let [r, i] of [[6, "#000"], [2.5, f]]) e.strokeStyle = i, e.lineWidth = r, e.beginPath(), e.moveTo(_, s), e.lineTo(_ - t * 12, u), e.lineTo(v3 + t * 34 * n, u), e.stroke();
			e.fillStyle = f, e.strokeStyle = "#000", e.lineWidth = 3, e.beginPath(), e.roundRect(g, s - 11, h, 22, 8), e.fill(), e.stroke(), e.fillStyle = "#000", e.fillText(m, g + h / 2, s + 1);
		});
	}
	e.globalAlpha = 1;
}
function C3(e, t) {
	let { level: n, stir: r, reveal: i, time: a } = t, o = y3(n), s = Math.min(30, n * .6), c = (e) => o + Math.sin(e / 13 + a / 70) * 2.6 * r + Math.sin(e / 29 - a / 110) * 2 * r, l = () => {
		e.beginPath();
		for (let t = 60; t <= 300; t += 6) e.lineTo(t, c(t));
	};
	if (e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.fillStyle = "#c98a4b", e.fillRect(-3600, _3, 7560, 470), e.lineWidth = 5, e.beginPath(), e.moveTo(-3600, _3), e.lineTo(3960, _3), e.stroke(), x3(e, t.shape), e.fillStyle = "#ffffffb0", e.fill(), e.save(), e.clip(), n > 0) {
		e.fillStyle = "#fff1cf", e.fillRect(0, o - s, 360, s + 6), e.fillStyle = "#21100a", l(), e.lineTo(300, _3), e.lineTo(60, _3), e.fill(), e.fillStyle = "#b98a5a";
		for (let t = 0; t < 26; t++) {
			let n = _3 - (t * 47 + a * (.02 + t % 5 * .006)) % 330;
			n < o + 5 || (e.beginPath(), e.arc(95 + t * 61 % 170, n, 1 + t % 3 * .6, 0, Math.PI * 2), e.fill());
		}
	}
	e.restore();
	let u = b3, d = u + 7.5;
	e.save(), e.lineCap = "butt", e.lineJoin = "miter";
	for (let [t, n, r] of [[
		27,
		"#000",
		6
	], [
		15,
		"#ffc233",
		0
	]]) e.strokeStyle = n, e.lineWidth = t, e.beginPath(), e.moveTo(199, u - 23 + r), e.lineTo(199, u - 27), e.bezierCurveTo(199, u - 52, 161, u - 52, 161, u - 27), e.lineTo(161, u + 27), e.bezierCurveTo(161, u + 52, 199, u + 52, 199, u + 27), e.lineTo(199, d), e.lineTo(179 - r, d), e.stroke();
	e.restore(), n > 0 && (e.save(), x3(e, t.shape), e.clip(), e.strokeStyle = "#fff1cf", e.lineWidth = 3, l(), e.stroke(), e.restore()), e.strokeStyle = "#ffffffa0", e.lineWidth = 7, e.beginPath(), e.moveTo(98, 138), e.quadraticCurveTo(96, 220, 114, 285), e.stroke(), e.strokeStyle = "#000", e.lineWidth = 5, x3(e, t.shape), e.stroke(), i && w3(e);
}
function w3(e) {
	e.strokeStyle = "#ff6161", e.lineWidth = 2, e.setLineDash([7, 6]), e.beginPath(), e.moveTo(55, b3), e.lineTo(305, b3), e.stroke(), e.setLineDash([]);
}
// new-games/split-the-g/view.ts
var T3 = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}", E3 = "\nprecision highp float;\nuniform vec2 size;\nuniform vec3 eye, right, up, ahead;\nuniform vec4 lens; // zoom, spread, cm per pixel, y of the middle\nuniform vec4 beer; // middle, lean, foam, cos\nuniform vec4 mood; // flow, lace, stir, dizzy\nuniform vec3 world; // sin, cos, seconds\nuniform float spin, hand, drift, near;\n/* Seen from outside, thick glass bends the light so the beer seems to fill it to its edge. From inside, it's where it is. */\nfloat swell;\nuniform vec4 bones[19];\nuniform sampler2D pub, label;\n\nfloat hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }\nfloat noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);\n  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }\nfloat cloud(vec2 p){ return noise(p)*.5+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.2; }\n/* Around the glass. The front and the back are alike, so it has no seam. */\nfloat turnOf(vec3 p){ return abs(atan(p.z,-p.x)); }\n/* The line of the glass: see \"Line\" in sim.ts. */\nuniform vec4 line[3]; uniform float widest;\nfloat inside(float y){ float t=clamp(y/15.,0.,1.),k=(t-line[2].y)/line[2].z;\n  return line[0].x+line[0].y*t+line[0].z*smoothstep(line[0].w,line[1].x,t)+line[1].y*smoothstep(line[1].z,line[1].w,t)+line[2].x*exp(-k*k); }\nvec3 toWorld(vec3 d){ return vec3(d.x,d.y*world.y-d.z*world.x,-d.y*world.x-d.z*world.y); }\nvec3 room(vec3 d){ vec3 w=normalize(toWorld(d)); return pow(texture2D(pub,vec2(atan(w.x,w.z)/6.28318+.5,asin(clamp(w.y,-1.,1.))/3.14159+.5)).rgb,vec3(2.2)); }\n\nfloat shell(vec3 p){ float r=length(p.xz); float foot=inside(p.y)+.2-.25*smoothstep(-.6,-1.1,p.y);\n  return max((r-foot)*.94,max(-1.1-p.y,p.y-15.)); }\nfloat above(vec3 p){ return p.y-(beer.x+p.z*beer.y); }\nfloat drink(vec3 p){ return max(max((length(p.xz)-inside(p.y)-swell)*.94,(above(p)-beer.z)*beer.w),-p.y); }\n\nfloat bone(vec3 p,vec4 a,vec4 b){ vec3 ab=b.xyz-a.xyz; float t=clamp(dot(p-a.xyz,ab)/dot(ab,ab),0.,1.); return length(p-a.xyz-ab*t)-mix(a.w,b.w,t); }\nfloat melt(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }\nfloat finger(vec3 p,vec4 a,vec4 b,vec4 c){ return melt(bone(p,a,b),bone(p,b,c),.18); }\nvec2 four(vec3 p){ // the closest finger, and the next one\n  float a=finger(p,bones[0],bones[1],bones[2]),b=finger(p,bones[3],bones[4],bones[5]),c=finger(p,bones[6],bones[7],bones[8]),d=finger(p,bones[9],bones[10],bones[11]);\n  float lo=min(a,b),hi=max(a,b),lo2=min(c,d),hi2=max(c,d);\n  return vec2(min(lo,lo2),min(max(lo,lo2),min(hi,hi2))); }\nfloat fingers(vec3 p){\n  float palm=melt(bone(p,bones[15],bones[16]),bone(p,bones[17],bones[18]),1.1);\n  float thumb=melt(bone(p,bones[12],bones[13]),bone(p,bones[13],bones[14]),.25);\n  return melt(melt(four(p).x,palm,.45),thumb,.5); }\nvec3 slopeOf(vec3 p){ vec2 e=vec2(.03,0.); float d=fingers(p);\n  return normalize(vec3(fingers(p+e.xyy)-d,fingers(p+e.yxy)-d,fingers(p+e.yyx)-d)); }\n\nconst vec3 LAMP=vec3(-.45,.75,.5);\n\nvec3 skin(vec3 p,vec3 d){\n  vec3 n=slopeOf(p); vec3 l=normalize(LAMP);\n  float lit=max(0.,dot(n,l)*.6+.4); lit*=lit;\n  float along=dot(p-bones[17].xyz,normalize(bones[18].xyz-bones[17].xyz));\n  float weave=.75+.25*noise(vec2(along*7.,p.y*2.+p.z*7.));\n  float shade=.55+.45*smoothstep(.0,1.4,length(p.xz)-inside(p.y)-.3);\n  if(along>3.2) return vec3(.018,.05,.04)*(.55+.6*weave)*(lit*2.2+.25)*smoothstep(3.2,3.5,along);\n  vec2 two=four(p); shade*=mix(.32,1.,smoothstep(.0,.42,two.y-two.x+max(0.,two.x)*2.));\n  vec3 c=vec3(.62,.33,.21)*(.9+.2*cloud(p.xy*2.+p.z));\n  // Knuckles are redder, with small creases\n  for(int i=0;i<4;i++){ float k=length(p-(i==0?bones[1]:i==1?bones[4]:i==2?bones[7]:bones[10]).xyz); c=mix(c,vec3(.66,.25,.17),.3*smoothstep(1.3,.6,k)); }\n  c=mix(c,vec3(.62,.24,.17),.35*smoothstep(.8,.0,min(length(p-bones[14].xyz),length(p-bones[13].xyz))-.6));\n  // Thumb nail\n  vec3 q=p-bones[14].xyz; vec3 along2=normalize(bones[14].xyz-bones[13].xyz); vec3 out2=normalize(vec3(bones[14].x,0.,bones[14].z));\n  vec3 side=cross(along2,out2); float nail=length(vec2(dot(q,along2)-.18,dot(q,side)*1.25))-.42;\n  float isNail=smoothstep(.04,-.02,nail)*step(.2,dot(q,out2));\n  c=mix(c,vec3(.78,.5,.4),isNail);\n  vec3 h=normalize(l-d);\n  vec3 col=c*(lit*1.55+.16)*shade+vec3(.35,.08,.03)*pow(1.-max(0.,dot(n,-d)),3.)*.35;\n  return col+vec3(1.,.85,.7)*pow(max(0.,dot(n,h)),mix(22.,90.,isNail))*mix(.07,.35,isNail);\n}\n\n/** Small round bubbles: how far to the middle of the closest one. */\nfloat bubble(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 o=vec2(float(x),float(y)); vec2 c=o+vec2(hash(i+o),hash(i+o+31.))-f; d=min(d,dot(c,c)); } return sqrt(d); }\nvec3 head(vec3 p,bool top){\n  vec2 q=top?p.xz-vec2(0.,drift):vec2(turnOf(p)*3.8,p.y);\n  float fine=noise(q*17.)*.5+noise(q*34.)*.5, soft=cloud(q*1.3);\n  vec3 c=mix(vec3(.86,.66,.4),vec3(1.,.86,.62),soft*.6+.4);\n  c*=.93+.1*fine;\n  float size=noise(q*1.7+9.);\n  float big=bubble(q*4.5),tiny=bubble(q*15.);\n  float rare=step(.86,hash(floor(q*1.9)));\n  c*=1.-.11*smoothstep(.42,.05,tiny)*(.4+size);\n  c*=1.-.2*smoothstep(.2,.1,big)*smoothstep(.55,.8,size)+.1*smoothstep(.1,.04,big)*rare;\n  return c;\n}\n\nvec3 stout(vec3 p,vec3 n,vec3 d,float h){\n  float edge=pow(1.-abs(dot(n,d)),3.);\n  vec3 c=vec3(.0065,.0028,.002)+vec3(.16,.022,.006)*edge*.55;\n  // Nitrogen settling: pale waves that sink along the glass\n  float a=turnOf(p);\n  float wave=cloud(vec2(a*9.,p.y*.5+world.z*1.3))*.6+noise(vec2(a*34.,p.y*.9+world.z*2.4))*.4;\n  c+=vec3(.11,.055,.024)*mood.z*smoothstep(.3,.85,wave)*(.15+.85*smoothstep(-11.,0.,h));\n  // The line under the head is a little soft, as in a real pint\n  return mix(c,vec3(.2,.1,.045),smoothstep(-.16,0.,h)*.75);\n}\n\n/** Foam left on the glass, in rings and flecks. */\nfloat lace(vec3 p){\n  float h=above(p)-beer.z; if(h<0.||p.y>14.7||p.y<0.) return 0.;\n  float a=turnOf(p);\n  // A ring for each swallow, thin and torn, and a film that runs down\n  float ring=pow(.5+.5*sin((p.y+cloud(vec2(a*2.5,1.))*.9)*4.4),6.);\n  float torn=smoothstep(.38,.62,cloud(vec2(a*8.,p.y*3.)));\n  float fleck=smoothstep(.7,.82,noise(vec2(a*30.,p.y*9.)))*.5;\n  float film=.03+.06*noise(vec2(a*22.,p.y*.8));\n  return clamp(ring*torn*.8+fleck*torn+film,0.,.9)*mood.y*mix(1.,.3,smoothstep(0.,7.,h))+.75*mood.y*smoothstep(.3,0.,h+.12*noise(vec2(a*14.,3.)));\n}\nvec4 print(vec3 p){\n  float a=atan(p.x,p.z)-spin; vec2 uv=vec2((a*4.+1.2)/8.,(p.y-7.1)/5.);\n  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return vec4(0.);\n  return texture2D(label,uv);\n}\n\n/** The bar top, when the glass stands on it. */\nvec3 wood(vec3 p){\n  vec2 q=vec2(p.x*.16,p.y*1.5+cloud(vec2(p.x*.07,p.y*.4))*3.);\n  vec3 c=mix(vec3(.13,.045,.016),vec3(.3,.12,.045),cloud(q*vec2(1.,2.6)));\n  c*=.45+.65*exp((p.y+1.1)*.28);\n  return c*(1.-.7*exp(-abs(p.y+1.1)*1.5)*smoothstep(4.6,2.,abs(p.x)));\n}\n\nvoid main(){\n  vec2 s=gl_FragCoord.xy-size*.5;\n  if(mood.w>0.){ float k=sin(world.z*2.4)*.035*mood.w; s=mat2(cos(k),-sin(k),sin(k),cos(k))*s*(1.-.06*mood.w); }\n  vec3 ro=eye, rd=ahead*lens.x+(right*s.x+up*s.y)*lens.y;\n  vec3 look=rd;\n  bool side=lens.z>0.;\n  if(side){ ro+=right*s.x*lens.z+up*(s.y*lens.z+lens.w); look=ahead*30.+right*s.x*lens.z+up*(s.y*lens.z*.8+3.); }\n  rd=normalize(rd); look=normalize(look);\n\n  // The hand is in front of the glass, or behind it\n  float tHand=1e3;\n  if(hand>.5){ float t=.5; for(int i=0;i<56;i++){ float d=fingers(ro+rd*t); if(d<.012){tHand=t;break;} t+=d*.92; if(t>75.) break; } }\n\n  float tGlass=1e3;\n  { float b=dot(ro.xz,rd.xz),a=dot(rd.xz,rd.xz)+1e-6,c=dot(ro.xz,ro.xz)-widest; float k=b*b-a*c;\n    if(k>0.){ float t=max(0.,(-b-sqrt(k))/a),end=(-b+sqrt(k))/a;\n      for(int i=0;i<60;i++){ float d=shell(ro+rd*t); if(d<.006){tGlass=t;break;} t+=max(d,.004); if(t>end+.5) break; } } }\n\n  swell=.13;\n  vec3 back=room(look);\n  if(side&&ro.y+rd.y*20.<-1.1) back=wood(ro);\n  vec3 col;\n  if(tHand<tGlass) col=skin(ro+rd*tHand,rd);\n  else if(tGlass>999.) { col=back;\n    if(tHand<999.) col=skin(ro+rd*tHand,rd); }\n  else {\n    vec3 p=ro+rd*tGlass; float r=length(p.xz);\n    bool opening=p.y>14.97;\n    float bend=(inside(p.y+.05)-inside(p.y-.05))*10.;\n    vec3 n=normalize(vec3(p.x/r,-bend,p.z/r));\n    bool rim=opening&&r>inside(15.)-.03;\n    float facing=opening?1.:abs(dot(n,rd));\n    swell=opening?0.:.13;\n    vec4 ink=vec4(0.); float cling=0.;\n    if(!opening){ ink=print(p); cling=lace(p); }\n\n    // Through the glass\n    float t=tGlass+.03; bool wet=false; float left=0.;\n    for(int i=0;i<64;i++){ vec3 q=ro+rd*t; float d=drink(q); if(d<.008){wet=true;break;}\n      float e=opening?(inside(q.y)-length(q.xz))*.94:-shell(q); if(e<.004&&i>2) break; t+=max(.02,min(d,max(e,.02)+.02)); }\n    vec3 q=ro+rd*t;\n    if(wet){\n      float h=above(q); bool brim=opening&&t<tGlass+.05; bool top=brim||((h-beer.z)*beer.w>(length(q.xz)-inside(q.y))*.94-.004&&dot(rd,vec3(0.,beer.w,-beer.w*beer.y))<0.);\n      vec3 m=top?normalize(vec3(0.,1.,-beer.y)):normalize(vec3(q.x,0.,q.z));\n      if(!brim) h=top?beer.z:h;\n      if(!top&&h<0.) col=stout(q,m,rd,h);\n      else {\n        float lit=.66+.5*max(0.,dot(m,normalize(LAMP)));\n        float wall=length(q.xz)-inside(q.y);\n        col=head(q,top)*lit;\n        if(top){\n          // It climbs a little against the glass, and lies in its shadow\n          col*=.8+.2*smoothstep(0.,-1.1,wall); col*=mix(.93,1.06,cloud(q.xz*.8-vec2(0.,drift*.8)));\n          // At your lips it gets thin, and the beer shows through\n          float lip=length(vec2(q.x*.55,q.z-line[2].w)); float thin=smoothstep(1.5,.2,lip+(cloud((q.xz-vec2(0.,drift))*3.)-.5)*1.1)*min(1.,mood.x*2.);\n          col=mix(col,vec3(.27,.13,.055),thin*.6); }\n        else col=mix(col,vec3(.45,.27,.13),smoothstep(.12,0.,h)*.6);\n      }\n    } else {\n      vec3 bent=normalize(rd-(opening?vec3(0.):n*.3*pow(1.-facing,2.)));\n      col=side?(q.y<-.0?mix(wood(ro),vec3(.02,.01,.008),.6):room(normalize(look-n*.35*pow(1.-facing,2.)))):room(bent);\n      if(tHand<999.) col=skin(ro+rd*tHand,rd)*.88;\n      col*=vec3(.9,.93,.92);\n      // The far wall, seen from inside\n      vec3 w=vec3(q.x,0.,q.z)/max(.1,length(q.xz));\n      if(q.y>0.){ float film=lace(q); float f=pow(1.-abs(dot(w,rd)),4.);\n        col=mix(col,col*.72+vec3(.05),f*.7);\n        vec4 behind=print(q); col=mix(col,vec3(.12,.1,.08),behind.a*.75);\n        col=mix(col,vec3(.8,.66,.45)*(.6+.25*max(0.,dot(-w,LAMP))),film);\n        col+=room(reflect(rd,-w))*(.03+.4*f); }\n    }\n\n    if(opening&&!rim){ }\n    else if(rim){ float shine=pow(noise(p.xz*.9+4.),2.); float e=abs(r-inside(15.)-.09)/.1; col=col*mix(.75,.4,e)+vec3(.75,.78,.76)*(1.-e)*(.12+shine*.9)+room(reflect(rd,vec3(0.,1.,0.)))*.35; }\n    else {\n      col=mix(col,vec3(.86,.7,.46)*.75,cling);\n      float light=.45+.6*max(0.,dot(n,normalize(LAMP)));\n      col=mix(col,ink.rgb*light,ink.a);\n      float fresnel=.035+.75*pow(1.-facing,4.5);\n      vec3 mirror=room(side?reflect(look,n):reflect(rd,n));\n      col=col*(1.-fresnel*.8)+mirror*fresnel*1.3;\n      // Windows and lamps along the glass\n      float a=atan(n.x,n.z);\n      float strip=smoothstep(.09,.03,abs(a+.95+p.y*.004))*smoothstep(2.,5.,p.y)*smoothstep(14.6,12.5,p.y);\n      float thin=smoothstep(.035,.01,abs(a-1.08))*smoothstep(3.,6.,p.y)*smoothstep(14.,11.,p.y);\n      col+=vec3(1.,.93,.82)*(strip*.2+thin*.16);\n      if(p.y<0.) col=mix(col,vec3(.05,.03,.02)+mirror*.9,.55)+vec3(.25)*smoothstep(.12,.0,abs(p.y+.55))*(1.-facing);\n      col*=1.-.5*smoothstep(.32,.05,facing);\n    }\n  }\n  // Your own face keeps the light off what's right under it\n  col*=1.-near*.55*smoothstep(-.28,-.56,s.y/size.y);\n  vec2 v=(gl_FragCoord.xy-size*.5)/size; float far=dot(v,v);\n  col*=1.-smoothstep(.12,.62,far)*(.45+.5*mood.w);\n  col*=1.-.55*mood.w*smoothstep(.02,.3,far);\n  col=col*1.25/(1.+col*.32);\n  col=pow(max(col,0.),vec3(1./2.2));\n  gl_FragColor=vec4(col+(hash(gl_FragCoord.xy+world.z)-.5)*.018,1.);\n}";
function e6() {
	let e = document.createElement("canvas");
	e.width = 256, e.height = 128;
	let t = e.getContext("2d"), n = 7, r = () => (n = n * 16807 % 0x7fffffff) / 0x7fffffff, i = (e, n, r, i, a) => {
		for (let o of [
			-256,
			0,
			256
		]) {
			let s = t.createRadialGradient(e + o, n, 0, e + o, n, r);
			s.addColorStop(0, i), s.addColorStop(1, "transparent"), t.globalAlpha = a, t.fillStyle = s, t.fillRect(e + o - r, n - r, r * 2, r * 2);
		}
		t.globalAlpha = 1;
	}, a = t.createLinearGradient(0, 0, 0, 128);
	for (let [e, t] of [
		[0, "#0b0605"],
		[.3, "#24120b"],
		[.5, "#4a2614"],
		[.58, "#2a140b"],
		[.62, "#3c1f10"],
		[1, "#120805"]
	]) a.addColorStop(e, t);
	t.fillStyle = a, t.fillRect(0, 0, 256, 128);
	for (let e of [45, 57]) {
		for (let t = 0; t < 256; t += 32) i(t + r() * 14, e - 3, 20, "#ff9a3c", .34);
		for (let n = 0; n < 256; n += 3.4) {
			let i = 5 + r() * 3.5;
			t.globalAlpha = .75, t.fillStyle = [
				"#2c1206",
				"#5b2c0c",
				"#17301c",
				"#6e4312",
				"#1b1a22",
				"#7a5a28"
			][Math.floor(r() * 6)], t.fillRect(n, e - i, 2.3, i), t.fillRect(n + .7, e - i - 2, .9, 2.4);
		}
		t.globalAlpha = 1, t.fillStyle = "#160a05", t.fillRect(0, e, 256, 1.6);
	}
	for (let e = 0; e < 9; e++) i(e * 28 + r() * 10, 70 + r() * 3, 9, "#0a0504", .8);
	t.fillStyle = "#54290f", t.fillRect(0, 76, 256, 3);
	let o = document.createElement("canvas");
	o.width = 1024, o.height = 512;
	let s = o.getContext("2d");
	s.imageSmoothingQuality = "high";
	let c = document.createElement("canvas");
	c.width = 150, c.height = 75, c.getContext("2d").drawImage(e, 0, 0, 150, 75), s.drawImage(c, 0, 0, 1024, 512);
	for (let e = 0; e < 90; e++) {
		let [e, t, n] = [
			r() * 1024,
			110 + r() * 125,
			4 + r() * 12
		], i = [
			"255,190,105",
			"255,160,70",
			"255,222,170",
			"255,120,60"
		][Math.floor(r() * 4)], a = s.createRadialGradient(e, t, 0, e, t, n), o = .14 + r() * .4;
		a.addColorStop(0, `rgba(${i},${o * .8})`), a.addColorStop(.82, `rgba(${i},${o})`), a.addColorStop(1, `rgba(${i},0)`), s.fillStyle = a, s.fillRect(e - n, t - n, n * 2, n * 2);
	}
	return o;
}
function t6() {
	let e = document.createElement("canvas");
	e.width = 1024, e.height = 640;
	let t = e.getContext("2d"), n = e.height - (9.3 - 7.1) * 128, [r, i] = [153.6, n + 96], a = "#c8922f";
	t.fillStyle = t.strokeStyle = a;
	let [o, s] = [192 * .46, 96];
	t.beginPath(), t.ellipse(r, n, o, s, 0, 0, Math.PI * 2), t.ellipse(r + 5, n, o * .56, s * .88, 0, 0, Math.PI * 2, !0), t.fill(), t.globalCompositeOperation = "destination-out", t.fillRect(r + o * .2, n - s * .52, o, s * .52 - 6), t.globalCompositeOperation = "source-over", t.fillRect(r + o * .74, n - s * .92, o * .16, s * .5), t.fillRect(r + o * .08, n - 6, o * 1.12, 12), t.fillRect(r + o * .5, n, o * .42, s * .86), t.textBaseline = "alphabetic";
	let c = 192 * 1.4;
	t.font = `700 ${c}px Georgia, "Times New Roman", serif`;
	let l = t.measureText("N").actualBoundingBoxAscent || c * .7;
	c *= 172.8 / l, t.font = `700 ${c}px Georgia, "Times New Roman", serif`;
	let u = "OONNESS", d = 1024 - r - o * 1.35 - 20;
	t.save(), t.translate(r + o * 1.35, i - 192 * .05), t.scale(Math.min(1, d / t.measureText(u).width), 1), t.fillText(u, 0, 0), t.restore(), t.strokeStyle = t.fillStyle = "#d9ab4a", t.lineWidth = 9, t.lineJoin = t.lineCap = "round";
	let [f, p] = [r + 396.8, n - 149.76];
	return t.beginPath(), t.moveTo(f - 66, p - 62), t.lineTo(f, p - 112), t.lineTo(f + 66, p - 62), t.moveTo(f - 48, p - 68), t.lineTo(f - 48, p), t.lineTo(f + 48, p), t.lineTo(f + 48, p - 68), t.stroke(), t.fillRect(f - 14, p - 42, 28, 42), t.font = `600 ${192 * .2}px Georgia, "Times New Roman", serif`, t.textAlign = "center", t.fillStyle = a, t.fillText("EST. AT THE SHACK", f, i + 65.28), e;
}
var n6 = (e, t, n) => e + (t - e) * n;
function r6(e) {
	let t = e.getContext("webgl", {
		antialias: !1,
		alpha: !1,
		powerPreference: "high-performance"
	});
	if (!t || !t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT)?.precision) return;
	let n = t.createProgram(), r = t.getExtension("KHR_parallel_shader_compile");
	for (let [e, r] of [[t.VERTEX_SHADER, T3], [t.FRAGMENT_SHADER, E3]]) {
		let i = t.createShader(e);
		t.shaderSource(i, r), t.compileShader(i), t.attachShader(n, i);
	}
	t.bindAttribLocation(n, 0, "a"), t.linkProgram(n);
	let i = "preparing";
	function a() {
		if (i !== "preparing" || t.isContextLost() || r && !t.getProgramParameter(n, r.COMPLETION_STATUS_KHR)) return i;
		if (t.getProgramParameter(n, t.LINK_STATUS)) i = "ready", o(t);
		else {
			i = "failed";
			for (let e of t.getAttachedShaders(n) ?? []) console.warn("Split the G:", t.getShaderInfoLog(e));
		}
		return i;
	}
	function o(e) {
		e.useProgram(n), e.bindBuffer(e.ARRAY_BUFFER, e.createBuffer()), e.bufferData(e.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			3,
			-1,
			-1,
			3
		]), e.STATIC_DRAW), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 2, e.FLOAT, !1, 0, 0);
		for (let [t, [r, i]] of [["pub", e6()], ["label", t6()]].entries()) {
			e.activeTexture(e.TEXTURE0 + t), e.bindTexture(e.TEXTURE_2D, e.createTexture()), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !0), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, i);
			for (let [t, n] of [
				[e.TEXTURE_MIN_FILTER, e.LINEAR],
				[e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE],
				[e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE]
			]) e.texParameteri(e.TEXTURE_2D, t, n);
			e.uniform1i(e.getUniformLocation(n, r), t);
		}
	}
	let s = /* @__PURE__ */ new Map(), c = (e, ...r) => {
		s.has(e) || s.set(e, t.getUniformLocation(n, e));
		let i = s.get(e);
		r.length === 1 ? t.uniform1f(i, r[0]) : r.length === 2 ? t.uniform2f(i, r[0], r[1]) : r.length === 3 ? t.uniform3f(i, r[0], r[1], r[2]) : t.uniform4f(i, r[0], r[1], r[2], r[3]);
	}, l = (e) => {
		let t = (t, n, r, i) => {
			let a = t * Math.PI / 180, o = e.radiusAt(n) + .24 + r;
			return [
				Math.sin(a) * o,
				n,
				Math.cos(a) * o,
				i
			];
		};
		return [
			...[
				9.1,
				7.3,
				5.5,
				3.8
			].flatMap((e, n) => [
				t(108, e - .3, 1, .84 - n * .04),
				t(150, e + .25, .8, .77 - n * .05),
				t(202 - n * 8, e + .1, .62, .64 - n * .05)
			]),
			t(86, 5, 1.15, 1.15),
			t(58, 6.6, .85, .92),
			t(27, 7.2, .72, .76),
			t(100, 7.4, 1.35, 1.25),
			t(96, 3.6, 1.5, 1.4)
		].flat();
	}, u, d = [], f = 1.7, p = 0, m = 0;
	return {
		check: a,
		draw(r) {
			if (a() !== "ready") return;
			let i = r.shape.lip;
			u !== r.shape && (u = r.shape, d = l(u), t.uniform4fv(t.getUniformLocation(n, "line"), u.numbers), c("widest", (u.widest + .3) ** 2));
			let o = r.time - m;
			m = r.time, o > 0 && o < 250 && (p = p * .9 + o * .1) > 24 && f > .45 && (f *= .85, p = 16);
			let s = Math.min(window.devicePixelRatio || 1, f, Math.sqrt(9e5 / (r.width * r.height))), [h, g] = [Math.max(2, Math.round(r.width * s)), Math.max(2, Math.round(r.height * s))];
			(e.width !== h || e.height !== g) && (e.width = h, e.height = g), t.viewport(0, 0, h, g);
			let _ = r.side ? 0 : r.angle * Math.PI / 180, [v, y] = [Math.sin(_), Math.cos(_)], b = r.side ? 0 : Math.tan(Math.min(1.47, _)), x = ([e, t, n]) => [
				e,
				t * y - n * v,
				-t * v - n * y
			], S = Math.min(r.width / 360, r.height / 470) * s;
			if (c("size", h, g), r.side) {
				let e = r.side.size * s;
				c("eye", 0, 0, 30), c("right", 1, 0, 0), c("up", 0, 1, 0), c("ahead", 0, 0, -1), c("lens", 1, 0, 1 / e, 9.3 + (r.side.y * s - g / 2) / e);
			} else {
				let e = r.calm ? 0 : Math.sin(r.time / 900) * n6(.12, .04, r.raise), a = n6(-1.1, -6.3, r.raise) + e, o = n6(12.6, 3.6, r.raise), s = x([
					0,
					-a,
					-o
				]), l = n6(.36, .38 - .08 * Math.min(1, r.angle / 60), r.raise);
				c("eye", s[0], s[1] + 15, s[2] + i), c("right", 1, 0, 0), c("up", ...x([
					0,
					Math.cos(l),
					Math.sin(l)
				])), c("ahead", ...x([
					0,
					-Math.sin(l),
					Math.cos(l)
				])), c("lens", 310 * S, 1, 0, 0);
				let u = x([
					13,
					-22,
					4
				]), f = [
					r.shape.radiusAt(4.4) + 2.9,
					4.4,
					-.6,
					1.75,
					u[0] + 2,
					u[1] + (r.raise > .5 ? 6 : 4),
					u[2] + i,
					3.6
				];
				t.uniform4fv(t.getUniformLocation(n, "bones"), [...d, ...f]);
			}
			c("beer", r.middle, b, r.foam, y), c("mood", r.flow, r.lace, r.stir, r.calm ? 0 : r.dizzy ** 2), c("world", v, y, r.time / 1e3 % 1e3), c("spin", r.side ? 0 : -.42), c("hand", +!r.side), c("near", r.side ? 0 : r.raise), c("drift", r.drank * .012), t.drawArrays(t.TRIANGLES, 0, 3);
		},
		lost: () => t.isContextLost(),
		close: () => t.getExtension("WEBGL_lose_context")?.loseContext()
	};
}
// new-games/split-the-g/SplitTheGPage.vue?vue&type=script&setup=true&lang.ts
var i6 = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] bg-bluey" }, a6 = ["aria-label"], o6 = {
	key: 0,
	class: "pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full border-[3px] border-black bg-yellowy px-4 py-1 font-black shadow-cartoon"
}, s6 = { class: "flex h-60 shrink-0 items-center [@media(min-height:700px)]:h-72 lg:col-start-2 lg:row-start-4 lg:border-t-0 justify-center border-t-[3px] border-black bg-white px-4 py-3 text-center" }, c6 = {
	class: "w-full max-w-sm",
	"aria-live": "polite"
}, l6 = {
	key: 0,
	class: "font-tusker-7600 text-6xl tabular-nums"
}, u6 = { class: "font-tusker-7600 text-3xl uppercase" }, d6 = { class: "text-sm font-bold" }, f6 = ["aria-pressed", "onClick"], p6 = { class: "w-6 text-center font-tusker-7600 text-lg leading-none" }, m6 = { class: "min-w-0 flex-1 truncate" }, h6 = {
	key: 0,
	class: "font-black text-emerald-700 tabular-nums"
}, g6 = { class: "w-16 text-right tabular-nums" }, _6 = {
	key: 0,
	class: "mt-2 flex gap-2"
}, v6 = ["value"], y6 = ["value"], b6 = {
	key: 1,
	class: "mt-1.5 text-sm font-bold tabular-nums"
}, x6 = { class: "font-tusker-7600 text-2xl uppercase" }, S6 = { class: "text-sm font-bold" }, C6 = {
	key: 0,
	class: "mt-2 flex items-center justify-center gap-2 text-sm font-black"
}, w6 = ["value", "disabled"], T6 = ["value"], E6 = {
	key: 1,
	class: "mt-1 text-sm font-bold text-black/60"
}, eb = {
	key: 2,
	class: "truncate text-sm font-bold text-black/60"
}, tb = {
	key: 3,
	class: "truncate text-sm font-bold text-black/60"
}, nb = {
	key: 3,
	class: "font-bold"
}, rb = {
	key: 4,
	class: "font-bold"
}, ib = {
	key: 5,
	class: "font-tusker-7600 text-4xl uppercase"
}, ab = {
	key: 6,
	class: "font-bold"
}, ob = {
	key: 7,
	role: "alert",
	class: "font-bold text-red-700"
}, sb = ["disabled"], cb = /* @__PURE__ */ Ta({
	__name: "SplitTheGPage",
	props: { api: {} },
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Hold, and slide up to bring the pint to your lips and tip it. The further, the faster it runs.",
			"Let go when the black line will sit across the middle of the G, once the glass is back down. The foam doesn't count.",
			"Every day is another glass, the same for everyone. One breath, a few good swallows. You can't see the G while you drink, so feel it. Too fast, and it's down your shirt."
		], r = e, i = t, a = { mounted(e, { value: t }) {
			let n = e.parentElement;
			t && (n.scrollTop = e.offsetTop - n.offsetTop - n.clientHeight / 2);
		} }, o = /* @__PURE__ */ W("loading"), s = /* @__PURE__ */ W(""), c = /* @__PURE__ */ W(), l = Eu(() => c.value?.board.find((e) => e.mine)), u = Eu(() => (c.value?.board.findIndex((e) => e.mine) ?? -1) + 1), d = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(), p = /* @__PURE__ */ W(), m = /* @__PURE__ */ W(), h = /* @__PURE__ */ W(0), g = /* @__PURE__ */ W(!1), _ = /* @__PURE__ */ W(), v = cm(), y = (e) => v?.data && c.value.board[e].score > 0 ? nm(v.data.pot, e + 1) : 0, b = Eu(() => v?.data?.jackpot?.shares.map((e) => `${e.mine ? "You" : e.name} +${e.won}`).join(", ")), x = gm(), S = _g(), C = 0, w = 0, T = 0, E = 0, D = 0, O = !1, k = 0, A = 0, j = 1, ee = 0, te, M = /* @__PURE__ */ function(e) {
			return _r(e, !0);
		}(w4(0)), N = /* @__PURE__ */ W();
		function ne(e) {
			let t = e.target;
			N.value = Number(t.value), o.value === "ready" && (M.value = w4(N.value)), t.blur();
		}
		let P = E4(M.value), F = [], re = 0, ie = 0, ae = !1, oe = 0, se = 0, ce = /* @__PURE__ */ new Set(), le = 0, ue = 0, L = 0, de = 0, fe = /* @__PURE__ */ W(1), R = /* @__PURE__ */ W(!1), z = 0, pe = -1e400, me, he = /* @__PURE__ */ W(!1), ge = /* @__PURE__ */ W(!1), _e = /* @__PURE__ */ W(), ve = /* @__PURE__ */ W(0);
		function ye() {
			me = _e.value && r6(_e.value), he.value = !!me;
		}
		let V = 0, be = Eu(() => {
			let e = l.value;
			return e ? e.spilled ? "Party foul!" : e.score >= 99 ? "Split it!" : e.score >= 95 ? "So close!" : e.score >= 80 ? "Not bad" : e.offBy > 0 ? "Too scared" : "Too greedy" : "";
		}), xe = Eu(() => {
			let e = l.value;
			if (!e) return "";
			if (e.spilled) return "More on your shirt than in your mouth.";
			let t = Math.abs(e.offBy / 100 * 15 * 10);
			return t < .05 ? "Right through the middle." : `${t.toFixed(1)} mm ${e.offBy > 0 ? "above" : "below"} the middle of the G`;
		}), Se = (e) => `${e}${e === 1 ? "st" : e === 2 ? "nd" : e === 3 ? "rd" : "th"}`;
		function H(e) {
			let t = c.value && c.value.day !== e.day;
			c.value = e, [
				"loading",
				"ready",
				"saving",
				"done"
			].includes(o.value) && (M.value = w4(o.value === "ready" ? N.value ?? e.shape : e.shape)), e.redo && (N.value === void 0 || o.value === "saving") && (N.value = (e.shape + +!!e.board.some((e) => e.mine)) % C4.length), E = performance.now() + e.resetsAt - e.serverNow, (o.value === "loading" || o.value === "done" && (t || !l.value)) && (l.value ? (de = 62 + l.value.offBy, h.value = l.value.score, g.value = !0, T = 1e400, o.value = "done") : (we(), g.value = !1, o.value = "ready"));
		}
		async function Ce() {
			if (!(O || document.hidden || ![
				"loading",
				"ready",
				"done"
			].includes(o.value))) {
				O = !0, D = performance.now();
				try {
					let e = await r.api.state();
					[
						"loading",
						"ready",
						"done"
					].includes(o.value) && H(e), o.value !== "ready" && (s.value = "");
				} catch (e) {
					c.value || (s.value = e.message);
				} finally {
					O = !1;
				}
			}
		}
		function we() {
			P = E4(M.value), F = [], de = d4, oe = L = 0, ae = !1, ce.clear(), fe.value = 1, R.value = !1;
		}
		async function Te() {
			if (o.value === "ready" || o.value === "done" && g.value && c.value?.redo) {
				S.unlock(), o.value = "starting", s.value = "";
				try {
					let e = await r.api.start(c.value?.redo ? N.value : void 0);
					te = {
						id: e.id,
						glass: T4(e.seed, e.shape)
					}, M.value = te.glass.shape, we(), g.value = !1, pe = performance.now(), o.value = "waiting";
				} catch (e) {
					s.value = e.message, o.value = "ready";
				}
			}
		}
		let Ee = () => Math.max(240, Math.min(340, (p.value?.clientHeight ?? 0) * .75));
		function et(e) {
			!ae && ["waiting", "drinking"].includes(o.value) && P.letGo === void 0 && (e && (p.value?.setPointerCapture(e.pointerId), se = e.clientY), ae = !0, oe = 0, o.value === "waiting" && (re = performance.now()), o.value = "drinking", i("feel", "light"));
		}
		function tt(e) {
			if (!ae || ce.has("Space")) return;
			let t = Ee();
			se = Math.max(se, e.clientY), se = Math.min(se, e.clientY + t), oe = (se - e.clientY) / t * f4;
		}
		function nt() {
			ae && (ae = !1, P.drank ? (S.tone(500, 240, .1, .1), i("feel", "light")) : (we(), o.value = "waiting"));
		}
		let rt = [
			"Space",
			"ArrowUp",
			"ArrowDown"
		];
		function it(e) {
			rt.includes(e.code) && ["waiting", "drinking"].includes(o.value) && (e.type !== "keydown" || !e.target.closest?.("button, a, [role=dialog]") || ae) && (e.preventDefault(), e.type === "keyup" ? (ce.delete(e.code), e.code === "Space" && nt()) : e.repeat || (ce.add(e.code), e.code === "Space" && et()));
		}
		function at(e) {
			for (e - re > 300 && (re = e - 300); e - re >= 20 && !P.over;) {
				re += 20, ce.has("Space") && (oe = Math.max(0, Math.min(f4, oe + (Number(ce.has("ArrowUp")) - Number(ce.has("ArrowDown"))) * 8)));
				let e = ae && F.length < 1500 ? Math.max(1, Math.min(f4, Math.round(oe))) : 0;
				F.length < 1500 && F.push(e), t3(te.glass, P, e);
			}
			de = P.level, fe.value = Math.max(0, 1 - P.breath / m4), P.letGo !== void 0 && (ae = !1);
			let t = P.flow > 60;
			t && !R.value && (S.tone(700, 180, .25, .12), i("feel", "error")), R.value = t, !P.drank && F.length > 750 && (we(), o.value = "waiting"), P.flow > 0 && P.breath > L * 2e3 * Math.PI / te.glass.rhythm && (L++, S.tone(210, 95, .13, .2, "sine"), i("feel", "light")), fe.value < .5 && e > A && !P.over && (A = e + 260 + fe.value * 700, S.heartbeat()), P.over && (ie = pe = e, S.tone(150, 60, .12, .25, "square", .75), ot());
		}
		async function ot() {
			if (te) {
				o.value = "saving", s.value = "";
				try {
					let e = await r.api.finish(te.id, F), t = ie + 1100 - performance.now();
					if (t > 0 && await new Promise((e) => setTimeout(e, t)), H(e), !l.value) {
						te = void 0, we(), o.value = "ready";
						return;
					}
					h.value = k = 0, g.value = !1, C = performance.now(), o.value = "done";
				} catch (e) {
					s.value = e.message, o.value = "unsaved";
				}
			}
		}
		function st() {
			te = void 0, o.value = "loading", s.value = "", Ce();
		}
		function ct() {
			let { score: e, spilled: t } = l.value;
			g.value = !0, h.value = e, w = performance.now(), T = 0, e >= 95 ? (m.value?.burst(.5, .5, e >= 99 ? 240 : 120), _m(p.value, e >= 99 ? 14 : 7), S.win(e >= 99)) : e >= 80 ? (m.value?.burst(.5, .5, 30), S.tone(523, 784, .25, .14)) : (t && _m(p.value, 18), S.lose()), i("feel", e >= 80 ? "success" : "error");
		}
		function lt() {
			document.hidden ? nt() : Ce();
		}
		function ut(e) {
			if (V = requestAnimationFrame(ut), c.value && o.value === "done") {
				let t = Math.max(0, Math.ceil((E - e) / 1e3)), n = (e) => String(e).padStart(2, "0");
				d.value = `${n(Math.floor(t / 3600))}:${n(Math.floor(t / 60) % 60)}:${n(t % 60)}`;
			}
			e - D > (e > E ? 2e3 : 1e4) && Ce();
			let t = c.value?.board ?? [];
			if (g.value && T < t.length && e > w + 500 + T * 160 && S.tick(T++ + 2, .08), o.value === "drinking" && te && at(e), o.value === "done" && !g.value) {
				let t = Math.min(1, (e - C) / 900);
				h.value = l.value.score * (1 - (1 - t) ** 3), h.value > k * 8 && S.tick(k++, .07), t === 1 && ct();
			}
			let n = Math.max(6, ...t.filter((e) => e.score > 0).map((e) => Math.abs(e.offBy))), r = o.value === "done" && g.value && e > w + 400 ? Math.min(2.4, Math.max(1, 50 / n)) : o.value === "done" && !x ? 2 : 1, i = Math.min(100, e - ee);
			ee = e, j += (r - j) * (1 - Math.exp(-i / 160));
			let a = o.value === "drinking" && !P.over ? P.angle : 0;
			le += (a - le) * (1 - Math.exp(-i / (P.over ? 170 : 40))), ue += (Number(o.value === "drinking" && a > 4) - ue) * (1 - Math.exp(-i / 150));
			let s = f.value, u = s?.getContext("2d");
			if (!s || !u) return;
			let p = Math.min(2, window.devicePixelRatio || 1), m = Math.round(s.clientWidth * p), v = Math.round(s.clientHeight * p);
			(s.width !== m || s.height !== v) && (s.width = m, s.height = v);
			let y = Math.min(m / 360, v / 470);
			u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, m, v), me?.lost() && (me = void 0, he.value = !1, ++ve.value < 6 && mi(ye));
			let b = o.value === "loading" ? d4 : de;
			z = M.value.surfaceOf(M.value.volumeOf(b), le, z || 7.5);
			let O = Math.min(1, Math.max(0, P.flow - 60) / 60), A = me?.check();
			if (A === "failed" && (me = void 0, he.value = !1), ge.value = A === "preparing", me?.draw({
				shape: M.value,
				width: s.clientWidth,
				height: s.clientHeight,
				middle: o.value === "done" ? de / 100 * 15 : z,
				foam: o.value === "done" ? 1.1 : P.foam,
				angle: le,
				raise: ue,
				flow: Math.min(1, P.flow / 60),
				drank: P.drank,
				lace: o.value === "done" ? 1 : Math.min(1, P.drank / 50),
				stir: Math.exp(-(e - pe) / 2200),
				dizzy: o.value === "drinking" ? 1 - fe.value : 0,
				time: e,
				calm: x,
				side: o.value === "done" ? {
					size: y / p * 22 * j,
					y: s.clientHeight - (470 - b3) * (y / p)
				} : void 0
			}), me && o.value !== "done") return;
			if (o.value !== "done") {
				g3(u, {
					shape: M.value,
					width: m,
					height: v,
					level: b,
					middle: z / 15 * 100,
					angle: le,
					raise: ue,
					flow: Math.min(1, P.flow / 60),
					spill: O,
					dizzy: o.value === "drinking" ? 1 - fe.value : 0,
					time: e,
					calm: x
				});
				return;
			}
			if (u.setTransform(y, 0, 0, y, (m - 360 * y) / 2, v - 470 * y), u.translate(180, b3), u.scale(j, j), u.translate(-180, -b3), me ? g.value && w3(u) : C3(u, {
				shape: M.value,
				level: de,
				stir: Math.exp(-(e - C) / 260),
				reveal: g.value,
				time: e
			}), !g.value) return;
			let N = t.map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 16 || e.mine);
			u.setTransform(y, 0, 0, y, (m - 360 * y) / 2, v - 470 * y), S3(u, N.reverse().slice(0, T).map((e) => ({
				name: e.mine ? "You" : e.name,
				level: 62 + e.offBy,
				mine: e.mine,
				place: e.place,
				dim: _.value !== void 0 && _.value !== e.place - 1
			})), j);
		}
		return mo(() => {
			ye(), Ce(), V = requestAnimationFrame(ut), document.addEventListener("visibilitychange", lt), document.addEventListener("keydown", it), document.addEventListener("keyup", it);
		}), _o(() => {
			cancelAnimationFrame(V), document.removeEventListener("visibilitychange", lt), document.removeEventListener("keydown", it), document.removeEventListener("keyup", it), S.close(), me?.close();
		}), (e, t) => (q(), J("div", i6, [
			X(hg, {
				sound: G(S),
				game: {
					...G(u4),
					id: "split-the-g-pov"
				},
				"how-to": n,
				quiet: o.value !== "ready" && !(o.value === "done" && g.value)
			}, {
				default: ta(() => [ts(e.$slots, "header", {}, () => [t[3] ||= Y("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Split the G", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			]),
			X(vh, { keys: "Hold Space, tip with ↑ and ↓, let go to stop" }),
			Y("div", {
				ref_key: "stage",
				ref: p,
				class: "relative min-h-0 flex-1 touch-none overflow-hidden select-none lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] lg:border-black",
				onPointerdown: t[0] ||= Sp((e) => et(e), ["prevent"]),
				onPointermove: tt,
				onPointerup: t[1] ||= (e) => nt(),
				onPointercancel: t[2] ||= (e) => nt()
			}, [
				na((q(), J("canvas", {
					key: ve.value,
					ref_key: "realCanvas",
					ref: _e,
					class: "absolute inset-0 block h-full w-full",
					"aria-hidden": "true"
				})), [[af, he.value]]),
				Y("canvas", {
					ref_key: "canvas",
					ref: f,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": o.value === "done" ? "A pint glass with a G on it" : "A pint in your hand, seen through your own eyes"
				}, null, 8, a6),
				o.value === "waiting" ? (q(), J("p", o6, " Hold, and slide up to drink ")) : Q("", !0),
				X(bm, {
					ref_key: "confetti",
					ref: m
				}, null, 512)
			], 544),
			Y("div", s6, [Y("div", c6, [
				o.value === "done" && l.value && !g.value ? (q(), J("p", l6, B(h.value.toFixed(2)) + "%", 1)) : o.value === "done" && l.value ? (q(), J(K, { key: 1 }, [
					na((q(), J("h2", u6, [Z(B(be.value) + " " + B(l.value.score.toFixed(2)) + "%", 1)])), [[G(ym), be.value]]),
					Y("p", d6, B(xe.value) + B(xe.value.endsWith(".") ? "" : ".") + " " + B(u.value === 1 && l.value.score ? "You're in the lead!" : `${Se(u.value)} of ${c.value.board.length} so far.`) + " " + B(y(u.value - 1) ? `Worth ${y(u.value - 1)} coins if it holds.` : ""), 1),
					Y("ol", { class: I(["mt-2 touch-pan-y overflow-y-auto overscroll-contain rounded-xl border-[3px] border-black text-left", c.value.redo ? "h-14 [@media(min-height:700px)]:h-29" : "h-28 [@media(min-height:700px)]:h-39"]) }, [(q(!0), J(K, null, es(c.value.board, (e, t) => na((q(), J("li", {
						key: t,
						class: "border-t border-black/10 first:border-t-0"
					}, [Y("button", {
						type: "button",
						class: I(["flex min-h-9 w-full items-center gap-2 px-3 text-left text-sm font-bold", e.mine ? "bg-yellowy" : _.value === t && "bg-black/10"]),
						"aria-pressed": _.value === t,
						onClick: (e) => _.value = _.value === t ? void 0 : t
					}, [
						Y("span", p6, B([
							"🥇",
							"🥈",
							"🥉"
						][t] ?? t + 1), 1),
						Y("span", m6, B(e.mine ? "You" : e.name), 1),
						y(t) ? (q(), J("span", h6, "+" + B(y(t)), 1)) : Q("", !0),
						Y("span", g6, B(e.spilled ? "Shirt" : `${e.score.toFixed(2)}%`), 1)
					], 10, f6)])), [[a, e.mine]])), 128))], 2),
					c.value.redo ? (q(), J("div", _6, [Y("select", {
						value: N.value,
						"aria-label": "Glass, for testing",
						class: "min-h-11 w-32 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-2 text-base font-black",
						onChange: ne
					}, [(q(!0), J(K, null, es(G(C4), (e, t) => (q(), J("option", {
						key: e.name,
						value: t
					}, B(e.name), 9, y6))), 128))], 40, v6), Y("button", {
						type: "button",
						class: "min-h-11 flex-1 rounded-2xl border-[3px] border-black bg-yellowy font-black shadow-cartoon active:translate-y-0.5",
						"data-key": "Space",
						onClick: Te
					}, " Drink another ")])) : (q(), J("p", b6, "Next pint in " + B(d.value), 1))
				], 64)) : o.value === "ready" || o.value === "starting" ? (q(), J(K, { key: 2 }, [
					Y("p", x6, B(G(v)?.data ? `Split ${G(v).data.pot.toLocaleString("en-CA")} coins` : "One gulp. Make it count."), 1),
					Y("p", S6, B(c.value?.redo ? "" : `Today's glass: ${M.value.name}. `) + "Get the black line across the middle of the G, in one go. " + B(G(v)?.data ? "The 3 closest share the jackpot at midnight." : "A last mouthful goes down after you stop."), 1),
					c.value?.redo ? (q(), J("label", C6, [t[4] ||= Z(" Glass (testing) ", -1), Y("select", {
						value: N.value,
						disabled: o.value === "starting",
						class: "min-h-11 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-3 text-base font-black",
						onChange: ne
					}, [(q(!0), J(K, null, es(G(C4), (e, t) => (q(), J("option", {
						key: e.name,
						value: t
					}, B(e.name), 9, T6))), 128))], 40, w6)])) : (q(), J("p", E6, B(c.value?.poured ? `${c.value.poured} drank theirs today. Drink yours to see where they landed.` : "Be the first to drink today."), 1)),
					b.value && !c.value?.redo ? (q(), J("p", eb, "Last time: " + B(b.value), 1)) : c.value?.champion && !c.value.redo ? (q(), J("p", tb, " Yesterday's winner: " + B(c.value.champion.name) + ", " + B(c.value.champion.score.toFixed(2)) + "% ", 1)) : Q("", !0)
				], 64)) : o.value === "loading" && !s.value ? (q(), J("p", nb, "Loading…")) : o.value === "waiting" ? (q(), J("p", rb, "Your glass: " + B(M.value.name) + ". Ready when you are.", 1)) : o.value === "drinking" ? (q(), J("p", ib, B(R.value ? "Down your shirt!" : fe.value < .3 ? "Out of air…" : "Let go to stop"), 1)) : o.value === "saving" ? (q(), J("p", ab, "Ahhh…")) : Q("", !0),
				s.value ? (q(), J("p", ob, B(s.value), 1)) : Q("", !0),
				o.value === "ready" || o.value === "starting" ? (q(), J("button", {
					key: 8,
					type: "button",
					class: "mt-3 h-16 w-full rounded-2xl border-[3px] border-black bg-yellowy font-tusker-7600 text-2xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-60 min-[360px]:text-3xl",
					disabled: o.value === "starting" || ge.value,
					"data-key": "Space",
					onClick: Te
				}, B(ge.value ? "Pouring…" : "Grab today's pint"), 9, sb)) : o.value === "unsaved" ? (q(), J("button", {
					key: 9,
					type: "button",
					class: "mt-3 w-full rounded-2xl border-[3px] border-black bg-yellowy px-4 py-2.5 text-lg font-black shadow-cartoon active:translate-y-0.5",
					onClick: ot
				}, " Send my gulp again ")) : Q("", !0),
				o.value === "unsaved" ? (q(), J("button", {
					key: 10,
					type: "button",
					class: "mt-1 min-h-11 w-full font-black",
					onClick: st
				}, "Start over")) : Q("", !0)
			])])
		]));
	}
}), lb = { class: "flex items-center gap-2 px-2 pt-[max(0.25rem,env(safe-area-inset-top))] pb-1.5" }, ub = { class: "min-w-0 flex-1 truncate pt-[0.12em] text-center font-tusker-7600 text-xl leading-[1.15] uppercase sm:text-2xl" }, db = /* @__PURE__ */ Ta({
	__name: "GameBar",
	props: { title: {} },
	emits: ["quit"],
	setup(e) {
		return (t, n) => (q(), J("header", lb, [
			Y("a", {
				href: "/games",
				"aria-label": "Quit, back to the games",
				class: "flex min-h-11 shrink-0 items-center gap-1.5 rounded-[0.875rem] border-[3px] border-black bg-white px-3 font-tusker-7600 text-lg whitespace-nowrap uppercase shadow-[2px_2px_0_0_#000] active:translate-y-0.5",
				onClick: n[0] ||= Sp((e) => t.$emit("quit"), ["exact", "prevent"])
			}, [...n[1] ||= [Y("svg", {
				viewBox: "0 0 24 24",
				class: "size-5",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "3",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [Y("path", { d: "m12 19-7-7 7-7M19 12H5" })], -1), Y("span", { class: "pt-[0.12em] leading-[1.15]" }, "Quit", -1)]]),
			Y("h1", ub, B(e.title), 1),
			n[2] ||= Y("span", { class: "w-11 shrink-0" }, null, -1)
		]));
	}
}), fb = {
	key: 1,
	class: "flex h-svh flex-col"
}, pb = {
	key: 0,
	class: "m-auto w-full max-w-sm p-4 text-center"
}, mb = {
	role: "alert",
	class: "rounded-2xl border-[3px] border-black bg-bluey p-5 shadow-cartoon"
}, hb = { class: "font-tusker-7600 text-3xl uppercase" }, gb = { class: "mt-1 font-bold" }, _b = /* @__PURE__ */ Ta({
	__name: "GameRoot",
	props: {
		page: { type: [Object, Function] },
		pageProps: {},
		title: {},
		check: { type: Function }
	},
	emits: ["quit"],
	setup(e) {
		let t = e, n = /* @__PURE__ */ W("checking"), r = /* @__PURE__ */ W("");
		async function i() {
			n.value = "checking";
			try {
				await t.check(), n.value = "ready";
			} catch (e) {
				r.value = e.message, n.value = "failed";
			}
		}
		return i(), (t, a) => {
			var o;
			return n.value === "ready" ? (q(), Cl((o = e.page, g(o) ? To(Co, o, !1) || o : o || wo), ue(au({ key: 0 }, e.pageProps)), {
				header: ta(() => [X(db, {
					title: e.title,
					onQuit: a[0] ||= (e) => t.$emit("quit")
				}, null, 8, ["title"])]),
				_: 1
			}, 16)) : (q(), J("div", fb, [X(db, {
				title: e.title,
				onQuit: a[1] ||= (e) => t.$emit("quit")
			}, null, 8, ["title"]), n.value === "failed" ? (q(), J("div", pb, [Y("div", mb, [
				Y("h2", hb, B(e.title) + " can't start", 1),
				Y("p", gb, B(r.value), 1),
				Y("button", {
					type: "button",
					class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
					onClick: i
				}, " Try again ")
			])])) : Q("", !0)]));
		};
	}
}), vb = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:\"\"}}}@layer theme{:root,:host{--color-red-700:oklch(50.5% .213 27.518);--color-emerald-700:oklch(50.8% .118 165.612);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--text-6xl:3.75rem;--text-6xl--line-height:1;--text-7xl:4.5rem;--text-7xl--line-height:1;--text-8xl:6rem;--text-8xl--line-height:1;--font-weight-normal:400;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--radius-sm:.25rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--radius-3xl:1.5rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--color-yellowy:#ffe927;--color-bluey:#70acfe;--color-greeny:#5fd0b4;--color-pinky:#ff9cdd;--color-orangey:#ffa24b;--color-purpley:#c891f3;--color-reddy:#ff6161;--color-gold:#ffc233;--font-tusker-7600:tusker-7600, Impact, sans-serif}}@layer base,components;@layer utilities{.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-x-2{inset-inline:calc(var(--spacing) * 2)}.inset-x-3{inset-inline:calc(var(--spacing) * 3)}.top-0{top:0}.top-1\\/2{top:50%}.top-1\\/3{top:33.3333%}.top-2{top:calc(var(--spacing) * 2)}.top-6{top:calc(var(--spacing) * 6)}.top-20{top:calc(var(--spacing) * 20)}.top-\\[38\\%\\]{top:38%}.top-\\[42\\%\\]{top:42%}.top-full{top:100%}.right-2{right:calc(var(--spacing) * 2)}.bottom-2{bottom:calc(var(--spacing) * 2)}.bottom-3{bottom:calc(var(--spacing) * 3)}.bottom-10{bottom:calc(var(--spacing) * 10)}.bottom-full{bottom:100%}.left-2{left:calc(var(--spacing) * 2)}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.col-start-2{grid-column-start:2}.row-start-3{grid-row-start:3}.m-auto{margin:auto}.mx-2{margin-inline:calc(var(--spacing) * 2)}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-4{margin-inline:calc(var(--spacing) * 4)}.mx-auto{margin-inline:auto}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-auto{margin-top:auto}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.-ml-1{margin-left:calc(var(--spacing) * -1)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.size-14{width:calc(var(--spacing) * 14);height:calc(var(--spacing) * 14)}.h-2{height:calc(var(--spacing) * 2)}.h-3{height:calc(var(--spacing) * 3)}.h-9{height:calc(var(--spacing) * 9)}.h-11{height:calc(var(--spacing) * 11)}.h-13{height:calc(var(--spacing) * 13)}.h-14{height:calc(var(--spacing) * 14)}.h-16{height:calc(var(--spacing) * 16)}.h-20{height:calc(var(--spacing) * 20)}.h-28{height:calc(var(--spacing) * 28)}.h-52{height:calc(var(--spacing) * 52)}.h-56{height:calc(var(--spacing) * 56)}.h-60{height:calc(var(--spacing) * 60)}.h-\\[88svh\\]{height:88svh}.h-full{height:100%}.h-svh{height:100svh}.max-h-\\[88svh\\]{max-height:88svh}.max-h-full{max-height:100%}.min-h-0{min-height:0}.min-h-9{min-height:calc(var(--spacing) * 9)}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-12{min-height:calc(var(--spacing) * 12)}.min-h-13{min-height:calc(var(--spacing) * 13)}.min-h-14{min-height:calc(var(--spacing) * 14)}.w-6{width:calc(var(--spacing) * 6)}.w-11{width:calc(var(--spacing) * 11)}.w-14{width:calc(var(--spacing) * 14)}.w-16{width:calc(var(--spacing) * 16)}.w-18{width:calc(var(--spacing) * 18)}.w-20{width:calc(var(--spacing) * 20)}.w-32{width:calc(var(--spacing) * 32)}.w-\\[22\\%\\]{width:22%}.w-fit{width:fit-content}.w-full{width:100%}.max-w-\\[92\\%\\]{max-width:92%}.max-w-md{max-width:var(--container-md)}.max-w-sm{max-width:var(--container-sm)}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-14{min-width:calc(var(--spacing) * 14)}.min-w-40{min-width:calc(var(--spacing) * 40)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.table-fixed{table-layout:fixed}.origin-left{transform-origin:0}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-3{--tw-translate-y:calc(var(--spacing) * -3);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-50{--tw-scale-x:50%;--tw-scale-y:50%;--tw-scale-z:50%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-pointer{cursor:pointer}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.auto-cols-fr{grid-auto-columns:minmax(0,1fr)}.grid-flow-col{grid-auto-flow:column}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.flex-col{flex-direction:column}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}:where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\\[0\\.875rem\\]{border-radius:.875rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-3xl{border-top-left-radius:var(--radius-3xl);border-top-right-radius:var(--radius-3xl)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.border-x-4{border-inline-style:var(--tw-border-style);border-inline-width:4px}.border-y-\\[3px\\]{border-block-style:var(--tw-border-style);border-block-width:3px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-t-\\[3px\\]{border-top-style:var(--tw-border-style);border-top-width:3px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.border-\\[\\#8a4f2a\\]\\/25{border-color:oklab(48.9462% .0593912 .0733466/.25)}.border-black{border-color:var(--color-black)}.border-black\\/10{border-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.border-black\\/10{border-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.bg-\\[\\#0d1b46\\]{background-color:#0d1b46}.bg-\\[\\#2f7d5b\\]{background-color:#2f7d5b}.bg-\\[\\#8a4f2a\\]{background-color:#8a4f2a}.bg-\\[\\#160a3d\\]{background-color:#160a3d}.bg-\\[\\#12082f\\]{background-color:#12082f}.bg-\\[\\#fff1cf\\]{background-color:#fff1cf}.bg-black{background-color:var(--color-black)}.bg-black\\/10{background-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.bg-black\\/10{background-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab, red, red)){.bg-black\\/40{background-color:color-mix(in oklab, var(--color-black) 40%, transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-bluey{background-color:var(--color-bluey)}.bg-gold{background-color:var(--color-gold)}.bg-greeny{background-color:var(--color-greeny)}.bg-orangey{background-color:var(--color-orangey)}.bg-pinky{background-color:var(--color-pinky)}.bg-purpley{background-color:var(--color-purpley)}.bg-reddy{background-color:var(--color-reddy)}.bg-white{background-color:var(--color-white)}.bg-yellowy{background-color:var(--color-yellowy)}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.pt-1{padding-top:var(--spacing)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-\\[0\\.12em\\]{padding-top:.12em}.pt-\\[max\\(0\\.25rem\\,env\\(safe-area-inset-top\\)\\)\\]{padding-top:max(.25rem, env(safe-area-inset-top))}.pr-3{padding-right:calc(var(--spacing) * 3)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-\\[calc\\(1rem\\+env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:calc(1rem + env(safe-area-inset-bottom))}.pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.pl-1{padding-left:var(--spacing)}.pl-3{padding-left:calc(var(--spacing) * 3)}.pl-4{padding-left:calc(var(--spacing) * 4)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-tusker-7600{font-family:var(--font-tusker-7600)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[7rem\\]{font-size:7rem}.text-\\[9rem\\]{font-size:9rem}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.leading-\\[1\\.15\\]{--tw-leading:1.15;line-height:1.15}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.whitespace-nowrap{white-space:nowrap}.text-black{color:var(--color-black)}.text-black\\/60{color:#0009}@supports (color:color-mix(in lab, red, red)){.text-black\\/60{color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.text-emerald-700{color:var(--color-emerald-700)}.text-red-700{color:var(--color-red-700)}.text-white{color:var(--color-white)}.text-yellowy{color:var(--color-yellowy)}.uppercase{text-transform:uppercase}.ordinal{--tw-ordinal:ordinal;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline{text-decoration-line:underline}.opacity-0{opacity:0}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[2px_2px_0_0_\\#000\\]{--tw-shadow:2px 2px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-\\[\\#8a4f2a\\]{--tw-ring-color:#8a4f2a}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.will-change-transform{will-change:transform}.select-none{-webkit-user-select:none;user-select:none}.\\[-webkit-tap-highlight-color\\:transparent\\]{-webkit-tap-highlight-color:transparent}.\\[-webkit-text-stroke\\:5px_\\#000\\]{-webkit-text-stroke:5px #000}.\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}.\\[-webkit-text-stroke\\:10px_\\#000\\]{-webkit-text-stroke:10px #000}.\\[-webkit-text-stroke\\:12px_\\#000\\]{-webkit-text-stroke:12px #000}.\\[-webkit-touch-callout\\:none\\]{-webkit-touch-callout:none}.\\[paint-order\\:stroke_fill\\]{paint-order:stroke fill}.ring-inset{--tw-ring-inset:inset}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:-inset-2:after{content:var(--tw-content);inset:calc(var(--spacing) * -2)}.after\\:inset-x-0:after{content:var(--tw-content);inset-inline:0}.after\\:-inset-y-2:after{content:var(--tw-content);inset-block:calc(var(--spacing) * -2)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.active\\:translate-y-0\\.5:active{--tw-translate-y:calc(var(--spacing) * .5);translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-90:active{--tw-scale-x:90%;--tw-scale-y:90%;--tw-scale-z:90%;scale:var(--tw-scale-x) var(--tw-scale-y)}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}@media (width>=360px){.min-\\[360px\\]\\:text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}}@media (width>=40rem){.sm\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}}@media (width>=64rem){.lg\\:col-start-1{grid-column-start:1}.lg\\:col-start-2{grid-column-start:2}.lg\\:row-span-full{grid-row:1/-1}.lg\\:row-start-1{grid-row-start:1}.lg\\:row-start-2{grid-row-start:2}.lg\\:row-start-4{grid-row-start:4}.lg\\:block{display:block}.lg\\:grid{display:grid}.lg\\:hidden{display:none}.lg\\:h-\\[80svh\\]{height:80svh}.lg\\:grid-cols-\\[minmax\\(0\\,1fr\\)_26rem\\]{grid-template-columns:minmax(0,1fr) 26rem}.lg\\:grid-rows-\\[auto_auto_minmax\\(0\\,1fr\\)_auto\\]{grid-template-rows:auto auto minmax(0,1fr) auto}.lg\\:items-center{align-items:center}.lg\\:rounded-b-3xl{border-bottom-right-radius:var(--radius-3xl);border-bottom-left-radius:var(--radius-3xl)}.lg\\:border-y-0{border-block-style:var(--tw-border-style);border-block-width:0}.lg\\:border-t-0{border-top-style:var(--tw-border-style);border-top-width:0}.lg\\:border-r-\\[3px\\]{border-right-style:var(--tw-border-style);border-right-width:3px}.lg\\:border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.lg\\:border-black{border-color:var(--color-black)}.lg\\:bg-white{background-color:var(--color-white)}.lg\\:text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}}.\\[\\&_button\\]\\:cursor-pointer button{cursor:pointer}@media (height>=700px){.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-29{height:calc(var(--spacing) * 29)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-39{height:calc(var(--spacing) * 39)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-72{height:calc(var(--spacing) * 72)}}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-pan-x{syntax:\"*\";inherits:false}@property --tw-pan-y{syntax:\"*\";inherits:false}@property --tw-pinch-zoom{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-content{syntax:\"*\";inherits:false;initial-value:\"\"}", yb = {
	"split-the-g": cb,
	"nullo-crash": ey,
	"blow-the-shack": d0,
	"shack-street": l4,
	plinko: by
}, bb = "https://res.cloudinary.com/dhymmbgc8/image/upload/nullos/site/images/profiles/Peep/Peep-avatar.webp";
function xb(e) {
	return new Proxy({}, { get: (t, n) => typeof n == "string" && !n.startsWith("__") ? async (...t) => {
		let r = await fetch("/api/new-games", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				game: e,
				call: n,
				args: t
			})
		}).catch(() => {
			throw Error("No connection to the server.");
		});
		if (!r.headers.get("Content-Type")?.includes("json")) throw Error("The server is an older version. Restart it with \"npm start\".");
		let i = await r.json();
		if (!r.ok) throw Error(i.message ?? "Something went wrong. Try again.");
		return i;
	} : void 0 });
}
var Sb = "nullos.games.muted";
function Cb(e, t, { title: n, feel: r, quit: i, sound: a }) {
	let o = document.createElement("style");
	o.textContent = vb, document.head.append(o), localStorage.setItem(Sb, a.on ? "0" : "1");
	let s = xb("club"), c = {
		api: xb(t),
		onFeel: r,
		...t === "nullo-crash" && { peep: bb }
	}, l = Tp(() => ed(_b, {
		page: yb[t],
		pageProps: c,
		title: n,
		check: () => s.state(),
		onQuit: i
	}));
	return l.provide(sm, om(s)), l.mount(e), () => {
		l.unmount(), o.remove(), a.on = localStorage.getItem(Sb) !== "1";
	};
}
export { Cb as mount };
