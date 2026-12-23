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
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), E = 1e4, ee = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > E && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, te = /-\w/g, D = /* @__PURE__ */ ee((e) => e.replace(te, (e) => e.slice(1).toUpperCase())), O = /\B([A-Z])/g, k = /* @__PURE__ */ ee((e) => e.replace(O, "-$1").toLowerCase()), A = /* @__PURE__ */ ee((e) => e.charAt(0).toUpperCase() + e.slice(1)), ne = /* @__PURE__ */ ee((e) => e ? `on${A(e)}` : ""), j = (e, t) => !Object.is(e, t), M = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, re = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ie = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ae = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, oe, se = () => oe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ce(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? ue(r) : ce(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var le = /;(?![^(]*\))/g, N = /:([^]+)/, P = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ue(e) {
	let t = {};
	return e.replace(P, (e) => e.startsWith("/*") ? "" : e).split(le).forEach((e) => {
		if (e) {
			let n = e.split(N);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function F(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = F(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function de(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !g(t) && (e.class = F(t)), n && (e.style = ce(n)), e;
}
var I = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", fe = /* @__PURE__ */ e(I);
I + "";
function pe(e) {
	return !!e || e === "";
}
function me(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = ge(e[i], t[i], n);
	return r;
}
function L(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && ge(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function he(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? L(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !ge(e[r], t[r], n)) return !1;
	}
	return _e(e) === _e(t);
}
function R(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function ge(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? R(e, t, n, me) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : R(e, t, n, he) : String(e) === String(t))));
}
function _e(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var ve = (e) => !!(e && e.__v_isRef === !0), z = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ve(e) ? z(e.value) : JSON.stringify(e, ye, 2) : String(e), ye = (e, t) => ve(t) ? ye(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[be(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => be(e)) } : _(t) ? be(t) : v(t) && !d(t) && !C(t) ? String(t) : t, be = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, xe, B = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && xe && (xe.active ? (this.parent = xe, this.index = (xe.scopes || (xe.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = xe;
			try {
				return xe = this, e();
			} finally {
				xe = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = xe, xe = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (xe === this) xe = this.prevScope;
			else {
				let e = xe;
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
function V() {
	return xe;
}
function Se(e, t = !1) {
	xe && (xe.active ? xe.cleanups.push(e) : e());
}
var Ce, we = /* @__PURE__ */ new WeakSet(), Te = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xe && (xe.active ? xe.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, we.has(this) && (we.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || nt(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, ht(this), at(this);
		let e = Ce, t = dt;
		Ce = this, dt = !0;
		try {
			return this.fn();
		} finally {
			ot(this), Ce = e, dt = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) lt(e);
			this.deps = this.depsTail = void 0, ht(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? we.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		st(this) && this.run();
	}
	get dirty() {
		return st(this);
	}
}, Ee = 0, et, tt;
function nt(e, t = !1) {
	e.flags |= 8, t ? (e.next = tt, tt = e) : (e.next = et, et = e);
}
function rt() {
	Ee++;
}
function it() {
	if (--Ee > 0) return;
	if (tt) {
		let e = tt;
		for (tt = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; et;) {
		let t = et;
		for (et = void 0; t;) {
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
function at(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ot(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), lt(r), ut(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function st(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ct(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ct(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === gt) || (e.globalVersion = gt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !st(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Ce, r = dt;
	Ce = e, dt = !0;
	try {
		at(e);
		let n = e.fn(e._value);
		(t.version === 0 || j(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Ce = n, dt = r, ot(e), e.flags &= -3;
	}
}
function lt(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) lt(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function ut(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var dt = !0, ft = [];
function pt() {
	ft.push(dt), dt = !1;
}
function mt() {
	let e = ft.pop();
	dt = e === void 0 || e;
}
function ht(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Ce;
		Ce = void 0;
		try {
			t();
		} finally {
			Ce = e;
		}
	}
}
var gt = 0, _t = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, vt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Ce || !dt || Ce === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Ce) t = this.activeLink = new _t(Ce, this), Ce.deps ? (t.prevDep = Ce.depsTail, Ce.depsTail.nextDep = t, Ce.depsTail = t) : Ce.deps = Ce.depsTail = t, yt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Ce.depsTail, t.nextDep = void 0, Ce.depsTail.nextDep = t, Ce.depsTail = t, Ce.deps === t && (Ce.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, gt++, this.notify(e);
	}
	notify(e) {
		rt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			it();
		}
	}
};
function yt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) yt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var bt = /* @__PURE__ */ new WeakMap(), xt = /* @__PURE__ */ Symbol(""), St = /* @__PURE__ */ Symbol(""), Ct = /* @__PURE__ */ Symbol("");
function wt(e, t, n) {
	if (dt && Ce) {
		let t = bt.get(e);
		t || bt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new vt()), r.map = t, r.key = n), r.track();
	}
}
function Tt(e, t, n, r, i, a) {
	let o = bt.get(e);
	if (!o) {
		gt++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (rt(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Ct || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Ct)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(xt)), f(e) && s(o.get(St)));
				break;
			case "delete":
				i || (s(o.get(xt)), f(e) && s(o.get(St)));
				break;
			case "set": f(e) && s(o.get(xt));
		}
	}
	it();
}
function Et(e) {
	let t = /* @__PURE__ */ hr(e);
	return t === e || (wt(t, "iterate", Ct), /* @__PURE__ */ pr(e)) ? t : /* @__PURE__ */ fr(e) ? /* @__PURE__ */ dr(e) ? t.map((e) => _r(gr(e))) : t.map(_r) : t.map(gr);
}
function en(e) {
	return wt(e = /* @__PURE__ */ hr(e), "iterate", Ct), e;
}
var tn = (e) => _r(gr(e));
function nn(e) {
	return /* @__PURE__ */ fr(e) ? /* @__PURE__ */ dr(e) ? tn : _r : gr;
}
var rn = {
	__proto__: null,
	[Symbol.iterator]() {
		return an(this, Symbol.iterator, nn(this));
	},
	concat(...e) {
		return Et(this).concat(...e.map((e) => d(e) ? Et(e) : e));
	},
	entries() {
		let e = nn(this);
		return an(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return cn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return cn(this, "filter", e, t, (e) => e.map(nn(this)), arguments);
	},
	find(e, t) {
		return cn(this, "find", e, t, (e) => nn(this)(e), arguments);
	},
	findIndex(e, t) {
		return cn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return cn(this, "findLast", e, t, (e) => nn(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return cn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return cn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return un(this, "includes", e);
	},
	indexOf(...e) {
		return un(this, "indexOf", e);
	},
	join(e) {
		return Et(this).join(e);
	},
	lastIndexOf(...e) {
		return un(this, "lastIndexOf", e);
	},
	map(e, t) {
		return cn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return dn(this, "pop");
	},
	push(...e) {
		return dn(this, "push", e);
	},
	reduce(e, ...t) {
		return ln(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ln(this, "reduceRight", e, t);
	},
	shift() {
		return dn(this, "shift");
	},
	some(e, t) {
		return cn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return dn(this, "splice", e);
	},
	toReversed() {
		return Et(this).toReversed();
	},
	toSorted(e) {
		return Et(this).toSorted(e);
	},
	toSpliced(...e) {
		return Et(this).toSpliced(...e);
	},
	unshift(...e) {
		return dn(this, "unshift", e);
	},
	values() {
		return an(this, "values", nn(this));
	}
};
function an(e, t, n) {
	let r = en(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ pr(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => on(a.next(), n), i !== sn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => on(a._next(), n);
	}
	return a;
}
function on(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var sn = Array.prototype;
function cn(e, t, n, r, i, a) {
	let o = en(e), s = o !== e && !/* @__PURE__ */ pr(e), c = o[t];
	if (c !== sn[t]) {
		let t = c.apply(e, a);
		return s ? gr(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = nn(e);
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
function ln(e, t, n, r) {
	let i = en(e), a = i !== e && !/* @__PURE__ */ pr(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = nn(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? nn(e)(c) : c;
}
function un(e, t, n) {
	let r = /* @__PURE__ */ hr(e);
	wt(r, "iterate", Ct);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ mr(n[0]) ? (n[0] = /* @__PURE__ */ hr(n[0]), r[t](...n)) : i;
}
function dn(e, t, n = []) {
	pt(), rt();
	let r = (/* @__PURE__ */ hr(e))[t].apply(e, n);
	return it(), mt(), r;
}
var fn = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), pn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function mn(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ hr(this);
	return wt(t, "has", e), t.hasOwnProperty(e);
}
var hn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? or : ar : i ? ir : rr).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = rn[t])) return e;
			if (t === "hasOwnProperty") return mn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ vr(e) ? e : n);
		if ((_(t) ? pn.has(t) : fn(t)) || (r || wt(e, "get", t), i)) return o;
		if (/* @__PURE__ */ vr(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ lr(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ lr(o) : /* @__PURE__ */ cr(o) : o;
	}
}, gn = class extends hn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ fr(i);
			if (!/* @__PURE__ */ pr(n) && !/* @__PURE__ */ fr(n) && (i = /* @__PURE__ */ hr(i), n = /* @__PURE__ */ hr(n)), !a && /* @__PURE__ */ vr(i) && !/* @__PURE__ */ vr(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ vr(e) ? e : r);
		return e === /* @__PURE__ */ hr(r) && s && (o ? j(n, i) && Tt(e, "set", t, n, i) : Tt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Tt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && pn.has(t) || wt(e, "has", t), n;
	}
	ownKeys(e) {
		return wt(e, "iterate", d(e) ? "length" : xt), Reflect.ownKeys(e);
	}
}, _n = class extends hn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, vn = /* @__PURE__ */ new gn(), yn = /* @__PURE__ */ new _n(), bn = /* @__PURE__ */ new gn(!0), xn = (e) => e, Sn = (e) => Reflect.getPrototypeOf(e);
function Cn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ hr(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? xn : t ? _r : gr;
		return !t && wt(a, "iterate", l ? St : xt), s(Object.create(u), { next() {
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
function wn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Tn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ hr(r), a = /* @__PURE__ */ hr(n);
			e || (j(n, a) && wt(i, "get", n), wt(i, "get", a));
			let { has: o } = Sn(i), s = t ? xn : e ? _r : gr;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && wt(/* @__PURE__ */ hr(t), "iterate", xt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ hr(n), i = /* @__PURE__ */ hr(t);
			return e || (j(t, i) && wt(r, "has", t), wt(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ hr(a), s = t ? xn : e ? _r : gr;
			return !e && wt(o, "iterate", xt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: wn("add"),
		set: wn("set"),
		delete: wn("delete"),
		clear: wn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ hr(this), r = Sn(n), i = /* @__PURE__ */ hr(e), a = !t && !/* @__PURE__ */ pr(e) && !/* @__PURE__ */ fr(e) ? i : e;
			return r.has.call(n, a) || j(e, a) && r.has.call(n, e) || j(i, a) && r.has.call(n, i) || (n.add(a), Tt(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ pr(n) || /* @__PURE__ */ fr(n) || (n = /* @__PURE__ */ hr(n));
			let r = /* @__PURE__ */ hr(this), { has: i, get: a } = Sn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ hr(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? j(n, s) && Tt(r, "set", e, n, s) : Tt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ hr(this), { has: n, get: r } = Sn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ hr(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Tt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ hr(this), t = e.size !== 0, n = e.clear();
			return t && Tt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Cn(r, e, t);
	}), n;
}
function En(e, t) {
	let n = Tn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var er = { get: /* @__PURE__ */ En(!1, !1) }, tr = { get: /* @__PURE__ */ En(!1, !0) }, nr = { get: /* @__PURE__ */ En(!0, !1) }, rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), ar = /* @__PURE__ */ new WeakMap(), or = /* @__PURE__ */ new WeakMap();
function sr(e) {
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
function cr(e) {
	return /* @__PURE__ */ fr(e) ? e : ur(e, !1, vn, er, rr);
}
// @__NO_SIDE_EFFECTS__
function lr(e) {
	return ur(e, !0, yn, nr, ar);
}
function ur(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = sr(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
	return /* @__PURE__ */ fr(e) ? /* @__PURE__ */ dr(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function fr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function pr(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function mr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function hr(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ hr(t) : e;
}
var gr = (e) => v(e) ? /* @__PURE__ */ cr(e) : e, _r = (e) => v(e) ? /* @__PURE__ */ lr(e) : e;
// @__NO_SIDE_EFFECTS__
function vr(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function H(e) {
	return yr(e, !1);
}
function yr(e, t) {
	return /* @__PURE__ */ vr(e) ? e : new br(e, t);
}
var br = class {
	constructor(e, t) {
		this.dep = new vt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ hr(e), this._value = t ? e : gr(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ pr(e) || /* @__PURE__ */ fr(e);
		e = n ? e : /* @__PURE__ */ hr(e), j(e, t) && (this._rawValue = e, this._value = n ? e : gr(e), this.dep.trigger());
	}
};
function U(e) {
	return /* @__PURE__ */ vr(e) ? e.value : e;
}
var xr = {
	get: (e, t, n) => t === "__v_raw" ? e : U(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ vr(i) && !/* @__PURE__ */ vr(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Sr(e) {
	return /* @__PURE__ */ dr(e) ? e : new Proxy(e, xr);
}
var Cr = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new vt(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
}, wr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new vt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = gt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Ce !== this) return nt(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ct(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Tr(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new wr(r, i, n);
}
var Er = {}, ei = /* @__PURE__ */ new WeakMap(), ti = void 0;
function ni(e, t = !1, n = ti) {
	if (n) {
		let t = ei.get(n);
		t || ei.set(n, t = []), t.push(e);
	}
}
function ri(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ pr(e) || o === !1 || o === 0 ? ii(e, 1) : ii(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ vr(e) ? (_ = () => e.value, b = /* @__PURE__ */ pr(e)) : /* @__PURE__ */ dr(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ dr(e) || /* @__PURE__ */ pr(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ vr(e)) return e.value;
		if (/* @__PURE__ */ dr(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			pt();
			try {
				v();
			} finally {
				mt();
			}
		}
		let t = ti;
		ti = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			ti = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => ii(e(), x ? t + 1 : t);
	}
	let S = V(), C = () => {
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
	let T = x ? Array(e.length).fill(Er) : Er, E = (e) => {
		if (!w && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => j(e, T[t])) : j(t, T))) {
					let e = ti;
					pt();
					try {
						v && v(), ti = g;
						let e = [
							t,
							T === Er ? void 0 : x && T[0] === Er ? [] : T,
							y
						];
						T = t, f ? f(n, 3, e) : n(...e);
					} finally {
						ti = e, mt();
					}
				}
			} else g.run();
		}
	};
	return u && u(E), g = new Te(_), g.scheduler = l ? () => l(E, !1) : E, y = (e) => ni(e, !1, g), v = g.onStop = () => {
		let e = ei.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			ei.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? E(!0) : T = g.run() : l ? l(E.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function ii(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ vr(e)) ii(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ dr(e) && !/* @__PURE__ */ fr(e) && !/* @__PURE__ */ pr(e)) {
			let r = /* @__PURE__ */ hr(e);
			wt(r, "iterate", Ct);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				ii(/* @__PURE__ */ vr(i) ? i : gr(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) ii(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		ii(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) ii(e[r], t, n);
		let r = /* @__PURE__ */ hr(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && ii(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function ai(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		si(e, t, n);
	}
}
function oi(e, t, n, r) {
	if (h(e)) {
		let i = ai(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			si(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(oi(e[a], t, n, r));
		return i;
	}
}
function si(e, n, r, i = !0, a = !1) {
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
			pt(), ai(s, null, 10, [
				e,
				i,
				o
			]), mt();
			return;
		}
	}
	ci(e, r, o, i, c);
}
function ci(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var li = [], ui = -1, di = [], fi = null, pi = 0, mi = /* @__PURE__ */ Promise.resolve(), hi = null;
function gi(e) {
	let t = hi || mi;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function _i(e) {
	let t = ui + 1, n = li.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = li[r], a = Ti(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function vi(e) {
	if (!(e.flags & 1)) {
		let t = Ti(e), n = li[li.length - 1];
		!n || !(e.flags & 2) && t >= Ti(n) ? li.push(e) : li.splice(_i(t), 0, e), e.flags |= 1, yi();
	}
}
function yi() {
	hi ||= mi.then(Ei);
}
function bi(e) {
	if (!d(e)) fi && e.id === -1 ? fi.splice(pi + 1, 0, e) : e.flags & 1 || (di.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) di.push(e[t]);
	yi();
}
function xi(e, t, n, r = ui + 1) {
	for (; r < li.length; r++) {
		let n = li[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			li.splice(r, 1), r = e ? r - 1 : ui, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Si(e, t, n = 0) {
	if (di.length) {
		let e = di, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < di.length; i++) {
				let a = di[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? di[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Ti(e) - Ti(t));
		if (di.length = r, fi) {
			for (let e = 0; e < i.length; e++) fi.push(i[e]);
			return;
		}
		for (fi = i, pi = 0; pi < fi.length; pi++) {
			let e = fi[pi];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		fi = null, pi = 0;
	}
}
var Ci = !1;
function wi(e, t) {
	if (Ci) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(di);
	e(), Ci = !0;
	try {
		xi(void 0, t), Si(void 0, n, t);
	} finally {
		Ci = !1;
	}
}
var Ti = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Ei(e) {
	try {
		for (ui = 0; ui < li.length; ui++) {
			let e = li[ui];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), ai(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; ui < li.length; ui++) {
			let e = li[ui];
			e && (e.flags &= -2);
		}
		ui = -1, li.length = 0, Si(e), hi = null, (li.length || di.length) && Ei(e);
	}
}
var ea = null, ta = null;
function na(e) {
	let t = ea;
	return ea = e, ta = e && e.type.__scopeId || null, t;
}
function ra(e, t = ea, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Cl(-1);
		let i = na(t), a = yl.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = yl.length; e > a; e--) xl();
			na(i), r._d && Cl(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function ia(e, n) {
	if (ea === null) return e;
	let r = Eu(ea), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let a = n[e], o = a[0], s = a[1], c = a[2], l = a[3] === void 0 ? t : a[3];
		o && (h(o) && (o = {
			mounted: o,
			updated: o
		}), o.deep && ii(s), i.push({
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
function aa(e, t, n, r) {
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
		u && (pt(), oi(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), mt());
	}
}
function oa(e, t) {
	if (fu) {
		let n = fu.provides, r = fu.parent && fu.parent.provides;
		r === n && (n = fu.provides = Object.create(r)), n[e] = t;
	}
}
function sa(e, t, n = !1) {
	let r = pu();
	if (r || Es) {
		let i = Es ? Es._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var ca = /* @__PURE__ */ Symbol.for("v-scx"), la = () => sa(ca);
function ua(e, t, n) {
	return da(e, t, n);
}
function da(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (yu) {
		if (c === "sync") {
			let e = la();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = fu, m;
	if (p && V() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new B());
			e.run(() => Se(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => oi(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, al(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : vi(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = ri(e, n, u);
	return yu && (f ? f.push(g) : d && g()), g;
}
function fa(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? pa(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = gu(this), s = da(i, a.bind(r), n);
	return o(), s;
}
function pa(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var ma = /* @__PURE__ */ Symbol("_vte"), ha = (e) => e.__isTeleport, ga = /* @__PURE__ */ Symbol("_leaveCb"), _a = /* @__PURE__ */ Symbol("_enterCb");
function va() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return go(() => {
		e.isMounted = !0;
	}), yo(() => {
		e.isUnmounting = !0;
	}), e;
}
var ya = [Function, Array], ba = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: ya,
	onEnter: ya,
	onAfterEnter: ya,
	onEnterCancelled: ya,
	onBeforeLeave: ya,
	onLeave: ya,
	onAfterLeave: ya,
	onLeaveCancelled: ya,
	onBeforeAppear: ya,
	onAppear: ya,
	onAfterAppear: ya,
	onAppearCancelled: ya
};
function xa(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== _l) {
			t = n;
			break;
		}
	}
	return t;
}
function Sa(e, t, n, r) {
	let { appear: i, mode: a, persisted: o = !1, onBeforeEnter: s, onEnter: c, onAfterEnter: l, onEnterCancelled: u, onBeforeLeave: f, onLeave: p, onAfterLeave: m, onLeaveCancelled: h, onBeforeAppear: g, onAppear: _, onAfterAppear: v, onAppearCancelled: y } = t, b = String(e.key), x = function(e, t) {
		let { leavingVNodes: n } = e, r = n.get(t.type);
		return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
	}(n, e), S = (e, t) => {
		e && oi(e, r, 9, t);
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
			t[ga] && t[ga](!0);
			let a = x[b];
			if (a && eu(e, a)) {
				let e = a.el[ga];
				if (!e) {
					let t = Ea(a);
					e = t && t.el[ga];
				}
				e && e();
			}
			S(r, [t]);
		},
		enter(e) {
			if (e[ga]) {
				w.delayedLeave && w.delayedLeave();
				return;
			}
			let t = c, r = l, a = u;
			if (!n.isMounted) {
				if (i) t = _ || c, r = v || l, a = y || u;
				else return;
			}
			let o = !1;
			e[_a] = (t) => {
				o || (o = !0, S(t ? a : r, [e]), w.delayedLeave && w.delayedLeave(), e[_a] = void 0);
			};
			let s = e[_a].bind(null, !1);
			t ? C(t, [e, s]) : s();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[_a] && t[_a](!0), n.isUnmounting) return r();
			S(f, [t]);
			let a = !1;
			t[ga] = (n) => {
				a || (a = !0, r(), S(n ? h : m, [t]), t[ga] = void 0, x[i] === e && delete x[i]);
			};
			let o = t[ga].bind(null, !1);
			x[i] = e, p ? C(p, [t, o]) : o();
		},
		clone(e) {
			let i = Sa(e, t, n, r);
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
function Ca(e) {
	if (!so(e)) return ha(e.type) && e.children ? xa(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function wa(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		wa(ha(n.type) && Ca(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && wa(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === W && d(e.children)) {
		let n = sc(e.children, !1);
		n && wa(n, t);
	}
}
function Ta(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === W ? (o.patchFlag & 128 && i++, r = r.concat(Ta(o.children, t, s))) : (t || o.type !== _l) && r.push(s == null ? o : ru(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
function Ea(e) {
	if (e.component) return Ea(e.component.subTree);
	if (e.type === W) {
		let t = d(e.children) && sc(e.children, !1);
		return t ? Ea(t) : void 0;
	}
	if (e.type !== _l) return e;
}
// @__NO_SIDE_EFFECTS__
function eo(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function to(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function no(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ro = /* @__PURE__ */ new WeakMap();
function io(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => io(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (oo(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && io(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Eu(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ hr(v), b = v === t ? i : (e) => !no(_, e) && u(y, e), x = (e, t) => !(t && no(_, t));
	if (m != null && m !== p) {
		if (ao(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ vr(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) ai(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ vr(p);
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
					i(), ro.delete(e);
				};
				t.id = -1, ro.set(e, t), al(t, r);
			} else ao(e), i();
		}
	}
}
function ao(e) {
	let t = ro.get(e);
	t && (t.flags |= 8, ro.delete(e));
}
se().requestIdleCallback, se().cancelIdleCallback;
var oo = (e) => !!e.type.__asyncLoader, so = (e) => e.type.__isKeepAlive;
function co(e, t) {
	uo(e, "a", t);
}
function lo(e, t) {
	uo(e, "da", t);
}
function uo(e, t, n = fu) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (po(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) so(e.parent.vnode) && fo(r, t, n, e), e = e.parent;
	}
}
function fo(e, t, n, r) {
	let i = po(t, e, r, !0), a = po("um", () => c(r[t], i), n);
	a.flags = 16;
}
function po(e, t, n = fu, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			pt();
			let i = gu(n), a = oi(t, n, e, r);
			return i(), mt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var mo = (e) => (t, n = fu) => {
	yu && e !== "sp" || po(e, (...e) => t(...e), n);
}, ho = mo("bm"), go = mo("m"), _o = mo("bu"), vo = mo("u"), yo = mo("bum"), bo = mo("um"), xo = mo("sp"), So = mo("rtg"), Co = mo("rtc");
function wo(e, t = fu) {
	po("ec", e, t);
}
var To = "components", Eo = /* @__PURE__ */ Symbol.for("v-ndc");
function es(e, t, n = !0, r = !1) {
	let i = ea || fu;
	if (i) {
		let n = i.type;
		if (e === To) {
			let e = ed(n, !1);
			if (e && (e === t || e === D(t) || e === A(D(t)))) return n;
		}
		let a = ts(i[e] || n[e], t) || ts(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function ts(e, t) {
	return e && (e[t] || e[D(t)] || e[A(D(t))]);
}
function ns(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ dr(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ pr(e), s = /* @__PURE__ */ fr(e), e = en(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? _r(gr(e[n])) : gr(e[n]) : e[n], n, void 0, a && a[n]);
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
function rs(e, t, n, r, i, a) {
	if (n ??= {}, ea.ce || ea.parent && oo(ea.parent) && ea.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), G(), Tl(W, null, [J("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = yl.length, l;
	G();
	try {
		let i = o && is(o(n)), s = n.key || a || i && i.key;
		l = Tl(W, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = yl.length; e > c; e--) xl();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function is(e) {
	return e.some((e) => !El(e) || !(e.type === _l || e.type === W && !is(e.children))) ? e : null;
}
var as = (e) => e ? vu(e) ? Eu(e) : as(e.parent) : null, os = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => as(e.parent),
	$root: (e) => as(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => hs(e),
	$forceUpdate: (e) => e.f ||= () => {
		vi(e.update);
	},
	$nextTick: (e) => e.n ||= gi.bind(e.proxy),
	$watch: (e) => fa.bind(e)
}), ss = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), cs = {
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
			else if (ss(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else us && (s[n] = 0);
		}
		let d = os[n], f, p;
		if (d) return n === "$attrs" && wt(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return ss(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || ss(n, c) || u(o, c) || u(i, c) || u(os, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function ls(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var us = !0;
function ds(e) {
	let t = hs(e), n = e.proxy, i = e.ctx;
	us = !1, t.beforeCreate && ps(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: ee, errorCaptured: te, serverPrefetch: D, expose: O, inheritAttrs: k, components: A, directives: ne, filters: j } = t;
	if (u && fs(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ cr(t));
	}
	if (us = !0, o) for (let e in o) {
		let t = o[e], a = td({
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
	if (c) for (let e in c) ms(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			oa(t, e[t]);
		});
	}
	f && ps(f, e, "c");
	function M(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (M(ho, p), M(go, m), M(_o, g), M(vo, _), M(co, y), M(lo, b), M(wo, te), M(Co, E), M(So, ee), M(yo, S), M(bo, w), M(xo, D), d(O)) {
		if (O.length) {
			let t = e.exposed ||= {};
			O.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === r && (e.render = T), k != null && (e.inheritAttrs = k), A && (e.components = A), ne && (e.directives = ne), D && to(e);
}
function fs(e, t, n = r) {
	d(e) && (e = ys(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? sa(r.from || n, r.default, !0) : sa(r.from || n) : sa(r), /* @__PURE__ */ vr(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ps(e, t, n) {
	oi(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ms(e, t, n, r) {
	let i = r.includes(".") ? pa(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && ua(i, n);
	} else if (h(e)) ua(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => ms(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && ua(i, r, e);
		}
	}
}
function hs(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => gs(c, e, o, !0)), gs(c, t, o)), v(t) && a.set(t, c), c;
}
function gs(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && gs(e, a, n, !0), i && i.forEach((t) => gs(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = _s[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var _s = {
	data: vs,
	props: Ss,
	emits: Ss,
	methods: xs,
	computed: xs,
	beforeCreate: bs,
	created: bs,
	beforeMount: bs,
	mounted: bs,
	beforeUpdate: bs,
	updated: bs,
	beforeDestroy: bs,
	beforeUnmount: bs,
	destroyed: bs,
	unmounted: bs,
	activated: bs,
	deactivated: bs,
	errorCaptured: bs,
	serverPrefetch: bs,
	components: xs,
	directives: xs,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = bs(e[r], t[r]);
		return n;
	},
	provide: vs,
	inject: function(e, t) {
		return xs(ys(e), ys(t));
	}
};
function vs(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function ys(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function bs(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function xs(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ss(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), ls(e), ls(t ?? {})) : t;
}
function Cs() {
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
var ws = 0;
function Ts(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Cs(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: ws++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: rd,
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
					let u = l._ceVNode || J(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Eu(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (oi(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Es;
				Es = l;
				try {
					return e();
				} finally {
					Es = t;
				}
			}
		};
		return l;
	};
}
var Es = null;
function ec(e, n, r = t) {
	let i = pu(), a = D(n), o = k(n), s = tc(e, a), c = function(e) {
		return new Cr(e);
	}((s, c) => {
		let l, u = t, d;
		return function(e, t) {
			return da(e, null, { flush: "sync" });
		}(() => {
			let t = e[a];
			j(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!j(s, l) && !(u !== t && j(e, u))) return;
				let f = i.vnode.props, p = !!(f && (n in f || a in f || o in f) && (`onUpdate:${n}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${n}`, s), j(e, u) && (j(e, s) && !j(s, d) || p && u !== t && !j(s, l)) && c(), u = e, d = s;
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
var tc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${D(t)}Modifiers`] || e[`${k(t)}Modifiers`];
function nc(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && tc(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(ie)));
	let c, l = i[c = ne(n)] || i[c = ne(D(n))];
	!l && o && (l = i[c = ne(k(n))]), l && oi(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, oi(u, e, 6, a);
	}
}
var rc = /* @__PURE__ */ new WeakMap();
function ic(e, t, n = !1) {
	let r = n ? rc : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = ic(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function ac(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, k(t)) || u(e, t));
}
function oc(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = na(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = iu(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = iu(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : cc(c);
		}
	} catch (t) {
		yl.length = 0, si(t, e, 1), v = J(_l);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = lc(y, a)), b = ru(b, y, !1, !0));
	}
	return n.dirs && (b = ru(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && wa(ha(b.type) && Ca(b) || b, n.transition), v = b, na(_), v;
}
function sc(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (El(r)) {
			if (r.type !== _l || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var cc = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, lc = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function uc(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? dc(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (fc(o, r, n) && !ac(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || dc(r, o, l) : !!o;
	return !1;
}
function dc(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || fc(t, e, a) && !ac(n, a)) return !0;
	}
	return !1;
}
function fc(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !ge(r, i) : r !== i;
}
function pc({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var mc = {}, hc = () => Object.create(mc), gc = (e) => Object.getPrototypeOf(e) === mc;
function _c(e, t, n, r = !1) {
	let i = {}, a = hc();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), yc(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return ur(e, !1, bn, tr, ir);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function vc(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ hr(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ac(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = D(o);
						i[t] = bc(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		yc(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = k(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = bc(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && Tt(e.attrs, "set", "");
}
function yc(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = D(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : ac(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ hr(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = bc(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function bc(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = gu(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === k(n)) && (r = !0));
	}
	return r;
}
var xc = /* @__PURE__ */ new WeakMap();
function Sc(e, r, i = !1) {
	let a = i ? xc : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = Sc(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = D(c[e]);
		Cc(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = D(e);
		if (Cc(t)) {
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
function Cc(e) {
	return e[0] !== "$" && !T(e);
}
var wc = (e) => e === "_" || e === "_ctx" || e === "$stable", Tc = (e) => d(e) ? e.map(iu) : [iu(e)], Ec = (e, t, n) => {
	if (t._n) return t;
	let r = ra((...e) => Tc(t(...e)), n);
	return r._c = !1, r;
}, el = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (wc(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Ec(n, i, r);
		else if (i != null) {
			let e = Tc(i);
			t[n] = () => e;
		}
	}
}, tl = (e, t) => {
	let n = Tc(t);
	e.slots.default = () => n;
}, nl = (e, t, n) => {
	for (let r in t) (n || !wc(r)) && (e[r] = t[r]);
}, rl = (e, t, n) => {
	let r = e.slots = hc();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (nl(r, t, n), n && re(r, "_", e, !0)) : el(t, r);
	} else t && tl(e, t);
}, il = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : nl(a, n, r) : (o = !n.$stable, el(n, a)), s = n;
	} else n && (tl(e, n), s = { default: 1 });
	if (o) for (let e in a) !wc(e) && s[e] == null && delete a[e];
}, al = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : bi(e);
};
function ol(e, i) {
	let a = se();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !eu(e, t) && (i = fe(e), P(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case gl:
				y(e, t, r, i);
				break;
			case _l:
				b(e, t, r, i);
				break;
			case vl:
				e ?? x(t, r, i, s);
				break;
			case W:
				A(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? ne(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, me);
		}
		d != null && a ? io(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && io(e.ref, null, o, e, !0);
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
				n && n._beginPatch(), D(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, E = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && te(e.children, d, null, r, i, sl(e, a), s, u), _ && aa(e, null, r, "created"), ee(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && cu(f, r, e);
		}
		_ && aa(e, null, r, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[hl] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && al(() => {
			try {
				f && cu(f, r, e), v && g.enter(d), _ && aa(e, null, r, "mounted");
			} finally {}
		}, i);
	}, ee = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ml(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ee(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, te = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? au(e[l]) : iu(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, D = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && cl(r, !1), (g = h.onVnodeBeforeUpdate) && cu(g, r, n, e), f && aa(n, e, r, "beforeUpdate"), r && cl(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? O(e.dynamicChildren, d, l, r, i, sl(n, a), o) : s || oe(e, n, l, null, r, i, sl(n, a), o, !1), u > 0) {
			if (u & 16) k(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && k(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && al(() => {
			g && cu(g, r, n, e), f && aa(n, e, r, "updated");
		}, i);
	}, O = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || pl(c), d = u && (c.type === W || !eu(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, k = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, A = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), te(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (O(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && ll(e, t, !0)) : oe(e, t, n, f, i, a, s, c, l);
	}, ne = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : j(t, n, r, i, a, o, c) : re(e, t, c);
	}, j = (e, t, n, r, i, a, o) => {
		let s = e.component = du(e, r, i);
		if (so(e) && (s.ctx.renderer = me), bu(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ie, o, a), !e.el) {
				let r = s.subTree = J(_l);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ie(s, e, t, n, i, a, o);
	}, re = (e, t, n) => {
		let r = t.component = e.component;
		if (uc(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ae(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ie = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = dl(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? al(t, i) : l());
							};
							t.flags = 48, al(t, i);
						});
						return;
					}
				}
				let u = t, d;
				cl(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && M(n), (d = t.props && t.props.onVnodeBeforeUpdate) && cu(d, s, t, c), cl(e, !0);
				let f = oc(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || pl(p)), fe(p), e, i, a), t.el = f.el, u === null && pc(e, f.el), r && al(r, i), (d = t.props && t.props.onVnodeUpdated) && al(() => cu(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = oo(t);
				if (cl(e, !1), l && M(l), !m && (o = c && c.onVnodeBeforeMount) && cu(o, d, t), cl(e, !0), s && he) {
					let t = () => {
						e.subTree = oc(e), he(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = oc(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && al(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					al(() => cu(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && oo(d.vnode) && d.vnode.shapeFlag & 256) && e.a && al(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Te(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => vi(u), cl(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, vc(e, t.props, r, n), il(e, t.children, n), pt(), xi(e), mt();
	}, oe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				le(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ce(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && I(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? le(l, d, n, r, i, a, o, s, c) : I(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && te(d, n, r, i, a, o, s, c));
	}, ce = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? au(t[p]) : iu(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? I(e, a, o, !0, !1, f) : te(t, r, i, a, o, s, c, l, f);
	}, le = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? au(t[u]) : iu(t[u]);
			if (eu(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? au(t[p]) : iu(t[p]);
			if (eu(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? au(t[u]) : iu(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) P(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? au(t[u]) : iu(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u], i;
				if (y >= b) P(n, a, o, !0);
				else {
					if (n.key != null) i = g.get(n.key);
					else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && eu(n, t[_])) {
						i = _;
						break;
					}
					i === void 0 ? P(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
				}
			}
			let w = x ? ul(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || pl(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? N(n, r, p, 2) : _--);
			}
		}
	}, N = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) N(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, me);
		else if (c === W) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) N(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === vl) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[ga] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), al(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[ga];
					a._isLeaving && a[ga](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, P = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (pt(), io(s, null, n, e, !0), mt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !oo(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && cu(_, t, e), u & 6) de(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && aa(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, me, r) : l && !l.hasOnce && (a !== W || d > 0 && d & 64) ? I(l, t, n, !1, !0) : (a === W && d & 384 || !i && u & 16) && I(c, t, n), r && ue(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && al(() => {
			_ && cu(_, t, e), h && aa(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ue = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === W;
		if (a && !i) {
			F(n, r);
			return;
		}
		if (t === vl) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? Ea(e) : e, c = () => {
			a ? m(n) && F(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, F = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, de = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		fl(c), fl(l), r && M(r), i.stop(), a ? (a.flags |= 8, P(o, e, t, n)) : o && (o.transition = e.vnode.transition, P(o, e, t, n)), s && al(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, al(u, t);
	}, I = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) P(e[o], t, n, r, i);
	}, fe = (e) => {
		if (e.shapeFlag & 6) return fe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[ma];
		return n ? h(n) : t;
	}, pe = (e, t, n) => {
		wi(() => {
			e == null ? t._vnode && P(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : uu);
	}, me = {
		p: v,
		um: P,
		m: N,
		r: ue,
		mt: j,
		mc: te,
		pc: oe,
		pbc: O,
		n: fe,
		o: e
	}, L, he;
	return i && ([L, he] = i(me)), {
		render: pe,
		hydrate: L,
		createApp: Ts(pe, L)
	};
}
function sl({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function cl({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ll(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = au(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ll(t, a)), a.type === gl && (a.patchFlag === -1 && (a = i[e] = au(a)), a.el = t.el), a.type === vl && (a = i[e] = au(a), a.el = t.el, a.anchor = t.anchor), a.type === _l && !a.el && (a.el = t.el);
	}
}
function ul(e) {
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
function dl(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : dl(t);
}
function fl(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function pl(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return pl(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? pl(n.activeBranch) : null;
}
var ml = (e) => e.__isSuspense, hl = /* @__PURE__ */ Symbol("_deferredEnter"), W = /* @__PURE__ */ Symbol.for("v-fgt"), gl = /* @__PURE__ */ Symbol.for("v-txt"), _l = /* @__PURE__ */ Symbol.for("v-cmt"), vl = /* @__PURE__ */ Symbol.for("v-stc"), yl = [], bl = null;
function G(e = !1) {
	yl.push(bl = e ? null : []);
}
function xl() {
	yl.pop(), bl = yl[yl.length - 1] || null;
}
var Sl = 1;
function Cl(e, t = !1) {
	Sl += e, e < 0 && bl && t && (bl.hasOnce = !0);
}
function wl(e) {
	return e.dynamicChildren = Sl > 0 ? bl || n : null, xl(), Sl > 0 && bl && bl.push(e), e;
}
function K(e, t, n, r, i, a) {
	return wl(q(e, t, n, r, i, a, !0));
}
function Tl(e, t, n, r, i) {
	return wl(J(e, t, n, r, i, !0));
}
function El(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function eu(e, t) {
	return e.type === t.type && e.key === t.key;
}
var tu = ({ key: e }) => e ?? null, nu = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ vr(e) || h(e) ? {
	i: ea,
	r: e,
	k: t,
	f: !!n
} : e);
function q(e, t = null, n = null, r = 0, i = null, a = e === W ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && tu(t),
		ref: t && nu(t),
		scopeId: ta,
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
		ctx: ea
	};
	return s ? (ou(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Sl > 0 && !o && bl && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && bl.push(c), c;
}
var J = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== Eo || (e = _l), El(e)) {
		let r = ru(e, t, !0);
		if (n && ou(r, n), Sl > 0 && !a && bl) {
			let t = r.shapeFlag & 6 ? bl.indexOf(e) : -1;
			t > -1 ? bl[t] = r : bl.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ mr(e) ? s({}, e) : gc(e) ? s({}, e[wu] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = F(e)), v(n) && (/* @__PURE__ */ mr(n) && !d(n) && (n = s({}, n)), t.style = ce(n));
	}
	let c = g(e) ? 1 : ml(e) ? 128 : ha(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return q(e, t, n, r, i, c, a, !0);
};
function ru(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? su(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && tu(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(nu(t)) : [a, nu(t)] : nu(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== W ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ru(e.ssContent),
		ssFallback: e.ssFallback && ru(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && wa(u, c.clone(u)), u;
}
function Y(e = " ", t = 0) {
	return J(gl, null, e, t);
}
function X(e = "", t = !1) {
	return t ? (G(), Tl(_l, null, e)) : J(_l, null, e);
}
function iu(e) {
	return e == null || typeof e == "boolean" ? J(_l) : d(e) ? J(W, null, e.slice()) : El(e) ? au(e) : J(gl, null, String(e));
}
function au(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ru(e);
}
function ou(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ou(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !gc(t) ? t._ctx = ea : r === 3 && ea && (ea.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			ou(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: ea
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Y(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function su(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = F([t.class, r.class]));
		else if (e === "style") t.style = ce([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function cu(e, t, n, r = null) {
	oi(e, t, 7, [n, r]);
}
var lu = /* @__PURE__ */ Cs(), uu = 0;
function du(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || lu, o = {
		uid: uu++,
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
		scope: new B(!0),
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
		propsOptions: Sc(i, a),
		emitsOptions: ic(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = nc.bind(null, o), e.ce && e.ce(o), o;
}
var fu = null, pu = () => fu || ea, mu, hu;
{
	let e = se(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	mu = t("__VUE_INSTANCE_SETTERS__", (e) => fu = e), hu = t("__VUE_SSR_SETTERS__", (e) => yu = e);
}
var gu = (e) => {
	let t = fu;
	return mu(e), e.scope.on(), () => {
		e.scope.off(), mu(t);
	};
}, _u = () => {
	fu && fu.scope.off(), mu(null);
};
function vu(e) {
	return e.vnode.shapeFlag & 4;
}
var yu = !1;
function bu(e, t = !1, n = !1) {
	t && hu(t);
	let { props: r, children: i } = e.vnode, a = vu(e);
	_c(e, r, a, t), rl(e, i, n || t);
	let o = a ? xu(e, t) : void 0;
	return t && hu(!1), o;
}
function xu(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, cs);
	let { setup: r } = n;
	if (r) {
		pt();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, Tu),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = gu(e), a = ai(r, e, 0, [e.props, n]), o = y(a);
		if (mt(), i(), (o || e.sp) && !oo(e) && to(e), o) {
			if (a.then(_u, _u), t) return a.then((n) => {
				hu(!0);
				try {
					Su(e, n, t);
				} finally {
					hu(!1);
				}
			}).catch((t) => {
				si(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Su(e, a, t);
	} else Cu(e, t);
}
function Su(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Sr(t)), Cu(e, n);
}
function Cu(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = gu(e);
		pt();
		try {
			ds(e);
		} finally {
			mt(), t();
		}
	}
}
var wu = /* @__PURE__ */ Symbol(), Tu = { get(e, t) {
	return wt(e, "get", ""), t === wu ? e : e[t];
} };
function Eu(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(Sr((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && re(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in os) return os[n](e);
		},
		has(e, t) {
			return t in e || t in os;
		}
	}) : e.proxy;
}
function ed(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
var td = (e, t) => /* @__PURE__ */ Tr(e, t, yu);
function nd(e, t, n) {
	try {
		Cl(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? El(t) ? J(e, null, [t]) : J(e, t) : J(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && El(n) && (n = [n]), J(e, t, n));
	} finally {
		Cl(1);
	}
}
var rd = "3.5.48", id = void 0, ad = typeof window < "u" && window.trustedTypes;
if (ad) try {
	id = /* @__PURE__ */ ad.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var od = id ? (e) => id.createHTML(e) : (e) => e, sd = "http://www.w3.org/2000/svg", cd = "http://www.w3.org/1998/Math/MathML", ld = typeof document < "u" ? document : null, ud = ld && /* @__PURE__ */ ld.createElement("template"), dd = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ld.createElementNS(sd, e) : t === "mathml" ? ld.createElementNS(cd, e) : n ? ld.createElement(e, { is: n }) : ld.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ld.createTextNode(e),
	createComment: (e) => ld.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ld.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ud.innerHTML = od(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ud.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, fd = "transition", pd = "animation", md = /* @__PURE__ */ Symbol("_vtc"), hd = {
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
}, gd = /* @__PURE__ */ s({}, ba, hd), _d = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, vd = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function yd(e) {
	let t = {};
	for (let n in e) n in hd || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = bd(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, Cd(e, t ? d : c), Cd(e, t ? u : o), n && n();
	}, ee = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, Cd(e, f), Cd(e, m), Cd(e, p), t && t();
	}, te = (e) => (t, n) => {
		let i = e ? w : y, o = () => {
			t._enterResolve === o && E(t, e, n);
		};
		t._enterResolve = o, _d(i, [t, o]), wd(() => {
			Cd(t, e ? l : a), t._enterResolve === o && (Sd(t, e ? d : c), vd(i) || Ed(t, r, g, o));
		});
	};
	return s(t, {
		onBeforeEnter(e) {
			_d(v, [e]), Sd(e, a), Sd(e, o);
		},
		onBeforeAppear(e) {
			_d(C, [e]), Sd(e, l), Sd(e, u);
		},
		onEnter: te(!1),
		onAppear: te(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && ee(e, t);
			};
			e._leaveResolve = n, Sd(e, f), e._enterCancelled ? (Sd(e, p), rf(e)) : (rf(e), Sd(e, p)), wd(() => {
				e._leaveResolve === n && (Cd(e, f), Sd(e, m), vd(x) || Ed(e, r, _, n));
			}), _d(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), _d(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), _d(T, [e]);
		},
		onLeaveCancelled(e) {
			ee(e), _d(S, [e]);
		}
	});
}
function bd(e) {
	if (e == null) return null;
	if (v(e)) return [xd(e.enter), xd(e.leave)];
	{
		let t = xd(e);
		return [t, t];
	}
}
function xd(e) {
	return ae(e);
}
function Sd(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[md] || (e[md] = /* @__PURE__ */ new Set())).add(t);
}
function Cd(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[md];
	n && (n.delete(t), n.size || (e[md] = void 0));
}
function wd(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var Td = 0;
function Ed(e, t, n, r) {
	let i = e._endId = ++Td, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = ef(e, t);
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
function ef(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${fd}Delay`), a = r(`${fd}Duration`), o = tf(i, a), s = r(`${pd}Delay`), c = r(`${pd}Duration`), l = tf(s, c), u = null, d = 0, f = 0;
	t === fd ? o > 0 && (u = fd, d = o, f = a.length) : t === pd ? l > 0 && (u = pd, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? fd : pd : null, f = u ? u === fd ? a.length : c.length : 0);
	let p = u === fd && /\b(?:transform|all)(?:,|$)/.test(r(`${fd}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function tf(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => nf(t) + nf(e[n])));
}
function nf(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function rf(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
var af = /* @__PURE__ */ Symbol("_vod"), of = /* @__PURE__ */ Symbol("_vsh"), sf = {
	name: "show",
	beforeMount(e, { value: t }, n) {
		e[af] = uf(e, n);
		let { transition: r } = n;
		r && t ? r.beforeEnter(e) : cf(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), cf(e, !0), r.enter(e)) : r.leave(e, () => {
			cf(e, !1);
		}) : cf(e, t));
	},
	beforeUnmount(e, { value: t }) {
		cf(e, t);
	}
};
function cf(e, t) {
	e.style.display = t ? e[af] : "none", e[of] = !t;
}
var lf;
function uf(e, { props: t }) {
	let n = e.style.display, r = t && t.style;
	return n === "none" && r && (pf(lf ||= document.createElement("div"), null, r), n = lf.style.display, lf.style.cssText = ""), n === "none" ? "" : n;
}
var df = /* @__PURE__ */ Symbol(""), ff = /(?:^|;)\s*display\s*:/;
function pf(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? hf(r, t, "");
			}
			else for (let e in t) n[e] ?? hf(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? hf(r, i, "") : yf(e, i, !g(t) && t ? t[i] : void 0, o) || hf(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[df];
			e && (n += ";" + e), r.cssText = n, a = ff.test(n);
		}
	} else t && e.removeAttribute("style");
	af in e && (i && t === n || (e[af] = a ? r.display : ""), e[of] && (r.display = "none"));
}
var mf = /\s*!important$/;
function hf(e, t, n) {
	if (d(n)) n.forEach((n) => hf(e, t, n));
	else if (n ??= "", t.startsWith("--")) mf.test(n) ? e.setProperty(t, n.replace(mf, ""), "important") : e.setProperty(t, n);
	else {
		let r = vf(e, t);
		mf.test(n) ? e.setProperty(k(r), n.replace(mf, ""), "important") : e[r] = n;
	}
}
var gf = [
	"Webkit",
	"Moz",
	"ms"
], _f = {};
function vf(e, t) {
	let n = _f[t];
	if (n) return n;
	let r = D(t);
	if (r !== "filter" && r in e) return _f[t] = r;
	r = A(r);
	for (let n = 0; n < gf.length; n++) {
		let i = gf[n] + r;
		if (i in e) return _f[t] = i;
	}
	return t;
}
function yf(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var bf = "http://www.w3.org/1999/xlink";
function xf(e, t, n, r, i, a = fe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(bf, t.slice(6, t.length)) : e.setAttributeNS(bf, t, n) : n == null || a && !pe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Sf(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? od(n) : n);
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
		r === "boolean" ? n = pe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Cf(e, t, n, r) {
	e.addEventListener(t, n, r);
}
var wf = /* @__PURE__ */ Symbol("_vei");
function Tf(e, t, n, r, i = null) {
	let a = e[wf] || (e[wf] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = tp(t);
		r ? Cf(e, n, a[t] = ap(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var Ef = /(Once|Passive|Capture)$/, ep = /^on:?(?:Once|Passive|Capture)$/;
function tp(e) {
	let t, n;
	for (; (n = e.match(Ef)) && !ep.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : k(e.slice(2)), t];
}
var np = 0, rp = /* @__PURE__ */ Promise.resolve(), ip = () => np ||= (rp.then(() => np = 0), Date.now());
function ap(e, t) {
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
				e && oi(e, t, 5, a);
			}
		} else oi(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ip(), n;
}
var op = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, sp = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[md];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? pf(e, n, r) : a(t) ? o(t) || Tf(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : cp(e, t, r, c)) ? (Sf(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || xf(e, t, r, c, s, t !== "value")) : e._isVueCE && (lp(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Sf(e, D(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), xf(e, t, r, c));
};
function cp(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && op(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return op(t) && g(n) ? !1 : t in e;
}
function lp(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = D(t);
	return Array.isArray(n) ? n.some((e) => D(e) === r) : Object.keys(n).some((e) => D(e) === r);
}
var up = /* @__PURE__ */ new WeakMap(), dp = /* @__PURE__ */ new WeakMap(), fp = /* @__PURE__ */ Symbol("_moveCb"), pp = /* @__PURE__ */ Symbol("_enterCb"), mp = /* @__PURE__ */ new WeakMap(), hp = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, gd, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = pu(), r = va(), i, a, o, s, c = () => (s === void 0 && (s = i.length > 0 && Sp(i[0].el, n.vnode.el, _p(e))), s);
		return vo(() => {
			if (mp.delete(n), !c()) {
				i = [], o = void 0;
				return;
			}
			let t = _p(e);
			i.forEach(gp);
			let r = o && function(e, t) {
				let n = e.find((e) => e.willMove() && e.item.contains(t));
				return n && yp(n.item, n);
			}(o, n.vnode.el);
			o = void 0, i.forEach((e) => function(e, t) {
				dp.set(e, yp(e.el, t));
			}(e, r));
			let a = i.filter(vp);
			rf(n.vnode.el), a.forEach((e) => {
				let n = e.el, r = n.style;
				Sd(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[fp] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[fp] = null, Cd(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let l = /* @__PURE__ */ hr(e), u = yd(l), d = l.tag || W;
			if (i = [], s = void 0, a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[of] && (i.push(t), wa(t, Sa(t, u, r, n)), up.set(t, yp(t.el)));
			}
			a = t.default ? Ta(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && wa(t, Sa(t, u, r, n));
			}
			return i.length && (o = bp(n), mp.set(n, c)), J(d, null, a);
		};
	}
});
function gp(e) {
	let t = e.el;
	t[fp] && t[fp](), t[pp] && t[pp]();
}
function _p(e) {
	return e.moveClass || `${e.name || "v"}-move`;
}
function vp(e) {
	let t = up.get(e), n = dp.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), Number.isFinite(o) && o !== 0 || (o = 1), Number.isFinite(s) && s !== 0 || (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function yp(e, t) {
	let n = e.getBoundingClientRect();
	return {
		left: n.left - (t ? t.left : 0),
		top: n.top - (t ? t.top : 0)
	};
}
function bp(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let r = mp.get(n);
		if (r) {
			let i = xp(n.vnode.el, e.vnode.el);
			i && (t ||= []).push(s(yp(i), {
				item: i,
				willMove: r
			}));
		}
	}
	return t;
}
function xp(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
}
function Sp(e, t, n) {
	let r = e.cloneNode(), i = e[md];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = ef(r);
	return a.removeChild(r), o;
}
var Cp = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => M(t, e) : t;
};
function wp(e) {
	e.target.composing = !0;
}
function Tp(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Ep = /* @__PURE__ */ Symbol("_assign"), em = /* @__PURE__ */ Symbol("_initialValue");
function tm(e, t, n) {
	return t && (e = e.trim()), n && (e = ie(e)), e;
}
var nm = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[em] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[em] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Ep] = Cp(i);
		let a = r || i.props && i.props.type === "number";
		Cf(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Ep](tm(e.value, n, a));
		}), (n || a) && Cf(e, "change", () => {
			e.value = tm(e.value, n, a);
		}), t || (Cf(e, "compositionstart", wp), Cf(e, "compositionend", Tp), Cf(e, "change", Tp));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[em];
		delete e[em], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Ep](tm(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Ep] = Cp(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ie(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, rm = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], im = {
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
	exact: (e, t) => rm.some((n) => e[`${n}Key`] && !t.includes(n))
}, am = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = im[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, om = /* @__PURE__ */ s({ patchProp: sp }, dd), sm, cm = ((...e) => {
	let t = (sm ||= function(e) {
		return ol(e);
	}(om)).createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = g(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, lm(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function lm(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// games/shared/club.ts
var um = ["🔥", "💀"], dm = [
	.5,
	.3,
	.2
], fm = (e, t) => Math.floor(e * (dm[t - 1] ?? 0) + 1e-9);
function pm(e, t, n, r) {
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
var mm = (e, t, n, r = `${Number((n / t).toFixed(2))}x`) => n === t ? pm(e, 0, "") : pm(e, n / t, r, n > t), hm = 3e3;
function gm(e) {
	let t = 0, n = 0, r = 0;
	async function i(e) {
		let n = t, r = await e();
		s.data && r.serverNow < s.data.serverNow || (s.data = r, !s.pending && n === t && (s.coins = r.coins, s.records = r.records));
	}
	let a = () => i(() => e.state()).catch(() => {}), o = () => void (document.hidden || a()), s = /* @__PURE__ */ cr({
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
					r && (s.records[e] = mm(s.records[e], n, i)), o();
				},
				leave: o,
				cancel() {
					r && (s.coins += n), o();
				}
			};
		},
		watch() {
			return n++ || (o(), r = window.setInterval(o, hm), document.addEventListener("visibilitychange", o)), () => {
				--n || (clearInterval(r), document.removeEventListener("visibilitychange", o));
			};
		}
	});
	return s;
}
var _m = Symbol("club"), vm = () => sa(_m, void 0), ym = { class: "flex gap-2" }, bm = ["aria-label"], xm = ["aria-pressed", "onClick"], Sm = {
	class: "grid flex-1 grid-cols-4 gap-2",
	role: "group",
	"aria-label": "Your bet"
}, Cm = [
	"aria-pressed",
	"disabled",
	"onClick"
], wm = ["disabled"], Tm = /* @__PURE__ */ eo({
	__name: "BetPicker",
	props: /*@__PURE__*/ function(e, t) {
		return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, ls(e), ls(t));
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
		let t = ec(e, "modelValue"), n = ec(e, "auto"), r = vm(), i = /* @__PURE__ */ H(!1);
		return (a, o) => (G(), K("div", ym, [i.value ? (G(), K("div", {
			key: 0,
			class: "grid flex-1 auto-cols-fr grid-flow-col gap-1.5",
			role: "group",
			"aria-label": e.autoLabel
		}, [(G(!0), K(W, null, ns([0, ...e.autos], (t) => (G(), K("button", {
			key: t,
			type: "button",
			class: F(["min-h-11 rounded-full border-[3px] border-black text-sm font-black", n.value === t ? "bg-black text-white" : "bg-white"]),
			"aria-pressed": n.value === t,
			onClick: (e) => function(e) {
				n.value = e, i.value = !1;
			}(t)
		}, z(t ? e.autoText(t) : "Off"), 11, xm))), 128))], 8, bm)) : (G(), K(W, { key: 1 }, [
			q("div", Sm, [(G(!0), K(W, null, ns(e.bets, (n) => (G(), K("button", {
				key: n,
				type: "button",
				class: F(["min-h-11 rounded-xl border-[3px] border-black font-black", [t.value === n ? "bg-black text-white" : "bg-white", U(r)?.data && U(r).coins < n && "opacity-40"]]),
				"aria-pressed": t.value === n,
				disabled: e.disabled,
				onClick: (e) => t.value = n
			}, z(n), 11, Cm))), 128))]),
			e.autos ? (G(), K("button", {
				key: 0,
				type: "button",
				class: F(["min-h-11 w-20 rounded-full border-[3px] border-black text-sm leading-tight font-black", n.value ? "bg-greeny" : "bg-white"]),
				disabled: e.disabled,
				onClick: o[0] ||= (e) => i.value = !0
			}, [
				o[1] ||= Y(" Auto", -1),
				o[2] ||= q("br", null, null, -1),
				Y(z(n.value ? e.autoText(n.value) : "off"), 1)
			], 10, wm)) : X("", !0),
			rs(a.$slots, "default")
		], 64))]));
	}
}), Em = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function eh(e, t = 8) {
	if (!e || Em()) return;
	let n = Array.from({ length: 9 }, (e, n) => {
		let r = t * (1 - n / 8);
		return { transform: `translate(${(n % 2 ? 1 : -1) * r}px, ${(n % 3 ? .5 : -.5) * r}px)` };
	});
	e.animate(n, { duration: 380 });
}
function th(e, t = .5) {
	e && !Em() && e.animate([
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
var nh = {
	mounted: (e) => th(e),
	updated: (e, { value: t, oldValue: n }) => {
		t !== n && th(e, .8);
	}
}, rh = /* @__PURE__ */ eo({
	__name: "ConfettiLayer",
	setup(e, { expose: t }) {
		let n = /* @__PURE__ */ H(), r = [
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
		return yo(() => cancelAnimationFrame(a)), t({ burst: function(e = .5, t = .5, c = 80, l = r) {
			let u = n.value;
			if (u && !Em()) {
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
		} }), (e, t) => (G(), K("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "pointer-events-none absolute inset-0 z-20 h-full w-full",
			"aria-hidden": "true"
		}, null, 512));
	}
}), ih = {
	key: 0,
	role: "alert",
	class: "pointer-events-none absolute inset-x-0 bottom-full z-40 mx-auto mb-3 w-fit max-w-[92%] rounded-2xl border-[3px] border-black bg-white px-4 py-1.5 text-center font-black text-red-700 shadow-cartoon"
}, ah = /* @__PURE__ */ eo({
	__name: "GameError",
	props: { text: {} },
	setup(e) {
		return (t, n) => e.text ? (G(), K("p", ih, z(e.text), 1)) : X("", !0);
	}
});
// games/shared/shareCard.ts
function oh(e) {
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
async function sh(e) {
	if (navigator.canShare?.({ files: [e] })) return navigator.share({ files: [e] }).catch(() => {});
	let t = document.createElement("a");
	t.href = URL.createObjectURL(e), t.download = e.name, t.click(), setTimeout(() => URL.revokeObjectURL(t.href), 1e4);
}
// games/shared/ClubNews.vue?vue&type=script&setup=true&lang.ts
var ch = { key: 0 }, lh = {
	key: 0,
	class: "text-sm font-bold"
}, uh = { class: "mt-2 space-y-1" }, dh = { class: "truncate" }, fh = {
	key: 0,
	class: "font-bold"
}, ph = { class: "space-y-1" }, mh = { class: "min-w-0 flex-1 truncate" }, hh = { key: 0 }, gh = { class: "min-w-14 text-right font-tusker-7600 text-xl leading-none" }, _h = { class: "space-y-1" }, vh = { class: "min-w-0 flex-1 py-1 leading-tight" }, yh = { class: "block truncate" }, bh = { class: "text-emerald-700" }, xh = [
	"disabled",
	"aria-label",
	"onClick"
], Sh = {
	key: 0,
	class: "font-bold"
}, Ch = {
	key: 3,
	role: "alert",
	class: "mt-2 font-bold text-red-700"
}, wh = /* @__PURE__ */ eo({
	__name: "ClubNews",
	props: { club: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ H(""), r = /* @__PURE__ */ H(), i = (e) => e > 0 ? `+${e}` : String(e);
		async function a(e) {
			n.value = "", await e.catch((e) => n.value = e.message);
		}
		let o = (e, n) => a(t.club.react(e, n));
		return ua(() => t.club.data?.best?.id, async () => {
			let e = t.club.data?.best;
			r.value = e && await oh(e);
		}, { immediate: !0 }), (t, a) => e.club.data ? (G(), K("div", ch, [
			e.club.data.lastWeek ? (G(), K("p", lh, " Last week: 👑 " + z(e.club.data.lastWeek.best ?? "nobody") + ", 🤡 " + z(e.club.data.lastWeek.worst ?? "nobody"), 1)) : X("", !0),
			q("ol", uh, [(G(!0), K(W, null, ns(e.club.data.week, (t, n) => (G(), K("li", {
				key: n,
				class: F(["flex justify-between rounded-xl border-2 border-black px-3 py-1 font-black", t.mine ? "bg-yellowy" : "bg-white"])
			}, [q("span", dh, z(n === 0 && t.profit > 0 ? "👑" : n === e.club.data.week.length - 1 && t.profit < 0 ? "🤡" : `${n + 1}.`) + " " + z(t.mine ? "You" : t.name), 1), q("span", { class: F(["tabular-nums", t.profit > 0 ? "text-emerald-700" : t.profit < 0 ? "text-red-700" : ""]) }, z(i(t.profit)), 3)], 2))), 128)), e.club.data.week.length ? X("", !0) : (G(), K("li", fh, "Nobody has played yet. The crown is free!"))]),
			e.club.data.best && r.value ? (G(), K("button", {
				key: 1,
				type: "button",
				class: "mt-3 min-h-12 w-full rounded-xl border-[3px] border-black bg-pinky font-black shadow-cartoon active:translate-y-0.5",
				onClick: a[0] ||= (e) => U(sh)(r.value)
			}, " Share my best win: " + z(e.club.data.best.text) + ", +" + z(e.club.data.best.won), 1)) : X("", !0),
			Object.keys(e.club.records).length ? (G(), K(W, { key: 2 }, [a[1] ||= q("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "My records", -1), q("ul", ph, [(G(!0), K(W, null, ns(e.club.records, (e, t) => (G(), K("li", {
				key: t,
				class: "flex items-center gap-2 rounded-xl border-2 border-black px-3 py-1 text-sm font-bold"
			}, [
				q("span", mh, z(t), 1),
				e.bestStreak > 1 ? (G(), K("span", hh, z(e.bestStreak) + " wins in a row", 1)) : X("", !0),
				q("span", gh, z(e.text || "No win yet"), 1)
			]))), 128))])], 64)) : X("", !0),
			a[2] ||= q("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "Big wins", -1),
			q("ul", _h, [(G(!0), K(W, null, ns(e.club.data.wins, (e) => (G(), K("li", {
				key: e.id,
				class: "flex items-center gap-2 rounded-xl border-2 border-black pl-3 text-sm font-bold"
			}, [q("span", vh, [q("span", yh, z(e.mine ? "You" : e.name) + ": " + z(e.text) + " on " + z(e.game), 1), q("span", bh, "+" + z(e.won), 1)]), (G(!0), K(W, null, ns(U(um), (t) => (G(), K("button", {
				key: t,
				type: "button",
				class: F(["min-h-11 min-w-11 rounded-lg disabled:opacity-60", e.reactions[t].includes("You") && "bg-yellowy"]),
				disabled: e.mine,
				"aria-label": `${t} from ${e.reactions[t].join(", ") || "nobody"}`,
				onClick: (n) => o(e.id, t)
			}, z(t) + z(e.reactions[t].length || ""), 11, xh))), 128))]))), 128)), e.club.data.wins.length ? X("", !0) : (G(), K("li", Sh, "No big wins yet."))]),
			n.value ? (G(), K("p", Ch, z(n.value), 1)) : X("", !0)
		])) : X("", !0);
	}
}), Th = {
	key: 0,
	class: "col-start-2 row-start-3 flex min-h-0 flex-col bg-white"
}, Eh = {
	key: 0,
	class: "mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-2xl border-[3px] border-black p-3",
	"aria-label": "The club"
}, eg = { class: "mt-auto pt-2 text-center text-sm font-bold text-black/60" }, tg = /* @__PURE__ */ eo({
	__name: "ClubSide",
	props: { keys: {} },
	setup(e) {
		let t = vm(), n = window.matchMedia("(min-width: 64rem)"), r = /* @__PURE__ */ H(n.matches), i = () => r.value = n.matches;
		return go(() => n.addEventListener("change", i)), yo(() => n.removeEventListener("change", i)), (n, i) => r.value ? (G(), K("div", Th, [U(t)?.data ? (G(), K("section", Eh, [i[0] ||= q("h2", { class: "font-tusker-7600 text-2xl uppercase" }, "This week", -1), J(wh, { club: U(t) }, null, 8, ["club"])])) : X("", !0), q("p", eg, z(e.keys), 1)])) : X("", !0);
	}
}), ng = {
	key: 0,
	role: "dialog",
	"aria-label": "The club",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
}, rg = { class: "flex items-center justify-between" }, ig = /* @__PURE__ */ eo({
	__name: "ClubSheet",
	props: { club: {} },
	emits: ["close", "howTo"],
	setup(e) {
		return (t, n) => (G(), K("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: n[2] ||= am((e) => t.$emit("close"), ["self"])
		}, [e.club.data ? (G(), K("div", ng, [
			q("div", rg, [n[3] ||= q("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "This week", -1), q("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			J(wh, { club: e.club }, null, 8, ["club"]),
			q("button", {
				type: "button",
				class: "mt-3 min-h-11 w-full font-black underline",
				onClick: n[1] ||= (e) => t.$emit("howTo")
			}, "How to play")
		])) : X("", !0)]));
	}
}), ag = ["aria-pressed"], og = {
	viewBox: "0 0 24 24",
	class: "size-6",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, sg = ["d"], cg = /* @__PURE__ */ eo({
	__name: "SoundButton",
	props: { sound: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ H(t.sound.muted);
		function r() {
			t.sound.unlock(), n.value = t.sound.muted = !n.value;
		}
		return (e, t) => (G(), K("button", {
			type: "button",
			class: "flex size-11 items-center justify-center rounded-full border-[3px] border-black bg-white",
			"aria-pressed": !n.value,
			"aria-label": "Sound",
			onClick: r
		}, [(G(), K("svg", og, [t[0] ||= q("path", {
			d: "M4 9v6h4l5 4V5L8 9z",
			fill: "currentColor"
		}, null, -1), q("path", { d: n.value ? "m17 9 5 6m0-6-5 6" : "M17 9a4 4 0 0 1 0 6m2.5-8.5a8 8 0 0 1 0 11" }, null, 8, sg)]))], 8, ag));
	}
}), lg = { class: "relative z-50 shrink-0 lg:col-start-2 lg:row-start-1 lg:bg-white" }, ug = { class: "relative" }, dg = {
	key: 0,
	class: "flex h-11 items-center gap-2 px-2 pb-1"
}, fg = {
	class: "flex items-center gap-1.5 rounded-full border-[3px] border-black bg-white py-0.5 pr-3 pl-1 font-black tabular-nums",
	"aria-label": "My coins"
}, pg = ["aria-label"], mg = { class: "block truncate" }, hg = ["aria-label", "onClick"], gg = { class: "pointer-events-none fixed inset-0 z-50" }, _g = {
	key: 0,
	class: "absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-center font-tusker-7600 text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]",
	role: "status"
}, vg = { class: "text-5xl" }, yg = { class: "text-8xl" }, bg = {
	key: 3,
	class: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5"
}, xg = {
	role: "dialog",
	"aria-label": "How to play",
	class: "w-full max-w-sm rounded-2xl border-[3px] border-black bg-white p-5 text-center shadow-cartoon"
}, Sg = { class: "mt-2 space-y-2 text-left font-bold" }, Cg = { class: "font-tusker-7600 text-2xl leading-none" }, wg = "nullos.games.jackpot", Tg = /* @__PURE__ */ eo({
	__name: "GameHeader",
	props: {
		sound: {},
		game: {},
		howTo: {},
		quiet: { type: Boolean }
	},
	setup(e) {
		let t = e, n = vm(), r = /* @__PURE__ */ H(!1), i = /* @__PURE__ */ H(), a = /* @__PURE__ */ H(), o = /* @__PURE__ */ H(), s = 0, c = 0, l = 0, u, d = !1, f = /* @__PURE__ */ new Set(), p = `nullos.games.seen.${t.game.id}`, m = /* @__PURE__ */ H(localStorage.getItem(p) !== "1");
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
			g("Drink your daily pint in Split the G to win it. At midnight, the 3 closest share it. Every game you play adds to it.");
		}
		let v = td(() => n?.data);
		ua(v, (e) => {
			if (!e) return;
			let t = e.wins.find((e) => !e.mine && e.id > (u ?? 1e400));
			t && g(`${t.name} hit ${t.text} on ${t.game}! +${t.won}`, t), u = Math.max(u ?? 0, ...e.wins.map((e) => e.id));
			let n = e.wins.filter((e) => e.mine).flatMap((e) => um.flatMap((t) => e.reactions[t].map((n) => ({
				key: `${e.id} ${t} ${n}`,
				text: `${n} ${t} your ${e.text}`
			})))), r = n.find((e) => !f.has(e.key));
			r && d && g(r.text), f = new Set(n.map((e) => e.key)), d = !0;
		}), ua([
			v,
			() => t.quiet,
			m
		], () => {
			let e = v.value?.jackpot, n = e?.shares.find((e) => e.mine)?.won;
			!n || t.quiet || m.value || localStorage.getItem(wg) === e.day || (localStorage.setItem(wg, e.day), o.value = {
				text: "Your part of the jackpot!",
				won: n
			}, a.value = void 0, t.sound.win(!0), i.value?.burst(.5, .4, 400), clearTimeout(c), c = window.setTimeout(() => o.value = void 0, 5e3));
		});
		let y = td(() => n?.records[t.game.title]), b, x = !1;
		ua([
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
		return go(() => {
			document.addEventListener("touchstart", S, { passive: !0 }), document.addEventListener("keydown", w), document.addEventListener("click", T), E = n?.watch();
		}), yo(() => {
			document.removeEventListener("touchstart", S), document.removeEventListener("keydown", w), document.removeEventListener("click", T), clearTimeout(s), clearTimeout(c), E?.();
		}), (t, s) => (G(), K("div", lg, [
			q("div", ug, [rs(t.$slots, "default"), J(cg, {
				sound: e.sound,
				class: "absolute top-1/2 right-2 -translate-y-1/2"
			}, null, 8, ["sound"])]),
			U(n)?.data ? (G(), K("div", dg, [
				q("p", fg, [s[4] ||= q("span", {
					class: "size-5 rounded-full border-2 border-black bg-gold",
					"aria-hidden": "true"
				}, null, -1), Y(z(U(n).coins.toLocaleString("en-CA")), 1)]),
				y.value && y.value.streak > 1 ? ia((G(), K("p", {
					key: 0,
					class: "-ml-1 shrink-0 text-sm font-black tabular-nums",
					"aria-label": `${y.value.streak} wins in a row`
				}, [Y(" 🔥" + z(y.value.streak), 1)], 8, pg)), [[U(nh), y.value.streak]]) : X("", !0),
				ia((G(), K("button", {
					type: "button",
					class: "relative min-w-0 flex-1 rounded-full border-[3px] border-black bg-pinky py-0.5 text-center text-sm leading-6 font-black tabular-nums after:absolute after:-inset-y-2 after:inset-x-0",
					onClick: _
				}, [q("span", mg, "Jackpot " + z(U(n).data.pot.toLocaleString("en-CA")), 1)])), [[U(nh), U(n).data.pot]]),
				q("button", {
					type: "button",
					class: "relative rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black after:absolute after:-inset-2 lg:hidden",
					onClick: s[0] ||= (e) => r.value = !0
				}, " 👑 Club "),
				q("button", {
					type: "button",
					class: "hidden rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black lg:block",
					onClick: s[1] ||= (e) => m.value = !0
				}, " How to play ")
			])) : X("", !0),
			a.value ? ia((G(), K("div", {
				key: a.value.key,
				class: F(["absolute inset-x-2 top-full mt-1 flex items-center gap-1 rounded-2xl border-[3px] border-black pl-3 shadow-cartoon", a.value.best ? "bg-yellowy" : "bg-white"]),
				role: "status"
			}, [q("span", { class: F(["min-w-0 flex-1 py-2 leading-tight", a.value.best ? "pr-3 text-center font-tusker-7600 text-2xl uppercase" : "text-sm font-black"]) }, z(a.value.text), 3), a.value.win ? (G(!0), K(W, { key: 0 }, ns(U(um), (e) => (G(), K("button", {
				key: e,
				type: "button",
				class: "size-11 text-2xl",
				"aria-label": `Send ${a.value.win.name} ${e}`,
				onClick: (t) => function(e) {
					let { win: t } = a.value;
					a.value = void 0, n.react(t.id, e).catch(() => {});
				}(e)
			}, z(e), 9, hg))), 128)) : X("", !0)], 2)), [[U(nh), a.value.key]]) : X("", !0),
			q("div", gg, [o.value ? (G(), K("div", _g, [ia((G(), K("span", vg, [Y(z(o.value.text), 1)])), [[U(nh), o.value.won]]), ia((G(), K("span", yg, [Y("+" + z(o.value.won), 1)])), [[U(nh), o.value.won]])])) : X("", !0), J(rh, {
				ref_key: "confetti",
				ref: i
			}, null, 512)]),
			r.value && U(n) ? (G(), Tl(ig, {
				key: 2,
				club: U(n),
				onClose: s[2] ||= (e) => r.value = !1,
				onHowTo: s[3] ||= (e) => (r.value = !1, m.value = !0)
			}, null, 8, ["club"])) : X("", !0),
			m.value ? (G(), K("div", bg, [q("div", xg, [
				s[5] ||= q("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "How to play", -1),
				q("ol", Sg, [(G(!0), K(W, null, ns(e.howTo, (e, t) => (G(), K("li", {
					key: t,
					class: "flex gap-3"
				}, [q("span", Cg, z(t + 1), 1), q("span", null, z(e), 1)]))), 128))]),
				q("button", {
					type: "button",
					class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
					onClick: h
				}, " Let's go! ")
			])])) : X("", !0)
		]));
	}
}), Eg = "nullos.games.muted";
function e_() {
	let e, t, n, r = localStorage.getItem(Eg) === "1", i = () => e && !r && !document.hidden && e.state === "running" ? e : void 0;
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
			r = e, localStorage.setItem(Eg, e ? "1" : "0"), r && o();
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
var t_ = {
	id: "blow-the-shack",
	title: "Blow the Shack",
	route: "/blow-the-shack"
}, n_ = [
	10,
	20,
	50,
	100
], r_ = {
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
}, i_ = {
	mini: 20,
	minor: 50,
	major: 200,
	grand: 500
}, a_ = [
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
], o_ = (e) => typeof e == "string" && !(e in i_), s_ = (e) => typeof e == "number" ? e : i_[e], c_ = {
	free: 20,
	climb: 22
}, l_ = (e, t) => e * (t ? c_[t] : 1), u_ = /* @__PURE__ */ new Map();
document.fonts.load("20px tusker-7600").then(() => u_.clear(), () => {});
function d_(e, t) {
	let n = Math.max(16, Math.round(t)), r = `${e} ${n}`, i = u_.get(r);
	if (!i) {
		u_.size > 80 && u_.clear(), i = document.createElement("canvas"), i.width = i.height = n;
		let t = i.getContext("2d");
		t.scale(n / 100, n / 100), t.translate(50, 50), t.lineJoin = t.lineCap = "round", t.strokeStyle = "#000", t.lineWidth = 4, b_[e](t), u_.set(r, i);
	}
	return i;
}
function f_(e, t, n) {
	e.fillStyle = t, e.beginPath(), n(), e.fill(), e.stroke();
}
var p_ = (e, t, n, r, i, a = 0) => e.ellipse(t, n, r, i, a, 0, Math.PI * 2);
function m_(e, ...t) {
	t.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.closePath();
}
function h_(e, t, n, r, i = "#000") {
	e.fillStyle = i, e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fill();
}
function g_(e) {
	f_(e, "#ff8fb8", () => m_(e, [-34, -10], [-36, -34], [-12, -24])), f_(e, "#ff8fb8", () => m_(e, [34, -10], [36, -34], [12, -24])), f_(e, "#ffb3d1", () => p_(e, 0, 8, 37, 33)), h_(e, -24, 18, 6, "#ff8fb8"), h_(e, 24, 18, 6, "#ff8fb8"), f_(e, "#ff8fb8", () => p_(e, 0, 14, 15, 11)), h_(e, -5, 14, 3), h_(e, 5, 14, 3), e.beginPath(), e.arc(0, 24, 10, .35, Math.PI - .35), e.stroke();
}
function __(e) {
	f_(e, "#ffd23f", () => {
		e.moveTo(-34, 14), e.bezierCurveTo(-34, -40, 34, -40, 34, 14), e.closePath();
	}), f_(e, "#ffe98a", () => e.roundRect(-8, -31, 16, 44, 6)), f_(e, "#ffb01f", () => e.roundRect(-44, 11, 88, 13, 6)), e.fillStyle = "#ffffffa0", e.fillRect(-25, -8, 6, 14);
}
function v_(e) {
	for (let t of [-14, 14]) h_(e, t, -2, 5), h_(e, t - 1.5, -4, 1.8, "#fff");
}
function y_(e, t, n, r) {
	f_(e, t, () => e.rect(-32, -8, 64, 50)), e.save(), e.beginPath(), e.rect(-30, -6, 60, 46), e.clip(), r(), e.restore(), f_(e, n, () => m_(e, [-44, -6], [0, -44], [44, -6])), f_(e, "#5b3216", () => e.roundRect(-10, 12, 20, 30, [
		10,
		10,
		0,
		0
	])), h_(e, 5, 28, 2, "#ffc233");
}
var b_ = {
	wild(e) {
		y_(e, "#ffd23f", "#ff9f1c", () => {}), e.font = "900 23px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.lineWidth = 7, e.strokeText("WILD", 0, 2), e.fillStyle = "#fff", e.fillText("WILD", 0, 2);
	},
	wolf(e) {
		f_(e, "#5c6784", () => m_(e, [-36, 0], [-40, -44], [-10, -24])), f_(e, "#5c6784", () => m_(e, [36, 0], [40, -44], [10, -24])), f_(e, "#7d8aa8", () => m_(e, [-38, -4], [-14, -27], [14, -27], [38, -4], [30, 22], [0, 44], [-30, 22])), f_(e, "#e3e8f2", () => p_(e, 0, 22, 19, 17)), e.lineWidth = 3;
		for (let t of [-1, 1]) e.fillStyle = "#ffe927", e.beginPath(), p_(e, t * 16, -5, 8, 6, t * .35), e.fill(), e.stroke(), h_(e, t * 14, -4, 3);
		f_(e, "#222", () => p_(e, 0, 11, 8, 6)), f_(e, "#8c1d2f", () => p_(e, 0, 29, 9, 6)), e.fillStyle = "#fff";
		for (let t of [-5, 5]) e.beginPath(), m_(e, [t - 3, 24], [t + 3, 24], [t, 30]), e.fill();
	},
	brickPig(e) {
		g_(e), f_(e, "#ffc233", () => m_(e, [-23, -18], [-27, -45], [-11, -32], [0, -48], [11, -32], [27, -45], [23, -18])), h_(e, 0, -27, 4, "#ff3d6e"), e.fillStyle = "#111", e.beginPath(), e.roundRect(-26, -10, 22, 14, 5), e.roundRect(4, -10, 22, 14, 5), e.rect(-6, -8, 12, 4), e.fill(), e.fillStyle = "#ffffff90", e.fillRect(-21, -7, 7, 3), e.fillRect(9, -7, 7, 3);
	},
	woodPig(e) {
		g_(e), v_(e), f_(e, "#e0413a", () => {
			e.moveTo(-28, -14), e.quadraticCurveTo(-24, -45, 0, -45), e.quadraticCurveTo(24, -45, 28, -14), e.closePath();
		}), f_(e, "#fff", () => e.roundRect(-31, -21, 62, 11, 5));
	},
	strawPig(e) {
		g_(e), v_(e), f_(e, "#ffd86b", () => {
			e.moveTo(-19, -18), e.quadraticCurveTo(-17, -43, 0, -43), e.quadraticCurveTo(17, -43, 19, -18), e.closePath();
		}), f_(e, "#ffd86b", () => p_(e, 0, -17, 40, 7)), e.fillStyle = "#5fd0b4", e.fillRect(-17, -29, 34, 6);
	},
	pint(e) {
		f_(e, "#21100a", () => m_(e, [-25, -22], [25, -22], [18, 42], [-18, 42])), f_(e, "#fff1cf", () => {
			e.moveTo(-28, -18), e.bezierCurveTo(-36, -38, -14, -42, -10, -34), e.bezierCurveTo(-4, -48, 14, -44, 13, -34), e.bezierCurveTo(26, -42, 35, -28, 27, -18), e.closePath();
		}), e.strokeStyle = "#ffffff70", e.lineWidth = 5, e.beginPath(), e.moveTo(-15, -8), e.lineTo(-11, 28), e.stroke();
	},
	brick(e) {
		for (let [t, n] of [
			[-40, 6],
			[2, 6],
			[-19, -22]
		]) f_(e, "#e0563f", () => e.roundRect(t, n, 38, 25, 4)), e.fillStyle = "#ffffff50", e.fillRect(t + 5, n + 5, 26, 5);
	},
	log(e) {
		for (let [t, n] of [
			[-20, 16],
			[20, 16],
			[0, -14]
		]) {
			f_(e, "#8a5128", () => p_(e, t, n, 20, 20)), e.lineWidth = 2.5, e.strokeStyle = "#8a5128", h_(e, t, n, 14, "#e8b878");
			for (let r of [9, 4]) e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.stroke();
			e.lineWidth = 4, e.strokeStyle = "#000";
		}
	},
	hay(e) {
		f_(e, "#ffd23f", () => e.roundRect(-38, -20, 76, 50, 10)), e.strokeStyle = "#d99a1c", e.lineWidth = 3;
		for (let t = 0; t < 11; t++) e.beginPath(), e.moveTo(-31 + t * 6, -12 + t % 3 * 5), e.lineTo(-27 + t * 5.5, 18 + t % 2 * 5), e.stroke();
		e.strokeStyle = "#a1430f", e.lineWidth = 5;
		for (let t of [-16, 16]) e.beginPath(), e.moveTo(t, -19), e.lineTo(t, 29), e.stroke();
	},
	hat: __,
	builder(e) {
		g_(e), v_(e), e.save(), e.translate(0, -23), e.scale(.8, .8), __(e), e.restore();
	},
	straw: (e) => y_(e, "#ffe08a", "#f2b632", () => {
		e.strokeStyle = "#d99a1c", e.lineWidth = 2.5;
		for (let t = -28; t < 32; t += 6) e.beginPath(), e.moveTo(t, -8), e.lineTo(t + 3, 42), e.stroke();
		e.strokeStyle = "#000", e.lineWidth = 4;
	}),
	wood: (e) => y_(e, "#c98a4b", "#7a4520", () => {
		e.lineWidth = 2.5;
		for (let t = 4; t < 42; t += 11) e.beginPath(), e.moveTo(-32, t), e.lineTo(32, t), e.stroke();
		e.lineWidth = 4;
	}),
	bricks: (e) => y_(e, "#e0563f", "#5c6784", () => {
		e.strokeStyle = "#ffd9cf", e.lineWidth = 2.5;
		for (let t = 0; t < 5; t++) {
			e.beginPath(), e.moveTo(-32, t * 10), e.lineTo(32, t * 10);
			for (let n = -30 + t % 2 * 9; n < 32; n += 18) e.moveTo(n, t * 10), e.lineTo(n, t * 10 + 10);
			e.stroke();
		}
		e.strokeStyle = "#000", e.lineWidth = 4;
	})
}, x_ = (e, t) => (e % t + t) % t, S_ = (e) => Math.max(0, Math.min(1, e)), C_ = {
	free: "Free spins",
	touchUp: "Fresh paint",
	home: "Big reno",
	mansions: "All brick"
};
function w_(e, t, n, r, i) {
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
		let o = x_(a * 97 + r * (.02 + i * .5), t + 40) - 20, s = 30 + x_(a * 67, n - 60) + Math.sin(r / 300 + a) * 12;
		e.save(), e.translate(o, s), e.rotate(r / 260 + a), e.fillStyle = a % 2 ? "#ffa24b" : "#ffe08a", e.beginPath(), e.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2), e.fill(), e.restore();
	}
}
function T_(e, t, n, r, i, a = "#fff") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .28, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function E_(e, t, { total: n, text: r }) {
	T_(e, String(n), t / 2, 36, 44, "#ffe927"), T_(e, r, t / 2, 72, 18);
}
var e1 = [
	"",
	"#ffd23f",
	"#b9743a",
	"#f0503a"
];
function t1(e, t, n, r, i, a) {
	let o = Math.max(0, 1 - a / 350), s = r * (.1 + o * .12);
	e.lineWidth = s, e.strokeStyle = "#000", e.strokeRect(t + s / 2, n + s / 2, r - s, r - s), e.lineWidth = s - 3, e.strokeStyle = o > .6 ? "#fff" : e1[i], e.strokeRect(t + s / 2, n + s / 2, r - s, r - s);
}
function n1(e, t, n, r, i, a) {
	let { rows: o, turned: s, symbolAt: c, spinning: l, landedFor: u, tense: d, wins: f, hot: p, frames: m, builtFor: h, thrown: g, throwing: _, sign: v } = a, y = l.some(Boolean);
	w_(e, t, n, i, +!!y);
	let b = Math.min((t - 34) / 5, (n - (a.hud ? 164 : 138)) / o, 132), x = b * 5, S = b * o, C = (t - x) / 2, w = Math.min(n - S - 26, (n - S) / 2 + (a.hud ? 60 : 42));
	e.strokeStyle = "#000", e.lineJoin = e.lineCap = "round";
	let T = d >= 0 || p ? 1 : .55, E = t * (a.hud ? .76 : .5), ee = g.length ? "builder" : "wolf";
	e.drawImage(d_(ee, 92 * r), E - 46 + (d >= 0 ? Math.sin(i / 40) * 2 : 0), w - 52 - 92 * (g.length ? .95 : T * .72) + Math.sin(i / 500) * 3, 92, 92), e.lineWidth = 4, e.fillStyle = "#a3492c", e.beginPath(), e.moveTo(C - 15, w - 8), e.lineTo(C + 26, w - 54), e.lineTo(C + x - 26, w - 54), e.lineTo(C + x + 15, w - 8), e.closePath(), e.fill(), e.stroke(), e.fillStyle = "#8a5128", e.beginPath(), e.roundRect(C - 11, w - 10, x + 22, S + 22, 12), e.fill(), e.stroke(), e.fillStyle = "#2a1408", e.beginPath(), e.roundRect(C + x * .17, w - 47, x * .66, 34, 9), e.fill(), e.stroke(), T_(e, v, t / 2, w - 29, Math.min(24, x * 1.05 / Math.max(8, v.length)), "#ffe927");
	for (let t = 0; t < 14; t++) {
		let n = f.length || d >= 0 ? Math.floor(i / 90 + t) % 2 == 0 : Math.floor(i / 160) % 4 == t % 4;
		for (let r of [w - 5, w + S + 6]) e.fillStyle = n ? "#ffe927" : "#c07a3e", e.beginPath(), e.arc(C + (t + .5) / 14 * x, r, 2.8, 0, Math.PI * 2), e.fill();
	}
	e.save(), e.beginPath(), e.roundRect(C, w, x, S, 8), e.clip();
	let te = e.createLinearGradient(0, w, 0, w + S);
	te.addColorStop(0, "#e6cf9f"), te.addColorStop(.2, "#fff8e3"), te.addColorStop(.8, "#fff8e3"), te.addColorStop(1, "#e6cf9f"), e.fillStyle = te, e.fillRect(C, w, x, S);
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
			e.drawImage(d_(d, b * .9 * r), n + (b - x) / 2, g + (b - x * S) / 2, x, x * S), e.globalAlpha = 1;
		}
		t && (e.fillStyle = "rgba(80,40,10,.35)", e.fillRect(n - 1, w, 2, S));
	}
	m?.forEach((t, n) => {
		t && t1(e, C + n % 5 * b, w + Math.floor(n / 5) * b, b, t, h[n]);
	}), e.restore(), e.lineWidth = 4, e.strokeStyle = "#000", e.beginPath(), e.roundRect(C, w, x, S, 8), e.stroke(), g.forEach((t, n) => {
		let i = S_(_ * 1.6 - n * .12);
		if (!i) return;
		let a = E + (C + (t % 5 + .5) * b - E) * i, o = w - 80 + (w + (Math.floor(t / 5) + .5) * b - w + 80) * i - Math.sin(i * Math.PI) * 60;
		e.save(), e.translate(a, o), e.rotate((1 - i) * 9), e.drawImage(d_("hat", b * .9 * r), -b * .45, -b * .45, b * .9, b * .9), e.restore();
	}), a.hud && E_(e, t, a.hud);
}
function r1(e, t, n, r, i, a, o, s, c) {
	w_(e, t, n, i, 0), e.fillStyle = `rgba(8,6,40,${S_(a / a_.length) * .75})`, e.fillRect(0, 0, t, n);
	let l = Math.min(t * .6, 260), u = t * .6 - l / 2, d = n * .62, f = (e) => d - (e - a) * 50;
	e.lineWidth = 4, e.lineJoin = "round", e.strokeStyle = "#000";
	let p = f(-.5);
	p < n && (e.fillStyle = "#5fae5c", e.fillRect(0, p, t, n - p), e.beginPath(), e.moveTo(0, p), e.lineTo(t, p), e.stroke());
	let m = f(a_.length - .5);
	m > -90 && (e.fillStyle = "#ff61a8", e.beginPath(), e.moveTo(u - 18, m), e.lineTo(u + l / 2, m - 76), e.lineTo(u + l + 18, m), e.closePath(), e.fill(), e.stroke()), a_.forEach(({ prize: t }, r) => {
		let c = f(r) - 25;
		if (c > n || c < -50) return;
		let d = Math.round(a) === r;
		e.globalAlpha = o && !d ? .45 : 1, e.fillStyle = d && (!o || Math.floor(i / 120) % 2) ? "#ffe927" : typeof t == "number" ? t >= 250 ? "#ffc233" : t >= 100 ? "#70acfe" : "#fff1cf" : o_(t) ? "#5fd0b4" : t === "grand" ? "#ff6161" : "#ff9cdd", e.fillRect(u, c, l, 50), e.strokeRect(u, c, l, 50);
		for (let t of [u + 13, u + l - 25]) e.fillStyle = d ? "#fff" : "#33406e", e.fillRect(t, c + 14, 12, 20), e.lineWidth = 2, e.strokeRect(t, c + 14, 12, 20), e.lineWidth = 4;
		T_(e, function(e, t) {
			return typeof e == "number" ? String(e * t) : o_(e) ? C_[e] : `${e} ${s_(e) * t}`;
		}(t, s).toUpperCase(), u + l / 2, c + 25, d ? 26 : 21), e.globalAlpha = 1;
	}), e.save(), e.translate(u - 32, d + Math.sin(a * Math.PI * 2) * 4), e.rotate(o ? 0 : Math.sin(a * Math.PI * 2) * .12), e.drawImage(d_("wolf", 96 * r), -48, -48, 96, 96), e.restore(), e.fillStyle = "rgba(8,6,40,.85)", e.fillRect(0, 0, t, 90), E_(e, t, c);
}
var i1 = [
	"straw",
	"straw",
	"wood",
	"bricks"
];
function a1(e, t, n, r, i, { levels: a, opened: o }, s) {
	let c = [...o.values()].some((e) => e.for < 350);
	w_(e, t, n, i, c ? 2 : 0);
	let l = a.length / 5, u = Math.min((t - 20) / 5, (n - 106) / l, 132), d = (t - u * 5) / 2, f = n - 96 - u * l, p = 92 + Math.min(f * .2, 40);
	a.forEach((t, n) => {
		let r = d + n % 5 * u, i = p + Math.floor(n / 5) * u, a = o.get(n);
		e.lineWidth = 3, e.fillStyle = a ? "#ffe927" : t ? "#6fae5c" : "#3f7a4a", e.strokeStyle = "#000", e.beginPath(), e.roundRect(r + 2, i + 2, u - 4, u - 4, 10), e.fill(), e.stroke(), a && T_(e, a.text, r + u / 2, i + u / 2, Math.min(u * .36, u * 1.7 / a.text.length), "#fff");
	}), a.forEach((i, a) => {
		let s = (o.get(a)?.for ?? 0) / 480;
		if (!i || s >= 1) return;
		let c = u * .84;
		e.save(), e.translate(d + (a % 5 + .5) * u + s * t * .7, p + (Math.floor(a / 5) + .5) * u - s * n * .45), e.rotate(s * 7), e.drawImage(d_(i1[i], c * r), -c / 2, -c / 2, c, c), e.restore();
	});
	let m = Math.min(170, f * .95);
	if (m > 60) {
		let a = n - m * .48;
		if (c) {
			e.strokeStyle = "#fff", e.lineCap = "round";
			for (let r = 0; r < 14; r++) {
				let o = x_(i / 380 + r * .381, 1), s = -.35 - r / 13 * 1.5, c = m * .4 + o * n * .5;
				e.globalAlpha = (1 - o) * .8, e.lineWidth = 3 + r % 3 * 2, e.beginPath(), e.moveTo(t * .24 + Math.cos(s) * c, a + Math.sin(s) * c), e.lineTo(t * .24 + Math.cos(s) * (c + 36), a + Math.sin(s) * (c + 36)), e.stroke();
			}
			e.globalAlpha = 1;
		}
		e.save(), e.translate(t * .24, a), e.rotate(c ? -.2 : 0);
		let o = c ? 1.06 + Math.sin(i / 30) * .03 : 1;
		e.drawImage(d_("wolf", m * r), -m / 2 * o, -m / 2 * o, m * o, m * o), e.restore();
	}
	E_(e, t, s);
}
// games/blow-the-shack/SymbolPicture.vue
var o1 = /* @__PURE__ */ eo({
	__name: "SymbolPicture",
	props: { symbol: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ H();
		return go(() => n.value?.getContext("2d")?.drawImage(d_(t.symbol, 96), 0, 0)), (e, t) => (G(), K("canvas", {
			ref_key: "canvas",
			ref: n,
			width: "96",
			height: "96",
			"aria-hidden": "true"
		}, null, 512));
	}
}), s1 = {
	role: "dialog",
	"aria-modal": "true",
	"aria-label": "Prizes",
	class: "flex h-[88svh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border-[3px] border-b-0 border-black bg-[#0d1b46] lg:h-[80svh] lg:rounded-b-3xl lg:border-b-[3px] text-white"
}, c1 = { class: "flex items-center justify-between px-4 pt-3" }, l1 = { class: "text-sm font-bold" }, u1 = {
	class: "mx-4 mt-3 grid shrink-0 grid-cols-3 rounded-2xl border-[3px] border-black bg-black/40 p-1",
	role: "tablist"
}, d1 = ["aria-selected", "onClick"], f1 = ["aria-label"], p1 = { class: "overflow-hidden rounded-2xl border-[3px] border-black bg-[#fff1cf] text-black ring-4 ring-[#8a4f2a] ring-inset" }, m1 = { class: "w-full table-fixed text-center tabular-nums" }, h1 = { class: "bg-[#8a4f2a] text-white" }, g1 = { class: "py-0.5 pl-4" }, _1 = { class: "mt-3 flex items-center gap-3" }, v1 = { class: "rounded-2xl border-[3px] border-black bg-[#fff1cf] p-3 text-black" }, y1 = { class: "flex items-center gap-3" }, b1 = { class: "font-tusker-7600 text-2xl leading-none uppercase" }, x1 = { class: "mt-1 grid grid-cols-3 gap-2 text-center text-sm" }, S1 = {
	viewBox: "0 0 60 48",
	class: "mx-auto h-14",
	stroke: "#000",
	"stroke-width": "3",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, C1 = ["fill"], w1 = ["fill"], T1 = { class: "mt-2 text-sm" }, E1 = { class: "mt-3 rounded-2xl border-[3px] border-black bg-pinky p-3 text-black" }, e0 = { class: "flex items-center gap-3" }, t0 = { class: "font-tusker-7600 text-2xl leading-none uppercase" }, n0 = {
	key: 2,
	class: "mx-auto max-w-sm"
}, r0 = {
	class: "mx-3 border-x-4 border-black text-black",
	"aria-label": "Floors, from the top, with the chance of stopping there"
}, i0 = { class: "min-w-0 flex-1 leading-tight" }, a0 = {
	key: 0,
	class: "block font-tusker-7600 text-xl leading-none uppercase"
}, o0 = {
	key: 1,
	class: "block text-xs"
}, s0 = {
	key: 2,
	class: "text-lg tabular-nums"
}, c0 = {
	key: 0,
	class: "font-tusker-7600 text-2xl leading-none tabular-nums"
}, l0 = { class: "w-14 text-right text-sm tabular-nums" }, u0 = /* @__PURE__ */ eo({
	__name: "PrizeSheet",
	props: { bet: {} },
	emits: ["close"],
	setup(e) {
		let t = e, n = [
			"Symbols",
			"Bonuses",
			"Mansion"
		], r = /* @__PURE__ */ H("Symbols"), i = [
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
		}, s = a_.reduce((e, t) => e + t.weight, 0), c = (e) => e.toLocaleString("en-CA"), l = [...a_].reverse().map(({ prize: e, weight: n }) => {
			let r = o_(e);
			return {
				prize: e,
				name: r ? C_[e] : typeof e == "string" ? e : "",
				perk: r ? a[e] : "",
				won: r ? "" : c(s_(e) * t.bet),
				color: r ? "bg-purpley" : typeof e == "string" ? o[e] : "bg-[#fff1cf]",
				chance: `${Number((n / s * 100).toPrecision(2))}%`
			};
		});
		return (t, a) => (G(), K("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: a[2] ||= am((e) => t.$emit("close"), ["self"])
		}, [q("div", s1, [
			q("div", c1, [q("div", null, [a[3] ||= q("h2", { class: "font-tusker-7600 text-3xl leading-none text-yellowy uppercase [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill]" }, "Prizes", -1), q("p", l1, "In coins, for a bet of " + z(e.bet), 1)]), q("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black bg-white px-4 font-black text-black",
				onClick: a[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			q("div", u1, [(G(), K(W, null, ns(n, (e) => q("button", {
				key: e,
				type: "button",
				role: "tab",
				class: F(["min-h-11 rounded-xl font-black", r.value === e ? "bg-yellowy text-black" : "text-white"]),
				"aria-selected": r.value === e,
				onClick: (t) => r.value = e
			}, z(e), 11, d1)), 64))]),
			(G(), K("div", {
				key: r.value,
				role: "tabpanel",
				"aria-label": r.value,
				class: "mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] font-bold"
			}, [r.value === "Symbols" ? (G(), K(W, { key: 0 }, [
				q("div", p1, [q("table", m1, [q("thead", h1, [q("tr", null, [a[4] ||= q("th", { class: "py-1.5 pl-3 text-left text-sm" }, "Reels in a row", -1), (G(), K(W, null, ns(3, (e) => q("th", {
					key: e,
					class: "w-[22%] font-tusker-7600 text-xl font-normal"
				}, z(e + 2), 1)), 64))])]), q("tbody", null, [(G(!0), K(W, null, ns(U(r_), (t, n) => (G(), K("tr", {
					key: n,
					class: "border-t-2 border-[#8a4f2a]/25 first:border-t-0"
				}, [q("td", g1, [J(o1, {
					symbol: n,
					class: "size-11"
				}, null, 8, ["symbol"])]), (G(!0), K(W, null, ns(t, (t, n) => (G(), K("td", {
					key: n,
					class: F(n === 2 ? "font-tusker-7600 text-2xl" : "text-lg")
				}, z(c(t * e.bet / 10)), 3))), 128))]))), 128))])])]),
				a[6] ||= q("p", { class: "mt-3 text-sm" }, "Start from the left reel. Every way to line up a symbol pays.", -1),
				q("div", _1, [J(o1, {
					symbol: "wild",
					class: "size-14 shrink-0"
				}), a[5] ||= q("p", { class: "text-sm" }, "The wild house stands in for any symbol except hats and wolves.", -1)])
			], 64)) : r.value === "Bonuses" ? (G(), K(W, { key: 1 }, [
				q("section", v1, [
					q("div", y1, [J(o1, {
						symbol: "hat",
						class: "size-14 shrink-0"
					}), q("div", null, [q("h3", b1, z(U(6)) + " hats", 1), q("p", null, z(U(6)) + " free spins", 1)])]),
					a[8] ||= q("p", { class: "mt-2 text-sm" }, "Each hat upgrades the house on its spot:", -1),
					q("ol", x1, [(G(), K(W, null, ns(i, (e) => q("li", { key: e.name }, [(G(), K("svg", S1, [
						q("path", {
							d: "M10 22h40v23H10z",
							fill: e.color
						}, null, 8, C1),
						q("path", {
							d: "M4 23 30 4l26 19z",
							fill: e.color
						}, null, 8, w1),
						a[7] ||= q("path", {
							d: "M25 31h10v14H25z",
							fill: "#3a1d0c"
						}, null, -1)
					])), Y(" " + z(e.name), 1)])), 64))]),
					a[9] ||= q("p", { class: "mt-2 text-sm" }, "Then the wolf blows them all down, and you win what's inside. Better houses hide bigger prizes.", -1),
					q("p", T1, z(U(3)) + " hats in one free spin add another spin. The builder pig can throw in extra hats.", 1)
				]),
				q("section", E1, [
					q("div", e0, [J(o1, {
						symbol: "wolf",
						class: "size-14 shrink-0"
					}), q("div", null, [q("h3", t0, z(U(3)) + " wolves", 1), a[10] ||= q("p", null, "Mansion climb", -1)])]),
					a[11] ||= q("p", { class: "mt-2 text-sm" }, "You win the floor where he stops. A brick house can hide another climb.", -1),
					q("button", {
						type: "button",
						class: "mt-2 min-h-11 w-full rounded-xl border-[3px] border-black bg-white font-black",
						onClick: a[1] ||= (e) => r.value = "Mansion"
					}, "See every floor")
				]),
				a[12] ||= q("p", { class: "mt-3 text-sm" }, "About 96% of all bets comes back as prizes over time. For bought bonuses, 94 to 96%.", -1)
			], 64)) : (G(), K("div", n0, [
				a[13] ||= q("svg", {
					viewBox: "0 0 320 64",
					class: "block w-full",
					"aria-hidden": "true"
				}, [
					q("path", {
						d: "M236 40V8h26v44",
						fill: "#8a4f2a",
						stroke: "#000",
						"stroke-width": "4"
					}),
					q("path", {
						d: "M4 62 160 4l156 58z",
						fill: "#c2452f",
						stroke: "#000",
						"stroke-width": "4",
						"stroke-linejoin": "round"
					}),
					q("circle", {
						cx: "160",
						cy: "39",
						r: "11",
						fill: "#ffe927",
						stroke: "#000",
						"stroke-width": "4"
					})
				], -1),
				q("ol", r0, [(G(!0), K(W, null, ns(U(l), (e) => (G(), K("li", {
					key: e.prize,
					class: F(["flex items-center gap-2 border-b-[3px] border-black px-3", [e.color, e.name ? "min-h-12 py-1" : "h-9"]])
				}, [
					q("span", i0, [
						e.name ? (G(), K("span", a0, z(e.name), 1)) : X("", !0),
						e.perk ? (G(), K("span", o0, z(e.perk), 1)) : X("", !0),
						e.name ? X("", !0) : (G(), K("span", s0, z(e.won), 1))
					]),
					e.name && e.won ? (G(), K("span", c0, z(e.won), 1)) : X("", !0),
					q("span", l0, z(e.chance), 1)
				], 2))), 128))]),
				a[14] ||= q("div", { class: "h-3 rounded-sm border-[3px] border-black bg-[#2f7d5b]" }, null, -1),
				a[15] ||= q("p", { class: "mt-2 text-sm" }, "On the right: the chance he stops on that floor.", -1)
			]))], 8, f1))
		])]));
	}
}), d0 = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, f0 = ["aria-pressed"], p0 = { class: "w-full max-w-xs rounded-2xl border-[3px] border-black bg-white p-3 text-center font-bold shadow-cartoon" }, m0 = { class: "relative mx-auto flex w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col gap-3 p-4 text-center" }, h0 = { class: "flex h-20 gap-2" }, g0 = ["aria-pressed"], _0 = { class: "block text-2xl tabular-nums" }, v0 = ["disabled"], y0 = ["disabled"], b0 = .024, x0 = 25, S0 = /* @__PURE__ */ eo({
	__name: "BlowTheShackPage",
	props: { api: {} },
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Match a symbol on 3 or more reels in a row, from the left.",
			"6 hard hats: free spins that build houses, then the wolf blows them down for the prizes.",
			"3 wolves: climb the mansion. The higher he gets, the more you win."
		], r = e, i = t, a = /* @__PURE__ */ H("idle"), o = /* @__PURE__ */ H(n_[0]), s = /* @__PURE__ */ H(0), c = /* @__PURE__ */ H(), l = /* @__PURE__ */ H(""), u = /* @__PURE__ */ H(!1), d = /* @__PURE__ */ H(0), f = /* @__PURE__ */ H(!1), p = /* @__PURE__ */ H(!1), m = /* @__PURE__ */ H(!1), h = /* @__PURE__ */ H(), g = /* @__PURE__ */ H(), _ = /* @__PURE__ */ H(), v = e_(), y = [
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
		], C, w = vm(), T, E = 0, ee = !1, te = -1, D = [], O = "Good luck!", k, A = 0, ne = 0, j = "reels", M = 0, re = 3, ie, ae, oe, se = [], ce = [], le = {
			floor: 0,
			length: 0
		}, N = 0, P = /* @__PURE__ */ new Map(), ue = 0, de = 0, I = 0, fe = 0, pe = [], me = 0, L = (e) => new Promise((t) => pe.push({
			until: me + e,
			done: t
		})), he = td(() => a.value === "spinning" ? "Stop" : a.value === "bonus" ? f.value ? "Fast!" : "Speed up" : `Spin ${o.value}`);
		function R(e, t = 1500) {
			c.value = {
				key: ++ue,
				text: e
			}, clearTimeout(de), de = window.setTimeout(() => c.value = void 0, t);
		}
		function ge() {
			C = void 0, ee = !1, D = [];
			for (let e of x) e.spinning = !0, e.length = 0;
			v.tone(180, 420, .18, .12);
		}
		let _e = (e) => new Promise((t) => {
			C = {
				symbols: e,
				done: t
			}, be();
		}), ve = (e, t) => e.filter((e) => e === t).length, ye = (e, t) => !oe && (e >= 2 || t === 5);
		function be() {
			if (!C) return;
			let e = ee || m.value, t = me + (ee ? 60 : e ? 130 : 380), n = 0, r = 0;
			x.forEach((i, a) => {
				let o = C.symbols[a];
				if (i.spinning) {
					t += ee ? 70 : ye(n, r) ? 1100 : e ? 80 : 210, i.from = i.turned, i.length = t - me, i.stopAt = t, i.to = Math.ceil(i.turned + Math.max(3, b0 * i.length / 2)), i.faces = new Map([...i.faces].filter(([e]) => e <= i.turned + 1));
					for (let [e, t] of b(o, i.to)) i.faces.set(e, t);
				}
				n += ve(o, "wolf"), r += ve(o, "hat");
			});
		}
		function xe() {
			d.value = d.value ? 0 : x0, d.value && a.value === "idle" && B();
		}
		async function B(e) {
			p.value = u.value = !1, a.value === "idle" && (!e && d.value && d.value--, await V(e), d.value && (await L((D.length ? 1e3 : 350) / (m.value ? 2 : 1)), d.value && a.value === "idle" && B()));
		}
		async function V(e) {
			v.unlock(), Ce(), l.value = "", c.value = void 0;
			let t = l_(o.value, e);
			if (l.value = w?.refuse(t) ?? "", l.value) return d.value = 0, i("feel", "error");
			a.value = "spinning", O = "Good luck!", E = o.value, s.value -= t, T = w?.play(t_.title, t), ge(), i("feel", "light");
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
			await _e(m), p.thrown.length && await Se(p);
			let { acts: g } = p, _ = p.won - g.reduce((e, t) => e + t.won, 0);
			(function(e, t) {
				D = e, te = -1, t && (s.value += t, T?.win(t), k = {
					to: t,
					at: me,
					length: Math.min(1400, 300 + t / E * 120)
				}, A = 0);
			})(p.wins, _), g.length ? (a.value = "bonus", ie = g[0].kind === "climb" ? "wolf" : "hat", R(`${ve(p.reels.flat(), ie)} ${ie === "wolf" ? "wolves" : "hats"}!`, 1600), eh(h.value, 12), v.win(!0), v.tone(90, 45, .8, .3, "sawtooth"), i("feel", "success"), await L(1700), Ce(), await Te(g, t), T?.done(), f.value = !1, a.value = "idle") : (_ ? we(_) : O = "Spin again!", T?.done(), a.value = "idle");
		}
		async function Se(e) {
			R("Builder pig!", 1100), ce = e.thrown.map((e) => e.spot), M = me, ce.forEach((e, t) => v.tone(500 + t * 90, 900 + t * 90, .16, .12, "triangle", .1 + t * .1)), i("feel", "success"), await L(1100), x.forEach((t, n) => t.faces = b(e.reels[n], t.turned)), ce = [], eh(h.value, 6), v.tone(150, 60, .14, .3, "square");
		}
		function Ce() {
			k && (O = `Win ${k.to}`), k = void 0;
		}
		function we(e) {
			let t = e / E;
			t >= 10 ? (R(t >= 50 ? "Monster win!" : "Big win!", 2200), _.value?.burst(.5, .5, t >= 50 ? 320 : 200), eh(h.value, 14), v.win(!0), i("feel", "success")) : t > 1 && (_.value?.burst(.5, .55, 24 + t * 12), v.win(), i("feel", "success"));
		}
		async function Te(e, t) {
			ae = {
				total: 0,
				text: ""
			};
			let n = e.reduce((e, t) => e + t.won, 0);
			for (let [t, n] of e.entries()) n.kind === "climb" ? (t && (R(`Combo ${e.slice(0, t + 1).filter((e) => e.kind === "climb").length}x!`, 1300), v.win(!0)), await Ee(n)) : await et(n), v.hush();
			ae.text = "Total win", s.value += n, T?.win(n), n >= Math.max(t * 1.5, E * 10) ? we(n) : (R(`+${n}`, 1700), n > t && (_.value?.burst(.5, .4, 90), v.win()), i("feel", "success")), await L(2300), O = `Win ${n}`, ae = oe = ie = void 0, D = [], re !== 3 && (re = 3, x.forEach((e) => e.faces.clear())), j = "reels";
		}
		async function Ee({ floor: e, won: t }) {
			j = "climb", M = me, N = 0, le = {
				floor: e,
				length: 1500 + e * 260
			}, ae.text = "How high will he climb?", await L(le.length + 250);
			let { prize: n } = a_[e];
			ae.text = o_(n) ? "Let the pigs build!" : "What a view!", ae.total += t, R(o_(n) ? `${C_[n]}!` : typeof n == "number" ? `+${t}` : `${n}! +${t}`, 1600);
			let r = o_(n) || t >= E * 20;
			_.value?.burst(.5, .4, t >= E * 200 ? 400 : r ? 200 : 60), r && eh(h.value, 14), v.win(r), i("feel", "success"), await L(1800);
		}
		async function et({ kind: e, start: t, spins: n, houses: r }) {
			j = "reels", ie = void 0, D = [], oe = t.map(() => 0), se = t.map(() => -9999), re * 5 !== t.length && (re = t.length / 5, x.forEach((e) => e.faces.clear())), O = `${C_[e]}!`;
			let a = 6;
			ae.text = `${a} spins left`, await L(350), tt(t), await L(900);
			for (let e of n) a--, ae.text = a ? `${a} spin${a > 1 ? "s" : ""} left` : "Last spin!", O = "Hats build houses!", ge(), await L(220), await _e(e.reels), tt(e.frames), e.more && (a++, ae.text = `${a} spin${a > 1 ? "s" : ""} left`, R("+1 spin!", 900), v.win()), D = e.wins, e.won && (ae.total += e.won, O = `Win ${e.won}`, v.tick(Math.min(12, Math.round(e.won / E * 4)), .12), e.won > E && (_.value?.burst(.5, .6, Math.min(200, 20 + e.won / E * 15)), v.win(e.won >= E * 10))), await L(e.more ? 1e3 : e.won ? 800 : 350);
			j = "houses", P = /* @__PURE__ */ new Map(), ae.text = "Huff… and puff!", v.tone(120, 420, .8, .12, "sine"), await L(1e3);
			let o = [...r].sort((e, t) => oe[e.spot] - oe[t.spot]);
			for (let [e, { spot: t, prize: n, won: r }] of o.entries()) {
				let a = oe[t] === 3;
				a && (v.heartbeat(), await L(420)), P.set(t, {
					text: n === "climb" ? "Climb!" : typeof n == "number" ? `+${r}` : n.toUpperCase(),
					at: me
				}), ae.total += r, v.crowd(.25), v.tick(Math.min(e, 14), .13), i("feel", "light"), a && (eh(h.value, 6), _.value?.burst(.5, .4, n === "climb" ? 200 : 30)), typeof n == "string" && (R(n === "climb" ? "Climb again!" : `${n}! +${r}`, 1300), v.win(!0), i("feel", "success"), await L(1100)), await L(a ? 480 : 190);
			}
			v.crowd(0), await L(700);
		}
		function tt(e) {
			let t = [...e.keys()].filter((t) => e[t] !== oe[t]);
			if (!t.length) return;
			let n = t.some((t) => e[t] === 3);
			for (let e of t) se[e] = me;
			oe = [...e], t.forEach((t, n) => v.tone(240 * e[t], 90, .09, .2, "square", n * .05)), n && (v.tick(10, .14), eh(h.value, 7)), i("feel", n ? "success" : "light");
		}
		function nt(e) {
			let t = 0, n = 0;
			if (te = -1, x.forEach((r, a) => {
				let o = C?.symbols[a] ?? [];
				if (r.spinning) {
					if (!C || !r.length) {
						r.turned += b0 * e;
						return;
					}
					ye(t, n) && te < 0 && !ee && (te = a);
					let s = Math.min(1, 1 - (r.stopAt - me) / r.length);
					if (r.turned = r.from + (r.to - r.from) * (1 - (1 - s) ** 2), s < 1) return;
					r.turned = r.to, r.spinning = !1, r.landedAt = me, r.faces = b(o, r.to), v.tone(150, 60, .1, .24, "sine");
					let c = ve(o, "wolf") * 2 + ve(o, "hat");
					c && v.tick(3 + c + a, .12), ve(o, "wolf") && !oe && eh(h.value, 4), i("feel", "light");
				}
				t += ve(o, "wolf"), n += ve(o, "hat");
			}), te >= 0 ? (O = t >= 2 ? "One more wolf…" : "One more hat…", v.hum(180 + te * 40 + Math.sin(me / 60) * 14, .05), me > ne && (ne = me + 380, v.heartbeat(), i("feel", "light"))) : v.hush(), C && x.every((e) => !e.spinning)) {
				let { done: e } = C;
				C = void 0, te = -1, v.hush(), e();
			}
		}
		function rt(e) {
			I = requestAnimationFrame(rt);
			let t = Math.min(50, Math.max(0, e - fe));
			fe = e, f.value && (t *= 3), me += t;
			let n = pe.filter((e) => e.until <= me);
			if (pe = pe.filter((e) => e.until > me), n.forEach((e) => e.done()), x.some((e) => e.spinning) && nt(t), k) {
				let e = Math.min(1, (me - k.at) / k.length);
				O = `Win ${Math.round(k.to * (1 - (1 - e) ** 2))}`, e * 12 > A && v.tick(A++, .05), e === 1 && Ce();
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
				me
			];
			if (j === "climb") {
				let e = Math.min(1, (me - M) / le.length), t = le.floor * (1 - (1 - e) ** 2.4);
				Math.round(t) > N && (N = Math.round(t), v.tick(N, .12), i("feel", "light")), r1(...l, t, e === 1, E, ae);
			} else if (j === "houses") {
				let e = new Map([...P].map(([e, t]) => [e, {
					text: t.text,
					for: me - t.at
				}]));
				a1(...l, {
					levels: oe,
					opened: e
				}, ae);
			} else n1(...l, {
				rows: re,
				turned: x.map((e) => e.turned),
				symbolAt: (e, t) => x[e].faces.get(t) ?? function(e) {
					let t = S[(e % S.length + S.length) % S.length];
					return t === "wolf" && oe ? "pint" : t;
				}(t * 7 + e * 4),
				spinning: x.map((e) => e.spinning),
				landedFor: x.map((e) => me - e.landedAt),
				tense: te,
				wins: D,
				hot: ie,
				frames: oe,
				builtFor: se.map((e) => me - e),
				thrown: ce,
				throwing: (me - M) / 1e3,
				sign: O,
				hud: ae
			});
		}
		function it() {
			document.hidden && (v.hush(), d.value = 0);
		}
		return go(() => {
			I = requestAnimationFrame(rt), document.addEventListener("visibilitychange", it);
		}), yo(() => {
			cancelAnimationFrame(I), clearTimeout(de), T?.leave(), document.removeEventListener("visibilitychange", it), v.close();
		}), (e, t) => (G(), K("div", d0, [
			J(Tg, {
				sound: U(v),
				game: U(t_),
				"how-to": n,
				quiet: a.value === "bonus"
			}, {
				default: ra(() => [rs(e.$slots, "header", {}, () => [t[10] ||= q("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Blow the Shack", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			]),
			J(tg, { keys: "Space to spin" }),
			q("div", {
				ref_key: "box",
				ref: h,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#0d1b46]"
			}, [
				q("canvas", {
					ref_key: "canvas",
					ref: g,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Slot machine"
				}, null, 512),
				q("p", {
					class: F(["absolute top-2 left-2 rounded-full border-[3px] border-black px-3 text-lg font-black tabular-nums", s.value > 0 ? "bg-greeny" : s.value < 0 ? "bg-reddy" : "invisible"]),
					"aria-label": "Up or down so far"
				}, z(s.value > 0 ? `+${s.value}` : s.value), 3),
				c.value ? (G(), K("p", {
					key: c.value.key,
					class: "pointer-events-none absolute inset-x-0 top-[38%] z-30 text-center",
					"aria-live": "polite"
				}, [ia((G(), K("span", { class: F(["inline-block font-tusker-7600 leading-none text-yellowy uppercase [-webkit-text-stroke:12px_#000] [paint-order:stroke_fill]", c.value.text.length > 9 ? "text-6xl" : "text-8xl"]) }, [Y(z(c.value.text), 1)], 2)), [[U(nh), c.value.key]])])) : X("", !0),
				J(rh, {
					ref_key: "confetti",
					ref: _
				}, null, 512),
				a.value === "bonus" ? X("", !0) : (G(), K("button", {
					key: 1,
					type: "button",
					class: F(["absolute top-2 right-2 min-h-11 rounded-full border-[3px] border-black px-3 font-black", m.value ? "bg-yellowy" : "bg-white"]),
					"aria-pressed": m.value,
					onClick: t[0] ||= (e) => m.value = !m.value
				}, " Turbo ", 10, f0)),
				p.value ? (G(), K("div", {
					key: 2,
					class: "absolute inset-0 z-30 flex items-center justify-center bg-black/60 p-4",
					role: "dialog",
					"aria-label": "Buy a bonus",
					onClick: t[4] ||= am((e) => p.value = !1, ["self"])
				}, [q("div", p0, [
					t[11] ||= q("p", { class: "font-tusker-7600 text-3xl uppercase" }, "Buy a bonus?", -1),
					t[12] ||= q("p", { class: "text-sm" }, "It can pay less than it costs.", -1),
					q("button", {
						type: "button",
						class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-yellowy text-lg font-black",
						onClick: t[1] ||= (e) => B("free")
					}, " Free spins for " + z(U(l_)(o.value, "free")), 1),
					q("button", {
						type: "button",
						class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-pinky text-lg font-black",
						onClick: t[2] ||= (e) => B("climb")
					}, " Mansion climb for " + z(U(l_)(o.value, "climb")), 1),
					q("button", {
						type: "button",
						class: "mt-1 min-h-11 w-full font-black",
						onClick: t[3] ||= (e) => p.value = !1
					}, "No thanks")
				])])) : X("", !0)
			], 512),
			q("div", m0, [
				J(ah, { text: l.value }, null, 8, ["text"]),
				J(Tm, {
					modelValue: o.value,
					"onUpdate:modelValue": t[6] ||= (e) => o.value = e,
					bets: U(n_),
					disabled: a.value !== "idle" || d.value > 0
				}, {
					default: ra(() => [q("button", {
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
				q("div", h0, [
					q("button", {
						type: "button",
						class: F(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5", d.value ? "bg-reddy" : "bg-white"]),
						"aria-pressed": d.value > 0,
						onClick: xe
					}, [d.value ? (G(), K(W, { key: 0 }, [q("span", _0, z(d.value), 1), t[13] ||= q("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (G(), K(W, { key: 1 }, [t[14] ||= Y("Auto", -1), q("span", { class: "block text-xs" }, z(x0) + " spins")], 64))], 10, g0),
					q("button", {
						type: "button",
						class: F(["min-w-0 flex-1 rounded-2xl border-[3px] border-black font-tusker-7600 text-3xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50", a.value === "spinning" ? "bg-reddy" : "bg-yellowy"]),
						disabled: a.value === "bonus" && f.value,
						"data-key": "Space",
						onClick: t[7] ||= (e) => (a.value === "spinning" ? (ee = !0, be()) : a.value === "bonus" ? f.value = !0 : B(), void 0)
					}, z(he.value), 11, v0),
					q("button", {
						type: "button",
						class: "w-18 shrink-0 rounded-2xl border-[3px] border-black bg-pinky leading-tight font-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
						disabled: a.value !== "idle" || d.value > 0,
						onClick: t[8] ||= (e) => p.value = !0
					}, [...t[15] ||= [Y(" Buy", -1), q("span", { class: "block text-xs" }, "bonus", -1)]], 8, y0)
				])
			]),
			u.value ? (G(), Tl(u0, {
				key: 0,
				bet: o.value,
				onClose: t[9] ||= (e) => u.value = !1
			}, null, 8, ["bet"])) : X("", !0)
		]));
	}
}), C0 = {
	id: "plinko",
	title: "Plinko",
	route: "/plinko"
}, w0 = [
	10,
	20,
	50,
	100
], T0 = [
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
], E0 = (e) => e.filter(Boolean).length, ev = [
	"#ff3d6e",
	"#ff7a3d",
	"#ffc233",
	"#5fd0b4",
	"#70acfe",
	"#a98bff"
], tv = (e) => ev[Math.min(e, 10 - e)];
function nv(e, t) {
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
var rv = /* @__PURE__ */ new Map();
function iv(e) {
	let t = rv.get(e);
	if (!t) {
		t = document.createElement("canvas"), t.width = t.height = 64;
		let n = t.getContext("2d"), r = n.createRadialGradient(32, 32, 0, 32, 32, 32);
		r.addColorStop(0, e), r.addColorStop(.35, `${e}88`), r.addColorStop(1, `${e}00`), n.fillStyle = r, n.fillRect(0, 0, 64, 64), rv.set(e, t);
	}
	return t;
}
function av(e) {
	let t = /* @__PURE__ */ new Map(), n = T0.map(() => ({
		age: 9,
		color: "#ffffff"
	})), r = 0, i = 0, a = 0, o, s = (e, t, n, r, i, a) => {
		e.globalAlpha = Math.max(0, Math.min(1, a)), e.drawImage(iv(i), t - r, n - r, r * 2, r * 2), e.globalAlpha = 1;
	};
	function c(e, t, n) {
		let r = document.createElement("canvas");
		r.width = Math.round(e * n), r.height = Math.round(t * n);
		let i = r.getContext("2d");
		i.scale(n, n);
		let { gap: a, slotTop: o } = nv(e, t), s = e / 2, c = i.createLinearGradient(0, 0, 0, t);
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
				color: tv(e)
			}, T0[e] >= 6 && (r = 1);
		},
		release() {
			i = 1;
		},
		draw(l, u, d, f, p, m) {
			let h = Math.min(.05, Math.max(0, (p - a) / 1e3));
			a = p, r = Math.max(0, r - h / 1.6), i = Math.max(0, i - h * 6);
			let { gap: g, slotHeight: _, slotTop: v, radius: y, mouth: b, peg: x } = nv(u, d), S = u / 2;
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
			l.textAlign = "center", l.textBaseline = "middle", T0.forEach((t, r) => {
				let i = n[r];
				i.age += h;
				let a = tv(r), o = Math.max(0, 1 - i.age / .7), c = S + (r - 5) * g, u = g - 3, d = v + (e ? 0 : Math.sin(Math.min(1, i.age / .35) * Math.PI) * 10);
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
var ov = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, sv = { class: "relative mx-auto flex w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col gap-3 p-4 text-center" }, cv = { class: "flex h-20 gap-2" }, lv = ["aria-pressed"], uv = { class: "block text-2xl tabular-nums" }, dv = ["disabled"], fv = 12, pv = 25, mv = 450, hv = /* @__PURE__ */ eo({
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
		], o = /* @__PURE__ */ H(w0[0]), s = /* @__PURE__ */ H(0), c = /* @__PURE__ */ H(0), l = /* @__PURE__ */ H(0), u = /* @__PURE__ */ H(), d = /* @__PURE__ */ H([]), f = /* @__PURE__ */ H(""), p = /* @__PURE__ */ H(), m = /* @__PURE__ */ H(), h = /* @__PURE__ */ H(), g = vm(), _ = av(Em()), v = e_(), y = [], b = [], x = 0, S = 0, C = 0, w = 0, T = 0, E = 0;
		function ee() {
			c.value = c.value ? 0 : pv, E = 0;
		}
		function te() {
			document.hidden && (c.value = 0);
		}
		async function D() {
			if (y.length >= fv) return;
			if (v.unlock(), f.value = g?.refuse(o.value) ?? "", f.value) return c.value = 0, i("feel", "error");
			let e = {
				bet: o.value,
				ticket: g?.play(C0.title, o.value),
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
		function O(e, t, n) {
			let r = E0(e.drop.path), a = T0[r], o = e.drop.won, s = o - e.bet;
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
			}, clearTimeout(T), T = window.setTimeout(() => u.value = void 0, 1500), h.value?.burst(t / p.value.clientWidth, n / p.value.clientHeight, a >= 30 ? 220 : 110), eh(p.value, a >= 30 ? 16 : 9), v.win(a >= 30), i("feel", "success")) : s > 0 ? (h.value?.burst(t / p.value.clientWidth, n / p.value.clientHeight, 18), v.tone(660, 990, .18, .14), i("feel", "success")) : v.tone(190, 120, .15, .12);
		}
		function k(e) {
			S = requestAnimationFrame(k);
			let t = Math.min(50, Math.max(0, e - C));
			C = e, c.value && e >= E && y.length < fv && (E = e + mv, c.value--, D());
			let n = m.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = n.clientWidth, a = n.clientHeight, o = Math.min(2, window.devicePixelRatio || 1);
			(n.width !== Math.round(i * o) || n.height !== Math.round(a * o)) && (n.width = Math.round(i * o), n.height = Math.round(a * o)), r.setTransform(o, 0, 0, o, 0, 0);
			let { mouth: l, spot: u } = nv(i, a), d = [];
			for (let n of y) {
				let r = n.drop?.path;
				if (n.squash = Math.max(0, n.squash - t / 110), !r) {
					n.x = l.x, n.y = l.y + Math.sin(e / 90) * 2;
					continue;
				}
				let i = (e) => r.slice(0, e).filter(Boolean).length;
				n.hop === 0 && n.t === 0 && _.release();
				let a = i(Math.max(0, n.hop - 1)), o = Math.max(a, n.hop - 1 - a), s = n.hop >= 9 && o >= n.hop - 2 && !Em();
				for (n.t += t / (s ? 330 : 150); n.t >= 1 && n.hop <= 10;) --n.t, n.hop < 10 && (_.hitPeg(n.hop, i(n.hop), n.color), n.squash = 1, v.tick(n.hop, .05)), n.hop++;
				if (n.hop > 10) {
					let e = u(10, E0(r));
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
				for (let [e, t, n] of d) O(e, t, n);
			}
			_.draw(r, i, a, o, e, y), b = b.filter((e) => (e.age += t / 900) < 1), r.textAlign = "center", r.strokeStyle = "#000", r.lineJoin = "round", r.font = "900 20px -apple-system, sans-serif", r.lineWidth = 5;
			for (let e of b) {
				let t = `+${e.won}`, n = Math.max(28, Math.min(i - 28, e.x));
				r.globalAlpha = Math.min(1, (1 - e.age) * 2), r.strokeText(t, n, e.y - e.age * 46), r.fillStyle = e.up ? "#5fd0b4" : "#d5dce4", r.fillText(t, n, e.y - e.age * 46);
			}
			r.globalAlpha = 1;
		}
		return go(() => {
			S = requestAnimationFrame(k), document.addEventListener("visibilitychange", te);
		}), yo(() => {
			cancelAnimationFrame(S), clearTimeout(T), document.removeEventListener("visibilitychange", te);
			for (let e of y) e.ticket?.leave();
			v.close();
		}), (e, t) => (G(), K("div", ov, [
			J(Tg, {
				sound: U(v),
				game: U(C0),
				"how-to": n
			}, {
				default: ra(() => [rs(e.$slots, "header", {}, () => [t[1] ||= q("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Plinko", -1)])]),
				_: 3
			}, 8, ["sound", "game"]),
			J(tg, { keys: "Space to drop a ball" }),
			q("div", {
				ref_key: "box",
				ref: p,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#160a3d]"
			}, [
				q("canvas", {
					ref_key: "canvas",
					ref: m,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Plinko board"
				}, null, 512),
				q("p", {
					class: F(["absolute top-2 left-2 rounded-full border-[3px] border-black px-3 text-lg font-black tabular-nums", l.value > 0 ? "bg-greeny" : l.value < 0 ? "bg-reddy" : "invisible"]),
					"aria-label": "Up or down so far"
				}, z(l.value > 0 ? `+${l.value}` : l.value), 3),
				J(hp, {
					tag: "ol",
					class: "pointer-events-none absolute top-2 right-2 flex w-11 flex-col gap-1",
					"enter-from-class": "-translate-y-3 scale-50 opacity-0",
					"enter-active-class": "transition duration-200",
					"move-class": "transition duration-200",
					"aria-label": "Last drops"
				}, {
					default: ra(() => [(G(!0), K(W, null, ns(d.value, (e) => (G(), K("li", {
						key: e.key,
						class: "rounded-lg border-2 border-black text-center text-xs font-black",
						style: ce({ background: U(tv)(e.slot) })
					}, z(U(T0)[e.slot]) + "x ", 5))), 128))]),
					_: 1
				}),
				u.value ? (G(), K("p", {
					key: u.value.key,
					class: "pointer-events-none absolute inset-x-0 top-1/3 z-30 text-center",
					"aria-live": "polite"
				}, [ia((G(), K("span", { class: F(["inline-block font-tusker-7600 text-yellowy [-webkit-text-stroke:12px_#000] [paint-order:stroke_fill]", u.value.text.length > 3 ? "text-[9rem]" : "text-[7rem]"]) }, [Y(z(u.value.text), 1)], 2)), [[U(nh), u.value.key]])])) : X("", !0),
				J(rh, {
					ref_key: "confetti",
					ref: h
				}, null, 512)
			], 512),
			q("div", sv, [
				J(ah, { text: f.value }, null, 8, ["text"]),
				J(Tm, {
					modelValue: o.value,
					"onUpdate:modelValue": t[0] ||= (e) => o.value = e,
					bets: U(w0)
				}, null, 8, ["modelValue", "bets"]),
				q("div", cv, [q("button", {
					type: "button",
					class: F(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5", c.value ? "bg-reddy" : "bg-white"]),
					"aria-pressed": c.value > 0,
					onClick: ee
				}, [c.value ? (G(), K(W, { key: 0 }, [q("span", uv, z(c.value), 1), t[2] ||= q("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (G(), K(W, { key: 1 }, [t[3] ||= Y("Auto", -1), q("span", { class: "block text-xs" }, z(pv) + " drops")], 64))], 10, lv), q("button", {
					type: "button",
					class: "h-20 min-w-0 flex-1 rounded-2xl border-[3px] border-black bg-yellowy font-tusker-7600 text-4xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
					disabled: s.value >= fv,
					"data-key": "Space",
					onClick: D
				}, " Drop " + z(o.value), 9, dv)])
			])
		]));
	}
});
// new-games/nullo-crash/backdrop.ts
function gv(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
// new-games/nullo-crash/rules.ts
var _v = [
	10,
	20,
	50,
	100
], vv = [
	"🔥",
	"😱",
	"🐔"
], yv = 5e3, bv = [
	{
		at: 1.45,
		x: .2,
		y: .3,
		color: "255,213,74"
	},
	{
		at: 1.85,
		x: .8,
		y: .22,
		color: "255,130,214"
	},
	{
		at: 2.3,
		x: .42,
		y: .1,
		color: "112,220,255"
	},
	{
		at: 2.75,
		x: .86,
		y: .5,
		color: "120,240,190"
	},
	{
		at: 3.1,
		x: .13,
		y: .55,
		color: "255,162,75"
	},
	{
		at: 3.55,
		x: .62,
		y: .12,
		color: "190,140,255"
	},
	{
		at: 3.95,
		x: .25,
		y: .16,
		color: "255,110,120"
	},
	{
		at: 4.75,
		x: .15,
		y: .34,
		color: "255,213,74"
	},
	{
		at: 4.87,
		x: .85,
		y: .34,
		color: "255,213,74"
	},
	{
		at: 5,
		x: .35,
		y: .1,
		color: "255,130,214"
	},
	{
		at: 5.1,
		x: .67,
		y: .1,
		color: "112,220,255"
	}
], xv = .95, Sv = 15e-5, Cv = [
	{
		id: "peep",
		name: "Peep",
		at: 1.4,
		chance: .6
	},
	{
		id: "bk",
		name: "BK",
		at: 2,
		chance: .35
	},
	{
		id: "manef",
		name: "Manef",
		at: 3,
		chance: .45
	},
	{
		id: "thomas",
		name: "Thomas",
		at: 5,
		chance: .5
	},
	{
		id: "jesse",
		name: "Jesse",
		at: 7,
		chance: .55
	},
	{
		id: "karl",
		name: "Karl",
		at: 10,
		chance: .65
	},
	{
		id: "max",
		name: "Max",
		at: 20,
		chance: .7
	},
	{
		id: "charles",
		name: "Charles",
		at: 32,
		chance: .75
	},
	{
		id: "sim",
		name: "Sim",
		at: 50,
		chance: 1
	}
];
function wv(e, t) {
	let n = Cv.findIndex((e) => e.id === t);
	if (n < 0) return !1;
	let r = Math.imul(e, 0x9e3779b1) ^ Math.imul(n + 1, 0x85ebca6b);
	return r = Math.imul(r ^ r >>> 16, 569420461), (((r = Math.imul(r ^ r >>> 15, 0x735a2d97)) ^ r >>> 15) >>> 0) / 2 ** 32 < Cv[n].chance;
}
var Tv = 2200, Ev = {
	each: 60,
	once: 20,
	full: 20,
	more: 8
}, ey = 4800, ty = [
	{
		to: -156,
		points: 0,
		text: "Stuck in a tree!"
	},
	{
		to: -70,
		points: 10,
		text: "In the spa!"
	},
	{
		to: 106,
		points: 3,
		text: "On the deck!"
	},
	{
		to: 165,
		points: 1,
		text: "In the grass!"
	},
	{
		to: 1e400,
		points: 0,
		text: "On the rocks!"
	}
], ny = (e) => ty.find((t) => e < t.to) ?? ty[4], ry = (e) => e >= 10 ? 5 : e >= 5 ? 3 : e >= 2 ? 2 : 1, iy = (e) => Sv * Math.max(0, e);
function ay(e) {
	return Math.min(50, Math.floor(Math.exp(iy(e)) * 100 + 1e-9) / 100);
}
var oy = [
	{
		at: 2,
		color: "255,233,39"
	},
	{
		at: 5,
		color: "255,162,75"
	},
	{
		at: 10,
		color: "255,130,214"
	},
	{
		at: 20,
		color: "176,120,255"
	},
	{
		at: 30,
		color: "112,190,254"
	},
	{
		at: 40,
		color: "255,255,255"
	}
], sy = (e, t) => Math.abs(Math.log(e / t)) < .1, cy = (e) => e % 5 == 3, ly = (e) => Math.log(e) / Sv, uy = (e, t, n) => ({
	id: `crash-${e}`,
	tier: t,
	title: n,
	detail: e < 50 ? `Bail out at ${e}x or higher` : "Ride all the way to the Moon, at 50x",
	of: "best",
	need: e
}), dy = (e, t, n, r) => ({
	id: `crash-crew-${e}`,
	tier: t,
	title: n,
	detail: r,
	of: "met",
	need: e
}), fy = [
	uy(2, "uncommon", "Double"),
	uy(5, "uncommon", "Edge of Space"),
	dy(5, "rare", "Good Company", "Meet 5 friends on the way up"),
	uy(10, "rare", "Space Station"),
	uy(20, "epic", "Asteroid Belt"),
	uy(30, "epic", "Comet Chaser"),
	uy(50, "lore", "Brand on the Moon"),
	dy(Cv.length, "gooner", "Full Crew", `Meet all ${Cv.length} friends, Sim on the Moon too`)
], py = {
	id: "crash-card",
	tier: "crown",
	title: "Brand Card",
	detail: "Reach every Nullo Crash milestone",
	card: "brand-crash"
}, my = {
	id: "secret-crash",
	title: "Close Call",
	detail: "Bailed out at 2x or higher, less than a tenth of a second before the bang",
	from: 2,
	ms: 100
}, hy = (e, t) => Math.min(e.need, Math.floor(t[e.of])), gy = {
	role: "dialog",
	"aria-label": "Your crew",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
}, _y = { class: "flex items-center justify-between" }, vy = { class: "font-tusker-7600 text-[1.7rem] whitespace-nowrap uppercase max-[359px]:text-xl" }, yy = { class: "mt-3 grid grid-cols-3 gap-2" }, by = { class: "flex h-20 w-full items-end justify-center pt-1.5" }, xy = ["src"], Sy = { class: "w-full border-t-[3px] border-black bg-white pt-1 leading-tight font-black" }, Cy = { class: "-mb-1 w-full bg-white pb-1 text-xs font-bold text-black/60" }, wy = { class: "mt-1 divide-y-2 divide-black/10 rounded-2xl border-[3px] border-black" }, Ty = { class: "min-w-0 flex-1 leading-tight" }, Ey = { class: "font-black" }, e2 = { class: "block text-xs font-bold text-black/60" }, t2 = { class: "shrink-0 font-black tabular-nums" }, n2 = { class: "mt-4 font-tusker-7600 text-xl whitespace-nowrap uppercase" }, r2 = {
	key: 0,
	class: "mt-1 divide-y-2 divide-black/10 rounded-2xl border-[3px] border-black"
}, i2 = { class: "w-6 font-black" }, a2 = { class: "min-w-0 flex-1 truncate" }, o2 = { class: "font-black tabular-nums" }, s2 = {
	key: 1,
	class: "mt-1 font-bold"
}, c2 = /* @__PURE__ */ eo({
	__name: "CrewSheet",
	props: {
		crew: {},
		photos: {},
		album: { type: Boolean },
		landings: { type: Boolean },
		progress: {}
	},
	emits: ["close"],
	setup(e) {
		let t = e, n = (e) => t.crew.met[e] ?? 0;
		return (t, r) => (G(), K("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: r[1] ||= am((e) => t.$emit("close"), ["self"])
		}, [q("div", gy, [
			q("div", _y, [q("h2", vy, z(e.album ? `Your crew ${U(Cv).filter((e) => n(e.id)).length}/${U(Cv).length}` : "Landings"), 1), q("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			e.album ? (G(), K(W, { key: 0 }, [r[2] ||= q("p", { class: "mt-1 text-sm font-bold text-black/60" }, "Everyone has their own odds of showing up. Tap them when you fly past, while you're still aboard.", -1), q("ul", yy, [(G(!0), K(W, null, ns(U(Cv), (t) => (G(), K("li", {
				key: t.id,
				class: F(["flex flex-col items-center overflow-hidden rounded-2xl border-[3px] border-black pb-1 text-center", n(t.id) ? "bg-yellowy" : "bg-black/10"])
			}, [
				q("span", by, [e.photos[t.id] ? (G(), K("img", {
					key: 0,
					src: e.photos[t.id],
					alt: "",
					class: F(["max-h-full max-w-[85%] object-contain", !n(t.id) && "opacity-25 brightness-0"])
				}, null, 10, xy)) : X("", !0)]),
				q("b", Sy, z(n(t.id) ? t.name : "?"), 1),
				q("span", Cy, z(t.at === U(50) ? "on the Moon" : `${t.at}x · ${Math.round(t.chance * 100)}%`) + z(n(t.id) > 1 ? ` · ×${n(t.id)}` : ""), 1)
			], 2))), 128))])], 64)) : X("", !0),
			e.progress ? (G(), K(W, { key: 1 }, [
				r[3] ||= q("h3", { class: "mt-4 font-tusker-7600 text-xl whitespace-nowrap uppercase" }, "Milestones", -1),
				r[4] ||= q("p", { class: "text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
				q("ul", wy, [(G(!0), K(W, null, ns(U(fy).filter((t) => e.album || t.of === "best"), (t) => (G(), K("li", {
					key: t.id,
					class: F(["flex items-center gap-2 px-3 py-1.5", U(hy)(t, e.progress) >= t.need && "bg-greeny first:rounded-t-xl last:rounded-b-xl"])
				}, [q("span", Ty, [q("b", Ey, z(t.title), 1), q("span", e2, z(t.detail), 1)]), q("b", t2, z(U(hy)(t, e.progress) >= t.need ? "Done" : `${U(hy)(t, e.progress)}/${t.need}`), 1)], 2))), 128))])
			], 64)) : X("", !0),
			e.landings ? (G(), K(W, { key: 2 }, [
				q("h3", n2, z(e.album ? "Best landers this week" : "This week"), 1),
				e.crew.week.length ? (G(), K("ol", r2, [(G(!0), K(W, null, ns(e.crew.week, (e, t) => (G(), K("li", {
					key: t,
					class: F(["flex items-center gap-2 px-3 py-1.5 font-bold", e.mine && "bg-yellowy first:rounded-t-xl last:rounded-b-xl"])
				}, [
					q("span", i2, z(t + 1), 1),
					q("span", a2, z(e.mine ? "You" : e.name), 1),
					q("span", o2, z(e.points) + " " + z(e.points === 1 ? "point" : "points"), 1)
				], 2))), 128))])) : (G(), K("p", s2, "Nobody landed yet. Bail out, then steer into the spa.")),
				r[5] ||= q("p", { class: "mt-2 text-sm font-bold text-black/60" }, "Spa 10, deck 3, grass 1. Double from 2x, triple from 5x, five times from 10x. Only points, no coins.", -1)
			], 64)) : X("", !0)
		])]));
	}
}), l2 = {
	id: "nullo-crash",
	title: "Nullo Crash",
	route: "/nullo-crash"
}, u2 = (e) => {
	let t = Math.sin(e * 12.9898 + 4.1) * 43758.5453;
	return t - Math.floor(t);
}, d2 = 6;
function f2(e, t) {
	let n = Math.min(.9999, Math.max(0, t)) * d2, r = Math.floor(n), i = (t) => u2(e * 31 + t) * 2 - 1, a = Math.min(1, (n - r) * 2.5);
	return (r ? i(r - 1) : 0) * (1 - a) + i(r) * a;
}
var p2 = (e) => ({
	t: 0,
	x: 20 + u2(e * 17 + 5) * 170,
	v: 0
});
function m2(e, t, n, r) {
	for (let i = r; i > 0; i -= 8) {
		let r = Math.min(8, i) / 1e3;
		e.v += (Math.max(-1, Math.min(1, n)) * 380 + f2(t, e.t) * 250 - e.v * 1.5) * r, e.x = Math.max(-215, Math.min(225, e.x + e.v * r)), e.t = Math.min(1, e.t + r * 1e3 / ey);
	}
}
// new-games/nullo-crash/art.ts
var h2 = 3, g2 = "#000";
function _2(e) {
	g2 = "#1d14321f";
	try {
		return e();
	} finally {
		g2 = "#000";
	}
}
var v2 = "#6b3f2a";
function y2(e, t, n, r, i, a = h2) {
	let o = document.createElement("canvas");
	o.width = Math.ceil(n * a), o.height = Math.ceil(r * a);
	let s = o.getContext("2d");
	return s.scale(a, a), s.translate(-e, -t), s.lineJoin = s.lineCap = "round", s.strokeStyle = g2, i(s), {
		el: o,
		x: e,
		y: t,
		w: n,
		h: r
	};
}
function b2(e, t, n = 0, r = 0, i = 1) {
	e.drawImage(t.el, n + t.x * i, r + t.y * i, t.w * i, t.h * i);
}
function Z(e, t, n, r = 0) {
	e.beginPath();
	for (let [t, r] of n) e.lineTo(t, r);
	e.closePath(), e.fillStyle = t, e.fill(), r && (e.lineWidth = r, e.stroke());
}
function Q(e, t, n, ...r) {
	e.save(), e.strokeStyle = t, e.lineWidth = n;
	for (let t of r) {
		e.beginPath();
		for (let [n, r] of t) e.lineTo(n, r);
		e.stroke();
	}
	e.restore();
}
function x2(e, t, n, r, i, a = 0) {
	e.beginPath(), e.arc(n, r, i, 0, Math.PI * 2), e.fillStyle = t, e.fill(), a && (e.lineWidth = a, e.stroke());
}
function S2(e, t, n, r, i, ...a) {
	let o = e.createLinearGradient(t, n, r, i);
	return a.forEach((e, t) => o.addColorStop(t / (a.length - 1), e)), o;
}
var $ = (e) => {
	let t = Math.sin(e * 127.1 + 11.7) * 43758.5453;
	return t - Math.floor(t);
}, C2 = () => y2(-164, -205, 314, 220, (e) => {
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
		e.fillStyle = S2(e, 0, n, 0, n + i, "#fff3b0", "#ffb93b"), e.fillRect(t, n, r, i), e.lineWidth = 3, e.strokeRect(t, n, r, i), Q(e, v2, 2, [[t + r / 2, n], [t + r / 2, n + i]], [[t, n + i / 2], [t + r, n + i / 2]]);
	};
	Q(e, g2, 11, [[60, -110], [60, -150]]), Q(e, "#8d95a5", 6, [[60, -110], [60, -150]]), Z(e, "#6b7384", [
		[47, -151],
		[60, -163],
		[73, -151]
	], 3);
	let n = S2(e, 0, -80, 0, 0, "#8a4a2c", "#b06a3a");
	Z(e, n, [
		[-24, -80],
		[128, -80],
		[128, 0],
		[-24, 0]
	], 3), Q(e, "#00000055", 2, [[-24, -20], [127, -20]], [[-24, -40], [127, -40]], [[-24, -60], [127, -60]]), Z(e, S2(e, 0, -124, 0, -72, "#59405f", "#3d2b4a"), [
		[-50, -124],
		[124, -124],
		[138, -72],
		[-14, -72]
	], 3.5), Q(e, "#00000066", 2, [[-34, -107], [128, -107]], [[-16, -90], [133, -90]]);
	let r = (e, t) => [e + (t + 124) * .2, t];
	for (let t = 6; t < 100; t += 25) Z(e, S2(e, t, -118, t + 24, -79, "#4f8fe0", "#1c3f8c"), [
		r(t, -118),
		r(t + 23, -118),
		r(t + 23, -79),
		r(t, -79)
	], 2.4), Q(e, "#a9cdf5", 1, ...[1, 2].map((e) => [r(t + 23 * e / 3, -117), r(t + 23 * e / 3, -80)]), ...[
		1,
		2,
		3
	].map((e) => [r(t + 1, -118 + 39 * e / 4), r(t + 22, -118 + 39 * e / 4)]));
	t(26, -56, 32, 28), t(80, -56, 32, 28), Z(e, n, [
		[-120, -78],
		[-66, -128],
		[-12, -78],
		[-12, -8],
		[-120, -8]
	], 3), Q(e, "#00000055", 2, [[-119, -28], [-13, -28]], [[-119, -50], [-13, -50]], [[-119, -72], [-13, -72]], [[-96, -95], [-36, -95]]), Q(e, g2, 17, [
		[-134, -73],
		[-66, -137],
		[2, -73]
	]), Q(e, "#59405f", 10.5, [
		[-134, -73],
		[-66, -137],
		[2, -73]
	]), e.fillStyle = "#5fd0b4", e.fillRect(-79, -62, 26, 54), e.lineWidth = 3, e.strokeRect(-79, -62, 26, 54), x2(e, "#ffe927", -59, -34, 2.6, 1.5), t(-113, -62, 24, 24), t(-43, -62, 24, 24), e.restore();
	let i = 4.5;
	for (let [t, n] of [[-126, -1], [0, 1]]) {
		let r = (r, i) => Z(e, i, [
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
		for (let { from: t, to: n, y: r } of a) Z(e, "#d9a064", [
			[t, r],
			[n, r],
			[n, r - i],
			[t, r - i]
		], 1.2);
		r(0, "#a5672f");
		for (let { from: t, to: n, y: r } of a) Z(e, "#f2c78d", [
			[t, r - .5],
			[n, r - .5],
			[n, r + 2.6],
			[t, r + 2.6]
		], 1.2);
	}
	Z(e, "#c98a4f", [
		[-128, -35],
		[2, -35],
		[2, -25],
		[-128, -25]
	], 3);
}), w2 = {
	x: -110,
	y: 15,
	pipe: {
		x: -96,
		y: -58
	}
}, T2 = () => y2(-170, -74, 285, 156, (e) => {
	let t = "#c98a4f", n = "#8a5630";
	for (let t of [
		-50,
		0,
		50,
		96
	]) e.fillStyle = n, e.lineWidth = 2.5, e.fillRect(t - 4, 62, 8, 15), e.strokeRect(t - 4, 62, 8, 15);
	Z(e, t, [
		[-54, 22],
		[96, 22],
		[106, 60],
		[-60, 60]
	], 3), Q(e, "#00000045", 1.6, [[-55, 30], [98, 30]], [[-57, 39], [101, 39]], [[-58, 49], [103, 49]]), Z(e, n, [
		[-60, 60],
		[106, 60],
		[106, 68],
		[-60, 68]
	], 3), e.save(), e.translate(-17, 15), e.scale(.85, .85);
	let r = (t, n, r) => {
		e.fillStyle = r ? "#a86c39" : "#b97a42", e.lineWidth = 2.2, r ? (e.fillRect(t - 7, n - 26, 14, 20), e.strokeRect(t - 7, n - 26, 14, 20), Q(e, v2, 1.6, [[t - 2.3, n - 25], [t - 2.3, n - 7]], [[t + 2.3, n - 25], [t + 2.3, n - 7]])) : (Q(e, v2, 3.6, [[t - 7, n - 8], [t - 8, n + 4]], [[t + 7, n - 8], [t + 8, n + 4]]), e.fillRect(t - 9, n - 27, 18, 19), e.strokeRect(t - 9, n - 27, 18, 19), Q(e, v2, 1.6, [[t - 3, n - 26], [t - 3, n - 9]], [[t + 3, n - 26], [t + 3, n - 9]]));
	};
	for (let e of [
		-4,
		26,
		56,
		86
	]) r(e, 22, !0);
	for (let t of [-18, 104]) Q(e, g2, 7, [[t, 18], [t, 37]]);
	for (let t of [-18, 104]) Q(e, n, 3, [[t, 18], [t, 37]]);
	Z(e, "#e0a565", [
		[-22, 8],
		[108, 8],
		[116, 20],
		[-30, 20]
	], 2.6), Q(e, "#00000040", 1.5, [[-26, 14], [112, 14]]), Z(e, n, [
		[-30, 20],
		[116, 20],
		[116, 24],
		[-30, 24]
	], 2.2);
	for (let e of [
		6,
		43,
		80
	]) r(e, 44, !1);
	e.restore();
	let { x: i, y: a, pipe: o } = w2;
	Q(e, g2, 10, [[o.x, a], [o.x, o.y]]), Q(e, "#8d95a5", 5.5, [[o.x, a], [o.x, o.y]]), Z(e, "#6b7384", [
		[o.x - 11, o.y],
		[o.x, o.y - 10],
		[o.x + 11, o.y]
	], 2.5);
	let [s, c, l] = [
		45,
		13,
		30
	];
	e.beginPath(), e.moveTo(i - s, a), e.lineTo(i - s + 2, a + l), e.quadraticCurveTo(i, a + l + c * 1.7, i + s - 2, a + l), e.lineTo(i + s, a), e.closePath(), e.fillStyle = S2(e, i - s, 0, i + s, 0, "#8f4f26", "#d9914f", "#e0a05c", "#8a4a24"), e.fill(), e.lineWidth = 3, e.stroke();
	for (let t = -3; t <= 3; t++) {
		let n = i + Math.sin(t * .42) * s, r = c * Math.cos(t * .42);
		Q(e, "#4a230c", 1.8, [[n, a + r], [n, a + l + r * .8]]);
	}
	for (let [t, n] of [[g2, 6.5], ["#9aa4b5", 3.2]]) e.strokeStyle = t, e.lineWidth = n, e.beginPath(), e.moveTo(i - s + 1, a + 17), e.quadraticCurveTo(i, a + 17 + c * 1.8, i + s - 1, a + 17), e.stroke();
	e.strokeStyle = g2, e.beginPath(), e.ellipse(i, a, s, c, 0, 0, Math.PI * 2), e.fillStyle = "#e0a565", e.fill(), e.lineWidth = 3, e.stroke(), e.beginPath(), e.ellipse(i, a + 1, s - 7, c - 4, 0, 0, Math.PI * 2), e.fillStyle = "#5cc4d8", e.fill(), e.lineWidth = 2, e.stroke(), Q(e, "#d9fbff", 2, [[i - 18, a], [i - 6, a + 2]], [[i + 6, a - 1], [i + 17, a + 1]]);
	for (let t of [-114, -84]) e.fillStyle = n, e.lineWidth = 2.5, e.fillRect(t - 4, 62, 8, 15), e.strokeRect(t - 4, 62, 8, 15);
	Z(e, t, [
		[-119, 48],
		[-50, 48],
		[-50, 60],
		[-122, 60]
	]), Z(e, n, [
		[-122, 60],
		[-50, 60],
		[-50, 68],
		[-122, 68]
	]), Q(e, "#00000045", 1.6, [[-119, 54], [-50, 54]]), Q(e, g2, 3, [
		[-58, 48],
		[-119, 48],
		[-122, 60],
		[-122, 68],
		[-50, 68]
	], [[-122, 60], [-50, 60]]);
}), E2 = (e, t, n) => y2(0, -16, e, t + 20, (r) => {
	let i = Array.from({ length: Math.round(e * t / (n ? 420 : 190)) }, (n, r) => ({
		x: $(r + 801) * e,
		y: $(r + 1907) * t,
		i: r
	}));
	i.sort((e, t) => e.y - t.y);
	for (let { x: e, y: a, i: o } of i) {
		let i = (3.5 + a / t * 4.5) * (n ? 1.5 : 1) * (.7 + $(o + 33) * .6), s = [
			"#438a63",
			"#3a7c5b",
			"#549766",
			"#2c6350"
		][o % 4];
		for (let t of [
			-.7,
			-.25,
			.2,
			.65
		]) Q(r, s, i * .24, [[e + t * i * .4, a], [e + t * i, a - i * (1.25 - Math.abs(t) * .5)]]);
		o % 9 == 0 && x2(r, [
			"#ffe9a8",
			"#f4b6d8",
			"#ffffff"
		][o / 9 % 3], e + i * .2, a - i * 1.3, i * .2, 0);
	}
}, 2);
function e4(e, t, n, r, i, a) {
	for (let o = 0; o < 6; o++) {
		let s = (o - 2.5) * .17 + ($(a * 7 + o) - .5) * .25, c = r * (.65 + $(a * 5 + o + 9) * .45), l = [t + s * c, n - c];
		e.strokeStyle = [
			"#2f6e53",
			"#438a63",
			"#579a69",
			"#3a7c5b",
			"#6aa871"
		][(a + o) % 5], e.lineWidth = 1.7 * i, e.beginPath(), e.moveTo(t + (o - 2.5) * 1.3 * i, n), e.quadraticCurveTo(t + s * c * .25, n - c * .6, l[0], l[1]), e.stroke(), o === 2 && a % 3 == 0 && Q(e, "#a9b27c", 2.4 * i, [l, [l[0] - s * 5 * i, l[1] + 5 * i]]);
	}
	e.strokeStyle = g2;
}
var t4 = (e, t, n, r, i, a) => y2(0, -70, e, t(0) + 140, (o) => {
	let s = (e, t) => i.every(([n, r], o) => {
		let [s, c] = i[Math.max(0, o - 1)], l = (n - s) ** 2 + (r - c) ** 2 || 1, u = Math.min(1, Math.max(0, ((e - s) * (n - s) + (t - c) * (r - c)) / l));
		return Math.hypot(e - s - (n - s) * u, t - c - (r - c) * u) > a;
	}), c = Array.from({ length: Math.round(e / n * .75) }, (n, i) => {
		let a = $(i + 1201) * e;
		return {
			x: a,
			y: r(a) + $(i + 1301) ** .7 * (t(a) - r(a)),
			i
		};
	}).filter(({ x: e, y: t }) => s(e, t));
	c.sort((e, t) => e.y - t.y);
	for (let { x: e, y: t, i: r } of c) e4(o, e, t, (17 + $(r + 1401) * 15) * n, n, r);
}, 2);
function n4(e, t, n, r, i) {
	let a = .95 + $(i + 3) * .6, o = .6 + $(i + 6) * .45, s = Array.from({ length: 9 }, (e, s) => {
		let c = s / 9 * Math.PI * 2 + $(i + 1), l = r * (.66 + $(i * 9 + s) * .52);
		return [t + Math.cos(c) * l * a, n + Math.sin(c) * l * o];
	}), [c, l] = [
		["#a199b3", "#6a6484"],
		["#958dab", "#615b7b"],
		["#aaa0b4", "#726a88"],
		["#8b85a3", "#5c5677"]
	][Math.floor($(i + 5) * 4)];
	Z(e, S2(e, t, n - r * o, t + r * .4, n + r * o, c, l), s, 2.6);
	let u = [t + ($(i + 11) - .5) * r * .5, n - r * o * .15], d = s.filter(([, e]) => e < n - r * o * .2);
	if (d.length > 1 && Z(e, "#ffffff30", [...d, u]), Q(e, "#00000026", 1.6, [u, s[1]], [u, s[4]]), r < 30) return;
	Z(e, "#00000026", [
		s[1],
		s[2],
		s[3],
		s[4],
		u
	]), Z(e, "#ffffff1c", [
		s[4],
		s[5],
		u
	]), Q(e, "#00000020", 1.6, [u, s[7]], [u, s[2]]);
	let f = [(u[0] + s[2][0]) / 2, (u[1] + s[2][1]) / 2];
	Q(e, "#00000026", 1.6, [
		f,
		[f[0] + r * .2, f[1] - r * .12],
		[f[0] + r * .34, f[1] - r * .02]
	]);
	for (let t = 0; t < 9; t++) {
		let n = $(i + t + 60), [a, o] = [s[5 + t % 3], s[6 + t % 3]];
		x2(e, [
			"#5d9a68",
			"#7dbb6c",
			"#4a8560"
		][t % 3], a[0] + (o[0] - a[0]) * n, a[1] + (o[1] - a[1]) * n + r * .07, r * (.035 + $(i + t + 80) * .045));
	}
}
var r4 = (e, t, n, r, i) => {
	let a = 0;
	for (let t = 0; t <= e; t += 8) a = Math.max(a, r(t));
	return y2(0, -t - 60, e, t + a + 96, (o) => {
		let s = n ? 1.5 : 1, c = [];
		for (let n = -10; n <= e + 10; n += 8) c.push([n, i(n) - t + 5 * s]);
		for (let t = e + 5; t > -10; t -= 8) c.push([t, r(t) - 3]);
		Z(o, "#6d6785", c);
		for (let n = -t - 24 * s, c = 0; n < a; c++) {
			let a = (5 + Math.max(0, Math.min(1.5, (n + t) / (t + 30))) * 8) * s;
			for (let l = -1; l * a * 2.1 < e + 30; l++) {
				let e = c * 97 + l, u = l * a * 2.1 + $(e) * a * 1.6, d = n + $(e + 7) * 5;
				if (d > r(u) - a * .2) continue;
				let f = (d - i(u) + t) / (16 * s);
				if (f < 1 && $(e + 77) > .12 + Math.max(0, f + .5) * .6) continue;
				let p = a * (.62 + $(e + 3) * .6), m = Array.from({ length: 8 }, (e, t) => {
					let n = t / 8 * Math.PI * 2 + .3, r = p * (.78 + $(t + u) * .42);
					return [u + Math.cos(n) * r * 1.15, d + Math.sin(n) * r * .72];
				});
				Z(o, [
					"#79738f",
					"#827b97",
					"#726c88",
					"#8a829c"
				][Math.floor($(e + 5) * 4)], m, p > 8 ? 2.2 : 1.5), Q(o, "#ffffff1f", p * .16, [[u - p * .55, d - p * .28], [u + p * .1, d - p * .42]]);
			}
			n += 4 + a * .42;
		}
		let l = Array.from({ length: Math.round(e / (7 * s)) }, (n, r) => {
			let a = $(r + 1601) * e;
			return {
				x: a,
				y: i(a) - t + ($(r + 1701) ** 1.6 * 30 - 3) * s,
				i: r
			};
		}).filter(({ x: e, y: t }) => t < r(e) - 12 * s);
		l.sort((e, t) => e.y - t.y);
		for (let { x: e, y: t, i: r } of l) e4(o, e, t, (9 + $(r + 1801) * 9) * s * (n ? .95 : .8), s * (n ? .9 : .8), r);
		let u = [];
		for (let t = 0; t < e / (n ? 13 : 8); t++) {
			let n = $(t + 501) * e, i = r(n), a = (11 + $(t + 521) * 13) * s, o = 26 * s + $(t + 541) * (i - 26 * s);
			i > 45 * s ? u.push({
				x: n,
				y: o,
				r: a,
				n: t,
				wet: !1
			}) : t % 5 == 0 && u.push({
				x: n,
				y: i + (26 + $(t + 561) * 22) * s,
				r: a * .55,
				n: t,
				wet: !0
			});
		}
		let d = n ? 128 : 58;
		for (let t = 0; t * d < e; t++) {
			let e = t + 900, i = t * d + $(e) * d * .5, a = r(i), o = (33 + $(e + 40) * 20) * (n ? 1.4 : .72);
			a <= 45 * s && u.push({
				x: i,
				y: a - o * (.2 + $(e + 20) * .3),
				r: o,
				n: e,
				wet: !1
			});
		}
		u.sort((e, t) => e.y - t.y);
		for (let { x: e, y: t, r: n, n: r, wet: i } of u) i && (o.beginPath(), o.ellipse(e, t + n * .35, n * 1.5, n * .55, 0, 0, Math.PI * 2), o.fillStyle = "#ffe9dc99", o.fill()), n4(o, e, t, n, r);
	}, 2);
};
function i4(e, t, n, r, i, a, o = !1) {
	let s = r * .4;
	e.fillStyle = i, o || e.fillRect(t - r * .03, n - r * .12, r * .06, r * .14);
	for (let o = 0; o < 4; o++) {
		let c = n - r + o * r * .19, l = s * (.42 + o * .2) / 2 + 2, u = c + r * .33;
		Z(e, i, [
			[t, c],
			[t + l, u],
			[t + l * .4, u - r * .03],
			[t, u + r * .015],
			[t - l * .4, u - r * .03],
			[t - l, u]
		]), a && Z(e, a, [
			[t, c + 3],
			[t - l * .86, u - 2],
			[t - l * .4, u - r * .045]
		]);
	}
}
var a4 = (e, t, n, r, i, a) => y2(0, -t * 1.25, e, t * 1.25 + 4, (o) => {
	for (let s = -1; s * n < e + n; s++) i4(o, s * n + $(s + a) * n * .6, 3, t * (.62 + $(s * 3 + a) * .55), r, i);
}, 2), o4 = (e, t) => {
	let n = t ? 1.5 : 1;
	return y2(-30, -165 * n, e + 30, 215 * n, (t) => {
		for (let r = 0; r < 4; r++) {
			let [i, a] = [
				["#17304a", "#214b5c"],
				["#1a3c4e", "#286058"],
				["#1d4850", "#33735f"],
				["#205550", "#418a68"]
			][r];
			for (let o = 0; o * 25 * n < e + 30; o++) {
				let e = r * 53 + o;
				i4(t, (r * 11 + o * 25 + $(e + 71) * 15) * n, (r * 11 + $(e + 5) * 6) * n, (96 + $(e + 17) * 52 - r * 5) * n, i, a);
			}
		}
	}, 2);
}, s4 = () => y2(-760, -200, 620, 290, (e) => {
	for (let t = 0; t < 4; t++) {
		let [n, r] = [
			["#17304a", "#214b5c"],
			["#1a3c4e", "#286058"],
			["#1d4850", "#33735f"],
			["#205550", "#418a68"]
		][t];
		for (let i = 0; i < 19; i++) {
			let a = t * 61 + i;
			i4(e, -172 - t * 13 - i * 30 - $(a + 301) * 14, t * 21 + $(a + 311) * 9, 118 + $(a + 317) * 52, n, r);
		}
	}
}, 2), c4 = () => y2(-215, -290, 450, 300, (e) => {
	for (let t = 0; t < 2; t++) {
		let [n, r] = [["#15233f", "#1f4354"], ["#17304a", "#214b5c"]][t];
		for (let i = 0; i < 13; i++) {
			let a = t * 41 + i;
			i4(e, -152 + t * 11 + i * 25 + $(a + 601) * 10, 0, 205 - t * 14 + $(a + 611) * 58, n, r);
		}
	}
}, 2), l4 = () => y2(-200, -250, 110, 260, (e) => {
	Q(e, "#33241f", 8, [[-148, 4], [-148, -90]]), i4(e, -148, -42, 200, "#1a3c4e", "#286058", !0);
}), u4 = () => y2(-80, -205, 64, 225, (e) => {
	Q(e, g2, 9, [[-48, 15], [-48, -110]]), Q(e, "#5b3a2b", 5, [[-48, 15], [-48, -110]]), i4(e, -48, -76, 118, "#1d4850", "#33735f", !0);
}), d4 = () => y2(-220, -230, 180, 325, (e) => {
	let t = (e) => [-168 + e * 120, -40 - e * 28 + Math.sin(e * Math.PI) * 7], n = Array.from({ length: 13 }, (e, n) => t(n / 12));
	Q(e, g2, 2.6, n), Q(e, "#f4ead8", 1.2, n);
	let r = (n, r, i) => {
		let [a, o] = t(n);
		e.save(), e.translate(a, o), e.rotate(-.15), e.scale(r, r), i(), e.fillStyle = "#ffe927";
		for (let t of [-4.5, 4.5]) e.fillRect(t - .8, -2, 1.6, 4);
		e.restore();
	};
	r(.17, 1.4, () => {
		Z(e, "#ff5f5f", [
			[-6, 0],
			[6, 0],
			[7.5, 13],
			[1.2, 13],
			[0, 6],
			[-1.2, 13],
			[-7.5, 13]
		], 1.6), Q(e, "#fff", 1.4, [[-5, 2.6], [5, 2.6]]);
	}), r(.37, 1.3, () => {
		Z(e, "#ffe927", [
			[-5, 0],
			[-3, 0],
			[-2, 4],
			[2, 4],
			[3, 0],
			[5, 0],
			[4.4, 8],
			[5.6, 13],
			[1.4, 17],
			[-1.4, 17],
			[-5.6, 13],
			[-4.4, 8]
		], 1.6);
		for (let [t, n] of [
			[-2, 8],
			[2, 10],
			[-1, 13]
		]) x2(e, "#ff7ac0", t, n, 1.1);
	}), r(.71, 1.15, () => {
		Z(e, "#5fd0b4", [
			[-6, 0],
			[6, 0],
			[7, 11],
			[1.2, 11],
			[0, 5],
			[-1.2, 11],
			[-7, 11]
		], 1.6);
		for (let [t, n] of [
			[-3.5, 4],
			[3.5, 6],
			[-4, 9]
		]) x2(e, "#fff", t, n, 1);
	}), r(.88, 1.05, () => {
		Z(e, "#6fa8ff", [
			[-6, 0],
			[6, 0],
			[6.5, 4],
			[1.5, 9],
			[-1.5, 9],
			[-6.5, 4]
		], 1.6);
	}), Q(e, g2, 12, [[-168, 88], [-168, -80]]), Q(e, "#5b3a2b", 7.5, [[-168, 88], [-168, -80]]);
	for (let [t, n] of [
		[58, -1],
		[22, -1],
		[-18, -1]
	]) Q(e, "#3d2620", 3, [[-168, t], [-168 + n * 9, t - 5]]);
	i4(e, -168, -24, 190, "#205550", "#418a68", !0);
}), f4 = () => y2(-120, -34, 240, 90, (e) => {
	for (let [t, n, r, i, a] of [[
		0,
		30,
		62,
		13,
		.35
	], [
		0,
		29,
		44,
		9,
		.45
	]]) e.fillStyle = `rgba(20,14,26,${a})`, e.beginPath(), e.ellipse(t, n, r, i, 0, 0, Math.PI * 2), e.fill();
	let t = (t, n) => S2(e, 0, t, 0, n, "#aab3c2", "#59617a");
	Z(e, t(4, 32), [
		[0, 5],
		[34, 30],
		[25, 34],
		[0, 17],
		[-25, 34],
		[-34, 30]
	], 2.4), Q(e, "#2a2233", 5, [
		[-9, 14],
		[0, 8],
		[9, 14]
	]);
	let n = (t, n, r, i) => {
		Z(e, i, [
			[t - r / 2, n],
			[t + r / 2, n],
			[t + r / 2, n + 9.5],
			[t - r / 2, n + 9.5]
		], 2.4), Q(e, "#00000050", 1.1, [[t - r / 2 + 4, n + 3.4], [t + r * .2, n + 3]], [[t - r * .15, n + 6.6], [t + r / 2 - 4, n + 6.3]]);
	}, r = (t, n) => {
		Z(e, "#e3b077", [
			[t - 6, n],
			[t + 6, n],
			[t + 6, n + 9.5],
			[t - 6, n + 9.5]
		], 2.4), e.strokeStyle = "#8a5630", e.lineWidth = 1.1;
		for (let r of [1.4, 3.2]) e.beginPath(), e.ellipse(t, n + 4.8, r * 1.2, r, 0, 0, Math.PI * 2), e.stroke();
		e.strokeStyle = g2;
	};
	for (let t of [-1, 1]) {
		let i = t * 61;
		n(i, 27, 50, "#8f5c35");
		for (let e of [
			-16,
			0,
			16
		]) r(i + e, 17.5);
		n(i, 8, 46, "#a86c39");
		for (let e of [-15, 15]) r(i + e, -1.5);
		Q(e, g2, 5.5, [[t * 38, 1], [t * 24, 27]]), Q(e, "#8d95a5", 2.6, [[t * 38, 1], [t * 24, 27]]);
	}
	Z(e, "#59617a", [
		[-90, -15],
		[90, -15],
		[90, -10],
		[-90, -10]
	], 2.2), Z(e, t(-10, 0), [
		[-96, -10],
		[96, -10],
		[96, -6.5],
		[-96, -6.5]
	], 2.2), Z(e, "#454c63", [
		[-93, -6.5],
		[93, -6.5],
		[93, -3.5],
		[-93, -3.5]
	], 1.6), Z(e, t(-4, 1), [
		[-96, -3.5],
		[96, -3.5],
		[96, 0],
		[-96, 0]
	], 2.2);
	for (let t = -88; t <= 88; t += 16) x2(e, "#d7dde8", t, -8.2, 1.1);
	for (let t of [-1, 1]) {
		for (let n = 0; n < 4; n++) Z(e, n % 2 ? "#111" : "#ffe927", [
			[t * (96 - n * 5), -10],
			[t * (91 - n * 5), -10],
			[t * (91 - n * 5), -6.5],
			[t * (96 - n * 5), -6.5]
		]);
		Q(e, g2, 2, [[t * 96, -10], [t * 76, -10]], [[t * 96, -6.5], [t * 76, -6.5]]);
	}
	e.strokeStyle = g2, e.lineWidth = 4.5, e.beginPath(), e.moveTo(-98, 26), e.bezierCurveTo(-88, 46, -52, 44, -40, 38), e.bezierCurveTo(-30, 33, -26, 12, -16, -4), e.stroke(), e.strokeStyle = "#e8853b", e.lineWidth = 2, e.stroke(), e.strokeStyle = g2, Z(e, "#e8453c", [
		[-114, 18],
		[-109, 13],
		[-95, 13],
		[-92, 17],
		[-92, 37],
		[-114, 37]
	], 2.4), Q(e, "#8f1f1f", 1.8, [[-110, 20], [-96, 34]], [[-96, 20], [-110, 34]]), Q(e, "#8f1f1f", 2.6, [
		[-107, 13],
		[-106, 8],
		[-99, 8],
		[-98, 13]
	]);
});
function p4(e, t, n) {
	let r = 0, i = 0;
	for (let a = 1; a < t.length; a++) {
		let [o, s] = t[a - 1], [c, l] = t[a], u = Math.hypot(c - o, (l - s) * 1.5);
		for (; i < u; i += 14 * n, r++) {
			let t = i / u;
			e.beginPath(), e.ellipse(o + (c - o) * t + ($(r + 41) - .5) * 4 * n, s + (l - s) * t, n * (6 + $(r) * 1.8), n * 3.5, ($(r + 9) - .5) * .4, 0, Math.PI * 2), e.fillStyle = [
				"#b9b1c4",
				"#a39bb1",
				"#cbc2cc"
			][r % 3], e.fill(), e.strokeStyle = g2, e.lineWidth = 1.7 * n, e.stroke();
		}
		i -= u;
	}
}
var m4 = (e, t, n, r, i) => y2(0, -t, e, t + 4, (a) => {
	for (let o = 0; o * 130 < e + 260; o++) {
		let e = o * 130 - 60 + $(o + i) * 60, s = t * (.5 + $(o * 5 + i) * .46), c = s * 1.35;
		Z(a, n, [
			[e - c, 4],
			[e, -s],
			[e + c, 4]
		]), Z(a, r, [
			[e - c * .22, -s * .78],
			[e, -s],
			[e + c * .22, -s * .78],
			[e + c * .09, -s * .71],
			[e, -s * .8],
			[e - c * .1, -s * .7]
		]);
	}
}, 2), h4 = (e, t, n) => y2(-110, -62, 220, 92, (r) => {
	let i = Array.from({ length: 9 }, (e, t) => {
		let r = t / 8;
		return [
			-84 + r * 168,
			-Math.sin(r * Math.PI) * 20 + $(t + n) * 8,
			15 + Math.sin(r * Math.PI) * 18 + $(t * 2 + n) * 5
		];
	});
	for (let [e, n, a] of i) x2(r, t, e, n + 4, a);
	for (let [t, n, a] of i) x2(r, e, t - 1, n - 3, a * .9);
}, 2), g4 = 42, _4 = 88, v4 = {
	half: 66,
	top: -4,
	bottom: 94
}, y4 = [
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
], b4 = () => y2(-v4.half, v4.top, v4.half * 2, v4.bottom - v4.top, (e) => {
	let t = () => {
		e.beginPath(), e.moveTo(-62, 0), e.quadraticCurveTo(0, 17, 62, 0), e.quadraticCurveTo(62, 50, g4, _4), e.quadraticCurveTo(0, 97, -42, _4), e.quadraticCurveTo(-62, 50, -62, 0), e.closePath();
	};
	t(), e.fillStyle = S2(e, -62, 0, 62, 0, "#8f4f26", "#d9914f", "#e8a662", "#b86c35", "#7c4220"), e.fill(), e.save(), e.clip();
	for (let t = -3; t <= 3; t++) Q(e, "#4a230c", 2, [
		[t * 17.5, 0],
		[t * 17, 45],
		[t * 12, 100]
	]);
	for (let t = 0; t < 16; t++) {
		let n = ($(t) - .5) * 110, r = 14 + $(t + 40) * 70;
		Q(e, "#4a230c55", 1.2, [[n, r], [n * .98, r + 9 + $(t + 9) * 9]]);
	}
	for (let t of [21, 74]) for (let [n, r] of [
		[g2, 13],
		["#9aa4b5", 8],
		["#dfe6f0", 2]
	]) e.strokeStyle = n, e.lineWidth = r, e.beginPath(), e.moveTo(-70, t - (r === 2 ? 2 : 0)), e.quadraticCurveTo(0, t + 15 - (r === 2 ? 2 : 0), 70, t - (r === 2 ? 2 : 0)), e.stroke();
	e.restore(), e.save(), e.translate(0, 53), e.rotate(-.045), e.fillStyle = "#ffe927", e.lineWidth = 3, e.beginPath(), e.roundRect(-42, -13, 84, 26, 3), e.fill(), e.stroke(), e.fillStyle = "#000", e.font = "25px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("BRAND", 0, 9.5, 66), e.fillStyle = "#c9d0dc";
	for (let t of [-1, 1]) e.save(), e.translate(t * 40, -t * 12), e.rotate(.75), e.fillRect(-8, -3, 16, 6), e.restore();
	e.restore(), t(), e.lineWidth = 3.5, e.stroke();
}), x4 = () => y2(-66, -14, 132, 30, (e) => {
	e.beginPath(), e.ellipse(0, 0, 62, 11, 0, 0, Math.PI * 2), e.fillStyle = "#3a1c0c", e.fill(), e.lineWidth = 3.5, e.stroke();
}), S4 = () => y2(-4, -4, 62, 84, (e) => {
	Z(e, S2(e, 0, 0, 50, 0, "#ff6161", "#c93444"), [
		[0, 0],
		[38, 34],
		[52, 76],
		[30, 66],
		[0, 56]
	], 3.5), Q(e, "#00000040", 2.5, [[9, 12], [9, 56]], [[19, 22], [19, 60]], [[29, 31], [29, 64]]);
}), C4 = () => y2(-18, -34, 36, 74, (e) => {
	e.fillStyle = "#6b7384", e.lineWidth = 3, e.fillRect(-7, -31, 14, 10), e.strokeRect(-7, -31, 14, 10), e.fillRect(-8, 24, 16, 13), e.strokeRect(-8, 24, 16, 13), e.fillStyle = S2(e, -15, 0, 15, 0, "#cfd6e2", "#ffffff", "#a9b3c4"), e.beginPath(), e.roundRect(-15, -23, 30, 50, 12), e.fill(), e.stroke(), e.fillStyle = "#ff6161", e.fillRect(-13.5, -3, 27, 9), e.lineWidth = 2, e.strokeRect(-13.5, -3, 27, 9);
}), w4 = () => y2(-26, -4, 52, 30, (e) => {
	Z(e, S2(e, -20, 0, 20, 0, "#59606f", "#c3cad6", "#454b58"), [
		[-13, 0],
		[13, 0],
		[22, 22],
		[-22, 22]
	], 3.5), Q(e, "#00000060", 2, [[-16, 9], [16, 9]]);
}), T4 = (e) => y2(-v4.half, v4.top, v4.half * 2, 50, (t) => {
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
	t.lineTo(70, -10), t.closePath(), t.clip(), b2(t, e), t.restore(), Q(t, g2, 3, n);
}), E4 = (e, t = 88) => y2(-t - 4, -t * .86, t * 2 + 8, t * .98, (n) => {
	let r = t * .8, i = e.length, a = (e) => -t + e * 2 * t / i;
	for (let o = 0; o < i; o++) {
		let [i, s] = [a(o), a(o + 1)];
		n.beginPath(), n.moveTo(i, 0), n.quadraticCurveTo(i * 1.02, -r * .86, 0, -r), n.quadraticCurveTo(s * 1.02, -r * .86, s, 0), n.quadraticCurveTo((i + s) / 2, -t * .13, i, 0), n.fillStyle = e[o], n.fill(), n.lineWidth = t > 50 ? 3 : 2.5, n.stroke();
	}
});
function e3(e, [t, n, r, i], a) {
	let o = a * i / r;
	return y2(-a / 2, -o, a, o, (s) => {
		s.imageSmoothingQuality = "high", s.drawImage(e, t, n, r, i, -a / 2, -o, a, o);
	}, 5);
}
var t3 = [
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
function n3(e, t, n, r) {
	e.save(), e.translate(t, n);
	let i = e.createRadialGradient(-r * .4, -r * .45, r * .1, 0, 0, r);
	i.addColorStop(0, "#fffbe8"), i.addColorStop(.6, "#dcdeea"), i.addColorStop(1, "#a3a6c4"), e.strokeStyle = g2, x2(e, "#dcdeea", 0, 0, r, Math.min(4, r * .12) * 2), e.fillStyle = i, e.fill();
	for (let [t, n, i] of t3) {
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
var r3 = () => y2(-46, -46, 92, 92, (e) => {
	x2(e, "#3f8fd8", 0, 0, 40), e.save(), e.clip();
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
	e.fillStyle = "#ffffffcc", e.fillRect(-34, -4, 30, 5), e.fillRect(4, 20, 28, 5), x2(e, "#06102e55", 26, 22, 44), e.restore(), e.lineWidth = 3, e.beginPath(), e.arc(0, 0, 40, 0, Math.PI * 2), e.stroke();
}), i3 = () => y2(-95, -45, 190, 90, (e) => {
	Q(e, g2, 9, [[-82, 0], [82, 0]]), Q(e, "#c3cad6", 4, [[-82, 0], [82, 0]]);
	for (let t of [
		-84,
		-52,
		32,
		64
	]) e.fillStyle = "#2f57b0", e.lineWidth = 3, e.fillRect(t, -36, 20, 72), e.strokeRect(t, -36, 20, 72), Q(e, "#8fb4ff", 1.5, [[t + 10, -35], [t + 10, 35]], [[t, -12], [t + 20, -12]], [[t, 12], [t + 20, 12]]);
	e.fillStyle = S2(e, 0, -14, 0, 14, "#fff", "#aab3c4"), e.beginPath(), e.roundRect(-25, -14, 50, 28, 10), e.fill(), e.lineWidth = 3, e.stroke();
	for (let t of [
		-13,
		0,
		13
	]) x2(e, "#ffd75e", t, 0, 3.6, 1.8);
}, 2), a3 = (e) => y2(-34, -34, 68, 68, (t) => {
	let n = Array.from({ length: 9 }, (t, n) => {
		let r = n / 9 * Math.PI * 2, i = 21 + $(n + e) * 10;
		return [Math.cos(r) * i, Math.sin(r) * i * .85];
	});
	Z(t, S2(t, -20, -20, 20, 24, "#b39a94", "#5f4a5c"), n, 3), x2(t, "#00000033", -7, -5, 6), x2(t, "#00000033", 9, 7, 4);
}, 2), o3 = () => y2(-24, -150, 200, 176, (e) => {
	e.fillStyle = S2(e, 0, 0, 150, -126, "#8fe3ffee", "#8fe3ff00"), e.beginPath(), e.moveTo(-9, -14), e.lineTo(160, -146), e.lineTo(14, 10), e.fill(), x2(e, "#e8fbff", 0, 0, 15, 3), x2(e, "#9fd8ef", 4, 4, 6);
}, 2), s3 = () => y2(-8, -134, 92, 140, (e) => {
	Q(e, g2, 8, [[0, 2], [0, -126]]), Q(e, "#dfe6f0", 3.5, [[0, 2], [0, -126]]), e.beginPath(), e.moveTo(2, -126), e.quadraticCurveTo(24, -136, 42, -126), e.quadraticCurveTo(60, -117, 78, -125), e.lineTo(78, -80), e.quadraticCurveTo(60, -72, 42, -81), e.quadraticCurveTo(24, -91, 2, -81), e.closePath(), e.fillStyle = "#ff9cdd", e.fill(), e.lineWidth = 3, e.stroke(), e.fillStyle = "#000", e.font = "20px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("NULLOS", 40, -96, 62);
}), c3 = () => y2(-95, -110, 190, 225, (e) => {
	let t = S2(e, -60, 0, 60, 0, "#ffe27a", "#fff6c9", "#ffc233", "#d98a14");
	for (let t of [-1, 1]) for (let [n, r] of [[g2, 17], ["#ffc233", 10]]) e.strokeStyle = n, e.lineWidth = r, e.beginPath(), e.moveTo(t * 52, -78), e.bezierCurveTo(t * 100, -84, t * 92, -14, t * 34, -8), e.stroke();
	e.strokeStyle = g2, e.beginPath(), e.moveTo(-60, -98), e.lineTo(60, -98), e.bezierCurveTo(58, -20, 40, 18, 11, 24), e.lineTo(13, 58), e.lineTo(-13, 58), e.lineTo(-11, 24), e.bezierCurveTo(-40, 18, -58, -20, -60, -98), e.closePath(), e.fillStyle = t, e.fill(), e.lineWidth = 4, e.stroke(), Z(e, t, [
		[-34, 58],
		[34, 58],
		[42, 82],
		[-42, 82]
	], 4), Z(e, "#4a230c", [
		[-50, 82],
		[50, 82],
		[54, 108],
		[-54, 108]
	], 4), e.fillStyle = "#000", e.font = "50px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("50x", 0, -28, 84);
}, 2), l3 = () => y2(0, 0, 4, 128, (e) => {
	e.fillStyle = S2(e, 0, 0, 0, 128, "#c891f300", "#c891f355", "#5fd0b4aa", "#8affc9ee", "#8affc900"), e.fillRect(0, 0, 4, 128);
}, 1), u3 = () => y2(0, 0, 120, 160, (e) => {
	e.globalCompositeOperation = "lighter";
	for (let [t, n, r, i] of [
		[
			26,
			104,
			50,
			"255,70,160"
		],
		[
			52,
			82,
			46,
			"150,80,255"
		],
		[
			82,
			58,
			50,
			"60,130,255"
		],
		[
			100,
			30,
			38,
			"60,220,210"
		],
		[
			40,
			118,
			26,
			"255,170,90"
		],
		[
			70,
			72,
			24,
			"255,190,240"
		],
		[
			92,
			44,
			18,
			"200,250,255"
		]
	]) {
		let a = e.createRadialGradient(t, n, 0, t, n, r);
		a.addColorStop(0, `rgba(${i},.5)`), a.addColorStop(.5, `rgba(${i},.18)`), a.addColorStop(1, `rgba(${i},0)`), e.fillStyle = a, e.fillRect(t - r, n - r, r * 2, r * 2);
	}
}, 1), d3 = () => y2(-110, -70, 220, 140, (e) => {
	e.rotate(-.32);
	let t = (t, n) => {
		for (let [r, i, a] of [
			[
				96,
				5,
				"#8f7fd0"
			],
			[
				86,
				9,
				"#ffd9a0"
			],
			[
				74,
				7,
				"#d9a7d8"
			]
		]) e.strokeStyle = a, e.lineWidth = i, e.beginPath(), e.ellipse(0, 0, r, r * .26, 0, t, n), e.stroke();
	};
	t(Math.PI, Math.PI * 2), e.save(), e.beginPath(), e.arc(0, 0, 48, 0, Math.PI * 2), e.clip(), [
		"#ffc987",
		"#ffb47a",
		"#f79a86",
		"#ffc08a",
		"#e98593",
		"#c96f9c"
	].forEach((t, n) => {
		e.fillStyle = t, e.fillRect(-50, -50 + n * 17, 100, 18);
	});
	let n = e.createRadialGradient(-20, -22, 10, -6, -6, 62);
	n.addColorStop(0, "rgba(255,255,255,.35)"), n.addColorStop(.45, "rgba(60,20,90,0)"), n.addColorStop(1, "rgba(40,12,80,.75)"), e.fillStyle = n, e.fillRect(-50, -50, 100, 100), e.restore(), t(0, Math.PI);
}), f3 = "#b97a42", p3 = (e, t, n, r, i) => {
	x2(e, i, t, n, r, 2.5), e.fillStyle = "#ffffff70", e.beginPath(), e.ellipse(t - r * .35, n - r * .4, r * .22, r * .34, .5, 0, Math.PI * 2), e.fill();
}, m3 = (e, t, n, r = 3) => {
	e.beginPath(), n(), e.fillStyle = t, e.fill(), e.lineWidth = r, e.stroke();
}, h3 = (e, t, n) => {
	for (let [t, r, i] of n) x2(e, "#000", t, r, i + 2.5);
	for (let [r, i, a] of n) x2(e, t, r, i, a);
}, g3 = {
	peep: {
		cut: [
			0,
			0,
			1,
			1
		],
		w: 62,
		x: 0,
		y: 44,
		behind(e) {
			let t = [
				[
					-34,
					-62,
					"#ff6161"
				],
				[
					30,
					-66,
					"#5fd0b4"
				],
				[
					-14,
					-78,
					"#ffe927"
				],
				[
					12,
					-82,
					"#70acfe"
				],
				[
					-50,
					-40,
					"#ff9cdd"
				],
				[
					48,
					-44,
					"#ffa24b"
				]
			];
			for (let [n, r] of t) Q(e, "#000", 1.6, [[n, r + 14], [Math.sign(n) * 30, 26]]);
			for (let [n, r, i] of t) p3(e, n, r, 16, i);
		},
		front(e) {
			Z(e, f3, [
				[-38, 24],
				[38, 24],
				[30, 56],
				[-30, 56]
			], 3);
			for (let t = 0; t < 3; t++) Q(e, "#00000055", 1.8, [[-36 + t * 2, 32 + t * 8], [36 - t * 2, 32 + t * 8]]);
			for (let t = -3; t <= 3; t++) Q(e, "#00000055", 1.8, [[t * 10, 26], [t * 8.4, 55]]);
			Z(e, "#d9995a", [
				[-41, 21],
				[41, 21],
				[41, 28],
				[-41, 28]
			], 2.6);
		}
	},
	bk: {
		cut: [
			0,
			.07,
			.8,
			.44
		],
		w: 124,
		x: 0,
		y: 40
	},
	manef: {
		cut: [
			0,
			0,
			.45,
			.46
		],
		w: 56,
		x: 12,
		y: 28,
		front(e) {
			Q(e, "#000", 8.5, [[-16, -44], [-16, 56]]), Q(e, "#d9995a", 4.5, [[-16, -44], [-16, 56]]), m3(e, "#d9995a", () => e.ellipse(-16, 58, 6, 12, 0, 0, Math.PI * 2), 2.4), m3(e, "#e8453c", () => {
				e.moveTo(-66, -12), e.bezierCurveTo(-16, -22, -34, 24, 0, 24), e.bezierCurveTo(34, 24, 48, 24, 66, -2), e.bezierCurveTo(66, 40, 40, 50, 0, 50), e.bezierCurveTo(-44, 50, -66, 34, -66, -12);
			}), Q(e, "#fff", 3, [
				[-44, 32],
				[-20, 38],
				[16, 38],
				[48, 30]
			]);
			for (let [t, n] of [
				[-52, 58],
				[-36, 66],
				[40, 62]
			]) x2(e, "#ffe927", t, n, 2.4);
		}
	},
	thomas: {
		cut: [
			.1,
			0,
			.9,
			1
		],
		w: 62,
		x: 1,
		y: 33,
		clip: (e) => {
			e.beginPath(), e.arc(0, 6, 38, 0, Math.PI * 2);
		},
		behind: (e) => x2(e, "#253a6e", 0, 6, 38, 3),
		front(e) {
			e.lineWidth = 3, e.beginPath(), e.arc(0, 6, 38, 0, Math.PI * 2), e.stroke(), e.lineWidth = 4, e.strokeStyle = "#ffffff90", e.beginPath(), e.arc(0, 6, 32, -2.7, -1.9), e.stroke(), e.strokeStyle = "#000", m3(e, "#aab3c2", () => e.ellipse(0, 36, 64, 17, 0, 0, Math.PI * 2)), m3(e, "#d5dbe6", () => e.ellipse(0, 31, 50, 9, 0, 0, Math.PI * 2), 2), [
				-46,
				-24,
				0,
				24,
				46
			].forEach((t, n) => x2(e, [
				"#ff6161",
				"#ffe927",
				"#5fd0b4",
				"#ff9cdd",
				"#70acfe"
			][n], t, 42 - Math.abs(t) * .1, 4, 1.8));
		}
	},
	jesse: {
		cut: [
			.18,
			0,
			.82,
			.86
		],
		w: 88,
		x: -12,
		y: 27,
		behind: (e) => m3(e, "#2a2233", () => e.roundRect(-60, 14, 60, 20, 8)),
		front(e) {
			m3(e, "#2a2233", () => e.roundRect(-64, 12, 44, 24, 8)), m3(e, "#9fe3ff", () => {
				e.moveTo(24, 16), e.lineTo(38, -14), e.quadraticCurveTo(48, -4, 48, 14);
			}, 2.6), m3(e, "#ffe927", () => {
				e.moveTo(-34, 22), e.lineTo(20, 14), e.quadraticCurveTo(58, 10, 66, 34), e.lineTo(-30, 42), e.closePath();
			}), Q(e, "#111", 5, [[-14, 30], [34, 25]]), x2(e, "#fff", 57, 27, 4, 2), m3(e, "#2a2233", () => e.roundRect(-60, 38, 74, 17, 8));
			for (let t of [
				-48,
				-30,
				-12,
				4
			]) x2(e, "#8d95a5", t, 46.5, 5, 2);
			Q(e, "#000", 7, [
				[26, 56],
				[62, 56],
				[72, 46]
			], [[46, 38], [46, 56]]), Q(e, "#ff6161", 3, [
				[26, 56],
				[62, 56],
				[72, 46]
			]);
		}
	},
	karl: {
		cut: [
			0,
			0,
			1,
			1
		],
		w: 92,
		x: 2,
		y: 38,
		behind: (e) => h3(e, "#aeb4e6", [
			[
				-50,
				24,
				18
			],
			[
				52,
				26,
				17
			],
			[
				-20,
				14,
				22
			],
			[
				26,
				18,
				20
			]
		]),
		front(e) {
			h3(e, "#dfe2ff", [
				[
					-58,
					40,
					15
				],
				[
					-34,
					38,
					19
				],
				[
					-6,
					42,
					19
				],
				[
					24,
					39,
					20
				],
				[
					50,
					42,
					16
				]
			]), e.font = "900 20px -apple-system, sans-serif", e.lineWidth = 4, e.fillStyle = "#fff", [
				"z",
				"Z",
				"Z"
			].forEach((t, n) => {
				e.save(), e.translate(30 + n * 9, -44 - n * 14), e.scale(.7 + n * .25, .7 + n * .25), e.strokeText(t, 0, 0), e.fillText(t, 0, 0), e.restore();
			});
		}
	},
	max: {
		cut: [
			0,
			0,
			1,
			.9
		],
		w: 60,
		x: 0,
		y: 30,
		front(e) {
			Z(e, "#8b7f95", [
				[-52, 28],
				[-34, 17],
				[-8, 23],
				[18, 16],
				[44, 22],
				[58, 40],
				[40, 60],
				[8, 66],
				[-28, 62],
				[-54, 48]
			], 3), Z(e, "#00000022", [
				[-54, 48],
				[-20, 46],
				[10, 52],
				[58, 40],
				[40, 60],
				[8, 66],
				[-28, 62]
			]);
			for (let [t, n, r] of [
				[
					-26,
					36,
					7
				],
				[
					14,
					34,
					5
				],
				[
					32,
					46,
					8
				],
				[
					-4,
					54,
					5
				]
			]) x2(e, "#6b6078", t, n, r), x2(e, "#a397ad", t + 1, n + r * .35, r * .7);
		}
	},
	charles: {
		cut: [
			0,
			0,
			1,
			.68
		],
		w: 66,
		x: 4,
		y: 28,
		behind(e) {
			for (let [t, n] of [
				["#ff9cdd", 1],
				["#ffe927", .7],
				["#fff", .4]
			]) Z(e, t, [
				[-6, 40 - 22 * n],
				[-68, 18 + 14 * (1 - n)],
				[-52, 40],
				[-70, 60 - 6 * (1 - n)],
				[-6, 40 + 22 * n]
			], n === 1 ? 3 : 0);
		},
		front(e) {
			x2(e, "#ffd98a", 8, 42, 25, 3), x2(e, "#fff4c8", 2, 35, 13);
			for (let [t, n, r] of [
				[
					18,
					46,
					5
				],
				[
					4,
					54,
					4
				],
				[
					22,
					33,
					3
				]
			]) x2(e, "#e0a44e", t, n, r);
		}
	},
	sim: {
		cut: [
			0,
			0,
			1,
			1
		],
		w: 62,
		x: 0,
		y: 40,
		front(e) {
			Z(e, "#bcbfd3", [
				[-52, 60],
				[-46, 38],
				[-26, 27],
				[2, 33],
				[24, 25],
				[46, 36],
				[54, 60]
			], 3);
			for (let [t, n, r] of [[
				-26,
				44,
				7
			], [
				18,
				42,
				6
			]]) x2(e, "#8c8fae", t, n, r), x2(e, "#d5d8e6", t + 1, n + 2, r * .7);
			for (let t = 0; t < 5; t++) x2(e, "#a3a6c4", -36 + t * 18, 54 + $(t) * 3, 1.6);
		}
	}
};
function _3(e, t) {
	let n = g3[e];
	if (!n) return;
	let [r, i] = [t.naturalWidth, t.naturalHeight], [a, o, s, c] = [
		n.cut[0] * r,
		n.cut[1] * i,
		n.cut[2] * r,
		n.cut[3] * i
	], l = n.w * c / s;
	return y2(-76, -104, 152, 176, (e) => {
		n.behind?.(e), e.save(), n.clip && (n.clip(e), e.clip()), e.imageSmoothingQuality = "high", e.drawImage(t, a, o, s, c, n.x - n.w / 2, n.y - l, n.w, l), e.restore(), n.front?.(e);
	});
}
// new-games/nullo-crash/scene.ts
var v3 = (e) => 900 * e + 1400 * e * e, y3 = (e) => v3(Math.log(e)), b3 = [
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
], x3 = [
	"#ff9cdd",
	"#5fd0b4",
	"#ffe927",
	"#70acfe",
	"#ffffff",
	"#ffa24b"
], S3 = [
	"#ff6161",
	"#ffe927",
	"#5fd0b4",
	"#70acfe",
	"#ff9cdd"
], C3 = [
	{
		cut: [
			60,
			0,
			730,
			600
		],
		w: 40,
		x: 1,
		y: -3
	},
	{
		cut: [
			90,
			0,
			510,
			480
		],
		w: 33,
		x: -23,
		y: 2
	},
	{
		cut: [
			185,
			0,
			440,
			390
		],
		w: 32,
		x: 24,
		y: 2
	}
], w3 = [
	[-230, -46],
	[-160, -40],
	[-148, 14],
	[-72, 14],
	[-62, 44],
	[106, 46],
	[120, 60],
	[165, 74],
	[185, 108],
	[260, 112]
], T3 = (e) => {
	let t = Math.max(1, w3.findIndex(([t]) => e < t)), [[n, r], [i, a]] = [w3[t - 1], w3[t]];
	return r + (a - r) * Math.min(1, Math.max(0, (e - n) / (i - n)));
}, E3 = [
	[-110, -76],
	[22, -14],
	[136, 20]
], e6 = {
	w: 428,
	h: 500,
	scale: .3,
	x: -68,
	y: -130,
	lamp: {
		x: -11.5,
		y: -118
	}
}, t6 = (e) => Math.min(1, Math.max(0, e)), n6 = (e, t, n) => {
	let r = t6((e - t) / (n - t));
	return r * r * (3 - 2 * r);
}, r6 = (e, t) => (e % t + t) % t, i6 = (e) => {
	let t = Math.sin(e * 91.7 + 3.1) * 24634.6345;
	return t - Math.floor(t);
}, a6 = (e) => e[Math.floor(Math.random() * e.length)], o6 = (e, t) => e + Math.random() * (t - e);
function s6(e) {
	let t = 0;
	for (; t < b3.length - 2 && e > b3[t + 1][0];) t++;
	let [n, r] = [b3[t], b3[t + 1]], i = t6((e - n[0]) / (r[0] - n[0]));
	return [
		1,
		2,
		3
	].map((e) => `rgb(${n[e].map((t, n) => Math.round(t + (r[e][n] - t) * i)).join()})`);
}
var c6 = [
	{
		from: Math.log(10),
		colors: [
			"#a34bff",
			"#ff9cdd",
			"#fff"
		]
	},
	{
		from: Math.log(5),
		colors: [
			"#ff3d7f",
			"#ff9a4b",
			"#fff6c9"
		]
	},
	{
		from: Math.log(2),
		colors: [
			"#ffa21f",
			"#ffe94a",
			"#fff"
		]
	},
	{
		from: -1,
		colors: [
			"#ff5a2e",
			"#ffb02e",
			"#fff6b0"
		]
	}
], l6 = (e) => c6.find((t) => e >= t.from).colors, u6 = [
	3.9,
	8.6,
	12.5
], d6 = [
	1.12,
	1.19,
	1.24,
	1.31,
	...Array.from({ length: 26 }, (e, t) => 13.2 * 1.017 ** t)
];
function f6(e) {
	let t = {
		shack: _2(C2),
		hull: b4(),
		tub: x4(),
		fin: S4(),
		tank: C4(),
		nozzle: w4(),
		chute: E4([
			"#ff6161",
			"#fff4d6",
			"#5fd0b4",
			"#ffe927",
			"#70acfe",
			"#ff9cdd"
		]),
		small: S3.map((e) => E4([
			e,
			"#fff",
			e,
			"#fff"
		], 30)),
		clouds: [[h4("#ffd9c2", "#c9779b", 1), h4("#ffcdbd", "#b56c9c", 5)], [h4("#c3c6ee", "#6a68ad", 9), h4("#aeb4e6", "#5a5ba4", 14)]],
		earth: _2(r3),
		station: _2(i3),
		rocks: _2(() => [
			a3(1),
			a3(12),
			a3(23)
		]),
		comet: _2(o3),
		trophy: _2(c3),
		flag: _2(s3),
		curtain: l3(),
		nebula: u3(),
		ringed: _2(d3),
		yard: _2(T2),
		leftWood: _2(s4),
		behind: _2(c4),
		backTree: _2(l4),
		lineTree: _2(u4),
		pad: _2(f4),
		frontTree: _2(d4)
	}, n = T4(t.hull), r = document.createElement("canvas"), i, a, o = [], s = 0, c = 0, l = 0, u = 0, d = 9, f = 0, p = 0, m = 0, h = 0, g = 1, _ = {
		x: 0,
		y: 0
	}, v = 0, y = 0, b = [], x = [], S = [], C = 0, w = /* @__PURE__ */ new Map(), T, E = [], ee = 0, te = !1, D = !1, O = (e, t) => {
		b.length > 420 && b.shift(), b.push({
			kind: e,
			x: _.x,
			y: _.y,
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
	function k(e, t, n, r) {
		for (let i = 0; i < t; i++) {
			let t = Math.random() * Math.PI * 2, i = n * o6(.25, 1);
			O(e, {
				vx: Math.cos(t) * i,
				vy: Math.sin(t) * i,
				...r()
			});
		}
	}
	function A(e, t, n) {
		b = b.filter((e) => (e.age += t) < e.life);
		for (let e of b) {
			e.vy += e.gravity * t;
			let r = Math.exp(-t * (e.kind === "paper" ? 1.6 : 1.9));
			e.vx *= r, e.kind !== "spark" && (e.vy *= r), e.x += e.vx * t, e.y += e.vy * t + (e.kind === "paper" ? 0 : n), e.kind === "smoke" && e.y > v - 6 && (e.y = v - 6);
		}
		let r = b.filter((e) => e.kind === "smoke"), i = (e) => {
			let t = e.age / e.life;
			return e.size * (.45 + .75 * Math.sqrt(t)) * (1 - n6(t, .55, 1));
		};
		for (let t of r) {
			let n = i(t);
			n < 1 || (e.fillStyle = t.color, e.beginPath(), e.arc(t.x, t.y, n, 0, Math.PI * 2), e.fill());
		}
		for (let t of b) {
			let n = t.age / t.life;
			t.kind !== "smoke" && (e.globalAlpha = 1 - n6(n, .6, 1), e.fillStyle = t.color, t.kind === "spark" ? (e.beginPath(), e.arc(t.x, t.y, t.size * (1 - n * .6), 0, Math.PI * 2), e.fill()) : (e.save(), e.translate(t.x, t.y), e.rotate(t.age * 6 + t.size), e.scale(1, Math.cos(t.age * 9 + t.size)), e.fillRect(-t.size * .7, -t.size * .45, t.size * 1.4, t.size * .9), e.restore()));
		}
		e.globalAlpha = 1;
	}
	function ne(t, n, r, i, a) {
		if (i <= 0 || e) return;
		let o = Math.hypot(n, r) * .62;
		t.save(), t.translate(_.x, _.y), t.globalCompositeOperation = "lighter", t.lineCap = "round", [
			"255,255,255",
			"143,220,255",
			"255,170,235"
		].forEach((e, n) => {
			t.strokeStyle = `rgba(${e},${.75 * i})`, t.lineWidth = 1.4 + n * .7, t.beginPath();
			for (let e = n; e < 84; e += 3) {
				let n = i6(e + 301) * Math.PI * 2, r = (a / (900 - 420 * i) + i6(e + 401)) % 1, s = 60 + o * r * r, c = s + (12 + 230 * r) * i;
				t.moveTo(Math.cos(n) * s, Math.sin(n) * s), t.lineTo(Math.cos(n) * c, Math.sin(n) * c);
			}
			t.stroke();
		}), t.restore();
	}
	function j(t, n, r, i, a) {
		if (i <= 0) return;
		let o = Math.hypot(n, r) * .75;
		t.save(), t.translate(_.x, _.y), t.rotate(e ? 0 : a / 5200);
		let s = t.createRadialGradient(0, 0, 30, 0, 0, o);
		s.addColorStop(0, `rgba(255,226,120,${.62 * i})`), s.addColorStop(.45, `rgba(255,160,90,${.24 * i})`), s.addColorStop(1, "rgba(255,120,200,0)"), t.fillStyle = s, t.beginPath();
		for (let e = 0; e < 14; e++) {
			let n = e / 14 * Math.PI * 2;
			t.moveTo(0, 0), t.arc(0, 0, o, n, n + Math.PI / 14);
		}
		t.fill(), t.restore();
	}
	function M(e, t, n, r) {
		e.save(), e.globalCompositeOperation = "lighter", e.lineCap = "round", bv.forEach((i, a) => {
			let o = m - i.at;
			if (o < -.5 || o > 1.6) return;
			let s = i.x * t, c = n + i.y * (r - n);
			if (o < 0) {
				let t = 1 - (-o / .5) ** 2, n = r + (c - r) * t;
				e.strokeStyle = `rgba(${i.color},.9)`, e.lineWidth = 3, e.beginPath(), e.moveTo(s, n), e.lineTo(s + Math.sin(n / 9) * 2, n + 34 * (1 - t) + 8), e.stroke();
				return;
			}
			o < .3 && oe(e, s, c, 150 * g, i.color, .8 * (1 - o / .3));
			let l = Math.min(170, t * .3) * (.8 + i6(a + 71) * .4), u = (e, t) => {
				let n = e / 34 * Math.PI * 2 + a, r = l * (1 - Math.exp(-Math.max(0, t) * 3.4)) * (e % 2 ? 1 : .62);
				return [s + Math.cos(n) * r, c + Math.sin(n) * r + 46 * Math.max(0, t) ** 2];
			}, d = 1 - n6(o, .7, 1.6);
			for (let [t, n, r] of [[
				i.color,
				4,
				.13
			], [
				"255,255,255",
				1.6,
				.05
			]]) {
				e.strokeStyle = `rgba(${t},${d})`, e.lineWidth = n, e.beginPath();
				for (let t = 0; t < 34; t++) e.moveTo(...u(t, o - r)), e.lineTo(...u(t, o));
				e.stroke();
			}
		}), e.restore();
	}
	function re(e, t, n) {
		for (let r of [
			0,
			.14,
			.3
		]) {
			let i = (m - xv - r) / .8;
			if (i <= 0 || i >= 1) continue;
			let a = Math.sqrt(i) * Math.min(t * .75, 620);
			e.strokeStyle = `rgba(255,240,180,${(1 - i) * .9})`, e.lineWidth = (1 - i) * 12 * g, e.beginPath(), e.ellipse(_.x, n, a, a * .16, 0, 0, Math.PI * 2), e.stroke();
		}
	}
	function ie(e, t, n) {
		for (let r = 0; r < 46; r++) {
			let i = (m - 2 - i6(r + 501) * 2.6) / (1.25 + i6(r + 551) * .5);
			if (i <= 0 || i >= 1) continue;
			let a = (8 + i6(r + 601) * 7) * Math.min(1.3, g);
			e.save(), e.translate(i6(r + 651) * t, -20 + i * (.35 + .65 * i) * (n + 40)), e.rotate(r), e.scale(Math.max(.16, Math.abs(Math.cos(i * 9 + r))), 1), e.fillStyle = r % 3 ? "#ffc93c" : "#ffa24b", e.strokeStyle = "#000", e.lineWidth = 2, e.beginPath(), e.arc(0, 0, a, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = "#b8650a", e.lineWidth = 1.6, e.beginPath(), e.arc(0, 0, a * .6, 0, Math.PI * 2), e.stroke(), e.restore();
		}
	}
	function ae(e, t, n, r, i, a) {
		e.save(), e.translate(t, n), e.rotate(r), e.globalCompositeOperation = "lighter";
		for (let [t, n] of [[.3, .2], [.17, .34]]) {
			let r = e.createLinearGradient(0, 0, i, 0);
			r.addColorStop(0, `rgba(255,244,196,${n * a})`), r.addColorStop(.35, `rgba(255,238,170,${n * a * .55})`), r.addColorStop(1, "rgba(255,238,170,0)"), e.fillStyle = r, e.beginPath(), e.moveTo(0, 0), e.arc(0, 0, i, -t, t), e.closePath(), e.fill();
		}
		e.restore();
	}
	function oe(e, t, n, r, i, a) {
		if (a <= 0) return;
		let o = e.createRadialGradient(t, n, 0, t, n, r);
		o.addColorStop(0, `rgba(${i},${a})`), o.addColorStop(1, `rgba(${i},0)`), e.save(), e.globalCompositeOperation = "lighter", e.fillStyle = o, e.fillRect(t - r, n - r, r * 2, r * 2), e.restore();
	}
	function se(t, n, r, i, a, o, s) {
		let c = (e) => [n[0] + (r[0] - n[0]) * e, n[1] + (r[1] - n[1]) * e + Math.sin(e * Math.PI) * i];
		t.strokeStyle = "#000", t.lineWidth = 2, t.beginPath();
		for (let e = 0; e <= 14; e++) t.lineTo(...c(e / 14));
		t.stroke();
		for (let n = 0; n < a; n++) {
			let [r, i] = c((n + .5) / a), l = e || (Math.floor(o / 900) + n) % 3 != 0;
			t.fillStyle = S3[n % S3.length], t.globalAlpha = l ? 1 : .45, t.beginPath(), t.arc(r, i + s, s, 0, Math.PI * 2), t.fill(), t.globalAlpha = 1, t.lineWidth = 1.5, t.stroke();
		}
	}
	function ce(t, n, r, i, a, o, s) {
		let c = l6(o);
		t.save(), t.translate(n, r), t.scale(i, i), [
			1,
			.68,
			.36
		].forEach((r, i) => {
			let o = 19 * (.35 + r * .65), l = a * r + (e ? 0 : Math.sin(s / 31 + i * 2 + n) * 7 * r), u = e ? 0 : Math.sin(s / 47 + n) * 5;
			t.beginPath(), t.moveTo(-o * .8, 0), t.bezierCurveTo(-o * 1.35, a * .35 * r, -o * .5, a * .6 * r, u, l), t.bezierCurveTo(o * .5, a * .6 * r, o * 1.35, a * .35 * r, o * .8, 0), t.closePath(), t.fillStyle = c[i], t.fill(), i || (t.lineWidth = 3, t.strokeStyle = "#000", t.stroke());
		}), t.restore();
	}
	function le(e) {
		a ? b2(e, a, e6.x, e6.y, e6.scale) : (e.lineWidth = 3, e.strokeStyle = "#000", e.fillStyle = "#2b3d6b", e.beginPath(), e.ellipse(0, 0, 54, 62, 0, Math.PI, 0), e.fill(), e.stroke(), e.fillStyle = "#e0a57c", e.beginPath(), e.arc(-14, -88, 30, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = "#1c1720", e.fillRect(-45, -114, 62, 9), e.strokeRect(-32, -92, 16, 11), e.strokeRect(-10, -92, 16, 11), e.beginPath(), e.arc(-13, -76, 9, .2, Math.PI - .2), e.stroke());
	}
	function N(e, t) {
		let { x: n, y: r } = e6.lamp;
		oe(e, n, r, 15 + t * 5, "255,246,205", .9);
	}
	function P(n, r, i, a, o, s, c, l, u = 0, d = 1) {
		if (n.save(), n.translate(r, i), n.scale(a, a), d > 0) {
			n.save(), n.translate(0, -22), n.rotate(u), n.globalAlpha = Math.min(1, d * 1.6), n.lineWidth = 1.6, n.beginPath();
			for (let e of [
				-28,
				-10,
				10,
				28
			]) n.moveTo(e, -34 * d), n.lineTo(0, 0);
			n.stroke(), n.translate(0, -34 * d), n.scale(1 + (1 - d) * .5, d), b2(n, t.small[s ? 1 : 2 + o.length % 3]), n.restore();
		}
		n.save(), n.rotate(u * .6);
		let f = e ? 0 : Math.sin(l / 130) * 3;
		if (c !== "spa") {
			let t = c === "air" && !e ? Math.sin(l / 110) * 3 : 0;
			Q(n, "#000", 6.4, [[-3, -8], [-4 - t, 0]], [[3, -8], [4 - t, 0]]), Q(n, "#e0a57c", 3.2, [[-3, -8], [-4 - t, 0]], [[3, -8], [4 - t, 0]]);
		}
		Q(n, "#000", 6, [[-5, -17], [-11, -27 + f]], [[5, -17], [11, -27 - f]]), Q(n, "#e0a57c", 3, [[-5, -17], [-11, -27 + f]], [[5, -17], [11, -27 - f]]), Z(n, s ? "#ff6161" : "#70acfe", [
			[-6, -20],
			[6, -20],
			[5, -6],
			[-5, -6]
		], 2), x2(n, "#e0a57c", 0, -26, 7, 2), n.fillStyle = s ? "#ffe927" : "#fff", n.beginPath(), n.arc(0, -27, 7.2, Math.PI, 0), n.fill(), n.stroke(), Q(n, "#000", 2.2, [[-7, -26], [7, -26]]);
		for (let e of [-1, 1]) x2(n, "#9fe3ff", e * 2.9, -25.6, 2.4, 1.3);
		n.restore(), n.font = "900 10px -apple-system, sans-serif", n.textAlign = "center", n.lineWidth = 3.4, n.fillStyle = s ? "#ffe927" : "#fff";
		let p = c === "air" ? 13 : -40;
		n.strokeText(o, 0, p), n.fillText(o, 0, p), n.restore();
	}
	function ue(t, n, r, i, a, o, s) {
		let c = (e, t) => [r + e * a, i + t * a], l = ny(n.x);
		t.strokeStyle = "#000", E3.forEach(([r, i], o) => {
			let u = [
				10,
				3,
				1
			][o], d = n.rest > 0 && l.points === u;
			if (n.rest > 0 && !d) return;
			let [f, p] = c(r, i - (d ? Math.min(1, n.rest * 1.4) * 34 : e ? 0 : Math.sin(s / 260 + o) * 3)), m = a * (d ? 1.5 : o ? .9 : 1.15);
			t.save(), t.translate(f, p), t.scale(m, m), t.font = "900 17px -apple-system, sans-serif";
			let h = `+${u * n.bonus}`, g = t.measureText(h).width / 2 + 7;
			t.beginPath(), t.roundRect(-g, -12, g * 2, 24, 9), t.fillStyle = o ? "#fff" : "#ffe927", t.fill(), t.lineWidth = 2.6, t.stroke(), d || Z(t, "#000", [
				[-5, 13],
				[5, 13],
				[0, 20]
			]), t.textAlign = "center", t.textBaseline = "middle", t.fillStyle = "#000", t.fillText(h, 0, 1), t.restore();
		});
		let u = (e) => ny(e).points === 10 ? "spa" : "stand";
		for (let e of n.others) P(t, ...c(e.x, T3(e.x)), a * 1.1, e.name, !1, u(e.x), s + e.id * 900, 0, 0);
		let [d, f] = c(n.x, T3(n.x)), p = o + (f - o) * n.t, m = n.rest > 0;
		m || (t.fillStyle = `rgba(0,0,0,${.12 + n.t * .3})`, t.beginPath(), t.ellipse(d, f, (16 - n.t * 5) * a, 4 * a, 0, 0, Math.PI * 2), t.fill());
		let h = m && l.points === 10;
		if (P(t, d, p, a * 1.35, "You", !0, m ? u(n.x) : "air", s, e ? 0 : Math.max(-.45, Math.min(.45, n.v / 420)), m ? Math.max(0, 1 - n.rest * 2.2) : Math.min(1, .3 + n.t * 9)), h || m && l.points === 0 && n.x < 0) {
			let r = e ? 0 : 26;
			for (let e = 0; e < r; e++) {
				let r = n.rest * (.9 + i6(e + 5) * .6);
				if (r > 1) continue;
				let i = -Math.PI * (.12 + i6(e) * .76), o = 70 + i6(e + 50) * 110;
				x2(t, h ? e % 3 ? "#9fe3ff" : "#fff" : e % 2 ? "#418a68" : "#205550", d + Math.cos(i) * o * r * a, p + (Math.sin(i) * o * r + 190 * r * r) * a, (1 - r) * 5.5 * a, 1.4);
			}
		}
	}
	return {
		meet(e, t) {
			let n = _3(e, t);
			n && w.set(e, n);
		},
		at(e, t) {
			if (T && Math.hypot(e - T.x, t - T.y) < T.r) return { friend: T.id };
			if (Math.abs(e - _.x) < 105 * g && t > _.y - 150 * g && t < _.y + 150 * g) return { rocket: !0 };
		},
		greet(e) {
			if (T?.id === e) {
				E.push({
					id: e,
					age: 0,
					x: T.x,
					y: T.y
				});
				let { x: t, y: n } = T;
				k("paper", 34, 420, () => ({
					x: t,
					y: n,
					color: a6(x3),
					life: o6(.8, 1.5),
					size: o6(5, 9),
					gravity: 240
				}));
			}
		},
		pump() {
			ee = 1;
			for (let e of [-1, 1]) O("smoke", {
				x: _.x + e * 68 * g,
				y: _.y + 24 * g,
				vx: e * o6(40, 120),
				vy: o6(-90, -30),
				life: .5,
				size: 9 * g,
				color: "#ff9cdd"
			});
		},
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
			}(e, e6.w, e6.h);
		},
		join(e, t) {
			let n = C3[e];
			n && (o[e] = e3(t, n.cut, n.w));
		},
		reset() {
			c = l = u = p = m = f = h = 0, d = 9, b = [], x = [], te = D = !1, S = [], C = 0, E = [], T = void 0;
		},
		jump(e, t, n = !1) {
			S.push({
				age: 0,
				side: C % 2 ? 1 : -1,
				lane: Math.floor(C / 2) % 3,
				name: e,
				won: t,
				mine: n
			}), C++;
		},
		liftoff(e = 0) {
			l = 9 + e * 6, e === 1 && k("paper", 70, 700, () => ({
				color: a6(x3),
				life: o6(1, 1.9),
				size: o6(6, 10),
				gravity: 300
			})), f = 1, u = .35;
		},
		gate(t, n) {
			if (f = Math.max(f, n ? 1 : .6), !e) {
				n && (u = Math.max(u, .16));
				for (let e = 0; e < (n ? 34 : 18); e++) {
					let n = Math.random() * Math.PI * 2, r = o6(260, 560);
					O("spark", {
						x: _.x + Math.cos(n) * 110 * g,
						y: _.y + 30 * g + Math.sin(n) * 24 * g,
						vx: Math.cos(n) * r,
						vy: Math.sin(n) * r * .4 + 120,
						color: e % 3 ? `rgb(${t})` : "#fff",
						life: o6(.4, .9),
						size: o6(2, 4.5)
					});
				}
			}
		},
		moon(e) {
			te = e, u = 1, l = 16, k("spark", 60, 900, () => ({
				color: a6([
					"#fff",
					"#ffe927",
					"#8fdcff"
				]),
				life: o6(.4, .9),
				size: o6(2, 5)
			}));
		},
		win() {
			u = .35, k("paper", 90, 760, () => ({
				color: a6(x3),
				life: o6(1.3, 2.2),
				size: o6(6, 11),
				gravity: 320
			}));
		},
		crash() {
			y = _.x, l = 26, u = 1, d = 0, k("spark", 54, 640, () => ({
				color: a6([
					"#ff6161",
					"#ffa24b",
					"#ffe927",
					"#fff"
				]),
				life: o6(.4, .9),
				size: o6(3, 7),
				gravity: 500
			})), k("smoke", 30, 330, () => ({
				color: a6([
					"#fff6e0",
					"#ffcf8a",
					"#c9b7d6",
					"#8d85a8"
				]),
				life: o6(.8, 1.7),
				size: o6(20, 42) * g,
				gravity: -40
			}));
			let e = (e, t, n) => x.push({
				x: e * g,
				y: t * g,
				vx: e * o6(4, 7) + o6(-60, 60),
				vy: o6(-420, -120) + t,
				turn: 0,
				spin: o6(-9, 9),
				draw: n
			});
			for (let n = 0; n < 7; n++) {
				let r = 108 / 7, i = -54 + n * r;
				e(i + r / 2, 58, (e) => {
					e.save(), e.beginPath(), e.rect(-7.714285714285714, -28, r, 58), e.clip(), b2(e, t.hull, -(i + r / 2), -58), e.restore(), e.lineWidth = 3, e.strokeStyle = "#000", e.strokeRect(-7.714285714285714, -28, r, 54);
				});
			}
			for (let n of [-1, 1]) e(n * 70, 56, (e) => b2(e, t.tank)), e(n * 50, 50, (e) => {
				e.scale(n, 1), b2(e, t.fin, -26, -40);
			});
			e(0, 100, (e) => b2(e, t.nozzle, 0, -10));
		},
		draw(a, C, P, F) {
			let { time: de, wait: I, fuel: fe = 0, landing: pe } = F, me = pe ? "ground" : F.phase, L = pe ? .3 * (1 - pe.t) ** 1.6 : F.climb, he = Math.min(.05, Math.max(0, (de - s) / 1e3));
			s = de;
			let R = me === "flying", ge = me === "crashed", _e = me === "top", ve = t6(L / 2.6);
			ee *= Math.exp(-he * 9), (F.phase === "flying" || F.phase === "top") && (c += (1 - c) * (1 - Math.exp(-he * 1.7))), F.phase === "crashed" && (p += he), F.phase === "top" && (m += he), _e && !D && m >= .95 && (D = !0, l = 24, u = .45, k("paper", 110, 900, () => ({
				color: a6(x3),
				life: o6(1.6, 2.8),
				size: o6(6, 12),
				gravity: 210
			}))), l *= Math.exp(-he * 5), u = Math.max(0, u - he * 3.2), f *= Math.exp(-he * 2.4), d += he;
			let z = ge ? 130 * p * p * Math.min(1, 1.6 / Math.max(p, .01)) : 0, ye = Math.max(0, v3(L) - z), be = c;
			pe && (c = l = 0);
			let xe = Math.max(-60, Math.min(140, ye - h));
			h = ye;
			let B = Math.max(120, P - F.top - F.bottom), V = C >= 700, Se = V ? 150 : Math.max(24, Math.min(78, (B - 290) * .4)), Ce = V ? C / 2 + 115 : C * .64, we = (e) => {
				let t = (t, n) => {
					let r = Math.min(1, Math.max(0, (e - t) / (n - t)));
					return r * r * (3 - 2 * r);
				}, n = t(Ce - (V ? 230 : 125), Ce - (V ? 90 : 45)), r = t(V ? Ce - 420 : C * .17, V ? Ce - 620 : -C * .06);
				return (n * (V ? 112 : 74) + r * (V ? 85 : 50)) * (1 + Math.sin(e / 31) * .07 + Math.sin(e / 13) * .04);
			};
			g = Math.max(.5, Math.min(V ? 1.5 : 1.12, B / 335)), v = P - F.bottom - Se + ye;
			let Te = P - F.bottom - Se - 123 * g, Ee = F.top + (B - 335 * g) / 2 + 150 * g, et = Te + (Math.min(Te, Ee) - Te) * c, tt = _e ? 1 - n6(m, 0, .9) : 1, nt = e ? 0 : tt * (R || _e ? Math.sin(de / 520) * (5 + ve * 13) * c : 0), rt = ge ? Math.max(0, 1 - (p / .38 - 1) ** 2) * 62 - n6(p, .3, 1.1) * 60 - Math.max(0, p - .4) * 24 : 0, it = _e && !e ? Math.abs(Math.sin((m - xv) * 5.2)) * 13 * g * n6(m, 1.25, 1.6) : 0, at = _e ? (1 - tt) * 24 * g - it : e ? 0 : R ? Math.sin(de / 300) * 6 * c : 0, ot = me === "ground" && !pe ? n6(3 - I, 0, 3) : 0, st = e ? 0 : l + (R ? .3 + ve * .9 : 0) + ot * 1.6;
			_ = {
				x: Ce + (C / 2 - Ce) * c + nt,
				y: Math.min(et + at - rt * g, ge ? v - 30 * g : 1e400)
			};
			let ct = V ? 1.25 : Math.min(.62, C / 390 * .62), lt = V ? C / 2 - 258 : 196 * ct, ut = 120 * ct + (V ? 16 : 8), dt = (e) => (Math.sin(e / 53) * 9 + Math.sin(e / 21 + 2) * 5 + Math.sin(e / 127 + 1) * 8) * (V ? 1.1 : .5), ft = [...[
				[36, 9],
				[70, 12],
				[100, 15],
				[117, 28],
				[122, 48],
				[124, 72]
			].map(([e, t]) => [lt + e * ct, t * ct]), [Math.max(lt + 126 * ct, Ce - (V ? 90 : 60)), ut - (V ? 18 : 12)]];
			i && i.w === C || (i = _2(() => ({
				w: C,
				far: m4(C + 40, V ? 210 : 130, "#5b3f86", "#f7b3a4", 2),
				trees: a4(C + 40, V ? 120 : 84, 34, "#33285f", void 0, 4),
				near: a4(C + 40, V ? 190 : 118, 46, "#15233f", "#1f4354", 8),
				shore: r4(C + 40, V ? 58 : 30, V, (e) => we(e - 20), dt),
				herbs: E2(C + 40, V ? 190 : 100, V),
				tall: t4(C + 40, (e) => ut - (V ? 20 : 8) + dt(e), V ? 1.4 : .8, (e) => (e - 20 < lt - 125 * ct ? 88 : e - 20 < lt + 112 * ct ? 96 : 40) * ct, ft.map(([e, t]) => [e + 20, t]), V ? 21 : 11),
				wood: o4(V ? C / 2 + 180 : C - 120, V)
			}))), a.save();
			let [pt, mt, ht] = s6(L), gt = P - F.bottom * .75, _t = a.createLinearGradient(0, 0, 0, gt);
			_t.addColorStop(0, pt), _t.addColorStop(.55, mt), _t.addColorStop(1, ht), a.fillStyle = _t, a.fillRect(0, 0, C, P);
			let vt = e ? 1 : 1 + f * .045;
			a.translate(C / 2, _.y), a.scale(vt, vt), a.translate(-C / 2 + (Math.random() - .5) * st, -_.y + (Math.random() - .5) * st);
			let yt = V ? 1.5 : 1.42, bt = P - F.bottom - Se;
			if (pe) {
				let e = Math.max(-10, V ? lt + 20 * ct - C / 2 / yt : 0);
				a.translate(0, bt - (B < 300 ? 38 : 0)), a.scale(yt, yt), a.translate(-e, -bt);
			}
			a.lineJoin = a.lineCap = "round";
			let xt = n6(L, .1, 1.1);
			a.fillStyle = "#fff";
			let St = V ? 170 : 90, Ct = R ? t6((L - 1.4) / 2) : 0;
			for (let t = 0; t < St; t++) {
				let n = .03 + t % 3 * .035, r = r6(i6(t) * P + ye * n, P + 20) - 10, i = 1 - n6(r, gt * .35, gt * .8), o = e ? 1 : .72 + .28 * Math.sin(de / 260 + t * 1.7);
				a.globalAlpha = Math.max(xt, i * .55) * o * (.45 + t % 3 * .27);
				let s = 1.2 + t % 3 * .75;
				a.fillRect(i6(t + 500) * C, r, s, s * (1 + (e ? 0 : t % 3 * Ct * 3)));
			}
			a.globalAlpha = 1, L < 1 && oe(a, C * .76, gt - 70 + ye * .2, C * .5 + 90, "255,170,90", .5 * (1 - n6(L, 0, .8)));
			let wt = n6(L, .66, .78) * (1 - n6(L, 1.65, 2.1)) * (1.55 - .55 * n6(L, .8, 1.3));
			if (wt > .01) {
				let [n, i] = [Math.ceil(C / 5), Math.ceil(P / 5)];
				(r.width !== n || r.height !== i) && (r.width = n, r.height = i);
				let o = r.getContext("2d");
				o.globalCompositeOperation = "source-over", o.clearRect(0, 0, n, i), o.globalCompositeOperation = "lighter";
				let s = e ? 0 : de / 1e3;
				for (let e = 0; e < 3; e++) for (let r = 0; r < n; r++) {
					let n = r * 5, i = Math.sin(n / (95 + e * 34) + s * (.5 + e * .13) + e * 2) * 34 + Math.sin(n / 37 - s * .8 + e) * 9, a = P * (.24 + e * .05) + Math.sin(n / 21 + s * 1.6 + e * 4) * 26, c = P * (.05 + e * .13) + i + (L - .9) * 130;
					o.globalAlpha = Math.min(1, wt * (.5 + .35 * Math.sin(n / 58 + s * .9 + e * 3)) * .42), o.drawImage(t.curtain.el, r, c / 5, 1, a / 5);
				}
				a.save(), a.globalCompositeOperation = "lighter", a.drawImage(r, -20, -20, C + 40, P + 40), a.restore();
			}
			let Tt = n6(L, 2.25, 2.55) * (1 - n6(L, 3.3, 3.75));
			if (Tt > 0 && (a.save(), a.globalCompositeOperation = "lighter", a.globalAlpha = Tt * (e ? .85 : .85 + Math.sin(de / 1700) * .1), a.drawImage(t.nebula.el, -C * .1, -P * .2 + (L - 2.3) * P * .16, C * 1.2, P * 1.1), a.restore()), R && !e) for (let [e, t] of (cy(F.round ?? 0) ? [...u6, ...d6] : u6).entries()) {
				let n = (L - Math.log(t)) / iy(750);
				if (n <= 0 || n >= 1) continue;
				let r = (V ? 230 : 150) * Math.sin(n * Math.PI), i = C * (.25 + i6(e + 811) * 1.05) - n * C * .5, o = F.top * .7 + i6(e + 871) * B * .8 + n * C * .24, s = a.createLinearGradient(i, o, i + r, o - r * .48);
				s.addColorStop(0, `rgba(255,255,255,${Math.sin(n * Math.PI)})`), s.addColorStop(1, "rgba(160,200,255,0)"), a.strokeStyle = s, a.lineWidth = 3, a.beginPath(), a.moveTo(i, o), a.lineTo(i + r, o - r * .48), a.stroke(), oe(a, i, o, 17, "255,255,255", Math.sin(n * Math.PI));
			}
			let Et = (e, t, n, r, i, o = 0) => {
				let s = _.y + o + (ye - y3(e)) * t;
				if (!(s + (n.y + n.h) * i < -20 || s + n.y * i > P + 20)) return b2(a, n, r, s, i), s;
			};
			ne(a, C, P, R ? n6(L, Math.log(38), Math.log(50)) : _e ? 1 - n6(m, 0, .55) : 0, de), _e && j(a, C, P, n6(m, .7, 1.3), de);
			let en = _e ? n6(m, 0, .95) : 0, tn = Ee + 136 * g;
			if (L > 1.75) {
				let e = t6((L - 1.75) / 1.55), t = n6(L, 3.3, 3.9), n = Math.max(C * 1.05, 520), r = 15 * ((C * .27 + 20) / 15) ** e, i = (e, n) => e + (n - e) * t;
				a.globalAlpha = n6(L, 1.75, 1.95);
				let [o, s, c] = [
					i(C * .79, C / 2),
					i(F.top + B * .2, tn + n),
					r * (n / r) ** t
				];
				oe(a, o, s, c * 1.5, "210,220,255", .22), _2(() => n3(a, o, s, c)), a.globalAlpha = 1;
			}
			let nn = n6(L, 3.45, 3.85);
			nn > 0 && (a.globalAlpha = nn, b2(a, t.earth, C * .17, F.top + B * .12, g), a.globalAlpha = 1);
			let rn = V ? 1.5 : .95;
			Et(10, .3, t.station, C * .22, rn, -70), Et(15, .2, t.ringed, C * .16, rn * 1.1, -90);
			for (let e = 0; e < 16; e++) {
				let n = e % 2 ? .02 + i6(e + 40) * .24 : .76 + i6(e + 40) * .24;
				Et(17 + i6(e + 20) * 7, .24 + i6(e) * .12, t.rocks[e % 3], n * C, rn * (.45 + i6(e + 60) * .7));
			}
			Et(31, .3, t.comet, C * .16, rn, -30);
			let an = n6(L, .95, 1.5) * (1 - n6(L, 1.7, 2.5));
			if (an > 0) {
				let e = C * 1.5 + 300, t = P - F.bottom + 110 - an * 130 + e;
				for (let [n, r] of [
					[30, "#3f9dff22"],
					[16, "#6fc0ff44"],
					[6, "#bfe6ffaa"]
				]) a.fillStyle = r, a.beginPath(), a.arc(C / 2, t, e + n, 0, Math.PI * 2), a.fill();
				let n = a.createLinearGradient(0, t - e, 0, t - e + 230);
				n.addColorStop(0, "#3f8fd8"), n.addColorStop(1, "#0f2a5e"), a.fillStyle = n, a.beginPath(), a.arc(C / 2, t, e, 0, Math.PI * 2), a.fill();
				for (let n = 0; n < 46; n++) {
					let r = -Math.PI / 2 + (i6(n + 70) - .5) * (C / e) * 1.1, i = e - 12 - i6(n + 170) * 120;
					a.fillStyle = "#ffd98a", a.globalAlpha = .35 + i6(n + 270) * .6, a.fillRect(C / 2 + Math.cos(r) * i, t + Math.sin(r) * i, 2.4, 2.4);
				}
				a.globalAlpha = 1;
			}
			ye < 5e3 && (b2(a, i.far, -20, gt - 44 + ye * .22), a.fillStyle = "#5b3f86", a.fillRect(-20, gt - 42 + ye * .22, C + 40, P), b2(a, i.trees, -20, gt - 22 + ye * .42), a.fillStyle = "#33285f", a.fillRect(-20, gt - 20 + ye * .42, C + 40, P));
			let on = .55 + xt * .45, sn = {
				x: _.x + e6.lamp.x * g,
				y: _.y + e6.lamp.y * g
			}, cn = -1.02 + (e ? 0 : Math.sin(de / 900) * .2 + Math.sin(de / 370) * .05), ln = (n) => {
				for (let r = 0; r < 26; r++) {
					if ((r % 4 == 0 && r > 7) !== n || r % 8 < 3 && r < 8) continue;
					let i = r > 7, o = i ? 1.5 + i6(r) * .42 : 1.1 + r * .045, s = n ? 1.3 : (i ? .85 : .6) + i6(r + 60) * .3, c = t.clouds[+(o > 1.45)][r % 2];
					a.globalAlpha = n ? .93 : .8;
					let l = n ? (r % 8 ? C + 40 : -40) + (i6(r + 30) - .5) * 60 : i6(r + 30) * (C + 120) - 60, u = e ? 0 : Math.sin(de / 4e3 + r) * 12;
					Et(o, s, c, l + u, (n ? 1.5 : .75 + i6(r + 90) * .5) * (V ? 1.7 : 1));
				}
				a.globalAlpha = 1;
			};
			ln(!1);
			let un = n6(L, .4, .62) * (1 - n6(L, .66, .72));
			if (un > 0 && !pe && (a.globalAlpha = un * .5, a.fillStyle = "#b9b6e6", a.fillRect(-40, -40, C + 80, P + 80), a.globalAlpha = 1), pe || ae(a, sn.x, sn.y, cn, Math.max(C, P) * .6, on * .55), !e && !pe) {
				a.fillStyle = "#fffbe0";
				for (let e = 0; e < 30; e++) {
					let t = r6(i6(e + 900) * C + Math.sin(de / 1300 + e) * 14, C), n = r6(i6(e + 990) * P + ye * (.7 + e % 4 * .18) + de * .012, P), r = Math.abs(Math.atan2(n - sn.y, t - sn.x) - cn);
					if (r > .27) continue;
					let i = Math.hypot(t - sn.x, n - sn.y) / (P * .7);
					a.globalAlpha = t6((.27 - r) * 7) * t6(1.05 - i) * on, a.beginPath(), a.arc(t, n, 1.1 + e % 3 * .7, 0, Math.PI * 2), a.fill();
				}
				a.globalAlpha = 1;
			}
			let dn = v - ut, fn = v + (V ? 34 : 20);
			if (dn < P + 240) {
				b2(a, i.near, -20, dn + 2), a.fillStyle = "#2f6b52", a.beginPath(), a.moveTo(-40, dn - 6), a.quadraticCurveTo(C * .5, dn - 14, C + 40, dn - 2), a.lineTo(C + 40, fn), a.lineTo(-40, fn), a.fill(), b2(a, i.herbs, -20, dn);
				let n = a.createLinearGradient(0, fn, 0, fn + 190);
				n.addColorStop(0, "#d9788f"), n.addColorStop(.35, "#7a4a92"), n.addColorStop(1, "#262a68"), a.fillStyle = n;
				let r = (t) => fn + we(t) + 3 + Math.sin(t / 23) * 3 + (e ? 0 : Math.sin(de / 700 + t / 41) * 2.2);
				a.beginPath();
				for (let e = -40; e <= C + 40; e += 10) a.lineTo(e, r(e));
				a.lineTo(C + 40, P + 600), a.lineTo(-40, P + 600), a.fill(), a.strokeStyle = "#ffe9dc", a.lineWidth = 3, a.beginPath();
				for (let e = -40; e <= C + 40; e += 10) a.lineTo(e, r(e));
				a.stroke(), a.strokeStyle = "#ffe9dc", a.lineWidth = 2;
				for (let t = 0; t < C / 15; t++) {
					let n = fn + 11 + i6(t + 611) * 150, r = i6(t + 640) * C + (e ? 0 : Math.sin(de / 1100 + t) * 7);
					n < fn + Math.max(we(r), we(r + 28)) + (V ? 52 : 26) || (a.globalAlpha = .25 + i6(t + 670) * .35, a.beginPath(), a.moveTo(r, n), a.lineTo(r + 10 + i6(t) * 18, n), a.stroke());
				}
				a.globalAlpha = 1;
				let s = lt;
				oe(a, s - 40 * ct, dn - 40 * ct, 130 * ct, "255,190,90", .35), b2(a, t.behind, s, dn, ct), b2(a, i.wood, s + 138 * ct, dn), b2(a, t.leftWood, s, dn, ct), b2(a, t.backTree, s, dn, ct), b2(a, t.shack, s, dn, ct), b2(a, t.lineTree, s, dn, ct), _2(() => p4(a, ft.map(([e, t]) => [e, t + dn]), ct)), b2(a, t.yard, s, dn, ct), C3.forEach((t, n) => {
					let r = o[n];
					if (!r) return;
					let i = s + (w2.x + t.x) * ct, c = dn + (w2.y + t.y + 3) * ct, l = e ? 0 : (1 + Math.sin(de / 1500 + n * 2)) * .9 * ct;
					a.save(), a.beginPath(), a.rect(i - 40 * ct, c - 80 * ct, 80 * ct, 80 * ct), a.clip(), b2(a, r, i, c + l, ct), a.restore(), a.strokeStyle = "#d9fbff", a.lineWidth = 1.6 * ct, a.beginPath(), a.ellipse(i, c, t.w * .46 * ct, 2.6 * ct, 0, 0, Math.PI), a.stroke();
				}), b2(a, i.tall, -20, dn), b2(a, t.frontTree, s, dn, ct), b2(a, i.shore, -20, fn);
				let c = (t, n, r, i, o) => {
					for (let c = 0; c < 4; c++) {
						let l = e ? c / 4 : (de / 2600 + c / 4) % 1;
						a.globalAlpha = o * (1 - l), a.fillStyle = "#f3e4ef", a.beginPath(), a.arc(s + (t + Math.sin(l * 5 + c) * 6 + l * 12) * ct, dn + (n - l * r) * ct, (i + l * i * 2.2) * ct, 0, Math.PI * 2), a.fill();
					}
					a.globalAlpha = 1;
				};
				if (c(60, -194, 62, 5, .42), c(w2.pipe.x, w2.pipe.y - 14, 58, 5, .5), c(w2.x - 42, w2.y - 4, 30, 5, .3), c(w2.x + 40, w2.y - 2, 26, 5, .3), pe || (a.globalAlpha = .26 * (1 - n6(L, 0, .25)), a.fillStyle = "#43306f", a.fillRect(-40, -40, C + 80, P + 80), a.globalAlpha = 1), b2(a, t.pad, Ce, v, g), pe && (ue(a, pe, lt, dn, ct, bt - (bt - F.top - 70) / yt, de), !e && !pe.rest)) {
					a.strokeStyle = "#fff", a.lineWidth = 2;
					for (let e = 0; e < 12; e++) {
						let t = r6(i6(e + 20) * C + de / 1e3 * pe.wind * 260, C + 80) - 40;
						a.globalAlpha = Math.min(.65, Math.abs(pe.wind) * .9), a.beginPath(), a.moveTo(t, bt - i6(e + 33) * B * .62), a.lineTo(t + pe.wind * 46, bt - i6(e + 33) * B * .62), a.stroke();
					}
					a.globalAlpha = 1;
				}
			}
			if (pe) {
				b = [], x = [], S = [], c = be, a.restore();
				return;
			}
			if (R && !e && L > .12) {
				a.strokeStyle = "#fff", a.lineWidth = 2.5;
				for (let e = 0; e < (V ? 14 : 7); e++) {
					let t = i6(e + 300) * C;
					if (Math.abs(t - _.x) < 78 * g) continue;
					a.globalAlpha = Math.min(.3, ve * .45) * (.35 + e % 4 * .2);
					let n = 24 + ve * 150, r = r6(i6(e + 400) * P + ye * 1.9, P + n * 2) - n;
					a.beginPath(), a.moveTo(t, r), a.lineTo(t, r + n), a.stroke();
				}
				a.globalAlpha = 1;
			}
			let pn = R || _e && m < .92 || ot > .05;
			if (pn && !e) {
				let e = ot ? ot * 26 : 34;
				for (let t of y4) {
					let n = _e || _.y + (t.y + 24) * g > v - 60;
					!n && t.size !== 1 || Math.random() > he * e * (t.size === 1 ? 1.4 : 1) || O("smoke", {
						x: _.x + t.x * g,
						y: _.y + (t.y + (n ? 14 : 62)) * g,
						vx: n ? a6([-1, 1]) * o6(90, 330) : o6(-34, 34),
						vy: n ? o6(-24, 6) : o6(140, 300),
						life: n ? o6(.9, 1.8) : o6(.45, .9),
						size: (n ? o6(18, 34) : o6(9, 19)) * g,
						color: a6(_e ? [
							"#eceef6",
							"#c3c6da",
							"#a3a6c4"
						] : n ? [
							"#fff3e2",
							"#ffdcb8",
							"#e3c4d4"
						] : L > 1.3 ? ["#b9b4e0", "#8d8ac2"] : ["#ffe6cf", "#e0bfd4"])
					});
				}
			}
			if (_e && !e && (M(a, C, F.top, tn), re(a, C, tn)), A(a, he, xe * .55), en > .98) {
				let n = e ? 1 : t6((m - .95) / .3), r = n * (1 + Math.sin(n * Math.PI) * .25), i = Math.min(C / 2 - 44 * g, 138 * g);
				b2(a, t.trophy, C / 2 - i, tn + 12 * g - 60 * g * r, .55 * g * r), b2(a, t.flag, C / 2 + 94 * g, tn + 8 * g, .85 * g * r);
			}
			let mn = (t) => {
				if (!R || e) return;
				let n = F.record ?? 0, r = oy.filter((e) => !n || !sy(e.at, n)).map((e) => ({
					...e,
					gold: !1
				}));
				for (let { at: e, color: i, gold: o } of n ? [...r, {
					at: n,
					color: "255,205,60",
					gold: !0
				}] : r) {
					let n = (Math.log(e) - L) / iy(1e3);
					if (n > 1.6 || n < -.45) continue;
					let r = t6(-n / .45), s = _.y + 30 * g - (n > 0 ? n / 1.5 * (_.y + 40) : n * P * .9), c = Math.min(C * .46, 128 * g) * (1 + r * .7), l = c * (.2 + r * .08), u = (1 - r) * n6(1.6 - n, 0, .25);
					a.save(), a.globalCompositeOperation = "lighter";
					for (let [e, n] of [
						[22, .16],
						[11, .34],
						[4, 1]
					]) a.strokeStyle = `rgba(${i},${u * n})`, a.lineWidth = e * g, a.beginPath(), a.ellipse(_.x, s, c, l, 0, t ? 0 : Math.PI, t ? Math.PI : Math.PI * 2), a.stroke();
					a.restore(), o && t && n > .45 && (a.save(), a.globalAlpha = u * n6(n, .45, .6), a.font = `900 ${V ? 17 : 14}px -apple-system, sans-serif`, a.textAlign = "center", a.lineWidth = 4, a.strokeStyle = "#000", a.fillStyle = "#ffcd3c", a.strokeText("Your best", _.x, s + l + 20 * g), a.fillText("Your best", _.x, s + l + 20 * g), a.restore());
				}
			};
			if (mn(!1), pn && oe(a, _.x, _.y + 150 * g, (120 + ve * 60) * g, "255,140,60", .3 * (ot || 1)), a.save(), a.translate(_.x, _.y), a.scale(g, g), a.strokeStyle = "#000", ge) {
				let r = e ? 1 : t6((p - .3) / .35), i = r < 1 ? r * (1 + Math.sin(r * Math.PI) * .3) : 1 + Math.sin(p * 5) * .015;
				a.rotate(e ? 0 : Math.sin(p * 2.7) * .15 * t6(p * 2));
				let o = -150 - 18 * r;
				if (r > 0) {
					a.lineWidth = 2, a.beginPath();
					for (let e of [
						-1,
						-.36,
						.36,
						1
					]) a.moveTo(e * 86 * i, o), a.lineTo(Math.sign(e) * 56, 4);
					a.stroke(), a.save(), a.translate(0, o), a.scale(i, r), b2(a, t.chute), a.restore();
				}
				b2(a, t.tub), le(a), b2(a, n), N(a, on);
			} else {
				a.rotate(nt * .006 + (e ? 0 : ot * Math.sin(de / 28) * .012));
				let n = e ? 0 : f * .05;
				if (a.scale(1 - n, 1 + n), pn) {
					let e = ot ? 10 + ot * (26 + fe * 26) : _e ? 12 + 60 * tt : (46 + ve * 62 + f * 40) * (1 + fe * .45);
					for (let t of y4) ce(a, t.x, t.y, t.size, e / (t.size === 1 ? 1 : .8), L, de);
				}
				b2(a, t.nozzle, 0, 90);
				for (let e of [-1, 1]) a.save(), a.scale(e, 1), b2(a, t.fin, 40, 30), b2(a, t.tank, 68, 54), a.restore();
				if (fe > 0) for (let t of [-1, 1]) {
					a.save(), a.beginPath(), a.roundRect(t * 68 - 13.5, 32, 27, 47, 11), a.clip(), a.fillStyle = fe === 1 ? "#ffe927" : "#ff7ac0", a.globalAlpha = .8;
					let n = 80 - 48 * fe - ee * 3 + (e ? 0 : Math.sin(de / 170 + t) * 1.5);
					a.fillRect(t * 68 - 16, n, 32, 60), a.restore();
				}
				b2(a, t.tub), le(a), b2(a, t.hull), se(a, [-61, 1], [61, 1], 16, 9, de, 3.6), N(a, on);
			}
			a.restore(), mn(!0), ln(!0), a.strokeStyle = "#000", T = void 0;
			let hn = C / 2 - 74 * g, gn = Math.min(V ? 1.7 : 1.15, Math.max(.56, hn / 138));
			if (Cv.forEach((t, n) => {
				let r = w.get(t.id), i = E.find((e) => e.id === t.id);
				if (!r) return;
				if (t.at === 50) {
					let t = _e ? e ? 1 : t6((m - .6) / .35) : 0;
					t && b2(a, r, C / 2 - Math.min(C / 2 - 66 * gn, 230 * g), tn + 70 * g, gn * t);
					return;
				}
				if (i) {
					i.age += he;
					let e = i.age / .7;
					e < 1 && b2(a, r, i.x, i.y - e * 90, gn * (1 + Math.sin(e * Math.PI) * .35) * (1 - n6(e, .6, 1)));
					return;
				}
				let o = (L - Math.log(t.at)) / iy(Tv);
				if (!R || o <= 0 || o >= 1 || !wv(F.round ?? 0, t.id)) return;
				let s = !V && B < 300, c = n % 2 && !s ? 1 : -1, l = (1 - n6(o, 0, .16)) * (hn + 90), u = C / 2 + c * (V ? Math.min(C / 2 - 90 * gn, 250 * g) : C / 2 - 70 * gn) + c * l, d = _.y + (s ? 46 : V ? -40 : -62) * g - (1 - o) * 26 + n6(o, .84, 1) * P * .7 + (e ? 0 : Math.sin(de / 260) * 5);
				a.save(), a.translate(u, d), a.rotate(e ? 0 : Math.sin(de / 420) * .07);
				let f = F.aboard && !F.met?.[t.id];
				f && oe(a, 0, 0, 92 * gn, "255,233,120", .4), b2(a, r, 0, 0, gn), f && (a.scale(gn, gn), a.font = "900 15px -apple-system, sans-serif", a.textAlign = "center", a.textBaseline = "middle", a.beginPath(), a.roundRect(-46, 68, 92, 25, 10), a.fillStyle = "#ffe927", a.fill(), a.lineWidth = 2.6, a.stroke(), a.fillStyle = "#000", a.fillText(`Tap ${t.name}!`, 0, 81.5)), a.restore(), F.aboard && (T = {
					id: t.id,
					x: u,
					y: d,
					r: 82 * gn
				});
			}), x.length) {
				a.save();
				for (let e of x) {
					e.vy += 1150 * he, e.x += e.vx * he, e.y += e.vy * he + xe * .8, e.turn += e.spin * he;
					let t = y + e.x, n = et + e.y;
					n > v - 12 && (n = v - 12, e.y = n - et, e.vy *= -.36, e.vx *= .7, e.spin *= .5), a.save(), a.translate(t, n), a.rotate(e.turn), a.scale(g, g), e.draw(a), a.restore();
				}
				a.restore();
			}
			if (d < .42) {
				let e = d / .42;
				a.save(), a.translate(y, et + 40 * g), a.rotate(.2 - e * .25);
				let t = (70 + Math.sqrt(e) * 125) * g;
				for (let [n, r] of [
					[1, "#ff6161"],
					[.74, "#ffa24b"],
					[.48, "#ffe927"],
					[.25, "#fff"]
				]) {
					a.globalAlpha = 1 - n6(e, .55, 1), a.beginPath();
					for (let e = 0; e < 26; e++) {
						let r = e / 26 * Math.PI * 2, i = t * n * (e % 2 ? .62 : .88 + i6(e) * .3);
						a.lineTo(Math.cos(r) * i, Math.sin(r) * i);
					}
					a.closePath(), a.fillStyle = r, a.fill(), n === 1 && (a.lineWidth = 4, a.strokeStyle = "#000", a.stroke());
				}
				a.restore();
			}
			S = S.filter((e) => (e.age += he) < (e.mine ? 3.4 : 2.7));
			for (let n of S) {
				let r = n.mine ? 1.35 : 1, i = Math.max(112 * g, (C / 2 - 40 * r) * (.8 + n.lane * .1)), o = C / 2 + n.side * Math.min(i, C / 2 - 34 * r, 300) * (1 - Math.exp(-n.age * 3.2)), s = _.y - 40 - n.lane * 74 * g + (n.age - .25) * (n.mine ? 44 : 62) - Math.exp(-n.age * 5) * 40, c = e ? 0 : Math.sin(n.age * 3.4 + n.lane) * .13;
				a.save(), a.translate(o, s), a.rotate(c), a.scale(r, r), a.globalAlpha = t6((n.mine ? 3.4 : 2.7) - n.age), a.strokeStyle = "#000", a.lineWidth = 2, a.beginPath();
				for (let e of [
					-28,
					-10,
					10,
					28
				]) a.moveTo(e, -22), a.lineTo(0, 2);
				a.stroke(), b2(a, t.small[(n.lane * 2 + +(n.side > 0)) % t.small.length], 0, -22), a.textAlign = "center", a.lineWidth = 4.5, a.fillStyle = "#fff", a.font = "900 13px -apple-system, sans-serif", a.strokeText(n.name, 0, 14), a.fillText(n.name, 0, 14), a.fillStyle = "#ffe927", a.font = "900 17px -apple-system, sans-serif", a.strokeText(n.won, 0, 32), a.fillText(n.won, 0, 32), a.restore();
			}
			a.restore(), _e && te && !e && ie(a, C, P), u > 0 && !e && (a.fillStyle = `rgba(255,250,230,${u * .75})`, a.fillRect(0, 0, C, P));
		}
	};
}
// new-games/nullo-crash/StatIcon.vue?vue&type=script&setup=true&lang.ts
var p6 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, m6 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, h6 = ["d"], g6 = /* @__PURE__ */ eo({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (G(), K("svg", p6, [...r[0] ||= [
			q("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			q("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			q("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (G(), K("svg", m6, [q("path", { d: t[e.name] }, null, 8, h6)]));
	}
}), _6 = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, v6 = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", y6 = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", b6 = "-mx-2 text-[11px] leading-tight whitespace-nowrap font-bold text-black/60", x6 = /* @__PURE__ */ eo({
	__name: "StatBoxes",
	props: {
		coins: {},
		best: {},
		place: {},
		of: {}
	},
	emits: ["club"],
	setup(e) {
		let t = (e) => ({ fontSize: `min(1.5rem, calc((100cqw - 6px) / ${(String(e).length * .62 + .95).toFixed(2)}))` });
		return (n, r) => (G(), K("div", _6, [
			q("div", { class: F([v6, "bg-yellowy"]) }, [ia((G(), K("span", {
				class: F(y6),
				style: ce(t(e.coins.toLocaleString("en-CA")))
			}, [J(g6, {
				name: "coin",
				class: "size-[0.83em]"
			}), Y(z(e.coins.toLocaleString("en-CA")), 1)], 4)), [[U(nh), e.coins]]), q("span", { class: F(b6) }, "your coins")]),
			q("div", { class: F([v6, "bg-white"]) }, [ia((G(), K("span", {
				class: F(y6),
				style: ce(t(e.best))
			}, [J(g6, {
				name: "trophy",
				class: "size-[0.83em]"
			}), Y(z(e.best || "–"), 1)], 4)), [[U(nh), e.best]]), q("span", { class: F(b6) }, "best jump")]),
			q("button", {
				type: "button",
				class: F([v6, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[0] ||= (e) => n.$emit("club")
			}, [q("span", {
				class: F(y6),
				style: ce(t(`#${e.place}`))
			}, [J(g6, {
				name: "crown",
				class: "size-[0.83em]"
			}), Y(z(e.place ? `#${e.place}` : "–"), 1)], 4), q("span", { class: F(b6) }, z(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), S6 = { class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black" }, C6 = {
	class: "pointer-events-none absolute inset-0 overflow-hidden",
	"aria-hidden": "true"
}, w6 = { class: "text-4xl leading-none" }, T6 = { class: "rounded-full border-2 border-black bg-white px-1.5 text-xs font-black" }, E6 = {
	key: 0,
	class: "flex flex-wrap items-stretch justify-center gap-2 [&>*]:pointer-events-auto"
}, eb = ["disabled"], tb = { class: "flex items-center gap-1 rounded-2xl border-[3px] border-black bg-white px-3 font-black shadow-cartoon" }, nb = ["max"], rb = {
	key: 1,
	class: "text-white [paint-order:stroke_fill] [-webkit-text-stroke:6px_#000] max-lg:[@media(max-height:760px)]:flex max-lg:[@media(max-height:760px)]:items-center max-lg:[@media(max-height:760px)]:justify-center max-lg:[@media(max-height:760px)]:gap-2"
}, ib = {
	key: 2,
	class: "mt-2 flex justify-center gap-1 max-lg:[@media(max-height:860px)]:hidden",
	"aria-label": "Last flights"
}, ab = ["aria-label"], ob = {
	key: 3,
	class: "mt-4 lg:mt-8"
}, sb = { class: "inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black shadow-cartoon" }, cb = { class: "inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black max-lg:[@media(max-height:640px)]:text-base" }, lb = { class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:row-start-4 lg:px-4" }, ub = ["aria-label", "onClick"], db = ["aria-expanded"], fb = ["disabled"], pb = { class: "block pt-[0.12em] text-2xl leading-[1.15]" }, mb = { class: "-mt-[0.2em] flex items-center justify-center gap-2 pt-[0.32em] text-6xl leading-[1.1] tabular-nums" }, hb = { class: "-mt-[0.2em] pt-[0.32em] font-tusker-7600 text-[2rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.7rem]" }, gb = { class: "font-bold" }, _b = ["aria-valuenow"], vb = {
	key: 0,
	class: "font-tusker-7600 text-2xl leading-none whitespace-nowrap uppercase"
}, yb = {
	key: 1,
	class: "truncate font-bold"
}, bb = { class: "font-tusker-7600 text-2xl leading-none font-normal uppercase tabular-nums" }, xb = {
	key: 2,
	class: "font-tusker-7600 text-2xl leading-none uppercase"
}, Sb = {
	key: 3,
	class: "font-bold"
}, Cb = ["disabled"], wb = { class: "flex items-center justify-center gap-2 pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] uppercase" }, Tb = { class: "text-xs font-bold" }, Eb = {
	key: 3,
	class: "font-bold"
}, e8 = "nullo-crash-air", t8 = 2300, n8 = 1700, r8 = /* @__PURE__ */ eo({
	__name: "NulloCrashPage",
	props: {
		api: {},
		brand: {},
		spa: {},
		crew: {},
		milestones: { type: Boolean }
	},
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Bet before takeoff. Everyone rides the same flight.",
			"The higher Brand flies, the more your bet is worth. The Moon is at 50x.",
			"Bail out before his rocket blows up, or lose your bet."
		], r = {
			pump: "Before takeoff, tap the rocket to pump it up.",
			land: "Once you’re out, steer your parachute into the spa.",
			meet: "Still aboard? Tap the friends you fly past."
		}, i = e, a = t, o = {
			10: "Space station!",
			40: "Almost there!"
		}, s = /* @__PURE__ */ H(), c = /* @__PURE__ */ H("loading"), l = /* @__PURE__ */ H(_v[0]), u = /* @__PURE__ */ H(1), d = /* @__PURE__ */ H(0), f = /* @__PURE__ */ H(0), p = /* @__PURE__ */ H(0), m = /* @__PURE__ */ H(!1), h = /* @__PURE__ */ H(0), g = /* @__PURE__ */ H(!1), _ = /* @__PURE__ */ H(!1), v = /* @__PURE__ */ H([]), y = /* @__PURE__ */ H(), b = /* @__PURE__ */ H(""), x = /* @__PURE__ */ H(), S = /* @__PURE__ */ H(), C = /* @__PURE__ */ H(), w = /* @__PURE__ */ H(), T = /* @__PURE__ */ H(), E = /* @__PURE__ */ H(0), ee = /* @__PURE__ */ H(!1), te = /* @__PURE__ */ H(0), D = window.matchMedia("(prefers-reduced-motion: reduce)").matches, O = vm(), k = f6(D), A = e_(), ne = {
			pump: !!i.api.pump,
			land: !!i.api.land && !!i.api.crew,
			meet: !!i.api.meet && !!i.api.crew
		}, j = [...n, ...[
			"pump",
			"land",
			"meet"
		].filter((e) => ne[e]).map((e) => r[e])], M = /* @__PURE__ */ H(), re = /* @__PURE__ */ H(!1), ie = td(() => Cv.filter((e) => M.value?.met[e.id]).length), ae = td(() => ({
			best: O?.records[l2.title]?.best ?? 0,
			met: ie.value,
			secret: !!M.value?.secret
		})), oe = [], se;
		ua(() => O?.data && M.value ? [...function(e) {
			let t = fy.filter((t) => hy(t, e) >= t.need).map((e) => e.id);
			return t.length === fy.length ? [...t, py.id] : t;
		}(ae.value), ...ae.value.secret ? [my.id] : []] : void 0, (e) => {
			if (e) {
				for (let t of se ? e.filter((e) => !se.includes(e)) : []) oe.push(t === my.id ? `Secret mission: ${my.title}!` : `Milestone: ${[...fy, py].find((e) => e.id === t).title}!`);
				se = e;
			}
		});
		function le() {
			i.milestones && oe.length && !he.value && !y.value && c.value === "betting" && (nn(oe.length > 1 ? `${oe.length} milestones reached!` : oe[0], 2200), oe.length = 0, A.win(!0), a("feel", "success"));
		}
		let N = /* @__PURE__ */ H(0), P = 0, ue = !1, de = 0, I = 0, fe = /* @__PURE__ */ H(""), pe = /* @__PURE__ */ H(!1);
		function me() {
			pe.value = !0, nn("Reload the page to test again", 2500), L();
		}
		function L() {
			if (!pe.value || !s.value?.held) return;
			let e = performance.now();
			i.api.launch(void 0, !0).then((t) => er(t, e)).catch(() => {});
		}
		let he = /* @__PURE__ */ H(!1), R, ge = 0, _e, ve = {
			left: !1,
			right: !1
		}, ye = /* @__PURE__ */ new Set(), be = 0, xe = 0, B = 1e400, V = 0, Se = 0, Ce = 0, we = 1, Te = 0, Ee = 0, et = 0, tt = 0, nt = !1, rt = 1, it = 0, at = 0, ot = 0, st = 0, ct = 0, lt = 0, ut = -1e400, dt, ft = 0, pt = 0, mt = 0, ht = !1, gt = 0, _t = !1, vt = 2, yt = 16, bt = td(() => s.value?.players.find((e) => e.mine)), xt = td(() => s.value?.players.some((e) => !e.mine) ? [...s.value.players].sort((e, t) => Number(t.mine) - Number(e.mine)) : []), St = td(() => c.value === "flying" && !!bt.value && bt.value.cashedAt === void 0), Ct = td(() => c.value === "flying" || c.value === "crashed"), wt = td(() => s.value?.crashedAt === 50), Tt = td(() => O?.records[l2.title]?.text ?? ""), Et = td(() => (O?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), en = td(() => c.value === "crashed" ? wt.value ? "bg-gold" : "bg-reddy" : "bg-white"), tn = td(() => D ? 1 : 1 + Math.min(.2, Math.log(u.value) * .13) + p.value * .12);
		function nn(e, t = 1300) {
			y.value = {
				key: ++ct,
				text: e
			}, clearTimeout(st), st = window.setTimeout(() => y.value = void 0, t);
		}
		function rn(e, t) {
			v.value = [...v.value, {
				key: ++lt,
				emoji: e,
				name: t,
				left: 8 + Math.random() * 55
			}].slice(-12);
		}
		let an = { mounted(e, { value: t }) {
			let n = D ? 0 : -e.parentElement.clientHeight * .6, r = e.animate([
				{
					transform: `scale(${D ? 1 : .4})`,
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
		function on(e) {
			let t = performance.now();
			t - ut < 500 || (ut = t, _.value = !1, A.unlock(), A.tone(520, 900, .08, .06), a("feel", "light"), rn(e, "You"), i.api.cheer(e).catch(() => {}));
		}
		let sn = /* @__PURE__ */ H(), cn = /* @__PURE__ */ H(0), ln = /* @__PURE__ */ H(!1), un = 0, dn = 0, fn = [];
		function pn() {
			fn.splice(0).forEach(clearTimeout), sn.value = void 0;
		}
		function mn(e) {
			pn(), un = performance.now(), dn = 0, cn.value = 0, k.moon(e !== void 0), A.hush(), A.tone(1600, 90, xv, .12, "sawtooth"), A.tone(110, 26, .9, .36, "square", xv), A.tone(60, 24, 1.3, .36, "triangle", xv);
			let t = (e, t, n) => [
				1,
				1.26,
				1.5
			].forEach((r) => A.tone(e * r, e * r, n, .07, "sawtooth", xv + t));
			for (let [e, n, r] of [
				[
					392,
					.15,
					.13
				],
				[
					392,
					.3,
					.13
				],
				[
					392,
					.45,
					.13
				],
				[
					523,
					.6,
					.6
				],
				[
					466,
					1.2,
					.3
				],
				[
					523,
					1.5,
					.3
				],
				[
					659,
					1.8,
					.9
				]
			]) t(e, n, r);
			for (let { at: e } of bv) {
				A.tone(500, 1500, .4, .02, "sine", e - .45), A.tone(130, 34, .45, .2, "square", e);
				for (let t = 0; t < 4; t++) A.tone(2600 - t * 300, 1400, .04, .03, "square", e + .12 + t * .07);
			}
			((e, t) => fn.push(window.setTimeout(t, D ? 0 : e)))(xv * 1e3, () => {
				sn.value = { text: "On the Moon!" }, a("feel", "success");
			}), e !== void 0 && (fn.push(window.setTimeout(() => sn.value = {
				text: "50 times your bet!",
				won: e
			}, t8)), fn.push(window.setTimeout(() => a("feel", "success"), 4e3)));
		}
		function hn(e) {
			let t = sn.value?.won;
			if (t === void 0) return;
			let n = D ? 1 : Math.min(1, (e - un - t8) / n8);
			cn.value = Math.round(t * (1 - (1 - Math.max(0, n)) ** 2)), Math.floor(n * 16) > dn && (dn = Math.floor(n * 16), p.value = 1, dn < 16 ? A.tone(700 + dn * 70, 900 + dn * 90, .07, .08) : [
				1047,
				1319,
				1568,
				2093
			].forEach((e, t) => A.tone(e, e, .5, .1, "triangle", t * .05)));
		}
		function gn() {
			A.hush(), A.tone(150, 28, .9, .34, "sawtooth"), A.tone(75, 24, 1.1, .3, "square");
			for (let e = 0; e < 5; e++) A.tone(420 - e * 40, 160, .06, .07, "square", .12 + e * .09);
			A.tone(240, 620, .16, .1, "triangle", .36);
		}
		async function _n() {
			let e = performance.now();
			c.value === "betting" && ne.pump && (A.unlock(), P++, N.value = Math.min(1, N.value + 1 / Ev.full), k.pump(), A.tone(170 + N.value * 420, 300 + N.value * 620, .07, .09, "square"), a("feel", "light"), e - de > 400 && await vn());
		}
		async function vn() {
			if (!P || ue || !s.value) return;
			let e = Math.min(Ev.once, P);
			P = 0, ue = !0, de = performance.now(), await i.api.pump?.(s.value.round, e).catch(() => {}), ue = !1;
		}
		async function yn(e) {
			if (!s.value || ye.has(e)) return;
			ye.add(e), k.greet(e), A.win(), a("feel", "success");
			let t = Cv.find((t) => t.id === e), n = M.value?.met[e] ?? 0;
			try {
				M.value = await i.api.meet(s.value.round, e), (M.value.met[e] ?? 0) > n && nn(n ? `${t.name} again!` : `${t.name} joins your crew!`);
			} catch {}
		}
		function bn(e) {
			if (he.value) {
				_e = {
					id: e.pointerId,
					x: e.clientX
				}, x.value?.setPointerCapture(e.pointerId);
				return;
			}
			let { left: t, top: n } = x.value.getBoundingClientRect(), r = k.at(e.clientX - t, e.clientY - n);
			r && "friend" in r ? yn(r.friend) : r && _n();
		}
		function xn(e) {
			_e?.id === e.pointerId && (ge = Math.max(-1, Math.min(1, (e.clientX - _e.x) / 46)), Math.abs(e.clientX - _e.x) > 60 && (_e.x = e.clientX - Math.sign(e.clientX - _e.x) * 60));
		}
		function Sn(e) {
			_e?.id === e.pointerId && (_e = void 0, ge = 0);
		}
		function Cn(e) {
			if (e.key === "ArrowLeft") ve.left = e.type === "keydown";
			else if (e.key === "ArrowRight") ve.right = e.type === "keydown";
			else return;
			he.value && e.preventDefault();
		}
		function wn(e) {
			if (R) {
				if (R.t < 1) {
					if (m2(R, R.round, _e ? ge : Number(ve.right) - Number(ve.left), e), R.t < 1) return;
					let t = ny(R.x), n = t.points * ry(R.height);
					nn(n ? `${t.text} +${n}` : t.text), t.points === 10 ? (A.tone(900, 160, .35, .16, "sine"), A.win(!0)) : n ? A.win() : A.tone(260, 70, .4, .16, "sawtooth"), a("feel", n ? "success" : "error");
				}
				R.rest += e / 1e3, R.sent || (R.sent = !0, i.api.land(R.round, Math.round(R.x)).then((e) => M.value = e).catch(() => {})), R.rest > 1.5 && (R = void 0, he.value = !1, _e = void 0, ge = 0);
			}
		}
		function Tn() {
			ee.value = !1, localStorage.removeItem(`nullos.games.seen.${e8}`), te.value++;
		}
		function En() {
			g.value = !0, clearTimeout(ot), ot = window.setTimeout(() => g.value = !1, 900);
		}
		function er(e, t) {
			let n = s.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			B *= 1.05, r - t <= B && (B = r - t, xe = e.serverNow - (t + r) / 2, !n || Math.abs(xe - be) > 1e3) && (be = xe), s.value = e, L(), N.value = P || ue ? Math.max(N.value, e.fuel ?? 0) : e.fuel ?? 0, N.value === 1 && I !== e.round && e.crashedAt === void 0 && r + be < e.startAt && (I = e.round, nn("Full tank!"), A.win());
			for (let { id: t, emoji: n, name: r, mine: i } of e.cheers) dt === void 0 || i || t <= dt || (rn(n, r), A.tone(420, 700, .06, .03));
			dt = Math.max(dt ?? 0, ...e.cheers.map((e) => e.id));
			let o = n?.round !== e.round;
			if (o) {
				n?.players.some((e) => e.mine) && i.api.crew?.().then((e) => M.value = e).catch(() => {}), k.reset(), pn(), ye.clear(), P = 0, N.value = e.fuel ?? 0, b.value = "";
				let t = ay(r + be - e.startAt);
				Se = oy.filter((e) => e.at <= t).length, tt = 0, nt = !1, rt = 1;
			}
			if (n && !o && e.players.forEach((e, t) => {
				e.mine || e.cashedAt === void 0 || n.players[t]?.cashedAt !== void 0 || (k.jump(e.name, `+${e.won}`), A.tone(700, 1e3, .1, .06));
			}), e.crashedAt !== void 0 && (o || n?.crashedAt === void 0) && (Ce = r, we = o ? e.crashedAt : u.value, V = Math.log(e.crashedAt), n && !document.hidden)) {
				if (e.crashedAt === 50 ? mn(bt.value?.cashedAt === 50 && !R ? bt.value.won : void 0) : (k.crash(), gn()), En(), y.value = void 0, bt.value?.cashedAt !== void 0 && e.crashedAt < 50) {
					let t = ly(e.crashedAt) - ly(bt.value.cashedAt);
					t < 1e3 && (nn(`${(Math.max(10, t) / 1e3).toFixed(2)}s to spare!`), k.win(), A.win()), a("feel", "light");
				} else bt.value && bt.value.cashedAt === void 0 && (A.tone(320, 35, .7, .16, "sawtooth", .25), a("feel", "error"));
			}
			bt.value?.cashedAt !== void 0 && Ee !== e.round && (Ee = e.round, Te = r, En(), p.value = 1, ne.land && n && bt.value.cashedAt < 50 && !document.hidden ? (R = {
				...p2(e.round),
				round: e.round,
				height: bt.value.cashedAt,
				rest: 0,
				sent: !1
			}, he.value = !0, nn("Steer into the spa!")) : bt.value.cashedAt < 50 && k.jump("You", `+${bt.value.won}`, !0), fn.length || (k.win(), A.win(bt.value.cashedAt >= 5)), a("feel", "success"), O?.refresh());
		}
		async function tr() {
			if (!(ht || document.hidden)) {
				ht = !0, gt = performance.now();
				try {
					let e = performance.now();
					er(await i.api.state(), e), _t && (b.value = ""), _t = !1;
				} catch (e) {
					_t = !0, b.value = e.message;
				} finally {
					ht = !1;
				}
			}
		}
		async function nr(e) {
			if (!m.value && s.value) {
				A.unlock(), m.value = !0, b.value = "", _t = !1, a("feel", "light");
				try {
					let t = performance.now();
					er(await e(s.value.round), t);
				} catch (e) {
					b.value = e.message;
				} finally {
					m.value = !1, O?.refresh();
				}
			}
		}
		function rr() {
			if (!g.value) {
				if (!h.value && (b.value = O?.refuse(l.value) ?? "", b.value)) return a("feel", "error");
				if (A.unlock(), c.value === "betting") {
					let e = l.value;
					nr((t) => i.api.bet(t, e));
				} else h.value = h.value ? 0 : l.value, A.tone(330, h.value ? 620 : 220, .1), a("feel", "light");
			}
		}
		function ir(e) {
			l.value = e, h.value &&= e;
		}
		function ar() {
			St.value && nr((e) => i.api.cashOut(e));
		}
		function or(e, t) {
			let n = s.value;
			if (!n) return;
			be += Math.max(-t * .05, Math.min(t * .05, xe - be));
			let r = e + be - n.startAt;
			if (n.crashedAt !== void 0) c.value = "crashed", u.value = we + (n.crashedAt - we) * Math.min(1, Math.max(0, (e - Ce) / 220));
			else if (r < 0) {
				if (c.value = "betting", h.value && !bt.value && !m.value) {
					let e = h.value;
					h.value = 0, nr((t) => i.api.bet(t, e));
				}
				u.value = 1, V = 0, d.value = Math.min(yv / 1e3, Math.ceil(-r / 1e3)), r > -3e3 && A.crowd((1 + r / 3e3) * .07), d.value !== at && (at = d.value) <= 3 && (A.tone(440, 440, .12, .14), bt.value && a("feel", "light"));
			} else {
				if (c.value === "betting" && (at = 0, k.liftoff(N.value), vn(), A.tone(120, 880, .5, .16), A.tone(60, 34, .9, .3, "sawtooth")), c.value !== "flying" && bt.value) {
					let e = O?.records[l2.title]?.best ?? 0;
					tt = e >= 1.5 && e < 50 && ay(r) < e ? e : 0;
				}
				c.value = "flying", V = iy(r), u.value = ay(r), A.hum(110 * Math.exp(V * .6), .05 + Math.min(.05, V * .02)), A.crowd(.08 + Math.min(.05, V * .02)), St.value && e > et && (et = e + Math.max(300, 950 - V * 260), A.heartbeat(), a("feel", "light"));
				let t = oy[Se];
				if (t && u.value >= t.at) {
					p.value = 1;
					let e = o[t.at];
					e && !(tt && sy(tt, t.at)) && nn(e), tt && sy(tt, t.at) || k.gate(t.color, t.at <= 10);
					let n = 392 * 1.122 ** Se++;
					[
						1,
						1.26,
						1.5,
						2
					].forEach((e, t) => A.tone(n * e, n * e, .34, .07, "triangle", t * .045)), A.tone(200, 900, .3, .05, "sawtooth"), St.value && a("feel", t.at <= 10 ? "success" : "light");
				}
				St.value && tt && !nt && u.value > tt && (nt = !0, p.value = 1, nn("Past your best!"), k.gate("255,205,60", !0), [
					784,
					1047,
					1319,
					1568
				].forEach((e, t) => A.tone(e, e, .26, .1, "triangle", t * .06)), a("feel", "success")), St.value && Math.floor(u.value) > rt && e - it > 130 && (rt = Math.floor(u.value), it = e, A.tick(Math.min(14, rt), .045));
			}
			bt.value?.won !== void 0 && (f.value = Math.round(bt.value.won * (1 - (1 - Math.min(1, Math.max(0, e - Te) / 700)) ** 3)));
		}
		function sr(e) {
			pt = requestAnimationFrame(sr);
			let t = Math.min(100, Math.max(0, e - ft));
			ft = e, p.value = p.value < .01 ? 0 : p.value * Math.exp(-t / 130), or(e, t), hn(e), wn(t), le();
			let n = x.value, r = n?.getContext("2d");
			if (!n || !r) return;
			t > 0 && t < 100 && (yt += (t - yt) * .05), yt > 24 && vt > 1.4 && (vt = Math.max(1.4, vt - .3), yt = 16);
			let i = Math.min(vt, window.devicePixelRatio || 1), a = Math.round(n.clientWidth * i), o = Math.round(n.clientHeight * i);
			(n.width !== a || n.height !== o) && (n.width = a, n.height = o), r.setTransform(i, 0, 0, i, 0, 0);
			let l = c.value === "crashed" ? wt.value ? "top" : "crashed" : c.value === "flying" ? "flying" : "ground", u = window.innerWidth >= 1024;
			ln.value = u;
			let d = !u && n.clientHeight <= 640, f = u ? 24 : (C.value?.offsetHeight ?? 0) - (w.value?.offsetHeight ?? 0) + 6;
			E.value = u || Ct.value ? f : (C.value?.offsetHeight ?? 0) + 2;
			let m = f + (u ? 130 : d ? 72 : 116), h = u ? 0 : (S.value?.offsetHeight ?? 0) - (T.value?.offsetTop ?? 0), g = s.value ? (s.value.startAt - e - be) / 1e3 : 9;
			k.draw(r, n.clientWidth, n.clientHeight, {
				phase: l,
				climb: V,
				time: e,
				wait: g,
				top: m,
				bottom: h,
				fuel: N.value,
				aboard: St.value && ne.meet,
				met: M.value?.met,
				record: St.value ? tt : 0,
				round: s.value?.round,
				landing: R && {
					t: R.t,
					rest: R.rest,
					x: R.x,
					v: R.v,
					wind: f2(R.round, R.t),
					bonus: ry(R.height),
					others: (s.value?.landings ?? []).filter((e) => !e.mine)
				}
			});
		}
		function cr() {
			P && performance.now() - de > 400 && vn(), performance.now() - gt >= (c.value === "flying" ? 240 : c.value === "crashed" ? 400 : 1e3) && tr();
		}
		function lr() {
			document.hidden ? (A.hush(), h.value = 0) : tr();
		}
		let ur;
		return go(() => {
			if (ur = gv("#1f2560"), i.brand) {
				let e = new Image();
				e.onload = () => k.dress(e), e.src = i.brand;
			}
			i.spa?.forEach((e, t) => {
				let n = new Image();
				n.onload = () => k.join(t, n), n.src = e;
			});
			for (let [e, t] of Object.entries(ne.meet ? i.crew ?? {} : {})) {
				let n = new Image();
				n.onload = () => k.meet(e, n), n.src = t;
			}
			i.api.crew?.().then((e) => M.value ??= e).catch(() => {}), window.addEventListener("keydown", Cn), window.addEventListener("keyup", Cn), tr(), pt = requestAnimationFrame(sr), mt = window.setInterval(cr, 60), document.addEventListener("visibilitychange", lr);
		}), yo(() => {
			pn(), ur?.(), cancelAnimationFrame(pt), clearInterval(mt), clearTimeout(ot), clearTimeout(st), document.removeEventListener("visibilitychange", lr), window.removeEventListener("keydown", Cn), window.removeEventListener("keyup", Cn), A.close();
		}), (t, n) => (G(), K("div", {
			ref_key: "root",
			ref: S,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#1f2560] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			q("div", {
				ref_key: "bar",
				ref: C,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(G(), Tl(Tg, {
				key: te.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: U(A),
				game: {
					...U(l2),
					id: e8
				},
				"how-to": j,
				quiet: Ct.value
			}, {
				default: ra(() => [rs(t.$slots, "header", {}, () => [n[7] ||= q("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Nullo Crash", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), q("div", {
				ref_key: "boxes",
				ref: w,
				class: F(["transition-opacity duration-300", Ct.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [U(O)?.data ? (G(), Tl(x6, {
				key: 0,
				coins: U(O).coins,
				best: Tt.value,
				place: Et.value,
				of: U(O).data.week.length,
				onClub: n[0] ||= (e) => ee.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of"
			])) : X("", !0)], 2)], 512),
			ee.value && U(O) ? (G(), Tl(ig, {
				key: 0,
				club: U(O),
				onClose: n[1] ||= (e) => ee.value = !1,
				onHowTo: Tn
			}, null, 8, ["club"])) : X("", !0),
			re.value && M.value ? (G(), Tl(c2, {
				key: 1,
				crew: M.value,
				photos: i.crew ?? {},
				album: ne.meet,
				landings: ne.land,
				progress: e.milestones ? ae.value : void 0,
				onClose: n[2] ||= (e) => re.value = !1
			}, null, 8, [
				"crew",
				"photos",
				"album",
				"landings",
				"progress"
			])) : X("", !0),
			J(tg, { keys: ne.land ? "Space to bet and to bail out, arrows to steer" : "Space to bet and to bail out" }, null, 8, ["keys"]),
			q("div", S6, [
				q("canvas", {
					ref_key: "canvas",
					ref: x,
					class: "absolute inset-0 block h-full w-full touch-none",
					role: "img",
					onPointerdown: bn,
					onPointermove: xn,
					onPointerup: Sn,
					onPointercancel: Sn,
					"aria-label": "Brand in a homemade rocket, with his headlamp on"
				}, null, 544),
				q("div", C6, [(G(!0), K(W, null, ns(v.value, (e) => ia((G(), K("span", {
					key: e.key,
					class: "absolute bottom-[36%] flex flex-col items-center lg:bottom-10",
					style: ce({ left: `${e.left}%` })
				}, [q("span", w6, z(e.emoji), 1), q("span", T6, z(e.name), 1)], 4)), [[an, e.key]])), 128))]),
				q("div", {
					class: "pointer-events-none absolute inset-x-0 text-center",
					style: ce({ top: `${E.value}px` })
				}, [
					c.value === "betting" ? (G(), K(W, { key: 0 }, [s.value?.held && !pe.value ? (G(), K("div", E6, [
						q("button", {
							type: "button",
							class: "rounded-2xl border-[3px] border-black bg-yellowy px-4 pt-[0.12em] font-tusker-7600 text-2xl leading-[1.5] uppercase shadow-cartoon active:translate-y-0.5",
							disabled: m.value,
							onClick: n[3] ||= (e) => nr(() => i.api.launch(fe.value || void 0))
						}, "Launch", 8, eb),
						q("label", tb, [
							n[8] ||= Y(" to ", -1),
							ia(q("input", {
								"onUpdate:modelValue": n[4] ||= (e) => fe.value = e,
								type: "number",
								inputmode: "decimal",
								min: "1",
								max: U(50),
								step: "any",
								placeholder: "random",
								class: "w-18 [appearance:textfield] bg-transparent text-center outline-none select-text",
								"aria-label": "Testing: how high it goes. Empty is random"
							}, null, 8, nb), [[
								nm,
								fe.value,
								void 0,
								{ number: !0 }
							]]),
							n[9] ||= Y(" x ", -1)
						]),
						n[10] ||= q("span", { class: "basis-full" }, null, -1),
						q("button", {
							type: "button",
							class: "rounded-full border-[3px] border-black bg-white px-3 py-0.5 text-sm font-black active:translate-y-0.5",
							onClick: me
						}, "See the real game")
					])) : (G(), K("div", rb, [n[11] ||= q("p", { class: "pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase" }, "Takeoff in", -1), ia((G(), K("p", { class: F(["-mt-[0.2em] pt-[0.3em] font-tusker-7600 text-7xl leading-none lg:text-8xl max-lg:[@media(max-height:760px)]:text-4xl", d.value <= 3 && "text-yellowy"]) }, [Y(z(d.value), 1)], 2)), [[U(nh), d.value]])])), s.value?.history.length ? (G(), K("ol", ib, [(G(!0), K(W, null, ns(s.value.history.slice(0, 5), (e, t) => (G(), K("li", {
						key: t,
						class: F(["rounded-full border-2 border-black px-1.5 text-xs font-black", e >= 10 ? "bg-pinky" : e >= 2 ? "bg-greeny" : "bg-white"])
					}, z(e.toFixed(2)) + "x ", 3))), 128))])) : X("", !0)], 64)) : c.value === "loading" ? X("", !0) : ia((G(), K("span", {
						key: 1,
						"data-multiplier": "",
						class: F(["inline-block min-w-40 origin-top rounded-2xl border-[3px] border-black px-4 pt-[0.12em] font-tusker-7600 text-5xl leading-[1.15] tabular-nums shadow-cartoon transition-colors duration-300 will-change-transform lg:text-7xl", en.value]),
						style: ce({ transform: `scale(${tn.value})` })
					}, z(u.value.toFixed(2)) + "x", 7)), [[sf, !sn.value || he.value || ln.value]]),
					sn.value && !he.value ? (G(), K("p", {
						key: sn.value.text,
						class: "font-tusker-7600 leading-[1.1] whitespace-nowrap text-yellowy uppercase [-webkit-text-stroke:9px_#000] [paint-order:stroke_fill] lg:mt-10",
						role: "status"
					}, [ia((G(), K("span", { class: F(["block pt-[0.25em]", sn.value.won === void 0 ? "text-[clamp(2rem,11vw,3rem)] lg:text-7xl" : "text-xl text-white lg:text-4xl"]) }, [Y(z(sn.value.text), 1)], 2)), [[U(nh), sn.value.text]]), sn.value.won === void 0 ? X("", !0) : (G(), K("span", {
						key: 0,
						class: "-mt-[0.1em] block pt-[0.25em] text-6xl tabular-nums lg:text-8xl",
						"aria-label": `You won ${sn.value.won}`,
						style: ce({ transform: `scale(${1 + p.value * .09})` })
					}, "+" + z(cn.value.toLocaleString("en-CA")), 13, ab))])) : c.value === "crashed" && !y.value && !(wt.value && fn.length) ? (G(), K("p", ob, [ia((G(), K("span", sb, [Y(z(wt.value ? "Brand landed on the Moon!" : "Kaboom! Brand is fine."), 1)])), [[U(nh), s.value?.round]])])) : X("", !0),
					y.value ? (G(), K("p", {
						key: y.value.key,
						class: "mt-6 max-lg:[@media(max-height:640px)]:mt-4 lg:mt-10",
						"aria-live": "polite"
					}, [ia((G(), K("span", cb, [Y(z(y.value.text), 1)])), [[U(nh), y.value.key]])])) : X("", !0)
				], 4)
			]),
			q("ul", {
				ref_key: "riders",
				ref: T,
				class: "relative z-10 flex h-13 shrink-0 items-center gap-1.5 overflow-x-auto px-2 pb-1 max-lg:mt-auto lg:col-start-2 lg:row-start-2 lg:pb-2",
				"aria-label": "Who's in"
			}, [(G(!0), K(W, null, ns(xt.value, (e, t) => ia((G(), K("li", {
				key: t,
				class: F(["shrink-0 rounded-xl border-[3px] border-black px-2 text-center text-xs leading-tight font-bold transition-colors", e.cashedAt === void 0 ? c.value === "crashed" ? "bg-reddy" : e.mine ? "bg-yellowy" : "bg-white" : "bg-greeny"])
			}, [
				Y(z(e.mine ? "You" : e.name), 1),
				n[12] ||= q("br", null, null, -1),
				Y(" " + z(e.cashedAt === void 0 ? c.value === "crashed" ? `-${e.bet}` : e.bet : `${e.cashedAt.toFixed(2)}x +${e.won}`), 1)
			], 2)), [[U(nh), e.cashedAt]])), 128))], 512),
			q("div", lb, [
				J(ah, { text: b.value }, null, 8, ["text"]),
				c.value === "loading" ? X("", !0) : (G(), K("div", {
					key: 0,
					class: F(["absolute right-3 bottom-full mb-14 flex flex-col gap-1.5 transition-opacity duration-300 lg:static lg:mb-2 lg:flex-row lg:justify-center", he.value && "max-lg:pointer-events-none max-lg:opacity-0"]),
					role: "group",
					"aria-label": "React to the flight"
				}, [(G(!0), K(W, null, ns(U(vv), (e) => (G(), K("button", {
					key: e,
					type: "button",
					class: F(["size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90", !_.value && "max-lg:hidden"]),
					"aria-label": `React ${e}`,
					onClick: (t) => on(e)
				}, z(e), 11, ub))), 128)), q("button", {
					type: "button",
					class: "size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90 lg:hidden",
					"aria-expanded": _.value,
					"aria-label": "React",
					onClick: n[5] ||= (e) => _.value = !_.value
				}, z(_.value ? "×" : "🙂"), 9, db)], 2)),
				M.value && (ne.meet || ne.land) ? (G(), K("button", {
					key: 1,
					type: "button",
					class: F(["absolute bottom-full left-3 mb-14 flex h-11 items-center gap-1.5 rounded-full border-[3px] border-black bg-white px-3 font-black text-black transition-opacity duration-300 active:scale-95 lg:static lg:mx-auto lg:mb-2", (Ct.value || he.value) && "max-lg:pointer-events-none max-lg:opacity-0"]),
					"aria-label": "Your crew, and the best landings",
					onClick: n[6] ||= (e) => re.value = !0
				}, [J(g6, {
					name: "crew",
					class: "size-5"
				}), Y(z(ne.meet ? `${ie.value}/${U(Cv).length}` : "Landings"), 1)], 2)) : X("", !0),
				q("div", { class: F(["mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:p-2.5 lg:h-52", St.value ? "max-lg:border-transparent" : "max-lg:border-black max-lg:bg-white max-lg:shadow-cartoon"]) }, [St.value ? (G(), K("button", {
					key: 0,
					type: "button",
					class: F(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5", u.value >= 10 ? "bg-pinky" : u.value >= 5 ? "bg-orangey" : u.value >= 2 ? "bg-yellowy" : "bg-greeny"]),
					disabled: m.value,
					"data-key": "Space",
					onPointerdown: am(ar, ["prevent"]),
					onClick: ar
				}, [q("span", pb, z(m.value ? "Jumping…" : "Bail out"), 1), ia((G(), K("span", mb, [J(g6, {
					name: "coin",
					class: "size-11"
				}), Y(z(Math.floor(bt.value.bet * u.value + 1e-9)), 1)])), [[U(nh), Math.floor(u.value)]])], 42, fb)) : bt.value && c.value === "betting" ? (G(), K(W, { key: 1 }, [
					ia((G(), K("p", hb, [Y("You're in for " + z(bt.value.bet) + "!", 1)])), [[U(nh), bt.value.bet]]),
					q("p", gb, z(he.value ? "Slide on the picture to steer!" : ne.pump ? N.value < 1 ? "Tap the rocket to pump it up!" : "Full tank! Hold on tight." : "Hold on tight, and bail out in time."), 1),
					ne.pump ? (G(), K("div", {
						key: 0,
						class: F([he.value && "opacity-30", "mx-auto h-5 w-full max-w-60 overflow-hidden rounded-full border-[3px] border-black bg-white"]),
						role: "progressbar",
						"aria-label": "Tank",
						"aria-valuenow": Math.round(N.value * 100)
					}, [q("div", {
						class: F(["h-full origin-left transition-transform duration-150", N.value < 1 ? "bg-pinky" : "bg-yellowy"]),
						style: ce({ transform: `scaleX(${N.value})` })
					}, null, 6)], 10, _b)) : X("", !0)
				], 64)) : c.value === "loading" ? b.value ? X("", !0) : (G(), K("p", Eb, "Loading…")) : (G(), K(W, { key: 2 }, [
					bt.value?.cashedAt === U(50) ? (G(), K("p", vb, "You reached the Moon!")) : bt.value?.cashedAt === void 0 ? bt.value ? (G(), K("p", xb, "You lost " + z(bt.value.bet), 1)) : (G(), K("p", Sb, z(c.value === "betting" ? "Get in before takeoff!" : "Get in on the next flight!"), 1)) : (G(), K("p", yb, [q("b", bb, "+" + z(f.value), 1), Y(" at " + z(bt.value.cashedAt.toFixed(2)) + "x. " + z(c.value === "crashed" ? wt.value ? "All the way up!" : `It went to ${s.value?.crashedAt?.toFixed(2)}x.` : "How far will it go?"), 1)])),
					J(Tm, {
						"model-value": l.value,
						bets: U(_v),
						disabled: m.value || g.value,
						"onUpdate:modelValue": ir
					}, null, 8, [
						"model-value",
						"bets",
						"disabled"
					]),
					q("button", {
						type: "button",
						class: F(["h-18 w-full shrink-0 rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", h.value ? "bg-yellowy" : "bg-greeny"]),
						disabled: m.value || g.value,
						"data-key": "Space",
						onClick: rr
					}, [q("span", wb, [J(g6, {
						name: "rocket",
						class: "size-6"
					}), Y(z(h.value ? `In for ${h.value}` : `Bet ${l.value}`), 1)]), q("span", Tb, z(h.value ? "Next flight. Tap to cancel" : c.value === "betting" ? "On this flight" : "On the next flight"), 1)], 10, Cb)
				], 64))], 2)
			])
		], 512));
	}
}), i8 = {
	id: "shack-street",
	title: "Shack Street",
	route: "/shack-street"
}, a8 = [
	20,
	50,
	100,
	200
], o8 = 5e4, s8 = .03, c8 = 1.5, l8 = [
	10,
	25,
	50
], u8 = (e, t, n) => e === "up" ? n / t : 2 - n / t, d8 = (e, t, n, r) => Math.max(0, Math.floor(t * u8(e, n, r) * .97 + 1e-9)), f8 = [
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
], p8 = (e) => f8[e % f8.length], m8 = [
	"signs a deal with Costco",
	"finds $40 in an old coat",
	"gets a like from a celebrity",
	"is \"basically free money\", says a cousin",
	"invents a second flavour",
	"wins Employee of the Month"
], h8 = [
	"boss seen crying in the parking lot",
	"forgot to pay the wifi",
	"factory is full of raccoons",
	"loses a lawsuit against a duck",
	"was a shed all along",
	"sends \"u up?\" to every investor"
];
// new-games/shack-street/backdrop.ts
function g8(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
// new-games/shack-street/goals.ts
var _8 = [
	{
		at: 1.25,
		text: "+25%",
		shout: "Stonks!"
	},
	{
		at: 1.5,
		text: "+50%",
		shout: "Up 50%!"
	},
	{
		at: 2,
		text: "Double",
		shout: "Doubled!"
	},
	{
		at: 3,
		text: "Triple",
		shout: "Tripled!"
	},
	{
		at: 5,
		text: "5 times",
		shout: "To the moon!"
	}
], v8 = [
	{
		text: "BK,",
		at: 320
	},
	{
		text: "sell this",
		at: 640
	},
	{
		text: "shit!",
		at: 1080
	}
], y8 = 2700, b8 = [
	{
		at: 0,
		is: "shut"
	},
	{
		at: 320,
		is: "wide"
	},
	{
		at: 430,
		is: "open"
	},
	{
		at: 510,
		is: "wide"
	},
	{
		at: 570,
		is: "shut"
	},
	{
		at: 640,
		is: "wide"
	},
	{
		at: 700,
		is: "open"
	},
	{
		at: 790,
		is: "round"
	},
	{
		at: 850,
		is: "wide"
	},
	{
		at: 1e3,
		is: "shut"
	},
	{
		at: 1080,
		is: "round"
	},
	{
		at: 1170,
		is: "open"
	},
	{
		at: 1470,
		is: "wide"
	},
	{
		at: 1540,
		is: "shut"
	}
], x8 = {
	class: "absolute bottom-0 left-0 aspect-[10/9] h-[min(78%,19rem)] max-w-[25rem]",
	role: "status",
	"aria-label": "Peep yells: BK, sell this shit!"
}, S8 = ["src"], C8 = ["opacity"], w8 = /* @__PURE__ */ eo({
	__name: "PeepCall",
	props: { photo: {} },
	setup(e) {
		let t = /* @__PURE__ */ H(), n = /* @__PURE__ */ H(), r = /* @__PURE__ */ H(), i = /* @__PURE__ */ H(), a = /* @__PURE__ */ H([]), o = /* @__PURE__ */ H(), s = [
			"wide",
			"open",
			"round"
		], c = /* @__PURE__ */ H([]), l = Em();
		return go(() => {
			let e = y8, u = (t) => t / e;
			l || (t.value?.animate([
				{ transform: "translateY(110%) rotate(9deg)" },
				{
					transform: "translateY(-5%) rotate(-4deg)",
					offset: u(210)
				},
				{
					transform: "none",
					offset: u(300)
				},
				...v8.flatMap(({ at: e }) => [
					{
						transform: "none",
						offset: u(e)
					},
					{
						transform: "translateY(-5%) rotate(-3deg) scale(1.05, 1.03)",
						offset: u(e + 80)
					},
					{
						transform: "translateY(1%) rotate(1deg)",
						offset: u(e + 190)
					}
				]),
				...[
					0,
					1,
					2,
					3,
					4,
					5
				].map((e) => ({
					transform: `translateX(${e % 2 ? -1.6 : 1.6}%) rotate(${e % 2 ? -1.5 : 1.5}deg)`,
					offset: u(1290 + e * 55)
				})),
				{
					transform: "none",
					offset: u(1640)
				},
				{
					transform: "none",
					offset: u(e - 230)
				},
				{ transform: "translateY(110%) rotate(6deg)" }
			], {
				duration: e,
				fill: "both"
			}), c.value.forEach((t, n) => t.animate([...b8.map((e) => ({
				opacity: +(e.is === s[n]),
				offset: u(e.at),
				easing: "step-end"
			})), { opacity: 0 }], {
				duration: e,
				fill: "both"
			})), o.value?.animate([
				{ transform: "none" },
				...b8.slice(1).flatMap((e) => [{
					transform: "scale(.86, .7)",
					offset: u(e.at)
				}, {
					transform: e.is === "open" ? "scale(1.06, 1.14)" : "none",
					offset: u(e.at + 45)
				}]),
				{ transform: "none" }
			], {
				duration: e,
				fill: "both"
			}), n.value?.animate([{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg) scale(1.1)" }], {
				duration: 130,
				iterations: 14,
				direction: "alternate",
				delay: 280
			}), r.value?.animate([
				{
					transform: "rotate(0) scale(.6)",
					opacity: 0
				},
				{
					opacity: 1,
					offset: .12
				},
				{
					opacity: 1,
					offset: .85
				},
				{
					transform: "rotate(50deg) scale(1.1)",
					opacity: 0
				}
			], {
				duration: e,
				fill: "both"
			}), i.value?.animate([
				{ transform: "scale(0)" },
				{
					transform: "scale(0)",
					offset: u(v8[0].at - 60)
				},
				{
					transform: "scale(1.12)",
					offset: u(v8[0].at + 60)
				},
				{
					transform: "none",
					offset: u(v8[0].at + 150)
				},
				{
					transform: "none",
					offset: u(e - 230)
				},
				{ transform: "scale(0)" }
			], {
				duration: e,
				fill: "both"
			}), a.value.forEach((e, t) => e.animate([
				{
					transform: "scale(0) rotate(-14deg)",
					opacity: 0
				},
				{
					transform: "scale(1.45) rotate(4deg)",
					opacity: 1,
					offset: .5
				},
				{
					transform: "none",
					opacity: 1
				}
			], {
				duration: 230,
				delay: v8[t].at,
				fill: "both",
				easing: "ease-out"
			})));
		}), (u, d) => (G(), K("div", x8, [
			q("div", {
				ref_key: "rays",
				ref: r,
				class: "absolute -bottom-[12%] -left-[14%] aspect-square h-[118%] rounded-full bg-[repeating-conic-gradient(#ffe927_0_12deg,#ff9c2e_12deg_24deg)] [mask-image:radial-gradient(#000_25%,transparent_68%)]"
			}, null, 512),
			q("div", {
				ref_key: "body",
				ref: t,
				class: "absolute -bottom-[6%] -left-[7%] h-[88%] origin-bottom"
			}, [
				e.photo ? (G(), K("img", {
					key: 0,
					src: e.photo,
					alt: "",
					class: "block h-full w-auto max-w-none",
					draggable: "false"
				}, null, 8, S8)) : X("", !0),
				e.photo ? (G(), K("svg", {
					key: 1,
					ref_key: "mouth",
					ref: o,
					viewBox: "0 0 120 96",
					class: "absolute top-[52.4%] left-[34.7%] w-[24%] origin-[50%_40%] overflow-visible",
					stroke: "#000",
					"stroke-width": "5",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [(G(), K(W, null, ns(s, (e) => q("g", {
					key: e,
					ref_for: !0,
					ref_key: "shapes",
					ref: c,
					opacity: U(l) && e === "open" ? 1 : 0
				}, [e === "wide" ? (G(), K(W, { key: 0 }, [
					d[0] ||= q("path", {
						d: "M5 40 Q30 14 60 21 Q90 14 115 40 Q90 68 60 68 Q30 68 5 40 Z",
						fill: "#ff7d8f"
					}, null, -1),
					d[1] ||= q("path", {
						d: "M18 40 Q38 28 60 31 Q82 28 102 40 Q82 56 60 56 Q38 56 18 40 Z",
						fill: "#fff",
						"stroke-width": "4"
					}, null, -1),
					d[2] ||= q("path", {
						d: "M22 42 H98 M46 31 V55 M60 31 V56 M74 31 V55",
						fill: "none",
						"stroke-width": "2.5"
					}, null, -1)
				], 64)) : e === "open" ? (G(), K(W, { key: 1 }, [
					d[3] ||= q("path", {
						d: "M6 36 Q30 8 60 15 Q90 8 114 36 Q104 94 60 94 Q16 94 6 36 Z",
						fill: "#ff7d8f"
					}, null, -1),
					d[4] ||= q("path", {
						d: "M18 37 Q38 22 60 26 Q82 22 102 37 Q94 82 60 82 Q26 82 18 37 Z",
						fill: "#5a0f1f",
						"stroke-width": "4"
					}, null, -1),
					d[5] ||= q("path", {
						d: "M20 36 Q38 24 60 27 Q82 24 100 36 L95 45 H25 Z",
						fill: "#fff",
						"stroke-width": "3"
					}, null, -1),
					d[6] ||= q("path", {
						d: "M35 74 Q44 58 60 62 Q76 58 85 74 Q74 82 60 82 Q46 82 35 74 Z",
						fill: "#ff5470",
						"stroke-width": "3"
					}, null, -1)
				], 64)) : (G(), K(W, { key: 2 }, [
					d[7] ||= q("path", {
						d: "M8 42 Q20 8 60 10 Q100 8 112 42 Q100 78 60 78 Q20 78 8 42 Z",
						fill: "#ff7d8f"
					}, null, -1),
					d[8] ||= q("ellipse", {
						cx: "60",
						cy: "44",
						rx: "25",
						ry: "20",
						fill: "#5a0f1f",
						"stroke-width": "4"
					}, null, -1),
					d[9] ||= q("path", {
						d: "M42 33 Q60 26 78 33 L76 39 H44 Z",
						fill: "#fff",
						"stroke-width": "3"
					}, null, -1)
				], 64))], 8, C8)), 64))], 512)) : X("", !0),
				(G(), K("svg", {
					ref_key: "horn",
					ref: n,
					viewBox: "0 0 100 80",
					class: "absolute bottom-[8%] left-[62%] w-[46%] origin-[10%_60%] overflow-visible",
					fill: "none",
					stroke: "#000",
					"stroke-width": "5",
					"stroke-linejoin": "round",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [...d[10] ||= [function(e, t) {
					let n = J(vl, null, e);
					return n.staticCount = t, n;
				}("<path d=\"M22 46 L28 74 L40 71 L35 43\" fill=\"#c9c9d6\"></path><path d=\"M12 32 L66 6 L78 58 L18 50 Z\" fill=\"#ff6161\"></path><path d=\"M12 32 L18 50 L8 50 L4 36 Z\" fill=\"#fff\"></path><ellipse cx=\"72\" cy=\"32\" rx=\"9\" ry=\"27\" transform=\"rotate(-13 72 32)\" fill=\"#ffe927\"></ellipse><path d=\"M89 20 L98 14 M92 33 L104 32 M90 46 L99 52\" stroke=\"#fff\"></path>", 5)]], 512))
			], 512),
			q("div", {
				ref_key: "balloon",
				ref: i,
				class: "absolute top-0 left-[56%] origin-[15%_110%] rounded-[1.4rem] border-[3px] border-black bg-white px-3.5 pt-2.5 pb-1.5 text-center font-tusker-7600 leading-[1.05] whitespace-nowrap text-black uppercase shadow-cartoon"
			}, [d[11] ||= q("svg", {
				viewBox: "0 0 30 26",
				class: "absolute top-[calc(100%-3px)] left-4 w-7",
				"aria-hidden": "true"
			}, [q("path", {
				d: "M3 0 L2 23 L24 0",
				fill: "#fff",
				stroke: "#000",
				"stroke-width": "3.2",
				"stroke-linejoin": "round"
			}), q("path", {
				d: "M4.600 -2 H22",
				stroke: "#fff",
				"stroke-width": "5"
			})], -1), (G(!0), K(W, null, ns(U(v8), (e, t) => (G(), K("span", {
				key: t,
				ref_for: !0,
				ref_key: "words",
				ref: a,
				class: F(["-mt-[0.15em] block pt-[0.25em]", t === 2 ? "text-[2.6rem] text-[#e01e37]" : t ? "text-2xl" : "text-4xl"])
			}, z(e.text), 3))), 128))], 512)
		]));
	}
}), T8 = "95,208,180", E8 = "255,97,97", ex = "255,213,74", tx = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e));
function nx(e, t, n, r, i, a = "#fff", o = "center") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = o, e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .26, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function rx(e) {
	let t = 80, n = 125, r, i, a = [], o = {
		x: 0,
		y: 0
	}, s = 0, c = ex, l = 0, u = 0;
	function d(e, t, n, i) {
		let a = Math.round(e * i), o = Math.round(t * i);
		if (r?.width === a && r.height === o && r.dataset.floor === String(Math.round(n))) return r;
		r = document.createElement("canvas"), r.width = a, r.height = o, r.dataset.floor = String(Math.round(n));
		let s = r.getContext("2d");
		s.scale(i, i);
		let c = s.createLinearGradient(0, 0, 0, n);
		c.addColorStop(0, "#12082f"), c.addColorStop(.55, "#2d1560"), c.addColorStop(1, "#8a3478"), s.fillStyle = c, s.fillRect(0, 0, e, t);
		let l = (e) => Math.abs(Math.sin(e * 91.7 + 3.1) * 24634.6345 % 1);
		s.fillStyle = "#fff";
		for (let t = 0; t < 60; t++) s.globalAlpha = .15 + l(t + 90) * .5, s.fillRect(l(t) * e, l(t + 40) * n * .5, 1.6, 1.6);
		s.globalAlpha = 1;
		for (let [t, r, i] of [[
			0,
			"#3a1a68",
			"#ffffff10"
		], [
			1,
			"#1d0d42",
			"#ffd98a3a"
		]]) {
			let a = -10;
			for (let o = 0; a < e; o++) {
				let e = 34 + (o * 37 + t * 13) % 30, c = n * (.16 + (o * 53 + t * 29) % 30 / 125) * (t ? .75 : 1.25);
				s.fillStyle = r, s.fillRect(a, n - c, e, c), s.fillStyle = i;
				for (let t = a + 7; t < a + e - 6; t += 10) for (let e = n - c + 9; e < n - 6; e += 15) (Math.round(t * 7 + e * 3) + o) % 5 < 2 && s.fillRect(t, e, 4, 6);
				a += e + 3;
			}
		}
		return s.fillStyle = "#1d0d42", s.fillRect(0, n - 1, e, t), r;
	}
	function f(t, n, r) {
		if (!e) {
			for (let e = 0; e < t; e++) {
				let t = Math.random() * Math.PI * 2, i = r * (.3 + Math.random() * .7);
				a.push({
					kind: "spark",
					x: o.x,
					y: o.y,
					vx: Math.cos(t) * i,
					vy: Math.sin(t) * i,
					age: 0,
					life: .4 + Math.random() * .5,
					size: 2 + Math.random() * 3,
					color: e % 3 ? `rgb(${n})` : "#fff"
				});
			}
			a.length > 220 && (a = a.slice(-220));
		}
	}
	function p(e, t, n, r = {
		x: 0,
		y: 0
	}) {
		a = a.filter((e) => e.kind !== n || (e.age += t) < e.life);
		for (let i of a) {
			if (i.kind !== n || i.age < 0) continue;
			let a = tx(i.age / i.life);
			if (i.kind === "spark") {
				i.vx *= Math.exp(-t * 2.5), i.vy = i.vy * Math.exp(-t * 2.5) + 260 * t, i.x += i.vx * t, i.y += i.vy * t, e.globalAlpha = 1 - a * a, e.fillStyle = i.color, e.beginPath(), e.arc(i.x, i.y, i.size * (1 - a * .6), 0, Math.PI * 2), e.fill();
				continue;
			}
			let o = Math.min(1, a / .35), s = tx((a - .35) / .65) ** 2.2, c = i.from.x + i.vx * o, l = i.from.y + i.vy * Math.sin(o * Math.PI / 2), u = c + (r.x - c) * s, d = l + (r.y - l) * s, f = i.size * (1 - s * .35);
			e.save(), e.translate(u, d), e.scale(Math.max(.2, Math.abs(Math.cos(i.age * 9 + i.vx))), 1), e.fillStyle = "#ffa24b", e.strokeStyle = "#000", e.lineWidth = 2, e.beginPath(), e.arc(0, 0, f, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = "#c2580a", e.lineWidth = 1.4, e.beginPath(), e.arc(0, 0, f * .6, 0, Math.PI * 2), e.stroke(), e.restore();
		}
		e.globalAlpha = 1;
	}
	return {
		dress(e) {
			i = document.createElement("canvas"), i.width = i.height = 160;
			let t = i.getContext("2d"), n = e.naturalWidth / 560;
			t.fillStyle = "#ffe927", t.fillRect(0, 0, 160, 160), t.drawImage(e, 72 * n, 0, 390 * n, 390 * n, 0, 6, 160, 160);
		},
		smash(e) {
			s = 1, c = ex, f(e ? 60 : 36, ex, e ? 460 : 340);
		},
		jolt(e) {
			s = 1, c = e ? T8 : E8, f(26, c, 380);
		},
		pay(t) {
			if (!e) for (let e = 0; e < t; e++) {
				let t = Math.random() * Math.PI * 2;
				a.push({
					kind: "coin",
					x: 0,
					y: 0,
					vx: Math.cos(t) * (20 + Math.random() * 70),
					vy: Math.sin(t) * 45 - 40,
					age: -e * .022,
					life: .85 + Math.random() * .25,
					size: 8 + Math.random() * 4,
					color: "",
					from: { ...o }
				});
			}
		},
		reset() {
			a = a.filter((e) => e.kind === "coin"), s = 0;
		},
		draw(r, a, m, h, g, _, v) {
			let { prices: y, tick: b, price: x, trades: S, mine: C, roi: w, goal: T, time: E } = _, ee = m - _.bottom;
			if (r.drawImage(d(a, m, ee, h), 0, 0, a, m), !y.length) return;
			let te = g / 1e3;
			s = Math.max(0, s - te * 1.9), l += (+!!_.rush - l) * (1 - Math.exp(-te * 3));
			let D = !!C && w.startsWith("+");
			if (l > .02) {
				let t = e ? .7 : .6 + .4 * Math.sin(E / 190), n = r.createRadialGradient(a / 2, ee * .55, a * .2, a / 2, ee * .55, Math.max(a, ee) * .75);
				n.addColorStop(0, "rgba(255,60,90,0)"), n.addColorStop(1, `rgba(255,60,90,${.42 * l * t})`), r.fillStyle = n, r.fillRect(0, 0, a, m);
			}
			let O = 1 - Math.exp(-g / 220), k = [...y, x];
			T && Math.abs(Math.log(T.price / x)) < .22 && k.push(T.price), t += (Math.min(...k, 88) * .93 - t) * O, n += (Math.max(...k, 114) * 1.07 - n) * O;
			let A = _.top + 26, ne = ee - 34, j = Math.max(30, Math.min(100, b * 1.1 + 5)), M = (e) => 8 + e / j * (a - 74), re = (e) => ne - Math.log(e / t) / Math.log(n / t) * (ne - A);
			r.font = "700 11px sans-serif", r.textAlign = "right", r.textBaseline = "bottom";
			for (let e of [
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
			]) e < t || e > n || (r.fillStyle = "#ffffff18", r.fillRect(0, re(e), a, 1), r.fillStyle = "#ffffff80", r.fillText(String(e), a - 6, re(e) - 2));
			let ie = C ? D ? T8 : E8 : "255,233,39", ae = `rgb(${ie})`, oe = (e = 0) => {
				r.beginPath();
				for (let t = e; t < y.length; t++) r.lineTo(M(t), re(y[t]));
				r.lineTo(M(b), re(x));
			}, se = M(b), ce = re(x);
			o = {
				x: se,
				y: ce
			};
			let le = r.createLinearGradient(0, Math.min(ce, re(Math.max(...y))), 0, ee);
			le.addColorStop(0, `rgba(${ie},.42)`), le.addColorStop(1, `rgba(${ie},0)`), oe(), r.lineTo(se, ee), r.lineTo(M(0), ee), r.closePath(), r.fillStyle = le, r.fill(), C && (oe(C.openedAt), r.lineTo(se, re(C.price)), r.lineTo(M(C.openedAt), re(C.price)), r.closePath(), r.fillStyle = `rgba(${ie},.4)`, r.fill()), r.lineJoin = r.lineCap = "round";
			for (let [e, t, n] of [
				[
					18,
					ae,
					.18
				],
				[
					10,
					ae,
					.25
				],
				[
					5,
					ae,
					1
				],
				[
					1.6,
					"#fff",
					.8
				]
			]) oe(), r.globalAlpha = n, r.lineWidth = e, r.strokeStyle = t, r.stroke();
			r.globalAlpha = 1;
			let N = (t, n, i, o, s = !1) => {
				let c = tx(re(t), A - 12, ne + 14);
				s ? (r.globalAlpha = e ? .35 : .3 + .12 * Math.sin(E / 160), r.lineWidth = 12, r.strokeStyle = n, r.beginPath(), r.moveTo(0, c), r.lineTo(a, c), r.stroke(), r.globalAlpha = 1) : r.setLineDash([7, 7]), r.lineWidth = s ? 3 : 2, r.strokeStyle = n, r.beginPath(), r.moveTo(0, c), r.lineTo(a, c), r.stroke(), r.setLineDash([]), nx(r, i, 12, c + o * 13, s ? 17 : 13, n, "left");
			};
			if (C) {
				let e = C.side === "up";
				N(C.price, "#ffffffc0", e ? "You bought here" : "You shorted here", x >= C.price ? 1 : -1);
				let r = C.price * c8;
				!e && r < n * 1.1 && N(r, "#ff6161", "Your short ends here", -1), T && T.price > t && T.price < n && N(T.price, `rgb(${ex})`, T.text, e ? -1 : 1, !0);
			}
			for (let e of S) for (let [t, n] of [[e.openedAt, e.price], [e.closedAt, e.closedPrice]]) {
				if (t === void 0 || n === void 0) continue;
				let [i, o] = [M(t), re(n)], s = t === e.closedAt && n === e.closedPrice;
				r.fillStyle = e.side === "up" ? "#5fd0b4" : "#ff6161";
				let c = e.side === "up" ? 1 : -1;
				if (r.beginPath(), s ? r.arc(i, o, 5, 0, Math.PI * 2) : (r.moveTo(i, o + c * 7), r.lineTo(i - 7, o + c * 18), r.lineTo(i + 7, o + c * 18), r.closePath()), r.fill(), e.mine && s && e.won !== void 0 && t !== 100) {
					let t = e.won - e.amount;
					nx(r, t > 0 ? `+${t}` : String(t), tx(i, 24, a - 60), o + 17, 14, t > 0 ? `rgb(${T8})` : t < 0 ? `rgb(${E8})` : "#fff");
				}
				e.mine || b - t > 8 || t === 100 || nx(r, `${e.name} ${s ? "out" : e.side === "up" ? "bought" : "shorted"}`, tx(i, 46, a - 60), o + c * 29, 13);
			}
			let P = C ? tx(parseFloat(w) / 100, 0, 1) : 0;
			if (_.open && !e && P > .1 && Math.random() < te * (10 + P * 40) && f(1, P > .5 ? ex : T8, 140), s > 0 && !e) {
				let e = 1 - s;
				r.globalAlpha = s, r.strokeStyle = `rgb(${c})`;
				for (let [t, n] of [[1, 9], [.65, 4]]) r.lineWidth = n * s, r.beginPath(), r.arc(se, ce, 22 + Math.sqrt(e) * 150 * t, 0, Math.PI * 2), r.stroke();
				r.globalAlpha = 1;
			}
			p(r, te, "spark");
			let ue = y[Math.max(0, y.length - 5)], F = tx(Math.log(x / ue) * 4, -1, 1);
			u += (F - u) * (1 - Math.exp(-te * 7));
			let de = e ? .4 : E % 900 / 900, I = 23 + P * 5 + (e ? 0 : s * 6);
			r.globalAlpha = (1 - de) * .8, r.strokeStyle = ae, r.lineWidth = 4, r.beginPath(), r.arc(se, ce, I + 2 + de * 24, 0, Math.PI * 2), r.stroke(), r.globalAlpha = 1, r.save(), r.translate(se, ce), r.rotate(e ? 0 : -u * .45), r.beginPath(), r.arc(0, 0, I, 0, Math.PI * 2), r.fillStyle = ae, r.fill(), i && (r.save(), r.clip(), r.drawImage(i, -I, -I, I * 2, I * 2), r.restore()), r.beginPath(), r.arc(0, 0, I, 0, Math.PI * 2), r.lineWidth = 4, r.strokeStyle = ae, r.stroke(), r.restore(), C && nx(r, w, Math.min(se, a - 44), ce - I - 20 < A - 26 ? ce + I + 20 : ce - I - 20, 27 + P * 9, P > .5 ? `rgb(${ex})` : ae), p(r, te, "coin", v);
		}
	};
}
// new-games/shack-street/StatIcon.vue?vue&type=script&setup=true&lang.ts
var ix = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, ax = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, ox = ["d"], sx = /* @__PURE__ */ eo({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (G(), K("svg", ix, [...r[0] ||= [
			q("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			q("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			q("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (G(), K("svg", ax, [q("path", { d: t[e.name] }, null, 8, ox)]));
	}
}), cx = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, lx = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", ux = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", dx = "-mx-2 text-[11px] leading-tight whitespace-nowrap font-bold text-black/60", fx = /* @__PURE__ */ eo({
	__name: "StatBoxes",
	props: {
		coins: {},
		best: {},
		place: {},
		of: {}
	},
	emits: ["club"],
	setup(e) {
		let t = (e) => ({ fontSize: `min(1.5rem, calc((100cqw - 6px) / ${(String(e).length * .62 + .95).toFixed(2)}))` });
		return (n, r) => (G(), K("div", cx, [
			q("div", { class: F([lx, "bg-yellowy"]) }, [ia((G(), K("span", {
				class: F(ux),
				style: ce(t(e.coins.toLocaleString("en-CA")))
			}, [J(sx, {
				name: "coin",
				class: "size-[0.83em]"
			}), Y(z(e.coins.toLocaleString("en-CA")), 1)], 4)), [[U(nh), e.coins]]), q("span", { class: F(dx) }, "your coins")]),
			q("div", { class: F([lx, "bg-white"]) }, [ia((G(), K("span", {
				class: F(ux),
				style: ce(t(e.best))
			}, [J(sx, {
				name: "trophy",
				class: "size-[0.83em]"
			}), Y(z(e.best || "–"), 1)], 4)), [[U(nh), e.best]]), q("span", { class: F(dx) }, "best trade")]),
			q("button", {
				type: "button",
				class: F([lx, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[0] ||= (e) => n.$emit("club")
			}, [q("span", {
				class: F(ux),
				style: ce(t(`#${e.place}`))
			}, [J(sx, {
				name: "crown",
				class: "size-[0.83em]"
			}), Y(z(e.place ? `#${e.place}` : "–"), 1)], 4), q("span", { class: F(dx) }, z(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), px = { class: "text-xs font-bold text-white/80 max-lg:[@media(max-height:600px)]:hidden" }, mx = {
	"data-price": "",
	class: "pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] tabular-nums [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill] lg:text-6xl"
}, hx = { class: "flex justify-center gap-1.5 text-sm font-black tabular-nums" }, gx = { class: "relative" }, _x = {
	key: 0,
	class: "mt-1.5",
	role: "status"
}, vx = { class: "font-bold opacity-70" }, yx = { class: "max-h-full w-full max-w-xs overflow-hidden rounded-2xl border-[3px] border-black bg-white p-3 text-center shadow-cartoon" }, bx = { class: "mt-1 space-y-1" }, xx = { class: "truncate" }, Sx = {
	key: 0,
	class: "text-sm font-bold"
}, Cx = {
	key: 0,
	class: "flex gap-1.5 overflow-x-auto pb-2 max-lg:absolute max-lg:inset-x-3 max-lg:bottom-full",
	"aria-label": "Who's in"
}, wx = ["disabled"], Tx = { class: "block pt-[0.12em] text-2xl leading-[1.15]" }, Ex = { class: "-mt-[0.2em] flex items-center justify-center gap-2 pt-[0.32em] text-6xl leading-[1.1] tabular-nums" }, e5 = { class: "block text-lg leading-tight tabular-nums" }, t5 = { "data-roi": "" }, n5 = { class: "leading-tight font-bold" }, r5 = { class: "grid h-18 shrink-0 grid-cols-2 gap-2" }, i5 = [
	"aria-pressed",
	"disabled",
	"data-key",
	"onClick"
], a5 = { class: "block pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] whitespace-nowrap uppercase max-[359px]:text-2xl" }, o5 = { class: "block text-xs leading-tight font-bold max-[359px]:text-[0.68rem]" }, s5 = {
	key: 2,
	class: "font-bold"
}, c5 = "shack-street-peep", l5 = /* @__PURE__ */ eo({
	__name: "ShackStreetPage",
	props: {
		api: {},
		peep: {}
	},
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Buy if you think the price goes up. Short if you think it goes down.",
			"Sell while your number is green. It costs 3%.",
			"A short ends by itself if the price climbs 50%.",
			"Rush hour is twice as wild, then the bell closes everything."
		], r = e, i = t, a = /* @__PURE__ */ H(), o = /* @__PURE__ */ H(a8[0]), s = /* @__PURE__ */ H(0), c = /* @__PURE__ */ H(100), l = /* @__PURE__ */ H("loading"), u = /* @__PURE__ */ H(!1), d = /* @__PURE__ */ H(0), f = /* @__PURE__ */ H(!1), p = /* @__PURE__ */ H(!1), m = /* @__PURE__ */ H(0), h = /* @__PURE__ */ H(), g = /* @__PURE__ */ H(), _ = /* @__PURE__ */ H(), v = /* @__PURE__ */ H(""), y = /* @__PURE__ */ H(), b = /* @__PURE__ */ H(), x = /* @__PURE__ */ H(), S = /* @__PURE__ */ H(), C = /* @__PURE__ */ H(), w = /* @__PURE__ */ H(), T = /* @__PURE__ */ H(0), E = /* @__PURE__ */ H(0), ee = /* @__PURE__ */ H(!1), te = /* @__PURE__ */ H(0), D = /* @__PURE__ */ H(0), O = /* @__PURE__ */ H(), k = /* @__PURE__ */ H(), A = vm(), ne = rx(window.matchMedia("(prefers-reduced-motion: reduce)").matches), j = e_(), M = 0, re = 0, ie = 1e400, ae = 0, oe = 0, se = 0, le = 0, N, P = 2, ue = 16, de, I = 1, fe = 0, pe = 0, me = 0, L = 0, he = 0, R = 0, ge = 0, _e = 0, ve = 0, ye = !1, be = !1, xe = td(() => a.value?.prices.at(-1) ?? 100), B = td(() => a.value?.trades.find((e) => e.mine && e.closedAt === void 0)), V = (e) => e.won ?? d8(e.side, e.amount, e.price, xe.value), Se = td(() => B.value ? V(B.value) : 0), Ce = td(() => {
			let e = B.value;
			return e ? `${rt(Math.round((Se.value / e.amount - 1) * 100))}%` : "";
		}), we = td(() => {
			let e = B.value;
			if (!e || Se.value <= e.amount) return 0;
			let t = Se.value / e.amount;
			return t >= 2 ? 4 : t >= 1.5 ? 3 : t >= 1.25 ? 2 : 1;
		}), Te = td(() => {
			let e = a.value?.trades.filter((e) => e.mine) ?? [];
			return {
				trades: e.length,
				profit: e.reduce((e, t) => e + V(t) - t.amount, 0)
			};
		}), Ee = td(() => A?.records[i8.title]?.text ?? ""), et = td(() => (A?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), tt = td(() => Math.round((xe.value / 100 - 1) * 100)), nt = td(() => p8(a.value?.day ?? 0)), rt = (e) => e > 0 ? `+${e}` : String(e), it = td(() => {
			let e = a.value;
			if (!e) return [];
			let t = e.trades.filter((t) => t.closedAt === void 0 || t.closedAt > e.prices.length - 17);
			return t.some((e) => !e.mine) ? t.sort((e, t) => Number(e.closedAt !== void 0) - Number(t.closedAt !== void 0) || Number(t.mine) - Number(e.mine)) : [];
		}), at = td(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of a.value?.trades ?? []) {
				let n = t.mine ? "You" : t.name, r = e.get(n) ?? {
					name: n,
					mine: t.mine,
					profit: 0
				};
				r.profit += V(t) - t.amount, e.set(n, r);
			}
			return [...e.values()].sort((e, t) => t.profit - e.profit).map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 3 || e.mine);
		});
		function ot(e) {
			g.value = {
				key: ++pe,
				text: e
			}, clearTimeout(me), me = window.setTimeout(() => g.value = void 0, 1400);
		}
		function st() {
			D.value || Math.random() >= .3333333333333333 || (D.value = ++le, g.value = void 0, function(e) {
				let t = (t, n, r, i, a = .13) => {
					e.tone(n, r, i, a, "sawtooth", t / 1e3), e.tone(n * 1.5, r * 1.5, i, a * .45, "square", t / 1e3);
				};
				t(320, 250, 330, .11), t(440, 330, 260, .13), t(640, 300, 360, .17), t(850, 280, 250, .13), t(1080, 430, 170, .42, .18);
			}(j), i("feel", "success"), clearTimeout(se), se = window.setTimeout(() => D.value = 0, y8));
		}
		function ct() {
			ee.value = !1, localStorage.removeItem(`nullos.games.seen.${c5}`), te.value++;
		}
		function lt() {
			p.value = !0, clearTimeout(he), he = window.setTimeout(() => p.value = !1, 600);
		}
		function ut(e) {
			let t = e.won - e.amount;
			if (A?.refresh(), lt(), j.hush(), t > 0) {
				m.value++;
				let n = e.won / e.amount;
				ot(I < .75 ? `Diamond hands! +${t}` : m.value > 2 ? `${m.value} in a row! +${t}` : `Sold! +${t}`), ne.pay(Math.min(26, 7 + Math.round((n - 1) * 26))), k.value?.burst(.5, .4, Math.min(320, 40 + n * 60)), n >= 1.5 && eh(y.value, 14), j.win(n >= 1.4);
				for (let e = 0; e < 8; e++) j.tone(1250 + e * 60, 1500 + e * 60, .05, .05, "triangle", .6 + e * .05);
				i("feel", "success"), e.closedAt < 92 && (N = {
					at: e.closedAt,
					price: e.closedPrice,
					side: e.side,
					day: a.value.day
				});
			} else m.value = 0, e.forced ? (ot(e.side === "down" ? "Short squeezed!" : "Wiped out!"), eh(y.value, 16), j.lose(), i("feel", "error")) : (j.tone(300, 140, .35, .12), i("feel", "light"));
		}
		function dt(e, t) {
			let n = a.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			ie *= 1.02, r - t <= ie && (ie = r - t, re = e.serverNow - (t + r) / 2, !n || Math.abs(re - M) > 1e3) && (M = re);
			let i = B.value, o = n?.day !== e.day;
			o && (c.value = n ? 100 : e.prices.at(-1), _.value = void 0, v.value = "", N = void 0, ne.reset()), a.value = e;
			let s = [...e.yesterday, ...e.trades], l = e.prices.length - 1;
			if (n && !o && !document.hidden) for (let t = Math.max(n.prices.length, l - 3); t <= l; t++) {
				let n = e.prices[t] / e.prices[t - 1];
				n > 1.2 || n < .8 ? ft(t, n > 1) : t === l && j.tone(n > 1 ? 620 : 380, n > 1 ? 760 : 310, .06, B.value ? .07 : .03);
			}
			let u = B.value;
			u && u.id !== i?.id && (oe = _8.filter((e) => Se.value / u.amount >= e.at).length, I = 1, N = void 0);
			let d = i && s.find((e) => e.id === i.id && e.closedAt !== void 0);
			if (d && ut(d), N && !B.value && l >= N.at + 7) {
				let t = Math.round((e.prices[l] / N.price - 1) * 100);
				(N.side === "up" ? t <= -8 : t >= 8) && (ot(`Good call! It ${t < 0 ? "fell" : "rose"} ${Math.abs(t)}% since`), j.win()), N = void 0;
			}
		}
		function ft(e, t) {
			_.value = {
				key: e,
				text: function(e, t, n) {
					let r = n ? m8 : h8;
					return `${p8(e).ticker} ${r[(e * 7 + t * 5) % r.length]}`;
				}(a.value.day, e, t),
				up: t
			}, clearTimeout(L), L = window.setTimeout(() => _.value = void 0, 3200);
			let n = B.value && B.value.side === "up" === t;
			eh(y.value, B.value ? 14 : 5), ne.jolt(t), t ? [
				523,
				659,
				784
			].forEach((e, t) => j.tone(e, e * 1.2, .14, .12, "square", t * .06)) : j.tone(420, 60, .5, .2, "sawtooth"), B.value && i("feel", n ? "success" : "error");
		}
		async function pt() {
			if (!(ye || document.hidden)) {
				ye = !0, ve = performance.now();
				try {
					let e = performance.now();
					dt(await r.api.state(), e), be && (v.value = ""), be = !1;
				} catch (e) {
					be = !0, v.value = e.message;
				} finally {
					ye = !1;
				}
			}
		}
		async function mt(e) {
			if (f.value || p.value || !a.value) return;
			j.unlock(), f.value = !0, v.value = "", be = !1, i("feel", "light");
			let t = B.value;
			try {
				let t = performance.now();
				dt(await e(), t);
			} catch (e) {
				await pt(), B.value?.id === t?.id && (v.value = e.message);
			} finally {
				f.value = !1, A?.refresh();
			}
		}
		async function ht(e) {
			if (v.value = A?.refuse(o.value) ?? "", v.value) return i("feel", "error");
			await mt(() => r.api.open(e, o.value, s.value || void 0)), B.value && (lt(), e === "up" ? j.tone(300, 900, .18, .14) : (j.tone(700, 240, .18, .14), st()));
		}
		function gt() {
			let e = B.value;
			e && l.value === "open" && mt(() => r.api.close(e.id));
		}
		function _t(e, t) {
			let n = a.value;
			if (!n) return;
			M += (re - M) * (1 - Math.exp(-t / 400));
			let r = e + M, o = r >= n.openAt && r < n.closeAt;
			if (l.value === "open" && !o) {
				for (let e of [
					0,
					.22,
					.44
				]) j.tone(1300, 1250, .5, .12, "triangle", e);
				j.hush(), lt();
			}
			l.value = o ? "open" : "closed", ae = Math.min(100, Math.max(n.prices.length - 1, (r - n.openAt) / 500)), c.value += (xe.value - c.value) * (1 - Math.exp(-t / 110));
			let s = Math.max(0, Math.ceil(((o ? n.closeAt : n.nextAt) - r) / 1e3));
			o && s !== d.value && s <= 5 && j.tone(660, 660, .09, .12), d.value = s;
			let m = o && ae > 70;
			if (m && !u.value && (ot("Rush hour!"), [
				440,
				554,
				659,
				880
			].forEach((e, t) => j.tone(e, e, .14, .12, "square", t * .08))), u.value = m, o && h.value && !f.value && !p.value) {
				let e = h.value;
				h.value = void 0, B.value || ht(e);
			}
			if (!o) return;
			let g = B.value;
			if (!g) return;
			let _ = u8(g.side, g.price, c.value), v = _ * (1 - s8);
			I = Math.min(I, _), j.hum(150 * Math.min(4, Math.max(.5, _)), .035);
			let b = _8[oe];
			if (b && v >= b.at) {
				let e = 440 * 1.122 ** oe++;
				[
					1,
					1.26,
					1.5,
					2
				].forEach((t, n) => j.tone(e * t, e * t, .32, .08, "triangle", n * .045)), ne.smash(oe > 1), eh(y.value, 6), D.value || ot(b.shout), i("feel", "success");
			}
			let x = g.side === "down" ? c.value / g.price > 1.3 : _ < .4;
			(u.value || _ > 1.4 || x) && e > fe && (fe = e + (x ? 420 : 750), j.heartbeat(), i("feel", "light"));
		}
		function vt(e) {
			R = requestAnimationFrame(vt);
			let t = Math.min(100, Math.max(0, e - _e));
			_e = e, _t(e, t);
			let n = O.value, r = n?.getContext("2d");
			if (!n || !r) return;
			t > 0 && t < 100 && (ue += (t - ue) * .05), ue > 24 && P > 1.4 && (P = Math.max(1.4, P - .3), ue = 16);
			let i = Math.min(P, window.devicePixelRatio || 1), o = Math.round(n.clientWidth * i), s = Math.round(n.clientHeight * i);
			(n.width !== o || n.height !== s) && (n.width = o, n.height = s), r.setTransform(i, 0, 0, i, 0, 0);
			let d = window.innerWidth >= 1024, f = d ? 14 : (x.value?.offsetHeight ?? 0) - (S.value?.offsetHeight ?? 0) + 2;
			T.value = d || B.value ? f : x.value?.offsetHeight ?? 0, E.value = d ? 0 : (b.value?.offsetHeight ?? 0) - (C.value?.offsetTop ?? 0);
			let p = B.value, m = p && _8[oe], h = m && function(e, t, n) {
				let r = n / (1 - s8), i = t * (e === "up" ? r : 2 - r);
				return i > 0 ? i : void 0;
			}(p.side, p.price, m.at);
			ne.draw(r, n.clientWidth, n.clientHeight, i, t, {
				prices: a.value?.prices ?? [],
				tick: ae,
				price: c.value,
				trades: a.value?.trades ?? [],
				mine: p,
				roi: Ce.value,
				goal: h ? {
					price: h,
					text: m.text
				} : void 0,
				rush: u.value,
				open: l.value === "open",
				time: e,
				top: f + (w.value?.offsetHeight ?? 60),
				bottom: E.value
			}, d ? {
				x: n.clientWidth + 60,
				y: 90
			} : {
				x: n.clientWidth * .17,
				y: f + 28
			});
		}
		function yt() {
			let e = a.value, t = e && performance.now() + M >= e.nextAt;
			performance.now() - ve >= (t ? 200 : l.value === "closed" ? 1e3 : 350) && pt();
		}
		function bt() {
			document.hidden ? (j.hush(), h.value = void 0) : pt();
		}
		return go(() => {
			if (de = g8("#12082f"), r.peep) {
				let e = new Image();
				e.onload = () => ne.dress(e), e.src = r.peep;
			}
			pt(), R = requestAnimationFrame(vt), ge = window.setInterval(yt, 60), document.addEventListener("visibilitychange", bt);
		}), yo(() => {
			de?.(), cancelAnimationFrame(R), clearInterval(ge);
			for (let e of [
				me,
				L,
				he,
				se
			]) clearTimeout(e);
			document.removeEventListener("visibilitychange", bt), j.close();
		}), (t, r) => (G(), K("div", {
			ref_key: "root",
			ref: b,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#12082f] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			q("div", {
				ref_key: "bar",
				ref: x,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(G(), Tl(Tg, {
				key: te.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: U(j),
				game: {
					...U(i8),
					id: c5
				},
				"how-to": n,
				quiet: !!B.value
			}, {
				default: ra(() => [rs(t.$slots, "header", {}, () => [r[5] ||= q("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Shack Street", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), q("div", {
				ref_key: "boxes",
				ref: S,
				class: F(["transition-opacity duration-300", B.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [U(A)?.data ? (G(), Tl(fx, {
				key: 0,
				coins: U(A).coins,
				best: Ee.value,
				place: et.value,
				of: U(A).data.week.length,
				onClub: r[0] ||= (e) => ee.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of"
			])) : X("", !0)], 2)], 512),
			ee.value && U(A) ? (G(), Tl(ig, {
				key: 0,
				club: U(A),
				onClose: r[1] ||= (e) => ee.value = !1,
				onHowTo: ct
			}, null, 8, ["club"])) : X("", !0),
			J(tg, { keys: "↑ to buy, ↓ to short, Space to close" }),
			q("div", {
				ref_key: "box",
				ref: y,
				class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black"
			}, [
				q("canvas", {
					ref_key: "canvas",
					ref: O,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Price chart, with Peep's face on the tip of the line"
				}, null, 512),
				a.value ? (G(), K("div", {
					key: 0,
					ref_key: "label",
					ref: w,
					class: "pointer-events-none absolute inset-x-0 text-center text-white transition-[top] duration-300",
					style: ce({ top: `${T.value}px` })
				}, [
					q("p", px, z(nt.value.name), 1),
					q("p", mx, z(nt.value.ticker) + " " + z(c.value.toFixed(1)), 1),
					q("p", hx, [q("span", {
						class: F(["min-w-14 rounded-full px-2 text-black", tt.value > 0 ? "bg-greeny" : tt.value < 0 ? "bg-reddy" : "bg-white"]),
						"aria-label": "Change today"
					}, z(rt(tt.value)) + "%", 3), l.value === "open" ? ia((G(), K("span", {
						key: 0,
						class: F(["relative overflow-hidden rounded-full px-2.5", u.value ? "bg-reddy text-black" : "bg-white/20"])
					}, [q("span", {
						class: "absolute inset-0 origin-left bg-white/25",
						style: ce({
							transform: `scaleX(${d.value * 1e3 / U(o8)})`,
							transition: "transform 1s linear"
						})
					}, null, 4), q("span", gx, z(u.value ? `Rush hour! ${d.value}` : `Closes in ${d.value}`), 1)], 2)), [[U(nh), u.value ? d.value : 0]]) : X("", !0)]),
					Te.value.trades ? (G(), K("p", _x, [ia((G(), K("span", {
						"data-run": "",
						class: F(["inline-block rounded-full border-[3px] border-black px-3 text-base leading-[1.45] font-black text-black tabular-nums", Te.value.profit > 0 ? "bg-greeny" : Te.value.profit < 0 ? "bg-reddy" : "bg-white"])
					}, [Y("Your run " + z(rt(Te.value.profit)), 1), q("span", vx, " · " + z(Te.value.trades) + " " + z(Te.value.trades === 1 ? "trade" : "trades"), 1)], 2)), [[U(nh), Te.value.trades]])])) : X("", !0),
					_.value && l.value === "open" ? ia((G(), K("p", {
						key: _.value.key,
						class: F(["mx-auto mt-1.5 w-fit max-w-[94%] rounded-xl px-3 py-1 text-sm leading-tight font-black text-black", _.value.up ? "bg-greeny" : "bg-reddy"]),
						"aria-live": "polite"
					}, [Y(z(_.value.text) + "! ", 1)], 2)), [[U(nh), _.value.key]]) : X("", !0)
				], 4)) : X("", !0),
				g.value ? (G(), K("p", {
					key: g.value.key,
					class: "pointer-events-none absolute inset-x-2 top-[47%] z-20 text-center",
					"aria-live": "polite"
				}, [ia((G(), K("span", { class: F(["inline-block pt-[0.25em] font-tusker-7600 leading-[1.1] text-yellowy uppercase [-webkit-text-stroke:9px_#000] [paint-order:stroke_fill]", g.value.text.length > 16 ? "text-3xl" : "text-5xl"]) }, [Y(z(g.value.text), 1)], 2)), [[U(nh), g.value.key]])])) : X("", !0),
				q("div", {
					class: "pointer-events-none absolute inset-x-0 z-10 overflow-hidden",
					style: ce({
						top: `${T.value + 40}px`,
						bottom: `${Math.max(0, E.value - 16)}px`
					})
				}, [D.value ? (G(), Tl(w8, {
					key: D.value,
					photo: e.peep
				}, null, 8, ["photo"])) : X("", !0)], 4),
				J(rh, {
					ref_key: "confetti",
					ref: k
				}, null, 512),
				l.value === "closed" && a.value && !D.value ? (G(), K("div", {
					key: 2,
					class: "absolute inset-x-3 flex items-center justify-center",
					style: ce({
						top: `${T.value + (w.value?.offsetHeight ?? 70) + 4}px`,
						bottom: `${E.value + 8}px`
					})
				}, [q("div", yx, [r[6] ||= q("h2", { class: "pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase" }, "Closing bell!", -1), q("ol", bx, [(G(!0), K(W, null, ns(at.value, (e) => (G(), K("li", {
					key: e.name,
					class: F(["flex justify-between rounded-lg px-2.5 py-0.5 text-sm font-black", e.mine ? "bg-yellowy" : "bg-black/5"])
				}, [q("span", xx, z(e.place) + ". " + z(e.name), 1), q("span", { class: F(["tabular-nums", e.profit > 0 ? "text-emerald-700" : "text-red-700"]) }, z(rt(e.profit)), 3)], 2))), 128)), at.value.length ? X("", !0) : (G(), K("li", Sx, "Nobody traded today."))])])], 4)) : X("", !0)
			], 512),
			q("div", {
				ref_key: "panel",
				ref: C,
				class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4"
			}, [
				J(ah, { text: v.value }, null, 8, ["text"]),
				it.value.length ? (G(), K("ul", Cx, [(G(!0), K(W, null, ns(it.value, (e) => (G(), K("li", {
					key: e.id,
					class: F(["shrink-0 rounded-xl px-2 py-0.5 text-center text-xs leading-tight font-bold tabular-nums", [V(e) > e.amount ? "bg-greeny" : "bg-reddy", e.closedAt !== void 0 && "opacity-50"]])
				}, [
					Y(z(e.mine ? "You" : e.name), 1),
					r[7] ||= q("br", null, null, -1),
					Y(" " + z(e.side === "up" ? "▲" : "▼") + " " + z(rt(V(e) - e.amount)), 1)
				], 2))), 128))])) : X("", !0),
				q("div", { class: F(["mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:p-2.5 lg:h-52", B.value && l.value === "open" ? "max-lg:border-transparent" : "max-lg:border-black max-lg:bg-white max-lg:shadow-cartoon"]) }, [B.value && l.value === "open" ? (G(), K("button", {
					key: 0,
					type: "button",
					class: F(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5", [
						"bg-reddy",
						"bg-greeny",
						"bg-yellowy",
						"bg-orangey",
						"bg-pinky"
					][we.value]]),
					disabled: f.value || p.value,
					"data-key": "Space",
					onPointerdown: am(gt, ["prevent"]),
					onClick: gt
				}, [
					q("span", Tx, z(f.value ? "Selling…" : B.value.side === "up" ? "Sell for" : "Close short for"), 1),
					ia((G(), K("span", Ex, [J(sx, {
						name: "coin",
						class: "size-11"
					}), Y(z(Se.value), 1)])), [[U(nh), we.value]]),
					q("span", e5, [q("span", t5, z(Ce.value), 1), Y(" on " + z(B.value.amount) + z(B.value.target ? ` · Auto +${B.value.target}%` : ""), 1)])
				], 42, wx)) : a.value ? (G(), K(W, { key: 1 }, [
					q("p", n5, z(l.value === "closed" ? `Opens in ${d.value}. Get in early?` : "Will it go up or down?"), 1),
					J(Tm, {
						modelValue: o.value,
						"onUpdate:modelValue": r[2] ||= (e) => o.value = e,
						auto: s.value,
						"onUpdate:auto": [r[3] ||= (e) => s.value = e, r[4] ||= (e) => i("feel", "light")],
						bets: U(a8),
						disabled: f.value,
						autos: U(l8),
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
					q("div", r5, [(G(), K(W, null, ns([{
						side: "up",
						name: "Buy",
						hint: "Wins if it goes up",
						color: "bg-greeny"
					}, {
						side: "down",
						name: "Short",
						hint: "Wins if it goes down",
						color: "bg-reddy"
					}], (e) => q("button", {
						key: e.side,
						type: "button",
						class: F(["rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", [e.color, h.value && h.value !== e.side && "opacity-40"]]),
						"aria-pressed": h.value === e.side,
						disabled: l.value === "open" && (f.value || p.value),
						"data-key": e.side === "up" ? "ArrowUp" : "ArrowDown",
						onClick: (t) => l.value === "open" ? ht(e.side) : function(e) {
							j.unlock(), h.value = h.value === e ? void 0 : e, j.tone(330, h.value ? 620 : 220, .1), i("feel", "light");
						}(e.side)
					}, [q("span", a5, z(e.name) + " " + z(e.side === "up" ? "▲" : "▼"), 1), q("span", o5, z(h.value === e.side ? `In for ${o.value}! Tap to cancel` : e.hint), 1)], 10, i5)), 64))])
				], 64)) : v.value ? X("", !0) : (G(), K("p", s5, "Loading…"))], 2)
			], 512)
		], 512));
	}
});
// new-games/split-the-g/backdrop.ts
function u5(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
// new-games/split-the-g/game.ts
var d5 = {
	id: "split-the-g",
	title: "Split the G",
	route: "/split-the-g"
}, f5 = 88.7, p5 = 1e3, m5 = 84, h5 = 7e3, g5 = 180, _5 = 500, v5 = (e, t, n) => {
	let r = Math.max(0, Math.min(1, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, y5 = [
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
], b5 = 577, x5 = 75, S5 = 15 / x5, C5 = (e) => Math.max(.03, Math.tan(e * Math.PI / 180)), w5 = y5.map(function({ name: e, base: t, cone: n = 0, belly: r = [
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
	let o = (e) => t + n * e + r[0] * v5(r[1], r[2], e) + i[0] * v5(i[1], i[2], e) + a[0] * Math.exp(-(((e - a[1]) / a[2]) ** 2)), s = Array.from({ length: x5 }, (e, t) => (t + .5) / x5), c = Math.sqrt(b5 / s.reduce((e, t) => e + Math.PI * o(t) ** 2 * S5, 0)), l = (e) => c * o(Math.max(0, Math.min(1, e / 15))), u = s.map((e) => c * o(e)), d = u.reduce((e, t) => [...e, e.at(-1) + Math.PI * t * t * S5], [0]), f = l(15);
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
			let t = Math.max(0, Math.min(x5, e / 100 * x5)), n = Math.min(74, Math.floor(t));
			return d[n] + (d[n + 1] - d[n]) * (t - n);
		},
		levelOf(e) {
			let t = 0;
			for (; t < 74 && d[t + 1] < e;) t++;
			return 100 * (t + (e - d[t]) / (d[t + 1] - d[t])) / x5;
		},
		surfaceOf(e, t, n = 7.5) {
			let r = C5(t), i = n;
			for (let t = 0; t < 12; t++) {
				let t = 0, n = 0;
				for (let e = 0; e < x5; e++) {
					let a = u[e], o = ((e + .5) * S5 - i) / r;
					if (o >= a) continue;
					if (o <= -a) {
						t += Math.PI * a * a * S5;
						continue;
					}
					let s = Math.sqrt(a * a - o * o);
					t += (a * a * Math.acos(o / a) - o * s) * S5, n += 2 * s / r * S5;
				}
				let a = Math.max(-2, Math.min(2, (e - t) / Math.max(4, n)));
				if (i += a, Math.abs(a) < 1e-4) break;
			}
			return i;
		},
		headOf: (e, t) => 10 * (e + f * C5(t) - 15) * Math.cos(t * Math.PI / 180)
	};
}), T5 = (e = 0) => w5[(e % w5.length + w5.length) % w5.length];
function E5(e, t = 0) {
	let n = e >>> 0, r = () => {
		n = n + 0x6d2b79f5 >>> 0;
		let e = n;
		return e = Math.imul(e ^ e >>> 15, e | 1), (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 2 ** 32;
	};
	return {
		shape: T5(t),
		grip: .82 + r() * .4,
		thirst: .85 + r() * .35,
		rhythm: 6.3 + r() * 2.1,
		phase: r() * Math.PI * 2,
		sway: .3 + r() * .5,
		swayRhythm: 2 + r() * 2
	};
}
var e7 = (e) => ({
	ticks: 0,
	beer: e.volumeOf(f5),
	level: f5,
	middle: f5 / 100 * 15,
	foam: 15 * (1 - f5 / 100),
	angle: 0,
	flow: 0,
	drank: 0,
	shirt: 0,
	breath: 0,
	dry: 0,
	over: !1
}), t7 = (e, t) => Math.min(m5, t / p5 * 80 * e.grip);
function n7(e, t, n) {
	if (t.over) return;
	let { shape: r } = e, i = .02, a = ++t.ticks * i;
	t.letGo === void 0 ? n === 0 && t.drank > 0 && (t.letGo = 0) : t.letGo += 20, t.letGo === void 0 ? t.angle += (t7(e, n) - t.angle) * (1 - Math.exp(-.125)) : t.letGo > g5 && (t.angle *= Math.exp(-.02 / .3));
	let o = t.drank > 0 ? e.sway * Math.sin(e.swayRhythm * a + e.phase) : 0, s = Math.max(0, t.angle + o);
	t.middle = r.surfaceOf(t.beer, s, t.middle);
	let c = r.headOf(t.middle, s), l = c > 0 ? 1.8 * c ** 1.5 * e.thirst * (.75 + .25 * Math.sin(e.rhythm * a)) : 0;
	t.flow = Math.min(t.beer / i, l), t.beer -= t.flow * i, t.drank += t.flow * i, t.level = r.levelOf(t.beer), t.foam = Math.max(.5, t.foam - t.flow * i * .003), t.shirt += Math.max(0, t.flow - 60) * i, t.drank > 0 && (t.breath += 20, t.dry = t.flow > 0 ? 0 : t.dry + 20, t.breath >= 7e3 || t.dry >= _5) && (t.letGo ??= 0), t.over = t.letGo !== void 0 && t.letGo > g5 && t.flow === 0;
}
var r7 = (e, t) => t ? e.breath >= 7e3 ? "breath" : "dry" : "you", i7 = 360, a7 = 470, o7 = 310, s7 = 100 / 15, c7 = 9, l7 = "#f3b98a", u7 = "#fff1cf", d7 = "#21100a", f7 = (e, t, n) => e + (t - e) * n, p7 = (e) => {
	let t = Math.sin(e * 127.1) * 43758.5453;
	return t - Math.floor(t);
}, m7 = (() => {
	let e = 100 / 330, t = [[19, 23]], n = (e, n, r, i) => {
		for (let a = 0; a <= 10; a++) {
			let o = a / 10, s = 1 - o;
			t.push([0, 1].map((t) => s ** 3 * e[t] + 3 * s * s * o * n[t] + 3 * s * o * o * r[t] + o ** 3 * i[t]));
		}
	};
	return n([19, 27], [19, 52], [-19, 52], [-19, 27]), n([-19, -27], [-19, -52], [19, -52], [19, -27]), t.push([19, -7.5], [-1, -7.5]), t.map(([t, n]) => [t * e, n * e]);
})();
function h7(e) {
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
function g7(e, t) {
	e.beginPath();
	for (let [n, r] of t) e.lineTo(n, r);
	e.closePath();
}
function _7(e, t, n, r, i, a) {
	let o = e.createLinearGradient(0, 0, 0, n);
	o.addColorStop(0, "#3a1430"), o.addColorStop(.55, "#7a3022"), o.addColorStop(1, "#3b1a12"), e.fillStyle = o, e.fillRect(0, 0, t, n);
	let s = n * .42 + i * 90 * r, c = Math.ceil(t / r / 62) + 2;
	for (let [n, i] of [-120, -40].entries()) {
		e.fillStyle = "#00000038", e.fillRect(0, s + i * r, t, 9 * r);
		for (let t = 0; t < c * 2; t++) {
			let a = p7(t + n * 50), o = (t * 31 + a * 8) * r, c = (30 + a * 22) * r;
			e.fillStyle = [
				"#5fd0b430",
				"#ffc23338",
				"#ff616130",
				"#70acfe30"
			][Math.floor(a * 4)], e.beginPath(), e.roundRect(o, s + i * r - c, 17 * r, c, 5 * r), e.roundRect(o + 5 * r, s + i * r - c - 13 * r, 7 * r, 16 * r, 2 * r), e.fill();
		}
	}
	for (let t = 0; t < c * 3; t++) {
		let n = p7(t + 200), i = t * 27 * r + n * 20 * r, o = s + (-200 + p7(t + 300) * 190) * r, c = (9 + n * 17) * r;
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
function v7(e, t) {
	let n = (e) => t.shape.radiusAt(e / s7) * s7, r = t.shape.lip * s7, { width: i, height: a, level: o, middle: s, raise: c, time: l } = t, u = Math.min(i / i7, a / a7), d = t.angle * Math.PI / 180, [f, p, m] = [
		Math.cos(d),
		Math.sin(d),
		Math.tan(d)
	], h = t.calm ? 0 : t.dizzy ** 2, g = f7(.4, .42 - .12 * Math.min(1, t.angle / 60), c), [_, v] = [Math.cos(g), Math.sin(g)], y = f7(-12, -44, c) + (t.calm ? 0 : Math.sin(l / 900) * f7(1.2, .3, c)), b = f7(112, 30, c), x = (e, t) => Math.max(6, t * _ - e * v), S = (e, t, o = 0) => {
		let s = n(t) + o, c = s * Math.cos(e) - r, l = y + (t - 100) * f - c * p, d = b - (t - 100) * p - c * f, m = o7 * u / x(l, d);
		return [i / 2 + s * Math.sin(e) * m, a / 2 - (l * _ + d * v) * m];
	}, C = (e, t) => {
		let i = n(t) * Math.cos(e) - r;
		return o7 * u / x(y + (t - 100) * f - i * p, b - (t - 100) * p - i * f);
	}, w = Array.from({ length: 48 }, (e, t) => t / 48 * Math.PI * 2), T = (e, t) => {
		let r = t;
		for (let i = 0; i < 5; i++) r = Math.max(0, Math.min(100, t + n(r) * Math.cos(e) * m));
		return r;
	}, E = (e, t = 0) => w.map((n) => S(n, e(n), t)), ee = E(() => 100), te = E(() => 0), D = Math.min(c7, o * .6) * f7(1, .3, c);
	e.save(), h && (e.translate(i / 2, a / 2), e.rotate(Math.sin(l / 420) * .035 * h), e.scale(1 + .06 * h, 1 + .06 * h), e.translate(-i / 2, -a / 2)), _7(e, i, a, u, f7(0, -.2, c) + c * Math.min(1, t.angle / 60), l), e.lineJoin = e.lineCap = "round";
	let O = (t, n, r) => {
		for (let [i, a] of [[n + 8 * u, "#000"], [n, r]]) {
			e.strokeStyle = a, e.lineWidth = i, e.beginPath();
			for (let [n, r] of t) e.lineTo(n, r);
			e.stroke();
		}
	}, k = S(Math.PI / 2, 36, 6);
	O([[i / 2 + 215 * u, a + 60 * u], [k[0] + 14 * u, k[1] + 12 * u]], C(Math.PI / 2, 36) * 24, l7);
	for (let e of [
		22,
		32,
		42,
		52
	]) O([
		1.5,
		1.9,
		2.3,
		2.7,
		3.05 + e % 4 * .08
	].map((t) => S(t, e, 4)), C(2.4, e) * 8.5, l7);
	let A = h7([...ee, ...te]);
	g7(e, A), e.fillStyle = "#dcebff66", e.fill();
	let ne = (t) => {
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
			for (let n = 1; n < m7.length; n++) {
				let [a, o] = [m7[n - 1], m7[n]], s = Math.hypot(o[0] - a[0], o[1] - a[1]) || 1, [c, l] = [(o[0] - a[0]) / s, (o[1] - a[1]) / s], u = n === 1 ? i : .5, d = n === m7.length - 1 ? i : n === m7.length - 2 ? t / 2 : .5, f = t / 2;
				g7(e, [
					r([a[0] - c * u - l * f, a[1] - l * u + c * f]),
					r([o[0] + c * d - l * f, o[1] + l * d + c * f]),
					r([o[0] + c * d + l * f, o[1] + l * d - c * f]),
					r([a[0] - c * u + l * f, a[1] - l * u - c * f])
				]), e.fill(), e.stroke();
			}
		}
	}, j = b * f + y * p > 0;
	j || ne(-1), e.fillStyle = u7;
	for (let t = 0; t < 46; t++) {
		let n = Math.PI + (p7(t) - .5) * 2.6, r = 98 - p7(t + 70) * 66, i = r - T(n, s + D);
		if (i < 0) continue;
		let a = (1.6 + p7(t + 140) * 3.4) * Math.max(.45, 1 - i / 130), [o, l] = S(n, r - Math.min(5, i * .12)), u = C(n, r);
		e.globalAlpha = .88, e.beginPath(), e.ellipse(o, l, a * u, a * u * f7(1, .7, c), 0, 0, Math.PI * 2), e.fill();
	}
	e.globalAlpha = 1;
	let M = E((e) => T(e, s + D));
	if (o > 0) {
		g7(e, h7([...E((e) => T(e, s)), ...te])), e.fillStyle = d7, e.fill(), g7(e, h7([...E((e) => T(e, s)), ...M])), e.fillStyle = u7, e.fill(), g7(e, M), e.fillStyle = "#ffe9b8", e.fill(), e.save(), e.clip();
		let n = C(Math.PI / 2, o);
		for (let t = 0; t < 30; t++) {
			let r = p7(t + 400) * Math.PI * 2, i = Math.sqrt(p7(t + 500)), [a, o] = [S(r, T(r, s + D)), S(r + Math.PI, T(r + Math.PI, s + D))], c = .5 - i / 2;
			e.fillStyle = t % 3 ? "#fff8e4" : "#e9c98f", e.beginPath(), e.ellipse(f7(a[0], o[0], c), f7(a[1], o[1], c), (1 + p7(t) * 2) * n, (.4 + p7(t) * .8) * n, 0, 0, Math.PI * 2), e.fill();
		}
		if (t.flow > 0) {
			let n = S(0, 100);
			e.fillStyle = d7, e.beginPath(), e.ellipse(n[0], n[1], (26 + 40 * t.flow + Math.sin(l / 60) * 3) * u, (16 + 62 * t.flow) * u, 0, 0, Math.PI * 2), e.fill();
		}
		e.restore();
	}
	if (j) {
		ne(1), O([
			1.5,
			1.15,
			.8,
			.5
		].map((e) => S(e, 40 + (1.5 - e) * 8, 4)), C(.6, 45) * 9.5, l7), e.strokeStyle = "#ffffff70", e.lineWidth = 5 * u, e.beginPath();
		for (let t of [
			90,
			70,
			50
		]) e.lineTo(...S(-.95, t));
		e.stroke();
	}
	e.strokeStyle = "#000", e.lineWidth = 4 * u, g7(e, A), e.stroke();
	for (let [t, n] of [[f7(8, 13, c), "#000"], [f7(3, 6, c), "#eef6ff"]]) e.strokeStyle = n, e.lineWidth = t * u, g7(e, ee), e.stroke();
	if (t.spill > 0) for (let n of [-1, 1]) {
		let r = S(n * .55, 100), i = (7 + 16 * t.spill) * u;
		e.fillStyle = d7, e.beginPath(), e.moveTo(r[0] - i / 2, r[1]), e.quadraticCurveTo(r[0] + n * 14 * u, (r[1] + a) / 2 + Math.sin(l / 50) * 4, r[0] + n * 20 * u - i, a + 20), e.lineTo(r[0] + n * 20 * u + i, a + 20), e.quadraticCurveTo(r[0] + n * 22 * u, (r[1] + a) / 2, r[0] + i / 2, r[1]), e.fill();
	}
	e.restore();
	let re = .25 * c + .65 * t.dizzy ** 2, ie = e.createRadialGradient(i / 2, a / 2, Math.min(i, a) * f7(.5, .22, t.dizzy), i / 2, a / 2, Math.hypot(i, a) * .56);
	ie.addColorStop(0, "#0000"), ie.addColorStop(1, `rgba(0,0,0,${re})`), e.fillStyle = ie, e.fillRect(0, 0, i, a);
}
var y7 = 440, b7 = 180, x7 = (e) => y7 - e / 100 * 330, S7 = x7(62);
function C7(e, t) {
	let n = Array.from({ length: 41 }, (e, n) => [t.radiusAt(n / 40 * 15) * 330 / 15, x7(n * 2.5)]);
	e.beginPath();
	for (let [t, r] of n) e.lineTo(b7 - t, r);
	for (let [t, r] of n.reverse()) e.lineTo(b7 + t, r);
	e.closePath();
}
function w7(e, t, n, r = 0) {
	let [i, a] = [r + 22, 432], o = (e) => S7 + (x7(e.level) - S7) * n, s = (e) => Math.max(i, Math.min(a, e)), c = [...t].sort((e, t) => t.level - e.level);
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
function T7(e, t) {
	let { level: n, stir: r, reveal: i, time: a } = t, o = x7(n), s = Math.min(30, n * .6), c = (e) => o + Math.sin(e / 13 + a / 70) * 2.6 * r + Math.sin(e / 29 - a / 110) * 2 * r, l = () => {
		e.beginPath();
		for (let t = 60; t <= 300; t += 6) e.lineTo(t, c(t));
	};
	if (e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.fillStyle = "#c98a4b", e.fillRect(-3600, y7, 7560, 470), e.lineWidth = 5, e.beginPath(), e.moveTo(-3600, y7), e.lineTo(3960, y7), e.stroke(), C7(e, t.shape), e.fillStyle = "#ffffffb0", e.fill(), e.save(), e.clip(), n > 0) {
		e.fillStyle = "#fff1cf", e.fillRect(0, o - s, 360, s + 6), e.fillStyle = "#21100a", l(), e.lineTo(300, y7), e.lineTo(60, y7), e.fill(), e.fillStyle = "#b98a5a";
		for (let t = 0; t < 26; t++) {
			let n = y7 - (t * 47 + a * (.02 + t % 5 * .006)) % 330;
			n < o + 5 || (e.beginPath(), e.arc(95 + t * 61 % 170, n, 1 + t % 3 * .6, 0, Math.PI * 2), e.fill());
		}
	}
	e.restore();
	let u = S7, d = u + 7.5;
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
	e.restore(), n > 0 && (e.save(), C7(e, t.shape), e.clip(), e.strokeStyle = "#fff1cf", e.lineWidth = 3, l(), e.stroke(), e.restore()), e.strokeStyle = "#ffffffa0", e.lineWidth = 7, e.beginPath(), e.moveTo(98, 138), e.quadraticCurveTo(96, 220, 114, 285), e.stroke(), e.strokeStyle = "#000", e.lineWidth = 5, C7(e, t.shape), e.stroke(), i && E7(e);
}
function E7(e) {
	e.strokeStyle = "#ff6161", e.lineWidth = 2, e.setLineDash([7, 6]), e.beginPath(), e.moveTo(55, S7), e.lineTo(305, S7), e.stroke(), e.setLineDash([]);
}
// new-games/split-the-g/session.ts
var e9 = 155, t9 = {
	D: 293.66,
	E: 329.63,
	G: 392,
	A: 440,
	B: 493.88,
	c: 523.25,
	d: 587.33,
	e: 659.25,
	f: 739.99,
	g: 783.99,
	a: 880,
	b: 987.77
}, n9 = [..."BGGDGGBGBdcBcAAEAAcAcedcBGGDGGBGBdcBcBcAdcBGGG..gdggdggdgbagfdffdffdfagfeggdggcggBggcBcAdcBGGG.."];
function r9(e) {
	let t = 0, n = 0, r = 0, i = 0;
	return {
		cheer(t) {
			r = Math.max(r, t);
			for (let n = 0; n < 3 + t * 5; n++) e.tone(1900 + Math.random() * 900, 1700, .12, .03, "sine", Math.random() * .7);
		},
		play(a, o) {
			for (r *= Math.exp(-Math.min(200, a - i) / 900), i = a, e.crowd(.03 * o + r * .3), t < a - 60 && (t = a + 80); t < a + 180;) {
				let r = n9[n % n9.length], i = n % 3 == 0, s = Math.max(0, (t - a) / 1e3);
				r !== "." && e.tone(t9[r], t9[r] * .998, i ? .2 : .14, (i ? .034 : .022) * o, "triangle", s), i && e.tone(n % 6 ? 105 : 84, 58, .1, .05 * o, "sine", s), n++, t += e9;
			}
		}
	};
}
// new-games/split-the-g/StatIcon.vue?vue&type=script&setup=true&lang.ts
var i9 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, a9 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, o9 = ["d"], s9 = /* @__PURE__ */ eo({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			play: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
			again: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5"
		};
		return (n, r) => e.name === "coin" ? (G(), K("svg", i9, [...r[0] ||= [
			q("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			q("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			q("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (G(), K("svg", a9, [q("path", { d: t[e.name] }, null, 8, o9)]));
	}
}), c9 = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, l9 = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", u9 = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", d9 = "-mx-2 text-[11px] leading-tight whitespace-nowrap font-bold text-black/60", f9 = /* @__PURE__ */ eo({
	__name: "StatBoxes",
	props: {
		pot: {},
		best: {},
		place: {},
		poured: {}
	},
	emits: ["club"],
	setup(e) {
		let t = (e) => ({ fontSize: `min(1.5rem, calc((100cqw - 6px) / ${(String(e).length * .62 + .95).toFixed(2)}))` });
		return (n, r) => (G(), K("div", c9, [
			q("div", { class: F([l9, "bg-yellowy"]) }, [ia((G(), K("span", {
				class: F(u9),
				style: ce(t(e.pot.toLocaleString("en-CA")))
			}, [J(s9, {
				name: "coin",
				class: "size-[0.83em]"
			}), Y(z(e.pot.toLocaleString("en-CA")), 1)], 4)), [[U(nh), e.pot]]), q("span", { class: F(d9) }, "jackpot today")]),
			q("div", { class: F([l9, "bg-white"]) }, [q("span", {
				class: F(u9),
				style: ce(t(`${Math.floor(e.best * 10) / 10}%%`))
			}, [J(s9, {
				name: "trophy",
				class: "size-[0.83em]"
			}), Y(z(e.best ? `${Math.floor(e.best * 10) / 10}%` : "–"), 1)], 4), q("span", { class: F(d9) }, "best ever")]),
			q("button", {
				type: "button",
				class: F([l9, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[0] ||= (e) => n.$emit("club")
			}, [q("span", {
				class: F(u9),
				style: ce(t(e.place ? `#${e.place}` : e.poured))
			}, [J(s9, {
				name: "crown",
				class: "size-[0.83em]"
			}), Y(z(e.place ? `#${e.place}` : e.poured), 1)], 4), q("span", { class: F(d9) }, z(e.place ? `of ${e.poured} today` : "drank today"), 1)])
		]));
	}
}), p9 = {
	side: .95,
	low: -.55,
	high: .65
}, m9 = 88, h9 = Math.round(p9.side * 2 * m9), g9 = Math.round((p9.high - p9.low) * m9), _9 = (e, t, n = 0) => Math.sin((e / t + n) * Math.PI * 2), v9 = (e, t, n, r) => {
	let i = ((e / t + n) % 1 + 1) % 1;
	return i < r ? Math.sin(i / r * Math.PI) ** .6 : 0;
}, y9 = (e) => e % 3 == 0, b9 = [
	[
		-.8,
		1.05,
		"#3b2b3f",
		"#24140c",
		9.5
	],
	[
		-.58,
		.95,
		"#2d4436",
		"#7a4a20",
		12
	],
	[
		-.16,
		.9,
		"#4a2a20",
		"#160d08",
		10.5
	],
	[
		.14,
		.95,
		"#2b3548",
		"#8a5a2a",
		13
	],
	[
		.4,
		1.05,
		"#4d3a22",
		"#2a170d",
		8.5
	],
	[
		.68,
		1,
		"#33283f",
		"#a87a45",
		11
	]
];
function x9() {
	let e = document.createElement("canvas");
	e.width = h9, e.height = g9;
	let t = e.getContext("2d", { willReadFrequently: !0 }), n = (e, n, r, i, a = i) => {
		t.fillStyle = e, t.beginPath(), t.ellipse(n, r, i, a, 0, 0, Math.PI * 2), t.fill();
	}, r = (e, n, r, i, a) => {
		let o = t.createRadialGradient(e, n, 0, e, n, r);
		o.addColorStop(0, `rgba(${i},${a})`), o.addColorStop(1, `rgba(${i},0)`), t.fillStyle = o, t.fillRect(e - r, n - r, r * 2, r * 2);
	}, i = (e, n, ...r) => {
		t.strokeStyle = e, t.lineWidth = n, t.beginPath();
		for (let [e, n] of r) t.lineTo(e, n);
		t.stroke();
	}, a = (e, n) => {
		t.fillStyle = "#1c0e08", t.fillRect(e - 1.7, n - 3, 3.4, 5.4), t.fillStyle = "#f0dcb4", t.fillRect(e - 1.7, n - 4, 3.4, 1.6);
	}, o = (e, o, s, c) => {
		t.fillStyle = e, t.beginPath(), t.moveTo(-9, 2), t.quadraticCurveTo(-9.5, -13, -3.5, -14), t.lineTo(3.5, -14), t.quadraticCurveTo(9.5, -13, 9, 2), t.fill(), n("#b87850", 0, -18, 3.9, 4.8), n(o, 0, -20.6, 4.3, 3.2), r(-c * 6, -12, 6, "255,170,90", .3);
		let l = [c * (9 - s * 6), -4 - s * 12];
		i(e, 3.6, [c * 7, -10], [c * (11 - s), -4 - s * 3], l), n("#b87850", ...l, 1.7), a(l[0] + c * .6, l[1] - 1.6);
	};
	return {
		el: e,
		draw(e, a = 0) {
			t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, h9, g9), t.translate(h9 / 2, p9.high * m9), t.lineCap = t.lineJoin = "round";
			let s = .75 + .14 * _9(e, .53) + .09 * _9(e, .21, .3) + .06 * _9(e, 1.9);
			r(56, 8, 40, "255,120,40", .42 * s), r(57, 14, 17, "255,190,90", .6 * s);
			let c = (1 + _9(e, 5.6)) / 2;
			t.save(), t.translate(19 + _9(e, 8.3) * 1.5, 15), t.scale(.92, .92), o("#d8cdb8", "#3a2415", Math.max(c * .5, a), 1), t.fillStyle = "#1f4a34", t.fillRect(-5, -9, 10, 12), t.restore();
			for (let [e, t] of [
				26,
				31,
				36
			].entries()) i("#c9a24a", 1.8, [t, 15], [t + (e ? 0 : c * 2.4), 8]), n([
				"#1c0e08",
				"#2f9e5b",
				"#c23b2e"
			][e], t + (e ? 0 : c * 2.8), 6.6, 1.8, 2.4);
			b9.forEach(([n, r, i, s, c], l) => {
				t.save(), t.translate(n * m9 + _9(e, 6 + l * .8, l * .37) * 1.3, 26 + Math.abs(_9(e, 3.4 + l * .3, l * .2)) * .6 - a * (2.4 + (y9(l) ? 0 : Math.abs(_9(e, .62, l * .17)) * 2))), t.rotate(_9(e, 7.1 + l, l * .21) * .05), t.scale(r, r), o(i, s, Math.max(v9(e, c, l * .31, .26), a), l % 2 ? 1 : -1), t.restore();
			}), t.save(), t.translate(-57, 25), t.rotate(_9(e, 2.48, .3) * .05), o("#5a3a22", "#c9b48a", 0, -1), n("#5b3418", 3, -7, 7, 7.4), n("#e6d3ac", 3.4, -7, 5.8, 6.2);
			let l = _9(e, .465) * 2.6;
			i("#5a3a22", 3.2, [8, -10], [11, -5], [6 + l, -7 - l]), t.restore(), t.save(), t.translate(-34, 23 - Math.abs(_9(e, .62)) * 1.1), t.rotate(_9(e, 2.48) * .06), t.scale(1.1, 1.1), o("#23563a", "#a8481c", 0, 1), t.save(), t.translate(-5, -12), t.rotate(.35), n("#a8501c", -3, 0, 4.2, 2.6), n("#a8501c", 1.4, 0, 3, 2), i("#3a1a0a", 1.2, [2, 0], [9, 0]), t.restore();
			let u = _9(e, .31) * 3.6 + _9(e, 1.24) * 2;
			i("#23563a", 3.4, [7, -10], [9, -5], [3 + u, -9]), i("#f0dcb4", .9, [6 + u, -7], [-9 + u, -14]), t.restore();
			let d = e / 11 % 1;
			if (d < .55) {
				let n = d / .55, r = Math.floor(e / 11) % 2 ? 1 : -1;
				t.save(), t.translate(r * (n * 2 - 1) * (h9 / 2 + 34), 50 - Math.abs(_9(e, .74)) * 2.2), t.scale(2.1, 2.1), t.globalAlpha = .88, o(r > 0 ? "#2a1d1a" : "#1d2630", r > 0 ? "#160d08" : "#5b3418", .12, r), t.restore();
			}
			t.globalCompositeOperation = "source-atop", t.fillStyle = "rgba(30,12,5,0.24)", t.fillRect(-h9, -g9, h9 * 2, g9 * 2), t.globalCompositeOperation = "source-over";
			let f = v9(e, 7.3, .2, .05) > 0 ? .45 + .4 * _9(e, .09) ** 2 : .92 + .08 * _9(e, 1.7);
			for (let [e, a, o] of [[
				-31,
				-14,
				1
			], [
				50,
				-20,
				.9
			]]) {
				r(e, a, 21 * o, "70,255,130", .34 * f), t.globalAlpha = f;
				for (let [t, r] of [
					[-3.6, .6],
					[3.6, .6],
					[0, -4.4]
				]) n("#4dff94", e + t * o, a + r * o, 3.1 * o);
				i("#4dff94", 1.5, [e, a], [e + 1.5 * o, a + 7 * o]);
				for (let [t, r] of [
					[-3.6, .6],
					[3.6, .6],
					[0, -4.4]
				]) n("#d9ffe6", e + t * o, a + r * o, 1.3 * o);
				t.globalAlpha = 1;
			}
			for (let n = -2; n < 2; n++) for (let r = 0; r < 7; r++) {
				let i = (r + .5) / 7, a = (n + i) * 44, o = -39 + Math.sin(i * Math.PI) * 6, s = _9(e, 3.1, a / 60) * 1.2;
				t.fillStyle = [
					"#2f9e5b",
					"#e9e0cc",
					"#e8853b"
				][(r + n * 7 + 21) % 3], t.globalAlpha = .8, t.beginPath(), t.moveTo(a - 2.6, o), t.lineTo(a + 2.6, o), t.lineTo(a + s, o + 6.5), t.fill();
			}
			t.globalAlpha = 1;
			for (let [t, i] of [
				-52,
				-14,
				22,
				64
			].entries()) {
				let a = i + _9(e, 5.2 + t * .7, t * .3) * 1.6, o = .86 + .09 * _9(e, 1.3 + t * .37, t) + .05 * _9(e, .41, t * .6);
				r(a, -24, 15, "255,176,92", .5 * o), n(`rgba(255,226,170,${o})`, a, -25, 2.6);
			}
		}
	};
}
// new-games/split-the-g/view.ts
var S9 = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}", C9 = "\nprecision highp float;\nuniform vec2 size;\nuniform vec3 eye, right, up, ahead;\nuniform vec4 lens; // zoom, spread, cm per pixel, y of the middle\nuniform vec4 beer; // middle, lean, foam, cos\nuniform vec4 mood; // flow, lace, stir, dizzy\nuniform vec3 world; // sin, cos, seconds\nuniform float spin, hand, drift, near, spill, rock;\n/* Seen from outside, thick glass bends the light so the beer seems to fill it to its edge. From inside, it's where it is. */\nfloat swell;\nuniform vec4 bones[22]; // four fingers of 4 (knuckle to tip), thumb of 4, wrist, elbow\nuniform vec4 ball; // everything but the sleeve fits in it\nuniform sampler2D pub, label;\n\nfloat hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }\nfloat noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);\n  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }\nfloat cloud(vec2 p){ return noise(p)*.5+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.2; }\n/* Around the glass. The front and the back are alike, so it has no seam. */\nfloat turnOf(vec3 p){ return abs(atan(p.z,-p.x)); }\n/* The line of the glass: see \"Line\" in sim.ts. */\nuniform vec4 line[3]; uniform float widest;\nfloat inside(float y){ float t=clamp(y/15.,0.,1.),k=(t-line[2].y)/line[2].z;\n  return line[0].x+line[0].y*t+line[0].z*smoothstep(line[0].w,line[1].x,t)+line[1].y*smoothstep(line[1].z,line[1].w,t)+line[2].x*exp(-k*k); }\nvec3 toWorld(vec3 d){ return vec3(d.x,d.y*world.y-d.z*world.x,-d.y*world.x-d.z*world.y); }\nvec3 room(vec3 d){ vec3 w=normalize(toWorld(d)); return pow(texture2D(pub,vec2(atan(w.x,w.z)/6.28318+.5,asin(clamp(w.y,-1.,1.))/3.14159+.5)).rgb,vec3(2.2)); }\n/* The same, with everyone in it. Only for what you look at: the glass keeps mirroring the empty room, so the beer never changes colour. */\nuniform sampler2D life; uniform vec3 stage; // half its width, its bottom, its height\nvec3 live(vec3 d){ vec3 w=normalize(toWorld(d)); vec2 at=vec2(atan(w.x,w.z),asin(clamp(w.y,-1.,1.)));\n  vec3 col=texture2D(pub,vec2(at.x/6.28318+.5,at.y/3.14159+.5)).rgb;\n  vec2 u=vec2(at.x/stage.x*.5+.5,(at.y-stage.y)/stage.z);\n  vec2 e=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(0.),vec2(.06),1.-u);\n  if(e.x*e.y>0.){ vec4 m=vec4(0.); vec2 o=vec2(.0066,.0104);\n    m+=texture2D(life,u)*.28+(texture2D(life,u+o)+texture2D(life,u-o)+texture2D(life,u+vec2(o.x,-o.y))+texture2D(life,u+vec2(-o.x,o.y)))*.18;\n    m*=e.x*e.y*.92; col=m.rgb+col*(1.-m.a); }\n  return pow(col,vec3(2.2)); }\n\nfloat shell(vec3 p){ float r=length(p.xz); float foot=inside(p.y)+.2-.25*smoothstep(-.6,-1.1,p.y);\n  return max((r-foot)*.94,max(-1.1-p.y,p.y-15.)); }\nfloat above(vec3 p){ return p.y-(beer.x+p.z*beer.y+p.x*rock); }\nfloat drink(vec3 p){ return max(max((length(p.xz)-inside(p.y)-swell)*.94,(above(p)-beer.z)*beer.w),-p.y); }\n\nfloat bone(vec3 p,vec4 a,vec4 b){ vec3 ab=b.xyz-a.xyz; float t=clamp(dot(p-a.xyz,ab)/dot(ab,ab),0.,1.); return length(p-a.xyz-ab*t)-mix(a.w,b.w,t); }\nfloat melt(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }\n/* Slimmer between the joints, fuller at the tip */\nfloat finger(vec3 p,vec4 a,vec4 b,vec4 c,vec4 d){ return melt(melt(bone(p,a,b),bone(p,b,c),.22),bone(p,c,d),.16); }\nvec4 four(vec3 p){ return vec4(finger(p,bones[0],bones[1],bones[2],bones[3]),finger(p,bones[4],bones[5],bones[6],bones[7]),finger(p,bones[8],bones[9],bones[10],bones[11]),finger(p,bones[12],bones[13],bones[14],bones[15])); }\nfloat thumb(vec3 p){ return melt(melt(bone(p,bones[16],bones[17]),bone(p,bones[17],bones[18]),.5),bone(p,bones[18],bones[19]),.2); }\nfloat glass(vec3 p){ return max(length(p.xz)-inside(p.y)-.2,-1.1-p.y); }\nfloat hands(vec3 p){\n  vec4 f=four(p);\n  // Side by side, with a fold between them\n  float d=melt(melt(f.x,f.y,.12),melt(f.z,f.w,.12),.12);\n  // The back of the hand, from the wrist to each knuckle\n  vec4 w=vec4(bones[20].xyz,bones[20].w*.86);\n  float palm=melt(melt(bone(p,w,bones[0]),bone(p,w,bones[4]),.5),melt(bone(p,w,bones[8]),bone(p,w,bones[12]),.5),.5);\n  palm=melt(palm,bone(p,bones[20],bones[21]),.5);\n  d=melt(d,palm,.35);\n  // The ball of the thumb, and the web of skin up to the index finger\n  vec4 web=vec4(mix(bones[0].xyz,bones[17].xyz,.35),.5);\n  d=melt(d,melt(thumb(p),bone(p,web,vec4(bones[17].xyz,.72)),1.),1.);\n  // Soft where it presses on the glass\n  return d<.4?max(d,-glass(p)):d; }\nfloat sleeve(vec3 p){ vec3 ab=bones[21].xyz-bones[20].xyz; float l=length(ab); vec3 u=ab/l; float t=dot(p-bones[20].xyz,u);\n  float r=length(p-bones[20].xyz-u*t);\n  float cuff=smoothstep(3.6,3.3,t);\n  float wide=mix(1.95+.05*t+(.1*sin(t*1.15+p.x*.7+1.)+.05*sin(t*2.3-p.z*1.1+p.x*.5))*smoothstep(3.6,5.,t),2.02+.05*sin((t-1.7)*1.9),cuff);\n  return max((r-wide)*.85,1.7-t); }\nfloat arm(vec3 p){ float b=length(p-ball.xyz)-ball.w; return min(b<-ball.w*.35&&dot(p-bones[20].xyz,bones[21].xyz-bones[20].xyz)<0.?9.:sleeve(p),b>.25?b:hands(p)); }\nvec3 slopeOf(vec3 p){ vec2 e=vec2(.025,-.025);\n  return normalize(e.xyy*arm(p+e.xyy)+e.yyx*arm(p+e.yyx)+e.yxy*arm(p+e.yxy)+e.xxx*arm(p+e.xxx)); }\n\nconst vec3 LAMP=vec3(-.45,.75,.5);\n\n/* A nail on the last joint: x is how much of it is nail, y is its edge */\nvec2 nailOn(vec3 p,vec4 a,vec4 b,vec3 out2){ vec3 along=normalize(b.xyz-a.xyz); out2=normalize(out2-along*dot(out2,along)); vec3 side=cross(along,out2);\n  vec3 q=p-b.xyz; float x=dot(q,side)/(b.w*.6),y=(dot(q,along)-b.w*.16)/(b.w*.74); float k=pow(pow(abs(x),2.6)+pow(abs(y),2.6),1./2.6);\n  float faces=smoothstep(.25,.45,dot(q,out2)/b.w); return vec2(smoothstep(1.,.93,k),smoothstep(1.16,1.02,k)*smoothstep(.86,.98,k))*faces; }\n\nvec3 cloth(vec3 p,vec3 n,vec3 d,vec3 l){\n  vec3 u=normalize(bones[21].xyz-bones[20].xyz); vec3 q=p-bones[20].xyz; float t=dot(q,u);\n  vec3 across=normalize(cross(u,vec3(0.,0.,1.))); float a=atan(dot(q,across),dot(q,cross(u,across)));\n  float cuff=smoothstep(3.6,3.45,t);\n  // Ribs on the cuff, knitted rows above it\n  float ribs=.5+.5*cos(a*34.); float knit=.5+.5*cos(a*46.+sin(t*15.)*1.1); knit=mix(knit,noise(vec2(a*20.,t*9.)),.4);\n  float lit=max(0.,dot(n,l)*.62+.38); lit*=lit;\n  vec3 c=vec3(.016,.058,.044)*mix(.6+.6*knit,.45+.8*ribs,cuff);\n  c*=1.-.6*smoothstep(.3,.0,abs(t-3.55));\n  return c*(lit*2.5+.3)+vec3(.05,.08,.065)*pow(1.-max(0.,dot(n,-d)),3.)*.7; }\n\nvec3 skin(vec3 p,vec3 d){\n  vec3 n=slopeOf(p); vec3 l=normalize(LAMP);\n  float bodyD=hands(p);\n  float cover=sleeve(p);\n  if(cover<bodyD) return cloth(p,n,d,l);\n  vec4 f=four(p); float th=thumb(p);\n  // Pores and fine lines\n  vec2 grain=vec2(p.x+p.z*.7,p.y+p.z*.4);\n  n=normalize(n+(vec3(noise(grain*11.),noise(grain*11.+40.),noise(grain*11.+80.))-.5)*.09);\n  // Folds across the joints\n  float folds=0.,red=0.;\n  for(int i=0;i<5;i++){\n    vec4 a=i==0?bones[1]:i==1?bones[5]:i==2?bones[9]:i==3?bones[13]:bones[18];\n    vec4 b=i==0?bones[2]:i==1?bones[6]:i==2?bones[10]:i==3?bones[14]:bones[19];\n    vec4 z=i==0?bones[0]:i==1?bones[4]:i==2?bones[8]:i==3?bones[12]:bones[17];\n    vec3 u=normalize(b.xyz-z.xyz); vec3 q=p-a.xyz; float t=dot(q,u)/a.w; float close=smoothstep(1.7,1.,length(q)/a.w); if(close<=0.) continue;\n    vec3 away=normalize(vec3(a.x,i==4?3.:0.,a.z)); float back=smoothstep(-.1,.5,dot(q,away)/a.w);\n    float wob=(noise(grain*4.+float(i)*9.)-.5)*.16;\n    float line1=smoothstep(.055,.0,abs(t+wob))+.7*smoothstep(.045,.0,abs(t-.24+wob*1.3))+.7*smoothstep(.045,.0,abs(t+.24+wob*.7));\n    folds+=line1*close*back; red+=smoothstep(1.5,.4,length(q)/a.w)*back; }\n  float lit=dot(n,l); float soft=max(0.,lit*.62+.38); soft*=soft;\n  // Light goes a little way into skin: shadows start out red\n  vec3 light=vec3(soft)+vec3(.2,.045,.02)*smoothstep(-.35,.1,lit)*smoothstep(.6,.1,lit);\n  float tone=cloud(grain*.9),spots=noise(grain*3.1+5.);\n  vec3 c=mix(vec3(.56,.29,.185),vec3(.68,.39,.265),tone);\n  c=mix(c,vec3(.64,.25,.175),.3*spots+.32*min(1.,red));\n  // Tips have more blood in them\n  float tips=min(min(length(p-bones[3].xyz)-bones[3].w,length(p-bones[7].xyz)-bones[7].w),min(length(p-bones[11].xyz)-bones[11].w,length(p-bones[19].xyz)-bones[19].w));\n  c=mix(c,vec3(.7,.27,.2),.38*smoothstep(.55,0.,tips));\n  c*=1.-.3*min(1.,folds);\n  // Dark between the fingers, under the thumb, by the glass and in the cuff\n  float a1=min(min(f.x,f.y),min(f.z,f.w)); vec4 g=f-a1; float next=min(min(max(g.x,g.y),max(g.y,g.z)),max(g.z,g.w));\n  float shade=mix(.34,1.,smoothstep(0.,.34,next+max(0.,a1)*1.6));\n  shade*=mix(.5,1.,smoothstep(.0,.5,abs(th-a1)+max(0.,min(th,a1))*2.));\n  shade*=.5+.5*smoothstep(0.,.75,glass(p));\n  shade*=.45+.55*smoothstep(0.,.55,cover);\n  // The nail of the thumb. Those of the fingers are behind the glass, facing away\n  vec2 nail=nailOn(p,bones[18],bones[19],normalize(vec3(bones[19].x,0.,bones[19].z))+vec3(0.,.75,.1));\n  c=mix(c,vec3(.74,.42,.335),nail.x); c=mix(c,vec3(.5,.2,.15),.5*nail.y);\n  vec3 h=normalize(l-d); float nh=max(0.,dot(n,h));\n  vec3 col=c*(light*1.7+vec3(.15,.12,.12))*shade;\n  col+=vec3(.4,.13,.06)*pow(1.-max(0.,dot(n,-d)),3.)*.3*shade;\n  // Skin shines a little, twice: wide and narrow\n  col+=vec3(1.,.87,.74)*(pow(nh,9.)*.045+pow(nh,42.)*.06)*shade*(.6+.8*spots);\n  return col+vec3(1.,.94,.86)*(pow(nh,70.)*.4+pow(1.-max(0.,dot(n,-d)),4.)*.12)*nail.x;\n}\n\n/** Small round bubbles: how far to the middle of the closest one. */\nfloat bubble(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 o=vec2(float(x),float(y)); vec2 c=o+vec2(hash(i+o),hash(i+o+31.))-f; d=min(d,dot(c,c)); } return sqrt(d); }\nvec3 head(vec3 p,bool top){\n  vec2 q=top?p.xz-vec2(0.,drift):vec2(turnOf(p)*3.8,p.y);\n  float fine=noise(q*17.)*.5+noise(q*34.)*.5, soft=cloud(q*1.3);\n  vec3 c=mix(vec3(.86,.66,.4),vec3(1.,.86,.62),soft*.6+.4);\n  c*=.93+.1*fine;\n  float size=noise(q*1.7+9.);\n  float big=bubble(q*4.5),tiny=bubble(q*15.);\n  float rare=step(.86,hash(floor(q*1.9)));\n  c*=1.-.11*smoothstep(.42,.05,tiny)*(.4+size);\n  c*=1.-.2*smoothstep(.2,.1,big)*smoothstep(.55,.8,size)+.1*smoothstep(.1,.04,big)*rare;\n  return c;\n}\n\nvec3 stout(vec3 p,vec3 n,vec3 d,float h){\n  float edge=pow(1.-abs(dot(n,d)),3.);\n  vec3 c=vec3(.0065,.0028,.002)+vec3(.16,.022,.006)*edge*.55;\n  // Nitrogen settling: pale waves that sink along the glass\n  float a=turnOf(p);\n  float wave=cloud(vec2(a*9.,p.y*.5+world.z*1.3))*.6+noise(vec2(a*34.,p.y*.9+world.z*2.4))*.4;\n  c+=vec3(.11,.055,.024)*mood.z*smoothstep(.3,.85,wave)*(.15+.85*smoothstep(-11.,0.,h));\n  // The line under the head is a little soft, as in a real pint\n  float soft=h+.05*(noise(vec2(a*26.,2.))-.5);\n  return mix(c,vec3(.2,.1,.045),smoothstep(-.2,0.,soft)*.8);\n}\n\n/** Foam left on the glass, in rings and flecks. */\nfloat lace(vec3 p){\n  float h=above(p)-beer.z; if(h<0.||p.y>14.7||p.y<0.) return 0.;\n  float a=turnOf(p);\n  // Torn, grainy patches with holes: nearly whole where the beer stood between two swallows, only flecks in between\n  float w=p.y+(cloud(vec2(a*1.7,2.))-.5)*1.3;\n  float stood=max(smoothstep(.35,.9,noise(vec2(w*1.3+2.,4.))),smoothstep(1.6,0.,h)*.8);\n  float torn=cloud(vec2(a*8.,p.y*2.3)+cloud(vec2(a*4.,p.y)+7.)*.8)*.6+noise(vec2(a*37.,p.y*10.))*.24+noise(vec2(a*83.,p.y*22.)+3.)*.16;\n  float edge=.66-.2*stood;\n  float web=smoothstep(edge,edge+.07,torn)*(.62+.38*smoothstep(edge+.03,edge+.2,torn));\n  // What runs back down, in thin streaks\n  float film=.02+.09*pow(noise(vec2(a*24.,p.y*.35)),3.);\n  float crest=h+.22*(cloud(vec2(a*7.,3.))-.5)+.08*noise(vec2(a*30.,5.));\n  return clamp(clamp(web*.9+film,0.,.9)*mix(1.,.6,smoothstep(1.,8.,h))*smoothstep(14.7,13.4,p.y)+.95*smoothstep(.2,.02,crest),0.,.97)*mood.y;\n}\nvec4 print(vec3 p){\n  float a=atan(p.x,p.z)-spin; vec2 uv=vec2((a*4.+1.2)/8.,(p.y-7.1)/5.);\n  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return vec4(0.);\n  return texture2D(label,uv);\n}\n\n/** The bar top, when the glass stands on it. */\nvec3 wood(vec3 p){\n  vec2 q=vec2(p.x*.16,p.y*1.5+cloud(vec2(p.x*.07,p.y*.4))*3.);\n  vec3 c=mix(vec3(.13,.045,.016),vec3(.3,.12,.045),cloud(q*vec2(1.,2.6)));\n  c*=.45+.65*exp((p.y+1.1)*.28);\n  return c*(1.-.7*exp(-abs(p.y+1.1)*1.5)*smoothstep(4.6,2.,abs(p.x)));\n}\n\n/** Where you look through the rim: x and z there, and y is how far. */\nvec3 onRim(vec3 o,vec3 d){ float t=(15.-o.y)/d.y; return vec3(o.x+d.x*t,t,o.z+d.z*t); }\n/** What you can't swallow runs over the rim at the corners of your mouth. out0 is how far past the rim, in cm. */\nvec3 over(vec3 col,vec3 p,float a,float out0){\n  float s=world.z,at=abs(a)-1.12;\n  float wob=(noise(vec2(out0*1.3-s*7.,a*3.))-.5)*.16+(noise(vec2(out0*3.1-s*11.,a*7.))-.5)*.07;\n  float wide=(.1+.3*spill)*(1.+.12*max(0.,out0))*smoothstep(-.5-1.6*spill,.1,out0);\n  float reach0=.5+7.*spill;\n  float m=(wide-.05-abs(at+wob))*line[2].w; m=min(m,(reach0-out0)*.6);\n  if(m<=-.12) return col;\n  // Thin at its edges, where the light comes through\n  float deep=smoothstep(0.,.45,m);\n  vec3 c=mix(vec3(.3,.115,.03),vec3(.02,.008,.004),deep);\n  // Foam that comes along, torn into streaks\n  float streak=noise(vec2(a*26.,out0*1.4-s*9.))*.6+noise(vec2(a*60.,out0*3.-s*14.))*.4;\n  float foam=smoothstep(.6,.8,streak+.55*(1.-smoothstep(-.9,.5,out0))-.1*deep);\n  c=mix(c,vec3(.72,.56,.36),foam*.62);\n  // Wet: it shines where it bends\n  float bend=noise(vec2(a*14.+wob*8.,out0*2.2-s*8.));\n  c+=vec3(1.,.8,.55)*(smoothstep(.72,.86,bend)*.4*deep+(1.-smoothstep(.05,.16,abs(m-.14)))*.12);\n  return mix(col,c,smoothstep(-.12,.1,m)*mix(.8,.97,deep)); }\n\nvoid main(){\n  vec2 s=gl_FragCoord.xy-size*.5;\n  if(mood.w>0.){ float k=sin(world.z*2.4)*.035*mood.w; s=mat2(cos(k),-sin(k),sin(k),cos(k))*s*(1.-.06*mood.w); }\n  vec3 ro=eye, rd=ahead*lens.x+(right*s.x+up*(s.y-lens.w))*lens.y;\n  vec3 look=rd;\n  bool side=lens.z>0.;\n  if(side){ ro+=right*s.x*lens.z+up*(s.y*lens.z+lens.w); look=ahead*30.+right*s.x*lens.z+up*(s.y*lens.z*.8+3.); }\n  rd=normalize(rd); look=normalize(look);\n\n  float tHand=1e3;\n  float tGlass=1e3;\n  { float b=dot(ro.xz,rd.xz),a=dot(rd.xz,rd.xz)+1e-6,c=dot(ro.xz,ro.xz)-widest; float k=b*b-a*c;\n    if(k>0.){ float t=max(0.,(-b-sqrt(k))/a),end=(-b+sqrt(k))/a;\n      for(int i=0;i<90;i++){ float d=shell(ro+rd*t); if(d<.006||(i==89&&d<.05)){tGlass=t;break;} t+=max(d,.004); if(t>end+.5) break; } } }\n\n  // Through the glass, to the beer\n  vec3 p=ro+rd*tGlass,q=p; float t=tGlass+.03; bool wet=false,opening=p.y>14.97;\n  swell=opening?0.:.13;\n  if(tGlass<999.){ for(int i=0;i<64;i++){ q=ro+rd*t; float d=drink(q); if(d<.008){wet=true;break;}\n    float e=opening?(inside(q.y)-length(q.xz))*.94:-shell(q); if(e<.004&&i>2) break; t+=max(.02,min(d,max(e,.02)+.02)); } q=ro+rd*t; }\n\n  // The hand, in front of the glass or behind it. Nobody sees it behind beer\n  if(hand>.5){\n    // Most of the picture can't touch it: skip that\n    vec3 m=ro-ball.xyz; float b=dot(m,rd),k=b*b-dot(m,m)+(ball.w+.05)*(ball.w+.05);\n    vec3 u=normalize(bones[21].xyz-bones[20].xyz),o=ro-bones[20].xyz; float du=dot(rd,u),ou=dot(o,u);\n    float A=1.-du*du+1e-5,B=dot(o,rd)-ou*du,C=dot(o,o)-ou*ou-9.; float K=B*B-A*C;\n    float from=1e3,to=0.;\n    if(k>0.){ from=-b-sqrt(k); to=-b+sqrt(k); }\n    if(K>0.){ float t0=(-B-sqrt(K))/A,t1=(-B+sqrt(K))/A; from=min(from,t0); to=max(to,t1); }\n    float k0=max(.5,from); to=min(to,wet?tGlass:75.);\n    for(int i=0;i<72;i++){ if(k0>to) break; float d=arm(ro+rd*k0); if(d<.01||(i==71&&d<.12)){tHand=k0;break;} k0+=d*.95; } }\n\n  vec3 back=live(look);\n  if(side&&ro.y+rd.y*20.<-1.1) back=wood(ro);\n  vec3 col;\n  if(tHand<tGlass) col=skin(ro+rd*tHand,rd);\n  else if(tGlass>999.) { col=back;\n    if(tHand<999.) col=skin(ro+rd*tHand,rd); }\n  else {\n    float r=length(p.xz);\n    float bend=(inside(p.y+.05)-inside(p.y-.05))*10.;\n    vec3 n=normalize(vec3(p.x/r,-bend,p.z/r));\n    bool rim=opening&&r>inside(15.)-.03;\n    float facing=opening?1.:abs(dot(n,rd));\n    vec4 ink=vec4(0.); float cling=0.;\n    if(!opening){ ink=print(p); cling=lace(p); }\n\n    if(wet){\n      float h=above(q); bool brim=opening&&t<tGlass+.05; bool top=brim||((h-beer.z)*beer.w>(length(q.xz)-inside(q.y))*.94-.004&&dot(rd,vec3(0.,beer.w,-beer.w*beer.y))<0.);\n      vec3 m=top?normalize(vec3(0.,1.,-beer.y)):normalize(vec3(q.x,0.,q.z));\n      if(!brim) h=top?beer.z:h;\n      if(!top&&h<0.) col=stout(q,m,rd,h);\n      else {\n        float lit=.66+.5*max(0.,dot(m,normalize(LAMP)));\n        float wall=length(q.xz)-inside(q.y);\n        col=head(q,top)*lit;\n        // Round, so it turns away from the light at the sides, and a little darker where the beer starts\n        if(side) col*=(.38+.62*smoothstep(0.,.95,facing))*(.86+.14*smoothstep(0.,.45,h));\n        if(top){\n          // It climbs a little against the glass, and lies in its shadow\n          col*=.8+.2*smoothstep(0.,-1.1,wall); col*=mix(.93,1.06,cloud(q.xz*.8-vec2(0.,drift*.8)));\n          // At your lips it gets thin, and the beer shows through\n          float lip=length(vec2(q.x*.55,q.z-line[2].w)); float thin=smoothstep(1.5,.2,lip+(cloud((q.xz-vec2(0.,drift))*3.)-.5)*1.1)*min(1.,mood.x*2.);\n          col=mix(col,vec3(.27,.13,.055),thin*.6); }\n        else col=mix(col,vec3(.45,.27,.13),smoothstep(.12,0.,h)*.6);\n      }\n    } else {\n      vec3 bent=normalize(rd-(opening?vec3(0.):n*.3*pow(1.-facing,2.)));\n      col=side?(q.y<-.0?mix(wood(ro),vec3(.02,.01,.008),.6):live(normalize(look-n*.35*pow(1.-facing,2.)))):live(bent);\n      if(tHand<999.) col=skin(ro+rd*tHand,rd)*.88;\n      col*=vec3(.9,.93,.92);\n      // The far wall, seen from inside\n      vec3 w=vec3(q.x,0.,q.z)/max(.1,length(q.xz));\n      if(q.y>0.){ float film=lace(q); float f=pow(1.-abs(dot(w,rd)),4.);\n        col=mix(col,col*.72+vec3(.05),f*.7);\n        vec4 behind=print(q); col=mix(col,vec3(.12,.1,.08),behind.a*.75);\n        col=mix(col,vec3(.8,.66,.45)*(.6+.25*max(0.,dot(-w,LAMP))),film);\n        col+=room(reflect(rd,-w))*(.03+.4*f); }\n    }\n\n    if(opening&&!rim){ }\n    else if(rim){ float shine=pow(noise(p.xz*.9+4.),2.); float e=min(1.,abs(r-inside(15.)-.09)/.1); col=col*mix(.75,.4,e)+vec3(.75,.78,.76)*(1.-e)*(.12+shine*.9)+room(reflect(rd,vec3(0.,1.,0.)))*.35; }\n    else {\n      col=mix(col,vec3(.86,.7,.46)*.75,cling);\n      float light=.45+.6*max(0.,dot(n,normalize(LAMP)));\n      col=mix(col,ink.rgb*light,ink.a);\n      float fresnel=.035+.75*pow(1.-facing,4.5);\n      vec3 mirror=room(side?reflect(look,n):reflect(rd,n));\n      col=col*(1.-fresnel*.8)+mirror*fresnel*1.3;\n      // Windows and lamps along the glass\n      float a=atan(n.x,n.z);\n      float strip=smoothstep(.09,.03,abs(a+.95+p.y*.004))*smoothstep(2.,5.,p.y)*smoothstep(14.6,12.5,p.y);\n      float thin=smoothstep(.035,.01,abs(a-1.08))*smoothstep(3.,6.,p.y)*smoothstep(14.,11.,p.y);\n      col+=vec3(1.,.93,.82)*(strip*.2+thin*.16);\n      if(p.y<0.) col=mix(col,vec3(.05,.03,.02)+mirror*.9,.55)+vec3(.25)*smoothstep(.12,.0,abs(p.y+.55))*(1.-facing);\n      col*=1.-.5*smoothstep(.32,.05,facing);\n    }\n  }\n  if(!side){\n    // The rim again, as a line that never gets thinner than a pixel: from far, it would fall apart into dashes\n    float lip=line[2].w+.09; vec3 h0=onRim(ro,rd),h1=onRim(ro,rd+right/lens.x),h2=onRim(ro,rd+up/lens.x);\n    float r0=length(h0.xz); float per=length(vec2(length(h1.xz)-r0,length(h2.xz)-r0))+1e-5;\n    if(h0.y>0.&&h1.y>0.&&h2.y>0.&&r0<20.){\n      float wide=max(.7,.1/per),off=abs(r0-lip)/per; float a0=atan(h0.x,h0.z);\n      float line0=(1.-smoothstep(wide-.5,wide+.6,off))*(1.-smoothstep(1.2,2.6,wide))\n        // Not past the sides, where a coarse picture would smear it\n        *step(abs(h0.x),lip+.1+h0.y/lens.x);\n      col=mix(col,vec3(.3,.29,.27)+vec3(.5,.47,.42)*pow(noise(h0.xz*.9+4.),2.),line0*.8);\n      if(spill>0.) col=over(col,h0,a0,r0-line[2].w);\n    }\n  }\n  // Your own face keeps the light off what's right under it\n  col*=1.-near*.55*smoothstep(-.28,-.56,s.y/size.y);\n  vec2 v=(gl_FragCoord.xy-size*.5)/size; float far=dot(v,v);\n  col*=1.-smoothstep(.12,.62,far)*(.45+.5*mood.w);\n  col*=1.-.55*mood.w*smoothstep(.02,.3,far);\n  col=col*1.25/(1.+col*.32);\n  col=pow(max(col,0.),vec3(1./2.2));\n  gl_FragColor=vec4(col+(hash(gl_FragCoord.xy+world.z)-.5)*.018,1.);\n}";
function w9() {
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
function T9(e) {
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
function E9() {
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
	return t.save(), t.translate(f, p), t.scale(1.08, 1.08), t.fillStyle = t.strokeStyle = "#d9ab4a", T9(t), t.restore(), t.font = `600 ${192 * .2}px Georgia, "Times New Roman", serif`, t.textAlign = "center", t.fillStyle = a, t.fillText("EST. AT THE SHACK", f, i + 65.28), e;
}
var eS = (e, t, n) => e + (t - e) * n;
function tS(e) {
	let t = e.getContext("webgl", {
		antialias: !1,
		alpha: !1,
		powerPreference: "high-performance"
	});
	if (!t || !t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT)?.precision) return;
	let n = t.createProgram(), r = t.getExtension("KHR_parallel_shader_compile");
	for (let [e, r] of [[t.VERTEX_SHADER, S9], [t.FRAGMENT_SHADER, C9]]) {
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
		for (let [t, [r, i]] of [["pub", w9()], ["label", E9()]].entries()) {
			e.activeTexture(e.TEXTURE0 + t), e.bindTexture(e.TEXTURE_2D, e.createTexture()), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !0), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, i);
			for (let [t, n] of [
				[e.TEXTURE_MIN_FILTER, e.LINEAR],
				[e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE],
				[e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE]
			]) e.texParameteri(e.TEXTURE_2D, t, n);
			e.uniform1i(e.getUniformLocation(n, r), t);
		}
	}
	let s = x9(), c = -1e400;
	function l(e, t, r) {
		if (!(t >= c && t - c < 45)) {
			if (c === -1e400) {
				e.activeTexture(e.TEXTURE2), e.bindTexture(e.TEXTURE_2D, e.createTexture());
				for (let [t, n] of [
					[e.TEXTURE_MIN_FILTER, e.LINEAR],
					[e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE],
					[e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE]
				]) e.texParameteri(e.TEXTURE_2D, t, n);
				e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), e.uniform1i(e.getUniformLocation(n, "life"), 2), d("stage", p9.side, p9.low, p9.high - p9.low);
			}
			c = t, s.draw(t / 1e3, r), e.activeTexture(e.TEXTURE2), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, s.el);
		}
	}
	let u = /* @__PURE__ */ new Map(), d = (e, ...r) => {
		u.has(e) || u.set(e, t.getUniformLocation(n, e));
		let i = u.get(e);
		r.length === 1 ? t.uniform1f(i, r[0]) : r.length === 2 ? t.uniform2f(i, r[0], r[1]) : r.length === 3 ? t.uniform3f(i, r[0], r[1], r[2]) : t.uniform4f(i, r[0], r[1], r[2], r[3]);
	}, f = (e, t) => {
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
	}, p, m = 1.7, h = 0, g = 0;
	return {
		check: a,
		draw(r) {
			if (a() !== "ready") return;
			let i = r.shape.lip;
			p !== r.shape && (p = r.shape, t.uniform4fv(t.getUniformLocation(n, "line"), p.numbers), d("widest", (p.widest + .3) ** 2)), l(t, r.calm ? 4e3 : r.time, r.calm ? 0 : r.toast ?? 0);
			let o = r.time - g;
			g = r.time, o > 0 && o < 250 && (h = h * .9 + o * .1) > 24 && m > .45 && (m *= .85, h = 16);
			let s = Math.min(window.devicePixelRatio || 1, m, Math.sqrt(9e5 / (r.width * r.height))), [c, u] = [Math.max(2, Math.round(r.width * s)), Math.max(2, Math.round(r.height * s))];
			(e.width !== c || e.height !== u) && (e.width = c, e.height = u), t.viewport(0, 0, c, u);
			let _ = r.side ? 0 : r.angle * Math.PI / 180, [v, y] = [Math.sin(_), Math.cos(_)], b = r.side ? 0 : Math.tan(Math.min(1.47, _)), x = ([e, t, n]) => [
				e,
				t * y - n * v,
				-t * v - n * y
			], S = Math.min(r.width / 360, r.height / 470) * s;
			if (d("size", c, u), r.side) {
				let e = r.side.size * s;
				d("eye", 0, 0, 30), d("right", 1, 0, 0), d("up", 0, 1, 0), d("ahead", 0, 0, -1), d("lens", 1, 0, 1 / e, 9.3 + (r.side.y * s - u / 2) / e);
			} else {
				let e = r.calm ? 0 : Math.sin(r.time / 900) * eS(.12, .04, r.raise), a = eS(-1.1, -6.3, r.raise) + e, o = eS(12.6, 3.6, r.raise), c = x([
					0,
					-a,
					-o
				]), l = eS(.36, .38 - .08 * Math.min(1, r.angle / 60), r.raise);
				d("eye", c[0], c[1] + 15, c[2] + i), d("right", 1, 0, 0), d("up", ...x([
					0,
					Math.cos(l),
					Math.sin(l)
				])), d("ahead", ...x([
					0,
					-Math.sin(l),
					Math.cos(l)
				]));
				let u = r.height - r.top - r.bottom, p = Math.max(.75, Math.min(1.45, u * s * .88 / (280 * S))), m = (r.height / 2 - r.top - u / 2) * s + (r.top || r.bottom ? 42 * S * p : 0);
				d("lens", 310 * S * eS(p, 1, r.raise), 1, 0, m * (1 - r.raise));
				let h = x([
					13,
					-22,
					4
				]), g = f(r.shape, r.calm ? 1 : r.grip), _ = g[20];
				g.push([
					h[0] + 2,
					h[1] + eS(4, 6, r.raise),
					h[2] + i,
					2.2
				]), t.uniform4fv(t.getUniformLocation(n, "bones"), g.flat());
				let v = g.slice(0, 21), y = [
					0,
					1,
					2
				].map((e) => (Math.min(...v.map((t) => t[e])) + Math.max(...v.map((t) => t[e]))) / 2), b = [
					0,
					1,
					2
				].map((e) => g[21][e] - _[e]), C = Math.hypot(...b), w = [...b.map((e, t) => _[t] + e / C * 2.2), 2];
				d("ball", y[0], y[1], y[2], Math.max(...[...v, w].map((e) => Math.hypot(e[0] - y[0], e[1] - y[1], e[2] - y[2]) + e[3])) + .1);
			}
			d("beer", r.middle, b, r.foam, y), d("mood", r.flow, r.lace, r.stir, r.calm ? 0 : r.dizzy ** 2), d("world", v, y, r.calm ? 5 : r.time / 1e3 % 1e3), d("spin", r.side ? -.42 : -.75), d("hand", +!r.side), d("near", r.side ? 0 : r.raise), d("drift", r.drank * .012), d("spill", r.side ? 0 : r.spill), d("rock", r.side ? r.rock : 0), t.drawArrays(t.TRIANGLES, 0, 3);
		},
		lost: () => t.isContextLost(),
		close: () => t.getExtension("WEBGL_lose_context")?.loseContext()
	};
}
// new-games/split-the-g/SplitTheGPage.vue?vue&type=script&setup=true&lang.ts
var nS = { class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col lg:pb-[env(safe-area-inset-bottom)] overflow-hidden select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] bg-bluey" }, rS = ["aria-label"], iS = {
	key: 0,
	class: "pointer-events-none absolute inset-x-0 bottom-20 mx-auto lg:bottom-3 w-fit rounded-full border-[3px] border-black bg-yellowy px-4 py-1 font-black shadow-cartoon"
}, aS = {
	key: 1,
	class: "pointer-events-none absolute inset-x-0 top-[16%] mx-auto w-fit rounded-2xl border-[3px] border-black bg-greeny px-5 pt-[0.12em] font-tusker-7600 text-4xl leading-[1.25] text-black uppercase shadow-cartoon"
}, oS = {
	key: 0,
	class: "font-tusker-7600 text-6xl tabular-nums"
}, sS = { class: "-mt-[0.2em] pt-[0.32em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.35rem]" }, cS = { class: "text-sm font-bold" }, lS = { class: "flex items-center justify-center gap-1 text-sm font-bold text-black/60 [@media(max-height:600px)]:hidden" }, uS = ["aria-pressed", "onClick"], dS = { class: "w-6 text-center font-tusker-7600 text-lg leading-none" }, fS = { class: "min-w-0 flex-1 truncate" }, pS = {
	key: 0,
	class: "font-black text-emerald-700 tabular-nums"
}, mS = { class: "w-16 text-right tabular-nums" }, hS = {
	key: 0,
	class: "mt-2 flex gap-2"
}, gS = ["value"], _S = ["value"], vS = {
	key: 1,
	class: "mt-1.5 text-sm font-bold tabular-nums"
}, yS = { class: "text-sm font-bold" }, bS = {
	key: 0,
	class: "mt-2 flex items-center justify-center gap-2 text-sm font-black"
}, xS = ["value", "disabled"], SS = ["value"], CS = {
	key: 1,
	class: "mt-1 text-sm font-bold text-black/60"
}, wS = {
	key: 2,
	class: "truncate text-sm font-bold text-black/60"
}, TS = {
	key: 3,
	class: "truncate text-sm font-bold text-black/60"
}, ES = {
	key: 3,
	class: "font-bold"
}, eC = {
	key: 4,
	class: "font-bold"
}, tC = {
	key: 5,
	class: "font-tusker-7600 text-4xl uppercase [paint-order:stroke_fill] max-lg:[-webkit-text-stroke:6px_#000]"
}, nC = {
	key: 7,
	role: "alert",
	class: "rounded-xl bg-white px-3 py-1 font-bold text-red-700"
}, rC = ["disabled"], iC = { class: "pt-[0.12em]" }, aC = "split-the-g-pov", oC = /* @__PURE__ */ eo({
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
		} }, o = /* @__PURE__ */ H("loading"), s = /* @__PURE__ */ H(""), c = /* @__PURE__ */ H(), l = td(() => c.value?.board.find((e) => e.mine)), u = td(() => (c.value?.board.findIndex((e) => e.mine) ?? -1) + 1), d = /* @__PURE__ */ H(""), f = /* @__PURE__ */ H(), p = /* @__PURE__ */ H(), m = /* @__PURE__ */ H(), h = /* @__PURE__ */ H(0), g = /* @__PURE__ */ H(!1), _ = /* @__PURE__ */ H(), v = vm(), y = (e) => v?.data && c.value.board[e].score > 0 ? fm(v.data.pot, e + 1) : 0, b = td(() => Math.max(v?.records[d5.title]?.best ?? 0, g.value ? l.value?.score ?? 0 : 0)), x = /* @__PURE__ */ H(!1), S = /* @__PURE__ */ H(0);
		function C() {
			x.value = !1, localStorage.removeItem(`nullos.games.seen.${aC}`), S.value++;
		}
		let w = td(() => v?.data?.jackpot?.shares.map((e) => `${e.mine ? "You" : e.name} +${e.won}`).join(", ")), T = Em(), E = e_(), ee = r9(E), te = 0, D = 0, O = -1e400, k = 0, A = /* @__PURE__ */ H(""), ne = 0;
		function j(e, t, n) {
			O = performance.now(), k = n, ee.cheer(t), A.value = e, clearTimeout(ne), ne = window.setTimeout(() => A.value = "", Math.min(1600, n));
		}
		let M = 0, re = 0, ie = 0, ae = !1, oe = 0, se = 0, ce = 1, le = 0, N, P = /* @__PURE__ */ function(e) {
			return yr(e, !0);
		}(T5(0)), ue = /* @__PURE__ */ H();
		function de(e) {
			let t = e.target;
			ue.value = Number(t.value), o.value === "ready" && (P.value = T5(ue.value)), t.blur();
		}
		let I = e7(P.value), fe = [], pe = 0, me = 0, L = /* @__PURE__ */ H(!1), he = 0, R = 0, ge = /* @__PURE__ */ new Set(), _e = 0, ve = 0, ye = 0, be = 0, xe = /* @__PURE__ */ H(1), B = 0, V = /* @__PURE__ */ H("you"), Se = 0, Ce = {
			you: "Ahhh…",
			breath: "Out of breath!",
			dry: "It stopped running: one gulp only"
		}, we = 0, Te = /* @__PURE__ */ H(), Ee = /* @__PURE__ */ H(), et = {
			top: 0,
			bottom: 0
		}, tt = td(() => [
			"waiting",
			"drinking",
			"saving"
		].includes(o.value)), nt = td(() => [
			"ready",
			"starting",
			"done",
			"unsaved"
		].includes(o.value)), rt, it = /* @__PURE__ */ H(!1), at = /* @__PURE__ */ H(!1), ot = /* @__PURE__ */ H(), st = /* @__PURE__ */ H(0);
		function ct() {
			rt = ot.value && tS(ot.value), it.value = !!rt;
		}
		let lt = 0, ut = td(() => {
			let e = l.value;
			return e ? e.score >= 99 ? "Split it!" : e.score >= 95 ? "So close!" : e.score >= 80 ? "Not bad" : e.offBy > 0 ? "Too scared" : "Too greedy" : "";
		}), dt = td(() => {
			let e = l.value;
			if (!e) return "";
			let t = Math.abs(e.offBy / 100 * 15 * 10);
			return t < .05 ? "Right through the middle." : `${t.toFixed(1)} mm ${e.offBy > 0 ? "above" : "below"} the middle of the G`;
		}), ft = (e) => `${e}${e === 1 ? "st" : e === 2 ? "nd" : e === 3 ? "rd" : "th"}`;
		function pt(e) {
			let t = c.value && c.value.day !== e.day;
			c.value = e, [
				"loading",
				"ready",
				"saving",
				"done"
			].includes(o.value) && (P.value = T5(o.value === "ready" ? ue.value ?? e.shape : e.shape)), e.redo && (ue.value === void 0 || o.value === "saving") && (ue.value = (e.shape + +!!e.board.some((e) => e.mine)) % w5.length), re = performance.now() + e.resetsAt - e.serverNow, (o.value === "loading" || o.value === "done" && (t || !l.value)) && (l.value ? (be = 62 + l.value.offBy, h.value = l.value.score, g.value = !0, M = 1e400, o.value = "done") : (ht(), g.value = !1, o.value = "ready"));
		}
		async function mt() {
			if (!(ae || document.hidden || ![
				"loading",
				"ready",
				"done"
			].includes(o.value))) {
				ae = !0, ie = performance.now();
				try {
					let e = await r.api.state();
					[
						"loading",
						"ready",
						"done"
					].includes(o.value) && pt(e), o.value !== "ready" && (s.value = "");
				} catch (e) {
					c.value || (s.value = e.message);
				} finally {
					ae = !1;
				}
			}
		}
		function ht() {
			I = e7(P.value), fe = [], be = f5, he = ye = 0, L.value = !1, ge.clear(), xe.value = 1, B = 0, V.value = "you";
		}
		async function gt() {
			if (o.value === "ready" || o.value === "done" && g.value && c.value?.redo) {
				E.unlock(), o.value = "starting", s.value = "";
				try {
					let e = await r.api.start(c.value?.redo ? ue.value : void 0);
					N = {
						id: e.id,
						glass: E5(e.seed, e.shape)
					}, P.value = N.glass.shape, ht(), g.value = !1, o.value = "waiting", j("Sláinte!", .35, 1500);
				} catch (e) {
					s.value = e.message, o.value = "ready";
				}
			}
		}
		let _t = () => Math.max(240, Math.min(340, (p.value?.clientHeight ?? 0) * .75));
		function vt(e) {
			!L.value && ["waiting", "drinking"].includes(o.value) && I.letGo === void 0 && (e && (p.value?.setPointerCapture(e.pointerId), R = e.clientY), L.value = !0, he = 0, o.value === "waiting" && (pe = performance.now()), o.value = "drinking", i("feel", "light"));
		}
		function yt(e) {
			if (!L.value || ge.has("Space")) return;
			let t = _t();
			R = Math.max(R, e.clientY), R = Math.min(R, e.clientY + t), he = (R - e.clientY) / t * p5;
		}
		function bt() {
			L.value && (L.value = !1, I.drank ? (E.tone(500, 240, .1, .1), i("feel", "light")) : (ht(), o.value = "waiting"));
		}
		let xt = [
			"Space",
			"ArrowUp",
			"ArrowDown"
		];
		function St(e) {
			xt.includes(e.code) && ["waiting", "drinking"].includes(o.value) && (e.type !== "keydown" || !e.target.closest?.("button, a, [role=dialog]") || L.value) && (e.preventDefault(), e.type === "keyup" ? (ge.delete(e.code), e.code === "Space" && bt()) : e.repeat || (ge.add(e.code), e.code === "Space" && vt()));
		}
		function Ct(e) {
			for (e - pe > 300 && (pe = e - 300); e - pe >= 20 && !I.over;) {
				pe += 20, ge.has("Space") && (he = Math.max(0, Math.min(p5, he + (Number(ge.has("ArrowUp")) - Number(ge.has("ArrowDown"))) * 8)));
				let e = L.value && fe.length < 1500 ? Math.max(1, Math.min(p5, Math.round(he))) : 0;
				fe.length < 1500 && fe.push(e);
				let t = I.letGo === void 0;
				n7(N.glass, I, e), t && I.letGo !== void 0 && (V.value = r7(I, e > 0));
			}
			be = I.level, xe.value = Math.max(0, 1 - I.breath / h5), I.letGo !== void 0 && L.value && (L.value = !1, i("feel", "error"), E.tone(300, 120, .3, .15)), I.flow > 60 && e > Se && (Se = e + 150, E.tone(330, 130, .09, .07, "triangle"), i("feel", "light")), !I.drank && fe.length > 750 && (ht(), o.value = "waiting"), I.flow > 0 && I.breath > ye * 2e3 * Math.PI / N.glass.rhythm && (ye++, E.tone(210, 95, .13, .2, "sine"), i("feel", "light")), xe.value < .5 && e > se && !I.over && (se = e + 260 + xe.value * 700, E.heartbeat()), I.over && (me = e, E.tone(150, 60, .12, .25, "square", .75), wt());
		}
		async function wt() {
			if (N) {
				o.value = "saving", s.value = "";
				try {
					let e = await r.api.finish(N.id, fe), t = me + 1100 - performance.now();
					if (t > 0 && await new Promise((e) => setTimeout(e, t)), pt(e), !l.value) {
						N = void 0, ht(), o.value = "ready";
						return;
					}
					h.value = oe = 0, g.value = !1, te = performance.now(), o.value = "done";
				} catch (e) {
					s.value = e.message, o.value = "unsaved";
				}
			}
		}
		function Tt() {
			N = void 0, o.value = "loading", s.value = "", mt();
		}
		function Et() {
			let { score: e } = l.value;
			g.value = !0, h.value = e, D = performance.now(), M = 0, e >= 95 ? (m.value?.burst(.5, .5, e >= 99 ? 240 : 120), eh(p.value, e >= 99 ? 14 : 7), E.win(e >= 99), j("", 1, 4200)) : e >= 80 ? (m.value?.burst(.5, .5, 30), E.tone(523, 784, .25, .14), j("", .5, 2200)) : E.lose(), i("feel", e >= 80 ? "success" : "error");
		}
		function en() {
			document.hidden ? bt() : mt();
		}
		function tn(e) {
			if (lt = requestAnimationFrame(tn), c.value && o.value === "done") {
				let t = Math.max(0, Math.ceil((re - e) / 1e3)), n = (e) => String(e).padStart(2, "0");
				d.value = `${n(Math.floor(t / 3600))}:${n(Math.floor(t / 60) % 60)}:${n(t % 60)}`;
			}
			e - ie > (e > re ? 2e3 : 1e4) && mt();
			let t = c.value?.board ?? [];
			if (g.value && M < t.length && e > D + 500 + M * 160 && E.tick(M++ + 2, .08), o.value === "drinking" && N && Ct(e), o.value === "done" && !g.value) {
				let t = Math.min(1, (e - te) / 900);
				h.value = l.value.score * (1 - (1 - t) ** 3), h.value > oe * 8 && E.tick(oe++, .07), t === 1 && Et();
			}
			let n = Math.max(6, ...t.filter((e) => e.score > 0).map((e) => Math.abs(e.offBy))), r = o.value === "done" && g.value && e > D + 400 ? Math.min(2, Math.max(1, 50 / n)) : o.value === "done" && !T ? 2 : 1, i = Math.min(100, e - le);
			le = e, ce += (r - ce) * (1 - Math.exp(-i / 160));
			let a = o.value === "drinking" && !I.over ? I.angle : 0;
			_e += (a - _e) * (1 - Math.exp(-i / (I.over ? 170 : 40))), ve += (Number(o.value === "drinking" && a > 4) - ve) * (1 - Math.exp(-i / 150));
			let s = f.value, u = s?.getContext("2d");
			if (!s || !u) return;
			let p = Math.min(2, window.devicePixelRatio || 1), m = Math.round(s.clientWidth * p), v = Math.round(s.clientHeight * p);
			(s.width !== m || s.height !== v) && (s.width = m, s.height = v);
			let y = !window.matchMedia("(min-width: 64rem)").matches, b = et.bottom ? 1 - Math.exp(-i / 120) : 1;
			et.top += ((y ? Te.value?.offsetHeight ?? 0 : 0) - et.top) * b, et.bottom += ((y ? Ee.value?.offsetHeight ?? 0 : 0) - et.bottom) * b;
			let x = v - et.bottom * p, S = Math.min(m / 360, x / 470);
			u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, m, v), rt?.lost() && (rt = void 0, it.value = !1, ++st.value < 6 && gi(ct));
			let C = o.value === "loading" ? f5 : be;
			we = P.value.surfaceOf(P.value.volumeOf(C), _e, we || 7.5);
			let w = o.value === "drinking" ? I.flow - 60 : 0;
			B += ((w > 0 ? Math.min(1, .3 + w / 120) : 0) - B) * (1 - Math.exp(-i / 70));
			let A = B > .02 ? B : 0, ne = (e - te) / 1e3, j = o.value === "done" && !T && ne < 1.3 ? .13 * Math.exp(-ne * 2.4) * Math.sin(ne * 13) * (1 - ne / 1.3) : 0;
			ee.play(e, o.value === "drinking" ? .4 : 1);
			let ae = Math.min(1, Math.max(0, (e - O) / 260)) * Math.min(1, Math.max(0, (O + k - e) / 500)), se = rt?.check();
			if (se === "failed" && (rt = void 0, it.value = !1), at.value = se === "preparing", rt?.draw({
				shape: P.value,
				width: s.clientWidth,
				height: s.clientHeight,
				top: et.top,
				bottom: et.bottom,
				middle: o.value === "done" ? be / 100 * 15 : we,
				foam: o.value === "done" ? 1.1 : I.foam,
				angle: _e,
				raise: ve,
				grip: ve,
				spill: A,
				rock: j,
				flow: Math.min(1, I.flow / 60),
				drank: I.drank,
				lace: o.value === "done" ? 1 : Math.min(1, I.drank / 50),
				stir: o.value === "done" ? .2 : .5,
				dizzy: o.value === "drinking" ? 1 - xe.value : 0,
				time: e,
				calm: T,
				toast: ae,
				side: o.value === "done" ? {
					size: S / p * 22 * ce,
					y: x / p - (470 - S7) * (S / p)
				} : void 0
			}), rt && o.value !== "done") return;
			if (o.value !== "done") {
				v7(u, {
					shape: P.value,
					width: m,
					height: v,
					level: C,
					middle: we / 15 * 100,
					angle: _e,
					raise: ve,
					flow: Math.min(1, I.flow / 60),
					spill: A,
					dizzy: o.value === "drinking" ? 1 - xe.value : 0,
					time: e,
					calm: T
				});
				return;
			}
			if (u.setTransform(S, 0, 0, S, (m - 360 * S) / 2, x - 470 * S), u.translate(180, S7), u.scale(ce, ce), u.translate(-180, -S7), rt ? g.value && E7(u) : T7(u, {
				shape: P.value,
				level: be,
				stir: Math.exp(-(e - te) / 260),
				reveal: g.value,
				time: e
			}), !g.value) return;
			let ue = t.map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 16 || e.mine);
			u.setTransform(S, 0, 0, S, (m - 360 * S) / 2, x - 470 * S), w7(u, ue.reverse().slice(0, M).map((e) => ({
				name: e.mine ? "You" : e.name,
				level: 62 + e.offBy,
				mine: e.mine,
				place: e.place,
				dim: _.value !== void 0 && _.value !== e.place - 1
			})), ce, Math.max(0, (et.top * p - (x - 470 * S)) / S));
		}
		let nn;
		return go(() => {
			nn = u5("#22120a"), ct(), mt(), lt = requestAnimationFrame(tn), document.addEventListener("visibilitychange", en), document.addEventListener("keydown", St), document.addEventListener("keyup", St);
		}), yo(() => {
			nn?.(), cancelAnimationFrame(lt), document.removeEventListener("visibilitychange", en), document.removeEventListener("keydown", St), document.removeEventListener("keyup", St), clearTimeout(ne), E.close(), rt?.close();
		}), (e, t) => (G(), K("div", nS, [
			q("div", {
				ref_key: "bar",
				ref: Te,
				class: F(["relative z-50 transition-opacity duration-300 lg:col-start-2 lg:row-start-1 lg:bg-white", tt.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [(G(), Tl(Tg, {
				key: S.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: U(E),
				game: {
					...U(d5),
					id: aC
				},
				"how-to": n,
				quiet: o.value !== "ready" && !(o.value === "done" && g.value)
			}, {
				default: ra(() => [rs(e.$slots, "header", {}, () => [t[5] ||= q("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Split the G", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), U(v)?.data ? (G(), Tl(f9, {
				key: 0,
				pot: U(v).data.pot,
				best: b.value,
				place: g.value ? u.value : 0,
				poured: c.value?.poured ?? 0,
				onClub: t[0] ||= (e) => x.value = !0
			}, null, 8, [
				"pot",
				"best",
				"place",
				"poured"
			])) : X("", !0)], 2),
			x.value && U(v) ? (G(), Tl(ig, {
				key: 0,
				club: U(v),
				onClose: t[1] ||= (e) => x.value = !1,
				onHowTo: C
			}, null, 8, ["club"])) : X("", !0),
			J(tg, { keys: "Hold Space, tip with ↑ and ↓, let go to stop" }),
			q("div", {
				ref_key: "stage",
				ref: p,
				class: "touch-none overflow-hidden select-none max-lg:absolute max-lg:inset-0 lg:relative lg:min-h-0 lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] lg:border-black",
				onPointerdown: t[2] ||= am((e) => vt(e), ["prevent"]),
				onPointermove: yt,
				onPointerup: t[3] ||= (e) => bt(),
				onPointercancel: t[4] ||= (e) => bt()
			}, [
				ia((G(), K("canvas", {
					key: st.value,
					ref_key: "realCanvas",
					ref: ot,
					class: "absolute inset-0 block h-full w-full",
					"aria-hidden": "true"
				})), [[sf, it.value]]),
				q("canvas", {
					ref_key: "canvas",
					ref: f,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": o.value === "done" ? "A pint glass with a G on it" : "A pint in your hand, seen through your own eyes"
				}, null, 8, rS),
				o.value === "waiting" ? (G(), K("p", iS, " Hold, and slide up to drink ")) : X("", !0),
				A.value ? ia((G(), K("p", aS, [Y(z(A.value), 1)])), [[U(nh), A.value]]) : X("", !0),
				J(rh, {
					ref_key: "confetti",
					ref: m
				}, null, 512)
			], 544),
			q("div", {
				ref_key: "panel",
				ref: Ee,
				class: F(["relative z-10 flex shrink-0 items-center justify-center px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:h-72 lg:bg-white", [!nt.value && "max-lg:bg-linear-to-t max-lg:from-black/80 max-lg:to-transparent max-lg:pt-10 max-lg:text-white", tt.value && "pointer-events-none max-lg:min-h-24"]])
			}, [q("div", {
				class: F(["w-full max-w-sm", nt.value && "max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-3 max-lg:shadow-cartoon"]),
				"aria-live": "polite"
			}, [
				o.value === "done" && l.value && !g.value ? (G(), K("p", oS, z(h.value.toFixed(2)) + "%", 1)) : o.value === "done" && l.value ? (G(), K(W, { key: 1 }, [
					ia((G(), K("h2", sS, [Y(z(ut.value) + " " + z(l.value.score.toFixed(2)) + "%", 1)])), [[U(nh), ut.value]]),
					q("p", cS, z(dt.value) + z(dt.value.endsWith(".") ? "" : ".") + " " + z(l.value.shirt > 4 ? `${l.value.shirt} ml on your shirt.` : "") + " " + z(u.value === 1 && l.value.score ? "You're in the lead!" : `${ft(u.value)} of ${c.value.board.length} so far.`) + " " + z(y(u.value - 1) ? `Worth ${y(u.value - 1)} coins if it holds.` : ""), 1),
					q("p", lS, [J(s9, {
						name: "trophy",
						class: "size-4"
					}), Y("Best ever: " + z(b.value.toFixed(2)) + "%" + z(b.value && l.value.score >= b.value ? " (new!)" : ""), 1)]),
					q("ol", { class: F(["mt-2 [@media(max-height:600px)]:hidden touch-pan-y overflow-y-auto overscroll-contain rounded-xl border-[3px] border-black text-left", c.value.redo ? "max-h-14 [@media(min-height:700px)]:max-h-29" : "max-h-28 [@media(min-height:700px)]:max-h-39"]) }, [(G(!0), K(W, null, ns(c.value.board, (e, t) => ia((G(), K("li", {
						key: t,
						class: "border-t border-black/10 first:border-t-0"
					}, [q("button", {
						type: "button",
						class: F(["flex min-h-9 w-full items-center gap-2 px-3 text-left text-sm font-bold", e.mine ? "bg-yellowy" : _.value === t && "bg-black/10"]),
						"aria-pressed": _.value === t,
						onClick: (e) => _.value = _.value === t ? void 0 : t
					}, [
						q("span", dS, z([
							"🥇",
							"🥈",
							"🥉"
						][t] ?? t + 1), 1),
						q("span", fS, z(e.mine ? "You" : e.name), 1),
						y(t) ? (G(), K("span", pS, "+" + z(y(t)), 1)) : X("", !0),
						q("span", mS, z(e.score.toFixed(2)) + "%", 1)
					], 10, uS)])), [[a, e.mine]])), 128))], 2),
					c.value.redo ? (G(), K("div", hS, [q("select", {
						value: ue.value,
						"aria-label": "Glass, for testing",
						class: "min-h-11 w-32 max-[359px]:w-24 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-2 text-base font-black",
						onChange: de
					}, [(G(!0), K(W, null, ns(U(w5), (e, t) => (G(), K("option", {
						key: e.name,
						value: t
					}, z(e.name), 9, _S))), 128))], 40, gS), q("button", {
						type: "button",
						class: "flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl border-[3px] border-black bg-greeny font-black whitespace-nowrap shadow-cartoon max-[359px]:text-sm active:translate-y-0.5",
						"data-key": "Space",
						onClick: gt
					}, [J(s9, {
						name: "again",
						class: "size-5"
					}), t[6] ||= Y("Drink another ", -1)])])) : (G(), K("p", vS, "Next pint in " + z(d.value), 1))
				], 64)) : o.value === "ready" || o.value === "starting" ? (G(), K(W, { key: 2 }, [
					t[8] ||= q("h2", { class: "pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] uppercase" }, "Split the G", -1),
					q("p", yS, z(c.value?.redo ? "" : `Today's glass: ${P.value.name}. `) + "Get the black line across the middle of the G, in one go. " + z(U(v)?.data ? "The 3 closest share the jackpot at midnight." : "A last mouthful goes down after you stop."), 1),
					c.value?.redo ? (G(), K("label", bS, [t[7] ||= Y(" Glass (testing) ", -1), q("select", {
						value: ue.value,
						disabled: o.value === "starting",
						class: "min-h-11 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-3 text-base font-black text-black",
						onChange: de
					}, [(G(!0), K(W, null, ns(U(w5), (e, t) => (G(), K("option", {
						key: e.name,
						value: t
					}, z(e.name), 9, SS))), 128))], 40, xS)])) : (G(), K("p", CS, z(c.value?.poured ? `${c.value.poured} drank theirs today. Drink yours to see where they landed.` : "Be the first to drink today."), 1)),
					w.value && !c.value?.redo ? (G(), K("p", wS, "Last time: " + z(w.value), 1)) : c.value?.champion && !c.value.redo ? (G(), K("p", TS, " Yesterday's winner: " + z(c.value.champion.name) + ", " + z(c.value.champion.score.toFixed(2)) + "% ", 1)) : X("", !0)
				], 64)) : o.value === "loading" && !s.value ? (G(), K("p", ES, "Loading…")) : o.value === "waiting" ? (G(), K("p", eC, "Your glass: " + z(P.value.name) + ". Ready when you are.", 1)) : o.value === "drinking" && (L.value || V.value === "you") ? (G(), K("p", tC, z(xe.value < .3 ? "Out of air…" : "Let go to stop"), 1)) : o.value === "drinking" || o.value === "saving" ? (G(), K("p", {
					key: 6,
					class: F(V.value === "you" ? "font-bold" : "font-tusker-7600 text-3xl uppercase")
				}, z(Ce[V.value]), 3)) : X("", !0),
				s.value ? (G(), K("p", nC, z(s.value), 1)) : X("", !0),
				o.value === "ready" || o.value === "starting" ? (G(), K("button", {
					key: 8,
					type: "button",
					class: "mt-3 h-16 w-full rounded-2xl border-[3px] border-black flex items-center justify-center gap-2 bg-greeny font-tusker-7600 text-2xl whitespace-nowrap text-black max-[359px]:text-xl shadow-cartoon active:translate-y-0.5 disabled:opacity-60",
					disabled: o.value === "starting" || at.value,
					"data-key": "Space",
					onClick: gt
				}, [J(s9, {
					name: "play",
					class: "size-6"
				}), q("span", iC, z(at.value ? "Pouring…" : "Grab today's pint"), 1)], 8, rC)) : o.value === "unsaved" ? (G(), K("button", {
					key: 9,
					type: "button",
					class: "mt-3 w-full rounded-2xl border-[3px] border-black bg-yellowy px-4 py-2.5 text-lg font-black shadow-cartoon active:translate-y-0.5",
					onClick: wt
				}, " Send my gulp again ")) : X("", !0),
				o.value === "unsaved" ? (G(), K("button", {
					key: 10,
					type: "button",
					class: "mt-1 min-h-11 w-full font-black",
					onClick: Tt
				}, "Start over")) : X("", !0)
			], 2)], 2)
		]));
	}
}), sC = { class: "flex items-center gap-2 px-2 pt-[max(0.25rem,env(safe-area-inset-top))] pb-1.5" }, cC = { class: "min-w-0 flex-1 truncate pt-[0.12em] text-center font-tusker-7600 text-xl leading-[1.15] uppercase sm:text-2xl" }, lC = /* @__PURE__ */ eo({
	__name: "GameBar",
	props: { title: {} },
	emits: ["quit"],
	setup(e) {
		return (t, n) => (G(), K("header", sC, [
			q("a", {
				href: "/games",
				"aria-label": "Quit, back to the games",
				class: "flex min-h-11 shrink-0 items-center gap-1.5 rounded-[0.875rem] border-[3px] border-black bg-white px-3 font-tusker-7600 text-lg whitespace-nowrap uppercase shadow-[2px_2px_0_0_#000] active:translate-y-0.5",
				onClick: n[0] ||= am((e) => t.$emit("quit"), ["exact", "prevent"])
			}, [...n[1] ||= [q("svg", {
				viewBox: "0 0 24 24",
				class: "size-5",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "3",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [q("path", { d: "m12 19-7-7 7-7M19 12H5" })], -1), q("span", { class: "pt-[0.12em] leading-[1.15]" }, "Quit", -1)]]),
			q("h1", cC, z(e.title), 1),
			n[2] ||= q("span", { class: "w-11 shrink-0" }, null, -1)
		]));
	}
}), uC = {
	key: 1,
	class: "flex h-svh flex-col"
}, dC = {
	key: 0,
	class: "m-auto w-full max-w-sm p-4 text-center"
}, fC = {
	role: "alert",
	class: "rounded-2xl border-[3px] border-black bg-bluey p-5 shadow-cartoon"
}, pC = { class: "font-tusker-7600 text-3xl uppercase" }, mC = { class: "mt-1 font-bold" }, hC = /* @__PURE__ */ eo({
	__name: "GameRoot",
	props: {
		page: { type: [Object, Function] },
		pageProps: {},
		title: {},
		check: { type: Function }
	},
	emits: ["quit"],
	setup(e) {
		let t = e, n = /* @__PURE__ */ H("checking"), r = /* @__PURE__ */ H("");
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
			return n.value === "ready" ? (G(), Tl((o = e.page, g(o) ? es(To, o, !1) || o : o || Eo), de(su({ key: 0 }, e.pageProps)), {
				header: ra(() => [J(lC, {
					title: e.title,
					onQuit: a[0] ||= (e) => t.$emit("quit")
				}, null, 8, ["title"])]),
				_: 1
			}, 16)) : (G(), K("div", uC, [J(lC, {
				title: e.title,
				onQuit: a[1] ||= (e) => t.$emit("quit")
			}, null, 8, ["title"]), n.value === "failed" ? (G(), K("div", dC, [q("div", fC, [
				q("h2", pC, z(e.title) + " can't start", 1),
				q("p", mC, z(r.value), 1),
				q("button", {
					type: "button",
					class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
					onClick: i
				}, " Try again ")
			])])) : X("", !0)]));
		};
	}
}), gC = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:\"\";--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%}}}@layer theme{:root,:host{--color-red-700:oklch(50.5% .213 27.518);--color-emerald-700:oklch(50.8% .118 165.612);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--text-6xl:3.75rem;--text-6xl--line-height:1;--text-7xl:4.5rem;--text-7xl--line-height:1;--text-8xl:6rem;--text-8xl--line-height:1;--font-weight-normal:400;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--radius-sm:.25rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--radius-3xl:1.5rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--color-yellowy:#ffe927;--color-bluey:#70acfe;--color-greeny:#5fd0b4;--color-pinky:#ff9cdd;--color-orangey:#ffa24b;--color-purpley:#c891f3;--color-reddy:#ff6161;--color-gold:#ffc233;--font-tusker-7600:tusker-7600, Impact, sans-serif}}@layer base,components;@layer utilities{.\\[container-type\\:inline-size\\]{container-type:inline-size}.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-x-2{inset-inline:calc(var(--spacing) * 2)}.inset-x-3{inset-inline:calc(var(--spacing) * 3)}.top-0{top:0}.top-1\\/2{top:50%}.top-1\\/3{top:33.3333%}.top-2{top:calc(var(--spacing) * 2)}.top-6{top:calc(var(--spacing) * 6)}.top-20{top:calc(var(--spacing) * 20)}.top-\\[16\\%\\]{top:16%}.top-\\[38\\%\\]{top:38%}.top-\\[42\\%\\]{top:42%}.top-\\[47\\%\\]{top:47%}.top-\\[52\\.4\\%\\]{top:52.4%}.top-\\[calc\\(100\\%-3px\\)\\]{top:calc(100% - 3px)}.top-full{top:100%}.right-2{right:calc(var(--spacing) * 2)}.right-3{right:calc(var(--spacing) * 3)}.-bottom-\\[6\\%\\]{bottom:-6%}.-bottom-\\[12\\%\\]{bottom:-12%}.bottom-0{bottom:0}.bottom-2{bottom:calc(var(--spacing) * 2)}.bottom-3{bottom:calc(var(--spacing) * 3)}.bottom-10{bottom:calc(var(--spacing) * 10)}.bottom-20{bottom:calc(var(--spacing) * 20)}.bottom-\\[8\\%\\]{bottom:8%}.bottom-\\[36\\%\\]{bottom:36%}.bottom-full{bottom:100%}.-left-\\[7\\%\\]{left:-7%}.-left-\\[14\\%\\]{left:-14%}.left-0{left:0}.left-2{left:calc(var(--spacing) * 2)}.left-3{left:calc(var(--spacing) * 3)}.left-4{left:calc(var(--spacing) * 4)}.left-\\[34\\.7\\%\\]{left:34.7%}.left-\\[56\\%\\]{left:56%}.left-\\[62\\%\\]{left:62%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.col-start-2{grid-column-start:2}.row-start-3{grid-row-start:3}.m-auto{margin:auto}.-mx-2{margin-inline:calc(var(--spacing) * -2)}.mx-2{margin-inline:calc(var(--spacing) * 2)}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-4{margin-inline:calc(var(--spacing) * 4)}.mx-auto{margin-inline:auto}.-mt-\\[0\\.1em\\]{margin-top:-.1em}.-mt-\\[0\\.2em\\]{margin-top:-.2em}.-mt-\\[0\\.15em\\]{margin-top:-.15em}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-auto{margin-top:auto}.-mb-1{margin-bottom:calc(var(--spacing) * -1)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-14{margin-bottom:calc(var(--spacing) * 14)}.-ml-1{margin-left:calc(var(--spacing) * -1)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.table{display:table}.aspect-\\[10\\/9\\]{aspect-ratio:10/9}.aspect-square{aspect-ratio:1}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.size-14{width:calc(var(--spacing) * 14);height:calc(var(--spacing) * 14)}.size-\\[0\\.83em\\]{width:.83em;height:.83em}.h-2{height:calc(var(--spacing) * 2)}.h-3{height:calc(var(--spacing) * 3)}.h-5{height:calc(var(--spacing) * 5)}.h-9{height:calc(var(--spacing) * 9)}.h-11{height:calc(var(--spacing) * 11)}.h-13{height:calc(var(--spacing) * 13)}.h-14{height:calc(var(--spacing) * 14)}.h-16{height:calc(var(--spacing) * 16)}.h-18{height:calc(var(--spacing) * 18)}.h-20{height:calc(var(--spacing) * 20)}.h-28{height:calc(var(--spacing) * 28)}.h-46{height:calc(var(--spacing) * 46)}.h-52{height:calc(var(--spacing) * 52)}.h-56{height:calc(var(--spacing) * 56)}.h-60{height:calc(var(--spacing) * 60)}.h-\\[1\\.9rem\\]{height:1.9rem}.h-\\[88\\%\\]{height:88%}.h-\\[88svh\\]{height:88svh}.h-\\[118\\%\\]{height:118%}.h-\\[min\\(78\\%\\,19rem\\)\\]{height:min(78%,19rem)}.h-full{height:100%}.h-svh{height:100svh}.max-h-14{max-height:calc(var(--spacing) * 14)}.max-h-28{max-height:calc(var(--spacing) * 28)}.max-h-\\[88svh\\]{max-height:88svh}.max-h-full{max-height:100%}.min-h-0{min-height:0}.min-h-9{min-height:calc(var(--spacing) * 9)}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-12{min-height:calc(var(--spacing) * 12)}.min-h-13{min-height:calc(var(--spacing) * 13)}.min-h-14{min-height:calc(var(--spacing) * 14)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-11{width:calc(var(--spacing) * 11)}.w-14{width:calc(var(--spacing) * 14)}.w-16{width:calc(var(--spacing) * 16)}.w-18{width:calc(var(--spacing) * 18)}.w-20{width:calc(var(--spacing) * 20)}.w-32{width:calc(var(--spacing) * 32)}.w-\\[22\\%\\]{width:22%}.w-\\[24\\%\\]{width:24%}.w-\\[46\\%\\]{width:46%}.w-auto{width:auto}.w-fit{width:fit-content}.w-full{width:100%}.max-w-60{max-width:calc(var(--spacing) * 60)}.max-w-\\[25rem\\]{max-width:25rem}.max-w-\\[85\\%\\]{max-width:85%}.max-w-\\[92\\%\\]{max-width:92%}.max-w-\\[94\\%\\]{max-width:94%}.max-w-md{max-width:var(--container-md)}.max-w-none{max-width:none}.max-w-sm{max-width:var(--container-sm)}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-14{min-width:calc(var(--spacing) * 14)}.min-w-40{min-width:calc(var(--spacing) * 40)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.basis-full{flex-basis:100%}.table-fixed{table-layout:fixed}.origin-\\[10\\%_60\\%\\]{transform-origin:10% 60%}.origin-\\[15\\%_110\\%\\]{transform-origin:15% 110%}.origin-\\[50\\%_40\\%\\]{transform-origin:50% 40%}.origin-bottom{transform-origin:bottom}.origin-left{transform-origin:0}.origin-top{transform-origin:top}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-3{--tw-translate-y:calc(var(--spacing) * -3);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-50{--tw-scale-x:50%;--tw-scale-y:50%;--tw-scale-z:50%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-pointer{cursor:pointer}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.\\[appearance\\:textfield\\]{appearance:textfield}.auto-cols-fr{grid-auto-columns:minmax(0,1fr)}.grid-flow-col{grid-auto-flow:column}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}:where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.divide-y-2>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(2px * var(--tw-divide-y-reverse));border-bottom-width:calc(2px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-black\\/10>:not(:last-child)){border-color:#0000001a}@supports (color:color-mix(in lab, red, red)){:where(.divide-black\\/10>:not(:last-child)){border-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\\[0\\.875rem\\]{border-radius:.875rem}.rounded-\\[1\\.4rem\\]{border-radius:1.4rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-3xl{border-top-left-radius:var(--radius-3xl);border-top-right-radius:var(--radius-3xl)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.border-x-4{border-inline-style:var(--tw-border-style);border-inline-width:4px}.border-y-\\[3px\\]{border-block-style:var(--tw-border-style);border-block-width:3px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-t-\\[3px\\]{border-top-style:var(--tw-border-style);border-top-width:3px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.border-\\[\\#8a4f2a\\]\\/25{border-color:oklab(48.9462% .0593914 .0733466/.25)}.border-black{border-color:var(--color-black)}.border-black\\/10{border-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.border-black\\/10{border-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.bg-\\[\\#0d1b46\\]{background-color:#0d1b46}.bg-\\[\\#1f2560\\]{background-color:#1f2560}.bg-\\[\\#2f7d5b\\]{background-color:#2f7d5b}.bg-\\[\\#8a4f2a\\]{background-color:#8a4f2a}.bg-\\[\\#160a3d\\]{background-color:#160a3d}.bg-\\[\\#12082f\\]{background-color:#12082f}.bg-\\[\\#fff1cf\\]{background-color:#fff1cf}.bg-black{background-color:var(--color-black)}.bg-black\\/5{background-color:#0000000d}@supports (color:color-mix(in lab, red, red)){.bg-black\\/5{background-color:color-mix(in oklab, var(--color-black) 5%, transparent)}}.bg-black\\/10{background-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.bg-black\\/10{background-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab, red, red)){.bg-black\\/40{background-color:color-mix(in oklab, var(--color-black) 40%, transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-bluey{background-color:var(--color-bluey)}.bg-gold{background-color:var(--color-gold)}.bg-greeny{background-color:var(--color-greeny)}.bg-orangey{background-color:var(--color-orangey)}.bg-pinky{background-color:var(--color-pinky)}.bg-purpley{background-color:var(--color-purpley)}.bg-reddy{background-color:var(--color-reddy)}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/20{background-color:#fff3}@supports (color:color-mix(in lab, red, red)){.bg-white\\/20{background-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.bg-white\\/25{background-color:#ffffff40}@supports (color:color-mix(in lab, red, red)){.bg-white\\/25{background-color:color-mix(in oklab, var(--color-white) 25%, transparent)}}.bg-yellowy{background-color:var(--color-yellowy)}.bg-\\[repeating-conic-gradient\\(\\#ffe927_0_12deg\\,\\#ff9c2e_12deg_24deg\\)\\]{background-image:repeating-conic-gradient(#ffe927 0 12deg,#ff9c2e 12deg 24deg)}.\\[mask-image\\:radial-gradient\\(\\#000_25\\%\\,transparent_68\\%\\)\\]{-webkit-mask-image:radial-gradient(#000 25%,#0000 68%);mask-image:radial-gradient(#000 25%,#0000 68%)}.object-contain{object-fit:contain}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.pt-1{padding-top:var(--spacing)}.pt-1\\.5{padding-top:calc(var(--spacing) * 1.5)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-2\\.5{padding-top:calc(var(--spacing) * 2.5)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-\\[0\\.3em\\]{padding-top:.3em}.pt-\\[0\\.12em\\]{padding-top:.12em}.pt-\\[0\\.25em\\]{padding-top:.25em}.pt-\\[0\\.32em\\]{padding-top:.32em}.pt-\\[max\\(0\\.25rem\\,env\\(safe-area-inset-top\\)\\)\\]{padding-top:max(.25rem, env(safe-area-inset-top))}.pr-3{padding-right:calc(var(--spacing) * 3)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-\\[calc\\(1rem\\+env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:calc(1rem + env(safe-area-inset-bottom))}.pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.pb-\\[max\\(0\\.75rem\\,env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:max(.75rem, env(safe-area-inset-bottom))}.pl-1{padding-left:var(--spacing)}.pl-3{padding-left:calc(var(--spacing) * 3)}.pl-4{padding-left:calc(var(--spacing) * 4)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-tusker-7600{font-family:var(--font-tusker-7600)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[1\\.7rem\\]{font-size:1.7rem}.text-\\[2\\.6rem\\]{font-size:2.6rem}.text-\\[2rem\\]{font-size:2rem}.text-\\[7rem\\]{font-size:7rem}.text-\\[9rem\\]{font-size:9rem}.text-\\[11px\\]{font-size:11px}.text-\\[clamp\\(2rem\\,11vw\\,3rem\\)\\]{font-size:clamp(2rem,11vw,3rem)}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.leading-\\[1\\.1\\]{--tw-leading:1.1;line-height:1.1}.leading-\\[1\\.05\\]{--tw-leading:1.05;line-height:1.05}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.leading-\\[1\\.15\\]{--tw-leading:1.15;line-height:1.15}.leading-\\[1\\.25\\]{--tw-leading:1.25;line-height:1.25}.leading-\\[1\\.45\\]{--tw-leading:1.45;line-height:1.45}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.whitespace-nowrap{white-space:nowrap}.text-\\[\\#e01e37\\]{color:#e01e37}.text-black{color:var(--color-black)}.text-black\\/60{color:#0009}@supports (color:color-mix(in lab, red, red)){.text-black\\/60{color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.text-emerald-700{color:var(--color-emerald-700)}.text-red-700{color:var(--color-red-700)}.text-white{color:var(--color-white)}.text-white\\/80{color:#fffc}@supports (color:color-mix(in lab, red, red)){.text-white\\/80{color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.text-yellowy{color:var(--color-yellowy)}.uppercase{text-transform:uppercase}.ordinal{--tw-ordinal:ordinal;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline{text-decoration-line:underline}.opacity-0{opacity:0}.opacity-25{opacity:.25}.opacity-30{opacity:.3}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[2px_2px_0_0_\\#000\\]{--tw-shadow:2px 2px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-\\[\\#8a4f2a\\]{--tw-ring-color:#8a4f2a}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.brightness-0{--tw-brightness:brightness(0%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[top\\]{transition-property:top;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.will-change-transform{will-change:transform}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.select-text{-webkit-user-select:text;user-select:text}.\\[-webkit-tap-highlight-color\\:transparent\\]{-webkit-tap-highlight-color:transparent}.\\[-webkit-text-stroke\\:5px_\\#000\\]{-webkit-text-stroke:5px #000}.\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}.\\[-webkit-text-stroke\\:9px_\\#000\\]{-webkit-text-stroke:9px #000}.\\[-webkit-text-stroke\\:10px_\\#000\\]{-webkit-text-stroke:10px #000}.\\[-webkit-text-stroke\\:12px_\\#000\\]{-webkit-text-stroke:12px #000}.\\[-webkit-touch-callout\\:none\\]{-webkit-touch-callout:none}.\\[paint-order\\:stroke_fill\\]{paint-order:stroke fill}.ring-inset{--tw-ring-inset:inset}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:-inset-2:after{content:var(--tw-content);inset:calc(var(--spacing) * -2)}.after\\:inset-x-0:after{content:var(--tw-content);inset-inline:0}.after\\:-inset-y-2:after{content:var(--tw-content);inset-block:calc(var(--spacing) * -2)}.first\\:rounded-t-xl:first-child{border-top-left-radius:var(--radius-xl);border-top-right-radius:var(--radius-xl)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.last\\:rounded-b-xl:last-child{border-bottom-right-radius:var(--radius-xl);border-bottom-left-radius:var(--radius-xl)}.active\\:translate-y-0\\.5:active{--tw-translate-y:calc(var(--spacing) * .5);translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-90:active{--tw-scale-x:90%;--tw-scale-y:90%;--tw-scale-z:90%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}@media not all and (width>=359px){.max-\\[359px\\]\\:h-6{height:calc(var(--spacing) * 6)}.max-\\[359px\\]\\:w-24{width:calc(var(--spacing) * 24)}.max-\\[359px\\]\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.max-\\[359px\\]\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.max-\\[359px\\]\\:text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.max-\\[359px\\]\\:text-\\[0\\.68rem\\]{font-size:.68rem}.max-\\[359px\\]\\:text-\\[1\\.7rem\\]{font-size:1.7rem}.max-\\[359px\\]\\:text-\\[1\\.35rem\\]{font-size:1.35rem}}@media not all and (width>=64rem){.max-lg\\:pointer-events-none{pointer-events:none}.max-lg\\:absolute{position:absolute}.max-lg\\:inset-0{inset:0}.max-lg\\:inset-x-3{inset-inline:calc(var(--spacing) * 3)}.max-lg\\:bottom-full{bottom:100%}.max-lg\\:mt-auto{margin-top:auto}.max-lg\\:hidden{display:none}.max-lg\\:min-h-24{min-height:calc(var(--spacing) * 24)}.max-lg\\:rounded-\\[20px\\]{border-radius:20px}.max-lg\\:border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.max-lg\\:border-black{border-color:var(--color-black)}.max-lg\\:border-transparent{border-color:#0000}.max-lg\\:bg-white{background-color:var(--color-white)}.max-lg\\:bg-linear-to-t{--tw-gradient-position:to top}@supports (background-image:linear-gradient(in lab, red, red)){.max-lg\\:bg-linear-to-t{--tw-gradient-position:to top in oklab}}.max-lg\\:bg-linear-to-t{background-image:linear-gradient(var(--tw-gradient-stops))}.max-lg\\:from-black\\/80{--tw-gradient-from:#000c}@supports (color:color-mix(in lab, red, red)){.max-lg\\:from-black\\/80{--tw-gradient-from:color-mix(in oklab, var(--color-black) 80%, transparent)}}.max-lg\\:from-black\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.max-lg\\:to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.max-lg\\:p-2\\.5{padding:calc(var(--spacing) * 2.5)}.max-lg\\:p-3{padding:calc(var(--spacing) * 3)}.max-lg\\:pt-10{padding-top:calc(var(--spacing) * 10)}.max-lg\\:text-white{color:var(--color-white)}.max-lg\\:opacity-0{opacity:0}.max-lg\\:shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.max-lg\\:\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}}@media (width>=40rem){.sm\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}}@media (width>=64rem){.lg\\:relative{position:relative}.lg\\:static{position:static}.lg\\:bottom-3{bottom:calc(var(--spacing) * 3)}.lg\\:bottom-10{bottom:calc(var(--spacing) * 10)}.lg\\:col-start-1{grid-column-start:1}.lg\\:col-start-2{grid-column-start:2}.lg\\:row-span-full{grid-row:1/-1}.lg\\:row-start-1{grid-row-start:1}.lg\\:row-start-2{grid-row-start:2}.lg\\:row-start-4{grid-row-start:4}.lg\\:mx-auto{margin-inline:auto}.lg\\:mt-8{margin-top:calc(var(--spacing) * 8)}.lg\\:mt-10{margin-top:calc(var(--spacing) * 10)}.lg\\:mb-2{margin-bottom:calc(var(--spacing) * 2)}.lg\\:block{display:block}.lg\\:grid{display:grid}.lg\\:hidden{display:none}.lg\\:h-52{height:calc(var(--spacing) * 52)}.lg\\:h-72{height:calc(var(--spacing) * 72)}.lg\\:h-\\[80svh\\]{height:80svh}.lg\\:min-h-0{min-height:0}.lg\\:grid-cols-\\[minmax\\(0\\,1fr\\)_26rem\\]{grid-template-columns:minmax(0,1fr) 26rem}.lg\\:grid-rows-\\[auto_auto_minmax\\(0\\,1fr\\)_auto\\]{grid-template-rows:auto auto minmax(0,1fr) auto}.lg\\:flex-row{flex-direction:row}.lg\\:items-center{align-items:center}.lg\\:justify-center{justify-content:center}.lg\\:rounded-b-3xl{border-bottom-right-radius:var(--radius-3xl);border-bottom-left-radius:var(--radius-3xl)}.lg\\:border-y-0{border-block-style:var(--tw-border-style);border-block-width:0}.lg\\:border-t-0{border-top-style:var(--tw-border-style);border-top-width:0}.lg\\:border-r-\\[3px\\]{border-right-style:var(--tw-border-style);border-right-width:3px}.lg\\:border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.lg\\:border-black{border-color:var(--color-black)}.lg\\:bg-white{background-color:var(--color-white)}.lg\\:px-4{padding-inline:calc(var(--spacing) * 4)}.lg\\:pb-2{padding-bottom:calc(var(--spacing) * 2)}.lg\\:pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.lg\\:text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.lg\\:text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.lg\\:text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.lg\\:text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}}.\\[\\&_button\\]\\:cursor-pointer button{cursor:pointer}@media not all and (width>=64rem){.max-lg\\:\\[\\&_h1\\]\\:text-white h1{color:var(--color-white)}}.\\[\\&\\>\\*\\]\\:pointer-events-auto>*{pointer-events:auto}.\\[\\&\\>\\.h-11\\]\\:hidden>.h-11{display:none}@media (height<=600px){.\\[\\@media\\(max-height\\:600px\\)\\]\\:hidden{display:none}}@media not all and (width>=64rem){@media (height<=600px){.max-lg\\:\\[\\@media\\(max-height\\:600px\\)\\]\\:hidden{display:none}}@media (height<=640px){.max-lg\\:\\[\\@media\\(max-height\\:640px\\)\\]\\:mt-4{margin-top:calc(var(--spacing) * 4)}.max-lg\\:\\[\\@media\\(max-height\\:640px\\)\\]\\:text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}}@media (height<=760px){.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:flex{display:flex}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:items-center{align-items:center}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:justify-center{justify-content:center}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:gap-2{gap:calc(var(--spacing) * 2)}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}}@media (height<=860px){.max-lg\\:\\[\\@media\\(max-height\\:860px\\)\\]\\:hidden{display:none}}}@media (height>=700px){.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-39{height:calc(var(--spacing) * 39)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-72{height:calc(var(--spacing) * 72)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:max-h-29{max-height:calc(var(--spacing) * 29)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:max-h-39{max-height:calc(var(--spacing) * 39)}}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-pan-x{syntax:\"*\";inherits:false}@property --tw-pan-y{syntax:\"*\";inherits:false}@property --tw-pinch-zoom{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-content{syntax:\"*\";inherits:false;initial-value:\"\"}@property --tw-gradient-position{syntax:\"*\";inherits:false}@property --tw-gradient-from{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:\"*\";inherits:false}@property --tw-gradient-via-stops{syntax:\"*\";inherits:false}@property --tw-gradient-from-position{syntax:\"<length-percentage>\";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:\"<length-percentage>\";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:\"<length-percentage>\";inherits:false;initial-value:100%}", _C = {
	"split-the-g": oC,
	"nullo-crash": r8,
	"blow-the-shack": S0,
	"shack-street": l5,
	plinko: hv
}, vC = "https://res.cloudinary.com/dhymmbgc8/image/upload/nullos/site/images/cards", yC = `${vC}/2022/brand.webp`, bC = [
	"2022/peep",
	"alt/2022-jesse-0",
	"2024/max"
].map((e) => `${vC}/${e}.webp`), xC = Object.fromEntries(Object.entries({
	peep: "2023/peep",
	bk: "alt/keo-bird",
	manef: "2022/manef",
	thomas: "alt/2024-thomas-1",
	jesse: "alt/2023-jesse-0",
	karl: "2025/karl",
	max: "2025/max",
	charles: "2024/charles",
	sim: "2023/sim"
}).map(([e, t]) => [e, `${vC}/${t}.webp`])), SC = "/new-games/shack-street-peep.webp";
function CC(e) {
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
var wC = "nullos.games.muted";
function TC(e, t, { title: n, feel: r, quit: i, sound: a }) {
	let o = document.createElement("style");
	o.textContent = gC, document.head.append(o), localStorage.setItem(wC, a.on ? "0" : "1");
	let s = CC("club"), c = {
		api: CC(t),
		onFeel: r,
		...t === "nullo-crash" && {
			brand: yC,
			spa: bC,
			crew: xC,
			milestones: !0
		},
		...t === "shack-street" && { peep: SC }
	}, l = cm(() => nd(hC, {
		page: _C[t],
		pageProps: c,
		title: n,
		check: () => s.state(),
		onQuit: i
	}));
	return l.provide(_m, gm(s)), l.mount(e), () => {
		l.unmount(), o.remove(), a.on = localStorage.getItem(wC) !== "1";
	};
}
export { TC as mount };
