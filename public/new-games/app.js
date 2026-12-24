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
}, te = /-\w/g, D = /* @__PURE__ */ ee((e) => e.replace(te, (e) => e.slice(1).toUpperCase())), O = /\B([A-Z])/g, k = /* @__PURE__ */ ee((e) => e.replace(O, "-$1").toLowerCase()), ne = /* @__PURE__ */ ee((e) => e.charAt(0).toUpperCase() + e.slice(1)), A = /* @__PURE__ */ ee((e) => e ? `on${ne(e)}` : ""), j = (e, t) => !Object.is(e, t), re = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ie = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, M = (e) => {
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
			let r = e[n], i = g(r) ? de(r) : ce(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var le = /;(?![^(]*\))/g, ue = /:([^]+)/, N = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function de(e) {
	let t = {};
	return e.replace(N, (e) => e.startsWith("/*") ? "" : e).split(le).forEach((e) => {
		if (e) {
			let n = e.split(ue);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function P(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = P(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function F(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !g(t) && (e.class = P(t)), n && (e.style = ce(n)), e;
}
var I = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", fe = /* @__PURE__ */ e(I);
I + "";
function pe(e) {
	return !!e || e === "";
}
function L(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = ge(e[i], t[i], n);
	return r;
}
function R(e, t, n) {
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
function me(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? R(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !ge(e[r], t[r], n)) return !1;
	}
	return _e(e) === _e(t);
}
function he(e, t, n, r) {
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
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? he(e, t, n, L) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : he(e, t, n, me) : String(e) === String(t))));
}
function _e(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var ve = (e) => !!(e && e.__v_isRef === !0), z = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ve(e) ? z(e.value) : JSON.stringify(e, ye, 2) : String(e), ye = (e, t) => ve(t) ? ye(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[be(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => be(e)) } : _(t) ? be(t) : v(t) && !d(t) && !C(t) ? String(t) : t, be = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, xe, Se = class {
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
function B() {
	return xe;
}
function Ce(e, t = !1) {
	xe && (xe.active ? xe.cleanups.push(e) : e());
}
var we, Te = /* @__PURE__ */ new WeakSet(), Ee = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xe && (xe.active ? xe.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Te.has(this) && (Te.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || rt(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, gt(this), ot(this);
		let e = we, t = ft;
		we = this, ft = !0;
		try {
			return this.fn();
		} finally {
			st(this), we = e, ft = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ut(e);
			this.deps = this.depsTail = void 0, gt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Te.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ct(this) && this.run();
	}
	get dirty() {
		return ct(this);
	}
}, et = 0, tt, nt;
function rt(e, t = !1) {
	e.flags |= 8, t ? (e.next = nt, nt = e) : (e.next = tt, tt = e);
}
function it() {
	et++;
}
function at() {
	if (--et > 0) return;
	if (nt) {
		let e = nt;
		for (nt = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; tt;) {
		let t = tt;
		for (tt = void 0; t;) {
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
function ot(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function st(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ut(r), dt(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ct(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (lt(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function lt(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === _t) || (e.globalVersion = _t, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ct(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = we, r = ft;
	we = e, ft = !0;
	try {
		ot(e);
		let n = e.fn(e._value);
		(t.version === 0 || j(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		we = n, ft = r, st(e), e.flags &= -3;
	}
}
function ut(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ut(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function dt(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ft = !0, pt = [];
function mt() {
	pt.push(ft), ft = !1;
}
function ht() {
	let e = pt.pop();
	ft = e === void 0 || e;
}
function gt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = we;
		we = void 0;
		try {
			t();
		} finally {
			we = e;
		}
	}
}
var _t = 0, vt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, yt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!we || !ft || we === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== we) t = this.activeLink = new vt(we, this), we.deps ? (t.prevDep = we.depsTail, we.depsTail.nextDep = t, we.depsTail = t) : we.deps = we.depsTail = t, bt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = we.depsTail, t.nextDep = void 0, we.depsTail.nextDep = t, we.depsTail = t, we.deps === t && (we.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, _t++, this.notify(e);
	}
	notify(e) {
		it();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			at();
		}
	}
};
function bt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) bt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var xt = /* @__PURE__ */ new WeakMap(), St = /* @__PURE__ */ Symbol(""), Ct = /* @__PURE__ */ Symbol(""), wt = /* @__PURE__ */ Symbol("");
function Tt(e, t, n) {
	if (ft && we) {
		let t = xt.get(e);
		t || xt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new yt()), r.map = t, r.key = n), r.track();
	}
}
function Et(e, t, n, r, i, a) {
	let o = xt.get(e);
	if (!o) {
		_t++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (it(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === wt || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(wt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(St)), f(e) && s(o.get(Ct)));
				break;
			case "delete":
				i || (s(o.get(St)), f(e) && s(o.get(Ct)));
				break;
			case "set": f(e) && s(o.get(St));
		}
	}
	at();
}
function en(e) {
	let t = /* @__PURE__ */ gr(e);
	return t === e || (Tt(t, "iterate", wt), /* @__PURE__ */ mr(e)) ? t : /* @__PURE__ */ pr(e) ? /* @__PURE__ */ fr(e) ? t.map((e) => vr(_r(e))) : t.map(vr) : t.map(_r);
}
function tn(e) {
	return Tt(e = /* @__PURE__ */ gr(e), "iterate", wt), e;
}
var nn = (e) => vr(_r(e));
function rn(e) {
	return /* @__PURE__ */ pr(e) ? /* @__PURE__ */ fr(e) ? nn : vr : _r;
}
var an = {
	__proto__: null,
	[Symbol.iterator]() {
		return on(this, Symbol.iterator, rn(this));
	},
	concat(...e) {
		return en(this).concat(...e.map((e) => d(e) ? en(e) : e));
	},
	entries() {
		let e = rn(this);
		return on(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return ln(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ln(this, "filter", e, t, (e) => e.map(rn(this)), arguments);
	},
	find(e, t) {
		return ln(this, "find", e, t, (e) => rn(this)(e), arguments);
	},
	findIndex(e, t) {
		return ln(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ln(this, "findLast", e, t, (e) => rn(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return ln(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ln(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return dn(this, "includes", e);
	},
	indexOf(...e) {
		return dn(this, "indexOf", e);
	},
	join(e) {
		return en(this).join(e);
	},
	lastIndexOf(...e) {
		return dn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ln(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return fn(this, "pop");
	},
	push(...e) {
		return fn(this, "push", e);
	},
	reduce(e, ...t) {
		return un(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return un(this, "reduceRight", e, t);
	},
	shift() {
		return fn(this, "shift");
	},
	some(e, t) {
		return ln(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return fn(this, "splice", e);
	},
	toReversed() {
		return en(this).toReversed();
	},
	toSorted(e) {
		return en(this).toSorted(e);
	},
	toSpliced(...e) {
		return en(this).toSpliced(...e);
	},
	unshift(...e) {
		return fn(this, "unshift", e);
	},
	values() {
		return on(this, "values", rn(this));
	}
};
function on(e, t, n) {
	let r = tn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ mr(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => sn(a.next(), n), i !== cn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => sn(a._next(), n);
	}
	return a;
}
function sn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var cn = Array.prototype;
function ln(e, t, n, r, i, a) {
	let o = tn(e), s = o !== e && !/* @__PURE__ */ mr(e), c = o[t];
	if (c !== cn[t]) {
		let t = c.apply(e, a);
		return s ? _r(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = rn(e);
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
function un(e, t, n, r) {
	let i = tn(e), a = i !== e && !/* @__PURE__ */ mr(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = rn(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? rn(e)(c) : c;
}
function dn(e, t, n) {
	let r = /* @__PURE__ */ gr(e);
	Tt(r, "iterate", wt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ hr(n[0]) ? (n[0] = /* @__PURE__ */ gr(n[0]), r[t](...n)) : i;
}
function fn(e, t, n = []) {
	mt(), it();
	let r = (/* @__PURE__ */ gr(e))[t].apply(e, n);
	return at(), ht(), r;
}
var pn = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), mn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function hn(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ gr(this);
	return Tt(t, "has", e), t.hasOwnProperty(e);
}
var gn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? sr : or : i ? ar : ir).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = an[t])) return e;
			if (t === "hasOwnProperty") return hn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ yr(e) ? e : n);
		if ((_(t) ? mn.has(t) : pn(t)) || (r || Tt(e, "get", t), i)) return o;
		if (/* @__PURE__ */ yr(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ ur(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ ur(o) : /* @__PURE__ */ lr(o) : o;
	}
}, _n = class extends gn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ pr(i);
			if (!/* @__PURE__ */ mr(n) && !/* @__PURE__ */ pr(n) && (i = /* @__PURE__ */ gr(i), n = /* @__PURE__ */ gr(n)), !a && /* @__PURE__ */ yr(i) && !/* @__PURE__ */ yr(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ yr(e) ? e : r);
		return e === /* @__PURE__ */ gr(r) && s && (o ? j(n, i) && Et(e, "set", t, n, i) : Et(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Et(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && mn.has(t) || Tt(e, "has", t), n;
	}
	ownKeys(e) {
		return Tt(e, "iterate", d(e) ? "length" : St), Reflect.ownKeys(e);
	}
}, vn = class extends gn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, yn = /* @__PURE__ */ new _n(), bn = /* @__PURE__ */ new vn(), xn = /* @__PURE__ */ new _n(!0), Sn = (e) => e, Cn = (e) => Reflect.getPrototypeOf(e);
function wn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ gr(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Sn : t ? vr : _r;
		return !t && Tt(a, "iterate", l ? Ct : St), s(Object.create(u), { next() {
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
function Tn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function En(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ gr(r), a = /* @__PURE__ */ gr(n);
			e || (j(n, a) && Tt(i, "get", n), Tt(i, "get", a));
			let { has: o } = Cn(i), s = t ? Sn : e ? vr : _r;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && Tt(/* @__PURE__ */ gr(t), "iterate", St), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ gr(n), i = /* @__PURE__ */ gr(t);
			return e || (j(t, i) && Tt(r, "has", t), Tt(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ gr(a), s = t ? Sn : e ? vr : _r;
			return !e && Tt(o, "iterate", St), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Tn("add"),
		set: Tn("set"),
		delete: Tn("delete"),
		clear: Tn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ gr(this), r = Cn(n), i = /* @__PURE__ */ gr(e), a = !t && !/* @__PURE__ */ mr(e) && !/* @__PURE__ */ pr(e) ? i : e;
			return r.has.call(n, a) || j(e, a) && r.has.call(n, e) || j(i, a) && r.has.call(n, i) || (n.add(a), Et(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ mr(n) || /* @__PURE__ */ pr(n) || (n = /* @__PURE__ */ gr(n));
			let r = /* @__PURE__ */ gr(this), { has: i, get: a } = Cn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ gr(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? j(n, s) && Et(r, "set", e, n, s) : Et(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ gr(this), { has: n, get: r } = Cn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ gr(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Et(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ gr(this), t = e.size !== 0, n = e.clear();
			return t && Et(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = wn(r, e, t);
	}), n;
}
function er(e, t) {
	let n = En(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var tr = { get: /* @__PURE__ */ er(!1, !1) }, nr = { get: /* @__PURE__ */ er(!1, !0) }, rr = { get: /* @__PURE__ */ er(!0, !1) }, ir = /* @__PURE__ */ new WeakMap(), ar = /* @__PURE__ */ new WeakMap(), or = /* @__PURE__ */ new WeakMap(), sr = /* @__PURE__ */ new WeakMap();
function cr(e) {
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
function lr(e) {
	return /* @__PURE__ */ pr(e) ? e : dr(e, !1, yn, tr, ir);
}
// @__NO_SIDE_EFFECTS__
function ur(e) {
	return dr(e, !0, bn, rr, or);
}
function dr(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = cr(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function fr(e) {
	return /* @__PURE__ */ pr(e) ? /* @__PURE__ */ fr(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function pr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function mr(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function hr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function gr(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ gr(t) : e;
}
var _r = (e) => v(e) ? /* @__PURE__ */ lr(e) : e, vr = (e) => v(e) ? /* @__PURE__ */ ur(e) : e;
// @__NO_SIDE_EFFECTS__
function yr(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function V(e) {
	return br(e, !1);
}
function br(e, t) {
	return /* @__PURE__ */ yr(e) ? e : new xr(e, t);
}
var xr = class {
	constructor(e, t) {
		this.dep = new yt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ gr(e), this._value = t ? e : _r(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ mr(e) || /* @__PURE__ */ pr(e);
		e = n ? e : /* @__PURE__ */ gr(e), j(e, t) && (this._rawValue = e, this._value = n ? e : _r(e), this.dep.trigger());
	}
};
function H(e) {
	return /* @__PURE__ */ yr(e) ? e.value : e;
}
var Sr = {
	get: (e, t, n) => t === "__v_raw" ? e : H(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ yr(i) && !/* @__PURE__ */ yr(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Cr(e) {
	return /* @__PURE__ */ fr(e) ? e : new Proxy(e, Sr);
}
var wr = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new yt(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
}, Tr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new yt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = _t - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && we !== this) return rt(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return lt(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Er(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new Tr(r, i, n);
}
var ei = {}, ti = /* @__PURE__ */ new WeakMap(), ni = void 0;
function ri(e, t = !1, n = ni) {
	if (n) {
		let t = ti.get(n);
		t || ti.set(n, t = []), t.push(e);
	}
}
function ii(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ mr(e) || o === !1 || o === 0 ? ai(e, 1) : ai(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ yr(e) ? (_ = () => e.value, b = /* @__PURE__ */ mr(e)) : /* @__PURE__ */ fr(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ fr(e) || /* @__PURE__ */ mr(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ yr(e)) return e.value;
		if (/* @__PURE__ */ fr(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			mt();
			try {
				v();
			} finally {
				ht();
			}
		}
		let t = ni;
		ni = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			ni = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => ai(e(), x ? t + 1 : t);
	}
	let S = B(), C = () => {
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
	let T = x ? Array(e.length).fill(ei) : ei, E = (e) => {
		if (!w && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => j(e, T[t])) : j(t, T))) {
					let e = ni;
					mt();
					try {
						v && v(), ni = g;
						let e = [
							t,
							T === ei ? void 0 : x && T[0] === ei ? [] : T,
							y
						];
						T = t, f ? f(n, 3, e) : n(...e);
					} finally {
						ni = e, ht();
					}
				}
			} else g.run();
		}
	};
	return u && u(E), g = new Ee(_), g.scheduler = l ? () => l(E, !1) : E, y = (e) => ri(e, !1, g), v = g.onStop = () => {
		let e = ti.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			ti.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? E(!0) : T = g.run() : l ? l(E.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function ai(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ yr(e)) ai(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ fr(e) && !/* @__PURE__ */ pr(e) && !/* @__PURE__ */ mr(e)) {
			let r = /* @__PURE__ */ gr(e);
			Tt(r, "iterate", wt);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				ai(/* @__PURE__ */ yr(i) ? i : _r(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) ai(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		ai(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) ai(e[r], t, n);
		let r = /* @__PURE__ */ gr(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && ai(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function oi(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ci(e, t, n);
	}
}
function si(e, t, n, r) {
	if (h(e)) {
		let i = oi(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			ci(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(si(e[a], t, n, r));
		return i;
	}
}
function ci(e, n, r, i = !0, a = !1) {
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
			mt(), oi(s, null, 10, [
				e,
				i,
				o
			]), ht();
			return;
		}
	}
	li(e, r, o, i, c);
}
function li(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var ui = [], di = -1, fi = [], pi = null, mi = 0, hi = /* @__PURE__ */ Promise.resolve(), gi = null;
function _i(e) {
	let t = gi || hi;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function vi(e) {
	let t = di + 1, n = ui.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = ui[r], a = Ei(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function yi(e) {
	if (!(e.flags & 1)) {
		let t = Ei(e), n = ui[ui.length - 1];
		!n || !(e.flags & 2) && t >= Ei(n) ? ui.push(e) : ui.splice(vi(t), 0, e), e.flags |= 1, bi();
	}
}
function bi() {
	gi ||= hi.then(ea);
}
function xi(e) {
	if (!d(e)) pi && e.id === -1 ? pi.splice(mi + 1, 0, e) : e.flags & 1 || (fi.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) fi.push(e[t]);
	bi();
}
function Si(e, t, n, r = di + 1) {
	for (; r < ui.length; r++) {
		let n = ui[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			ui.splice(r, 1), r = e ? r - 1 : di, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Ci(e, t, n = 0) {
	if (fi.length) {
		let e = fi, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < fi.length; i++) {
				let a = fi[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? fi[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Ei(e) - Ei(t));
		if (fi.length = r, pi) {
			for (let e = 0; e < i.length; e++) pi.push(i[e]);
			return;
		}
		for (pi = i, mi = 0; mi < pi.length; mi++) {
			let e = pi[mi];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		pi = null, mi = 0;
	}
}
var wi = !1;
function Ti(e, t) {
	if (wi) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(fi);
	e(), wi = !0;
	try {
		Si(void 0, t), Ci(void 0, n, t);
	} finally {
		wi = !1;
	}
}
var Ei = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function ea(e) {
	try {
		for (di = 0; di < ui.length; di++) {
			let e = ui[di];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), oi(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; di < ui.length; di++) {
			let e = ui[di];
			e && (e.flags &= -2);
		}
		di = -1, ui.length = 0, Ci(e), gi = null, (ui.length || fi.length) && ea(e);
	}
}
var ta = null, na = null;
function ra(e) {
	let t = ta;
	return ta = e, na = e && e.type.__scopeId || null, t;
}
function ia(e, t = ta, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Tl(-1);
		let i = ra(t), a = xl.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = xl.length; e > a; e--) Cl();
			ra(i), r._d && Tl(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function aa(e, n) {
	if (ta === null) return e;
	let r = td(ta), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let a = n[e], o = a[0], s = a[1], c = a[2], l = a[3] === void 0 ? t : a[3];
		o && (h(o) && (o = {
			mounted: o,
			updated: o
		}), o.deep && ai(s), i.push({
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
function oa(e, t, n, r) {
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
		u && (mt(), si(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), ht());
	}
}
function sa(e, t) {
	if (mu) {
		let n = mu.provides, r = mu.parent && mu.parent.provides;
		r === n && (n = mu.provides = Object.create(r)), n[e] = t;
	}
}
function ca(e, t, n = !1) {
	let r = hu();
	if (r || tc) {
		let i = tc ? tc._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var la = /* @__PURE__ */ Symbol.for("v-scx"), ua = () => ca(la);
function da(e, t, n) {
	return fa(e, t, n);
}
function fa(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (xu) {
		if (c === "sync") {
			let e = ua();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = mu, m;
	if (p && B() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new Se());
			e.run(() => Ce(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => si(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, sl(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : yi(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = ii(e, n, u);
	return xu && (f ? f.push(g) : d && g()), g;
}
function pa(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? ma(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = vu(this), s = fa(i, a.bind(r), n);
	return o(), s;
}
function ma(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var ha = /* @__PURE__ */ Symbol("_vte"), ga = (e) => e.__isTeleport, _a = /* @__PURE__ */ Symbol("_leaveCb"), va = /* @__PURE__ */ Symbol("_enterCb");
function ya() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return _o(() => {
		e.isMounted = !0;
	}), bo(() => {
		e.isUnmounting = !0;
	}), e;
}
var ba = [Function, Array], xa = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: ba,
	onEnter: ba,
	onAfterEnter: ba,
	onEnterCancelled: ba,
	onBeforeLeave: ba,
	onLeave: ba,
	onAfterLeave: ba,
	onLeaveCancelled: ba,
	onBeforeAppear: ba,
	onAppear: ba,
	onAfterAppear: ba,
	onAppearCancelled: ba
};
function Sa(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== yl) {
			t = n;
			break;
		}
	}
	return t;
}
function Ca(e, t, n, r) {
	let { appear: i, mode: a, persisted: o = !1, onBeforeEnter: s, onEnter: c, onAfterEnter: l, onEnterCancelled: u, onBeforeLeave: f, onLeave: p, onAfterLeave: m, onLeaveCancelled: h, onBeforeAppear: g, onAppear: _, onAfterAppear: v, onAppearCancelled: y } = t, b = String(e.key), x = function(e, t) {
		let { leavingVNodes: n } = e, r = n.get(t.type);
		return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
	}(n, e), S = (e, t) => {
		e && si(e, r, 9, t);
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
			t[_a] && t[_a](!0);
			let a = x[b];
			if (a && nu(e, a)) {
				let e = a.el[_a];
				if (!e) {
					let t = eo(a);
					e = t && t.el[_a];
				}
				e && e();
			}
			S(r, [t]);
		},
		enter(e) {
			if (e[_a]) {
				w.delayedLeave && w.delayedLeave();
				return;
			}
			let t = c, r = l, a = u;
			if (!n.isMounted) {
				if (i) t = _ || c, r = v || l, a = y || u;
				else return;
			}
			let o = !1;
			e[va] = (t) => {
				o || (o = !0, S(t ? a : r, [e]), w.delayedLeave && w.delayedLeave(), e[va] = void 0);
			};
			let s = e[va].bind(null, !1);
			t ? C(t, [e, s]) : s();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[va] && t[va](!0), n.isUnmounting) return r();
			S(f, [t]);
			let a = !1;
			t[_a] = (n) => {
				a || (a = !0, r(), S(n ? h : m, [t]), t[_a] = void 0, x[i] === e && delete x[i]);
			};
			let o = t[_a].bind(null, !1);
			x[i] = e, p ? C(p, [t, o]) : o();
		},
		clone(e) {
			let i = Ca(e, t, n, r);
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
function wa(e) {
	if (!co(e)) return ga(e.type) && e.children ? Sa(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Ta(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Ta(ga(n.type) && wa(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Ta(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === U && d(e.children)) {
		let n = lc(e.children, !1);
		n && Ta(n, t);
	}
}
function Ea(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === U ? (o.patchFlag & 128 && i++, r = r.concat(Ea(o.children, t, s))) : (t || o.type !== yl) && r.push(s == null ? o : au(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
function eo(e) {
	if (e.component) return eo(e.component.subTree);
	if (e.type === U) {
		let t = d(e.children) && lc(e.children, !1);
		return t ? eo(t) : void 0;
	}
	if (e.type !== yl) return e;
}
// @__NO_SIDE_EFFECTS__
function to(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function no(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ro(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var io = /* @__PURE__ */ new WeakMap();
function ao(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => ao(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (so(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && ao(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? td(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ gr(v), b = v === t ? i : (e) => !ro(_, e) && u(y, e), x = (e, t) => !(t && ro(_, t));
	if (m != null && m !== p) {
		if (oo(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ yr(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) oi(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ yr(p);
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
					i(), io.delete(e);
				};
				t.id = -1, io.set(e, t), sl(t, r);
			} else oo(e), i();
		}
	}
}
function oo(e) {
	let t = io.get(e);
	t && (t.flags |= 8, io.delete(e));
}
se().requestIdleCallback, se().cancelIdleCallback;
var so = (e) => !!e.type.__asyncLoader, co = (e) => e.type.__isKeepAlive;
function lo(e, t) {
	fo(e, "a", t);
}
function uo(e, t) {
	fo(e, "da", t);
}
function fo(e, t, n = mu) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (mo(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) co(e.parent.vnode) && po(r, t, n, e), e = e.parent;
	}
}
function po(e, t, n, r) {
	let i = mo(t, e, r, !0), a = mo("um", () => c(r[t], i), n);
	a.flags = 16;
}
function mo(e, t, n = mu, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			mt();
			let i = vu(n), a = si(t, n, e, r);
			return i(), ht(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var ho = (e) => (t, n = mu) => {
	xu && e !== "sp" || mo(e, (...e) => t(...e), n);
}, go = ho("bm"), _o = ho("m"), vo = ho("bu"), yo = ho("u"), bo = ho("bum"), xo = ho("um"), So = ho("sp"), Co = ho("rtg"), wo = ho("rtc");
function To(e, t = mu) {
	mo("ec", e, t);
}
var Eo = "components", es = /* @__PURE__ */ Symbol.for("v-ndc");
function ts(e) {
	return g(e) ? ns(Eo, e, !1) || e : e || es;
}
function ns(e, t, n = !0, r = !1) {
	let i = ta || mu;
	if (i) {
		let n = i.type;
		if (e === Eo) {
			let e = nd(n, !1);
			if (e && (e === t || e === D(t) || e === ne(D(t)))) return n;
		}
		let a = rs(i[e] || n[e], t) || rs(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function rs(e, t) {
	return e && (e[t] || e[D(t)] || e[ne(D(t))]);
}
function is(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ fr(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ mr(e), s = /* @__PURE__ */ pr(e), e = tn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? vr(_r(e[n])) : _r(e[n]) : e[n], n, void 0, a && a[n]);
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
function as(e, t, n, r, i, a) {
	if (n ??= {}, ta.ce || ta.parent && so(ta.parent) && ta.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), W(), eu(U, null, [q("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = xl.length, l;
	W();
	try {
		let i = o && os(o(n)), s = n.key || a || i && i.key;
		l = eu(U, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = xl.length; e > c; e--) Cl();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function os(e) {
	return e.some((e) => !tu(e) || !(e.type === yl || e.type === U && !os(e.children))) ? e : null;
}
var ss = (e) => e ? bu(e) ? td(e) : ss(e.parent) : null, cs = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => ss(e.parent),
	$root: (e) => ss(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => _s(e),
	$forceUpdate: (e) => e.f ||= () => {
		yi(e.update);
	},
	$nextTick: (e) => e.n ||= _i.bind(e.proxy),
	$watch: (e) => pa.bind(e)
}), ls = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), us = {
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
			else if (ls(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else fs && (s[n] = 0);
		}
		let d = cs[n], f, p;
		if (d) return n === "$attrs" && Tt(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return ls(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || ls(n, c) || u(o, c) || u(i, c) || u(cs, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function ds(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var fs = !0;
function ps(e) {
	let t = _s(e), n = e.proxy, i = e.ctx;
	fs = !1, t.beforeCreate && hs(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: ee, errorCaptured: te, serverPrefetch: D, expose: O, inheritAttrs: k, components: ne, directives: A, filters: j } = t;
	if (u && ms(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ lr(t));
	}
	if (fs = !0, o) for (let e in o) {
		let t = o[e], a = rd({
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
	if (c) for (let e in c) gs(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			sa(t, e[t]);
		});
	}
	f && hs(f, e, "c");
	function re(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (re(go, p), re(_o, m), re(vo, g), re(yo, _), re(lo, y), re(uo, b), re(To, te), re(wo, E), re(Co, ee), re(bo, S), re(xo, w), re(So, D), d(O)) {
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
	T && e.render === r && (e.render = T), k != null && (e.inheritAttrs = k), ne && (e.components = ne), A && (e.directives = A), D && no(e);
}
function ms(e, t, n = r) {
	d(e) && (e = xs(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? ca(r.from || n, r.default, !0) : ca(r.from || n) : ca(r), /* @__PURE__ */ yr(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function hs(e, t, n) {
	si(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function gs(e, t, n, r) {
	let i = r.includes(".") ? ma(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && da(i, n);
	} else if (h(e)) da(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => gs(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && da(i, r, e);
		}
	}
}
function _s(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => vs(c, e, o, !0)), vs(c, t, o)), v(t) && a.set(t, c), c;
}
function vs(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && vs(e, a, n, !0), i && i.forEach((t) => vs(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ys[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ys = {
	data: bs,
	props: ws,
	emits: ws,
	methods: Cs,
	computed: Cs,
	beforeCreate: Ss,
	created: Ss,
	beforeMount: Ss,
	mounted: Ss,
	beforeUpdate: Ss,
	updated: Ss,
	beforeDestroy: Ss,
	beforeUnmount: Ss,
	destroyed: Ss,
	unmounted: Ss,
	activated: Ss,
	deactivated: Ss,
	errorCaptured: Ss,
	serverPrefetch: Ss,
	components: Cs,
	directives: Cs,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = Ss(e[r], t[r]);
		return n;
	},
	provide: bs,
	inject: function(e, t) {
		return Cs(xs(e), xs(t));
	}
};
function bs(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function xs(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function Ss(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Cs(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ws(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), ds(e), ds(t ?? {})) : t;
}
function Ts() {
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
var Es = 0;
function ec(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Ts(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Es++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ad,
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
					let u = l._ceVNode || q(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, td(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (si(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = tc;
				tc = l;
				try {
					return e();
				} finally {
					tc = t;
				}
			}
		};
		return l;
	};
}
var tc = null;
function nc(e, n, r = t) {
	let i = hu(), a = D(n), o = k(n), s = rc(e, a), c = function(e) {
		return new wr(e);
	}((s, c) => {
		let l, u = t, d;
		return function(e, t) {
			return fa(e, null, { flush: "sync" });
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
var rc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${D(t)}Modifiers`] || e[`${k(t)}Modifiers`];
function ic(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && rc(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(M)));
	let c, l = i[c = A(n)] || i[c = A(D(n))];
	!l && o && (l = i[c = A(k(n))]), l && si(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, si(u, e, 6, a);
	}
}
var ac = /* @__PURE__ */ new WeakMap();
function oc(e, t, n = !1) {
	let r = n ? ac : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = oc(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function sc(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, k(t)) || u(e, t));
}
function cc(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = ra(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ou(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = ou(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : uc(c);
		}
	} catch (t) {
		xl.length = 0, ci(t, e, 1), v = q(yl);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = dc(y, a)), b = au(b, y, !1, !0));
	}
	return n.dirs && (b = au(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Ta(ga(b.type) && wa(b) || b, n.transition), v = b, ra(_), v;
}
function lc(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (tu(r)) {
			if (r.type !== yl || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var uc = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, dc = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function fc(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? pc(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (mc(o, r, n) && !sc(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || pc(r, o, l) : !!o;
	return !1;
}
function pc(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || mc(t, e, a) && !sc(n, a)) return !0;
	}
	return !1;
}
function mc(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !ge(r, i) : r !== i;
}
function hc({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var gc = {}, _c = () => Object.create(gc), vc = (e) => Object.getPrototypeOf(e) === gc;
function yc(e, t, n, r = !1) {
	let i = {}, a = _c();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), xc(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return dr(e, !1, xn, nr, ar);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function bc(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ gr(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (sc(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = D(o);
						i[t] = Sc(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		xc(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = k(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Sc(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && Et(e.attrs, "set", "");
}
function xc(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = D(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : sc(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ gr(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Sc(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Sc(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = vu(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === k(n)) && (r = !0));
	}
	return r;
}
var Cc = /* @__PURE__ */ new WeakMap();
function wc(e, r, i = !1) {
	let a = i ? Cc : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = wc(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = D(c[e]);
		Tc(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = D(e);
		if (Tc(t)) {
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
function Tc(e) {
	return e[0] !== "$" && !T(e);
}
var Ec = (e) => e === "_" || e === "_ctx" || e === "$stable", el = (e) => d(e) ? e.map(ou) : [ou(e)], tl = (e, t, n) => {
	if (t._n) return t;
	let r = ia((...e) => el(t(...e)), n);
	return r._c = !1, r;
}, nl = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ec(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = tl(n, i, r);
		else if (i != null) {
			let e = el(i);
			t[n] = () => e;
		}
	}
}, rl = (e, t) => {
	let n = el(t);
	e.slots.default = () => n;
}, il = (e, t, n) => {
	for (let r in t) (n || !Ec(r)) && (e[r] = t[r]);
}, al = (e, t, n) => {
	let r = e.slots = _c();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (il(r, t, n), n && ie(r, "_", e, !0)) : nl(t, r);
	} else t && rl(e, t);
}, ol = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : il(a, n, r) : (o = !n.$stable, nl(n, a)), s = n;
	} else n && (rl(e, n), s = { default: 1 });
	if (o) for (let e in a) !Ec(e) && s[e] == null && delete a[e];
}, sl = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : xi(e);
};
function cl(e, i) {
	let a = se();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !nu(e, t) && (i = fe(e), N(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case vl:
				y(e, t, r, i);
				break;
			case yl:
				b(e, t, r, i);
				break;
			case bl:
				e ?? x(t, r, i, s);
				break;
			case U:
				ne(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? A(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, L);
		}
		d != null && a ? ao(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && ao(e.ref, null, o, e, !0);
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
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && te(e.children, d, null, r, i, ll(e, a), s, u), _ && oa(e, null, r, "created"), ee(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && uu(f, r, e);
		}
		_ && oa(e, null, r, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[_l] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && sl(() => {
			try {
				f && uu(f, r, e), v && g.enter(d), _ && oa(e, null, r, "mounted");
			} finally {}
		}, i);
	}, ee = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || gl(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ee(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, te = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? su(e[l]) : ou(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, D = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && ul(r, !1), (g = h.onVnodeBeforeUpdate) && uu(g, r, n, e), f && oa(n, e, r, "beforeUpdate"), r && ul(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? O(e.dynamicChildren, d, l, r, i, ll(n, a), o) : s || oe(e, n, l, null, r, i, ll(n, a), o, !1), u > 0) {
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
		((g = h.onVnodeUpdated) || f) && sl(() => {
			g && uu(g, r, n, e), f && oa(n, e, r, "updated");
		}, i);
	}, O = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || hl(c), d = u && (c.type === U || !nu(c, l) || c.shapeFlag & 198) ? m(u) : n;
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
	}, ne = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), te(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (O(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && dl(e, t, !0)) : oe(e, t, n, f, i, a, s, c, l);
	}, A = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : j(t, n, r, i, a, o, c) : ie(e, t, c);
	}, j = (e, t, n, r, i, a, o) => {
		let s = e.component = pu(e, r, i);
		if (co(e) && (s.ctx.renderer = L), Su(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, M, o, a), !e.el) {
				let r = s.subTree = q(yl);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else M(s, e, t, n, i, a, o);
	}, ie = (e, t, n) => {
		let r = t.component = e.component;
		if (fc(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ae(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, M = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = pl(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? sl(t, i) : l());
							};
							t.flags = 48, sl(t, i);
						});
						return;
					}
				}
				let u = t, d;
				ul(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && re(n), (d = t.props && t.props.onVnodeBeforeUpdate) && uu(d, s, t, c), ul(e, !0);
				let f = cc(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || hl(p)), fe(p), e, i, a), t.el = f.el, u === null && hc(e, f.el), r && sl(r, i), (d = t.props && t.props.onVnodeUpdated) && sl(() => uu(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = so(t);
				if (ul(e, !1), l && re(l), !m && (o = c && c.onVnodeBeforeMount) && uu(o, d, t), ul(e, !0), s && me) {
					let t = () => {
						e.subTree = cc(e), me(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = cc(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && sl(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					sl(() => uu(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && so(d.vnode) && d.vnode.shapeFlag & 256) && e.a && sl(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ee(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => yi(u), ul(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, bc(e, t.props, r, n), ol(e, t.children, n), mt(), Si(e), ht();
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
			let n = t[p] = l ? su(t[p]) : ou(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? I(e, a, o, !0, !1, f) : te(t, r, i, a, o, s, c, l, f);
	}, le = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? su(t[u]) : ou(t[u]);
			if (nu(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? su(t[p]) : ou(t[p]);
			if (nu(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? su(t[u]) : ou(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) N(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? su(t[u]) : ou(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u], i;
				if (y >= b) N(n, a, o, !0);
				else {
					if (n.key != null) i = g.get(n.key);
					else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && nu(n, t[_])) {
						i = _;
						break;
					}
					i === void 0 ? N(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
				}
			}
			let w = x ? fl(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || hl(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? ue(n, r, p, 2) : _--);
			}
		}
	}, ue = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ue(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, L);
		else if (c === U) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ue(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === bl) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[_a] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), sl(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[_a];
					a._isLeaving && a[_a](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, N = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (mt(), ao(s, null, n, e, !0), ht()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !so(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && uu(_, t, e), u & 6) F(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && oa(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, L, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? I(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && I(c, t, n), r && de(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && sl(() => {
			_ && uu(_, t, e), h && oa(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, de = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === U;
		if (a && !i) {
			P(n, r);
			return;
		}
		if (t === bl) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? eo(e) : e, c = () => {
			a ? m(n) && P(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, P = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, F = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ml(c), ml(l), r && re(r), i.stop(), a ? (a.flags |= 8, N(o, e, t, n)) : o && (o.transition = e.vnode.transition, N(o, e, t, n)), s && sl(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, sl(u, t);
	}, I = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) N(e[o], t, n, r, i);
	}, fe = (e) => {
		if (e.shapeFlag & 6) return fe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[ha];
		return n ? h(n) : t;
	}, pe = (e, t, n) => {
		Ti(() => {
			e == null ? t._vnode && N(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : fu);
	}, L = {
		p: v,
		um: N,
		m: ue,
		r: de,
		mt: j,
		mc: te,
		pc: oe,
		pbc: O,
		n: fe,
		o: e
	}, R, me;
	return i && ([R, me] = i(L)), {
		render: pe,
		hydrate: R,
		createApp: ec(pe, R)
	};
}
function ll({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ul({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function dl(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = su(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && dl(t, a)), a.type === vl && (a.patchFlag === -1 && (a = i[e] = su(a)), a.el = t.el), a.type === bl && (a = i[e] = su(a), a.el = t.el, a.anchor = t.anchor), a.type === yl && !a.el && (a.el = t.el);
	}
}
function fl(e) {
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
function pl(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : pl(t);
}
function ml(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function hl(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return hl(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? hl(n.activeBranch) : null;
}
var gl = (e) => e.__isSuspense, _l = /* @__PURE__ */ Symbol("_deferredEnter"), U = /* @__PURE__ */ Symbol.for("v-fgt"), vl = /* @__PURE__ */ Symbol.for("v-txt"), yl = /* @__PURE__ */ Symbol.for("v-cmt"), bl = /* @__PURE__ */ Symbol.for("v-stc"), xl = [], Sl = null;
function W(e = !1) {
	xl.push(Sl = e ? null : []);
}
function Cl() {
	xl.pop(), Sl = xl[xl.length - 1] || null;
}
var wl = 1;
function Tl(e, t = !1) {
	wl += e, e < 0 && Sl && t && (Sl.hasOnce = !0);
}
function El(e) {
	return e.dynamicChildren = wl > 0 ? Sl || n : null, Cl(), wl > 0 && Sl && Sl.push(e), e;
}
function G(e, t, n, r, i, a) {
	return El(K(e, t, n, r, i, a, !0));
}
function eu(e, t, n, r, i) {
	return El(q(e, t, n, r, i, !0));
}
function tu(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function nu(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ru = ({ key: e }) => e ?? null, iu = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ yr(e) || h(e) ? {
	i: ta,
	r: e,
	k: t,
	f: !!n
} : e);
function K(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ru(t),
		ref: t && iu(t),
		scopeId: na,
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
		ctx: ta
	};
	return s ? (cu(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), wl > 0 && !o && Sl && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Sl.push(c), c;
}
var q = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== es || (e = yl), tu(e)) {
		let r = au(e, t, !0);
		if (n && cu(r, n), wl > 0 && !a && Sl) {
			let t = r.shapeFlag & 6 ? Sl.indexOf(e) : -1;
			t > -1 ? Sl[t] = r : Sl.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ hr(e) ? s({}, e) : vc(e) ? s({}, e[Eu] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = P(e)), v(n) && (/* @__PURE__ */ hr(n) && !d(n) && (n = s({}, n)), t.style = ce(n));
	}
	let c = g(e) ? 1 : gl(e) ? 128 : ga(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return K(e, t, n, r, i, c, a, !0);
};
function au(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? lu(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ru(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(iu(t)) : [a, iu(t)] : iu(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== U ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && au(e.ssContent),
		ssFallback: e.ssFallback && au(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Ta(u, c.clone(u)), u;
}
function J(e = " ", t = 0) {
	return q(vl, null, e, t);
}
function Y(e = "", t = !1) {
	return t ? (W(), eu(yl, null, e)) : q(yl, null, e);
}
function ou(e) {
	return e == null || typeof e == "boolean" ? q(yl) : d(e) ? q(U, null, e.slice()) : tu(e) ? su(e) : q(vl, null, String(e));
}
function su(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : au(e);
}
function cu(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), cu(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !vc(t) ? t._ctx = ta : r === 3 && ta && (ta.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			cu(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: ta
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [J(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function lu(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = P([t.class, r.class]));
		else if (e === "style") t.style = ce([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function uu(e, t, n, r = null) {
	si(e, t, 7, [n, r]);
}
var du = /* @__PURE__ */ Ts(), fu = 0;
function pu(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || du, o = {
		uid: fu++,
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
		scope: new Se(!0),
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
		propsOptions: wc(i, a),
		emitsOptions: oc(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = ic.bind(null, o), e.ce && e.ce(o), o;
}
var mu = null, hu = () => mu || ta, gu, _u;
{
	let e = se(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	gu = t("__VUE_INSTANCE_SETTERS__", (e) => mu = e), _u = t("__VUE_SSR_SETTERS__", (e) => xu = e);
}
var vu = (e) => {
	let t = mu;
	return gu(e), e.scope.on(), () => {
		e.scope.off(), gu(t);
	};
}, yu = () => {
	mu && mu.scope.off(), gu(null);
};
function bu(e) {
	return e.vnode.shapeFlag & 4;
}
var xu = !1;
function Su(e, t = !1, n = !1) {
	t && _u(t);
	let { props: r, children: i } = e.vnode, a = bu(e);
	yc(e, r, a, t), al(e, i, n || t);
	let o = a ? Cu(e, t) : void 0;
	return t && _u(!1), o;
}
function Cu(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, us);
	let { setup: r } = n;
	if (r) {
		mt();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, ed),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = vu(e), a = oi(r, e, 0, [e.props, n]), o = y(a);
		if (ht(), i(), (o || e.sp) && !so(e) && no(e), o) {
			if (a.then(yu, yu), t) return a.then((n) => {
				_u(!0);
				try {
					wu(e, n, t);
				} finally {
					_u(!1);
				}
			}).catch((t) => {
				ci(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else wu(e, a, t);
	} else Tu(e, t);
}
function wu(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Cr(t)), Tu(e, n);
}
function Tu(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = vu(e);
		mt();
		try {
			ps(e);
		} finally {
			ht(), t();
		}
	}
}
var Eu = /* @__PURE__ */ Symbol(), ed = { get(e, t) {
	return Tt(e, "get", ""), t === Eu ? e : e[t];
} };
function td(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(Cr((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && ie(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in cs) return cs[n](e);
		},
		has(e, t) {
			return t in e || t in cs;
		}
	}) : e.proxy;
}
function nd(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
var rd = (e, t) => /* @__PURE__ */ Er(e, t, xu);
function id(e, t, n) {
	try {
		Tl(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? tu(t) ? q(e, null, [t]) : q(e, t) : q(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && tu(n) && (n = [n]), q(e, t, n));
	} finally {
		Tl(1);
	}
}
var ad = "3.5.48", od = void 0, sd = typeof window < "u" && window.trustedTypes;
if (sd) try {
	od = /* @__PURE__ */ sd.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var cd = od ? (e) => od.createHTML(e) : (e) => e, ld = "http://www.w3.org/2000/svg", ud = "http://www.w3.org/1998/Math/MathML", dd = typeof document < "u" ? document : null, fd = dd && /* @__PURE__ */ dd.createElement("template"), pd = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? dd.createElementNS(ld, e) : t === "mathml" ? dd.createElementNS(ud, e) : n ? dd.createElement(e, { is: n }) : dd.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => dd.createTextNode(e),
	createComment: (e) => dd.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => dd.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			fd.innerHTML = cd(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = fd.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, md = "transition", hd = "animation", gd = /* @__PURE__ */ Symbol("_vtc"), _d = {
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
}, vd = /* @__PURE__ */ s({}, xa, _d), yd = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, bd = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function xd(e) {
	let t = {};
	for (let n in e) n in _d || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = Sd(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, Td(e, t ? d : c), Td(e, t ? u : o), n && n();
	}, ee = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, Td(e, f), Td(e, m), Td(e, p), t && t();
	}, te = (e) => (t, n) => {
		let i = e ? w : y, o = () => {
			t._enterResolve === o && E(t, e, n);
		};
		t._enterResolve = o, yd(i, [t, o]), Ed(() => {
			Td(t, e ? l : a), t._enterResolve === o && (wd(t, e ? d : c), bd(i) || tf(t, r, g, o));
		});
	};
	return s(t, {
		onBeforeEnter(e) {
			yd(v, [e]), wd(e, a), wd(e, o);
		},
		onBeforeAppear(e) {
			yd(C, [e]), wd(e, l), wd(e, u);
		},
		onEnter: te(!1),
		onAppear: te(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && ee(e, t);
			};
			e._leaveResolve = n, wd(e, f), e._enterCancelled ? (wd(e, p), of(e)) : (of(e), wd(e, p)), Ed(() => {
				e._leaveResolve === n && (Td(e, f), wd(e, m), bd(x) || tf(e, r, _, n));
			}), yd(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), yd(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), yd(T, [e]);
		},
		onLeaveCancelled(e) {
			ee(e), yd(S, [e]);
		}
	});
}
function Sd(e) {
	if (e == null) return null;
	if (v(e)) return [Cd(e.enter), Cd(e.leave)];
	{
		let t = Cd(e);
		return [t, t];
	}
}
function Cd(e) {
	return ae(e);
}
function wd(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[gd] || (e[gd] = /* @__PURE__ */ new Set())).add(t);
}
function Td(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[gd];
	n && (n.delete(t), n.size || (e[gd] = void 0));
}
function Ed(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var ef = 0;
function tf(e, t, n, r) {
	let i = e._endId = ++ef, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = nf(e, t);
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
function nf(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${md}Delay`), a = r(`${md}Duration`), o = rf(i, a), s = r(`${hd}Delay`), c = r(`${hd}Duration`), l = rf(s, c), u = null, d = 0, f = 0;
	t === md ? o > 0 && (u = md, d = o, f = a.length) : t === hd ? l > 0 && (u = hd, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? md : hd : null, f = u ? u === md ? a.length : c.length : 0);
	let p = u === md && /\b(?:transform|all)(?:,|$)/.test(r(`${md}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function rf(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => af(t) + af(e[n])));
}
function af(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function of(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
var sf = /* @__PURE__ */ Symbol("_vod"), cf = /* @__PURE__ */ Symbol("_vsh"), lf = {
	name: "show",
	beforeMount(e, { value: t }, n) {
		e[sf] = ff(e, n);
		let { transition: r } = n;
		r && t ? r.beforeEnter(e) : uf(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), uf(e, !0), r.enter(e)) : r.leave(e, () => {
			uf(e, !1);
		}) : uf(e, t));
	},
	beforeUnmount(e, { value: t }) {
		uf(e, t);
	}
};
function uf(e, t) {
	e.style.display = t ? e[sf] : "none", e[cf] = !t;
}
var df;
function ff(e, { props: t }) {
	let n = e.style.display, r = t && t.style;
	return n === "none" && r && (hf(df ||= document.createElement("div"), null, r), n = df.style.display, df.style.cssText = ""), n === "none" ? "" : n;
}
var pf = /* @__PURE__ */ Symbol(""), mf = /(?:^|;)\s*display\s*:/;
function hf(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? _f(r, t, "");
			}
			else for (let e in t) n[e] ?? _f(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? _f(r, i, "") : xf(e, i, !g(t) && t ? t[i] : void 0, o) || _f(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[pf];
			e && (n += ";" + e), r.cssText = n, a = mf.test(n);
		}
	} else t && e.removeAttribute("style");
	sf in e && (i && t === n || (e[sf] = a ? r.display : ""), e[cf] && (r.display = "none"));
}
var gf = /\s*!important$/;
function _f(e, t, n) {
	if (d(n)) n.forEach((n) => _f(e, t, n));
	else if (n ??= "", t.startsWith("--")) gf.test(n) ? e.setProperty(t, n.replace(gf, ""), "important") : e.setProperty(t, n);
	else {
		let r = bf(e, t);
		gf.test(n) ? e.setProperty(k(r), n.replace(gf, ""), "important") : e[r] = n;
	}
}
var vf = [
	"Webkit",
	"Moz",
	"ms"
], yf = {};
function bf(e, t) {
	let n = yf[t];
	if (n) return n;
	let r = D(t);
	if (r !== "filter" && r in e) return yf[t] = r;
	r = ne(r);
	for (let n = 0; n < vf.length; n++) {
		let i = vf[n] + r;
		if (i in e) return yf[t] = i;
	}
	return t;
}
function xf(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Sf = "http://www.w3.org/1999/xlink";
function Cf(e, t, n, r, i, a = fe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Sf, t.slice(6, t.length)) : e.setAttributeNS(Sf, t, n) : n == null || a && !pe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function wf(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? cd(n) : n);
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
function Tf(e, t, n, r) {
	e.addEventListener(t, n, r);
}
var Ef = /* @__PURE__ */ Symbol("_vei");
function ep(e, t, n, r, i = null) {
	let a = e[Ef] || (e[Ef] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = rp(t);
		r ? Tf(e, n, a[t] = sp(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var tp = /(Once|Passive|Capture)$/, np = /^on:?(?:Once|Passive|Capture)$/;
function rp(e) {
	let t, n;
	for (; (n = e.match(tp)) && !np.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : k(e.slice(2)), t];
}
var ip = 0, ap = /* @__PURE__ */ Promise.resolve(), op = () => ip ||= (ap.then(() => ip = 0), Date.now());
function sp(e, t) {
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
				e && si(e, t, 5, a);
			}
		} else si(r, t, 5, [e]);
	};
	return n.value = e, n.attached = op(), n;
}
var cp = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, lp = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[gd];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? hf(e, n, r) : a(t) ? o(t) || ep(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : up(e, t, r, c)) ? (wf(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Cf(e, t, r, c, s, t !== "value")) : e._isVueCE && (dp(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? wf(e, D(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Cf(e, t, r, c));
};
function up(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && cp(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return cp(t) && g(n) ? !1 : t in e;
}
function dp(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = D(t);
	return Array.isArray(n) ? n.some((e) => D(e) === r) : Object.keys(n).some((e) => D(e) === r);
}
var fp = /* @__PURE__ */ new WeakMap(), pp = /* @__PURE__ */ new WeakMap(), mp = /* @__PURE__ */ Symbol("_moveCb"), hp = /* @__PURE__ */ Symbol("_enterCb"), gp = /* @__PURE__ */ new WeakMap(), _p = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, vd, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = hu(), r = ya(), i, a, o, s, c = () => (s === void 0 && (s = i.length > 0 && wp(i[0].el, n.vnode.el, yp(e))), s);
		return yo(() => {
			if (gp.delete(n), !c()) {
				i = [], o = void 0;
				return;
			}
			let t = yp(e);
			i.forEach(vp);
			let r = o && function(e, t) {
				let n = e.find((e) => e.willMove() && e.item.contains(t));
				return n && xp(n.item, n);
			}(o, n.vnode.el);
			o = void 0, i.forEach((e) => function(e, t) {
				pp.set(e, xp(e.el, t));
			}(e, r));
			let a = i.filter(bp);
			of(n.vnode.el), a.forEach((e) => {
				let n = e.el, r = n.style;
				wd(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[mp] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[mp] = null, Td(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let l = /* @__PURE__ */ gr(e), u = xd(l), d = l.tag || U;
			if (i = [], s = void 0, a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[cf] && (i.push(t), Ta(t, Ca(t, u, r, n)), fp.set(t, xp(t.el)));
			}
			a = t.default ? Ea(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && Ta(t, Ca(t, u, r, n));
			}
			return i.length && (o = Sp(n), gp.set(n, c)), q(d, null, a);
		};
	}
});
function vp(e) {
	let t = e.el;
	t[mp] && t[mp](), t[hp] && t[hp]();
}
function yp(e) {
	return e.moveClass || `${e.name || "v"}-move`;
}
function bp(e) {
	let t = fp.get(e), n = pp.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), Number.isFinite(o) && o !== 0 || (o = 1), Number.isFinite(s) && s !== 0 || (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function xp(e, t) {
	let n = e.getBoundingClientRect();
	return {
		left: n.left - (t ? t.left : 0),
		top: n.top - (t ? t.top : 0)
	};
}
function Sp(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let r = gp.get(n);
		if (r) {
			let i = Cp(n.vnode.el, e.vnode.el);
			i && (t ||= []).push(s(xp(i), {
				item: i,
				willMove: r
			}));
		}
	}
	return t;
}
function Cp(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
}
function wp(e, t, n) {
	let r = e.cloneNode(), i = e[gd];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = nf(r);
	return a.removeChild(r), o;
}
var Tp = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => re(t, e) : t;
};
function Ep(e) {
	e.target.composing = !0;
}
function em(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var tm = /* @__PURE__ */ Symbol("_assign"), nm = /* @__PURE__ */ Symbol("_initialValue");
function rm(e, t, n) {
	return t && (e = e.trim()), n && (e = M(e)), e;
}
var im = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[nm] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[nm] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[tm] = Tp(i);
		let a = r || i.props && i.props.type === "number";
		Tf(e, t ? "change" : "input", (t) => {
			t.target.composing || e[tm](rm(e.value, n, a));
		}), (n || a) && Tf(e, "change", () => {
			e.value = rm(e.value, n, a);
		}), t || (Tf(e, "compositionstart", Ep), Tf(e, "compositionend", em), Tf(e, "change", em));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[nm];
		delete e[nm], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[tm](rm(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[tm] = Tp(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? M(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, am = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], om = {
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
	exact: (e, t) => am.some((n) => e[`${n}Key`] && !t.includes(n))
}, sm = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = om[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, cm = /* @__PURE__ */ s({ patchProp: lp }, pd), lm, um = ((...e) => {
	let t = (lm ||= function(e) {
		return cl(e);
	}(cm)).createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = g(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, dm(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function dm(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// games/shared/club.ts
var fm = ["🔥", "💀"], pm = [
	.5,
	.3,
	.2
], mm = (e, t) => Math.floor(e * (pm[t - 1] ?? 0) + 1e-9);
function hm(e, t, n, r) {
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
var gm = (e, t, n, r = `${Number((n / t).toFixed(2))}x`) => n === t ? hm(e, 0, "") : hm(e, n / t, r, n > t), _m = 3e3;
function vm(e) {
	let t = 0, n = 0, r = 0;
	async function i(e) {
		let n = t, r = await e();
		s.data && r.serverNow < s.data.serverNow || (s.data = r, !s.pending && n === t && (s.coins = r.coins, s.records = r.records));
	}
	let a = () => i(() => e.state()).catch(() => {}), o = () => void (document.hidden || a()), s = /* @__PURE__ */ lr({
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
					r && (s.records[e] = gm(s.records[e], n, i)), o();
				},
				leave: o,
				cancel() {
					r && (s.coins += n), o();
				}
			};
		},
		watch() {
			return n++ || (o(), r = window.setInterval(o, _m), document.addEventListener("visibilitychange", o)), () => {
				--n || (clearInterval(r), document.removeEventListener("visibilitychange", o));
			};
		}
	});
	return s;
}
var ym = Symbol("club"), bm = () => ca(ym, void 0), xm = { class: "flex gap-2" }, Sm = ["aria-label"], Cm = ["aria-pressed", "onClick"], wm = {
	class: "grid flex-1 grid-cols-4 gap-2",
	role: "group",
	"aria-label": "Your bet"
}, Tm = [
	"aria-pressed",
	"disabled",
	"onClick"
], Em = ["disabled"], eh = /* @__PURE__ */ to({
	__name: "BetPicker",
	props: /*@__PURE__*/ function(e, t) {
		return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, ds(e), ds(t));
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
		let t = nc(e, "modelValue"), n = nc(e, "auto"), r = bm(), i = /* @__PURE__ */ V(!1);
		return (a, o) => (W(), G("div", xm, [i.value ? (W(), G("div", {
			key: 0,
			class: "grid flex-1 auto-cols-fr grid-flow-col gap-1.5",
			role: "group",
			"aria-label": e.autoLabel
		}, [(W(!0), G(U, null, is([0, ...e.autos], (t) => (W(), G("button", {
			key: t,
			type: "button",
			class: P(["min-h-11 rounded-full border-[3px] border-black text-sm font-black", n.value === t ? "bg-black text-white" : "bg-white"]),
			"aria-pressed": n.value === t,
			onClick: (e) => function(e) {
				n.value = e, i.value = !1;
			}(t)
		}, z(t ? e.autoText(t) : "Off"), 11, Cm))), 128))], 8, Sm)) : (W(), G(U, { key: 1 }, [
			K("div", wm, [(W(!0), G(U, null, is(e.bets, (n) => (W(), G("button", {
				key: n,
				type: "button",
				class: P(["min-h-11 rounded-xl border-[3px] border-black font-black", [t.value === n ? "bg-black text-white" : "bg-white", H(r)?.data && H(r).coins < n && "opacity-40"]]),
				"aria-pressed": t.value === n,
				disabled: e.disabled,
				onClick: (e) => t.value = n
			}, z(n), 11, Tm))), 128))]),
			e.autos ? (W(), G("button", {
				key: 0,
				type: "button",
				class: P(["min-h-11 w-20 rounded-full border-[3px] border-black text-sm leading-tight font-black", n.value ? "bg-greeny" : "bg-white"]),
				disabled: e.disabled,
				onClick: o[0] ||= (e) => i.value = !0
			}, [
				o[1] ||= J(" Auto", -1),
				o[2] ||= K("br", null, null, -1),
				J(z(n.value ? e.autoText(n.value) : "off"), 1)
			], 10, Em)) : Y("", !0),
			as(a.$slots, "default")
		], 64))]));
	}
}), th = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function nh(e, t = 8) {
	if (!e || th()) return;
	let n = Array.from({ length: 9 }, (e, n) => {
		let r = t * (1 - n / 8);
		return { transform: `translate(${(n % 2 ? 1 : -1) * r}px, ${(n % 3 ? .5 : -.5) * r}px)` };
	});
	e.animate(n, { duration: 380 });
}
function rh(e, t = .5) {
	e && !th() && e.animate([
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
var ih = {
	mounted: (e) => rh(e),
	updated: (e, { value: t, oldValue: n }) => {
		t !== n && rh(e, .8);
	}
}, ah = /* @__PURE__ */ to({
	__name: "ConfettiLayer",
	setup(e, { expose: t }) {
		let n = /* @__PURE__ */ V(), r = [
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
		return bo(() => cancelAnimationFrame(a)), t({ burst: function(e = .5, t = .5, c = 80, l = r) {
			let u = n.value;
			if (u && !th()) {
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
		} }), (e, t) => (W(), G("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "pointer-events-none absolute inset-0 z-20 h-full w-full",
			"aria-hidden": "true"
		}, null, 512));
	}
}), oh = {
	key: 0,
	role: "alert",
	class: "pointer-events-none absolute inset-x-0 bottom-full z-40 mx-auto mb-3 w-fit max-w-[92%] rounded-2xl border-[3px] border-black bg-white px-4 py-1.5 text-center font-black text-red-700 shadow-cartoon"
}, sh = /* @__PURE__ */ to({
	__name: "GameError",
	props: { text: {} },
	setup(e) {
		return (t, n) => e.text ? (W(), G("p", oh, z(e.text), 1)) : Y("", !0);
	}
});
// games/shared/shareCard.ts
function ch(e) {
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
async function lh(e) {
	if (navigator.canShare?.({ files: [e] })) return navigator.share({ files: [e] }).catch(() => {});
	let t = document.createElement("a");
	t.href = URL.createObjectURL(e), t.download = e.name, t.click(), setTimeout(() => URL.revokeObjectURL(t.href), 1e4);
}
// games/shared/ClubNews.vue?vue&type=script&setup=true&lang.ts
var uh = { key: 0 }, dh = {
	key: 0,
	class: "text-sm font-bold"
}, fh = { class: "mt-2 space-y-1" }, ph = { class: "truncate" }, mh = {
	key: 0,
	class: "font-bold"
}, hh = { class: "space-y-1" }, gh = { class: "min-w-0 flex-1 truncate" }, _h = { key: 0 }, vh = { class: "min-w-14 text-right font-tusker-7600 text-xl leading-none" }, yh = { class: "space-y-1" }, bh = { class: "min-w-0 flex-1 py-1 leading-tight" }, xh = { class: "block truncate" }, Sh = { class: "text-emerald-700" }, Ch = [
	"disabled",
	"aria-label",
	"onClick"
], wh = {
	key: 0,
	class: "font-bold"
}, Th = {
	key: 3,
	role: "alert",
	class: "mt-2 font-bold text-red-700"
}, Eh = /* @__PURE__ */ to({
	__name: "ClubNews",
	props: { club: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ V(""), r = /* @__PURE__ */ V(), i = (e) => e > 0 ? `+${e}` : String(e);
		async function a(e) {
			n.value = "", await e.catch((e) => n.value = e.message);
		}
		let o = (e, n) => a(t.club.react(e, n));
		return da(() => t.club.data?.best?.id, async () => {
			let e = t.club.data?.best;
			r.value = e && await ch(e);
		}, { immediate: !0 }), (t, a) => e.club.data ? (W(), G("div", uh, [
			e.club.data.lastWeek ? (W(), G("p", dh, " Last week: 👑 " + z(e.club.data.lastWeek.best ?? "nobody") + ", 🤡 " + z(e.club.data.lastWeek.worst ?? "nobody"), 1)) : Y("", !0),
			K("ol", fh, [(W(!0), G(U, null, is(e.club.data.week, (t, n) => (W(), G("li", {
				key: n,
				class: P(["flex justify-between rounded-xl border-2 border-black px-3 py-1 font-black", t.mine ? "bg-yellowy" : "bg-white"])
			}, [K("span", ph, z(n === 0 && t.profit > 0 ? "👑" : n === e.club.data.week.length - 1 && t.profit < 0 ? "🤡" : `${n + 1}.`) + " " + z(t.mine ? "You" : t.name), 1), K("span", { class: P(["tabular-nums", t.profit > 0 ? "text-emerald-700" : t.profit < 0 ? "text-red-700" : ""]) }, z(i(t.profit)), 3)], 2))), 128)), e.club.data.week.length ? Y("", !0) : (W(), G("li", mh, "Nobody has played yet. The crown is free!"))]),
			e.club.data.best && r.value ? (W(), G("button", {
				key: 1,
				type: "button",
				class: "mt-3 min-h-12 w-full rounded-xl border-[3px] border-black bg-pinky font-black shadow-cartoon active:translate-y-0.5",
				onClick: a[0] ||= (e) => H(lh)(r.value)
			}, " Share my best win: " + z(e.club.data.best.text) + ", +" + z(e.club.data.best.won), 1)) : Y("", !0),
			Object.keys(e.club.records).length ? (W(), G(U, { key: 2 }, [a[1] ||= K("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "My records", -1), K("ul", hh, [(W(!0), G(U, null, is(e.club.records, (e, t) => (W(), G("li", {
				key: t,
				class: "flex items-center gap-2 rounded-xl border-2 border-black px-3 py-1 text-sm font-bold"
			}, [
				K("span", gh, z(t), 1),
				e.bestStreak > 1 ? (W(), G("span", _h, z(e.bestStreak) + " wins in a row", 1)) : Y("", !0),
				K("span", vh, z(e.text || "No win yet"), 1)
			]))), 128))])], 64)) : Y("", !0),
			a[2] ||= K("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "Big wins", -1),
			K("ul", yh, [(W(!0), G(U, null, is(e.club.data.wins, (e) => (W(), G("li", {
				key: e.id,
				class: "flex items-center gap-2 rounded-xl border-2 border-black pl-3 text-sm font-bold"
			}, [K("span", bh, [K("span", xh, z(e.mine ? "You" : e.name) + ": " + z(e.text) + " on " + z(e.game), 1), K("span", Sh, "+" + z(e.won), 1)]), (W(!0), G(U, null, is(H(fm), (t) => (W(), G("button", {
				key: t,
				type: "button",
				class: P(["min-h-11 min-w-11 rounded-lg disabled:opacity-60", e.reactions[t].includes("You") && "bg-yellowy"]),
				disabled: e.mine,
				"aria-label": `${t} from ${e.reactions[t].join(", ") || "nobody"}`,
				onClick: (n) => o(e.id, t)
			}, z(t) + z(e.reactions[t].length || ""), 11, Ch))), 128))]))), 128)), e.club.data.wins.length ? Y("", !0) : (W(), G("li", wh, "No big wins yet."))]),
			n.value ? (W(), G("p", Th, z(n.value), 1)) : Y("", !0)
		])) : Y("", !0);
	}
}), eg = {
	key: 0,
	class: "col-start-2 row-start-3 flex min-h-0 flex-col bg-white"
}, tg = {
	key: 0,
	class: "mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-2xl border-[3px] border-black p-3",
	"aria-label": "The club"
}, ng = { class: "mt-auto pt-2 text-center text-sm font-bold text-black/60" }, rg = /* @__PURE__ */ to({
	__name: "ClubSide",
	props: { keys: {} },
	setup(e) {
		let t = bm(), n = window.matchMedia("(min-width: 64rem)"), r = /* @__PURE__ */ V(n.matches), i = () => r.value = n.matches;
		return _o(() => n.addEventListener("change", i)), bo(() => n.removeEventListener("change", i)), (n, i) => r.value ? (W(), G("div", eg, [H(t)?.data ? (W(), G("section", tg, [i[0] ||= K("h2", { class: "font-tusker-7600 text-2xl uppercase" }, "This week", -1), q(Eh, { club: H(t) }, null, 8, ["club"])])) : Y("", !0), K("p", ng, z(e.keys), 1)])) : Y("", !0);
	}
}), ig = {
	key: 0,
	role: "dialog",
	"aria-label": "The club",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
}, ag = { class: "flex items-center justify-between" }, og = /* @__PURE__ */ to({
	__name: "ClubSheet",
	props: { club: {} },
	emits: ["close", "howTo"],
	setup(e) {
		return (t, n) => (W(), G("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: n[2] ||= sm((e) => t.$emit("close"), ["self"])
		}, [e.club.data ? (W(), G("div", ig, [
			K("div", ag, [n[3] ||= K("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "This week", -1), K("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			q(Eh, { club: e.club }, null, 8, ["club"]),
			K("button", {
				type: "button",
				class: "mt-3 min-h-11 w-full font-black underline",
				onClick: n[1] ||= (e) => t.$emit("howTo")
			}, "How to play")
		])) : Y("", !0)]));
	}
}), sg = ["aria-pressed"], cg = {
	viewBox: "0 0 24 24",
	class: "size-6",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, lg = ["d"], ug = /* @__PURE__ */ to({
	__name: "SoundButton",
	props: { sound: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ V(t.sound.muted);
		function r() {
			t.sound.unlock(), n.value = t.sound.muted = !n.value;
		}
		return (e, t) => (W(), G("button", {
			type: "button",
			class: "flex size-11 items-center justify-center rounded-full border-[3px] border-black bg-white",
			"aria-pressed": !n.value,
			"aria-label": "Sound",
			onClick: r
		}, [(W(), G("svg", cg, [t[0] ||= K("path", {
			d: "M4 9v6h4l5 4V5L8 9z",
			fill: "currentColor"
		}, null, -1), K("path", { d: n.value ? "m17 9 5 6m0-6-5 6" : "M17 9a4 4 0 0 1 0 6m2.5-8.5a8 8 0 0 1 0 11" }, null, 8, lg)]))], 8, sg));
	}
}), dg = { class: "relative z-50 shrink-0 lg:col-start-2 lg:row-start-1 lg:bg-white" }, fg = { class: "relative" }, pg = {
	key: 0,
	class: "flex h-11 items-center gap-2 px-2 pb-1"
}, mg = {
	class: "flex items-center gap-1.5 rounded-full border-[3px] border-black bg-white py-0.5 pr-3 pl-1 font-black tabular-nums",
	"aria-label": "My coins"
}, hg = ["aria-label"], gg = { class: "block truncate" }, _g = ["aria-label", "onClick"], vg = { class: "pointer-events-none fixed inset-0 z-50" }, yg = {
	key: 0,
	class: "absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-center font-tusker-7600 text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]",
	role: "status"
}, bg = { class: "text-5xl" }, xg = { class: "text-8xl" }, Sg = {
	key: 3,
	class: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5"
}, Cg = {
	role: "dialog",
	"aria-label": "How to play",
	class: "w-full max-w-sm rounded-2xl border-[3px] border-black bg-white p-5 text-center shadow-cartoon"
}, wg = { class: "mt-2 space-y-2 text-left font-bold" }, Tg = { class: "font-tusker-7600 text-2xl leading-none" }, Eg = "nullos.games.jackpot", e_ = /* @__PURE__ */ to({
	__name: "GameHeader",
	props: {
		sound: {},
		game: {},
		howTo: {},
		quiet: { type: Boolean }
	},
	setup(e) {
		let t = e, n = bm(), r = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(), a = /* @__PURE__ */ V(), o = /* @__PURE__ */ V(), s = 0, c = 0, l = 0, u, d = !1, f = /* @__PURE__ */ new Set(), p = `nullos.games.seen.${t.game.id}`, m = /* @__PURE__ */ V(localStorage.getItem(p) !== "1");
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
		let v = rd(() => n?.data);
		da(v, (e) => {
			if (!e) return;
			let t = e.wins.find((e) => !e.mine && e.id > (u ?? 1e400));
			t && g(`${t.name} hit ${t.text} on ${t.game}! +${t.won}`, t), u = Math.max(u ?? 0, ...e.wins.map((e) => e.id));
			let n = e.wins.filter((e) => e.mine).flatMap((e) => fm.flatMap((t) => e.reactions[t].map((n) => ({
				key: `${e.id} ${t} ${n}`,
				text: `${n} ${t} your ${e.text}`
			})))), r = n.find((e) => !f.has(e.key));
			r && d && g(r.text), f = new Set(n.map((e) => e.key)), d = !0;
		}), da([
			v,
			() => t.quiet,
			m
		], () => {
			let e = v.value?.jackpot, n = e?.shares.find((e) => e.mine)?.won;
			!n || t.quiet || m.value || localStorage.getItem(Eg) === e.day || (localStorage.setItem(Eg, e.day), o.value = {
				text: "Your part of the jackpot!",
				won: n
			}, a.value = void 0, t.sound.win(!0), i.value?.burst(.5, .4, 400), clearTimeout(c), c = window.setTimeout(() => o.value = void 0, 5e3));
		});
		let y = rd(() => n?.records[t.game.title]), b, x = !1;
		da([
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
		return _o(() => {
			document.addEventListener("touchstart", S, { passive: !0 }), document.addEventListener("keydown", w), document.addEventListener("click", T), E = n?.watch();
		}), bo(() => {
			document.removeEventListener("touchstart", S), document.removeEventListener("keydown", w), document.removeEventListener("click", T), clearTimeout(s), clearTimeout(c), E?.();
		}), (t, s) => (W(), G("div", dg, [
			K("div", fg, [as(t.$slots, "default"), q(ug, {
				sound: e.sound,
				class: "absolute top-1/2 right-2 -translate-y-1/2"
			}, null, 8, ["sound"])]),
			H(n)?.data ? (W(), G("div", pg, [
				K("p", mg, [s[4] ||= K("span", {
					class: "size-5 rounded-full border-2 border-black bg-gold",
					"aria-hidden": "true"
				}, null, -1), J(z(H(n).coins.toLocaleString("en-CA")), 1)]),
				y.value && y.value.streak > 1 ? aa((W(), G("p", {
					key: 0,
					class: "-ml-1 shrink-0 text-sm font-black tabular-nums",
					"aria-label": `${y.value.streak} wins in a row`
				}, [J(" 🔥" + z(y.value.streak), 1)], 8, hg)), [[H(ih), y.value.streak]]) : Y("", !0),
				aa((W(), G("button", {
					type: "button",
					class: "relative min-w-0 flex-1 rounded-full border-[3px] border-black bg-pinky py-0.5 text-center text-sm leading-6 font-black tabular-nums after:absolute after:-inset-y-2 after:inset-x-0",
					onClick: _
				}, [K("span", gg, "Jackpot " + z(H(n).data.pot.toLocaleString("en-CA")), 1)])), [[H(ih), H(n).data.pot]]),
				K("button", {
					type: "button",
					class: "relative rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black after:absolute after:-inset-2 lg:hidden",
					onClick: s[0] ||= (e) => r.value = !0
				}, " 👑 Club "),
				K("button", {
					type: "button",
					class: "hidden rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black lg:block",
					onClick: s[1] ||= (e) => m.value = !0
				}, " How to play ")
			])) : Y("", !0),
			a.value ? aa((W(), G("div", {
				key: a.value.key,
				class: P(["absolute inset-x-2 top-full mt-1 flex items-center gap-1 rounded-2xl border-[3px] border-black pl-3 shadow-cartoon", a.value.best ? "bg-yellowy" : "bg-white"]),
				role: "status"
			}, [K("span", { class: P(["min-w-0 flex-1 py-2 leading-tight", a.value.best ? "pr-3 text-center font-tusker-7600 text-2xl uppercase" : "text-sm font-black"]) }, z(a.value.text), 3), a.value.win ? (W(!0), G(U, { key: 0 }, is(H(fm), (e) => (W(), G("button", {
				key: e,
				type: "button",
				class: "size-11 text-2xl",
				"aria-label": `Send ${a.value.win.name} ${e}`,
				onClick: (t) => function(e) {
					let { win: t } = a.value;
					a.value = void 0, n.react(t.id, e).catch(() => {});
				}(e)
			}, z(e), 9, _g))), 128)) : Y("", !0)], 2)), [[H(ih), a.value.key]]) : Y("", !0),
			K("div", vg, [o.value ? (W(), G("div", yg, [aa((W(), G("span", bg, [J(z(o.value.text), 1)])), [[H(ih), o.value.won]]), aa((W(), G("span", xg, [J("+" + z(o.value.won), 1)])), [[H(ih), o.value.won]])])) : Y("", !0), q(ah, {
				ref_key: "confetti",
				ref: i
			}, null, 512)]),
			r.value && H(n) ? (W(), eu(og, {
				key: 2,
				club: H(n),
				onClose: s[2] ||= (e) => r.value = !1,
				onHowTo: s[3] ||= (e) => (r.value = !1, m.value = !0)
			}, null, 8, ["club"])) : Y("", !0),
			m.value ? (W(), G("div", Sg, [K("div", Cg, [
				s[5] ||= K("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "How to play", -1),
				K("ol", wg, [(W(!0), G(U, null, is(e.howTo, (e, t) => (W(), G("li", {
					key: t,
					class: "flex gap-3"
				}, [K("span", Tg, z(t + 1), 1), K("span", null, z(e), 1)]))), 128))]),
				K("button", {
					type: "button",
					class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
					onClick: h
				}, " Let's go! ")
			])])) : Y("", !0)
		]));
	}
}), t_ = "nullos.games.muted";
function n_() {
	let e, t, n, r = localStorage.getItem(t_) === "1", i = () => e && !r && !document.hidden && e.state === "running" ? e : void 0;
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
			r = e, localStorage.setItem(t_, e ? "1" : "0"), r && o();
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
var r_ = {
	id: "blow-the-shack",
	title: "Blow the Shack",
	route: "/blow-the-shack"
}, i_ = [
	10,
	20,
	50,
	100
], a_ = {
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
}, o_ = {
	mini: 20,
	minor: 50,
	major: 200,
	grand: 500
}, s_ = [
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
], c_ = (e) => typeof e == "string" && !(e in o_), l_ = (e) => typeof e == "number" ? e : o_[e], u_ = {
	free: 20,
	climb: 22
}, d_ = (e, t) => e * (t ? u_[t] : 1), f_ = /* @__PURE__ */ new Map();
document.fonts.load("20px tusker-7600").then(() => f_.clear(), () => {});
function p_(e, t) {
	let n = Math.max(16, Math.round(t)), r = `${e} ${n}`, i = f_.get(r);
	if (!i) {
		f_.size > 80 && f_.clear(), i = document.createElement("canvas"), i.width = i.height = n;
		let t = i.getContext("2d");
		t.scale(n / 100, n / 100), t.translate(50, 50), t.lineJoin = t.lineCap = "round", t.strokeStyle = "#000", t.lineWidth = 4, S_[e](t), f_.set(r, i);
	}
	return i;
}
function m_(e, t, n) {
	e.fillStyle = t, e.beginPath(), n(), e.fill(), e.stroke();
}
var h_ = (e, t, n, r, i, a = 0) => e.ellipse(t, n, r, i, a, 0, Math.PI * 2);
function g_(e, ...t) {
	t.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.closePath();
}
function __(e, t, n, r, i = "#000") {
	e.fillStyle = i, e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fill();
}
function v_(e) {
	m_(e, "#ff8fb8", () => g_(e, [-34, -10], [-36, -34], [-12, -24])), m_(e, "#ff8fb8", () => g_(e, [34, -10], [36, -34], [12, -24])), m_(e, "#ffb3d1", () => h_(e, 0, 8, 37, 33)), __(e, -24, 18, 6, "#ff8fb8"), __(e, 24, 18, 6, "#ff8fb8"), m_(e, "#ff8fb8", () => h_(e, 0, 14, 15, 11)), __(e, -5, 14, 3), __(e, 5, 14, 3), e.beginPath(), e.arc(0, 24, 10, .35, Math.PI - .35), e.stroke();
}
function y_(e) {
	m_(e, "#ffd23f", () => {
		e.moveTo(-34, 14), e.bezierCurveTo(-34, -40, 34, -40, 34, 14), e.closePath();
	}), m_(e, "#ffe98a", () => e.roundRect(-8, -31, 16, 44, 6)), m_(e, "#ffb01f", () => e.roundRect(-44, 11, 88, 13, 6)), e.fillStyle = "#ffffffa0", e.fillRect(-25, -8, 6, 14);
}
function b_(e) {
	for (let t of [-14, 14]) __(e, t, -2, 5), __(e, t - 1.5, -4, 1.8, "#fff");
}
function x_(e, t, n, r) {
	m_(e, t, () => e.rect(-32, -8, 64, 50)), e.save(), e.beginPath(), e.rect(-30, -6, 60, 46), e.clip(), r(), e.restore(), m_(e, n, () => g_(e, [-44, -6], [0, -44], [44, -6])), m_(e, "#5b3216", () => e.roundRect(-10, 12, 20, 30, [
		10,
		10,
		0,
		0
	])), __(e, 5, 28, 2, "#ffc233");
}
var S_ = {
	wild(e) {
		x_(e, "#ffd23f", "#ff9f1c", () => {}), e.font = "900 23px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.lineWidth = 7, e.strokeText("WILD", 0, 2), e.fillStyle = "#fff", e.fillText("WILD", 0, 2);
	},
	wolf(e) {
		m_(e, "#5c6784", () => g_(e, [-36, 0], [-40, -44], [-10, -24])), m_(e, "#5c6784", () => g_(e, [36, 0], [40, -44], [10, -24])), m_(e, "#7d8aa8", () => g_(e, [-38, -4], [-14, -27], [14, -27], [38, -4], [30, 22], [0, 44], [-30, 22])), m_(e, "#e3e8f2", () => h_(e, 0, 22, 19, 17)), e.lineWidth = 3;
		for (let t of [-1, 1]) e.fillStyle = "#ffe927", e.beginPath(), h_(e, t * 16, -5, 8, 6, t * .35), e.fill(), e.stroke(), __(e, t * 14, -4, 3);
		m_(e, "#222", () => h_(e, 0, 11, 8, 6)), m_(e, "#8c1d2f", () => h_(e, 0, 29, 9, 6)), e.fillStyle = "#fff";
		for (let t of [-5, 5]) e.beginPath(), g_(e, [t - 3, 24], [t + 3, 24], [t, 30]), e.fill();
	},
	brickPig(e) {
		v_(e), m_(e, "#ffc233", () => g_(e, [-23, -18], [-27, -45], [-11, -32], [0, -48], [11, -32], [27, -45], [23, -18])), __(e, 0, -27, 4, "#ff3d6e"), e.fillStyle = "#111", e.beginPath(), e.roundRect(-26, -10, 22, 14, 5), e.roundRect(4, -10, 22, 14, 5), e.rect(-6, -8, 12, 4), e.fill(), e.fillStyle = "#ffffff90", e.fillRect(-21, -7, 7, 3), e.fillRect(9, -7, 7, 3);
	},
	woodPig(e) {
		v_(e), b_(e), m_(e, "#e0413a", () => {
			e.moveTo(-28, -14), e.quadraticCurveTo(-24, -45, 0, -45), e.quadraticCurveTo(24, -45, 28, -14), e.closePath();
		}), m_(e, "#fff", () => e.roundRect(-31, -21, 62, 11, 5));
	},
	strawPig(e) {
		v_(e), b_(e), m_(e, "#ffd86b", () => {
			e.moveTo(-19, -18), e.quadraticCurveTo(-17, -43, 0, -43), e.quadraticCurveTo(17, -43, 19, -18), e.closePath();
		}), m_(e, "#ffd86b", () => h_(e, 0, -17, 40, 7)), e.fillStyle = "#5fd0b4", e.fillRect(-17, -29, 34, 6);
	},
	pint(e) {
		m_(e, "#21100a", () => g_(e, [-25, -22], [25, -22], [18, 42], [-18, 42])), m_(e, "#fff1cf", () => {
			e.moveTo(-28, -18), e.bezierCurveTo(-36, -38, -14, -42, -10, -34), e.bezierCurveTo(-4, -48, 14, -44, 13, -34), e.bezierCurveTo(26, -42, 35, -28, 27, -18), e.closePath();
		}), e.strokeStyle = "#ffffff70", e.lineWidth = 5, e.beginPath(), e.moveTo(-15, -8), e.lineTo(-11, 28), e.stroke();
	},
	brick(e) {
		for (let [t, n] of [
			[-40, 6],
			[2, 6],
			[-19, -22]
		]) m_(e, "#e0563f", () => e.roundRect(t, n, 38, 25, 4)), e.fillStyle = "#ffffff50", e.fillRect(t + 5, n + 5, 26, 5);
	},
	log(e) {
		for (let [t, n] of [
			[-20, 16],
			[20, 16],
			[0, -14]
		]) {
			m_(e, "#8a5128", () => h_(e, t, n, 20, 20)), e.lineWidth = 2.5, e.strokeStyle = "#8a5128", __(e, t, n, 14, "#e8b878");
			for (let r of [9, 4]) e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.stroke();
			e.lineWidth = 4, e.strokeStyle = "#000";
		}
	},
	hay(e) {
		m_(e, "#ffd23f", () => e.roundRect(-38, -20, 76, 50, 10)), e.strokeStyle = "#d99a1c", e.lineWidth = 3;
		for (let t = 0; t < 11; t++) e.beginPath(), e.moveTo(-31 + t * 6, -12 + t % 3 * 5), e.lineTo(-27 + t * 5.5, 18 + t % 2 * 5), e.stroke();
		e.strokeStyle = "#a1430f", e.lineWidth = 5;
		for (let t of [-16, 16]) e.beginPath(), e.moveTo(t, -19), e.lineTo(t, 29), e.stroke();
	},
	hat: y_,
	builder(e) {
		v_(e), b_(e), e.save(), e.translate(0, -23), e.scale(.8, .8), y_(e), e.restore();
	},
	straw: (e) => x_(e, "#ffe08a", "#f2b632", () => {
		e.strokeStyle = "#d99a1c", e.lineWidth = 2.5;
		for (let t = -28; t < 32; t += 6) e.beginPath(), e.moveTo(t, -8), e.lineTo(t + 3, 42), e.stroke();
		e.strokeStyle = "#000", e.lineWidth = 4;
	}),
	wood: (e) => x_(e, "#c98a4b", "#7a4520", () => {
		e.lineWidth = 2.5;
		for (let t = 4; t < 42; t += 11) e.beginPath(), e.moveTo(-32, t), e.lineTo(32, t), e.stroke();
		e.lineWidth = 4;
	}),
	bricks: (e) => x_(e, "#e0563f", "#5c6784", () => {
		e.strokeStyle = "#ffd9cf", e.lineWidth = 2.5;
		for (let t = 0; t < 5; t++) {
			e.beginPath(), e.moveTo(-32, t * 10), e.lineTo(32, t * 10);
			for (let n = -30 + t % 2 * 9; n < 32; n += 18) e.moveTo(n, t * 10), e.lineTo(n, t * 10 + 10);
			e.stroke();
		}
		e.strokeStyle = "#000", e.lineWidth = 4;
	})
}, C_ = (e, t) => (e % t + t) % t, w_ = (e) => Math.max(0, Math.min(1, e)), T_ = {
	free: "Free spins",
	touchUp: "Fresh paint",
	home: "Big reno",
	mansions: "All brick"
};
function E_(e, t, n, r, i) {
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
		let o = C_(a * 97 + r * (.02 + i * .5), t + 40) - 20, s = 30 + C_(a * 67, n - 60) + Math.sin(r / 300 + a) * 12;
		e.save(), e.translate(o, s), e.rotate(r / 260 + a), e.fillStyle = a % 2 ? "#ffa24b" : "#ffe08a", e.beginPath(), e.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2), e.fill(), e.restore();
	}
}
function e1(e, t, n, r, i, a = "#fff") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .28, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function t1(e, t, { total: n, text: r }) {
	e1(e, String(n), t / 2, 36, 44, "#ffe927"), e1(e, r, t / 2, 72, 18);
}
var n1 = [
	"",
	"#ffd23f",
	"#b9743a",
	"#f0503a"
];
function r1(e, t, n, r, i, a) {
	let o = Math.max(0, 1 - a / 350), s = r * (.1 + o * .12);
	e.lineWidth = s, e.strokeStyle = "#000", e.strokeRect(t + s / 2, n + s / 2, r - s, r - s), e.lineWidth = s - 3, e.strokeStyle = o > .6 ? "#fff" : n1[i], e.strokeRect(t + s / 2, n + s / 2, r - s, r - s);
}
function i1(e, t, n, r, i, a) {
	let { rows: o, turned: s, symbolAt: c, spinning: l, landedFor: u, tense: d, wins: f, hot: p, frames: m, builtFor: h, thrown: g, throwing: _, sign: v } = a, y = l.some(Boolean);
	E_(e, t, n, i, +!!y);
	let b = Math.min((t - 34) / 5, (n - (a.hud ? 164 : 138)) / o, 132), x = b * 5, S = b * o, C = (t - x) / 2, w = Math.min(n - S - 26, (n - S) / 2 + (a.hud ? 60 : 42));
	e.strokeStyle = "#000", e.lineJoin = e.lineCap = "round";
	let T = d >= 0 || p ? 1 : .55, E = t * (a.hud ? .76 : .5), ee = g.length ? "builder" : "wolf";
	e.drawImage(p_(ee, 92 * r), E - 46 + (d >= 0 ? Math.sin(i / 40) * 2 : 0), w - 52 - 92 * (g.length ? .95 : T * .72) + Math.sin(i / 500) * 3, 92, 92), e.lineWidth = 4, e.fillStyle = "#a3492c", e.beginPath(), e.moveTo(C - 15, w - 8), e.lineTo(C + 26, w - 54), e.lineTo(C + x - 26, w - 54), e.lineTo(C + x + 15, w - 8), e.closePath(), e.fill(), e.stroke(), e.fillStyle = "#8a5128", e.beginPath(), e.roundRect(C - 11, w - 10, x + 22, S + 22, 12), e.fill(), e.stroke(), e.fillStyle = "#2a1408", e.beginPath(), e.roundRect(C + x * .17, w - 47, x * .66, 34, 9), e.fill(), e.stroke(), e1(e, v, t / 2, w - 29, Math.min(24, x * 1.05 / Math.max(8, v.length)), "#ffe927");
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
			e.drawImage(p_(d, b * .9 * r), n + (b - x) / 2, g + (b - x * S) / 2, x, x * S), e.globalAlpha = 1;
		}
		t && (e.fillStyle = "rgba(80,40,10,.35)", e.fillRect(n - 1, w, 2, S));
	}
	m?.forEach((t, n) => {
		t && r1(e, C + n % 5 * b, w + Math.floor(n / 5) * b, b, t, h[n]);
	}), e.restore(), e.lineWidth = 4, e.strokeStyle = "#000", e.beginPath(), e.roundRect(C, w, x, S, 8), e.stroke(), g.forEach((t, n) => {
		let i = w_(_ * 1.6 - n * .12);
		if (!i) return;
		let a = E + (C + (t % 5 + .5) * b - E) * i, o = w - 80 + (w + (Math.floor(t / 5) + .5) * b - w + 80) * i - Math.sin(i * Math.PI) * 60;
		e.save(), e.translate(a, o), e.rotate((1 - i) * 9), e.drawImage(p_("hat", b * .9 * r), -b * .45, -b * .45, b * .9, b * .9), e.restore();
	}), a.hud && t1(e, t, a.hud);
}
function a1(e, t, n, r, i, a, o, s, c) {
	E_(e, t, n, i, 0), e.fillStyle = `rgba(8,6,40,${w_(a / s_.length) * .75})`, e.fillRect(0, 0, t, n);
	let l = Math.min(t * .6, 260), u = t * .6 - l / 2, d = n * .62, f = (e) => d - (e - a) * 50;
	e.lineWidth = 4, e.lineJoin = "round", e.strokeStyle = "#000";
	let p = f(-.5);
	p < n && (e.fillStyle = "#5fae5c", e.fillRect(0, p, t, n - p), e.beginPath(), e.moveTo(0, p), e.lineTo(t, p), e.stroke());
	let m = f(s_.length - .5);
	m > -90 && (e.fillStyle = "#ff61a8", e.beginPath(), e.moveTo(u - 18, m), e.lineTo(u + l / 2, m - 76), e.lineTo(u + l + 18, m), e.closePath(), e.fill(), e.stroke()), s_.forEach(({ prize: t }, r) => {
		let c = f(r) - 25;
		if (c > n || c < -50) return;
		let d = Math.round(a) === r;
		e.globalAlpha = o && !d ? .45 : 1, e.fillStyle = d && (!o || Math.floor(i / 120) % 2) ? "#ffe927" : typeof t == "number" ? t >= 250 ? "#ffc233" : t >= 100 ? "#70acfe" : "#fff1cf" : c_(t) ? "#5fd0b4" : t === "grand" ? "#ff6161" : "#ff9cdd", e.fillRect(u, c, l, 50), e.strokeRect(u, c, l, 50);
		for (let t of [u + 13, u + l - 25]) e.fillStyle = d ? "#fff" : "#33406e", e.fillRect(t, c + 14, 12, 20), e.lineWidth = 2, e.strokeRect(t, c + 14, 12, 20), e.lineWidth = 4;
		e1(e, function(e, t) {
			return typeof e == "number" ? String(e * t) : c_(e) ? T_[e] : `${e} ${l_(e) * t}`;
		}(t, s).toUpperCase(), u + l / 2, c + 25, d ? 26 : 21), e.globalAlpha = 1;
	}), e.save(), e.translate(u - 32, d + Math.sin(a * Math.PI * 2) * 4), e.rotate(o ? 0 : Math.sin(a * Math.PI * 2) * .12), e.drawImage(p_("wolf", 96 * r), -48, -48, 96, 96), e.restore(), e.fillStyle = "rgba(8,6,40,.85)", e.fillRect(0, 0, t, 90), t1(e, t, c);
}
var o1 = [
	"straw",
	"straw",
	"wood",
	"bricks"
];
function s1(e, t, n, r, i, { levels: a, opened: o }, s) {
	let c = [...o.values()].some((e) => e.for < 350);
	E_(e, t, n, i, c ? 2 : 0);
	let l = a.length / 5, u = Math.min((t - 20) / 5, (n - 106) / l, 132), d = (t - u * 5) / 2, f = n - 96 - u * l, p = 92 + Math.min(f * .2, 40);
	a.forEach((t, n) => {
		let r = d + n % 5 * u, i = p + Math.floor(n / 5) * u, a = o.get(n);
		e.lineWidth = 3, e.fillStyle = a ? "#ffe927" : t ? "#6fae5c" : "#3f7a4a", e.strokeStyle = "#000", e.beginPath(), e.roundRect(r + 2, i + 2, u - 4, u - 4, 10), e.fill(), e.stroke(), a && e1(e, a.text, r + u / 2, i + u / 2, Math.min(u * .36, u * 1.7 / a.text.length), "#fff");
	}), a.forEach((i, a) => {
		let s = (o.get(a)?.for ?? 0) / 480;
		if (!i || s >= 1) return;
		let c = u * .84;
		e.save(), e.translate(d + (a % 5 + .5) * u + s * t * .7, p + (Math.floor(a / 5) + .5) * u - s * n * .45), e.rotate(s * 7), e.drawImage(p_(o1[i], c * r), -c / 2, -c / 2, c, c), e.restore();
	});
	let m = Math.min(170, f * .95);
	if (m > 60) {
		let a = n - m * .48;
		if (c) {
			e.strokeStyle = "#fff", e.lineCap = "round";
			for (let r = 0; r < 14; r++) {
				let o = C_(i / 380 + r * .381, 1), s = -.35 - r / 13 * 1.5, c = m * .4 + o * n * .5;
				e.globalAlpha = (1 - o) * .8, e.lineWidth = 3 + r % 3 * 2, e.beginPath(), e.moveTo(t * .24 + Math.cos(s) * c, a + Math.sin(s) * c), e.lineTo(t * .24 + Math.cos(s) * (c + 36), a + Math.sin(s) * (c + 36)), e.stroke();
			}
			e.globalAlpha = 1;
		}
		e.save(), e.translate(t * .24, a), e.rotate(c ? -.2 : 0);
		let o = c ? 1.06 + Math.sin(i / 30) * .03 : 1;
		e.drawImage(p_("wolf", m * r), -m / 2 * o, -m / 2 * o, m * o, m * o), e.restore();
	}
	t1(e, t, s);
}
// games/blow-the-shack/SymbolPicture.vue
var c1 = /* @__PURE__ */ to({
	__name: "SymbolPicture",
	props: { symbol: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ V();
		return _o(() => n.value?.getContext("2d")?.drawImage(p_(t.symbol, 96), 0, 0)), (e, t) => (W(), G("canvas", {
			ref_key: "canvas",
			ref: n,
			width: "96",
			height: "96",
			"aria-hidden": "true"
		}, null, 512));
	}
}), l1 = {
	role: "dialog",
	"aria-modal": "true",
	"aria-label": "Prizes",
	class: "flex h-[88svh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border-[3px] border-b-0 border-black bg-[#0d1b46] lg:h-[80svh] lg:rounded-b-3xl lg:border-b-[3px] text-white"
}, u1 = { class: "flex items-center justify-between px-4 pt-3" }, d1 = { class: "text-sm font-bold" }, f1 = {
	class: "mx-4 mt-3 grid shrink-0 grid-cols-3 rounded-2xl border-[3px] border-black bg-black/40 p-1",
	role: "tablist"
}, p1 = ["aria-selected", "onClick"], m1 = ["aria-label"], h1 = { class: "overflow-hidden rounded-2xl border-[3px] border-black bg-[#fff1cf] text-black ring-4 ring-[#8a4f2a] ring-inset" }, g1 = { class: "w-full table-fixed text-center tabular-nums" }, _1 = { class: "bg-[#8a4f2a] text-white" }, v1 = { class: "py-0.5 pl-4" }, y1 = { class: "mt-3 flex items-center gap-3" }, b1 = { class: "rounded-2xl border-[3px] border-black bg-[#fff1cf] p-3 text-black" }, x1 = { class: "flex items-center gap-3" }, S1 = { class: "font-tusker-7600 text-2xl leading-none uppercase" }, C1 = { class: "mt-1 grid grid-cols-3 gap-2 text-center text-sm" }, w1 = {
	viewBox: "0 0 60 48",
	class: "mx-auto h-14",
	stroke: "#000",
	"stroke-width": "3",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, T1 = ["fill"], E1 = ["fill"], e0 = { class: "mt-2 text-sm" }, t0 = { class: "mt-3 rounded-2xl border-[3px] border-black bg-pinky p-3 text-black" }, n0 = { class: "flex items-center gap-3" }, r0 = { class: "font-tusker-7600 text-2xl leading-none uppercase" }, i0 = {
	key: 2,
	class: "mx-auto max-w-sm"
}, a0 = {
	class: "mx-3 border-x-4 border-black text-black",
	"aria-label": "Floors, from the top, with the chance of stopping there"
}, o0 = { class: "min-w-0 flex-1 leading-tight" }, s0 = {
	key: 0,
	class: "block font-tusker-7600 text-xl leading-none uppercase"
}, c0 = {
	key: 1,
	class: "block text-xs"
}, l0 = {
	key: 2,
	class: "text-lg tabular-nums"
}, u0 = {
	key: 0,
	class: "font-tusker-7600 text-2xl leading-none tabular-nums"
}, d0 = { class: "w-14 text-right text-sm tabular-nums" }, f0 = /* @__PURE__ */ to({
	__name: "PrizeSheet",
	props: { bet: {} },
	emits: ["close"],
	setup(e) {
		let t = e, n = [
			"Symbols",
			"Bonuses",
			"Mansion"
		], r = /* @__PURE__ */ V("Symbols"), i = [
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
		}, s = s_.reduce((e, t) => e + t.weight, 0), c = (e) => e.toLocaleString("en-CA"), l = [...s_].reverse().map(({ prize: e, weight: n }) => {
			let r = c_(e);
			return {
				prize: e,
				name: r ? T_[e] : typeof e == "string" ? e : "",
				perk: r ? a[e] : "",
				won: r ? "" : c(l_(e) * t.bet),
				color: r ? "bg-purpley" : typeof e == "string" ? o[e] : "bg-[#fff1cf]",
				chance: `${Number((n / s * 100).toPrecision(2))}%`
			};
		});
		return (t, a) => (W(), G("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: a[2] ||= sm((e) => t.$emit("close"), ["self"])
		}, [K("div", l1, [
			K("div", u1, [K("div", null, [a[3] ||= K("h2", { class: "font-tusker-7600 text-3xl leading-none text-yellowy uppercase [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill]" }, "Prizes", -1), K("p", d1, "In coins, for a bet of " + z(e.bet), 1)]), K("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black bg-white px-4 font-black text-black",
				onClick: a[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			K("div", f1, [(W(), G(U, null, is(n, (e) => K("button", {
				key: e,
				type: "button",
				role: "tab",
				class: P(["min-h-11 rounded-xl font-black", r.value === e ? "bg-yellowy text-black" : "text-white"]),
				"aria-selected": r.value === e,
				onClick: (t) => r.value = e
			}, z(e), 11, p1)), 64))]),
			(W(), G("div", {
				key: r.value,
				role: "tabpanel",
				"aria-label": r.value,
				class: "mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] font-bold"
			}, [r.value === "Symbols" ? (W(), G(U, { key: 0 }, [
				K("div", h1, [K("table", g1, [K("thead", _1, [K("tr", null, [a[4] ||= K("th", { class: "py-1.5 pl-3 text-left text-sm" }, "Reels in a row", -1), (W(), G(U, null, is(3, (e) => K("th", {
					key: e,
					class: "w-[22%] font-tusker-7600 text-xl font-normal"
				}, z(e + 2), 1)), 64))])]), K("tbody", null, [(W(!0), G(U, null, is(H(a_), (t, n) => (W(), G("tr", {
					key: n,
					class: "border-t-2 border-[#8a4f2a]/25 first:border-t-0"
				}, [K("td", v1, [q(c1, {
					symbol: n,
					class: "size-11"
				}, null, 8, ["symbol"])]), (W(!0), G(U, null, is(t, (t, n) => (W(), G("td", {
					key: n,
					class: P(n === 2 ? "font-tusker-7600 text-2xl" : "text-lg")
				}, z(c(t * e.bet / 10)), 3))), 128))]))), 128))])])]),
				a[6] ||= K("p", { class: "mt-3 text-sm" }, "Start from the left reel. Every way to line up a symbol pays.", -1),
				K("div", y1, [q(c1, {
					symbol: "wild",
					class: "size-14 shrink-0"
				}), a[5] ||= K("p", { class: "text-sm" }, "The wild house stands in for any symbol except hats and wolves.", -1)])
			], 64)) : r.value === "Bonuses" ? (W(), G(U, { key: 1 }, [
				K("section", b1, [
					K("div", x1, [q(c1, {
						symbol: "hat",
						class: "size-14 shrink-0"
					}), K("div", null, [K("h3", S1, z(H(6)) + " hats", 1), K("p", null, z(H(6)) + " free spins", 1)])]),
					a[8] ||= K("p", { class: "mt-2 text-sm" }, "Each hat upgrades the house on its spot:", -1),
					K("ol", C1, [(W(), G(U, null, is(i, (e) => K("li", { key: e.name }, [(W(), G("svg", w1, [
						K("path", {
							d: "M10 22h40v23H10z",
							fill: e.color
						}, null, 8, T1),
						K("path", {
							d: "M4 23 30 4l26 19z",
							fill: e.color
						}, null, 8, E1),
						a[7] ||= K("path", {
							d: "M25 31h10v14H25z",
							fill: "#3a1d0c"
						}, null, -1)
					])), J(" " + z(e.name), 1)])), 64))]),
					a[9] ||= K("p", { class: "mt-2 text-sm" }, "Then the wolf blows them all down, and you win what's inside. Better houses hide bigger prizes.", -1),
					K("p", e0, z(H(3)) + " hats in one free spin add another spin. The builder pig can throw in extra hats.", 1)
				]),
				K("section", t0, [
					K("div", n0, [q(c1, {
						symbol: "wolf",
						class: "size-14 shrink-0"
					}), K("div", null, [K("h3", r0, z(H(3)) + " wolves", 1), a[10] ||= K("p", null, "Mansion climb", -1)])]),
					a[11] ||= K("p", { class: "mt-2 text-sm" }, "You win the floor where he stops. A brick house can hide another climb.", -1),
					K("button", {
						type: "button",
						class: "mt-2 min-h-11 w-full rounded-xl border-[3px] border-black bg-white font-black",
						onClick: a[1] ||= (e) => r.value = "Mansion"
					}, "See every floor")
				]),
				a[12] ||= K("p", { class: "mt-3 text-sm" }, "About 96% of all bets comes back as prizes over time. For bought bonuses, 94 to 96%.", -1)
			], 64)) : (W(), G("div", i0, [
				a[13] ||= K("svg", {
					viewBox: "0 0 320 64",
					class: "block w-full",
					"aria-hidden": "true"
				}, [
					K("path", {
						d: "M236 40V8h26v44",
						fill: "#8a4f2a",
						stroke: "#000",
						"stroke-width": "4"
					}),
					K("path", {
						d: "M4 62 160 4l156 58z",
						fill: "#c2452f",
						stroke: "#000",
						"stroke-width": "4",
						"stroke-linejoin": "round"
					}),
					K("circle", {
						cx: "160",
						cy: "39",
						r: "11",
						fill: "#ffe927",
						stroke: "#000",
						"stroke-width": "4"
					})
				], -1),
				K("ol", a0, [(W(!0), G(U, null, is(H(l), (e) => (W(), G("li", {
					key: e.prize,
					class: P(["flex items-center gap-2 border-b-[3px] border-black px-3", [e.color, e.name ? "min-h-12 py-1" : "h-9"]])
				}, [
					K("span", o0, [
						e.name ? (W(), G("span", s0, z(e.name), 1)) : Y("", !0),
						e.perk ? (W(), G("span", c0, z(e.perk), 1)) : Y("", !0),
						e.name ? Y("", !0) : (W(), G("span", l0, z(e.won), 1))
					]),
					e.name && e.won ? (W(), G("span", u0, z(e.won), 1)) : Y("", !0),
					K("span", d0, z(e.chance), 1)
				], 2))), 128))]),
				a[14] ||= K("div", { class: "h-3 rounded-sm border-[3px] border-black bg-[#2f7d5b]" }, null, -1),
				a[15] ||= K("p", { class: "mt-2 text-sm" }, "On the right: the chance he stops on that floor.", -1)
			]))], 8, m1))
		])]));
	}
}), p0 = { class: "flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden bg-white select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, m0 = ["aria-pressed"], h0 = { class: "w-full max-w-xs rounded-2xl border-[3px] border-black bg-white p-3 text-center font-bold shadow-cartoon" }, g0 = { class: "relative mx-auto flex w-full max-w-sm lg:col-start-2 lg:row-start-4 shrink-0 flex-col gap-3 p-4 text-center" }, _0 = { class: "flex h-20 gap-2" }, v0 = ["aria-pressed"], y0 = { class: "block text-2xl tabular-nums" }, b0 = ["disabled"], x0 = ["disabled"], S0 = .024, C0 = 25, w0 = /* @__PURE__ */ to({
	__name: "BlowTheShackPage",
	props: { api: {} },
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Match a symbol on 3 or more reels in a row, from the left.",
			"6 hard hats: free spins that build houses, then the wolf blows them down for the prizes.",
			"3 wolves: climb the mansion. The higher he gets, the more you win."
		], r = e, i = t, a = /* @__PURE__ */ V("idle"), o = /* @__PURE__ */ V(i_[0]), s = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(), l = /* @__PURE__ */ V(""), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(0), f = /* @__PURE__ */ V(!1), p = /* @__PURE__ */ V(!1), m = /* @__PURE__ */ V(!1), h = /* @__PURE__ */ V(), g = /* @__PURE__ */ V(), _ = /* @__PURE__ */ V(), v = n_(), y = [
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
		], C, w = bm(), T, E = 0, ee = !1, te = -1, D = [], O = "Good luck!", k, ne = 0, A = 0, j = "reels", re = 0, ie = 3, M, ae, oe, se = [], ce = [], le = {
			floor: 0,
			length: 0
		}, ue = 0, N = /* @__PURE__ */ new Map(), de = 0, F = 0, I = 0, fe = 0, pe = [], L = 0, R = (e) => new Promise((t) => pe.push({
			until: L + e,
			done: t
		})), me = rd(() => a.value === "spinning" ? "Stop" : a.value === "bonus" ? f.value ? "Fast!" : "Speed up" : `Spin ${o.value}`);
		function he(e, t = 1500) {
			c.value = {
				key: ++de,
				text: e
			}, clearTimeout(F), F = window.setTimeout(() => c.value = void 0, t);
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
			let e = ee || m.value, t = L + (ee ? 60 : e ? 130 : 380), n = 0, r = 0;
			x.forEach((i, a) => {
				let o = C.symbols[a];
				if (i.spinning) {
					t += ee ? 70 : ye(n, r) ? 1100 : e ? 80 : 210, i.from = i.turned, i.length = t - L, i.stopAt = t, i.to = Math.ceil(i.turned + Math.max(3, S0 * i.length / 2)), i.faces = new Map([...i.faces].filter(([e]) => e <= i.turned + 1));
					for (let [e, t] of b(o, i.to)) i.faces.set(e, t);
				}
				n += ve(o, "wolf"), r += ve(o, "hat");
			});
		}
		function xe() {
			d.value = d.value ? 0 : C0, d.value && a.value === "idle" && Se();
		}
		async function Se(e) {
			p.value = u.value = !1, a.value === "idle" && (!e && d.value && d.value--, await B(e), d.value && (await R((D.length ? 1e3 : 350) / (m.value ? 2 : 1)), d.value && a.value === "idle" && Se()));
		}
		async function B(e) {
			v.unlock(), we(), l.value = "", c.value = void 0;
			let t = d_(o.value, e);
			if (l.value = w?.refuse(t) ?? "", l.value) return d.value = 0, i("feel", "error");
			a.value = "spinning", O = "Good luck!", E = o.value, s.value -= t, T = w?.play(r_.title, t), ge(), i("feel", "light");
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
			await _e(m), p.thrown.length && await Ce(p);
			let { acts: g } = p, _ = p.won - g.reduce((e, t) => e + t.won, 0);
			(function(e, t) {
				D = e, te = -1, t && (s.value += t, T?.win(t), k = {
					to: t,
					at: L,
					length: Math.min(1400, 300 + t / E * 120)
				}, ne = 0);
			})(p.wins, _), g.length ? (a.value = "bonus", M = g[0].kind === "climb" ? "wolf" : "hat", he(`${ve(p.reels.flat(), M)} ${M === "wolf" ? "wolves" : "hats"}!`, 1600), nh(h.value, 12), v.win(!0), v.tone(90, 45, .8, .3, "sawtooth"), i("feel", "success"), await R(1700), we(), await Ee(g, t), T?.done(), f.value = !1, a.value = "idle") : (_ ? Te(_) : O = "Spin again!", T?.done(), a.value = "idle");
		}
		async function Ce(e) {
			he("Builder pig!", 1100), ce = e.thrown.map((e) => e.spot), re = L, ce.forEach((e, t) => v.tone(500 + t * 90, 900 + t * 90, .16, .12, "triangle", .1 + t * .1)), i("feel", "success"), await R(1100), x.forEach((t, n) => t.faces = b(e.reels[n], t.turned)), ce = [], nh(h.value, 6), v.tone(150, 60, .14, .3, "square");
		}
		function we() {
			k && (O = `Win ${k.to}`), k = void 0;
		}
		function Te(e) {
			let t = e / E;
			t >= 10 ? (he(t >= 50 ? "Monster win!" : "Big win!", 2200), _.value?.burst(.5, .5, t >= 50 ? 320 : 200), nh(h.value, 14), v.win(!0), i("feel", "success")) : t > 1 && (_.value?.burst(.5, .55, 24 + t * 12), v.win(), i("feel", "success"));
		}
		async function Ee(e, t) {
			ae = {
				total: 0,
				text: ""
			};
			let n = e.reduce((e, t) => e + t.won, 0);
			for (let [t, n] of e.entries()) n.kind === "climb" ? (t && (he(`Combo ${e.slice(0, t + 1).filter((e) => e.kind === "climb").length}x!`, 1300), v.win(!0)), await et(n)) : await tt(n), v.hush();
			ae.text = "Total win", s.value += n, T?.win(n), n >= Math.max(t * 1.5, E * 10) ? Te(n) : (he(`+${n}`, 1700), n > t && (_.value?.burst(.5, .4, 90), v.win()), i("feel", "success")), await R(2300), O = `Win ${n}`, ae = oe = M = void 0, D = [], ie !== 3 && (ie = 3, x.forEach((e) => e.faces.clear())), j = "reels";
		}
		async function et({ floor: e, won: t }) {
			j = "climb", re = L, ue = 0, le = {
				floor: e,
				length: 1500 + e * 260
			}, ae.text = "How high will he climb?", await R(le.length + 250);
			let { prize: n } = s_[e];
			ae.text = c_(n) ? "Let the pigs build!" : "What a view!", ae.total += t, he(c_(n) ? `${T_[n]}!` : typeof n == "number" ? `+${t}` : `${n}! +${t}`, 1600);
			let r = c_(n) || t >= E * 20;
			_.value?.burst(.5, .4, t >= E * 200 ? 400 : r ? 200 : 60), r && nh(h.value, 14), v.win(r), i("feel", "success"), await R(1800);
		}
		async function tt({ kind: e, start: t, spins: n, houses: r }) {
			j = "reels", M = void 0, D = [], oe = t.map(() => 0), se = t.map(() => -9999), ie * 5 !== t.length && (ie = t.length / 5, x.forEach((e) => e.faces.clear())), O = `${T_[e]}!`;
			let a = 6;
			ae.text = `${a} spins left`, await R(350), nt(t), await R(900);
			for (let e of n) a--, ae.text = a ? `${a} spin${a > 1 ? "s" : ""} left` : "Last spin!", O = "Hats build houses!", ge(), await R(220), await _e(e.reels), nt(e.frames), e.more && (a++, ae.text = `${a} spin${a > 1 ? "s" : ""} left`, he("+1 spin!", 900), v.win()), D = e.wins, e.won && (ae.total += e.won, O = `Win ${e.won}`, v.tick(Math.min(12, Math.round(e.won / E * 4)), .12), e.won > E && (_.value?.burst(.5, .6, Math.min(200, 20 + e.won / E * 15)), v.win(e.won >= E * 10))), await R(e.more ? 1e3 : e.won ? 800 : 350);
			j = "houses", N = /* @__PURE__ */ new Map(), ae.text = "Huff… and puff!", v.tone(120, 420, .8, .12, "sine"), await R(1e3);
			let o = [...r].sort((e, t) => oe[e.spot] - oe[t.spot]);
			for (let [e, { spot: t, prize: n, won: r }] of o.entries()) {
				let a = oe[t] === 3;
				a && (v.heartbeat(), await R(420)), N.set(t, {
					text: n === "climb" ? "Climb!" : typeof n == "number" ? `+${r}` : n.toUpperCase(),
					at: L
				}), ae.total += r, v.crowd(.25), v.tick(Math.min(e, 14), .13), i("feel", "light"), a && (nh(h.value, 6), _.value?.burst(.5, .4, n === "climb" ? 200 : 30)), typeof n == "string" && (he(n === "climb" ? "Climb again!" : `${n}! +${r}`, 1300), v.win(!0), i("feel", "success"), await R(1100)), await R(a ? 480 : 190);
			}
			v.crowd(0), await R(700);
		}
		function nt(e) {
			let t = [...e.keys()].filter((t) => e[t] !== oe[t]);
			if (!t.length) return;
			let n = t.some((t) => e[t] === 3);
			for (let e of t) se[e] = L;
			oe = [...e], t.forEach((t, n) => v.tone(240 * e[t], 90, .09, .2, "square", n * .05)), n && (v.tick(10, .14), nh(h.value, 7)), i("feel", n ? "success" : "light");
		}
		function rt(e) {
			let t = 0, n = 0;
			if (te = -1, x.forEach((r, a) => {
				let o = C?.symbols[a] ?? [];
				if (r.spinning) {
					if (!C || !r.length) {
						r.turned += S0 * e;
						return;
					}
					ye(t, n) && te < 0 && !ee && (te = a);
					let s = Math.min(1, 1 - (r.stopAt - L) / r.length);
					if (r.turned = r.from + (r.to - r.from) * (1 - (1 - s) ** 2), s < 1) return;
					r.turned = r.to, r.spinning = !1, r.landedAt = L, r.faces = b(o, r.to), v.tone(150, 60, .1, .24, "sine");
					let c = ve(o, "wolf") * 2 + ve(o, "hat");
					c && v.tick(3 + c + a, .12), ve(o, "wolf") && !oe && nh(h.value, 4), i("feel", "light");
				}
				t += ve(o, "wolf"), n += ve(o, "hat");
			}), te >= 0 ? (O = t >= 2 ? "One more wolf…" : "One more hat…", v.hum(180 + te * 40 + Math.sin(L / 60) * 14, .05), L > A && (A = L + 380, v.heartbeat(), i("feel", "light"))) : v.hush(), C && x.every((e) => !e.spinning)) {
				let { done: e } = C;
				C = void 0, te = -1, v.hush(), e();
			}
		}
		function it(e) {
			I = requestAnimationFrame(it);
			let t = Math.min(50, Math.max(0, e - fe));
			fe = e, f.value && (t *= 3), L += t;
			let n = pe.filter((e) => e.until <= L);
			if (pe = pe.filter((e) => e.until > L), n.forEach((e) => e.done()), x.some((e) => e.spinning) && rt(t), k) {
				let e = Math.min(1, (L - k.at) / k.length);
				O = `Win ${Math.round(k.to * (1 - (1 - e) ** 2))}`, e * 12 > ne && v.tick(ne++, .05), e === 1 && we();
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
				L
			];
			if (j === "climb") {
				let e = Math.min(1, (L - re) / le.length), t = le.floor * (1 - (1 - e) ** 2.4);
				Math.round(t) > ue && (ue = Math.round(t), v.tick(ue, .12), i("feel", "light")), a1(...l, t, e === 1, E, ae);
			} else if (j === "houses") {
				let e = new Map([...N].map(([e, t]) => [e, {
					text: t.text,
					for: L - t.at
				}]));
				s1(...l, {
					levels: oe,
					opened: e
				}, ae);
			} else i1(...l, {
				rows: ie,
				turned: x.map((e) => e.turned),
				symbolAt: (e, t) => x[e].faces.get(t) ?? function(e) {
					let t = S[(e % S.length + S.length) % S.length];
					return t === "wolf" && oe ? "pint" : t;
				}(t * 7 + e * 4),
				spinning: x.map((e) => e.spinning),
				landedFor: x.map((e) => L - e.landedAt),
				tense: te,
				wins: D,
				hot: M,
				frames: oe,
				builtFor: se.map((e) => L - e),
				thrown: ce,
				throwing: (L - re) / 1e3,
				sign: O,
				hud: ae
			});
		}
		function at() {
			document.hidden && (v.hush(), d.value = 0);
		}
		return _o(() => {
			I = requestAnimationFrame(it), document.addEventListener("visibilitychange", at);
		}), bo(() => {
			cancelAnimationFrame(I), clearTimeout(F), T?.leave(), document.removeEventListener("visibilitychange", at), v.close();
		}), (e, t) => (W(), G("div", p0, [
			q(e_, {
				sound: H(v),
				game: H(r_),
				"how-to": n,
				quiet: a.value === "bonus"
			}, {
				default: ia(() => [as(e.$slots, "header", {}, () => [t[10] ||= K("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Blow the Shack", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			]),
			q(rg, { keys: "Space to spin" }),
			K("div", {
				ref_key: "box",
				ref: h,
				class: "relative min-h-0 flex-1 overflow-hidden border-y-[3px] border-black lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] bg-[#0d1b46]"
			}, [
				K("canvas", {
					ref_key: "canvas",
					ref: g,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Slot machine"
				}, null, 512),
				K("p", {
					class: P(["absolute top-2 left-2 rounded-full border-[3px] border-black px-3 text-lg font-black tabular-nums", s.value > 0 ? "bg-greeny" : s.value < 0 ? "bg-reddy" : "invisible"]),
					"aria-label": "Up or down so far"
				}, z(s.value > 0 ? `+${s.value}` : s.value), 3),
				c.value ? (W(), G("p", {
					key: c.value.key,
					class: "pointer-events-none absolute inset-x-0 top-[38%] z-30 text-center",
					"aria-live": "polite"
				}, [aa((W(), G("span", { class: P(["inline-block font-tusker-7600 leading-none text-yellowy uppercase [-webkit-text-stroke:12px_#000] [paint-order:stroke_fill]", c.value.text.length > 9 ? "text-6xl" : "text-8xl"]) }, [J(z(c.value.text), 1)], 2)), [[H(ih), c.value.key]])])) : Y("", !0),
				q(ah, {
					ref_key: "confetti",
					ref: _
				}, null, 512),
				a.value === "bonus" ? Y("", !0) : (W(), G("button", {
					key: 1,
					type: "button",
					class: P(["absolute top-2 right-2 min-h-11 rounded-full border-[3px] border-black px-3 font-black", m.value ? "bg-yellowy" : "bg-white"]),
					"aria-pressed": m.value,
					onClick: t[0] ||= (e) => m.value = !m.value
				}, " Turbo ", 10, m0)),
				p.value ? (W(), G("div", {
					key: 2,
					class: "absolute inset-0 z-30 flex items-center justify-center bg-black/60 p-4",
					role: "dialog",
					"aria-label": "Buy a bonus",
					onClick: t[4] ||= sm((e) => p.value = !1, ["self"])
				}, [K("div", h0, [
					t[11] ||= K("p", { class: "font-tusker-7600 text-3xl uppercase" }, "Buy a bonus?", -1),
					t[12] ||= K("p", { class: "text-sm" }, "It can pay less than it costs.", -1),
					K("button", {
						type: "button",
						class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-yellowy text-lg font-black",
						onClick: t[1] ||= (e) => Se("free")
					}, " Free spins for " + z(H(d_)(o.value, "free")), 1),
					K("button", {
						type: "button",
						class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-pinky text-lg font-black",
						onClick: t[2] ||= (e) => Se("climb")
					}, " Mansion climb for " + z(H(d_)(o.value, "climb")), 1),
					K("button", {
						type: "button",
						class: "mt-1 min-h-11 w-full font-black",
						onClick: t[3] ||= (e) => p.value = !1
					}, "No thanks")
				])])) : Y("", !0)
			], 512),
			K("div", g0, [
				q(sh, { text: l.value }, null, 8, ["text"]),
				q(eh, {
					modelValue: o.value,
					"onUpdate:modelValue": t[6] ||= (e) => o.value = e,
					bets: H(i_),
					disabled: a.value !== "idle" || d.value > 0
				}, {
					default: ia(() => [K("button", {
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
				K("div", _0, [
					K("button", {
						type: "button",
						class: P(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5", d.value ? "bg-reddy" : "bg-white"]),
						"aria-pressed": d.value > 0,
						onClick: xe
					}, [d.value ? (W(), G(U, { key: 0 }, [K("span", y0, z(d.value), 1), t[13] ||= K("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (W(), G(U, { key: 1 }, [t[14] ||= J("Auto", -1), K("span", { class: "block text-xs" }, z(C0) + " spins")], 64))], 10, v0),
					K("button", {
						type: "button",
						class: P(["min-w-0 flex-1 rounded-2xl border-[3px] border-black font-tusker-7600 text-3xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50", a.value === "spinning" ? "bg-reddy" : "bg-yellowy"]),
						disabled: a.value === "bonus" && f.value,
						"data-key": "Space",
						onClick: t[7] ||= (e) => (a.value === "spinning" ? (ee = !0, be()) : a.value === "bonus" ? f.value = !0 : Se(), void 0)
					}, z(me.value), 11, b0),
					K("button", {
						type: "button",
						class: "w-18 shrink-0 rounded-2xl border-[3px] border-black bg-pinky leading-tight font-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
						disabled: a.value !== "idle" || d.value > 0,
						onClick: t[8] ||= (e) => p.value = !0
					}, [...t[15] ||= [J(" Buy", -1), K("span", { class: "block text-xs" }, "bonus", -1)]], 8, x0)
				])
			]),
			u.value ? (W(), eu(f0, {
				key: 0,
				bet: o.value,
				onClose: t[9] ||= (e) => u.value = !1
			}, null, 8, ["bet"])) : Y("", !0)
		]));
	}
});
// new-games/club.ts
function T0(e) {
	let t = (e) => {
		let t = n.data;
		return !n.pending || !t ? e : {
			...e,
			wins: e.wins.filter((e) => !e.mine || t.wins.some((t) => t.id === e.id)),
			week: t.week,
			best: t.best
		};
	}, n = vm({
		state: async () => t(await e.state()),
		react: async (...n) => t(await e.react(...n))
	});
	return n;
}
// new-games/nullo-crash/backdrop.ts
function E0(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var ev = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), tv = () => ev.matches, nv = [
	10,
	20,
	50,
	100
], rv = [
	"🔥",
	"😱",
	"🐔"
], iv = 5e3, av = [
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
], ov = .95, sv = 15e-5, cv = [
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
function lv(e, t) {
	let n = cv.findIndex((e) => e.id === t);
	if (n < 0) return !1;
	let r = Math.imul(e, 0x9e3779b1) ^ Math.imul(n + 1, 0x85ebca6b);
	return r = Math.imul(r ^ r >>> 16, 569420461), (((r = Math.imul(r ^ r >>> 15, 0x735a2d97)) ^ r >>> 15) >>> 0) / 2 ** 32 < cv[n].chance;
}
var uv = 2200, dv = {
	each: 60,
	once: 20,
	full: 20,
	more: 8
}, fv = 4800, pv = [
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
], mv = (e) => pv.find((t) => e < t.to) ?? pv[4], hv = (e) => e >= 10 ? 5 : e >= 5 ? 3 : e >= 2 ? 2 : 1, gv = (e) => sv * Math.max(0, e);
function _v(e) {
	return Math.min(50, Math.floor(Math.exp(gv(e)) * 100 + 1e-9) / 100);
}
var vv = [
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
], yv = (e, t) => Math.abs(Math.log(e / t)) < .1, bv = (e) => e % 5 == 3, xv = (e) => Math.log(e) / sv, Sv = (e, t, n) => ({
	id: `crash-${e}`,
	tier: t,
	title: n,
	detail: e < 50 ? `Bail out at ${e}x or higher` : "Ride all the way to the Moon, at 50x",
	of: "best",
	need: e
}), Cv = (e, t, n, r) => ({
	id: `crash-crew-${e}`,
	tier: t,
	title: n,
	detail: r,
	of: "met",
	need: e
}), wv = [
	Sv(2, "uncommon", "Double"),
	Sv(5, "uncommon", "Edge of Space"),
	Cv(5, "rare", "Good Company", "Meet 5 friends on the way up"),
	Sv(10, "rare", "Space Station"),
	Sv(20, "epic", "Asteroid Belt"),
	Sv(30, "epic", "Comet Chaser"),
	Sv(50, "lore", "Brand on the Moon"),
	Cv(cv.length, "gooner", "Full Crew", `Meet all ${cv.length} friends, Sim on the Moon too`)
], Tv = {
	id: "crash-card",
	tier: "crown",
	title: "Brand Card",
	detail: "Reach every Nullo Crash milestone",
	card: "brand-crash"
}, Ev = {
	id: "secret-crash",
	title: "Close Call",
	detail: "Bailed out at 2x or higher, less than a tenth of a second before the bang",
	from: 2,
	ms: 100
}, ey = (e, t) => Math.min(e.need, Math.floor(t[e.of])), ty = {
	role: "dialog",
	"aria-label": "Your crew",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
}, ny = { class: "flex items-center justify-between" }, ry = { class: "font-tusker-7600 text-[1.7rem] whitespace-nowrap uppercase max-[359px]:text-xl" }, iy = { class: "mt-3 grid grid-cols-3 gap-2" }, ay = { class: "flex h-20 w-full items-end justify-center pt-1.5" }, oy = ["src"], sy = { class: "w-full border-t-[3px] border-black bg-white pt-1 leading-tight font-black" }, cy = { class: "-mb-1 w-full bg-white pb-1 text-xs font-bold text-black/60" }, ly = { class: "mt-1 divide-y-2 divide-black/10 rounded-2xl border-[3px] border-black" }, uy = { class: "min-w-0 flex-1 leading-tight" }, dy = { class: "font-black" }, fy = { class: "block text-xs font-bold text-black/60" }, py = { class: "shrink-0 font-black tabular-nums" }, my = { class: "mt-4 font-tusker-7600 text-xl whitespace-nowrap uppercase" }, hy = {
	key: 0,
	class: "mt-1 divide-y-2 divide-black/10 rounded-2xl border-[3px] border-black"
}, gy = { class: "w-6 font-black" }, _y = { class: "min-w-0 flex-1 truncate" }, vy = { class: "font-black tabular-nums" }, yy = {
	key: 1,
	class: "mt-1 font-bold"
}, by = /* @__PURE__ */ to({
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
		return (t, r) => (W(), G("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: r[1] ||= sm((e) => t.$emit("close"), ["self"])
		}, [K("div", ty, [
			K("div", ny, [K("h2", ry, z(e.album ? `Your crew ${H(cv).filter((e) => n(e.id)).length}/${H(cv).length}` : "Landings"), 1), K("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			e.album ? (W(), G(U, { key: 0 }, [r[2] ||= K("p", { class: "mt-1 text-sm font-bold text-black/60" }, "Everyone has their own odds of showing up. Tap them when you fly past, while you're still aboard.", -1), K("ul", iy, [(W(!0), G(U, null, is(H(cv), (t) => (W(), G("li", {
				key: t.id,
				class: P(["flex flex-col items-center overflow-hidden rounded-2xl border-[3px] border-black pb-1 text-center", n(t.id) ? "bg-yellowy" : "bg-black/10"])
			}, [
				K("span", ay, [e.photos[t.id] ? (W(), G("img", {
					key: 0,
					src: e.photos[t.id],
					alt: "",
					class: P(["max-h-full max-w-[85%] object-contain", !n(t.id) && "opacity-25 brightness-0"])
				}, null, 10, oy)) : Y("", !0)]),
				K("b", sy, z(n(t.id) ? t.name : "?"), 1),
				K("span", cy, z(t.at === H(50) ? "on the Moon" : `${t.at}x · ${Math.round(t.chance * 100)}%`) + z(n(t.id) > 1 ? ` · ×${n(t.id)}` : ""), 1)
			], 2))), 128))])], 64)) : Y("", !0),
			e.progress ? (W(), G(U, { key: 1 }, [
				r[3] ||= K("h3", { class: "mt-4 font-tusker-7600 text-xl whitespace-nowrap uppercase" }, "Milestones", -1),
				r[4] ||= K("p", { class: "text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
				K("ul", ly, [(W(!0), G(U, null, is(H(wv).filter((t) => e.album || t.of === "best"), (t) => (W(), G("li", {
					key: t.id,
					class: P(["flex items-center gap-2 px-3 py-1.5", H(ey)(t, e.progress) >= t.need && "bg-greeny first:rounded-t-xl last:rounded-b-xl"])
				}, [K("span", uy, [K("b", dy, z(t.title), 1), K("span", fy, z(t.detail), 1)]), K("b", py, z(H(ey)(t, e.progress) >= t.need ? "Done" : `${H(ey)(t, e.progress)}/${t.need}`), 1)], 2))), 128))])
			], 64)) : Y("", !0),
			e.landings ? (W(), G(U, { key: 2 }, [
				K("h3", my, z(e.album ? "Best landers this week" : "This week"), 1),
				e.crew.week.length ? (W(), G("ol", hy, [(W(!0), G(U, null, is(e.crew.week, (e, t) => (W(), G("li", {
					key: t,
					class: P(["flex items-center gap-2 px-3 py-1.5 font-bold", e.mine && "bg-yellowy first:rounded-t-xl last:rounded-b-xl"])
				}, [
					K("span", gy, z(t + 1), 1),
					K("span", _y, z(e.mine ? "You" : e.name), 1),
					K("span", vy, z(e.points) + " " + z(e.points === 1 ? "point" : "points"), 1)
				], 2))), 128))])) : (W(), G("p", yy, "Nobody landed yet. Bail out, then steer into the spa.")),
				r[5] ||= K("p", { class: "mt-2 text-sm font-bold text-black/60" }, "Spa 10, deck 3, grass 1. Double from 2x, triple from 5x, five times from 10x. Only points, no coins.", -1)
			], 64)) : Y("", !0)
		])]));
	}
}), xy = {
	id: "nullo-crash",
	title: "Nullo Crash",
	route: "/nullo-crash"
}, Sy = (e) => {
	let t = Math.sin(e * 12.9898 + 4.1) * 43758.5453;
	return t - Math.floor(t);
}, Cy = 6;
function wy(e, t) {
	let n = Math.min(.9999, Math.max(0, t)) * Cy, r = Math.floor(n), i = (t) => Sy(e * 31 + t) * 2 - 1, a = Math.min(1, (n - r) * 2.5);
	return (r ? i(r - 1) : 0) * (1 - a) + i(r) * a;
}
var Ty = (e) => ({
	t: 0,
	x: 20 + Sy(e * 17 + 5) * 170,
	v: 0
});
function Ey(e, t, n, r) {
	for (let i = r; i > 0; i -= 8) {
		let r = Math.min(8, i) / 1e3;
		e.v += (Math.max(-1, Math.min(1, n)) * 380 + wy(t, e.t) * 250 - e.v * 1.5) * r, e.x = Math.max(-215, Math.min(225, e.x + e.v * r)), e.t = Math.min(1, e.t + r * 1e3 / fv);
	}
}
// new-games/nullo-crash/art.ts
var e2 = 3, t2 = "#000";
function n2(e) {
	t2 = "#1d14321f";
	try {
		return e();
	} finally {
		t2 = "#000";
	}
}
var r2 = "#6b3f2a";
function i2(e, t, n, r, i, a = e2) {
	let o = document.createElement("canvas");
	o.width = Math.ceil(n * a), o.height = Math.ceil(r * a);
	let s = o.getContext("2d");
	return s.scale(a, a), s.translate(-e, -t), s.lineJoin = s.lineCap = "round", s.strokeStyle = t2, i(s), {
		el: o,
		x: e,
		y: t,
		w: n,
		h: r
	};
}
function a2(e, t, n = 0, r = 0, i = 1) {
	e.drawImage(t.el, n + t.x * i, r + t.y * i, t.w * i, t.h * i);
}
function X(e, t, n, r = 0) {
	e.beginPath();
	for (let [t, r] of n) e.lineTo(t, r);
	e.closePath(), e.fillStyle = t, e.fill(), r && (e.lineWidth = r, e.stroke());
}
function Z(e, t, n, ...r) {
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
var Q = (e) => {
	let t = Math.sin(e * 127.1 + 11.7) * 43758.5453;
	return t - Math.floor(t);
}, c2 = () => i2(-164, -205, 314, 220, (e) => {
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
		e.fillStyle = s2(e, 0, n, 0, n + i, "#fff3b0", "#ffb93b"), e.fillRect(t, n, r, i), e.lineWidth = 3, e.strokeRect(t, n, r, i), Z(e, r2, 2, [[t + r / 2, n], [t + r / 2, n + i]], [[t, n + i / 2], [t + r, n + i / 2]]);
	};
	Z(e, t2, 11, [[60, -110], [60, -150]]), Z(e, "#8d95a5", 6, [[60, -110], [60, -150]]), X(e, "#6b7384", [
		[47, -151],
		[60, -163],
		[73, -151]
	], 3);
	let n = s2(e, 0, -80, 0, 0, "#8a4a2c", "#b06a3a");
	X(e, n, [
		[-24, -80],
		[128, -80],
		[128, 0],
		[-24, 0]
	], 3), Z(e, "#00000055", 2, [[-24, -20], [127, -20]], [[-24, -40], [127, -40]], [[-24, -60], [127, -60]]), X(e, s2(e, 0, -124, 0, -72, "#59405f", "#3d2b4a"), [
		[-50, -124],
		[124, -124],
		[138, -72],
		[-14, -72]
	], 3.5), Z(e, "#00000066", 2, [[-34, -107], [128, -107]], [[-16, -90], [133, -90]]);
	let r = (e, t) => [e + (t + 124) * .2, t];
	for (let t = 6; t < 100; t += 25) X(e, s2(e, t, -118, t + 24, -79, "#4f8fe0", "#1c3f8c"), [
		r(t, -118),
		r(t + 23, -118),
		r(t + 23, -79),
		r(t, -79)
	], 2.4), Z(e, "#a9cdf5", 1, ...[1, 2].map((e) => [r(t + 23 * e / 3, -117), r(t + 23 * e / 3, -80)]), ...[
		1,
		2,
		3
	].map((e) => [r(t + 1, -118 + 39 * e / 4), r(t + 22, -118 + 39 * e / 4)]));
	t(26, -56, 32, 28), t(80, -56, 32, 28), X(e, n, [
		[-120, -78],
		[-66, -128],
		[-12, -78],
		[-12, -8],
		[-120, -8]
	], 3), Z(e, "#00000055", 2, [[-119, -28], [-13, -28]], [[-119, -50], [-13, -50]], [[-119, -72], [-13, -72]], [[-96, -95], [-36, -95]]), Z(e, t2, 17, [
		[-134, -73],
		[-66, -137],
		[2, -73]
	]), Z(e, "#59405f", 10.5, [
		[-134, -73],
		[-66, -137],
		[2, -73]
	]), e.fillStyle = "#5fd0b4", e.fillRect(-79, -62, 26, 54), e.lineWidth = 3, e.strokeRect(-79, -62, 26, 54), o2(e, "#ffe927", -59, -34, 2.6, 1.5), t(-113, -62, 24, 24), t(-43, -62, 24, 24), e.restore();
	let i = 4.5;
	for (let [t, n] of [[-126, -1], [0, 1]]) {
		let r = (r, i) => X(e, i, [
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
		for (let { from: t, to: n, y: r } of a) X(e, "#d9a064", [
			[t, r],
			[n, r],
			[n, r - i],
			[t, r - i]
		], 1.2);
		r(0, "#a5672f");
		for (let { from: t, to: n, y: r } of a) X(e, "#f2c78d", [
			[t, r - .5],
			[n, r - .5],
			[n, r + 2.6],
			[t, r + 2.6]
		], 1.2);
	}
	X(e, "#c98a4f", [
		[-128, -35],
		[2, -35],
		[2, -25],
		[-128, -25]
	], 3);
}), l2 = {
	x: -110,
	y: 15,
	pipe: {
		x: -96,
		y: -58
	}
}, u2 = () => i2(-170, -74, 285, 156, (e) => {
	let t = "#c98a4f", n = "#8a5630";
	for (let t of [
		-50,
		0,
		50,
		96
	]) e.fillStyle = n, e.lineWidth = 2.5, e.fillRect(t - 4, 62, 8, 15), e.strokeRect(t - 4, 62, 8, 15);
	X(e, t, [
		[-54, 22],
		[96, 22],
		[106, 60],
		[-60, 60]
	], 3), Z(e, "#00000045", 1.6, [[-55, 30], [98, 30]], [[-57, 39], [101, 39]], [[-58, 49], [103, 49]]), X(e, n, [
		[-60, 60],
		[106, 60],
		[106, 68],
		[-60, 68]
	], 3), e.save(), e.translate(-17, 15), e.scale(.85, .85);
	let r = (t, n, r) => {
		e.fillStyle = r ? "#a86c39" : "#b97a42", e.lineWidth = 2.2, r ? (e.fillRect(t - 7, n - 26, 14, 20), e.strokeRect(t - 7, n - 26, 14, 20), Z(e, r2, 1.6, [[t - 2.3, n - 25], [t - 2.3, n - 7]], [[t + 2.3, n - 25], [t + 2.3, n - 7]])) : (Z(e, r2, 3.6, [[t - 7, n - 8], [t - 8, n + 4]], [[t + 7, n - 8], [t + 8, n + 4]]), e.fillRect(t - 9, n - 27, 18, 19), e.strokeRect(t - 9, n - 27, 18, 19), Z(e, r2, 1.6, [[t - 3, n - 26], [t - 3, n - 9]], [[t + 3, n - 26], [t + 3, n - 9]]));
	};
	for (let e of [
		-4,
		26,
		56,
		86
	]) r(e, 22, !0);
	for (let t of [-18, 104]) Z(e, t2, 7, [[t, 18], [t, 37]]);
	for (let t of [-18, 104]) Z(e, n, 3, [[t, 18], [t, 37]]);
	X(e, "#e0a565", [
		[-22, 8],
		[108, 8],
		[116, 20],
		[-30, 20]
	], 2.6), Z(e, "#00000040", 1.5, [[-26, 14], [112, 14]]), X(e, n, [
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
	let { x: i, y: a, pipe: o } = l2;
	Z(e, t2, 10, [[o.x, a], [o.x, o.y]]), Z(e, "#8d95a5", 5.5, [[o.x, a], [o.x, o.y]]), X(e, "#6b7384", [
		[o.x - 11, o.y],
		[o.x, o.y - 10],
		[o.x + 11, o.y]
	], 2.5);
	let [s, c, l] = [
		45,
		13,
		30
	];
	e.beginPath(), e.moveTo(i - s, a), e.lineTo(i - s + 2, a + l), e.quadraticCurveTo(i, a + l + c * 1.7, i + s - 2, a + l), e.lineTo(i + s, a), e.closePath(), e.fillStyle = s2(e, i - s, 0, i + s, 0, "#8f4f26", "#d9914f", "#e0a05c", "#8a4a24"), e.fill(), e.lineWidth = 3, e.stroke();
	for (let t = -3; t <= 3; t++) {
		let n = i + Math.sin(t * .42) * s, r = c * Math.cos(t * .42);
		Z(e, "#4a230c", 1.8, [[n, a + r], [n, a + l + r * .8]]);
	}
	for (let [t, n] of [[t2, 6.5], ["#9aa4b5", 3.2]]) e.strokeStyle = t, e.lineWidth = n, e.beginPath(), e.moveTo(i - s + 1, a + 17), e.quadraticCurveTo(i, a + 17 + c * 1.8, i + s - 1, a + 17), e.stroke();
	e.strokeStyle = t2, e.beginPath(), e.ellipse(i, a, s, c, 0, 0, Math.PI * 2), e.fillStyle = "#e0a565", e.fill(), e.lineWidth = 3, e.stroke(), e.beginPath(), e.ellipse(i, a + 1, s - 7, c - 4, 0, 0, Math.PI * 2), e.fillStyle = "#5cc4d8", e.fill(), e.lineWidth = 2, e.stroke(), Z(e, "#d9fbff", 2, [[i - 18, a], [i - 6, a + 2]], [[i + 6, a - 1], [i + 17, a + 1]]);
	for (let t of [-114, -84]) e.fillStyle = n, e.lineWidth = 2.5, e.fillRect(t - 4, 62, 8, 15), e.strokeRect(t - 4, 62, 8, 15);
	X(e, t, [
		[-119, 48],
		[-50, 48],
		[-50, 60],
		[-122, 60]
	]), X(e, n, [
		[-122, 60],
		[-50, 60],
		[-50, 68],
		[-122, 68]
	]), Z(e, "#00000045", 1.6, [[-119, 54], [-50, 54]]), Z(e, t2, 3, [
		[-58, 48],
		[-119, 48],
		[-122, 60],
		[-122, 68],
		[-50, 68]
	], [[-122, 60], [-50, 60]]);
}), d2 = (e, t, n) => i2(0, -16, e, t + 20, (r) => {
	let i = Array.from({ length: Math.round(e * t / (n ? 420 : 190)) }, (n, r) => ({
		x: Q(r + 801) * e,
		y: Q(r + 1907) * t,
		i: r
	}));
	i.sort((e, t) => e.y - t.y);
	for (let { x: e, y: a, i: o } of i) {
		let i = (3.5 + a / t * 4.5) * (n ? 1.5 : 1) * (.7 + Q(o + 33) * .6), s = [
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
		]) Z(r, s, i * .24, [[e + t * i * .4, a], [e + t * i, a - i * (1.25 - Math.abs(t) * .5)]]);
		o % 9 == 0 && o2(r, [
			"#ffe9a8",
			"#f4b6d8",
			"#ffffff"
		][o / 9 % 3], e + i * .2, a - i * 1.3, i * .2, 0);
	}
}, 2);
function f2(e, t, n, r, i, a) {
	for (let o = 0; o < 6; o++) {
		let s = (o - 2.5) * .17 + (Q(a * 7 + o) - .5) * .25, c = r * (.65 + Q(a * 5 + o + 9) * .45), l = [t + s * c, n - c];
		e.strokeStyle = [
			"#2f6e53",
			"#438a63",
			"#579a69",
			"#3a7c5b",
			"#6aa871"
		][(a + o) % 5], e.lineWidth = 1.7 * i, e.beginPath(), e.moveTo(t + (o - 2.5) * 1.3 * i, n), e.quadraticCurveTo(t + s * c * .25, n - c * .6, l[0], l[1]), e.stroke(), o === 2 && a % 3 == 0 && Z(e, "#a9b27c", 2.4 * i, [l, [l[0] - s * 5 * i, l[1] + 5 * i]]);
	}
	e.strokeStyle = t2;
}
var p2 = (e, t, n, r, i, a) => i2(0, -70, e, t(0) + 140, (o) => {
	let s = (e, t) => i.every(([n, r], o) => {
		let [s, c] = i[Math.max(0, o - 1)], l = (n - s) ** 2 + (r - c) ** 2 || 1, u = Math.min(1, Math.max(0, ((e - s) * (n - s) + (t - c) * (r - c)) / l));
		return Math.hypot(e - s - (n - s) * u, t - c - (r - c) * u) > a;
	}), c = Array.from({ length: Math.round(e / n * .75) }, (n, i) => {
		let a = Q(i + 1201) * e;
		return {
			x: a,
			y: r(a) + Q(i + 1301) ** .7 * (t(a) - r(a)),
			i
		};
	}).filter(({ x: e, y: t }) => s(e, t));
	c.sort((e, t) => e.y - t.y);
	for (let { x: e, y: t, i: r } of c) f2(o, e, t, (17 + Q(r + 1401) * 15) * n, n, r);
}, 2);
function m2(e, t, n, r, i) {
	let a = .95 + Q(i + 3) * .6, o = .6 + Q(i + 6) * .45, s = Array.from({ length: 9 }, (e, s) => {
		let c = s / 9 * Math.PI * 2 + Q(i + 1), l = r * (.66 + Q(i * 9 + s) * .52);
		return [t + Math.cos(c) * l * a, n + Math.sin(c) * l * o];
	}), [c, l] = [
		["#a199b3", "#6a6484"],
		["#958dab", "#615b7b"],
		["#aaa0b4", "#726a88"],
		["#8b85a3", "#5c5677"]
	][Math.floor(Q(i + 5) * 4)];
	X(e, s2(e, t, n - r * o, t + r * .4, n + r * o, c, l), s, 2.6);
	let u = [t + (Q(i + 11) - .5) * r * .5, n - r * o * .15], d = s.filter(([, e]) => e < n - r * o * .2);
	if (d.length > 1 && X(e, "#ffffff30", [...d, u]), Z(e, "#00000026", 1.6, [u, s[1]], [u, s[4]]), r < 30) return;
	X(e, "#00000026", [
		s[1],
		s[2],
		s[3],
		s[4],
		u
	]), X(e, "#ffffff1c", [
		s[4],
		s[5],
		u
	]), Z(e, "#00000020", 1.6, [u, s[7]], [u, s[2]]);
	let f = [(u[0] + s[2][0]) / 2, (u[1] + s[2][1]) / 2];
	Z(e, "#00000026", 1.6, [
		f,
		[f[0] + r * .2, f[1] - r * .12],
		[f[0] + r * .34, f[1] - r * .02]
	]);
	for (let t = 0; t < 9; t++) {
		let n = Q(i + t + 60), [a, o] = [s[5 + t % 3], s[6 + t % 3]];
		o2(e, [
			"#5d9a68",
			"#7dbb6c",
			"#4a8560"
		][t % 3], a[0] + (o[0] - a[0]) * n, a[1] + (o[1] - a[1]) * n + r * .07, r * (.035 + Q(i + t + 80) * .045));
	}
}
var h2 = (e, t, n, r, i) => {
	let a = 0;
	for (let t = 0; t <= e; t += 8) a = Math.max(a, r(t));
	return i2(0, -t - 60, e, t + a + 96, (o) => {
		let s = n ? 1.5 : 1, c = [];
		for (let n = -10; n <= e + 10; n += 8) c.push([n, i(n) - t + 5 * s]);
		for (let t = e + 5; t > -10; t -= 8) c.push([t, r(t) - 3]);
		X(o, "#6d6785", c);
		for (let n = -t - 24 * s, c = 0; n < a; c++) {
			let a = (5 + Math.max(0, Math.min(1.5, (n + t) / (t + 30))) * 8) * s;
			for (let l = -1; l * a * 2.1 < e + 30; l++) {
				let e = c * 97 + l, u = l * a * 2.1 + Q(e) * a * 1.6, d = n + Q(e + 7) * 5;
				if (d > r(u) - a * .2) continue;
				let f = (d - i(u) + t) / (16 * s);
				if (f < 1 && Q(e + 77) > .12 + Math.max(0, f + .5) * .6) continue;
				let p = a * (.62 + Q(e + 3) * .6), m = Array.from({ length: 8 }, (e, t) => {
					let n = t / 8 * Math.PI * 2 + .3, r = p * (.78 + Q(t + u) * .42);
					return [u + Math.cos(n) * r * 1.15, d + Math.sin(n) * r * .72];
				});
				X(o, [
					"#79738f",
					"#827b97",
					"#726c88",
					"#8a829c"
				][Math.floor(Q(e + 5) * 4)], m, p > 8 ? 2.2 : 1.5), Z(o, "#ffffff1f", p * .16, [[u - p * .55, d - p * .28], [u + p * .1, d - p * .42]]);
			}
			n += 4 + a * .42;
		}
		let l = Array.from({ length: Math.round(e / (7 * s)) }, (n, r) => {
			let a = Q(r + 1601) * e;
			return {
				x: a,
				y: i(a) - t + (Q(r + 1701) ** 1.6 * 30 - 3) * s,
				i: r
			};
		}).filter(({ x: e, y: t }) => t < r(e) - 12 * s);
		l.sort((e, t) => e.y - t.y);
		for (let { x: e, y: t, i: r } of l) f2(o, e, t, (9 + Q(r + 1801) * 9) * s * (n ? .95 : .8), s * (n ? .9 : .8), r);
		let u = [];
		for (let t = 0; t < e / (n ? 13 : 8); t++) {
			let n = Q(t + 501) * e, i = r(n), a = (11 + Q(t + 521) * 13) * s, o = 26 * s + Q(t + 541) * (i - 26 * s);
			i > 45 * s ? u.push({
				x: n,
				y: o,
				r: a,
				n: t,
				wet: !1
			}) : t % 5 == 0 && u.push({
				x: n,
				y: i + (26 + Q(t + 561) * 22) * s,
				r: a * .55,
				n: t,
				wet: !0
			});
		}
		let d = n ? 128 : 58;
		for (let t = 0; t * d < e; t++) {
			let e = t + 900, i = t * d + Q(e) * d * .5, a = r(i), o = (33 + Q(e + 40) * 20) * (n ? 1.4 : .72);
			a <= 45 * s && u.push({
				x: i,
				y: a - o * (.2 + Q(e + 20) * .3),
				r: o,
				n: e,
				wet: !1
			});
		}
		u.sort((e, t) => e.y - t.y);
		for (let { x: e, y: t, r: n, n: r, wet: i } of u) i && (o.beginPath(), o.ellipse(e, t + n * .35, n * 1.5, n * .55, 0, 0, Math.PI * 2), o.fillStyle = "#ffe9dc99", o.fill()), m2(o, e, t, n, r);
	}, 2);
};
function g2(e, t, n, r, i, a, o = !1) {
	let s = r * .4;
	e.fillStyle = i, o || e.fillRect(t - r * .03, n - r * .12, r * .06, r * .14);
	for (let o = 0; o < 4; o++) {
		let c = n - r + o * r * .19, l = s * (.42 + o * .2) / 2 + 2, u = c + r * .33;
		X(e, i, [
			[t, c],
			[t + l, u],
			[t + l * .4, u - r * .03],
			[t, u + r * .015],
			[t - l * .4, u - r * .03],
			[t - l, u]
		]), a && X(e, a, [
			[t, c + 3],
			[t - l * .86, u - 2],
			[t - l * .4, u - r * .045]
		]);
	}
}
var _2 = (e, t, n, r, i, a) => i2(0, -t * 1.25, e, t * 1.25 + 4, (o) => {
	for (let s = -1; s * n < e + n; s++) g2(o, s * n + Q(s + a) * n * .6, 3, t * (.62 + Q(s * 3 + a) * .55), r, i);
}, 2), v2 = (e, t) => {
	let n = t ? 1.5 : 1;
	return i2(-30, -165 * n, e + 30, 215 * n, (t) => {
		for (let r = 0; r < 4; r++) {
			let [i, a] = [
				["#17304a", "#214b5c"],
				["#1a3c4e", "#286058"],
				["#1d4850", "#33735f"],
				["#205550", "#418a68"]
			][r];
			for (let o = 0; o * 25 * n < e + 30; o++) {
				let e = r * 53 + o;
				g2(t, (r * 11 + o * 25 + Q(e + 71) * 15) * n, (r * 11 + Q(e + 5) * 6) * n, (96 + Q(e + 17) * 52 - r * 5) * n, i, a);
			}
		}
	}, 2);
}, y2 = () => i2(-760, -200, 620, 290, (e) => {
	for (let t = 0; t < 4; t++) {
		let [n, r] = [
			["#17304a", "#214b5c"],
			["#1a3c4e", "#286058"],
			["#1d4850", "#33735f"],
			["#205550", "#418a68"]
		][t];
		for (let i = 0; i < 19; i++) {
			let a = t * 61 + i;
			g2(e, -172 - t * 13 - i * 30 - Q(a + 301) * 14, t * 21 + Q(a + 311) * 9, 118 + Q(a + 317) * 52, n, r);
		}
	}
}, 2), b2 = () => i2(-215, -290, 450, 300, (e) => {
	for (let t = 0; t < 2; t++) {
		let [n, r] = [["#15233f", "#1f4354"], ["#17304a", "#214b5c"]][t];
		for (let i = 0; i < 13; i++) {
			let a = t * 41 + i;
			g2(e, -152 + t * 11 + i * 25 + Q(a + 601) * 10, 0, 205 - t * 14 + Q(a + 611) * 58, n, r);
		}
	}
}, 2), x2 = () => i2(-200, -250, 110, 260, (e) => {
	Z(e, "#33241f", 8, [[-148, 4], [-148, -90]]), g2(e, -148, -42, 200, "#1a3c4e", "#286058", !0);
}), S2 = () => i2(-80, -205, 64, 225, (e) => {
	Z(e, t2, 9, [[-48, 15], [-48, -110]]), Z(e, "#5b3a2b", 5, [[-48, 15], [-48, -110]]), g2(e, -48, -76, 118, "#1d4850", "#33735f", !0);
}), C2 = () => i2(-220, -230, 180, 325, (e) => {
	let t = (e) => [-168 + e * 120, -40 - e * 28 + Math.sin(e * Math.PI) * 7], n = Array.from({ length: 13 }, (e, n) => t(n / 12));
	Z(e, t2, 2.6, n), Z(e, "#f4ead8", 1.2, n);
	let r = (n, r, i) => {
		let [a, o] = t(n);
		e.save(), e.translate(a, o), e.rotate(-.15), e.scale(r, r), i(), e.fillStyle = "#ffe927";
		for (let t of [-4.5, 4.5]) e.fillRect(t - .8, -2, 1.6, 4);
		e.restore();
	};
	r(.17, 1.4, () => {
		X(e, "#ff5f5f", [
			[-6, 0],
			[6, 0],
			[7.5, 13],
			[1.2, 13],
			[0, 6],
			[-1.2, 13],
			[-7.5, 13]
		], 1.6), Z(e, "#fff", 1.4, [[-5, 2.6], [5, 2.6]]);
	}), r(.37, 1.3, () => {
		X(e, "#ffe927", [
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
		]) o2(e, "#ff7ac0", t, n, 1.1);
	}), r(.71, 1.15, () => {
		X(e, "#5fd0b4", [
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
		]) o2(e, "#fff", t, n, 1);
	}), r(.88, 1.05, () => {
		X(e, "#6fa8ff", [
			[-6, 0],
			[6, 0],
			[6.5, 4],
			[1.5, 9],
			[-1.5, 9],
			[-6.5, 4]
		], 1.6);
	}), Z(e, t2, 12, [[-168, 88], [-168, -80]]), Z(e, "#5b3a2b", 7.5, [[-168, 88], [-168, -80]]);
	for (let [t, n] of [
		[58, -1],
		[22, -1],
		[-18, -1]
	]) Z(e, "#3d2620", 3, [[-168, t], [-168 + n * 9, t - 5]]);
	g2(e, -168, -24, 190, "#205550", "#418a68", !0);
}), w2 = () => i2(-120, -34, 240, 90, (e) => {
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
	let t = (t, n) => s2(e, 0, t, 0, n, "#aab3c2", "#59617a");
	X(e, t(4, 32), [
		[0, 5],
		[34, 30],
		[25, 34],
		[0, 17],
		[-25, 34],
		[-34, 30]
	], 2.4), Z(e, "#2a2233", 5, [
		[-9, 14],
		[0, 8],
		[9, 14]
	]);
	let n = (t, n, r, i) => {
		X(e, i, [
			[t - r / 2, n],
			[t + r / 2, n],
			[t + r / 2, n + 9.5],
			[t - r / 2, n + 9.5]
		], 2.4), Z(e, "#00000050", 1.1, [[t - r / 2 + 4, n + 3.4], [t + r * .2, n + 3]], [[t - r * .15, n + 6.6], [t + r / 2 - 4, n + 6.3]]);
	}, r = (t, n) => {
		X(e, "#e3b077", [
			[t - 6, n],
			[t + 6, n],
			[t + 6, n + 9.5],
			[t - 6, n + 9.5]
		], 2.4), e.strokeStyle = "#8a5630", e.lineWidth = 1.1;
		for (let r of [1.4, 3.2]) e.beginPath(), e.ellipse(t, n + 4.8, r * 1.2, r, 0, 0, Math.PI * 2), e.stroke();
		e.strokeStyle = t2;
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
		Z(e, t2, 5.5, [[t * 38, 1], [t * 24, 27]]), Z(e, "#8d95a5", 2.6, [[t * 38, 1], [t * 24, 27]]);
	}
	X(e, "#59617a", [
		[-90, -15],
		[90, -15],
		[90, -10],
		[-90, -10]
	], 2.2), X(e, t(-10, 0), [
		[-96, -10],
		[96, -10],
		[96, -6.5],
		[-96, -6.5]
	], 2.2), X(e, "#454c63", [
		[-93, -6.5],
		[93, -6.5],
		[93, -3.5],
		[-93, -3.5]
	], 1.6), X(e, t(-4, 1), [
		[-96, -3.5],
		[96, -3.5],
		[96, 0],
		[-96, 0]
	], 2.2);
	for (let t = -88; t <= 88; t += 16) o2(e, "#d7dde8", t, -8.2, 1.1);
	for (let t of [-1, 1]) {
		for (let n = 0; n < 4; n++) X(e, n % 2 ? "#111" : "#ffe927", [
			[t * (96 - n * 5), -10],
			[t * (91 - n * 5), -10],
			[t * (91 - n * 5), -6.5],
			[t * (96 - n * 5), -6.5]
		]);
		Z(e, t2, 2, [[t * 96, -10], [t * 76, -10]], [[t * 96, -6.5], [t * 76, -6.5]]);
	}
	e.strokeStyle = t2, e.lineWidth = 4.5, e.beginPath(), e.moveTo(-98, 26), e.bezierCurveTo(-88, 46, -52, 44, -40, 38), e.bezierCurveTo(-30, 33, -26, 12, -16, -4), e.stroke(), e.strokeStyle = "#e8853b", e.lineWidth = 2, e.stroke(), e.strokeStyle = t2, X(e, "#e8453c", [
		[-114, 18],
		[-109, 13],
		[-95, 13],
		[-92, 17],
		[-92, 37],
		[-114, 37]
	], 2.4), Z(e, "#8f1f1f", 1.8, [[-110, 20], [-96, 34]], [[-96, 20], [-110, 34]]), Z(e, "#8f1f1f", 2.6, [
		[-107, 13],
		[-106, 8],
		[-99, 8],
		[-98, 13]
	]);
});
function T2(e, t, n) {
	let r = 0, i = 0;
	for (let a = 1; a < t.length; a++) {
		let [o, s] = t[a - 1], [c, l] = t[a], u = Math.hypot(c - o, (l - s) * 1.5);
		for (; i < u; i += 14 * n, r++) {
			let t = i / u;
			e.beginPath(), e.ellipse(o + (c - o) * t + (Q(r + 41) - .5) * 4 * n, s + (l - s) * t, n * (6 + Q(r) * 1.8), n * 3.5, (Q(r + 9) - .5) * .4, 0, Math.PI * 2), e.fillStyle = [
				"#b9b1c4",
				"#a39bb1",
				"#cbc2cc"
			][r % 3], e.fill(), e.strokeStyle = t2, e.lineWidth = 1.7 * n, e.stroke();
		}
		i -= u;
	}
}
var E2 = (e, t, n, r, i) => i2(0, -t, e, t + 4, (a) => {
	for (let o = 0; o * 130 < e + 260; o++) {
		let e = o * 130 - 60 + Q(o + i) * 60, s = t * (.5 + Q(o * 5 + i) * .46), c = s * 1.35;
		X(a, n, [
			[e - c, 4],
			[e, -s],
			[e + c, 4]
		]), X(a, r, [
			[e - c * .22, -s * .78],
			[e, -s],
			[e + c * .22, -s * .78],
			[e + c * .09, -s * .71],
			[e, -s * .8],
			[e - c * .1, -s * .7]
		]);
	}
}, 2), e4 = (e, t, n) => i2(-110, -62, 220, 92, (r) => {
	let i = Array.from({ length: 9 }, (e, t) => {
		let r = t / 8;
		return [
			-84 + r * 168,
			-Math.sin(r * Math.PI) * 20 + Q(t + n) * 8,
			15 + Math.sin(r * Math.PI) * 18 + Q(t * 2 + n) * 5
		];
	});
	for (let [e, n, a] of i) o2(r, t, e, n + 4, a);
	for (let [t, n, a] of i) o2(r, e, t - 1, n - 3, a * .9);
}, 2), t4 = 42, n4 = 88, r4 = {
	half: 66,
	top: -4,
	bottom: 94
}, i4 = [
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
], a4 = () => i2(-r4.half, r4.top, r4.half * 2, r4.bottom - r4.top, (e) => {
	let t = () => {
		e.beginPath(), e.moveTo(-62, 0), e.quadraticCurveTo(0, 17, 62, 0), e.quadraticCurveTo(62, 50, t4, n4), e.quadraticCurveTo(0, 97, -42, n4), e.quadraticCurveTo(-62, 50, -62, 0), e.closePath();
	};
	t(), e.fillStyle = s2(e, -62, 0, 62, 0, "#8f4f26", "#d9914f", "#e8a662", "#b86c35", "#7c4220"), e.fill(), e.save(), e.clip();
	for (let t = -3; t <= 3; t++) Z(e, "#4a230c", 2, [
		[t * 17.5, 0],
		[t * 17, 45],
		[t * 12, 100]
	]);
	for (let t = 0; t < 16; t++) {
		let n = (Q(t) - .5) * 110, r = 14 + Q(t + 40) * 70;
		Z(e, "#4a230c55", 1.2, [[n, r], [n * .98, r + 9 + Q(t + 9) * 9]]);
	}
	for (let t of [21, 74]) for (let [n, r] of [
		[t2, 13],
		["#9aa4b5", 8],
		["#dfe6f0", 2]
	]) e.strokeStyle = n, e.lineWidth = r, e.beginPath(), e.moveTo(-70, t - (r === 2 ? 2 : 0)), e.quadraticCurveTo(0, t + 15 - (r === 2 ? 2 : 0), 70, t - (r === 2 ? 2 : 0)), e.stroke();
	e.restore(), e.save(), e.translate(0, 53), e.rotate(-.045), e.fillStyle = "#ffe927", e.lineWidth = 3, e.beginPath(), e.roundRect(-42, -13, 84, 26, 3), e.fill(), e.stroke(), e.fillStyle = "#000", e.font = "25px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("BRAND", 0, 9.5, 66), e.fillStyle = "#c9d0dc";
	for (let t of [-1, 1]) e.save(), e.translate(t * 40, -t * 12), e.rotate(.75), e.fillRect(-8, -3, 16, 6), e.restore();
	e.restore(), t(), e.lineWidth = 3.5, e.stroke();
}), o4 = () => i2(-66, -14, 132, 30, (e) => {
	e.beginPath(), e.ellipse(0, 0, 62, 11, 0, 0, Math.PI * 2), e.fillStyle = "#3a1c0c", e.fill(), e.lineWidth = 3.5, e.stroke();
}), s4 = () => i2(-4, -4, 62, 84, (e) => {
	X(e, s2(e, 0, 0, 50, 0, "#ff6161", "#c93444"), [
		[0, 0],
		[38, 34],
		[52, 76],
		[30, 66],
		[0, 56]
	], 3.5), Z(e, "#00000040", 2.5, [[9, 12], [9, 56]], [[19, 22], [19, 60]], [[29, 31], [29, 64]]);
}), c4 = () => i2(-18, -34, 36, 74, (e) => {
	e.fillStyle = "#6b7384", e.lineWidth = 3, e.fillRect(-7, -31, 14, 10), e.strokeRect(-7, -31, 14, 10), e.fillRect(-8, 24, 16, 13), e.strokeRect(-8, 24, 16, 13), e.fillStyle = s2(e, -15, 0, 15, 0, "#cfd6e2", "#ffffff", "#a9b3c4"), e.beginPath(), e.roundRect(-15, -23, 30, 50, 12), e.fill(), e.stroke(), e.fillStyle = "#ff6161", e.fillRect(-13.5, -3, 27, 9), e.lineWidth = 2, e.strokeRect(-13.5, -3, 27, 9);
}), l4 = () => i2(-26, -4, 52, 30, (e) => {
	X(e, s2(e, -20, 0, 20, 0, "#59606f", "#c3cad6", "#454b58"), [
		[-13, 0],
		[13, 0],
		[22, 22],
		[-22, 22]
	], 3.5), Z(e, "#00000060", 2, [[-16, 9], [16, 9]]);
}), u4 = (e) => i2(-r4.half, r4.top, r4.half * 2, 50, (t) => {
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
	t.lineTo(70, -10), t.closePath(), t.clip(), a2(t, e), t.restore(), Z(t, t2, 3, n);
}), d4 = (e, t = 88) => i2(-t - 4, -t * .86, t * 2 + 8, t * .98, (n) => {
	let r = t * .8, i = e.length, a = (e) => -t + e * 2 * t / i;
	for (let o = 0; o < i; o++) {
		let [i, s] = [a(o), a(o + 1)];
		n.beginPath(), n.moveTo(i, 0), n.quadraticCurveTo(i * 1.02, -r * .86, 0, -r), n.quadraticCurveTo(s * 1.02, -r * .86, s, 0), n.quadraticCurveTo((i + s) / 2, -t * .13, i, 0), n.fillStyle = e[o], n.fill(), n.lineWidth = t > 50 ? 3 : 2.5, n.stroke();
	}
});
function f4(e, [t, n, r, i], a) {
	let o = a * i / r;
	return i2(-a / 2, -o, a, o, (s) => {
		s.imageSmoothingQuality = "high", s.drawImage(e, t, n, r, i, -a / 2, -o, a, o);
	}, 5);
}
var p4 = [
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
function m4(e, t, n, r) {
	e.save(), e.translate(t, n);
	let i = e.createRadialGradient(-r * .4, -r * .45, r * .1, 0, 0, r);
	i.addColorStop(0, "#fffbe8"), i.addColorStop(.6, "#dcdeea"), i.addColorStop(1, "#a3a6c4"), e.strokeStyle = t2, o2(e, "#dcdeea", 0, 0, r, Math.min(4, r * .12) * 2), e.fillStyle = i, e.fill();
	for (let [t, n, i] of p4) {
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
var h4 = () => i2(-46, -46, 92, 92, (e) => {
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
}), g4 = () => i2(-95, -45, 190, 90, (e) => {
	Z(e, t2, 9, [[-82, 0], [82, 0]]), Z(e, "#c3cad6", 4, [[-82, 0], [82, 0]]);
	for (let t of [
		-84,
		-52,
		32,
		64
	]) e.fillStyle = "#2f57b0", e.lineWidth = 3, e.fillRect(t, -36, 20, 72), e.strokeRect(t, -36, 20, 72), Z(e, "#8fb4ff", 1.5, [[t + 10, -35], [t + 10, 35]], [[t, -12], [t + 20, -12]], [[t, 12], [t + 20, 12]]);
	e.fillStyle = s2(e, 0, -14, 0, 14, "#fff", "#aab3c4"), e.beginPath(), e.roundRect(-25, -14, 50, 28, 10), e.fill(), e.lineWidth = 3, e.stroke();
	for (let t of [
		-13,
		0,
		13
	]) o2(e, "#ffd75e", t, 0, 3.6, 1.8);
}, 2), _4 = (e) => i2(-34, -34, 68, 68, (t) => {
	let n = Array.from({ length: 9 }, (t, n) => {
		let r = n / 9 * Math.PI * 2, i = 21 + Q(n + e) * 10;
		return [Math.cos(r) * i, Math.sin(r) * i * .85];
	});
	X(t, s2(t, -20, -20, 20, 24, "#b39a94", "#5f4a5c"), n, 3), o2(t, "#00000033", -7, -5, 6), o2(t, "#00000033", 9, 7, 4);
}, 2), v4 = () => i2(-24, -150, 200, 176, (e) => {
	e.fillStyle = s2(e, 0, 0, 150, -126, "#8fe3ffee", "#8fe3ff00"), e.beginPath(), e.moveTo(-9, -14), e.lineTo(160, -146), e.lineTo(14, 10), e.fill(), o2(e, "#e8fbff", 0, 0, 15, 3), o2(e, "#9fd8ef", 4, 4, 6);
}, 2), y4 = () => i2(-8, -134, 92, 140, (e) => {
	Z(e, t2, 8, [[0, 2], [0, -126]]), Z(e, "#dfe6f0", 3.5, [[0, 2], [0, -126]]), e.beginPath(), e.moveTo(2, -126), e.quadraticCurveTo(24, -136, 42, -126), e.quadraticCurveTo(60, -117, 78, -125), e.lineTo(78, -80), e.quadraticCurveTo(60, -72, 42, -81), e.quadraticCurveTo(24, -91, 2, -81), e.closePath(), e.fillStyle = "#ff9cdd", e.fill(), e.lineWidth = 3, e.stroke(), e.fillStyle = "#000", e.font = "20px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("NULLOS", 40, -96, 62);
}), b4 = () => i2(-95, -110, 190, 225, (e) => {
	let t = s2(e, -60, 0, 60, 0, "#ffe27a", "#fff6c9", "#ffc233", "#d98a14");
	for (let t of [-1, 1]) for (let [n, r] of [[t2, 17], ["#ffc233", 10]]) e.strokeStyle = n, e.lineWidth = r, e.beginPath(), e.moveTo(t * 52, -78), e.bezierCurveTo(t * 100, -84, t * 92, -14, t * 34, -8), e.stroke();
	e.strokeStyle = t2, e.beginPath(), e.moveTo(-60, -98), e.lineTo(60, -98), e.bezierCurveTo(58, -20, 40, 18, 11, 24), e.lineTo(13, 58), e.lineTo(-13, 58), e.lineTo(-11, 24), e.bezierCurveTo(-40, 18, -58, -20, -60, -98), e.closePath(), e.fillStyle = t, e.fill(), e.lineWidth = 4, e.stroke(), X(e, t, [
		[-34, 58],
		[34, 58],
		[42, 82],
		[-42, 82]
	], 4), X(e, "#4a230c", [
		[-50, 82],
		[50, 82],
		[54, 108],
		[-54, 108]
	], 4), e.fillStyle = "#000", e.font = "50px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("50x", 0, -28, 84);
}, 2), x4 = () => i2(0, 0, 4, 128, (e) => {
	e.fillStyle = s2(e, 0, 0, 0, 128, "#c891f300", "#c891f355", "#5fd0b4aa", "#8affc9ee", "#8affc900"), e.fillRect(0, 0, 4, 128);
}, 1), S4 = () => i2(0, 0, 120, 160, (e) => {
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
}, 1), C4 = () => i2(-110, -70, 220, 140, (e) => {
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
}), w4 = "#b97a42", T4 = (e, t, n, r, i) => {
	o2(e, i, t, n, r, 2.5), e.fillStyle = "#ffffff70", e.beginPath(), e.ellipse(t - r * .35, n - r * .4, r * .22, r * .34, .5, 0, Math.PI * 2), e.fill();
}, E4 = (e, t, n, r = 3) => {
	e.beginPath(), n(), e.fillStyle = t, e.fill(), e.lineWidth = r, e.stroke();
}, e3 = (e, t, n) => {
	for (let [t, r, i] of n) o2(e, "#000", t, r, i + 2.5);
	for (let [r, i, a] of n) o2(e, t, r, i, a);
}, t3 = {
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
			for (let [n, r] of t) Z(e, "#000", 1.6, [[n, r + 14], [Math.sign(n) * 30, 26]]);
			for (let [n, r, i] of t) T4(e, n, r, 16, i);
		},
		front(e) {
			X(e, w4, [
				[-38, 24],
				[38, 24],
				[30, 56],
				[-30, 56]
			], 3);
			for (let t = 0; t < 3; t++) Z(e, "#00000055", 1.8, [[-36 + t * 2, 32 + t * 8], [36 - t * 2, 32 + t * 8]]);
			for (let t = -3; t <= 3; t++) Z(e, "#00000055", 1.8, [[t * 10, 26], [t * 8.4, 55]]);
			X(e, "#d9995a", [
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
			Z(e, "#000", 8.5, [[-16, -44], [-16, 56]]), Z(e, "#d9995a", 4.5, [[-16, -44], [-16, 56]]), E4(e, "#d9995a", () => e.ellipse(-16, 58, 6, 12, 0, 0, Math.PI * 2), 2.4), E4(e, "#e8453c", () => {
				e.moveTo(-66, -12), e.bezierCurveTo(-16, -22, -34, 24, 0, 24), e.bezierCurveTo(34, 24, 48, 24, 66, -2), e.bezierCurveTo(66, 40, 40, 50, 0, 50), e.bezierCurveTo(-44, 50, -66, 34, -66, -12);
			}), Z(e, "#fff", 3, [
				[-44, 32],
				[-20, 38],
				[16, 38],
				[48, 30]
			]);
			for (let [t, n] of [
				[-52, 58],
				[-36, 66],
				[40, 62]
			]) o2(e, "#ffe927", t, n, 2.4);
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
		behind: (e) => o2(e, "#253a6e", 0, 6, 38, 3),
		front(e) {
			e.lineWidth = 3, e.beginPath(), e.arc(0, 6, 38, 0, Math.PI * 2), e.stroke(), e.lineWidth = 4, e.strokeStyle = "#ffffff90", e.beginPath(), e.arc(0, 6, 32, -2.7, -1.9), e.stroke(), e.strokeStyle = "#000", E4(e, "#aab3c2", () => e.ellipse(0, 36, 64, 17, 0, 0, Math.PI * 2)), E4(e, "#d5dbe6", () => e.ellipse(0, 31, 50, 9, 0, 0, Math.PI * 2), 2), [
				-46,
				-24,
				0,
				24,
				46
			].forEach((t, n) => o2(e, [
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
		behind: (e) => E4(e, "#2a2233", () => e.roundRect(-60, 14, 60, 20, 8)),
		front(e) {
			E4(e, "#2a2233", () => e.roundRect(-64, 12, 44, 24, 8)), E4(e, "#9fe3ff", () => {
				e.moveTo(24, 16), e.lineTo(38, -14), e.quadraticCurveTo(48, -4, 48, 14);
			}, 2.6), E4(e, "#ffe927", () => {
				e.moveTo(-34, 22), e.lineTo(20, 14), e.quadraticCurveTo(58, 10, 66, 34), e.lineTo(-30, 42), e.closePath();
			}), Z(e, "#111", 5, [[-14, 30], [34, 25]]), o2(e, "#fff", 57, 27, 4, 2), E4(e, "#2a2233", () => e.roundRect(-60, 38, 74, 17, 8));
			for (let t of [
				-48,
				-30,
				-12,
				4
			]) o2(e, "#8d95a5", t, 46.5, 5, 2);
			Z(e, "#000", 7, [
				[26, 56],
				[62, 56],
				[72, 46]
			], [[46, 38], [46, 56]]), Z(e, "#ff6161", 3, [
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
		behind: (e) => e3(e, "#aeb4e6", [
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
			e3(e, "#dfe2ff", [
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
			X(e, "#8b7f95", [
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
			], 3), X(e, "#00000022", [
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
			]) o2(e, "#6b6078", t, n, r), o2(e, "#a397ad", t + 1, n + r * .35, r * .7);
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
			]) X(e, t, [
				[-6, 40 - 22 * n],
				[-68, 18 + 14 * (1 - n)],
				[-52, 40],
				[-70, 60 - 6 * (1 - n)],
				[-6, 40 + 22 * n]
			], n === 1 ? 3 : 0);
		},
		front(e) {
			o2(e, "#ffd98a", 8, 42, 25, 3), o2(e, "#fff4c8", 2, 35, 13);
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
			]) o2(e, "#e0a44e", t, n, r);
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
			X(e, "#bcbfd3", [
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
			]]) o2(e, "#8c8fae", t, n, r), o2(e, "#d5d8e6", t + 1, n + 2, r * .7);
			for (let t = 0; t < 5; t++) o2(e, "#a3a6c4", -36 + t * 18, 54 + Q(t) * 3, 1.6);
		}
	}
};
function n3(e, t) {
	let n = t3[e];
	if (!n) return;
	let [r, i] = [t.naturalWidth, t.naturalHeight], [a, o, s, c] = [
		n.cut[0] * r,
		n.cut[1] * i,
		n.cut[2] * r,
		n.cut[3] * i
	], l = n.w * c / s;
	return i2(-76, -104, 152, 176, (e) => {
		n.behind?.(e), e.save(), n.clip && (n.clip(e), e.clip()), e.imageSmoothingQuality = "high", e.drawImage(t, a, o, s, c, n.x - n.w / 2, n.y - l, n.w, l), e.restore(), n.front?.(e);
	});
}
// new-games/nullo-crash/scene.ts
var r3 = (e) => 900 * e + 1400 * e * e, i3 = (e) => r3(Math.log(e)), a3 = [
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
], o3 = [
	"#ff9cdd",
	"#5fd0b4",
	"#ffe927",
	"#70acfe",
	"#ffffff",
	"#ffa24b"
], s3 = [
	"#ff6161",
	"#ffe927",
	"#5fd0b4",
	"#70acfe",
	"#ff9cdd"
], c3 = [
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
], l3 = [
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
], u3 = (e) => {
	let t = Math.max(1, l3.findIndex(([t]) => e < t)), [[n, r], [i, a]] = [l3[t - 1], l3[t]];
	return r + (a - r) * Math.min(1, Math.max(0, (e - n) / (i - n)));
}, d3 = [
	[-110, -76],
	[22, -14],
	[136, 20]
], f3 = {
	w: 428,
	h: 500,
	scale: .3,
	x: -68,
	y: -130,
	lamp: {
		x: -11.5,
		y: -118
	}
}, p3 = (e) => Math.min(1, Math.max(0, e)), m3 = (e, t, n) => {
	let r = p3((e - t) / (n - t));
	return r * r * (3 - 2 * r);
}, h3 = (e, t) => (e % t + t) % t, g3 = (e) => {
	let t = Math.sin(e * 91.7 + 3.1) * 24634.6345;
	return t - Math.floor(t);
}, _3 = (e) => e[Math.floor(Math.random() * e.length)], v3 = (e, t) => e + Math.random() * (t - e);
function y3(e) {
	let t = 0;
	for (; t < a3.length - 2 && e > a3[t + 1][0];) t++;
	let [n, r] = [a3[t], a3[t + 1]], i = p3((e - n[0]) / (r[0] - n[0]));
	return [
		1,
		2,
		3
	].map((e) => `rgb(${n[e].map((t, n) => Math.round(t + (r[e][n] - t) * i)).join()})`);
}
var b3 = [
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
], x3 = (e) => b3.find((t) => e >= t.from).colors, S3 = [
	3.9,
	8.6,
	12.5
], C3 = [
	1.12,
	1.19,
	1.24,
	1.31,
	...Array.from({ length: 26 }, (e, t) => 13.2 * 1.017 ** t)
];
function w3(e) {
	let t = {
		shack: n2(c2),
		hull: a4(),
		tub: o4(),
		fin: s4(),
		tank: c4(),
		nozzle: l4(),
		chute: d4([
			"#ff6161",
			"#fff4d6",
			"#5fd0b4",
			"#ffe927",
			"#70acfe",
			"#ff9cdd"
		]),
		small: s3.map((e) => d4([
			e,
			"#fff",
			e,
			"#fff"
		], 30)),
		clouds: [[e4("#ffd9c2", "#c9779b", 1), e4("#ffcdbd", "#b56c9c", 5)], [e4("#c3c6ee", "#6a68ad", 9), e4("#aeb4e6", "#5a5ba4", 14)]],
		earth: n2(h4),
		station: n2(g4),
		rocks: n2(() => [
			_4(1),
			_4(12),
			_4(23)
		]),
		comet: n2(v4),
		trophy: n2(b4),
		flag: n2(y4),
		curtain: x4(),
		nebula: S4(),
		ringed: n2(C4),
		yard: n2(u2),
		leftWood: n2(y2),
		behind: n2(b2),
		backTree: n2(x2),
		lineTree: n2(S2),
		pad: n2(w2),
		frontTree: n2(C2)
	}, n = u4(t.hull), r = document.createElement("canvas"), i, a, o = [], s = 0, c = 0, l = 0, u = 0, d = 9, f = 0, p = 0, m = 0, h = 0, g = 1, _ = {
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
			let t = Math.random() * Math.PI * 2, i = n * v3(.25, 1);
			O(e, {
				vx: Math.cos(t) * i,
				vy: Math.sin(t) * i,
				...r()
			});
		}
	}
	function ne(e, t, n) {
		b = b.filter((e) => (e.age += t) < e.life);
		for (let e of b) {
			e.vy += e.gravity * t;
			let r = Math.exp(-t * (e.kind === "paper" ? 1.6 : 1.9));
			e.vx *= r, e.kind !== "spark" && (e.vy *= r), e.x += e.vx * t, e.y += e.vy * t + (e.kind === "paper" ? 0 : n), e.kind === "smoke" && e.y > v - 6 && (e.y = v - 6);
		}
		let r = b.filter((e) => e.kind === "smoke"), i = (e) => {
			let t = e.age / e.life;
			return e.size * (.45 + .75 * Math.sqrt(t)) * (1 - m3(t, .55, 1));
		};
		for (let t of r) {
			let n = i(t);
			n < 1 || (e.fillStyle = t.color, e.beginPath(), e.arc(t.x, t.y, n, 0, Math.PI * 2), e.fill());
		}
		for (let t of b) {
			let n = t.age / t.life;
			t.kind !== "smoke" && (e.globalAlpha = 1 - m3(n, .6, 1), e.fillStyle = t.color, t.kind === "spark" ? (e.beginPath(), e.arc(t.x, t.y, t.size * (1 - n * .6), 0, Math.PI * 2), e.fill()) : (e.save(), e.translate(t.x, t.y), e.rotate(t.age * 6 + t.size), e.scale(1, Math.cos(t.age * 9 + t.size)), e.fillRect(-t.size * .7, -t.size * .45, t.size * 1.4, t.size * .9), e.restore()));
		}
		e.globalAlpha = 1;
	}
	function A(t, n, r, i, a) {
		if (i <= 0 || e) return;
		let o = Math.hypot(n, r) * .62;
		t.save(), t.translate(_.x, _.y), t.globalCompositeOperation = "lighter", t.lineCap = "round", [
			"255,255,255",
			"143,220,255",
			"255,170,235"
		].forEach((e, n) => {
			t.strokeStyle = `rgba(${e},${.75 * i})`, t.lineWidth = 1.4 + n * .7, t.beginPath();
			for (let e = n; e < 84; e += 3) {
				let n = g3(e + 301) * Math.PI * 2, r = (a / (900 - 420 * i) + g3(e + 401)) % 1, s = 60 + o * r * r, c = s + (12 + 230 * r) * i;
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
	function re(e, t, n, r) {
		e.save(), e.globalCompositeOperation = "lighter", e.lineCap = "round", av.forEach((i, a) => {
			let o = m - i.at;
			if (o < -.5 || o > 1.6) return;
			let s = i.x * t, c = n + i.y * (r - n);
			if (o < 0) {
				let t = 1 - (-o / .5) ** 2, n = r + (c - r) * t;
				e.strokeStyle = `rgba(${i.color},.9)`, e.lineWidth = 3, e.beginPath(), e.moveTo(s, n), e.lineTo(s + Math.sin(n / 9) * 2, n + 34 * (1 - t) + 8), e.stroke();
				return;
			}
			o < .3 && oe(e, s, c, 150 * g, i.color, .8 * (1 - o / .3));
			let l = Math.min(170, t * .3) * (.8 + g3(a + 71) * .4), u = (e, t) => {
				let n = e / 34 * Math.PI * 2 + a, r = l * (1 - Math.exp(-Math.max(0, t) * 3.4)) * (e % 2 ? 1 : .62);
				return [s + Math.cos(n) * r, c + Math.sin(n) * r + 46 * Math.max(0, t) ** 2];
			}, d = 1 - m3(o, .7, 1.6);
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
	function ie(e, t, n) {
		for (let r of [
			0,
			.14,
			.3
		]) {
			let i = (m - ov - r) / .8;
			if (i <= 0 || i >= 1) continue;
			let a = Math.sqrt(i) * Math.min(t * .75, 620);
			e.strokeStyle = `rgba(255,240,180,${(1 - i) * .9})`, e.lineWidth = (1 - i) * 12 * g, e.beginPath(), e.ellipse(_.x, n, a, a * .16, 0, 0, Math.PI * 2), e.stroke();
		}
	}
	function M(e, t, n) {
		for (let r = 0; r < 46; r++) {
			let i = (m - 2 - g3(r + 501) * 2.6) / (1.25 + g3(r + 551) * .5);
			if (i <= 0 || i >= 1) continue;
			let a = (8 + g3(r + 601) * 7) * Math.min(1.3, g);
			e.save(), e.translate(g3(r + 651) * t, -20 + i * (.35 + .65 * i) * (n + 40)), e.rotate(r), e.scale(Math.max(.16, Math.abs(Math.cos(i * 9 + r))), 1), e.fillStyle = r % 3 ? "#ffc93c" : "#ffa24b", e.strokeStyle = "#000", e.lineWidth = 2, e.beginPath(), e.arc(0, 0, a, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = "#b8650a", e.lineWidth = 1.6, e.beginPath(), e.arc(0, 0, a * .6, 0, Math.PI * 2), e.stroke(), e.restore();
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
			t.fillStyle = s3[n % s3.length], t.globalAlpha = l ? 1 : .45, t.beginPath(), t.arc(r, i + s, s, 0, Math.PI * 2), t.fill(), t.globalAlpha = 1, t.lineWidth = 1.5, t.stroke();
		}
	}
	function ce(t, n, r, i, a, o, s) {
		let c = x3(o);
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
		a ? a2(e, a, f3.x, f3.y, f3.scale) : (e.lineWidth = 3, e.strokeStyle = "#000", e.fillStyle = "#2b3d6b", e.beginPath(), e.ellipse(0, 0, 54, 62, 0, Math.PI, 0), e.fill(), e.stroke(), e.fillStyle = "#e0a57c", e.beginPath(), e.arc(-14, -88, 30, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = "#1c1720", e.fillRect(-45, -114, 62, 9), e.strokeRect(-32, -92, 16, 11), e.strokeRect(-10, -92, 16, 11), e.beginPath(), e.arc(-13, -76, 9, .2, Math.PI - .2), e.stroke());
	}
	function ue(e, t) {
		let { x: n, y: r } = f3.lamp;
		oe(e, n, r, 15 + t * 5, "255,246,205", .9);
	}
	function N(n, r, i, a, o, s, c, l, u = 0, d = 1) {
		if (n.save(), n.translate(r, i), n.scale(a, a), d > 0) {
			n.save(), n.translate(0, -22), n.rotate(u), n.globalAlpha = Math.min(1, d * 1.6), n.lineWidth = 1.6, n.beginPath();
			for (let e of [
				-28,
				-10,
				10,
				28
			]) n.moveTo(e, -34 * d), n.lineTo(0, 0);
			n.stroke(), n.translate(0, -34 * d), n.scale(1 + (1 - d) * .5, d), a2(n, t.small[s ? 1 : 2 + o.length % 3]), n.restore();
		}
		n.save(), n.rotate(u * .6);
		let f = e ? 0 : Math.sin(l / 130) * 3;
		if (c !== "spa") {
			let t = c === "air" && !e ? Math.sin(l / 110) * 3 : 0;
			Z(n, "#000", 6.4, [[-3, -8], [-4 - t, 0]], [[3, -8], [4 - t, 0]]), Z(n, "#e0a57c", 3.2, [[-3, -8], [-4 - t, 0]], [[3, -8], [4 - t, 0]]);
		}
		Z(n, "#000", 6, [[-5, -17], [-11, -27 + f]], [[5, -17], [11, -27 - f]]), Z(n, "#e0a57c", 3, [[-5, -17], [-11, -27 + f]], [[5, -17], [11, -27 - f]]), X(n, s ? "#ff6161" : "#70acfe", [
			[-6, -20],
			[6, -20],
			[5, -6],
			[-5, -6]
		], 2), o2(n, "#e0a57c", 0, -26, 7, 2), n.fillStyle = s ? "#ffe927" : "#fff", n.beginPath(), n.arc(0, -27, 7.2, Math.PI, 0), n.fill(), n.stroke(), Z(n, "#000", 2.2, [[-7, -26], [7, -26]]);
		for (let e of [-1, 1]) o2(n, "#9fe3ff", e * 2.9, -25.6, 2.4, 1.3);
		n.restore(), n.font = "900 10px -apple-system, sans-serif", n.textAlign = "center", n.lineWidth = 3.4, n.fillStyle = s ? "#ffe927" : "#fff";
		let p = c === "air" ? 13 : -40;
		n.strokeText(o, 0, p), n.fillText(o, 0, p), n.restore();
	}
	function de(t, n, r, i, a, o, s) {
		let c = (e, t) => [r + e * a, i + t * a], l = mv(n.x);
		t.strokeStyle = "#000", d3.forEach(([r, i], o) => {
			let u = [
				10,
				3,
				1
			][o], d = n.rest > 0 && l.points === u;
			if (n.rest > 0 && !d) return;
			let [f, p] = c(r, i - (d ? Math.min(1, n.rest * 1.4) * 34 : e ? 0 : Math.sin(s / 260 + o) * 3)), m = a * (d ? 1.5 : o ? .9 : 1.15);
			t.save(), t.translate(f, p), t.scale(m, m), t.font = "900 17px -apple-system, sans-serif";
			let h = `+${u * n.bonus}`, g = t.measureText(h).width / 2 + 7;
			t.beginPath(), t.roundRect(-g, -12, g * 2, 24, 9), t.fillStyle = o ? "#fff" : "#ffe927", t.fill(), t.lineWidth = 2.6, t.stroke(), d || X(t, "#000", [
				[-5, 13],
				[5, 13],
				[0, 20]
			]), t.textAlign = "center", t.textBaseline = "middle", t.fillStyle = "#000", t.fillText(h, 0, 1), t.restore();
		});
		let u = (e) => mv(e).points === 10 ? "spa" : "stand";
		for (let e of n.others) N(t, ...c(e.x, u3(e.x)), a * 1.1, e.name, !1, u(e.x), s + e.id * 900, 0, 0);
		let [d, f] = c(n.x, u3(n.x)), p = o + (f - o) * n.t, m = n.rest > 0;
		m || (t.fillStyle = `rgba(0,0,0,${.12 + n.t * .3})`, t.beginPath(), t.ellipse(d, f, (16 - n.t * 5) * a, 4 * a, 0, 0, Math.PI * 2), t.fill());
		let h = m && l.points === 10;
		if (N(t, d, p, a * 1.35, "You", !0, m ? u(n.x) : "air", s, e ? 0 : Math.max(-.45, Math.min(.45, n.v / 420)), m ? Math.max(0, 1 - n.rest * 2.2) : Math.min(1, .3 + n.t * 9)), h || m && l.points === 0 && n.x < 0) {
			let r = e ? 0 : 26;
			for (let e = 0; e < r; e++) {
				let r = n.rest * (.9 + g3(e + 5) * .6);
				if (r > 1) continue;
				let i = -Math.PI * (.12 + g3(e) * .76), o = 70 + g3(e + 50) * 110;
				o2(t, h ? e % 3 ? "#9fe3ff" : "#fff" : e % 2 ? "#418a68" : "#205550", d + Math.cos(i) * o * r * a, p + (Math.sin(i) * o * r + 190 * r * r) * a, (1 - r) * 5.5 * a, 1.4);
			}
		}
	}
	return {
		meet(e, t) {
			let n = n3(e, t);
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
					color: _3(o3),
					life: v3(.8, 1.5),
					size: v3(5, 9),
					gravity: 240
				}));
			}
		},
		pump() {
			ee = 1;
			for (let e of [-1, 1]) O("smoke", {
				x: _.x + e * 68 * g,
				y: _.y + 24 * g,
				vx: e * v3(40, 120),
				vy: v3(-90, -30),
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
			}(e, f3.w, f3.h);
		},
		join(e, t) {
			let n = c3[e];
			n && (o[e] = f4(t, n.cut, n.w));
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
				color: _3(o3),
				life: v3(1, 1.9),
				size: v3(6, 10),
				gravity: 300
			})), f = 1, u = .35;
		},
		gate(t, n) {
			if (f = Math.max(f, n ? 1 : .6), !e) {
				n && (u = Math.max(u, .16));
				for (let e = 0; e < (n ? 34 : 18); e++) {
					let n = Math.random() * Math.PI * 2, r = v3(260, 560);
					O("spark", {
						x: _.x + Math.cos(n) * 110 * g,
						y: _.y + 30 * g + Math.sin(n) * 24 * g,
						vx: Math.cos(n) * r,
						vy: Math.sin(n) * r * .4 + 120,
						color: e % 3 ? `rgb(${t})` : "#fff",
						life: v3(.4, .9),
						size: v3(2, 4.5)
					});
				}
			}
		},
		moon(e) {
			te = e, u = 1, l = 16, k("spark", 60, 900, () => ({
				color: _3([
					"#fff",
					"#ffe927",
					"#8fdcff"
				]),
				life: v3(.4, .9),
				size: v3(2, 5)
			}));
		},
		win() {
			u = .35, k("paper", 90, 760, () => ({
				color: _3(o3),
				life: v3(1.3, 2.2),
				size: v3(6, 11),
				gravity: 320
			}));
		},
		crash() {
			y = _.x, l = 26, u = 1, d = 0, k("spark", 54, 640, () => ({
				color: _3([
					"#ff6161",
					"#ffa24b",
					"#ffe927",
					"#fff"
				]),
				life: v3(.4, .9),
				size: v3(3, 7),
				gravity: 500
			})), k("smoke", 30, 330, () => ({
				color: _3([
					"#fff6e0",
					"#ffcf8a",
					"#c9b7d6",
					"#8d85a8"
				]),
				life: v3(.8, 1.7),
				size: v3(20, 42) * g,
				gravity: -40
			}));
			let e = (e, t, n) => x.push({
				x: e * g,
				y: t * g,
				vx: e * v3(4, 7) + v3(-60, 60),
				vy: v3(-420, -120) + t,
				turn: 0,
				spin: v3(-9, 9),
				draw: n
			});
			for (let n = 0; n < 7; n++) {
				let r = 108 / 7, i = -54 + n * r;
				e(i + r / 2, 58, (e) => {
					e.save(), e.beginPath(), e.rect(-7.714285714285714, -28, r, 58), e.clip(), a2(e, t.hull, -(i + r / 2), -58), e.restore(), e.lineWidth = 3, e.strokeStyle = "#000", e.strokeRect(-7.714285714285714, -28, r, 54);
				});
			}
			for (let n of [-1, 1]) e(n * 70, 56, (e) => a2(e, t.tank)), e(n * 50, 50, (e) => {
				e.scale(n, 1), a2(e, t.fin, -26, -40);
			});
			e(0, 100, (e) => a2(e, t.nozzle, 0, -10));
		},
		draw(a, C, N, P) {
			let { time: F, wait: I, fuel: fe = 0, landing: pe } = P, L = pe ? "ground" : P.phase, R = pe ? .3 * (1 - pe.t) ** 1.6 : P.climb, me = Math.min(.05, Math.max(0, (F - s) / 1e3));
			s = F;
			let he = L === "flying", ge = L === "crashed", _e = L === "top", ve = p3(R / 2.6);
			ee *= Math.exp(-me * 9), (P.phase === "flying" || P.phase === "top") && (c += (1 - c) * (1 - Math.exp(-me * 1.7))), P.phase === "crashed" && (p += me), P.phase === "top" && (m += me), _e && !D && m >= .95 && (D = !0, l = 24, u = .45, k("paper", 110, 900, () => ({
				color: _3(o3),
				life: v3(1.6, 2.8),
				size: v3(6, 12),
				gravity: 210
			}))), l *= Math.exp(-me * 5), u = Math.max(0, u - me * 3.2), f *= Math.exp(-me * 2.4), d += me;
			let z = ge ? 130 * p * p * Math.min(1, 1.6 / Math.max(p, .01)) : 0, ye = Math.max(0, r3(R) - z), be = c;
			pe && (c = l = 0);
			let xe = Math.max(-60, Math.min(140, ye - h));
			h = ye;
			let Se = Math.max(120, N - P.top - P.bottom), B = C >= 700, Ce = B ? 150 : Math.max(24, Math.min(78, (Se - 290) * .4)), we = B ? C / 2 + 115 : C * .64, Te = (e) => {
				let t = (t, n) => {
					let r = Math.min(1, Math.max(0, (e - t) / (n - t)));
					return r * r * (3 - 2 * r);
				}, n = t(we - (B ? 230 : 125), we - (B ? 90 : 45)), r = t(B ? we - 420 : C * .17, B ? we - 620 : -C * .06);
				return (n * (B ? 112 : 74) + r * (B ? 85 : 50)) * (1 + Math.sin(e / 31) * .07 + Math.sin(e / 13) * .04);
			};
			g = Math.max(.5, Math.min(B ? 1.5 : 1.12, Se / 335)), v = N - P.bottom - Ce + ye;
			let Ee = N - P.bottom - Ce - 123 * g, et = P.top + (Se - 335 * g) / 2 + 150 * g, tt = Ee + (Math.min(Ee, et) - Ee) * c, nt = _e ? 1 - m3(m, 0, .9) : 1, rt = e ? 0 : nt * (he || _e ? Math.sin(F / 520) * (5 + ve * 13) * c : 0), it = ge ? Math.max(0, 1 - (p / .38 - 1) ** 2) * 62 - m3(p, .3, 1.1) * 60 - Math.max(0, p - .4) * 24 : 0, at = _e && !e ? Math.abs(Math.sin((m - ov) * 5.2)) * 13 * g * m3(m, 1.25, 1.6) : 0, ot = _e ? (1 - nt) * 24 * g - at : e ? 0 : he ? Math.sin(F / 300) * 6 * c : 0, st = L === "ground" && !pe ? m3(3 - I, 0, 3) : 0, ct = e ? 0 : l + (he ? .3 + ve * .9 : 0) + st * 1.6;
			_ = {
				x: we + (C / 2 - we) * c + rt,
				y: Math.min(tt + ot - it * g, ge ? v - 30 * g : 1e400)
			};
			let lt = B ? 1.25 : Math.min(.62, C / 390 * .62), ut = B ? C / 2 - 258 : 196 * lt, dt = 120 * lt + (B ? 16 : 8), ft = (e) => (Math.sin(e / 53) * 9 + Math.sin(e / 21 + 2) * 5 + Math.sin(e / 127 + 1) * 8) * (B ? 1.1 : .5), pt = [...[
				[36, 9],
				[70, 12],
				[100, 15],
				[117, 28],
				[122, 48],
				[124, 72]
			].map(([e, t]) => [ut + e * lt, t * lt]), [Math.max(ut + 126 * lt, we - (B ? 90 : 60)), dt - (B ? 18 : 12)]];
			i && i.w === C || (i = n2(() => ({
				w: C,
				far: E2(C + 40, B ? 210 : 130, "#5b3f86", "#f7b3a4", 2),
				trees: _2(C + 40, B ? 120 : 84, 34, "#33285f", void 0, 4),
				near: _2(C + 40, B ? 190 : 118, 46, "#15233f", "#1f4354", 8),
				shore: h2(C + 40, B ? 58 : 30, B, (e) => Te(e - 20), ft),
				herbs: d2(C + 40, B ? 190 : 100, B),
				tall: p2(C + 40, (e) => dt - (B ? 20 : 8) + ft(e), B ? 1.4 : .8, (e) => (e - 20 < ut - 125 * lt ? 88 : e - 20 < ut + 112 * lt ? 96 : 40) * lt, pt.map(([e, t]) => [e + 20, t]), B ? 21 : 11),
				wood: v2(B ? C / 2 + 180 : C - 120, B)
			}))), a.save();
			let [mt, ht, gt] = y3(R), _t = N - P.bottom * .75, vt = a.createLinearGradient(0, 0, 0, _t);
			vt.addColorStop(0, mt), vt.addColorStop(.55, ht), vt.addColorStop(1, gt), a.fillStyle = vt, a.fillRect(0, 0, C, N);
			let yt = e ? 1 : 1 + f * .045;
			a.translate(C / 2, _.y), a.scale(yt, yt), a.translate(-C / 2 + (Math.random() - .5) * ct, -_.y + (Math.random() - .5) * ct);
			let bt = B ? 1.5 : 1.42, xt = N - P.bottom - Ce;
			if (pe) {
				let e = Math.max(-10, B ? ut + 20 * lt - C / 2 / bt : 0);
				a.translate(0, xt - (Se < 300 ? 38 : 0)), a.scale(bt, bt), a.translate(-e, -xt);
			}
			a.lineJoin = a.lineCap = "round";
			let St = m3(R, .1, 1.1);
			a.fillStyle = "#fff";
			let Ct = B ? 170 : 90, wt = he ? p3((R - 1.4) / 2) : 0;
			for (let t = 0; t < Ct; t++) {
				let n = .03 + t % 3 * .035, r = h3(g3(t) * N + ye * n, N + 20) - 10, i = 1 - m3(r, _t * .35, _t * .8), o = e ? 1 : .72 + .28 * Math.sin(F / 260 + t * 1.7);
				a.globalAlpha = Math.max(St, i * .55) * o * (.45 + t % 3 * .27);
				let s = 1.2 + t % 3 * .75;
				a.fillRect(g3(t + 500) * C, r, s, s * (1 + (e ? 0 : t % 3 * wt * 3)));
			}
			a.globalAlpha = 1, R < 1 && oe(a, C * .76, _t - 70 + ye * .2, C * .5 + 90, "255,170,90", .5 * (1 - m3(R, 0, .8)));
			let Tt = m3(R, .66, .78) * (1 - m3(R, 1.65, 2.1)) * (1.55 - .55 * m3(R, .8, 1.3));
			if (Tt > .01) {
				let [n, i] = [Math.ceil(C / 5), Math.ceil(N / 5)];
				(r.width !== n || r.height !== i) && (r.width = n, r.height = i);
				let o = r.getContext("2d");
				o.globalCompositeOperation = "source-over", o.clearRect(0, 0, n, i), o.globalCompositeOperation = "lighter";
				let s = e ? 0 : F / 1e3;
				for (let e = 0; e < 3; e++) for (let r = 0; r < n; r++) {
					let n = r * 5, i = Math.sin(n / (95 + e * 34) + s * (.5 + e * .13) + e * 2) * 34 + Math.sin(n / 37 - s * .8 + e) * 9, a = N * (.24 + e * .05) + Math.sin(n / 21 + s * 1.6 + e * 4) * 26, c = N * (.05 + e * .13) + i + (R - .9) * 130;
					o.globalAlpha = Math.min(1, Tt * (.5 + .35 * Math.sin(n / 58 + s * .9 + e * 3)) * .42), o.drawImage(t.curtain.el, r, c / 5, 1, a / 5);
				}
				a.save(), a.globalCompositeOperation = "lighter", a.drawImage(r, -20, -20, C + 40, N + 40), a.restore();
			}
			let Et = m3(R, 2.25, 2.55) * (1 - m3(R, 3.3, 3.75));
			if (Et > 0 && (a.save(), a.globalCompositeOperation = "lighter", a.globalAlpha = Et * (e ? .85 : .85 + Math.sin(F / 1700) * .1), a.drawImage(t.nebula.el, -C * .1, -N * .2 + (R - 2.3) * N * .16, C * 1.2, N * 1.1), a.restore()), he && !e) for (let [e, t] of (bv(P.round ?? 0) ? [...S3, ...C3] : S3).entries()) {
				let n = (R - Math.log(t)) / gv(750);
				if (n <= 0 || n >= 1) continue;
				let r = (B ? 230 : 150) * Math.sin(n * Math.PI), i = C * (.25 + g3(e + 811) * 1.05) - n * C * .5, o = P.top * .7 + g3(e + 871) * Se * .8 + n * C * .24, s = a.createLinearGradient(i, o, i + r, o - r * .48);
				s.addColorStop(0, `rgba(255,255,255,${Math.sin(n * Math.PI)})`), s.addColorStop(1, "rgba(160,200,255,0)"), a.strokeStyle = s, a.lineWidth = 3, a.beginPath(), a.moveTo(i, o), a.lineTo(i + r, o - r * .48), a.stroke(), oe(a, i, o, 17, "255,255,255", Math.sin(n * Math.PI));
			}
			let en = (e, t, n, r, i, o = 0) => {
				let s = _.y + o + (ye - i3(e)) * t;
				if (!(s + (n.y + n.h) * i < -20 || s + n.y * i > N + 20)) return a2(a, n, r, s, i), s;
			};
			A(a, C, N, he ? m3(R, Math.log(38), Math.log(50)) : _e ? 1 - m3(m, 0, .55) : 0, F), _e && j(a, C, N, m3(m, .7, 1.3), F);
			let tn = _e ? m3(m, 0, .95) : 0, nn = et + 136 * g;
			if (R > 1.75) {
				let e = p3((R - 1.75) / 1.55), t = m3(R, 3.3, 3.9), n = Math.max(C * 1.05, 520), r = 15 * ((C * .27 + 20) / 15) ** e, i = (e, n) => e + (n - e) * t;
				a.globalAlpha = m3(R, 1.75, 1.95);
				let [o, s, c] = [
					i(C * .79, C / 2),
					i(P.top + Se * .2, nn + n),
					r * (n / r) ** t
				];
				oe(a, o, s, c * 1.5, "210,220,255", .22), n2(() => m4(a, o, s, c)), a.globalAlpha = 1;
			}
			let rn = m3(R, 3.45, 3.85);
			rn > 0 && (a.globalAlpha = rn, a2(a, t.earth, C * .17, P.top + Se * .12, g), a.globalAlpha = 1);
			let an = B ? 1.5 : .95;
			en(10, .3, t.station, C * .22, an, -70), en(15, .2, t.ringed, C * .16, an * 1.1, -90);
			for (let e = 0; e < 16; e++) {
				let n = e % 2 ? .02 + g3(e + 40) * .24 : .76 + g3(e + 40) * .24;
				en(17 + g3(e + 20) * 7, .24 + g3(e) * .12, t.rocks[e % 3], n * C, an * (.45 + g3(e + 60) * .7));
			}
			en(31, .3, t.comet, C * .16, an, -30);
			let on = m3(R, .95, 1.5) * (1 - m3(R, 1.7, 2.5));
			if (on > 0) {
				let e = C * 1.5 + 300, t = N - P.bottom + 110 - on * 130 + e;
				for (let [n, r] of [
					[30, "#3f9dff22"],
					[16, "#6fc0ff44"],
					[6, "#bfe6ffaa"]
				]) a.fillStyle = r, a.beginPath(), a.arc(C / 2, t, e + n, 0, Math.PI * 2), a.fill();
				let n = a.createLinearGradient(0, t - e, 0, t - e + 230);
				n.addColorStop(0, "#3f8fd8"), n.addColorStop(1, "#0f2a5e"), a.fillStyle = n, a.beginPath(), a.arc(C / 2, t, e, 0, Math.PI * 2), a.fill();
				for (let n = 0; n < 46; n++) {
					let r = -Math.PI / 2 + (g3(n + 70) - .5) * (C / e) * 1.1, i = e - 12 - g3(n + 170) * 120;
					a.fillStyle = "#ffd98a", a.globalAlpha = .35 + g3(n + 270) * .6, a.fillRect(C / 2 + Math.cos(r) * i, t + Math.sin(r) * i, 2.4, 2.4);
				}
				a.globalAlpha = 1;
			}
			ye < 5e3 && (a2(a, i.far, -20, _t - 44 + ye * .22), a.fillStyle = "#5b3f86", a.fillRect(-20, _t - 42 + ye * .22, C + 40, N), a2(a, i.trees, -20, _t - 22 + ye * .42), a.fillStyle = "#33285f", a.fillRect(-20, _t - 20 + ye * .42, C + 40, N));
			let sn = .55 + St * .45, cn = {
				x: _.x + f3.lamp.x * g,
				y: _.y + f3.lamp.y * g
			}, ln = -1.02 + (e ? 0 : Math.sin(F / 900) * .2 + Math.sin(F / 370) * .05), un = (n) => {
				for (let r = 0; r < 26; r++) {
					if ((r % 4 == 0 && r > 7) !== n || r % 8 < 3 && r < 8) continue;
					let i = r > 7, o = i ? 1.5 + g3(r) * .42 : 1.1 + r * .045, s = n ? 1.3 : (i ? .85 : .6) + g3(r + 60) * .3, c = t.clouds[+(o > 1.45)][r % 2];
					a.globalAlpha = n ? .93 : .8;
					let l = n ? (r % 8 ? C + 40 : -40) + (g3(r + 30) - .5) * 60 : g3(r + 30) * (C + 120) - 60, u = e ? 0 : Math.sin(F / 4e3 + r) * 12;
					en(o, s, c, l + u, (n ? 1.5 : .75 + g3(r + 90) * .5) * (B ? 1.7 : 1));
				}
				a.globalAlpha = 1;
			};
			un(!1);
			let dn = m3(R, .4, .62) * (1 - m3(R, .66, .72));
			if (dn > 0 && !pe && (a.globalAlpha = dn * .5, a.fillStyle = "#b9b6e6", a.fillRect(-40, -40, C + 80, N + 80), a.globalAlpha = 1), pe || ae(a, cn.x, cn.y, ln, Math.max(C, N) * .6, sn * .55), !e && !pe) {
				a.fillStyle = "#fffbe0";
				for (let e = 0; e < 30; e++) {
					let t = h3(g3(e + 900) * C + Math.sin(F / 1300 + e) * 14, C), n = h3(g3(e + 990) * N + ye * (.7 + e % 4 * .18) + F * .012, N), r = Math.abs(Math.atan2(n - cn.y, t - cn.x) - ln);
					if (r > .27) continue;
					let i = Math.hypot(t - cn.x, n - cn.y) / (N * .7);
					a.globalAlpha = p3((.27 - r) * 7) * p3(1.05 - i) * sn, a.beginPath(), a.arc(t, n, 1.1 + e % 3 * .7, 0, Math.PI * 2), a.fill();
				}
				a.globalAlpha = 1;
			}
			let fn = v - dt, pn = v + (B ? 34 : 20);
			if (fn < N + 240) {
				a2(a, i.near, -20, fn + 2), a.fillStyle = "#2f6b52", a.beginPath(), a.moveTo(-40, fn - 6), a.quadraticCurveTo(C * .5, fn - 14, C + 40, fn - 2), a.lineTo(C + 40, pn), a.lineTo(-40, pn), a.fill(), a2(a, i.herbs, -20, fn);
				let n = a.createLinearGradient(0, pn, 0, pn + 190);
				n.addColorStop(0, "#d9788f"), n.addColorStop(.35, "#7a4a92"), n.addColorStop(1, "#262a68"), a.fillStyle = n;
				let r = (t) => pn + Te(t) + 3 + Math.sin(t / 23) * 3 + (e ? 0 : Math.sin(F / 700 + t / 41) * 2.2);
				a.beginPath();
				for (let e = -40; e <= C + 40; e += 10) a.lineTo(e, r(e));
				a.lineTo(C + 40, N + 600), a.lineTo(-40, N + 600), a.fill(), a.strokeStyle = "#ffe9dc", a.lineWidth = 3, a.beginPath();
				for (let e = -40; e <= C + 40; e += 10) a.lineTo(e, r(e));
				a.stroke(), a.strokeStyle = "#ffe9dc", a.lineWidth = 2;
				for (let t = 0; t < C / 15; t++) {
					let n = pn + 11 + g3(t + 611) * 150, r = g3(t + 640) * C + (e ? 0 : Math.sin(F / 1100 + t) * 7);
					n < pn + Math.max(Te(r), Te(r + 28)) + (B ? 52 : 26) || (a.globalAlpha = .25 + g3(t + 670) * .35, a.beginPath(), a.moveTo(r, n), a.lineTo(r + 10 + g3(t) * 18, n), a.stroke());
				}
				a.globalAlpha = 1;
				let s = ut;
				oe(a, s - 40 * lt, fn - 40 * lt, 130 * lt, "255,190,90", .35), a2(a, t.behind, s, fn, lt), a2(a, i.wood, s + 138 * lt, fn), a2(a, t.leftWood, s, fn, lt), a2(a, t.backTree, s, fn, lt), a2(a, t.shack, s, fn, lt), a2(a, t.lineTree, s, fn, lt), n2(() => T2(a, pt.map(([e, t]) => [e, t + fn]), lt)), a2(a, t.yard, s, fn, lt), c3.forEach((t, n) => {
					let r = o[n];
					if (!r) return;
					let i = s + (l2.x + t.x) * lt, c = fn + (l2.y + t.y + 3) * lt, l = e ? 0 : (1 + Math.sin(F / 1500 + n * 2)) * .9 * lt;
					a.save(), a.beginPath(), a.rect(i - 40 * lt, c - 80 * lt, 80 * lt, 80 * lt), a.clip(), a2(a, r, i, c + l, lt), a.restore(), a.strokeStyle = "#d9fbff", a.lineWidth = 1.6 * lt, a.beginPath(), a.ellipse(i, c, t.w * .46 * lt, 2.6 * lt, 0, 0, Math.PI), a.stroke();
				}), a2(a, i.tall, -20, fn), a2(a, t.frontTree, s, fn, lt), a2(a, i.shore, -20, pn);
				let c = (t, n, r, i, o) => {
					for (let c = 0; c < 4; c++) {
						let l = e ? c / 4 : (F / 2600 + c / 4) % 1;
						a.globalAlpha = o * (1 - l), a.fillStyle = "#f3e4ef", a.beginPath(), a.arc(s + (t + Math.sin(l * 5 + c) * 6 + l * 12) * lt, fn + (n - l * r) * lt, (i + l * i * 2.2) * lt, 0, Math.PI * 2), a.fill();
					}
					a.globalAlpha = 1;
				};
				if (c(60, -194, 62, 5, .42), c(l2.pipe.x, l2.pipe.y - 14, 58, 5, .5), c(l2.x - 42, l2.y - 4, 30, 5, .3), c(l2.x + 40, l2.y - 2, 26, 5, .3), pe || (a.globalAlpha = .26 * (1 - m3(R, 0, .25)), a.fillStyle = "#43306f", a.fillRect(-40, -40, C + 80, N + 80), a.globalAlpha = 1), a2(a, t.pad, we, v, g), pe && (de(a, pe, ut, fn, lt, xt - (xt - P.top - 70) / bt, F), !e && !pe.rest)) {
					a.strokeStyle = "#fff", a.lineWidth = 2;
					for (let e = 0; e < 12; e++) {
						let t = h3(g3(e + 20) * C + F / 1e3 * pe.wind * 260, C + 80) - 40;
						a.globalAlpha = Math.min(.65, Math.abs(pe.wind) * .9), a.beginPath(), a.moveTo(t, xt - g3(e + 33) * Se * .62), a.lineTo(t + pe.wind * 46, xt - g3(e + 33) * Se * .62), a.stroke();
					}
					a.globalAlpha = 1;
				}
			}
			if (pe) {
				b = [], x = [], S = [], c = be, a.restore();
				return;
			}
			if (he && !e && R > .12) {
				a.strokeStyle = "#fff", a.lineWidth = 2.5;
				for (let e = 0; e < (B ? 14 : 7); e++) {
					let t = g3(e + 300) * C;
					if (Math.abs(t - _.x) < 78 * g) continue;
					a.globalAlpha = Math.min(.3, ve * .45) * (.35 + e % 4 * .2);
					let n = 24 + ve * 150, r = h3(g3(e + 400) * N + ye * 1.9, N + n * 2) - n;
					a.beginPath(), a.moveTo(t, r), a.lineTo(t, r + n), a.stroke();
				}
				a.globalAlpha = 1;
			}
			let mn = he || _e && m < .92 || st > .05;
			if (mn && !e) {
				let e = st ? st * 26 : 34;
				for (let t of i4) {
					let n = _e || _.y + (t.y + 24) * g > v - 60;
					!n && t.size !== 1 || Math.random() > me * e * (t.size === 1 ? 1.4 : 1) || O("smoke", {
						x: _.x + t.x * g,
						y: _.y + (t.y + (n ? 14 : 62)) * g,
						vx: n ? _3([-1, 1]) * v3(90, 330) : v3(-34, 34),
						vy: n ? v3(-24, 6) : v3(140, 300),
						life: n ? v3(.9, 1.8) : v3(.45, .9),
						size: (n ? v3(18, 34) : v3(9, 19)) * g,
						color: _3(_e ? [
							"#eceef6",
							"#c3c6da",
							"#a3a6c4"
						] : n ? [
							"#fff3e2",
							"#ffdcb8",
							"#e3c4d4"
						] : R > 1.3 ? ["#b9b4e0", "#8d8ac2"] : ["#ffe6cf", "#e0bfd4"])
					});
				}
			}
			if (_e && !e && (re(a, C, P.top, nn), ie(a, C, nn)), ne(a, me, xe * .55), tn > .98) {
				let n = e ? 1 : p3((m - .95) / .3), r = n * (1 + Math.sin(n * Math.PI) * .25), i = Math.min(C / 2 - 44 * g, 138 * g);
				a2(a, t.trophy, C / 2 - i, nn + 12 * g - 60 * g * r, .55 * g * r), a2(a, t.flag, C / 2 + 94 * g, nn + 8 * g, .85 * g * r);
			}
			let hn = (t) => {
				if (!he || e) return;
				let n = P.record ?? 0, r = vv.filter((e) => !n || !yv(e.at, n)).map((e) => ({
					...e,
					gold: !1
				}));
				for (let { at: e, color: i, gold: o } of n ? [...r, {
					at: n,
					color: "255,205,60",
					gold: !0
				}] : r) {
					let n = (Math.log(e) - R) / gv(1e3);
					if (n > 1.6 || n < -.45) continue;
					let r = p3(-n / .45), s = _.y + 30 * g - (n > 0 ? n / 1.5 * (_.y + 40) : n * N * .9), c = Math.min(C * .46, 128 * g) * (1 + r * .7), l = c * (.2 + r * .08), u = (1 - r) * m3(1.6 - n, 0, .25);
					a.save(), a.globalCompositeOperation = "lighter";
					for (let [e, n] of [
						[22, .16],
						[11, .34],
						[4, 1]
					]) a.strokeStyle = `rgba(${i},${u * n})`, a.lineWidth = e * g, a.beginPath(), a.ellipse(_.x, s, c, l, 0, t ? 0 : Math.PI, t ? Math.PI : Math.PI * 2), a.stroke();
					a.restore(), o && t && n > .45 && (a.save(), a.globalAlpha = u * m3(n, .45, .6), a.font = `900 ${B ? 17 : 14}px -apple-system, sans-serif`, a.textAlign = "center", a.lineWidth = 4, a.strokeStyle = "#000", a.fillStyle = "#ffcd3c", a.strokeText("Your best", _.x, s + l + 20 * g), a.fillText("Your best", _.x, s + l + 20 * g), a.restore());
				}
			};
			if (hn(!1), mn && oe(a, _.x, _.y + 150 * g, (120 + ve * 60) * g, "255,140,60", .3 * (st || 1)), a.save(), a.translate(_.x, _.y), a.scale(g, g), a.strokeStyle = "#000", ge) {
				let r = e ? 1 : p3((p - .3) / .35), i = r < 1 ? r * (1 + Math.sin(r * Math.PI) * .3) : 1 + Math.sin(p * 5) * .015;
				a.rotate(e ? 0 : Math.sin(p * 2.7) * .15 * p3(p * 2));
				let o = -150 - 18 * r;
				if (r > 0) {
					a.lineWidth = 2, a.beginPath();
					for (let e of [
						-1,
						-.36,
						.36,
						1
					]) a.moveTo(e * 86 * i, o), a.lineTo(Math.sign(e) * 56, 4);
					a.stroke(), a.save(), a.translate(0, o), a.scale(i, r), a2(a, t.chute), a.restore();
				}
				a2(a, t.tub), le(a), a2(a, n), ue(a, sn);
			} else {
				a.rotate(rt * .006 + (e ? 0 : st * Math.sin(F / 28) * .012));
				let n = e ? 0 : f * .05;
				if (a.scale(1 - n, 1 + n), mn) {
					let e = st ? 10 + st * (26 + fe * 26) : _e ? 12 + 60 * nt : (46 + ve * 62 + f * 40) * (1 + fe * .45);
					for (let t of i4) ce(a, t.x, t.y, t.size, e / (t.size === 1 ? 1 : .8), R, F);
				}
				a2(a, t.nozzle, 0, 90);
				for (let e of [-1, 1]) a.save(), a.scale(e, 1), a2(a, t.fin, 40, 30), a2(a, t.tank, 68, 54), a.restore();
				if (fe > 0) for (let t of [-1, 1]) {
					a.save(), a.beginPath(), a.roundRect(t * 68 - 13.5, 32, 27, 47, 11), a.clip(), a.fillStyle = fe === 1 ? "#ffe927" : "#ff7ac0", a.globalAlpha = .8;
					let n = 80 - 48 * fe - ee * 3 + (e ? 0 : Math.sin(F / 170 + t) * 1.5);
					a.fillRect(t * 68 - 16, n, 32, 60), a.restore();
				}
				a2(a, t.tub), le(a), a2(a, t.hull), se(a, [-61, 1], [61, 1], 16, 9, F, 3.6), ue(a, sn);
			}
			a.restore(), hn(!0), un(!0), a.strokeStyle = "#000", T = void 0;
			let gn = C / 2 - 74 * g, _n = Math.min(B ? 1.7 : 1.15, Math.max(.56, gn / 138));
			if (cv.forEach((t, n) => {
				let r = w.get(t.id), i = E.find((e) => e.id === t.id);
				if (!r) return;
				if (t.at === 50) {
					let t = _e ? e ? 1 : p3((m - .6) / .35) : 0;
					t && a2(a, r, C / 2 - Math.min(C / 2 - 66 * _n, 230 * g), nn + 70 * g, _n * t);
					return;
				}
				if (i) {
					i.age += me;
					let e = i.age / .7;
					e < 1 && a2(a, r, i.x, i.y - e * 90, _n * (1 + Math.sin(e * Math.PI) * .35) * (1 - m3(e, .6, 1)));
					return;
				}
				let o = (R - Math.log(t.at)) / gv(uv);
				if (!he || o <= 0 || o >= 1 || !lv(P.round ?? 0, t.id)) return;
				let s = !B && Se < 300, c = n % 2 && !s ? 1 : -1, l = (1 - m3(o, 0, .16)) * (gn + 90), u = C / 2 + c * (B ? Math.min(C / 2 - 90 * _n, 250 * g) : C / 2 - 70 * _n) + c * l, d = _.y + (s ? 46 : B ? -40 : -62) * g - (1 - o) * 26 + m3(o, .84, 1) * N * .7 + (e ? 0 : Math.sin(F / 260) * 5);
				a.save(), a.translate(u, d), a.rotate(e ? 0 : Math.sin(F / 420) * .07);
				let f = P.aboard && !P.met?.[t.id];
				f && oe(a, 0, 0, 92 * _n, "255,233,120", .4), a2(a, r, 0, 0, _n), f && (a.scale(_n, _n), a.font = "900 15px -apple-system, sans-serif", a.textAlign = "center", a.textBaseline = "middle", a.beginPath(), a.roundRect(-46, 68, 92, 25, 10), a.fillStyle = "#ffe927", a.fill(), a.lineWidth = 2.6, a.stroke(), a.fillStyle = "#000", a.fillText(`Tap ${t.name}!`, 0, 81.5)), a.restore(), P.aboard && (T = {
					id: t.id,
					x: u,
					y: d,
					r: 82 * _n
				});
			}), x.length) {
				a.save();
				for (let e of x) {
					e.vy += 1150 * me, e.x += e.vx * me, e.y += e.vy * me + xe * .8, e.turn += e.spin * me;
					let t = y + e.x, n = tt + e.y;
					n > v - 12 && (n = v - 12, e.y = n - tt, e.vy *= -.36, e.vx *= .7, e.spin *= .5), a.save(), a.translate(t, n), a.rotate(e.turn), a.scale(g, g), e.draw(a), a.restore();
				}
				a.restore();
			}
			if (d < .42) {
				let e = d / .42;
				a.save(), a.translate(y, tt + 40 * g), a.rotate(.2 - e * .25);
				let t = (70 + Math.sqrt(e) * 125) * g;
				for (let [n, r] of [
					[1, "#ff6161"],
					[.74, "#ffa24b"],
					[.48, "#ffe927"],
					[.25, "#fff"]
				]) {
					a.globalAlpha = 1 - m3(e, .55, 1), a.beginPath();
					for (let e = 0; e < 26; e++) {
						let r = e / 26 * Math.PI * 2, i = t * n * (e % 2 ? .62 : .88 + g3(e) * .3);
						a.lineTo(Math.cos(r) * i, Math.sin(r) * i);
					}
					a.closePath(), a.fillStyle = r, a.fill(), n === 1 && (a.lineWidth = 4, a.strokeStyle = "#000", a.stroke());
				}
				a.restore();
			}
			S = S.filter((e) => (e.age += me) < (e.mine ? 3.4 : 2.7));
			for (let n of S) {
				let r = n.mine ? 1.35 : 1, i = Math.max(112 * g, (C / 2 - 40 * r) * (.8 + n.lane * .1)), o = C / 2 + n.side * Math.min(i, C / 2 - 34 * r, 300) * (1 - Math.exp(-n.age * 3.2)), s = _.y - 40 - n.lane * 74 * g + (n.age - .25) * (n.mine ? 44 : 62) - Math.exp(-n.age * 5) * 40, c = e ? 0 : Math.sin(n.age * 3.4 + n.lane) * .13;
				a.save(), a.translate(o, s), a.rotate(c), a.scale(r, r), a.globalAlpha = p3((n.mine ? 3.4 : 2.7) - n.age), a.strokeStyle = "#000", a.lineWidth = 2, a.beginPath();
				for (let e of [
					-28,
					-10,
					10,
					28
				]) a.moveTo(e, -22), a.lineTo(0, 2);
				a.stroke(), a2(a, t.small[(n.lane * 2 + +(n.side > 0)) % t.small.length], 0, -22), a.textAlign = "center", a.lineWidth = 4.5, a.fillStyle = "#fff", a.font = "900 13px -apple-system, sans-serif", a.strokeText(n.name, 0, 14), a.fillText(n.name, 0, 14), a.fillStyle = "#ffe927", a.font = "900 17px -apple-system, sans-serif", a.strokeText(n.won, 0, 32), a.fillText(n.won, 0, 32), a.restore();
			}
			a.restore(), _e && te && !e && M(a, C, N), u > 0 && !e && (a.fillStyle = `rgba(255,250,230,${u * .75})`, a.fillRect(0, 0, C, N));
		}
	};
}
// new-games/nullo-crash/StatIcon.vue?vue&type=script&setup=true&lang.ts
var T3 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, E3 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, e6 = ["d"], t6 = /* @__PURE__ */ to({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (W(), G("svg", T3, [...r[0] ||= [
			K("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			K("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			K("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (W(), G("svg", E3, [K("path", { d: t[e.name] }, null, 8, e6)]));
	}
}), n6 = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, r6 = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", i6 = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", a6 = "-mx-2 text-[11px] leading-tight whitespace-nowrap font-bold text-black/60", o6 = /* @__PURE__ */ to({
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
		return (n, r) => (W(), G("div", n6, [
			K("div", { class: P([r6, "bg-yellowy"]) }, [aa((W(), G("span", {
				class: P(i6),
				style: ce(t(e.coins.toLocaleString("en-CA")))
			}, [q(t6, {
				name: "coin",
				class: "size-[0.83em]"
			}), J(z(e.coins.toLocaleString("en-CA")), 1)], 4)), [[H(ih), e.coins]]), K("span", { class: P(a6) }, "your coins")]),
			K("div", { class: P([r6, "bg-white"]) }, [aa((W(), G("span", {
				class: P(i6),
				style: ce(t(e.best))
			}, [q(t6, {
				name: "trophy",
				class: "size-[0.83em]"
			}), J(z(e.best || "–"), 1)], 4)), [[H(ih), e.best]]), K("span", { class: P(a6) }, "best jump")]),
			K("button", {
				type: "button",
				class: P([r6, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[0] ||= (e) => n.$emit("club")
			}, [K("span", {
				class: P(i6),
				style: ce(t(`#${e.place}`))
			}, [q(t6, {
				name: "crown",
				class: "size-[0.83em]"
			}), J(z(e.place ? `#${e.place}` : "–"), 1)], 4), K("span", { class: P(a6) }, z(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), s6 = { class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black" }, c6 = {
	class: "pointer-events-none absolute inset-0 overflow-hidden",
	"aria-hidden": "true"
}, l6 = { class: "text-4xl leading-none" }, u6 = { class: "rounded-full border-2 border-black bg-white px-1.5 text-xs font-black" }, d6 = {
	key: 0,
	class: "flex flex-wrap items-stretch justify-center gap-2 [&>*]:pointer-events-auto"
}, f6 = ["disabled"], p6 = { class: "flex items-center gap-1 rounded-2xl border-[3px] border-black bg-white px-3 font-black shadow-cartoon" }, m6 = ["max"], h6 = {
	key: 1,
	class: "text-white [paint-order:stroke_fill] [-webkit-text-stroke:6px_#000] max-lg:[@media(max-height:760px)]:flex max-lg:[@media(max-height:760px)]:items-center max-lg:[@media(max-height:760px)]:justify-center max-lg:[@media(max-height:760px)]:gap-2"
}, g6 = {
	key: 2,
	class: "mt-2 flex justify-center gap-1 max-lg:[@media(max-height:860px)]:hidden",
	"aria-label": "Last flights"
}, _6 = ["aria-label"], v6 = {
	key: 3,
	class: "mt-4 lg:mt-8"
}, y6 = { class: "inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black shadow-cartoon" }, b6 = { class: "inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black max-lg:[@media(max-height:640px)]:text-base" }, x6 = { class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:row-start-4 lg:px-4 flat:pb-2 flat:text-center" }, S6 = ["aria-label", "onClick"], C6 = ["aria-expanded"], w6 = ["disabled"], T6 = { class: "block pt-[0.12em] text-2xl leading-[1.15]" }, E6 = { class: "-mt-[0.2em] flex items-center justify-center gap-2 pt-[0.32em] text-6xl leading-[1.1] tabular-nums" }, eb = { class: "-mt-[0.2em] pt-[0.32em] font-tusker-7600 text-[2rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.7rem]" }, tb = { class: "font-bold" }, nb = ["aria-valuenow"], rb = {
	key: 0,
	class: "font-tusker-7600 text-2xl leading-none whitespace-nowrap uppercase"
}, ib = {
	key: 1,
	class: "truncate font-bold"
}, ab = { class: "font-tusker-7600 text-2xl leading-none font-normal uppercase tabular-nums" }, ob = {
	key: 2,
	class: "font-tusker-7600 text-2xl leading-none uppercase"
}, sb = {
	key: 3,
	class: "font-bold"
}, cb = ["disabled"], lb = { class: "flex items-center justify-center gap-2 pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] uppercase" }, ub = { class: "text-xs font-bold" }, db = {
	key: 3,
	class: "font-bold"
}, fb = "nullo-crash-air", pb = 2300, mb = 1700, hb = /* @__PURE__ */ to({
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
		}, s = /* @__PURE__ */ V(), c = /* @__PURE__ */ V("loading"), l = /* @__PURE__ */ V(nv[0]), u = /* @__PURE__ */ V(1), d = /* @__PURE__ */ V(0), f = /* @__PURE__ */ V(0), p = /* @__PURE__ */ V(0), m = /* @__PURE__ */ V(!1), h = /* @__PURE__ */ V(!1), g = /* @__PURE__ */ V(0), _ = /* @__PURE__ */ V(!1), v = /* @__PURE__ */ V(!1), y = /* @__PURE__ */ V([]), b = /* @__PURE__ */ V(), x = /* @__PURE__ */ V(""), S = /* @__PURE__ */ V(), C = /* @__PURE__ */ V(), w = /* @__PURE__ */ V(), T = /* @__PURE__ */ V(), E = /* @__PURE__ */ V(), ee = /* @__PURE__ */ V(0), te = /* @__PURE__ */ V(!1), D = /* @__PURE__ */ V(0), O = window.matchMedia("(prefers-reduced-motion: reduce)").matches, k = bm(), ne = w3(O), A = n_(), j = {
			pump: !!i.api.pump,
			land: !!i.api.land && !!i.api.crew,
			meet: !!i.api.meet && !!i.api.crew
		}, re = [...n, ...[
			"pump",
			"land",
			"meet"
		].filter((e) => j[e]).map((e) => r[e])], ie = /* @__PURE__ */ V(), M = /* @__PURE__ */ V(!1), ae = rd(() => cv.filter((e) => ie.value?.met[e.id]).length), oe = rd(() => ({
			best: k?.records[xy.title]?.best ?? 0,
			met: ae.value,
			secret: !!ie.value?.secret
		})), se = [], le;
		da(() => k?.data && ie.value ? [...function(e) {
			let t = wv.filter((t) => ey(t, e) >= t.need).map((e) => e.id);
			return t.length === wv.length ? [...t, Tv.id] : t;
		}(oe.value), ...oe.value.secret ? [Ev.id] : []] : void 0, (e) => {
			if (e) {
				for (let t of le ? e.filter((e) => !le.includes(e)) : []) se.push(t === Ev.id ? `Secret mission: ${Ev.title}!` : `Milestone: ${[...wv, Tv].find((e) => e.id === t).title}!`);
				le = e;
			}
		});
		function ue() {
			i.milestones && se.length && !he.value && !b.value && c.value === "betting" && (an(se.length > 1 ? `${se.length} milestones reached!` : se[0], 2200), se.length = 0, A.win(!0), a("feel", "success"));
		}
		let N = /* @__PURE__ */ V(0), de = 0, F = !1, I = 0, fe = 0, pe = /* @__PURE__ */ V(""), L = /* @__PURE__ */ V(!1);
		function R() {
			L.value = !0, an("Reload the page to test again", 2500), me();
		}
		function me() {
			if (!L.value || !s.value?.held) return;
			let e = performance.now();
			i.api.launch(void 0, !0).then((t) => nr(t, e)).catch(() => {});
		}
		let he = /* @__PURE__ */ V(!1), ge, _e = 0, ve, ye = {
			left: !1,
			right: !1
		}, be = /* @__PURE__ */ new Set(), xe = 0, Se = 0, B = 1e400, Ce = 0, we = 0, Te = 0, Ee = 1, et = 0, tt = 0, nt = 0, rt = 0, it = !1, at = 1, ot = 0, st = 0, ct = 0, lt = 0, ut = 0, dt = 0, ft = -1e400, pt, mt = 0, ht = 0, gt = 0, _t = !1, vt = 0, yt = !1, bt = 2, xt = 16, St = rd(() => s.value?.players.find((e) => e.mine)), Ct = rd(() => s.value?.players.some((e) => !e.mine) ? [...s.value.players].sort((e, t) => Number(t.mine) - Number(e.mine)) : []), wt = rd(() => c.value === "flying" && !!St.value && St.value.cashedAt === void 0), Tt = rd(() => c.value === "flying" || c.value === "crashed"), Et = rd(() => s.value?.crashedAt === 50), en = rd(() => k?.records[xy.title]?.text ?? ""), tn = rd(() => (k?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), nn = rd(() => c.value === "crashed" ? Et.value ? "bg-gold" : "bg-reddy" : "bg-white"), rn = rd(() => O ? 1 : 1 + Math.min(.2, Math.log(u.value) * .13) + p.value * .12);
		function an(e, t = 1300) {
			b.value = {
				key: ++ut,
				text: e
			}, clearTimeout(lt), lt = window.setTimeout(() => b.value = void 0, t);
		}
		function on(e, t) {
			y.value = [...y.value, {
				key: ++dt,
				emoji: e,
				name: t,
				left: 8 + Math.random() * 55
			}].slice(-12);
		}
		let sn = { mounted(e, { value: t }) {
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
			r.onfinish = () => y.value = y.value.filter((e) => e.key !== t);
		} };
		function cn(e) {
			let t = performance.now();
			t - ft < 500 || (ft = t, v.value = !1, A.unlock(), A.tone(520, 900, .08, .06), a("feel", "light"), on(e, "You"), i.api.cheer(e).catch(() => {}));
		}
		let ln = /* @__PURE__ */ V(), un = /* @__PURE__ */ V(0), dn = /* @__PURE__ */ V(!1), fn = 0, pn = 0, mn = [];
		function hn() {
			mn.splice(0).forEach(clearTimeout), ln.value = void 0;
		}
		function gn(e) {
			hn(), fn = performance.now(), pn = 0, un.value = 0, ne.moon(e !== void 0), A.hush(), A.tone(1600, 90, ov, .12, "sawtooth"), A.tone(110, 26, .9, .36, "square", ov), A.tone(60, 24, 1.3, .36, "triangle", ov);
			let t = (e, t, n) => [
				1,
				1.26,
				1.5
			].forEach((r) => A.tone(e * r, e * r, n, .07, "sawtooth", ov + t));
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
			for (let { at: e } of av) {
				A.tone(500, 1500, .4, .02, "sine", e - .45), A.tone(130, 34, .45, .2, "square", e);
				for (let t = 0; t < 4; t++) A.tone(2600 - t * 300, 1400, .04, .03, "square", e + .12 + t * .07);
			}
			((e, t) => mn.push(window.setTimeout(t, O ? 0 : e)))(ov * 1e3, () => {
				ln.value = { text: "On the Moon!" }, a("feel", "success");
			}), e !== void 0 && (mn.push(window.setTimeout(() => ln.value = {
				text: "50 times your bet!",
				won: e
			}, pb)), mn.push(window.setTimeout(() => a("feel", "success"), 4e3)));
		}
		function _n(e) {
			let t = ln.value?.won;
			if (t === void 0) return;
			let n = O ? 1 : Math.min(1, (e - fn - pb) / mb);
			un.value = Math.round(t * (1 - (1 - Math.max(0, n)) ** 2)), Math.floor(n * 16) > pn && (pn = Math.floor(n * 16), p.value = 1, pn < 16 ? A.tone(700 + pn * 70, 900 + pn * 90, .07, .08) : [
				1047,
				1319,
				1568,
				2093
			].forEach((e, t) => A.tone(e, e, .5, .1, "triangle", t * .05)));
		}
		function vn() {
			A.hush(), A.tone(150, 28, .9, .34, "sawtooth"), A.tone(75, 24, 1.1, .3, "square");
			for (let e = 0; e < 5; e++) A.tone(420 - e * 40, 160, .06, .07, "square", .12 + e * .09);
			A.tone(240, 620, .16, .1, "triangle", .36);
		}
		async function yn() {
			let e = performance.now();
			c.value === "betting" && j.pump && (A.unlock(), de++, N.value = Math.min(1, N.value + 1 / dv.full), ne.pump(), A.tone(170 + N.value * 420, 300 + N.value * 620, .07, .09, "square"), a("feel", "light"), e - I > 400 && await bn());
		}
		async function bn() {
			if (!de || F || !s.value) return;
			let e = Math.min(dv.once, de);
			de = 0, F = !0, I = performance.now(), await i.api.pump?.(s.value.round, e).catch(() => {}), F = !1;
		}
		async function xn(e) {
			if (!s.value || be.has(e)) return;
			be.add(e), ne.greet(e), A.win(), a("feel", "success");
			let t = cv.find((t) => t.id === e), n = ie.value?.met[e] ?? 0, { round: r, startAt: o } = s.value, c = o + xv(t.at) - performance.now() - xe;
			c > -60 && await new Promise((e) => setTimeout(e, c + 60));
			try {
				ie.value = await i.api.meet(r, e), (ie.value.met[e] ?? 0) > n && an(n ? `${t.name} again!` : `${t.name} joins your crew!`);
			} catch {}
		}
		function Sn(e) {
			if (he.value) {
				ve = {
					id: e.pointerId,
					x: e.clientX
				}, S.value?.setPointerCapture(e.pointerId);
				return;
			}
			let { left: t, top: n } = S.value.getBoundingClientRect(), r = ne.at(e.clientX - t, e.clientY - n);
			r && "friend" in r ? xn(r.friend) : r && yn();
		}
		function Cn(e) {
			ve?.id === e.pointerId && (_e = Math.max(-1, Math.min(1, (e.clientX - ve.x) / 46)), Math.abs(e.clientX - ve.x) > 60 && (ve.x = e.clientX - Math.sign(e.clientX - ve.x) * 60));
		}
		function wn(e) {
			ve?.id === e.pointerId && (ve = void 0, _e = 0);
		}
		function Tn(e) {
			if (e.key === "ArrowLeft") ye.left = e.type === "keydown";
			else if (e.key === "ArrowRight") ye.right = e.type === "keydown";
			else return;
			he.value && e.preventDefault();
		}
		function En(e) {
			if (ge) {
				if (ge.t < 1) {
					if (Ey(ge, ge.round, ve ? _e : Number(ye.right) - Number(ye.left), e), ge.t < 1) return;
					let t = mv(ge.x), n = t.points * hv(ge.height);
					an(n ? `${t.text} +${n}` : t.text), t.points === 10 ? (A.tone(900, 160, .35, .16, "sine"), A.win(!0)) : n ? A.win() : A.tone(260, 70, .4, .16, "sawtooth"), a("feel", n ? "success" : "error");
				}
				ge.rest += e / 1e3, ge.sent || (ge.sent = !0, i.api.land(ge.round, Math.round(ge.x)).then((e) => ie.value = e).catch(() => {})), ge.rest > 1.5 && (ge = void 0, he.value = !1, ve = void 0, _e = 0);
			}
		}
		function er() {
			te.value = !1, localStorage.removeItem(`nullos.games.seen.${fb}`), D.value++;
		}
		function tr() {
			_.value = !0, clearTimeout(ct), ct = window.setTimeout(() => _.value = !1, 900);
		}
		function nr(e, t) {
			let n = s.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			B *= 1.05, r - t <= B && (B = r - t, Se = e.serverNow - (t + r) / 2, !n || Math.abs(Se - xe) > 1e3) && (xe = Se), s.value = e, me(), N.value = de || F ? Math.max(N.value, e.fuel ?? 0) : e.fuel ?? 0, N.value === 1 && fe !== e.round && e.crashedAt === void 0 && r + xe < e.startAt && (fe = e.round, an("Full tank!"), A.win());
			for (let { id: t, emoji: n, name: r, mine: i } of e.cheers) pt === void 0 || i || t <= pt || (on(n, r), A.tone(420, 700, .06, .03));
			pt = Math.max(pt ?? 0, ...e.cheers.map((e) => e.id));
			let o = n?.round !== e.round;
			if (o) {
				n?.players.some((e) => e.mine) && i.api.crew?.().then((e) => ie.value = e).catch(() => {}), ne.reset(), hn(), be.clear(), de = 0, N.value = e.fuel ?? 0, x.value = "";
				let t = _v(r + xe - e.startAt);
				we = vv.filter((e) => e.at <= t).length, rt = 0, it = !1, at = 1;
			}
			if (n && !o && e.players.forEach((e, t) => {
				e.mine || e.cashedAt === void 0 || n.players[t]?.cashedAt !== void 0 || (ne.jump(e.name, `+${e.won}`), A.tone(700, 1e3, .1, .06));
			}), e.crashedAt !== void 0 && (o || n?.crashedAt === void 0) && (Te = r, Ee = o ? e.crashedAt : u.value, Ce = Math.log(e.crashedAt), n && !document.hidden)) {
				if (e.crashedAt === 50 ? gn(St.value?.cashedAt === 50 && !ge ? St.value.won : void 0) : (ne.crash(), vn()), tr(), b.value = void 0, St.value?.cashedAt !== void 0 && e.crashedAt < 50) {
					let t = xv(e.crashedAt) - xv(St.value.cashedAt);
					t < 1e3 && (an(`${(Math.max(10, t) / 1e3).toFixed(2)}s to spare!`), ne.win(), A.win()), a("feel", "light");
				} else St.value && St.value.cashedAt === void 0 && (A.tone(320, 35, .7, .16, "sawtooth", .25), a("feel", "error"));
			}
			St.value?.cashedAt !== void 0 && tt !== e.round && (tt = e.round, et = r, tr(), p.value = 1, j.land && n && St.value.cashedAt < 50 && !document.hidden ? (ge = {
				...Ty(e.round),
				round: e.round,
				height: St.value.cashedAt,
				rest: 0,
				sent: !1
			}, he.value = !0, an("Steer into the spa!")) : St.value.cashedAt < 50 && ne.jump("You", `+${St.value.won}`, !0), mn.length || (ne.win(), A.win(St.value.cashedAt >= 5)), a("feel", "success"), k?.refresh());
		}
		async function rr() {
			if (!(_t || document.hidden)) {
				_t = !0, vt = performance.now();
				try {
					let e = performance.now();
					nr(await i.api.state(), e), yt && (x.value = ""), yt = !1;
				} catch (e) {
					yt = !0, x.value = e.message;
				} finally {
					_t = !1;
				}
			}
		}
		async function ir(e) {
			if (!m.value && s.value) {
				A.unlock(), m.value = !0, x.value = "", yt = !1, a("feel", "light");
				try {
					let t = performance.now();
					nr(await e(s.value.round), t);
				} catch (e) {
					x.value = e.message;
				} finally {
					m.value = !1, k?.refresh(), h.value && cr();
				}
			}
		}
		function ar() {
			if (!_.value) {
				if (!g.value && (x.value = k?.refuse(l.value) ?? "", x.value)) return a("feel", "error");
				if (A.unlock(), c.value === "betting") {
					let e = l.value;
					ir((t) => i.api.bet(t, e));
				} else g.value = g.value ? 0 : l.value, A.tone(330, g.value ? 620 : 220, .1), a("feel", "light");
			}
		}
		function or(e) {
			l.value = e, g.value &&= e;
		}
		function sr() {
			wt.value && !h.value && (h.value = !0, m.value || cr());
		}
		function cr() {
			if (h.value = !1, wt.value) return ir((e) => i.api.cashOut(e).catch(() => i.api.cashOut(e)));
		}
		function lr(e, t) {
			let n = s.value;
			if (!n) return;
			xe += Math.max(-t * .05, Math.min(t * .05, Se - xe));
			let r = e + xe - n.startAt;
			if (n.crashedAt !== void 0) c.value = "crashed", u.value = Ee + (n.crashedAt - Ee) * Math.min(1, Math.max(0, (e - Te) / 220));
			else if (r < 0) {
				if (c.value = "betting", g.value && !St.value && !m.value) {
					let e = g.value;
					g.value = 0, ir((t) => i.api.bet(t, e));
				}
				u.value = 1, Ce = 0, d.value = Math.min(iv / 1e3, Math.ceil(-r / 1e3)), r > -3e3 && A.crowd((1 + r / 3e3) * .07), d.value !== st && (st = d.value) <= 3 && (A.tone(440, 440, .12, .14), St.value && a("feel", "light"));
			} else {
				if (c.value === "betting" && (st = 0, ne.liftoff(N.value), bn(), A.tone(120, 880, .5, .16), A.tone(60, 34, .9, .3, "sawtooth")), c.value !== "flying" && St.value) {
					let e = k?.records[xy.title]?.best ?? 0;
					rt = e >= 1.5 && e < 50 && _v(r) < e ? e : 0;
				}
				c.value = "flying", Ce = gv(r), u.value = _v(r), A.hum(110 * Math.exp(Ce * .6), .05 + Math.min(.05, Ce * .02)), A.crowd(.08 + Math.min(.05, Ce * .02)), wt.value && e > nt && (nt = e + Math.max(300, 950 - Ce * 260), A.heartbeat(), a("feel", "light"));
				let t = vv[we];
				if (t && u.value >= t.at) {
					p.value = 1;
					let e = o[t.at];
					e && !(rt && yv(rt, t.at)) && an(e), rt && yv(rt, t.at) || ne.gate(t.color, t.at <= 10);
					let n = 392 * 1.122 ** we++;
					[
						1,
						1.26,
						1.5,
						2
					].forEach((e, t) => A.tone(n * e, n * e, .34, .07, "triangle", t * .045)), A.tone(200, 900, .3, .05, "sawtooth"), wt.value && a("feel", t.at <= 10 ? "success" : "light");
				}
				wt.value && rt && !it && u.value > rt && (it = !0, p.value = 1, an("Past your best!"), ne.gate("255,205,60", !0), [
					784,
					1047,
					1319,
					1568
				].forEach((e, t) => A.tone(e, e, .26, .1, "triangle", t * .06)), a("feel", "success")), wt.value && Math.floor(u.value) > at && e - ot > 130 && (at = Math.floor(u.value), ot = e, A.tick(Math.min(14, at), .045));
			}
			St.value?.won !== void 0 && (f.value = Math.round(St.value.won * (1 - (1 - Math.min(1, Math.max(0, e - et) / 700)) ** 3)));
		}
		function ur(e) {
			ht = requestAnimationFrame(ur);
			let t = Math.min(100, Math.max(0, e - mt));
			mt = e, p.value = p.value < .01 ? 0 : p.value * Math.exp(-t / 130), lr(e, t), _n(e), En(t), ue();
			let n = S.value, r = n?.getContext("2d");
			if (!n || !r) return;
			t > 0 && t < 100 && (xt += (t - xt) * .05), xt > 24 && bt > 1.4 && (bt = Math.max(1.4, bt - .3), xt = 16);
			let i = Math.min(bt, window.devicePixelRatio || 1), a = Math.round(n.clientWidth * i), o = Math.round(n.clientHeight * i);
			(n.width !== a || n.height !== o) && (n.width = a, n.height = o), r.setTransform(i, 0, 0, i, 0, 0);
			let l = c.value === "crashed" ? Et.value ? "top" : "crashed" : c.value === "flying" ? "flying" : "ground", u = tv();
			dn.value = u;
			let d = !u && n.clientHeight <= 640, f = u ? 24 : (w.value?.offsetHeight ?? 0) - (T.value?.offsetHeight ?? 0) + 6;
			ee.value = u || Tt.value ? f : (w.value?.offsetHeight ?? 0) + 2;
			let m = f + (u ? 130 : d ? 72 : 116), h = u ? 0 : (C.value?.offsetHeight ?? 0) - (E.value?.offsetTop ?? 0), g = s.value ? (s.value.startAt - e - xe) / 1e3 : 9;
			ne.draw(r, n.clientWidth, n.clientHeight, {
				phase: l,
				climb: Ce,
				time: e,
				wait: g,
				top: m,
				bottom: h,
				fuel: N.value,
				aboard: wt.value && j.meet,
				met: ie.value?.met,
				record: wt.value ? rt : 0,
				round: s.value?.round,
				landing: ge && {
					t: ge.t,
					rest: ge.rest,
					x: ge.x,
					v: ge.v,
					wind: wy(ge.round, ge.t),
					bonus: hv(ge.height),
					others: (s.value?.landings ?? []).filter((e) => !e.mine)
				}
			});
		}
		function dr() {
			de && performance.now() - I > 400 && bn(), performance.now() - vt >= (c.value === "flying" ? 240 : c.value === "crashed" ? 400 : 1e3) && rr();
		}
		function fr() {
			document.hidden ? (A.hush(), g.value = 0) : rr();
		}
		let pr;
		return _o(() => {
			if (pr = E0("#1f2560"), i.brand) {
				let e = new Image();
				e.onload = () => ne.dress(e), e.src = i.brand;
			}
			i.spa?.forEach((e, t) => {
				let n = new Image();
				n.onload = () => ne.join(t, n), n.src = e;
			});
			for (let [e, t] of Object.entries(j.meet ? i.crew ?? {} : {})) {
				let n = new Image();
				n.onload = () => ne.meet(e, n), n.src = t;
			}
			i.api.crew?.().then((e) => ie.value ??= e).catch(() => {}), window.addEventListener("keydown", Tn), window.addEventListener("keyup", Tn), rr(), ht = requestAnimationFrame(ur), gt = window.setInterval(dr, 60), document.addEventListener("visibilitychange", fr);
		}), bo(() => {
			hn(), pr?.(), cancelAnimationFrame(ht), clearInterval(gt), clearTimeout(ct), clearTimeout(lt), document.removeEventListener("visibilitychange", fr), window.removeEventListener("keydown", Tn), window.removeEventListener("keyup", Tn), A.close();
		}), (t, n) => (W(), G("div", {
			ref_key: "root",
			ref: C,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#1f2560] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			K("div", {
				ref_key: "bar",
				ref: w,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(W(), eu(e_, {
				key: D.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: H(A),
				game: {
					...H(xy),
					id: fb
				},
				"how-to": re,
				quiet: Tt.value
			}, {
				default: ia(() => [as(t.$slots, "header", {}, () => [n[7] ||= K("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Nullo Crash", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), K("div", {
				ref_key: "boxes",
				ref: T,
				class: P(["transition-opacity duration-300", Tt.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [H(k)?.data ? (W(), eu(o6, {
				key: 0,
				coins: H(k).coins,
				best: en.value,
				place: tn.value,
				of: H(k).data.week.length,
				onClub: n[0] ||= (e) => te.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of"
			])) : Y("", !0)], 2)], 512),
			te.value && H(k) ? (W(), eu(og, {
				key: 0,
				club: H(k),
				onClose: n[1] ||= (e) => te.value = !1,
				onHowTo: er
			}, null, 8, ["club"])) : Y("", !0),
			M.value && ie.value ? (W(), eu(by, {
				key: 1,
				crew: ie.value,
				photos: i.crew ?? {},
				album: j.meet,
				landings: j.land,
				progress: e.milestones ? oe.value : void 0,
				onClose: n[2] ||= (e) => M.value = !1
			}, null, 8, [
				"crew",
				"photos",
				"album",
				"landings",
				"progress"
			])) : Y("", !0),
			q(rg, { keys: j.land ? "Space to bet and to bail out, arrows to steer" : "Space to bet and to bail out" }, null, 8, ["keys"]),
			K("div", s6, [
				K("canvas", {
					ref_key: "canvas",
					ref: S,
					class: "absolute inset-0 block h-full w-full touch-none",
					role: "img",
					onPointerdown: Sn,
					onPointermove: Cn,
					onPointerup: wn,
					onPointercancel: wn,
					"aria-label": "Brand in a homemade rocket, with his headlamp on"
				}, null, 544),
				K("div", c6, [(W(!0), G(U, null, is(y.value, (e) => aa((W(), G("span", {
					key: e.key,
					class: "absolute bottom-[36%] flex flex-col items-center lg:bottom-10",
					style: ce({ left: `${e.left}%` })
				}, [K("span", l6, z(e.emoji), 1), K("span", u6, z(e.name), 1)], 4)), [[sn, e.key]])), 128))]),
				K("div", {
					class: "pointer-events-none absolute inset-x-0 text-center",
					style: ce({ top: `${ee.value}px` })
				}, [
					c.value === "betting" ? (W(), G(U, { key: 0 }, [s.value?.held && !L.value ? (W(), G("div", d6, [
						K("button", {
							type: "button",
							class: "rounded-2xl border-[3px] border-black bg-yellowy px-4 pt-[0.12em] font-tusker-7600 text-2xl leading-[1.5] uppercase shadow-cartoon active:translate-y-0.5",
							disabled: m.value,
							onClick: n[3] ||= (e) => ir(() => i.api.launch(pe.value || void 0))
						}, "Launch", 8, f6),
						K("label", p6, [
							n[8] ||= J(" to ", -1),
							aa(K("input", {
								"onUpdate:modelValue": n[4] ||= (e) => pe.value = e,
								type: "number",
								inputmode: "decimal",
								min: "1",
								max: H(50),
								step: "any",
								placeholder: "random",
								class: "w-18 [appearance:textfield] bg-transparent text-center outline-none select-text",
								"aria-label": "Testing: how high it goes. Empty is random"
							}, null, 8, m6), [[
								im,
								pe.value,
								void 0,
								{ number: !0 }
							]]),
							n[9] ||= J(" x ", -1)
						]),
						n[10] ||= K("span", { class: "basis-full" }, null, -1),
						K("button", {
							type: "button",
							class: "rounded-full border-[3px] border-black bg-white px-3 py-0.5 text-sm font-black active:translate-y-0.5",
							onClick: R
						}, "See the real game")
					])) : (W(), G("div", h6, [n[11] ||= K("p", { class: "pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase" }, "Takeoff in", -1), aa((W(), G("p", { class: P(["-mt-[0.2em] pt-[0.3em] font-tusker-7600 text-7xl leading-none lg:text-8xl max-lg:[@media(max-height:760px)]:text-4xl", d.value <= 3 && "text-yellowy"]) }, [J(z(d.value), 1)], 2)), [[H(ih), d.value]])])), s.value?.history.length ? (W(), G("ol", g6, [(W(!0), G(U, null, is(s.value.history.slice(0, 5), (e, t) => (W(), G("li", {
						key: t,
						class: P(["rounded-full border-2 border-black px-1.5 text-xs font-black", e >= 10 ? "bg-pinky" : e >= 2 ? "bg-greeny" : "bg-white"])
					}, z(e.toFixed(2)) + "x ", 3))), 128))])) : Y("", !0)], 64)) : c.value === "loading" ? Y("", !0) : aa((W(), G("span", {
						key: 1,
						"data-multiplier": "",
						class: P(["inline-block min-w-40 origin-top rounded-2xl border-[3px] border-black px-4 pt-[0.12em] font-tusker-7600 text-5xl leading-[1.15] tabular-nums shadow-cartoon transition-colors duration-300 will-change-transform lg:text-7xl", nn.value]),
						style: ce({ transform: `scale(${rn.value})` })
					}, z(u.value.toFixed(2)) + "x", 7)), [[lf, !ln.value || he.value || dn.value]]),
					ln.value && !he.value ? (W(), G("p", {
						key: ln.value.text,
						class: "font-tusker-7600 leading-[1.1] whitespace-nowrap text-yellowy uppercase [-webkit-text-stroke:9px_#000] [paint-order:stroke_fill] lg:mt-10",
						role: "status"
					}, [aa((W(), G("span", { class: P(["block pt-[0.25em]", ln.value.won === void 0 ? "text-[clamp(2rem,11vw,3rem)] lg:text-7xl" : "text-xl text-white lg:text-4xl"]) }, [J(z(ln.value.text), 1)], 2)), [[H(ih), ln.value.text]]), ln.value.won === void 0 ? Y("", !0) : (W(), G("span", {
						key: 0,
						class: "-mt-[0.1em] block pt-[0.25em] text-6xl tabular-nums lg:text-8xl",
						"aria-label": `You won ${ln.value.won}`,
						style: ce({ transform: `scale(${1 + p.value * .09})` })
					}, "+" + z(un.value.toLocaleString("en-CA")), 13, _6))])) : c.value === "crashed" && !b.value && !(Et.value && mn.length) ? (W(), G("p", v6, [aa((W(), G("span", y6, [J(z(Et.value ? "Brand landed on the Moon!" : "Kaboom! Brand is fine."), 1)])), [[H(ih), s.value?.round]])])) : Y("", !0),
					b.value ? (W(), G("p", {
						key: b.value.key,
						class: "mt-6 max-lg:[@media(max-height:640px)]:mt-4 lg:mt-10",
						"aria-live": "polite"
					}, [aa((W(), G("span", b6, [J(z(b.value.text), 1)])), [[H(ih), b.value.key]])])) : Y("", !0)
				], 4)
			]),
			K("ul", {
				ref_key: "riders",
				ref: E,
				class: "relative z-10 flex h-13 shrink-0 items-center gap-1.5 overflow-x-auto px-2 pb-1 max-lg:mt-auto lg:col-start-2 lg:row-start-2 lg:pb-2 flat:hidden",
				"aria-label": "Who's in"
			}, [(W(!0), G(U, null, is(Ct.value, (e, t) => aa((W(), G("li", {
				key: t,
				class: P(["shrink-0 rounded-xl border-[3px] border-black px-2 text-center text-xs leading-tight font-bold transition-colors", e.cashedAt === void 0 ? c.value === "crashed" ? "bg-reddy" : e.mine ? "bg-yellowy" : "bg-white" : "bg-greeny"])
			}, [
				J(z(e.mine ? "You" : e.name), 1),
				n[12] ||= K("br", null, null, -1),
				J(" " + z(e.cashedAt === void 0 ? c.value === "crashed" ? `-${e.bet}` : e.bet : `${e.cashedAt.toFixed(2)}x +${e.won}`), 1)
			], 2)), [[H(ih), e.cashedAt]])), 128))], 512),
			K("div", x6, [
				q(sh, { text: x.value }, null, 8, ["text"]),
				c.value === "loading" ? Y("", !0) : (W(), G("div", {
					key: 0,
					class: P(["absolute right-3 bottom-full mb-14 flex flex-col gap-1.5 transition-opacity duration-300 lg:static lg:mb-2 lg:flex-row lg:justify-center flat:inline-flex flat:mr-2 flat:align-top", [he.value && "max-lg:pointer-events-none max-lg:opacity-0", x.value && "flat:hidden!"]]),
					role: "group",
					"aria-label": "React to the flight"
				}, [(W(!0), G(U, null, is(H(rv), (e) => (W(), G("button", {
					key: e,
					type: "button",
					class: P(["size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90", !v.value && "max-lg:hidden"]),
					"aria-label": `React ${e}`,
					onClick: (t) => cn(e)
				}, z(e), 11, S6))), 128)), K("button", {
					type: "button",
					class: "size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90 lg:hidden",
					"aria-expanded": v.value,
					"aria-label": "React",
					onClick: n[5] ||= (e) => v.value = !v.value
				}, z(v.value ? "×" : "🙂"), 9, C6)], 2)),
				ie.value && (j.meet || j.land) ? (W(), G("button", {
					key: 1,
					type: "button",
					class: P(["absolute bottom-full left-3 mb-14 flex h-11 items-center gap-1.5 rounded-full border-[3px] border-black bg-white px-3 font-black text-black transition-opacity duration-300 active:scale-95 lg:static lg:mx-auto lg:mb-2 flat:inline-flex", [(Tt.value || he.value) && "max-lg:pointer-events-none max-lg:opacity-0", x.value && "flat:hidden!"]]),
					"aria-label": "Your crew, and the best landings",
					onClick: n[6] ||= (e) => M.value = !0
				}, [q(t6, {
					name: "crew",
					class: "size-5"
				}), J(z(j.meet ? `${ae.value}/${H(cv).length}` : "Landings"), 1)], 2)) : Y("", !0),
				K("div", { class: P(["mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:p-2.5 lg:h-52 flat:h-41", wt.value ? "max-lg:border-transparent" : "max-lg:border-black max-lg:bg-white max-lg:shadow-cartoon"]) }, [wt.value ? (W(), G("button", {
					key: 0,
					type: "button",
					class: P(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5", u.value >= 10 ? "bg-pinky" : u.value >= 5 ? "bg-orangey" : u.value >= 2 ? "bg-yellowy" : "bg-greeny"]),
					disabled: h.value,
					"data-key": "Space",
					onPointerdown: sm(sr, ["prevent"]),
					onClick: sr
				}, [K("span", T6, z(m.value || h.value ? "Jumping…" : "Bail out"), 1), aa((W(), G("span", E6, [q(t6, {
					name: "coin",
					class: "size-11"
				}), J(z(Math.floor(St.value.bet * u.value + 1e-9)), 1)])), [[H(ih), Math.floor(u.value)]])], 42, w6)) : St.value && c.value === "betting" ? (W(), G(U, { key: 1 }, [
					aa((W(), G("p", eb, [J("You're in for " + z(St.value.bet) + "!", 1)])), [[H(ih), St.value.bet]]),
					K("p", tb, z(he.value ? "Slide on the picture to steer!" : j.pump ? N.value < 1 ? "Tap the rocket to pump it up!" : "Full tank! Hold on tight." : "Hold on tight, and bail out in time."), 1),
					j.pump ? (W(), G("div", {
						key: 0,
						class: P([he.value && "opacity-30", "mx-auto h-5 w-full max-w-60 overflow-hidden rounded-full border-[3px] border-black bg-white"]),
						role: "progressbar",
						"aria-label": "Tank",
						"aria-valuenow": Math.round(N.value * 100)
					}, [K("div", {
						class: P(["h-full origin-left transition-transform duration-150", N.value < 1 ? "bg-pinky" : "bg-yellowy"]),
						style: ce({ transform: `scaleX(${N.value})` })
					}, null, 6)], 10, nb)) : Y("", !0)
				], 64)) : c.value === "loading" ? x.value ? Y("", !0) : (W(), G("p", db, "Loading…")) : (W(), G(U, { key: 2 }, [
					St.value?.cashedAt === H(50) ? (W(), G("p", rb, "You reached the Moon!")) : St.value?.cashedAt === void 0 ? St.value ? (W(), G("p", ob, "You lost " + z(St.value.bet), 1)) : (W(), G("p", sb, z(c.value === "betting" ? "Get in before takeoff!" : "Get in on the next flight!"), 1)) : (W(), G("p", ib, [K("b", ab, "+" + z(f.value), 1), J(" at " + z(St.value.cashedAt.toFixed(2)) + "x. " + z(c.value === "crashed" ? Et.value ? "All the way up!" : `It went to ${s.value?.crashedAt?.toFixed(2)}x.` : "How far will it go?"), 1)])),
					q(eh, {
						"model-value": l.value,
						bets: H(nv),
						disabled: m.value || _.value,
						"onUpdate:modelValue": or
					}, null, 8, [
						"model-value",
						"bets",
						"disabled"
					]),
					K("button", {
						type: "button",
						class: P(["h-18 w-full shrink-0 rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", g.value ? "bg-yellowy" : "bg-greeny"]),
						disabled: m.value || _.value,
						"data-key": "Space",
						onClick: ar
					}, [K("span", lb, [q(t6, {
						name: "rocket",
						class: "size-6"
					}), J(z(g.value ? `In for ${g.value}` : `Bet ${l.value}`), 1)]), K("span", ub, z(g.value ? "Next flight. Tap to cancel" : c.value === "betting" ? "On this flight" : "On the next flight"), 1)], 10, cb)
				], 64))], 2)
			])
		], 512));
	}
}), gb = [
	10,
	20,
	50,
	100
], _b = [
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
], vb = (e) => e.filter(Boolean).length;
// new-games/bongaroo/backdrop.ts
function yb(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var bb = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), xb = () => bb.matches, Sb = (e, t, n, r, i) => ({
	id: `roo-${e}-${t}`,
	tier: n,
	title: r,
	detail: i,
	of: e,
	need: t
}), Cb = [
	Sb("drops", 100, "uncommon", "Hop Along", "Drop 100 kangaroos"),
	Sb("best", 6, "uncommon", "Big Hop", "Land in a 6x cup"),
	Sb("row", 4, "rare", "On the Bounce", "Make a profit 4 drops in a row"),
	Sb("sixes", 6, "rare", "Six Pack", "Hit 6x or better 6 times"),
	Sb("drops", 1e3, "rare", "Bongaroo Race", "Drop 1000 kangaroos"),
	Sb("best", 30, "epic", "Golden Kangaroo", "Land in a 30x cup"),
	Sb("row", 6, "epic", "Unstoppaboo", "Make a profit 6 drops in a row"),
	Sb("cups", _b.length, "lore", "Bottoms Up", `Land in all ${_b.length} cups`),
	Sb("thirties", 5, "gooner", "King of the Pouch", "Hit 30x 5 times")
], wb = {
	id: "roo-card",
	tier: "crown",
	title: "Jesse Card",
	detail: "Reach every Bongaroo milestone",
	card: "jesse-roo"
}, Tb = {
	id: "secret-roo",
	title: "Dizzy Kangaroo",
	detail: "One went left, right, left, right, all the way down"
}, Eb = (e, t) => Math.min(e.need, Math.floor(t[e.of]));
function e8(e) {
	let t = Cb.filter((t) => Eb(t, e) >= t.need).map((e) => e.id);
	return t.length === Cb.length ? [...t, wb.id] : t;
}
// new-games/bongaroo/roo.ts
var t8 = 4;
function n8(e, t) {
	let n = document.createElement("canvas");
	n.width = n.height = e * 2 * t8;
	let r = n.getContext("2d");
	return r.scale(t8, t8), r.translate(e, e), r.lineJoin = r.lineCap = "round", r.strokeStyle = "#000", t(r), {
		el: n,
		half: e
	};
}
var r8 = (e, t, n = 1) => e.drawImage(t.el, -t.half * n, -t.half * n, t.half * 2 * n, t.half * 2 * n);
function i8(e, t, n, r, i, a = i, o = 0, s = 0) {
	e.beginPath(), e.ellipse(n, r, i, a, o, 0, Math.PI * 2), e.fillStyle = t, e.fill(), s && (e.lineWidth = s, e.stroke());
}
function a8(e, t, n, r = 0) {
	let i = new Path2D(t);
	e.fillStyle = n, e.fill(i), r && (e.lineWidth = r, e.stroke(i));
}
var o8 = (e) => n8(20, (t) => {
	for (let e of [-1, 1]) i8(t, "#c8793a", e * 5.4, -11, 3.1, 6.6, e * .28, 1.8), i8(t, "#ffc9a0", e * 5.4, -10.6, 1.3, 4, e * .28);
	i8(t, "#e0954f", 0, 0, 10, 9.4, 0, 2), a8(t, "M-9 4.500 Q0 9.500 9 4.500 L6 9 L0 14.500 L-6 9 Z", e, 1.8), i8(t, "#ffe0bd", 0, 3.2, 5.6, 4.3), i8(t, "#2a1206", 0, .9, 2.3, 1.6);
	for (let e of [-1, 1]) i8(t, "#000", e * 4.5, -2.4, 1.7, 2.2), i8(t, "#fff", e * 4.5 + .5, -3.1, .7);
});
function s8(e, t, n, r) {
	e.save(), e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.rotate(-.1 + r * .1);
	let i = (t, n) => {
		e.save(), e.translate(t, -26), e.rotate(r * .75), a8(e, "M-13 -8 Q6 -16 12 -2 Q12 8 2 14 L0 19 L24 21 Q30 25 24 28 L-6 28 Q-12 26 -9 19 L-6 12 Q-16 6 -13 -8 Z", n, 3), e.restore();
	};
	i(6, n), i8(e, n, 30, -93, 4, 11, .35, 3), a8(e, "M-70 -12 Q-44 -8 -24 -34 Q-12 -56 14 -62 Q20 -68 21 -78 Q24 -90 36 -88 Q42 -86 53 -78 Q58 -73 51 -69 Q42 -66 37 -66 Q37 -46 24 -30 Q8 -12 -12 -18 Q-36 2 -68 -4 Q-76 -8 -70 -12 Z", t, 3), a8(e, "M33 -52 Q33 -38 20 -28 Q10 -20 4 -22 Q18 -36 21 -52 Z", "#fff0c2"), i8(e, t, 24, -94, 4.4, 12, -.1, 3), i8(e, "#ffc9a0", 24.5, -93, 1.7, 7.5, -.1);
	for (let [n, r] of [[36, -44], [30, -38]]) i8(e, t, n, r, 9, 4.6, -.35, 2.6);
	i8(e, "#000", 38, -79, 2.3, 3), i8(e, "#fff", 38.8, -80.2, .9), i8(e, "#2a1206", 53, -75, 2.8, 2.4), i(-8, t), e.restore();
}
var c8 = (e, t) => n8(8, (n) => {
	n.beginPath();
	for (let e = 0; e <= 42; e++) {
		let t = e / 42 * Math.PI * 2, r = e % 3 == 0 ? 6.9 : 6;
		n.lineTo(Math.cos(t) * r, Math.sin(t) * r);
	}
	n.closePath(), n.fillStyle = e, n.fill(), n.lineWidth = 1.5, n.stroke(), i8(n, t, 0, 0, 3.7), i8(n, "#ffffffcc", -1.6, -2, 1.2, .8, -.6);
});
function l8(e, t, n) {
	let r = e.createLinearGradient(-34, 0, 40, 0);
	for (let [e, t] of [
		[0, "#a85a24"],
		[.35, "#e79a55"],
		[.6, "#d98540"],
		[1, "#8f4a1c"]
	]) r.addColorStop(e, t);
	e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000";
	let i = 1 - t * .12;
	for (let [t, n] of [[35, .2], [47, .55]]) i8(e, r, t, -88, 4.6, 12, n, 3), i8(e, "#ffc9a0", t, -87, 1.9, 7.5, n);
	a8(e, "M18 -58 Q22 -78 38 -80 Q56 -80 63 -68 Q66 -60 56 -58 Q46 -55 40 -44 Z", r, 3), i8(e, "#2a1206", 62.5, -67, 3.2, 2.6), n ? (e.lineWidth = 2.4, e.beginPath(), e.arc(47, -70, 3.4, .2, Math.PI - .2), e.stroke()) : (i8(e, "#000", 47, -70, 2.8, 3.6), i8(e, "#fff", 48, -71.5, 1.1)), e.save(), e.scale(i, 1 + t * .05), a8(e, "M-10 0 C-9 -14 -14 -18 -24 -28 C-42 -46 -34 -78 -4 -80 C26 -82 44 -62 38 -42 C33 -24 14 -20 11 0 Z", r, 3.5), e.strokeStyle = "#ffffff99", e.lineWidth = 5, e.beginPath(), e.moveTo(-23, -52), e.quadraticCurveTo(-22, -66, -9, -71), e.stroke(), e.strokeStyle = "#000", i8(e, "#d98540", 20, -44, 9, 5, .5, 2.6), i8(e, "#c8793a", -22, -24, 9, 5.5, -.7, 2.6), i8(e, "#3a1a08", 0, 0, 10.5, 3.6, 0, 2.6), e.restore();
}
function u8(e) {
	e.save(), e.rotate(2.3), e.strokeStyle = "#000", e.lineJoin = "round";
	let t = e.createLinearGradient(-13, 0, 13, 0);
	for (let [e, n] of [
		[0, "#9aa4b5"],
		[.35, "#ffffff"],
		[1, "#8a93a5"]
	]) t.addColorStop(e, n);
	a8(e, "M-9 0 H9 L13 6 V42 L10 47 H-10 L-13 42 V6 Z", t, 3), a8(e, "M-13 13 H13 V35 H-13 Z", "#ffe927", 2.5), e.font = "11px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = "#000", e.rotate(Math.PI), e.fillText("ROO", 0, -24), e.restore();
}
// new-games/bongaroo/scene.ts
var d8 = [
	"#ffe927",
	"#ff9cdd",
	"#8fe8ff",
	"#7dffb0",
	"#ff6161"
], f8 = [
	"#ff3d6e",
	"#ff7a3d",
	"#ffc233",
	"#5fd0b4",
	"#70acfe",
	"#b79bff"
], p8 = (e) => f8[Math.min(e, 10 - e)], m8 = [
	"#ff6161",
	"#ffe927",
	"#5fd0b4",
	"#70acfe",
	"#ff9cdd"
], h8 = 2160, g8 = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), _8 = (e) => Math.abs(Math.sin(e * 91.7 + 3.1) * 24634.6345 % 1);
function v8(e, t, { top: n, bottom: r }) {
	let i = g8((t - n - r) * .13, 38, 58), a = t - r - i - 10, o = g8((a - n) / 390, .62, 1.4), s = {
		x: e / 2,
		y: n + 128 * o
	}, c = s.y + 27 * o, l = (a - c - 4) / 10, u = Math.min(e / 11.3, Math.max(34, l * 1.35), 66), d = g8(Math.min(u * .4, l * .62), 8, 19);
	return {
		gap: u,
		cup: i,
		slotTop: a,
		radius: d,
		k: o,
		mouth: s,
		peg: (t, n) => ({
			x: e / 2 + (n - t / 2) * u,
			y: c + t * l
		}),
		spot: (t, n) => ({
			x: e / 2 + (n - t / 2) * u,
			y: t === 10 ? a + 8 : c + t * l - d - 3
		})
	};
}
function y8(e, t, n, r, i, a) {
	if (a <= 0) return;
	let o = e.createRadialGradient(t, n, 0, t, n, r);
	o.addColorStop(0, `rgba(${i},${a})`), o.addColorStop(1, `rgba(${i},0)`), e.save(), e.globalCompositeOperation = "lighter", e.fillStyle = o, e.fillRect(t - r, n - r, r * 2, r * 2), e.restore();
}
function b8(e, t, n, r, i) {
	let a = e.createLinearGradient(0, 0, 0, i);
	for (let [e, t] of [
		[0, "#2a1250"],
		[.35, "#7a2a7e"],
		[.68, "#f0665f"],
		[1, "#ffb655"]
	]) a.addColorStop(e, t);
	e.fillStyle = a, e.fillRect(0, 0, t, n), y8(e, t / 2, r - 30, Math.max(260, t * .45), "255,220,130", .7), e.fillStyle = "#fff";
	for (let n = 0; n < 40; n++) e.globalAlpha = .2 + _8(n + 60) * .5, e.fillRect(_8(n) * t, _8(n + 30) * r * .45, 1.8, 1.8);
	e.globalAlpha = 1;
	for (let [n, i, a, o] of [[
		"#a8406c",
		90,
		120,
		1
	], [
		"#6e2b62",
		58,
		74,
		4
	]]) {
		e.fillStyle = n, e.beginPath(), e.moveTo(0, r + 6);
		for (let n = 0; n <= t + 8; n += 8) e.lineTo(n, r - i * (.6 + .4 * Math.sin(n / a + o)));
		e.lineTo(t + 8, r + 6), e.fill();
	}
	for (let n = 0; n < t / 15; n++) {
		let t = n * 15 + _8(n) * 9, i = 46 + _8(n + 12) * 50;
		e.fillStyle = n % 2 ? "#3a1a4e" : "#451f55";
		for (let n = 0; n < 3; n++) {
			let a = r + 8 - i + n * i * .24;
			e.beginPath(), e.moveTo(t, a), e.lineTo(t + 7 + n * 4, a + i * .42), e.lineTo(t - 7 - n * 4, a + i * .42), e.fill();
		}
	}
	let o = e.createLinearGradient(0, r, 0, n);
	o.addColorStop(0, "#4f8a4a"), o.addColorStop(.3, "#2c5a3c"), o.addColorStop(1, "#163226"), e.fillStyle = o, e.fillRect(0, r, t, n - r);
}
function x8(e, t, n, r, i, a, o) {
	e.strokeStyle = "#000", e.lineJoin = "round", e.lineWidth = 2.5, e.fillStyle = o > .65 ? "#fff" : p8(t), e.beginPath(), e.moveTo(n - i, r + 3), e.lineTo(n + i, r + 3), e.lineTo(n + i * .76, r + a), e.lineTo(n - i * .76, r + a), e.closePath(), e.fill(), e.stroke(), e.fillStyle = "rgba(0,0,0,.16)";
	for (let t of [.72, .84]) e.fillRect(n - i * (1 - .24 * t) + 1.5, r + a * t, i * 2 * (1 - .24 * t) - 3, 1.6);
	e.beginPath();
	for (let [t, a] of [
		[-.62, .3],
		[0, .36],
		[.62, .3]
	]) e.moveTo(n + t * i + a * i, r + 2), e.arc(n + t * i, r + 2, a * i * (1 + o * .5), 0, Math.PI * 2);
	e.lineWidth = 3, e.stroke(), e.fillStyle = "#fff6dc", e.fill(), e.fillStyle = "#000", e.textAlign = "center", e.textBaseline = "middle";
	let s = String(_b[t]);
	e.font = `${Math.min(40, (i * 2 + 3) * (s.length > 2 ? .37 : .52))}px tusker-7600, Impact, sans-serif`, e.fillText(s, n, r + a * .54);
}
function S8(e) {
	let t = new Map(d8.map((e) => [e, o8(e)])), n = [
		c8("#ffc233", "#fff0a8"),
		c8("#d5dbe8", "#ffffff"),
		c8("#ff6161", "#ffc2c2")
	], r = /* @__PURE__ */ new Map(), i = _b.map(() => 9), a = [], o = 0, s = 0, c = 0, l = 9, u = 0, d = 0, f, p = "", m, h;
	function g(e, t, n, r) {
		let { gap: i, slotTop: a, mouth: o, cup: s, k: c, radius: l } = v8(t, n, r), u = a - i * 1.4;
		if (b8(e, t, n, u, a), h) {
			let n = g8(t * .3, 150, 330);
			e.drawImage(h, t > 700 ? t * .03 : -n * .3, u - n * .62, n, n * .7);
		}
		let [d, f] = [t > 700 ? t * .86 : t - 27, t > 700 ? 190 : 96], p = t > 700 ? 78 : 40;
		e.lineWidth = 6, e.strokeStyle = "#2a1230";
		for (let t of [-1, 1]) e.beginPath(), e.moveTo(d + t * p, u + 14), e.lineTo(d + t * p, u - f), e.stroke();
		let m = p / 5;
		for (let t = 0; t < 3; t++) for (let n = 0; n < 10; n++) e.fillStyle = (t + n) % 2 ? "#fff4e0" : "#2a1230", e.fillRect(d - p + n * m, u - f + t * m, m + .3, m + .3);
		let g = (e) => i * (1.05 + 5 * g8((e - o.y) / (a - o.y))), [_, v] = [o.y - 6 * c, a + s * .55], y = (n) => {
			e.beginPath(), e.moveTo(t / 2 - g(_) - n, _ - n), e.lineTo(t / 2 + g(_) + n, _ - n), e.lineTo(t / 2 + g(a) + n, a), e.lineTo(t / 2 + g(a) + n, v + n), e.lineTo(t / 2 - g(a) - n, v + n), e.lineTo(t / 2 - g(a) - n, a), e.closePath();
		};
		e.lineJoin = "round", y(5), e.fillStyle = "#000", e.fill(), y(2.5), e.fillStyle = "#c98244", e.fill(), e.save(), y(-3), e.fillStyle = "#4a2438", e.fill(), e.clip();
		let b = Math.max(26, i * .95);
		for (let n = 0, r = _; r < v; r += b, n++) {
			e.fillStyle = [
				"#54293c",
				"#4a2338",
				"#5b2e3f"
			][n % 3], e.fillRect(0, r, t, b - 2), e.strokeStyle = "rgba(20,5,20,.35)", e.lineWidth = 1.4;
			for (let i = 0; i < t / 60; i++) {
				let a = _8(n * 9 + i) * t;
				e.beginPath(), e.moveTo(a, r + b * (.3 + _8(i + n) * .4)), e.lineTo(a + 26 + _8(i) * 30, r + b * (.3 + _8(i + n) * .4)), e.stroke();
			}
		}
		y8(e, t / 2, o.y + 40, i * 5, "255,190,120", .22), e.restore(), e.fillStyle = "rgba(15,3,18,.5)";
		let { peg: x } = v8(t, n, r);
		for (let t = 0; t < 10; t++) for (let n = 0; n <= t; n++) {
			let r = x(t, n);
			i8(e, e.fillStyle, r.x + 1.5, r.y + 3, l * .5);
		}
	}
	function _(t, n, r, i, o) {
		if (!e) for (let e = 0; e < r && a.length < 260; e++) a.push({
			x: t + (_8(e) - .5) * 16,
			y: n,
			vx: (_8(e + 300) - .5) * i * .75,
			vy: -i * (.35 + _8(e + 600) * .75),
			r: 1.6 + _8(e + 900) * 3.6,
			age: 0,
			life: .5 + _8(e + 1200) * .7,
			color: e % 3 ? "#fff6dc" : o
		});
	}
	return {
		meet(e) {
			m = document.createElement("canvas"), m.width = e.naturalWidth, m.height = e.naturalHeight;
			let t = m.getContext("2d");
			t.drawImage(e, 0, 0);
			let n = t.createLinearGradient(0, m.height * .76, 0, m.height * .99);
			n.addColorStop(0, "rgba(0,0,0,0)"), n.addColorStop(1, "#000"), t.globalCompositeOperation = "destination-out", t.fillStyle = n, t.fillRect(0, 0, m.width, m.height);
		},
		build(e) {
			h = e, p = "";
		},
		hitPeg(e, t, n) {
			r.set(e * 20 + t, {
				age: 0,
				color: n
			});
		},
		hitSlot(e, t, n, r) {
			let a = _b[e];
			i[e] = 0, r && (u = Math.max(u, a >= 6 ? 1 : .45)), a >= 6 && (o = 1), a >= 30 && (l = 0), _(t, n + 6, a >= 30 ? 120 : a >= 6 ? 60 : a > 1 ? 18 : 7, a >= 6 ? 520 : a > 1 ? 260 : 150, p8(e));
		},
		release() {
			s = 1, c = 1;
		},
		draw(h, _, v, y, b, x, S) {
			let C = g8((b - d) / 1e3, 0, .05);
			d = b;
			let w = e ? 0 : b, T = (e) => Math.sin(w / h8 * e * Math.PI * 2), { gap: E, cup: ee, slotTop: te, radius: D, k: O, mouth: k, peg: ne } = v8(_, v, S);
			o = Math.max(0, o - C / 1.8), s = Math.max(0, s - C * 5), c = Math.max(0, c - C * 1.6), u = Math.max(0, u - C / 1.1), l += C;
			let A = [
				_,
				v,
				y,
				Math.round(S.top),
				Math.round(S.bottom)
			].join();
			if (!f || p !== A) {
				p = A, f = document.createElement("canvas"), f.width = Math.round(_ * y), f.height = Math.round(v * y);
				let e = f.getContext("2d");
				e.scale(y, y), g(e, _, v, S);
			}
			if (h.drawImage(f, 0, 0, _, v), o > 0) {
				h.save(), h.globalCompositeOperation = "lighter", h.translate(_ / 2, k.y), h.rotate(w / 1500), h.fillStyle = `rgba(255,205,90,${o * .2})`, h.beginPath();
				for (let e = 0; e < 12; e++) {
					let t = e / 12 * Math.PI * 2;
					h.moveTo(0, 0), h.arc(0, 0, v, t, t + .24);
				}
				h.fill(), h.restore();
			}
			if (m) {
				let t = _ / 2 - E * 1.6, n = Math.min(230 * O, (t + 26) * 1.12, te - S.top), r = n * m.width / m.height, i = e ? 0 : Math.abs(Math.sin((1 - u) * Math.PI * 3)) * u * 22 * O, a = _ > 700 ? _ / 2 - E * 2.6 - r : Math.min(-6, t - r), o = S.top + (_ > 700 ? 30 : 14) * O;
				h.save(), h.beginPath(), h.moveTo(0, 0), h.lineTo(_ / 2 - E * 1.05 - 5, 0), h.lineTo(_ / 2 - E * 1.05 - 5, k.y - 6 * O), h.lineTo(_ / 2 - E * 6.05 - 5, te), h.lineTo(0, te), h.clip(), h.save(), h.translate(a + r / 2, o + n), h.rotate(e ? 0 : T(1) * .016 + u * .05 * T(6)), h.drawImage(m, -r / 2, -n - i, r, n), h.restore();
				let s = e ? 0 : Math.max(0, T(1) * 6 - 5) + u, [c, l] = [a + r * .77, o + n * .31 - i];
				y8(h, c, l, 24 * O, "255,255,240", Math.min(.9, s)), h.restore();
			}
			for (let e = 0; e < 13; e++) {
				let t = e / 12, n = o > 0 ? Math.floor(w / 90 + e) % 2 == 0 : (Math.floor(w / 240) + e) % 3 == 0;
				for (let r of [-1, 1]) {
					let i = _ / 2 + r * E * (1.05 + 5 * t), a = k.y - 2 + (te - k.y) * t, o = m8[e % m8.length];
					n && y8(h, i, a, 15, "255,226,150", .75), h.globalAlpha = n ? 1 : .6, i8(h, o, i, a, 3.6), h.globalAlpha = 1, h.lineWidth = 1.5, h.strokeStyle = "#000", h.stroke();
				}
			}
			for (let t = 0; t < 10; t++) for (let i = 0; i <= t; i++) {
				let { x: a, y: o } = ne(t, i), s = r.get(t * 20 + i), c = s ? s.age += C : 9, l = Math.max(0, 1 - c / .4);
				l > 0 && s && (h.globalAlpha = l, h.strokeStyle = s.color, h.lineWidth = 2.5, h.beginPath(), h.arc(a, o, D * .6 + (e ? 4 : (1 - l) * 20), 0, Math.PI * 2), h.stroke(), h.globalAlpha = 1), h.save(), h.translate(a, o + (e ? 0 : Math.sin(l * Math.PI) * 3)), h.rotate(t * 1.3 + i * .7 + (e ? 0 : l * 1.4)), r8(h, n[(t + i) % 3], D / 12.5 * (1 + l * .35)), h.restore();
			}
			h.lineCap = "round";
			for (let e of x) {
				let t = e.partner;
				if (!t || !x.includes(t)) continue;
				let n = Math.hypot(e.x - t.x, e.y - t.y);
				if (!(n > E * 5.5)) for (let [r, i] of [["#000", 5.5], ["#fff4e0", 2.6]]) h.strokeStyle = r, h.lineWidth = i, h.beginPath(), h.moveTo(e.x, e.y + D * .6), h.quadraticCurveTo((e.x + t.x) / 2, (e.y + t.y) / 2 + Math.max(4, E * 1.3 - n * .2), t.x, t.y + D * .6), h.stroke();
			}
			for (let n of x) h.save(), h.translate(n.x, n.y), e || (h.rotate(n.side * (.3 - n.squash * .5)), h.scale(1 + n.squash * .24, 1 - n.squash * .24)), r8(h, t.get(n.color) ?? [...t.values()][0], D / 10), h.restore();
			h.textAlign = "center", h.textBaseline = "middle", _b.forEach((t, n) => {
				let r = i[n] += C, a = Math.max(0, 1 - r / .8), o = _ / 2 + (n - 5) * E, s = E / 2 - 1.5, c = te + (e ? 0 : Math.sin(g8(r / .35) * Math.PI) * 9);
				t >= 30 && y8(h, o, c + ee / 2, E * 1.15, "255,70,120", e ? .5 : .5 + T(2) * .25), a > 0 && y8(h, o, c, E * 1.5, "255,240,190", a * .8), x8(h, n, o, c, s, ee, a);
			}), a = a.filter((e) => (e.age += C) < e.life);
			for (let e of a) e.vy += 900 * C, e.x += e.vx * C, e.y += e.vy * C, h.globalAlpha = 1 - (e.age / e.life) ** 2, i8(h, e.color, e.x, e.y, e.r);
			h.globalAlpha = 1, h.save(), h.translate(k.x, k.y), h.scale(O, O);
			let j = e ? 0 : c;
			if (j > 0 && (h.strokeStyle = "#ffb52e", h.lineWidth = 5 * Math.min(1, j * 2), h.beginPath(), h.moveTo(-13, -98), h.quadraticCurveTo(-6, -96, -4, -74), h.stroke()), h.rotate(e ? 0 : T(1) * .025 + s * T(11) * .05), l8(h, e ? 0 : s, !e && (w + 3e3) % 4320 < 130), h.restore(), h.save(), h.translate(k.x - 13 * O, k.y - 98 * O), h.scale(O * .72, O * .72), h.rotate(-.25 + j * .3 + (e ? 0 : T(1) * .05)), u8(h), h.restore(), l < 2.2 && !e) {
				let e = l / 2.2, [t, n] = [_ * (-.25 + e * 1.5), te - Math.sin(e * Math.PI) * (te - S.top) * .5], r = g8(_ / 210, 1.7, 3.4);
				y8(h, t, n - 40 * r, 120 * r, "255,214,90", .7), h.save();
				for (let t = 24; t > 0; t--) {
					let n = e - t * .009;
					n < 0 || (h.globalAlpha = (1 - t / 24) * .8, i8(h, m8[t % 5], _ * (-.25 + n * 1.5) - 26 * r, te - Math.sin(n * Math.PI) * (te - S.top) * .5 - (14 + _8(t) * 40) * r, 3 + _8(t + 9) * 5));
				}
				h.globalAlpha = 1, h.translate(t, n), h.scale(r, r), h.rotate((e - .5) * .6), s8(h, "#ffc23a", "#d98a1c", Math.sin(e * Math.PI)), h.restore();
			}
		}
	};
}
// new-games/bongaroo/StatIcon.vue?vue&type=script&setup=true&lang.ts
var C8 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, w8 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, T8 = ["d"], E8 = /* @__PURE__ */ to({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (W(), G("svg", C8, [...r[0] ||= [
			K("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			K("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			K("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (W(), G("svg", w8, [K("path", { d: t[e.name] }, null, 8, T8)]));
	}
}), ex = {
	role: "dialog",
	"aria-label": "Milestones",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:rounded-3xl lg:border-b-[3px]"
}, tx = { class: "flex items-center justify-between" }, nx = { class: "pt-[0.12em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-xl" }, rx = { class: "mt-3 space-y-2" }, ix = { class: "flex items-center gap-2" }, ax = { class: "min-w-0 flex-1 leading-tight" }, ox = { class: "font-black" }, sx = { class: "block text-xs font-bold text-black/70" }, cx = { class: "shrink-0 text-sm font-black tabular-nums" }, lx = {
	key: 0,
	class: "mt-1.5 grid grid-cols-11 gap-0.5 text-center text-[10px] font-black",
	"aria-label": "Cups"
}, ux = {
	key: 1,
	class: "mt-1.5 block h-2 overflow-hidden rounded-full bg-black/10",
	"aria-hidden": "true"
}, dx = ["src"], fx = { class: "min-w-0 leading-tight" }, px = { class: "font-black" }, mx = { class: "block text-xs font-bold text-black/70" }, hx = { class: "mt-2 rounded-2xl border-[3px] border-dashed border-black/40 px-3 py-2 text-sm leading-tight font-bold text-black/70" }, gx = { class: "font-black text-black" }, _x = /* @__PURE__ */ to({
	__name: "MilestoneSheet",
	props: {
		progress: {},
		card: {}
	},
	emits: ["close"],
	setup(e) {
		let t = e, n = {
			uncommon: "bg-greeny",
			rare: "bg-bluey",
			epic: "bg-purpley",
			lore: "bg-orangey",
			gooner: "bg-pinky"
		}, r = e8(t.progress), i = Cb.filter((e) => r.includes(e.id)).length, a = r.includes(wb.id), o = (e) => e === "best" ? "x" : "";
		return (t, s) => (W(), G("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: s[1] ||= sm((e) => t.$emit("close"), ["self"])
		}, [K("div", ex, [
			K("div", tx, [K("h2", nx, "Milestones " + z(H(i)) + "/" + z(H(Cb).length), 1), K("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: s[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			s[3] ||= K("p", { class: "mt-1 text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
			K("ul", rx, [(W(!0), G(U, null, is(H(Cb), (t) => (W(), G("li", {
				key: t.id,
				class: P(["rounded-2xl border-[3px] border-black px-3 py-2", H(r).includes(t.id) ? n[t.tier] : "bg-white"])
			}, [K("div", ix, [K("span", ax, [K("b", ox, z(t.title), 1), K("span", sx, z(t.detail), 1)]), K("b", cx, z(H(r).includes(t.id) ? "Done" : `${H(Eb)(t, e.progress)}/${t.need}${o(t.of)}`), 1)]), t.of === "cups" ? (W(), G("ul", lx, [(W(!0), G(U, null, is(H(_b), (t, n) => (W(), G("li", {
				key: n,
				class: P(["rounded-md border-2 py-0.5", e.progress.slots.includes(n) ? "border-black" : "border-transparent bg-black/10 text-black/60"]),
				style: ce(e.progress.slots.includes(n) ? { background: H(p8)(n) } : void 0)
			}, z(t), 7))), 128))])) : H(r).includes(t.id) ? Y("", !0) : (W(), G("span", ux, [K("span", {
				class: P(["block h-full origin-left rounded-full", n[t.tier]]),
				style: ce({ transform: `scaleX(${H(Eb)(t, e.progress) / t.need})` })
			}, null, 6)]))], 2))), 128))]),
			K("div", { class: P(["mt-2 flex items-center gap-3 rounded-2xl border-[3px] border-black p-2.5", H(a) ? "bg-yellowy" : "bg-black/5"]) }, [e.card ? (W(), G("img", {
				key: 0,
				src: e.card,
				alt: "",
				class: P(["h-20 w-14 shrink-0 rounded-lg border-2 border-black bg-[#ffb45e] object-cover object-top", !H(a) && "brightness-0"])
			}, null, 10, dx)) : (W(), eu(E8, {
				key: 1,
				name: "crown",
				class: "size-10"
			})), K("span", fx, [K("b", px, z(H(wb).title), 1), K("span", mx, z(H(wb).detail) + ", and this commemorative card is yours", 1)])], 2),
			K("p", hx, [
				K("b", gx, "Secret mission: " + z(e.progress.secret ? H(Tb).title : "???"), 1),
				s[2] ||= K("br", null, null, -1),
				J(z(e.progress.secret ? H(Tb).detail : "Find it by yourself"), 1)
			])
		])]));
	}
}), vx = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, yx = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", bx = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", xx = "-mx-2 text-[11px] flat:text-[9.5px] leading-tight whitespace-nowrap font-bold text-black/60", Sx = /* @__PURE__ */ to({
	__name: "StatBoxes",
	props: {
		coins: {},
		best: {},
		place: {},
		of: {},
		goals: {}
	},
	emits: ["club", "goals"],
	setup(e) {
		let t = (e) => ({ fontSize: `min(1.5rem, calc((100cqw - 6px) / ${(String(e).length * .62 + .95).toFixed(2)}))` });
		return (n, r) => (W(), G("div", vx, [
			K("div", { class: P([yx, "bg-yellowy"]) }, [aa((W(), G("span", {
				class: P(bx),
				style: ce(t(e.coins.toLocaleString("en-CA")))
			}, [q(E8, {
				name: "coin",
				class: "size-[0.83em]"
			}), J(z(e.coins.toLocaleString("en-CA")), 1)], 4)), [[H(ih), e.coins]]), K("span", { class: P(xx) }, "your coins")]),
			(W(), eu(ts(e.goals ? "button" : "div"), {
				type: e.goals && "button",
				class: P([[yx, e.goals && "active:translate-y-0.5"], "bg-white"]),
				"aria-label": e.goals && `Milestones: ${e.goals}. Best drop: ${e.best || "none yet"}`,
				onClick: r[0] ||= (t) => e.goals && n.$emit("goals")
			}, {
				default: ia(() => [aa((W(), G("span", {
					class: P(bx),
					style: ce(t(e.best))
				}, [q(E8, {
					name: "trophy",
					class: "size-[0.83em]"
				}), J(z(e.best || "–"), 1)], 4)), [[H(ih), e.best]]), K("span", { class: P(xx) }, z(e.goals ? `best · ${e.goals} goals` : "best drop"), 1)]),
				_: 1
			}, 8, [
				"type",
				"class",
				"aria-label"
			])),
			K("button", {
				type: "button",
				class: P([yx, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[1] ||= (e) => n.$emit("club")
			}, [K("span", {
				class: P(bx),
				style: ce(t(`#${e.place}`))
			}, [q(E8, {
				name: "crown",
				class: "size-[0.83em]"
			}), J(z(e.place ? `#${e.place}` : "–"), 1)], 4), K("span", { class: P(xx) }, z(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), Cx = { class: "flex w-full max-w-xs items-center gap-3 rounded-2xl border-[3px] border-black bg-yellowy p-3 text-black shadow-cartoon" }, wx = { class: "flex size-13 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white" }, Tx = { class: "min-w-0 leading-tight" }, Ex = { class: "block text-xs font-black uppercase" }, e5 = { class: "block pt-[0.15em] font-tusker-7600 text-2xl leading-[1.1] uppercase" }, t5 = { class: "block text-xs font-bold" }, n5 = { class: "mx-auto flex w-full max-w-sm flex-col gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-2.5 max-lg:shadow-cartoon lg:gap-3 lg:py-4" }, r5 = { class: "flex h-18 gap-2" }, i5 = ["aria-pressed"], a5 = { class: "block text-2xl tabular-nums" }, o5 = ["disabled"], s5 = 12, c5 = 25, l5 = 450, u5 = 700, d5 = /* @__PURE__ */ to({
	__name: "BongarooPage",
	props: {
		api: {},
		jesse: {},
		shack: {},
		card: {}
	},
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = {
			id: "bongaroo",
			title: "Bongaroo",
			route: "/bongaroo"
		}, r = [
			"Pick a bet, and the Bongaroo lets a kangaroo out.",
			"The cup it lands in multiplies your bet. The edges pay 30x.",
			"Drop two fast and they race tied leg to leg. Only for show: each has its own bet.",
			"Up to 12 at once, or let Auto drop 25 for you."
		], i = e, a = t, o = /* @__PURE__ */ V(gb[0]), s = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0), u = /* @__PURE__ */ V(), d = /* @__PURE__ */ V([]), f = /* @__PURE__ */ V(""), p = /* @__PURE__ */ V(), m = /* @__PURE__ */ V(), h = /* @__PURE__ */ V(), g = /* @__PURE__ */ V(0), _ = /* @__PURE__ */ V(!1), v = /* @__PURE__ */ V(), y = /* @__PURE__ */ V(!1), b = /* @__PURE__ */ V(), x = /* @__PURE__ */ V(0), S = /* @__PURE__ */ V(), C = /* @__PURE__ */ V(), w = /* @__PURE__ */ V(), T = bm(), E = rd(() => T?.records[n.title]?.text ?? ""), ee = rd(() => v.value && Cb.filter((e) => Eb(e, v.value) >= e.need).length), te = rd(() => (T?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), D = S8(th()), O = n_(), k = [], ne = [], A = 0, j = 0, re = 0, ie = 0, M = 0, ae = 0, oe = 0, se, le = 0, ue, N = [], de = 0, F = !1;
		async function I() {
			F = !1;
			let e = (e) => [...e8(e), ...e.secret ? [Tb.id] : []];
			try {
				let t = await i.api.progress?.();
				if (!t) return;
				if (k.length) {
					F = !0;
					return;
				}
				if (v.value) {
					let n = e(v.value);
					N.push(...e(t).filter((e) => !n.includes(e) && !N.includes(e)));
				}
				v.value = t;
			} catch {}
		}
		function fe() {
			if (!N.length || b.value || u.value || y.value || _.value) return;
			let e = [...Cb, wb].filter((e) => N.includes(e.id)), t = ++ae;
			e.length > 1 ? b.value = {
				key: t,
				over: `${e.length} milestones!`,
				title: e.at(-1).title,
				text: `Also ${e.slice(0, -1).map((e) => e.title).join(", ")}. ${e.length} free Shack Packs wait in your binder`
			} : e[0] ? b.value = {
				key: t,
				over: "Milestone!",
				title: e[0].title,
				text: "A free Shack Pack waits in your binder"
			} : b.value = {
				key: t,
				over: "Secret mission!",
				title: Tb.title,
				text: Tb.detail
			}, N = e.length ? N.filter((e) => e === Tb.id) : [], w.value?.burst(.5, .42, 220), O.win(!0), [
				523,
				659,
				784,
				1047
			].forEach((e, t) => O.tone(e, e, .2, .09, "triangle", t * .09)), a("feel", "success"), clearTimeout(de), de = window.setTimeout(() => b.value = void 0, e.length > 1 ? 3600 : 2600);
		}
		let pe = 2, L = 16;
		function R() {
			_.value = !1, localStorage.removeItem(`nullos.games.seen.${n.id}`), x.value++;
		}
		function me(e, t = 1500) {
			u.value = {
				key: ++ae,
				text: e
			}, clearTimeout(M), M = window.setTimeout(() => u.value = void 0, t);
		}
		function he() {
			c.value = c.value ? 0 : c5, oe = 0;
		}
		function ge() {
			document.hidden && (c.value = 0);
		}
		async function _e() {
			if (k.length >= s5) return;
			if (O.unlock(), f.value = T?.refuse(o.value) ?? "", f.value) return c.value = 0, a("feel", "error");
			let e = {
				bet: o.value,
				ticket: T?.play(n.title, o.value),
				color: d8[ie++ % d8.length],
				hop: 0,
				t: 0,
				x: 0,
				y: 0,
				squash: 0,
				side: 0
			}, t = performance.now();
			se && t - se.at < u5 ? (e.partner = se.ball, se.ball.partner = e, se = void 0) : se = {
				ball: e,
				at: t
			}, k.push(e), l.value -= e.bet, s.value = k.length, O.tone(190, 260, .07, .12), O.tone(230, 330, .07, .12, "sine", .08), O.tone(300, 620, .12, .1, "triangle", .16), a("feel", "light");
			let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`, u = () => i.api.drop(r, e.bet);
			try {
				e.drop = await u().catch(() => new Promise((e) => setTimeout(e, 400)).then(u));
			} catch (t) {
				f.value = t.message, c.value = 0, l.value += e.bet, e.ticket?.cancel(), e.partner && (e.partner.partner = void 0), se?.ball === e && (se = void 0), k = k.filter((t) => t !== e), s.value = k.length;
			}
		}
		function ve(e, t, n) {
			let r = vb(e.drop.path), i = _b[r], o = e.drop.won, s = o - e.bet;
			l.value += o, e.ticket?.win(o), e.ticket?.done(), e.net = s, D.hitSlot(r, t, n, s > 0), le = s > 0 ? le + 1 : 0;
			let u = s > 0 && (e.partner?.net ?? 0) > 0;
			d.value = [{
				key: ++A,
				slot: r
			}, ...d.value].slice(0, 6), ne.push({
				x: t,
				y: n - 26,
				age: 0,
				won: o,
				up: s > 0
			});
			let [f, p] = [t / S.value.clientWidth, n / S.value.clientHeight];
			if (i >= 6) {
				if (me(i >= 30 ? "Bongaroo! 30x" : `${i}x!`, i >= 30 ? 2400 : 1500), w.value?.burst(f, p, i >= 30 ? 260 : 110), i >= 30 && w.value?.burst(.5, .3, 160), nh(S.value, i >= 30 ? 16 : 9), O.win(i >= 30), i >= 30) for (let e = 0; e < 7; e++) O.tone(260 * 1.19 ** e, 520 * 1.19 ** e, .16, .12, "triangle", .25 + e * .13);
				a("feel", "success");
			} else if (s > 0) {
				w.value?.burst(f, p, u ? 60 : 18);
				let e = 660 * 1.122 ** Math.min(6, le - 1);
				O.tone(e, e * 1.5, .18, .14), u ? me("Team win!", 1100) : le >= 3 && !c.value && me(`${le} in a row!`, 1e3), a("feel", "success");
			} else O.tone(190, 120, .15, .12);
		}
		function ye(e) {
			j = requestAnimationFrame(ye);
			let t = Math.min(50, Math.max(0, e - re));
			re = e, c.value && e >= oe && k.length < s5 && (oe = e + l5, c.value--, _e());
			let n = C.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = n.clientWidth, a = n.clientHeight;
			t > 0 && t < 50 && (L += (t - L) * .05), L > 24 && pe > 1.4 && (pe = Math.max(1.4, pe - .3), L = 16);
			let o = Math.min(pe, window.devicePixelRatio || 1), l = xb(), u = {
				top: l ? 16 : m.value?.offsetHeight ?? 0,
				bottom: l ? 14 : (p.value?.offsetHeight ?? 0) - (h.value?.offsetTop ?? 0)
			};
			g.value = u.top, (n.width !== Math.round(i * o) || n.height !== Math.round(a * o)) && (n.width = Math.round(i * o), n.height = Math.round(a * o)), r.setTransform(o, 0, 0, o, 0, 0);
			let { mouth: d, spot: f } = v8(i, a, u), _ = [];
			for (let n of k) {
				let r = n.drop?.path;
				if (n.squash = Math.max(0, n.squash - t / 110), !r) {
					n.x = d.x, n.y = d.y + Math.sin(e / 90) * 2;
					continue;
				}
				let i = (e) => r.slice(0, e).filter(Boolean).length;
				n.hop === 0 && n.t === 0 && D.release();
				let a = i(Math.max(0, n.hop - 1)), o = Math.max(a, n.hop - 1 - a), s = n.hop >= 9 && o >= n.hop - 2 && !th();
				for (n.t += t / (s ? 330 : 150); n.t >= 1 && n.hop <= 10;) --n.t, n.hop < 10 && (n.side = r[n.hop] ? 1 : -1, D.hitPeg(n.hop, i(n.hop), n.color), n.squash = 1, O.tick(n.hop, .045)), n.hop++;
				if (n.hop > 10) {
					let e = f(10, vb(r));
					_.push([
						n,
						e.x,
						e.y
					]);
					continue;
				}
				let c = n.hop === 0 ? d : f(n.hop - 1, i(n.hop - 1)), l = f(n.hop, i(n.hop)), u = n.hop === 0 ? n.t ** 2 : 2.7 * n.t ** 2 - 1.7 * n.t;
				n.x = c.x + (l.x - c.x) * n.t, n.y = c.y + (l.y - c.y) * u;
			}
			if (_.length) {
				k = k.filter((e) => !_.some(([t]) => t === e)), s.value = k.length;
				for (let [e, t, n] of _) ve(e, t, n);
				F = !0;
			}
			!k.length && !c.value && (F && I(), fe()), D.draw(r, i, a, o, e, k, u), ne = ne.filter((e) => (e.age += t / 900) < 1), r.textAlign = "center", r.strokeStyle = "#000", r.lineJoin = "round", r.font = "26px tusker-7600, Impact, sans-serif", r.lineWidth = 6;
			for (let e of ne) {
				let t = `+${e.won}`, n = Math.max(28, Math.min(i - 28, e.x));
				r.globalAlpha = Math.min(1, (1 - e.age) * 2), r.strokeText(t, n, e.y - e.age * 46), r.fillStyle = e.up ? "#5fd0b4" : "#d5dce4", r.fillText(t, n, e.y - e.age * 46);
			}
			r.globalAlpha = 1;
		}
		return _o(() => {
			ue = yb("#2a1250"), I();
			for (let [e, t] of [[i.jesse, D.meet], [i.shack, D.build]]) {
				if (!e) continue;
				let n = new Image();
				n.onload = () => t(n), n.src = e;
			}
			j = requestAnimationFrame(ye), document.addEventListener("visibilitychange", ge);
		}), bo(() => {
			ue?.(), cancelAnimationFrame(j), clearTimeout(M), clearTimeout(de), document.removeEventListener("visibilitychange", ge);
			for (let e of k) e.ticket?.leave();
			O.close();
		}), (t, i) => (W(), G("div", {
			ref_key: "root",
			ref: p,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#2a1250] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			K("div", {
				ref_key: "bar",
				ref: m,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(W(), eu(e_, {
				key: x.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: H(O),
				game: n,
				"how-to": r
			}, {
				default: ia(() => [as(t.$slots, "header", {}, () => [i[5] ||= K("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Bongaroo", -1)])]),
				_: 3
			}, 8, ["sound"])), H(T)?.data ? (W(), eu(Sx, {
				key: 0,
				coins: H(T).coins,
				best: E.value,
				place: te.value,
				of: H(T).data.week.length,
				goals: v.value && `${ee.value}/${H(Cb).length}`,
				onClub: i[0] ||= (e) => _.value = !0,
				onGoals: i[1] ||= (e) => y.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of",
				"goals"
			])) : Y("", !0)], 512),
			_.value && H(T) ? (W(), eu(og, {
				key: 0,
				club: H(T),
				onClose: i[2] ||= (e) => _.value = !1,
				onHowTo: R
			}, null, 8, ["club"])) : Y("", !0),
			y.value && v.value ? (W(), eu(_x, {
				key: 1,
				progress: v.value,
				card: e.card,
				onClose: i[3] ||= (e) => y.value = !1
			}, null, 8, ["progress", "card"])) : Y("", !0),
			q(rg, { keys: "Space to drop a kangaroo" }),
			K("div", {
				ref_key: "box",
				ref: S,
				class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black"
			}, [
				K("canvas", {
					ref_key: "canvas",
					ref: C,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "A board full of bottle caps, with Jesse next to it. Little kangaroos hop down into the cups"
				}, null, 512),
				K("div", {
					class: "pointer-events-none absolute right-2 flex w-16 flex-col items-end gap-1",
					style: ce({ top: `${g.value + 6}px` })
				}, [K("p", {
					class: P(["max-w-full rounded-full border-[3px] border-black px-2.5 font-black whitespace-nowrap tabular-nums", [l.value > 0 ? "bg-greeny" : l.value < 0 ? "bg-reddy" : "invisible", String(l.value).length > 4 ? "text-xs" : "text-base"]]),
					"aria-label": "Up or down so far"
				}, z(l.value > 0 ? `+${l.value}` : l.value), 3), q(_p, {
					tag: "ol",
					class: "flex w-10 flex-col gap-1",
					"enter-from-class": "-translate-y-3 scale-50 opacity-0",
					"enter-active-class": "transition duration-200",
					"move-class": "transition duration-200",
					"aria-label": "Last drops"
				}, {
					default: ia(() => [(W(!0), G(U, null, is(d.value.slice(0, 4), (e) => (W(), G("li", {
						key: e.key,
						class: "rounded-lg border-2 border-black text-center text-xs font-black text-black",
						style: ce({ background: H(p8)(e.slot) })
					}, z(H(_b)[e.slot]) + "x", 5))), 128))]),
					_: 1
				})], 4),
				u.value ? (W(), G("p", {
					key: u.value.key,
					class: "pointer-events-none absolute inset-x-2 top-[42%] z-30 text-center",
					"aria-live": "polite"
				}, [aa((W(), G("span", { class: P(["inline-block pt-[0.2em] font-tusker-7600 leading-[1.05] text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]", u.value.text.length > 9 ? "text-[min(3rem,13vw)] sm:text-7xl" : u.value.text.length > 5 ? "text-6xl" : "text-[7rem]"]) }, [J(z(u.value.text), 1)], 2)), [[H(ih), u.value.key]])])) : Y("", !0),
				b.value ? (W(), G("div", {
					key: b.value.key,
					class: "pointer-events-none absolute inset-x-3 top-[36%] z-30 flex justify-center",
					role: "status"
				}, [aa((W(), G("div", Cx, [K("span", wx, [q(E8, {
					name: "trophy",
					class: "size-7"
				})]), K("span", Tx, [
					K("b", Ex, z(b.value.over), 1),
					K("span", e5, z(b.value.title), 1),
					K("span", t5, z(b.value.text), 1)
				])])), [[H(ih), b.value.key]])])) : Y("", !0),
				q(ah, {
					ref_key: "confetti",
					ref: w
				}, null, 512)
			], 512),
			K("div", {
				ref_key: "panel",
				ref: h,
				class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4"
			}, [q(sh, { text: f.value }, null, 8, ["text"]), K("div", n5, [q(eh, {
				modelValue: o.value,
				"onUpdate:modelValue": i[4] ||= (e) => o.value = e,
				bets: H(gb)
			}, null, 8, ["modelValue", "bets"]), K("div", r5, [K("button", {
				type: "button",
				class: P(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black text-black shadow-cartoon active:translate-y-0.5", c.value ? "bg-reddy" : "bg-white"]),
				"aria-pressed": c.value > 0,
				onClick: he
			}, [c.value ? (W(), G(U, { key: 0 }, [K("span", a5, z(c.value), 1), i[6] ||= K("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (W(), G(U, { key: 1 }, [i[7] ||= J("Auto", -1), K("span", { class: "block text-xs" }, z(c5) + " drops")], 64))], 10, i5), K("button", {
				type: "button",
				class: "min-w-0 flex-1 rounded-2xl border-[3px] border-black bg-yellowy pt-[0.12em] font-tusker-7600 text-4xl leading-[1.1] text-black uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
				disabled: s.value >= s5,
				"data-key": "Space",
				onClick: _e
			}, " Drop " + z(o.value), 9, o5)])])], 512)
		], 512));
	}
}), f5 = {
	id: "shack-street",
	title: "Shack Street",
	route: "/shack-street"
}, p5 = [
	20,
	50,
	100,
	200
], m5 = 5e4, h5 = .03, g5 = 1.5, _5 = [
	10,
	25,
	50
], v5 = (e, t, n) => e === "up" ? n / t : 2 - n / t, y5 = (e, t, n, r) => Math.max(0, Math.floor(t * v5(e, n, r) * .97 + 1e-9)), b5 = [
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
], x5 = (e) => b5[e % b5.length];
// new-games/shack-street/backdrop.ts
function S5(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var C5 = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), w5 = () => C5.matches, T5 = [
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
], E5 = {
	PEEP: {
		name: "Peep Airlines",
		up: [
			"lands on time for once",
			"adds legroom",
			"finds everyone's luggage",
			"brings back free peanuts"
		],
		down: [
			"lost every suitcase",
			"flew to the wrong Paris",
			"ran out of peanuts",
			"pilot is asking for directions"
		]
	},
	PINT: {
		name: "Split G Breweries",
		up: [
			"invents a second flavour",
			"splits the G perfectly",
			"opens a pub on the Moon",
			"signs a deal with Costco"
		],
		down: [
			"spilled the whole batch",
			"forgot the foam",
			"delivered it warm",
			"factory is full of raccoons"
		]
	},
	ROO: {
		name: "Bongaroo Racing",
		up: [
			"breaks the lap record",
			"signs a faster kangaroo",
			"wins by a pouch",
			"sells out the grandstand"
		],
		down: [
			"hopped the wrong way",
			"fell asleep at the start",
			"jumped over the finish line",
			"loses a race to a duck"
		]
	},
	WOLF: {
		name: "Huff & Sons Demolition",
		up: [
			"blows down a whole block",
			"buys a bigger wrecking ball",
			"huffs AND puffs",
			"gets the straw house contract"
		],
		down: [
			"beaten by a brick house",
			"is out of breath",
			"demolished its own office",
			"loses a lawsuit to three pigs"
		]
	},
	SHAK: {
		name: "Shack Real Estate",
		up: [
			"adds a second spa",
			"finishes phase 3",
			"gets more solar panels",
			"has a bidding war"
		],
		down: [
			"was a shed all along",
			"has a leaky roof",
			"lost the key",
			"spa is cold"
		]
	},
	GOON: {
		name: "Goon Coin · crypto",
		up: [
			"goes to the moon",
			"whale just bought in",
			"is \"basically free money\", says a cousin",
			"finds a lost wallet",
			"diamond hands hold the line"
		],
		down: [
			"whale just sold",
			"forgot its password",
			"dev went on vacation",
			"gets rug pulled",
			"miners tripped on the plug"
		]
	}
}, e7 = (e) => x5(e).ticker, t7 = (e) => E5[e7(e)].name, n7 = (e, t, n, r, i) => ({
	id: `street-${e}-${t}`,
	tier: n,
	title: r,
	detail: i,
	of: e,
	need: t
}), r7 = [
	n7("gain", 25, "uncommon", "Stonks", "Sell at +25% or better"),
	n7("gain", 50, "uncommon", "Bull Run", "Sell at +50% or better"),
	n7("short", 25, "rare", "Bear Hug", "Make 25% or more on a short"),
	n7("stocks", b5.length, "rare", "Portfolio", `Make money on all ${b5.length} stocks`),
	n7("gain", 100, "rare", "Diamond Hands", "Double your coins in one trade"),
	n7("bell", 5, "epic", "Closing Bell", "Win 5 trades that you hold until the bell"),
	n7("row", 7, "epic", "BK Listened", "Win 7 trades in a row"),
	n7("gain", 200, "lore", "Wolf of Shack Street", "Triple your coins in one trade"),
	n7("profit", 5e3, "gooner", "Shack Tycoon", "Make 5000 coins with winning trades")
], i7 = {
	id: "street-card",
	tier: "crown",
	title: "Peep Card",
	detail: "Reach every Shack Street milestone",
	card: "peep-street"
}, a7 = {
	id: "secret-street",
	title: "Paper Hands",
	detail: "Sold at a loss, then the price doubled before the bell",
	times: 2
}, o7 = (e, t) => Math.min(e.need, Math.floor(t[e.of]));
function s7(e) {
	let t = r7.filter((t) => o7(t, e) >= t.need).map((e) => e.id);
	return t.length === r7.length ? [...t, i7.id] : t;
}
// new-games/shack-street/StatIcon.vue?vue&type=script&setup=true&lang.ts
var c7 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, l7 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, u7 = ["d"], d7 = /* @__PURE__ */ to({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (W(), G("svg", c7, [...r[0] ||= [
			K("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			K("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			K("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (W(), G("svg", l7, [K("path", { d: t[e.name] }, null, 8, u7)]));
	}
}), f7 = {
	role: "dialog",
	"aria-label": "Milestones",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:rounded-3xl lg:border-b-[3px]"
}, p7 = { class: "flex items-center justify-between" }, m7 = { class: "pt-[0.12em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-xl" }, h7 = { class: "mt-3 space-y-2" }, g7 = { class: "flex items-center gap-2" }, _7 = { class: "min-w-0 flex-1 leading-tight" }, v7 = { class: "font-black" }, y7 = { class: "block text-xs font-bold text-black/70" }, b7 = { class: "shrink-0 text-sm font-black tabular-nums" }, x7 = {
	key: 0,
	class: "mt-1.5 grid grid-cols-6 gap-1 text-center text-[11px] font-black",
	"aria-label": "Stocks"
}, S7 = {
	key: 1,
	class: "mt-1.5 block h-2 overflow-hidden rounded-full bg-black/10",
	"aria-hidden": "true"
}, C7 = ["src"], w7 = { class: "min-w-0 leading-tight" }, T7 = { class: "font-black" }, E7 = { class: "block text-xs font-bold text-black/70" }, e9 = { class: "mt-2 rounded-2xl border-[3px] border-dashed border-black/40 px-3 py-2 text-sm leading-tight font-bold text-black/70" }, t9 = { class: "font-black text-black" }, n9 = /* @__PURE__ */ to({
	__name: "MilestoneSheet",
	props: {
		progress: {},
		card: {}
	},
	emits: ["close"],
	setup(e) {
		let t = e, n = {
			uncommon: "bg-greeny",
			rare: "bg-bluey",
			epic: "bg-purpley",
			lore: "bg-orangey",
			gooner: "bg-pinky"
		}, r = s7(t.progress), i = r7.filter((e) => r.includes(e.id)).length, a = r.includes(i7.id), o = (e) => e === "gain" || e === "short" ? "%" : "";
		return (t, s) => (W(), G("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: s[1] ||= sm((e) => t.$emit("close"), ["self"])
		}, [K("div", f7, [
			K("div", p7, [K("h2", m7, "Milestones " + z(H(i)) + "/" + z(H(r7).length), 1), K("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: s[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			s[3] ||= K("p", { class: "mt-1 text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
			K("ul", h7, [(W(!0), G(U, null, is(H(r7), (t) => (W(), G("li", {
				key: t.id,
				class: P(["rounded-2xl border-[3px] border-black px-3 py-2", H(r).includes(t.id) ? n[t.tier] : "bg-white"])
			}, [K("div", g7, [K("span", _7, [K("b", v7, z(t.title), 1), K("span", y7, z(t.detail), 1)]), K("b", b7, z(H(r).includes(t.id) ? "Done" : `${H(o7)(t, e.progress)}/${t.need}${o(t.of)}`), 1)]), t.of === "stocks" ? (W(), G("ul", x7, [(W(!0), G(U, null, is(Object.keys(H(E5)), (t) => (W(), G("li", {
				key: t,
				class: P(["rounded-md py-0.5", e.progress.tickers.includes(t) ? "bg-black text-white" : "bg-black/10 text-black/60"])
			}, z(t), 3))), 128))])) : H(r).includes(t.id) ? Y("", !0) : (W(), G("span", S7, [K("span", {
				class: P(["block h-full origin-left rounded-full", n[t.tier]]),
				style: ce({ transform: `scaleX(${H(o7)(t, e.progress) / t.need})` })
			}, null, 6)]))], 2))), 128))]),
			K("div", { class: P(["mt-2 flex items-center gap-3 rounded-2xl border-[3px] border-black p-2.5", H(a) ? "bg-yellowy" : "bg-black/5"]) }, [e.card ? (W(), G("img", {
				key: 0,
				src: e.card,
				alt: "",
				class: P(["h-20 w-14 shrink-0 rounded-lg border-2 border-black bg-[#6a1f8c] object-cover object-top", !H(a) && "brightness-0"])
			}, null, 10, C7)) : (W(), eu(d7, {
				key: 1,
				name: "crown",
				class: "size-10"
			})), K("span", w7, [K("b", T7, z(H(i7).title), 1), K("span", E7, z(H(i7).detail) + ", and this commemorative card is yours", 1)])], 2),
			K("p", e9, [
				K("b", t9, "Secret mission: " + z(e.progress.secret ? H(a7).title : "???"), 1),
				s[2] ||= K("br", null, null, -1),
				J(z(e.progress.secret ? H(a7).detail : "Find it by yourself"), 1)
			])
		])]));
	}
}), $ = (e) => Math.abs(Math.sin(e * 91.7 + 3.1) * 24634.6345 % 1);
function r9(e, t, ...n) {
	e.fillStyle = t, e.beginPath();
	for (let t = 0; t < n.length; t += 2) e.lineTo(n[t], n[t + 1]);
	e.closePath(), e.fill();
}
function i9(e, t, n, r, i, a, o = 0) {
	e.fillStyle = t, e.beginPath(), e.roundRect(n, r, i, a, o), e.fill();
}
function a9(e, t, n, r, i, a = i) {
	e.fillStyle = t, e.beginPath(), e.ellipse(n, r, i, a, 0, 0, Math.PI * 2), e.fill();
}
function o9(e, t, n, ...r) {
	e.strokeStyle = t, e.lineWidth = n, e.lineCap = e.lineJoin = "round", e.beginPath();
	for (let t = 0; t < r.length; t += 2) e.lineTo(r[t], r[t + 1]);
	e.stroke();
}
function s9(e, t, n, r, i, a = 1) {
	let o = e.createRadialGradient(t, n, 0, t, n, r);
	o.addColorStop(0, `rgba(${i},${a})`), o.addColorStop(1, `rgba(${i},0)`), e.fillStyle = o, e.fillRect(t - r, n - r, r * 2, r * 2);
}
function c9(e, t, n, r, i, a) {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = a, e.fillText(t, n, r + i * .06);
}
function l9(e, t, n, r, i, a = !1) {
	e.save(), e.translate(t, n), e.scale(a ? -r : r, r), i(), e.restore();
}
function u9(e, t, n, r = 0) {
	e.fillStyle = "#fff";
	for (let i = 0; i < 50; i++) e.globalAlpha = .12 + $(i + 90 + r) * .45, e.fillRect($(i + r) * t, $(i + 40 + r) * n * .5, 1.6, 1.6);
	e.globalAlpha = 1;
}
function d9(e, t, n, r, i, a, o) {
	e.fillStyle = t, e.beginPath(), e.moveTo(0, r + 2);
	for (let t = 0; t <= n + 8; t += 8) e.lineTo(t, r - i * (.55 + .3 * Math.sin(t / a + o) + .15 * Math.sin(t / (a * .37) + o * 2)));
	e.lineTo(n + 8, r + 2), e.fill();
}
function f9(e, t, n, r, i) {
	for (let a = 0; a < 4; a++) {
		let o = r - i + a * i * .2, s = i * (.1 + a * .055);
		r9(e, t, n, o, n + s, o + i * .34, n - s, o + i * .34);
	}
}
function p9(e) {
	r9(e, "#b9486a", -62, -4, -80, -34, -64, -34, -44, -8), i9(e, "#e9e4f7", -70, -13, 138, 25, 13), i9(e, "#ffb03b", -66, 3, 128, 4, 2), r9(e, "#2b1c58", 50, -9, 60, -9, 66, -2, 50, -2);
	for (let t = 0; t < 7; t++) i9(e, "#2b1c58", -40 + t * 11, -7, 5, 6, 2);
	r9(e, "#a79fd0", -12, 4, 16, 4, -22, 34, -36, 34), i9(e, "#7f76b0", -14, 14, 22, 9, 4);
}
function m9(e, t, n, r) {
	e.save(), e.translate(0, -r * 26), e.rotate(-.12 + r * .2), o9(e, t, 8, -14, -20, -34, -10, -52, -14 + r * 6), e.fillStyle = t, e.beginPath(), e.ellipse(-2, -28, 22, 14, -.65, 0, Math.PI * 2), e.fill(), o9(e, t, 11, 10, -40, 17, -56), a9(e, t, 23, -60, 9, 6), r9(e, t, 14, -62, 10, -80, 19, -65), r9(e, t, 18, -63, 19, -80, 24, -65), o9(e, t, 5, 11, -36, 22, -30), o9(e, t, 9, -8, -20, 4 - r * 14, -10), o9(e, t, 6, 4 - r * 14, -10, -8 - r * 14, 0, 10 - r * 12, 1), a9(e, "#ffe9c4", -1, -29, 8), c9(e, n, -1, -29, 12, "#2a0f1a"), e.restore();
}
var h9 = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (e - t) / (n - t)));
	return r * r * (3 - 2 * r);
}, g9 = (e, t) => {
	e.save(), e.globalCompositeOperation = "lighter", t(), e.restore();
};
function _9(e, t, n, r, i, a) {
	i < 0 || i > 1.5 || g9(e, () => {
		i < .25 && s9(e, t, n, r, a, .6 * (1 - i / .25)), e.lineCap = "round";
		let o = (e, i) => {
			let a = e / 26 * Math.PI * 2 + t, o = r * (1 - Math.exp(-Math.max(0, i) * 3.4)) * (e % 2 ? 1 : .6);
			return [t + Math.cos(a) * o, n + Math.sin(a) * o + 40 * i * i];
		};
		e.strokeStyle = `rgba(${a},${1 - h9(i, .6, 1.5)})`, e.lineWidth = 3, e.beginPath();
		for (let t = 0; t < 26; t++) e.moveTo(...o(t, i - .1)), e.lineTo(...o(t, i));
		e.stroke();
	});
}
function v9(e, t) {
	r9(e, "#8ff3ff", -t, -t * .25, -t * .55, -t * .8, t * .55, -t * .8, t, -t * .25, 0, t), r9(e, "#e4fdff", -t * .4, -t * .25, 0, -t * .8, t * .4, -t * .25), r9(e, "#3fb9e8", t * .4, -t * .25, t, -t * .25, 0, t), r9(e, "#c0f8ff", -t * .4, -t * .25, t * .4, -t * .25, 0, t);
}
var y9 = () => typeof document < "u" && document.fonts.check("20px tusker-7600"), b9 = () => y9() ? "letters" : "", x9 = 200, S9, C9 = "-";
function w9() {
	if (S9 && C9 === b9()) return S9;
	C9 = b9(), S9 = document.createElement("canvas"), S9.width = S9.height = 400;
	let e = S9.getContext("2d");
	e.translate(x9, x9);
	let t = (t, n, r) => {
		let i = e.createLinearGradient(-138.6, t, 138.6, n);
		return r.forEach((e, t) => i.addColorStop(t / (r.length - 1), e)), i;
	};
	a9(e, t(-198, 198, [
		"#fff3b8",
		"#ffc53d",
		"#b8620b",
		"#ffb52e",
		"#7c3a05"
	]), 0, 0, 198);
	for (let t = 0; t < 72; t++) {
		let n = t / 72 * Math.PI * 2;
		o9(e, t % 2 ? "#8f4a0566" : "#fff0b066", 5, Math.cos(n) * 198 * .92, Math.sin(n) * 198 * .92, Math.cos(n) * 198 * .98, Math.sin(n) * 198 * .98);
	}
	a9(e, "#8a4606", 0, 0, 172.26), a9(e, t(-198, 198, [
		"#c4700c",
		"#ffbe35",
		"#ffdf7c",
		"#f59f1c",
		"#c4700c"
	]), 0, 0, 166.32);
	for (let t = 0; t < 16; t++) e.save(), e.rotate(t / 16 * Math.PI * 2), o9(e, "#a85a08", 5, 0, -158.4, 0, -198 * (t % 2 ? .7 : .66), 198 * .07, -120.78), a9(e, "#a85a08", 198 * .07, -120.78, 7), a9(e, "#ffe9a0", 198 * .07, -120.78, 3), e.restore();
	return a9(e, "#a85a08", 0, 0, 108.9), a9(e, t(-99, 99, [
		"#ffe48a",
		"#ffb52e",
		"#e58a12"
	]), 0, 0, 198 * .52), c9(e, "G", 5, 8, 170.28, "#8a4606"), c9(e, "G", -3, -4, 170.28, "#fff6c9"), c9(e, "G", 0, 0, 170.28, "#c96f0a"), S9;
}
function T9(e, t, n, r, i) {
	let a = Math.cos(n), o = Math.sin(n) * t * .17, s = Math.max(.03, Math.abs(a));
	for (let n = 0; n <= 7; n++) a9(e, n % 2 ? "#b8650c" : "#8a4606", (n / 7 - .5) * o, 0, t * s, t);
	let c = o / 2 * (a < 0 ? -1 : 1), l = w9(), u = r > .05 ? 9 : 1;
	for (let n = 0; n < u; n++) {
		let a = u > 1 ? Math.sin(Math.floor(i / 90) * 7.3 + n * 2.1) ** 5 * r * t * .3 : 0, o = 400 / u;
		e.drawImage(l, 0, n * o, 400, o, c - t * s + a, -t + n * 2 * t / u, t * 2 * s, 2 * t / u + .6);
	}
}
var E9 = {
	PEEP: {
		sky: [
			"#101a4d",
			"#3b2f80",
			"#e07a6b"
		],
		ground: "#151334",
		still(e, t, n, r) {
			u9(e, t, n * .7), s9(e, t * .7, n, 210 * r, "255,190,120", .55);
			for (let [i, a] of [
				[150, .1],
				[104, .14],
				[66, .2]
			]) e.globalAlpha = a, a9(e, "#ffd9a0", t * .52, n - 58 * r, i * r);
			e.globalAlpha = 1, a9(e, "#ffe3a6", t * .52, n - 58 * r, 44 * r);
			for (let [i, a, o] of [
				[
					.12,
					.62,
					1
				],
				[
					.6,
					.7,
					1.2
				],
				[
					.95,
					.56,
					.9
				]
			]) {
				e.globalAlpha = .28;
				for (let [s, c, l] of [
					[
						-26,
						0,
						15
					],
					[
						0,
						-7,
						21
					],
					[
						27,
						0,
						16
					],
					[
						0,
						5,
						30
					]
				]) a9(e, "#ffc7c0", i * t + s * o * r, n * a + c * o * r, l * o * r * 1.15, l * o * r * .6);
				e.globalAlpha = 1;
			}
			d9(e, "#4a2f78", t, n, 46 * r, 90 * r, 1);
			let i = t * .42;
			i9(e, "#221d52", i, n - 44 * r, t - i + 10, 46 * r, 8);
			for (let a = i + 10 * r; a < t; a += 17 * r) i9(e, "#ffcf7a66", a, n - 33 * r, 11 * r, 17 * r, 2);
			l9(e, t * .2, n, r, () => {
				r9(e, "#2b2461", -10, 0, -7, -112, 7, -112, 10, 0), r9(e, "#3a3180", -25, -134, 25, -134, 17, -110, -17, -110), r9(e, "#9fe3ff", -21, -131, 21, -131, 16, -117, -16, -117), i9(e, "#2b2461", -23, -141, 46, 8, 3), o9(e, "#2b2461", 3, 0, -141, 0, -160);
			});
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			let l = t + 260 * r, u = i / 42 % l - 130 * r, d = n * .62 - u / t * n * .12, f = e.createLinearGradient(u - 170 * r, 0, u - 60 * r, 0);
			f.addColorStop(0, "#ffffff00"), f.addColorStop(1, "#ffffff55"), e.fillStyle = f, e.fillRect(u - 170 * r, d - 1, 110 * r, 5 * r), l9(e, u, d, r * .8, () => {
				e.rotate(-.1), p9(e);
			}), o > .03 && g9(e, () => {
				for (let a = 0; a < 4; a++) {
					e.save(), e.translate(t * (.44 + a * .17), n - 40 * r), e.rotate(Math.sin(i / 1500 + a * 1.7) * .42);
					let s = e.createLinearGradient(0, 0, 0, -n * .62);
					s.addColorStop(0, `rgba(${a % 2 ? "255,190,120" : "140,200,255"},${Math.min(.55, o * 1.3)})`), s.addColorStop(1, "rgba(140,140,255,0)"), r9(e, s, -3 * r, 0, -30 * r, -n * .62, 30 * r, -n * .62, 3 * r, 0), e.restore();
				}
			});
			let p = t * .71, m = a >= -.05;
			i9(e, "#0c0a24", p - 62 * r, n - 71 * r, 124 * r, 24 * r, 4), c9(e, m ? "PEEP AIR  ON TIME" : "PEEP AIR  DELAYED", p, n - 59 * r, 14 * r, m ? "#7dffc4" : "#ff8a7a");
			for (let a = 0; a < 1 + Math.round(o * 4); a++) {
				let [o, s] = [t * (1.05 - (i / 15e3 + $(a + 7)) % 1 * 1.1), n * (.34 + $(a + 3) * .2)];
				a9(e, "#ffffffcc", o, s, 1.8 * r), i % 900 < 450 && s9(e, o, s, 9 * r, a % 2 ? "255,90,90" : "120,255,190", .9);
			}
			s < 3.2 && [
				"255,120,190",
				"255,226,110",
				"110,230,255"
			].forEach((i, a) => {
				let o = (e) => [t * (-.15 + e * .62), n * (.93 - .1 * e * e) - (a + 1) * 13 * r - e * e * n * .12], c = Math.min(s, 2.2);
				g9(e, () => {
					for (let t = 0; t < 60; t++) {
						let n = c - t * .017;
						if (n < 0) break;
						let [a, l] = o(n);
						e.globalAlpha = (1 - t / 60) * .3 * (1 - h9(s, 2.1, 3.2)), a9(e, `rgb(${i})`, a, l, (3 + t * .2) * r);
					}
				});
				let [l, u] = o(s);
				l9(e, l, u, r, () => r9(e, "#fff", 13, 0, -8, -7, -4, 0, -8, 7));
			}), i % 1400 < 700 && s9(e, t * .2, n - 161 * r, 16 * r, "255,80,90", 1);
			let h = 26 * r;
			for (let a = 0; a * h < t + h; a++) a9(e, (a - Math.floor(i / 130)) % 6 == 0 ? "#fff4c4" : "#ffb03b66", a * h + 8, n + 7, 2.6 * r);
		}
	},
	PINT: {
		sky: [
			"#1c0d0a",
			"#43200f",
			"#8a4a17"
		],
		ground: "#1a0b06",
		still(e, t, n, r) {
			e.strokeStyle = "#00000026", e.lineWidth = 2;
			for (let i = n * .3, a = 0; i < n; i += 16 * r, a++) {
				e.beginPath(), e.moveTo(0, i), e.lineTo(t, i);
				for (let n = a % 2 ? 0 : 20 * r; n < t; n += 40 * r) e.moveTo(n, i), e.lineTo(n, i + 16 * r);
				e.stroke();
			}
			s9(e, t * .5, n * .75, 260 * r, "255,170,60", .35);
			let i = (t, i) => l9(e, t, n, r * i, () => {
				let t = e.createLinearGradient(-52, 0, 52, 0);
				for (let [e, n] of [
					[0, "#6b2c10"],
					[.3, "#e08a45"],
					[.42, "#ffc58a"],
					[.6, "#b8591f"],
					[1, "#4f1e0a"]
				]) t.addColorStop(e, n);
				e.fillStyle = t, e.beginPath(), e.moveTo(-52, -18), e.lineTo(-52, -70), e.bezierCurveTo(-50, -112, -16, -112, -11, -142), e.lineTo(11, -142), e.bezierCurveTo(16, -112, 50, -112, 52, -70), e.lineTo(52, -18), e.closePath(), e.fill();
				for (let t of [-70, -30]) i9(e, "#3d1707", -53, t, 106, 4);
				a9(e, "#3d1707", 0, -50, 14), a9(e, "#ffcf6a", 0, -50, 10), o9(e, "#3d1707", 7, -34, -16, -38, 0), o9(e, "#3d1707", 7, 34, -16, 38, 0);
			});
			o9(e, "#a8561f", 9 * r, t * .21, n - 140 * r, t * .21, n - 172 * r, t * .52, n - 172 * r, t * .52, n - 116 * r), i(t * .21, 1), i(t * .52, .82);
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			let l = Math.sin(i / 173) + Math.sin(i / 61) > -1.7;
			if (t >= 360 && g9(e, () => {
				l && s9(e, t * .52, n - 226 * r, 84 * r, "90,255,170", .2 + o * .25), c9(e, "SPLIT THE G", t * .52, n - 226 * r, 23 * r, l ? "#6dffb4" : "#1f5a40");
			}), l9(e, t - 55 * r, n, r * 1.05, () => {
				let t = -8 - 88 * (.12 + .88 * c), n = (e) => 19 - e / 100 * 8;
				r9(e, "#ffffff22", -19, -4, -n(-104), -104, n(-104), -104, 19, -4), r9(e, "#1d0b07", -18, -6, -n(t) + 2, t, n(t) - 2, t, 18, -6), r9(e, "#7a3512", -18, -6, -n(-24) + 2, -24, n(-24) - 2, -24, 18, -6), e.globalAlpha = .8;
				for (let n = 0; n < 12; n++) {
					let r = (i / 1500 + $(n)) % 1;
					a9(e, "#c98a50", ($(n + 9) - .5) * 34, -10 + r * (t + 12), 1.3);
				}
				e.globalAlpha = 1, i9(e, "#fff3d6", -n(t) + 1, t - 11, n(t) * 2 - 2, 13, 5), o9(e, "#ffcf6a", 2, -n(-58) + 2, -58, n(-58) - 2, -58), c9(e, "G", 0, -58, 24, "#ffcf6a"), o9(e, "#ffffff77", 3, -n(-92) + 5, -92, -15, -16), r9(e, "#d9c7b0", -20, 0, -19, -6, 19, -6, 20, 0);
			}), s < 2.4) {
				let i = h9(s, 0, .34) - h9(s, 1.7, 2.4), a = s > .34 ? Math.exp(-(s - .34) * 6) : 0, [o, c] = [t * .5, n - 118 * r];
				for (let n of [-1, 1]) l9(e, o + n * (t * .75 * (1 - i) + 31 * r + a * 9 * r), c, r * 1.35, () => {
					e.rotate(-n * (.34 - a * .3)), e.lineWidth = 7, e.strokeStyle = "#e8d8c4", e.beginPath(), e.arc(n * 23, 0, 14, 0, Math.PI * 2), e.stroke(), i9(e, "#e8d8c4", -24, -34, 48, 70, 6), i9(e, "#d98a1e", -19, -20, 38, 50, 4);
					for (let t of [-9, 4]) i9(e, "#ffb84a", t, -14, 5, 38, 2);
					for (let [t, n, r] of [
						[
							-17,
							-32,
							11
						],
						[
							0,
							-37,
							14
						],
						[
							17,
							-32,
							11
						]
					]) a9(e, "#fffaf0", t, n, r);
				});
				let l = s - .3;
				if (l > 0) for (let t = 0; t < 34; t++) {
					let n = -Math.PI * (.08 + $(t) * .84), i = (120 + $(t + 50) * 210) * r;
					e.globalAlpha = Math.max(0, 1 - l / 1.5), a9(e, t % 3 ? "#ffc65c" : "#fffaf0", o + Math.cos(n) * i * l, c - 45 * r + Math.sin(n) * i * l + 260 * r * l * l, (2.5 + $(t + 80) * 5) * r);
				}
				e.globalAlpha = 1;
			}
			for (let a = 0; a < 5; a++) {
				let o = (i / 3600 + a / 5) % 1;
				e.globalAlpha = .16 * Math.sin(o * Math.PI), a9(e, "#ffe6c4", t * .21 + Math.sin(o * 5 + a) * 10 * r, n - 175 * r - o * 90 * r, (9 + o * 22) * r);
			}
			for (let a = 0; a < 22 + o * 60; a++) {
				let o = (i / (4200 + $(a) * 3800) + $(a + 30)) % 1;
				e.globalAlpha = .4 * (1 - o), e.strokeStyle = "#ffd58a", e.lineWidth = 1.5, e.beginPath(), e.arc($(a + 60) * t + Math.sin(o * 9 + a) * 6, n - o * n * .62, (2 + $(a + 90) * 4) * r, 0, Math.PI * 2), e.stroke();
			}
			e.globalAlpha = 1;
		}
	},
	ROO: {
		sky: [
			"#2a0f45",
			"#8c2a4a",
			"#ff9a4a"
		],
		ground: "#6e2413",
		still(e, t, n, r) {
			u9(e, t, n * .6, 7), s9(e, t * .5, n - 50 * r, 190 * r, "255,220,130", .7), a9(e, "#ffd06a", t * .5, n - 48 * r, 56 * r);
			let i = (t, i, a, o) => l9(e, t, n, r * i, () => {
				r9(e, a, -150, 0, -132, -44, -104, -66, -30, -76, 48, -72, 104, -58, 134, -28, 150, 0);
				for (let t of [
					-96,
					-58,
					-14,
					34,
					78
				]) o9(e, o, 5, t, -56, t - 8, -18);
			});
			i(t * .8, 1.15, "#a03a26", "#7c2a1c"), i(t * .04, .62, "#86301f", "#692417");
			let a = t * .5;
			r9(e, "#4a1a2c", a - 20 * r, n, a - 8 * r, n - 52 * r, t, n - 74 * r, t, n), r9(e, "#fbeeda", a - 20 * r, n - 66 * r, t, n - 98 * r, t, n - 91 * r, a - 16 * r, n - 60 * r);
			let o = [
				"#ffcf5a",
				"#ff7aa8",
				"#6fd8c0",
				"#fbeeda",
				"#ff8a4a",
				"#8fb4ff"
			];
			for (let i = 0; i < 4; i++) for (let s = a - 6 * r, c = i * 40; s < t; s += 9 * r, c++) {
				let l = n - (22 + i * 11) * r - (s - a) / (t - a) * 12 * r;
				a9(e, o[Math.floor($(c) * 6)], s + i % 2 * 4 * r, l, 4 * r, 4.5 * r), a9(e, "#d99a6c", s + i % 2 * 4 * r, l - 6 * r, 2.7 * r);
			}
			l9(e, t * .24, n, r, () => {
				i9(e, "#3a1424", -46, -112, 6, 114), i9(e, "#3a1424", 40, -112, 6, 114);
				for (let t = 0; t < 12; t++) for (let n = 0; n < 3; n++) i9(e, (t + n) % 2 ? "#fbeeda" : "#26101c", -48 + t * 8, -122 + n * 8, 8, 8);
			});
			for (let i of [-17, -7]) i9(e, "#fbeedaaa", 0, n + i * r, t, 3 * r);
			for (let i = 6; i < t; i += 46 * r) i9(e, "#fbeedaaa", i, n - 19 * r, 4 * r, 21 * r);
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			g9(e, () => {
				let a = 3 + o * 12 + (s < 2.5 ? 34 : 0);
				for (let s = 0; s < a; s++) {
					let a = i / 260 + $(s) * 9;
					if (a % 9 > .7 + o * 1.6) continue;
					let c = s + Math.floor(a / 9) * 13;
					s9(e, t * (.52 + $(c) * .46), n - (24 + $(c + 5) * 46) * r, 17 * r, "255,255,240", 1);
				}
			});
			for (let a = 0; a < Math.round(o * 60); a++) {
				let o = (i / (3e3 + $(a) * 2600) + $(a + 11)) % 1;
				e.globalAlpha = Math.sin(o * Math.PI), l9(e, t * $(a + 30) + Math.sin(o * 9 + a) * 9 * r, n * (.4 + o * .62), r, () => {
					e.scale(1, Math.cos(i / 130 + a)), i9(e, [
						"#ff7aa8",
						"#ffe45a",
						"#6fd8c0",
						"#8fb4ff"
					][a % 4], -4, -3, 8, 6, 1);
				});
			}
			if (e.globalAlpha = 1, s < 2.3) {
				let i = s / 2.3, [a, o] = [t * (-.2 + i * 1.4), n - Math.sin(i * Math.PI) * n * .42];
				g9(e, () => s9(e, a, o - 60 * r, 130 * r, "255,214,90", .55));
				for (let a = 0; a < 70; a++) {
					let o = a * .007;
					if (i < o) break;
					let s = i - o;
					e.globalAlpha = (1 - a / 70) * .9, i9(e, [
						"#ff7aa8",
						"#ffe45a",
						"#6fd8c0",
						"#8fb4ff"
					][a % 4], t * (-.2 + s * 1.4) - 34 * r, n - Math.sin(s * Math.PI) * n * .42 - (20 + $(a) * 60) * r + a * 2, 8 * r, 5 * r, 1);
				}
				e.globalAlpha = 1, l9(e, a, o, r * 1.9, () => {
					e.rotate((i - .5) * .5), m9(e, "#ffc23a", "1", .4), r9(e, "#fff3b0", 10, -80, 8, -92, 14, -86, 18, -95, 22, -86, 28, -92, 26, -80);
				});
			}
			[
				[
					"#4a1a2c",
					"7",
					0,
					26
				],
				[
					"#5e2430",
					"3",
					.42,
					29
				],
				[
					"#38142a",
					"22",
					.71,
					24
				]
			].forEach(([a, o, s, c], l) => {
				let u = t + 140 * r, d = (i / c + s * u) % u - 70 * r, f = Math.abs(Math.sin(i / 230 + l * 1.3));
				for (let t = 0; t < 3; t++) e.globalAlpha = .24 * (1 - t / 3), a9(e, "#ffb07a", d - (26 + t * 13) * r, n + (5 - t * 4) * r, (5 + t * 4) * r);
				e.globalAlpha = .3, a9(e, "#2a0a0a", d, n + 9 * r, (24 - f * 8) * r, 4 * r), e.globalAlpha = 1, l9(e, d, n + (6 + l) * r, r * .95, () => m9(e, a, o, f));
			});
		}
	},
	WOLF: {
		sky: [
			"#0d1430",
			"#2c3560",
			"#9a6a62"
		],
		ground: "#221a26",
		still(e, t, n, r) {
			u9(e, t, n, 3);
			let [i, a] = [t * .74, n - 178 * r];
			s9(e, i, a, 110 * r, "255,240,200", .4), a9(e, "#f3e6c0", i, a, 47 * r), a9(e, "#dfcfa4", i - 14 * r, a - 10 * r, 9 * r), a9(e, "#dfcfa4", i + 17 * r, a + 14 * r, 6 * r), d9(e, "#2a2c52", t, n, 74 * r, 70 * r, 4), l9(e, i, n, r, () => {
				r9(e, "#151227", -78, 0, -50, -46, -34, -88, -6, -124, 22, -126, 40, -92, 62, -50, 86, 0), e.translate(0, -124), r9(e, "#151227", -30, 2, -26, -24, -8, -38, 4, -50, 0, -64, 10, -60, 30, -84, 34, -76, 24, -56, 22, -40, 24, 2, 16, 2, 13, -20, 6, 2), o9(e, "#151227", 9, -26, -4, -44, 0, -50, -14);
			}), l9(e, t * .42, n, r, () => {
				r9(e, "#b98a35", -34, 0, -28, -20, -14, -9, -4, -30, 8, -8, 20, -17, 32, 0);
				for (let t = 0; t < 9; t++) o9(e, "#dcb155", 2, -28 + t * 7, -2, -34 + t * 8, -12 - $(t) * 14);
			}), l9(e, t * .12, n, r, () => {
				i9(e, "#e0a21c", -26, -36, 50, 26, 5), i9(e, "#ffe7a8", 4, -32, 15, 13, 2), i9(e, "#1a1420", -34, -12, 68, 14, 7);
				for (let t of [
					-24,
					-8,
					8,
					24
				]) a9(e, "#55506a", t, -5, 5);
				o9(e, "#e0a21c", 6, -4, -34, 64, -190), o9(e, "#e0a21c", 3, 12, -34, 72, -186);
				for (let t = .1; t < .95; t += .12) o9(e, "#e0a21c", 2, -4 + 68 * t, -34 - 156 * t, 12 + 60 * t, -34 - 152 * (t + .06));
			});
			for (let i = -10; i < t; i += 20 * r) r9(e, Math.round(i / (20 * r)) & 1 ? "#2b2130" : "#c99a1a", i, n + 12 * r, i + 20 * r, n + 12 * r, i + 13 * r, n + 21 * r, i - 7 * r, n + 21 * r);
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			let [l, u] = [t * .74, n - 178 * r];
			if (g9(e, () => {
				s9(e, t * .74, n - 178 * r, (120 + o * 130) * r, "255,190,70", o * .75), s9(e, l + 17 * r, u + 1 * r, (7 + o * 9) * r, o > .1 ? "255,214,80" : "255,90,80", 1), e.lineWidth = 2.5 * r;
				for (let t = 0; t < 3; t++) {
					let n = (i / 2600 + t / 3) % 1;
					e.strokeStyle = `rgba(255,240,200,${(.16 + o * .35) * (1 - n)})`, e.beginPath(), e.arc(l + 32 * r, u - 34 * r, (8 + n * 70) * r, -1.5, .15), e.stroke();
				}
			}), a < -.15) for (let n = 0; n < 9; n++) {
				let o = (i / 900 + $(n)) % 1;
				e.globalAlpha = Math.min(.5, -a) * Math.sin(o * Math.PI);
				let [s, c] = [l - o * t * .7, u + ($(n + 4) - .3) * 120 * r];
				o9(e, "#dfe6ff", 2.5 * r, s, c, s + 40 * r, c - 3 * r, s + 58 * r, c + 3 * r);
			}
			e.globalAlpha = 1;
			let d = t * .93, f = s < 3 ? h9(s, 2.4, 3) : 1;
			if (f > 0 && l9(e, d, n, r, () => {
				e.scale(1, f), i9(e, "#8c3b30", -32, -58, 64, 60);
				for (let t = 0; t < 6; t++) for (let n = 0; n < 4; n++) i9(e, "#6b2a24", -31 + n * 16 + t % 2 * 6, -56 + t * 10, 8, 2);
				r9(e, "#4a2028", -42, -56, 0, -90, 42, -56), i9(e, "#ffcf7a", -20, -44, 15, 16, 2), i9(e, "#2a1420", 6, -34, 17, 36, 2);
			}), s < 2.2) {
				g9(e, () => s9(e, d, n - 40 * r, 170 * r, "255,190,90", Math.max(0, .9 - s * 2.4)));
				for (let t = 0; t < 12; t++) e.globalAlpha = .5 * (1 - h9(s, .5, 2)), a9(e, t % 2 ? "#d8b59a" : "#a98a86", d + ($(t) - .62) * 230 * r * (1 - Math.exp(-s * 2.4)), n - $(t + 9) * 80 * r * (1 - Math.exp(-s * 2)), (10 + s * 13 + $(t + 3) * 9) * r);
				for (let t = 0; t < 40; t++) {
					let i = ($(t + 20) - .72) * 380 * r, a = -(130 + $(t + 70) * 330) * r, o = n - 34 * r + a * s + 330 * r * s * s;
					o > n + 14 * r || (e.globalAlpha = 1, l9(e, d + i * s, o, r, () => {
						e.rotate(s * (4 + $(t) * 8) + t), i9(e, t % 3 ? "#c4553f" : "#8c3b30", -7, -4, 14, 8, 1);
					}));
				}
				e.globalAlpha = 1;
			}
			let p = t * .12 + 66 * r, m = n - 189 * r, h = Math.sin(i / 950) * (.46 + o * .3) + (s < .8 ? Math.sin(s * 8) * (.8 - s) * 1.3 : 0);
			l9(e, p, m, r, () => {
				e.rotate(-h), o9(e, "#0e0b18", 3, 0, 0, 0, 112), a9(e, "#0e0b18", 0, 128, 21), a9(e, "#3d3a58", -6, 121, 7);
			});
			for (let a = 0; a < 6; a++) {
				let o = (i / (Math.PI * 950) + a * .04) % 1;
				e.globalAlpha = .22 * (1 - o), a9(e, "#d8b59a", t * .42 + ($(a) - .5) * 70 * r * (.5 + o), n - o * 34 * r, (5 + o * 15) * r);
			}
			e.globalAlpha = 1;
		}
	},
	SHAK: {
		sky: [
			"#0f1a45",
			"#3c3a7c",
			"#d58a86"
		],
		ground: "#1c3142",
		still(e, t, n, r, i) {
			u9(e, t, n, 11), a9(e, "#fff2cc", t * .86, n - 215 * r, 17 * r), s9(e, t * .86, n - 215 * r, 60 * r, "255,240,200", .4), d9(e, "#4d4a86", t, n, 78 * r, 120 * r, 2);
			for (let i = -10, a = 0; i < t + 20; i += 17 * r, a++) f9(e, "#22335a", i, n, (76 + $(a) * 58) * r);
			for (let i = -4, a = 0; i < t + 20; i += 27 * r, a++) (i < t * .1 || i > t * .68) && f9(e, "#182746", i, n + 3, (100 + $(a + 20) * 60) * r);
			if (i) {
				let a = Math.min(t * .66, 290 * r);
				e.drawImage(i, t * .38 - a / 2, n - a * .645, a, a * .7);
			}
		},
		shore(e, t, n, r) {
			e.fillStyle = "#23462f", e.beginPath(), e.moveTo(0, n - 4 * r);
			for (let i = 0; i <= t + 6; i += 6) e.lineTo(i, n - (3 + $(i) * 5) * r);
			e.lineTo(t + 6, n + 8 * r), e.lineTo(0, n + 8 * r), e.fill();
			for (let i = 0, a = 0; i < t + 10; i += (11 + $(a) * 9) * r, a++) a9(e, [
				"#5a5f78",
				"#474b64",
				"#6b6f86"
			][a % 3], i, n + 9 * r, (8 + $(a + 5) * 5) * r, (4 + $(a + 9) * 3) * r);
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			g9(e, () => {
				let a = 5 * r;
				for (let s = 0; s < 2; s++) {
					let c = e.createLinearGradient(0, -1, 0, 0);
					c.addColorStop(0, "rgba(120,90,255,0)"), c.addColorStop(.6, s ? "rgba(170,110,255,.5)" : "rgba(70,235,190,.5)"), c.addColorStop(.93, s ? "rgba(255,130,220,.8)" : "rgba(130,255,190,.9)"), c.addColorStop(1, "rgba(130,255,190,0)"), e.fillStyle = c;
					for (let c = 0; c < t; c += a) {
						let t = Math.sin(c / 62 + i / 2400 + s * 2.4) + Math.sin(c / 23 - i / 1700 + s) * .5;
						e.globalAlpha = (.16 + o * .5) * (.55 + .3 * t), e.save(), e.translate(c, n * (.47 + s * .07) + Math.sin(c / 85 + i / 3e3 + s * 1.3) * 22 * r), e.scale(1, (95 + t * 32) * r), e.fillRect(0, -1, a + .4, 1), e.restore();
					}
				}
			});
			let l = Math.min(t * .66, 290 * r), u = l / 314, [d, f] = [t * .38 - l / 2, n - l * .645 + l * .7], p = (e, t) => [d + (e + 164) * u, f - (15 - t) * u];
			for (let t = 0; t < 5; t++) {
				let n = (i / 4200 + t / 5) % 1, [a, o] = p(66, -146);
				e.globalAlpha = .24 * Math.sin(n * Math.PI), a9(e, "#e6e2ff", a + Math.sin(n * 4 + t) * 7 * r + n * 24 * r, o - n * 66 * r, (3 + n * 13) * r);
			}
			e.globalAlpha = 1;
			let [m, h] = p(-128, -44), [g, _] = p(128, -44), v = (e) => [m + (g - m) * e, h + (_ - h) * e + Math.abs(Math.sin(e * Math.PI * 4)) * 8 * r];
			e.strokeStyle = "#1a1430", e.lineWidth = 1.5, e.beginPath();
			for (let t = 0; t <= 40; t++) e.lineTo(...v(t / 40));
			e.stroke(), g9(e, () => {
				for (let t = 0; t < 17; t++) {
					let n = (t + Math.floor(i / 240)) % 4 == 0, [a, s] = v((t + .5) / 17);
					s9(e, a, s + 2, (n ? 11 + o * 7 : 6) * r, [
						"255,120,150",
						"255,226,110",
						"110,240,200",
						"130,180,255"
					][t % 4], n ? 1 : .55);
				}
			});
			let y = o >= .25;
			if (l9(e, t * .87, n, r, () => {
				i9(e, "#5c3a26", -3, -72, 6, 76), y && s < 1 && e.rotate(Math.sin(s * 22) * .12 * (1 - s)), i9(e, y ? "#5fd0b4" : "#f3ead6", -31, -72, 62, 36, 3), y ? c9(e, "SOLD!", 0, -54, 23, "#0d2b26") : (c9(e, "FOR SALE", 0, -60, 14, "#c03040"), c9(e, "as is", 0, -45, 11, "#2b2140"));
			}), s < 3) for (let [i, [a, o, c]] of [
				[
					.2,
					.5,
					"255,213,74"
				],
				[
					.72,
					.42,
					"255,130,214"
				],
				[
					.45,
					.36,
					"112,220,255"
				],
				[
					.9,
					.56,
					"120,240,190"
				],
				[
					.1,
					.4,
					"190,140,255"
				]
			].entries()) {
				_9(e, t * a, n * o, 84 * r, s - i * .28, c);
				let l = s - i * .28;
				l > 0 && l < 1 && g9(e, () => s9(e, t * a, n + 24 * r, 60 * r, c, .35 * (1 - l)));
			}
			for (let a = 0; a < 12; a++) {
				let o = (i / 5200 + $(a)) % 1;
				e.globalAlpha = .35 * Math.sin(o * Math.PI), i9(e, "#ffd9c4", $(a + 20) * t + o * 26, n + (17 + $(a + 40) * 34) * r, (16 + $(a) * 30) * r, 2);
			}
			for (let a = 0; a < 9; a++) e.globalAlpha = .5 + .5 * Math.sin(i / 420 + a * 2), a9(e, "#fff2a0", $(a + 60) * t + Math.sin(i / 1300 + a) * 14, n - (10 + $(a + 70) * 80) * r + Math.cos(i / 1e3 + a * 2) * 9, 1.8 * r);
			e.globalAlpha = 1;
		}
	},
	GOON: {
		sky: [
			"#04031a",
			"#1b0b55",
			"#8f1f9e"
		],
		ground: "#070418",
		still(e, t, n, r) {
			g9(e, () => {
				s9(e, t * .1, n * .42, 210 * r, "40,120,255", .3), s9(e, t * .95, n * .36, 230 * r, "255,60,190", .26), s9(e, t * .5, n, 300 * r, "255,90,200", .5);
			}), u9(e, t, n * 1.25, 5);
			for (let [i, a] of [[0, .4], [1, 1]]) {
				let o = (i ? 31 : 23) * r;
				for (let s = -4 * r, c = i * 50; s < t; s += o, c++) {
					let l = (20 + (Math.abs((s + o / 2) / t - .5) * 2) ** 1.5 * (i ? 104 : 150) + $(c + 3) * 40) * r, u = o - (i ? 9 : 5) * r, d = $(c + 31) > .4, f = d ? "#2effb0" : "#ff3d86";
					e.globalAlpha = a;
					let p = e.createLinearGradient(0, n - l, 0, n);
					if (p.addColorStop(0, d ? "#0f6a5c" : "#7a1747"), p.addColorStop(1, "#0c0628"), o9(e, f, 2 * r, s + u / 2, n - l - 17 * r, s + u / 2, n - l), i9(e, p, s, n - l, u, l + 2, 3 * r), e.strokeStyle = f, e.lineWidth = 1.6, e.beginPath(), e.roundRect(s, n - l, u, l + 6, 3 * r), e.stroke(), i) for (let t = n - l + 8 * r; t < n - 6 * r; t += 9 * r) for (let n = 0; n < 2; n++) $(c * 13 + t + n) > .45 && i9(e, d ? "#b6ffe6aa" : "#ffc4dcaa", s + (4 + n * 9) * r, t, 5 * r, 3.5 * r);
				}
			}
			e.globalAlpha = 1;
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s }) {
			let [c, l] = [t * .5, Math.min(70 * r, t * .21)], u = n - l - 42 * r + Math.sin(i / 1100) * 5 * r;
			e.font = `${11 * r}px ui-monospace, Menlo, monospace`, e.textAlign = "center", e.fillStyle = a < -.15 ? "#ff6a9a" : "#4dffc0";
			for (let a = 0; a < 13; a++) for (let o = 0; o < 5; o++) {
				let s = (i / (5200 + $(a) * 4200) + $(a + 20)) % 1;
				e.globalAlpha = .32 * (1 - o / 5) * Math.sin(s * Math.PI), e.fillText("01G$"[Math.floor($(a * 7 + o + Math.floor(i / 420)) * 4)], (a + .5) / 13 * t, n * (.28 + s * .66) - o * 13 * r);
			}
			e.globalAlpha = 1;
			let d = t + 300 * r, f = t + 130 * r - i / 34 % d, p = n * .47 + Math.sin(i / 1500) * 9 * r;
			g9(e, () => l9(e, f, p, r * .82, () => {
				let t = Math.sin(i / 420) * 9;
				s9(e, 0, 0, 100, "60,170,255", .22), e.strokeStyle = "#6fd6ff", e.fillStyle = "#1f5fd033", e.lineWidth = 2.6, e.lineJoin = "round", e.beginPath(), e.moveTo(-62, 4), e.bezierCurveTo(-60, -30, -8, -36, 30, -14), e.bezierCurveTo(48, -6, 58, -4 + t / 2, 70, -8 + t), e.bezierCurveTo(74, -22 + t, 84, -28 + t, 94, -26 + t), e.bezierCurveTo(90, -14 + t, 84, -8 + t, 80, -3 + t), e.bezierCurveTo(88, 2 + t, 92, 8 + t, 92, 16 + t), e.bezierCurveTo(80, 14 + t, 72, 8 + t, 66, 2 + t), e.bezierCurveTo(40, 22, -4, 30, -36, 24), e.bezierCurveTo(-52, 21, -62, 16, -62, 4), e.fill(), e.stroke(), e.beginPath();
				for (let t of [
					0,
					6,
					12
				]) e.moveTo(-58 + t, 10 + t * .5), e.lineTo(-14 + t, 12 + t * .6);
				e.moveTo(-14, 18), e.bezierCurveTo(-8, 34, 4, 40, 14, 40), e.bezierCurveTo(14, 30, 8, 22, 2, 18), e.stroke(), a9(e, "#fff", -40, -4, 3);
			})), g9(e, () => {
				s9(e, c, u, l * (2.3 + o), "255,180,60", .42 + o * .3), e.save(), e.translate(c, u), e.rotate(i / 4200);
				let t = e.createRadialGradient(0, 0, l * .8, 0, 0, l * (2.6 + o * 1.4));
				t.addColorStop(0, `rgba(255,206,100,${.2 + o * .2})`), t.addColorStop(1, "rgba(255,120,220,0)"), e.fillStyle = t, e.beginPath();
				for (let t = 0; t < 12; t++) {
					let n = t / 12 * Math.PI * 2;
					e.moveTo(0, 0), e.arc(0, 0, l * (2.6 + o * 1.4), n, n + .22);
				}
				e.fill(), e.restore();
			});
			let m = (e) => {
				let t = e / 10 * Math.PI * 2 + i / 2600;
				return {
					px: c + Math.cos(t) * l * 1.62,
					py: u + Math.sin(t) * l * .36 - Math.cos(t) * l * .2,
					near: Math.sin(t)
				};
			}, h = (t) => {
				for (let n = 0; n < 10; n++) {
					let [i, a] = [m(n), m(n + 1)];
					if (i.near >= 0 !== t) continue;
					let o = (7 + i.near * 2.6) * r;
					e.globalAlpha = .65 + i.near * .35, o9(e, "#58e6ff", 1.8 * r, i.px, i.py, a.px, a.py), r9(e, "#1c86c9", i.px - o, i.py - o * .5, i.px, i.py, i.px, i.py + o, i.px - o, i.py + o * .5), r9(e, "#0f5aa0", i.px + o, i.py - o * .5, i.px, i.py, i.px, i.py + o, i.px + o, i.py + o * .5), r9(e, "#a5f4ff", i.px, i.py - o, i.px + o, i.py - o * .5, i.px, i.py, i.px - o, i.py - o * .5);
				}
				e.globalAlpha = 1;
			};
			h(!1);
			let g = s < 2 ? (1 - (1 - s / 2) ** 3) * Math.PI * 6 : 0;
			l9(e, c, u, 1 + (s < .6 ? Math.sin(s / .6 * Math.PI) * .22 : 0), () => T9(e, l, Math.sin(i / 1700) * .62 + g, Math.max(0, -a - .35) * 1.4, i)), g9(e, () => {
				let t = i / 2300 % 1, n = Math.sin(Math.min(1, t * 3) * Math.PI), [a, o] = [c - l * .52, u - l * .62];
				n > 0 && (s9(e, a, o, l * .42 * n, "255,255,235", .95), o9(e, `rgba(255,255,240,${n})`, 2 * r, a - l * .4 * n, o, a + l * .4 * n, o), o9(e, `rgba(255,255,240,${n})`, 2 * r, a, o - l * .4 * n, a, o + l * .4 * n));
			}), h(!0);
			let _ = Math.min(130, 90 * r);
			e.save(), e.beginPath(), e.rect(0, n, t, _ + 200), e.clip(), g9(e, () => s9(e, c, n + 8 * r, t * .5, "255,170,70", .35)), e.strokeStyle = a < -.15 ? "#ff3d86" : "#a24dff", e.lineWidth = 1.6, e.beginPath();
			for (let r = -12; r <= 12; r++) e.moveTo(t / 2 + r * t * .055, n), e.lineTo(t / 2 + r * t * .4, n + _ * 1.6);
			for (let r = 0; r < 9; r++) {
				let a = ((r + i / 700 % 1) / 9) ** 2.2;
				e.moveTo(0, n + a * _ * 1.6), e.lineTo(t, n + a * _ * 1.6);
			}
			e.stroke(), e.restore(), i9(e, "#ffd0f6", 0, n - 1, t, 2);
			let v = Math.round(o * 16);
			for (let a = 0; a < v; a++) {
				let o = (i / (3400 + $(a) * 2200) + $(a + 40)) % 1;
				e.globalAlpha = Math.sin(o * Math.PI), l9(e, $(a + 60) * t, n * (.25 + o * .75), r, () => {
					e.scale(Math.max(.2, Math.abs(Math.cos(i / 500 + a))), 1), v9(e, 6 + $(a + 9) * 4);
				});
			}
			if (e.globalAlpha = 1, s < 2.4) {
				for (let t = 0; t < 26; t++) {
					let n = $(t + 5) * Math.PI * 2, i = (90 + $(t + 45) * 250) * r, a = (1 - Math.exp(-s * 2.2)) / 2.2;
					e.globalAlpha = 1 - h9(s, 1.2, 2.4), l9(e, c + Math.cos(n) * i * a * 2.2, u + Math.sin(n) * i * a * 2.2 + 70 * r * s * s, r, () => {
						e.rotate(s * 3 + t), v9(e, 6 + $(t + 85) * 7);
					});
				}
				e.globalAlpha = 1;
				for (let a of [-1, 1]) {
					let o = s - .12 - (a + 1) * .12;
					if (o < 0) continue;
					let l = 60 * o + 330 * o * o, [u, d] = [c + a * t * .31, n - l * r];
					g9(e, () => {
						for (let t = 0; t < 12; t++) a9(e, `rgba(${t < 4 ? "255,240,170" : t < 8 ? "255,140,80" : "200,90,255"},${.7 * (1 - t / 12)})`, u + Math.sin(t * 2 + i / 40) * t * .5, d + (12 + t * 8) * r, (6 - t * .35) * r);
					}), l9(e, u, d, r, () => {
						r9(e, "#ff3d86", -13, 12, -6, -2, 6, -2, 13, 12), e.fillStyle = "#f4f1ff", e.beginPath(), e.moveTo(-8, 10), e.bezierCurveTo(-10, -12, -4, -22, 0, -28), e.bezierCurveTo(4, -22, 10, -12, 8, 10), e.fill(), a9(e, "#3fb9e8", 0, -8, 4);
					});
				}
			}
		}
	}
};
function eS(e, t, n, r, i, a, o) {
	let s = E9[t] ?? E9.GOON, c = e.createLinearGradient(0, 0, 0, i);
	s.sky.forEach((e, t) => c.addColorStop([
		0,
		.55,
		1
	][t], e)), e.fillStyle = c, e.fillRect(0, 0, n, r), s.still(e, n, i, a, o), e.fillStyle = "rgba(10,5,30,.2)", e.fillRect(0, 0, n, i), e.fillStyle = s.ground, e.fillRect(0, i, n, r), s.shore?.(e, n, i, a);
}
// new-games/shack-street/peep.ts
var tS = [
	{
		at: 0,
		is: "none"
	},
	{
		at: 230,
		is: "shut"
	},
	{
		at: 330,
		is: "ee"
	},
	{
		at: 430,
		is: "ah"
	},
	{
		at: 510,
		is: "ee"
	},
	{
		at: 580,
		is: "shut"
	}
], nS = [[
	320,
	250,
	330,
	.11,
	.13
], [
	440,
	330,
	260,
	.13,
	.13
]], rS = {
	up: {
		label: "Peep yells: BK, buy this!",
		words: [
			{
				text: "BK,",
				at: 320
			},
			{
				text: "buy",
				at: 640
			},
			{
				text: "this!",
				at: 1080
			}
		],
		color: "#0a8f5b",
		mouths: [
			...tS,
			{
				at: 660,
				is: "ah"
			},
			{
				at: 820,
				is: "ee"
			},
			{
				at: 950,
				is: "th"
			},
			{
				at: 1080,
				is: "eh"
			},
			{
				at: 1150,
				is: "ah"
			},
			{
				at: 1430,
				is: "ee"
			},
			{
				at: 1600,
				is: "shut"
			},
			{
				at: 1700,
				is: "none"
			}
		],
		voice: [
			...nS,
			[
				640,
				260,
				400,
				.26,
				.14
			],
			[
				1080,
				300,
				620,
				.42,
				.18
			]
		]
	},
	down: {
		label: "Peep yells: BK, sell this shit!",
		words: [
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
		],
		color: "#e01e37",
		mouths: [
			...tS,
			{
				at: 640,
				is: "ee"
			},
			{
				at: 700,
				is: "eh"
			},
			{
				at: 790,
				is: "th"
			},
			{
				at: 860,
				is: "eh"
			},
			{
				at: 930,
				is: "ee"
			},
			{
				at: 1030,
				is: "sh"
			},
			{
				at: 1150,
				is: "ah"
			},
			{
				at: 1450,
				is: "ee"
			},
			{
				at: 1600,
				is: "shut"
			},
			{
				at: 1700,
				is: "none"
			}
		],
		voice: [
			...nS,
			[
				640,
				300,
				360,
				.17,
				.13
			],
			[
				850,
				280,
				250,
				.13,
				.13
			],
			[
				1080,
				430,
				170,
				.42,
				.18
			]
		]
	}
}, iS = 2700, aS = {
	shut: {
		wide: 40,
		up: .5,
		down: .5,
		bite: 1,
		tongue: 0
	},
	ee: {
		wide: 45,
		up: 10,
		down: 13,
		bite: 1,
		tongue: 0
	},
	th: {
		wide: 39,
		up: 10,
		down: 16,
		bite: 0,
		tongue: 1
	},
	eh: {
		wide: 43,
		up: 13,
		down: 25,
		bite: 0,
		tongue: 0
	},
	ah: {
		wide: 46,
		up: 19,
		down: 48,
		bite: 0,
		tongue: 0
	},
	sh: {
		wide: 27,
		up: 15,
		down: 20,
		bite: .8,
		tongue: 0
	}
}, oS = 75, sS = (e) => e * e * (3 - 2 * e);
function cS(e, t) {
	let n = e.filter((e) => e.at <= t).length - 1, r = e[n];
	if (!r) return;
	let i = e[n - 1], a = sS(Math.min(1, (t - r.at) / oS));
	if (r.is === "none") return i && i.is !== "none" && a < 1 ? {
		...aS[i.is],
		size: 1 - a
	} : void 0;
	let o = aS[r.is];
	if (!i || i.is === "none") return {
		...o,
		size: a
	};
	let s = aS[i.is], c = (e) => s[e] + (o[e] - s[e]) * a, l = r.is === "ah" || r.is === "eh" ? Math.sin((t - r.at) / 17) * 2.2 * a : 0;
	return {
		wide: c("wide") - l * .4,
		up: c("up"),
		down: c("down") + l,
		bite: c("bite"),
		tongue: c("tongue"),
		size: 1
	};
}
var lS = {
	...aS.ah,
	size: 1
};
function uS(e, { wide: t, up: n, down: r, bite: i, tongue: a, size: o }) {
	if (o <= .02) return;
	e.save(), e.translate(60, 41), e.scale(o, o), e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000";
	let s = Math.max(54, t + 9), c = Math.max(17, n + 9), l = Math.max(24, r + 10), u = new Path2D();
	u.moveTo(-s, 0), u.bezierCurveTo(-s * .72, -c * .5, -s * .42, -c * 1.16, -s * .17, -c), u.quadraticCurveTo(0, -c * .82, s * .17, -c), u.bezierCurveTo(s * .42, -c * 1.16, s * .72, -c * .5, s, 0), u.bezierCurveTo(s * .9, l * .72, s * .52, l, 0, l), u.bezierCurveTo(-s * .52, l, -s * .9, l * .72, -s, 0), u.closePath();
	let d = e.createLinearGradient(0, -c, 0, l);
	d.addColorStop(0, "#bf6257"), d.addColorStop(c / (c + l), "#d47a6b"), d.addColorStop(1, "#ee9c88"), e.fillStyle = d, e.fill(u);
	let f = new Path2D();
	f.moveTo(-t, 0), f.bezierCurveTo(-t * .72, -n * .95, -t * .35, -n * 1.08, 0, -n * .9), f.bezierCurveTo(t * .35, -n * 1.08, t * .72, -n * .95, t, 0), f.bezierCurveTo(t * .92, r * .72, t * .55, r, 0, r), f.bezierCurveTo(-t * .55, r, -t * .92, r * .72, -t, 0), f.closePath(), e.save(), e.clip(f), e.fillStyle = "#5a0f1f", e.fillRect(-60, -60, 120, 140);
	let p = (t, n, r, i, a) => {
		e.fillStyle = a, e.beginPath(), e.ellipse(t, n, r, i, 0, 0, Math.PI * 2), e.fill();
	};
	p(0, r * .42, t * .6, r * .5, "#2c0610");
	let m = r * (.5 - a * .5);
	p(0, m + r * .62, t * .68, r * .62, "#000"), p(0, m + r * .62 + 3, t * .68 - 3, r * .62, "#ff5f7c"), r > 20 && (e.lineWidth = 2.5, e.strokeStyle = "#c93458", e.beginPath(), e.moveTo(0, m + 9), e.lineTo(0, r), e.stroke());
	let h = (r - n) / 2, g = i * h + (1 - i) * (n > 14 ? -1 : -n * .25), _ = i * h + (1 - i) * (r * .84 + a * 9), v = (t, n, r) => {
		e.beginPath(), e.moveTo(-60, r), e.lineTo(-60, t - n), e.quadraticCurveTo(0, t + n, 60, t - n), e.lineTo(60, r), e.closePath(), e.fillStyle = "#fff", e.fill(), e.strokeStyle = "#000", e.lineWidth = 3, e.stroke();
	};
	v(_, 3 - i * 3, 90), v(g, 3 - i * 3, -60), e.strokeStyle = "rgba(40,20,60,.28)", e.lineWidth = 2, e.beginPath();
	for (let r of [
		-26,
		-13,
		0,
		13,
		26
	]) e.moveTo(t / 44 * r, -n), e.lineTo(t / 44 * r, g - 3);
	e.stroke(), e.restore(), e.strokeStyle = "#000", e.lineWidth = 4, e.stroke(f), e.strokeStyle = "rgba(255,255,255,.6)", e.lineWidth = 3.5, e.beginPath();
	let y = (l + r) / 2 - .5;
	e.moveTo(-t * .34, y - 1.5), e.quadraticCurveTo(-t * .2, y, -t * .02, y), e.stroke(), e.strokeStyle = "#000", e.lineWidth = 5, e.stroke(u), e.restore();
}
// new-games/shack-street/PeepCall.vue?vue&type=script&setup=true&lang.ts
var dS = ["aria-label"], fS = ["src"], pS = /* @__PURE__ */ to({
	__name: "PeepCall",
	props: {
		photo: {},
		side: {}
	},
	setup(e) {
		let t = e, n = rS[t.side], r = /* @__PURE__ */ V(), i = /* @__PURE__ */ V(), a = /* @__PURE__ */ V(), o = /* @__PURE__ */ V(), s = /* @__PURE__ */ V([]), c = /* @__PURE__ */ V(), l = th(), u = 0;
		function d(e) {
			let t = c.value?.getContext("2d");
			t && (t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, t.canvas.width, t.canvas.height), t.setTransform(2, 0, 0, 2, 20, 20), e && uS(t, e));
		}
		return _o(() => {
			let e = iS, c = (t) => t / e;
			if (l) return d(lS);
			let f = r.value?.animate([
				{ transform: "translateY(110%) rotate(9deg)" },
				{
					transform: "translateY(-5%) rotate(-4deg)",
					offset: c(210)
				},
				{
					transform: "none",
					offset: c(300)
				},
				...n.words.flatMap(({ at: e }) => [
					{
						transform: "none",
						offset: c(e)
					},
					{
						transform: "translateY(-5%) rotate(-3deg) scale(1.05, 1.03)",
						offset: c(e + 80)
					},
					{
						transform: "translateY(1%) rotate(1deg)",
						offset: c(e + 190)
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
					offset: c(1290 + e * 55)
				})),
				{
					transform: "none",
					offset: c(1640)
				},
				{
					transform: "none",
					offset: c(e - 230)
				},
				{ transform: "translateY(110%) rotate(6deg)" }
			], {
				duration: e,
				fill: "both"
			}), p = n.mouths.at(-1).at + 100, m = () => {
				let e = Number(f?.currentTime ?? 0);
				d(cS(n.mouths, e)), e < p && (u = requestAnimationFrame(m));
			};
			t.photo && m(), i.value?.animate([{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg) scale(1.1)" }], {
				duration: 130,
				iterations: 14,
				direction: "alternate",
				delay: 280
			}), a.value?.animate([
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
			}), o.value?.animate([
				{ transform: "scale(0)" },
				{
					transform: "scale(0)",
					offset: c(n.words[0].at - 60)
				},
				{
					transform: "scale(1.12)",
					offset: c(n.words[0].at + 60)
				},
				{
					transform: "none",
					offset: c(n.words[0].at + 150)
				},
				{
					transform: "none",
					offset: c(e - 230)
				},
				{ transform: "scale(0)" }
			], {
				duration: e,
				fill: "both"
			}), s.value.forEach((e, t) => e.animate([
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
				delay: n.words[t].at,
				fill: "both",
				easing: "ease-out"
			}));
		}), xo(() => cancelAnimationFrame(u)), (t, l) => (W(), G("div", {
			class: "absolute bottom-0 left-0 aspect-[10/9] h-[min(78%,19rem)] max-w-[25rem]",
			role: "status",
			"aria-label": H(n).label
		}, [
			K("div", {
				ref_key: "rays",
				ref: a,
				class: "absolute -bottom-[12%] -left-[14%] aspect-square h-[118%] rounded-full bg-[repeating-conic-gradient(#ffe927_0_12deg,#ff9c2e_12deg_24deg)] [mask-image:radial-gradient(#000_25%,transparent_68%)]"
			}, null, 512),
			K("div", {
				ref_key: "body",
				ref: r,
				class: "absolute -bottom-[6%] -left-[7%] h-[88%] origin-bottom"
			}, [
				e.photo ? (W(), G("img", {
					key: 0,
					src: e.photo,
					alt: "",
					class: "block h-full w-auto max-w-none",
					draggable: "false"
				}, null, 8, fS)) : Y("", !0),
				e.photo ? (W(), G("canvas", {
					key: 1,
					ref_key: "mouth",
					ref: c,
					width: "280",
					height: "240",
					class: "absolute top-[50.4%] left-[32.7%] w-[28%]",
					"aria-hidden": "true"
				}, null, 512)) : Y("", !0),
				(W(), G("svg", {
					ref_key: "horn",
					ref: i,
					viewBox: "0 0 100 80",
					class: "absolute bottom-[8%] left-[62%] w-[46%] origin-[10%_60%] overflow-visible",
					fill: "none",
					stroke: "#000",
					"stroke-width": "5",
					"stroke-linejoin": "round",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [...l[0] ||= [function(e, t) {
					let n = q(bl, null, e);
					return n.staticCount = t, n;
				}("<path d=\"M22 46 L28 74 L40 71 L35 43\" fill=\"#c9c9d6\"></path><path d=\"M12 32 L66 6 L78 58 L18 50 Z\" fill=\"#ff6161\"></path><path d=\"M12 32 L18 50 L8 50 L4 36 Z\" fill=\"#fff\"></path><ellipse cx=\"72\" cy=\"32\" rx=\"9\" ry=\"27\" transform=\"rotate(-13 72 32)\" fill=\"#ffe927\"></ellipse><path d=\"M89 20 L98 14 M92 33 L104 32 M90 46 L99 52\" stroke=\"#fff\"></path>", 5)]], 512))
			], 512),
			K("div", {
				ref_key: "balloon",
				ref: o,
				class: "absolute top-0 left-[56%] origin-[15%_110%] rounded-[1.4rem] border-[3px] border-black bg-white px-3.5 pt-2.5 pb-1.5 text-center font-tusker-7600 leading-[1.05] whitespace-nowrap text-black uppercase shadow-cartoon"
			}, [l[1] ||= K("svg", {
				viewBox: "0 0 30 26",
				class: "absolute top-[calc(100%-3px)] left-4 w-7",
				"aria-hidden": "true"
			}, [K("path", {
				d: "M3 0 L2 23 L24 0",
				fill: "#fff",
				stroke: "#000",
				"stroke-width": "3.2",
				"stroke-linejoin": "round"
			}), K("path", {
				d: "M4.600 -2 H22",
				stroke: "#fff",
				"stroke-width": "5"
			})], -1), (W(!0), G(U, null, is(H(n).words, (e, t) => (W(), G("span", {
				key: t,
				ref_for: !0,
				ref_key: "words",
				ref: s,
				class: P(["-mt-[0.15em] block pt-[0.25em]", t === 2 ? "text-[2.6rem]" : t ? "text-2xl" : "text-4xl"]),
				style: ce(t === 2 && { color: H(n).color })
			}, z(e.text), 7))), 128))], 512)
		], 8, dS));
	}
}), mS = 72, hS = 3;
function gS(e) {
	let t = document.createElement("canvas");
	t.width = t.height = 432;
	let n = t.getContext("2d");
	return n.scale(hS, hS), n.translate(mS, mS), n.lineWidth = 5, n.lineJoin = n.lineCap = "round", n.strokeStyle = "#000", e(n), t;
}
function _S(e, t, n) {
	let r = new Path2D(t);
	n && (e.fillStyle = n, e.fill(r)), e.stroke(r);
}
function vS(e, t, n, r, i, a, o = !1) {
	e.beginPath(), e.ellipse(t, n, r, i, 0, 0, Math.PI * 2), e.fillStyle = a, e.fill(), o && e.stroke();
}
function yS(e, t) {
	for (let n of [1, -1]) e.save(), e.scale(n, 1), t(), e.restore();
}
var bS = () => gS((e) => {
	yS(e, () => {
		_S(e, "M22 -22 C44 -20 54 -34 50 -60 C70 -42 68 -4 28 -4 Z", "#fff3d6"), _S(e, "M30 -6 C48 -14 60 -6 62 4 C50 12 38 10 30 4 Z", "#e0812a");
	}), _S(e, "M-34 -14 C-34 -40 34 -40 34 -14 C34 6 30 22 24 34 C18 52 -18 52 -24 34 C-30 22 -34 6 -34 -14 Z", "#ffa733"), _S(e, "M-13 -33 C-9 -22 -3 -24 0 -15 C4 -24 10 -22 13 -33 C6 -40 -6 -40 -13 -33 Z", "#8a4412"), _S(e, "M-28 28 C-28 10 28 10 28 28 C28 52 -28 52 -28 28 Z", "#ffdcae"), yS(e, () => {
		vS(e, 14, -6, 8, 9, "#fff", !0), vS(e, 12, -4, 4, 5, "#000"), e.lineWidth = 6, _S(e, "M4 -14 L24 -21"), e.lineWidth = 5, vS(e, 11, 26, 4.5, 5.5, "#000");
	}), e.strokeStyle = "#000", e.lineWidth = 9, _S(e, "M-7 33 C-9 47 9 47 7 33"), e.strokeStyle = "#ffe927", e.lineWidth = 4, _S(e, "M-7 33 C-9 47 9 47 7 33");
}), xS = () => gS((e) => {
	yS(e, () => {
		vS(e, 32, -32, 16, 16, "#7a4a2e", !0), vS(e, 32, -31, 7.5, 7.5, "#e8a98a");
	}), _S(e, "M-46 2 C-46 -44 46 -44 46 2 C46 34 26 46 0 46 C-26 46 -46 34 -46 2 Z", "#96603c"), _S(e, "M-23 20 C-23 2 23 2 23 20 C23 40 -23 40 -23 20 Z", "#f1cfa5"), vS(e, 0, 12, 9.5, 6.5, "#000"), _S(e, "M-12 29 C-7 21 7 21 12 29 C7 35 -7 35 -12 29 Z", "#8c1626"), e.lineWidth = 3, _S(e, "M-8 25 L-5 30 L-2 24.500 M8 25 L5 30 L2 24.500", "#fff"), e.lineWidth = 5, yS(e, () => {
		vS(e, 20, -7, 7.5, 8, "#fff", !0), vS(e, 18, -5, 4, 4.5, "#000"), e.lineWidth = 6, _S(e, "M9 -15 L31 -22"), e.lineWidth = 5;
	});
});
function SS() {
	let e = {
		bull: bS(),
		bear: xS()
	};
	return (t, n, r) => {
		let i = mS / 44 * r;
		t.drawImage(e[n], -i, -i, i * 2, i * 2);
	};
}
// new-games/shack-street/scene.ts
var CS = "95,208,180", wS = "255,97,97", TS = "255,213,74", ES = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e));
function eC(e, t, n, r, i, a = "#fff", o = "center") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = o, e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .26, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function tC(e) {
	let t = 80, n = 125, r, i = "", a, o = 0, s, c = SS(), l = "bull", u = "bull", d = 0, f = [], p = {
		x: 0,
		y: 0
	}, m = 0, h = TS, g = 0, _ = 0, v = 0, y = 0, b = 9;
	function x(t, n, c, l, u, d) {
		let f = [
			t,
			n,
			c,
			Math.round(l),
			d,
			!!s,
			b9()
		].join();
		if (r && i === f) return r;
		r && !i.startsWith(`${t},`) && (a = r, o = +!e), i = f, r = document.createElement("canvas"), r.width = Math.round(n * d), r.height = Math.round(c * d);
		let p = r.getContext("2d");
		return p.scale(d, d), eS(p, t, n, c, l, u, s), r;
	}
	function S(t, n, r) {
		if (!e) {
			for (let e = 0; e < t; e++) {
				let t = Math.random() * Math.PI * 2, i = r * (.3 + Math.random() * .7);
				f.push({
					kind: "spark",
					x: p.x,
					y: p.y,
					vx: Math.cos(t) * i,
					vy: Math.sin(t) * i,
					age: 0,
					life: .4 + Math.random() * .5,
					size: 2 + Math.random() * 3,
					color: e % 3 ? `rgb(${n})` : "#fff"
				});
			}
			f.length > 220 && (f = f.slice(-220));
		}
	}
	function C(e, t, n, r = {
		x: 0,
		y: 0
	}) {
		f = f.filter((e) => e.kind !== n || (e.age += t) < e.life);
		for (let i of f) {
			if (i.kind !== n || i.age < 0) continue;
			let a = ES(i.age / i.life);
			if (i.kind === "spark") {
				i.vx *= Math.exp(-t * 2.5), i.vy = i.vy * Math.exp(-t * 2.5) + 260 * t, i.x += i.vx * t, i.y += i.vy * t, e.globalAlpha = 1 - a * a, e.fillStyle = i.color, e.beginPath(), e.arc(i.x, i.y, i.size * (1 - a * .6), 0, Math.PI * 2), e.fill();
				continue;
			}
			let o = Math.min(1, a / .35), s = ES((a - .35) / .65) ** 2.2, c = i.from.x + i.vx * o, l = i.from.y + i.vy * Math.sin(o * Math.PI / 2), u = c + (r.x - c) * s, d = l + (r.y - l) * s, f = i.size * (1 - s * .35);
			e.save(), e.translate(u, d), e.scale(Math.max(.2, Math.abs(Math.cos(i.age * 9 + i.vx))), 1), e.fillStyle = "#ffa24b", e.strokeStyle = "#000", e.lineWidth = 2, e.beginPath(), e.arc(0, 0, f, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = "#c2580a", e.lineWidth = 1.4, e.beginPath(), e.arc(0, 0, f * .6, 0, Math.PI * 2), e.stroke(), e.restore();
		}
		e.globalAlpha = 1;
	}
	return {
		build(e) {
			s = e;
		},
		smash(e) {
			b = 0, m = 1, h = TS, S(e ? 60 : 36, TS, e ? 460 : 340);
		},
		jolt(e) {
			m = 1, h = e ? CS : wS, S(26, h, 380);
		},
		pay(t) {
			if (!e) for (let e = 0; e < t; e++) {
				let t = Math.random() * Math.PI * 2;
				f.push({
					kind: "coin",
					x: 0,
					y: 0,
					vx: Math.cos(t) * (20 + Math.random() * 70),
					vy: Math.sin(t) * 45 - 40,
					age: -e * .022,
					life: .85 + Math.random() * .25,
					size: 8 + Math.random() * 4,
					color: "",
					from: { ...p }
				});
			}
		},
		reset() {
			b = 9, f = f.filter((e) => e.kind === "coin"), m = 0;
		},
		draw(r, i, s, f, w, T, E) {
			let { prices: ee, tick: te, price: D, trades: O, mine: k, roi: ne, goal: A, time: j } = T, re = s - T.bottom, ie = re - (T.bottom ? 24 : 70), M = ES(Math.min(i / 390, ie / 440), .66, 1.8);
			r.drawImage(x(T.ticker, i, s, ie, M, f), 0, 0, i, s);
			let ae = k ? ES(parseFloat(ne) / 100) : 0;
			if (y += (ae - y) * (1 - Math.exp(-w / 500)), v += w * (1 + y * 1.4), b += w / 1e3, E9[T.ticker]?.moves(r, i, ie, M, {
				time: e ? 9e3 : v,
				trend: _,
				heat: y,
				party: e ? 9 : b,
				level: ES(Math.log(D / 55) / Math.log(4))
			}), o > 0 && a && (o = Math.max(0, o - w / 700), r.globalAlpha = o, r.drawImage(a, 0, 0, i, s), r.globalAlpha = 1), !ee.length) return;
			let oe = w / 1e3;
			m = Math.max(0, m - oe * 1.9), g += (+!!T.rush - g) * (1 - Math.exp(-oe * 3));
			let se = !!k && ne.startsWith("+");
			if (g > .02) {
				let t = e ? .7 : .6 + .4 * Math.sin(j / 190), n = r.createRadialGradient(i / 2, re * .55, i * .2, i / 2, re * .55, Math.max(i, re) * .75);
				n.addColorStop(0, "rgba(255,60,90,0)"), n.addColorStop(1, `rgba(255,60,90,${.42 * g * t})`), r.fillStyle = n, r.fillRect(0, 0, i, s);
			}
			let ce = 1 - Math.exp(-w / 220), le = [...ee, D];
			A && Math.abs(Math.log(A.price / D)) < .22 && le.push(A.price), t += (Math.min(...le, 88) * .93 - t) * ce, n += (Math.max(...le, 114) * 1.07 - n) * ce;
			let ue = T.top + 26, N = re - 34, de = Math.max(30, Math.min(100, te * 1.1 + 5)), P = (e) => 8 + e / de * (i - 74), F = (e) => N - Math.log(e / t) / Math.log(n / t) * (N - ue);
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
			]) e < t || e > n || (r.fillStyle = "#ffffff18", r.fillRect(0, F(e), i, 1), r.fillStyle = "#ffffff80", r.fillText(String(e), i - 6, F(e) - 2));
			let I = k ? se ? CS : wS : "255,233,39", fe = `rgb(${I})`, pe = (e = 0) => {
				r.beginPath();
				for (let t = e; t < ee.length; t++) r.lineTo(P(t), F(ee[t]));
				r.lineTo(P(te), F(D));
			}, L = P(te), R = F(D);
			p = {
				x: L,
				y: R
			};
			let me = r.createLinearGradient(0, Math.min(R, F(Math.max(...ee))), 0, re);
			me.addColorStop(0, `rgba(${I},.42)`), me.addColorStop(1, `rgba(${I},0)`), pe(), r.lineTo(L, re), r.lineTo(P(0), re), r.closePath(), r.fillStyle = me, r.fill(), k && (pe(k.openedAt), r.lineTo(L, F(k.price)), r.lineTo(P(k.openedAt), F(k.price)), r.closePath(), r.fillStyle = `rgba(${I},.4)`, r.fill()), r.lineJoin = r.lineCap = "round";
			for (let [e, t, n] of [
				[
					18,
					fe,
					.18
				],
				[
					10,
					fe,
					.25
				],
				[
					5,
					fe,
					1
				],
				[
					1.6,
					"#fff",
					.8
				]
			]) pe(), r.globalAlpha = n, r.lineWidth = e, r.strokeStyle = t, r.stroke();
			r.globalAlpha = 1;
			let he = (t, n, a, o, s = !1) => {
				let c = ES(F(t), ue - 12, N + 14);
				s ? (r.globalAlpha = e ? .35 : .3 + .12 * Math.sin(j / 160), r.lineWidth = 12, r.strokeStyle = n, r.beginPath(), r.moveTo(0, c), r.lineTo(i, c), r.stroke(), r.globalAlpha = 1) : r.setLineDash([7, 7]), r.lineWidth = s ? 3 : 2, r.strokeStyle = n, r.beginPath(), r.moveTo(0, c), r.lineTo(i, c), r.stroke(), r.setLineDash([]), eC(r, a, 12, c + o * 13, s ? 17 : 13, n, "left");
			};
			if (k) {
				let e = k.side === "up";
				he(k.price, "#ffffffc0", e ? "You bought here" : "You shorted here", D >= k.price ? 1 : -1);
				let r = k.price * g5;
				!e && r < n * 1.1 && he(r, "#ff6161", "Your short ends here", -1), A && A.price > t && A.price < n && he(A.price, `rgb(${TS})`, A.text, e ? -1 : 1, !0);
			}
			for (let e of O) for (let [t, n] of [[e.openedAt, e.price], [e.closedAt, e.closedPrice]]) {
				if (t === void 0 || n === void 0) continue;
				let [a, o] = [P(t), F(n)], s = t === e.closedAt && n === e.closedPrice;
				r.fillStyle = e.side === "up" ? "#5fd0b4" : "#ff6161";
				let c = e.side === "up" ? 1 : -1;
				if (r.beginPath(), s ? r.arc(a, o, 5, 0, Math.PI * 2) : (r.moveTo(a, o + c * 7), r.lineTo(a - 7, o + c * 18), r.lineTo(a + 7, o + c * 18), r.closePath()), r.fill(), e.mine && s && e.won !== void 0 && t !== 100) {
					let t = e.won - e.amount;
					eC(r, t > 0 ? `+${t}` : String(t), ES(a, 24, i - 60), o + 17, 14, t > 0 ? `rgb(${CS})` : t < 0 ? `rgb(${wS})` : "#fff");
				}
				e.mine || te - t > 8 || t === 100 || eC(r, `${e.name} ${s ? "out" : e.side === "up" ? "bought" : "shorted"}`, ES(a, 46, i - 60), o + c * 29, 13);
			}
			let ge = k ? ES(parseFloat(ne) / 100, 0, 1) : 0;
			if (T.open && !e && ge > .1 && Math.random() < oe * (10 + ge * 40) && S(1, ge > .5 ? TS : CS, 140), m > 0 && !e) {
				let e = 1 - m;
				r.globalAlpha = m, r.strokeStyle = `rgb(${h})`;
				for (let [t, n] of [[1, 9], [.65, 4]]) r.lineWidth = n * m, r.beginPath(), r.arc(L, R, 22 + Math.sqrt(e) * 150 * t, 0, Math.PI * 2), r.stroke();
				r.globalAlpha = 1;
			}
			C(r, oe, "spark");
			let _e = ee[Math.max(0, ee.length - 5)], ve = ES(Math.log(D / _e) * 4, -1, 1);
			_ += (ve - _) * (1 - Math.exp(-oe * 7)), Math.abs(ve) > .08 && (u = ve > 0 ? "bull" : "bear"), u !== l && !d && (d = 1), d && (d = e ? 0 : Math.max(0, d - oe * 3.6)) < .5 && (l = u);
			let z = e ? .4 : j % 900 / 900, ye = 24 + ge * 5 + (e ? 0 : m * 6);
			(function(e, t, n, r, i) {
				let a = e.createRadialGradient(t, n, 0, t, n, r);
				a.addColorStop(.3, `rgba(${i},.55)`), a.addColorStop(1, `rgba(${i},0)`), e.fillStyle = a, e.fillRect(t - r, n - r, r * 2, r * 2);
			})(r, L, R, ye * 2.1, I), r.globalAlpha = (1 - z) * .8, r.strokeStyle = fe, r.lineWidth = 4, r.beginPath(), r.arc(L, R, ye + 8 + z * 24, 0, Math.PI * 2), r.stroke(), r.globalAlpha = 1, r.save(), r.translate(L, R - (e ? 0 : Math.abs(Math.sin(j / 210)) * 3)), r.rotate(e ? 0 : -_ * .4);
			let be = Math.sin(d * Math.PI);
			r.scale(Math.max(.06, Math.abs(Math.cos(d * Math.PI))) * (1 + be * .25), 1 + be * .25), c(r, l, ye), r.restore(), k && eC(r, ne, Math.min(L, i - 44), R - ye * 1.4 - 18 < ue - 26 ? R + ye + 24 : R - ye * 1.4 - 18, 27 + ge * 9, ge > .5 ? `rgb(${TS})` : fe), C(r, oe, "coin", E);
		}
	};
}
// new-games/shack-street/StatBoxes.vue?vue&type=script&setup=true&lang.ts
var nC = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, rC = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", iC = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", aC = "-mx-2 text-[11px] flat:text-[9.5px] leading-tight whitespace-nowrap font-bold text-black/60", oC = /* @__PURE__ */ to({
	__name: "StatBoxes",
	props: {
		coins: {},
		best: {},
		place: {},
		of: {},
		goals: {}
	},
	emits: ["club", "goals"],
	setup(e) {
		let t = (e) => ({ fontSize: `min(1.5rem, calc((100cqw - 6px) / ${(String(e).length * .62 + .95).toFixed(2)}))` });
		return (n, r) => (W(), G("div", nC, [
			K("div", { class: P([rC, "bg-yellowy"]) }, [aa((W(), G("span", {
				class: P(iC),
				style: ce(t(e.coins.toLocaleString("en-CA")))
			}, [q(d7, {
				name: "coin",
				class: "size-[0.83em]"
			}), J(z(e.coins.toLocaleString("en-CA")), 1)], 4)), [[H(ih), e.coins]]), K("span", { class: P(aC) }, "your coins")]),
			(W(), eu(ts(e.goals ? "button" : "div"), {
				type: e.goals && "button",
				class: P([[rC, e.goals && "active:translate-y-0.5"], "bg-white"]),
				"aria-label": e.goals && `Milestones: ${e.goals}. Best trade: ${e.best || "none yet"}`,
				onClick: r[0] ||= (t) => e.goals && n.$emit("goals")
			}, {
				default: ia(() => [aa((W(), G("span", {
					class: P(iC),
					style: ce(t(e.best))
				}, [q(d7, {
					name: "trophy",
					class: "size-[0.83em]"
				}), J(z(e.best || "–"), 1)], 4)), [[H(ih), e.best]]), K("span", { class: P(aC) }, z(e.goals ? `best · ${e.goals} goals` : "best trade"), 1)]),
				_: 1
			}, 8, [
				"type",
				"class",
				"aria-label"
			])),
			K("button", {
				type: "button",
				class: P([rC, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[1] ||= (e) => n.$emit("club")
			}, [K("span", {
				class: P(iC),
				style: ce(t(`#${e.place}`))
			}, [q(d7, {
				name: "crown",
				class: "size-[0.83em]"
			}), J(z(e.place ? `#${e.place}` : "–"), 1)], 4), K("span", { class: P(aC) }, z(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), sC = { class: "text-xs font-bold text-white/80 max-lg:[@media(max-height:600px)]:hidden" }, cC = {
	"data-price": "",
	class: "pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] tabular-nums [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill] lg:text-6xl"
}, lC = { class: "flex justify-center gap-1.5 text-sm font-black tabular-nums" }, uC = { class: "relative" }, dC = {
	key: 0,
	class: "mt-1.5",
	role: "status"
}, fC = { class: "font-bold opacity-70" }, pC = { class: "flex w-full max-w-xs items-center gap-3 rounded-2xl border-[3px] border-black bg-yellowy p-3 text-black shadow-cartoon" }, mC = { class: "flex size-13 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white" }, hC = { class: "min-w-0 leading-tight" }, gC = { class: "block text-xs font-black uppercase" }, _C = { class: "block pt-[0.15em] font-tusker-7600 text-2xl leading-[1.1] uppercase" }, vC = { class: "block text-xs font-bold" }, yC = { class: "max-h-full w-full max-w-xs overflow-hidden rounded-2xl border-[3px] border-black bg-white p-3 text-center shadow-cartoon" }, bC = { class: "mt-1 space-y-1" }, xC = { class: "truncate" }, SC = {
	key: 0,
	class: "text-sm font-bold"
}, CC = {
	key: 0,
	class: "mt-2 border-t-2 border-black/10 pt-1.5 text-left text-xs leading-tight font-bold"
}, wC = { class: "font-black" }, TC = {
	class: "mt-1 block h-2 overflow-hidden rounded-full bg-black/10",
	"aria-hidden": "true"
}, EC = {
	key: 0,
	class: "flex gap-1.5 overflow-x-auto pb-2 max-lg:absolute max-lg:inset-x-3 max-lg:bottom-full",
	"aria-label": "Who's in"
}, ew = ["disabled"], tw = { class: "block pt-[0.12em] text-2xl leading-[1.15]" }, nw = { class: "-mt-[0.2em] flex items-center justify-center gap-2 pt-[0.32em] text-6xl leading-[1.1] tabular-nums" }, rw = { class: "block text-lg leading-tight tabular-nums" }, iw = { "data-roi": "" }, aw = { class: "leading-tight font-bold" }, ow = { class: "grid h-18 shrink-0 grid-cols-2 gap-2" }, sw = [
	"aria-pressed",
	"disabled",
	"data-key",
	"onClick"
], cw = { class: "block pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] whitespace-nowrap uppercase max-[359px]:text-2xl flat:text-2xl" }, lw = { class: "block text-xs leading-tight font-bold max-[359px]:text-[0.68rem]" }, uw = {
	key: 2,
	class: "font-bold"
}, dw = "shack-street-peep", fw = /* @__PURE__ */ to({
	__name: "ShackStreetPage",
	props: {
		api: {},
		peep: {},
		shack: {},
		card: {}
	},
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Buy if you think the price goes up. Short if you think it goes down.",
			"Sell while your number is green. It costs 3%.",
			"A short ends by itself if the price climbs 50%.",
			"Rush hour is twice as wild, then the bell closes everything."
		], r = e, i = t, a = /* @__PURE__ */ V(), o = /* @__PURE__ */ V(p5[0]), s = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(100), l = /* @__PURE__ */ V("loading"), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(0), f = /* @__PURE__ */ V(!1), p = /* @__PURE__ */ V(!1), m = /* @__PURE__ */ V(0), h = /* @__PURE__ */ V(), g = /* @__PURE__ */ V(), _ = /* @__PURE__ */ V(), v = /* @__PURE__ */ V(""), y = /* @__PURE__ */ V(), b = /* @__PURE__ */ V(), x = /* @__PURE__ */ V(), S = /* @__PURE__ */ V(), C = /* @__PURE__ */ V(), w = /* @__PURE__ */ V(), T = /* @__PURE__ */ V(0), E = /* @__PURE__ */ V(0), ee = /* @__PURE__ */ V(!1), te = /* @__PURE__ */ V(0), D = /* @__PURE__ */ V(0), O = /* @__PURE__ */ V(), k = /* @__PURE__ */ V(), ne = /* @__PURE__ */ V(!1), A = /* @__PURE__ */ V(), j = /* @__PURE__ */ V(), re = bm(), ie = tC(window.matchMedia("(prefers-reduced-motion: reduce)").matches), M = n_(), ae = 0, oe = 0, se = 1e400, le = 0, ue = 0, N = 0, de = 0, F = "down", I, fe = 2, pe = 16, L, R = 1, me = [], he = 0, ge = 0, _e = 0, ve = 0, ye = 0, be = 0, xe = 0, Se = 0, B = 0, Ce = 0, we = !1, Te = !1, Ee = rd(() => a.value?.prices.at(-1) ?? 100), et = rd(() => a.value?.trades.find((e) => e.mine && e.closedAt === void 0)), tt = (e) => e.won ?? y5(e.side, e.amount, e.price, Ee.value), nt = rd(() => et.value ? tt(et.value) : 0), rt = rd(() => {
			let e = et.value;
			return e ? `${ut(Math.round((nt.value / e.amount - 1) * 100))}%` : "";
		}), it = rd(() => {
			let e = et.value;
			if (!e || nt.value <= e.amount) return 0;
			let t = nt.value / e.amount;
			return t >= 2 ? 4 : t >= 1.5 ? 3 : t >= 1.25 ? 2 : 1;
		}), at = rd(() => {
			let e = a.value?.trades.filter((e) => e.mine) ?? [];
			return {
				trades: e.length,
				profit: e.reduce((e, t) => e + tt(t) - t.amount, 0)
			};
		}), ot = rd(() => re?.records[f5.title]?.text ?? ""), st = rd(() => (re?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), ct = rd(() => Math.round((Ee.value / 100 - 1) * 100)), lt = rd(() => ({
			ticker: e7(a.value?.day ?? 0),
			name: t7(a.value?.day ?? 0)
		})), ut = (e) => e > 0 ? `+${e}` : String(e), dt = rd(() => {
			let e = a.value;
			if (!e) return [];
			let t = e.trades.filter((t) => t.closedAt === void 0 || t.closedAt > e.prices.length - 17);
			return t.some((e) => !e.mine) ? t.sort((e, t) => Number(e.closedAt !== void 0) - Number(t.closedAt !== void 0) || Number(t.mine) - Number(e.mine)) : [];
		}), ft = rd(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of a.value?.trades ?? []) {
				let n = t.mine ? "You" : t.name, r = e.get(n) ?? {
					name: n,
					mine: t.mine,
					profit: 0
				};
				r.profit += tt(t) - t.amount, e.set(n, r);
			}
			return [...e.values()].sort((e, t) => t.profit - e.profit).map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 3 || e.mine);
		}), pt = rd(() => k.value && r7.filter((e) => o7(e, k.value) >= e.need).length), mt = rd(() => {
			let e = k.value;
			if (!e) return;
			let t = (t) => o7(t, e) / t.need;
			return r7.filter((e) => t(e) < 1).map((e) => ({
				title: e.title,
				detail: e.detail,
				part: t(e)
			})).sort((e, t) => t.part - e.part)[0];
		});
		async function ht() {
			let e = (e) => [...s7(e), ...e.secret ? [a7.id] : []];
			try {
				let t = await r.api.progress?.();
				if (!t) return;
				if (k.value) {
					let n = e(k.value);
					me.push(...e(t).filter((e) => !n.includes(e) && !me.includes(e)));
				}
				k.value = t;
			} catch {}
		}
		function gt() {
			if (!me.length || A.value || g.value || D.value || et.value || ne.value || ee.value) return;
			let e = [...r7, i7].filter((e) => me.includes(e.id)), t = ++_e;
			e.length > 1 ? A.value = {
				key: t,
				over: `${e.length} milestones!`,
				title: e.at(-1).title,
				text: `Also ${e.slice(0, -1).map((e) => e.title).join(", ")}. ${e.length} free Shack Packs wait in your binder`
			} : e[0] ? A.value = {
				key: t,
				over: "Milestone!",
				title: e[0].title,
				text: e[0].id === i7.id ? "His card waits in your binder" : "A free Shack Pack waits in your binder"
			} : A.value = {
				key: t,
				over: "Secret mission!",
				title: a7.title,
				text: a7.detail
			}, me = e.length ? me.filter((e) => e === a7.id) : [], j.value?.burst(.5, .42, 220), M.win(!0), [
				523,
				659,
				784,
				1047
			].forEach((e, t) => M.tone(e, e, .2, .09, "triangle", t * .09)), i("feel", "success"), clearTimeout(he), he = window.setTimeout(() => A.value = void 0, e.length > 1 ? 3600 : 2600);
		}
		function _t(e) {
			g.value = {
				key: ++_e,
				text: e
			}, clearTimeout(ve), ve = window.setTimeout(() => g.value = void 0, 1400);
		}
		function vt(e) {
			D.value || Math.random() >= .3333333333333333 || (D.value = ++de, F = e, g.value = void 0, function(e, t) {
				for (let [n, r, i, a, o] of rS[t].voice) e.tone(r, i, a, o, "sawtooth", n / 1e3), e.tone(r * 1.5, i * 1.5, a, o * .45, "square", n / 1e3);
			}(M, e), i("feel", "success"), clearTimeout(N), N = window.setTimeout(() => D.value = 0, iS));
		}
		function yt() {
			ee.value = !1, localStorage.removeItem(`nullos.games.seen.${dw}`), te.value++;
		}
		function bt() {
			p.value = !0, clearTimeout(be), be = window.setTimeout(() => p.value = !1, 600);
		}
		function xt(e) {
			let t = e.won - e.amount;
			if (re?.refresh(), ht(), bt(), M.hush(), t > 0) {
				m.value++;
				let n = e.won / e.amount;
				_t(R < .75 ? `Diamond hands! +${t}` : m.value > 2 ? `${m.value} in a row! +${t}` : `Sold! +${t}`), ie.pay(Math.min(26, 7 + Math.round((n - 1) * 26))), j.value?.burst(.5, .4, Math.min(320, 40 + n * 60)), n >= 1.5 && nh(y.value, 14), M.win(n >= 1.4);
				for (let e = 0; e < 8; e++) M.tone(1250 + e * 60, 1500 + e * 60, .05, .05, "triangle", .6 + e * .05);
				i("feel", "success"), e.closedAt < 92 && (I = {
					at: e.closedAt,
					price: e.closedPrice,
					side: e.side,
					day: a.value.day
				});
			} else m.value = 0, e.forced ? (_t(e.side === "down" ? "Short squeezed!" : "Wiped out!"), nh(y.value, 16), M.lose(), i("feel", "error")) : (M.tone(300, 140, .35, .12), i("feel", "light"));
		}
		function St(e, t) {
			let n = a.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			se *= 1.02, r - t <= se && (se = r - t, oe = e.serverNow - (t + r) / 2, !n || Math.abs(oe - ae) > 1e3) && (ae = oe);
			let i = et.value, o = n?.day !== e.day;
			o && (c.value = n ? 100 : e.prices.at(-1), _.value = void 0, v.value = "", I = void 0, ie.reset(), n && ht()), a.value = e;
			let s = [...e.yesterday, ...e.trades], l = e.prices.length - 1;
			if (n && !o && !document.hidden) for (let t = Math.max(n.prices.length, l - 3); t <= l; t++) {
				let n = e.prices[t] / e.prices[t - 1];
				n > 1.2 || n < .8 ? Ct(t, n > 1) : t === l && M.tone(n > 1 ? 620 : 380, n > 1 ? 760 : 310, .06, et.value ? .07 : .03);
			}
			let u = et.value;
			u && u.id !== i?.id && (ue = T5.filter((e) => nt.value / u.amount >= e.at).length, R = 1, I = void 0);
			let d = i && s.find((e) => e.id === i.id && e.closedAt !== void 0);
			if (d && xt(d), I && !et.value && l >= I.at + 7) {
				let t = Math.round((e.prices[l] / I.price - 1) * 100);
				(I.side === "up" ? t <= -8 : t >= 8) && (_t(`Good call! It ${t < 0 ? "fell" : "rose"} ${Math.abs(t)}% since`), M.win()), I = void 0;
			}
		}
		function Ct(e, t) {
			_.value = {
				key: e,
				text: function(e, t, n) {
					let r = e7(e), i = E5[r][n ? "up" : "down"];
					return `${r} ${i[(e * 7 + t * 5) % i.length]}`;
				}(a.value.day, e, t),
				up: t
			}, clearTimeout(ye), ye = window.setTimeout(() => _.value = void 0, 3200);
			let n = et.value && et.value.side === "up" === t;
			nh(y.value, et.value ? 14 : 5), ie.jolt(t), t ? [
				523,
				659,
				784
			].forEach((e, t) => M.tone(e, e * 1.2, .14, .12, "square", t * .06)) : M.tone(420, 60, .5, .2, "sawtooth"), et.value && i("feel", n ? "success" : "error");
		}
		async function wt() {
			if (!(we || document.hidden)) {
				we = !0, Ce = performance.now();
				try {
					let e = performance.now();
					St(await r.api.state(), e), Te && (v.value = ""), Te = !1;
				} catch (e) {
					Te = !0, v.value = e.message;
				} finally {
					we = !1;
				}
			}
		}
		async function Tt(e) {
			if (f.value || p.value || !a.value) return;
			M.unlock(), f.value = !0, v.value = "", Te = !1, i("feel", "light");
			let t = et.value;
			try {
				let t = performance.now();
				St(await e(), t);
			} catch (e) {
				await wt(), et.value?.id === t?.id && (v.value = e.message);
			} finally {
				f.value = !1, re?.refresh();
			}
		}
		async function Et(e) {
			if (v.value = re?.refuse(o.value) ?? "", v.value) return i("feel", "error");
			await Tt(() => r.api.open(e, o.value, s.value || void 0)), et.value && (bt(), e === "up" ? M.tone(300, 900, .18, .14) : M.tone(700, 240, .18, .14), vt(e));
		}
		function en() {
			let e = et.value;
			e && l.value === "open" && Tt(() => r.api.close(e.id));
		}
		function tn(e, t) {
			gt();
			let n = a.value;
			if (!n) return;
			ae += (oe - ae) * (1 - Math.exp(-t / 400));
			let r = e + ae, o = r >= n.openAt && r < n.closeAt;
			if (l.value === "open" && !o) {
				for (let e of [
					0,
					.22,
					.44
				]) M.tone(1300, 1250, .5, .12, "triangle", e);
				M.hush(), bt();
			}
			l.value = o ? "open" : "closed", le = Math.min(100, Math.max(n.prices.length - 1, (r - n.openAt) / 500)), c.value += (Ee.value - c.value) * (1 - Math.exp(-t / 110));
			let s = Math.max(0, Math.ceil(((o ? n.closeAt : n.nextAt) - r) / 1e3));
			o && s !== d.value && s <= 5 && M.tone(660, 660, .09, .12), d.value = s;
			let m = o && le > 70;
			if (m && !u.value && (_t("Rush hour!"), [
				440,
				554,
				659,
				880
			].forEach((e, t) => M.tone(e, e, .14, .12, "square", t * .08))), u.value = m, o && h.value && !f.value && !p.value) {
				let e = h.value;
				h.value = void 0, et.value || Et(e);
			}
			if (!o) return;
			let g = et.value;
			if (!g) return;
			let _ = v5(g.side, g.price, c.value), v = _ * (1 - h5);
			R = Math.min(R, _), M.hum(150 * Math.min(4, Math.max(.5, _)), .035);
			let b = T5[ue];
			if (b && v >= b.at) {
				let e = 440 * 1.122 ** ue++;
				[
					1,
					1.26,
					1.5,
					2
				].forEach((t, n) => M.tone(e * t, e * t, .32, .08, "triangle", n * .045)), ie.smash(ue > 1), nh(y.value, 6), D.value || _t(b.shout), i("feel", "success");
			}
			let x = g.side === "down" ? c.value / g.price > 1.3 : _ < .4;
			(u.value || _ > 1.4 || x) && e > ge && (ge = e + (x ? 420 : 750), M.heartbeat(), i("feel", "light"));
		}
		function nn(e) {
			xe = requestAnimationFrame(nn);
			let t = Math.min(100, Math.max(0, e - B));
			B = e, tn(e, t);
			let n = O.value, r = n?.getContext("2d");
			if (!n || !r) return;
			t > 0 && t < 100 && (pe += (t - pe) * .05), pe > 24 && fe > 1.4 && (fe = Math.max(1.4, fe - .3), pe = 16);
			let i = Math.min(fe, window.devicePixelRatio || 1), o = Math.round(n.clientWidth * i), s = Math.round(n.clientHeight * i);
			(n.width !== o || n.height !== s) && (n.width = o, n.height = s), r.setTransform(i, 0, 0, i, 0, 0);
			let d = w5(), f = d ? 14 : (x.value?.offsetHeight ?? 0) - (S.value?.offsetHeight ?? 0) + 2;
			T.value = d || et.value ? f : x.value?.offsetHeight ?? 0, E.value = d ? 0 : (b.value?.offsetHeight ?? 0) - (C.value?.offsetTop ?? 0);
			let p = et.value, m = p && T5[ue], h = m && function(e, t, n) {
				let r = n / (1 - h5), i = t * (e === "up" ? r : 2 - r);
				return i > 0 ? i : void 0;
			}(p.side, p.price, m.at);
			ie.draw(r, n.clientWidth, n.clientHeight, i, t, {
				ticker: lt.value.ticker,
				prices: a.value?.prices ?? [],
				tick: le,
				price: c.value,
				trades: a.value?.trades ?? [],
				mine: p,
				roi: rt.value,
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
		function rn() {
			let e = a.value, t = e && performance.now() + ae >= e.nextAt;
			performance.now() - Ce >= (t ? 200 : l.value === "closed" ? 1e3 : 350) && wt();
		}
		function an() {
			document.hidden ? (M.hush(), h.value = void 0) : wt();
		}
		function on() {
			L?.(), L = S5(E9[lt.value.ticker].sky[0]);
		}
		return da(() => lt.value.ticker, on), _o(() => {
			if (on(), r.shack) {
				let e = new Image();
				e.onload = () => ie.build(e), e.src = r.shack;
			}
			r.peep && (new Image().src = r.peep), wt(), ht(), xe = requestAnimationFrame(nn), Se = window.setInterval(rn, 60), document.addEventListener("visibilitychange", an);
		}), bo(() => {
			L?.(), cancelAnimationFrame(xe), clearInterval(Se);
			for (let e of [
				ve,
				ye,
				be,
				N,
				he
			]) clearTimeout(e);
			document.removeEventListener("visibilitychange", an), M.close();
		}), (t, r) => (W(), G("div", {
			ref_key: "root",
			ref: b,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#12082f] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			K("div", {
				ref_key: "bar",
				ref: x,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(W(), eu(e_, {
				key: te.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: H(M),
				game: {
					...H(f5),
					id: dw
				},
				"how-to": n,
				quiet: !!et.value
			}, {
				default: ia(() => [as(t.$slots, "header", {}, () => [r[7] ||= K("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Shack Street", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), K("div", {
				ref_key: "boxes",
				ref: S,
				class: P(["transition-opacity duration-300", et.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [H(re)?.data ? (W(), eu(oC, {
				key: 0,
				coins: H(re).coins,
				best: ot.value,
				place: st.value,
				of: H(re).data.week.length,
				goals: k.value && `${pt.value}/${H(r7).length}`,
				onClub: r[0] ||= (e) => ee.value = !0,
				onGoals: r[1] ||= (e) => ne.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of",
				"goals"
			])) : Y("", !0)], 2)], 512),
			ee.value && H(re) ? (W(), eu(og, {
				key: 0,
				club: H(re),
				onClose: r[2] ||= (e) => ee.value = !1,
				onHowTo: yt
			}, null, 8, ["club"])) : Y("", !0),
			ne.value && k.value ? (W(), eu(n9, {
				key: 1,
				progress: k.value,
				card: e.card,
				onClose: r[3] ||= (e) => ne.value = !1
			}, null, 8, ["progress", "card"])) : Y("", !0),
			q(rg, { keys: "↑ to buy, ↓ to short, Space to close" }),
			K("div", {
				ref_key: "box",
				ref: y,
				class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black"
			}, [
				K("canvas", {
					ref_key: "canvas",
					ref: O,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Price chart, with a bull on the tip of the line while it climbs, and a bear while it falls"
				}, null, 512),
				a.value ? (W(), G("div", {
					key: 0,
					ref_key: "label",
					ref: w,
					class: "pointer-events-none absolute inset-x-0 text-center text-white transition-[top] duration-300",
					style: ce({ top: `${T.value}px` })
				}, [
					K("p", sC, z(lt.value.name), 1),
					K("p", cC, z(lt.value.ticker) + " " + z(c.value.toFixed(1)), 1),
					K("p", lC, [K("span", {
						class: P(["min-w-14 rounded-full px-2 text-black", ct.value > 0 ? "bg-greeny" : ct.value < 0 ? "bg-reddy" : "bg-white"]),
						"aria-label": "Change today"
					}, z(ut(ct.value)) + "%", 3), l.value === "open" ? aa((W(), G("span", {
						key: 0,
						class: P(["relative overflow-hidden rounded-full px-2.5", u.value ? "bg-reddy text-black" : "bg-white/20"])
					}, [K("span", {
						class: "absolute inset-0 origin-left bg-white/25",
						style: ce({
							transform: `scaleX(${d.value * 1e3 / H(m5)})`,
							transition: "transform 1s linear"
						})
					}, null, 4), K("span", uC, z(u.value ? `Rush hour! ${d.value}` : `Closes in ${d.value}`), 1)], 2)), [[H(ih), u.value ? d.value : 0]]) : Y("", !0)]),
					at.value.trades ? (W(), G("p", dC, [aa((W(), G("span", {
						"data-run": "",
						class: P(["inline-block rounded-full border-[3px] border-black px-3 text-base leading-[1.45] font-black text-black tabular-nums", at.value.profit > 0 ? "bg-greeny" : at.value.profit < 0 ? "bg-reddy" : "bg-white"])
					}, [J("Your run " + z(ut(at.value.profit)), 1), K("span", fC, " · " + z(at.value.trades) + " " + z(at.value.trades === 1 ? "trade" : "trades"), 1)], 2)), [[H(ih), at.value.trades]])])) : Y("", !0),
					_.value && l.value === "open" ? aa((W(), G("p", {
						key: _.value.key,
						class: P(["mx-auto mt-1.5 w-fit max-w-[94%] rounded-xl px-3 py-1 text-sm leading-tight font-black text-black", _.value.up ? "bg-greeny" : "bg-reddy"]),
						"aria-live": "polite"
					}, [J(z(_.value.text) + "! ", 1)], 2)), [[H(ih), _.value.key]]) : Y("", !0)
				], 4)) : Y("", !0),
				g.value ? (W(), G("p", {
					key: g.value.key,
					class: "pointer-events-none absolute inset-x-2 top-[47%] z-20 text-center",
					"aria-live": "polite"
				}, [aa((W(), G("span", { class: P(["inline-block pt-[0.25em] font-tusker-7600 leading-[1.1] text-yellowy uppercase [-webkit-text-stroke:9px_#000] [paint-order:stroke_fill]", g.value.text.length > 16 ? "text-3xl" : "text-5xl"]) }, [J(z(g.value.text), 1)], 2)), [[H(ih), g.value.key]])])) : Y("", !0),
				K("div", {
					class: "pointer-events-none absolute inset-x-0 z-10 overflow-hidden",
					style: ce({
						top: `${T.value + 40}px`,
						bottom: `${Math.max(0, E.value - 16)}px`
					})
				}, [D.value ? (W(), eu(pS, {
					key: D.value,
					side: H(F),
					photo: e.peep
				}, null, 8, ["side", "photo"])) : Y("", !0)], 4),
				A.value ? (W(), G("div", {
					key: A.value.key,
					class: "pointer-events-none absolute inset-x-3 top-[36%] z-30 flex justify-center",
					role: "status"
				}, [aa((W(), G("div", pC, [K("span", mC, [q(d7, {
					name: "trophy",
					class: "size-7"
				})]), K("span", hC, [
					K("b", gC, z(A.value.over), 1),
					K("span", _C, z(A.value.title), 1),
					K("span", vC, z(A.value.text), 1)
				])])), [[H(ih), A.value.key]])])) : Y("", !0),
				q(ah, {
					ref_key: "confetti",
					ref: j
				}, null, 512),
				l.value === "closed" && a.value && !D.value && !A.value ? (W(), G("div", {
					key: 3,
					class: "absolute inset-x-3 flex items-center justify-center",
					style: ce({
						top: `${T.value + (w.value?.offsetHeight ?? 70) + 4}px`,
						bottom: `${E.value + 8}px`
					})
				}, [K("div", yC, [
					r[8] ||= K("h2", { class: "pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase" }, "Closing bell!", -1),
					K("ol", bC, [(W(!0), G(U, null, is(ft.value, (e) => (W(), G("li", {
						key: e.name,
						class: P(["flex justify-between rounded-lg px-2.5 py-0.5 text-sm font-black", e.mine ? "bg-yellowy" : "bg-black/5"])
					}, [K("span", xC, z(e.place) + ". " + z(e.name), 1), K("span", { class: P(["tabular-nums", e.profit > 0 ? "text-emerald-700" : "text-red-700"]) }, z(ut(e.profit)), 3)], 2))), 128)), ft.value.length ? Y("", !0) : (W(), G("li", SC, "Nobody traded today."))]),
					mt.value ? (W(), G("p", CC, [
						K("b", wC, "Next: " + z(mt.value.title) + ".", 1),
						J(" " + z(mt.value.detail) + " ", 1),
						K("span", TC, [K("span", {
							class: "block h-full origin-left rounded-full bg-greeny",
							style: ce({ transform: `scaleX(${mt.value.part})` })
						}, null, 4)])
					])) : Y("", !0)
				])], 4)) : Y("", !0)
			], 512),
			K("div", {
				ref_key: "panel",
				ref: C,
				class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4"
			}, [
				q(sh, { text: v.value }, null, 8, ["text"]),
				dt.value.length ? (W(), G("ul", EC, [(W(!0), G(U, null, is(dt.value, (e) => (W(), G("li", {
					key: e.id,
					class: P(["shrink-0 rounded-xl px-2 py-0.5 text-center text-xs leading-tight font-bold tabular-nums", [tt(e) > e.amount ? "bg-greeny" : "bg-reddy", e.closedAt !== void 0 && "opacity-50"]])
				}, [
					J(z(e.mine ? "You" : e.name), 1),
					r[9] ||= K("br", null, null, -1),
					J(" " + z(e.side === "up" ? "▲" : "▼") + " " + z(ut(tt(e) - e.amount)), 1)
				], 2))), 128))])) : Y("", !0),
				K("div", { class: P(["mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:p-2.5 lg:h-52 flat:h-48", et.value && l.value === "open" ? "max-lg:border-transparent" : "max-lg:border-black max-lg:bg-white max-lg:shadow-cartoon"]) }, [et.value && l.value === "open" ? (W(), G("button", {
					key: 0,
					type: "button",
					class: P(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5", [
						"bg-reddy",
						"bg-greeny",
						"bg-yellowy",
						"bg-orangey",
						"bg-pinky"
					][it.value]]),
					disabled: f.value || p.value,
					"data-key": "Space",
					onPointerdown: sm(en, ["prevent"]),
					onClick: en
				}, [
					K("span", tw, z(f.value ? "Selling…" : et.value.side === "up" ? "Sell for" : "Close short for"), 1),
					aa((W(), G("span", nw, [q(d7, {
						name: "coin",
						class: "size-11"
					}), J(z(nt.value), 1)])), [[H(ih), it.value]]),
					K("span", rw, [K("span", iw, z(rt.value), 1), J(" on " + z(et.value.amount) + z(et.value.target ? ` · Auto +${et.value.target}%` : ""), 1)])
				], 42, ew)) : a.value ? (W(), G(U, { key: 1 }, [
					K("p", aw, z(l.value === "closed" ? `Opens in ${d.value}. Get in early?` : "Will it go up or down?"), 1),
					q(eh, {
						modelValue: o.value,
						"onUpdate:modelValue": r[4] ||= (e) => o.value = e,
						auto: s.value,
						"onUpdate:auto": [r[5] ||= (e) => s.value = e, r[6] ||= (e) => i("feel", "light")],
						bets: H(p5),
						disabled: f.value,
						autos: H(_5),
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
					K("div", ow, [(W(), G(U, null, is([{
						side: "up",
						name: "Buy",
						hint: "Wins if it goes up",
						color: "bg-greeny"
					}, {
						side: "down",
						name: "Short",
						hint: "Wins if it goes down",
						color: "bg-reddy"
					}], (e) => K("button", {
						key: e.side,
						type: "button",
						class: P(["rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", [e.color, h.value && h.value !== e.side && "opacity-40"]]),
						"aria-pressed": h.value === e.side,
						disabled: l.value === "open" && (f.value || p.value),
						"data-key": e.side === "up" ? "ArrowUp" : "ArrowDown",
						onClick: (t) => l.value === "open" ? Et(e.side) : function(e) {
							if (M.unlock(), v.value = h.value === e ? "" : re?.refuse(o.value) ?? "", v.value) return i("feel", "error");
							h.value = h.value === e ? void 0 : e, M.tone(330, h.value ? 620 : 220, .1), i("feel", "light");
						}(e.side)
					}, [K("span", cw, z(e.name) + " " + z(e.side === "up" ? "▲" : "▼"), 1), K("span", lw, z(h.value === e.side ? `In for ${o.value}! Tap to cancel` : e.hint), 1)], 10, sw)), 64))])
				], 64)) : v.value ? Y("", !0) : (W(), G("p", uw, "Loading…"))], 2)
			], 512)
		], 512));
	}
});
// new-games/split-the-g/backdrop.ts
function pw(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var mw = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), hw = () => mw.matches, gw = {
	id: "split-the-g",
	title: "Split the G",
	route: "/split-the-g"
}, _w = 88.7, vw = 1e3, yw = 84, bw = 7e3, xw = 180, Sw = 500, Cw = (e, t, n) => {
	let r = Math.max(0, Math.min(1, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, ww = [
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
], Tw = 577, Ew = 75, eT = 15 / Ew, tT = (e) => Math.max(.03, Math.tan(e * Math.PI / 180)), nT = ww.map(function({ name: e, base: t, cone: n = 0, belly: r = [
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
	let o = (e) => t + n * e + r[0] * Cw(r[1], r[2], e) + i[0] * Cw(i[1], i[2], e) + a[0] * Math.exp(-(((e - a[1]) / a[2]) ** 2)), s = Array.from({ length: Ew }, (e, t) => (t + .5) / Ew), c = Math.sqrt(Tw / s.reduce((e, t) => e + Math.PI * o(t) ** 2 * eT, 0)), l = (e) => c * o(Math.max(0, Math.min(1, e / 15))), u = s.map((e) => c * o(e)), d = u.reduce((e, t) => [...e, e.at(-1) + Math.PI * t * t * eT], [0]), f = l(15);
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
			let t = Math.max(0, Math.min(Ew, e / 100 * Ew)), n = Math.min(74, Math.floor(t));
			return d[n] + (d[n + 1] - d[n]) * (t - n);
		},
		levelOf(e) {
			let t = 0;
			for (; t < 74 && d[t + 1] < e;) t++;
			return 100 * (t + (e - d[t]) / (d[t + 1] - d[t])) / Ew;
		},
		surfaceOf(e, t, n = 7.5) {
			let r = tT(t), i = n;
			for (let t = 0; t < 12; t++) {
				let t = 0, n = 0;
				for (let e = 0; e < Ew; e++) {
					let a = u[e], o = ((e + .5) * eT - i) / r;
					if (o >= a) continue;
					if (o <= -a) {
						t += Math.PI * a * a * eT;
						continue;
					}
					let s = Math.sqrt(a * a - o * o);
					t += (a * a * Math.acos(o / a) - o * s) * eT, n += 2 * s / r * eT;
				}
				let a = Math.max(-2, Math.min(2, (e - t) / Math.max(4, n)));
				if (i += a, Math.abs(a) < 1e-4) break;
			}
			return i;
		},
		headOf: (e, t) => 10 * (e + f * tT(t) - 15) * Math.cos(t * Math.PI / 180)
	};
}), rT = (e = 0) => nT[(e % nT.length + nT.length) % nT.length];
function iT(e, t = 0) {
	let n = e >>> 0, r = () => {
		n = n + 0x6d2b79f5 >>> 0;
		let e = n;
		return e = Math.imul(e ^ e >>> 15, e | 1), (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 2 ** 32;
	};
	return {
		shape: rT(t),
		grip: .82 + r() * .4,
		thirst: .85 + r() * .35,
		rhythm: 6.3 + r() * 2.1,
		phase: r() * Math.PI * 2,
		sway: .3 + r() * .5,
		swayRhythm: 2 + r() * 2
	};
}
var aT = (e) => ({
	ticks: 0,
	beer: e.volumeOf(_w),
	level: _w,
	middle: _w / 100 * 15,
	foam: 15 * (1 - _w / 100),
	angle: 0,
	flow: 0,
	drank: 0,
	shirt: 0,
	breath: 0,
	dry: 0,
	over: !1
}), oT = (e, t) => Math.min(yw, t / vw * 80 * e.grip);
function sT(e, t, n) {
	if (t.over) return;
	let { shape: r } = e, i = .02, a = ++t.ticks * i;
	t.letGo === void 0 ? n === 0 && t.drank > 0 && (t.letGo = 0) : t.letGo += 20, t.letGo === void 0 ? t.angle += (oT(e, n) - t.angle) * (1 - Math.exp(-.125)) : t.letGo > xw && (t.angle *= Math.exp(-.02 / .3));
	let o = t.drank > 0 ? e.sway * Math.sin(e.swayRhythm * a + e.phase) : 0, s = Math.max(0, t.angle + o);
	t.middle = r.surfaceOf(t.beer, s, t.middle);
	let c = r.headOf(t.middle, s), l = c > 0 ? 1.8 * c ** 1.5 * e.thirst * (.75 + .25 * Math.sin(e.rhythm * a)) : 0;
	t.flow = Math.min(t.beer / i, l), t.beer -= t.flow * i, t.drank += t.flow * i, t.level = r.levelOf(t.beer), t.foam = Math.max(.5, t.foam - t.flow * i * .003), t.shirt += Math.max(0, t.flow - 60) * i, t.drank > 0 && (t.breath += 20, t.dry = t.flow > 0 ? 0 : t.dry + 20, t.breath >= 7e3 || t.dry >= Sw) && (t.letGo ??= 0), t.over = t.letGo !== void 0 && t.letGo > xw && t.flow === 0;
}
var cT = (e, t) => t ? e.breath >= 7e3 ? "breath" : "dry" : "you", lT = 360, uT = 470, dT = 310, fT = 100 / 15, pT = 9, mT = "#f3b98a", hT = "#fff1cf", gT = "#21100a", _T = (e, t, n) => e + (t - e) * n, vT = (e) => {
	let t = Math.sin(e * 127.1) * 43758.5453;
	return t - Math.floor(t);
}, yT = (() => {
	let e = 100 / 330, t = [[19, 23]], n = (e, n, r, i) => {
		for (let a = 0; a <= 10; a++) {
			let o = a / 10, s = 1 - o;
			t.push([0, 1].map((t) => s ** 3 * e[t] + 3 * s * s * o * n[t] + 3 * s * o * o * r[t] + o ** 3 * i[t]));
		}
	};
	return n([19, 27], [19, 52], [-19, 52], [-19, 27]), n([-19, -27], [-19, -52], [19, -52], [19, -27]), t.push([19, -7.5], [-1, -7.5]), t.map(([t, n]) => [t * e, n * e]);
})();
function bT(e) {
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
function xT(e, t) {
	e.beginPath();
	for (let [n, r] of t) e.lineTo(n, r);
	e.closePath();
}
function ST(e, t, n, r, i, a) {
	let o = e.createLinearGradient(0, 0, 0, n);
	o.addColorStop(0, "#3a1430"), o.addColorStop(.55, "#7a3022"), o.addColorStop(1, "#3b1a12"), e.fillStyle = o, e.fillRect(0, 0, t, n);
	let s = n * .42 + i * 90 * r, c = Math.ceil(t / r / 62) + 2;
	for (let [n, i] of [-120, -40].entries()) {
		e.fillStyle = "#00000038", e.fillRect(0, s + i * r, t, 9 * r);
		for (let t = 0; t < c * 2; t++) {
			let a = vT(t + n * 50), o = (t * 31 + a * 8) * r, c = (30 + a * 22) * r;
			e.fillStyle = [
				"#5fd0b430",
				"#ffc23338",
				"#ff616130",
				"#70acfe30"
			][Math.floor(a * 4)], e.beginPath(), e.roundRect(o, s + i * r - c, 17 * r, c, 5 * r), e.roundRect(o + 5 * r, s + i * r - c - 13 * r, 7 * r, 16 * r, 2 * r), e.fill();
		}
	}
	for (let t = 0; t < c * 3; t++) {
		let n = vT(t + 200), i = t * 27 * r + n * 20 * r, o = s + (-200 + vT(t + 300) * 190) * r, c = (9 + n * 17) * r;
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
function CT(e, t) {
	let n = (e) => t.shape.radiusAt(e / fT) * fT, r = t.shape.lip * fT, { width: i, height: a, level: o, middle: s, raise: c, time: l } = t, u = Math.min(i / lT, a / uT), d = t.angle * Math.PI / 180, [f, p, m] = [
		Math.cos(d),
		Math.sin(d),
		Math.tan(d)
	], h = t.calm ? 0 : t.dizzy ** 2, g = _T(.4, .42 - .12 * Math.min(1, t.angle / 60), c), [_, v] = [Math.cos(g), Math.sin(g)], y = _T(-12, -44, c) + (t.calm ? 0 : Math.sin(l / 900) * _T(1.2, .3, c)), b = _T(112, 30, c), x = (e, t) => Math.max(6, t * _ - e * v), S = (e, t, o = 0) => {
		let s = n(t) + o, c = s * Math.cos(e) - r, l = y + (t - 100) * f - c * p, d = b - (t - 100) * p - c * f, m = dT * u / x(l, d);
		return [i / 2 + s * Math.sin(e) * m, a / 2 - (l * _ + d * v) * m];
	}, C = (e, t) => {
		let i = n(t) * Math.cos(e) - r;
		return dT * u / x(y + (t - 100) * f - i * p, b - (t - 100) * p - i * f);
	}, w = Array.from({ length: 48 }, (e, t) => t / 48 * Math.PI * 2), T = (e, t) => {
		let r = t;
		for (let i = 0; i < 5; i++) r = Math.max(0, Math.min(100, t + n(r) * Math.cos(e) * m));
		return r;
	}, E = (e, t = 0) => w.map((n) => S(n, e(n), t)), ee = E(() => 100), te = E(() => 0), D = Math.min(pT, o * .6) * _T(1, .3, c);
	e.save(), h && (e.translate(i / 2, a / 2), e.rotate(Math.sin(l / 420) * .035 * h), e.scale(1 + .06 * h, 1 + .06 * h), e.translate(-i / 2, -a / 2)), ST(e, i, a, u, _T(0, -.2, c) + c * Math.min(1, t.angle / 60), l), e.lineJoin = e.lineCap = "round";
	let O = (t, n, r) => {
		for (let [i, a] of [[n + 8 * u, "#000"], [n, r]]) {
			e.strokeStyle = a, e.lineWidth = i, e.beginPath();
			for (let [n, r] of t) e.lineTo(n, r);
			e.stroke();
		}
	}, k = S(Math.PI / 2, 36, 6);
	O([[i / 2 + 215 * u, a + 60 * u], [k[0] + 14 * u, k[1] + 12 * u]], C(Math.PI / 2, 36) * 24, mT);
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
	].map((t) => S(t, e, 4)), C(2.4, e) * 8.5, mT);
	let ne = bT([...ee, ...te]);
	xT(e, ne), e.fillStyle = "#dcebff66", e.fill();
	let A = (t) => {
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
			for (let n = 1; n < yT.length; n++) {
				let [a, o] = [yT[n - 1], yT[n]], s = Math.hypot(o[0] - a[0], o[1] - a[1]) || 1, [c, l] = [(o[0] - a[0]) / s, (o[1] - a[1]) / s], u = n === 1 ? i : .5, d = n === yT.length - 1 ? i : n === yT.length - 2 ? t / 2 : .5, f = t / 2;
				xT(e, [
					r([a[0] - c * u - l * f, a[1] - l * u + c * f]),
					r([o[0] + c * d - l * f, o[1] + l * d + c * f]),
					r([o[0] + c * d + l * f, o[1] + l * d - c * f]),
					r([a[0] - c * u + l * f, a[1] - l * u - c * f])
				]), e.fill(), e.stroke();
			}
		}
	}, j = b * f + y * p > 0;
	j || A(-1), e.fillStyle = hT;
	for (let t = 0; t < 46; t++) {
		let n = Math.PI + (vT(t) - .5) * 2.6, r = 98 - vT(t + 70) * 66, i = r - T(n, s + D);
		if (i < 0) continue;
		let a = (1.6 + vT(t + 140) * 3.4) * Math.max(.45, 1 - i / 130), [o, l] = S(n, r - Math.min(5, i * .12)), u = C(n, r);
		e.globalAlpha = .88, e.beginPath(), e.ellipse(o, l, a * u, a * u * _T(1, .7, c), 0, 0, Math.PI * 2), e.fill();
	}
	e.globalAlpha = 1;
	let re = E((e) => T(e, s + D));
	if (o > 0) {
		xT(e, bT([...E((e) => T(e, s)), ...te])), e.fillStyle = gT, e.fill(), xT(e, bT([...E((e) => T(e, s)), ...re])), e.fillStyle = hT, e.fill(), xT(e, re), e.fillStyle = "#ffe9b8", e.fill(), e.save(), e.clip();
		let n = C(Math.PI / 2, o);
		for (let t = 0; t < 30; t++) {
			let r = vT(t + 400) * Math.PI * 2, i = Math.sqrt(vT(t + 500)), [a, o] = [S(r, T(r, s + D)), S(r + Math.PI, T(r + Math.PI, s + D))], c = .5 - i / 2;
			e.fillStyle = t % 3 ? "#fff8e4" : "#e9c98f", e.beginPath(), e.ellipse(_T(a[0], o[0], c), _T(a[1], o[1], c), (1 + vT(t) * 2) * n, (.4 + vT(t) * .8) * n, 0, 0, Math.PI * 2), e.fill();
		}
		if (t.flow > 0) {
			let n = S(0, 100);
			e.fillStyle = gT, e.beginPath(), e.ellipse(n[0], n[1], (26 + 40 * t.flow + Math.sin(l / 60) * 3) * u, (16 + 62 * t.flow) * u, 0, 0, Math.PI * 2), e.fill();
		}
		e.restore();
	}
	if (j) {
		A(1), O([
			1.5,
			1.15,
			.8,
			.5
		].map((e) => S(e, 40 + (1.5 - e) * 8, 4)), C(.6, 45) * 9.5, mT), e.strokeStyle = "#ffffff70", e.lineWidth = 5 * u, e.beginPath();
		for (let t of [
			90,
			70,
			50
		]) e.lineTo(...S(-.95, t));
		e.stroke();
	}
	e.strokeStyle = "#000", e.lineWidth = 4 * u, xT(e, ne), e.stroke();
	for (let [t, n] of [[_T(8, 13, c), "#000"], [_T(3, 6, c), "#eef6ff"]]) e.strokeStyle = n, e.lineWidth = t * u, xT(e, ee), e.stroke();
	if (t.spill > 0) for (let n of [-1, 1]) {
		let r = S(n * .55, 100), i = (7 + 16 * t.spill) * u;
		e.fillStyle = gT, e.beginPath(), e.moveTo(r[0] - i / 2, r[1]), e.quadraticCurveTo(r[0] + n * 14 * u, (r[1] + a) / 2 + Math.sin(l / 50) * 4, r[0] + n * 20 * u - i, a + 20), e.lineTo(r[0] + n * 20 * u + i, a + 20), e.quadraticCurveTo(r[0] + n * 22 * u, (r[1] + a) / 2, r[0] + i / 2, r[1]), e.fill();
	}
	e.restore();
	let ie = .25 * c + .65 * t.dizzy ** 2, M = e.createRadialGradient(i / 2, a / 2, Math.min(i, a) * _T(.5, .22, t.dizzy), i / 2, a / 2, Math.hypot(i, a) * .56);
	M.addColorStop(0, "#0000"), M.addColorStop(1, `rgba(0,0,0,${ie})`), e.fillStyle = M, e.fillRect(0, 0, i, a);
}
var wT = 440, TT = 180, ET = (e) => wT - e / 100 * 330, eE = ET(62);
function tE(e, t) {
	let n = Array.from({ length: 41 }, (e, n) => [t.radiusAt(n / 40 * 15) * 330 / 15, ET(n * 2.5)]);
	e.beginPath();
	for (let [t, r] of n) e.lineTo(TT - t, r);
	for (let [t, r] of n.reverse()) e.lineTo(TT + t, r);
	e.closePath();
}
function nE(e, t, n, r = 0) {
	let [i, a] = [r + 22, 432], o = (e) => eE + (ET(e.level) - eE) * n, s = (e) => Math.max(i, Math.min(a, e)), c = [...t].sort((e, t) => t.level - e.level);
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
function rE(e, t) {
	let { level: n, stir: r, reveal: i, time: a } = t, o = ET(n), s = Math.min(30, n * .6), c = (e) => o + Math.sin(e / 13 + a / 70) * 2.6 * r + Math.sin(e / 29 - a / 110) * 2 * r, l = () => {
		e.beginPath();
		for (let t = 60; t <= 300; t += 6) e.lineTo(t, c(t));
	};
	if (e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.fillStyle = "#c98a4b", e.fillRect(-3600, wT, 7560, 470), e.lineWidth = 5, e.beginPath(), e.moveTo(-3600, wT), e.lineTo(3960, wT), e.stroke(), tE(e, t.shape), e.fillStyle = "#ffffffb0", e.fill(), e.save(), e.clip(), n > 0) {
		e.fillStyle = "#fff1cf", e.fillRect(0, o - s, 360, s + 6), e.fillStyle = "#21100a", l(), e.lineTo(300, wT), e.lineTo(60, wT), e.fill(), e.fillStyle = "#b98a5a";
		for (let t = 0; t < 26; t++) {
			let n = wT - (t * 47 + a * (.02 + t % 5 * .006)) % 330;
			n < o + 5 || (e.beginPath(), e.arc(95 + t * 61 % 170, n, 1 + t % 3 * .6, 0, Math.PI * 2), e.fill());
		}
	}
	e.restore();
	let u = eE, d = u + 7.5;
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
	e.restore(), n > 0 && (e.save(), tE(e, t.shape), e.clip(), e.strokeStyle = "#fff1cf", e.lineWidth = 3, l(), e.stroke(), e.restore()), e.strokeStyle = "#ffffffa0", e.lineWidth = 7, e.beginPath(), e.moveTo(98, 138), e.quadraticCurveTo(96, 220, 114, 285), e.stroke(), e.strokeStyle = "#000", e.lineWidth = 5, tE(e, t.shape), e.stroke(), i && iE(e);
}
function iE(e) {
	e.strokeStyle = "#ff6161", e.lineWidth = 2, e.setLineDash([7, 6]), e.beginPath(), e.moveTo(55, eE), e.lineTo(305, eE), e.stroke(), e.setLineDash([]);
}
// new-games/split-the-g/session.ts
var aE = 155, oE = {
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
}, sE = [..."BGGDGGBGBdcBcAAEAAcAcedcBGGDGGBGBdcBcBcAdcBGGG..gdggdggdgbagfdffdffdfagfeggdggcggBggcBcAdcBGGG.."];
function cE(e) {
	let t = 0, n = 0, r = 0, i = 0;
	return {
		cheer(t) {
			r = Math.max(r, t);
			for (let n = 0; n < 3 + t * 5; n++) e.tone(1900 + Math.random() * 900, 1700, .12, .03, "sine", Math.random() * .7);
		},
		play(a, o) {
			for (r *= Math.exp(-Math.min(200, a - i) / 900), i = a, e.crowd(.03 * o + r * .3), t < a - 60 && (t = a + 80); t < a + 180;) {
				let r = sE[n % sE.length], i = n % 3 == 0, s = Math.max(0, (t - a) / 1e3);
				r !== "." && e.tone(oE[r], oE[r] * .998, i ? .2 : .14, (i ? .034 : .022) * o, "triangle", s), i && e.tone(n % 6 ? 105 : 84, 58, .1, .05 * o, "sine", s), n++, t += aE;
			}
		}
	};
}
// new-games/split-the-g/StatIcon.vue?vue&type=script&setup=true&lang.ts
var lE = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, uE = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, dE = ["d"], fE = /* @__PURE__ */ to({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			play: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
			again: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5"
		};
		return (n, r) => e.name === "coin" ? (W(), G("svg", lE, [...r[0] ||= [
			K("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			K("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			K("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (W(), G("svg", uE, [K("path", { d: t[e.name] }, null, 8, dE)]));
	}
}), pE = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, mE = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", hE = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", gE = "-mx-2 text-[11px] leading-tight whitespace-nowrap font-bold text-black/60", _E = /* @__PURE__ */ to({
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
		return (n, r) => (W(), G("div", pE, [
			K("div", { class: P([mE, "bg-yellowy"]) }, [aa((W(), G("span", {
				class: P(hE),
				style: ce(t(e.pot.toLocaleString("en-CA")))
			}, [q(fE, {
				name: "coin",
				class: "size-[0.83em]"
			}), J(z(e.pot.toLocaleString("en-CA")), 1)], 4)), [[H(ih), e.pot]]), K("span", { class: P(gE) }, "jackpot today")]),
			K("div", { class: P([mE, "bg-white"]) }, [K("span", {
				class: P(hE),
				style: ce(t(`${Math.floor(e.best * 10) / 10}%%`))
			}, [q(fE, {
				name: "trophy",
				class: "size-[0.83em]"
			}), J(z(e.best ? `${Math.floor(e.best * 10) / 10}%` : "–"), 1)], 4), K("span", { class: P(gE) }, "best ever")]),
			K("button", {
				type: "button",
				class: P([mE, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[0] ||= (e) => n.$emit("club")
			}, [K("span", {
				class: P(hE),
				style: ce(t(e.place ? `#${e.place}` : e.poured))
			}, [q(fE, {
				name: "crown",
				class: "size-[0.83em]"
			}), J(z(e.place ? `#${e.place}` : e.poured), 1)], 4), K("span", { class: P(gE) }, z(e.place ? `of ${e.poured} today` : "drank today"), 1)])
		]));
	}
}), vE = {
	side: .95,
	low: -.55,
	high: .65
}, yE = 88, bE = Math.round(vE.side * 2 * yE), xE = Math.round((vE.high - vE.low) * yE), SE = (e, t, n = 0) => Math.sin((e / t + n) * Math.PI * 2), CE = (e, t, n, r) => {
	let i = ((e / t + n) % 1 + 1) % 1;
	return i < r ? Math.sin(i / r * Math.PI) ** .6 : 0;
}, wE = (e) => e % 3 == 0, TE = [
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
function EE() {
	let e = document.createElement("canvas");
	e.width = bE, e.height = xE;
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
			t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, bE, xE), t.translate(bE / 2, vE.high * yE), t.lineCap = t.lineJoin = "round";
			let s = .75 + .14 * SE(e, .53) + .09 * SE(e, .21, .3) + .06 * SE(e, 1.9);
			r(56, 8, 40, "255,120,40", .42 * s), r(57, 14, 17, "255,190,90", .6 * s);
			let c = (1 + SE(e, 5.6)) / 2;
			t.save(), t.translate(19 + SE(e, 8.3) * 1.5, 15), t.scale(.92, .92), o("#d8cdb8", "#3a2415", Math.max(c * .5, a), 1), t.fillStyle = "#1f4a34", t.fillRect(-5, -9, 10, 12), t.restore();
			for (let [e, t] of [
				26,
				31,
				36
			].entries()) i("#c9a24a", 1.8, [t, 15], [t + (e ? 0 : c * 2.4), 8]), n([
				"#1c0e08",
				"#2f9e5b",
				"#c23b2e"
			][e], t + (e ? 0 : c * 2.8), 6.6, 1.8, 2.4);
			TE.forEach(([n, r, i, s, c], l) => {
				t.save(), t.translate(n * yE + SE(e, 6 + l * .8, l * .37) * 1.3, 26 + Math.abs(SE(e, 3.4 + l * .3, l * .2)) * .6 - a * (2.4 + (wE(l) ? 0 : Math.abs(SE(e, .62, l * .17)) * 2))), t.rotate(SE(e, 7.1 + l, l * .21) * .05), t.scale(r, r), o(i, s, Math.max(CE(e, c, l * .31, .26), a), l % 2 ? 1 : -1), t.restore();
			}), t.save(), t.translate(-57, 25), t.rotate(SE(e, 2.48, .3) * .05), o("#5a3a22", "#c9b48a", 0, -1), n("#5b3418", 3, -7, 7, 7.4), n("#e6d3ac", 3.4, -7, 5.8, 6.2);
			let l = SE(e, .465) * 2.6;
			i("#5a3a22", 3.2, [8, -10], [11, -5], [6 + l, -7 - l]), t.restore(), t.save(), t.translate(-34, 23 - Math.abs(SE(e, .62)) * 1.1), t.rotate(SE(e, 2.48) * .06), t.scale(1.1, 1.1), o("#23563a", "#a8481c", 0, 1), t.save(), t.translate(-5, -12), t.rotate(.35), n("#a8501c", -3, 0, 4.2, 2.6), n("#a8501c", 1.4, 0, 3, 2), i("#3a1a0a", 1.2, [2, 0], [9, 0]), t.restore();
			let u = SE(e, .31) * 3.6 + SE(e, 1.24) * 2;
			i("#23563a", 3.4, [7, -10], [9, -5], [3 + u, -9]), i("#f0dcb4", .9, [6 + u, -7], [-9 + u, -14]), t.restore();
			let d = e / 11 % 1;
			if (d < .55) {
				let n = d / .55, r = Math.floor(e / 11) % 2 ? 1 : -1;
				t.save(), t.translate(r * (n * 2 - 1) * (bE / 2 + 34), 50 - Math.abs(SE(e, .74)) * 2.2), t.scale(2.1, 2.1), t.globalAlpha = .88, o(r > 0 ? "#2a1d1a" : "#1d2630", r > 0 ? "#160d08" : "#5b3418", .12, r), t.restore();
			}
			t.globalCompositeOperation = "source-atop", t.fillStyle = "rgba(30,12,5,0.24)", t.fillRect(-bE, -xE, bE * 2, xE * 2), t.globalCompositeOperation = "source-over";
			let f = CE(e, 7.3, .2, .05) > 0 ? .45 + .4 * SE(e, .09) ** 2 : .92 + .08 * SE(e, 1.7);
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
				let i = (r + .5) / 7, a = (n + i) * 44, o = -39 + Math.sin(i * Math.PI) * 6, s = SE(e, 3.1, a / 60) * 1.2;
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
				let a = i + SE(e, 5.2 + t * .7, t * .3) * 1.6, o = .86 + .09 * SE(e, 1.3 + t * .37, t) + .05 * SE(e, .41, t * .6);
				r(a, -24, 15, "255,176,92", .5 * o), n(`rgba(255,226,170,${o})`, a, -25, 2.6);
			}
		}
	};
}
// new-games/split-the-g/view.ts
var eD = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}", tD = "\nprecision highp float;\nuniform vec2 size;\nuniform vec3 eye, right, up, ahead;\nuniform vec4 lens; // zoom, spread, cm per pixel, y of the middle\nuniform vec4 beer; // middle, lean, foam, cos\nuniform vec4 mood; // flow, lace, stir, dizzy\nuniform vec3 world; // sin, cos, seconds\nuniform float spin, hand, drift, near, spill, rock;\n/* Seen from outside, thick glass bends the light so the beer seems to fill it to its edge. From inside, it's where it is. */\nfloat swell;\nuniform vec4 bones[22]; // four fingers of 4 (knuckle to tip), thumb of 4, wrist, elbow\nuniform vec4 ball; // everything but the sleeve fits in it\nuniform sampler2D pub, label;\n\nfloat hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }\nfloat noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);\n  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }\nfloat cloud(vec2 p){ return noise(p)*.5+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.2; }\n/* Around the glass. The front and the back are alike, so it has no seam. */\nfloat turnOf(vec3 p){ return abs(atan(p.z,-p.x)); }\n/* The line of the glass: see \"Line\" in sim.ts. */\nuniform vec4 line[3]; uniform float widest;\nfloat inside(float y){ float t=clamp(y/15.,0.,1.),k=(t-line[2].y)/line[2].z;\n  return line[0].x+line[0].y*t+line[0].z*smoothstep(line[0].w,line[1].x,t)+line[1].y*smoothstep(line[1].z,line[1].w,t)+line[2].x*exp(-k*k); }\nvec3 toWorld(vec3 d){ return vec3(d.x,d.y*world.y-d.z*world.x,-d.y*world.x-d.z*world.y); }\nvec3 room(vec3 d){ vec3 w=normalize(toWorld(d)); return pow(texture2D(pub,vec2(atan(w.x,w.z)/6.28318+.5,asin(clamp(w.y,-1.,1.))/3.14159+.5)).rgb,vec3(2.2)); }\n/* The same, with everyone in it. Only for what you look at: the glass keeps mirroring the empty room, so the beer never changes colour. */\nuniform sampler2D life; uniform vec3 stage; // half its width, its bottom, its height\nvec3 live(vec3 d){ vec3 w=normalize(toWorld(d)); vec2 at=vec2(atan(w.x,w.z),asin(clamp(w.y,-1.,1.)));\n  vec3 col=texture2D(pub,vec2(at.x/6.28318+.5,at.y/3.14159+.5)).rgb;\n  vec2 u=vec2(at.x/stage.x*.5+.5,(at.y-stage.y)/stage.z);\n  vec2 e=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(0.),vec2(.06),1.-u);\n  if(e.x*e.y>0.){ vec4 m=vec4(0.); vec2 o=vec2(.0066,.0104);\n    m+=texture2D(life,u)*.28+(texture2D(life,u+o)+texture2D(life,u-o)+texture2D(life,u+vec2(o.x,-o.y))+texture2D(life,u+vec2(-o.x,o.y)))*.18;\n    m*=e.x*e.y*.92; col=m.rgb+col*(1.-m.a); }\n  return pow(col,vec3(2.2)); }\n\nfloat shell(vec3 p){ float r=length(p.xz); float foot=inside(p.y)+.2-.25*smoothstep(-.6,-1.1,p.y);\n  return max((r-foot)*.94,max(-1.1-p.y,p.y-15.)); }\nfloat above(vec3 p){ return p.y-(beer.x+p.z*beer.y+p.x*rock); }\nfloat drink(vec3 p){ return max(max((length(p.xz)-inside(p.y)-swell)*.94,(above(p)-beer.z)*beer.w),-p.y); }\n\nfloat bone(vec3 p,vec4 a,vec4 b){ vec3 ab=b.xyz-a.xyz; float t=clamp(dot(p-a.xyz,ab)/dot(ab,ab),0.,1.); return length(p-a.xyz-ab*t)-mix(a.w,b.w,t); }\nfloat melt(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }\n/* Slimmer between the joints, fuller at the tip */\nfloat finger(vec3 p,vec4 a,vec4 b,vec4 c,vec4 d){ return melt(melt(bone(p,a,b),bone(p,b,c),.22),bone(p,c,d),.16); }\nvec4 four(vec3 p){ return vec4(finger(p,bones[0],bones[1],bones[2],bones[3]),finger(p,bones[4],bones[5],bones[6],bones[7]),finger(p,bones[8],bones[9],bones[10],bones[11]),finger(p,bones[12],bones[13],bones[14],bones[15])); }\nfloat thumb(vec3 p){ return melt(melt(bone(p,bones[16],bones[17]),bone(p,bones[17],bones[18]),.5),bone(p,bones[18],bones[19]),.2); }\nfloat glass(vec3 p){ return max(length(p.xz)-inside(p.y)-.2,-1.1-p.y); }\nfloat hands(vec3 p){\n  vec4 f=four(p);\n  // Side by side, with a fold between them\n  float d=melt(melt(f.x,f.y,.12),melt(f.z,f.w,.12),.12);\n  // The back of the hand, from the wrist to each knuckle\n  vec4 w=vec4(bones[20].xyz,bones[20].w*.86);\n  float palm=melt(melt(bone(p,w,bones[0]),bone(p,w,bones[4]),.5),melt(bone(p,w,bones[8]),bone(p,w,bones[12]),.5),.5);\n  palm=melt(palm,bone(p,bones[20],bones[21]),.5);\n  d=melt(d,palm,.35);\n  // The ball of the thumb, and the web of skin up to the index finger\n  vec4 web=vec4(mix(bones[0].xyz,bones[17].xyz,.35),.5);\n  d=melt(d,melt(thumb(p),bone(p,web,vec4(bones[17].xyz,.72)),1.),1.);\n  // Soft where it presses on the glass\n  return d<.4?max(d,-glass(p)):d; }\nfloat sleeve(vec3 p){ vec3 ab=bones[21].xyz-bones[20].xyz; float l=length(ab); vec3 u=ab/l; float t=dot(p-bones[20].xyz,u);\n  float r=length(p-bones[20].xyz-u*t);\n  float cuff=smoothstep(3.6,3.3,t);\n  float wide=mix(1.95+.05*t+(.1*sin(t*1.15+p.x*.7+1.)+.05*sin(t*2.3-p.z*1.1+p.x*.5))*smoothstep(3.6,5.,t),2.02+.05*sin((t-1.7)*1.9),cuff);\n  return max((r-wide)*.85,1.7-t); }\nfloat arm(vec3 p){ float b=length(p-ball.xyz)-ball.w; return min(b<-ball.w*.35&&dot(p-bones[20].xyz,bones[21].xyz-bones[20].xyz)<0.?9.:sleeve(p),b>.25?b:hands(p)); }\nvec3 slopeOf(vec3 p){ vec2 e=vec2(.025,-.025);\n  return normalize(e.xyy*arm(p+e.xyy)+e.yyx*arm(p+e.yyx)+e.yxy*arm(p+e.yxy)+e.xxx*arm(p+e.xxx)); }\n\nconst vec3 LAMP=vec3(-.45,.75,.5);\n\n/* A nail on the last joint: x is how much of it is nail, y is its edge */\nvec2 nailOn(vec3 p,vec4 a,vec4 b,vec3 out2){ vec3 along=normalize(b.xyz-a.xyz); out2=normalize(out2-along*dot(out2,along)); vec3 side=cross(along,out2);\n  vec3 q=p-b.xyz; float x=dot(q,side)/(b.w*.6),y=(dot(q,along)-b.w*.16)/(b.w*.74); float k=pow(pow(abs(x),2.6)+pow(abs(y),2.6),1./2.6);\n  float faces=smoothstep(.25,.45,dot(q,out2)/b.w); return vec2(smoothstep(1.,.93,k),smoothstep(1.16,1.02,k)*smoothstep(.86,.98,k))*faces; }\n\nvec3 cloth(vec3 p,vec3 n,vec3 d,vec3 l){\n  vec3 u=normalize(bones[21].xyz-bones[20].xyz); vec3 q=p-bones[20].xyz; float t=dot(q,u);\n  vec3 across=normalize(cross(u,vec3(0.,0.,1.))); float a=atan(dot(q,across),dot(q,cross(u,across)));\n  float cuff=smoothstep(3.6,3.45,t);\n  // Ribs on the cuff, knitted rows above it\n  float ribs=.5+.5*cos(a*34.); float knit=.5+.5*cos(a*46.+sin(t*15.)*1.1); knit=mix(knit,noise(vec2(a*20.,t*9.)),.4);\n  float lit=max(0.,dot(n,l)*.62+.38); lit*=lit;\n  vec3 c=vec3(.016,.058,.044)*mix(.6+.6*knit,.45+.8*ribs,cuff);\n  c*=1.-.6*smoothstep(.3,.0,abs(t-3.55));\n  return c*(lit*2.5+.3)+vec3(.05,.08,.065)*pow(1.-max(0.,dot(n,-d)),3.)*.7; }\n\nvec3 skin(vec3 p,vec3 d){\n  vec3 n=slopeOf(p); vec3 l=normalize(LAMP);\n  float bodyD=hands(p);\n  float cover=sleeve(p);\n  if(cover<bodyD) return cloth(p,n,d,l);\n  vec4 f=four(p); float th=thumb(p);\n  // Pores and fine lines\n  vec2 grain=vec2(p.x+p.z*.7,p.y+p.z*.4);\n  n=normalize(n+(vec3(noise(grain*11.),noise(grain*11.+40.),noise(grain*11.+80.))-.5)*.09);\n  // Folds across the joints\n  float folds=0.,red=0.;\n  for(int i=0;i<5;i++){\n    vec4 a=i==0?bones[1]:i==1?bones[5]:i==2?bones[9]:i==3?bones[13]:bones[18];\n    vec4 b=i==0?bones[2]:i==1?bones[6]:i==2?bones[10]:i==3?bones[14]:bones[19];\n    vec4 z=i==0?bones[0]:i==1?bones[4]:i==2?bones[8]:i==3?bones[12]:bones[17];\n    vec3 u=normalize(b.xyz-z.xyz); vec3 q=p-a.xyz; float t=dot(q,u)/a.w; float close=smoothstep(1.7,1.,length(q)/a.w); if(close<=0.) continue;\n    vec3 away=normalize(vec3(a.x,i==4?3.:0.,a.z)); float back=smoothstep(-.1,.5,dot(q,away)/a.w);\n    float wob=(noise(grain*4.+float(i)*9.)-.5)*.16;\n    float line1=smoothstep(.055,.0,abs(t+wob))+.7*smoothstep(.045,.0,abs(t-.24+wob*1.3))+.7*smoothstep(.045,.0,abs(t+.24+wob*.7));\n    folds+=line1*close*back; red+=smoothstep(1.5,.4,length(q)/a.w)*back; }\n  float lit=dot(n,l); float soft=max(0.,lit*.62+.38); soft*=soft;\n  // Light goes a little way into skin: shadows start out red\n  vec3 light=vec3(soft)+vec3(.2,.045,.02)*smoothstep(-.35,.1,lit)*smoothstep(.6,.1,lit);\n  float tone=cloud(grain*.9),spots=noise(grain*3.1+5.);\n  vec3 c=mix(vec3(.56,.29,.185),vec3(.68,.39,.265),tone);\n  c=mix(c,vec3(.64,.25,.175),.3*spots+.32*min(1.,red));\n  // Tips have more blood in them\n  float tips=min(min(length(p-bones[3].xyz)-bones[3].w,length(p-bones[7].xyz)-bones[7].w),min(length(p-bones[11].xyz)-bones[11].w,length(p-bones[19].xyz)-bones[19].w));\n  c=mix(c,vec3(.7,.27,.2),.38*smoothstep(.55,0.,tips));\n  c*=1.-.3*min(1.,folds);\n  // Dark between the fingers, under the thumb, by the glass and in the cuff\n  float a1=min(min(f.x,f.y),min(f.z,f.w)); vec4 g=f-a1; float next=min(min(max(g.x,g.y),max(g.y,g.z)),max(g.z,g.w));\n  float shade=mix(.34,1.,smoothstep(0.,.34,next+max(0.,a1)*1.6));\n  shade*=mix(.5,1.,smoothstep(.0,.5,abs(th-a1)+max(0.,min(th,a1))*2.));\n  shade*=.5+.5*smoothstep(0.,.75,glass(p));\n  shade*=.45+.55*smoothstep(0.,.55,cover);\n  // The nail of the thumb. Those of the fingers are behind the glass, facing away\n  vec2 nail=nailOn(p,bones[18],bones[19],normalize(vec3(bones[19].x,0.,bones[19].z))+vec3(0.,.75,.1));\n  c=mix(c,vec3(.74,.42,.335),nail.x); c=mix(c,vec3(.5,.2,.15),.5*nail.y);\n  vec3 h=normalize(l-d); float nh=max(0.,dot(n,h));\n  vec3 col=c*(light*1.7+vec3(.15,.12,.12))*shade;\n  col+=vec3(.4,.13,.06)*pow(1.-max(0.,dot(n,-d)),3.)*.3*shade;\n  // Skin shines a little, twice: wide and narrow\n  col+=vec3(1.,.87,.74)*(pow(nh,9.)*.045+pow(nh,42.)*.06)*shade*(.6+.8*spots);\n  return col+vec3(1.,.94,.86)*(pow(nh,70.)*.4+pow(1.-max(0.,dot(n,-d)),4.)*.12)*nail.x;\n}\n\n/** Small round bubbles: how far to the middle of the closest one. */\nfloat bubble(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 o=vec2(float(x),float(y)); vec2 c=o+vec2(hash(i+o),hash(i+o+31.))-f; d=min(d,dot(c,c)); } return sqrt(d); }\nvec3 head(vec3 p,bool top){\n  vec2 q=top?p.xz-vec2(0.,drift):vec2(turnOf(p)*3.8,p.y);\n  float fine=noise(q*17.)*.5+noise(q*34.)*.5, soft=cloud(q*1.3);\n  vec3 c=mix(vec3(.86,.66,.4),vec3(1.,.86,.62),soft*.6+.4);\n  c*=.93+.1*fine;\n  float size=noise(q*1.7+9.);\n  float big=bubble(q*4.5),tiny=bubble(q*15.);\n  float rare=step(.86,hash(floor(q*1.9)));\n  c*=1.-.11*smoothstep(.42,.05,tiny)*(.4+size);\n  c*=1.-.2*smoothstep(.2,.1,big)*smoothstep(.55,.8,size)+.1*smoothstep(.1,.04,big)*rare;\n  return c;\n}\n\nvec3 stout(vec3 p,vec3 n,vec3 d,float h){\n  float edge=pow(1.-abs(dot(n,d)),3.);\n  vec3 c=vec3(.0065,.0028,.002)+vec3(.16,.022,.006)*edge*.55;\n  // Nitrogen settling: pale waves that sink along the glass\n  float a=turnOf(p);\n  float wave=cloud(vec2(a*9.,p.y*.5+world.z*1.3))*.6+noise(vec2(a*34.,p.y*.9+world.z*2.4))*.4;\n  c+=vec3(.11,.055,.024)*mood.z*smoothstep(.3,.85,wave)*(.15+.85*smoothstep(-11.,0.,h));\n  // The line under the head is a little soft, as in a real pint\n  float soft=h+.05*(noise(vec2(a*26.,2.))-.5);\n  return mix(c,vec3(.2,.1,.045),smoothstep(-.2,0.,soft)*.8);\n}\n\n/** Foam left on the glass, in rings and flecks. */\nfloat lace(vec3 p){\n  float h=above(p)-beer.z; if(h<0.||p.y>14.7||p.y<0.) return 0.;\n  float a=turnOf(p);\n  // Torn, grainy patches with holes: nearly whole where the beer stood between two swallows, only flecks in between\n  float w=p.y+(cloud(vec2(a*1.7,2.))-.5)*1.3;\n  float stood=max(smoothstep(.35,.9,noise(vec2(w*1.3+2.,4.))),smoothstep(1.6,0.,h)*.8);\n  float torn=cloud(vec2(a*8.,p.y*2.3)+cloud(vec2(a*4.,p.y)+7.)*.8)*.6+noise(vec2(a*37.,p.y*10.))*.24+noise(vec2(a*83.,p.y*22.)+3.)*.16;\n  float edge=.66-.2*stood;\n  float web=smoothstep(edge,edge+.07,torn)*(.62+.38*smoothstep(edge+.03,edge+.2,torn));\n  // What runs back down, in thin streaks\n  float film=.02+.09*pow(noise(vec2(a*24.,p.y*.35)),3.);\n  float crest=h+.22*(cloud(vec2(a*7.,3.))-.5)+.08*noise(vec2(a*30.,5.));\n  return clamp(clamp(web*.9+film,0.,.9)*mix(1.,.6,smoothstep(1.,8.,h))*smoothstep(14.7,13.4,p.y)+.95*smoothstep(.2,.02,crest),0.,.97)*mood.y;\n}\nvec4 print(vec3 p){\n  float a=atan(p.x,p.z)-spin; vec2 uv=vec2((a*4.+1.2)/8.,(p.y-7.1)/5.);\n  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return vec4(0.);\n  return texture2D(label,uv);\n}\n\n/** The bar top, when the glass stands on it. */\nvec3 wood(vec3 p){\n  vec2 q=vec2(p.x*.16,p.y*1.5+cloud(vec2(p.x*.07,p.y*.4))*3.);\n  vec3 c=mix(vec3(.13,.045,.016),vec3(.3,.12,.045),cloud(q*vec2(1.,2.6)));\n  c*=.45+.65*exp((p.y+1.1)*.28);\n  return c*(1.-.7*exp(-abs(p.y+1.1)*1.5)*smoothstep(4.6,2.,abs(p.x)));\n}\n\n/** Where you look through the rim: x and z there, and y is how far. */\nvec3 onRim(vec3 o,vec3 d){ float t=(15.-o.y)/d.y; return vec3(o.x+d.x*t,t,o.z+d.z*t); }\n/** What you can't swallow runs over the rim at the corners of your mouth. out0 is how far past the rim, in cm. */\nvec3 over(vec3 col,vec3 p,float a,float out0){\n  float s=world.z,at=abs(a)-1.12;\n  float wob=(noise(vec2(out0*1.3-s*7.,a*3.))-.5)*.16+(noise(vec2(out0*3.1-s*11.,a*7.))-.5)*.07;\n  float wide=(.1+.3*spill)*(1.+.12*max(0.,out0))*smoothstep(-.5-1.6*spill,.1,out0);\n  float reach0=.5+7.*spill;\n  float m=(wide-.05-abs(at+wob))*line[2].w; m=min(m,(reach0-out0)*.6);\n  if(m<=-.12) return col;\n  // Thin at its edges, where the light comes through\n  float deep=smoothstep(0.,.45,m);\n  vec3 c=mix(vec3(.3,.115,.03),vec3(.02,.008,.004),deep);\n  // Foam that comes along, torn into streaks\n  float streak=noise(vec2(a*26.,out0*1.4-s*9.))*.6+noise(vec2(a*60.,out0*3.-s*14.))*.4;\n  float foam=smoothstep(.6,.8,streak+.55*(1.-smoothstep(-.9,.5,out0))-.1*deep);\n  c=mix(c,vec3(.72,.56,.36),foam*.62);\n  // Wet: it shines where it bends\n  float bend=noise(vec2(a*14.+wob*8.,out0*2.2-s*8.));\n  c+=vec3(1.,.8,.55)*(smoothstep(.72,.86,bend)*.4*deep+(1.-smoothstep(.05,.16,abs(m-.14)))*.12);\n  return mix(col,c,smoothstep(-.12,.1,m)*mix(.8,.97,deep)); }\n\nvoid main(){\n  vec2 s=gl_FragCoord.xy-size*.5;\n  if(mood.w>0.){ float k=sin(world.z*2.4)*.035*mood.w; s=mat2(cos(k),-sin(k),sin(k),cos(k))*s*(1.-.06*mood.w); }\n  vec3 ro=eye, rd=ahead*lens.x+(right*s.x+up*(s.y-lens.w))*lens.y;\n  vec3 look=rd;\n  bool side=lens.z>0.;\n  if(side){ ro+=right*s.x*lens.z+up*(s.y*lens.z+lens.w); look=ahead*30.+right*s.x*lens.z+up*(s.y*lens.z*.8+3.); }\n  rd=normalize(rd); look=normalize(look);\n\n  float tHand=1e3;\n  float tGlass=1e3;\n  { float b=dot(ro.xz,rd.xz),a=dot(rd.xz,rd.xz)+1e-6,c=dot(ro.xz,ro.xz)-widest; float k=b*b-a*c;\n    if(k>0.){ float t=max(0.,(-b-sqrt(k))/a),end=(-b+sqrt(k))/a;\n      for(int i=0;i<90;i++){ float d=shell(ro+rd*t); if(d<.006||(i==89&&d<.05)){tGlass=t;break;} t+=max(d,.004); if(t>end+.5) break; } } }\n\n  // Through the glass, to the beer\n  vec3 p=ro+rd*tGlass,q=p; float t=tGlass+.03; bool wet=false,opening=p.y>14.97;\n  swell=opening?0.:.13;\n  if(tGlass<999.){ for(int i=0;i<64;i++){ q=ro+rd*t; float d=drink(q); if(d<.008){wet=true;break;}\n    float e=opening?(inside(q.y)-length(q.xz))*.94:-shell(q); if(e<.004&&i>2) break; t+=max(.02,min(d,max(e,.02)+.02)); } q=ro+rd*t; }\n\n  // The hand, in front of the glass or behind it. Nobody sees it behind beer\n  if(hand>.5){\n    // Most of the picture can't touch it: skip that\n    vec3 m=ro-ball.xyz; float b=dot(m,rd),k=b*b-dot(m,m)+(ball.w+.05)*(ball.w+.05);\n    vec3 u=normalize(bones[21].xyz-bones[20].xyz),o=ro-bones[20].xyz; float du=dot(rd,u),ou=dot(o,u);\n    float A=1.-du*du+1e-5,B=dot(o,rd)-ou*du,C=dot(o,o)-ou*ou-9.; float K=B*B-A*C;\n    float from=1e3,to=0.;\n    if(k>0.){ from=-b-sqrt(k); to=-b+sqrt(k); }\n    if(K>0.){ float t0=(-B-sqrt(K))/A,t1=(-B+sqrt(K))/A; from=min(from,t0); to=max(to,t1); }\n    float k0=max(.5,from); to=min(to,wet?tGlass:75.);\n    for(int i=0;i<72;i++){ if(k0>to) break; float d=arm(ro+rd*k0); if(d<.01||(i==71&&d<.12)){tHand=k0;break;} k0+=d*.95; } }\n\n  vec3 back=live(look);\n  if(side&&ro.y+rd.y*20.<-1.1) back=wood(ro);\n  vec3 col;\n  if(tHand<tGlass) col=skin(ro+rd*tHand,rd);\n  else if(tGlass>999.) { col=back;\n    if(tHand<999.) col=skin(ro+rd*tHand,rd); }\n  else {\n    float r=length(p.xz);\n    float bend=(inside(p.y+.05)-inside(p.y-.05))*10.;\n    vec3 n=normalize(vec3(p.x/r,-bend,p.z/r));\n    bool rim=opening&&r>inside(15.)-.03;\n    float facing=opening?1.:abs(dot(n,rd));\n    vec4 ink=vec4(0.); float cling=0.;\n    if(!opening){ ink=print(p); cling=lace(p); }\n\n    if(wet){\n      float h=above(q); bool brim=opening&&t<tGlass+.05; bool top=brim||((h-beer.z)*beer.w>(length(q.xz)-inside(q.y))*.94-.004&&dot(rd,vec3(0.,beer.w,-beer.w*beer.y))<0.);\n      vec3 m=top?normalize(vec3(0.,1.,-beer.y)):normalize(vec3(q.x,0.,q.z));\n      if(!brim) h=top?beer.z:h;\n      if(!top&&h<0.) col=stout(q,m,rd,h);\n      else {\n        float lit=.66+.5*max(0.,dot(m,normalize(LAMP)));\n        float wall=length(q.xz)-inside(q.y);\n        col=head(q,top)*lit;\n        // Round, so it turns away from the light at the sides, and a little darker where the beer starts\n        if(side) col*=(.38+.62*smoothstep(0.,.95,facing))*(.86+.14*smoothstep(0.,.45,h));\n        if(top){\n          // It climbs a little against the glass, and lies in its shadow\n          col*=.8+.2*smoothstep(0.,-1.1,wall); col*=mix(.93,1.06,cloud(q.xz*.8-vec2(0.,drift*.8)));\n          // At your lips it gets thin, and the beer shows through\n          float lip=length(vec2(q.x*.55,q.z-line[2].w)); float thin=smoothstep(1.5,.2,lip+(cloud((q.xz-vec2(0.,drift))*3.)-.5)*1.1)*min(1.,mood.x*2.);\n          col=mix(col,vec3(.27,.13,.055),thin*.6); }\n        else col=mix(col,vec3(.45,.27,.13),smoothstep(.12,0.,h)*.6);\n      }\n    } else {\n      vec3 bent=normalize(rd-(opening?vec3(0.):n*.3*pow(1.-facing,2.)));\n      col=side?(q.y<-.0?mix(wood(ro),vec3(.02,.01,.008),.6):live(normalize(look-n*.35*pow(1.-facing,2.)))):live(bent);\n      if(tHand<999.) col=skin(ro+rd*tHand,rd)*.88;\n      col*=vec3(.9,.93,.92);\n      // The far wall, seen from inside\n      vec3 w=vec3(q.x,0.,q.z)/max(.1,length(q.xz));\n      if(q.y>0.){ float film=lace(q); float f=pow(1.-abs(dot(w,rd)),4.);\n        col=mix(col,col*.72+vec3(.05),f*.7);\n        vec4 behind=print(q); col=mix(col,vec3(.12,.1,.08),behind.a*.75);\n        col=mix(col,vec3(.8,.66,.45)*(.6+.25*max(0.,dot(-w,LAMP))),film);\n        col+=room(reflect(rd,-w))*(.03+.4*f); }\n    }\n\n    if(opening&&!rim){ }\n    else if(rim){ float shine=pow(noise(p.xz*.9+4.),2.); float e=min(1.,abs(r-inside(15.)-.09)/.1); col=col*mix(.75,.4,e)+vec3(.75,.78,.76)*(1.-e)*(.12+shine*.9)+room(reflect(rd,vec3(0.,1.,0.)))*.35; }\n    else {\n      col=mix(col,vec3(.86,.7,.46)*.75,cling);\n      float light=.45+.6*max(0.,dot(n,normalize(LAMP)));\n      col=mix(col,ink.rgb*light,ink.a);\n      float fresnel=.035+.75*pow(1.-facing,4.5);\n      vec3 mirror=room(side?reflect(look,n):reflect(rd,n));\n      col=col*(1.-fresnel*.8)+mirror*fresnel*1.3;\n      // Windows and lamps along the glass\n      float a=atan(n.x,n.z);\n      float strip=smoothstep(.09,.03,abs(a+.95+p.y*.004))*smoothstep(2.,5.,p.y)*smoothstep(14.6,12.5,p.y);\n      float thin=smoothstep(.035,.01,abs(a-1.08))*smoothstep(3.,6.,p.y)*smoothstep(14.,11.,p.y);\n      col+=vec3(1.,.93,.82)*(strip*.2+thin*.16);\n      if(p.y<0.) col=mix(col,vec3(.05,.03,.02)+mirror*.9,.55)+vec3(.25)*smoothstep(.12,.0,abs(p.y+.55))*(1.-facing);\n      col*=1.-.5*smoothstep(.32,.05,facing);\n    }\n  }\n  if(!side){\n    // The rim again, as a line that never gets thinner than a pixel: from far, it would fall apart into dashes\n    float lip=line[2].w+.09; vec3 h0=onRim(ro,rd),h1=onRim(ro,rd+right/lens.x),h2=onRim(ro,rd+up/lens.x);\n    float r0=length(h0.xz); float per=length(vec2(length(h1.xz)-r0,length(h2.xz)-r0))+1e-5;\n    if(h0.y>0.&&h1.y>0.&&h2.y>0.&&r0<20.){\n      float wide=max(.7,.1/per),off=abs(r0-lip)/per; float a0=atan(h0.x,h0.z);\n      float line0=(1.-smoothstep(wide-.5,wide+.6,off))*(1.-smoothstep(1.2,2.6,wide))\n        // Not past the sides, where a coarse picture would smear it\n        *step(abs(h0.x),lip+.1+h0.y/lens.x);\n      col=mix(col,vec3(.3,.29,.27)+vec3(.5,.47,.42)*pow(noise(h0.xz*.9+4.),2.),line0*.8);\n      if(spill>0.) col=over(col,h0,a0,r0-line[2].w);\n    }\n  }\n  // Your own face keeps the light off what's right under it\n  col*=1.-near*.55*smoothstep(-.28,-.56,s.y/size.y);\n  vec2 v=(gl_FragCoord.xy-size*.5)/size; float far=dot(v,v);\n  col*=1.-smoothstep(.12,.62,far)*(.45+.5*mood.w);\n  col*=1.-.55*mood.w*smoothstep(.02,.3,far);\n  col=col*1.25/(1.+col*.32);\n  col=pow(max(col,0.),vec3(1./2.2));\n  gl_FragColor=vec4(col+(hash(gl_FragCoord.xy+world.z)-.5)*.018,1.);\n}";
function nD() {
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
function rD(e) {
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
function iD() {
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
	return t.save(), t.translate(f, p), t.scale(1.08, 1.08), t.fillStyle = t.strokeStyle = "#d9ab4a", rD(t), t.restore(), t.font = `600 ${192 * .2}px Georgia, "Times New Roman", serif`, t.textAlign = "center", t.fillStyle = a, t.fillText("EST. AT THE SHACK", f, i + 65.28), e;
}
var aD = (e, t, n) => e + (t - e) * n;
function oD(e) {
	let t = e.getContext("webgl", {
		antialias: !1,
		alpha: !1,
		powerPreference: "high-performance"
	});
	if (!t || !t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT)?.precision) return;
	let n = t.createProgram(), r = t.getExtension("KHR_parallel_shader_compile");
	for (let [e, r] of [[t.VERTEX_SHADER, eD], [t.FRAGMENT_SHADER, tD]]) {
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
		for (let [t, [r, i]] of [["pub", nD()], ["label", iD()]].entries()) {
			e.activeTexture(e.TEXTURE0 + t), e.bindTexture(e.TEXTURE_2D, e.createTexture()), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !0), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, i);
			for (let [t, n] of [
				[e.TEXTURE_MIN_FILTER, e.LINEAR],
				[e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE],
				[e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE]
			]) e.texParameteri(e.TEXTURE_2D, t, n);
			e.uniform1i(e.getUniformLocation(n, r), t);
		}
	}
	let s = EE(), c = -1e400;
	function l(e, t, r) {
		if (!(t >= c && t - c < 45)) {
			if (c === -1e400) {
				e.activeTexture(e.TEXTURE2), e.bindTexture(e.TEXTURE_2D, e.createTexture());
				for (let [t, n] of [
					[e.TEXTURE_MIN_FILTER, e.LINEAR],
					[e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE],
					[e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE]
				]) e.texParameteri(e.TEXTURE_2D, t, n);
				e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), e.uniform1i(e.getUniformLocation(n, "life"), 2), d("stage", vE.side, vE.low, vE.high - vE.low);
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
				let e = r.calm ? 0 : Math.sin(r.time / 900) * aD(.12, .04, r.raise), a = aD(-1.1, -6.3, r.raise) + e, o = aD(12.6, 3.6, r.raise), c = x([
					0,
					-a,
					-o
				]), l = aD(.36, .38 - .08 * Math.min(1, r.angle / 60), r.raise);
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
				d("lens", 310 * S * aD(p, 1, r.raise), 1, 0, m * (1 - r.raise));
				let h = x([
					13,
					-22,
					4
				]), g = f(r.shape, r.calm ? 1 : r.grip), _ = g[20];
				g.push([
					h[0] + 2,
					h[1] + aD(4, 6, r.raise),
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
var sD = { class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col lg:pb-[env(safe-area-inset-bottom)] overflow-hidden select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] bg-bluey flat:bg-white" }, cD = ["aria-label"], lD = {
	key: 0,
	class: "pointer-events-none absolute inset-x-0 bottom-20 mx-auto lg:bottom-3 w-fit rounded-full border-[3px] border-black bg-yellowy px-4 py-1 font-black shadow-cartoon"
}, uD = {
	key: 1,
	class: "pointer-events-none absolute inset-x-0 top-[16%] mx-auto w-fit rounded-2xl border-[3px] border-black bg-greeny px-5 pt-[0.12em] font-tusker-7600 text-4xl leading-[1.25] text-black uppercase shadow-cartoon"
}, dD = {
	key: 0,
	class: "font-tusker-7600 text-6xl tabular-nums"
}, fD = { class: "-mt-[0.2em] pt-[0.32em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.35rem]" }, pD = { class: "text-sm font-bold" }, mD = { class: "flex items-center justify-center gap-1 text-sm font-bold text-black/60 [@media(max-height:600px)]:hidden" }, hD = ["aria-pressed", "onClick"], gD = { class: "w-6 text-center font-tusker-7600 text-lg leading-none" }, _D = { class: "min-w-0 flex-1 truncate" }, vD = {
	key: 0,
	class: "font-black text-emerald-700 tabular-nums"
}, yD = { class: "w-16 text-right tabular-nums" }, bD = {
	key: 0,
	class: "mt-2 flex gap-2"
}, xD = ["value"], SD = ["value"], CD = {
	key: 1,
	class: "mt-1.5 text-sm font-bold tabular-nums"
}, wD = { class: "text-sm font-bold" }, TD = {
	key: 0,
	class: "mt-2 flex items-center justify-center gap-2 text-sm font-black"
}, ED = ["value", "disabled"], eO = ["value"], tO = {
	key: 1,
	class: "mt-1 text-sm font-bold text-black/60"
}, nO = {
	key: 2,
	class: "truncate text-sm font-bold text-black/60"
}, rO = {
	key: 3,
	class: "truncate text-sm font-bold text-black/60"
}, iO = {
	key: 3,
	class: "font-bold"
}, aO = {
	key: 4,
	class: "font-bold"
}, oO = {
	key: 5,
	class: "font-tusker-7600 text-4xl uppercase [paint-order:stroke_fill] max-lg:[-webkit-text-stroke:6px_#000]"
}, sO = {
	key: 7,
	role: "alert",
	class: "rounded-xl bg-white px-3 py-1 font-bold text-red-700"
}, cO = ["disabled"], lO = { class: "pt-[0.12em]" }, uO = "split-the-g-pov", dO = /* @__PURE__ */ to({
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
		} }, o = /* @__PURE__ */ V("loading"), s = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(), l = rd(() => c.value?.board.find((e) => e.mine)), u = rd(() => (c.value?.board.findIndex((e) => e.mine) ?? -1) + 1), d = /* @__PURE__ */ V(""), f = /* @__PURE__ */ V(), p = /* @__PURE__ */ V(), m = /* @__PURE__ */ V(), h = /* @__PURE__ */ V(0), g = /* @__PURE__ */ V(!1), _ = /* @__PURE__ */ V(), v = bm(), y = (e) => v?.data && c.value.board[e].score > 0 ? mm(v.data.pot, e + 1) : 0, b = rd(() => Math.max(v?.records[gw.title]?.best ?? 0, g.value ? l.value?.score ?? 0 : 0)), x = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(0);
		function C() {
			x.value = !1, localStorage.removeItem(`nullos.games.seen.${uO}`), S.value++;
		}
		let w = rd(() => v?.data?.jackpot?.shares.map((e) => `${e.mine ? "You" : e.name} +${e.won}`).join(", ")), T = th(), E = n_(), ee = cE(E), te = 0, D = 0, O = -1e400, k = 0, ne = /* @__PURE__ */ V(""), A = 0;
		function j(e, t, n) {
			O = performance.now(), k = n, ee.cheer(t), ne.value = e, clearTimeout(A), A = window.setTimeout(() => ne.value = "", Math.min(1600, n));
		}
		let re = 0, ie = 0, M = 0, ae = !1, oe = 0, se = 0, ce = 1, le = 0, ue, N = /* @__PURE__ */ function(e) {
			return br(e, !0);
		}(rT(0)), de = /* @__PURE__ */ V();
		function F(e) {
			let t = e.target;
			de.value = Number(t.value), o.value === "ready" && (N.value = rT(de.value)), t.blur();
		}
		let I = aT(N.value), fe = [], pe = 0, L = 0, R = /* @__PURE__ */ V(!1), me = 0, he = 0, ge, _e = /* @__PURE__ */ new Set(), ve = 0, ye = 0, be = 0, xe = 0, Se = /* @__PURE__ */ V(1), B = 0, Ce = /* @__PURE__ */ V("you"), we = 0, Te = {
			you: "Ahhh…",
			breath: "Out of breath!",
			dry: "It stopped running: one gulp only"
		}, Ee = 0, et = /* @__PURE__ */ V(), tt = /* @__PURE__ */ V(), nt = {
			top: 0,
			bottom: 0
		}, rt = rd(() => [
			"waiting",
			"drinking",
			"saving"
		].includes(o.value)), it = rd(() => [
			"ready",
			"starting",
			"done",
			"unsaved"
		].includes(o.value)), at, ot = /* @__PURE__ */ V(!1), st = /* @__PURE__ */ V(!1), ct = /* @__PURE__ */ V(), lt = /* @__PURE__ */ V(0);
		function ut() {
			at = ct.value && oD(ct.value), ot.value = !!at;
		}
		let dt = 0, ft = rd(() => {
			let e = l.value;
			return e ? e.score >= 99 ? "Split it!" : e.score >= 95 ? "So close!" : e.score >= 80 ? "Not bad" : e.offBy > 0 ? "Too scared" : "Too greedy" : "";
		}), pt = rd(() => {
			let e = l.value;
			if (!e) return "";
			let t = Math.abs(e.offBy / 100 * 15 * 10);
			return t < .05 ? "Right through the middle." : `${t.toFixed(1)} mm ${e.offBy > 0 ? "above" : "below"} the middle of the G`;
		}), mt = (e) => `${e}${e === 1 ? "st" : e === 2 ? "nd" : e === 3 ? "rd" : "th"}`;
		function ht(e) {
			let t = c.value && c.value.day !== e.day;
			c.value = e, [
				"loading",
				"ready",
				"saving",
				"done"
			].includes(o.value) && (N.value = rT(o.value === "ready" ? de.value ?? e.shape : e.shape)), e.redo && (de.value === void 0 || o.value === "saving") && (de.value = (e.shape + +!!e.board.some((e) => e.mine)) % nT.length), ie = performance.now() + e.resetsAt - e.serverNow, (o.value === "loading" || o.value === "done" && (t || !l.value)) && (l.value ? (xe = 62 + l.value.offBy, h.value = l.value.score, g.value = !0, re = 1e400, o.value = "done") : (_t(), g.value = !1, o.value = "ready"));
		}
		async function gt() {
			if (!(ae || document.hidden || ![
				"loading",
				"ready",
				"done"
			].includes(o.value))) {
				ae = !0, M = performance.now();
				try {
					let e = await r.api.state();
					[
						"loading",
						"ready",
						"done"
					].includes(o.value) && ht(e), o.value !== "ready" && (s.value = "");
				} catch (e) {
					c.value || (s.value = e.message);
				} finally {
					ae = !1;
				}
			}
		}
		function _t() {
			I = aT(N.value), fe = [], xe = _w, me = be = 0, R.value = !1, _e.clear(), Se.value = 1, B = 0, Ce.value = "you";
		}
		async function vt() {
			if (o.value === "ready" || o.value === "done" && g.value && c.value?.redo) {
				E.unlock(), o.value = "starting", s.value = "";
				try {
					let e = await r.api.start(c.value?.redo ? de.value : void 0);
					ue = {
						id: e.id,
						glass: iT(e.seed, e.shape)
					}, N.value = ue.glass.shape, _t(), g.value = !1, o.value = "waiting", j("Sláinte!", .35, 1500);
				} catch (e) {
					s.value = e.message, o.value = "ready";
				}
			}
		}
		let yt = () => Math.max(240, Math.min(340, (p.value?.clientHeight ?? 0) * .75));
		function bt(e) {
			!R.value && ["waiting", "drinking"].includes(o.value) && I.letGo === void 0 && (e && (p.value?.setPointerCapture(e.pointerId), he = e.clientY), ge = e?.pointerId, R.value = !0, me = 0, o.value === "waiting" && (pe = performance.now()), o.value = "drinking", i("feel", "light"));
		}
		function xt(e) {
			if (!R.value || e.pointerId !== ge) return;
			let t = yt();
			he = Math.max(he, e.clientY), he = Math.min(he, e.clientY + t), me = (he - e.clientY) / t * vw;
		}
		function St(e) {
			!R.value || e && e.pointerId !== ge || (R.value = !1, I.drank ? (E.tone(500, 240, .1, .1), i("feel", "light")) : (_t(), o.value = "waiting"));
		}
		let Ct = [
			"Space",
			"ArrowUp",
			"ArrowDown"
		];
		function wt(e) {
			Ct.includes(e.code) && ["waiting", "drinking"].includes(o.value) && (e.type !== "keydown" || !e.target.closest?.("button, a, [role=dialog]") || R.value) && (e.preventDefault(), e.type === "keyup" ? (_e.delete(e.code), e.code === "Space" && St()) : e.repeat || (_e.add(e.code), e.code === "Space" && bt()));
		}
		function Tt(e) {
			for (e - pe > 300 && (pe = e - 300); e - pe >= 20 && !I.over;) {
				pe += 20, _e.has("Space") && (me = Math.max(0, Math.min(vw, me + (Number(_e.has("ArrowUp")) - Number(_e.has("ArrowDown"))) * 8)));
				let e = R.value && fe.length < 1500 ? Math.max(1, Math.min(vw, Math.round(me))) : 0;
				fe.length < 1500 && fe.push(e);
				let t = I.letGo === void 0;
				sT(ue.glass, I, e), t && I.letGo !== void 0 && (Ce.value = cT(I, e > 0));
			}
			xe = I.level, Se.value = Math.max(0, 1 - I.breath / bw), I.letGo !== void 0 && R.value && (R.value = !1, i("feel", "error"), E.tone(300, 120, .3, .15)), I.flow > 60 && e > we && (we = e + 150, E.tone(330, 130, .09, .07, "triangle"), i("feel", "light")), !I.drank && fe.length > 750 && (_t(), o.value = "waiting"), I.flow > 0 && I.breath > be * 2e3 * Math.PI / ue.glass.rhythm && (be++, E.tone(210, 95, .13, .2, "sine"), i("feel", "light")), Se.value < .5 && e > se && !I.over && (se = e + 260 + Se.value * 700, E.heartbeat()), I.over && (L = e, E.tone(150, 60, .12, .25, "square", .75), Et());
		}
		async function Et() {
			if (ue) {
				o.value = "saving", s.value = "";
				try {
					let e = await r.api.finish(ue.id, fe), t = L + 1100 - performance.now();
					if (t > 0 && await new Promise((e) => setTimeout(e, t)), ht(e), !l.value) {
						ue = void 0, _t(), o.value = "ready";
						return;
					}
					h.value = oe = 0, g.value = !1, te = performance.now(), o.value = "done";
				} catch (e) {
					s.value = e.message, o.value = "unsaved";
				}
			}
		}
		function en() {
			ue = void 0, o.value = "loading", s.value = "", gt();
		}
		function tn() {
			let { score: e } = l.value;
			g.value = !0, h.value = e, D = performance.now(), re = 0, e >= 95 ? (m.value?.burst(.5, .5, e >= 99 ? 240 : 120), nh(p.value, e >= 99 ? 14 : 7), E.win(e >= 99), j("", 1, 4200)) : e >= 80 ? (m.value?.burst(.5, .5, 30), E.tone(523, 784, .25, .14), j("", .5, 2200)) : E.lose(), i("feel", e >= 80 ? "success" : "error");
		}
		function nn() {
			document.hidden ? St() : gt();
		}
		function rn(e) {
			if (dt = requestAnimationFrame(rn), c.value && o.value === "done") {
				let t = Math.max(0, Math.ceil((ie - e) / 1e3)), n = (e) => String(e).padStart(2, "0");
				d.value = `${n(Math.floor(t / 3600))}:${n(Math.floor(t / 60) % 60)}:${n(t % 60)}`;
			}
			e - M > (e > ie ? 2e3 : 1e4) && gt();
			let t = c.value?.board ?? [];
			if (g.value && re < t.length && e > D + 500 + re * 160 && E.tick(re++ + 2, .08), o.value === "drinking" && ue && Tt(e), o.value === "done" && !g.value) {
				let t = Math.min(1, (e - te) / 900);
				h.value = l.value.score * (1 - (1 - t) ** 3), h.value > oe * 8 && E.tick(oe++, .07), t === 1 && tn();
			}
			let n = Math.max(6, ...t.filter((e) => e.score > 0).map((e) => Math.abs(e.offBy))), r = o.value === "done" && g.value && e > D + 400 ? Math.min(2, Math.max(1, 50 / n)) : o.value === "done" && !T ? 2 : 1, i = Math.min(100, e - le);
			le = e, ce += (r - ce) * (1 - Math.exp(-i / 160));
			let a = o.value === "drinking" && !I.over ? I.angle : 0;
			ve += (a - ve) * (1 - Math.exp(-i / (I.over ? 170 : 40))), ye += (Number(o.value === "drinking" && a > 4) - ye) * (1 - Math.exp(-i / 150));
			let s = f.value, u = s?.getContext("2d");
			if (!s || !u) return;
			let p = Math.min(2, window.devicePixelRatio || 1), m = Math.round(s.clientWidth * p), v = Math.round(s.clientHeight * p);
			(s.width !== m || s.height !== v) && (s.width = m, s.height = v);
			let y = !hw(), b = nt.bottom ? 1 - Math.exp(-i / 120) : 1;
			nt.top += ((y ? et.value?.offsetHeight ?? 0 : 0) - nt.top) * b, nt.bottom += ((y ? tt.value?.offsetHeight ?? 0 : 0) - nt.bottom) * b;
			let x = v - nt.bottom * p, S = Math.min(m / 360, x / 470);
			u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, m, v), at?.lost() && (at = void 0, ot.value = !1, ++lt.value < 6 && _i(ut));
			let C = o.value === "loading" ? _w : xe;
			Ee = N.value.surfaceOf(N.value.volumeOf(C), ve, Ee || 7.5);
			let w = o.value === "drinking" ? I.flow - 60 : 0;
			B += ((w > 0 ? Math.min(1, .3 + w / 120) : 0) - B) * (1 - Math.exp(-i / 70));
			let ne = B > .02 ? B : 0, A = (e - te) / 1e3, j = o.value === "done" && !T && A < 1.3 ? .13 * Math.exp(-A * 2.4) * Math.sin(A * 13) * (1 - A / 1.3) : 0;
			ee.play(e, o.value === "drinking" ? .4 : 1);
			let ae = Math.min(1, Math.max(0, (e - O) / 260)) * Math.min(1, Math.max(0, (O + k - e) / 500)), se = at?.check();
			if (se === "failed" && (at = void 0, ot.value = !1), st.value = se === "preparing", at?.draw({
				shape: N.value,
				width: s.clientWidth,
				height: s.clientHeight,
				top: nt.top,
				bottom: nt.bottom,
				middle: o.value === "done" ? xe / 100 * 15 : Ee,
				foam: o.value === "done" ? 1.1 : I.foam,
				angle: ve,
				raise: ye,
				grip: ye,
				spill: ne,
				rock: j,
				flow: Math.min(1, I.flow / 60),
				drank: I.drank,
				lace: o.value === "done" ? 1 : Math.min(1, I.drank / 50),
				stir: o.value === "done" ? .2 : .5,
				dizzy: o.value === "drinking" ? 1 - Se.value : 0,
				time: e,
				calm: T,
				toast: ae,
				side: o.value === "done" ? {
					size: S / p * 22 * ce,
					y: x / p - (470 - eE) * (S / p)
				} : void 0
			}), at && o.value !== "done") return;
			if (o.value !== "done") {
				CT(u, {
					shape: N.value,
					width: m,
					height: v,
					level: C,
					middle: Ee / 15 * 100,
					angle: ve,
					raise: ye,
					flow: Math.min(1, I.flow / 60),
					spill: ne,
					dizzy: o.value === "drinking" ? 1 - Se.value : 0,
					time: e,
					calm: T
				});
				return;
			}
			if (u.setTransform(S, 0, 0, S, (m - 360 * S) / 2, x - 470 * S), u.translate(180, eE), u.scale(ce, ce), u.translate(-180, -eE), at ? g.value && iE(u) : rE(u, {
				shape: N.value,
				level: xe,
				stir: Math.exp(-(e - te) / 260),
				reveal: g.value,
				time: e
			}), !g.value) return;
			let de = t.map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 16 || e.mine);
			u.setTransform(S, 0, 0, S, (m - 360 * S) / 2, x - 470 * S), nE(u, de.reverse().slice(0, re).map((e) => ({
				name: e.mine ? "You" : e.name,
				level: 62 + e.offBy,
				mine: e.mine,
				place: e.place,
				dim: _.value !== void 0 && _.value !== e.place - 1
			})), ce, Math.max(0, (nt.top * p - (x - 470 * S)) / S));
		}
		let an;
		return _o(() => {
			an = pw("#22120a"), ut(), gt(), dt = requestAnimationFrame(rn), document.addEventListener("visibilitychange", nn), document.addEventListener("keydown", wt), document.addEventListener("keyup", wt);
		}), bo(() => {
			an?.(), cancelAnimationFrame(dt), document.removeEventListener("visibilitychange", nn), document.removeEventListener("keydown", wt), document.removeEventListener("keyup", wt), clearTimeout(A), E.close(), at?.close();
		}), (e, t) => (W(), G("div", sD, [
			K("div", {
				ref_key: "bar",
				ref: et,
				class: P(["relative z-50 transition-opacity duration-300 lg:col-start-2 lg:row-start-1 lg:bg-white", rt.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [(W(), eu(e_, {
				key: S.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: H(E),
				game: {
					...H(gw),
					id: uO
				},
				"how-to": n,
				quiet: o.value !== "ready" && !(o.value === "done" && g.value)
			}, {
				default: ia(() => [as(e.$slots, "header", {}, () => [t[3] ||= K("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Split the G", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), H(v)?.data ? (W(), eu(_E, {
				key: 0,
				pot: H(v).data.pot,
				best: b.value,
				place: g.value ? u.value : 0,
				poured: c.value?.poured ?? 0,
				onClub: t[0] ||= (e) => x.value = !0
			}, null, 8, [
				"pot",
				"best",
				"place",
				"poured"
			])) : Y("", !0)], 2),
			x.value && H(v) ? (W(), eu(og, {
				key: 0,
				club: H(v),
				onClose: t[1] ||= (e) => x.value = !1,
				onHowTo: C
			}, null, 8, ["club"])) : Y("", !0),
			q(rg, { keys: "Hold Space, tip with ↑ and ↓, let go to stop" }),
			K("div", {
				ref_key: "stage",
				ref: p,
				class: "touch-none overflow-hidden select-none max-lg:absolute max-lg:inset-0 lg:relative lg:min-h-0 lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] lg:border-black",
				onPointerdown: t[2] ||= sm((e) => bt(e), ["prevent"]),
				onPointermove: xt,
				onPointerup: St,
				onPointercancel: St
			}, [
				aa((W(), G("canvas", {
					key: lt.value,
					ref_key: "realCanvas",
					ref: ct,
					class: "absolute inset-0 block h-full w-full",
					"aria-hidden": "true"
				})), [[lf, ot.value]]),
				K("canvas", {
					ref_key: "canvas",
					ref: f,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": o.value === "done" ? "A pint glass with a G on it" : "A pint in your hand, seen through your own eyes"
				}, null, 8, cD),
				o.value === "waiting" ? (W(), G("p", lD, " Hold, and slide up to drink ")) : Y("", !0),
				ne.value ? aa((W(), G("p", uD, [J(z(ne.value), 1)])), [[H(ih), ne.value]]) : Y("", !0),
				q(ah, {
					ref_key: "confetti",
					ref: m
				}, null, 512)
			], 544),
			K("div", {
				ref_key: "panel",
				ref: tt,
				class: P(["relative z-10 flex shrink-0 items-center justify-center px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:h-72 lg:bg-white flat:h-auto flat:min-h-52 flat:pt-0 flat:pb-1", [!it.value && "max-lg:bg-linear-to-t max-lg:from-black/80 max-lg:to-transparent max-lg:pt-10 max-lg:text-white", rt.value && "pointer-events-none max-lg:min-h-24"]])
			}, [K("div", {
				class: P(["w-full max-w-sm", it.value && "max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-3 max-lg:shadow-cartoon"]),
				"aria-live": "polite"
			}, [
				o.value === "done" && l.value && !g.value ? (W(), G("p", dD, z(h.value.toFixed(2)) + "%", 1)) : o.value === "done" && l.value ? (W(), G(U, { key: 1 }, [
					aa((W(), G("h2", fD, [J(z(ft.value) + " " + z(l.value.score.toFixed(2)) + "%", 1)])), [[H(ih), ft.value]]),
					K("p", pD, z(pt.value) + z(pt.value.endsWith(".") ? "" : ".") + " " + z(l.value.shirt > 4 ? `${l.value.shirt} ml on your shirt.` : "") + " " + z(u.value === 1 && l.value.score ? "You're in the lead!" : `${mt(u.value)} of ${c.value.board.length} so far.`) + " " + z(y(u.value - 1) ? `Worth ${y(u.value - 1)} coins if it holds.` : ""), 1),
					K("p", mD, [q(fE, {
						name: "trophy",
						class: "size-4"
					}), J("Best ever: " + z(b.value.toFixed(2)) + "%" + z(b.value && l.value.score >= b.value ? " (new!)" : ""), 1)]),
					K("ol", { class: P(["mt-2 [@media(max-height:600px)]:hidden touch-pan-y overflow-y-auto overscroll-contain rounded-xl border-[3px] border-black text-left", c.value.redo ? "max-h-14 [@media(min-height:700px)]:max-h-29" : "max-h-28 [@media(min-height:700px)]:max-h-39"]) }, [(W(!0), G(U, null, is(c.value.board, (e, t) => aa((W(), G("li", {
						key: t,
						class: "border-t border-black/10 first:border-t-0"
					}, [K("button", {
						type: "button",
						class: P(["flex min-h-9 w-full items-center gap-2 px-3 text-left text-sm font-bold", e.mine ? "bg-yellowy" : _.value === t && "bg-black/10"]),
						"aria-pressed": _.value === t,
						onClick: (e) => _.value = _.value === t ? void 0 : t
					}, [
						K("span", gD, z([
							"🥇",
							"🥈",
							"🥉"
						][t] ?? t + 1), 1),
						K("span", _D, z(e.mine ? "You" : e.name), 1),
						y(t) ? (W(), G("span", vD, "+" + z(y(t)), 1)) : Y("", !0),
						K("span", yD, z(e.score.toFixed(2)) + "%", 1)
					], 10, hD)])), [[a, e.mine]])), 128))], 2),
					c.value.redo ? (W(), G("div", bD, [K("select", {
						value: de.value,
						"aria-label": "Glass, for testing",
						class: "min-h-11 w-32 max-[359px]:w-24 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-2 text-base font-black",
						onChange: F
					}, [(W(!0), G(U, null, is(H(nT), (e, t) => (W(), G("option", {
						key: e.name,
						value: t
					}, z(e.name), 9, SD))), 128))], 40, xD), K("button", {
						type: "button",
						class: "flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl border-[3px] border-black bg-greeny font-black whitespace-nowrap shadow-cartoon max-[359px]:text-sm active:translate-y-0.5",
						"data-key": "Space",
						onClick: vt
					}, [q(fE, {
						name: "again",
						class: "size-5"
					}), t[4] ||= J("Drink another ", -1)])])) : (W(), G("p", CD, "Next pint in " + z(d.value), 1))
				], 64)) : o.value === "ready" || o.value === "starting" ? (W(), G(U, { key: 2 }, [
					t[6] ||= K("h2", { class: "pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] uppercase" }, "Split the G", -1),
					K("p", wD, z(c.value?.redo ? "" : `Today's glass: ${N.value.name}. `) + "Get the black line across the middle of the G, in one go. " + z(H(v)?.data ? "The 3 closest share the jackpot at midnight." : "A last mouthful goes down after you stop."), 1),
					c.value?.redo ? (W(), G("label", TD, [t[5] ||= J(" Glass (testing) ", -1), K("select", {
						value: de.value,
						disabled: o.value === "starting",
						class: "min-h-11 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-3 text-base font-black text-black",
						onChange: F
					}, [(W(!0), G(U, null, is(H(nT), (e, t) => (W(), G("option", {
						key: e.name,
						value: t
					}, z(e.name), 9, eO))), 128))], 40, ED)])) : (W(), G("p", tO, z(c.value?.poured ? `${c.value.poured} drank theirs today. Drink yours to see where they landed.` : "Be the first to drink today."), 1)),
					w.value && !c.value?.redo ? (W(), G("p", nO, "Last time: " + z(w.value), 1)) : c.value?.champion && !c.value.redo ? (W(), G("p", rO, " Yesterday's winner: " + z(c.value.champion.name) + ", " + z(c.value.champion.score.toFixed(2)) + "% ", 1)) : Y("", !0)
				], 64)) : o.value === "loading" && !s.value ? (W(), G("p", iO, "Loading…")) : o.value === "waiting" ? (W(), G("p", aO, "Your glass: " + z(N.value.name) + ". Ready when you are.", 1)) : o.value === "drinking" && (R.value || Ce.value === "you") ? (W(), G("p", oO, z(Se.value < .3 ? "Out of air…" : "Let go to stop"), 1)) : o.value === "drinking" || o.value === "saving" ? (W(), G("p", {
					key: 6,
					class: P(Ce.value === "you" ? "font-bold" : "font-tusker-7600 text-3xl uppercase")
				}, z(Te[Ce.value]), 3)) : Y("", !0),
				s.value ? (W(), G("p", sO, z(s.value), 1)) : Y("", !0),
				o.value === "ready" || o.value === "starting" ? (W(), G("button", {
					key: 8,
					type: "button",
					class: "mt-3 h-16 w-full rounded-2xl border-[3px] border-black flex items-center justify-center gap-2 bg-greeny font-tusker-7600 text-2xl whitespace-nowrap text-black max-[359px]:text-xl shadow-cartoon active:translate-y-0.5 disabled:opacity-60",
					disabled: o.value === "starting" || st.value,
					"data-key": "Space",
					onClick: vt
				}, [q(fE, {
					name: "play",
					class: "size-6"
				}), K("span", lO, z(st.value ? "Pouring…" : "Grab today's pint"), 1)], 8, cO)) : o.value === "unsaved" ? (W(), G("button", {
					key: 9,
					type: "button",
					class: "mt-3 w-full rounded-2xl border-[3px] border-black bg-yellowy px-4 py-2.5 text-lg font-black shadow-cartoon active:translate-y-0.5",
					onClick: Et
				}, " Send my gulp again ")) : Y("", !0),
				o.value === "unsaved" ? (W(), G("button", {
					key: 10,
					type: "button",
					class: "mt-1 min-h-11 w-full font-black",
					onClick: en
				}, "Start over")) : Y("", !0)
			], 2)], 2)
		]));
	}
}), fO = { class: "flex items-center gap-2 px-2 pt-[max(0.25rem,env(safe-area-inset-top))] pb-1.5" }, pO = { class: "min-w-0 flex-1 truncate pt-[0.12em] text-center font-tusker-7600 text-xl leading-[1.15] uppercase sm:text-2xl flat:text-[1.05rem]" }, mO = /* @__PURE__ */ to({
	__name: "GameBar",
	props: { title: {} },
	emits: ["quit"],
	setup(e) {
		return (t, n) => (W(), G("header", fO, [
			K("a", {
				href: "/games",
				"aria-label": "Quit, back to the games",
				class: "flex min-h-11 shrink-0 items-center gap-1.5 rounded-[0.875rem] border-[3px] border-black bg-white px-3 font-tusker-7600 text-lg whitespace-nowrap uppercase shadow-[2px_2px_0_0_#000] active:translate-y-0.5",
				onClick: n[0] ||= sm((e) => t.$emit("quit"), ["exact", "prevent"])
			}, [...n[1] ||= [K("svg", {
				viewBox: "0 0 24 24",
				class: "size-5",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "3",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [K("path", { d: "m12 19-7-7 7-7M19 12H5" })], -1), K("span", { class: "pt-[0.12em] leading-[1.15]" }, "Quit", -1)]]),
			K("h1", pO, z(e.title), 1),
			n[2] ||= K("span", { class: "w-11 shrink-0" }, null, -1)
		]));
	}
}), hO = {
	key: 1,
	class: "flex h-svh flex-col"
}, gO = {
	key: 0,
	class: "m-auto w-full max-w-sm p-4 text-center"
}, _O = {
	role: "alert",
	class: "rounded-2xl border-[3px] border-black bg-bluey p-5 shadow-cartoon"
}, vO = { class: "font-tusker-7600 text-3xl uppercase" }, yO = { class: "mt-1 font-bold" }, bO = /* @__PURE__ */ to({
	__name: "GameRoot",
	props: {
		page: { type: [Object, Function] },
		pageProps: {},
		title: {},
		check: { type: Function }
	},
	emits: ["quit"],
	setup(e) {
		let t = e, n = /* @__PURE__ */ V("checking"), r = /* @__PURE__ */ V("");
		async function i() {
			n.value = "checking";
			try {
				await t.check(), n.value = "ready";
			} catch (e) {
				r.value = e.message, n.value = "failed";
			}
		}
		i();
		function a(e) {
			e.key === "Escape" && [...document.querySelectorAll("[role=dialog] button")].reverse().find((e) => /^(Close|No thanks|Let's go!)$/.test(e.textContent.trim()))?.click();
		}
		return _o(() => document.addEventListener("keydown", a)), bo(() => document.removeEventListener("keydown", a)), (t, a) => n.value === "ready" ? (W(), eu(ts(e.page), F(lu({ key: 0 }, e.pageProps)), {
			header: ia(() => [q(mO, {
				title: e.title,
				onQuit: a[0] ||= (e) => t.$emit("quit")
			}, null, 8, ["title"])]),
			_: 1
		}, 16)) : (W(), G("div", hO, [q(mO, {
			title: e.title,
			onQuit: a[1] ||= (e) => t.$emit("quit")
		}, null, 8, ["title"]), n.value === "failed" ? (W(), G("div", gO, [K("div", _O, [
			K("h2", vO, z(e.title) + " can't start", 1),
			K("p", yO, z(r.value), 1),
			K("button", {
				type: "button",
				class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
				onClick: i
			}, " Try again ")
		])])) : Y("", !0)]));
	}
}), xO = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:\"\";--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%}}}@layer theme{:root,:host{--color-red-700:oklch(50.5% .213 27.518);--color-emerald-700:oklch(50.8% .118 165.612);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--text-6xl:3.75rem;--text-6xl--line-height:1;--text-7xl:4.5rem;--text-7xl--line-height:1;--text-8xl:6rem;--text-8xl--line-height:1;--font-weight-normal:400;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--radius-3xl:1.5rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--color-yellowy:#ffe927;--color-bluey:#70acfe;--color-greeny:#5fd0b4;--color-pinky:#ff9cdd;--color-orangey:#ffa24b;--color-purpley:#c891f3;--color-reddy:#ff6161;--color-gold:#ffc233;--font-tusker-7600:tusker-7600, Impact, sans-serif}}@layer base,components;@layer utilities{.\\[container-type\\:inline-size\\]{container-type:inline-size}.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-x-2{inset-inline:calc(var(--spacing) * 2)}.inset-x-3{inset-inline:calc(var(--spacing) * 3)}.top-0{top:0}.top-1\\/2{top:50%}.top-1\\/3{top:33.3333%}.top-2{top:calc(var(--spacing) * 2)}.top-6{top:calc(var(--spacing) * 6)}.top-20{top:calc(var(--spacing) * 20)}.top-\\[16\\%\\]{top:16%}.top-\\[36\\%\\]{top:36%}.top-\\[38\\%\\]{top:38%}.top-\\[42\\%\\]{top:42%}.top-\\[47\\%\\]{top:47%}.top-\\[50\\.4\\%\\]{top:50.4%}.top-\\[calc\\(100\\%-3px\\)\\]{top:calc(100% - 3px)}.top-full{top:100%}.right-2{right:calc(var(--spacing) * 2)}.right-3{right:calc(var(--spacing) * 3)}.-bottom-\\[6\\%\\]{bottom:-6%}.-bottom-\\[12\\%\\]{bottom:-12%}.bottom-0{bottom:0}.bottom-2{bottom:calc(var(--spacing) * 2)}.bottom-3{bottom:calc(var(--spacing) * 3)}.bottom-10{bottom:calc(var(--spacing) * 10)}.bottom-20{bottom:calc(var(--spacing) * 20)}.bottom-\\[8\\%\\]{bottom:8%}.bottom-\\[36\\%\\]{bottom:36%}.bottom-full{bottom:100%}.-left-\\[7\\%\\]{left:-7%}.-left-\\[14\\%\\]{left:-14%}.left-0{left:0}.left-2{left:calc(var(--spacing) * 2)}.left-3{left:calc(var(--spacing) * 3)}.left-4{left:calc(var(--spacing) * 4)}.left-\\[32\\.7\\%\\]{left:32.7%}.left-\\[56\\%\\]{left:56%}.left-\\[62\\%\\]{left:62%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.col-start-2{grid-column-start:2}.row-start-3{grid-row-start:3}.m-auto{margin:auto}.-mx-2{margin-inline:calc(var(--spacing) * -2)}.mx-2{margin-inline:calc(var(--spacing) * 2)}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-4{margin-inline:calc(var(--spacing) * 4)}.mx-auto{margin-inline:auto}.-mt-\\[0\\.1em\\]{margin-top:-.1em}.-mt-\\[0\\.2em\\]{margin-top:-.2em}.-mt-\\[0\\.15em\\]{margin-top:-.15em}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-auto{margin-top:auto}.-mb-1{margin-bottom:calc(var(--spacing) * -1)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-14{margin-bottom:calc(var(--spacing) * 14)}.-ml-1{margin-left:calc(var(--spacing) * -1)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.table{display:table}.aspect-\\[10\\/9\\]{aspect-ratio:10/9}.aspect-square{aspect-ratio:1}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-10{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.size-13{width:calc(var(--spacing) * 13);height:calc(var(--spacing) * 13)}.size-14{width:calc(var(--spacing) * 14);height:calc(var(--spacing) * 14)}.size-\\[0\\.83em\\]{width:.83em;height:.83em}.h-2{height:calc(var(--spacing) * 2)}.h-3{height:calc(var(--spacing) * 3)}.h-5{height:calc(var(--spacing) * 5)}.h-9{height:calc(var(--spacing) * 9)}.h-11{height:calc(var(--spacing) * 11)}.h-13{height:calc(var(--spacing) * 13)}.h-14{height:calc(var(--spacing) * 14)}.h-16{height:calc(var(--spacing) * 16)}.h-18{height:calc(var(--spacing) * 18)}.h-20{height:calc(var(--spacing) * 20)}.h-28{height:calc(var(--spacing) * 28)}.h-46{height:calc(var(--spacing) * 46)}.h-52{height:calc(var(--spacing) * 52)}.h-56{height:calc(var(--spacing) * 56)}.h-60{height:calc(var(--spacing) * 60)}.h-\\[1\\.9rem\\]{height:1.9rem}.h-\\[88\\%\\]{height:88%}.h-\\[88svh\\]{height:88svh}.h-\\[118\\%\\]{height:118%}.h-\\[min\\(78\\%\\,19rem\\)\\]{height:min(78%,19rem)}.h-full{height:100%}.h-svh{height:100svh}.max-h-14{max-height:calc(var(--spacing) * 14)}.max-h-28{max-height:calc(var(--spacing) * 28)}.max-h-\\[88svh\\]{max-height:88svh}.max-h-full{max-height:100%}.min-h-0{min-height:0}.min-h-9{min-height:calc(var(--spacing) * 9)}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-12{min-height:calc(var(--spacing) * 12)}.min-h-13{min-height:calc(var(--spacing) * 13)}.min-h-14{min-height:calc(var(--spacing) * 14)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-14{width:calc(var(--spacing) * 14)}.w-16{width:calc(var(--spacing) * 16)}.w-18{width:calc(var(--spacing) * 18)}.w-20{width:calc(var(--spacing) * 20)}.w-32{width:calc(var(--spacing) * 32)}.w-\\[22\\%\\]{width:22%}.w-\\[28\\%\\]{width:28%}.w-\\[46\\%\\]{width:46%}.w-auto{width:auto}.w-fit{width:fit-content}.w-full{width:100%}.max-w-60{max-width:calc(var(--spacing) * 60)}.max-w-\\[25rem\\]{max-width:25rem}.max-w-\\[85\\%\\]{max-width:85%}.max-w-\\[92\\%\\]{max-width:92%}.max-w-\\[94\\%\\]{max-width:94%}.max-w-full{max-width:100%}.max-w-md{max-width:var(--container-md)}.max-w-none{max-width:none}.max-w-sm{max-width:var(--container-sm)}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-14{min-width:calc(var(--spacing) * 14)}.min-w-40{min-width:calc(var(--spacing) * 40)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.basis-full{flex-basis:100%}.table-fixed{table-layout:fixed}.origin-\\[10\\%_60\\%\\]{transform-origin:10% 60%}.origin-\\[15\\%_110\\%\\]{transform-origin:15% 110%}.origin-bottom{transform-origin:bottom}.origin-left{transform-origin:0}.origin-top{transform-origin:top}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-3{--tw-translate-y:calc(var(--spacing) * -3);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-50{--tw-scale-x:50%;--tw-scale-y:50%;--tw-scale-z:50%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-pointer{cursor:pointer}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.\\[appearance\\:textfield\\]{appearance:textfield}.auto-cols-fr{grid-auto-columns:minmax(0,1fr)}.grid-flow-col{grid-auto-flow:column}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.grid-cols-11{grid-template-columns:repeat(11,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}:where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.divide-y-2>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(2px * var(--tw-divide-y-reverse));border-bottom-width:calc(2px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-black\\/10>:not(:last-child)){border-color:#0000001a}@supports (color:color-mix(in lab, red, red)){:where(.divide-black\\/10>:not(:last-child)){border-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\\[0\\.875rem\\]{border-radius:.875rem}.rounded-\\[1\\.4rem\\]{border-radius:1.4rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-3xl{border-top-left-radius:var(--radius-3xl);border-top-right-radius:var(--radius-3xl)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.border-x-4{border-inline-style:var(--tw-border-style);border-inline-width:4px}.border-y-\\[3px\\]{border-block-style:var(--tw-border-style);border-block-width:3px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-t-\\[3px\\]{border-top-style:var(--tw-border-style);border-top-width:3px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\\[\\#8a4f2a\\]\\/25{border-color:oklab(48.9462% .0593914 .0733466/.25)}.border-black{border-color:var(--color-black)}.border-black\\/10{border-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.border-black\\/10{border-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.border-black\\/40{border-color:#0006}@supports (color:color-mix(in lab, red, red)){.border-black\\/40{border-color:color-mix(in oklab, var(--color-black) 40%, transparent)}}.border-transparent{border-color:#0000}.bg-\\[\\#0d1b46\\]{background-color:#0d1b46}.bg-\\[\\#1f2560\\]{background-color:#1f2560}.bg-\\[\\#2a1250\\]{background-color:#2a1250}.bg-\\[\\#2f7d5b\\]{background-color:#2f7d5b}.bg-\\[\\#6a1f8c\\]{background-color:#6a1f8c}.bg-\\[\\#8a4f2a\\]{background-color:#8a4f2a}.bg-\\[\\#160a3d\\]{background-color:#160a3d}.bg-\\[\\#12082f\\]{background-color:#12082f}.bg-\\[\\#ffb45e\\]{background-color:#ffb45e}.bg-\\[\\#fff1cf\\]{background-color:#fff1cf}.bg-black{background-color:var(--color-black)}.bg-black\\/5{background-color:#0000000d}@supports (color:color-mix(in lab, red, red)){.bg-black\\/5{background-color:color-mix(in oklab, var(--color-black) 5%, transparent)}}.bg-black\\/10{background-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.bg-black\\/10{background-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab, red, red)){.bg-black\\/40{background-color:color-mix(in oklab, var(--color-black) 40%, transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-bluey{background-color:var(--color-bluey)}.bg-gold{background-color:var(--color-gold)}.bg-greeny{background-color:var(--color-greeny)}.bg-orangey{background-color:var(--color-orangey)}.bg-pinky{background-color:var(--color-pinky)}.bg-purpley{background-color:var(--color-purpley)}.bg-reddy{background-color:var(--color-reddy)}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/20{background-color:#fff3}@supports (color:color-mix(in lab, red, red)){.bg-white\\/20{background-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.bg-white\\/25{background-color:#ffffff40}@supports (color:color-mix(in lab, red, red)){.bg-white\\/25{background-color:color-mix(in oklab, var(--color-white) 25%, transparent)}}.bg-yellowy{background-color:var(--color-yellowy)}.bg-\\[repeating-conic-gradient\\(\\#ffe927_0_12deg\\,\\#ff9c2e_12deg_24deg\\)\\]{background-image:repeating-conic-gradient(#ffe927 0 12deg,#ff9c2e 12deg 24deg)}.\\[mask-image\\:radial-gradient\\(\\#000_25\\%\\,transparent_68\\%\\)\\]{-webkit-mask-image:radial-gradient(#000 25%,#0000 68%);mask-image:radial-gradient(#000 25%,#0000 68%)}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.object-top{object-position:top}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.pt-1{padding-top:var(--spacing)}.pt-1\\.5{padding-top:calc(var(--spacing) * 1.5)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-2\\.5{padding-top:calc(var(--spacing) * 2.5)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-\\[0\\.2em\\]{padding-top:.2em}.pt-\\[0\\.3em\\]{padding-top:.3em}.pt-\\[0\\.12em\\]{padding-top:.12em}.pt-\\[0\\.15em\\]{padding-top:.15em}.pt-\\[0\\.25em\\]{padding-top:.25em}.pt-\\[0\\.32em\\]{padding-top:.32em}.pt-\\[max\\(0\\.25rem\\,env\\(safe-area-inset-top\\)\\)\\]{padding-top:max(.25rem, env(safe-area-inset-top))}.pr-3{padding-right:calc(var(--spacing) * 3)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-\\[calc\\(1rem\\+env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:calc(1rem + env(safe-area-inset-bottom))}.pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.pb-\\[max\\(0\\.75rem\\,env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:max(.75rem, env(safe-area-inset-bottom))}.pl-1{padding-left:var(--spacing)}.pl-3{padding-left:calc(var(--spacing) * 3)}.pl-4{padding-left:calc(var(--spacing) * 4)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-tusker-7600{font-family:var(--font-tusker-7600)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[1\\.7rem\\]{font-size:1.7rem}.text-\\[2\\.6rem\\]{font-size:2.6rem}.text-\\[2rem\\]{font-size:2rem}.text-\\[7rem\\]{font-size:7rem}.text-\\[9rem\\]{font-size:9rem}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[clamp\\(2rem\\,11vw\\,3rem\\)\\]{font-size:clamp(2rem,11vw,3rem)}.text-\\[min\\(3rem\\,13vw\\)\\]{font-size:min(3rem,13vw)}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.leading-\\[1\\.1\\]{--tw-leading:1.1;line-height:1.1}.leading-\\[1\\.05\\]{--tw-leading:1.05;line-height:1.05}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.leading-\\[1\\.15\\]{--tw-leading:1.15;line-height:1.15}.leading-\\[1\\.25\\]{--tw-leading:1.25;line-height:1.25}.leading-\\[1\\.45\\]{--tw-leading:1.45;line-height:1.45}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.whitespace-nowrap{white-space:nowrap}.text-black{color:var(--color-black)}.text-black\\/60{color:#0009}@supports (color:color-mix(in lab, red, red)){.text-black\\/60{color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.text-black\\/70{color:#000000b3}@supports (color:color-mix(in lab, red, red)){.text-black\\/70{color:color-mix(in oklab, var(--color-black) 70%, transparent)}}.text-emerald-700{color:var(--color-emerald-700)}.text-red-700{color:var(--color-red-700)}.text-white{color:var(--color-white)}.text-white\\/80{color:#fffc}@supports (color:color-mix(in lab, red, red)){.text-white\\/80{color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.text-yellowy{color:var(--color-yellowy)}.uppercase{text-transform:uppercase}.ordinal{--tw-ordinal:ordinal;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline{text-decoration-line:underline}.opacity-0{opacity:0}.opacity-25{opacity:.25}.opacity-30{opacity:.3}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[2px_2px_0_0_\\#000\\]{--tw-shadow:2px 2px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-\\[\\#8a4f2a\\]{--tw-ring-color:#8a4f2a}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.brightness-0{--tw-brightness:brightness(0%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[top\\]{transition-property:top;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.will-change-transform{will-change:transform}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.select-text{-webkit-user-select:text;user-select:text}.\\[-webkit-tap-highlight-color\\:transparent\\]{-webkit-tap-highlight-color:transparent}.\\[-webkit-text-stroke\\:5px_\\#000\\]{-webkit-text-stroke:5px #000}.\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}.\\[-webkit-text-stroke\\:9px_\\#000\\]{-webkit-text-stroke:9px #000}.\\[-webkit-text-stroke\\:10px_\\#000\\]{-webkit-text-stroke:10px #000}.\\[-webkit-text-stroke\\:12px_\\#000\\]{-webkit-text-stroke:12px #000}.\\[-webkit-touch-callout\\:none\\]{-webkit-touch-callout:none}.\\[paint-order\\:stroke_fill\\]{paint-order:stroke fill}.ring-inset{--tw-ring-inset:inset}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:-inset-2:after{content:var(--tw-content);inset:calc(var(--spacing) * -2)}.after\\:inset-x-0:after{content:var(--tw-content);inset-inline:0}.after\\:-inset-y-2:after{content:var(--tw-content);inset-block:calc(var(--spacing) * -2)}.first\\:rounded-t-xl:first-child{border-top-left-radius:var(--radius-xl);border-top-right-radius:var(--radius-xl)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.last\\:rounded-b-xl:last-child{border-bottom-right-radius:var(--radius-xl);border-bottom-left-radius:var(--radius-xl)}.active\\:translate-y-0\\.5:active{--tw-translate-y:calc(var(--spacing) * .5);translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-90:active{--tw-scale-x:90%;--tw-scale-y:90%;--tw-scale-z:90%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}@media not all and (width>=359px){.max-\\[359px\\]\\:h-6{height:calc(var(--spacing) * 6)}.max-\\[359px\\]\\:w-24{width:calc(var(--spacing) * 24)}.max-\\[359px\\]\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.max-\\[359px\\]\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.max-\\[359px\\]\\:text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.max-\\[359px\\]\\:text-\\[0\\.68rem\\]{font-size:.68rem}.max-\\[359px\\]\\:text-\\[1\\.7rem\\]{font-size:1.7rem}.max-\\[359px\\]\\:text-\\[1\\.35rem\\]{font-size:1.35rem}}@media (width>=40rem){.sm\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.sm\\:text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}}@media (width>=64rem),(orientation:landscape) and (height<=30rem){.lg\\:relative{position:relative}.lg\\:static{position:static}.lg\\:bottom-3{bottom:calc(var(--spacing) * 3)}.lg\\:bottom-10{bottom:calc(var(--spacing) * 10)}.lg\\:col-start-1{grid-column-start:1}.lg\\:col-start-2{grid-column-start:2}.lg\\:row-span-full{grid-row:1/-1}.lg\\:row-start-1{grid-row-start:1}.lg\\:row-start-2{grid-row-start:2}.lg\\:row-start-4{grid-row-start:4}.lg\\:mx-auto{margin-inline:auto}.lg\\:mt-8{margin-top:calc(var(--spacing) * 8)}.lg\\:mt-10{margin-top:calc(var(--spacing) * 10)}.lg\\:mb-2{margin-bottom:calc(var(--spacing) * 2)}.lg\\:block{display:block}.lg\\:grid{display:grid}.lg\\:hidden{display:none}.lg\\:h-52{height:calc(var(--spacing) * 52)}.lg\\:h-72{height:calc(var(--spacing) * 72)}.lg\\:h-\\[80svh\\]{height:80svh}.lg\\:min-h-0{min-height:0}.lg\\:grid-cols-\\[minmax\\(0\\,1fr\\)_26rem\\]{grid-template-columns:minmax(0,1fr) 26rem}.lg\\:grid-rows-\\[auto_auto_minmax\\(0\\,1fr\\)_auto\\]{grid-template-rows:auto auto minmax(0,1fr) auto}.lg\\:flex-row{flex-direction:row}.lg\\:items-center{align-items:center}.lg\\:justify-center{justify-content:center}.lg\\:gap-3{gap:calc(var(--spacing) * 3)}.lg\\:rounded-3xl{border-radius:var(--radius-3xl)}.lg\\:rounded-b-3xl{border-bottom-right-radius:var(--radius-3xl);border-bottom-left-radius:var(--radius-3xl)}.lg\\:border-y-0{border-block-style:var(--tw-border-style);border-block-width:0}.lg\\:border-t-0{border-top-style:var(--tw-border-style);border-top-width:0}.lg\\:border-r-\\[3px\\]{border-right-style:var(--tw-border-style);border-right-width:3px}.lg\\:border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.lg\\:border-black{border-color:var(--color-black)}.lg\\:bg-white{background-color:var(--color-white)}.lg\\:px-4{padding-inline:calc(var(--spacing) * 4)}.lg\\:py-4{padding-block:calc(var(--spacing) * 4)}.lg\\:pb-2{padding-bottom:calc(var(--spacing) * 2)}.lg\\:pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.lg\\:text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.lg\\:text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.lg\\:text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.lg\\:text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}}@media (width<=63.99rem) and (orientation:portrait),(width<=63.99rem) and (height>=30.01rem){.max-lg\\:pointer-events-none{pointer-events:none}.max-lg\\:absolute{position:absolute}.max-lg\\:inset-0{inset:0}.max-lg\\:inset-x-3{inset-inline:calc(var(--spacing) * 3)}.max-lg\\:bottom-full{bottom:100%}.max-lg\\:mt-auto{margin-top:auto}.max-lg\\:hidden{display:none}.max-lg\\:min-h-24{min-height:calc(var(--spacing) * 24)}.max-lg\\:rounded-\\[20px\\]{border-radius:20px}.max-lg\\:border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.max-lg\\:border-black{border-color:var(--color-black)}.max-lg\\:border-transparent{border-color:#0000}.max-lg\\:bg-white{background-color:var(--color-white)}.max-lg\\:bg-linear-to-t{--tw-gradient-position:to top}@supports (background-image:linear-gradient(in lab, red, red)){.max-lg\\:bg-linear-to-t{--tw-gradient-position:to top in oklab}}.max-lg\\:bg-linear-to-t{background-image:linear-gradient(var(--tw-gradient-stops))}.max-lg\\:from-black\\/80{--tw-gradient-from:#000c}@supports (color:color-mix(in lab, red, red)){.max-lg\\:from-black\\/80{--tw-gradient-from:color-mix(in oklab, var(--color-black) 80%, transparent)}}.max-lg\\:from-black\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.max-lg\\:to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.max-lg\\:p-2\\.5{padding:calc(var(--spacing) * 2.5)}.max-lg\\:p-3{padding:calc(var(--spacing) * 3)}.max-lg\\:pt-10{padding-top:calc(var(--spacing) * 10)}.max-lg\\:text-white{color:var(--color-white)}.max-lg\\:opacity-0{opacity:0}.max-lg\\:shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.max-lg\\:\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}}@media (width<=63.99rem) and (orientation:landscape) and (height<=30rem){.flat\\:mr-2{margin-right:calc(var(--spacing) * 2)}.flat\\:hidden{display:none}.flat\\:hidden\\!{display:none!important}.flat\\:inline-flex{display:inline-flex}.flat\\:h-41{height:calc(var(--spacing) * 41)}.flat\\:h-48{height:calc(var(--spacing) * 48)}.flat\\:h-auto{height:auto}.flat\\:min-h-52{min-height:calc(var(--spacing) * 52)}.flat\\:bg-white{background-color:var(--color-white)}.flat\\:pt-0{padding-top:0}.flat\\:pb-1{padding-bottom:var(--spacing)}.flat\\:pb-2{padding-bottom:calc(var(--spacing) * 2)}.flat\\:text-center{text-align:center}.flat\\:align-top{vertical-align:top}.flat\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.flat\\:text-\\[1\\.05rem\\]{font-size:1.05rem}.flat\\:text-\\[9\\.5px\\]{font-size:9.5px}}.\\[\\&_button\\]\\:cursor-pointer button{cursor:pointer}@media (width<=63.99rem) and (orientation:portrait),(width<=63.99rem) and (height>=30.01rem){.max-lg\\:\\[\\&_h1\\]\\:text-white h1{color:var(--color-white)}}.\\[\\&\\>\\*\\]\\:pointer-events-auto>*{pointer-events:auto}.\\[\\&\\>\\.h-11\\]\\:hidden>.h-11{display:none}@media (height<=600px){.\\[\\@media\\(max-height\\:600px\\)\\]\\:hidden{display:none}}@media (width<=63.99rem) and (orientation:portrait),(width<=63.99rem) and (height>=30.01rem){@media (height<=600px){.max-lg\\:\\[\\@media\\(max-height\\:600px\\)\\]\\:hidden{display:none}}@media (height<=640px){.max-lg\\:\\[\\@media\\(max-height\\:640px\\)\\]\\:mt-4{margin-top:calc(var(--spacing) * 4)}.max-lg\\:\\[\\@media\\(max-height\\:640px\\)\\]\\:text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}}@media (height<=760px){.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:flex{display:flex}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:items-center{align-items:center}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:justify-center{justify-content:center}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:gap-2{gap:calc(var(--spacing) * 2)}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}}@media (height<=860px){.max-lg\\:\\[\\@media\\(max-height\\:860px\\)\\]\\:hidden{display:none}}}@media (height>=700px){.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-39{height:calc(var(--spacing) * 39)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-72{height:calc(var(--spacing) * 72)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:max-h-29{max-height:calc(var(--spacing) * 29)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:max-h-39{max-height:calc(var(--spacing) * 39)}}}@media (width<=63.99rem) and (orientation:landscape) and (height<=30rem){[class*=_26rem\\]]{padding-right:env(safe-area-inset-right);grid-template-columns:minmax(0,1fr) 21rem}.bg-white[class*=_26rem\\]]{border-left:env(safe-area-inset-left) solid #0d1b46}[role=dialog][aria-label=\"How to play\"]{max-width:34rem}}@media (width<=63.99rem) and (orientation:landscape) and (height<=22.5rem){html{font-size:87.5%}}[role=dialog][aria-label=\"How to play\"]{max-height:calc(100svh - 2.5rem);overflow-y:auto}[role=dialog][aria-label=\"How to play\"]>button{position:sticky;bottom:0}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-pan-x{syntax:\"*\";inherits:false}@property --tw-pan-y{syntax:\"*\";inherits:false}@property --tw-pinch-zoom{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-content{syntax:\"*\";inherits:false;initial-value:\"\"}@property --tw-gradient-position{syntax:\"*\";inherits:false}@property --tw-gradient-from{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:\"*\";inherits:false}@property --tw-gradient-via-stops{syntax:\"*\";inherits:false}@property --tw-gradient-from-position{syntax:\"<length-percentage>\";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:\"<length-percentage>\";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:\"<length-percentage>\";inherits:false;initial-value:100%}", SO = {
	"split-the-g": dO,
	"nullo-crash": hb,
	"blow-the-shack": w0,
	"shack-street": fw,
	bongaroo: d5
}, CO = "https://res.cloudinary.com/dhymmbgc8/image/upload/nullos/site/images/cards", wO = `${CO}/2022/brand.webp`, TO = [
	"2022/peep",
	"alt/2022-jesse-0",
	"2024/max"
].map((e) => `${CO}/${e}.webp`), EO = Object.fromEntries(Object.entries({
	peep: "2023/peep",
	bk: "alt/keo-bird",
	manef: "2022/manef",
	thomas: "alt/2024-thomas-1",
	jesse: "alt/2023-jesse-0",
	karl: "2025/karl",
	max: "2025/max",
	charles: "2024/charles",
	sim: "2023/sim"
}).map(([e, t]) => [e, `${CO}/${t}.webp`])), ek = "/new-games/shack-street-peep.webp", tk = "/new-games/shack-street-shack.webp", nk = `${CO}/2022/jesse.webp`, rk = (e) => e === "state" ? 4e3 : e === "cashOut" ? 2500 : 8e3, ik = () => {
	throw Error("No connection to the server.");
};
function ak(e) {
	return new Proxy({}, { get: (t, n) => typeof n == "string" && !n.startsWith("__") ? async (...t) => {
		let r = await fetch("/api/new-games", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				game: e,
				call: n,
				args: t
			}),
			signal: AbortSignal.timeout?.(rk(n))
		}).catch(ik);
		if (!r.headers.get("Content-Type")?.includes("json")) throw Error("The server is an older version. Restart it with \"npm start\".");
		let i = await r.json().catch(ik);
		if (!r.ok) throw Error(i.message ?? "Something went wrong. Try again.");
		return i;
	} : void 0 });
}
var ok = "nullos.games.muted";
function sk(e, t, { title: n, feel: r, quit: i, sound: a }) {
	let o = document.createElement("style");
	o.textContent = xO, document.head.append(o), localStorage.setItem(ok, a.on ? "0" : "1");
	let s = ak("club"), c = {
		api: ak(t),
		onFeel: r,
		...t === "nullo-crash" && {
			brand: wO,
			spa: TO,
			crew: EO,
			milestones: !0
		},
		...t === "shack-street" && {
			peep: ek,
			shack: tk,
			card: "/images/cards/alt/peep-street.webp"
		},
		...t === "bongaroo" && {
			jesse: nk,
			shack: tk,
			card: "/images/cards/alt/jesse-roo.webp"
		}
	}, l = um(() => id(bO, {
		page: SO[t],
		pageProps: c,
		title: n,
		check: () => s.state(),
		onQuit: i
	}));
	return l.provide(ym, T0(s)), l.mount(e), () => {
		l.unmount(), o.remove(), a.on = localStorage.getItem(ok) !== "1";
	};
}
export { sk as mount };
