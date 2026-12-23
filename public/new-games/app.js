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
}, O = /-\w/g, k = /* @__PURE__ */ D((e) => e.replace(O, (e) => e.slice(1).toUpperCase())), A = /\B([A-Z])/g, j = /* @__PURE__ */ D((e) => e.replace(A, "-$1").toLowerCase()), ee = /* @__PURE__ */ D((e) => e.charAt(0).toUpperCase() + e.slice(1)), M = /* @__PURE__ */ D((e) => e ? `on${ee(e)}` : ""), N = (e, t) => !Object.is(e, t), P = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, te = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ne = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, F = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, I, re = () => I ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function L(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? R(r) : L(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var ie = /;(?![^(]*\))/g, ae = /:([^]+)/, oe = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function R(e) {
	let t = {};
	return e.replace(oe, (e) => e.startsWith("/*") ? "" : e).split(ie).forEach((e) => {
		if (e) {
			let n = e.split(ae);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function z(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = z(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function se(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !g(t) && (e.class = z(t)), n && (e.style = L(n)), e;
}
var B = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ce = /* @__PURE__ */ e(B);
B + "";
function le(e) {
	return !!e || e === "";
}
function V(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = pe(e[i], t[i], n);
	return r;
}
function ue(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && pe(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function de(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? ue(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !pe(e[r], t[r], n)) return !1;
	}
	return me(e) === me(t);
}
function fe(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function pe(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? fe(e, t, n, V) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : fe(e, t, n, de) : String(e) === String(t))));
}
function me(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var H = (e) => !!(e && e.__v_isRef === !0), U = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? H(e) ? U(e.value) : JSON.stringify(e, he, 2) : String(e), he = (e, t) => H(t) ? he(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ge(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ge(e)) } : _(t) ? ge(t) : v(t) && !d(t) && !C(t) ? String(t) : t, ge = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, _e, ve = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && _e && (_e.active ? (this.parent = _e, this.index = (_e.scopes || (_e.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = _e;
			try {
				return _e = this, e();
			} finally {
				_e = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = _e, _e = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (_e === this) _e = this.prevScope;
			else {
				let e = _e;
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
function ye() {
	return _e;
}
function be(e, t = !1) {
	_e && (_e.active ? _e.cleanups.push(e) : e());
}
var W, xe = /* @__PURE__ */ new WeakSet(), Se = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _e && (_e.active ? _e.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, xe.has(this) && (xe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ee(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, ft(this), nt(this);
		let e = W, t = ct;
		W = this, ct = !0;
		try {
			return this.fn();
		} finally {
			rt(this), W = e, ct = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ot(e);
			this.deps = this.depsTail = void 0, ft(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? xe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		it(this) && this.run();
	}
	get dirty() {
		return it(this);
	}
}, Ce = 0, we, Te;
function Ee(e, t = !1) {
	e.flags |= 8, t ? (e.next = Te, Te = e) : (e.next = we, we = e);
}
function et() {
	Ce++;
}
function tt() {
	if (--Ce > 0) return;
	if (Te) {
		let e = Te;
		for (Te = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; we;) {
		let t = we;
		for (we = void 0; t;) {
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
function nt(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function rt(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ot(r), st(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function it(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (at(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function at(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === pt) || (e.globalVersion = pt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !it(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = W, r = ct;
	W = e, ct = !0;
	try {
		nt(e);
		let n = e.fn(e._value);
		(t.version === 0 || N(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		W = n, ct = r, rt(e), e.flags &= -3;
	}
}
function ot(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ot(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function st(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ct = !0, lt = [];
function ut() {
	lt.push(ct), ct = !1;
}
function dt() {
	let e = lt.pop();
	ct = e === void 0 || e;
}
function ft(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = W;
		W = void 0;
		try {
			t();
		} finally {
			W = e;
		}
	}
}
var pt = 0, mt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, ht = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!W || !ct || W === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== W) t = this.activeLink = new mt(W, this), W.deps ? (t.prevDep = W.depsTail, W.depsTail.nextDep = t, W.depsTail = t) : W.deps = W.depsTail = t, gt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = W.depsTail, t.nextDep = void 0, W.depsTail.nextDep = t, W.depsTail = t, W.deps === t && (W.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, pt++, this.notify(e);
	}
	notify(e) {
		et();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			tt();
		}
	}
};
function gt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) gt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var _t = /* @__PURE__ */ new WeakMap(), vt = /* @__PURE__ */ Symbol(""), yt = /* @__PURE__ */ Symbol(""), bt = /* @__PURE__ */ Symbol("");
function xt(e, t, n) {
	if (ct && W) {
		let t = _t.get(e);
		t || _t.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new ht()), r.map = t, r.key = n), r.track();
	}
}
function St(e, t, n, r, i, a) {
	let o = _t.get(e);
	if (!o) {
		pt++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (et(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === bt || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(bt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(vt)), f(e) && s(o.get(yt)));
				break;
			case "delete":
				i || (s(o.get(vt)), f(e) && s(o.get(yt)));
				break;
			case "set": f(e) && s(o.get(vt));
		}
	}
	tt();
}
function Ct(e) {
	let t = /* @__PURE__ */ fr(e);
	return t === e || (xt(t, "iterate", bt), /* @__PURE__ */ ur(e)) ? t : /* @__PURE__ */ lr(e) ? /* @__PURE__ */ cr(e) ? t.map((e) => mr(pr(e))) : t.map(mr) : t.map(pr);
}
function wt(e) {
	return xt(e = /* @__PURE__ */ fr(e), "iterate", bt), e;
}
var Tt = (e) => mr(pr(e));
function Et(e) {
	return /* @__PURE__ */ lr(e) ? /* @__PURE__ */ cr(e) ? Tt : mr : pr;
}
var en = {
	__proto__: null,
	[Symbol.iterator]() {
		return tn(this, Symbol.iterator, Et(this));
	},
	concat(...e) {
		return Ct(this).concat(...e.map((e) => d(e) ? Ct(e) : e));
	},
	entries() {
		let e = Et(this);
		return tn(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return an(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return an(this, "filter", e, t, (e) => e.map(Et(this)), arguments);
	},
	find(e, t) {
		return an(this, "find", e, t, (e) => Et(this)(e), arguments);
	},
	findIndex(e, t) {
		return an(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return an(this, "findLast", e, t, (e) => Et(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return an(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return an(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return sn(this, "includes", e);
	},
	indexOf(...e) {
		return sn(this, "indexOf", e);
	},
	join(e) {
		return Ct(this).join(e);
	},
	lastIndexOf(...e) {
		return sn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return an(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return cn(this, "pop");
	},
	push(...e) {
		return cn(this, "push", e);
	},
	reduce(e, ...t) {
		return on(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return on(this, "reduceRight", e, t);
	},
	shift() {
		return cn(this, "shift");
	},
	some(e, t) {
		return an(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return cn(this, "splice", e);
	},
	toReversed() {
		return Ct(this).toReversed();
	},
	toSorted(e) {
		return Ct(this).toSorted(e);
	},
	toSpliced(...e) {
		return Ct(this).toSpliced(...e);
	},
	unshift(...e) {
		return cn(this, "unshift", e);
	},
	values() {
		return tn(this, "values", Et(this));
	}
};
function tn(e, t, n) {
	let r = wt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ ur(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => nn(a.next(), n), i !== rn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => nn(a._next(), n);
	}
	return a;
}
function nn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var rn = Array.prototype;
function an(e, t, n, r, i, a) {
	let o = wt(e), s = o !== e && !/* @__PURE__ */ ur(e), c = o[t];
	if (c !== rn[t]) {
		let t = c.apply(e, a);
		return s ? pr(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = Et(e);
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
function on(e, t, n, r) {
	let i = wt(e), a = i !== e && !/* @__PURE__ */ ur(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = Et(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? Et(e)(c) : c;
}
function sn(e, t, n) {
	let r = /* @__PURE__ */ fr(e);
	xt(r, "iterate", bt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ dr(n[0]) ? (n[0] = /* @__PURE__ */ fr(n[0]), r[t](...n)) : i;
}
function cn(e, t, n = []) {
	ut(), et();
	let r = (/* @__PURE__ */ fr(e))[t].apply(e, n);
	return tt(), dt(), r;
}
var ln = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), un = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function dn(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ fr(this);
	return xt(t, "has", e), t.hasOwnProperty(e);
}
var fn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? rr : nr : i ? tr : er).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = en[t])) return e;
			if (t === "hasOwnProperty") return dn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ hr(e) ? e : n);
		if ((_(t) ? un.has(t) : ln(t)) || (r || xt(e, "get", t), i)) return o;
		if (/* @__PURE__ */ hr(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ or(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ or(o) : /* @__PURE__ */ ar(o) : o;
	}
}, pn = class extends fn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ lr(i);
			if (!/* @__PURE__ */ ur(n) && !/* @__PURE__ */ lr(n) && (i = /* @__PURE__ */ fr(i), n = /* @__PURE__ */ fr(n)), !a && /* @__PURE__ */ hr(i) && !/* @__PURE__ */ hr(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ hr(e) ? e : r);
		return e === /* @__PURE__ */ fr(r) && s && (o ? N(n, i) && St(e, "set", t, n, i) : St(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && St(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && un.has(t) || xt(e, "has", t), n;
	}
	ownKeys(e) {
		return xt(e, "iterate", d(e) ? "length" : vt), Reflect.ownKeys(e);
	}
}, mn = class extends fn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, hn = /* @__PURE__ */ new pn(), gn = /* @__PURE__ */ new mn(), _n = /* @__PURE__ */ new pn(!0), vn = (e) => e, yn = (e) => Reflect.getPrototypeOf(e);
function bn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ fr(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? vn : t ? mr : pr;
		return !t && xt(a, "iterate", l ? yt : vt), s(Object.create(u), { next() {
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
function xn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Sn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ fr(r), a = /* @__PURE__ */ fr(n);
			e || (N(n, a) && xt(i, "get", n), xt(i, "get", a));
			let { has: o } = yn(i), s = t ? vn : e ? mr : pr;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && xt(/* @__PURE__ */ fr(t), "iterate", vt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ fr(n), i = /* @__PURE__ */ fr(t);
			return e || (N(t, i) && xt(r, "has", t), xt(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ fr(a), s = t ? vn : e ? mr : pr;
			return !e && xt(o, "iterate", vt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: xn("add"),
		set: xn("set"),
		delete: xn("delete"),
		clear: xn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ fr(this), r = yn(n), i = /* @__PURE__ */ fr(e), a = !t && !/* @__PURE__ */ ur(e) && !/* @__PURE__ */ lr(e) ? i : e;
			return r.has.call(n, a) || N(e, a) && r.has.call(n, e) || N(i, a) && r.has.call(n, i) || (n.add(a), St(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ ur(n) || /* @__PURE__ */ lr(n) || (n = /* @__PURE__ */ fr(n));
			let r = /* @__PURE__ */ fr(this), { has: i, get: a } = yn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ fr(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? N(n, s) && St(r, "set", e, n, s) : St(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ fr(this), { has: n, get: r } = yn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ fr(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && St(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ fr(this), t = e.size !== 0, n = e.clear();
			return t && St(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = bn(r, e, t);
	}), n;
}
function Cn(e, t) {
	let n = Sn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var wn = { get: /* @__PURE__ */ Cn(!1, !1) }, Tn = { get: /* @__PURE__ */ Cn(!1, !0) }, En = { get: /* @__PURE__ */ Cn(!0, !1) }, er = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap();
function ir(e) {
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
function ar(e) {
	return /* @__PURE__ */ lr(e) ? e : sr(e, !1, hn, wn, er);
}
// @__NO_SIDE_EFFECTS__
function or(e) {
	return sr(e, !0, gn, En, nr);
}
function sr(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = ir(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function cr(e) {
	return /* @__PURE__ */ lr(e) ? /* @__PURE__ */ cr(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function lr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function ur(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function fr(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ fr(t) : e;
}
var pr = (e) => v(e) ? /* @__PURE__ */ ar(e) : e, mr = (e) => v(e) ? /* @__PURE__ */ or(e) : e;
// @__NO_SIDE_EFFECTS__
function hr(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function G(e) {
	return gr(e, !1);
}
function gr(e, t) {
	return /* @__PURE__ */ hr(e) ? e : new _r(e, t);
}
var _r = class {
	constructor(e, t) {
		this.dep = new ht(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ fr(e), this._value = t ? e : pr(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ ur(e) || /* @__PURE__ */ lr(e);
		e = n ? e : /* @__PURE__ */ fr(e), N(e, t) && (this._rawValue = e, this._value = n ? e : pr(e), this.dep.trigger());
	}
};
function K(e) {
	return /* @__PURE__ */ hr(e) ? e.value : e;
}
var vr = {
	get: (e, t, n) => t === "__v_raw" ? e : K(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ hr(i) && !/* @__PURE__ */ hr(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function yr(e) {
	return /* @__PURE__ */ cr(e) ? e : new Proxy(e, vr);
}
var br = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new ht(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
}, xr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new ht(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = pt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && W !== this) return Ee(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return at(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Sr(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new xr(r, i, n);
}
var Cr = {}, wr = /* @__PURE__ */ new WeakMap(), Tr = void 0;
function Er(e, t = !1, n = Tr) {
	if (n) {
		let t = wr.get(n);
		t || wr.set(n, t = []), t.push(e);
	}
}
function ei(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ ur(e) || o === !1 || o === 0 ? ti(e, 1) : ti(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ hr(e) ? (_ = () => e.value, b = /* @__PURE__ */ ur(e)) : /* @__PURE__ */ cr(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ cr(e) || /* @__PURE__ */ ur(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ hr(e)) return e.value;
		if (/* @__PURE__ */ cr(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			ut();
			try {
				v();
			} finally {
				dt();
			}
		}
		let t = Tr;
		Tr = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			Tr = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => ti(e(), x ? t + 1 : t);
	}
	let S = ye(), C = () => {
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
	let T = x ? Array(e.length).fill(Cr) : Cr, E = (e) => {
		if (!w && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => N(e, T[t])) : N(t, T))) {
					let e = Tr;
					ut();
					try {
						v && v(), Tr = g;
						let e = [
							t,
							T === Cr ? void 0 : x && T[0] === Cr ? [] : T,
							y
						];
						T = t, f ? f(n, 3, e) : n(...e);
					} finally {
						Tr = e, dt();
					}
				}
			} else g.run();
		}
	};
	return u && u(E), g = new Se(_), g.scheduler = l ? () => l(E, !1) : E, y = (e) => Er(e, !1, g), v = g.onStop = () => {
		let e = wr.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			wr.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? E(!0) : T = g.run() : l ? l(E.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function ti(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ hr(e)) ti(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ cr(e) && !/* @__PURE__ */ lr(e) && !/* @__PURE__ */ ur(e)) {
			let r = /* @__PURE__ */ fr(e);
			xt(r, "iterate", bt);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				ti(/* @__PURE__ */ hr(i) ? i : pr(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) ti(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		ti(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) ti(e[r], t, n);
		let r = /* @__PURE__ */ fr(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && ti(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function ni(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ii(e, t, n);
	}
}
function ri(e, t, n, r) {
	if (h(e)) {
		let i = ni(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			ii(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(ri(e[a], t, n, r));
		return i;
	}
}
function ii(e, n, r, i = !0, a = !1) {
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
			ut(), ni(s, null, 10, [
				e,
				i,
				o
			]), dt();
			return;
		}
	}
	ai(e, r, o, i, c);
}
function ai(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var oi = [], si = -1, ci = [], li = null, ui = 0, di = /* @__PURE__ */ Promise.resolve(), fi = null;
function pi(e) {
	let t = fi || di;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function mi(e) {
	let t = si + 1, n = oi.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = oi[r], a = Si(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function hi(e) {
	if (!(e.flags & 1)) {
		let t = Si(e), n = oi[oi.length - 1];
		!n || !(e.flags & 2) && t >= Si(n) ? oi.push(e) : oi.splice(mi(t), 0, e), e.flags |= 1, gi();
	}
}
function gi() {
	fi ||= di.then(Ci);
}
function _i(e) {
	if (!d(e)) li && e.id === -1 ? li.splice(ui + 1, 0, e) : e.flags & 1 || (ci.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) ci.push(e[t]);
	gi();
}
function vi(e, t, n, r = si + 1) {
	for (; r < oi.length; r++) {
		let n = oi[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			oi.splice(r, 1), r = e ? r - 1 : si, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function yi(e, t, n = 0) {
	if (ci.length) {
		let e = ci, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < ci.length; i++) {
				let a = ci[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? ci[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Si(e) - Si(t));
		if (ci.length = r, li) {
			for (let e = 0; e < i.length; e++) li.push(i[e]);
			return;
		}
		for (li = i, ui = 0; ui < li.length; ui++) {
			let e = li[ui];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		li = null, ui = 0;
	}
}
var bi = !1;
function xi(e, t) {
	if (bi) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(ci);
	e(), bi = !0;
	try {
		vi(void 0, t), yi(void 0, n, t);
	} finally {
		bi = !1;
	}
}
var Si = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Ci(e) {
	try {
		for (si = 0; si < oi.length; si++) {
			let e = oi[si];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), ni(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; si < oi.length; si++) {
			let e = oi[si];
			e && (e.flags &= -2);
		}
		si = -1, oi.length = 0, yi(e), fi = null, (oi.length || ci.length) && Ci(e);
	}
}
var wi = null, Ti = null;
function Ei(e) {
	let t = wi;
	return wi = e, Ti = e && e.type.__scopeId || null, t;
}
function ea(e, t = wi, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && bl(-1);
		let i = Ei(t), a = gl.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = gl.length; e > a; e--) vl();
			Ei(i), r._d && bl(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function ta(e, n) {
	if (wi === null) return e;
	let r = Cu(wi), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let a = n[e], o = a[0], s = a[1], c = a[2], l = a[3] === void 0 ? t : a[3];
		o && (h(o) && (o = {
			mounted: o,
			updated: o
		}), o.deep && ti(s), i.push({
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
function na(e, t, n, r) {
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
		u && (ut(), ri(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), dt());
	}
}
function ra(e, t) {
	if (lu) {
		let n = lu.provides, r = lu.parent && lu.parent.provides;
		r === n && (n = lu.provides = Object.create(r)), n[e] = t;
	}
}
function ia(e, t, n = !1) {
	let r = uu();
	if (r || Cs) {
		let i = Cs ? Cs._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var aa = /* @__PURE__ */ Symbol.for("v-scx"), oa = () => ia(aa);
function sa(e, t, n) {
	return ca(e, t, n);
}
function ca(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (gu) {
		if (c === "sync") {
			let e = oa();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = lu, m;
	if (p && ye() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new ve());
			e.run(() => be(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => ri(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, nl(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : hi(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = ei(e, n, u);
	return gu && (f ? f.push(g) : d && g()), g;
}
function la(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? ua(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = pu(this), s = ca(i, a.bind(r), n);
	return o(), s;
}
function ua(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var da = /* @__PURE__ */ Symbol("_vte"), fa = (e) => e.__isTeleport, pa = /* @__PURE__ */ Symbol("_leaveCb"), ma = /* @__PURE__ */ Symbol("_enterCb");
function ha() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return po(() => {
		e.isMounted = !0;
	}), go(() => {
		e.isUnmounting = !0;
	}), e;
}
var ga = [Function, Array], _a = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: ga,
	onEnter: ga,
	onAfterEnter: ga,
	onEnterCancelled: ga,
	onBeforeLeave: ga,
	onLeave: ga,
	onAfterLeave: ga,
	onLeaveCancelled: ga,
	onBeforeAppear: ga,
	onAppear: ga,
	onAfterAppear: ga,
	onAppearCancelled: ga
};
function va(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== ml) {
			t = n;
			break;
		}
	}
	return t;
}
function ya(e, t, n, r) {
	let { appear: i, mode: a, persisted: o = !1, onBeforeEnter: s, onEnter: c, onAfterEnter: l, onEnterCancelled: u, onBeforeLeave: f, onLeave: p, onAfterLeave: m, onLeaveCancelled: h, onBeforeAppear: g, onAppear: _, onAfterAppear: v, onAppearCancelled: y } = t, b = String(e.key), x = function(e, t) {
		let { leavingVNodes: n } = e, r = n.get(t.type);
		return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
	}(n, e), S = (e, t) => {
		e && ri(e, r, 9, t);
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
			t[pa] && t[pa](!0);
			let a = x[b];
			if (a && wl(e, a)) {
				let e = a.el[pa];
				if (!e) {
					let t = Ca(a);
					e = t && t.el[pa];
				}
				e && e();
			}
			S(r, [t]);
		},
		enter(e) {
			if (e[pa]) {
				w.delayedLeave && w.delayedLeave();
				return;
			}
			let t = c, r = l, a = u;
			if (!n.isMounted) {
				if (i) t = _ || c, r = v || l, a = y || u;
				else return;
			}
			let o = !1;
			e[ma] = (t) => {
				o || (o = !0, S(t ? a : r, [e]), w.delayedLeave && w.delayedLeave(), e[ma] = void 0);
			};
			let s = e[ma].bind(null, !1);
			t ? C(t, [e, s]) : s();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[ma] && t[ma](!0), n.isUnmounting) return r();
			S(f, [t]);
			let a = !1;
			t[pa] = (n) => {
				a || (a = !0, r(), S(n ? h : m, [t]), t[pa] = void 0, x[i] === e && delete x[i]);
			};
			let o = t[pa].bind(null, !1);
			x[i] = e, p ? C(p, [t, o]) : o();
		},
		clone(e) {
			let i = ya(e, t, n, r);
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
function ba(e) {
	if (!io(e)) return fa(e.type) && e.children ? va(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function xa(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		xa(fa(n.type) && ba(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && xa(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === q && d(e.children)) {
		let n = ic(e.children, !1);
		n && xa(n, t);
	}
}
function Sa(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === q ? (o.patchFlag & 128 && i++, r = r.concat(Sa(o.children, t, s))) : (t || o.type !== ml) && r.push(s == null ? o : eu(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
function Ca(e) {
	if (e.component) return Ca(e.component.subTree);
	if (e.type === q) {
		let t = d(e.children) && ic(e.children, !1);
		return t ? Ca(t) : void 0;
	}
	if (e.type !== ml) return e;
}
// @__NO_SIDE_EFFECTS__
function wa(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Ta(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Ea(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var eo = /* @__PURE__ */ new WeakMap();
function to(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => to(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (ro(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && to(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Cu(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ fr(v), b = v === t ? i : (e) => !Ea(_, e) && u(y, e), x = (e, t) => !(t && Ea(_, t));
	if (m != null && m !== p) {
		if (no(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ hr(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) ni(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ hr(p);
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
					i(), eo.delete(e);
				};
				t.id = -1, eo.set(e, t), nl(t, r);
			} else no(e), i();
		}
	}
}
function no(e) {
	let t = eo.get(e);
	t && (t.flags |= 8, eo.delete(e));
}
re().requestIdleCallback, re().cancelIdleCallback;
var ro = (e) => !!e.type.__asyncLoader, io = (e) => e.type.__isKeepAlive;
function ao(e, t) {
	so(e, "a", t);
}
function oo(e, t) {
	so(e, "da", t);
}
function so(e, t, n = lu) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (lo(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) io(e.parent.vnode) && co(r, t, n, e), e = e.parent;
	}
}
function co(e, t, n, r) {
	let i = lo(t, e, r, !0), a = lo("um", () => c(r[t], i), n);
	a.flags = 16;
}
function lo(e, t, n = lu, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ut();
			let i = pu(n), a = ri(t, n, e, r);
			return i(), dt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var uo = (e) => (t, n = lu) => {
	gu && e !== "sp" || lo(e, (...e) => t(...e), n);
}, fo = uo("bm"), po = uo("m"), mo = uo("bu"), ho = uo("u"), go = uo("bum"), _o = uo("um"), vo = uo("sp"), yo = uo("rtg"), bo = uo("rtc");
function xo(e, t = lu) {
	lo("ec", e, t);
}
var So = "components", Co = /* @__PURE__ */ Symbol.for("v-ndc");
function wo(e, t, n = !0, r = !1) {
	let i = wi || lu;
	if (i) {
		let n = i.type;
		if (e === So) {
			let e = wu(n, !1);
			if (e && (e === t || e === k(t) || e === ee(k(t)))) return n;
		}
		let a = To(i[e] || n[e], t) || To(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function To(e, t) {
	return e && (e[t] || e[k(t)] || e[ee(k(t))]);
}
function Eo(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ cr(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ ur(e), s = /* @__PURE__ */ lr(e), e = wt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? mr(pr(e[n])) : pr(e[n]) : e[n], n, void 0, a && a[n]);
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
function es(e, t, n, r, i, a) {
	if (n ??= {}, wi.ce || wi.parent && ro(wi.parent) && wi.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), J(), Sl(q, null, [Z("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = gl.length, l;
	J();
	try {
		let i = o && ts(o(n)), s = n.key || a || i && i.key;
		l = Sl(q, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = gl.length; e > c; e--) vl();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function ts(e) {
	return e.some((e) => !Cl(e) || !(e.type === ml || e.type === q && !ts(e.children))) ? e : null;
}
var ns = (e) => e ? hu(e) ? Cu(e) : ns(e.parent) : null, rs = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => ns(e.parent),
	$root: (e) => ns(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => fs(e),
	$forceUpdate: (e) => e.f ||= () => {
		hi(e.update);
	},
	$nextTick: (e) => e.n ||= pi.bind(e.proxy),
	$watch: (e) => la.bind(e)
}), is = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), as = {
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
			else if (is(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else ss && (s[n] = 0);
		}
		let d = rs[n], f, p;
		if (d) return n === "$attrs" && xt(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return is(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || is(n, c) || u(o, c) || u(i, c) || u(rs, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function os(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var ss = !0;
function cs(e) {
	let t = fs(e), n = e.proxy, i = e.ctx;
	ss = !1, t.beforeCreate && us(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: O, serverPrefetch: k, expose: A, inheritAttrs: j, components: ee, directives: M, filters: N } = t;
	if (u && ls(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ ar(t));
	}
	if (ss = !0, o) for (let e in o) {
		let t = o[e], a = Tu({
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
	if (c) for (let e in c) ds(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			ra(t, e[t]);
		});
	}
	f && us(f, e, "c");
	function P(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (P(fo, p), P(po, m), P(mo, g), P(ho, _), P(ao, y), P(oo, b), P(xo, O), P(bo, E), P(yo, D), P(go, S), P(_o, w), P(vo, k), d(A)) {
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
	T && e.render === r && (e.render = T), j != null && (e.inheritAttrs = j), ee && (e.components = ee), M && (e.directives = M), k && Ta(e);
}
function ls(e, t, n = r) {
	d(e) && (e = gs(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? ia(r.from || n, r.default, !0) : ia(r.from || n) : ia(r), /* @__PURE__ */ hr(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function us(e, t, n) {
	ri(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ds(e, t, n, r) {
	let i = r.includes(".") ? ua(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && sa(i, n);
	} else if (h(e)) sa(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => ds(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && sa(i, r, e);
		}
	}
}
function fs(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ps(c, e, o, !0)), ps(c, t, o)), v(t) && a.set(t, c), c;
}
function ps(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ps(e, a, n, !0), i && i.forEach((t) => ps(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ms[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ms = {
	data: hs,
	props: ys,
	emits: ys,
	methods: vs,
	computed: vs,
	beforeCreate: _s,
	created: _s,
	beforeMount: _s,
	mounted: _s,
	beforeUpdate: _s,
	updated: _s,
	beforeDestroy: _s,
	beforeUnmount: _s,
	destroyed: _s,
	unmounted: _s,
	activated: _s,
	deactivated: _s,
	errorCaptured: _s,
	serverPrefetch: _s,
	components: vs,
	directives: vs,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = _s(e[r], t[r]);
		return n;
	},
	provide: hs,
	inject: function(e, t) {
		return vs(gs(e), gs(t));
	}
};
function hs(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function gs(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function _s(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function vs(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ys(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), os(e), os(t ?? {})) : t;
}
function bs() {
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
var xs = 0;
function Ss(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = bs(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: xs++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ed,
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
					let u = l._ceVNode || Z(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Cu(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (ri(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Cs;
				Cs = l;
				try {
					return e();
				} finally {
					Cs = t;
				}
			}
		};
		return l;
	};
}
var Cs = null;
function ws(e, n, r = t) {
	let i = uu(), a = k(n), o = j(n), s = Ts(e, a), c = function(e) {
		return new br(e);
	}((s, c) => {
		let l, u = t, d;
		return function(e, t) {
			return ca(e, null, { flush: "sync" });
		}(() => {
			let t = e[a];
			N(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!N(s, l) && !(u !== t && N(e, u))) return;
				let f = i.vnode.props, p = !!(f && (n in f || a in f || o in f) && (`onUpdate:${n}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${n}`, s), N(e, u) && (N(e, s) && !N(s, d) || p && u !== t && !N(s, l)) && c(), u = e, d = s;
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
var Ts = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${k(t)}Modifiers`] || e[`${j(t)}Modifiers`];
function Es(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Ts(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(ne)));
	let c, l = i[c = M(n)] || i[c = M(k(n))];
	!l && o && (l = i[c = M(j(n))]), l && ri(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, ri(u, e, 6, a);
	}
}
var ec = /* @__PURE__ */ new WeakMap();
function tc(e, t, n = !1) {
	let r = n ? ec : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = tc(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function nc(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, j(t)) || u(e, t));
}
function rc(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Ei(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = tu(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = tu(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : ac(c);
		}
	} catch (t) {
		gl.length = 0, ii(t, e, 1), v = Z(ml);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = oc(y, a)), b = eu(b, y, !1, !0));
	}
	return n.dirs && (b = eu(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && xa(fa(b.type) && ba(b) || b, n.transition), v = b, Ei(_), v;
}
function ic(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Cl(r)) {
			if (r.type !== ml || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ac = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, oc = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function sc(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? cc(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (lc(o, r, n) && !nc(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || cc(r, o, l) : !!o;
	return !1;
}
function cc(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || lc(t, e, a) && !nc(n, a)) return !0;
	}
	return !1;
}
function lc(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !pe(r, i) : r !== i;
}
function uc({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var dc = {}, fc = () => Object.create(dc), pc = (e) => Object.getPrototypeOf(e) === dc;
function mc(e, t, n, r = !1) {
	let i = {}, a = fc();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), gc(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return sr(e, !1, _n, Tn, tr);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function hc(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ fr(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (nc(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = k(o);
						i[t] = _c(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		gc(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = j(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = _c(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && St(e.attrs, "set", "");
}
function gc(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = k(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : nc(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ fr(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = _c(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function _c(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = pu(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === j(n)) && (r = !0));
	}
	return r;
}
var vc = /* @__PURE__ */ new WeakMap();
function yc(e, r, i = !1) {
	let a = i ? vc : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = yc(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = k(c[e]);
		bc(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = k(e);
		if (bc(t)) {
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
function bc(e) {
	return e[0] !== "$" && !T(e);
}
var xc = (e) => e === "_" || e === "_ctx" || e === "$stable", Sc = (e) => d(e) ? e.map(tu) : [tu(e)], Cc = (e, t, n) => {
	if (t._n) return t;
	let r = ea((...e) => Sc(t(...e)), n);
	return r._c = !1, r;
}, wc = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (xc(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Cc(n, i, r);
		else if (i != null) {
			let e = Sc(i);
			t[n] = () => e;
		}
	}
}, Tc = (e, t) => {
	let n = Sc(t);
	e.slots.default = () => n;
}, Ec = (e, t, n) => {
	for (let r in t) (n || !xc(r)) && (e[r] = t[r]);
}, el = (e, t, n) => {
	let r = e.slots = fc();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ec(r, t, n), n && te(r, "_", e, !0)) : wc(t, r);
	} else t && Tc(e, t);
}, tl = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Ec(a, n, r) : (o = !n.$stable, wc(n, a)), s = n;
	} else n && (Tc(e, n), s = { default: 1 });
	if (o) for (let e in a) !xc(e) && s[e] == null && delete a[e];
}, nl = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : _i(e);
};
function rl(e, i) {
	let a = re();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !wl(e, t) && (i = ce(e), oe(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case pl:
				y(e, t, r, i);
				break;
			case ml:
				b(e, t, r, i);
				break;
			case hl:
				e ?? x(t, r, i, s);
				break;
			case q:
				ee(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? M(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, V);
		}
		d != null && a ? to(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && to(e.ref, null, o, e, !0);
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
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, il(e, a), s, u), _ && na(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && au(f, r, e);
		}
		_ && na(e, null, r, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[fl] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && nl(() => {
			try {
				f && au(f, r, e), v && g.enter(d), _ && na(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || dl(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? nu(e[l]) : tu(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, k = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && al(r, !1), (g = h.onVnodeBeforeUpdate) && au(g, r, n, e), f && na(n, e, r, "beforeUpdate"), r && al(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, r, i, il(n, a), o) : s || I(e, n, l, null, r, i, il(n, a), o, !1), u > 0) {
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
		((g = h.onVnodeUpdated) || f) && nl(() => {
			g && au(g, r, n, e), f && na(n, e, r, "updated");
		}, i);
	}, A = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || ul(c), d = u && (c.type === q || !wl(c, l) || c.shapeFlag & 198) ? m(u) : n;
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
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && ol(e, t, !0)) : I(e, t, n, f, i, a, s, c, l);
	}, M = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : N(t, n, r, i, a, o, c) : te(e, t, c);
	}, N = (e, t, n, r, i, a, o) => {
		let s = e.component = cu(e, r, i);
		if (io(e) && (s.ctx.renderer = V), _u(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ne, o, a), !e.el) {
				let r = s.subTree = Z(ml);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ne(s, e, t, n, i, a, o);
	}, te = (e, t, n) => {
		let r = t.component = e.component;
		if (sc(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, F(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ne = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = cl(e);
					if (n) {
						t && (t.el = c.el, F(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? nl(t, i) : l());
							};
							t.flags = 48, nl(t, i);
						});
						return;
					}
				}
				let u = t, d;
				al(e, !1), t ? (t.el = c.el, F(e, t, o)) : t = c, n && P(n), (d = t.props && t.props.onVnodeBeforeUpdate) && au(d, s, t, c), al(e, !0);
				let f = rc(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || ul(p)), ce(p), e, i, a), t.el = f.el, u === null && uc(e, f.el), r && nl(r, i), (d = t.props && t.props.onVnodeUpdated) && nl(() => au(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = ro(t);
				if (al(e, !1), l && P(l), !m && (o = c && c.onVnodeBeforeMount) && au(o, d, t), al(e, !0), s && de) {
					let t = () => {
						e.subTree = rc(e), de(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = rc(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && nl(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					nl(() => au(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && ro(d.vnode) && d.vnode.shapeFlag & 256) && e.a && nl(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Se(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => hi(u), al(e, !0), l();
	}, F = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, hc(e, t.props, r, n), tl(e, t.children, n), ut(), vi(e), dt();
	}, I = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ie(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				L(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && B(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ie(l, d, n, r, i, a, o, s, c) : B(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, L = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? nu(t[p]) : tu(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? B(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, ie = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? nu(t[u]) : tu(t[u]);
			if (wl(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? nu(t[p]) : tu(t[p]);
			if (wl(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? nu(t[u]) : tu(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) oe(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? nu(t[u]) : tu(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u], i;
				if (y >= b) oe(n, a, o, !0);
				else {
					if (n.key != null) i = g.get(n.key);
					else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && wl(n, t[_])) {
						i = _;
						break;
					}
					i === void 0 ? oe(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
				}
			}
			let w = x ? sl(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || ul(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? ae(n, r, p, 2) : _--);
			}
		}
	}, ae = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ae(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, V);
		else if (c === q) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ae(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === hl) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[pa] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), nl(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[pa];
					a._isLeaving && a[pa](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, oe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ut(), to(s, null, n, e, !0), dt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !ro(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && au(_, t, e), u & 6) se(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && na(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, V, r) : l && !l.hasOnce && (a !== q || d > 0 && d & 64) ? B(l, t, n, !1, !0) : (a === q && d & 384 || !i && u & 16) && B(c, t, n), r && R(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && nl(() => {
			_ && au(_, t, e), h && na(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, R = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === q;
		if (a && !i) {
			z(n, r);
			return;
		}
		if (t === hl) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? Ca(e) : e, c = () => {
			a ? m(n) && z(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, z = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, se = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ll(c), ll(l), r && P(r), i.stop(), a ? (a.flags |= 8, oe(o, e, t, n)) : o && (o.transition = e.vnode.transition, oe(o, e, t, n)), s && nl(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, nl(u, t);
	}, B = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) oe(e[o], t, n, r, i);
	}, ce = (e) => {
		if (e.shapeFlag & 6) return ce(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[da];
		return n ? h(n) : t;
	}, le = (e, t, n) => {
		xi(() => {
			e == null ? t._vnode && oe(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : su);
	}, V = {
		p: v,
		um: oe,
		m: ae,
		r: R,
		mt: N,
		mc: O,
		pc: I,
		pbc: A,
		n: ce,
		o: e
	}, ue, de;
	return i && ([ue, de] = i(V)), {
		render: le,
		hydrate: ue,
		createApp: Ss(le, ue)
	};
}
function il({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function al({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ol(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = nu(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ol(t, a)), a.type === pl && (a.patchFlag === -1 && (a = i[e] = nu(a)), a.el = t.el), a.type === hl && (a = i[e] = nu(a), a.el = t.el, a.anchor = t.anchor), a.type === ml && !a.el && (a.el = t.el);
	}
}
function sl(e) {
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
function cl(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : cl(t);
}
function ll(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ul(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return ul(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? ul(n.activeBranch) : null;
}
var dl = (e) => e.__isSuspense, fl = /* @__PURE__ */ Symbol("_deferredEnter"), q = /* @__PURE__ */ Symbol.for("v-fgt"), pl = /* @__PURE__ */ Symbol.for("v-txt"), ml = /* @__PURE__ */ Symbol.for("v-cmt"), hl = /* @__PURE__ */ Symbol.for("v-stc"), gl = [], _l = null;
function J(e = !1) {
	gl.push(_l = e ? null : []);
}
function vl() {
	gl.pop(), _l = gl[gl.length - 1] || null;
}
var yl = 1;
function bl(e, t = !1) {
	yl += e, e < 0 && _l && t && (_l.hasOnce = !0);
}
function xl(e) {
	return e.dynamicChildren = yl > 0 ? _l || n : null, vl(), yl > 0 && _l && _l.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return xl(X(e, t, n, r, i, a, !0));
}
function Sl(e, t, n, r, i) {
	return xl(Z(e, t, n, r, i, !0));
}
function Cl(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function wl(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Tl = ({ key: e }) => e ?? null, El = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ hr(e) || h(e) ? {
	i: wi,
	r: e,
	k: t,
	f: !!n
} : e);
function X(e, t = null, n = null, r = 0, i = null, a = e === q ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Tl(t),
		ref: t && El(t),
		scopeId: Ti,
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
		ctx: wi
	};
	return s ? (ru(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), yl > 0 && !o && _l && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && _l.push(c), c;
}
var Z = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== Co || (e = ml), Cl(e)) {
		let r = eu(e, t, !0);
		if (n && ru(r, n), yl > 0 && !a && _l) {
			let t = r.shapeFlag & 6 ? _l.indexOf(e) : -1;
			t > -1 ? _l[t] = r : _l.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ dr(e) ? s({}, e) : pc(e) ? s({}, e[xu] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = z(e)), v(n) && (/* @__PURE__ */ dr(n) && !d(n) && (n = s({}, n)), t.style = L(n));
	}
	let c = g(e) ? 1 : dl(e) ? 128 : fa(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return X(e, t, n, r, i, c, a, !0);
};
function eu(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? iu(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Tl(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(El(t)) : [a, El(t)] : El(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== q ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && eu(e.ssContent),
		ssFallback: e.ssFallback && eu(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && xa(u, c.clone(u)), u;
}
function Q(e = " ", t = 0) {
	return Z(pl, null, e, t);
}
function $(e = "", t = !1) {
	return t ? (J(), Sl(ml, null, e)) : Z(ml, null, e);
}
function tu(e) {
	return e == null || typeof e == "boolean" ? Z(ml) : d(e) ? Z(q, null, e.slice()) : Cl(e) ? nu(e) : Z(pl, null, String(e));
}
function nu(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : eu(e);
}
function ru(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ru(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !pc(t) ? t._ctx = wi : r === 3 && wi && (wi.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			ru(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: wi
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Q(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function iu(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = z([t.class, r.class]));
		else if (e === "style") t.style = L([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function au(e, t, n, r = null) {
	ri(e, t, 7, [n, r]);
}
var ou = /* @__PURE__ */ bs(), su = 0;
function cu(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || ou, o = {
		uid: su++,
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
		scope: new ve(!0),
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
		propsOptions: yc(i, a),
		emitsOptions: tc(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = Es.bind(null, o), e.ce && e.ce(o), o;
}
var lu = null, uu = () => lu || wi, du, fu;
{
	let e = re(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	du = t("__VUE_INSTANCE_SETTERS__", (e) => lu = e), fu = t("__VUE_SSR_SETTERS__", (e) => gu = e);
}
var pu = (e) => {
	let t = lu;
	return du(e), e.scope.on(), () => {
		e.scope.off(), du(t);
	};
}, mu = () => {
	lu && lu.scope.off(), du(null);
};
function hu(e) {
	return e.vnode.shapeFlag & 4;
}
var gu = !1;
function _u(e, t = !1, n = !1) {
	t && fu(t);
	let { props: r, children: i } = e.vnode, a = hu(e);
	mc(e, r, a, t), el(e, i, n || t);
	let o = a ? vu(e, t) : void 0;
	return t && fu(!1), o;
}
function vu(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, as);
	let { setup: r } = n;
	if (r) {
		ut();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, Su),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = pu(e), a = ni(r, e, 0, [e.props, n]), o = y(a);
		if (dt(), i(), (o || e.sp) && !ro(e) && Ta(e), o) {
			if (a.then(mu, mu), t) return a.then((n) => {
				fu(!0);
				try {
					yu(e, n, t);
				} finally {
					fu(!1);
				}
			}).catch((t) => {
				ii(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else yu(e, a, t);
	} else bu(e, t);
}
function yu(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = yr(t)), bu(e, n);
}
function bu(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = pu(e);
		ut();
		try {
			cs(e);
		} finally {
			dt(), t();
		}
	}
}
var xu = /* @__PURE__ */ Symbol(), Su = { get(e, t) {
	return xt(e, "get", ""), t === xu ? e : e[t];
} };
function Cu(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(yr((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && te(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in rs) return rs[n](e);
		},
		has(e, t) {
			return t in e || t in rs;
		}
	}) : e.proxy;
}
function wu(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
var Tu = (e, t) => /* @__PURE__ */ Sr(e, t, gu);
function Eu(e, t, n) {
	try {
		bl(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? Cl(t) ? Z(e, null, [t]) : Z(e, t) : Z(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Cl(n) && (n = [n]), Z(e, t, n));
	} finally {
		bl(1);
	}
}
var ed = "3.5.48", td = void 0, nd = typeof window < "u" && window.trustedTypes;
if (nd) try {
	td = /* @__PURE__ */ nd.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var rd = td ? (e) => td.createHTML(e) : (e) => e, id = "http://www.w3.org/2000/svg", ad = "http://www.w3.org/1998/Math/MathML", od = typeof document < "u" ? document : null, sd = od && /* @__PURE__ */ od.createElement("template"), cd = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? od.createElementNS(id, e) : t === "mathml" ? od.createElementNS(ad, e) : n ? od.createElement(e, { is: n }) : od.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => od.createTextNode(e),
	createComment: (e) => od.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => od.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			sd.innerHTML = rd(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = sd.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ld = "transition", ud = "animation", dd = /* @__PURE__ */ Symbol("_vtc"), fd = {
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
}, pd = /* @__PURE__ */ s({}, _a, fd), md = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, hd = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function gd(e) {
	let t = {};
	for (let n in e) n in fd || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = _d(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, bd(e, t ? d : c), bd(e, t ? u : o), n && n();
	}, D = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, bd(e, f), bd(e, m), bd(e, p), t && t();
	}, O = (e) => (t, n) => {
		let i = e ? w : y, o = () => {
			t._enterResolve === o && E(t, e, n);
		};
		t._enterResolve = o, md(i, [t, o]), xd(() => {
			bd(t, e ? l : a), t._enterResolve === o && (yd(t, e ? d : c), hd(i) || Cd(t, r, g, o));
		});
	};
	return s(t, {
		onBeforeEnter(e) {
			md(v, [e]), yd(e, a), yd(e, o);
		},
		onBeforeAppear(e) {
			md(C, [e]), yd(e, l), yd(e, u);
		},
		onEnter: O(!1),
		onAppear: O(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && D(e, t);
			};
			e._leaveResolve = n, yd(e, f), e._enterCancelled ? (yd(e, p), ef(e)) : (ef(e), yd(e, p)), xd(() => {
				e._leaveResolve === n && (bd(e, f), yd(e, m), hd(x) || Cd(e, r, _, n));
			}), md(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), md(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), md(T, [e]);
		},
		onLeaveCancelled(e) {
			D(e), md(S, [e]);
		}
	});
}
function _d(e) {
	if (e == null) return null;
	if (v(e)) return [vd(e.enter), vd(e.leave)];
	{
		let t = vd(e);
		return [t, t];
	}
}
function vd(e) {
	return F(e);
}
function yd(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[dd] || (e[dd] = /* @__PURE__ */ new Set())).add(t);
}
function bd(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[dd];
	n && (n.delete(t), n.size || (e[dd] = void 0));
}
function xd(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var Sd = 0;
function Cd(e, t, n, r) {
	let i = e._endId = ++Sd, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = wd(e, t);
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
function wd(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${ld}Delay`), a = r(`${ld}Duration`), o = Td(i, a), s = r(`${ud}Delay`), c = r(`${ud}Duration`), l = Td(s, c), u = null, d = 0, f = 0;
	t === ld ? o > 0 && (u = ld, d = o, f = a.length) : t === ud ? l > 0 && (u = ud, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? ld : ud : null, f = u ? u === ld ? a.length : c.length : 0);
	let p = u === ld && /\b(?:transform|all)(?:,|$)/.test(r(`${ld}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Td(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => Ed(t) + Ed(e[n])));
}
function Ed(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ef(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
var tf = /* @__PURE__ */ Symbol("_vod"), nf = /* @__PURE__ */ Symbol("_vsh"), rf = {
	name: "show",
	beforeMount(e, { value: t }, n) {
		e[tf] = sf(e, n);
		let { transition: r } = n;
		r && t ? r.beforeEnter(e) : af(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), af(e, !0), r.enter(e)) : r.leave(e, () => {
			af(e, !1);
		}) : af(e, t));
	},
	beforeUnmount(e, { value: t }) {
		af(e, t);
	}
};
function af(e, t) {
	e.style.display = t ? e[tf] : "none", e[nf] = !t;
}
var of;
function sf(e, { props: t }) {
	let n = e.style.display, r = t && t.style;
	return n === "none" && r && (uf(of ||= document.createElement("div"), null, r), n = of.style.display, of.style.cssText = ""), n === "none" ? "" : n;
}
var cf = /* @__PURE__ */ Symbol(""), lf = /(?:^|;)\s*display\s*:/;
function uf(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? ff(r, t, "");
			}
			else for (let e in t) n[e] ?? ff(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? ff(r, i, "") : gf(e, i, !g(t) && t ? t[i] : void 0, o) || ff(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[cf];
			e && (n += ";" + e), r.cssText = n, a = lf.test(n);
		}
	} else t && e.removeAttribute("style");
	tf in e && (i && t === n || (e[tf] = a ? r.display : ""), e[nf] && (r.display = "none"));
}
var df = /\s*!important$/;
function ff(e, t, n) {
	if (d(n)) n.forEach((n) => ff(e, t, n));
	else if (n ??= "", t.startsWith("--")) df.test(n) ? e.setProperty(t, n.replace(df, ""), "important") : e.setProperty(t, n);
	else {
		let r = hf(e, t);
		df.test(n) ? e.setProperty(j(r), n.replace(df, ""), "important") : e[r] = n;
	}
}
var pf = [
	"Webkit",
	"Moz",
	"ms"
], mf = {};
function hf(e, t) {
	let n = mf[t];
	if (n) return n;
	let r = k(t);
	if (r !== "filter" && r in e) return mf[t] = r;
	r = ee(r);
	for (let n = 0; n < pf.length; n++) {
		let i = pf[n] + r;
		if (i in e) return mf[t] = i;
	}
	return t;
}
function gf(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var _f = "http://www.w3.org/1999/xlink";
function vf(e, t, n, r, i, a = ce(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(_f, t.slice(6, t.length)) : e.setAttributeNS(_f, t, n) : n == null || a && !le(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function yf(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? rd(n) : n);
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
		r === "boolean" ? n = le(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
var bf = /* @__PURE__ */ Symbol("_vei");
function xf(e, t, n, r, i = null) {
	let a = e[bf] || (e[bf] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = wf(t);
		r ? function(e, t, n, r) {
			e.addEventListener(t, n, r);
		}(e, n, a[t] = tp(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var Sf = /(Once|Passive|Capture)$/, Cf = /^on:?(?:Once|Passive|Capture)$/;
function wf(e) {
	let t, n;
	for (; (n = e.match(Sf)) && !Cf.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : j(e.slice(2)), t];
}
var Tf = 0, Ef = /* @__PURE__ */ Promise.resolve(), ep = () => Tf ||= (Ef.then(() => Tf = 0), Date.now());
function tp(e, t) {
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
				e && ri(e, t, 5, a);
			}
		} else ri(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ep(), n;
}
var np = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, rp = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[dd];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? uf(e, n, r) : a(t) ? o(t) || xf(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : ip(e, t, r, c)) ? (yf(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || vf(e, t, r, c, s, t !== "value")) : e._isVueCE && (ap(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? yf(e, k(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), vf(e, t, r, c));
};
function ip(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && np(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return np(t) && g(n) ? !1 : t in e;
}
function ap(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = k(t);
	return Array.isArray(n) ? n.some((e) => k(e) === r) : Object.keys(n).some((e) => k(e) === r);
}
var op = /* @__PURE__ */ new WeakMap(), sp = /* @__PURE__ */ new WeakMap(), cp = /* @__PURE__ */ Symbol("_moveCb"), lp = /* @__PURE__ */ Symbol("_enterCb"), up = /* @__PURE__ */ new WeakMap(), dp = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, pd, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = uu(), r = ha(), i, a, o, s, c = () => (s === void 0 && (s = i.length > 0 && vp(i[0].el, n.vnode.el, pp(e))), s);
		return ho(() => {
			if (up.delete(n), !c()) {
				i = [], o = void 0;
				return;
			}
			let t = pp(e);
			i.forEach(fp);
			let r = o && function(e, t) {
				let n = e.find((e) => e.willMove() && e.item.contains(t));
				return n && hp(n.item, n);
			}(o, n.vnode.el);
			o = void 0, i.forEach((e) => function(e, t) {
				sp.set(e, hp(e.el, t));
			}(e, r));
			let a = i.filter(mp);
			ef(n.vnode.el), a.forEach((e) => {
				let n = e.el, r = n.style;
				yd(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[cp] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[cp] = null, bd(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let l = /* @__PURE__ */ fr(e), u = gd(l), d = l.tag || q;
			if (i = [], s = void 0, a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[nf] && (i.push(t), xa(t, ya(t, u, r, n)), op.set(t, hp(t.el)));
			}
			a = t.default ? Sa(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && xa(t, ya(t, u, r, n));
			}
			return i.length && (o = gp(n), up.set(n, c)), Z(d, null, a);
		};
	}
});
function fp(e) {
	let t = e.el;
	t[cp] && t[cp](), t[lp] && t[lp]();
}
function pp(e) {
	return e.moveClass || `${e.name || "v"}-move`;
}
function mp(e) {
	let t = op.get(e), n = sp.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), Number.isFinite(o) && o !== 0 || (o = 1), Number.isFinite(s) && s !== 0 || (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function hp(e, t) {
	let n = e.getBoundingClientRect();
	return {
		left: n.left - (t ? t.left : 0),
		top: n.top - (t ? t.top : 0)
	};
}
function gp(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let r = up.get(n);
		if (r) {
			let i = _p(n.vnode.el, e.vnode.el);
			i && (t ||= []).push(s(hp(i), {
				item: i,
				willMove: r
			}));
		}
	}
	return t;
}
function _p(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
}
function vp(e, t, n) {
	let r = e.cloneNode(), i = e[dd];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = wd(r);
	return a.removeChild(r), o;
}
var yp = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], bp = {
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
	exact: (e, t) => yp.some((n) => e[`${n}Key`] && !t.includes(n))
}, xp = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = bp[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Sp = /* @__PURE__ */ s({ patchProp: rp }, cd), Cp, wp = ((...e) => {
	let t = (Cp ||= function(e) {
		return rl(e);
	}(Sp)).createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = g(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Tp(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Tp(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// games/shared/club.ts
var Ep = ["🔥", "💀"], em = [
	.5,
	.3,
	.2
], tm = (e, t) => Math.floor(e * (em[t - 1] ?? 0) + 1e-9);
function nm(e, t, n, r) {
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
var rm = (e, t, n, r = `${Number((n / t).toFixed(2))}x`) => n === t ? nm(e, 0, "") : nm(e, n / t, r, n > t), im = 3e3;
function am(e) {
	let t = 0, n = 0, r = 0;
	async function i(e) {
		let n = t, r = await e();
		s.data && r.serverNow < s.data.serverNow || (s.data = r, !s.pending && n === t && (s.coins = r.coins, s.records = r.records));
	}
	let a = () => i(() => e.state()).catch(() => {}), o = () => void (document.hidden || a()), s = /* @__PURE__ */ ar({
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
					r && (s.records[e] = rm(s.records[e], n, i)), o();
				},
				leave: o,
				cancel() {
					r && (s.coins += n), o();
				}
			};
		},
		watch() {
			return n++ || (o(), r = window.setInterval(o, im), document.addEventListener("visibilitychange", o)), () => {
				--n || (clearInterval(r), document.removeEventListener("visibilitychange", o));
			};
		}
	});
	return s;
}
var om = Symbol("club"), sm = () => ia(om, void 0), cm = { class: "flex gap-2" }, lm = ["aria-label"], um = ["aria-pressed", "onClick"], dm = {
	class: "grid flex-1 grid-cols-4 gap-2",
	role: "group",
	"aria-label": "Your bet"
}, fm = [
	"aria-pressed",
	"disabled",
	"onClick"
], pm = ["disabled"], mm = /* @__PURE__ */ wa({
	__name: "BetPicker",
	props: /*@__PURE__*/ function(e, t) {
		return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, os(e), os(t));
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
		let t = ws(e, "modelValue"), n = ws(e, "auto"), r = sm(), i = /* @__PURE__ */ G(!1);
		return (a, o) => (J(), Y("div", cm, [i.value ? (J(), Y("div", {
			key: 0,
			class: "grid flex-1 auto-cols-fr grid-flow-col gap-1.5",
			role: "group",
			"aria-label": e.autoLabel
		}, [(J(!0), Y(q, null, Eo([0, ...e.autos], (t) => (J(), Y("button", {
			key: t,
			type: "button",
			class: z(["min-h-11 rounded-full border-[3px] border-black text-sm font-black", n.value === t ? "bg-black text-white" : "bg-white"]),
			"aria-pressed": n.value === t,
			onClick: (e) => function(e) {
				n.value = e, i.value = !1;
			}(t)
		}, U(t ? e.autoText(t) : "Off"), 11, um))), 128))], 8, lm)) : (J(), Y(q, { key: 1 }, [
			X("div", dm, [(J(!0), Y(q, null, Eo(e.bets, (n) => (J(), Y("button", {
				key: n,
				type: "button",
				class: z(["min-h-11 rounded-xl border-[3px] border-black font-black", [t.value === n ? "bg-black text-white" : "bg-white", K(r)?.data && K(r).coins < n && "opacity-40"]]),
				"aria-pressed": t.value === n,
				disabled: e.disabled,
				onClick: (e) => t.value = n
			}, U(n), 11, fm))), 128))]),
			e.autos ? (J(), Y("button", {
				key: 0,
				type: "button",
				class: z(["min-h-11 w-20 rounded-full border-[3px] border-black text-sm leading-tight font-black", n.value ? "bg-greeny" : "bg-white"]),
				disabled: e.disabled,
				onClick: o[0] ||= (e) => i.value = !0
			}, [
				o[1] ||= Q(" Auto", -1),
				o[2] ||= X("br", null, null, -1),
				Q(U(n.value ? e.autoText(n.value) : "off"), 1)
			], 10, pm)) : $("", !0),
			es(a.$slots, "default")
		], 64))]));
	}
}), hm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function gm(e, t = 8) {
	if (!e || hm()) return;
	let n = Array.from({ length: 9 }, (e, n) => {
		let r = t * (1 - n / 8);
		return { transform: `translate(${(n % 2 ? 1 : -1) * r}px, ${(n % 3 ? .5 : -.5) * r}px)` };
	});
	e.animate(n, { duration: 380 });
}
function _m(e, t = .5) {
	e && !hm() && e.animate([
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
var vm = {
	mounted: (e) => _m(e),
	updated: (e, { value: t, oldValue: n }) => {
		t !== n && _m(e, .8);
	}
}, ym = /* @__PURE__ */ wa({
	__name: "ConfettiLayer",
	setup(e, { expose: t }) {
		let n = /* @__PURE__ */ G(), r = [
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
		return go(() => cancelAnimationFrame(a)), t({ burst: function(e = .5, t = .5, c = 80, l = r) {
			let u = n.value;
			if (u && !hm()) {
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
		} }), (e, t) => (J(), Y("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "pointer-events-none absolute inset-0 z-20 h-full w-full",
			"aria-hidden": "true"
		}, null, 512));
	}
}), bm = {
	key: 0,
	role: "alert",
	class: "pointer-events-none absolute inset-x-0 bottom-full z-40 mx-auto mb-3 w-fit max-w-[92%] rounded-2xl border-[3px] border-black bg-white px-4 py-1.5 text-center font-black text-red-700 shadow-cartoon"
}, xm = /* @__PURE__ */ wa({
	__name: "GameError",
	props: { text: {} },
	setup(e) {
		return (t, n) => e.text ? (J(), Y("p", bm, U(e.text), 1)) : $("", !0);
	}
});
// games/shared/shareCard.ts
function Sm(e) {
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
async function Cm(e) {
	if (navigator.canShare?.({ files: [e] })) return navigator.share({ files: [e] }).catch(() => {});
	let t = document.createElement("a");
	t.href = URL.createObjectURL(e), t.download = e.name, t.click(), setTimeout(() => URL.revokeObjectURL(t.href), 1e4);
}
// games/shared/ClubNews.vue?vue&type=script&setup=true&lang.ts
var wm = { key: 0 }, Tm = {
	key: 0,
	class: "text-sm font-bold"
}, Em = { class: "mt-2 space-y-1" }, eh = { class: "truncate" }, th = {
	key: 0,
	class: "font-bold"
}, nh = { class: "space-y-1" }, rh = { class: "min-w-0 flex-1 truncate" }, ih = { key: 0 }, ah = { class: "min-w-14 text-right font-tusker-7600 text-xl leading-none" }, oh = { class: "space-y-1" }, sh = { class: "min-w-0 flex-1 py-1 leading-tight" }, ch = { class: "block truncate" }, lh = { class: "text-emerald-700" }, uh = [
	"disabled",
	"aria-label",
	"onClick"
], dh = {
	key: 0,
	class: "font-bold"
}, fh = {
	key: 3,
	role: "alert",
	class: "mt-2 font-bold text-red-700"
}, ph = /* @__PURE__ */ wa({
	__name: "ClubNews",
	props: { club: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ G(""), r = /* @__PURE__ */ G(), i = (e) => e > 0 ? `+${e}` : String(e);
		async function a(e) {
			n.value = "", await e.catch((e) => n.value = e.message);
		}
		let o = (e, n) => a(t.club.react(e, n));
		return sa(() => t.club.data?.best?.id, async () => {
			let e = t.club.data?.best;
			r.value = e && await Sm(e);
		}, { immediate: !0 }), (t, a) => e.club.data ? (J(), Y("div", wm, [
			e.club.data.lastWeek ? (J(), Y("p", Tm, " Last week: 👑 " + U(e.club.data.lastWeek.best ?? "nobody") + ", 🤡 " + U(e.club.data.lastWeek.worst ?? "nobody"), 1)) : $("", !0),
			X("ol", Em, [(J(!0), Y(q, null, Eo(e.club.data.week, (t, n) => (J(), Y("li", {
				key: n,
				class: z(["flex justify-between rounded-xl border-2 border-black px-3 py-1 font-black", t.mine ? "bg-yellowy" : "bg-white"])
			}, [X("span", eh, U(n === 0 && t.profit > 0 ? "👑" : n === e.club.data.week.length - 1 && t.profit < 0 ? "🤡" : `${n + 1}.`) + " " + U(t.mine ? "You" : t.name), 1), X("span", { class: z(["tabular-nums", t.profit > 0 ? "text-emerald-700" : t.profit < 0 ? "text-red-700" : ""]) }, U(i(t.profit)), 3)], 2))), 128)), e.club.data.week.length ? $("", !0) : (J(), Y("li", th, "Nobody has played yet. The crown is free!"))]),
			e.club.data.best && r.value ? (J(), Y("button", {
				key: 1,
				type: "button",
				class: "mt-3 min-h-12 w-full rounded-xl border-[3px] border-black bg-pinky font-black shadow-cartoon active:translate-y-0.5",
				onClick: a[0] ||= (e) => K(Cm)(r.value)
			}, " Share my best win: " + U(e.club.data.best.text) + ", +" + U(e.club.data.best.won), 1)) : $("", !0),
			Object.keys(e.club.records).length ? (J(), Y(q, { key: 2 }, [a[1] ||= X("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "My records", -1), X("ul", nh, [(J(!0), Y(q, null, Eo(e.club.records, (e, t) => (J(), Y("li", {
				key: t,
				class: "flex items-center gap-2 rounded-xl border-2 border-black px-3 py-1 text-sm font-bold"
			}, [
				X("span", rh, U(t), 1),
				e.bestStreak > 1 ? (J(), Y("span", ih, U(e.bestStreak) + " wins in a row", 1)) : $("", !0),
				X("span", ah, U(e.text || "No win yet"), 1)
			]))), 128))])], 64)) : $("", !0),
			a[2] ||= X("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "Big wins", -1),
			X("ul", oh, [(J(!0), Y(q, null, Eo(e.club.data.wins, (e) => (J(), Y("li", {
				key: e.id,
				class: "flex items-center gap-2 rounded-xl border-2 border-black pl-3 text-sm font-bold"
			}, [X("span", sh, [X("span", ch, U(e.mine ? "You" : e.name) + ": " + U(e.text) + " on " + U(e.game), 1), X("span", lh, "+" + U(e.won), 1)]), (J(!0), Y(q, null, Eo(K(Ep), (t) => (J(), Y("button", {
				key: t,
				type: "button",
				class: z(["min-h-11 min-w-11 rounded-lg disabled:opacity-60", e.reactions[t].includes("You") && "bg-yellowy"]),
				disabled: e.mine,
				"aria-label": `${t} from ${e.reactions[t].join(", ") || "nobody"}`,
				onClick: (n) => o(e.id, t)
			}, U(t) + U(e.reactions[t].length || ""), 11, uh))), 128))]))), 128)), e.club.data.wins.length ? $("", !0) : (J(), Y("li", dh, "No big wins yet."))]),
			n.value ? (J(), Y("p", fh, U(n.value), 1)) : $("", !0)
		])) : $("", !0);
	}
}), mh = {
	key: 0,
	class: "col-start-2 row-start-3 flex min-h-0 flex-col bg-white"
}, hh = {
	key: 0,
	class: "mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-2xl border-[3px] border-black p-3",
	"aria-label": "The club"
}, gh = { class: "mt-auto pt-2 text-center text-sm font-bold text-black/60" }, _h = /* @__PURE__ */ wa({
	__name: "ClubSide",
	props: { keys: {} },
	setup(e) {
		let t = sm(), n = window.matchMedia("(min-width: 64rem)"), r = /* @__PURE__ */ G(n.matches), i = () => r.value = n.matches;
		return po(() => n.addEventListener("change", i)), go(() => n.removeEventListener("change", i)), (n, i) => r.value ? (J(), Y("div", mh, [K(t)?.data ? (J(), Y("section", hh, [i[0] ||= X("h2", { class: "font-tusker-7600 text-2xl uppercase" }, "This week", -1), Z(ph, { club: K(t) }, null, 8, ["club"])])) : $("", !0), X("p", gh, U(e.keys), 1)])) : $("", !0);
	}
}), vh = {
	key: 0,
	role: "dialog",
	"aria-label": "The club",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
}, yh = { class: "flex items-center justify-between" }, bh = /* @__PURE__ */ wa({
	__name: "ClubSheet",
	props: { club: {} },
	emits: ["close", "howTo"],
	setup(e) {
		return (t, n) => (J(), Y("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: n[2] ||= xp((e) => t.$emit("close"), ["self"])
		}, [e.club.data ? (J(), Y("div", vh, [
			X("div", yh, [n[3] ||= X("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "This week", -1), X("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			Z(ph, { club: e.club }, null, 8, ["club"]),
			X("button", {
				type: "button",
				class: "mt-3 min-h-11 w-full font-black underline",
				onClick: n[1] ||= (e) => t.$emit("howTo")
			}, "How to play")
		])) : $("", !0)]));
	}
}), xh = ["aria-pressed"], Sh = {
	viewBox: "0 0 24 24",
	class: "size-6",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, Ch = ["d"], wh = /* @__PURE__ */ wa({
	__name: "SoundButton",
	props: { sound: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ G(t.sound.muted);
		function r() {
			t.sound.unlock(), n.value = t.sound.muted = !n.value;
		}
		return (e, t) => (J(), Y("button", {
			type: "button",
			class: "flex size-11 items-center justify-center rounded-full border-[3px] border-black bg-white",
			"aria-pressed": !n.value,
			"aria-label": "Sound",
			onClick: r
		}, [(J(), Y("svg", Sh, [t[0] ||= X("path", {
			d: "M4 9v6h4l5 4V5L8 9z",
			fill: "currentColor"
		}, null, -1), X("path", { d: n.value ? "m17 9 5 6m0-6-5 6" : "M17 9a4 4 0 0 1 0 6m2.5-8.5a8 8 0 0 1 0 11" }, null, 8, Ch)]))], 8, xh));
	}
}), Th = { class: "relative z-50 shrink-0 lg:col-start-2 lg:row-start-1 lg:bg-white" }, Eh = { class: "relative" }, eg = {
	key: 0,
	class: "flex h-11 items-center gap-2 px-2 pb-1"
}, tg = {
	class: "flex items-center gap-1.5 rounded-full border-[3px] border-black bg-white py-0.5 pr-3 pl-1 font-black tabular-nums",
	"aria-label": "My coins"
}, ng = ["aria-label"], rg = { class: "block truncate" }, ig = ["aria-label", "onClick"], ag = { class: "pointer-events-none fixed inset-0 z-50" }, og = {
	key: 0,
	class: "absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-center font-tusker-7600 text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]",
	role: "status"
}, sg = { class: "text-5xl" }, cg = { class: "text-8xl" }, lg = {
	key: 3,
	class: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5"
}, ug = {
	role: "dialog",
	"aria-label": "How to play",
	class: "w-full max-w-sm rounded-2xl border-[3px] border-black bg-white p-5 text-center shadow-cartoon"
}, dg = { class: "mt-2 space-y-2 text-left font-bold" }, fg = { class: "font-tusker-7600 text-2xl leading-none" }, pg = "nullos.games.jackpot", mg = /* @__PURE__ */ wa({
	__name: "GameHeader",
	props: {
		sound: {},
		game: {},
		howTo: {},
		quiet: { type: Boolean }
	},
	setup(e) {
		let t = e, n = sm(), r = /* @__PURE__ */ G(!1), i = /* @__PURE__ */ G(), a = /* @__PURE__ */ G(), o = /* @__PURE__ */ G(), s = 0, c = 0, l = 0, u, d = !1, f = /* @__PURE__ */ new Set(), p = `nullos.games.seen.${t.game.id}`, m = /* @__PURE__ */ G(localStorage.getItem(p) !== "1");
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
		let v = Tu(() => n?.data);
		sa(v, (e) => {
			if (!e) return;
			let t = e.wins.find((e) => !e.mine && e.id > (u ?? 1e400));
			t && g(`${t.name} hit ${t.text} on ${t.game}! +${t.won}`, t), u = Math.max(u ?? 0, ...e.wins.map((e) => e.id));
			let n = e.wins.filter((e) => e.mine).flatMap((e) => Ep.flatMap((t) => e.reactions[t].map((n) => ({
				key: `${e.id} ${t} ${n}`,
				text: `${n} ${t} your ${e.text}`
			})))), r = n.find((e) => !f.has(e.key));
			r && d && g(r.text), f = new Set(n.map((e) => e.key)), d = !0;
		}), sa([
			v,
			() => t.quiet,
			m
		], () => {
			let e = v.value?.jackpot, n = e?.shares.find((e) => e.mine)?.won;
			!n || t.quiet || m.value || localStorage.getItem(pg) === e.day || (localStorage.setItem(pg, e.day), o.value = {
				text: "Your part of the jackpot!",
				won: n
			}, a.value = void 0, t.sound.win(!0), i.value?.burst(.5, .4, 400), clearTimeout(c), c = window.setTimeout(() => o.value = void 0, 5e3));
		});
		let y = Tu(() => n?.records[t.game.title]), b, x = !1;
		sa([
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
		return po(() => {
			document.addEventListener("touchstart", S, { passive: !0 }), document.addEventListener("keydown", w), document.addEventListener("click", T), E = n?.watch();
		}), go(() => {
			document.removeEventListener("touchstart", S), document.removeEventListener("keydown", w), document.removeEventListener("click", T), clearTimeout(s), clearTimeout(c), E?.();
		}), (t, s) => (J(), Y("div", Th, [
			X("div", Eh, [es(t.$slots, "default"), Z(wh, {
				sound: e.sound,
				class: "absolute top-1/2 right-2 -translate-y-1/2"
			}, null, 8, ["sound"])]),
			K(n)?.data ? (J(), Y("div", eg, [
				X("p", tg, [s[4] ||= X("span", {
					class: "size-5 rounded-full border-2 border-black bg-gold",
					"aria-hidden": "true"
				}, null, -1), Q(U(K(n).coins.toLocaleString("en-CA")), 1)]),
				y.value && y.value.streak > 1 ? ta((J(), Y("p", {
					key: 0,
					class: "-ml-1 shrink-0 text-sm font-black tabular-nums",
					"aria-label": `${y.value.streak} wins in a row`
				}, [Q(" 🔥" + U(y.value.streak), 1)], 8, ng)), [[K(vm), y.value.streak]]) : $("", !0),
				ta((J(), Y("button", {
					type: "button",
					class: "relative min-w-0 flex-1 rounded-full border-[3px] border-black bg-pinky py-0.5 text-center text-sm leading-6 font-black tabular-nums after:absolute after:-inset-y-2 after:inset-x-0",
					onClick: _
				}, [X("span", rg, "Jackpot " + U(K(n).data.pot.toLocaleString("en-CA")), 1)])), [[K(vm), K(n).data.pot]]),
				X("button", {
					type: "button",
					class: "relative rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black after:absolute after:-inset-2 lg:hidden",
					onClick: s[0] ||= (e) => r.value = !0
				}, " 👑 Club "),
				X("button", {
					type: "button",
					class: "hidden rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black lg:block",
					onClick: s[1] ||= (e) => m.value = !0
				}, " How to play ")
			])) : $("", !0),
			a.value ? ta((J(), Y("div", {
				key: a.value.key,
				class: z(["absolute inset-x-2 top-full mt-1 flex items-center gap-1 rounded-2xl border-[3px] border-black pl-3 shadow-cartoon", a.value.best ? "bg-yellowy" : "bg-white"]),
				role: "status"
			}, [X("span", { class: z(["min-w-0 flex-1 py-2 leading-tight", a.value.best ? "pr-3 text-center font-tusker-7600 text-2xl uppercase" : "text-sm font-black"]) }, U(a.value.text), 3), a.value.win ? (J(!0), Y(q, { key: 0 }, Eo(K(Ep), (e) => (J(), Y("button", {
				key: e,
				type: "button",
				class: "size-11 text-2xl",
				"aria-label": `Send ${a.value.win.name} ${e}`,
				onClick: (t) => function(e) {
					let { win: t } = a.value;
					a.value = void 0, n.react(t.id, e).catch(() => {});
				}(e)
			}, U(e), 9, ig))), 128)) : $("", !0)], 2)), [[K(vm), a.value.key]]) : $("", !0),
			X("div", ag, [o.value ? (J(), Y("div", og, [ta((J(), Y("span", sg, [Q(U(o.value.text), 1)])), [[K(vm), o.value.won]]), ta((J(), Y("span", cg, [Q("+" + U(o.value.won), 1)])), [[K(vm), o.value.won]])])) : $("", !0), Z(ym, {
				ref_key: "confetti",
				ref: i
			}, null, 512)]),
			r.value && K(n) ? (J(), Sl(bh, {
				key: 2,
				club: K(n),
				onClose: s[2] ||= (e) => r.value = !1,
				onHowTo: s[3] ||= (e) => (r.value = !1, m.value = !0)
			}, null, 8, ["club"])) : $("", !0),
			m.value ? (J(), Y("div", lg, [X("div", ug, [
				s[5] ||= X("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "How to play", -1),
				X("ol", dg, [(J(!0), Y(q, null, Eo(e.howTo, (e, t) => (J(), Y("li", {
					key: t,
					class: "flex gap-3"
				}, [X("span", fg, U(t + 1), 1), X("span", null, U(e), 1)]))), 128))]),
				X("button", {
					type: "button",
					class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
					onClick: h
				}, " Let's go! ")
			])])) : $("", !0)
		]));
	}
}), hg = "nullos.games.muted";
function gg() {
	let e, t, n, r = localStorage.getItem(hg) === "1", i = () => e && !r && !document.hidden && e.state === "running" ? e : void 0;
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
			r = e, localStorage.setItem(hg, e ? "1" : "0"), r && o();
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
var _g = {
	id: "blow-the-shack",
	title: "Blow the Shack",
	route: "/blow-the-shack"
}, vg = [
	10,
	20,
	50,
	100
], yg = {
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
}, bg = {
	mini: 20,
	minor: 50,
	major: 200,
	grand: 500
}, xg = [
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
], Sg = (e) => typeof e == "string" && !(e in bg), Cg = (e) => typeof e == "number" ? e : bg[e], wg = {
	free: 20,
	climb: 22
}, Tg = (e, t) => e * (t ? wg[t] : 1), Eg = /* @__PURE__ */ new Map();
document.fonts.load("20px tusker-7600").then(() => Eg.clear(), () => {});
function e_(e, t) {
	let n = Math.max(16, Math.round(t)), r = `${e} ${n}`, i = Eg.get(r);
	if (!i) {
		Eg.size > 80 && Eg.clear(), i = document.createElement("canvas"), i.width = i.height = n;
		let t = i.getContext("2d");
		t.scale(n / 100, n / 100), t.translate(50, 50), t.lineJoin = t.lineCap = "round", t.strokeStyle = "#000", t.lineWidth = 4, l_[e](t), Eg.set(r, i);
	}
	return i;
}
function t_(e, t, n) {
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
	t_(e, "#ff8fb8", () => r_(e, [-34, -10], [-36, -34], [-12, -24])), t_(e, "#ff8fb8", () => r_(e, [34, -10], [36, -34], [12, -24])), t_(e, "#ffb3d1", () => n_(e, 0, 8, 37, 33)), i_(e, -24, 18, 6, "#ff8fb8"), i_(e, 24, 18, 6, "#ff8fb8"), t_(e, "#ff8fb8", () => n_(e, 0, 14, 15, 11)), i_(e, -5, 14, 3), i_(e, 5, 14, 3), e.beginPath(), e.arc(0, 24, 10, .35, Math.PI - .35), e.stroke();
}
function o_(e) {
	t_(e, "#ffd23f", () => {
		e.moveTo(-34, 14), e.bezierCurveTo(-34, -40, 34, -40, 34, 14), e.closePath();
	}), t_(e, "#ffe98a", () => e.roundRect(-8, -31, 16, 44, 6)), t_(e, "#ffb01f", () => e.roundRect(-44, 11, 88, 13, 6)), e.fillStyle = "#ffffffa0", e.fillRect(-25, -8, 6, 14);
}
function s_(e) {
	for (let t of [-14, 14]) i_(e, t, -2, 5), i_(e, t - 1.5, -4, 1.8, "#fff");
}
function c_(e, t, n, r) {
	t_(e, t, () => e.rect(-32, -8, 64, 50)), e.save(), e.beginPath(), e.rect(-30, -6, 60, 46), e.clip(), r(), e.restore(), t_(e, n, () => r_(e, [-44, -6], [0, -44], [44, -6])), t_(e, "#5b3216", () => e.roundRect(-10, 12, 20, 30, [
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
		t_(e, "#5c6784", () => r_(e, [-36, 0], [-40, -44], [-10, -24])), t_(e, "#5c6784", () => r_(e, [36, 0], [40, -44], [10, -24])), t_(e, "#7d8aa8", () => r_(e, [-38, -4], [-14, -27], [14, -27], [38, -4], [30, 22], [0, 44], [-30, 22])), t_(e, "#e3e8f2", () => n_(e, 0, 22, 19, 17)), e.lineWidth = 3;
		for (let t of [-1, 1]) e.fillStyle = "#ffe927", e.beginPath(), n_(e, t * 16, -5, 8, 6, t * .35), e.fill(), e.stroke(), i_(e, t * 14, -4, 3);
		t_(e, "#222", () => n_(e, 0, 11, 8, 6)), t_(e, "#8c1d2f", () => n_(e, 0, 29, 9, 6)), e.fillStyle = "#fff";
		for (let t of [-5, 5]) e.beginPath(), r_(e, [t - 3, 24], [t + 3, 24], [t, 30]), e.fill();
	},
	brickPig(e) {
		a_(e), t_(e, "#ffc233", () => r_(e, [-23, -18], [-27, -45], [-11, -32], [0, -48], [11, -32], [27, -45], [23, -18])), i_(e, 0, -27, 4, "#ff3d6e"), e.fillStyle = "#111", e.beginPath(), e.roundRect(-26, -10, 22, 14, 5), e.roundRect(4, -10, 22, 14, 5), e.rect(-6, -8, 12, 4), e.fill(), e.fillStyle = "#ffffff90", e.fillRect(-21, -7, 7, 3), e.fillRect(9, -7, 7, 3);
	},
	woodPig(e) {
		a_(e), s_(e), t_(e, "#e0413a", () => {
			e.moveTo(-28, -14), e.quadraticCurveTo(-24, -45, 0, -45), e.quadraticCurveTo(24, -45, 28, -14), e.closePath();
		}), t_(e, "#fff", () => e.roundRect(-31, -21, 62, 11, 5));
	},
	strawPig(e) {
		a_(e), s_(e), t_(e, "#ffd86b", () => {
			e.moveTo(-19, -18), e.quadraticCurveTo(-17, -43, 0, -43), e.quadraticCurveTo(17, -43, 19, -18), e.closePath();
		}), t_(e, "#ffd86b", () => n_(e, 0, -17, 40, 7)), e.fillStyle = "#5fd0b4", e.fillRect(-17, -29, 34, 6);
	},
	pint(e) {
		t_(e, "#21100a", () => r_(e, [-25, -22], [25, -22], [18, 42], [-18, 42])), t_(e, "#fff1cf", () => {
			e.moveTo(-28, -18), e.bezierCurveTo(-36, -38, -14, -42, -10, -34), e.bezierCurveTo(-4, -48, 14, -44, 13, -34), e.bezierCurveTo(26, -42, 35, -28, 27, -18), e.closePath();
		}), e.strokeStyle = "#ffffff70", e.lineWidth = 5, e.beginPath(), e.moveTo(-15, -8), e.lineTo(-11, 28), e.stroke();
	},
	brick(e) {
		for (let [t, n] of [
			[-40, 6],
			[2, 6],
			[-19, -22]
		]) t_(e, "#e0563f", () => e.roundRect(t, n, 38, 25, 4)), e.fillStyle = "#ffffff50", e.fillRect(t + 5, n + 5, 26, 5);
	},
	log(e) {
		for (let [t, n] of [
			[-20, 16],
			[20, 16],
			[0, -14]
		]) {
			t_(e, "#8a5128", () => n_(e, t, n, 20, 20)), e.lineWidth = 2.5, e.strokeStyle = "#8a5128", i_(e, t, n, 14, "#e8b878");
			for (let r of [9, 4]) e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.stroke();
			e.lineWidth = 4, e.strokeStyle = "#000";
		}
	},
	hay(e) {
		t_(e, "#ffd23f", () => e.roundRect(-38, -20, 76, 50, 10)), e.strokeStyle = "#d99a1c", e.lineWidth = 3;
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
	e.drawImage(e_(D, 92 * r), E - 46 + (d >= 0 ? Math.sin(i / 40) * 2 : 0), w - 52 - 92 * (g.length ? .95 : T * .72) + Math.sin(i / 500) * 3, 92, 92), e.lineWidth = 4, e.fillStyle = "#a3492c", e.beginPath(), e.moveTo(C - 15, w - 8), e.lineTo(C + 26, w - 54), e.lineTo(C + x - 26, w - 54), e.lineTo(C + x + 15, w - 8), e.closePath(), e.fill(), e.stroke(), e.fillStyle = "#8a5128", e.beginPath(), e.roundRect(C - 11, w - 10, x + 22, S + 22, 12), e.fill(), e.stroke(), e.fillStyle = "#2a1408", e.beginPath(), e.roundRect(C + x * .17, w - 47, x * .66, 34, 9), e.fill(), e.stroke(), m_(e, v, t / 2, w - 29, Math.min(24, x * 1.05 / Math.max(8, v.length)), "#ffe927");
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
			e.drawImage(e_(d, b * .9 * r), n + (b - x) / 2, g + (b - x * S) / 2, x, x * S), e.globalAlpha = 1;
		}
		t && (e.fillStyle = "rgba(80,40,10,.35)", e.fillRect(n - 1, w, 2, S));
	}
	m?.forEach((t, n) => {
		t && __(e, C + n % 5 * b, w + Math.floor(n / 5) * b, b, t, h[n]);
	}), e.restore(), e.lineWidth = 4, e.strokeStyle = "#000", e.beginPath(), e.roundRect(C, w, x, S, 8), e.stroke(), g.forEach((t, n) => {
		let i = d_(_ * 1.6 - n * .12);
		if (!i) return;
		let a = E + (C + (t % 5 + .5) * b - E) * i, o = w - 80 + (w + (Math.floor(t / 5) + .5) * b - w + 80) * i - Math.sin(i * Math.PI) * 60;
		e.save(), e.translate(a, o), e.rotate((1 - i) * 9), e.drawImage(e_("hat", b * .9 * r), -b * .45, -b * .45, b * .9, b * .9), e.restore();
	}), a.hud && h_(e, t, a.hud);
}
function y_(e, t, n, r, i, a, o, s, c) {
	p_(e, t, n, i, 0), e.fillStyle = `rgba(8,6,40,${d_(a / xg.length) * .75})`, e.fillRect(0, 0, t, n);
	let l = Math.min(t * .6, 260), u = t * .6 - l / 2, d = n * .62, f = (e) => d - (e - a) * 50;
	e.lineWidth = 4, e.lineJoin = "round", e.strokeStyle = "#000";
	let p = f(-.5);
	p < n && (e.fillStyle = "#5fae5c", e.fillRect(0, p, t, n - p), e.beginPath(), e.moveTo(0, p), e.lineTo(t, p), e.stroke());
	let m = f(xg.length - .5);
	m > -90 && (e.fillStyle = "#ff61a8", e.beginPath(), e.moveTo(u - 18, m), e.lineTo(u + l / 2, m - 76), e.lineTo(u + l + 18, m), e.closePath(), e.fill(), e.stroke()), xg.forEach(({ prize: t }, r) => {
		let c = f(r) - 25;
		if (c > n || c < -50) return;
		let d = Math.round(a) === r;
		e.globalAlpha = o && !d ? .45 : 1, e.fillStyle = d && (!o || Math.floor(i / 120) % 2) ? "#ffe927" : typeof t == "number" ? t >= 250 ? "#ffc233" : t >= 100 ? "#70acfe" : "#fff1cf" : Sg(t) ? "#5fd0b4" : t === "grand" ? "#ff6161" : "#ff9cdd", e.fillRect(u, c, l, 50), e.strokeRect(u, c, l, 50);
		for (let t of [u + 13, u + l - 25]) e.fillStyle = d ? "#fff" : "#33406e", e.fillRect(t, c + 14, 12, 20), e.lineWidth = 2, e.strokeRect(t, c + 14, 12, 20), e.lineWidth = 4;
		m_(e, function(e, t) {
			return typeof e == "number" ? String(e * t) : Sg(e) ? f_[e] : `${e} ${Cg(e) * t}`;
		}(t, s).toUpperCase(), u + l / 2, c + 25, d ? 26 : 21), e.globalAlpha = 1;
	}), e.save(), e.translate(u - 32, d + Math.sin(a * Math.PI * 2) * 4), e.rotate(o ? 0 : Math.sin(a * Math.PI * 2) * .12), e.drawImage(e_("wolf", 96 * r), -48, -48, 96, 96), e.restore(), e.fillStyle = "rgba(8,6,40,.85)", e.fillRect(0, 0, t, 90), h_(e, t, c);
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
		e.save(), e.translate(d + (a % 5 + .5) * u + s * t * .7, p + (Math.floor(a / 5) + .5) * u - s * n * .45), e.rotate(s * 7), e.drawImage(e_(b_[i], c * r), -c / 2, -c / 2, c, c), e.restore();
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
		e.drawImage(e_("wolf", m * r), -m / 2 * o, -m / 2 * o, m * o, m * o), e.restore();
	}
	h_(e, t, s);
}
// games/blow-the-shack/SymbolPicture.vue
var S_ = /* @__PURE__ */ wa({
	__name: "SymbolPicture",
	props: { symbol: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ G();
		return po(() => n.value?.getContext("2d")?.drawImage(e_(t.symbol, 96), 0, 0)), (e, t) => (J(), Y("canvas", {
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
}, T1 = { class: "w-14 text-right text-sm tabular-nums" }, E1 = /* @__PURE__ */ wa({
	__name: "PrizeSheet",
	props: { bet: {} },
	emits: ["close"],
	setup(e) {
		let t = e, n = [
			"Symbols",
			"Bonuses",
			"Mansion"
		], r = /* @__PURE__ */ G("Symbols"), i = [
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
		}, s = xg.reduce((e, t) => e + t.weight, 0), c = (e) => e.toLocaleString("en-CA"), l = [...xg].reverse().map(({ prize: e, weight: n }) => {
			let r = Sg(e);
			return {
				prize: e,
				name: r ? f_[e] : typeof e == "string" ? e : "",
				perk: r ? a[e] : "",
				won: r ? "" : c(Cg(e) * t.bet),
				color: r ? "bg-purpley" : typeof e == "string" ? o[e] : "bg-[#fff1cf]",
				chance: `${Number((n / s * 100).toPrecision(2))}%`
			};
		});
		return (t, a) => (J(), Y("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: a[2] ||= xp((e) => t.$emit("close"), ["self"])
		}, [X("div", C_, [
			X("div", w_, [X("div", null, [a[3] ||= X("h2", { class: "font-tusker-7600 text-3xl leading-none text-yellowy uppercase [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill]" }, "Prizes", -1), X("p", T_, "In coins, for a bet of " + U(e.bet), 1)]), X("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black bg-white px-4 font-black text-black",
				onClick: a[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			X("div", E_, [(J(), Y(q, null, Eo(n, (e) => X("button", {
				key: e,
				type: "button",
				role: "tab",
				class: z(["min-h-11 rounded-xl font-black", r.value === e ? "bg-yellowy text-black" : "text-white"]),
				"aria-selected": r.value === e,
				onClick: (t) => r.value = e
			}, U(e), 11, e1)), 64))]),
			(J(), Y("div", {
				key: r.value,
				role: "tabpanel",
				"aria-label": r.value,
				class: "mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] font-bold"
			}, [r.value === "Symbols" ? (J(), Y(q, { key: 0 }, [
				X("div", n1, [X("table", r1, [X("thead", i1, [X("tr", null, [a[4] ||= X("th", { class: "py-1.5 pl-3 text-left text-sm" }, "Reels in a row", -1), (J(), Y(q, null, Eo(3, (e) => X("th", {
					key: e,
					class: "w-[22%] font-tusker-7600 text-xl font-normal"
				}, U(e + 2), 1)), 64))])]), X("tbody", null, [(J(!0), Y(q, null, Eo(K(yg), (t, n) => (J(), Y("tr", {
					key: n,
					class: "border-t-2 border-[#8a4f2a]/25 first:border-t-0"
				}, [X("td", a1, [Z(S_, {
					symbol: n,
					class: "size-11"
				}, null, 8, ["symbol"])]), (J(!0), Y(q, null, Eo(t, (t, n) => (J(), Y("td", {
					key: n,
					class: z(n === 2 ? "font-tusker-7600 text-2xl" : "text-lg")
				}, U(c(t * e.bet / 10)), 3))), 128))]))), 128))])])]),
				a[6] ||= X("p", { class: "mt-3 text-sm" }, "Start from the left reel. Every way to line up a symbol pays.", -1),
				X("div", o1, [Z(S_, {
					symbol: "wild",
					class: "size-14 shrink-0"
				}), a[5] ||= X("p", { class: "text-sm" }, "The wild house stands in for any symbol except hats and wolves.", -1)])
			], 64)) : r.value === "Bonuses" ? (J(), Y(q, { key: 1 }, [
				X("section", s1, [
					X("div", c1, [Z(S_, {
						symbol: "hat",
						class: "size-14 shrink-0"
					}), X("div", null, [X("h3", l1, U(K(6)) + " hats", 1), X("p", null, U(K(6)) + " free spins", 1)])]),
					a[8] ||= X("p", { class: "mt-2 text-sm" }, "Each hat upgrades the house on its spot:", -1),
					X("ol", u1, [(J(), Y(q, null, Eo(i, (e) => X("li", { key: e.name }, [(J(), Y("svg", d1, [
						X("path", {
							d: "M10 22h40v23H10z",
							fill: e.color
						}, null, 8, f1),
						X("path", {
							d: "M4 23 30 4l26 19z",
							fill: e.color
						}, null, 8, p1),
						a[7] ||= X("path", {
							d: "M25 31h10v14H25z",
							fill: "#3a1d0c"
						}, null, -1)
					])), Q(" " + U(e.name), 1)])), 64))]),
					a[9] ||= X("p", { class: "mt-2 text-sm" }, "Then the wolf blows them all down, and you win what's inside. Better houses hide bigger prizes.", -1),
					X("p", m1, U(K(3)) + " hats in one free spin add another spin. The builder pig can throw in extra hats.", 1)
				]),
				X("section", h1, [
					X("div", g1, [Z(S_, {
						symbol: "wolf",
						class: "size-14 shrink-0"
					}), X("div", null, [X("h3", _1, U(K(3)) + " wolves", 1), a[10] ||= X("p", null, "Mansion climb", -1)])]),
					a[11] ||= X("p", { class: "mt-2 text-sm" }, "You win the floor where he stops. A brick house can hide another climb.", -1),
					X("button", {
						type: "button",
						class: "mt-2 min-h-11 w-full rounded-xl border-[3px] border-black bg-white font-black",
						onClick: a[1] ||= (e) => r.value = "Mansion"
					}, "See every floor")
				]),
				a[12] ||= X("p", { class: "mt-3 text-sm" }, "About 96% of all bets comes back as prizes over time. For bought bonuses, 94 to 96%.", -1)
			], 64)) : (J(), Y("div", v1, [
				a[13] ||= X("svg", {
					viewBox: "0 0 320 64",
					class: "block w-full",
					"aria-hidden": "true"
				}, [
					X("path", {
						d: "M236 40V8h26v44",
						fill: "#8a4f2a",
						stroke: "#000",
						"stroke-width": "4"
					}),
					X("path", {
						d: "M4 62 160 4l156 58z",
						fill: "#c2452f",
						stroke: "#000",
						"stroke-width": "4",
						"stroke-linejoin": "round"
					}),
					X("circle", {
						cx: "160",
						cy: "39",
						r: "11",
						fill: "#ffe927",
						stroke: "#000",
						"stroke-width": "4"
					})
				], -1),
				X("ol", y1, [(J(!0), Y(q, null, Eo(K(l), (e) => (J(), Y("li", {
					key: e.prize,
					class: z(["flex items-center gap-2 border-b-[3px] border-black px-3", [e.color, e.name ? "min-h-12 py-1" : "h-9"]])
				}, [
					X("span", b1, [
						e.name ? (J(), Y("span", x1, U(e.name), 1)) : $("", !0),
						e.perk ? (J(), Y("span", S1, U(e.perk), 1)) : $("", !0),
						e.name ? $("", !0) : (J(), Y("span", C1, U(e.won), 1))
					]),
					e.name && e.won ? (J(), Y("span", w1, U(e.won), 1)) : $("", !0),
					X("span", T1, U(e.chance), 1)
				], 2))), 128))]),
				a[14] ||= X("div", { class: "h-3 rounded-sm border-[3px] border-black bg-[#2f7d5b]" }, null, -1),
				a[15] ||= X("p", { class: "mt-2 text-sm" }, "On the right: the chance he stops on that floor.", -1)
			]))], 8, t1))
		])]));
	}
}), e0 = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, t0 = ["aria-pressed"], n0 = { class: "w-full max-w-xs rounded-2xl border-[3px] border-black bg-white p-3 text-center font-bold shadow-cartoon" }, r0 = { class: "relative mx-auto flex w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col gap-3 p-4 text-center" }, i0 = { class: "flex h-20 gap-2" }, a0 = ["aria-pressed"], o0 = { class: "block text-2xl tabular-nums" }, s0 = ["disabled"], c0 = ["disabled"], l0 = .024, u0 = 25, d0 = /* @__PURE__ */ wa({
	__name: "BlowTheShackPage",
	props: { api: {} },
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Match a symbol on 3 or more reels in a row, from the left.",
			"6 hard hats: free spins that build houses, then the wolf blows them down for the prizes.",
			"3 wolves: climb the mansion. The higher he gets, the more you win."
		], r = e, i = t, a = /* @__PURE__ */ G("idle"), o = /* @__PURE__ */ G(vg[0]), s = /* @__PURE__ */ G(0), c = /* @__PURE__ */ G(), l = /* @__PURE__ */ G(""), u = /* @__PURE__ */ G(!1), d = /* @__PURE__ */ G(0), f = /* @__PURE__ */ G(!1), p = /* @__PURE__ */ G(!1), m = /* @__PURE__ */ G(!1), h = /* @__PURE__ */ G(), g = /* @__PURE__ */ G(), _ = /* @__PURE__ */ G(), v = gg(), y = [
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
		], C, w = sm(), T, E = 0, D = !1, O = -1, k = [], A = "Good luck!", j, ee = 0, M = 0, N = "reels", P = 0, te = 3, ne, F, I, re = [], L = [], ie = {
			floor: 0,
			length: 0
		}, ae = 0, oe = /* @__PURE__ */ new Map(), R = 0, se = 0, B = 0, ce = 0, le = [], V = 0, ue = (e) => new Promise((t) => le.push({
			until: V + e,
			done: t
		})), de = Tu(() => a.value === "spinning" ? "Stop" : a.value === "bonus" ? f.value ? "Fast!" : "Speed up" : `Spin ${o.value}`);
		function fe(e, t = 1500) {
			c.value = {
				key: ++R,
				text: e
			}, clearTimeout(se), se = window.setTimeout(() => c.value = void 0, t);
		}
		function pe() {
			C = void 0, D = !1, k = [];
			for (let e of x) e.spinning = !0, e.length = 0;
			v.tone(180, 420, .18, .12);
		}
		let me = (e) => new Promise((t) => {
			C = {
				symbols: e,
				done: t
			}, ge();
		}), H = (e, t) => e.filter((e) => e === t).length, he = (e, t) => !I && (e >= 2 || t === 5);
		function ge() {
			if (!C) return;
			let e = D || m.value, t = V + (D ? 60 : e ? 130 : 380), n = 0, r = 0;
			x.forEach((i, a) => {
				let o = C.symbols[a];
				if (i.spinning) {
					t += D ? 70 : he(n, r) ? 1100 : e ? 80 : 210, i.from = i.turned, i.length = t - V, i.stopAt = t, i.to = Math.ceil(i.turned + Math.max(3, l0 * i.length / 2)), i.faces = new Map([...i.faces].filter(([e]) => e <= i.turned + 1));
					for (let [e, t] of b(o, i.to)) i.faces.set(e, t);
				}
				n += H(o, "wolf"), r += H(o, "hat");
			});
		}
		function _e() {
			d.value = d.value ? 0 : u0, d.value && a.value === "idle" && ve();
		}
		async function ve(e) {
			p.value = u.value = !1, a.value === "idle" && (!e && d.value && d.value--, await ye(e), d.value && (await ue((k.length ? 1e3 : 350) / (m.value ? 2 : 1)), d.value && a.value === "idle" && ve()));
		}
		async function ye(e) {
			v.unlock(), W(), l.value = "", c.value = void 0;
			let t = Tg(o.value, e);
			if (l.value = w?.refuse(t) ?? "", l.value) return d.value = 0, i("feel", "error");
			a.value = "spinning", A = "Good luck!", E = o.value, s.value -= t, T = w?.play(_g.title, t), pe(), i("feel", "light");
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
			await me(m), p.thrown.length && await be(p);
			let { acts: g } = p, _ = p.won - g.reduce((e, t) => e + t.won, 0);
			(function(e, t) {
				k = e, O = -1, t && (s.value += t, T?.win(t), j = {
					to: t,
					at: V,
					length: Math.min(1400, 300 + t / E * 120)
				}, ee = 0);
			})(p.wins, _), g.length ? (a.value = "bonus", ne = g[0].kind === "climb" ? "wolf" : "hat", fe(`${H(p.reels.flat(), ne)} ${ne === "wolf" ? "wolves" : "hats"}!`, 1600), gm(h.value, 12), v.win(!0), v.tone(90, 45, .8, .3, "sawtooth"), i("feel", "success"), await ue(1700), W(), await Se(g, t), T?.done(), f.value = !1, a.value = "idle") : (_ ? xe(_) : A = "Spin again!", T?.done(), a.value = "idle");
		}
		async function be(e) {
			fe("Builder pig!", 1100), L = e.thrown.map((e) => e.spot), P = V, L.forEach((e, t) => v.tone(500 + t * 90, 900 + t * 90, .16, .12, "triangle", .1 + t * .1)), i("feel", "success"), await ue(1100), x.forEach((t, n) => t.faces = b(e.reels[n], t.turned)), L = [], gm(h.value, 6), v.tone(150, 60, .14, .3, "square");
		}
		function W() {
			j && (A = `Win ${j.to}`), j = void 0;
		}
		function xe(e) {
			let t = e / E;
			t >= 10 ? (fe(t >= 50 ? "Monster win!" : "Big win!", 2200), _.value?.burst(.5, .5, t >= 50 ? 320 : 200), gm(h.value, 14), v.win(!0), i("feel", "success")) : t > 1 && (_.value?.burst(.5, .55, 24 + t * 12), v.win(), i("feel", "success"));
		}
		async function Se(e, t) {
			F = {
				total: 0,
				text: ""
			};
			let n = e.reduce((e, t) => e + t.won, 0);
			for (let [t, n] of e.entries()) n.kind === "climb" ? (t && (fe(`Combo ${e.slice(0, t + 1).filter((e) => e.kind === "climb").length}x!`, 1300), v.win(!0)), await Ce(n)) : await we(n), v.hush();
			F.text = "Total win", s.value += n, T?.win(n), n >= Math.max(t * 1.5, E * 10) ? xe(n) : (fe(`+${n}`, 1700), n > t && (_.value?.burst(.5, .4, 90), v.win()), i("feel", "success")), await ue(2300), A = `Win ${n}`, F = I = ne = void 0, k = [], te !== 3 && (te = 3, x.forEach((e) => e.faces.clear())), N = "reels";
		}
		async function Ce({ floor: e, won: t }) {
			N = "climb", P = V, ae = 0, ie = {
				floor: e,
				length: 1500 + e * 260
			}, F.text = "How high will he climb?", await ue(ie.length + 250);
			let { prize: n } = xg[e];
			F.text = Sg(n) ? "Let the pigs build!" : "What a view!", F.total += t, fe(Sg(n) ? `${f_[n]}!` : typeof n == "number" ? `+${t}` : `${n}! +${t}`, 1600);
			let r = Sg(n) || t >= E * 20;
			_.value?.burst(.5, .4, t >= E * 200 ? 400 : r ? 200 : 60), r && gm(h.value, 14), v.win(r), i("feel", "success"), await ue(1800);
		}
		async function we({ kind: e, start: t, spins: n, houses: r }) {
			N = "reels", ne = void 0, k = [], I = t.map(() => 0), re = t.map(() => -9999), te * 5 !== t.length && (te = t.length / 5, x.forEach((e) => e.faces.clear())), A = `${f_[e]}!`;
			let a = 6;
			F.text = `${a} spins left`, await ue(350), Te(t), await ue(900);
			for (let e of n) a--, F.text = a ? `${a} spin${a > 1 ? "s" : ""} left` : "Last spin!", A = "Hats build houses!", pe(), await ue(220), await me(e.reels), Te(e.frames), e.more && (a++, F.text = `${a} spin${a > 1 ? "s" : ""} left`, fe("+1 spin!", 900), v.win()), k = e.wins, e.won && (F.total += e.won, A = `Win ${e.won}`, v.tick(Math.min(12, Math.round(e.won / E * 4)), .12), e.won > E && (_.value?.burst(.5, .6, Math.min(200, 20 + e.won / E * 15)), v.win(e.won >= E * 10))), await ue(e.more ? 1e3 : e.won ? 800 : 350);
			N = "houses", oe = /* @__PURE__ */ new Map(), F.text = "Huff… and puff!", v.tone(120, 420, .8, .12, "sine"), await ue(1e3);
			let o = [...r].sort((e, t) => I[e.spot] - I[t.spot]);
			for (let [e, { spot: t, prize: n, won: r }] of o.entries()) {
				let a = I[t] === 3;
				a && (v.heartbeat(), await ue(420)), oe.set(t, {
					text: n === "climb" ? "Climb!" : typeof n == "number" ? `+${r}` : n.toUpperCase(),
					at: V
				}), F.total += r, v.crowd(.25), v.tick(Math.min(e, 14), .13), i("feel", "light"), a && (gm(h.value, 6), _.value?.burst(.5, .4, n === "climb" ? 200 : 30)), typeof n == "string" && (fe(n === "climb" ? "Climb again!" : `${n}! +${r}`, 1300), v.win(!0), i("feel", "success"), await ue(1100)), await ue(a ? 480 : 190);
			}
			v.crowd(0), await ue(700);
		}
		function Te(e) {
			let t = [...e.keys()].filter((t) => e[t] !== I[t]);
			if (!t.length) return;
			let n = t.some((t) => e[t] === 3);
			for (let e of t) re[e] = V;
			I = [...e], t.forEach((t, n) => v.tone(240 * e[t], 90, .09, .2, "square", n * .05)), n && (v.tick(10, .14), gm(h.value, 7)), i("feel", n ? "success" : "light");
		}
		function Ee(e) {
			let t = 0, n = 0;
			if (O = -1, x.forEach((r, a) => {
				let o = C?.symbols[a] ?? [];
				if (r.spinning) {
					if (!C || !r.length) {
						r.turned += l0 * e;
						return;
					}
					he(t, n) && O < 0 && !D && (O = a);
					let s = Math.min(1, 1 - (r.stopAt - V) / r.length);
					if (r.turned = r.from + (r.to - r.from) * (1 - (1 - s) ** 2), s < 1) return;
					r.turned = r.to, r.spinning = !1, r.landedAt = V, r.faces = b(o, r.to), v.tone(150, 60, .1, .24, "sine");
					let c = H(o, "wolf") * 2 + H(o, "hat");
					c && v.tick(3 + c + a, .12), H(o, "wolf") && !I && gm(h.value, 4), i("feel", "light");
				}
				t += H(o, "wolf"), n += H(o, "hat");
			}), O >= 0 ? (A = t >= 2 ? "One more wolf…" : "One more hat…", v.hum(180 + O * 40 + Math.sin(V / 60) * 14, .05), V > M && (M = V + 380, v.heartbeat(), i("feel", "light"))) : v.hush(), C && x.every((e) => !e.spinning)) {
				let { done: e } = C;
				C = void 0, O = -1, v.hush(), e();
			}
		}
		function et(e) {
			B = requestAnimationFrame(et);
			let t = Math.min(50, Math.max(0, e - ce));
			ce = e, f.value && (t *= 3), V += t;
			let n = le.filter((e) => e.until <= V);
			if (le = le.filter((e) => e.until > V), n.forEach((e) => e.done()), x.some((e) => e.spinning) && Ee(t), j) {
				let e = Math.min(1, (V - j.at) / j.length);
				A = `Win ${Math.round(j.to * (1 - (1 - e) ** 2))}`, e * 12 > ee && v.tick(ee++, .05), e === 1 && W();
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
				V
			];
			if (N === "climb") {
				let e = Math.min(1, (V - P) / ie.length), t = ie.floor * (1 - (1 - e) ** 2.4);
				Math.round(t) > ae && (ae = Math.round(t), v.tick(ae, .12), i("feel", "light")), y_(...l, t, e === 1, E, F);
			} else if (N === "houses") {
				let e = new Map([...oe].map(([e, t]) => [e, {
					text: t.text,
					for: V - t.at
				}]));
				x_(...l, {
					levels: I,
					opened: e
				}, F);
			} else v_(...l, {
				rows: te,
				turned: x.map((e) => e.turned),
				symbolAt: (e, t) => x[e].faces.get(t) ?? function(e) {
					let t = S[(e % S.length + S.length) % S.length];
					return t === "wolf" && I ? "pint" : t;
				}(t * 7 + e * 4),
				spinning: x.map((e) => e.spinning),
				landedFor: x.map((e) => V - e.landedAt),
				tense: O,
				wins: k,
				hot: ne,
				frames: I,
				builtFor: re.map((e) => V - e),
				thrown: L,
				throwing: (V - P) / 1e3,
				sign: A,
				hud: F
			});
		}
		function tt() {
			document.hidden && (v.hush(), d.value = 0);
		}
		return po(() => {
			B = requestAnimationFrame(et), document.addEventListener("visibilitychange", tt);
		}), go(() => {
			cancelAnimationFrame(B), clearTimeout(se), T?.leave(), document.removeEventListener("visibilitychange", tt), v.close();
		}), (e, t) => (J(), Y("div", e0, [
			Z(mg, {
				sound: K(v),
				game: K(_g),
				"how-to": n,
				quiet: a.value === "bonus"
			}, {
				default: ea(() => [es(e.$slots, "header", {}, () => [t[10] ||= X("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Blow the Shack", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			]),
			Z(_h, { keys: "Space to spin" }),
			X("div", {
				ref_key: "box",
				ref: h,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#0d1b46]"
			}, [
				X("canvas", {
					ref_key: "canvas",
					ref: g,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Slot machine"
				}, null, 512),
				X("p", {
					class: z(["absolute top-2 left-2 rounded-full border-[3px] border-black px-3 text-lg font-black tabular-nums", s.value > 0 ? "bg-greeny" : s.value < 0 ? "bg-reddy" : "invisible"]),
					"aria-label": "Up or down so far"
				}, U(s.value > 0 ? `+${s.value}` : s.value), 3),
				c.value ? (J(), Y("p", {
					key: c.value.key,
					class: "pointer-events-none absolute inset-x-0 top-[38%] z-30 text-center",
					"aria-live": "polite"
				}, [ta((J(), Y("span", { class: z(["inline-block font-tusker-7600 leading-none text-yellowy uppercase [-webkit-text-stroke:12px_#000] [paint-order:stroke_fill]", c.value.text.length > 9 ? "text-6xl" : "text-8xl"]) }, [Q(U(c.value.text), 1)], 2)), [[K(vm), c.value.key]])])) : $("", !0),
				Z(ym, {
					ref_key: "confetti",
					ref: _
				}, null, 512),
				a.value === "bonus" ? $("", !0) : (J(), Y("button", {
					key: 1,
					type: "button",
					class: z(["absolute top-2 right-2 min-h-11 rounded-full border-[3px] border-black px-3 font-black", m.value ? "bg-yellowy" : "bg-white"]),
					"aria-pressed": m.value,
					onClick: t[0] ||= (e) => m.value = !m.value
				}, " Turbo ", 10, t0)),
				p.value ? (J(), Y("div", {
					key: 2,
					class: "absolute inset-0 z-30 flex items-center justify-center bg-black/60 p-4",
					role: "dialog",
					"aria-label": "Buy a bonus",
					onClick: t[4] ||= xp((e) => p.value = !1, ["self"])
				}, [X("div", n0, [
					t[11] ||= X("p", { class: "font-tusker-7600 text-3xl uppercase" }, "Buy a bonus?", -1),
					t[12] ||= X("p", { class: "text-sm" }, "It can pay less than it costs.", -1),
					X("button", {
						type: "button",
						class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-yellowy text-lg font-black",
						onClick: t[1] ||= (e) => ve("free")
					}, " Free spins for " + U(K(Tg)(o.value, "free")), 1),
					X("button", {
						type: "button",
						class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-pinky text-lg font-black",
						onClick: t[2] ||= (e) => ve("climb")
					}, " Mansion climb for " + U(K(Tg)(o.value, "climb")), 1),
					X("button", {
						type: "button",
						class: "mt-1 min-h-11 w-full font-black",
						onClick: t[3] ||= (e) => p.value = !1
					}, "No thanks")
				])])) : $("", !0)
			], 512),
			X("div", r0, [
				Z(xm, { text: l.value }, null, 8, ["text"]),
				Z(mm, {
					modelValue: o.value,
					"onUpdate:modelValue": t[6] ||= (e) => o.value = e,
					bets: K(vg),
					disabled: a.value !== "idle" || d.value > 0
				}, {
					default: ea(() => [X("button", {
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
				X("div", i0, [
					X("button", {
						type: "button",
						class: z(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5", d.value ? "bg-reddy" : "bg-white"]),
						"aria-pressed": d.value > 0,
						onClick: _e
					}, [d.value ? (J(), Y(q, { key: 0 }, [X("span", o0, U(d.value), 1), t[13] ||= X("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (J(), Y(q, { key: 1 }, [t[14] ||= Q("Auto", -1), X("span", { class: "block text-xs" }, U(u0) + " spins")], 64))], 10, a0),
					X("button", {
						type: "button",
						class: z(["min-w-0 flex-1 rounded-2xl border-[3px] border-black font-tusker-7600 text-3xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50", a.value === "spinning" ? "bg-reddy" : "bg-yellowy"]),
						disabled: a.value === "bonus" && f.value,
						"data-key": "Space",
						onClick: t[7] ||= (e) => (a.value === "spinning" ? (D = !0, ge()) : a.value === "bonus" ? f.value = !0 : ve(), void 0)
					}, U(de.value), 11, s0),
					X("button", {
						type: "button",
						class: "w-18 shrink-0 rounded-2xl border-[3px] border-black bg-pinky leading-tight font-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
						disabled: a.value !== "idle" || d.value > 0,
						onClick: t[8] ||= (e) => p.value = !0
					}, [...t[15] ||= [Q(" Buy", -1), X("span", { class: "block text-xs" }, "bonus", -1)]], 8, c0)
				])
			]),
			u.value ? (J(), Sl(E1, {
				key: 0,
				bet: o.value,
				onClose: t[9] ||= (e) => u.value = !1
			}, null, 8, ["bet"])) : $("", !0)
		]));
	}
}), f0 = {
	id: "plinko",
	title: "Plinko",
	route: "/plinko"
}, p0 = [
	10,
	20,
	50,
	100
], m0 = [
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
], h0 = (e) => e.filter(Boolean).length, g0 = [
	"#ff3d6e",
	"#ff7a3d",
	"#ffc233",
	"#5fd0b4",
	"#70acfe",
	"#a98bff"
], _0 = (e) => g0[Math.min(e, 10 - e)];
function v0(e, t) {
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
var y0 = /* @__PURE__ */ new Map();
function b0(e) {
	let t = y0.get(e);
	if (!t) {
		t = document.createElement("canvas"), t.width = t.height = 64;
		let n = t.getContext("2d"), r = n.createRadialGradient(32, 32, 0, 32, 32, 32);
		r.addColorStop(0, e), r.addColorStop(.35, `${e}88`), r.addColorStop(1, `${e}00`), n.fillStyle = r, n.fillRect(0, 0, 64, 64), y0.set(e, t);
	}
	return t;
}
function x0(e) {
	let t = /* @__PURE__ */ new Map(), n = m0.map(() => ({
		age: 9,
		color: "#ffffff"
	})), r = 0, i = 0, a = 0, o, s = (e, t, n, r, i, a) => {
		e.globalAlpha = Math.max(0, Math.min(1, a)), e.drawImage(b0(i), t - r, n - r, r * 2, r * 2), e.globalAlpha = 1;
	};
	function c(e, t, n) {
		let r = document.createElement("canvas");
		r.width = Math.round(e * n), r.height = Math.round(t * n);
		let i = r.getContext("2d");
		i.scale(n, n);
		let { gap: a, slotTop: o } = v0(e, t), s = e / 2, c = i.createLinearGradient(0, 0, 0, t);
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
				color: _0(e)
			}, m0[e] >= 6 && (r = 1);
		},
		release() {
			i = 1;
		},
		draw(l, u, d, f, p, m) {
			let h = Math.min(.05, Math.max(0, (p - a) / 1e3));
			a = p, r = Math.max(0, r - h / 1.6), i = Math.max(0, i - h * 6);
			let { gap: g, slotHeight: _, slotTop: v, radius: y, mouth: b, peg: x } = v0(u, d), S = u / 2;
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
			l.textAlign = "center", l.textBaseline = "middle", m0.forEach((t, r) => {
				let i = n[r];
				i.age += h;
				let a = _0(r), o = Math.max(0, 1 - i.age / .7), c = S + (r - 5) * g, u = g - 3, d = v + (e ? 0 : Math.sin(Math.min(1, i.age / .35) * Math.PI) * 10);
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
var S0 = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, C0 = { class: "relative mx-auto flex w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col gap-3 p-4 text-center" }, w0 = { class: "flex h-20 gap-2" }, T0 = ["aria-pressed"], E0 = { class: "block text-2xl tabular-nums" }, ev = ["disabled"], tv = 12, nv = 25, rv = 450, iv = /* @__PURE__ */ wa({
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
		], o = /* @__PURE__ */ G(p0[0]), s = /* @__PURE__ */ G(0), c = /* @__PURE__ */ G(0), l = /* @__PURE__ */ G(0), u = /* @__PURE__ */ G(), d = /* @__PURE__ */ G([]), f = /* @__PURE__ */ G(""), p = /* @__PURE__ */ G(), m = /* @__PURE__ */ G(), h = /* @__PURE__ */ G(), g = sm(), _ = x0(hm()), v = gg(), y = [], b = [], x = 0, S = 0, C = 0, w = 0, T = 0, E = 0;
		function D() {
			c.value = c.value ? 0 : nv, E = 0;
		}
		function O() {
			document.hidden && (c.value = 0);
		}
		async function k() {
			if (y.length >= tv) return;
			if (v.unlock(), f.value = g?.refuse(o.value) ?? "", f.value) return c.value = 0, i("feel", "error");
			let e = {
				bet: o.value,
				ticket: g?.play(f0.title, o.value),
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
			let r = h0(e.drop.path), a = m0[r], o = e.drop.won, s = o - e.bet;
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
			}, clearTimeout(T), T = window.setTimeout(() => u.value = void 0, 1500), h.value?.burst(t / p.value.clientWidth, n / p.value.clientHeight, a >= 30 ? 220 : 110), gm(p.value, a >= 30 ? 16 : 9), v.win(a >= 30), i("feel", "success")) : s > 0 ? (h.value?.burst(t / p.value.clientWidth, n / p.value.clientHeight, 18), v.tone(660, 990, .18, .14), i("feel", "success")) : v.tone(190, 120, .15, .12);
		}
		function j(e) {
			S = requestAnimationFrame(j);
			let t = Math.min(50, Math.max(0, e - C));
			C = e, c.value && e >= E && y.length < tv && (E = e + rv, c.value--, k());
			let n = m.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = n.clientWidth, a = n.clientHeight, o = Math.min(2, window.devicePixelRatio || 1);
			(n.width !== Math.round(i * o) || n.height !== Math.round(a * o)) && (n.width = Math.round(i * o), n.height = Math.round(a * o)), r.setTransform(o, 0, 0, o, 0, 0);
			let { mouth: l, spot: u } = v0(i, a), d = [];
			for (let n of y) {
				let r = n.drop?.path;
				if (n.squash = Math.max(0, n.squash - t / 110), !r) {
					n.x = l.x, n.y = l.y + Math.sin(e / 90) * 2;
					continue;
				}
				let i = (e) => r.slice(0, e).filter(Boolean).length;
				n.hop === 0 && n.t === 0 && _.release();
				let a = i(Math.max(0, n.hop - 1)), o = Math.max(a, n.hop - 1 - a), s = n.hop >= 9 && o >= n.hop - 2 && !hm();
				for (n.t += t / (s ? 330 : 150); n.t >= 1 && n.hop <= 10;) --n.t, n.hop < 10 && (_.hitPeg(n.hop, i(n.hop), n.color), n.squash = 1, v.tick(n.hop, .05)), n.hop++;
				if (n.hop > 10) {
					let e = u(10, h0(r));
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
		return po(() => {
			S = requestAnimationFrame(j), document.addEventListener("visibilitychange", O);
		}), go(() => {
			cancelAnimationFrame(S), clearTimeout(T), document.removeEventListener("visibilitychange", O);
			for (let e of y) e.ticket?.leave();
			v.close();
		}), (e, t) => (J(), Y("div", S0, [
			Z(mg, {
				sound: K(v),
				game: K(f0),
				"how-to": n
			}, {
				default: ea(() => [es(e.$slots, "header", {}, () => [t[1] ||= X("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Plinko", -1)])]),
				_: 3
			}, 8, ["sound", "game"]),
			Z(_h, { keys: "Space to drop a ball" }),
			X("div", {
				ref_key: "box",
				ref: p,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#160a3d]"
			}, [
				X("canvas", {
					ref_key: "canvas",
					ref: m,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Plinko board"
				}, null, 512),
				X("p", {
					class: z(["absolute top-2 left-2 rounded-full border-[3px] border-black px-3 text-lg font-black tabular-nums", l.value > 0 ? "bg-greeny" : l.value < 0 ? "bg-reddy" : "invisible"]),
					"aria-label": "Up or down so far"
				}, U(l.value > 0 ? `+${l.value}` : l.value), 3),
				Z(dp, {
					tag: "ol",
					class: "pointer-events-none absolute top-2 right-2 flex w-11 flex-col gap-1",
					"enter-from-class": "-translate-y-3 scale-50 opacity-0",
					"enter-active-class": "transition duration-200",
					"move-class": "transition duration-200",
					"aria-label": "Last drops"
				}, {
					default: ea(() => [(J(!0), Y(q, null, Eo(d.value, (e) => (J(), Y("li", {
						key: e.key,
						class: "rounded-lg border-2 border-black text-center text-xs font-black",
						style: L({ background: K(_0)(e.slot) })
					}, U(K(m0)[e.slot]) + "x ", 5))), 128))]),
					_: 1
				}),
				u.value ? (J(), Y("p", {
					key: u.value.key,
					class: "pointer-events-none absolute inset-x-0 top-1/3 z-30 text-center",
					"aria-live": "polite"
				}, [ta((J(), Y("span", { class: z(["inline-block font-tusker-7600 text-yellowy [-webkit-text-stroke:12px_#000] [paint-order:stroke_fill]", u.value.text.length > 3 ? "text-[9rem]" : "text-[7rem]"]) }, [Q(U(u.value.text), 1)], 2)), [[K(vm), u.value.key]])])) : $("", !0),
				Z(ym, {
					ref_key: "confetti",
					ref: h
				}, null, 512)
			], 512),
			X("div", C0, [
				Z(xm, { text: f.value }, null, 8, ["text"]),
				Z(mm, {
					modelValue: o.value,
					"onUpdate:modelValue": t[0] ||= (e) => o.value = e,
					bets: K(p0)
				}, null, 8, ["modelValue", "bets"]),
				X("div", w0, [X("button", {
					type: "button",
					class: z(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5", c.value ? "bg-reddy" : "bg-white"]),
					"aria-pressed": c.value > 0,
					onClick: D
				}, [c.value ? (J(), Y(q, { key: 0 }, [X("span", E0, U(c.value), 1), t[2] ||= X("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (J(), Y(q, { key: 1 }, [t[3] ||= Q("Auto", -1), X("span", { class: "block text-xs" }, U(nv) + " drops")], 64))], 10, T0), X("button", {
					type: "button",
					class: "h-20 min-w-0 flex-1 rounded-2xl border-[3px] border-black bg-yellowy font-tusker-7600 text-4xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
					disabled: s.value >= tv,
					"data-key": "Space",
					onClick: k
				}, " Drop " + U(o.value), 9, ev)])
			])
		]));
	}
}), av = {
	id: "shack-street",
	title: "Shack Street",
	route: "/shack-street"
}, ov = [
	20,
	50,
	100,
	200
], sv = 5e4, cv = .03, lv = 1.5, uv = [
	10,
	25,
	50
], dv = (e, t, n) => e === "up" ? n / t : 2 - n / t, fv = (e, t, n, r) => Math.max(0, Math.floor(t * dv(e, n, r) * .97 + 1e-9)), pv = [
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
], mv = (e) => pv[e % pv.length], hv = [
	"signs a deal with Costco",
	"finds $40 in an old coat",
	"gets a like from a celebrity",
	"is \"basically free money\", says a cousin",
	"invents a second flavour",
	"wins Employee of the Month"
], gv = [
	"boss seen crying in the parking lot",
	"forgot to pay the wifi",
	"factory is full of raccoons",
	"loses a lawsuit against a duck",
	"was a shed all along",
	"sends \"u up?\" to every investor"
];
// games/shack-street/scene.ts
function _v(e, t, n, r, i, a = "#fff", o = "center") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = o, e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .3, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function vv(e, t, n, r, i, a) {
	e.save(), e.translate(t, n), e.rotate(-i * .35), e.fillStyle = i > .15 ? "#5fd0b4" : i < -.15 ? "#ff6161" : "#ffe927", e.strokeStyle = "#000", e.lineWidth = 3, e.beginPath(), e.arc(0, 0, r, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = "#000";
	let o = Math.abs(i) > .6 ? 1.6 : 1;
	for (let t of [-1, 1]) e.beginPath(), e.ellipse(t * r * .35, -r * .2, r * .1 * o, r * .16 * o, 0, 0, Math.PI * 2), e.fill();
	e.beginPath(), Math.abs(i) > .6 ? e.ellipse(0, r * .38, r * .28, r * (.2 + .06 * Math.sin(a / 60)), 0, 0, Math.PI * 2) : (e.moveTo(-r * .4, r * .32), e.quadraticCurveTo(0, r * (.32 + i * 1.4 + .1), r * .4, r * .32)), Math.abs(i) > .6 ? e.fill() : e.stroke(), e.restore();
}
function yv() {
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
				n.setLineDash([7, 6]), n.lineWidth = 2.5, n.strokeStyle = t, n.beginPath(), n.moveTo(0, o), n.lineTo(i, o), n.stroke(), n.setLineDash([]), _v(n, r, 26, o + a * 13, 13, t, "left");
			}, r = p.side === "up";
			e(p.price, "#fff", r ? "You bought: go up!" : "You shorted: go down!", d >= p.price ? 1 : -1);
			let a = p.price * lv;
			!r && a < t * 1.15 && e(a, "#ff6161", "Your short ends here", -1);
		}
		for (let e of f) for (let [t, r] of [[e.openedAt, e.price], [e.closedAt, e.closedPrice]]) {
			if (t === void 0 || r === void 0) continue;
			let a = b(t), o = x(r), s = t === e.closedAt && r === e.closedPrice;
			n.strokeStyle = "#000", n.lineWidth = 2.5, n.fillStyle = e.side === "up" ? "#5fd0b4" : "#ff6161";
			let c = e.side === "up" ? 1 : -1;
			n.beginPath(), s ? n.arc(a, o, 5, 0, Math.PI * 2) : (n.moveTo(a, o + c * 7), n.lineTo(a - 7, o + c * 19), n.lineTo(a + 7, o + c * 19), n.closePath()), n.fill(), n.stroke(), u - t > 8 || t === 100 || _v(n, `${e.mine ? "You" : e.name} ${s ? "out" : e.side === "up" ? "bought" : "shorted"}`, Math.max(46, Math.min(a, i - 60)), o + c * 30, 13, e.mine ? "#ffe927" : "#fff");
		}
		let w = l[Math.max(0, l.length - 5)], T = Math.max(-1, Math.min(1, Math.log(d / w) * 4)), E = b(u), D = x(d), O = h % 900 / 900;
		n.globalAlpha = 1 - O, n.strokeStyle = S, n.lineWidth = 4, n.beginPath(), n.arc(E, D, 15 + O * 26, 0, Math.PI * 2), n.stroke(), n.globalAlpha = 1, vv(n, E, D, 16, T, h), p && _v(n, m, Math.min(E, i - 40), D - 36, 26, S);
	} };
}
// games/shack-street/ShackStreetPage.vue?vue&type=script&setup=true&lang.ts
var bv = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, xv = {
	class: "flex h-13 shrink-0 lg:col-start-2 lg:row-start-2 items-center gap-1.5 overflow-x-auto px-2 pb-2",
	"aria-label": "Who's in"
}, Sv = {
	key: 0,
	class: "w-full text-center text-sm font-bold text-black/60"
}, Cv = {
	key: 0,
	class: "pointer-events-none absolute inset-x-0 top-0"
}, wv = { class: "h-2 bg-black/50" }, Tv = { class: "flex items-start justify-between p-2" }, Ev = { class: "text-center text-white" }, ey = { class: "text-xs font-bold" }, ty = {
	"data-price": "",
	class: "font-tusker-7600 text-4xl leading-none tabular-nums [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill]"
}, ny = { class: "inline-block font-tusker-7600 text-5xl text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]" }, ry = {
	key: 3,
	class: "absolute inset-x-3 top-20 bottom-2 flex items-center justify-center"
}, iy = { class: "max-h-full w-full max-w-xs overflow-hidden rounded-2xl border-[3px] border-black bg-white p-2 text-center shadow-cartoon" }, ay = { class: "mt-1 space-y-0.5" }, oy = { class: "truncate" }, sy = {
	key: 0,
	class: "text-sm font-bold"
}, cy = { class: "relative mx-auto flex h-52 w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col justify-center gap-2 px-4 py-3 text-center" }, ly = ["disabled"], uy = { class: "block text-2xl" }, dy = {
	class: "block text-6xl tabular-nums",
	"data-roi": ""
}, fy = { class: "block text-xl tabular-nums" }, py = {
	key: 0,
	class: "font-black"
}, my = {
	key: 1,
	class: "text-sm leading-tight font-bold"
}, hy = { class: "grid h-20 grid-cols-2 gap-2" }, gy = [
	"aria-pressed",
	"disabled",
	"data-key",
	"onClick"
], _y = { class: "block font-tusker-7600 text-3xl leading-none uppercase" }, vy = { class: "text-xs font-bold" }, yy = {
	key: 2,
	class: "font-bold"
}, by = /* @__PURE__ */ wa({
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
		], o = /* @__PURE__ */ G(), s = /* @__PURE__ */ G(ov[0]), c = /* @__PURE__ */ G(0), l = /* @__PURE__ */ G(100), u = /* @__PURE__ */ G("loading"), d = /* @__PURE__ */ G(!1), f = /* @__PURE__ */ G(0), p = /* @__PURE__ */ G(!1), m = /* @__PURE__ */ G(!1), h = /* @__PURE__ */ G(/* @__PURE__ */ new Map()), g = /* @__PURE__ */ G(0), _ = /* @__PURE__ */ G(), v = /* @__PURE__ */ G(), y = /* @__PURE__ */ G(), b = /* @__PURE__ */ G(""), x = /* @__PURE__ */ G(), S = /* @__PURE__ */ G(), C = /* @__PURE__ */ G(), w = sm(), T = yv(), E = gg(), D = 0, O = 0, k = 1e400, A = 0, j = 0, ee = /* @__PURE__ */ new Set(), M = 1, N = 0, P = 0, te = 0, ne = 0, F = 0, I = 0, re = 0, ie = 0, ae = 0, oe = !1, R = !1, se = Tu(() => o.value?.prices.at(-1) ?? 100), B = Tu(() => o.value?.trades.find((e) => e.mine && e.closedAt === void 0)), ce = (e) => e.won ?? fv(e.side, e.amount, e.price, se.value), le = Tu(() => B.value ? ce(B.value) : 0), V = Tu(() => {
			let e = B.value;
			return e ? `${pe(Math.round((le.value / e.amount - 1) * 100))}%` : "";
		}), ue = Tu(() => [...h.value.values()].reduce((e, t) => e + t, 0)), de = Tu(() => Math.round((se.value / 100 - 1) * 100)), fe = Tu(() => mv(o.value?.day ?? 0)), pe = (e) => e > 0 ? `+${e}` : String(e), me = Tu(() => {
			let e = o.value;
			return e ? e.trades.filter((t) => t.closedAt === void 0 || t.closedAt > e.prices.length - 17).sort((e, t) => Number(e.closedAt !== void 0) - Number(t.closedAt !== void 0) || Number(t.mine) - Number(e.mine)) : [];
		}), H = Tu(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of o.value?.trades ?? []) {
				let n = t.mine ? "You" : t.name, r = e.get(n) ?? {
					name: n,
					mine: t.mine,
					profit: 0
				};
				r.profit += ce(t) - t.amount, e.set(n, r);
			}
			return [...e.values()].sort((e, t) => t.profit - e.profit).map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 3 || e.mine);
		});
		function he(e) {
			v.value = {
				key: ++P,
				text: e
			}, clearTimeout(te), te = window.setTimeout(() => v.value = void 0, 1400);
		}
		function ge() {
			m.value = !0, clearTimeout(F), F = window.setTimeout(() => m.value = !1, 600);
		}
		function _e(e) {
			let t = e.won - e.amount;
			if (w?.refresh(), ge(), E.hush(), t > 0) {
				g.value++;
				let n = e.won / e.amount;
				he(M < .75 ? `Diamond hands! +${t}` : g.value > 2 ? `${g.value} in a row! +${t}` : `+${t}`), C.value?.burst(.5, .5, Math.min(400, 60 + n * 60)), n >= 1.5 && gm(x.value, 14), E.win(n >= 1.4), i("feel", "success");
			} else g.value = 0, e.forced ? (he(e.side === "down" ? "Short squeezed!" : "Wiped out!"), gm(x.value, 16), E.lose(), i("feel", "error")) : (E.tone(300, 140, .35, .12), i("feel", "light"));
		}
		function ve(e, t) {
			let n = o.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			k *= 1.02, r - t <= k && (k = r - t, O = e.serverNow - (t + r) / 2, !n || Math.abs(O - D) > 1e3) && (D = O);
			let i = B.value, s = n?.day !== e.day;
			s && (l.value = n ? 100 : e.prices.at(-1), y.value = void 0, b.value = ""), o.value = e;
			let c = [...e.yesterday, ...e.trades];
			for (let t of c) t.mine && (n ? e.trades.includes(t) || h.value.has(t.id) : t.closedAt === void 0) && h.value.set(t.id, (t.won ?? 0) - t.amount);
			if (s) for (let e of h.value.keys()) !c.find((t) => t.id === e) && ee.has(e) && h.value.delete(e);
			for (let e of c) e.mine && e.closedAt === void 0 ? ee.add(e.id) : ee.delete(e.id);
			let u = e.prices.length - 1;
			if (n && !s && !document.hidden) for (let t = Math.max(n.prices.length, u - 3); t <= u; t++) {
				let n = e.prices[t] / e.prices[t - 1];
				n > 1.2 || n < .8 ? ye(t, n > 1) : t === u && E.tone(n > 1 ? 620 : 380, n > 1 ? 760 : 310, .06, B.value ? .07 : .03);
			}
			let d = B.value;
			if (d && d.id !== i?.id) {
				let e = dv(d.side, d.price, se.value);
				j = a.filter((t) => e >= t.at).length, M = 1;
			}
			let f = i && c.find((e) => e.id === i.id && e.closedAt !== void 0);
			f && _e(f);
		}
		function ye(e, t) {
			y.value = {
				key: e,
				text: function(e, t, n) {
					let r = n ? hv : gv;
					return `${mv(e).ticker} ${r[(e * 7 + t * 5) % r.length]}`;
				}(o.value.day, e, t),
				up: t
			}, clearTimeout(ne), ne = window.setTimeout(() => y.value = void 0, 3200);
			let n = B.value && B.value.side === "up" === t;
			gm(x.value, B.value ? 14 : 7), t ? [
				523,
				659,
				784
			].forEach((e, t) => E.tone(e, e * 1.2, .14, .12, "square", t * .06)) : E.tone(420, 60, .5, .2, "sawtooth"), B.value && i("feel", n ? "success" : "error");
		}
		async function be() {
			if (!(oe || document.hidden)) {
				oe = !0, ae = performance.now();
				try {
					let e = performance.now();
					ve(await r.api.state(), e), R && (b.value = ""), R = !1;
				} catch (e) {
					R = !0, b.value = e.message;
				} finally {
					oe = !1;
				}
			}
		}
		async function W(e) {
			if (p.value || m.value || !o.value) return;
			E.unlock(), p.value = !0, b.value = "", R = !1, i("feel", "light");
			let t = B.value;
			try {
				let t = performance.now();
				ve(await e(), t);
			} catch (e) {
				await be(), B.value?.id === t?.id && (b.value = e.message);
			} finally {
				p.value = !1, w?.refresh();
			}
		}
		async function xe(e) {
			if (b.value = w?.refuse(s.value) ?? "", b.value) return i("feel", "error");
			await W(() => r.api.open(e, s.value, c.value || void 0)), B.value && (ge(), e === "up" ? E.tone(300, 900, .18, .14) : E.tone(700, 240, .18, .14));
		}
		function Se() {
			let e = B.value;
			e && u.value === "open" && W(() => r.api.close(e.id));
		}
		function Ce(e, t) {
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
				E.hush(), ge();
			}
			u.value = s ? "open" : "closed", A = Math.min(100, Math.max(n.prices.length - 1, (r - n.openAt) / 500)), l.value += (se.value - l.value) * (1 - Math.exp(-t / 110));
			let c = Math.max(0, Math.ceil(((s ? n.closeAt : n.nextAt) - r) / 1e3));
			s && c !== f.value && c <= 5 && E.tone(660, 660, .09, .12), f.value = c;
			let h = s && A > 70;
			if (h && !d.value && (he("Rush hour!"), [
				440,
				554,
				659,
				880
			].forEach((e, t) => E.tone(e, e, .14, .12, "square", t * .08))), d.value = h, s && _.value && !p.value && !m.value) {
				let e = _.value;
				_.value = void 0, B.value || xe(e);
			}
			if (!s) return;
			let g = B.value;
			if (!g) return;
			let v = dv(g.side, g.price, l.value);
			M = Math.min(M, v), E.hum(150 * Math.min(4, Math.max(.5, v)), .035), v >= (a[j]?.at ?? 1e400) && (he(a[j].text), C.value?.burst(.7, .45, 30 + j * 30), E.tick(3 + j++ * 2, .14), i("feel", "success"));
			let y = g.side === "down" ? l.value / g.price > 1.3 : v < .4;
			(d.value || v > 1.4 || y) && e > N && (N = e + (y ? 420 : 750), E.heartbeat(), i("feel", "light"));
		}
		function we(e) {
			I = requestAnimationFrame(we);
			let t = Math.min(100, Math.max(0, e - ie));
			ie = e, Ce(e, t);
			let n = S.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = Math.min(2, window.devicePixelRatio || 1), a = Math.round(n.clientWidth * i), s = Math.round(n.clientHeight * i);
			(n.width !== a || n.height !== s) && (n.width = a, n.height = s), r.setTransform(i, 0, 0, i, 0, 0), T.draw(r, n.clientWidth, n.clientHeight, i, t, {
				prices: o.value?.prices ?? [],
				tick: A,
				price: l.value,
				trades: o.value?.trades ?? [],
				mine: B.value,
				roi: V.value,
				time: e
			});
		}
		function Te() {
			let e = o.value, t = e && performance.now() + D >= e.nextAt;
			performance.now() - ae >= (t ? 200 : u.value === "closed" ? 1e3 : 350) && be();
		}
		function Ee() {
			document.hidden ? (E.hush(), _.value = void 0) : be();
		}
		return po(() => {
			be(), I = requestAnimationFrame(we), re = window.setInterval(Te, 60), document.addEventListener("visibilitychange", Ee);
		}), go(() => {
			cancelAnimationFrame(I), clearInterval(re);
			for (let e of [
				te,
				ne,
				F
			]) clearTimeout(e);
			document.removeEventListener("visibilitychange", Ee), E.close();
		}), (e, t) => (J(), Y("div", bv, [
			Z(mg, {
				sound: K(E),
				game: K(av),
				"how-to": n
			}, {
				default: ea(() => [es(e.$slots, "header", {}, () => [t[3] ||= X("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Shack Street", -1)])]),
				_: 3
			}, 8, ["sound", "game"]),
			Z(_h, { keys: "↑ to buy, ↓ to short, Space to close" }),
			X("ul", xv, [me.value.length ? $("", !0) : (J(), Y("li", Sv, "Nobody's in yet")), (J(!0), Y(q, null, Eo(me.value, (e) => (J(), Y("li", {
				key: e.id,
				class: z(["shrink-0 rounded-xl border-[3px] border-black px-2 text-center text-xs leading-tight font-bold tabular-nums", [ce(e) > e.amount ? "bg-greeny" : "bg-reddy", e.closedAt !== void 0 && "opacity-50"]])
			}, [
				Q(U(e.mine ? "You" : e.name), 1),
				t[4] ||= X("br", null, null, -1),
				Q(" " + U(e.side === "up" ? "▲" : "▼") + " " + U(pe(ce(e) - e.amount)), 1)
			], 2))), 128))]),
			X("div", {
				ref_key: "box",
				ref: x,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#12082f]"
			}, [
				X("canvas", {
					ref_key: "canvas",
					ref: S,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Price chart"
				}, null, 512),
				o.value ? (J(), Y("div", Cv, [
					X("div", wv, [X("div", {
						class: z(["h-full origin-left", d.value ? "bg-reddy" : "bg-yellowy"]),
						style: L({
							transform: `scaleX(${u.value === "open" ? f.value * 1e3 / K(sv) : 0})`,
							transition: "transform 1s linear"
						})
					}, null, 6)]),
					X("div", Tv, [
						X("p", {
							class: z(["min-w-14 rounded-full border-[3px] border-black px-3 text-center text-lg font-black tabular-nums", ue.value > 0 ? "bg-greeny" : ue.value < 0 ? "bg-reddy" : "invisible"]),
							"aria-label": "Up or down so far"
						}, U(pe(ue.value)), 3),
						X("div", Ev, [X("p", ey, U(fe.value.name), 1), X("p", ty, U(fe.value.ticker) + " " + U(l.value.toFixed(1)), 1)]),
						X("p", {
							class: z(["min-w-14 rounded-full border-[3px] border-black px-3 text-center text-lg font-black tabular-nums", de.value > 0 ? "bg-greeny" : de.value < 0 ? "bg-reddy" : "bg-white"]),
							"aria-label": "Change today"
						}, U(pe(de.value)) + "% ", 3)
					]),
					y.value && u.value === "open" ? ta((J(), Y("p", {
						key: y.value.key,
						class: z(["mx-2 rounded-xl border-[3px] border-black px-2 py-0.5 text-center text-sm leading-tight font-black", y.value.up ? "bg-greeny" : "bg-reddy"]),
						"aria-live": "polite"
					}, [Q(U(y.value.text) + "! ", 1)], 2)), [[K(vm), y.value.key]]) : $("", !0)
				])) : $("", !0),
				v.value ? (J(), Y("p", {
					key: v.value.key,
					class: z(["pointer-events-none absolute inset-x-0 z-30 text-center", u.value === "closed" ? "top-1/2" : "top-[42%]"]),
					"aria-live": "polite"
				}, [ta((J(), Y("span", ny, [Q(U(v.value.text), 1)])), [[K(vm), v.value.key]])], 2)) : $("", !0),
				u.value === "open" ? ta((J(), Y("p", {
					key: 2,
					class: z(["pointer-events-none absolute bottom-2 left-2 rounded-full border-[3px] border-black px-3 text-sm font-black tabular-nums", d.value ? "bg-reddy" : "bg-white"])
				}, [Q(U(d.value ? `Rush hour! ${f.value}` : `Closes in ${f.value}`), 1)], 2)), [[K(vm), d.value ? f.value : 0]]) : $("", !0),
				Z(ym, {
					ref_key: "confetti",
					ref: C
				}, null, 512),
				u.value === "closed" && o.value ? (J(), Y("div", ry, [X("div", iy, [t[5] ||= X("h2", { class: "font-tusker-7600 text-2xl uppercase" }, "Closing bell!", -1), X("ol", ay, [(J(!0), Y(q, null, Eo(H.value, (e) => (J(), Y("li", {
					key: e.name,
					class: z(["flex justify-between rounded-lg border-2 border-black px-2 text-sm font-black", e.mine ? "bg-yellowy" : "bg-white"])
				}, [X("span", oy, U(e.place) + ". " + U(e.name), 1), X("span", { class: z(["tabular-nums", e.profit > 0 ? "text-emerald-700" : "text-red-700"]) }, U(pe(e.profit)), 3)], 2))), 128)), H.value.length ? $("", !0) : (J(), Y("li", sy, "Nobody traded today."))])])])) : $("", !0)
			], 512),
			X("div", cy, [Z(xm, { text: b.value }, null, 8, ["text"]), B.value && u.value === "open" ? (J(), Y("button", {
				key: 0,
				type: "button",
				class: z(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon active:translate-y-0.5", le.value > B.value.amount ? "bg-greeny" : "bg-reddy"]),
				disabled: p.value || m.value,
				onPointerdown: xp(Se, ["prevent"]),
				"data-key": "Space",
				onClick: Se
			}, [
				X("span", uy, U(p.value ? "Closing…" : B.value.side === "up" ? "Sell for" : "Close short for") + " " + U(le.value), 1),
				X("span", dy, U(V.value), 1),
				X("span", fy, U(pe(le.value - B.value.amount)) + " on " + U(B.value.amount) + U(B.value.target ? ` · Auto +${B.value.target}%` : ""), 1)
			], 42, ly)) : o.value ? (J(), Y(q, { key: 1 }, [
				u.value === "closed" ? (J(), Y("p", py, "Opens in " + U(f.value) + ". Get in early?", 1)) : (J(), Y("p", my, " Up or down? Getting out costs " + U(K(cv) * 100) + "%. Shorts end by themselves if the price climbs " + U(Math.round((K(lv) - 1) * 100)) + "%. ", 1)),
				Z(mm, {
					modelValue: s.value,
					"onUpdate:modelValue": t[0] ||= (e) => s.value = e,
					auto: c.value,
					"onUpdate:auto": [t[1] ||= (e) => c.value = e, t[2] ||= (e) => i("feel", "light")],
					bets: K(ov),
					disabled: p.value,
					autos: K(uv),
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
				X("div", hy, [(J(), Y(q, null, Eo([{
					side: "up",
					name: "Buy",
					hint: "Wins if it goes up",
					color: "bg-greeny"
				}, {
					side: "down",
					name: "Short",
					hint: "Wins if it goes down",
					color: "bg-reddy"
				}], (e) => X("button", {
					key: e.side,
					type: "button",
					class: z(["rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", [e.color, _.value && _.value !== e.side && "opacity-40"]]),
					"aria-pressed": _.value === e.side,
					disabled: u.value === "open" && (p.value || m.value),
					"data-key": e.side === "up" ? "ArrowUp" : "ArrowDown",
					onClick: (t) => u.value === "open" ? xe(e.side) : function(e) {
						E.unlock(), _.value = _.value === e ? void 0 : e, E.tone(330, _.value ? 620 : 220, .1), i("feel", "light");
					}(e.side)
				}, [X("span", _y, U(e.name) + " " + U(e.side === "up" ? "▲" : "▼"), 1), X("span", vy, U(_.value === e.side ? `In for ${s.value}! Tap to cancel` : e.hint), 1)], 10, gy)), 64))])
			], 64)) : b.value ? $("", !0) : (J(), Y("p", yy, "Loading…"))])
		]));
	}
}), xy = {
	id: "nullo-crash",
	title: "Nullo Crash",
	route: "/nullo-crash"
}, Sy = [
	10,
	20,
	50,
	100
], Cy = [
	"🔥",
	"😱",
	"🐔"
], wy = 15e-5, Ty = (e) => wy * Math.max(0, e);
function Ey(e) {
	return Math.min(50, Math.floor(Math.exp(Ty(e)) * 100 + 1e-9) / 100);
}
var e2 = (e) => Math.log(e) / wy, t2 = 3;
function n2(e, t, n, r, i, a = t2) {
	let o = document.createElement("canvas");
	o.width = Math.ceil(n * a), o.height = Math.ceil(r * a);
	let s = o.getContext("2d");
	return s.scale(a, a), s.translate(-e, -t), s.lineJoin = s.lineCap = "round", s.strokeStyle = "#000", i(s), {
		el: o,
		x: e,
		y: t,
		w: n,
		h: r
	};
}
function r2(e, t, n = 0, r = 0, i = 1) {
	e.drawImage(t.el, n + t.x * i, r + t.y * i, t.w * i, t.h * i);
}
function i2(e, t, n, r = 0) {
	e.beginPath();
	for (let [t, r] of n) e.lineTo(t, r);
	e.closePath(), e.fillStyle = t, e.fill(), r && (e.lineWidth = r, e.stroke());
}
function a2(e, t, n, ...r) {
	e.save(), e.strokeStyle = t, e.lineWidth = n;
	for (let t of r) {
		e.beginPath();
		for (let [n, r] of t) e.lineTo(n, r);
		e.stroke();
	}
	e.restore();
}
function o2(e, t, n, r, i, a = 0) {
	e.beginPath(), e.arc(n, r, i, 0, Math.PI * 2), e.fillStyle = t, e.fill(), a && (e.lineWidth = a, e.stroke());
}
function s2(e, t, n, r, i, ...a) {
	let o = e.createLinearGradient(t, n, r, i);
	return a.forEach((e, t) => o.addColorStop(t / (a.length - 1), e)), o;
}
var c2 = (e) => {
	let t = Math.sin(e * 127.1 + 11.7) * 43758.5453;
	return t - Math.floor(t);
}, l2 = () => n2(-164, -205, 314, 220, (e) => {
	e.fillStyle = "#1d1a2e", e.fillRect(-122, -30, 248, 31);
	for (let t of [
		-118,
		-64,
		-10,
		40,
		82,
		122
	]) e.fillStyle = "#8a5630", e.lineWidth = 2.5, e.fillRect(t - 4, -30, 8, 32), e.strokeRect(t - 4, -30, 8, 32);
	e.save(), e.translate(0, -26);
	let t = (t, n, r, i) => {
		e.fillStyle = s2(e, 0, n, 0, n + i, "#fff3b0", "#ffb93b"), e.fillRect(t, n, r, i), e.lineWidth = 3, e.strokeRect(t, n, r, i), a2(e, "#000", 2, [[t + r / 2, n], [t + r / 2, n + i]], [[t, n + i / 2], [t + r, n + i / 2]]);
	};
	a2(e, "#000", 11, [[60, -110], [60, -150]]), a2(e, "#8d95a5", 6, [[60, -110], [60, -150]]), i2(e, "#6b7384", [
		[47, -151],
		[60, -163],
		[73, -151]
	], 3);
	let n = s2(e, 0, -80, 0, 0, "#8a4a2c", "#b06a3a");
	i2(e, n, [
		[-24, -80],
		[128, -80],
		[128, 0],
		[-24, 0]
	], 3), a2(e, "#00000055", 2, [[-24, -20], [127, -20]], [[-24, -40], [127, -40]], [[-24, -60], [127, -60]]), i2(e, s2(e, 0, -124, 0, -72, "#59405f", "#3d2b4a"), [
		[-50, -124],
		[124, -124],
		[138, -72],
		[-14, -72]
	], 3.5), a2(e, "#00000066", 2, [[-34, -107], [128, -107]], [[-16, -90], [133, -90]]);
	let r = (e, t) => [e + (t + 124) * .2, t];
	for (let t = 6; t < 100; t += 25) i2(e, s2(e, t, -118, t + 24, -79, "#4f8fe0", "#1c3f8c"), [
		r(t, -118),
		r(t + 23, -118),
		r(t + 23, -79),
		r(t, -79)
	], 2.4), a2(e, "#a9cdf5", 1, ...[1, 2].map((e) => [r(t + 23 * e / 3, -117), r(t + 23 * e / 3, -80)]), ...[
		1,
		2,
		3
	].map((e) => [r(t + 1, -118 + 39 * e / 4), r(t + 22, -118 + 39 * e / 4)]));
	t(26, -56, 32, 28), t(80, -56, 32, 28), i2(e, n, [
		[-120, -78],
		[-66, -128],
		[-12, -78],
		[-12, -8],
		[-120, -8]
	], 3), a2(e, "#00000055", 2, [[-119, -28], [-13, -28]], [[-119, -50], [-13, -50]], [[-119, -72], [-13, -72]], [[-96, -95], [-36, -95]]), a2(e, "#000", 17, [
		[-134, -73],
		[-66, -137],
		[2, -73]
	]), a2(e, "#59405f", 10.5, [
		[-134, -73],
		[-66, -137],
		[2, -73]
	]), e.fillStyle = "#5fd0b4", e.fillRect(-79, -62, 26, 54), e.lineWidth = 3, e.strokeRect(-79, -62, 26, 54), o2(e, "#ffe927", -59, -34, 2.6, 1.5), t(-113, -62, 24, 24), t(-43, -62, 24, 24), e.restore();
	let i = 4.5;
	for (let [t, n] of [[-126, -1], [0, 1]]) {
		let r = (r, i) => i2(e, i, [
			[t, -29 - r],
			[t + n * 34, 6 - r],
			[t + n * 27, 6 - r],
			[t, -22 - r]
		], 1.4), a = [
			1,
			2,
			3
		].map((e) => ({
			from: t + n * (10 * e - 9),
			to: t + n * (10 * e + 3),
			y: -35 + e * 10.2
		}));
		r(i, "#7a4a28");
		for (let { from: t, to: n, y: r } of a) i2(e, "#d9a064", [
			[t, r],
			[n, r],
			[n, r - i],
			[t, r - i]
		], 1.2);
		r(0, "#a5672f");
		for (let { from: t, to: n, y: r } of a) i2(e, "#f2c78d", [
			[t, r - .5],
			[n, r - .5],
			[n, r + 2.6],
			[t, r + 2.6]
		], 1.2);
	}
	i2(e, "#c98a4f", [
		[-128, -35],
		[2, -35],
		[2, -25],
		[-128, -25]
	], 3);
}), u2 = {
	x: -96,
	y: 22,
	pipe: {
		x: -84,
		y: -62
	}
}, d2 = () => n2(-145, -75, 290, 150, (e) => {
	let t = "#8a5630";
	for (let n of [
		-34,
		20,
		74,
		124
	]) e.fillStyle = t, e.lineWidth = 2.5, e.fillRect(n - 4, 50, 8, 15), e.strokeRect(n - 4, 50, 8, 15);
	i2(e, "#c98a4f", [
		[-38, 12],
		[124, 12],
		[136, 48],
		[-46, 48]
	], 3), a2(e, "#00000045", 1.6, [[-40, 20], [126, 20]], [[-42, 28], [129, 28]], [[-44, 38], [132, 38]]), i2(e, t, [
		[-46, 48],
		[136, 48],
		[136, 56],
		[-46, 56]
	], 3);
	let n = (t, n, r) => {
		e.fillStyle = r ? "#a86c39" : "#b97a42", e.lineWidth = 2.2, r ? (e.fillRect(t - 7, n - 26, 14, 20), e.strokeRect(t - 7, n - 26, 14, 20), a2(e, "#000", 1.6, [[t - 2.3, n - 25], [t - 2.3, n - 7]], [[t + 2.3, n - 25], [t + 2.3, n - 7]])) : (a2(e, "#000", 3.6, [[t - 7, n - 8], [t - 8, n + 4]], [[t + 7, n - 8], [t + 8, n + 4]]), e.fillRect(t - 9, n - 27, 18, 19), e.strokeRect(t - 9, n - 27, 18, 19), a2(e, "#000", 1.6, [[t - 3, n - 26], [t - 3, n - 9]], [[t + 3, n - 26], [t + 3, n - 9]]));
	};
	for (let e of [
		-4,
		26,
		56,
		86
	]) n(e, 22, !0);
	for (let t of [-18, 104]) a2(e, "#000", 7, [[t, 18], [t, 37]]);
	for (let n of [-18, 104]) a2(e, t, 3, [[n, 18], [n, 37]]);
	i2(e, "#e0a565", [
		[-22, 8],
		[108, 8],
		[116, 20],
		[-30, 20]
	], 2.6), a2(e, "#00000040", 1.5, [[-26, 14], [112, 14]]), i2(e, t, [
		[-30, 20],
		[116, 20],
		[116, 24],
		[-30, 24]
	], 2.2);
	for (let e of [
		6,
		43,
		80
	]) n(e, 44, !1);
	let { x: r, y: i, pipe: a } = u2;
	a2(e, "#000", 10, [[a.x, i], [a.x, a.y]]), a2(e, "#8d95a5", 5.5, [[a.x, i], [a.x, a.y]]), i2(e, "#6b7384", [
		[a.x - 11, a.y],
		[a.x, a.y - 10],
		[a.x + 11, a.y]
	], 2.5);
	let [o, s, c] = [
		40,
		13,
		34
	];
	e.beginPath(), e.moveTo(r - o, i), e.lineTo(r - o + 2, i + c), e.quadraticCurveTo(r, i + c + s * 1.7, r + o - 2, i + c), e.lineTo(r + o, i), e.closePath(), e.fillStyle = s2(e, r - o, 0, r + o, 0, "#8f4f26", "#d9914f", "#e0a05c", "#8a4a24"), e.fill(), e.lineWidth = 3, e.stroke();
	for (let t = -3; t <= 3; t++) {
		let n = r + Math.sin(t * .42) * o, a = s * Math.cos(t * .42);
		a2(e, "#4a230c", 1.8, [[n, i + a], [n, i + c + a * .8]]);
	}
	for (let [t, n] of [["#000", 6.5], ["#9aa4b5", 3.2]]) e.strokeStyle = t, e.lineWidth = n, e.beginPath(), e.moveTo(r - o + 1, i + 17), e.quadraticCurveTo(r, i + 17 + s * 1.8, r + o - 1, i + 17), e.stroke();
	e.strokeStyle = "#000", e.beginPath(), e.ellipse(r, i, o, s, 0, 0, Math.PI * 2), e.fillStyle = "#e0a565", e.fill(), e.lineWidth = 3, e.stroke(), e.beginPath(), e.ellipse(r, i + 1, o - 7, s - 4, 0, 0, Math.PI * 2), e.fillStyle = "#5cc4d8", e.fill(), e.lineWidth = 2, e.stroke(), a2(e, "#d9fbff", 2, [[r - 18, i], [r - 6, i + 2]], [[r + 6, i - 1], [r + 17, i + 1]]);
}), f2 = (e, t, n) => n2(0, -t - 14, e, t + 34, (r) => {
	i2(r, "#6d6785", [
		[-5, -t],
		[e + 5, -t],
		[e + 5, 4],
		[-5, 4]
	]);
	let i = [];
	for (let r = 0; r * 7 < t + 8; r++) {
		let a = (5 + Math.min(1, r * 7 / t) * 9) * (n ? 1.5 : 1);
		for (let n = -1; n * a * 2.1 < e + 30; n++) {
			let e = r * 97 + n;
			i.push({
				x: n * a * 2.1 + c2(e) * a * 1.6,
				y: -t + r * 7 + c2(e + 7) * 5,
				r: a * (.62 + c2(e + 3) * .6),
				tint: Math.floor(c2(e + 5) * 4)
			});
		}
	}
	for (let { x: e, y: t, r: n, tint: a } of i) {
		let i = Array.from({ length: 8 }, (r, i) => {
			let a = i / 8 * Math.PI * 2 + .3, o = n * (.84 + c2(i + e) * .3);
			return [e + Math.cos(a) * o * 1.15, t + Math.sin(a) * o * .72];
		});
		i2(r, [
			"#8d87a2",
			"#a59db3",
			"#77718f",
			"#bcafb8"
		][a], i, n > 8 ? 2.2 : 1.5), a2(r, "#ffffff55", n * .16, [[e - n * .55, t - n * .28], [e + n * .1, t - n * .42]]);
	}
}, 2);
function p2(e, t, n, r, i, a) {
	let o = r * .4;
	e.fillStyle = i, e.fillRect(t - r * .03, n - r * .12, r * .06, r * .14);
	for (let s = 0; s < 4; s++) {
		let c = n - r + s * r * .19, l = o * (.42 + s * .2) / 2 + 2, u = c + r * .33;
		i2(e, i, [
			[t, c],
			[t + l, u],
			[t + l * .4, u - r * .03],
			[t, u + r * .015],
			[t - l * .4, u - r * .03],
			[t - l, u]
		]), a && i2(e, a, [
			[t, c + 3],
			[t - l * .86, u - 2],
			[t - l * .4, u - r * .045]
		]);
	}
}
var m2 = (e, t, n, r, i, a) => n2(0, -t * 1.25, e, t * 1.25 + 4, (o) => {
	for (let s = -1; s * n < e + n; s++) p2(o, s * n + c2(s + a) * n * .6, 3, t * (.62 + c2(s * 3 + a) * .55), r, i);
}, 2), h2 = (e, t, n, r, i) => n2(0, -t, e, t + 4, (a) => {
	for (let o = 0; o * 130 < e + 260; o++) {
		let e = o * 130 - 60 + c2(o + i) * 60, s = t * (.5 + c2(o * 5 + i) * .46), c = s * 1.35;
		i2(a, n, [
			[e - c, 4],
			[e, -s],
			[e + c, 4]
		]), i2(a, r, [
			[e - c * .22, -s * .78],
			[e, -s],
			[e + c * .22, -s * .78],
			[e + c * .09, -s * .71],
			[e, -s * .8],
			[e - c * .1, -s * .7]
		]);
	}
}, 2), g2 = (e, t, n) => n2(-110, -62, 220, 92, (r) => {
	let i = Array.from({ length: 9 }, (e, t) => {
		let r = t / 8;
		return [
			-84 + r * 168,
			-Math.sin(r * Math.PI) * 20 + c2(t + n) * 8,
			15 + Math.sin(r * Math.PI) * 18 + c2(t * 2 + n) * 5
		];
	});
	for (let [e, n, a] of i) o2(r, t, e, n + 4, a);
	for (let [t, n, a] of i) o2(r, e, t - 1, n - 3, a * .9);
}, 2), _2 = 42, v2 = 88, y2 = {
	half: 66,
	top: -4,
	bottom: 94
}, b2 = [
	{
		x: 0,
		y: 112,
		size: 1
	},
	{
		x: -68,
		y: 92,
		size: .62
	},
	{
		x: 68,
		y: 92,
		size: .62
	}
], x2 = () => n2(-y2.half, y2.top, y2.half * 2, y2.bottom - y2.top, (e) => {
	let t = () => {
		e.beginPath(), e.moveTo(-62, 0), e.quadraticCurveTo(0, 17, 62, 0), e.quadraticCurveTo(62, 50, _2, v2), e.quadraticCurveTo(0, 97, -42, v2), e.quadraticCurveTo(-62, 50, -62, 0), e.closePath();
	};
	t(), e.fillStyle = s2(e, -62, 0, 62, 0, "#8f4f26", "#d9914f", "#e8a662", "#b86c35", "#7c4220"), e.fill(), e.save(), e.clip();
	for (let t = -3; t <= 3; t++) a2(e, "#4a230c", 2, [
		[t * 17.5, 0],
		[t * 17, 45],
		[t * 12, 100]
	]);
	for (let t = 0; t < 16; t++) {
		let n = (c2(t) - .5) * 110, r = 14 + c2(t + 40) * 70;
		a2(e, "#4a230c55", 1.2, [[n, r], [n * .98, r + 9 + c2(t + 9) * 9]]);
	}
	for (let t of [21, 74]) for (let [n, r] of [
		["#000", 13],
		["#9aa4b5", 8],
		["#dfe6f0", 2]
	]) e.strokeStyle = n, e.lineWidth = r, e.beginPath(), e.moveTo(-70, t - (r === 2 ? 2 : 0)), e.quadraticCurveTo(0, t + 15 - (r === 2 ? 2 : 0), 70, t - (r === 2 ? 2 : 0)), e.stroke();
	e.restore(), e.save(), e.translate(0, 53), e.rotate(-.045), e.fillStyle = "#ffe927", e.lineWidth = 3, e.beginPath(), e.roundRect(-42, -13, 84, 26, 3), e.fill(), e.stroke(), e.fillStyle = "#000", e.font = "25px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("BRAND", 0, 9.5, 66), e.fillStyle = "#c9d0dc";
	for (let t of [-1, 1]) e.save(), e.translate(t * 40, -t * 12), e.rotate(.75), e.fillRect(-8, -3, 16, 6), e.restore();
	e.restore(), t(), e.lineWidth = 3.5, e.stroke();
}), S2 = () => n2(-66, -14, 132, 30, (e) => {
	e.beginPath(), e.ellipse(0, 0, 62, 11, 0, 0, Math.PI * 2), e.fillStyle = "#3a1c0c", e.fill(), e.lineWidth = 3.5, e.stroke();
}), C2 = () => n2(-4, -4, 62, 84, (e) => {
	i2(e, s2(e, 0, 0, 50, 0, "#ff6161", "#c93444"), [
		[0, 0],
		[38, 34],
		[52, 76],
		[30, 66],
		[0, 56]
	], 3.5), a2(e, "#00000040", 2.5, [[9, 12], [9, 56]], [[19, 22], [19, 60]], [[29, 31], [29, 64]]);
}), w2 = () => n2(-18, -34, 36, 74, (e) => {
	e.fillStyle = "#6b7384", e.lineWidth = 3, e.fillRect(-7, -31, 14, 10), e.strokeRect(-7, -31, 14, 10), e.fillRect(-8, 24, 16, 13), e.strokeRect(-8, 24, 16, 13), e.fillStyle = s2(e, -15, 0, 15, 0, "#cfd6e2", "#ffffff", "#a9b3c4"), e.beginPath(), e.roundRect(-15, -23, 30, 50, 12), e.fill(), e.stroke(), e.fillStyle = "#ff6161", e.fillRect(-13.5, -3, 27, 9), e.lineWidth = 2, e.strokeRect(-13.5, -3, 27, 9);
}), T2 = () => n2(-26, -4, 52, 30, (e) => {
	i2(e, s2(e, -20, 0, 20, 0, "#59606f", "#c3cad6", "#454b58"), [
		[-13, 0],
		[13, 0],
		[22, 22],
		[-22, 22]
	], 3.5), a2(e, "#00000060", 2, [[-16, 9], [16, 9]]);
}), E2 = (e) => n2(-y2.half, y2.top, y2.half * 2, 50, (t) => {
	let n = [
		[-60, 26],
		[-50, 40],
		[-43, 31],
		[-30, 43],
		[-20, 34],
		[-8, 46],
		[3, 36],
		[15, 45],
		[25, 33],
		[37, 42],
		[46, 30],
		[54, 38],
		[60, 24]
	];
	t.save(), t.beginPath(), t.moveTo(-70, -10);
	for (let [e, r] of n) t.lineTo(e, r);
	t.lineTo(70, -10), t.closePath(), t.clip(), r2(t, e), t.restore(), a2(t, "#000", 3, n);
}), e4 = (e, t = 88) => n2(-t - 4, -t * .86, t * 2 + 8, t * .98, (n) => {
	let r = t * .8, i = e.length, a = (e) => -t + e * 2 * t / i;
	for (let o = 0; o < i; o++) {
		let [i, s] = [a(o), a(o + 1)];
		n.beginPath(), n.moveTo(i, 0), n.quadraticCurveTo(i * 1.02, -r * .86, 0, -r), n.quadraticCurveTo(s * 1.02, -r * .86, s, 0), n.quadraticCurveTo((i + s) / 2, -t * .13, i, 0), n.fillStyle = e[o], n.fill(), n.lineWidth = t > 50 ? 3 : 2.5, n.stroke();
	}
}), t4 = [
	[
		-.38,
		-.34,
		.2
	],
	[
		.25,
		-.5,
		.12
	],
	[
		.4,
		.08,
		.23
	],
	[
		-.1,
		.22,
		.13
	],
	[
		-.52,
		.27,
		.11
	],
	[
		.1,
		.62,
		.17
	],
	[
		-.3,
		.68,
		.08
	],
	[
		.66,
		-.28,
		.08
	],
	[
		-.2,
		-.925,
		.028
	],
	[
		.07,
		-.95,
		.02
	],
	[
		.24,
		-.9,
		.034
	],
	[
		-.07,
		-.88,
		.036
	],
	[
		-.36,
		-.86,
		.034
	],
	[
		.15,
		-.83,
		.024
	],
	[
		.4,
		-.82,
		.03
	]
];
function n4(e, t, n, r) {
	e.save(), e.translate(t, n);
	let i = e.createRadialGradient(-r * .4, -r * .45, r * .1, 0, 0, r);
	i.addColorStop(0, "#fffbe8"), i.addColorStop(.6, "#dcdeea"), i.addColorStop(1, "#a3a6c4"), e.strokeStyle = "#000", o2(e, "#dcdeea", 0, 0, r, Math.min(4, r * .12) * 2), e.fillStyle = i, e.fill();
	for (let [t, n, i] of t4) {
		let a = Math.max(.3, 1 - Math.hypot(t, n) * .75);
		for (let [o, s, c] of [[
			"#8c8fae",
			1,
			0
		], [
			"#bcbfd3",
			.84,
			.14
		]]) e.beginPath(), e.ellipse(t * r, (n + i * c * a) * r, i * r * s, i * r * s * a, 0, 0, Math.PI * 2), e.fillStyle = o, e.fill();
	}
	e.restore();
}
var r4 = () => n2(-46, -46, 92, 92, (e) => {
	o2(e, "#3f8fd8", 0, 0, 40), e.save(), e.clip();
	for (let [t, n, r, i] of [
		[
			-16,
			-14,
			17,
			13
		],
		[
			-6,
			14,
			9,
			15
		],
		[
			22,
			-6,
			12,
			19
		],
		[
			2,
			-36,
			20,
			6
		]
	]) e.beginPath(), e.ellipse(t, n, r, i, .4, 0, Math.PI * 2), e.fillStyle = "#5fd0b4", e.fill();
	e.fillStyle = "#ffffffcc", e.fillRect(-34, -4, 30, 5), e.fillRect(4, 20, 28, 5), o2(e, "#06102e55", 26, 22, 44), e.restore(), e.lineWidth = 3, e.beginPath(), e.arc(0, 0, 40, 0, Math.PI * 2), e.stroke();
}), i4 = () => n2(-95, -45, 190, 90, (e) => {
	a2(e, "#000", 9, [[-82, 0], [82, 0]]), a2(e, "#c3cad6", 4, [[-82, 0], [82, 0]]);
	for (let t of [
		-84,
		-52,
		32,
		64
	]) e.fillStyle = "#2f57b0", e.lineWidth = 3, e.fillRect(t, -36, 20, 72), e.strokeRect(t, -36, 20, 72), a2(e, "#8fb4ff", 1.5, [[t + 10, -35], [t + 10, 35]], [[t, -12], [t + 20, -12]], [[t, 12], [t + 20, 12]]);
	e.fillStyle = s2(e, 0, -14, 0, 14, "#fff", "#aab3c4"), e.beginPath(), e.roundRect(-25, -14, 50, 28, 10), e.fill(), e.lineWidth = 3, e.stroke();
	for (let t of [
		-13,
		0,
		13
	]) o2(e, "#ffd75e", t, 0, 3.6, 1.8);
}, 2), a4 = (e) => n2(-34, -34, 68, 68, (t) => {
	let n = Array.from({ length: 9 }, (t, n) => {
		let r = n / 9 * Math.PI * 2, i = 21 + c2(n + e) * 10;
		return [Math.cos(r) * i, Math.sin(r) * i * .85];
	});
	i2(t, s2(t, -20, -20, 20, 24, "#b39a94", "#5f4a5c"), n, 3), o2(t, "#00000033", -7, -5, 6), o2(t, "#00000033", 9, 7, 4);
}, 2), o4 = () => n2(-24, -150, 200, 176, (e) => {
	e.fillStyle = s2(e, 0, 0, 150, -126, "#8fe3ffee", "#8fe3ff00"), e.beginPath(), e.moveTo(-9, -14), e.lineTo(160, -146), e.lineTo(14, 10), e.fill(), o2(e, "#e8fbff", 0, 0, 15, 3), o2(e, "#9fd8ef", 4, 4, 6);
}, 2), s4 = () => n2(-8, -134, 92, 140, (e) => {
	a2(e, "#000", 8, [[0, 2], [0, -126]]), a2(e, "#dfe6f0", 3.5, [[0, 2], [0, -126]]), e.beginPath(), e.moveTo(2, -126), e.quadraticCurveTo(24, -136, 42, -126), e.quadraticCurveTo(60, -117, 78, -125), e.lineTo(78, -80), e.quadraticCurveTo(60, -72, 42, -81), e.quadraticCurveTo(24, -91, 2, -81), e.closePath(), e.fillStyle = "#ff9cdd", e.fill(), e.lineWidth = 3, e.stroke(), e.fillStyle = "#000", e.font = "20px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("NULLOS", 40, -96, 62);
}), c4 = () => n2(-95, -110, 190, 225, (e) => {
	let t = s2(e, -60, 0, 60, 0, "#ffe27a", "#fff6c9", "#ffc233", "#d98a14");
	for (let t of [-1, 1]) for (let [n, r] of [["#000", 17], ["#ffc233", 10]]) e.strokeStyle = n, e.lineWidth = r, e.beginPath(), e.moveTo(t * 52, -78), e.bezierCurveTo(t * 100, -84, t * 92, -14, t * 34, -8), e.stroke();
	e.strokeStyle = "#000", e.beginPath(), e.moveTo(-60, -98), e.lineTo(60, -98), e.bezierCurveTo(58, -20, 40, 18, 11, 24), e.lineTo(13, 58), e.lineTo(-13, 58), e.lineTo(-11, 24), e.bezierCurveTo(-40, 18, -58, -20, -60, -98), e.closePath(), e.fillStyle = t, e.fill(), e.lineWidth = 4, e.stroke(), i2(e, t, [
		[-34, 58],
		[34, 58],
		[42, 82],
		[-42, 82]
	], 4), i2(e, "#4a230c", [
		[-50, 82],
		[50, 82],
		[54, 108],
		[-54, 108]
	], 4), e.fillStyle = "#000", e.font = "50px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("50x", 0, -28, 84);
}, 2), l4 = () => n2(-75, -36, 150, 66, (e) => {
	i2(e, "#c93444", [
		[44, -8],
		[66, -34],
		[72, -32],
		[66, -2]
	], 3), e.beginPath(), e.moveTo(-70, 2), e.quadraticCurveTo(-62, -13, -38, -13), e.lineTo(50, -11), e.quadraticCurveTo(70, -8, 70, -3), e.quadraticCurveTo(50, 12, 20, 13), e.lineTo(-44, 13), e.quadraticCurveTo(-64, 12, -70, 2), e.fillStyle = "#eef2f8", e.fill(), e.lineWidth = 3, e.stroke();
	for (let t = 0; t < 8; t++) o2(e, "#ffd75e", -40 + t * 11, -3, 3, 1.5);
	i2(e, "#9aa4b5", [
		[-14, 4],
		[14, 4],
		[36, 26],
		[22, 26]
	], 3);
}, 2), u4 = (e) => n2(-24, -20, 48, 38, (t) => {
	t.beginPath(), t.ellipse(4, 0, 13, 5.5, 0, 0, Math.PI * 2), t.fillStyle = "#6b4a35", t.fill(), a2(t, "#1c1720", 4, [[-7, -1], [-18, -4]]), o2(t, "#1c1720", -19, -4, 3.2), o2(t, "#fff", -17, -2.6, 1.4), i2(t, "#3f2c26", e ? [
		[-3, -1],
		[12, -18],
		[10, 0]
	] : [
		[-3, 0],
		[13, 15],
		[10, -1]
	]);
}, 2), d4 = () => n2(0, 0, 4, 128, (e) => {
	e.fillStyle = s2(e, 0, 0, 0, 128, "#c891f300", "#c891f355", "#5fd0b4aa", "#8affc9ee", "#8affc900"), e.fillRect(0, 0, 4, 128);
}, 1), f4 = (e) => 900 * e + 1400 * e * e, p4 = (e) => f4(Math.log(e)), m4 = [
	[
		0,
		[
			31,
			37,
			96
		],
		[
			150,
			74,
			140
		],
		[
			255,
			158,
			84
		]
	],
	[
		.18,
		[
			28,
			32,
			90
		],
		[
			112,
			64,
			146
		],
		[
			244,
			130,
			104
		]
	],
	[
		.42,
		[
			22,
			27,
			80
		],
		[
			62,
			58,
			138
		],
		[
			160,
			92,
			158
		]
	],
	[
		.7,
		[
			15,
			20,
			64
		],
		[
			35,
			50,
			116
		],
		[
			66,
			96,
			164
		]
	],
	[
		1.1,
		[
			9,
			13,
			46
		],
		[
			18,
			34,
			82
		],
		[
			30,
			78,
			124
		]
	],
	[
		1.6,
		[
			6,
			8,
			30
		],
		[
			12,
			18,
			54
		],
		[
			20,
			44,
			88
		]
	],
	[
		2.3,
		[
			10,
			6,
			32
		],
		[
			22,
			12,
			56
		],
		[
			38,
			18,
			78
		]
	],
	[
		3.9,
		[
			24,
			8,
			44
		],
		[
			52,
			16,
			78
		],
		[
			96,
			30,
			100
		]
	]
], h4 = [
	"#ff9cdd",
	"#5fd0b4",
	"#ffe927",
	"#70acfe",
	"#ffffff",
	"#ffa24b"
], g4 = [
	"#ff6161",
	"#ffe927",
	"#5fd0b4",
	"#70acfe",
	"#ff9cdd"
], _4 = {
	w: 428,
	h: 500,
	scale: .3,
	x: -68,
	y: -130,
	lamp: {
		x: -11.5,
		y: -118
	}
}, v4 = (e) => Math.min(1, Math.max(0, e)), y4 = (e, t, n) => {
	let r = v4((e - t) / (n - t));
	return r * r * (3 - 2 * r);
}, b4 = (e, t) => (e % t + t) % t, x4 = (e) => {
	let t = Math.sin(e * 91.7 + 3.1) * 24634.6345;
	return t - Math.floor(t);
}, S4 = (e) => e[Math.floor(Math.random() * e.length)], C4 = (e, t) => e + Math.random() * (t - e);
function w4(e) {
	let t = 0;
	for (; t < m4.length - 2 && e > m4[t + 1][0];) t++;
	let [n, r] = [m4[t], m4[t + 1]], i = v4((e - n[0]) / (r[0] - n[0]));
	return [
		1,
		2,
		3
	].map((e) => `rgb(${n[e].map((t, n) => Math.round(t + (r[e][n] - t) * i)).join()})`);
}
var T4 = (e) => e > 2.3 ? [
	"#a34bff",
	"#ff9cdd",
	"#fff"
] : e > 1.6 ? [
	"#ff3d7f",
	"#ff9a4b",
	"#fff6c9"
] : [
	"#ff5a2e",
	"#ffb02e",
	"#fff6b0"
];
function E4(e) {
	let t = {
		shack: l2(),
		hull: x2(),
		tub: S2(),
		fin: C2(),
		tank: w2(),
		nozzle: T2(),
		chute: e4([
			"#ff6161",
			"#fff4d6",
			"#5fd0b4",
			"#ffe927",
			"#70acfe",
			"#ff9cdd"
		]),
		small: g4.map((e) => e4([
			e,
			"#fff",
			e,
			"#fff"
		], 30)),
		clouds: [[g2("#ffd9c2", "#c9779b", 1), g2("#ffcdbd", "#b56c9c", 5)], [g2("#c3c6ee", "#6a68ad", 9), g2("#aeb4e6", "#5a5ba4", 14)]],
		earth: r4(),
		station: i4(),
		rocks: [
			a4(1),
			a4(12),
			a4(23)
		],
		comet: o4(),
		trophy: c4(),
		flag: s4(),
		plane: l4(),
		geese: [u4(!0), u4(!1)],
		curtain: d4(),
		yard: d2()
	}, n = E2(t.hull), r = document.createElement("canvas"), i, a, o = 0, s = 0, c = 0, l = 0, u = 9, d = 0, f = 0, p = 0, m = 0, h = 1, g = {
		x: 0,
		y: 0
	}, _ = 0, v = 0, y = [], b = [], x = [], S = 0, C = (e, t) => {
		y.length > 420 && y.shift(), y.push({
			kind: e,
			x: g.x,
			y: g.y,
			vx: 0,
			vy: 0,
			age: 0,
			life: 1,
			size: 6,
			color: "#fff",
			gravity: 0,
			...t
		});
	};
	function w(e, t, n, r) {
		for (let i = 0; i < t; i++) {
			let t = Math.random() * Math.PI * 2, i = n * C4(.25, 1);
			C(e, {
				vx: Math.cos(t) * i,
				vy: Math.sin(t) * i,
				...r()
			});
		}
	}
	function T(e, t, n) {
		y = y.filter((e) => (e.age += t) < e.life);
		for (let e of y) {
			e.vy += e.gravity * t;
			let r = Math.exp(-t * (e.kind === "paper" ? 1.6 : 1.9));
			e.vx *= r, e.kind !== "spark" && (e.vy *= r), e.x += e.vx * t, e.y += e.vy * t + (e.kind === "paper" ? 0 : n), e.kind === "smoke" && e.y > _ - 6 && (e.y = _ - 6);
		}
		let r = y.filter((e) => e.kind === "smoke"), i = (e) => {
			let t = e.age / e.life;
			return e.size * (.45 + .75 * Math.sqrt(t)) * (1 - y4(t, .55, 1));
		};
		e.fillStyle = "#000";
		for (let t of r) {
			let n = i(t);
			n < 1 || (e.beginPath(), e.arc(t.x, t.y, n + 2.5, 0, Math.PI * 2), e.fill());
		}
		for (let t of r) {
			let n = i(t);
			n < 1 || (e.fillStyle = t.color, e.beginPath(), e.arc(t.x, t.y, n, 0, Math.PI * 2), e.fill());
		}
		for (let t of y) {
			let n = t.age / t.life;
			t.kind !== "smoke" && (e.globalAlpha = 1 - y4(n, .6, 1), e.fillStyle = t.color, t.kind === "spark" ? (e.beginPath(), e.arc(t.x, t.y, t.size * (1 - n * .6), 0, Math.PI * 2), e.fill()) : (e.save(), e.translate(t.x, t.y), e.rotate(t.age * 6 + t.size), e.scale(1, Math.cos(t.age * 9 + t.size)), e.fillRect(-t.size * .7, -t.size * .45, t.size * 1.4, t.size * .9), e.restore()));
		}
		e.globalAlpha = 1;
	}
	function E(e, t, n, r, i, a) {
		e.save(), e.translate(t, n), e.rotate(r), e.globalCompositeOperation = "lighter";
		for (let [t, n] of [[.3, .2], [.17, .34]]) {
			let r = e.createLinearGradient(0, 0, i, 0);
			r.addColorStop(0, `rgba(255,244,196,${n * a})`), r.addColorStop(.35, `rgba(255,238,170,${n * a * .55})`), r.addColorStop(1, "rgba(255,238,170,0)"), e.fillStyle = r, e.beginPath(), e.moveTo(0, 0), e.arc(0, 0, i, -t, t), e.closePath(), e.fill();
		}
		e.restore();
	}
	function D(e, t, n, r, i, a) {
		if (a <= 0) return;
		let o = e.createRadialGradient(t, n, 0, t, n, r);
		o.addColorStop(0, `rgba(${i},${a})`), o.addColorStop(1, `rgba(${i},0)`), e.save(), e.globalCompositeOperation = "lighter", e.fillStyle = o, e.fillRect(t - r, n - r, r * 2, r * 2), e.restore();
	}
	function O(t, n, r, i, a, o, s) {
		let c = (e) => [n[0] + (r[0] - n[0]) * e, n[1] + (r[1] - n[1]) * e + Math.sin(e * Math.PI) * i];
		t.strokeStyle = "#000", t.lineWidth = 2, t.beginPath();
		for (let e = 0; e <= 14; e++) t.lineTo(...c(e / 14));
		t.stroke();
		for (let n = 0; n < a; n++) {
			let [r, i] = c((n + .5) / a), l = e || (Math.floor(o / 420) + n) % 3 != 0;
			t.fillStyle = g4[n % g4.length], t.globalAlpha = l ? 1 : .45, t.beginPath(), t.arc(r, i + s, s, 0, Math.PI * 2), t.fill(), t.globalAlpha = 1, t.lineWidth = 1.5, t.stroke();
		}
	}
	function k(t, n, r, i, a, o, s) {
		let c = T4(o);
		t.save(), t.translate(n, r), t.scale(i, i), [
			1,
			.68,
			.36
		].forEach((r, i) => {
			let o = 19 * (.35 + r * .65), l = a * r + (e ? 0 : Math.sin(s / 31 + i * 2 + n) * 7 * r), u = e ? 0 : Math.sin(s / 47 + n) * 5;
			t.beginPath(), t.moveTo(-o * .8, 0), t.bezierCurveTo(-o * 1.35, a * .35 * r, -o * .5, a * .6 * r, u, l), t.bezierCurveTo(o * .5, a * .6 * r, o * 1.35, a * .35 * r, o * .8, 0), t.closePath(), t.fillStyle = c[i], t.fill(), i || (t.lineWidth = 3, t.strokeStyle = "#000", t.stroke());
		}), t.restore();
	}
	function A(e) {
		a ? r2(e, a, _4.x, _4.y, _4.scale) : (e.lineWidth = 3, e.strokeStyle = "#000", e.fillStyle = "#2b3d6b", e.beginPath(), e.ellipse(0, 0, 54, 62, 0, Math.PI, 0), e.fill(), e.stroke(), e.fillStyle = "#e0a57c", e.beginPath(), e.arc(-14, -88, 30, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = "#1c1720", e.fillRect(-45, -114, 62, 9), e.strokeRect(-32, -92, 16, 11), e.strokeRect(-10, -92, 16, 11), e.beginPath(), e.arc(-13, -76, 9, .2, Math.PI - .2), e.stroke());
	}
	function j(e, t) {
		let { x: n, y: r } = _4.lamp;
		D(e, n, r, 15 + t * 5, "255,246,205", .9);
	}
	return {
		dress(e) {
			a = function(e, t, n) {
				let r = document.createElement("canvas");
				return r.width = t, r.height = n, r.getContext("2d").drawImage(e, 0, 0, t, n), {
					el: r,
					x: 0,
					y: 0,
					w: t,
					h: n
				};
			}(e, _4.w, _4.h);
		},
		reset() {
			s = c = l = f = p = d = m = 0, u = 9, y = [], b = [], x = [], S = 0;
		},
		jump(e, t, n = !1) {
			x.push({
				age: 0,
				side: S % 2 ? 1 : -1,
				lane: Math.floor(S / 2) % 3,
				name: e,
				won: t,
				mine: n
			}), S++;
		},
		liftoff() {
			c = 14, d = 1, l = .35;
		},
		milestone() {
			c = Math.max(c, 7), d = 1, w("paper", 26, 420, () => ({
				color: S4(h4),
				life: 1,
				size: C4(5, 9),
				gravity: 160
			}));
		},
		win() {
			l = .35, w("paper", 90, 760, () => ({
				color: S4(h4),
				life: C4(1.3, 2.2),
				size: C4(6, 11),
				gravity: 320
			}));
		},
		crash() {
			v = g.x, c = 26, l = 1, u = 0, w("spark", 54, 640, () => ({
				color: S4([
					"#ff6161",
					"#ffa24b",
					"#ffe927",
					"#fff"
				]),
				life: C4(.4, .9),
				size: C4(3, 7),
				gravity: 500
			})), w("smoke", 30, 330, () => ({
				color: S4([
					"#fff6e0",
					"#ffcf8a",
					"#c9b7d6",
					"#8d85a8"
				]),
				life: C4(.8, 1.7),
				size: C4(20, 42) * h,
				gravity: -40
			}));
			let e = (e, t, n) => b.push({
				x: e * h,
				y: t * h,
				vx: e * C4(4, 7) + C4(-60, 60),
				vy: C4(-420, -120) + t,
				turn: 0,
				spin: C4(-9, 9),
				draw: n
			});
			for (let n = 0; n < 7; n++) {
				let r = 108 / 7, i = -54 + n * r;
				e(i + r / 2, 58, (e) => {
					e.save(), e.beginPath(), e.rect(-7.714285714285714, -28, r, 58), e.clip(), r2(e, t.hull, -(i + r / 2), -58), e.restore(), e.lineWidth = 3, e.strokeStyle = "#000", e.strokeRect(-7.714285714285714, -28, r, 54);
				});
			}
			for (let n of [-1, 1]) e(n * 70, 56, (e) => r2(e, t.tank)), e(n * 50, 50, (e) => {
				e.scale(n, 1), r2(e, t.fin, -26, -40);
			});
			e(0, 100, (e) => r2(e, t.nozzle, 0, -10));
		},
		draw(a, y, S, w) {
			let { phase: ee, climb: M, time: N, wait: P } = w, te = Math.min(.05, Math.max(0, (N - o) / 1e3));
			o = N;
			let ne = ee === "flying", F = ee === "crashed", I = ee === "top", re = v4(M / 2.6);
			(ne || I) && (s += (1 - s) * (1 - Math.exp(-te * 1.7))), F && (f += te), I && (p += te), c *= Math.exp(-te * 5), l = Math.max(0, l - te * 3.2), d *= Math.exp(-te * 2.4), u += te;
			let L = F ? 130 * f * f * Math.min(1, 1.6 / Math.max(f, .01)) : 0, ie = Math.max(0, f4(M) - L), ae = Math.max(-60, Math.min(140, ie - m));
			m = ie;
			let oe = Math.max(120, S - w.top - w.bottom), R = y >= 700, z = R ? 96 : Math.max(24, Math.min(50, (oe - 290) * .35)), se = R ? y / 2 + 90 : y * .62;
			h = Math.max(.5, Math.min(R ? 1.5 : 1.12, oe / 335)), _ = S - w.bottom - z + ie;
			let B = S - w.bottom - z - 123 * h, ce = w.top + (oe - 335 * h) / 2 + 150 * h, le = B + (Math.min(B, ce) - B) * s, V = I ? 1 - y4(p, 0, .9) : 1, ue = e ? 0 : V * (ne || I ? Math.sin(N / 520) * (5 + re * 13) * s : 0), de = F ? Math.max(0, 1 - (f / .38 - 1) ** 2) * 62 - y4(f, .3, 1.1) * 60 - Math.max(0, f - .4) * 24 : 0, fe = I ? (1 - V) * 24 * h : e ? 0 : ne ? Math.sin(N / 300) * 6 * s : 0, pe = ee === "ground" ? y4(3 - P, 0, 3) : 0, me = e ? 0 : c + (ne ? .8 + re * 2.4 : 0) + pe * 1.6;
			g = {
				x: se + (y / 2 - se) * s + ue,
				y: Math.min(le + fe - de * h, F ? _ - 30 * h : 1e400)
			}, i && i.w === y || (i = {
				w: y,
				far: h2(y + 40, R ? 210 : 130, "#5b3f86", "#f7b3a4", 2),
				trees: m2(y + 40, R ? 120 : 84, 34, "#33285f", void 0, 4),
				near: m2(y + 40, R ? 190 : 118, 46, "#15233f", "#1f4354", 8),
				shore: f2(y + 40, R ? 146 : 76, R)
			}), a.save();
			let [H, U, he] = w4(M), ge = S - w.bottom * .75, _e = a.createLinearGradient(0, 0, 0, ge);
			_e.addColorStop(0, H), _e.addColorStop(.55, U), _e.addColorStop(1, he), a.fillStyle = _e, a.fillRect(0, 0, y, S);
			let ve = e ? 1 : 1 + d * .045;
			a.translate(y / 2, g.y), a.scale(ve, ve), a.translate(-y / 2 + (Math.random() - .5) * me, -g.y + (Math.random() - .5) * me), a.lineJoin = a.lineCap = "round";
			let ye = y4(M, .1, 1.1);
			a.fillStyle = "#fff";
			let be = R ? 170 : 90, W = ne ? v4((M - 1.4) / 2) : 0;
			for (let t = 0; t < be; t++) {
				let n = .03 + t % 3 * .035, r = b4(x4(t) * S + ie * n, S + 20) - 10, i = 1 - y4(r, ge * .35, ge * .8), o = e ? 1 : .72 + .28 * Math.sin(N / 260 + t * 1.7);
				a.globalAlpha = Math.max(ye, i * .55) * o * (.45 + t % 3 * .27);
				let s = 1.2 + t % 3 * .75;
				a.fillRect(x4(t + 500) * y, r, s, s * (1 + (e ? 0 : t % 3 * W * 7)));
			}
			a.globalAlpha = 1, M < 1 && D(a, y * .76, ge - 70 + ie * .2, y * .5 + 90, "255,170,90", .5 * (1 - y4(M, 0, .8)));
			let xe = y4(M, .62, 1.05) * (1 - y4(M, 1.65, 2.1));
			if (xe > .01) {
				let [n, i] = [Math.ceil(y / 5), Math.ceil(S / 5)];
				(r.width !== n || r.height !== i) && (r.width = n, r.height = i);
				let o = r.getContext("2d");
				o.globalCompositeOperation = "source-over", o.clearRect(0, 0, n, i), o.globalCompositeOperation = "lighter";
				let s = e ? 0 : N / 1e3;
				for (let e = 0; e < 3; e++) for (let r = 0; r < n; r++) {
					let n = r * 5, i = Math.sin(n / (95 + e * 34) + s * (.5 + e * .13) + e * 2) * 34 + Math.sin(n / 37 - s * .8 + e) * 9, a = S * (.24 + e * .05) + Math.sin(n / 21 + s * 1.6 + e * 4) * 26, c = S * (.05 + e * .13) + i + (M - .9) * 130;
					o.globalAlpha = xe * (.5 + .35 * Math.sin(n / 58 + s * .9 + e * 3)) * .75, o.drawImage(t.curtain.el, r, c / 5, 1, a / 5);
				}
				a.save(), a.globalCompositeOperation = "lighter", a.drawImage(r, -20, -20, y + 40, S + 40), a.restore();
			}
			let Se = (e, t, n, r, i, o = 0) => {
				let s = g.y + o + (ie - p4(e)) * t;
				if (!(s + (n.y + n.h) * i < -20 || s + n.y * i > S + 20)) return r2(a, n, r, s, i), s;
			}, Ce = I ? y4(p, 0, .95) : 0, we = ce + 136 * h;
			if (M > 1.75) {
				let e = v4((M - 1.75) / 1.55), t = y4(M, 3.3, 3.9), n = Math.max(y * 1.05, 520), r = 15 * ((y * .27 + 20) / 15) ** e, i = (e, n) => e + (n - e) * t;
				a.globalAlpha = y4(M, 1.75, 1.95);
				let [o, s, c] = [
					i(y * .79, y / 2),
					i(w.top + oe * .2, we + n),
					r * (n / r) ** t
				];
				D(a, o, s, c * 1.5, "210,220,255", .22), n4(a, o, s, c), a.globalAlpha = 1;
			}
			let Te = y4(M, 3.45, 3.85);
			Te > 0 && (a.globalAlpha = Te, r2(a, t.earth, y * .17, w.top + oe * .12, h), a.globalAlpha = 1);
			let Ee = R ? 1.5 : .95;
			Se(10, .3, t.station, y * .22, Ee, -70);
			for (let e = 0; e < 16; e++) {
				let n = e % 2 ? .02 + x4(e + 40) * .24 : .76 + x4(e + 40) * .24;
				Se(17 + x4(e + 20) * 7, .24 + x4(e) * .12, t.rocks[e % 3], n * y, Ee * (.45 + x4(e + 60) * .7));
			}
			Se(31, .3, t.comet, y * .16, Ee, -30);
			let et = y4(M, .95, 1.5) * (1 - y4(M, 1.7, 2.5));
			if (et > 0) {
				let e = y * 1.5 + 300, t = S - w.bottom + 110 - et * 130 + e;
				for (let [n, r] of [
					[30, "#3f9dff22"],
					[16, "#6fc0ff44"],
					[6, "#bfe6ffaa"]
				]) a.fillStyle = r, a.beginPath(), a.arc(y / 2, t, e + n, 0, Math.PI * 2), a.fill();
				let n = a.createLinearGradient(0, t - e, 0, t - e + 230);
				n.addColorStop(0, "#3f8fd8"), n.addColorStop(1, "#0f2a5e"), a.fillStyle = n, a.beginPath(), a.arc(y / 2, t, e, 0, Math.PI * 2), a.fill();
				for (let n = 0; n < 46; n++) {
					let r = -Math.PI / 2 + (x4(n + 70) - .5) * (y / e) * 1.1, i = e - 12 - x4(n + 170) * 120;
					a.fillStyle = "#ffd98a", a.globalAlpha = .35 + x4(n + 270) * .6, a.fillRect(y / 2 + Math.cos(r) * i, t + Math.sin(r) * i, 2.4, 2.4);
				}
				a.globalAlpha = 1;
			}
			ie < 5e3 && (r2(a, i.far, -20, ge - 44 + ie * .22), a.fillStyle = "#5b3f86", a.fillRect(-20, ge - 42 + ie * .22, y + 40, S), r2(a, i.trees, -20, ge - 22 + ie * .42), a.fillStyle = "#33285f", a.fillRect(-20, ge - 20 + ie * .42, y + 40, S));
			let tt = .55 + ye * .45, nt = {
				x: g.x + _4.lamp.x * h,
				y: g.y + _4.lamp.y * h
			}, rt = -1.02 + (e ? 0 : Math.sin(N / 900) * .2 + Math.sin(N / 370) * .05), it = (n) => {
				for (let r = 0; r < 26; r++) {
					if ((r % 4 == 0 && r > 7) !== n || r % 8 < 3 && r < 8) continue;
					let i = r > 7, o = i ? 1.5 + x4(r) * .42 : 1.1 + r * .045, s = n ? 1.3 : (i ? .85 : .6) + x4(r + 60) * .3, c = t.clouds[+(o > 1.45)][r % 2];
					a.globalAlpha = n ? .93 : .8;
					let l = n ? (r % 8 ? y + 40 : -40) + (x4(r + 30) - .5) * 60 : x4(r + 30) * (y + 120) - 60, u = e ? 0 : Math.sin(N / 4e3 + r) * 12;
					Se(o, s, c, l + u, (n ? 1.5 : .75 + x4(r + 90) * .5) * (R ? 1.7 : 1));
				}
				a.globalAlpha = 1;
			};
			it(!1);
			let at = e ? 0 : Math.floor(N / 170) % 2;
			for (let n = -3; n <= 3; n++) {
				let r = y * 1.02 - N / 26 % (y * 1.5) * !e + Math.abs(n) * 25 - (e ? y * .7 : 0);
				Se(1.24, .75, t.geese[(at + Math.abs(n)) % 2], r, .8, n * 15 - 70);
			}
			if (Se(2.35, .6, t.plane, y * .2 + (e ? 0 : Math.sin(N / 2600) * 20), R ? 1.4 : .9), E(a, nt.x, nt.y, rt, Math.max(y, S) * .72, tt), !e) {
				a.fillStyle = "#fffbe0";
				for (let e = 0; e < 70; e++) {
					let t = b4(x4(e + 900) * y + Math.sin(N / 1300 + e) * 14, y), n = b4(x4(e + 990) * S + ie * (.7 + e % 4 * .18) + N * .012, S), r = Math.abs(Math.atan2(n - nt.y, t - nt.x) - rt);
					if (r > .27) continue;
					let i = Math.hypot(t - nt.x, n - nt.y) / (S * .7);
					a.globalAlpha = v4((.27 - r) * 7) * v4(1.05 - i) * tt, a.beginPath(), a.arc(t, n, 1.1 + e % 3 * .7, 0, Math.PI * 2), a.fill();
				}
				a.globalAlpha = 1;
			}
			let ot = R ? 1.25 : Math.min(.62, y / 390 * .62), st = _ - 88 * ot - (R ? 16 : 8), ct = _ + (R ? 34 : 20);
			if (st < S + 240) {
				r2(a, i.near, -20, st + 2), a.fillStyle = "#2f6b52", a.beginPath(), a.moveTo(-40, st - 6), a.quadraticCurveTo(y * .5, st - 14, y + 40, st - 2), a.lineTo(y + 40, ct), a.lineTo(-40, ct), a.fill(), a.lineWidth = 3, a.strokeStyle = "#000", a.stroke(), r2(a, i.shore, -20, ct);
				let n = a.createLinearGradient(0, ct, 0, ct + 190);
				n.addColorStop(0, "#d9788f"), n.addColorStop(.35, "#7a4a92"), n.addColorStop(1, "#262a68"), a.fillStyle = n;
				let r = (t) => ct + Math.sin(t / 23) * 3 + (e ? 0 : Math.sin(N / 700 + t / 41) * 2.2);
				a.beginPath();
				for (let e = -40; e <= y + 40; e += 10) a.lineTo(e, r(e));
				a.lineTo(y + 40, S + 600), a.lineTo(-40, S + 600), a.fill(), a.strokeStyle = "#ffe9dc", a.lineWidth = 3, a.beginPath();
				for (let e = -40; e <= y + 40; e += 10) a.lineTo(e, r(e));
				a.stroke(), a.lineWidth = 2;
				for (let t = 0; t < y / 15; t++) {
					let n = ct + 11 + x4(t + 611) * 150, r = x4(t + 640) * y + (e ? 0 : Math.sin(N / 1100 + t) * 7);
					a.globalAlpha = .25 + x4(t + 670) * .35, a.beginPath(), a.moveTo(r, n), a.lineTo(r + 10 + x4(t) * 18, n), a.stroke();
				}
				a.globalAlpha = 1;
				let o = R ? y / 2 - 300 : 160 * ot;
				D(a, o - 40 * ot, st - 40 * ot, 130 * ot, "255,190,90", .35), r2(a, t.shack, o, st, ot), r2(a, t.yard, o, st, ot);
				let s = (t, n, r, i, s) => {
					for (let c = 0; c < 4; c++) {
						let l = e ? c / 4 : (N / 2600 + c / 4) % 1;
						a.globalAlpha = s * (1 - l), a.fillStyle = "#f3e4ef", a.beginPath(), a.arc(o + (t + Math.sin(l * 5 + c) * 6 + l * 12) * ot, st + (n - l * r) * ot, (i + l * i * 2.2) * ot, 0, Math.PI * 2), a.fill();
					}
					a.globalAlpha = 1;
				};
				s(60, -194, 62, 5, .42), s(u2.pipe.x, u2.pipe.y - 14, 58, 5, .5), s(u2.x - 12, u2.y - 4, 26, 6, .34), s(u2.x + 14, u2.y - 2, 22, 5, .3), a.strokeStyle = "#000", a.lineWidth = 3, a.fillStyle = "#c98a4f";
				let c = 86 * h;
				for (let e of [-1, 1]) a.beginPath(), a.arc(se + e * c * .62, _ + 4, 9 * h, 0, Math.PI * 2), a.fill(), a.stroke();
				a.fillRect(se - c, _ - 10 * h, c * 2, 9 * h), a.strokeRect(se - c, _ - 10 * h, c * 2, 9 * h);
			}
			if (ne && !e && M > .12) {
				a.strokeStyle = "#fff", a.lineWidth = 2.5;
				for (let e = 0; e < (R ? 26 : 14); e++) {
					let t = x4(e + 300) * y;
					if (Math.abs(t - g.x) < 78 * h) continue;
					a.globalAlpha = Math.min(.5, re * .75) * (.35 + e % 4 * .2);
					let n = 24 + re * 150, r = b4(x4(e + 400) * S + ie * 1.9, S + n * 2) - n;
					a.beginPath(), a.moveTo(t, r), a.lineTo(t, r + n), a.stroke();
				}
				a.globalAlpha = 1;
			}
			let lt = ne || I && p < .92 || pe > .05;
			if (lt && !e) {
				let e = pe ? pe * 26 : 34;
				for (let t of b2) {
					if (Math.random() > te * e * (t.size === 1 ? 1.4 : 1)) continue;
					let n = I || g.y + (t.y + 24) * h > _ - 60;
					C("smoke", {
						x: g.x + t.x * h,
						y: g.y + (t.y + (n ? 14 : 62)) * h,
						vx: n ? S4([-1, 1]) * C4(90, 330) : C4(-34, 34),
						vy: n ? C4(-24, 6) : C4(140, 300),
						life: n ? C4(.9, 1.8) : C4(.45, .9),
						size: (n ? C4(18, 34) : C4(9, 19)) * h,
						color: S4(I ? [
							"#eceef6",
							"#c3c6da",
							"#a3a6c4"
						] : n ? [
							"#fff3e2",
							"#ffdcb8",
							"#e3c4d4"
						] : M > 1.3 ? ["#b9b4e0", "#8d8ac2"] : ["#ffe6cf", "#e0bfd4"])
					});
				}
			}
			if (T(a, te, ae * .55), Ce > .98) {
				let n = e ? 1 : v4((p - .95) / .3), r = n * (1 + Math.sin(n * Math.PI) * .25), i = Math.min(y / 2 - 44 * h, 138 * h);
				r2(a, t.trophy, y / 2 - i, we + 12 * h - 60 * h * r, .55 * h * r), r2(a, t.flag, y / 2 + 94 * h, we + 8 * h, .85 * h * r);
			}
			if (lt && D(a, g.x, g.y + 150 * h, (120 + re * 60) * h, "255,140,60", .3 * (pe || 1)), a.save(), a.translate(g.x, g.y), a.scale(h, h), a.strokeStyle = "#000", F) {
				let r = e ? 1 : v4((f - .3) / .35), i = r < 1 ? r * (1 + Math.sin(r * Math.PI) * .3) : 1 + Math.sin(f * 5) * .015;
				a.rotate(e ? 0 : Math.sin(f * 2.7) * .15 * v4(f * 2));
				let o = -150 - 18 * r;
				if (r > 0) {
					a.lineWidth = 2, a.beginPath();
					for (let e of [
						-1,
						-.36,
						.36,
						1
					]) a.moveTo(e * 86 * i, o), a.lineTo(Math.sign(e) * 56, 4);
					a.stroke(), a.save(), a.translate(0, o), a.scale(i, r), r2(a, t.chute), a.restore();
				}
				r2(a, t.tub), A(a), r2(a, n), j(a, tt);
			} else {
				a.rotate(ue * .006 + (e ? 0 : pe * Math.sin(N / 28) * .012));
				let n = e ? 0 : d * .05;
				if (a.scale(1 - n, 1 + n), lt) {
					let e = pe ? 10 + pe * 26 : I ? 12 + 60 * V : 46 + re * 62 + d * 40;
					for (let t of b2) k(a, t.x, t.y, t.size, e / (t.size === 1 ? 1 : .8), M, N);
				}
				r2(a, t.nozzle, 0, 90);
				for (let e of [-1, 1]) a.save(), a.scale(e, 1), r2(a, t.fin, 40, 30), r2(a, t.tank, 68, 54), a.restore();
				r2(a, t.tub), A(a), r2(a, t.hull), O(a, [-61, 1], [61, 1], 16, 9, N, 3.6), j(a, tt);
			}
			if (a.restore(), b.length) {
				a.save();
				for (let e of b) {
					e.vy += 1150 * te, e.x += e.vx * te, e.y += e.vy * te + ae * .8, e.turn += e.spin * te;
					let t = v + e.x, n = le + e.y;
					n > _ - 12 && (n = _ - 12, e.y = n - le, e.vy *= -.36, e.vx *= .7, e.spin *= .5), a.save(), a.translate(t, n), a.rotate(e.turn), a.scale(h, h), e.draw(a), a.restore();
				}
				a.restore();
			}
			if (u < .42) {
				let e = u / .42;
				a.save(), a.translate(v, le + 40 * h), a.rotate(.2 - e * .25);
				let t = (70 + Math.sqrt(e) * 125) * h;
				for (let [n, r] of [
					[1, "#ff6161"],
					[.74, "#ffa24b"],
					[.48, "#ffe927"],
					[.25, "#fff"]
				]) {
					a.globalAlpha = 1 - y4(e, .55, 1), a.beginPath();
					for (let e = 0; e < 26; e++) {
						let r = e / 26 * Math.PI * 2, i = t * n * (e % 2 ? .62 : .88 + x4(e) * .3);
						a.lineTo(Math.cos(r) * i, Math.sin(r) * i);
					}
					a.closePath(), a.fillStyle = r, a.fill(), n === 1 && (a.lineWidth = 4, a.strokeStyle = "#000", a.stroke());
				}
				a.restore();
			}
			x = x.filter((e) => (e.age += te) < (e.mine ? 3.4 : 2.7));
			for (let n of x) {
				let r = n.mine ? 1.35 : 1, i = Math.max(112 * h, (y / 2 - 40 * r) * (.8 + n.lane * .1)), o = y / 2 + n.side * Math.min(i, y / 2 - 34 * r, 300) * (1 - Math.exp(-n.age * 3.2)), s = g.y - 40 - n.lane * 74 * h + (n.age - .25) * (n.mine ? 44 : 62) - Math.exp(-n.age * 5) * 40, c = e ? 0 : Math.sin(n.age * 3.4 + n.lane) * .13;
				a.save(), a.translate(o, s), a.rotate(c), a.scale(r, r), a.globalAlpha = v4((n.mine ? 3.4 : 2.7) - n.age), a.strokeStyle = "#000", a.lineWidth = 2, a.beginPath();
				for (let e of [
					-28,
					-10,
					10,
					28
				]) a.moveTo(e, -22), a.lineTo(0, 2);
				a.stroke(), r2(a, t.small[(n.lane * 2 + +(n.side > 0)) % t.small.length], 0, -22), a.textAlign = "center", a.lineWidth = 4.5, a.fillStyle = "#fff", a.font = "900 13px -apple-system, sans-serif", a.strokeText(n.name, 0, 14), a.fillText(n.name, 0, 14), a.fillStyle = "#ffe927", a.font = "900 17px -apple-system, sans-serif", a.strokeText(n.won, 0, 32), a.fillText(n.won, 0, 32), a.restore();
			}
			it(!0), a.restore(), l > 0 && !e && (a.fillStyle = `rgba(255,250,230,${l * .75})`, a.fillRect(0, 0, y, S));
		}
	};
}
// new-games/nullo-crash/StatIcon.vue?vue&type=script&setup=true&lang.ts
var e3 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, t3 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, n3 = ["d"], r3 = /* @__PURE__ */ wa({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (J(), Y("svg", e3, [...r[0] ||= [
			X("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			X("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			X("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (J(), Y("svg", t3, [X("path", { d: t[e.name] }, null, 8, n3)]));
	}
}), i3 = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, a3 = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black py-1.5 text-center text-black", o3 = "flex items-center gap-1 pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] max-[359px]:text-lg", s3 = "text-[11px] leading-tight font-bold text-black/60", c3 = /* @__PURE__ */ wa({
	__name: "StatBoxes",
	props: {
		coins: {},
		best: {},
		place: {},
		of: {}
	},
	emits: ["club"],
	setup(e) {
		return (t, n) => (J(), Y("div", i3, [
			X("div", { class: z([a3, "bg-yellowy"]) }, [ta((J(), Y("span", { class: z(o3) }, [Z(r3, {
				name: "coin",
				class: "size-5"
			}), Q(U(e.coins.toLocaleString("en-CA")), 1)])), [[K(vm), e.coins]]), X("span", { class: z(s3) }, "your coins")]),
			X("div", { class: z([a3, "bg-white"]) }, [ta((J(), Y("span", { class: z(o3) }, [Z(r3, {
				name: "trophy",
				class: "size-5"
			}), Q(U(e.best || "–"), 1)])), [[K(vm), e.best]]), X("span", { class: z(s3) }, "best jump")]),
			X("button", {
				type: "button",
				class: z([a3, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: n[0] ||= (e) => t.$emit("club")
			}, [X("span", { class: z(o3) }, [Z(r3, {
				name: "crown",
				class: "size-5"
			}), Q(U(e.place ? `#${e.place}` : "–"), 1)]), X("span", { class: z(s3) }, U(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), l3 = { class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black" }, u3 = {
	class: "pointer-events-none absolute inset-0 overflow-hidden",
	"aria-hidden": "true"
}, d3 = { class: "text-4xl leading-none" }, f3 = { class: "rounded-full border-2 border-black bg-white px-1.5 text-xs font-black" }, p3 = { class: "text-white [paint-order:stroke_fill] [-webkit-text-stroke:6px_#000] max-lg:[@media(max-height:760px)]:flex max-lg:[@media(max-height:760px)]:items-center max-lg:[@media(max-height:760px)]:justify-center max-lg:[@media(max-height:760px)]:gap-2" }, m3 = {
	key: 0,
	class: "mt-2 flex justify-center gap-1 max-lg:[@media(max-height:860px)]:hidden",
	"aria-label": "Last flights"
}, h3 = {
	key: 2,
	class: "mt-4 lg:mt-8"
}, g3 = { class: "inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black shadow-cartoon" }, _3 = { class: "inline-block rounded-2xl border-[3px] border-black bg-yellowy px-4 pt-[0.12em] font-tusker-7600 text-3xl leading-[1.25] uppercase shadow-cartoon max-lg:[@media(max-height:640px)]:text-xl" }, v3 = {
	key: 0,
	class: "mx-auto rounded-full px-3 py-0.5 text-sm font-bold max-lg:bg-black/45 max-lg:text-white lg:text-black/60"
}, y3 = { class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:row-start-4 lg:px-4" }, b3 = {
	key: 0,
	class: "absolute right-3 bottom-full mb-14 flex flex-col gap-1.5 lg:static lg:mb-2 lg:flex-row lg:justify-center",
	role: "group",
	"aria-label": "React to the flight"
}, x3 = ["aria-label", "onClick"], S3 = { class: "mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-2.5 max-lg:shadow-cartoon lg:h-52" }, C3 = ["disabled"], w3 = { class: "block pt-[0.12em] text-2xl leading-[1.15]" }, T3 = { class: "flex items-center justify-center gap-2 pt-[0.12em] text-6xl leading-[1.1] tabular-nums" }, E3 = { class: "pt-[0.12em] font-tusker-7600 text-[2rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.7rem]" }, e6 = {
	key: 0,
	class: "truncate font-bold"
}, t6 = { class: "font-tusker-7600 text-2xl leading-none font-normal uppercase tabular-nums" }, n6 = {
	key: 1,
	class: "font-tusker-7600 text-2xl leading-none uppercase"
}, r6 = {
	key: 2,
	class: "font-bold"
}, i6 = ["disabled"], a6 = { class: "flex items-center justify-center gap-2 pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] uppercase" }, o6 = { class: "text-xs font-bold" }, s6 = {
	key: 3,
	class: "font-bold"
}, c6 = "nullo-crash-brand", l6 = /* @__PURE__ */ wa({
	__name: "NulloCrashPage",
	props: {
		api: {},
		brand: {}
	},
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Bet before takeoff. Everyone rides the same flight.",
			"The higher Brand flies, the more your bet is worth. The Moon is at 50x.",
			"Bail out before his rocket blows up, or lose your bet."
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
			1.5: "Into the clouds!",
			2: "Double!",
			3: "Northern lights!",
			5: "Outer space!",
			10: "Space station!",
			20: "Asteroids!",
			30: "Comet!",
			40: "Almost there!"
		}, s = /* @__PURE__ */ G(), c = /* @__PURE__ */ G("loading"), l = /* @__PURE__ */ G(Sy[0]), u = /* @__PURE__ */ G(1), d = /* @__PURE__ */ G(0), f = /* @__PURE__ */ G(0), p = /* @__PURE__ */ G(0), m = /* @__PURE__ */ G(!1), h = /* @__PURE__ */ G(0), g = /* @__PURE__ */ G(!1), _ = /* @__PURE__ */ G([]), v = /* @__PURE__ */ G(), y = /* @__PURE__ */ G(""), b = /* @__PURE__ */ G(), x = /* @__PURE__ */ G(), S = /* @__PURE__ */ G(), C = /* @__PURE__ */ G(), w = /* @__PURE__ */ G(), T = /* @__PURE__ */ G(0), E = /* @__PURE__ */ G(!1), D = /* @__PURE__ */ G(0), O = window.matchMedia("(prefers-reduced-motion: reduce)").matches, k = sm(), A = E4(O), j = gg(), ee = 0, M = 0, N = 1e400, P = 0, te = 0, ne = 0, F = 1, I = 0, re = 0, ie = 0, ae = 0, oe = 0, R = 0, se = 0, B = 0, ce = -1e400, le, V = 0, ue = 0, de = 0, fe = !1, pe = 0, me = !1, H = Tu(() => s.value?.players.find((e) => e.mine)), he = Tu(() => [...s.value?.players ?? []].sort((e, t) => Number(t.mine) - Number(e.mine))), ge = Tu(() => c.value === "flying" && !!H.value && H.value.cashedAt === void 0), _e = Tu(() => c.value === "flying" || c.value === "crashed"), ve = Tu(() => s.value?.crashedAt === 50), ye = Tu(() => k?.records[xy.title]?.text ?? ""), be = Tu(() => (k?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), W = Tu(() => c.value === "crashed" ? ve.value ? "bg-gold" : "bg-reddy" : u.value >= 10 ? "bg-pinky" : u.value >= 5 ? "bg-orangey" : u.value >= 2 ? "bg-yellowy" : "bg-white"), xe = Tu(() => O ? 1 : 1 + Math.min(.2, Math.log(u.value) * .13) + p.value * .22);
		function Se(e) {
			v.value = {
				key: ++se,
				text: e
			}, clearTimeout(R), R = window.setTimeout(() => v.value = void 0, 1300);
		}
		function Ce(e, t) {
			_.value = [..._.value, {
				key: ++B,
				emoji: e,
				name: t,
				left: 8 + Math.random() * 55
			}].slice(-12);
		}
		let we = { mounted(e, { value: t }) {
			let n = O ? 0 : -e.parentElement.clientHeight * .6, r = e.animate([
				{
					transform: `scale(${O ? 1 : .4})`,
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
			r.onfinish = () => _.value = _.value.filter((e) => e.key !== t);
		} };
		function Te(e) {
			let t = performance.now();
			t - ce < 500 || (ce = t, j.unlock(), j.tone(520, 900, .08, .06), i("feel", "light"), Ce(e, "You"), r.api.cheer(e).catch(() => {}));
		}
		function Ee() {
			j.hush(), j.tone(150, 28, .9, .34, "sawtooth"), j.tone(75, 24, 1.1, .3, "square");
			for (let e = 0; e < 5; e++) j.tone(420 - e * 40, 160, .06, .07, "square", .12 + e * .09);
			j.tone(240, 620, .16, .1, "triangle", .36);
		}
		function et() {
			E.value = !1, localStorage.removeItem(`nullos.games.seen.${c6}`), D.value++;
		}
		function tt() {
			g.value = !0, clearTimeout(oe), oe = window.setTimeout(() => g.value = !1, 900);
		}
		function nt(e, t) {
			let n = s.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			N *= 1.05, r - t <= N && (N = r - t, M = e.serverNow - (t + r) / 2, !n || Math.abs(M - ee) > 1e3) && (ee = M), s.value = e;
			for (let { id: t, emoji: n, name: r, mine: i } of e.cheers) le === void 0 || i || t <= le || (Ce(n, r), j.tone(420, 700, .06, .03));
			le = Math.max(le ?? 0, ...e.cheers.map((e) => e.id));
			let o = n?.round !== e.round;
			if (o) {
				A.reset(), y.value = "";
				let t = Ey(r + ee - e.startAt);
				te = a.filter((e) => e <= t).length;
			}
			if (n && !o && e.players.forEach((e, t) => {
				e.mine || e.cashedAt === void 0 || n.players[t]?.cashedAt !== void 0 || (A.jump(e.name, `+${e.won}`), j.tone(700, 1e3, .1, .06));
			}), e.crashedAt !== void 0 && (o || n?.crashedAt === void 0) && (ne = r, F = o ? e.crashedAt : u.value, P = Math.log(e.crashedAt), n && !document.hidden)) {
				if (e.crashedAt === 50 ? (A.win(), j.win(!0)) : (A.crash(), Ee()), tt(), v.value = void 0, H.value?.cashedAt !== void 0 && e.crashedAt < 50) {
					let t = e2(e.crashedAt) - e2(H.value.cashedAt);
					t < 1e3 && (Se(`${(Math.max(10, t) / 1e3).toFixed(2)}s to spare!`), A.win(), j.win()), i("feel", "light");
				} else H.value && H.value.cashedAt === void 0 && (j.tone(320, 35, .7, .16, "sawtooth", .25), i("feel", "error"));
			}
			H.value?.cashedAt !== void 0 && re !== e.round && (re = e.round, I = r, tt(), p.value = 1, A.jump("You", `+${H.value.won}`, !0), A.win(), j.win(H.value.cashedAt >= 5), i("feel", "success"), k?.refresh());
		}
		async function rt() {
			if (!(fe || document.hidden)) {
				fe = !0, pe = performance.now();
				try {
					let e = performance.now();
					nt(await r.api.state(), e), me && (y.value = ""), me = !1;
				} catch (e) {
					me = !0, y.value = e.message;
				} finally {
					fe = !1;
				}
			}
		}
		async function it(e) {
			if (!m.value && s.value) {
				j.unlock(), m.value = !0, y.value = "", me = !1, i("feel", "light");
				try {
					let t = performance.now();
					nt(await e(s.value.round), t);
				} catch (e) {
					y.value = e.message;
				} finally {
					m.value = !1, k?.refresh();
				}
			}
		}
		function at() {
			if (!g.value) {
				if (!h.value && (y.value = k?.refuse(l.value) ?? "", y.value)) return i("feel", "error");
				if (j.unlock(), c.value === "betting") {
					let e = l.value;
					it((t) => r.api.bet(t, e));
				} else h.value = h.value ? 0 : l.value, j.tone(330, h.value ? 620 : 220, .1), i("feel", "light");
			}
		}
		function ot(e) {
			l.value = e, h.value &&= e;
		}
		function st() {
			ge.value && it((e) => r.api.cashOut(e));
		}
		function ct(e, t) {
			let n = s.value;
			if (!n) return;
			ee += Math.max(-t * .05, Math.min(t * .05, M - ee));
			let l = e + ee - n.startAt;
			if (n.crashedAt !== void 0) c.value = "crashed", u.value = F + (n.crashedAt - F) * Math.min(1, Math.max(0, (e - ne) / 220));
			else if (l < 0) {
				if (c.value = "betting", h.value && !H.value && !m.value) {
					let e = h.value;
					h.value = 0, it((t) => r.api.bet(t, e));
				}
				u.value = 1, P = 0, d.value = Math.ceil(-l / 1e3), l > -3e3 && j.crowd((1 + l / 3e3) * .07), d.value !== ae && (ae = d.value) <= 3 && (j.tone(440, 440, .12, .14), H.value && i("feel", "light"));
			} else if (c.value === "betting" && (ae = 0, Se("Liftoff!"), A.liftoff(), j.tone(120, 880, .5, .16), j.tone(60, 34, .9, .3, "sawtooth")), c.value = "flying", P = Ty(l), u.value = Ey(l), j.hum(110 * Math.exp(P * .6), .05 + Math.min(.05, P * .02)), j.crowd(.08 + Math.min(.05, P * .02)), ge.value && e > ie && (ie = e + Math.max(300, 950 - P * 260), j.heartbeat(), i("feel", "light")), u.value >= (a[te] ?? 1e400)) {
				p.value = 1;
				let e = o[a[te]];
				e && Se(e), A.milestone(), j.tick(3 + te++, .12), ge.value && i("feel", "light");
			}
			H.value?.won !== void 0 && (f.value = Math.round(H.value.won * (1 - (1 - Math.min(1, Math.max(0, e - I) / 700)) ** 3)));
		}
		function lt(e) {
			ue = requestAnimationFrame(lt);
			let t = Math.min(100, Math.max(0, e - V));
			V = e, p.value = p.value < .01 ? 0 : p.value * Math.exp(-t / 130), ct(e, t);
			let n = b.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = Math.min(2, window.devicePixelRatio || 1), a = Math.round(n.clientWidth * i), o = Math.round(n.clientHeight * i);
			(n.width !== a || n.height !== o) && (n.width = a, n.height = o), r.setTransform(i, 0, 0, i, 0, 0);
			let l = c.value === "crashed" ? ve.value ? "top" : "crashed" : c.value === "flying" ? "flying" : "ground", u = window.innerWidth >= 1024, d = !u && n.clientHeight <= 640, f = u ? 24 : (S.value?.offsetHeight ?? 0) - (C.value?.offsetHeight ?? 0) + 6;
			T.value = u || _e.value ? f : (S.value?.offsetHeight ?? 0) + 2;
			let m = f + (u ? 130 : d ? 72 : 116), h = u ? 0 : (x.value?.offsetHeight ?? 0) - (w.value?.offsetTop ?? 0), g = s.value ? (s.value.startAt - e - ee) / 1e3 : 9;
			A.draw(r, n.clientWidth, n.clientHeight, {
				phase: l,
				climb: P,
				time: e,
				wait: g,
				top: m,
				bottom: h
			});
		}
		function ut() {
			performance.now() - pe >= (c.value === "flying" ? 240 : c.value === "crashed" ? 400 : 1e3) && rt();
		}
		function dt() {
			document.hidden ? (j.hush(), h.value = 0) : rt();
		}
		return po(() => {
			if (r.brand) {
				let e = new Image();
				e.onload = () => A.dress(e), e.src = r.brand;
			}
			rt(), ue = requestAnimationFrame(lt), de = window.setInterval(ut, 60), document.addEventListener("visibilitychange", dt);
		}), go(() => {
			cancelAnimationFrame(ue), clearInterval(de), clearTimeout(oe), clearTimeout(R), document.removeEventListener("visibilitychange", dt), j.close();
		}), (e, t) => (J(), Y("div", {
			ref_key: "root",
			ref: x,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#1f2560] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			X("div", {
				ref_key: "bar",
				ref: S,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(J(), Sl(mg, {
				key: D.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: K(j),
				game: {
					...K(xy),
					id: c6
				},
				"how-to": n,
				quiet: _e.value
			}, {
				default: ea(() => [es(e.$slots, "header", {}, () => [t[2] ||= X("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Nullo Crash", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), X("div", {
				ref_key: "boxes",
				ref: C,
				class: z(["transition-opacity duration-300", _e.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [K(k)?.data ? (J(), Sl(c3, {
				key: 0,
				coins: K(k).coins,
				best: ye.value,
				place: be.value,
				of: K(k).data.week.length,
				onClub: t[0] ||= (e) => E.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of"
			])) : $("", !0)], 2)], 512),
			E.value && K(k) ? (J(), Sl(bh, {
				key: 0,
				club: K(k),
				onClose: t[1] ||= (e) => E.value = !1,
				onHowTo: et
			}, null, 8, ["club"])) : $("", !0),
			Z(_h, { keys: "Space to bet and to bail out" }),
			X("div", l3, [
				X("canvas", {
					ref_key: "canvas",
					ref: b,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Brand in a homemade rocket, with his headlamp on"
				}, null, 512),
				X("div", u3, [(J(!0), Y(q, null, Eo(_.value, (e) => ta((J(), Y("span", {
					key: e.key,
					class: "absolute bottom-[36%] flex flex-col items-center lg:bottom-10",
					style: L({ left: `${e.left}%` })
				}, [X("span", d3, U(e.emoji), 1), X("span", f3, U(e.name), 1)], 4)), [[we, e.key]])), 128))]),
				X("div", {
					class: "pointer-events-none absolute inset-x-0 text-center",
					style: L({ top: `${T.value}px` })
				}, [
					c.value === "betting" ? (J(), Y(q, { key: 0 }, [X("div", p3, [t[3] ||= X("p", { class: "pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase" }, "Takeoff in", -1), ta((J(), Y("p", { class: z(["pt-[0.1em] font-tusker-7600 text-7xl leading-none lg:text-8xl max-lg:[@media(max-height:760px)]:text-4xl", d.value <= 3 && "text-yellowy"]) }, [Q(U(d.value), 1)], 2)), [[K(vm), d.value]])]), s.value?.history.length ? (J(), Y("ol", m3, [(J(!0), Y(q, null, Eo(s.value.history.slice(0, 5), (e, t) => (J(), Y("li", {
						key: t,
						class: z(["rounded-full border-2 border-black px-1.5 text-xs font-black", e >= 10 ? "bg-pinky" : e >= 2 ? "bg-greeny" : "bg-white"])
					}, U(e.toFixed(2)) + "x ", 3))), 128))])) : $("", !0)], 64)) : c.value === "loading" ? $("", !0) : (J(), Y("span", {
						key: 1,
						"data-multiplier": "",
						class: z(["inline-block min-w-40 origin-top rounded-2xl border-[3px] border-black px-4 pt-[0.12em] font-tusker-7600 text-5xl leading-[1.15] tabular-nums shadow-cartoon transition-colors duration-300 will-change-transform lg:text-7xl", W.value]),
						style: L({ transform: `scale(${xe.value})` })
					}, U(u.value.toFixed(2)) + "x", 7)),
					c.value === "crashed" && !v.value ? (J(), Y("p", h3, [ta((J(), Y("span", g3, [Q(U(ve.value ? "Brand landed on the Moon!" : "Kaboom! Brand is fine."), 1)])), [[K(vm), s.value?.round]])])) : $("", !0),
					v.value ? (J(), Y("p", {
						key: v.value.key,
						class: "mt-6 max-lg:[@media(max-height:640px)]:mt-4 lg:mt-10",
						"aria-live": "polite"
					}, [ta((J(), Y("span", _3, [Q(U(v.value.text), 1)])), [[K(vm), v.value.key]])])) : $("", !0)
				], 4)
			]),
			X("ul", {
				ref_key: "riders",
				ref: w,
				class: "relative z-10 flex h-13 shrink-0 items-center gap-1.5 overflow-x-auto px-2 pb-1 max-lg:mt-auto lg:col-start-2 lg:row-start-2 lg:pb-2",
				"aria-label": "Who's in"
			}, [he.value.length ? $("", !0) : (J(), Y("li", v3, "Nobody's in yet")), (J(!0), Y(q, null, Eo(he.value, (e, n) => ta((J(), Y("li", {
				key: n,
				class: z(["shrink-0 rounded-xl border-[3px] border-black px-2 text-center text-xs leading-tight font-bold transition-colors", e.cashedAt === void 0 ? c.value === "crashed" ? "bg-reddy" : e.mine ? "bg-yellowy" : "bg-white" : "bg-greeny"])
			}, [
				Q(U(e.mine ? "You" : e.name), 1),
				t[4] ||= X("br", null, null, -1),
				Q(" " + U(e.cashedAt === void 0 ? c.value === "crashed" ? `-${e.bet}` : e.bet : `${e.cashedAt.toFixed(2)}x +${e.won}`), 1)
			], 2)), [[K(vm), e.cashedAt]])), 128))], 512),
			X("div", y3, [
				Z(xm, { text: y.value }, null, 8, ["text"]),
				c.value === "loading" ? $("", !0) : (J(), Y("div", b3, [(J(!0), Y(q, null, Eo(K(Cy), (e) => (J(), Y("button", {
					key: e,
					type: "button",
					class: "size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90",
					"aria-label": `React ${e}`,
					onClick: (t) => Te(e)
				}, U(e), 9, x3))), 128))])),
				X("div", S3, [ge.value ? (J(), Y("button", {
					key: 0,
					type: "button",
					class: z(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5", u.value >= 10 ? "bg-pinky" : u.value >= 5 ? "bg-orangey" : u.value >= 2 ? "bg-yellowy" : "bg-greeny"]),
					disabled: m.value,
					"data-key": "Space",
					onPointerdown: xp(st, ["prevent"]),
					onClick: st
				}, [X("span", w3, U(m.value ? "Jumping…" : "Bail out"), 1), ta((J(), Y("span", T3, [Z(r3, {
					name: "coin",
					class: "size-11"
				}), Q(U(Math.floor(H.value.bet * u.value + 1e-9)), 1)])), [[K(vm), Math.floor(u.value)]])], 42, C3)) : H.value && c.value === "betting" ? (J(), Y(q, { key: 1 }, [ta((J(), Y("p", E3, [Q("You're in for " + U(H.value.bet) + "!", 1)])), [[K(vm), H.value.bet]]), t[5] ||= X("p", { class: "font-bold" }, "Hold on tight, and bail out in time.", -1)], 64)) : c.value === "loading" ? y.value ? $("", !0) : (J(), Y("p", s6, "Loading…")) : (J(), Y(q, { key: 2 }, [
					H.value?.cashedAt === void 0 ? H.value ? (J(), Y("p", n6, "You lost " + U(H.value.bet), 1)) : (J(), Y("p", r6, U(c.value === "betting" ? "Get in before takeoff!" : "Get in on the next flight!"), 1)) : (J(), Y("p", e6, [X("b", t6, "+" + U(f.value), 1), Q(" at " + U(H.value.cashedAt.toFixed(2)) + "x. " + U(c.value === "crashed" ? ve.value ? "All the way up!" : `It went to ${s.value?.crashedAt?.toFixed(2)}x.` : "How far will it go?"), 1)])),
					Z(mm, {
						"model-value": l.value,
						bets: K(Sy),
						disabled: m.value || g.value,
						"onUpdate:modelValue": ot
					}, null, 8, [
						"model-value",
						"bets",
						"disabled"
					]),
					X("button", {
						type: "button",
						class: z(["h-18 w-full shrink-0 rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", h.value ? "bg-yellowy" : "bg-greeny"]),
						disabled: m.value || g.value,
						"data-key": "Space",
						onClick: at
					}, [X("span", a6, [Z(r3, {
						name: "rocket",
						class: "size-6"
					}), Q(U(h.value ? `In for ${h.value}` : `Bet ${l.value}`), 1)]), X("span", o6, U(h.value ? "Next flight. Tap to cancel" : c.value === "betting" ? "On this flight" : "On the next flight"), 1)], 10, i6)
				], 64))])
			])
		], 512));
	}
}), u6 = {
	id: "split-the-g",
	title: "Split the G",
	route: "/split-the-g"
}, d6 = 88.7, f6 = 1e3, p6 = 84, m6 = 7e3, h6 = 180, g6 = 500, _6 = (e, t, n) => {
	let r = Math.max(0, Math.min(1, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, v6 = [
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
], y6 = 577, b6 = 75, x6 = 15 / b6, S6 = (e) => Math.max(.03, Math.tan(e * Math.PI / 180)), C6 = v6.map(function({ name: e, base: t, cone: n = 0, belly: r = [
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
	let o = (e) => t + n * e + r[0] * _6(r[1], r[2], e) + i[0] * _6(i[1], i[2], e) + a[0] * Math.exp(-(((e - a[1]) / a[2]) ** 2)), s = Array.from({ length: b6 }, (e, t) => (t + .5) / b6), c = Math.sqrt(y6 / s.reduce((e, t) => e + Math.PI * o(t) ** 2 * x6, 0)), l = (e) => c * o(Math.max(0, Math.min(1, e / 15))), u = s.map((e) => c * o(e)), d = u.reduce((e, t) => [...e, e.at(-1) + Math.PI * t * t * x6], [0]), f = l(15);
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
			let t = Math.max(0, Math.min(b6, e / 100 * b6)), n = Math.min(74, Math.floor(t));
			return d[n] + (d[n + 1] - d[n]) * (t - n);
		},
		levelOf(e) {
			let t = 0;
			for (; t < 74 && d[t + 1] < e;) t++;
			return 100 * (t + (e - d[t]) / (d[t + 1] - d[t])) / b6;
		},
		surfaceOf(e, t, n = 7.5) {
			let r = S6(t), i = n;
			for (let t = 0; t < 12; t++) {
				let t = 0, n = 0;
				for (let e = 0; e < b6; e++) {
					let a = u[e], o = ((e + .5) * x6 - i) / r;
					if (o >= a) continue;
					if (o <= -a) {
						t += Math.PI * a * a * x6;
						continue;
					}
					let s = Math.sqrt(a * a - o * o);
					t += (a * a * Math.acos(o / a) - o * s) * x6, n += 2 * s / r * x6;
				}
				let a = Math.max(-2, Math.min(2, (e - t) / Math.max(4, n)));
				if (i += a, Math.abs(a) < 1e-4) break;
			}
			return i;
		},
		headOf: (e, t) => 10 * (e + f * S6(t) - 15) * Math.cos(t * Math.PI / 180)
	};
}), w6 = (e = 0) => C6[(e % C6.length + C6.length) % C6.length];
function T6(e, t = 0) {
	let n = e >>> 0, r = () => {
		n = n + 0x6d2b79f5 >>> 0;
		let e = n;
		return e = Math.imul(e ^ e >>> 15, e | 1), (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 2 ** 32;
	};
	return {
		shape: w6(t),
		grip: .82 + r() * .4,
		thirst: .85 + r() * .35,
		rhythm: 6.3 + r() * 2.1,
		phase: r() * Math.PI * 2,
		sway: .3 + r() * .5,
		swayRhythm: 2 + r() * 2
	};
}
var E6 = (e) => ({
	ticks: 0,
	beer: e.volumeOf(d6),
	level: d6,
	middle: d6 / 100 * 15,
	foam: 15 * (1 - d6 / 100),
	angle: 0,
	flow: 0,
	drank: 0,
	shirt: 0,
	breath: 0,
	dry: 0,
	over: !1
}), eb = (e, t) => Math.min(p6, t / f6 * 80 * e.grip);
function tb(e, t, n) {
	if (t.over) return;
	let { shape: r } = e, i = .02, a = ++t.ticks * i;
	t.letGo === void 0 ? n === 0 && t.drank > 0 && (t.letGo = 0) : t.letGo += 20, t.letGo === void 0 ? t.angle += (eb(e, n) - t.angle) * (1 - Math.exp(-.125)) : t.letGo > h6 && (t.angle *= Math.exp(-.02 / .3));
	let o = t.drank > 0 ? e.sway * Math.sin(e.swayRhythm * a + e.phase) : 0, s = Math.max(0, t.angle + o);
	t.middle = r.surfaceOf(t.beer, s, t.middle);
	let c = r.headOf(t.middle, s), l = c > 0 ? 1.8 * c ** 1.5 * e.thirst * (.75 + .25 * Math.sin(e.rhythm * a)) : 0;
	t.flow = Math.min(t.beer / i, l), t.beer -= t.flow * i, t.drank += t.flow * i, t.level = r.levelOf(t.beer), t.foam = Math.max(.5, t.foam - t.flow * i * .003), t.shirt += Math.max(0, t.flow - 60) * i, t.drank > 0 && (t.breath += 20, t.dry = t.flow > 0 ? 0 : t.dry + 20, t.breath >= 7e3 || t.dry >= g6) && (t.letGo ??= 0), t.over = t.letGo !== void 0 && t.letGo > h6 && t.flow === 0;
}
var nb = (e, t) => t ? e.breath >= 7e3 ? "breath" : "dry" : "you", rb = 360, ib = 470, ab = 310, ob = 100 / 15, sb = 9, cb = "#f3b98a", lb = "#fff1cf", ub = "#21100a", db = (e, t, n) => e + (t - e) * n, fb = (e) => {
	let t = Math.sin(e * 127.1) * 43758.5453;
	return t - Math.floor(t);
}, pb = (() => {
	let e = 100 / 330, t = [[19, 23]], n = (e, n, r, i) => {
		for (let a = 0; a <= 10; a++) {
			let o = a / 10, s = 1 - o;
			t.push([0, 1].map((t) => s ** 3 * e[t] + 3 * s * s * o * n[t] + 3 * s * o * o * r[t] + o ** 3 * i[t]));
		}
	};
	return n([19, 27], [19, 52], [-19, 52], [-19, 27]), n([-19, -27], [-19, -52], [19, -52], [19, -27]), t.push([19, -7.5], [-1, -7.5]), t.map(([t, n]) => [t * e, n * e]);
})();
function mb(e) {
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
function hb(e, t) {
	e.beginPath();
	for (let [n, r] of t) e.lineTo(n, r);
	e.closePath();
}
function gb(e, t, n, r, i, a) {
	let o = e.createLinearGradient(0, 0, 0, n);
	o.addColorStop(0, "#3a1430"), o.addColorStop(.55, "#7a3022"), o.addColorStop(1, "#3b1a12"), e.fillStyle = o, e.fillRect(0, 0, t, n);
	let s = n * .42 + i * 90 * r, c = Math.ceil(t / r / 62) + 2;
	for (let [n, i] of [-120, -40].entries()) {
		e.fillStyle = "#00000038", e.fillRect(0, s + i * r, t, 9 * r);
		for (let t = 0; t < c * 2; t++) {
			let a = fb(t + n * 50), o = (t * 31 + a * 8) * r, c = (30 + a * 22) * r;
			e.fillStyle = [
				"#5fd0b430",
				"#ffc23338",
				"#ff616130",
				"#70acfe30"
			][Math.floor(a * 4)], e.beginPath(), e.roundRect(o, s + i * r - c, 17 * r, c, 5 * r), e.roundRect(o + 5 * r, s + i * r - c - 13 * r, 7 * r, 16 * r, 2 * r), e.fill();
		}
	}
	for (let t = 0; t < c * 3; t++) {
		let n = fb(t + 200), i = t * 27 * r + n * 20 * r, o = s + (-200 + fb(t + 300) * 190) * r, c = (9 + n * 17) * r;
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
function _b(e, t) {
	let n = (e) => t.shape.radiusAt(e / ob) * ob, r = t.shape.lip * ob, { width: i, height: a, level: o, middle: s, raise: c, time: l } = t, u = Math.min(i / rb, a / ib), d = t.angle * Math.PI / 180, [f, p, m] = [
		Math.cos(d),
		Math.sin(d),
		Math.tan(d)
	], h = t.calm ? 0 : t.dizzy ** 2, g = db(.4, .42 - .12 * Math.min(1, t.angle / 60), c), [_, v] = [Math.cos(g), Math.sin(g)], y = db(-12, -44, c) + (t.calm ? 0 : Math.sin(l / 900) * db(1.2, .3, c)), b = db(112, 30, c), x = (e, t) => Math.max(6, t * _ - e * v), S = (e, t, o = 0) => {
		let s = n(t) + o, c = s * Math.cos(e) - r, l = y + (t - 100) * f - c * p, d = b - (t - 100) * p - c * f, m = ab * u / x(l, d);
		return [i / 2 + s * Math.sin(e) * m, a / 2 - (l * _ + d * v) * m];
	}, C = (e, t) => {
		let i = n(t) * Math.cos(e) - r;
		return ab * u / x(y + (t - 100) * f - i * p, b - (t - 100) * p - i * f);
	}, w = Array.from({ length: 48 }, (e, t) => t / 48 * Math.PI * 2), T = (e, t) => {
		let r = t;
		for (let i = 0; i < 5; i++) r = Math.max(0, Math.min(100, t + n(r) * Math.cos(e) * m));
		return r;
	}, E = (e, t = 0) => w.map((n) => S(n, e(n), t)), D = E(() => 100), O = E(() => 0), k = Math.min(sb, o * .6) * db(1, .3, c);
	e.save(), h && (e.translate(i / 2, a / 2), e.rotate(Math.sin(l / 420) * .035 * h), e.scale(1 + .06 * h, 1 + .06 * h), e.translate(-i / 2, -a / 2)), gb(e, i, a, u, db(0, -.2, c) + c * Math.min(1, t.angle / 60), l), e.lineJoin = e.lineCap = "round";
	let A = (t, n, r) => {
		for (let [i, a] of [[n + 8 * u, "#000"], [n, r]]) {
			e.strokeStyle = a, e.lineWidth = i, e.beginPath();
			for (let [n, r] of t) e.lineTo(n, r);
			e.stroke();
		}
	}, j = S(Math.PI / 2, 36, 6);
	A([[i / 2 + 215 * u, a + 60 * u], [j[0] + 14 * u, j[1] + 12 * u]], C(Math.PI / 2, 36) * 24, cb);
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
	].map((t) => S(t, e, 4)), C(2.4, e) * 8.5, cb);
	let ee = mb([...D, ...O]);
	hb(e, ee), e.fillStyle = "#dcebff66", e.fill();
	let M = (t) => {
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
			for (let n = 1; n < pb.length; n++) {
				let [a, o] = [pb[n - 1], pb[n]], s = Math.hypot(o[0] - a[0], o[1] - a[1]) || 1, [c, l] = [(o[0] - a[0]) / s, (o[1] - a[1]) / s], u = n === 1 ? i : .5, d = n === pb.length - 1 ? i : n === pb.length - 2 ? t / 2 : .5, f = t / 2;
				hb(e, [
					r([a[0] - c * u - l * f, a[1] - l * u + c * f]),
					r([o[0] + c * d - l * f, o[1] + l * d + c * f]),
					r([o[0] + c * d + l * f, o[1] + l * d - c * f]),
					r([a[0] - c * u + l * f, a[1] - l * u - c * f])
				]), e.fill(), e.stroke();
			}
		}
	}, N = b * f + y * p > 0;
	N || M(-1), e.fillStyle = lb;
	for (let t = 0; t < 46; t++) {
		let n = Math.PI + (fb(t) - .5) * 2.6, r = 98 - fb(t + 70) * 66, i = r - T(n, s + k);
		if (i < 0) continue;
		let a = (1.6 + fb(t + 140) * 3.4) * Math.max(.45, 1 - i / 130), [o, l] = S(n, r - Math.min(5, i * .12)), u = C(n, r);
		e.globalAlpha = .88, e.beginPath(), e.ellipse(o, l, a * u, a * u * db(1, .7, c), 0, 0, Math.PI * 2), e.fill();
	}
	e.globalAlpha = 1;
	let P = E((e) => T(e, s + k));
	if (o > 0) {
		hb(e, mb([...E((e) => T(e, s)), ...O])), e.fillStyle = ub, e.fill(), hb(e, mb([...E((e) => T(e, s)), ...P])), e.fillStyle = lb, e.fill(), hb(e, P), e.fillStyle = "#ffe9b8", e.fill(), e.save(), e.clip();
		let n = C(Math.PI / 2, o);
		for (let t = 0; t < 30; t++) {
			let r = fb(t + 400) * Math.PI * 2, i = Math.sqrt(fb(t + 500)), [a, o] = [S(r, T(r, s + k)), S(r + Math.PI, T(r + Math.PI, s + k))], c = .5 - i / 2;
			e.fillStyle = t % 3 ? "#fff8e4" : "#e9c98f", e.beginPath(), e.ellipse(db(a[0], o[0], c), db(a[1], o[1], c), (1 + fb(t) * 2) * n, (.4 + fb(t) * .8) * n, 0, 0, Math.PI * 2), e.fill();
		}
		if (t.flow > 0) {
			let n = S(0, 100);
			e.fillStyle = ub, e.beginPath(), e.ellipse(n[0], n[1], (26 + 40 * t.flow + Math.sin(l / 60) * 3) * u, (16 + 62 * t.flow) * u, 0, 0, Math.PI * 2), e.fill();
		}
		e.restore();
	}
	if (N) {
		M(1), A([
			1.5,
			1.15,
			.8,
			.5
		].map((e) => S(e, 40 + (1.5 - e) * 8, 4)), C(.6, 45) * 9.5, cb), e.strokeStyle = "#ffffff70", e.lineWidth = 5 * u, e.beginPath();
		for (let t of [
			90,
			70,
			50
		]) e.lineTo(...S(-.95, t));
		e.stroke();
	}
	e.strokeStyle = "#000", e.lineWidth = 4 * u, hb(e, ee), e.stroke();
	for (let [t, n] of [[db(8, 13, c), "#000"], [db(3, 6, c), "#eef6ff"]]) e.strokeStyle = n, e.lineWidth = t * u, hb(e, D), e.stroke();
	if (t.spill > 0) for (let n of [-1, 1]) {
		let r = S(n * .55, 100), i = (7 + 16 * t.spill) * u;
		e.fillStyle = ub, e.beginPath(), e.moveTo(r[0] - i / 2, r[1]), e.quadraticCurveTo(r[0] + n * 14 * u, (r[1] + a) / 2 + Math.sin(l / 50) * 4, r[0] + n * 20 * u - i, a + 20), e.lineTo(r[0] + n * 20 * u + i, a + 20), e.quadraticCurveTo(r[0] + n * 22 * u, (r[1] + a) / 2, r[0] + i / 2, r[1]), e.fill();
	}
	e.restore();
	let te = .25 * c + .65 * t.dizzy ** 2, ne = e.createRadialGradient(i / 2, a / 2, Math.min(i, a) * db(.5, .22, t.dizzy), i / 2, a / 2, Math.hypot(i, a) * .56);
	ne.addColorStop(0, "#0000"), ne.addColorStop(1, `rgba(0,0,0,${te})`), e.fillStyle = ne, e.fillRect(0, 0, i, a);
}
var vb = 440, yb = 180, bb = (e) => vb - e / 100 * 330, xb = bb(62);
function Sb(e, t) {
	let n = Array.from({ length: 41 }, (e, n) => [t.radiusAt(n / 40 * 15) * 330 / 15, bb(n * 2.5)]);
	e.beginPath();
	for (let [t, r] of n) e.lineTo(yb - t, r);
	for (let [t, r] of n.reverse()) e.lineTo(yb + t, r);
	e.closePath();
}
function Cb(e, t, n, r = 0) {
	let [i, a] = [r + 22, 432], o = (e) => xb + (bb(e.level) - xb) * n, s = (e) => Math.max(i, Math.min(a, e)), c = [...t].sort((e, t) => t.level - e.level);
	e.lineJoin = e.lineCap = "round", e.textAlign = "center", e.textBaseline = "middle";
	for (let t of [-1, 1]) {
		let n = c.filter((e, n) => n % 2 == (t < 0 ? 0 : 1)), r = n.map((e) => s(o(e)));
		for (let e = 1; e < r.length; e++) r[e] = Math.max(r[e], r[e - 1] + 29);
		let l = n.reduce((e, t, n) => e + r[n] - s(o(t)), 0) / (n.length || 1), u = Math.min(Math.max(l, (r.at(-1) ?? 0) - a), (r[0] ?? 0) - i);
		e.font = "900 14px -apple-system, system-ui, sans-serif";
		let d = n.map((n, i) => {
			let a = r[i] - u, c = o(n), l = s(c), d = n.mine ? "#ffe927" : n.place === 1 ? "#5fd0b4" : "#fff", f = n.name.length > 9 ? `${n.name.slice(0, 8)}…` : n.name, p = `${[
				"🥇 ",
				"🥈 ",
				"🥉 "
			][n.place - 1] ?? ""}${f}${c < l ? " ↑" : c > l ? " ↓" : ""}`, m = e.measureText(p).width + 14, h = t < 0 ? 5 : 355 - m;
			return {
				mark: n,
				y: a,
				at: l,
				fits: c === l,
				color: d,
				text: p,
				width: m,
				x: h,
				edge: t < 0 ? h + m : h
			};
		}), f = t < 0 ? Math.max(...d.map((e) => e.edge)) + 4 : Math.min(...d.map((e) => e.edge)) - 4;
		for (let { mark: n, y: r, at: i, fits: a, color: o, edge: s } of d) if (e.globalAlpha = n.dim ? .3 : 1, a) for (let [n, a] of [[6, "#000"], [2.5, o]]) e.strokeStyle = a, e.lineWidth = n, e.beginPath(), e.moveTo(s, r), e.lineTo(f, r), e.lineTo(f - t * 9, i), e.lineTo(f - t * 30, i), e.stroke();
		for (let { mark: t, y: n, color: r, text: i, width: a, x: o } of d) e.globalAlpha = t.dim ? .3 : 1, e.fillStyle = r, e.strokeStyle = "#000", e.lineWidth = 3, e.beginPath(), e.roundRect(o, n - 11, a, 22, 8), e.fill(), e.stroke(), e.fillStyle = "#000", e.fillText(i, o + a / 2, n + 1);
	}
	e.globalAlpha = 1;
}
function wb(e, t) {
	let { level: n, stir: r, reveal: i, time: a } = t, o = bb(n), s = Math.min(30, n * .6), c = (e) => o + Math.sin(e / 13 + a / 70) * 2.6 * r + Math.sin(e / 29 - a / 110) * 2 * r, l = () => {
		e.beginPath();
		for (let t = 60; t <= 300; t += 6) e.lineTo(t, c(t));
	};
	if (e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.fillStyle = "#c98a4b", e.fillRect(-3600, vb, 7560, 470), e.lineWidth = 5, e.beginPath(), e.moveTo(-3600, vb), e.lineTo(3960, vb), e.stroke(), Sb(e, t.shape), e.fillStyle = "#ffffffb0", e.fill(), e.save(), e.clip(), n > 0) {
		e.fillStyle = "#fff1cf", e.fillRect(0, o - s, 360, s + 6), e.fillStyle = "#21100a", l(), e.lineTo(300, vb), e.lineTo(60, vb), e.fill(), e.fillStyle = "#b98a5a";
		for (let t = 0; t < 26; t++) {
			let n = vb - (t * 47 + a * (.02 + t % 5 * .006)) % 330;
			n < o + 5 || (e.beginPath(), e.arc(95 + t * 61 % 170, n, 1 + t % 3 * .6, 0, Math.PI * 2), e.fill());
		}
	}
	e.restore();
	let u = xb, d = u + 7.5;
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
	e.restore(), n > 0 && (e.save(), Sb(e, t.shape), e.clip(), e.strokeStyle = "#fff1cf", e.lineWidth = 3, l(), e.stroke(), e.restore()), e.strokeStyle = "#ffffffa0", e.lineWidth = 7, e.beginPath(), e.moveTo(98, 138), e.quadraticCurveTo(96, 220, 114, 285), e.stroke(), e.strokeStyle = "#000", e.lineWidth = 5, Sb(e, t.shape), e.stroke(), i && Tb(e);
}
function Tb(e) {
	e.strokeStyle = "#ff6161", e.lineWidth = 2, e.setLineDash([7, 6]), e.beginPath(), e.moveTo(55, xb), e.lineTo(305, xb), e.stroke(), e.setLineDash([]);
}
// new-games/split-the-g/StatIcon.vue?vue&type=script&setup=true&lang.ts
var Eb = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, e8 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, t8 = ["d"], n8 = /* @__PURE__ */ wa({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			play: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
			again: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5"
		};
		return (n, r) => e.name === "coin" ? (J(), Y("svg", Eb, [...r[0] ||= [
			X("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			X("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			X("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (J(), Y("svg", e8, [X("path", { d: t[e.name] }, null, 8, t8)]));
	}
}), r8 = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, i8 = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black py-1.5 text-center text-black", a8 = "flex items-center gap-1 pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] max-[359px]:text-lg", o8 = "text-[11px] leading-tight font-bold text-black/60", s8 = /* @__PURE__ */ wa({
	__name: "StatBoxes",
	props: {
		pot: {},
		best: {},
		place: {},
		poured: {}
	},
	emits: ["club"],
	setup(e) {
		return (t, n) => (J(), Y("div", r8, [
			X("div", { class: z([i8, "bg-yellowy"]) }, [ta((J(), Y("span", { class: z(a8) }, [Z(n8, {
				name: "coin",
				class: "size-5"
			}), Q(U(e.pot.toLocaleString("en-CA")), 1)])), [[K(vm), e.pot]]), X("span", { class: z(o8) }, "jackpot today")]),
			X("div", { class: z([i8, "bg-white"]) }, [X("span", { class: z(a8) }, [Z(n8, {
				name: "trophy",
				class: "size-5"
			}), Q(U(e.best ? `${Math.floor(e.best * 10) / 10}%` : "–"), 1)]), X("span", { class: z(o8) }, "best ever")]),
			X("button", {
				type: "button",
				class: z([i8, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: n[0] ||= (e) => t.$emit("club")
			}, [X("span", { class: z(a8) }, [Z(n8, {
				name: "crown",
				class: "size-5"
			}), Q(U(e.place ? `#${e.place}` : e.poured), 1)]), X("span", { class: z(o8) }, U(e.place ? `of ${e.poured} today` : "drank today"), 1)])
		]));
	}
}), c8 = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}", l8 = "\nprecision highp float;\nuniform vec2 size;\nuniform vec3 eye, right, up, ahead;\nuniform vec4 lens; // zoom, spread, cm per pixel, y of the middle\nuniform vec4 beer; // middle, lean, foam, cos\nuniform vec4 mood; // flow, lace, stir, dizzy\nuniform vec3 world; // sin, cos, seconds\nuniform float spin, hand, drift, near, spill, rock;\n/* Seen from outside, thick glass bends the light so the beer seems to fill it to its edge. From inside, it's where it is. */\nfloat swell;\nuniform vec4 bones[22]; // four fingers of 4 (knuckle to tip), thumb of 4, wrist, elbow\nuniform vec4 ball; // everything but the sleeve fits in it\nuniform sampler2D pub, label;\n\nfloat hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }\nfloat noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);\n  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }\nfloat cloud(vec2 p){ return noise(p)*.5+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.2; }\n/* Around the glass. The front and the back are alike, so it has no seam. */\nfloat turnOf(vec3 p){ return abs(atan(p.z,-p.x)); }\n/* The line of the glass: see \"Line\" in sim.ts. */\nuniform vec4 line[3]; uniform float widest;\nfloat inside(float y){ float t=clamp(y/15.,0.,1.),k=(t-line[2].y)/line[2].z;\n  return line[0].x+line[0].y*t+line[0].z*smoothstep(line[0].w,line[1].x,t)+line[1].y*smoothstep(line[1].z,line[1].w,t)+line[2].x*exp(-k*k); }\nvec3 toWorld(vec3 d){ return vec3(d.x,d.y*world.y-d.z*world.x,-d.y*world.x-d.z*world.y); }\nvec3 room(vec3 d){ vec3 w=normalize(toWorld(d)); return pow(texture2D(pub,vec2(atan(w.x,w.z)/6.28318+.5,asin(clamp(w.y,-1.,1.))/3.14159+.5)).rgb,vec3(2.2)); }\n\nfloat shell(vec3 p){ float r=length(p.xz); float foot=inside(p.y)+.2-.25*smoothstep(-.6,-1.1,p.y);\n  return max((r-foot)*.94,max(-1.1-p.y,p.y-15.)); }\nfloat above(vec3 p){ return p.y-(beer.x+p.z*beer.y+p.x*rock); }\nfloat drink(vec3 p){ return max(max((length(p.xz)-inside(p.y)-swell)*.94,(above(p)-beer.z)*beer.w),-p.y); }\n\nfloat bone(vec3 p,vec4 a,vec4 b){ vec3 ab=b.xyz-a.xyz; float t=clamp(dot(p-a.xyz,ab)/dot(ab,ab),0.,1.); return length(p-a.xyz-ab*t)-mix(a.w,b.w,t); }\nfloat melt(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }\n/* Slimmer between the joints, fuller at the tip */\nfloat finger(vec3 p,vec4 a,vec4 b,vec4 c,vec4 d){ return melt(melt(bone(p,a,b),bone(p,b,c),.22),bone(p,c,d),.16); }\nvec4 four(vec3 p){ return vec4(finger(p,bones[0],bones[1],bones[2],bones[3]),finger(p,bones[4],bones[5],bones[6],bones[7]),finger(p,bones[8],bones[9],bones[10],bones[11]),finger(p,bones[12],bones[13],bones[14],bones[15])); }\nfloat thumb(vec3 p){ return melt(melt(bone(p,bones[16],bones[17]),bone(p,bones[17],bones[18]),.5),bone(p,bones[18],bones[19]),.2); }\nfloat glass(vec3 p){ return max(length(p.xz)-inside(p.y)-.2,-1.1-p.y); }\nfloat hands(vec3 p){\n  vec4 f=four(p);\n  // Side by side, with a fold between them\n  float d=melt(melt(f.x,f.y,.12),melt(f.z,f.w,.12),.12);\n  // The back of the hand, from the wrist to each knuckle\n  vec4 w=vec4(bones[20].xyz,bones[20].w*.86);\n  float palm=melt(melt(bone(p,w,bones[0]),bone(p,w,bones[4]),.5),melt(bone(p,w,bones[8]),bone(p,w,bones[12]),.5),.5);\n  palm=melt(palm,bone(p,bones[20],bones[21]),.5);\n  d=melt(d,palm,.35);\n  // The ball of the thumb, and the web of skin up to the index finger\n  vec4 web=vec4(mix(bones[0].xyz,bones[17].xyz,.35),.5);\n  d=melt(d,melt(thumb(p),bone(p,web,vec4(bones[17].xyz,.72)),1.),1.);\n  // Soft where it presses on the glass\n  return d<.4?max(d,-glass(p)):d; }\nfloat sleeve(vec3 p){ vec3 ab=bones[21].xyz-bones[20].xyz; float l=length(ab); vec3 u=ab/l; float t=dot(p-bones[20].xyz,u);\n  float r=length(p-bones[20].xyz-u*t);\n  float cuff=smoothstep(3.6,3.3,t);\n  float wide=mix(1.95+.05*t+(.1*sin(t*1.15+p.x*.7+1.)+.05*sin(t*2.3-p.z*1.1+p.x*.5))*smoothstep(3.6,5.,t),2.02+.05*sin((t-1.7)*1.9),cuff);\n  return max((r-wide)*.85,1.7-t); }\nfloat arm(vec3 p){ float b=length(p-ball.xyz)-ball.w; return min(b<-ball.w*.35&&dot(p-bones[20].xyz,bones[21].xyz-bones[20].xyz)<0.?9.:sleeve(p),b>.25?b:hands(p)); }\nvec3 slopeOf(vec3 p){ vec2 e=vec2(.025,-.025);\n  return normalize(e.xyy*arm(p+e.xyy)+e.yyx*arm(p+e.yyx)+e.yxy*arm(p+e.yxy)+e.xxx*arm(p+e.xxx)); }\n\nconst vec3 LAMP=vec3(-.45,.75,.5);\n\n/* A nail on the last joint: x is how much of it is nail, y is its edge */\nvec2 nailOn(vec3 p,vec4 a,vec4 b,vec3 out2){ vec3 along=normalize(b.xyz-a.xyz); out2=normalize(out2-along*dot(out2,along)); vec3 side=cross(along,out2);\n  vec3 q=p-b.xyz; float x=dot(q,side)/(b.w*.6),y=(dot(q,along)-b.w*.16)/(b.w*.74); float k=pow(pow(abs(x),2.6)+pow(abs(y),2.6),1./2.6);\n  float faces=smoothstep(.25,.45,dot(q,out2)/b.w); return vec2(smoothstep(1.,.93,k),smoothstep(1.16,1.02,k)*smoothstep(.86,.98,k))*faces; }\n\nvec3 cloth(vec3 p,vec3 n,vec3 d,vec3 l){\n  vec3 u=normalize(bones[21].xyz-bones[20].xyz); vec3 q=p-bones[20].xyz; float t=dot(q,u);\n  vec3 across=normalize(cross(u,vec3(0.,0.,1.))); float a=atan(dot(q,across),dot(q,cross(u,across)));\n  float cuff=smoothstep(3.6,3.45,t);\n  // Ribs on the cuff, knitted rows above it\n  float ribs=.5+.5*cos(a*34.); float knit=.5+.5*cos(a*46.+sin(t*15.)*1.1); knit=mix(knit,noise(vec2(a*20.,t*9.)),.4);\n  float lit=max(0.,dot(n,l)*.62+.38); lit*=lit;\n  vec3 c=vec3(.016,.058,.044)*mix(.6+.6*knit,.45+.8*ribs,cuff);\n  c*=1.-.6*smoothstep(.3,.0,abs(t-3.55));\n  return c*(lit*2.5+.3)+vec3(.05,.08,.065)*pow(1.-max(0.,dot(n,-d)),3.)*.7; }\n\nvec3 skin(vec3 p,vec3 d){\n  vec3 n=slopeOf(p); vec3 l=normalize(LAMP);\n  float bodyD=hands(p);\n  float cover=sleeve(p);\n  if(cover<bodyD) return cloth(p,n,d,l);\n  vec4 f=four(p); float th=thumb(p);\n  // Pores and fine lines\n  vec2 grain=vec2(p.x+p.z*.7,p.y+p.z*.4);\n  n=normalize(n+(vec3(noise(grain*11.),noise(grain*11.+40.),noise(grain*11.+80.))-.5)*.09);\n  // Folds across the joints\n  float folds=0.,red=0.;\n  for(int i=0;i<5;i++){\n    vec4 a=i==0?bones[1]:i==1?bones[5]:i==2?bones[9]:i==3?bones[13]:bones[18];\n    vec4 b=i==0?bones[2]:i==1?bones[6]:i==2?bones[10]:i==3?bones[14]:bones[19];\n    vec4 z=i==0?bones[0]:i==1?bones[4]:i==2?bones[8]:i==3?bones[12]:bones[17];\n    vec3 u=normalize(b.xyz-z.xyz); vec3 q=p-a.xyz; float t=dot(q,u)/a.w; float close=smoothstep(1.7,1.,length(q)/a.w); if(close<=0.) continue;\n    vec3 away=normalize(vec3(a.x,i==4?3.:0.,a.z)); float back=smoothstep(-.1,.5,dot(q,away)/a.w);\n    float wob=(noise(grain*4.+float(i)*9.)-.5)*.16;\n    float line1=smoothstep(.055,.0,abs(t+wob))+.7*smoothstep(.045,.0,abs(t-.24+wob*1.3))+.7*smoothstep(.045,.0,abs(t+.24+wob*.7));\n    folds+=line1*close*back; red+=smoothstep(1.5,.4,length(q)/a.w)*back; }\n  float lit=dot(n,l); float soft=max(0.,lit*.62+.38); soft*=soft;\n  // Light goes a little way into skin: shadows start out red\n  vec3 light=vec3(soft)+vec3(.2,.045,.02)*smoothstep(-.35,.1,lit)*smoothstep(.6,.1,lit);\n  float tone=cloud(grain*.9),spots=noise(grain*3.1+5.);\n  vec3 c=mix(vec3(.56,.29,.185),vec3(.68,.39,.265),tone);\n  c=mix(c,vec3(.64,.25,.175),.3*spots+.32*min(1.,red));\n  // Tips have more blood in them\n  float tips=min(min(length(p-bones[3].xyz)-bones[3].w,length(p-bones[7].xyz)-bones[7].w),min(length(p-bones[11].xyz)-bones[11].w,length(p-bones[19].xyz)-bones[19].w));\n  c=mix(c,vec3(.7,.27,.2),.38*smoothstep(.55,0.,tips));\n  c*=1.-.3*min(1.,folds);\n  // Dark between the fingers, under the thumb, by the glass and in the cuff\n  float a1=min(min(f.x,f.y),min(f.z,f.w)); vec4 g=f-a1; float next=min(min(max(g.x,g.y),max(g.y,g.z)),max(g.z,g.w));\n  float shade=mix(.34,1.,smoothstep(0.,.34,next+max(0.,a1)*1.6));\n  shade*=mix(.5,1.,smoothstep(.0,.5,abs(th-a1)+max(0.,min(th,a1))*2.));\n  shade*=.5+.5*smoothstep(0.,.75,glass(p));\n  shade*=.45+.55*smoothstep(0.,.55,cover);\n  // The nail of the thumb. Those of the fingers are behind the glass, facing away\n  vec2 nail=nailOn(p,bones[18],bones[19],normalize(vec3(bones[19].x,0.,bones[19].z))+vec3(0.,.75,.1));\n  c=mix(c,vec3(.74,.42,.335),nail.x); c=mix(c,vec3(.5,.2,.15),.5*nail.y);\n  vec3 h=normalize(l-d); float nh=max(0.,dot(n,h));\n  vec3 col=c*(light*1.7+vec3(.15,.12,.12))*shade;\n  col+=vec3(.4,.13,.06)*pow(1.-max(0.,dot(n,-d)),3.)*.3*shade;\n  // Skin shines a little, twice: wide and narrow\n  col+=vec3(1.,.87,.74)*(pow(nh,9.)*.045+pow(nh,42.)*.06)*shade*(.6+.8*spots);\n  return col+vec3(1.,.94,.86)*(pow(nh,70.)*.4+pow(1.-max(0.,dot(n,-d)),4.)*.12)*nail.x;\n}\n\n/** Small round bubbles: how far to the middle of the closest one. */\nfloat bubble(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 o=vec2(float(x),float(y)); vec2 c=o+vec2(hash(i+o),hash(i+o+31.))-f; d=min(d,dot(c,c)); } return sqrt(d); }\nvec3 head(vec3 p,bool top){\n  vec2 q=top?p.xz-vec2(0.,drift):vec2(turnOf(p)*3.8,p.y);\n  float fine=noise(q*17.)*.5+noise(q*34.)*.5, soft=cloud(q*1.3);\n  vec3 c=mix(vec3(.86,.66,.4),vec3(1.,.86,.62),soft*.6+.4);\n  c*=.93+.1*fine;\n  float size=noise(q*1.7+9.);\n  float big=bubble(q*4.5),tiny=bubble(q*15.);\n  float rare=step(.86,hash(floor(q*1.9)));\n  c*=1.-.11*smoothstep(.42,.05,tiny)*(.4+size);\n  c*=1.-.2*smoothstep(.2,.1,big)*smoothstep(.55,.8,size)+.1*smoothstep(.1,.04,big)*rare;\n  return c;\n}\n\nvec3 stout(vec3 p,vec3 n,vec3 d,float h){\n  float edge=pow(1.-abs(dot(n,d)),3.);\n  vec3 c=vec3(.0065,.0028,.002)+vec3(.16,.022,.006)*edge*.55;\n  // Nitrogen settling: pale waves that sink along the glass\n  float a=turnOf(p);\n  float wave=cloud(vec2(a*9.,p.y*.5+world.z*1.3))*.6+noise(vec2(a*34.,p.y*.9+world.z*2.4))*.4;\n  c+=vec3(.11,.055,.024)*mood.z*smoothstep(.3,.85,wave)*(.15+.85*smoothstep(-11.,0.,h));\n  // The line under the head is a little soft, as in a real pint\n  float soft=h+.05*(noise(vec2(a*26.,2.))-.5);\n  return mix(c,vec3(.2,.1,.045),smoothstep(-.2,0.,soft)*.8);\n}\n\n/** Foam left on the glass, in rings and flecks. */\nfloat lace(vec3 p){\n  float h=above(p)-beer.z; if(h<0.||p.y>14.7||p.y<0.) return 0.;\n  float a=turnOf(p);\n  // Torn, grainy patches with holes: nearly whole where the beer stood between two swallows, only flecks in between\n  float w=p.y+(cloud(vec2(a*1.7,2.))-.5)*1.3;\n  float stood=max(smoothstep(.35,.9,noise(vec2(w*1.3+2.,4.))),smoothstep(1.6,0.,h)*.8);\n  float torn=cloud(vec2(a*8.,p.y*2.3)+cloud(vec2(a*4.,p.y)+7.)*.8)*.6+noise(vec2(a*37.,p.y*10.))*.24+noise(vec2(a*83.,p.y*22.)+3.)*.16;\n  float edge=.66-.2*stood;\n  float web=smoothstep(edge,edge+.07,torn)*(.62+.38*smoothstep(edge+.03,edge+.2,torn));\n  // What runs back down, in thin streaks\n  float film=.02+.09*pow(noise(vec2(a*24.,p.y*.35)),3.);\n  float crest=h+.22*(cloud(vec2(a*7.,3.))-.5)+.08*noise(vec2(a*30.,5.));\n  return clamp(clamp(web*.9+film,0.,.9)*mix(1.,.6,smoothstep(1.,8.,h))*smoothstep(14.7,13.4,p.y)+.95*smoothstep(.2,.02,crest),0.,.97)*mood.y;\n}\nvec4 print(vec3 p){\n  float a=atan(p.x,p.z)-spin; vec2 uv=vec2((a*4.+1.2)/8.,(p.y-7.1)/5.);\n  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return vec4(0.);\n  return texture2D(label,uv);\n}\n\n/** The bar top, when the glass stands on it. */\nvec3 wood(vec3 p){\n  vec2 q=vec2(p.x*.16,p.y*1.5+cloud(vec2(p.x*.07,p.y*.4))*3.);\n  vec3 c=mix(vec3(.13,.045,.016),vec3(.3,.12,.045),cloud(q*vec2(1.,2.6)));\n  c*=.45+.65*exp((p.y+1.1)*.28);\n  return c*(1.-.7*exp(-abs(p.y+1.1)*1.5)*smoothstep(4.6,2.,abs(p.x)));\n}\n\n/** Where you look through the rim: x and z there, and y is how far. */\nvec3 onRim(vec3 o,vec3 d){ float t=(15.-o.y)/d.y; return vec3(o.x+d.x*t,t,o.z+d.z*t); }\n/** What you can't swallow runs over the rim at the corners of your mouth. out0 is how far past the rim, in cm. */\nvec3 over(vec3 col,vec3 p,float a,float out0){\n  float s=world.z,at=abs(a)-1.12;\n  float wob=(noise(vec2(out0*1.3-s*7.,a*3.))-.5)*.16+(noise(vec2(out0*3.1-s*11.,a*7.))-.5)*.07;\n  float wide=(.1+.3*spill)*(1.+.12*max(0.,out0))*smoothstep(-.5-1.6*spill,.1,out0);\n  float reach0=.5+7.*spill;\n  float m=(wide-.05-abs(at+wob))*line[2].w; m=min(m,(reach0-out0)*.6);\n  if(m<=-.12) return col;\n  // Thin at its edges, where the light comes through\n  float deep=smoothstep(0.,.45,m);\n  vec3 c=mix(vec3(.3,.115,.03),vec3(.02,.008,.004),deep);\n  // Foam that comes along, torn into streaks\n  float streak=noise(vec2(a*26.,out0*1.4-s*9.))*.6+noise(vec2(a*60.,out0*3.-s*14.))*.4;\n  float foam=smoothstep(.6,.8,streak+.55*(1.-smoothstep(-.9,.5,out0))-.1*deep);\n  c=mix(c,vec3(.72,.56,.36),foam*.62);\n  // Wet: it shines where it bends\n  float bend=noise(vec2(a*14.+wob*8.,out0*2.2-s*8.));\n  c+=vec3(1.,.8,.55)*(smoothstep(.72,.86,bend)*.4*deep+(1.-smoothstep(.05,.16,abs(m-.14)))*.12);\n  return mix(col,c,smoothstep(-.12,.1,m)*mix(.8,.97,deep)); }\n\nvoid main(){\n  vec2 s=gl_FragCoord.xy-size*.5;\n  if(mood.w>0.){ float k=sin(world.z*2.4)*.035*mood.w; s=mat2(cos(k),-sin(k),sin(k),cos(k))*s*(1.-.06*mood.w); }\n  vec3 ro=eye, rd=ahead*lens.x+(right*s.x+up*(s.y-lens.w))*lens.y;\n  vec3 look=rd;\n  bool side=lens.z>0.;\n  if(side){ ro+=right*s.x*lens.z+up*(s.y*lens.z+lens.w); look=ahead*30.+right*s.x*lens.z+up*(s.y*lens.z*.8+3.); }\n  rd=normalize(rd); look=normalize(look);\n\n  float tHand=1e3;\n  float tGlass=1e3;\n  { float b=dot(ro.xz,rd.xz),a=dot(rd.xz,rd.xz)+1e-6,c=dot(ro.xz,ro.xz)-widest; float k=b*b-a*c;\n    if(k>0.){ float t=max(0.,(-b-sqrt(k))/a),end=(-b+sqrt(k))/a;\n      for(int i=0;i<90;i++){ float d=shell(ro+rd*t); if(d<.006||(i==89&&d<.05)){tGlass=t;break;} t+=max(d,.004); if(t>end+.5) break; } } }\n\n  // Through the glass, to the beer\n  vec3 p=ro+rd*tGlass,q=p; float t=tGlass+.03; bool wet=false,opening=p.y>14.97;\n  swell=opening?0.:.13;\n  if(tGlass<999.){ for(int i=0;i<64;i++){ q=ro+rd*t; float d=drink(q); if(d<.008){wet=true;break;}\n    float e=opening?(inside(q.y)-length(q.xz))*.94:-shell(q); if(e<.004&&i>2) break; t+=max(.02,min(d,max(e,.02)+.02)); } q=ro+rd*t; }\n\n  // The hand, in front of the glass or behind it. Nobody sees it behind beer\n  if(hand>.5){\n    // Most of the picture can't touch it: skip that\n    vec3 m=ro-ball.xyz; float b=dot(m,rd),k=b*b-dot(m,m)+(ball.w+.05)*(ball.w+.05);\n    vec3 u=normalize(bones[21].xyz-bones[20].xyz),o=ro-bones[20].xyz; float du=dot(rd,u),ou=dot(o,u);\n    float A=1.-du*du+1e-5,B=dot(o,rd)-ou*du,C=dot(o,o)-ou*ou-9.; float K=B*B-A*C;\n    float from=1e3,to=0.;\n    if(k>0.){ from=-b-sqrt(k); to=-b+sqrt(k); }\n    if(K>0.){ float t0=(-B-sqrt(K))/A,t1=(-B+sqrt(K))/A; from=min(from,t0); to=max(to,t1); }\n    float k0=max(.5,from); to=min(to,wet?tGlass:75.);\n    for(int i=0;i<72;i++){ if(k0>to) break; float d=arm(ro+rd*k0); if(d<.01||(i==71&&d<.12)){tHand=k0;break;} k0+=d*.95; } }\n\n  vec3 back=room(look);\n  if(side&&ro.y+rd.y*20.<-1.1) back=wood(ro);\n  vec3 col;\n  if(tHand<tGlass) col=skin(ro+rd*tHand,rd);\n  else if(tGlass>999.) { col=back;\n    if(tHand<999.) col=skin(ro+rd*tHand,rd); }\n  else {\n    float r=length(p.xz);\n    float bend=(inside(p.y+.05)-inside(p.y-.05))*10.;\n    vec3 n=normalize(vec3(p.x/r,-bend,p.z/r));\n    bool rim=opening&&r>inside(15.)-.03;\n    float facing=opening?1.:abs(dot(n,rd));\n    vec4 ink=vec4(0.); float cling=0.;\n    if(!opening){ ink=print(p); cling=lace(p); }\n\n    if(wet){\n      float h=above(q); bool brim=opening&&t<tGlass+.05; bool top=brim||((h-beer.z)*beer.w>(length(q.xz)-inside(q.y))*.94-.004&&dot(rd,vec3(0.,beer.w,-beer.w*beer.y))<0.);\n      vec3 m=top?normalize(vec3(0.,1.,-beer.y)):normalize(vec3(q.x,0.,q.z));\n      if(!brim) h=top?beer.z:h;\n      if(!top&&h<0.) col=stout(q,m,rd,h);\n      else {\n        float lit=.66+.5*max(0.,dot(m,normalize(LAMP)));\n        float wall=length(q.xz)-inside(q.y);\n        col=head(q,top)*lit;\n        // Round, so it turns away from the light at the sides, and a little darker where the beer starts\n        if(side) col*=(.38+.62*smoothstep(0.,.95,facing))*(.86+.14*smoothstep(0.,.45,h));\n        if(top){\n          // It climbs a little against the glass, and lies in its shadow\n          col*=.8+.2*smoothstep(0.,-1.1,wall); col*=mix(.93,1.06,cloud(q.xz*.8-vec2(0.,drift*.8)));\n          // At your lips it gets thin, and the beer shows through\n          float lip=length(vec2(q.x*.55,q.z-line[2].w)); float thin=smoothstep(1.5,.2,lip+(cloud((q.xz-vec2(0.,drift))*3.)-.5)*1.1)*min(1.,mood.x*2.);\n          col=mix(col,vec3(.27,.13,.055),thin*.6); }\n        else col=mix(col,vec3(.45,.27,.13),smoothstep(.12,0.,h)*.6);\n      }\n    } else {\n      vec3 bent=normalize(rd-(opening?vec3(0.):n*.3*pow(1.-facing,2.)));\n      col=side?(q.y<-.0?mix(wood(ro),vec3(.02,.01,.008),.6):room(normalize(look-n*.35*pow(1.-facing,2.)))):room(bent);\n      if(tHand<999.) col=skin(ro+rd*tHand,rd)*.88;\n      col*=vec3(.9,.93,.92);\n      // The far wall, seen from inside\n      vec3 w=vec3(q.x,0.,q.z)/max(.1,length(q.xz));\n      if(q.y>0.){ float film=lace(q); float f=pow(1.-abs(dot(w,rd)),4.);\n        col=mix(col,col*.72+vec3(.05),f*.7);\n        vec4 behind=print(q); col=mix(col,vec3(.12,.1,.08),behind.a*.75);\n        col=mix(col,vec3(.8,.66,.45)*(.6+.25*max(0.,dot(-w,LAMP))),film);\n        col+=room(reflect(rd,-w))*(.03+.4*f); }\n    }\n\n    if(opening&&!rim){ }\n    else if(rim){ float shine=pow(noise(p.xz*.9+4.),2.); float e=min(1.,abs(r-inside(15.)-.09)/.1); col=col*mix(.75,.4,e)+vec3(.75,.78,.76)*(1.-e)*(.12+shine*.9)+room(reflect(rd,vec3(0.,1.,0.)))*.35; }\n    else {\n      col=mix(col,vec3(.86,.7,.46)*.75,cling);\n      float light=.45+.6*max(0.,dot(n,normalize(LAMP)));\n      col=mix(col,ink.rgb*light,ink.a);\n      float fresnel=.035+.75*pow(1.-facing,4.5);\n      vec3 mirror=room(side?reflect(look,n):reflect(rd,n));\n      col=col*(1.-fresnel*.8)+mirror*fresnel*1.3;\n      // Windows and lamps along the glass\n      float a=atan(n.x,n.z);\n      float strip=smoothstep(.09,.03,abs(a+.95+p.y*.004))*smoothstep(2.,5.,p.y)*smoothstep(14.6,12.5,p.y);\n      float thin=smoothstep(.035,.01,abs(a-1.08))*smoothstep(3.,6.,p.y)*smoothstep(14.,11.,p.y);\n      col+=vec3(1.,.93,.82)*(strip*.2+thin*.16);\n      if(p.y<0.) col=mix(col,vec3(.05,.03,.02)+mirror*.9,.55)+vec3(.25)*smoothstep(.12,.0,abs(p.y+.55))*(1.-facing);\n      col*=1.-.5*smoothstep(.32,.05,facing);\n    }\n  }\n  if(!side){\n    // The rim again, as a line that never gets thinner than a pixel: from far, it would fall apart into dashes\n    float lip=line[2].w+.09; vec3 h0=onRim(ro,rd),h1=onRim(ro,rd+right/lens.x),h2=onRim(ro,rd+up/lens.x);\n    float r0=length(h0.xz); float per=length(vec2(length(h1.xz)-r0,length(h2.xz)-r0))+1e-5;\n    if(h0.y>0.&&h1.y>0.&&h2.y>0.&&r0<20.){\n      float wide=max(.7,.1/per),off=abs(r0-lip)/per; float a0=atan(h0.x,h0.z);\n      float line0=(1.-smoothstep(wide-.5,wide+.6,off))*(1.-smoothstep(1.2,2.6,wide))\n        // Not past the sides, where a coarse picture would smear it\n        *step(abs(h0.x),lip+.1+h0.y/lens.x);\n      col=mix(col,vec3(.3,.29,.27)+vec3(.5,.47,.42)*pow(noise(h0.xz*.9+4.),2.),line0*.8);\n      if(spill>0.) col=over(col,h0,a0,r0-line[2].w);\n    }\n  }\n  // Your own face keeps the light off what's right under it\n  col*=1.-near*.55*smoothstep(-.28,-.56,s.y/size.y);\n  vec2 v=(gl_FragCoord.xy-size*.5)/size; float far=dot(v,v);\n  col*=1.-smoothstep(.12,.62,far)*(.45+.5*mood.w);\n  col*=1.-.55*mood.w*smoothstep(.02,.3,far);\n  col=col*1.25/(1.+col*.32);\n  col=pow(max(col,0.),vec3(1./2.2));\n  gl_FragColor=vec4(col+(hash(gl_FragCoord.xy+world.z)-.5)*.018,1.);\n}";
function u8() {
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
function d8(e) {
	let t = (...t) => {
		e.beginPath();
		for (let [n, r] of t) e.lineTo(n, r);
		e.closePath(), e.fill();
	}, n = (t, ...n) => {
		e.lineWidth = t, e.beginPath();
		for (let [t, r] of n) e.lineTo(t, r);
		e.stroke();
	}, r = (t) => {
		e.globalCompositeOperation = "destination-out", t(), e.globalCompositeOperation = "source-over";
	}, i = (t, i, a, o) => {
		r(() => e.fillRect(t, i, a, o)), n(3.5, [t + a / 2, i], [t + a / 2, i + o]), n(3.5, [t, i + o / 2], [t + a, i + o / 2]);
	};
	e.lineCap = e.lineJoin = "round", t([-2, -66], [126, -66], [126, 0], [-2, 0]), t([-30, -122], [124, -122], [136, -74], [22, -74]), r(() => {
		for (let e of [-22, -44]) n(3, [-2, e], [130, e]);
		for (let e of [-106, -90]) n(3, [-40, e], [140, e]);
	}), i(26, -54, 32, 28), i(80, -54, 32, 28), n(7, [60, -124], [60, -150]), r(() => e.fillRect(50, -126, 20, 4)), t([48, -153], [60, -163], [72, -153]), e.lineWidth = 6, e.beginPath(), e.moveTo(61, -171), e.bezierCurveTo(50, -180, 72, -186, 62, -197), e.stroke(), r(() => {
		t([-122, -78], [-66, -130], [-10, -78], [-10, 0], [-122, 0]), n(27, [-138, -72], [-66, -139], [6, -72]), n(9, [-7, -72], [-7, 0]);
	}), t([-120, -78], [-66, -128], [-12, -78], [-12, -12], [-120, -12]), r(() => {
		n(17, [-138, -66], [-66, -133], [6, -66]);
		for (let e of [
			-34,
			-55,
			-76
		]) n(3, [-122, e], [-10, e]);
	}), n(12, [-134, -74], [-66, -138], [2, -74]), r(() => e.fillRect(-83, -66, 34, 54)), e.fillRect(-78, -61, 24, 49), r(() => e.fillRect(-61, -38, 4, 6)), i(-114, -66, 24, 24), i(-42, -66, 24, 24), r(() => e.fillRect(-140, -13, 146, 13)), n(6, [-136, -9], [4, -9]), n(5, [-88, 0], [-44, 0]), n(6, [-128, 8], [128, 8]);
	for (let t of [-1, 1]) {
		e.lineWidth = 4, e.beginPath(), e.moveTo(t * 132, 8), e.quadraticCurveTo(t * 168, -14, t * 158, -84), e.stroke();
		for (let n = 0; n < 5; n++) {
			let r = .32 + n * .16, [i, a] = [t * (132 * (1 - r) ** 2 + 336 * r * (1 - r) + 158 * r * r), 8 * (1 - r) ** 2 - 28 * r * (1 - r) - 84 * r * r];
			for (let n of [-1, 1]) e.beginPath(), e.ellipse(i + n * 7, a - 5, 4.6, 10.5, n * .5 + t * (.35 - r * .4), 0, Math.PI * 2), e.fill();
		}
		e.beginPath(), e.ellipse(t * 157, -96, 4.6, 11, -t * .08, 0, Math.PI * 2), e.fill();
	}
}
function f8() {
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
	t.save(), t.translate(r + o * 1.35, i - 192 * .05), t.scale(Math.min(1, d / t.measureText(u).width), 1), t.fillText(u, 0, 0), t.restore();
	let [f, p] = [r + 396.8, n - 130.56];
	return t.save(), t.translate(f, p), t.scale(1.08, 1.08), t.fillStyle = t.strokeStyle = "#d9ab4a", d8(t), t.restore(), t.font = `600 ${192 * .2}px Georgia, "Times New Roman", serif`, t.textAlign = "center", t.fillStyle = a, t.fillText("EST. AT THE SHACK", f, i + 65.28), e;
}
var p8 = (e, t, n) => e + (t - e) * n;
function m8(e) {
	let t = e.getContext("webgl", {
		antialias: !1,
		alpha: !1,
		powerPreference: "high-performance"
	});
	if (!t || !t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT)?.precision) return;
	let n = t.createProgram(), r = t.getExtension("KHR_parallel_shader_compile");
	for (let [e, r] of [[t.VERTEX_SHADER, c8], [t.FRAGMENT_SHADER, l8]]) {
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
		for (let [t, [r, i]] of [["pub", u8()], ["label", f8()]].entries()) {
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
	}, l = (e, t) => {
		let n = (t, n, r, i) => {
			let a = t * Math.PI / 180, o = e.radiusAt(n) + .2 + r;
			return [
				Math.sin(a) * o,
				n,
				Math.cos(a) * o,
				i
			];
		}, r = 1 - t;
		return [
			...[
				8.7,
				7.15,
				5.6,
				4.15
			].flatMap((e, i) => {
				let a = [
					.82,
					.84,
					.8,
					.7
				][i], o = [
					0,
					5,
					1,
					-9
				][i];
				return [
					n(113, e - .25, 1.5 + r * .1, a * 1.08),
					n(153 + o * .4, e + .2 + r * .05, 1.02 + r * .14, a * .98),
					n(182 + o * .8, e + .15, .7 + r * .12, a * .86),
					n(203 + o + t * 3, e, a * .66 + r * .05, a * .78)
				];
			}),
			n(88, 4.6, 1.7, 1.3),
			n(62, 6.1 + r * .05, 1.12 + r * .1, .94),
			n(37 - t * 1.5, 7.35, .84 + r * .16, .76),
			n(14 - t * 2, 7.9 + t * .1, .5 + r * .1, .7),
			n(97, 2.3, 2.5, 1.55)
		];
	}, u, d = 1.7, f = 0, p = 0;
	return {
		check: a,
		draw(r) {
			if (a() !== "ready") return;
			let i = r.shape.lip;
			u !== r.shape && (u = r.shape, t.uniform4fv(t.getUniformLocation(n, "line"), u.numbers), c("widest", (u.widest + .3) ** 2));
			let o = r.time - p;
			p = r.time, o > 0 && o < 250 && (f = f * .9 + o * .1) > 24 && d > .45 && (d *= .85, f = 16);
			let s = Math.min(window.devicePixelRatio || 1, d, Math.sqrt(9e5 / (r.width * r.height))), [m, h] = [Math.max(2, Math.round(r.width * s)), Math.max(2, Math.round(r.height * s))];
			(e.width !== m || e.height !== h) && (e.width = m, e.height = h), t.viewport(0, 0, m, h);
			let g = r.side ? 0 : r.angle * Math.PI / 180, [_, v] = [Math.sin(g), Math.cos(g)], y = r.side ? 0 : Math.tan(Math.min(1.47, g)), b = ([e, t, n]) => [
				e,
				t * v - n * _,
				-t * _ - n * v
			], x = Math.min(r.width / 360, r.height / 470) * s;
			if (c("size", m, h), r.side) {
				let e = r.side.size * s;
				c("eye", 0, 0, 30), c("right", 1, 0, 0), c("up", 0, 1, 0), c("ahead", 0, 0, -1), c("lens", 1, 0, 1 / e, 9.3 + (r.side.y * s - h / 2) / e);
			} else {
				let e = r.calm ? 0 : Math.sin(r.time / 900) * p8(.12, .04, r.raise), a = p8(-1.1, -6.3, r.raise) + e, o = p8(12.6, 3.6, r.raise), u = b([
					0,
					-a,
					-o
				]), d = p8(.36, .38 - .08 * Math.min(1, r.angle / 60), r.raise);
				c("eye", u[0], u[1] + 15, u[2] + i), c("right", 1, 0, 0), c("up", ...b([
					0,
					Math.cos(d),
					Math.sin(d)
				])), c("ahead", ...b([
					0,
					-Math.sin(d),
					Math.cos(d)
				]));
				let f = r.height - r.top - r.bottom, p = Math.max(.75, Math.min(1.45, f * s * .88 / (280 * x))), m = (r.height / 2 - r.top - f / 2) * s + (r.top || r.bottom ? 42 * x * p : 0);
				c("lens", 310 * x * p8(p, 1, r.raise), 1, 0, m * (1 - r.raise));
				let h = b([
					13,
					-22,
					4
				]), g = l(r.shape, r.calm ? 1 : r.grip), _ = g[20];
				g.push([
					h[0] + 2,
					h[1] + p8(4, 6, r.raise),
					h[2] + i,
					2.2
				]), t.uniform4fv(t.getUniformLocation(n, "bones"), g.flat());
				let v = g.slice(0, 21), y = [
					0,
					1,
					2
				].map((e) => (Math.min(...v.map((t) => t[e])) + Math.max(...v.map((t) => t[e]))) / 2), S = [
					0,
					1,
					2
				].map((e) => g[21][e] - _[e]), C = Math.hypot(...S), w = [...S.map((e, t) => _[t] + e / C * 2.2), 2];
				c("ball", y[0], y[1], y[2], Math.max(...[...v, w].map((e) => Math.hypot(e[0] - y[0], e[1] - y[1], e[2] - y[2]) + e[3])) + .1);
			}
			c("beer", r.middle, y, r.foam, v), c("mood", r.flow, r.lace, r.stir, r.calm ? 0 : r.dizzy ** 2), c("world", _, v, r.calm ? 5 : r.time / 1e3 % 1e3), c("spin", r.side ? -.42 : -.75), c("hand", +!r.side), c("near", r.side ? 0 : r.raise), c("drift", r.drank * .012), c("spill", r.side ? 0 : r.spill), c("rock", r.side ? r.rock : 0), t.drawArrays(t.TRIANGLES, 0, 3);
		},
		lost: () => t.isContextLost(),
		close: () => t.getExtension("WEBGL_lose_context")?.loseContext()
	};
}
// new-games/split-the-g/SplitTheGPage.vue?vue&type=script&setup=true&lang.ts
var h8 = { class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col lg:pb-[env(safe-area-inset-bottom)] overflow-hidden select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] bg-bluey" }, g8 = ["aria-label"], _8 = {
	key: 0,
	class: "pointer-events-none absolute inset-x-0 bottom-20 mx-auto lg:bottom-3 w-fit rounded-full border-[3px] border-black bg-yellowy px-4 py-1 font-black shadow-cartoon"
}, v8 = {
	key: 0,
	class: "font-tusker-7600 text-6xl tabular-nums"
}, y8 = { class: "pt-[0.12em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.35rem]" }, b8 = { class: "text-sm font-bold" }, x8 = { class: "flex items-center justify-center gap-1 text-sm font-bold text-black/60 [@media(max-height:600px)]:hidden" }, S8 = ["aria-pressed", "onClick"], C8 = { class: "w-6 text-center font-tusker-7600 text-lg leading-none" }, w8 = { class: "min-w-0 flex-1 truncate" }, T8 = {
	key: 0,
	class: "font-black text-emerald-700 tabular-nums"
}, E8 = { class: "w-16 text-right tabular-nums" }, ex = {
	key: 0,
	class: "mt-2 flex gap-2"
}, tx = ["value"], nx = ["value"], rx = {
	key: 1,
	class: "mt-1.5 text-sm font-bold tabular-nums"
}, ix = { class: "text-sm font-bold" }, ax = {
	key: 0,
	class: "mt-2 flex items-center justify-center gap-2 text-sm font-black"
}, ox = ["value", "disabled"], sx = ["value"], cx = {
	key: 1,
	class: "mt-1 text-sm font-bold text-black/60"
}, lx = {
	key: 2,
	class: "truncate text-sm font-bold text-black/60"
}, ux = {
	key: 3,
	class: "truncate text-sm font-bold text-black/60"
}, dx = {
	key: 3,
	class: "font-bold"
}, fx = {
	key: 4,
	class: "font-bold"
}, px = {
	key: 5,
	class: "font-tusker-7600 text-4xl uppercase [paint-order:stroke_fill] max-lg:[-webkit-text-stroke:6px_#000]"
}, mx = {
	key: 7,
	role: "alert",
	class: "rounded-xl bg-white px-3 py-1 font-bold text-red-700"
}, hx = ["disabled"], gx = { class: "pt-[0.12em]" }, _x = "split-the-g-pov", vx = /* @__PURE__ */ wa({
	__name: "SplitTheGPage",
	props: { api: {} },
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Hold, and slide up to bring the pint to your lips and tip it. The further, the faster it runs.",
			"Let go when the black line will sit across the middle of the G, once the glass is back down. The foam doesn't count.",
			"Every day is another glass, the same for everyone. One breath, a few good swallows. You can't see the G while you drink, so feel it. Spilling is fine: only where the line ends up counts."
		], r = e, i = t, a = { mounted(e, { value: t }) {
			let n = e.parentElement;
			t && (n.scrollTop = e.offsetTop - n.offsetTop - n.clientHeight / 2);
		} }, o = /* @__PURE__ */ G("loading"), s = /* @__PURE__ */ G(""), c = /* @__PURE__ */ G(), l = Tu(() => c.value?.board.find((e) => e.mine)), u = Tu(() => (c.value?.board.findIndex((e) => e.mine) ?? -1) + 1), d = /* @__PURE__ */ G(""), f = /* @__PURE__ */ G(), p = /* @__PURE__ */ G(), m = /* @__PURE__ */ G(), h = /* @__PURE__ */ G(0), g = /* @__PURE__ */ G(!1), _ = /* @__PURE__ */ G(), v = sm(), y = (e) => v?.data && c.value.board[e].score > 0 ? tm(v.data.pot, e + 1) : 0, b = Tu(() => Math.max(v?.records[u6.title]?.best ?? 0, g.value ? l.value?.score ?? 0 : 0)), x = /* @__PURE__ */ G(!1), S = /* @__PURE__ */ G(0);
		function C() {
			x.value = !1, localStorage.removeItem(`nullos.games.seen.${_x}`), S.value++;
		}
		let w = Tu(() => v?.data?.jackpot?.shares.map((e) => `${e.mine ? "You" : e.name} +${e.won}`).join(", ")), T = hm(), E = gg(), D = 0, O = 0, k = 0, A = 0, j = 0, ee = !1, M = 0, N = 0, P = 1, te = 0, ne, F = /* @__PURE__ */ function(e) {
			return gr(e, !0);
		}(w6(0)), I = /* @__PURE__ */ G();
		function re(e) {
			let t = e.target;
			I.value = Number(t.value), o.value === "ready" && (F.value = w6(I.value)), t.blur();
		}
		let L = E6(F.value), ie = [], ae = 0, oe = 0, R = /* @__PURE__ */ G(!1), se = 0, B = 0, ce = /* @__PURE__ */ new Set(), le = 0, V = 0, ue = 0, de = 0, fe = /* @__PURE__ */ G(1), pe = 0, me = /* @__PURE__ */ G("you"), H = 0, he = {
			you: "Ahhh…",
			breath: "Out of breath!",
			dry: "It stopped running: one gulp only"
		}, ge = 0, _e = /* @__PURE__ */ G(), ve = /* @__PURE__ */ G(), ye = {
			top: 0,
			bottom: 0
		}, be = Tu(() => [
			"waiting",
			"drinking",
			"saving"
		].includes(o.value)), W = Tu(() => [
			"ready",
			"starting",
			"done",
			"unsaved"
		].includes(o.value)), xe, Se = /* @__PURE__ */ G(!1), Ce = /* @__PURE__ */ G(!1), we = /* @__PURE__ */ G(), Te = /* @__PURE__ */ G(0);
		function Ee() {
			xe = we.value && m8(we.value), Se.value = !!xe;
		}
		let et = 0, tt = Tu(() => {
			let e = l.value;
			return e ? e.score >= 99 ? "Split it!" : e.score >= 95 ? "So close!" : e.score >= 80 ? "Not bad" : e.offBy > 0 ? "Too scared" : "Too greedy" : "";
		}), nt = Tu(() => {
			let e = l.value;
			if (!e) return "";
			let t = Math.abs(e.offBy / 100 * 15 * 10);
			return t < .05 ? "Right through the middle." : `${t.toFixed(1)} mm ${e.offBy > 0 ? "above" : "below"} the middle of the G`;
		}), rt = (e) => `${e}${e === 1 ? "st" : e === 2 ? "nd" : e === 3 ? "rd" : "th"}`;
		function it(e) {
			let t = c.value && c.value.day !== e.day;
			c.value = e, [
				"loading",
				"ready",
				"saving",
				"done"
			].includes(o.value) && (F.value = w6(o.value === "ready" ? I.value ?? e.shape : e.shape)), e.redo && (I.value === void 0 || o.value === "saving") && (I.value = (e.shape + +!!e.board.some((e) => e.mine)) % C6.length), A = performance.now() + e.resetsAt - e.serverNow, (o.value === "loading" || o.value === "done" && (t || !l.value)) && (l.value ? (de = 62 + l.value.offBy, h.value = l.value.score, g.value = !0, k = 1e400, o.value = "done") : (ot(), g.value = !1, o.value = "ready"));
		}
		async function at() {
			if (!(ee || document.hidden || ![
				"loading",
				"ready",
				"done"
			].includes(o.value))) {
				ee = !0, j = performance.now();
				try {
					let e = await r.api.state();
					[
						"loading",
						"ready",
						"done"
					].includes(o.value) && it(e), o.value !== "ready" && (s.value = "");
				} catch (e) {
					c.value || (s.value = e.message);
				} finally {
					ee = !1;
				}
			}
		}
		function ot() {
			L = E6(F.value), ie = [], de = d6, se = ue = 0, R.value = !1, ce.clear(), fe.value = 1, pe = 0, me.value = "you";
		}
		async function st() {
			if (o.value === "ready" || o.value === "done" && g.value && c.value?.redo) {
				E.unlock(), o.value = "starting", s.value = "";
				try {
					let e = await r.api.start(c.value?.redo ? I.value : void 0);
					ne = {
						id: e.id,
						glass: T6(e.seed, e.shape)
					}, F.value = ne.glass.shape, ot(), g.value = !1, o.value = "waiting";
				} catch (e) {
					s.value = e.message, o.value = "ready";
				}
			}
		}
		let ct = () => Math.max(240, Math.min(340, (p.value?.clientHeight ?? 0) * .75));
		function lt(e) {
			!R.value && ["waiting", "drinking"].includes(o.value) && L.letGo === void 0 && (e && (p.value?.setPointerCapture(e.pointerId), B = e.clientY), R.value = !0, se = 0, o.value === "waiting" && (ae = performance.now()), o.value = "drinking", i("feel", "light"));
		}
		function ut(e) {
			if (!R.value || ce.has("Space")) return;
			let t = ct();
			B = Math.max(B, e.clientY), B = Math.min(B, e.clientY + t), se = (B - e.clientY) / t * f6;
		}
		function dt() {
			R.value && (R.value = !1, L.drank ? (E.tone(500, 240, .1, .1), i("feel", "light")) : (ot(), o.value = "waiting"));
		}
		let ft = [
			"Space",
			"ArrowUp",
			"ArrowDown"
		];
		function pt(e) {
			ft.includes(e.code) && ["waiting", "drinking"].includes(o.value) && (e.type !== "keydown" || !e.target.closest?.("button, a, [role=dialog]") || R.value) && (e.preventDefault(), e.type === "keyup" ? (ce.delete(e.code), e.code === "Space" && dt()) : e.repeat || (ce.add(e.code), e.code === "Space" && lt()));
		}
		function mt(e) {
			for (e - ae > 300 && (ae = e - 300); e - ae >= 20 && !L.over;) {
				ae += 20, ce.has("Space") && (se = Math.max(0, Math.min(f6, se + (Number(ce.has("ArrowUp")) - Number(ce.has("ArrowDown"))) * 8)));
				let e = R.value && ie.length < 1500 ? Math.max(1, Math.min(f6, Math.round(se))) : 0;
				ie.length < 1500 && ie.push(e);
				let t = L.letGo === void 0;
				tb(ne.glass, L, e), t && L.letGo !== void 0 && (me.value = nb(L, e > 0));
			}
			de = L.level, fe.value = Math.max(0, 1 - L.breath / m6), L.letGo !== void 0 && R.value && (R.value = !1, i("feel", "error"), E.tone(300, 120, .3, .15)), L.flow > 60 && e > H && (H = e + 150, E.tone(330, 130, .09, .07, "triangle"), i("feel", "light")), !L.drank && ie.length > 750 && (ot(), o.value = "waiting"), L.flow > 0 && L.breath > ue * 2e3 * Math.PI / ne.glass.rhythm && (ue++, E.tone(210, 95, .13, .2, "sine"), i("feel", "light")), fe.value < .5 && e > N && !L.over && (N = e + 260 + fe.value * 700, E.heartbeat()), L.over && (oe = e, E.tone(150, 60, .12, .25, "square", .75), ht());
		}
		async function ht() {
			if (ne) {
				o.value = "saving", s.value = "";
				try {
					let e = await r.api.finish(ne.id, ie), t = oe + 1100 - performance.now();
					if (t > 0 && await new Promise((e) => setTimeout(e, t)), it(e), !l.value) {
						ne = void 0, ot(), o.value = "ready";
						return;
					}
					h.value = M = 0, g.value = !1, D = performance.now(), o.value = "done";
				} catch (e) {
					s.value = e.message, o.value = "unsaved";
				}
			}
		}
		function gt() {
			ne = void 0, o.value = "loading", s.value = "", at();
		}
		function _t() {
			let { score: e } = l.value;
			g.value = !0, h.value = e, O = performance.now(), k = 0, e >= 95 ? (m.value?.burst(.5, .5, e >= 99 ? 240 : 120), gm(p.value, e >= 99 ? 14 : 7), E.win(e >= 99)) : e >= 80 ? (m.value?.burst(.5, .5, 30), E.tone(523, 784, .25, .14)) : E.lose(), i("feel", e >= 80 ? "success" : "error");
		}
		function vt() {
			document.hidden ? dt() : at();
		}
		function yt(e) {
			if (et = requestAnimationFrame(yt), c.value && o.value === "done") {
				let t = Math.max(0, Math.ceil((A - e) / 1e3)), n = (e) => String(e).padStart(2, "0");
				d.value = `${n(Math.floor(t / 3600))}:${n(Math.floor(t / 60) % 60)}:${n(t % 60)}`;
			}
			e - j > (e > A ? 2e3 : 1e4) && at();
			let t = c.value?.board ?? [];
			if (g.value && k < t.length && e > O + 500 + k * 160 && E.tick(k++ + 2, .08), o.value === "drinking" && ne && mt(e), o.value === "done" && !g.value) {
				let t = Math.min(1, (e - D) / 900);
				h.value = l.value.score * (1 - (1 - t) ** 3), h.value > M * 8 && E.tick(M++, .07), t === 1 && _t();
			}
			let n = Math.max(6, ...t.filter((e) => e.score > 0).map((e) => Math.abs(e.offBy))), r = o.value === "done" && g.value && e > O + 400 ? Math.min(2, Math.max(1, 50 / n)) : o.value === "done" && !T ? 2 : 1, i = Math.min(100, e - te);
			te = e, P += (r - P) * (1 - Math.exp(-i / 160));
			let a = o.value === "drinking" && !L.over ? L.angle : 0;
			le += (a - le) * (1 - Math.exp(-i / (L.over ? 170 : 40))), V += (Number(o.value === "drinking" && a > 4) - V) * (1 - Math.exp(-i / 150));
			let s = f.value, u = s?.getContext("2d");
			if (!s || !u) return;
			let p = Math.min(2, window.devicePixelRatio || 1), m = Math.round(s.clientWidth * p), v = Math.round(s.clientHeight * p);
			(s.width !== m || s.height !== v) && (s.width = m, s.height = v);
			let y = !window.matchMedia("(min-width: 64rem)").matches, b = ye.bottom ? 1 - Math.exp(-i / 120) : 1;
			ye.top += ((y ? _e.value?.offsetHeight ?? 0 : 0) - ye.top) * b, ye.bottom += ((y ? ve.value?.offsetHeight ?? 0 : 0) - ye.bottom) * b;
			let x = v - ye.bottom * p, S = Math.min(m / 360, x / 470);
			u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, m, v), xe?.lost() && (xe = void 0, Se.value = !1, ++Te.value < 6 && pi(Ee));
			let C = o.value === "loading" ? d6 : de;
			ge = F.value.surfaceOf(F.value.volumeOf(C), le, ge || 7.5);
			let w = o.value === "drinking" ? L.flow - 60 : 0;
			pe += ((w > 0 ? Math.min(1, .3 + w / 120) : 0) - pe) * (1 - Math.exp(-i / 70));
			let ee = pe > .02 ? pe : 0, N = (e - D) / 1e3, I = o.value === "done" && !T && N < 1.3 ? .13 * Math.exp(-N * 2.4) * Math.sin(N * 13) * (1 - N / 1.3) : 0, re = xe?.check();
			if (re === "failed" && (xe = void 0, Se.value = !1), Ce.value = re === "preparing", xe?.draw({
				shape: F.value,
				width: s.clientWidth,
				height: s.clientHeight,
				top: ye.top,
				bottom: ye.bottom,
				middle: o.value === "done" ? de / 100 * 15 : ge,
				foam: o.value === "done" ? 1.1 : L.foam,
				angle: le,
				raise: V,
				grip: V,
				spill: ee,
				rock: I,
				flow: Math.min(1, L.flow / 60),
				drank: L.drank,
				lace: o.value === "done" ? 1 : Math.min(1, L.drank / 50),
				stir: o.value === "done" ? .2 : .5,
				dizzy: o.value === "drinking" ? 1 - fe.value : 0,
				time: e,
				calm: T,
				side: o.value === "done" ? {
					size: S / p * 22 * P,
					y: x / p - (470 - xb) * (S / p)
				} : void 0
			}), xe && o.value !== "done") return;
			if (o.value !== "done") {
				_b(u, {
					shape: F.value,
					width: m,
					height: v,
					level: C,
					middle: ge / 15 * 100,
					angle: le,
					raise: V,
					flow: Math.min(1, L.flow / 60),
					spill: ee,
					dizzy: o.value === "drinking" ? 1 - fe.value : 0,
					time: e,
					calm: T
				});
				return;
			}
			if (u.setTransform(S, 0, 0, S, (m - 360 * S) / 2, x - 470 * S), u.translate(180, xb), u.scale(P, P), u.translate(-180, -xb), xe ? g.value && Tb(u) : wb(u, {
				shape: F.value,
				level: de,
				stir: Math.exp(-(e - D) / 260),
				reveal: g.value,
				time: e
			}), !g.value) return;
			let ie = t.map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 16 || e.mine);
			u.setTransform(S, 0, 0, S, (m - 360 * S) / 2, x - 470 * S), Cb(u, ie.reverse().slice(0, k).map((e) => ({
				name: e.mine ? "You" : e.name,
				level: 62 + e.offBy,
				mine: e.mine,
				place: e.place,
				dim: _.value !== void 0 && _.value !== e.place - 1
			})), P, Math.max(0, (ye.top * p - (x - 470 * S)) / S));
		}
		return po(() => {
			Ee(), at(), et = requestAnimationFrame(yt), document.addEventListener("visibilitychange", vt), document.addEventListener("keydown", pt), document.addEventListener("keyup", pt);
		}), go(() => {
			cancelAnimationFrame(et), document.removeEventListener("visibilitychange", vt), document.removeEventListener("keydown", pt), document.removeEventListener("keyup", pt), E.close(), xe?.close();
		}), (e, t) => (J(), Y("div", h8, [
			X("div", {
				ref_key: "bar",
				ref: _e,
				class: z(["relative z-50 transition-opacity duration-300 lg:col-start-2 lg:row-start-1 lg:bg-white", be.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [(J(), Sl(mg, {
				key: S.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: K(E),
				game: {
					...K(u6),
					id: _x
				},
				"how-to": n,
				quiet: o.value !== "ready" && !(o.value === "done" && g.value)
			}, {
				default: ea(() => [es(e.$slots, "header", {}, () => [t[5] ||= X("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Split the G", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), K(v)?.data ? (J(), Sl(s8, {
				key: 0,
				pot: K(v).data.pot,
				best: b.value,
				place: g.value ? u.value : 0,
				poured: c.value?.poured ?? 0,
				onClub: t[0] ||= (e) => x.value = !0
			}, null, 8, [
				"pot",
				"best",
				"place",
				"poured"
			])) : $("", !0)], 2),
			x.value && K(v) ? (J(), Sl(bh, {
				key: 0,
				club: K(v),
				onClose: t[1] ||= (e) => x.value = !1,
				onHowTo: C
			}, null, 8, ["club"])) : $("", !0),
			Z(_h, { keys: "Hold Space, tip with ↑ and ↓, let go to stop" }),
			X("div", {
				ref_key: "stage",
				ref: p,
				class: "touch-none overflow-hidden select-none max-lg:absolute max-lg:inset-0 lg:relative lg:min-h-0 lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] lg:border-black",
				onPointerdown: t[2] ||= xp((e) => lt(e), ["prevent"]),
				onPointermove: ut,
				onPointerup: t[3] ||= (e) => dt(),
				onPointercancel: t[4] ||= (e) => dt()
			}, [
				ta((J(), Y("canvas", {
					key: Te.value,
					ref_key: "realCanvas",
					ref: we,
					class: "absolute inset-0 block h-full w-full",
					"aria-hidden": "true"
				})), [[rf, Se.value]]),
				X("canvas", {
					ref_key: "canvas",
					ref: f,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": o.value === "done" ? "A pint glass with a G on it" : "A pint in your hand, seen through your own eyes"
				}, null, 8, g8),
				o.value === "waiting" ? (J(), Y("p", _8, " Hold, and slide up to drink ")) : $("", !0),
				Z(ym, {
					ref_key: "confetti",
					ref: m
				}, null, 512)
			], 544),
			X("div", {
				ref_key: "panel",
				ref: ve,
				class: z(["relative z-10 flex shrink-0 items-center justify-center px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:h-72 lg:bg-white", [!W.value && "max-lg:bg-linear-to-t max-lg:from-black/80 max-lg:to-transparent max-lg:pt-10 max-lg:text-white", be.value && "pointer-events-none max-lg:min-h-24"]])
			}, [X("div", {
				class: z(["w-full max-w-sm", W.value && "max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-3 max-lg:shadow-cartoon"]),
				"aria-live": "polite"
			}, [
				o.value === "done" && l.value && !g.value ? (J(), Y("p", v8, U(h.value.toFixed(2)) + "%", 1)) : o.value === "done" && l.value ? (J(), Y(q, { key: 1 }, [
					ta((J(), Y("h2", y8, [Q(U(tt.value) + " " + U(l.value.score.toFixed(2)) + "%", 1)])), [[K(vm), tt.value]]),
					X("p", b8, U(nt.value) + U(nt.value.endsWith(".") ? "" : ".") + " " + U(l.value.shirt > 4 ? `${l.value.shirt} ml on your shirt.` : "") + " " + U(u.value === 1 && l.value.score ? "You're in the lead!" : `${rt(u.value)} of ${c.value.board.length} so far.`) + " " + U(y(u.value - 1) ? `Worth ${y(u.value - 1)} coins if it holds.` : ""), 1),
					X("p", x8, [Z(n8, {
						name: "trophy",
						class: "size-4"
					}), Q("Best ever: " + U(b.value.toFixed(2)) + "%" + U(b.value && l.value.score >= b.value ? " (new!)" : ""), 1)]),
					X("ol", { class: z(["mt-2 [@media(max-height:600px)]:hidden touch-pan-y overflow-y-auto overscroll-contain rounded-xl border-[3px] border-black text-left", c.value.redo ? "max-h-14 [@media(min-height:700px)]:max-h-29" : "max-h-28 [@media(min-height:700px)]:max-h-39"]) }, [(J(!0), Y(q, null, Eo(c.value.board, (e, t) => ta((J(), Y("li", {
						key: t,
						class: "border-t border-black/10 first:border-t-0"
					}, [X("button", {
						type: "button",
						class: z(["flex min-h-9 w-full items-center gap-2 px-3 text-left text-sm font-bold", e.mine ? "bg-yellowy" : _.value === t && "bg-black/10"]),
						"aria-pressed": _.value === t,
						onClick: (e) => _.value = _.value === t ? void 0 : t
					}, [
						X("span", C8, U([
							"🥇",
							"🥈",
							"🥉"
						][t] ?? t + 1), 1),
						X("span", w8, U(e.mine ? "You" : e.name), 1),
						y(t) ? (J(), Y("span", T8, "+" + U(y(t)), 1)) : $("", !0),
						X("span", E8, U(e.score.toFixed(2)) + "%", 1)
					], 10, S8)])), [[a, e.mine]])), 128))], 2),
					c.value.redo ? (J(), Y("div", ex, [X("select", {
						value: I.value,
						"aria-label": "Glass, for testing",
						class: "min-h-11 w-32 max-[359px]:w-24 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-2 text-base font-black",
						onChange: re
					}, [(J(!0), Y(q, null, Eo(K(C6), (e, t) => (J(), Y("option", {
						key: e.name,
						value: t
					}, U(e.name), 9, nx))), 128))], 40, tx), X("button", {
						type: "button",
						class: "flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl border-[3px] border-black bg-greeny font-black whitespace-nowrap shadow-cartoon max-[359px]:text-sm active:translate-y-0.5",
						"data-key": "Space",
						onClick: st
					}, [Z(n8, {
						name: "again",
						class: "size-5"
					}), t[6] ||= Q("Drink another ", -1)])])) : (J(), Y("p", rx, "Next pint in " + U(d.value), 1))
				], 64)) : o.value === "ready" || o.value === "starting" ? (J(), Y(q, { key: 2 }, [
					t[8] ||= X("h2", { class: "pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] uppercase" }, "Split the G", -1),
					X("p", ix, U(c.value?.redo ? "" : `Today's glass: ${F.value.name}. `) + "Get the black line across the middle of the G, in one go. " + U(K(v)?.data ? "The 3 closest share the jackpot at midnight." : "A last mouthful goes down after you stop."), 1),
					c.value?.redo ? (J(), Y("label", ax, [t[7] ||= Q(" Glass (testing) ", -1), X("select", {
						value: I.value,
						disabled: o.value === "starting",
						class: "min-h-11 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-3 text-base font-black text-black",
						onChange: re
					}, [(J(!0), Y(q, null, Eo(K(C6), (e, t) => (J(), Y("option", {
						key: e.name,
						value: t
					}, U(e.name), 9, sx))), 128))], 40, ox)])) : (J(), Y("p", cx, U(c.value?.poured ? `${c.value.poured} drank theirs today. Drink yours to see where they landed.` : "Be the first to drink today."), 1)),
					w.value && !c.value?.redo ? (J(), Y("p", lx, "Last time: " + U(w.value), 1)) : c.value?.champion && !c.value.redo ? (J(), Y("p", ux, " Yesterday's winner: " + U(c.value.champion.name) + ", " + U(c.value.champion.score.toFixed(2)) + "% ", 1)) : $("", !0)
				], 64)) : o.value === "loading" && !s.value ? (J(), Y("p", dx, "Loading…")) : o.value === "waiting" ? (J(), Y("p", fx, "Your glass: " + U(F.value.name) + ". Ready when you are.", 1)) : o.value === "drinking" && (R.value || me.value === "you") ? (J(), Y("p", px, U(fe.value < .3 ? "Out of air…" : "Let go to stop"), 1)) : o.value === "drinking" || o.value === "saving" ? (J(), Y("p", {
					key: 6,
					class: z(me.value === "you" ? "font-bold" : "font-tusker-7600 text-3xl uppercase")
				}, U(he[me.value]), 3)) : $("", !0),
				s.value ? (J(), Y("p", mx, U(s.value), 1)) : $("", !0),
				o.value === "ready" || o.value === "starting" ? (J(), Y("button", {
					key: 8,
					type: "button",
					class: "mt-3 h-16 w-full rounded-2xl border-[3px] border-black flex items-center justify-center gap-2 bg-greeny font-tusker-7600 text-2xl whitespace-nowrap text-black max-[359px]:text-xl shadow-cartoon active:translate-y-0.5 disabled:opacity-60",
					disabled: o.value === "starting" || Ce.value,
					"data-key": "Space",
					onClick: st
				}, [Z(n8, {
					name: "play",
					class: "size-6"
				}), X("span", gx, U(Ce.value ? "Pouring…" : "Grab today's pint"), 1)], 8, hx)) : o.value === "unsaved" ? (J(), Y("button", {
					key: 9,
					type: "button",
					class: "mt-3 w-full rounded-2xl border-[3px] border-black bg-yellowy px-4 py-2.5 text-lg font-black shadow-cartoon active:translate-y-0.5",
					onClick: ht
				}, " Send my gulp again ")) : $("", !0),
				o.value === "unsaved" ? (J(), Y("button", {
					key: 10,
					type: "button",
					class: "mt-1 min-h-11 w-full font-black",
					onClick: gt
				}, "Start over")) : $("", !0)
			], 2)], 2)
		]));
	}
}), yx = { class: "flex items-center gap-2 px-2 pt-[max(0.25rem,env(safe-area-inset-top))] pb-1.5" }, bx = { class: "min-w-0 flex-1 truncate pt-[0.12em] text-center font-tusker-7600 text-xl leading-[1.15] uppercase sm:text-2xl" }, xx = /* @__PURE__ */ wa({
	__name: "GameBar",
	props: { title: {} },
	emits: ["quit"],
	setup(e) {
		return (t, n) => (J(), Y("header", yx, [
			X("a", {
				href: "/games",
				"aria-label": "Quit, back to the games",
				class: "flex min-h-11 shrink-0 items-center gap-1.5 rounded-[0.875rem] border-[3px] border-black bg-white px-3 font-tusker-7600 text-lg whitespace-nowrap uppercase shadow-[2px_2px_0_0_#000] active:translate-y-0.5",
				onClick: n[0] ||= xp((e) => t.$emit("quit"), ["exact", "prevent"])
			}, [...n[1] ||= [X("svg", {
				viewBox: "0 0 24 24",
				class: "size-5",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "3",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [X("path", { d: "m12 19-7-7 7-7M19 12H5" })], -1), X("span", { class: "pt-[0.12em] leading-[1.15]" }, "Quit", -1)]]),
			X("h1", bx, U(e.title), 1),
			n[2] ||= X("span", { class: "w-11 shrink-0" }, null, -1)
		]));
	}
}), Sx = {
	key: 1,
	class: "flex h-svh flex-col"
}, Cx = {
	key: 0,
	class: "m-auto w-full max-w-sm p-4 text-center"
}, wx = {
	role: "alert",
	class: "rounded-2xl border-[3px] border-black bg-bluey p-5 shadow-cartoon"
}, Tx = { class: "font-tusker-7600 text-3xl uppercase" }, Ex = { class: "mt-1 font-bold" }, e5 = /* @__PURE__ */ wa({
	__name: "GameRoot",
	props: {
		page: { type: [Object, Function] },
		pageProps: {},
		title: {},
		check: { type: Function }
	},
	emits: ["quit"],
	setup(e) {
		let t = e, n = /* @__PURE__ */ G("checking"), r = /* @__PURE__ */ G("");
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
			return n.value === "ready" ? (J(), Sl((o = e.page, g(o) ? wo(So, o, !1) || o : o || Co), se(iu({ key: 0 }, e.pageProps)), {
				header: ea(() => [Z(xx, {
					title: e.title,
					onQuit: a[0] ||= (e) => t.$emit("quit")
				}, null, 8, ["title"])]),
				_: 1
			}, 16)) : (J(), Y("div", Sx, [Z(xx, {
				title: e.title,
				onQuit: a[1] ||= (e) => t.$emit("quit")
			}, null, 8, ["title"]), n.value === "failed" ? (J(), Y("div", Cx, [X("div", wx, [
				X("h2", Tx, U(e.title) + " can't start", 1),
				X("p", Ex, U(r.value), 1),
				X("button", {
					type: "button",
					class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
					onClick: i
				}, " Try again ")
			])])) : $("", !0)]));
		};
	}
}), t5 = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:\"\";--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%}}}@layer theme{:root,:host{--color-red-700:oklch(50.5% .213 27.518);--color-emerald-700:oklch(50.8% .118 165.612);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--text-6xl:3.75rem;--text-6xl--line-height:1;--text-7xl:4.5rem;--text-7xl--line-height:1;--text-8xl:6rem;--text-8xl--line-height:1;--font-weight-normal:400;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--radius-sm:.25rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--radius-3xl:1.5rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--color-yellowy:#ffe927;--color-bluey:#70acfe;--color-greeny:#5fd0b4;--color-pinky:#ff9cdd;--color-orangey:#ffa24b;--color-purpley:#c891f3;--color-reddy:#ff6161;--color-gold:#ffc233;--font-tusker-7600:tusker-7600, Impact, sans-serif}}@layer base,components;@layer utilities{.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-x-2{inset-inline:calc(var(--spacing) * 2)}.inset-x-3{inset-inline:calc(var(--spacing) * 3)}.top-0{top:0}.top-1\\/2{top:50%}.top-1\\/3{top:33.3333%}.top-2{top:calc(var(--spacing) * 2)}.top-6{top:calc(var(--spacing) * 6)}.top-20{top:calc(var(--spacing) * 20)}.top-\\[38\\%\\]{top:38%}.top-\\[42\\%\\]{top:42%}.top-full{top:100%}.right-2{right:calc(var(--spacing) * 2)}.right-3{right:calc(var(--spacing) * 3)}.bottom-2{bottom:calc(var(--spacing) * 2)}.bottom-3{bottom:calc(var(--spacing) * 3)}.bottom-10{bottom:calc(var(--spacing) * 10)}.bottom-20{bottom:calc(var(--spacing) * 20)}.bottom-\\[36\\%\\]{bottom:36%}.bottom-full{bottom:100%}.left-2{left:calc(var(--spacing) * 2)}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.col-start-2{grid-column-start:2}.row-start-3{grid-row-start:3}.m-auto{margin:auto}.mx-2{margin-inline:calc(var(--spacing) * 2)}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-4{margin-inline:calc(var(--spacing) * 4)}.mx-auto{margin-inline:auto}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-auto{margin-top:auto}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-14{margin-bottom:calc(var(--spacing) * 14)}.-ml-1{margin-left:calc(var(--spacing) * -1)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.table{display:table}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.size-14{width:calc(var(--spacing) * 14);height:calc(var(--spacing) * 14)}.h-2{height:calc(var(--spacing) * 2)}.h-3{height:calc(var(--spacing) * 3)}.h-9{height:calc(var(--spacing) * 9)}.h-11{height:calc(var(--spacing) * 11)}.h-13{height:calc(var(--spacing) * 13)}.h-14{height:calc(var(--spacing) * 14)}.h-16{height:calc(var(--spacing) * 16)}.h-18{height:calc(var(--spacing) * 18)}.h-20{height:calc(var(--spacing) * 20)}.h-28{height:calc(var(--spacing) * 28)}.h-46{height:calc(var(--spacing) * 46)}.h-52{height:calc(var(--spacing) * 52)}.h-56{height:calc(var(--spacing) * 56)}.h-60{height:calc(var(--spacing) * 60)}.h-\\[88svh\\]{height:88svh}.h-full{height:100%}.h-svh{height:100svh}.max-h-14{max-height:calc(var(--spacing) * 14)}.max-h-28{max-height:calc(var(--spacing) * 28)}.max-h-\\[88svh\\]{max-height:88svh}.max-h-full{max-height:100%}.min-h-0{min-height:0}.min-h-9{min-height:calc(var(--spacing) * 9)}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-12{min-height:calc(var(--spacing) * 12)}.min-h-13{min-height:calc(var(--spacing) * 13)}.min-h-14{min-height:calc(var(--spacing) * 14)}.w-6{width:calc(var(--spacing) * 6)}.w-11{width:calc(var(--spacing) * 11)}.w-14{width:calc(var(--spacing) * 14)}.w-16{width:calc(var(--spacing) * 16)}.w-18{width:calc(var(--spacing) * 18)}.w-20{width:calc(var(--spacing) * 20)}.w-32{width:calc(var(--spacing) * 32)}.w-\\[22\\%\\]{width:22%}.w-fit{width:fit-content}.w-full{width:100%}.max-w-\\[92\\%\\]{max-width:92%}.max-w-md{max-width:var(--container-md)}.max-w-sm{max-width:var(--container-sm)}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-14{min-width:calc(var(--spacing) * 14)}.min-w-40{min-width:calc(var(--spacing) * 40)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.table-fixed{table-layout:fixed}.origin-left{transform-origin:0}.origin-top{transform-origin:top}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-3{--tw-translate-y:calc(var(--spacing) * -3);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-50{--tw-scale-x:50%;--tw-scale-y:50%;--tw-scale-z:50%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-pointer{cursor:pointer}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.auto-cols-fr{grid-auto-columns:minmax(0,1fr)}.grid-flow-col{grid-auto-flow:column}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.flex-col{flex-direction:column}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}:where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\\[0\\.875rem\\]{border-radius:.875rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-3xl{border-top-left-radius:var(--radius-3xl);border-top-right-radius:var(--radius-3xl)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.border-x-4{border-inline-style:var(--tw-border-style);border-inline-width:4px}.border-y-\\[3px\\]{border-block-style:var(--tw-border-style);border-block-width:3px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-t-\\[3px\\]{border-top-style:var(--tw-border-style);border-top-width:3px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.border-\\[\\#8a4f2a\\]\\/25{border-color:oklab(48.9462% .0593914 .0733466/.25)}.border-black{border-color:var(--color-black)}.border-black\\/10{border-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.border-black\\/10{border-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.bg-\\[\\#0d1b46\\]{background-color:#0d1b46}.bg-\\[\\#1f2560\\]{background-color:#1f2560}.bg-\\[\\#2f7d5b\\]{background-color:#2f7d5b}.bg-\\[\\#8a4f2a\\]{background-color:#8a4f2a}.bg-\\[\\#160a3d\\]{background-color:#160a3d}.bg-\\[\\#12082f\\]{background-color:#12082f}.bg-\\[\\#fff1cf\\]{background-color:#fff1cf}.bg-black{background-color:var(--color-black)}.bg-black\\/10{background-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.bg-black\\/10{background-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab, red, red)){.bg-black\\/40{background-color:color-mix(in oklab, var(--color-black) 40%, transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-bluey{background-color:var(--color-bluey)}.bg-gold{background-color:var(--color-gold)}.bg-greeny{background-color:var(--color-greeny)}.bg-orangey{background-color:var(--color-orangey)}.bg-pinky{background-color:var(--color-pinky)}.bg-purpley{background-color:var(--color-purpley)}.bg-reddy{background-color:var(--color-reddy)}.bg-white{background-color:var(--color-white)}.bg-yellowy{background-color:var(--color-yellowy)}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.pt-1{padding-top:var(--spacing)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-\\[0\\.1em\\]{padding-top:.1em}.pt-\\[0\\.12em\\]{padding-top:.12em}.pt-\\[max\\(0\\.25rem\\,env\\(safe-area-inset-top\\)\\)\\]{padding-top:max(.25rem, env(safe-area-inset-top))}.pr-3{padding-right:calc(var(--spacing) * 3)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-\\[calc\\(1rem\\+env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:calc(1rem + env(safe-area-inset-bottom))}.pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.pb-\\[max\\(0\\.75rem\\,env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:max(.75rem, env(safe-area-inset-bottom))}.pl-1{padding-left:var(--spacing)}.pl-3{padding-left:calc(var(--spacing) * 3)}.pl-4{padding-left:calc(var(--spacing) * 4)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-tusker-7600{font-family:var(--font-tusker-7600)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[1\\.7rem\\]{font-size:1.7rem}.text-\\[2rem\\]{font-size:2rem}.text-\\[7rem\\]{font-size:7rem}.text-\\[9rem\\]{font-size:9rem}.text-\\[11px\\]{font-size:11px}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.leading-\\[1\\.1\\]{--tw-leading:1.1;line-height:1.1}.leading-\\[1\\.15\\]{--tw-leading:1.15;line-height:1.15}.leading-\\[1\\.25\\]{--tw-leading:1.25;line-height:1.25}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.whitespace-nowrap{white-space:nowrap}.text-black{color:var(--color-black)}.text-black\\/60{color:#0009}@supports (color:color-mix(in lab, red, red)){.text-black\\/60{color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.text-emerald-700{color:var(--color-emerald-700)}.text-red-700{color:var(--color-red-700)}.text-white{color:var(--color-white)}.text-yellowy{color:var(--color-yellowy)}.uppercase{text-transform:uppercase}.ordinal{--tw-ordinal:ordinal;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline{text-decoration-line:underline}.opacity-0{opacity:0}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[2px_2px_0_0_\\#000\\]{--tw-shadow:2px 2px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-\\[\\#8a4f2a\\]{--tw-ring-color:#8a4f2a}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.will-change-transform{will-change:transform}.select-none{-webkit-user-select:none;user-select:none}.\\[-webkit-tap-highlight-color\\:transparent\\]{-webkit-tap-highlight-color:transparent}.\\[-webkit-text-stroke\\:5px_\\#000\\]{-webkit-text-stroke:5px #000}.\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}.\\[-webkit-text-stroke\\:10px_\\#000\\]{-webkit-text-stroke:10px #000}.\\[-webkit-text-stroke\\:12px_\\#000\\]{-webkit-text-stroke:12px #000}.\\[-webkit-touch-callout\\:none\\]{-webkit-touch-callout:none}.\\[paint-order\\:stroke_fill\\]{paint-order:stroke fill}.ring-inset{--tw-ring-inset:inset}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:-inset-2:after{content:var(--tw-content);inset:calc(var(--spacing) * -2)}.after\\:inset-x-0:after{content:var(--tw-content);inset-inline:0}.after\\:-inset-y-2:after{content:var(--tw-content);inset-block:calc(var(--spacing) * -2)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.active\\:translate-y-0\\.5:active{--tw-translate-y:calc(var(--spacing) * .5);translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-90:active{--tw-scale-x:90%;--tw-scale-y:90%;--tw-scale-z:90%;scale:var(--tw-scale-x) var(--tw-scale-y)}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}@media not all and (width>=359px){.max-\\[359px\\]\\:w-24{width:calc(var(--spacing) * 24)}.max-\\[359px\\]\\:text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.max-\\[359px\\]\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.max-\\[359px\\]\\:text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.max-\\[359px\\]\\:text-\\[1\\.7rem\\]{font-size:1.7rem}.max-\\[359px\\]\\:text-\\[1\\.35rem\\]{font-size:1.35rem}}@media not all and (width>=64rem){.max-lg\\:pointer-events-none{pointer-events:none}.max-lg\\:absolute{position:absolute}.max-lg\\:inset-0{inset:0}.max-lg\\:mt-auto{margin-top:auto}.max-lg\\:min-h-24{min-height:calc(var(--spacing) * 24)}.max-lg\\:rounded-\\[20px\\]{border-radius:20px}.max-lg\\:border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.max-lg\\:border-black{border-color:var(--color-black)}.max-lg\\:bg-black\\/45{background-color:#00000073}@supports (color:color-mix(in lab, red, red)){.max-lg\\:bg-black\\/45{background-color:color-mix(in oklab, var(--color-black) 45%, transparent)}}.max-lg\\:bg-white{background-color:var(--color-white)}.max-lg\\:bg-linear-to-t{--tw-gradient-position:to top}@supports (background-image:linear-gradient(in lab, red, red)){.max-lg\\:bg-linear-to-t{--tw-gradient-position:to top in oklab}}.max-lg\\:bg-linear-to-t{background-image:linear-gradient(var(--tw-gradient-stops))}.max-lg\\:from-black\\/80{--tw-gradient-from:#000c}@supports (color:color-mix(in lab, red, red)){.max-lg\\:from-black\\/80{--tw-gradient-from:color-mix(in oklab, var(--color-black) 80%, transparent)}}.max-lg\\:from-black\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.max-lg\\:to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.max-lg\\:p-2\\.5{padding:calc(var(--spacing) * 2.5)}.max-lg\\:p-3{padding:calc(var(--spacing) * 3)}.max-lg\\:pt-10{padding-top:calc(var(--spacing) * 10)}.max-lg\\:text-white{color:var(--color-white)}.max-lg\\:opacity-0{opacity:0}.max-lg\\:shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.max-lg\\:\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}}@media (width>=40rem){.sm\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}}@media (width>=64rem){.lg\\:relative{position:relative}.lg\\:static{position:static}.lg\\:bottom-3{bottom:calc(var(--spacing) * 3)}.lg\\:bottom-10{bottom:calc(var(--spacing) * 10)}.lg\\:col-start-1{grid-column-start:1}.lg\\:col-start-2{grid-column-start:2}.lg\\:row-span-full{grid-row:1/-1}.lg\\:row-start-1{grid-row-start:1}.lg\\:row-start-2{grid-row-start:2}.lg\\:row-start-4{grid-row-start:4}.lg\\:mt-8{margin-top:calc(var(--spacing) * 8)}.lg\\:mt-10{margin-top:calc(var(--spacing) * 10)}.lg\\:mb-2{margin-bottom:calc(var(--spacing) * 2)}.lg\\:block{display:block}.lg\\:grid{display:grid}.lg\\:hidden{display:none}.lg\\:h-52{height:calc(var(--spacing) * 52)}.lg\\:h-72{height:calc(var(--spacing) * 72)}.lg\\:h-\\[80svh\\]{height:80svh}.lg\\:min-h-0{min-height:0}.lg\\:grid-cols-\\[minmax\\(0\\,1fr\\)_26rem\\]{grid-template-columns:minmax(0,1fr) 26rem}.lg\\:grid-rows-\\[auto_auto_minmax\\(0\\,1fr\\)_auto\\]{grid-template-rows:auto auto minmax(0,1fr) auto}.lg\\:flex-row{flex-direction:row}.lg\\:items-center{align-items:center}.lg\\:justify-center{justify-content:center}.lg\\:rounded-b-3xl{border-bottom-right-radius:var(--radius-3xl);border-bottom-left-radius:var(--radius-3xl)}.lg\\:border-y-0{border-block-style:var(--tw-border-style);border-block-width:0}.lg\\:border-t-0{border-top-style:var(--tw-border-style);border-top-width:0}.lg\\:border-r-\\[3px\\]{border-right-style:var(--tw-border-style);border-right-width:3px}.lg\\:border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.lg\\:border-black{border-color:var(--color-black)}.lg\\:bg-white{background-color:var(--color-white)}.lg\\:px-4{padding-inline:calc(var(--spacing) * 4)}.lg\\:pb-2{padding-bottom:calc(var(--spacing) * 2)}.lg\\:pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.lg\\:text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.lg\\:text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}.lg\\:text-black\\/60{color:#0009}@supports (color:color-mix(in lab, red, red)){.lg\\:text-black\\/60{color:color-mix(in oklab, var(--color-black) 60%, transparent)}}}.\\[\\&_button\\]\\:cursor-pointer button{cursor:pointer}@media not all and (width>=64rem){.max-lg\\:\\[\\&_h1\\]\\:text-white h1{color:var(--color-white)}}.\\[\\&\\>\\.h-11\\]\\:hidden>.h-11{display:none}@media (height<=600px){.\\[\\@media\\(max-height\\:600px\\)\\]\\:hidden{display:none}}@media not all and (width>=64rem){@media (height<=640px){.max-lg\\:\\[\\@media\\(max-height\\:640px\\)\\]\\:mt-4{margin-top:calc(var(--spacing) * 4)}.max-lg\\:\\[\\@media\\(max-height\\:640px\\)\\]\\:text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}}@media (height<=760px){.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:flex{display:flex}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:items-center{align-items:center}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:justify-center{justify-content:center}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:gap-2{gap:calc(var(--spacing) * 2)}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}}@media (height<=860px){.max-lg\\:\\[\\@media\\(max-height\\:860px\\)\\]\\:hidden{display:none}}}@media (height>=700px){.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-39{height:calc(var(--spacing) * 39)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-72{height:calc(var(--spacing) * 72)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:max-h-29{max-height:calc(var(--spacing) * 29)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:max-h-39{max-height:calc(var(--spacing) * 39)}}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-pan-x{syntax:\"*\";inherits:false}@property --tw-pan-y{syntax:\"*\";inherits:false}@property --tw-pinch-zoom{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-content{syntax:\"*\";inherits:false;initial-value:\"\"}@property --tw-gradient-position{syntax:\"*\";inherits:false}@property --tw-gradient-from{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:\"*\";inherits:false}@property --tw-gradient-via-stops{syntax:\"*\";inherits:false}@property --tw-gradient-from-position{syntax:\"<length-percentage>\";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:\"<length-percentage>\";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:\"<length-percentage>\";inherits:false;initial-value:100%}", n5 = {
	"split-the-g": vx,
	"nullo-crash": l6,
	"blow-the-shack": d0,
	"shack-street": by,
	plinko: iv
}, r5 = "https://res.cloudinary.com/dhymmbgc8/image/upload/nullos/site/images/cards/2022/brand.webp";
function i5(e) {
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
var a5 = "nullos.games.muted";
function o5(e, t, { title: n, feel: r, quit: i, sound: a }) {
	let o = document.createElement("style");
	o.textContent = t5, document.head.append(o), localStorage.setItem(a5, a.on ? "0" : "1");
	let s = i5("club"), c = {
		api: i5(t),
		onFeel: r,
		...t === "nullo-crash" && { brand: r5 }
	}, l = wp(() => Eu(e5, {
		page: n5[t],
		pageProps: c,
		title: n,
		check: () => s.state(),
		onQuit: i
	}));
	return l.provide(om, am(s)), l.mount(e), () => {
		l.unmount(), o.remove(), a.on = localStorage.getItem(a5) !== "1";
	};
}
export { o5 as mount };
