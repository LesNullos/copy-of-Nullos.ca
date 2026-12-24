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
}, ee = /-\w/g, O = /* @__PURE__ */ D((e) => e.replace(ee, (e) => e.slice(1).toUpperCase())), k = /\B([A-Z])/g, A = /* @__PURE__ */ D((e) => e.replace(k, "-$1").toLowerCase()), j = /* @__PURE__ */ D((e) => e.charAt(0).toUpperCase() + e.slice(1)), M = /* @__PURE__ */ D((e) => e ? `on${j(e)}` : ""), N = (e, t) => !Object.is(e, t), te = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ne = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, re = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ie = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, ae, oe = () => ae ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function se(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? ue(r) : se(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var ce = /;(?![^(]*\))/g, le = /:([^]+)/, P = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ue(e) {
	let t = {};
	return e.replace(P, (e) => e.startsWith("/*") ? "" : e).split(ce).forEach((e) => {
		if (e) {
			let n = e.split(le);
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
	return t && !g(t) && (e.class = F(t)), n && (e.style = se(n)), e;
}
var fe = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", pe = /* @__PURE__ */ e(fe);
fe + "";
function I(e) {
	return !!e || e === "";
}
function me(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = z(e[i], t[i], n);
	return r;
}
function L(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && z(t, r[a], n)) {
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
		if (i && !a || !i && a || !z(e[r], t[r], n)) return !1;
	}
	return ge(e) === ge(t);
}
function R(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function z(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? R(e, t, n, me) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : R(e, t, n, he) : String(e) === String(t))));
}
function ge(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var _e = (e) => !!(e && e.__v_isRef === !0), B = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? _e(e) ? B(e.value) : JSON.stringify(e, ve, 2) : String(e), ve = (e, t) => _e(t) ? ve(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ye(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ye(e)) } : _(t) ? ye(t) : v(t) && !d(t) && !C(t) ? String(t) : t, ye = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, be, xe = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && be && (be.active ? (this.parent = be, this.index = (be.scopes || (be.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = be;
			try {
				return be = this, e();
			} finally {
				be = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = be, be = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (be === this) be = this.prevScope;
			else {
				let e = be;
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
	return be;
}
function Se(e, t = !1) {
	be && (be.active ? be.cleanups.push(e) : e());
}
var Ce, we = /* @__PURE__ */ new WeakSet(), Te = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, be && (be.active ? be.effects.push(this) : this.flags &= -2);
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
		this.flags |= 2, mt(this), at(this);
		let e = Ce, t = H;
		Ce = this, H = !0;
		try {
			return this.fn();
		} finally {
			ot(this), Ce = e, H = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) lt(e);
			this.deps = this.depsTail = void 0, mt(this), this.onStop && this.onStop(), this.flags &= -2;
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
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ht) || (e.globalVersion = ht, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !st(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Ce, r = H;
	Ce = e, H = !0;
	try {
		at(e);
		let n = e.fn(e._value);
		(t.version === 0 || N(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Ce = n, H = r, ot(e), e.flags &= -3;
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
var H = !0, dt = [];
function ft() {
	dt.push(H), H = !1;
}
function pt() {
	let e = dt.pop();
	H = e === void 0 || e;
}
function mt(e) {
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
var ht = 0, gt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, _t = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Ce || !H || Ce === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Ce) t = this.activeLink = new gt(Ce, this), Ce.deps ? (t.prevDep = Ce.depsTail, Ce.depsTail.nextDep = t, Ce.depsTail = t) : Ce.deps = Ce.depsTail = t, vt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Ce.depsTail, t.nextDep = void 0, Ce.depsTail.nextDep = t, Ce.depsTail = t, Ce.deps === t && (Ce.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, ht++, this.notify(e);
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
	if (H && Ce) {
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
	if (rt(), t === "clear") o.forEach(s);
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
	it();
}
function Tt(e) {
	let t = /* @__PURE__ */ mr(e);
	return t === e || (Ct(t, "iterate", St), /* @__PURE__ */ fr(e)) ? t : /* @__PURE__ */ dr(e) ? /* @__PURE__ */ ur(e) ? t.map((e) => gr(hr(e))) : t.map(gr) : t.map(hr);
}
function Et(e) {
	return Ct(e = /* @__PURE__ */ mr(e), "iterate", St), e;
}
var en = (e) => gr(hr(e));
function tn(e) {
	return /* @__PURE__ */ dr(e) ? /* @__PURE__ */ ur(e) ? en : gr : hr;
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
		return s ? hr(t) : t;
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
	let r = /* @__PURE__ */ mr(e);
	Ct(r, "iterate", St);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ pr(n[0]) ? (n[0] = /* @__PURE__ */ mr(n[0]), r[t](...n)) : i;
}
function un(e, t, n = []) {
	ft(), rt();
	let r = (/* @__PURE__ */ mr(e))[t].apply(e, n);
	return it(), pt(), r;
}
var dn = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), fn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function pn(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ mr(this);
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
		let o = Reflect.get(e, t, /* @__PURE__ */ _r(e) ? e : n);
		if ((_(t) ? fn.has(t) : dn(t)) || (r || Ct(e, "get", t), i)) return o;
		if (/* @__PURE__ */ _r(o)) {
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
			if (!/* @__PURE__ */ fr(n) && !/* @__PURE__ */ dr(n) && (i = /* @__PURE__ */ mr(i), n = /* @__PURE__ */ mr(n)), !a && /* @__PURE__ */ _r(i) && !/* @__PURE__ */ _r(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ _r(e) ? e : r);
		return e === /* @__PURE__ */ mr(r) && s && (o ? N(n, i) && wt(e, "set", t, n, i) : wt(e, "add", t, n)), s;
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
		let i = this.__v_raw, a = /* @__PURE__ */ mr(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? bn : t ? gr : hr;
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
			let r = this.__v_raw, i = /* @__PURE__ */ mr(r), a = /* @__PURE__ */ mr(n);
			e || (N(n, a) && Ct(i, "get", n), Ct(i, "get", a));
			let { has: o } = xn(i), s = t ? bn : e ? gr : hr;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && Ct(/* @__PURE__ */ mr(t), "iterate", bt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ mr(n), i = /* @__PURE__ */ mr(t);
			return e || (N(t, i) && Ct(r, "has", t), Ct(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ mr(a), s = t ? bn : e ? gr : hr;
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
			let n = /* @__PURE__ */ mr(this), r = xn(n), i = /* @__PURE__ */ mr(e), a = !t && !/* @__PURE__ */ fr(e) && !/* @__PURE__ */ dr(e) ? i : e;
			return r.has.call(n, a) || N(e, a) && r.has.call(n, e) || N(i, a) && r.has.call(n, i) || (n.add(a), wt(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ fr(n) || /* @__PURE__ */ dr(n) || (n = /* @__PURE__ */ mr(n));
			let r = /* @__PURE__ */ mr(this), { has: i, get: a } = xn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ mr(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? N(n, s) && wt(r, "set", e, n, s) : wt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ mr(this), { has: n, get: r } = xn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ mr(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && wt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ mr(this), t = e.size !== 0, n = e.clear();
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
function mr(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ mr(t) : e;
}
var hr = (e) => v(e) ? /* @__PURE__ */ sr(e) : e, gr = (e) => v(e) ? /* @__PURE__ */ cr(e) : e;
// @__NO_SIDE_EFFECTS__
function _r(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function U(e) {
	return vr(e, !1);
}
function vr(e, t) {
	return /* @__PURE__ */ _r(e) ? e : new yr(e, t);
}
var yr = class {
	constructor(e, t) {
		this.dep = new _t(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ mr(e), this._value = t ? e : hr(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ fr(e) || /* @__PURE__ */ dr(e);
		e = n ? e : /* @__PURE__ */ mr(e), N(e, t) && (this._rawValue = e, this._value = n ? e : hr(e), this.dep.trigger());
	}
};
function W(e) {
	return /* @__PURE__ */ _r(e) ? e.value : e;
}
var br = {
	get: (e, t, n) => t === "__v_raw" ? e : W(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ _r(i) && !/* @__PURE__ */ _r(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function xr(e) {
	return /* @__PURE__ */ ur(e) ? e : new Proxy(e, br);
}
var Sr = class {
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
}, Cr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new _t(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ht - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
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
function wr(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new Cr(r, i, n);
}
var Tr = {}, Er = /* @__PURE__ */ new WeakMap(), ei = void 0;
function ti(e, t = !1, n = ei) {
	if (n) {
		let t = Er.get(n);
		t || Er.set(n, t = []), t.push(e);
	}
}
function ni(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ fr(e) || o === !1 || o === 0 ? ri(e, 1) : ri(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ _r(e) ? (_ = () => e.value, b = /* @__PURE__ */ fr(e)) : /* @__PURE__ */ ur(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ ur(e) || /* @__PURE__ */ fr(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ _r(e)) return e.value;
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
		let t = ei;
		ei = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			ei = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => ri(e(), x ? t + 1 : t);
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
	let T = x ? Array(e.length).fill(Tr) : Tr, E = (e) => {
		if (!w && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => N(e, T[t])) : N(t, T))) {
					let e = ei;
					ft();
					try {
						v && v(), ei = g;
						let e = [
							t,
							T === Tr ? void 0 : x && T[0] === Tr ? [] : T,
							y
						];
						T = t, f ? f(n, 3, e) : n(...e);
					} finally {
						ei = e, pt();
					}
				}
			} else g.run();
		}
	};
	return u && u(E), g = new Te(_), g.scheduler = l ? () => l(E, !1) : E, y = (e) => ti(e, !1, g), v = g.onStop = () => {
		let e = Er.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			Er.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? E(!0) : T = g.run() : l ? l(E.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function ri(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ _r(e)) ri(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ ur(e) && !/* @__PURE__ */ dr(e) && !/* @__PURE__ */ fr(e)) {
			let r = /* @__PURE__ */ mr(e);
			Ct(r, "iterate", St);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				ri(/* @__PURE__ */ _r(i) ? i : hr(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) ri(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		ri(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) ri(e[r], t, n);
		let r = /* @__PURE__ */ mr(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && ri(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function ii(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		oi(e, t, n);
	}
}
function ai(e, t, n, r) {
	if (h(e)) {
		let i = ii(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			oi(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(ai(e[a], t, n, r));
		return i;
	}
}
function oi(e, n, r, i = !0, a = !1) {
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
			ft(), ii(s, null, 10, [
				e,
				i,
				o
			]), pt();
			return;
		}
	}
	si(e, r, o, i, c);
}
function si(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var ci = [], li = -1, ui = [], di = null, fi = 0, pi = /* @__PURE__ */ Promise.resolve(), mi = null;
function hi(e) {
	let t = mi || pi;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function gi(e) {
	let t = li + 1, n = ci.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = ci[r], a = wi(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function _i(e) {
	if (!(e.flags & 1)) {
		let t = wi(e), n = ci[ci.length - 1];
		!n || !(e.flags & 2) && t >= wi(n) ? ci.push(e) : ci.splice(gi(t), 0, e), e.flags |= 1, vi();
	}
}
function vi() {
	mi ||= pi.then(Ti);
}
function yi(e) {
	if (!d(e)) di && e.id === -1 ? di.splice(fi + 1, 0, e) : e.flags & 1 || (ui.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) ui.push(e[t]);
	vi();
}
function bi(e, t, n, r = li + 1) {
	for (; r < ci.length; r++) {
		let n = ci[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			ci.splice(r, 1), r = e ? r - 1 : li, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function xi(e, t, n = 0) {
	if (ui.length) {
		let e = ui, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < ui.length; i++) {
				let a = ui[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? ui[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => wi(e) - wi(t));
		if (ui.length = r, di) {
			for (let e = 0; e < i.length; e++) di.push(i[e]);
			return;
		}
		for (di = i, fi = 0; fi < di.length; fi++) {
			let e = di[fi];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		di = null, fi = 0;
	}
}
var Si = !1;
function Ci(e, t) {
	if (Si) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(ui);
	e(), Si = !0;
	try {
		bi(void 0, t), xi(void 0, n, t);
	} finally {
		Si = !1;
	}
}
var wi = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Ti(e) {
	try {
		for (li = 0; li < ci.length; li++) {
			let e = ci[li];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), ii(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; li < ci.length; li++) {
			let e = ci[li];
			e && (e.flags &= -2);
		}
		li = -1, ci.length = 0, xi(e), mi = null, (ci.length || ui.length) && Ti(e);
	}
}
var Ei = null, ea = null;
function ta(e) {
	let t = Ei;
	return Ei = e, ea = e && e.type.__scopeId || null, t;
}
function na(e, t = Ei, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Cl(-1);
		let i = ta(t), a = yl.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = yl.length; e > a; e--) xl();
			ta(i), r._d && Cl(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function ra(e, n) {
	if (Ei === null) return e;
	let r = Eu(Ei), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let a = n[e], o = a[0], s = a[1], c = a[2], l = a[3] === void 0 ? t : a[3];
		o && (h(o) && (o = {
			mounted: o,
			updated: o
		}), o.deep && ri(s), i.push({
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
function ia(e, t, n, r) {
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
		u && (ft(), ai(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), pt());
	}
}
function aa(e, t) {
	if (fu) {
		let n = fu.provides, r = fu.parent && fu.parent.provides;
		r === n && (n = fu.provides = Object.create(r)), n[e] = t;
	}
}
function oa(e, t, n = !1) {
	let r = pu();
	if (r || Es) {
		let i = Es ? Es._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var sa = /* @__PURE__ */ Symbol.for("v-scx"), ca = () => oa(sa);
function la(e, t, n) {
	return ua(e, t, n);
}
function ua(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (yu) {
		if (c === "sync") {
			let e = ca();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = fu, m;
	if (p && V() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new xe());
			e.run(() => Se(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => ai(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, al(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : _i(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = ni(e, n, u);
	return yu && (f ? f.push(g) : d && g()), g;
}
function da(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? fa(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = gu(this), s = ua(i, a.bind(r), n);
	return o(), s;
}
function fa(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var pa = /* @__PURE__ */ Symbol("_vte"), ma = (e) => e.__isTeleport, ha = /* @__PURE__ */ Symbol("_leaveCb"), ga = /* @__PURE__ */ Symbol("_enterCb");
function _a() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return ho(() => {
		e.isMounted = !0;
	}), vo(() => {
		e.isUnmounting = !0;
	}), e;
}
var va = [Function, Array], ya = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: va,
	onEnter: va,
	onAfterEnter: va,
	onEnterCancelled: va,
	onBeforeLeave: va,
	onLeave: va,
	onAfterLeave: va,
	onLeaveCancelled: va,
	onBeforeAppear: va,
	onAppear: va,
	onAfterAppear: va,
	onAppearCancelled: va
};
function ba(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== _l) {
			t = n;
			break;
		}
	}
	return t;
}
function xa(e, t, n, r) {
	let { appear: i, mode: a, persisted: o = !1, onBeforeEnter: s, onEnter: c, onAfterEnter: l, onEnterCancelled: u, onBeforeLeave: f, onLeave: p, onAfterLeave: m, onLeaveCancelled: h, onBeforeAppear: g, onAppear: _, onAfterAppear: v, onAppearCancelled: y } = t, b = String(e.key), x = function(e, t) {
		let { leavingVNodes: n } = e, r = n.get(t.type);
		return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
	}(n, e), S = (e, t) => {
		e && ai(e, r, 9, t);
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
			t[ha] && t[ha](!0);
			let a = x[b];
			if (a && eu(e, a)) {
				let e = a.el[ha];
				if (!e) {
					let t = Ta(a);
					e = t && t.el[ha];
				}
				e && e();
			}
			S(r, [t]);
		},
		enter(e) {
			if (e[ha]) {
				w.delayedLeave && w.delayedLeave();
				return;
			}
			let t = c, r = l, a = u;
			if (!n.isMounted) {
				if (i) t = _ || c, r = v || l, a = y || u;
				else return;
			}
			let o = !1;
			e[ga] = (t) => {
				o || (o = !0, S(t ? a : r, [e]), w.delayedLeave && w.delayedLeave(), e[ga] = void 0);
			};
			let s = e[ga].bind(null, !1);
			t ? C(t, [e, s]) : s();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[ga] && t[ga](!0), n.isUnmounting) return r();
			S(f, [t]);
			let a = !1;
			t[ha] = (n) => {
				a || (a = !0, r(), S(n ? h : m, [t]), t[ha] = void 0, x[i] === e && delete x[i]);
			};
			let o = t[ha].bind(null, !1);
			x[i] = e, p ? C(p, [t, o]) : o();
		},
		clone(e) {
			let i = xa(e, t, n, r);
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
function Sa(e) {
	if (!oo(e)) return ma(e.type) && e.children ? ba(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Ca(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Ca(ma(n.type) && Sa(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Ca(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === G && d(e.children)) {
		let n = sc(e.children, !1);
		n && Ca(n, t);
	}
}
function wa(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === G ? (o.patchFlag & 128 && i++, r = r.concat(wa(o.children, t, s))) : (t || o.type !== _l) && r.push(s == null ? o : ru(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
function Ta(e) {
	if (e.component) return Ta(e.component.subTree);
	if (e.type === G) {
		let t = d(e.children) && sc(e.children, !1);
		return t ? Ta(t) : void 0;
	}
	if (e.type !== _l) return e;
}
// @__NO_SIDE_EFFECTS__
function Ea(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function eo(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function to(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var no = /* @__PURE__ */ new WeakMap();
function ro(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => ro(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (ao(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && ro(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Eu(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ mr(v), b = v === t ? i : (e) => !to(_, e) && u(y, e), x = (e, t) => !(t && to(_, t));
	if (m != null && m !== p) {
		if (io(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ _r(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) ii(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ _r(p);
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
					i(), no.delete(e);
				};
				t.id = -1, no.set(e, t), al(t, r);
			} else io(e), i();
		}
	}
}
function io(e) {
	let t = no.get(e);
	t && (t.flags |= 8, no.delete(e));
}
oe().requestIdleCallback, oe().cancelIdleCallback;
var ao = (e) => !!e.type.__asyncLoader, oo = (e) => e.type.__isKeepAlive;
function so(e, t) {
	lo(e, "a", t);
}
function co(e, t) {
	lo(e, "da", t);
}
function lo(e, t, n = fu) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (fo(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) oo(e.parent.vnode) && uo(r, t, n, e), e = e.parent;
	}
}
function uo(e, t, n, r) {
	let i = fo(t, e, r, !0), a = fo("um", () => c(r[t], i), n);
	a.flags = 16;
}
function fo(e, t, n = fu, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ft();
			let i = gu(n), a = ai(t, n, e, r);
			return i(), pt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var po = (e) => (t, n = fu) => {
	yu && e !== "sp" || fo(e, (...e) => t(...e), n);
}, mo = po("bm"), ho = po("m"), go = po("bu"), _o = po("u"), vo = po("bum"), yo = po("um"), bo = po("sp"), xo = po("rtg"), So = po("rtc");
function Co(e, t = fu) {
	fo("ec", e, t);
}
var wo = "components", To = /* @__PURE__ */ Symbol.for("v-ndc");
function Eo(e) {
	return g(e) ? es(wo, e, !1) || e : e || To;
}
function es(e, t, n = !0, r = !1) {
	let i = Ei || fu;
	if (i) {
		let n = i.type;
		if (e === wo) {
			let e = ed(n, !1);
			if (e && (e === t || e === O(t) || e === j(O(t)))) return n;
		}
		let a = ts(i[e] || n[e], t) || ts(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function ts(e, t) {
	return e && (e[t] || e[O(t)] || e[j(O(t))]);
}
function ns(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ ur(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ fr(e), s = /* @__PURE__ */ dr(e), e = Et(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? gr(hr(e[n])) : hr(e[n]) : e[n], n, void 0, a && a[n]);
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
	if (n ??= {}, Ei.ce || Ei.parent && ao(Ei.parent) && Ei.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), K(), Tl(G, null, [Y("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = yl.length, l;
	K();
	try {
		let i = o && is(o(n)), s = n.key || a || i && i.key;
		l = Tl(G, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = yl.length; e > c; e--) xl();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function is(e) {
	return e.some((e) => !El(e) || !(e.type === _l || e.type === G && !is(e.children))) ? e : null;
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
		_i(e.update);
	},
	$nextTick: (e) => e.n ||= hi.bind(e.proxy),
	$watch: (e) => da.bind(e)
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
		if (d) return n === "$attrs" && Ct(e.attrs, "get", ""), d(e);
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
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: ee, serverPrefetch: O, expose: k, inheritAttrs: A, components: j, directives: M, filters: N } = t;
	if (u && fs(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ sr(t));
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
			aa(t, e[t]);
		});
	}
	f && ps(f, e, "c");
	function te(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (te(mo, p), te(ho, m), te(go, g), te(_o, _), te(so, y), te(co, b), te(Co, ee), te(So, E), te(xo, D), te(vo, S), te(yo, w), te(bo, O), d(k)) {
		if (k.length) {
			let t = e.exposed ||= {};
			k.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === r && (e.render = T), A != null && (e.inheritAttrs = A), j && (e.components = j), M && (e.directives = M), O && eo(e);
}
function fs(e, t, n = r) {
	d(e) && (e = ys(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? oa(r.from || n, r.default, !0) : oa(r.from || n) : oa(r), /* @__PURE__ */ _r(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ps(e, t, n) {
	ai(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ms(e, t, n, r) {
	let i = r.includes(".") ? fa(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && la(i, n);
	} else if (h(e)) la(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => ms(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && la(i, r, e);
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
					let u = l._ceVNode || Y(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Eu(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (ai(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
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
	let i = pu(), a = O(n), o = A(n), s = tc(e, a), c = function(e) {
		return new Sr(e);
	}((s, c) => {
		let l, u = t, d;
		return function(e, t) {
			return ua(e, null, { flush: "sync" });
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
var tc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${O(t)}Modifiers`] || e[`${A(t)}Modifiers`];
function nc(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && tc(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(re)));
	let c, l = i[c = M(n)] || i[c = M(O(n))];
	!l && o && (l = i[c = M(A(n))]), l && ai(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, ai(u, e, 6, a);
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
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, A(t)) || u(e, t));
}
function oc(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = ta(e), v, y;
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
		yl.length = 0, oi(t, e, 1), v = Y(_l);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = lc(y, a)), b = ru(b, y, !1, !0));
	}
	return n.dirs && (b = ru(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Ca(ma(b.type) && Sa(b) || b, n.transition), v = b, ta(_), v;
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
	return n === "style" && v(r) && v(i) ? !z(r, i) : r !== i;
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
		return lr(e, !1, yn, er, rr);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function vc(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ mr(i), [c] = e.propsOptions, l = !1;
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
						let t = O(o);
						i[t] = bc(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		yc(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = A(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = bc(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && wt(e.attrs, "set", "");
}
function yc(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = O(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : ac(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ mr(r), i = c || t;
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
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === A(n)) && (r = !0));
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
		let n = O(c[e]);
		Cc(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = O(e);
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
	let r = na((...e) => Tc(t(...e)), n);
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
		e ? (nl(r, t, n), n && ne(r, "_", e, !0)) : el(t, r);
	} else t && tl(e, t);
}, il = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : nl(a, n, r) : (o = !n.$stable, el(n, a)), s = n;
	} else n && (tl(e, n), s = { default: 1 });
	if (o) for (let e in a) !wc(e) && s[e] == null && delete a[e];
}, al = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : yi(e);
};
function ol(e, i) {
	let a = oe();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !eu(e, t) && (i = pe(e), P(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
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
			case G:
				j(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? M(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, me);
		}
		d != null && a ? ro(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && ro(e.ref, null, o, e, !0);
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
				n && n._beginPatch(), O(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, E = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ee(e.children, d, null, r, i, sl(e, a), s, u), _ && ia(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && cu(f, r, e);
		}
		_ && ia(e, null, r, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[hl] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && al(() => {
			try {
				f && cu(f, r, e), v && g.enter(d), _ && ia(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ml(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ee = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? au(e[l]) : iu(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, O = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && cl(r, !1), (g = h.onVnodeBeforeUpdate) && cu(g, r, n, e), f && ia(n, e, r, "beforeUpdate"), r && cl(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? k(e.dynamicChildren, d, l, r, i, sl(n, a), o) : s || ae(e, n, l, null, r, i, sl(n, a), o, !1), u > 0) {
			if (u & 16) A(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && A(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && al(() => {
			g && cu(g, r, n, e), f && ia(n, e, r, "updated");
		}, i);
	}, k = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || pl(c), d = u && (c.type === G || !eu(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, A = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, j = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ee(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (k(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && ll(e, t, !0)) : ae(e, t, n, f, i, a, s, c, l);
	}, M = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : N(t, n, r, i, a, o, c) : ne(e, t, c);
	}, N = (e, t, n, r, i, a, o) => {
		let s = e.component = du(e, r, i);
		if (oo(e) && (s.ctx.renderer = me), bu(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, re, o, a), !e.el) {
				let r = s.subTree = Y(_l);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else re(s, e, t, n, i, a, o);
	}, ne = (e, t, n) => {
		let r = t.component = e.component;
		if (uc(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ie(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, re = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = dl(e);
					if (n) {
						t && (t.el = c.el, ie(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? al(t, i) : l());
							};
							t.flags = 48, al(t, i);
						});
						return;
					}
				}
				let u = t, d;
				cl(e, !1), t ? (t.el = c.el, ie(e, t, o)) : t = c, n && te(n), (d = t.props && t.props.onVnodeBeforeUpdate) && cu(d, s, t, c), cl(e, !0);
				let f = oc(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || pl(p)), pe(p), e, i, a), t.el = f.el, u === null && pc(e, f.el), r && al(r, i), (d = t.props && t.props.onVnodeUpdated) && al(() => cu(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = ao(t);
				if (cl(e, !1), l && te(l), !m && (o = c && c.onVnodeBeforeMount) && cu(o, d, t), cl(e, !0), s && he) {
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
				(t.shapeFlag & 256 || d && ao(d.vnode) && d.vnode.shapeFlag & 256) && e.a && al(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Te(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => _i(u), cl(e, !0), l();
	}, ie = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, vc(e, t.props, r, n), il(e, t.children, n), ft(), bi(e), pt();
	}, ae = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ce(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				se(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && fe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ce(l, d, n, r, i, a, o, s, c) : fe(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ee(d, n, r, i, a, o, s, c));
	}, se = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? au(t[p]) : iu(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? fe(e, a, o, !0, !1, f) : ee(t, r, i, a, o, s, c, l, f);
	}, ce = (e, t, r, i, a, o, s, c, l) => {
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
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? le(n, r, p, 2) : _--);
			}
		}
	}, le = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) le(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, me);
		else if (c === G) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) le(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === vl) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[ha] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), al(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[ha];
					a._isLeaving && a[ha](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, P = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ft(), ro(s, null, n, e, !0), pt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !ao(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && cu(_, t, e), u & 6) de(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && ia(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, me, r) : l && !l.hasOnce && (a !== G || d > 0 && d & 64) ? fe(l, t, n, !1, !0) : (a === G && d & 384 || !i && u & 16) && fe(c, t, n), r && ue(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && al(() => {
			_ && cu(_, t, e), h && ia(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ue = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === G;
		if (a && !i) {
			F(n, r);
			return;
		}
		if (t === vl) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? Ta(e) : e, c = () => {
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
		fl(c), fl(l), r && te(r), i.stop(), a ? (a.flags |= 8, P(o, e, t, n)) : o && (o.transition = e.vnode.transition, P(o, e, t, n)), s && al(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, al(u, t);
	}, fe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) P(e[o], t, n, r, i);
	}, pe = (e) => {
		if (e.shapeFlag & 6) return pe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[pa];
		return n ? h(n) : t;
	}, I = (e, t, n) => {
		Ci(() => {
			e == null ? t._vnode && P(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : uu);
	}, me = {
		p: v,
		um: P,
		m: le,
		r: ue,
		mt: N,
		mc: ee,
		pc: ae,
		pbc: k,
		n: pe,
		o: e
	}, L, he;
	return i && ([L, he] = i(me)), {
		render: I,
		hydrate: L,
		createApp: Ts(I, L)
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
var ml = (e) => e.__isSuspense, hl = /* @__PURE__ */ Symbol("_deferredEnter"), G = /* @__PURE__ */ Symbol.for("v-fgt"), gl = /* @__PURE__ */ Symbol.for("v-txt"), _l = /* @__PURE__ */ Symbol.for("v-cmt"), vl = /* @__PURE__ */ Symbol.for("v-stc"), yl = [], bl = null;
function K(e = !1) {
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
function q(e, t, n, r, i, a) {
	return wl(J(e, t, n, r, i, a, !0));
}
function Tl(e, t, n, r, i) {
	return wl(Y(e, t, n, r, i, !0));
}
function El(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function eu(e, t) {
	return e.type === t.type && e.key === t.key;
}
var tu = ({ key: e }) => e ?? null, nu = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ _r(e) || h(e) ? {
	i: Ei,
	r: e,
	k: t,
	f: !!n
} : e);
function J(e, t = null, n = null, r = 0, i = null, a = e === G ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && tu(t),
		ref: t && nu(t),
		scopeId: ea,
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
		ctx: Ei
	};
	return s ? (ou(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Sl > 0 && !o && bl && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && bl.push(c), c;
}
var Y = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== To || (e = _l), El(e)) {
		let r = ru(e, t, !0);
		if (n && ou(r, n), Sl > 0 && !a && bl) {
			let t = r.shapeFlag & 6 ? bl.indexOf(e) : -1;
			t > -1 ? bl[t] = r : bl.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ pr(e) ? s({}, e) : gc(e) ? s({}, e[wu] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = F(e)), v(n) && (/* @__PURE__ */ pr(n) && !d(n) && (n = s({}, n)), t.style = se(n));
	}
	let c = g(e) ? 1 : ml(e) ? 128 : ma(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return J(e, t, n, r, i, c, a, !0);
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
		patchFlag: t && e.type !== G ? o === -1 ? 16 : o | 16 : o,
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
	return c && r && Ca(u, c.clone(u)), u;
}
function X(e = " ", t = 0) {
	return Y(gl, null, e, t);
}
function Z(e = "", t = !1) {
	return t ? (K(), Tl(_l, null, e)) : Y(_l, null, e);
}
function iu(e) {
	return e == null || typeof e == "boolean" ? Y(_l) : d(e) ? Y(G, null, e.slice()) : El(e) ? au(e) : Y(gl, null, String(e));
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
			!r && !gc(t) ? t._ctx = Ei : r === 3 && Ei && (Ei.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			ou(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Ei
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [X(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function su(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = F([t.class, r.class]));
		else if (e === "style") t.style = se([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function cu(e, t, n, r = null) {
	ai(e, t, 7, [n, r]);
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
		scope: new xe(!0),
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
var fu = null, pu = () => fu || Ei, mu, hu;
{
	let e = oe(), t = (t, n) => {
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
		ft();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, Tu),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = gu(e), a = ii(r, e, 0, [e.props, n]), o = y(a);
		if (pt(), i(), (o || e.sp) && !ao(e) && eo(e), o) {
			if (a.then(_u, _u), t) return a.then((n) => {
				hu(!0);
				try {
					Su(e, n, t);
				} finally {
					hu(!1);
				}
			}).catch((t) => {
				oi(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Su(e, a, t);
	} else Cu(e, t);
}
function Su(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = xr(t)), Cu(e, n);
}
function Cu(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = gu(e);
		ft();
		try {
			ds(e);
		} finally {
			pt(), t();
		}
	}
}
var wu = /* @__PURE__ */ Symbol(), Tu = { get(e, t) {
	return Ct(e, "get", ""), t === wu ? e : e[t];
} };
function Eu(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(xr((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && ne(t, "__v_skip", !0), t)), {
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
var td = (e, t) => /* @__PURE__ */ wr(e, t, yu);
function nd(e, t, n) {
	try {
		Cl(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? El(t) ? Y(e, null, [t]) : Y(e, t) : Y(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && El(n) && (n = [n]), Y(e, t, n));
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
}, gd = /* @__PURE__ */ s({}, ya, hd), _d = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, vd = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function yd(e) {
	let t = {};
	for (let n in e) n in hd || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = bd(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, Cd(e, t ? d : c), Cd(e, t ? u : o), n && n();
	}, D = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, Cd(e, f), Cd(e, m), Cd(e, p), t && t();
	}, ee = (e) => (t, n) => {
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
		onEnter: ee(!1),
		onAppear: ee(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && D(e, t);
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
			D(e), _d(S, [e]);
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
	return ie(e);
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
		mf.test(n) ? e.setProperty(A(r), n.replace(mf, ""), "important") : e[r] = n;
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
	let r = O(t);
	if (r !== "filter" && r in e) return _f[t] = r;
	r = j(r);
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
function xf(e, t, n, r, i, a = pe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(bf, t.slice(6, t.length)) : e.setAttributeNS(bf, t, n) : n == null || a && !I(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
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
		r === "boolean" ? n = I(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
	return [e[2] === ":" ? e.slice(3) : A(e.slice(2)), t];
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
				e && ai(e, t, 5, a);
			}
		} else ai(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ip(), n;
}
var op = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, sp = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[md];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? pf(e, n, r) : a(t) ? o(t) || Tf(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : cp(e, t, r, c)) ? (Sf(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || xf(e, t, r, c, s, t !== "value")) : e._isVueCE && (lp(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Sf(e, O(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), xf(e, t, r, c));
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
	let r = O(t);
	return Array.isArray(n) ? n.some((e) => O(e) === r) : Object.keys(n).some((e) => O(e) === r);
}
var up = /* @__PURE__ */ new WeakMap(), dp = /* @__PURE__ */ new WeakMap(), fp = /* @__PURE__ */ Symbol("_moveCb"), pp = /* @__PURE__ */ Symbol("_enterCb"), mp = /* @__PURE__ */ new WeakMap(), hp = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, gd, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = pu(), r = _a(), i, a, o, s, c = () => (s === void 0 && (s = i.length > 0 && Sp(i[0].el, n.vnode.el, _p(e))), s);
		return _o(() => {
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
			let l = /* @__PURE__ */ mr(e), u = yd(l), d = l.tag || G;
			if (i = [], s = void 0, a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[of] && (i.push(t), Ca(t, xa(t, u, r, n)), up.set(t, yp(t.el)));
			}
			a = t.default ? wa(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && Ca(t, xa(t, u, r, n));
			}
			return i.length && (o = bp(n), mp.set(n, c)), Y(d, null, a);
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
	return d(t) ? (e) => te(t, e) : t;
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
	return t && (e = e.trim()), n && (e = re(e)), e;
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
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? re(e.value) : e.value, c = t ?? "";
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
var _m = Symbol("club"), vm = () => oa(_m, void 0), ym = { class: "flex gap-2" }, bm = ["aria-label"], xm = ["aria-pressed", "onClick"], Sm = {
	class: "grid flex-1 grid-cols-4 gap-2",
	role: "group",
	"aria-label": "Your bet"
}, Cm = [
	"aria-pressed",
	"disabled",
	"onClick"
], wm = ["disabled"], Tm = /* @__PURE__ */ Ea({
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
		let t = ec(e, "modelValue"), n = ec(e, "auto"), r = vm(), i = /* @__PURE__ */ U(!1);
		return (a, o) => (K(), q("div", ym, [i.value ? (K(), q("div", {
			key: 0,
			class: "grid flex-1 auto-cols-fr grid-flow-col gap-1.5",
			role: "group",
			"aria-label": e.autoLabel
		}, [(K(!0), q(G, null, ns([0, ...e.autos], (t) => (K(), q("button", {
			key: t,
			type: "button",
			class: F(["min-h-11 rounded-full border-[3px] border-black text-sm font-black", n.value === t ? "bg-black text-white" : "bg-white"]),
			"aria-pressed": n.value === t,
			onClick: (e) => function(e) {
				n.value = e, i.value = !1;
			}(t)
		}, B(t ? e.autoText(t) : "Off"), 11, xm))), 128))], 8, bm)) : (K(), q(G, { key: 1 }, [
			J("div", Sm, [(K(!0), q(G, null, ns(e.bets, (n) => (K(), q("button", {
				key: n,
				type: "button",
				class: F(["min-h-11 rounded-xl border-[3px] border-black font-black", [t.value === n ? "bg-black text-white" : "bg-white", W(r)?.data && W(r).coins < n && "opacity-40"]]),
				"aria-pressed": t.value === n,
				disabled: e.disabled,
				onClick: (e) => t.value = n
			}, B(n), 11, Cm))), 128))]),
			e.autos ? (K(), q("button", {
				key: 0,
				type: "button",
				class: F(["min-h-11 w-20 rounded-full border-[3px] border-black text-sm leading-tight font-black", n.value ? "bg-greeny" : "bg-white"]),
				disabled: e.disabled,
				onClick: o[0] ||= (e) => i.value = !0
			}, [
				o[1] ||= X(" Auto", -1),
				o[2] ||= J("br", null, null, -1),
				X(B(n.value ? e.autoText(n.value) : "off"), 1)
			], 10, wm)) : Z("", !0),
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
}, rh = /* @__PURE__ */ Ea({
	__name: "ConfettiLayer",
	setup(e, { expose: t }) {
		let n = /* @__PURE__ */ U(), r = [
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
		return vo(() => cancelAnimationFrame(a)), t({ burst: function(e = .5, t = .5, c = 80, l = r) {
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
		} }), (e, t) => (K(), q("canvas", {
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
}, ah = /* @__PURE__ */ Ea({
	__name: "GameError",
	props: { text: {} },
	setup(e) {
		return (t, n) => e.text ? (K(), q("p", ih, B(e.text), 1)) : Z("", !0);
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
}, wh = /* @__PURE__ */ Ea({
	__name: "ClubNews",
	props: { club: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ U(""), r = /* @__PURE__ */ U(), i = (e) => e > 0 ? `+${e}` : String(e);
		async function a(e) {
			n.value = "", await e.catch((e) => n.value = e.message);
		}
		let o = (e, n) => a(t.club.react(e, n));
		return la(() => t.club.data?.best?.id, async () => {
			let e = t.club.data?.best;
			r.value = e && await oh(e);
		}, { immediate: !0 }), (t, a) => e.club.data ? (K(), q("div", ch, [
			e.club.data.lastWeek ? (K(), q("p", lh, " Last week: 👑 " + B(e.club.data.lastWeek.best ?? "nobody") + ", 🤡 " + B(e.club.data.lastWeek.worst ?? "nobody"), 1)) : Z("", !0),
			J("ol", uh, [(K(!0), q(G, null, ns(e.club.data.week, (t, n) => (K(), q("li", {
				key: n,
				class: F(["flex justify-between rounded-xl border-2 border-black px-3 py-1 font-black", t.mine ? "bg-yellowy" : "bg-white"])
			}, [J("span", dh, B(n === 0 && t.profit > 0 ? "👑" : n === e.club.data.week.length - 1 && t.profit < 0 ? "🤡" : `${n + 1}.`) + " " + B(t.mine ? "You" : t.name), 1), J("span", { class: F(["tabular-nums", t.profit > 0 ? "text-emerald-700" : t.profit < 0 ? "text-red-700" : ""]) }, B(i(t.profit)), 3)], 2))), 128)), e.club.data.week.length ? Z("", !0) : (K(), q("li", fh, "Nobody has played yet. The crown is free!"))]),
			e.club.data.best && r.value ? (K(), q("button", {
				key: 1,
				type: "button",
				class: "mt-3 min-h-12 w-full rounded-xl border-[3px] border-black bg-pinky font-black shadow-cartoon active:translate-y-0.5",
				onClick: a[0] ||= (e) => W(sh)(r.value)
			}, " Share my best win: " + B(e.club.data.best.text) + ", +" + B(e.club.data.best.won), 1)) : Z("", !0),
			Object.keys(e.club.records).length ? (K(), q(G, { key: 2 }, [a[1] ||= J("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "My records", -1), J("ul", ph, [(K(!0), q(G, null, ns(e.club.records, (e, t) => (K(), q("li", {
				key: t,
				class: "flex items-center gap-2 rounded-xl border-2 border-black px-3 py-1 text-sm font-bold"
			}, [
				J("span", mh, B(t), 1),
				e.bestStreak > 1 ? (K(), q("span", hh, B(e.bestStreak) + " wins in a row", 1)) : Z("", !0),
				J("span", gh, B(e.text || "No win yet"), 1)
			]))), 128))])], 64)) : Z("", !0),
			a[2] ||= J("h2", { class: "mt-4 font-tusker-7600 text-2xl uppercase" }, "Big wins", -1),
			J("ul", _h, [(K(!0), q(G, null, ns(e.club.data.wins, (e) => (K(), q("li", {
				key: e.id,
				class: "flex items-center gap-2 rounded-xl border-2 border-black pl-3 text-sm font-bold"
			}, [J("span", vh, [J("span", yh, B(e.mine ? "You" : e.name) + ": " + B(e.text) + " on " + B(e.game), 1), J("span", bh, "+" + B(e.won), 1)]), (K(!0), q(G, null, ns(W(um), (t) => (K(), q("button", {
				key: t,
				type: "button",
				class: F(["min-h-11 min-w-11 rounded-lg disabled:opacity-60", e.reactions[t].includes("You") && "bg-yellowy"]),
				disabled: e.mine,
				"aria-label": `${t} from ${e.reactions[t].join(", ") || "nobody"}`,
				onClick: (n) => o(e.id, t)
			}, B(t) + B(e.reactions[t].length || ""), 11, xh))), 128))]))), 128)), e.club.data.wins.length ? Z("", !0) : (K(), q("li", Sh, "No big wins yet."))]),
			n.value ? (K(), q("p", Ch, B(n.value), 1)) : Z("", !0)
		])) : Z("", !0);
	}
}), Th = {
	key: 0,
	role: "dialog",
	"aria-label": "The club",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
}, Eh = { class: "flex items-center justify-between" }, eg = /* @__PURE__ */ Ea({
	__name: "ClubSheet",
	props: { club: {} },
	emits: ["close", "howTo"],
	setup(e) {
		return (t, n) => (K(), q("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: n[2] ||= am((e) => t.$emit("close"), ["self"])
		}, [e.club.data ? (K(), q("div", Th, [
			J("div", Eh, [n[3] ||= J("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "This week", -1), J("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			Y(wh, { club: e.club }, null, 8, ["club"]),
			J("button", {
				type: "button",
				class: "mt-3 min-h-11 w-full font-black underline",
				onClick: n[1] ||= (e) => t.$emit("howTo")
			}, "How to play")
		])) : Z("", !0)]));
	}
}), tg = {
	key: 0,
	class: "col-start-2 row-start-3 flex min-h-0 flex-col bg-white"
}, ng = {
	key: 0,
	class: "mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-2xl border-[3px] border-black p-3",
	"aria-label": "The club"
}, rg = { class: "mt-auto pt-2 text-center text-sm font-bold text-black/60" }, ig = /* @__PURE__ */ Ea({
	__name: "ClubSide",
	props: { keys: {} },
	setup(e) {
		let t = vm(), n = window.matchMedia("(min-width: 64rem)"), r = /* @__PURE__ */ U(n.matches), i = () => r.value = n.matches;
		return ho(() => n.addEventListener("change", i)), vo(() => n.removeEventListener("change", i)), (n, i) => r.value ? (K(), q("div", tg, [W(t)?.data ? (K(), q("section", ng, [i[0] ||= J("h2", { class: "font-tusker-7600 text-2xl uppercase" }, "This week", -1), Y(wh, { club: W(t) }, null, 8, ["club"])])) : Z("", !0), J("p", rg, B(e.keys), 1)])) : Z("", !0);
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
}, sg = ["d"], cg = /* @__PURE__ */ Ea({
	__name: "SoundButton",
	props: { sound: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ U(t.sound.muted);
		function r() {
			t.sound.unlock(), n.value = t.sound.muted = !n.value;
		}
		return (e, t) => (K(), q("button", {
			type: "button",
			class: "flex size-11 items-center justify-center rounded-full border-[3px] border-black bg-white",
			"aria-pressed": !n.value,
			"aria-label": "Sound",
			onClick: r
		}, [(K(), q("svg", og, [t[0] ||= J("path", {
			d: "M4 9v6h4l5 4V5L8 9z",
			fill: "currentColor"
		}, null, -1), J("path", { d: n.value ? "m17 9 5 6m0-6-5 6" : "M17 9a4 4 0 0 1 0 6m2.5-8.5a8 8 0 0 1 0 11" }, null, 8, sg)]))], 8, ag));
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
}, Sg = { class: "mt-2 space-y-2 text-left font-bold" }, Cg = { class: "font-tusker-7600 text-2xl leading-none" }, wg = "nullos.games.jackpot", Tg = /* @__PURE__ */ Ea({
	__name: "GameHeader",
	props: {
		sound: {},
		game: {},
		howTo: {},
		quiet: { type: Boolean }
	},
	setup(e) {
		let t = e, n = vm(), r = /* @__PURE__ */ U(!1), i = /* @__PURE__ */ U(), a = /* @__PURE__ */ U(), o = /* @__PURE__ */ U(), s = 0, c = 0, l = 0, u, d = !1, f = /* @__PURE__ */ new Set(), p = `nullos.games.seen.${t.game.id}`, m = /* @__PURE__ */ U(localStorage.getItem(p) !== "1");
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
		la(v, (e) => {
			if (!e) return;
			let t = e.wins.find((e) => !e.mine && e.id > (u ?? 1e400));
			t && g(`${t.name} hit ${t.text} on ${t.game}! +${t.won}`, t), u = Math.max(u ?? 0, ...e.wins.map((e) => e.id));
			let n = e.wins.filter((e) => e.mine).flatMap((e) => um.flatMap((t) => e.reactions[t].map((n) => ({
				key: `${e.id} ${t} ${n}`,
				text: `${n} ${t} your ${e.text}`
			})))), r = n.find((e) => !f.has(e.key));
			r && d && g(r.text), f = new Set(n.map((e) => e.key)), d = !0;
		}), la([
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
		la([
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
		return ho(() => {
			document.addEventListener("touchstart", S, { passive: !0 }), document.addEventListener("keydown", w), document.addEventListener("click", T), E = n?.watch();
		}), vo(() => {
			document.removeEventListener("touchstart", S), document.removeEventListener("keydown", w), document.removeEventListener("click", T), clearTimeout(s), clearTimeout(c), E?.();
		}), (t, s) => (K(), q("div", lg, [
			J("div", ug, [rs(t.$slots, "default"), Y(cg, {
				sound: e.sound,
				class: "absolute top-1/2 right-2 -translate-y-1/2"
			}, null, 8, ["sound"])]),
			W(n)?.data ? (K(), q("div", dg, [
				J("p", fg, [s[4] ||= J("span", {
					class: "size-5 rounded-full border-2 border-black bg-gold",
					"aria-hidden": "true"
				}, null, -1), X(B(W(n).coins.toLocaleString("en-CA")), 1)]),
				y.value && y.value.streak > 1 ? ra((K(), q("p", {
					key: 0,
					class: "-ml-1 shrink-0 text-sm font-black tabular-nums",
					"aria-label": `${y.value.streak} wins in a row`
				}, [X(" 🔥" + B(y.value.streak), 1)], 8, pg)), [[W(nh), y.value.streak]]) : Z("", !0),
				ra((K(), q("button", {
					type: "button",
					class: "relative min-w-0 flex-1 rounded-full border-[3px] border-black bg-pinky py-0.5 text-center text-sm leading-6 font-black tabular-nums after:absolute after:-inset-y-2 after:inset-x-0",
					onClick: _
				}, [J("span", mg, "Jackpot " + B(W(n).data.pot.toLocaleString("en-CA")), 1)])), [[W(nh), W(n).data.pot]]),
				J("button", {
					type: "button",
					class: "relative rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black after:absolute after:-inset-2 lg:hidden",
					onClick: s[0] ||= (e) => r.value = !0
				}, " 👑 Club "),
				J("button", {
					type: "button",
					class: "hidden rounded-full border-[3px] border-black bg-yellowy px-3 py-0.5 text-sm leading-6 font-black lg:block",
					onClick: s[1] ||= (e) => m.value = !0
				}, " How to play ")
			])) : Z("", !0),
			a.value ? ra((K(), q("div", {
				key: a.value.key,
				class: F(["absolute inset-x-2 top-full mt-1 flex items-center gap-1 rounded-2xl border-[3px] border-black pl-3 shadow-cartoon", a.value.best ? "bg-yellowy" : "bg-white"]),
				role: "status"
			}, [J("span", { class: F(["min-w-0 flex-1 py-2 leading-tight", a.value.best ? "pr-3 text-center font-tusker-7600 text-2xl uppercase" : "text-sm font-black"]) }, B(a.value.text), 3), a.value.win ? (K(!0), q(G, { key: 0 }, ns(W(um), (e) => (K(), q("button", {
				key: e,
				type: "button",
				class: "size-11 text-2xl",
				"aria-label": `Send ${a.value.win.name} ${e}`,
				onClick: (t) => function(e) {
					let { win: t } = a.value;
					a.value = void 0, n.react(t.id, e).catch(() => {});
				}(e)
			}, B(e), 9, hg))), 128)) : Z("", !0)], 2)), [[W(nh), a.value.key]]) : Z("", !0),
			J("div", gg, [o.value ? (K(), q("div", _g, [ra((K(), q("span", vg, [X(B(o.value.text), 1)])), [[W(nh), o.value.won]]), ra((K(), q("span", yg, [X("+" + B(o.value.won), 1)])), [[W(nh), o.value.won]])])) : Z("", !0), Y(rh, {
				ref_key: "confetti",
				ref: i
			}, null, 512)]),
			r.value && W(n) ? (K(), Tl(eg, {
				key: 2,
				club: W(n),
				onClose: s[2] ||= (e) => r.value = !1,
				onHowTo: s[3] ||= (e) => (r.value = !1, m.value = !0)
			}, null, 8, ["club"])) : Z("", !0),
			m.value ? (K(), q("div", bg, [J("div", xg, [
				s[5] ||= J("h2", { class: "font-tusker-7600 text-3xl uppercase" }, "How to play", -1),
				J("ol", Sg, [(K(!0), q(G, null, ns(e.howTo, (e, t) => (K(), q("li", {
					key: t,
					class: "flex gap-3"
				}, [J("span", Cg, B(t + 1), 1), J("span", null, B(e), 1)]))), 128))]),
				J("button", {
					type: "button",
					class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
					onClick: h
				}, " Let's go! ")
			])])) : Z("", !0)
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
}, n_ = /* @__PURE__ */ new Map();
document.fonts.load("20px tusker-7600").then(() => n_.clear(), () => {});
function r_(e, t) {
	let n = Math.max(16, Math.round(t)), r = `${e} ${n}`, i = n_.get(r);
	if (!i) {
		n_.size > 80 && n_.clear(), i = document.createElement("canvas"), i.width = i.height = n;
		let t = i.getContext("2d");
		t.scale(n / 100, n / 100), t.translate(50, 50), t.lineJoin = t.lineCap = "round", t.strokeStyle = "#000", t.lineWidth = 4, f_[e](t), n_.set(r, i);
	}
	return i;
}
function i_(e, t, n) {
	e.fillStyle = t, e.beginPath(), n(), e.fill(), e.stroke();
}
var a_ = (e, t, n, r, i, a = 0) => e.ellipse(t, n, r, i, a, 0, Math.PI * 2);
function o_(e, ...t) {
	t.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.closePath();
}
function s_(e, t, n, r, i = "#000") {
	e.fillStyle = i, e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fill();
}
function c_(e) {
	i_(e, "#ff8fb8", () => o_(e, [-34, -10], [-36, -34], [-12, -24])), i_(e, "#ff8fb8", () => o_(e, [34, -10], [36, -34], [12, -24])), i_(e, "#ffb3d1", () => a_(e, 0, 8, 37, 33)), s_(e, -24, 18, 6, "#ff8fb8"), s_(e, 24, 18, 6, "#ff8fb8"), i_(e, "#ff8fb8", () => a_(e, 0, 14, 15, 11)), s_(e, -5, 14, 3), s_(e, 5, 14, 3), e.beginPath(), e.arc(0, 24, 10, .35, Math.PI - .35), e.stroke();
}
function l_(e) {
	i_(e, "#ffd23f", () => {
		e.moveTo(-34, 14), e.bezierCurveTo(-34, -40, 34, -40, 34, 14), e.closePath();
	}), i_(e, "#ffe98a", () => e.roundRect(-8, -31, 16, 44, 6)), i_(e, "#ffb01f", () => e.roundRect(-44, 11, 88, 13, 6)), e.fillStyle = "#ffffffa0", e.fillRect(-25, -8, 6, 14);
}
function u_(e) {
	for (let t of [-14, 14]) s_(e, t, -2, 5), s_(e, t - 1.5, -4, 1.8, "#fff");
}
function d_(e, t, n, r) {
	i_(e, t, () => e.rect(-32, -8, 64, 50)), e.save(), e.beginPath(), e.rect(-30, -6, 60, 46), e.clip(), r(), e.restore(), i_(e, n, () => o_(e, [-44, -6], [0, -44], [44, -6])), i_(e, "#5b3216", () => e.roundRect(-10, 12, 20, 30, [
		10,
		10,
		0,
		0
	])), s_(e, 5, 28, 2, "#ffc233");
}
var f_ = {
	wild(e) {
		d_(e, "#ffd23f", "#ff9f1c", () => {}), e.font = "900 23px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.lineWidth = 7, e.strokeText("WILD", 0, 2), e.fillStyle = "#fff", e.fillText("WILD", 0, 2);
	},
	wolf(e) {
		i_(e, "#5c6784", () => o_(e, [-36, 0], [-40, -44], [-10, -24])), i_(e, "#5c6784", () => o_(e, [36, 0], [40, -44], [10, -24])), i_(e, "#7d8aa8", () => o_(e, [-38, -4], [-14, -27], [14, -27], [38, -4], [30, 22], [0, 44], [-30, 22])), i_(e, "#e3e8f2", () => a_(e, 0, 22, 19, 17)), e.lineWidth = 3;
		for (let t of [-1, 1]) e.fillStyle = "#ffe927", e.beginPath(), a_(e, t * 16, -5, 8, 6, t * .35), e.fill(), e.stroke(), s_(e, t * 14, -4, 3);
		i_(e, "#222", () => a_(e, 0, 11, 8, 6)), i_(e, "#8c1d2f", () => a_(e, 0, 29, 9, 6)), e.fillStyle = "#fff";
		for (let t of [-5, 5]) e.beginPath(), o_(e, [t - 3, 24], [t + 3, 24], [t, 30]), e.fill();
	},
	brickPig(e) {
		c_(e), i_(e, "#ffc233", () => o_(e, [-23, -18], [-27, -45], [-11, -32], [0, -48], [11, -32], [27, -45], [23, -18])), s_(e, 0, -27, 4, "#ff3d6e"), e.fillStyle = "#111", e.beginPath(), e.roundRect(-26, -10, 22, 14, 5), e.roundRect(4, -10, 22, 14, 5), e.rect(-6, -8, 12, 4), e.fill(), e.fillStyle = "#ffffff90", e.fillRect(-21, -7, 7, 3), e.fillRect(9, -7, 7, 3);
	},
	woodPig(e) {
		c_(e), u_(e), i_(e, "#e0413a", () => {
			e.moveTo(-28, -14), e.quadraticCurveTo(-24, -45, 0, -45), e.quadraticCurveTo(24, -45, 28, -14), e.closePath();
		}), i_(e, "#fff", () => e.roundRect(-31, -21, 62, 11, 5));
	},
	strawPig(e) {
		c_(e), u_(e), i_(e, "#ffd86b", () => {
			e.moveTo(-19, -18), e.quadraticCurveTo(-17, -43, 0, -43), e.quadraticCurveTo(17, -43, 19, -18), e.closePath();
		}), i_(e, "#ffd86b", () => a_(e, 0, -17, 40, 7)), e.fillStyle = "#5fd0b4", e.fillRect(-17, -29, 34, 6);
	},
	pint(e) {
		i_(e, "#21100a", () => o_(e, [-25, -22], [25, -22], [18, 42], [-18, 42])), i_(e, "#fff1cf", () => {
			e.moveTo(-28, -18), e.bezierCurveTo(-36, -38, -14, -42, -10, -34), e.bezierCurveTo(-4, -48, 14, -44, 13, -34), e.bezierCurveTo(26, -42, 35, -28, 27, -18), e.closePath();
		}), e.strokeStyle = "#ffffff70", e.lineWidth = 5, e.beginPath(), e.moveTo(-15, -8), e.lineTo(-11, 28), e.stroke();
	},
	brick(e) {
		for (let [t, n] of [
			[-40, 6],
			[2, 6],
			[-19, -22]
		]) i_(e, "#e0563f", () => e.roundRect(t, n, 38, 25, 4)), e.fillStyle = "#ffffff50", e.fillRect(t + 5, n + 5, 26, 5);
	},
	log(e) {
		for (let [t, n] of [
			[-20, 16],
			[20, 16],
			[0, -14]
		]) {
			i_(e, "#8a5128", () => a_(e, t, n, 20, 20)), e.lineWidth = 2.5, e.strokeStyle = "#8a5128", s_(e, t, n, 14, "#e8b878");
			for (let r of [9, 4]) e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.stroke();
			e.lineWidth = 4, e.strokeStyle = "#000";
		}
	},
	hay(e) {
		i_(e, "#ffd23f", () => e.roundRect(-38, -20, 76, 50, 10)), e.strokeStyle = "#d99a1c", e.lineWidth = 3;
		for (let t = 0; t < 11; t++) e.beginPath(), e.moveTo(-31 + t * 6, -12 + t % 3 * 5), e.lineTo(-27 + t * 5.5, 18 + t % 2 * 5), e.stroke();
		e.strokeStyle = "#a1430f", e.lineWidth = 5;
		for (let t of [-16, 16]) e.beginPath(), e.moveTo(t, -19), e.lineTo(t, 29), e.stroke();
	},
	hat: l_,
	builder(e) {
		c_(e), u_(e), e.save(), e.translate(0, -23), e.scale(.8, .8), l_(e), e.restore();
	},
	straw: (e) => d_(e, "#ffe08a", "#f2b632", () => {
		e.strokeStyle = "#d99a1c", e.lineWidth = 2.5;
		for (let t = -28; t < 32; t += 6) e.beginPath(), e.moveTo(t, -8), e.lineTo(t + 3, 42), e.stroke();
		e.strokeStyle = "#000", e.lineWidth = 4;
	}),
	wood: (e) => d_(e, "#c98a4b", "#7a4520", () => {
		e.lineWidth = 2.5;
		for (let t = 4; t < 42; t += 11) e.beginPath(), e.moveTo(-32, t), e.lineTo(32, t), e.stroke();
		e.lineWidth = 4;
	}),
	bricks: (e) => d_(e, "#e0563f", "#5c6784", () => {
		e.strokeStyle = "#ffd9cf", e.lineWidth = 2.5;
		for (let t = 0; t < 5; t++) {
			e.beginPath(), e.moveTo(-32, t * 10), e.lineTo(32, t * 10);
			for (let n = -30 + t % 2 * 9; n < 32; n += 18) e.moveTo(n, t * 10), e.lineTo(n, t * 10 + 10);
			e.stroke();
		}
		e.strokeStyle = "#000", e.lineWidth = 4;
	})
}, p_ = {}, m_ = /* @__PURE__ */ new Map();
document.fonts.load("20px tusker-7600").then(() => m_.clear(), () => {});
function h_(e, t) {
	p_[e] = t, m_.clear();
}
function g_(e, t) {
	let n = Math.max(16, Math.round(t)), r = n1[e];
	if (!(r && (e !== "wolf" && e !== "manef" || p_.manef) && (e !== "wild" && e !== "builder" && e !== "max" || p_.max))) return r_(e === "manef" ? "wolf" : e === "max" ? "builder" : e === "ham" || e === "coin" ? "pint" : e, t);
	let i = `${e} ${n}`, a = m_.get(i);
	if (!a) {
		m_.size > 60 && m_.clear(), a = document.createElement("canvas"), a.width = a.height = n;
		let e = a.getContext("2d");
		e.imageSmoothingQuality = "high", e.scale(n / 100, n / 100), e.translate(50, 50), e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.lineWidth = 4, r(e), m_.set(i, a);
	}
	return a;
}
function __(e, t, n, r = 0) {
	let i = new Path2D(n);
	e.fillStyle = t, e.fill(i), r && (e.lineWidth = r, e.stroke(i));
}
function v_(e, t, n, r, i, a, o = 0, s = 0) {
	e.beginPath(), e.ellipse(n, r, i, a, o, 0, Math.PI * 2), e.fillStyle = t, e.fill(), s && (e.lineWidth = s, e.stroke());
}
function y_(e, t, n) {
	e.save(), e.clip(new Path2D(t)), n(), e.restore();
}
function b_(e, t, n, ...r) {
	e.save(), e.strokeStyle = t, e.lineWidth = n, e.beginPath();
	for (let [t, n, i, a] of r) e.moveTo(t, n), e.quadraticCurveTo(t + i * .2, n + a * .7, t + i, n + a);
	e.stroke(), e.restore();
}
var x_ = "M-44 118 C-58 20 -28 -92 96 -96 C214 -96 254 10 244 112 L226 92 L216 122 L198 84 L184 106 L166 70 L150 92 L132 62 L112 86 L92 62 L74 90 L54 68 L38 100 L20 78 L4 112 L-12 90 L-26 126 Z", S_ = "M-46 96 C-76 170 -70 262 -46 344 L-34 326 L-24 362 L-10 330 L4 352 C16 300 -2 262 4 214 C6 170 10 130 22 84 Z", C_ = "M184 84 C200 130 202 180 206 226 C208 262 202 284 210 312 L222 292 L234 318 L246 286 C268 220 262 150 246 92 Z";
function w_(e, t = !1) {
	let n = t ? 15 : 9;
	e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000";
	let r = e.createLinearGradient(-50, -90, 230, 180);
	for (let [e, t] of [
		[0, "#a9b6d0"],
		[.45, "#7f8dad"],
		[1, "#56617f"]
	]) r.addColorStop(e, t);
	for (let [i, a, o, s] of [[
		14,
		-62,
		-.36,
		0
	], [
		186,
		-58,
		.4,
		1
	]]) e.save(), e.translate(i, a), e.rotate(o), e.scale(t ? .95 : 1, t ? .6 : .88), __(e, r, "M-46 30 C-44 -28 -22 -78 2 -112 C26 -76 44 -28 46 30 Z", n), __(e, "#ffb3d1", "M-23 18 C-22 -22 -10 -52 2 -78 C14 -52 24 -22 24 18 Z"), s && __(e, "#6b7898", "M-15 -80 C-4 -98 0 -108 2 -112 C20 -88 34 -62 38 -36 C22 -48 2 -62 -15 -80 Z", n * .8), e.restore();
	e.save(), t && (e.beginPath(), e.moveTo(-10, 0), e.lineTo(222, 0), e.lineTo(218, 290), e.bezierCurveTo(200, 392, 40, 392, -12, 300), e.closePath(), e.clip()), e.drawImage(p_.manef, 0, 0), e.restore(), t && (e.lineWidth = n, e.beginPath(), e.moveTo(216, 296), e.bezierCurveTo(196, 388, 44, 388, 0, 330), e.stroke()), e.save(), e.beginPath(), e.rect(0, 0, 200, 200), e.clip(), e.globalAlpha = .28, e.translate(0, 13), __(e, "#1a1030", x_), e.restore(), t || (__(e, r, "M-60 330 C-24 326 6 344 16 384 L2 398 L24 424 L8 446 L28 476 L12 500 L30 530 L16 556 L30 590 L20 640 L-110 640 C-116 500 -110 380 -60 330 Z", n), b_(e, "rgba(255,255,255,.35)", 7, [
		-70,
		400,
		-12,
		40
	], [
		-40,
		440,
		-8,
		44
	], [
		-72,
		500,
		-8,
		46
	], [
		-34,
		540,
		-6,
		44
	]));
	for (let t of [S_, C_]) __(e, r, t, n);
	b_(e, "rgba(30,35,60,.4)", n * .6, [
		-40,
		170,
		4,
		36
	], [
		-26,
		236,
		2,
		34
	], [
		232,
		150,
		2,
		34
	], [
		230,
		214,
		-4,
		34
	]), __(e, r, x_, n), y_(e, x_, () => {
		__(e, "rgba(50,58,88,.55)", "M70 -110 L132 -110 C126 -60 122 -30 116 -4 L86 -4 C80 -36 76 -64 70 -110 Z"), v_(e, "rgba(255,255,255,.22)", -4, -28, 26, 58, .35);
	}), b_(e, "rgba(255,255,255,.5)", n * .55, [
		-20,
		50,
		-2,
		28
	], [
		4,
		34,
		-2,
		28
	], [
		34,
		24,
		0,
		24
	]), b_(e, "rgba(30,35,60,.4)", n * .55, [
		224,
		44,
		2,
		28
	], [
		202,
		26,
		2,
		28
	], [
		176,
		20,
		0,
		24
	]), __(e, "#e6ebf5", "M58 6 C60 -26 82 -36 101 -36 C122 -36 144 -26 146 6 C146 34 126 48 102 48 C78 48 58 34 58 6 Z", n * .8), v_(e, "#23202e", 102, -20, 22, 15, 0, n * .5), v_(e, "rgba(255,255,255,.7)", 95, -25, 6, 3.5), e.lineWidth = n * .6, e.stroke(new Path2D("M102 -4 V14 M76 12 Q90 30 102 14 Q114 30 128 12"));
	for (let t of [84, 120]) __(e, "#fff", `M${t - 8} 22 L${t + 8} 22 L${t} 44 Z`, n * .45);
	for (let t of [-1, 1]) e.save(), e.translate(102 + t * 61, -26), e.scale(t, 1), v_(e, "#ffe14a", 0, 0, 20, 16, .2, n * .6), v_(e, "#000", -5, 3, 7, 9), v_(e, "#fff", -8, -1, 2.6, 2.6), __(e, "#56617f", "M-28 -6 L24 -30 L28 -12 L-20 4 Z", n * .6), e.restore();
}
var T_ = "M216 74 C210 -8 252 -64 322 -66 C396 -66 432 -8 424 84 C396 44 362 30 322 30 C282 30 244 42 216 74 Z", E_ = "M200 88 C196 78 204 66 216 62 C250 32 286 20 324 20 C366 20 404 36 432 72 C442 84 446 98 436 108 C430 114 420 112 412 104 C388 72 358 58 322 57 C284 57 250 68 220 96 C212 102 204 98 200 88 Z";
function e1(e, t = !1) {
	let n = t ? 11 : 8;
	e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.save(), e.beginPath(), e.rect(0, 0, 484, 649), e.clip(), e.drawImage(p_.max, 0, 0), e.restore();
	let r = e.createLinearGradient(220, -50, 430, 70);
	for (let [e, t] of [
		[0, "#ffe98c"],
		[.35, "#ffd22e"],
		[.75, "#f7b21c"],
		[1, "#d98a10"]
	]) r.addColorStop(e, t);
	__(e, r, T_, n), y_(e, T_, () => {
		for (let [t, r, i] of [
			[
				322,
				0,
				30
			],
			[
				268,
				-26,
				15
			],
			[
				378,
				28,
				15
			]
		]) {
			let a = `M${t - i / 2} 60 C${t - i / 2 + r * .2} 10 ${t - i / 2 - r * .4} -40 ${322 + (t - 322) * .45 - i / 2} -76 L${322 + (t - 322) * .45 + i / 2} -76 C${t + i / 2 - r * .4} -40 ${t + i / 2 + r * .2} 10 ${t + i / 2} 60 Z`;
			__(e, i > 20 ? "#ffe063" : "#ffd94a", a, n * .55);
		}
		v_(e, "rgba(255,255,255,.75)", 244, -10, 8, 27, .42), v_(e, "rgba(255,255,255,.75)", 262, -44, 7, 9, .8), e.strokeStyle = "rgba(150,80,0,.35)", e.lineWidth = 16, e.stroke(new Path2D("M214 70 C250 34 286 22 324 22 C366 22 404 38 432 76")), e.strokeStyle = "#000";
	}), e.save(), e.translate(322, -6), e.rotate(-.05), __(e, "#fff", "M-35 -16 H35 V17 H-35 Z", n * .6), e.font = "27px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = "#d3222a", e.fillText("MAX", 0, 3), e.restore();
	let i = e.createLinearGradient(200, 40, 440, 100);
	for (let [e, t] of [
		[0, "#ffdf5e"],
		[.5, "#ffc21f"],
		[1, "#e2920f"]
	]) i.addColorStop(e, t);
	__(e, i, E_, n), y_(e, E_, () => {
		e.strokeStyle = "rgba(140,70,0,.45)", e.lineWidth = 13, e.stroke(new Path2D("M206 104 C250 66 284 57 322 57 C360 57 392 72 426 116")), e.strokeStyle = "rgba(255,255,255,.7)", e.lineWidth = 5, e.stroke(new Path2D("M222 70 C254 42 288 31 322 31")), e.strokeStyle = "#000";
	});
}
function t1(e, t, n, r, i = "#fff") {
	e.font = `${r}px tusker-7600, Impact, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineWidth = r * .32, e.strokeText(t, 0, n), e.fillStyle = i, e.fillText(t, 0, n);
}
var n1 = {
	wolf(e) {
		e.scale(.2, .2), e.translate(-94, -128), w_(e, !0);
	},
	manef(e) {
		e.scale(.125, .125), e.translate(-140, -234), w_(e);
	},
	max(e) {
		e.scale(.15, .15), e.translate(-262, -258), e1(e);
	},
	wild(e) {
		e.save(), e.beginPath(), e.arc(0, 2, 44, 0, Math.PI * 2), e.fillStyle = "#5fd0b4", e.fill(), e.lineWidth = 5, e.stroke(), e.beginPath(), e.rect(-50, -50, 100, 52), e.arc(0, 2, 41.5, 0, Math.PI), e.clip(), e.scale(.255, .255), e.translate(-322, -122), e1(e, !0), e.restore(), t1(e, "WILD", 37, 20, "#ffe927");
	},
	builder(e) {
		e.scale(.27, .27), e.translate(-322, -128), e1(e);
	},
	pint(e) {
		e.save(), e.rotate(-.08), __(e, "#2f6fd6", "M-40 -30 H36 V32 H-40 Z", 4), e.strokeStyle = "rgba(255,255,255,.28)", e.lineWidth = 1.4, e.beginPath();
		for (let t = -28; t < 34; t += 12) e.moveTo(t, -28), e.lineTo(t, 30);
		for (let t = -18; t < 30; t += 12) e.moveTo(-38, t), e.lineTo(34, t);
		e.stroke(), e.strokeStyle = "#fff", e.lineWidth = 3.4, e.stroke(new Path2D("M-20 22 V-2 L-1 -19 L18 -2 V22 Z M-6 22 V8 H5 V22")), e.strokeStyle = "#000", __(e, "#dbe9ff", "M33 -34 Q43 -34 43 -25 V29 Q43 37 33 36 Z", 4), e.restore();
	},
	coin(e) {
		v_(e, "#c98414", 0, 5, 38, 38, 0, 6), v_(e, "#ffc233", 0, -2, 38, 38, 0, 6), v_(e, "#ffe27a", 0, -2, 26, 26), t1(e, "G", 0, 34, "#fff");
	},
	ham(e) {
		v_(e, "#fff", 0, 27, 46, 13, 0, 4), v_(e, "#dfe6f2", 0, 25, 33, 7), __(e, "#f6e2c4", "M24 0 L36 -13 Q32 -24 41 -26 Q48 -26 47 -17 Q54 -13 48 -6 Q42 -3 38 -7 L29 9 Z", 4), __(e, "#e8668c", "M-40 10 Q-42 -24 -10 -28 Q24 -30 32 -2 Q34 22 4 26 Q-34 30 -40 10 Z", 4), v_(e, "#ffb3c8", -20, 4, 14, 17, .2, 3), v_(e, "#fff", -21, 4, 4.5, 6, .2, 2), e.strokeStyle = "rgba(255,255,255,.6)", e.lineWidth = 4, e.beginPath(), e.moveTo(0, -20), e.quadraticCurveTo(14, -19, 21, -9), e.stroke(), e.strokeStyle = "#000";
	}
};
// new-games/blow-the-shack/backdrop.ts
function r1(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var i1 = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), a1 = () => i1.matches, o1 = [
	"free",
	"touchUp",
	"home",
	"mansions"
], s1 = (e, t, n, r, i) => ({
	id: `blow-${e}-${t}`,
	tier: n,
	title: r,
	detail: i,
	of: e,
	need: t
}), c1 = [
	s1("best", 10, "uncommon", "Huff and Puff", "Win 10x in one spin"),
	s1("spins", 100, "uncommon", "Under Construction", "Play 100 spins"),
	s1("houses", 50, "rare", "Demolition", "Blow down 50 houses"),
	s1("climbs", 5, "rare", "Social Climber", "Climb the mansion 5 times"),
	s1("spins", 1e3, "rare", "Overtime", "Play 1000 spins"),
	s1("best", 50, "epic", "Approved by Max", "Win 50x in one spin"),
	s1("bricks", 15, "epic", "Brick by Brick", "Blow down 15 brick houses"),
	s1("kinds", o1.length, "lore", "Full Renovation", "Play all 4 kinds of free spins"),
	s1("best", 100, "gooner", "Blown Away", "Win 100x in one spin")
], l1 = {
	id: "blow-card",
	tier: "crown",
	title: "Manef Card",
	detail: "Reach every Blow the Shack milestone",
	card: "manef-shack"
}, u1 = {
	id: "secret-blow",
	title: "Ground Floor",
	detail: "Manef went up the mansion and stopped on the ground floor"
}, d1 = (e, t) => Math.min(e.need, Math.floor(t[e.of]));
function f1(e) {
	let t = c1.filter((t) => d1(t, e) >= t.need).map((e) => e.id);
	return t.length === c1.length ? [...t, l1.id] : t;
}
// games/blow-the-shack/rules.ts
var p1 = [
	10,
	20,
	50,
	100
], m1 = {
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
}, h1 = {
	mini: 20,
	minor: 50,
	major: 200,
	grand: 500
}, g1 = [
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
], _1 = (e) => typeof e == "string" && !(e in h1), v1 = (e) => typeof e == "number" ? e : h1[e], y1 = {
	free: 20,
	climb: 22
}, b1 = (e, t) => e * (t ? y1[t] : 1), x1 = (e, t) => (e % t + t) % t, S1 = (e) => Math.max(0, Math.min(1, e)), C1 = (e) => e >= 1 ? 1 : e <= 0 ? 0 : 1 + 2.7 * (e - 1) ** 3 + 1.7 * (e - 1) ** 2, w1 = {
	free: "Free spins",
	touchUp: "Fresh paint",
	home: "Big reno",
	mansions: "All brick"
}, T1 = 84, E1;
function e0(e, t, n, r) {
	let i = e.createLinearGradient(0, 0, 0, r);
	for (let [e, t] of [
		[0, "#1b1446"],
		[.42, "#5a2f7c"],
		[.72, "#d9607a"],
		[1, "#ffb974"]
	]) i.addColorStop(e, t);
	e.fillStyle = i, e.fillRect(0, 0, t, n);
	for (let n = 0; n < 46; n++) e.globalAlpha = .25 + n * 37 % 60 / 100, e.fillStyle = "#fff", e.fillRect((n * 83 + 17) % t, (n * 47 + 9) % (r * .42), n % 5 ? 1.6 : 2.4, n % 5 ? 1.6 : 2.4);
	e.globalAlpha = 1;
	let a = e.createRadialGradient(t * .5, r, 10, t * .5, r, Math.max(t, 420) * .62);
	a.addColorStop(0, "rgba(255,238,170,.95)"), a.addColorStop(.3, "rgba(255,190,110,.5)"), a.addColorStop(1, "rgba(255,170,100,0)"), e.fillStyle = a, e.fillRect(0, 0, t, r);
	for (let [n, i, a, o] of [[
		"#5b2f63",
		86,
		25,
		3
	], [
		"#33214f",
		60,
		19,
		8
	]]) {
		e.fillStyle = n;
		for (let n = -1; n * a < t + a; n++) {
			let t = n * a + (n * 7 + o) % 5 * 2, s = i * (.65 + (n + 40) * 13 * o % 10 / 22);
			for (let n = 0; n < 3; n++) e.beginPath(), e.moveTo(t, r - s + n * s * .22), e.lineTo(t - a * (.42 + n * .17), r - s * .52 + n * s * .27), e.lineTo(t + a * (.42 + n * .17), r - s * .52 + n * s * .27), e.fill();
		}
	}
	e.strokeStyle = "#1d1233", e.lineCap = e.lineJoin = "round";
	for (let [n, i] of [[t * .09, 1], [t * .93, .82]]) {
		e.save(), e.translate(n, r + 3), e.rotate(i === 1 ? .035 : -.05), e.lineWidth = 5, e.beginPath();
		for (let t of [
			-46,
			-16,
			14,
			44
		]) e.moveTo(t * i, 0), e.lineTo(t * i, -74 * i);
		e.moveTo(-56 * i, -74 * i), e.lineTo(-1 * i, -118 * i), e.lineTo(54 * i, -74 * i), e.closePath(), e.moveTo(-46 * i, -36 * i), e.lineTo(44 * i, -40 * i), e.moveTo(-46 * i, 0), e.lineTo(-16 * i, -74 * i), e.stroke(), e.restore();
	}
	let o = e.createLinearGradient(0, r, 0, n);
	o.addColorStop(0, "#8a4f3c"), o.addColorStop(.3, "#5a3040"), o.addColorStop(1, "#2a1838"), e.fillStyle = o, e.fillRect(0, r, t, n - r), e.fillStyle = "#2a1838";
	for (let i = 0; i < 26; i++) e.globalAlpha = .35, e.beginPath(), e.ellipse((i * 97 + 20) % t, r + 8 + i * 53 % Math.max(20, n - r), 9 + i % 4 * 6, 2 + i % 3, 0, 0, Math.PI * 2), e.fill();
	e.globalAlpha = 1;
}
function t0(e, { w: t, h: n, bottom: r, ratio: i }, a, o) {
	let s = Math.round(r - Math.min(46, n * .07)), c = `${t} ${n} ${s} ${i}`;
	if (E1?.key !== c) {
		let e = document.createElement("canvas");
		e.width = Math.max(1, Math.round(t * i)), e.height = Math.max(1, Math.round(n * i));
		let r = e.getContext("2d");
		r.scale(i, i), e0(r, t, n, s), E1 = {
			key: c,
			canvas: e
		};
	}
	e.drawImage(E1.canvas, 0, 0, t, n);
	for (let n = 0; n < 12; n++) {
		let r = x1(n * 97 + a * (.02 + o * .5), t + 40) - 20, i = 30 + x1(n * 67, s - 40) + Math.sin(a / 300 + n) * 12;
		e.save(), e.translate(r, i), e.rotate(a / 260 + n), e.fillStyle = n % 2 ? "#ffa24b" : "#ffe08a", e.beginPath(), e.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2), e.fill(), e.restore();
	}
}
function n0(e, t, n, r, i, a = "#fff") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .28, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function r0(e, { w: t, top: n }, { total: r, text: i }) {
	n0(e, r.toLocaleString("en-CA"), t / 2, n + 32, 44, "#ffe927"), n0(e, i, t / 2, n + 67, 18);
}
function i0(e, t, n, r, i, a, o = 19, s = 0) {
	let c = C1(a / 260);
	if (!c) return;
	e.save(), e.translate(n, r), e.scale(c, c), e.font = `${o}px tusker-7600, Impact, sans-serif`, e.textAlign = "center", e.textBaseline = "middle";
	let l = e.measureText(t).width / 2 + o * .6, u = Math.max(l + 6 - n, Math.min(i - l - 6 - n, l * s));
	e.lineJoin = "round", e.strokeStyle = "#000", e.fillStyle = "#fff", e.lineWidth = 6;
	for (let t of ["stroke", "fill"]) e.beginPath(), e.roundRect(u - l, -o * 2.35, l * 2, o * 1.75, o * .6), e.moveTo(-7, -o * .7), e.lineTo(0, 0), e.lineTo(9, -o * .7), e.closePath(), e[t]();
	e.fillStyle = "#000", e.fillText(t, u, -o * 1.4), e.restore();
}
var a0 = [
	"",
	"#ffd23f",
	"#b9743a",
	"#f0503a"
];
function o0(e, t, n, r, i, a) {
	let o = Math.max(0, 1 - a / 350), s = r * (.1 + o * .12);
	e.lineWidth = s, e.strokeStyle = "#000", e.strokeRect(t + s / 2, n + s / 2, r - s, r - s), e.lineWidth = s - 3, e.strokeStyle = o > .6 ? "#fff" : a0[i], e.strokeRect(t + s / 2, n + s / 2, r - s, r - s);
}
function s0(e, t, n, r, i) {
	e.save(), e.translate(t, n), e.rotate(i), e.fillStyle = "#c3cbd9", e.strokeStyle = "#000", e.lineWidth = 2.5, e.beginPath(), e.rect(-r / 2, -6, r, 12), e.fill(), e.stroke(), e.fillStyle = "rgba(255,255,255,.55)", e.fillRect(-r / 2 + 3, -3.5, r - 6, 2.5), e.restore();
}
var c0 = 54, l0 = Em();
function u0(e, t, n, r, i, a, o) {
	if (!(a <= 0)) {
		e.save(), e.strokeStyle = "#fff", e.lineCap = "round";
		for (let s = 0; s < 12; s++) {
			let c = x1(i / 400 + s * .381, 1), l = o - s / 11 * .95, u = 26 + c * r;
			e.globalAlpha = a * Math.min(1, (1 - c) * 1.5) * .85, e.lineWidth = 3 + s % 3 * 1.6, e.beginPath(), e.moveTo(t + Math.cos(l) * u, n + Math.sin(l) * u), e.lineTo(t + Math.cos(l) * (u + 32), n + Math.sin(l) * (u + 32)), e.stroke();
		}
		e.restore();
	}
}
function d0(e, t, n, r, i, a) {
	e.fillStyle = "#2a1408", e.beginPath(), e.roundRect(n + i * .17, r - 47, i * .66, 34, 9), e.fill(), e.stroke(), n0(e, t, a / 2, r - 29, Math.min(24, i * 1.2 / Math.max(8, t.length)), "#ffe927");
}
function f0(e, t, n, r) {
	let { rows: i, turned: a, symbolAt: o, spinning: s, landedFor: c, tense: l, wins: u, hot: d, frames: f, builtFor: p, thrown: m, throwing: h, sign: g, blownFor: _, wonFor: v, bigWin: y } = r, { w: b, ratio: x } = t, S = s.some(Boolean);
	t0(e, t, n, +!!S);
	let C = t.bottom - t.top, w = Math.min((b - 34) / 5, (C - c0 - 16 - (r.hud ? T1 : 62)) / i, 116), T = w * 5, E = w * i, D = (b - T) / 2, ee = C - E - c0 - 16, O = Math.min(ee, 176), k = t.top + O + (ee - O) * .5 + c0;
	e.strokeStyle = "#000", e.lineJoin = e.lineCap = "round";
	let A = r.hud ? Math.min(T * .38, 190) : Math.min(T * .22, 130), j = S1(1 - _ / 700), M = j ? 1 + Math.sin(j * Math.PI) * .09 : l >= 0 ? 1.1 + Math.sin(n / 45) * .03 : d === "wolf" ? 1.12 : 1 + Math.sin(n / 620) * .012, N = O * 1.5 * (r.hud ? .86 : 1);
	e.save(), e.translate(b / 2 - A + (l >= 0 ? Math.sin(n / 40) * 2 : 0), k - c0 + N * .36), e.rotate(j * .07), e.scale(M, M), e.drawImage(g_("manef", N * x), -N * .5, -N, N, N), e.restore();
	let te = O * 1.34 * (r.hud ? .86 : 1), ne = m.length ? Math.abs(Math.sin(n / 90)) * 12 : d === "hat" ? Math.abs(Math.sin(n / 130)) * 9 : v < 1300 ? Math.abs(Math.sin(v / 105)) * 11 * (1 - v / 1300) : Math.sin(n / 540 + 2) * 2;
	e.drawImage(g_("max", te * x), b / 2 + A - te * .53, k - c0 + te * .3 - te - ne, te, te), u0(e, b / 2 - A + N * .02, k - c0 - N * .2, T * .75, n, j, .3);
	let re = y && !l0 && v < 2e3 ? Math.abs(Math.sin(v / 2e3 * Math.PI * 3)) * (1 - v / 2e3) ** 1.4 : 0;
	e.save(), e.translate(D + T, k), e.rotate(re * .16), e.translate(-D - T, -k - re * 26), e.lineWidth = 4, e.fillStyle = "#a3492c", e.beginPath(), e.moveTo(D - 15, k - 8), e.lineTo(D + 22, k - 58), e.lineTo(D + T - 28, k - 51), e.lineTo(D + T + 15, k - 8), e.closePath(), e.fill(), e.save(), e.clip(), e.strokeStyle = "rgba(60,15,5,.4)", e.lineWidth = 2.5;
	for (let t = 0; t < 4; t++) {
		let n = k - 50 + t * 13;
		e.beginPath(), e.moveTo(D - 20, n), e.lineTo(D + T + 20, n);
		for (let r = D - 20 + t % 2 * 11; r < D + T + 20; r += 22) e.moveTo(r, n), e.lineTo(r, n + 13);
		e.stroke();
	}
	e.restore(), e.strokeStyle = "#000", e.lineWidth = 4, e.beginPath(), e.moveTo(D - 15, k - 8), e.lineTo(D + 22, k - 58), e.lineTo(D + T - 28, k - 51), e.lineTo(D + T + 15, k - 8), e.closePath(), e.stroke(), d0(e, g, D, k, T, b), e.restore();
	let ie = e.createLinearGradient(D - 11, 0, D + T + 11, 0);
	for (let [e, t] of [
		[0, "#b4713c"],
		[.5, "#8a5128"],
		[1, "#a0612f"]
	]) ie.addColorStop(e, t);
	e.fillStyle = ie, e.beginPath(), e.roundRect(D - 11, k - 10, T + 22, E + 22, 9), e.fill(), e.stroke();
	for (let t = 0; t < 14; t++) {
		let r = u.length || l >= 0 ? Math.floor(n / 90 + t) % 2 == 0 : Math.floor(n / 160) % 4 == t % 4;
		for (let n of [k - 5, k + E + 6]) e.fillStyle = r ? "#ffe927" : "#c07a3e", e.beginPath(), e.arc(D + (t + .5) / 14 * T, n, 2.8, 0, Math.PI * 2), e.fill();
	}
	e.save(), e.beginPath(), e.roundRect(D, k, T, E, 8), e.clip();
	let ae = e.createLinearGradient(0, k, 0, k + E);
	ae.addColorStop(0, "#e6cf9f"), ae.addColorStop(.2, "#fff8e3"), ae.addColorStop(.8, "#fff8e3"), ae.addColorStop(1, "#e6cf9f"), e.fillStyle = ae, e.fillRect(D, k, T, E);
	for (let t = 0; t < 5; t++) {
		let r = D + t * w;
		l === t && (e.fillStyle = `rgba(255,61,110,${.3 + Math.sin(n / 70) * .18})`, e.fillRect(r, k, w, E));
		let p = s[t] ? 0 : Math.sin(Math.min(1, c[t] / 180) * Math.PI) * w * .09, m = a[t];
		for (let a = Math.floor(m) - i; a <= Math.floor(m) + 1; a++) {
			let c = m - a;
			if (c <= -1 || c >= i) continue;
			let l = o(t, a), h = k + c * w + p, g = !S && u.some((e) => t < e.count && (l === e.symbol || l === "wild")), _ = !s[t] && (l === d || l === "hat" && (d === void 0 || !!f)), v = w * (f ? .8 : .92);
			(g || l === d && !S) && (e.fillStyle = g ? "#ffe927" : "#ff9db8", e.fillRect(r + 1, h + 1, w - 2, w - 2), v *= 1 + Math.sin(n / 110) * .07), e.globalAlpha = !S && (u.length || d) && !g && !_ ? .32 : 1;
			let y = s[t] && m % 1 != 0 ? 1.12 : 1;
			e.drawImage(g_(l, w * .92 * x), r + (w - v) / 2, h + (w - v * y) / 2, v, v * y), e.globalAlpha = 1;
		}
		t && (e.fillStyle = "rgba(80,40,10,.35)", e.fillRect(r - 1, k, 2, E));
	}
	f?.forEach((t, n) => {
		t && o0(e, D + n % 5 * w, k + Math.floor(n / 5) * w, w, t, p[n]);
	}), e.restore(), e.lineWidth = 4, e.strokeStyle = "#000", e.beginPath(), e.roundRect(D, k, T, E, 8), e.stroke(), s0(e, D - 2, k - 7, 38, -.72), s0(e, D + T + 1, k + E + 3, 40, -.6), s0(e, D + T - 6, k - 38, 34, .5);
	let oe = {
		x: b / 2 + A,
		y: k - c0 - te * .25
	};
	if (m.forEach((t, n) => {
		let r = S1(h * 1.6 - n * .12);
		if (!r) return;
		let i = oe.x + (D + (t % 5 + .5) * w - oe.x) * r, a = oe.y + (k + (Math.floor(t / 5) + .5) * w - oe.y) * r - Math.sin(r * Math.PI) * 60;
		e.save(), e.translate(i, a), e.rotate((1 - r) * 9), e.drawImage(g_("hat", w * .9 * x), -w * .45, -w * .45, w * .9, w * .9), e.restore();
	}), !S && u.length && v < 1300 && !l0) {
		let t = u.flatMap((e) => [...Array(e.count).keys()].flatMap((t) => [...Array(i).keys()].filter((n) => [e.symbol, "wild"].includes(o(t, a[t] - n))).map((e) => [t, e]))).slice(0, 12), n = y ? 4 : 2;
		t.forEach(([t, r], i) => {
			for (let a = 0; a < n; a++) {
				let n = (v - i * 22 - a * 70) / 850;
				if (n <= 0 || n >= 1) continue;
				let o = (i * 7 + a * 5) % 9 / 4 - 1, s = w * .36;
				e.save(), e.globalAlpha = Math.min(1, (1 - n) * 4), e.translate(D + (t + .5) * w + o * w * .9 * n, k + (r + .5) * w - Math.sin(n * Math.PI * .75) * w * (1.5 + a % 2 * .5) + n * n * w), e.scale(Math.max(.15, Math.abs(Math.cos(n * 9 + i))), 1), e.drawImage(g_("coin", s * x), -s / 2, -s / 2, s, s), e.restore();
			}
		});
	}
	r.hud && r0(e, t, r.hud);
}
function p0(e, t, n, r, i, a, o) {
	let { w: s, h: c, ratio: l } = t, u = i >= 0;
	t0(e, t, n, 0), e.fillStyle = `rgba(8,6,40,${S1(r / g1.length) * .75})`, e.fillRect(0, 0, s, c);
	let d = Math.min(s * .56, 260), f = s * .6 - d / 2, p = t.top + T1, m = p + (t.bottom - p) * .72, h = (e) => m - (e - r) * 50;
	e.lineWidth = 4, e.lineJoin = "round", e.strokeStyle = "#000";
	let g = h(-.5);
	g < c && (e.fillStyle = "#5fae5c", e.fillRect(0, g, s, c - g), e.beginPath(), e.moveTo(0, g), e.lineTo(s, g), e.stroke());
	let _ = h(g1.length - .5);
	_ > -90 && (e.fillStyle = "#ff61a8", e.beginPath(), e.moveTo(f - 18, _), e.lineTo(f + d / 2, _ - 76), e.lineTo(f + d + 18, _), e.closePath(), e.fill(), e.stroke()), g1.forEach(({ prize: t }, i) => {
		let o = h(i) - 25;
		if (o > c || o < -50) return;
		let s = Math.round(r) === i;
		e.globalAlpha = u && !s ? .45 : 1, e.fillStyle = s && (!u || Math.floor(n / 120) % 2) ? "#ffe927" : typeof t == "number" ? t >= 250 ? "#ffc233" : t >= 100 ? "#70acfe" : "#fff1cf" : _1(t) ? "#5fd0b4" : t === "grand" ? "#ff6161" : "#ff9cdd", e.fillRect(f, o, d, 50), e.strokeRect(f, o, d, 50);
		for (let t of [f + 13, f + d - 25]) e.fillStyle = s ? "#fff" : "#33406e", e.fillRect(t, o + 14, 12, 20), e.lineWidth = 2, e.strokeRect(t, o + 14, 12, 20), e.lineWidth = 4;
		n0(e, function(e, t) {
			return typeof e == "number" ? String(e * t) : _1(e) ? w1[e] : `${e} ${v1(e) * t}`;
		}(t, a).toUpperCase(), f + d / 2, o + 25, s ? 26 : 21), e.globalAlpha = 1;
	});
	let v = f - 28;
	if (e.save(), e.translate(v, m + Math.sin(r * Math.PI * 2) * 4), e.rotate(u ? Math.sin(S1((i - 500) / 500) * Math.PI * 4) * .12 : Math.sin(r * Math.PI * 2) * .12), e.drawImage(g_("wolf", 112 * l), -56, -56, 112, 112), e.restore(), u) {
		let t = 74 * C1(i / 300);
		t > 1 && e.drawImage(g_("ham", 74 * l), f + d - t * .42, m - t / 2, t, t), i0(e, "Non merci.", v + 6, m - 56, s, i - 450);
	}
	e.fillStyle = "rgba(20,10,50,.85)", e.fillRect(0, 0, s, p), r0(e, t, o);
}
var m0 = [
	"straw",
	"straw",
	"wood",
	"bricks"
], h0 = [
	"strawPig",
	"woodPig",
	"brickPig"
];
function g0(e, t, n, { levels: r, opened: i, over: a, holding: o }, s) {
	let { w: c, h: l, ratio: u } = t, d = o >= 0 || [...i.values()].some((e) => e.for < 350);
	t0(e, t, n, d ? 2 : 0);
	let f = r.length / 5, p = t.bottom - t.top - T1, m = Math.min((c - 20) / 5, (p - Math.min(210, p * .4)) / f, 104), h = (c - m * 5) / 2, g = t.top + T1;
	r.forEach((t, n) => {
		let r = h + n % 5 * m, a = g + Math.floor(n / 5) * m, o = i.get(n);
		e.lineWidth = 3, e.fillStyle = o ? "#ffe927" : t ? "#6fae5c" : "rgba(40,60,60,.55)", e.strokeStyle = "#000", e.beginPath(), e.roundRect(r + 2, a + 2, m - 4, m - 4, 10), e.fill(), e.stroke(), o && n0(e, o.text, r + m / 2, a + m / 2, Math.max(1, Math.min(m * .36, m * 1.7 / o.text.length) * C1(o.for / 260)), "#fff");
	}), r.forEach((t, r) => {
		let a = (i.get(r)?.for ?? 0) / 480;
		if (!t || a >= 1) return;
		let s = m * .84;
		e.save(), e.translate(h + (r % 5 + .5) * m + a * c * .7, g + (Math.floor(r / 5) + .5) * m - a * l * .45), e.rotate(r === o ? .12 + Math.sin(n / 22) * .07 : a * 7), e.drawImage(g_(m0[t], s * u), -s / 2, -s / 2, s, s), e.restore();
	});
	let _ = t.bottom - g - m * f, v = t.bottom + 4, y = Math.min(_ * .62, 72, c * .15), b = a > 900;
	h0.forEach((t, r) => {
		let i = Math.min(c * .98, c / 2 + 330) - y * (.55 + r * .94) + (d ? Math.sin(n / 25 + r) * 2.5 : 0), a = v - y * .5 - (b ? Math.abs(Math.sin(n / 170 + r)) * y * .3 : 0);
		e.drawImage(g_(t, y * u), i - y / 2, a - y / 2, y, y);
	});
	let x = Math.min(_ * 1.62, 300), S = Math.max(x * .36, c / 2 - 300), C = v - _ * 1.02 + x * .5;
	u0(e, S + x * .1, C + x * .08, l * .5, n, +!!d, -.2), e.save(), e.translate(S, C), e.rotate(d ? .07 : b ? Math.sin(S1((a - 900) / 600) * Math.PI * 4) * .07 : 0);
	let w = d ? 1.05 + Math.sin(n / 30) * .025 : 1;
	e.drawImage(g_("manef", x * u), -x / 2 * w, -x / 2 * w, x * w, x * w), e.restore(), a > 0 && i0(e, "Non merci.", S + x * .2, C - x * (_ < 150 ? .25 : .08), c, a - 700, _ < 150 ? 18 : 22, .75), r0(e, t, s);
}
// new-games/blow-the-shack/StatIcon.vue?vue&type=script&setup=true&lang.ts
var _0 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, v0 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, y0 = ["d"], b0 = /* @__PURE__ */ Ea({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (K(), q("svg", _0, [...r[0] ||= [
			J("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			J("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			J("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (K(), q("svg", v0, [J("path", { d: t[e.name] }, null, 8, y0)]));
	}
}), x0 = {
	role: "dialog",
	"aria-label": "Milestones",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:rounded-3xl lg:border-b-[3px]"
}, S0 = { class: "flex items-center justify-between" }, C0 = { class: "pt-[0.12em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-xl" }, w0 = { class: "mt-3 space-y-2" }, T0 = { class: "flex items-center gap-2" }, E0 = { class: "min-w-0 flex-1 leading-tight" }, ev = { class: "font-black" }, tv = { class: "block text-xs font-bold text-black/70" }, nv = { class: "shrink-0 text-sm font-black tabular-nums" }, rv = {
	key: 0,
	class: "mt-1.5 grid grid-cols-2 gap-1 text-center text-[11px] font-black",
	"aria-label": "Free spins"
}, iv = {
	key: 1,
	class: "mt-1.5 block h-2 overflow-hidden rounded-full bg-black/10",
	"aria-hidden": "true"
}, av = ["src"], ov = { class: "min-w-0 leading-tight" }, sv = { class: "font-black" }, cv = { class: "block text-xs font-bold text-black/70" }, lv = { class: "mt-2 rounded-2xl border-[3px] border-dashed border-black/40 px-3 py-2 text-sm leading-tight font-bold text-black/70" }, uv = { class: "font-black text-black" }, dv = /* @__PURE__ */ Ea({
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
		}, r = f1(t.progress), i = c1.filter((e) => r.includes(e.id)).length, a = r.includes(l1.id), o = (e) => e === "best" ? "x" : "";
		return (t, s) => (K(), q("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: s[1] ||= am((e) => t.$emit("close"), ["self"])
		}, [J("div", x0, [
			J("div", S0, [J("h2", C0, "Milestones " + B(W(i)) + "/" + B(W(c1).length), 1), J("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: s[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			s[3] ||= J("p", { class: "mt-1 text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
			J("ul", w0, [(K(!0), q(G, null, ns(W(c1), (t) => (K(), q("li", {
				key: t.id,
				class: F(["rounded-2xl border-[3px] border-black px-3 py-2", W(r).includes(t.id) ? n[t.tier] : "bg-white"])
			}, [J("div", T0, [J("span", E0, [J("b", ev, B(t.title), 1), J("span", tv, B(t.detail), 1)]), J("b", nv, B(W(r).includes(t.id) ? "Done" : `${W(d1)(t, e.progress)}/${t.need}${o(t.of)}`), 1)]), t.of === "kinds" ? (K(), q("ul", rv, [(K(!0), q(G, null, ns(W(o1), (t) => (K(), q("li", {
				key: t,
				class: F(["rounded-md py-0.5", e.progress.seen.includes(t) ? "bg-black text-white" : "bg-black/10 text-black/60"])
			}, B(W(w1)[t]), 3))), 128))])) : W(r).includes(t.id) ? Z("", !0) : (K(), q("span", iv, [J("span", {
				class: F(["block h-full origin-left rounded-full", n[t.tier]]),
				style: se({ transform: `scaleX(${W(d1)(t, e.progress) / t.need})` })
			}, null, 6)]))], 2))), 128))]),
			J("div", { class: F(["mt-2 flex items-center gap-3 rounded-2xl border-[3px] border-black p-2.5", W(a) ? "bg-yellowy" : "bg-black/5"]) }, [e.card ? (K(), q("img", {
				key: 0,
				src: e.card,
				alt: "",
				class: F(["h-20 w-14 shrink-0 rounded-lg border-2 border-black bg-[#62bff7] object-cover object-top", !W(a) && "brightness-0"])
			}, null, 10, av)) : (K(), Tl(b0, {
				key: 1,
				name: "crown",
				class: "size-10"
			})), J("span", ov, [J("b", sv, B(W(l1).title), 1), J("span", cv, B(W(l1).detail) + ", and this commemorative card is yours", 1)])], 2),
			J("p", lv, [
				J("b", uv, "Secret mission: " + B(e.progress.secret ? W(u1).title : "???"), 1),
				s[2] ||= J("br", null, null, -1),
				X(B(e.progress.secret ? W(u1).detail : "Find it by yourself"), 1)
			])
		])]));
	}
}), fv = /* @__PURE__ */ Ea({
	__name: "SymbolPicture",
	props: { symbol: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ U();
		return ho(() => n.value?.getContext("2d")?.drawImage(g_(t.symbol, 132), 0, 0)), (e, t) => (K(), q("canvas", {
			ref_key: "canvas",
			ref: n,
			width: "132",
			height: "132",
			"aria-hidden": "true"
		}, null, 512));
	}
}), pv = {
	role: "dialog",
	"aria-modal": "true",
	"aria-label": "Prizes",
	class: "flex h-[88svh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border-[3px] border-b-0 border-black bg-[#0d1b46] lg:h-[80svh] lg:rounded-b-3xl lg:border-b-[3px] text-white"
}, mv = { class: "flex items-center justify-between px-4 pt-3" }, hv = { class: "text-sm font-bold" }, gv = {
	class: "mx-4 mt-3 grid shrink-0 grid-cols-3 rounded-2xl border-[3px] border-black bg-black/40 p-1",
	role: "tablist"
}, _v = ["aria-selected", "onClick"], vv = ["aria-label"], yv = { class: "overflow-hidden rounded-2xl border-[3px] border-black bg-[#fff1cf] text-black ring-4 ring-[#8a4f2a] ring-inset" }, bv = { class: "w-full table-fixed text-center tabular-nums" }, xv = { class: "bg-[#8a4f2a] text-white" }, Sv = { class: "py-0.5 pl-4" }, Cv = { class: "mt-3 flex items-center gap-3" }, wv = { class: "rounded-2xl border-[3px] border-black bg-[#fff1cf] p-3 text-black" }, Tv = { class: "flex items-center gap-3" }, Ev = { class: "font-tusker-7600 text-2xl leading-none uppercase" }, ey = { class: "mt-1 grid grid-cols-3 gap-2 text-center text-sm" }, ty = {
	viewBox: "0 0 60 48",
	class: "mx-auto h-14",
	stroke: "#000",
	"stroke-width": "3",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ny = ["fill"], ry = ["fill"], iy = { class: "mt-2 text-sm" }, ay = { class: "mt-3 rounded-2xl border-[3px] border-black bg-pinky p-3 text-black" }, oy = { class: "flex items-center gap-3" }, sy = { class: "font-tusker-7600 text-2xl leading-none uppercase" }, cy = {
	key: 2,
	class: "mx-auto max-w-sm"
}, ly = {
	class: "mx-3 border-x-4 border-black text-black",
	"aria-label": "Floors, from the top, with the chance of stopping there"
}, uy = { class: "min-w-0 flex-1 leading-tight" }, dy = {
	key: 0,
	class: "block font-tusker-7600 text-xl leading-none uppercase"
}, fy = {
	key: 1,
	class: "block text-xs"
}, py = {
	key: 2,
	class: "text-lg tabular-nums"
}, my = {
	key: 0,
	class: "font-tusker-7600 text-2xl leading-none tabular-nums"
}, hy = { class: "w-14 text-right text-sm tabular-nums" }, gy = /* @__PURE__ */ Ea({
	__name: "PrizeSheet",
	props: { bet: {} },
	emits: ["close"],
	setup(e) {
		let t = e, n = [
			"Symbols",
			"Bonuses",
			"Mansion"
		], r = /* @__PURE__ */ U("Symbols"), i = [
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
		}, s = g1.reduce((e, t) => e + t.weight, 0), c = (e) => e.toLocaleString("en-CA"), l = [...g1].reverse().map(({ prize: e, weight: n }) => {
			let r = _1(e);
			return {
				prize: e,
				name: r ? w1[e] : typeof e == "string" ? e : "",
				perk: r ? a[e] : "",
				won: r ? "" : c(v1(e) * t.bet),
				color: r ? "bg-purpley" : typeof e == "string" ? o[e] : "bg-[#fff1cf]",
				chance: `${Number((n / s * 100).toPrecision(2))}%`
			};
		});
		return (t, a) => (K(), q("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:items-center",
			onClick: a[2] ||= am((e) => t.$emit("close"), ["self"])
		}, [J("div", pv, [
			J("div", mv, [J("div", null, [a[3] ||= J("h2", { class: "font-tusker-7600 text-3xl leading-none text-yellowy uppercase [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill]" }, "Prizes", -1), J("p", hv, "In coins, for a bet of " + B(e.bet), 1)]), J("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black bg-white px-4 font-black text-black",
				onClick: a[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			J("div", gv, [(K(), q(G, null, ns(n, (e) => J("button", {
				key: e,
				type: "button",
				role: "tab",
				class: F(["min-h-11 rounded-xl font-black", r.value === e ? "bg-yellowy text-black" : "text-white"]),
				"aria-selected": r.value === e,
				onClick: (t) => r.value = e
			}, B(e), 11, _v)), 64))]),
			(K(), q("div", {
				key: r.value,
				role: "tabpanel",
				"aria-label": r.value,
				class: "mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] font-bold"
			}, [r.value === "Symbols" ? (K(), q(G, { key: 0 }, [
				J("div", yv, [J("table", bv, [J("thead", xv, [J("tr", null, [a[4] ||= J("th", { class: "py-1.5 pl-3 text-left text-sm" }, "Reels in a row", -1), (K(), q(G, null, ns(3, (e) => J("th", {
					key: e,
					class: "w-[22%] font-tusker-7600 text-xl font-normal"
				}, B(e + 2), 1)), 64))])]), J("tbody", null, [(K(!0), q(G, null, ns(W(m1), (t, n) => (K(), q("tr", {
					key: n,
					class: "border-t-2 border-[#8a4f2a]/25 first:border-t-0"
				}, [J("td", Sv, [Y(fv, {
					symbol: n,
					class: "size-11"
				}, null, 8, ["symbol"])]), (K(!0), q(G, null, ns(t, (t, n) => (K(), q("td", {
					key: n,
					class: F(n === 2 ? "font-tusker-7600 text-2xl" : "text-lg")
				}, B(c(t * e.bet / 10)), 3))), 128))]))), 128))])])]),
				a[6] ||= J("p", { class: "mt-3 text-sm" }, "Start from the left reel. Every way to line up a symbol pays.", -1),
				J("div", Cv, [Y(fv, {
					symbol: "wild",
					class: "size-14 shrink-0"
				}), a[5] ||= J("p", { class: "text-sm" }, "Max stands in for any symbol, except hats and Manef.", -1)])
			], 64)) : r.value === "Bonuses" ? (K(), q(G, { key: 1 }, [
				J("section", wv, [
					J("div", Tv, [Y(fv, {
						symbol: "hat",
						class: "size-14 shrink-0"
					}), J("div", null, [J("h3", Ev, B(W(6)) + " hats", 1), J("p", null, B(W(6)) + " free spins", 1)])]),
					a[8] ||= J("p", { class: "mt-2 text-sm" }, "For each hat, Max upgrades the house on its spot:", -1),
					J("ol", ey, [(K(), q(G, null, ns(i, (e) => J("li", { key: e.name }, [(K(), q("svg", ty, [
						J("path", {
							d: "M10 22h40v23H10z",
							fill: e.color
						}, null, 8, ny),
						J("path", {
							d: "M4 23 30 4l26 19z",
							fill: e.color
						}, null, 8, ry),
						a[7] ||= J("path", {
							d: "M25 31h10v14H25z",
							fill: "#3a1d0c"
						}, null, -1)
					])), X(" " + B(e.name), 1)])), 64))]),
					a[9] ||= J("p", { class: "mt-2 text-sm" }, "Then Manef blows them all down, and you win what's inside. Better houses hide bigger prizes.", -1),
					J("p", iy, B(W(3)) + " hats in one free spin add another spin. Max can throw in extra hats.", 1)
				]),
				J("section", ay, [
					J("div", oy, [Y(fv, {
						symbol: "wolf",
						class: "size-14 shrink-0"
					}), J("div", null, [J("h3", sy, B(W(3)) + " Manefs", 1), a[10] ||= J("p", null, "Mansion climb", -1)])]),
					a[11] ||= J("p", { class: "mt-2 text-sm" }, "Manef climbs the mansion, and you win the floor where he stops. A brick house can hide another climb.", -1),
					J("button", {
						type: "button",
						class: "mt-2 min-h-11 w-full rounded-xl border-[3px] border-black bg-white font-black",
						onClick: a[1] ||= (e) => r.value = "Mansion"
					}, "See every floor")
				]),
				a[12] ||= J("p", { class: "mt-3 text-sm" }, "About 96% of all bets comes back as prizes over time. For bought bonuses, 94 to 96%.", -1)
			], 64)) : (K(), q("div", cy, [
				a[13] ||= J("svg", {
					viewBox: "0 0 320 64",
					class: "block w-full",
					"aria-hidden": "true"
				}, [
					J("path", {
						d: "M236 40V8h26v44",
						fill: "#8a4f2a",
						stroke: "#000",
						"stroke-width": "4"
					}),
					J("path", {
						d: "M4 62 160 4l156 58z",
						fill: "#c2452f",
						stroke: "#000",
						"stroke-width": "4",
						"stroke-linejoin": "round"
					}),
					J("circle", {
						cx: "160",
						cy: "39",
						r: "11",
						fill: "#ffe927",
						stroke: "#000",
						"stroke-width": "4"
					})
				], -1),
				J("ol", ly, [(K(!0), q(G, null, ns(W(l), (e) => (K(), q("li", {
					key: e.prize,
					class: F(["flex items-center gap-2 border-b-[3px] border-black px-3", [e.color, e.name ? "min-h-12 py-1" : "h-9"]])
				}, [
					J("span", uy, [
						e.name ? (K(), q("span", dy, B(e.name), 1)) : Z("", !0),
						e.perk ? (K(), q("span", fy, B(e.perk), 1)) : Z("", !0),
						e.name ? Z("", !0) : (K(), q("span", py, B(e.won), 1))
					]),
					e.name && e.won ? (K(), q("span", my, B(e.won), 1)) : Z("", !0),
					J("span", hy, B(e.chance), 1)
				], 2))), 128))]),
				a[14] ||= J("div", { class: "h-3 rounded-sm border-[3px] border-black bg-[#2f7d5b]" }, null, -1),
				a[15] ||= J("p", { class: "mt-2 text-sm" }, "On the right: the chance Manef stops on that floor.", -1)
			]))], 8, vv))
		])]));
	}
}), _y = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, vy = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", yy = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", by = "-mx-2 text-[11px] max-[359px]:text-[10px] flat:text-[9.5px] leading-tight whitespace-nowrap font-bold text-black/60", xy = /* @__PURE__ */ Ea({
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
		return (n, r) => (K(), q("div", _y, [
			J("div", { class: F([vy, "bg-yellowy"]) }, [ra((K(), q("span", {
				class: F(yy),
				style: se(t(e.coins.toLocaleString("en-CA")))
			}, [Y(b0, {
				name: "coin",
				class: "size-[0.83em]"
			}), X(B(e.coins.toLocaleString("en-CA")), 1)], 4)), [[W(nh), e.coins]]), J("span", { class: F(by) }, "your coins")]),
			(K(), Tl(Eo(e.goals ? "button" : "div"), {
				type: e.goals && "button",
				class: F([[vy, e.goals && "active:translate-y-0.5"], "bg-white"]),
				"aria-label": e.goals && `Milestones: ${e.goals}. Best spin: ${e.best || "none yet"}`,
				onClick: r[0] ||= (t) => e.goals && n.$emit("goals")
			}, {
				default: na(() => [ra((K(), q("span", {
					class: F(yy),
					style: se(t(e.best))
				}, [Y(b0, {
					name: "trophy",
					class: "size-[0.83em]"
				}), X(B(e.best || "–"), 1)], 4)), [[W(nh), e.best]]), J("span", { class: F(by) }, B(e.goals ? `best · ${e.goals} goals` : "best spin"), 1)]),
				_: 1
			}, 8, [
				"type",
				"class",
				"aria-label"
			])),
			J("button", {
				type: "button",
				class: F([vy, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[1] ||= (e) => n.$emit("club")
			}, [J("span", {
				class: F(yy),
				style: se(t(`#${e.place}`))
			}, [Y(b0, {
				name: "crown",
				class: "size-[0.83em]"
			}), X(B(e.place ? `#${e.place}` : "–"), 1)], 4), J("span", { class: F(by) }, B(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), Sy = { class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#2a1838] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]" }, Cy = {
	key: 0,
	class: "block tabular-nums"
}, wy = {
	key: 0,
	class: "mx-auto mt-2 w-fit -rotate-6 rounded-lg border-4 border-red-600 bg-white px-3 pt-[0.15em] font-tusker-7600 text-2xl leading-[1.3] text-red-600 uppercase"
}, Ty = { class: "flex w-full max-w-xs items-center gap-3 rounded-2xl border-[3px] border-black bg-yellowy p-3 text-black shadow-cartoon" }, Ey = { class: "flex size-13 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white" }, e2 = { class: "min-w-0 leading-tight" }, t2 = { class: "block text-xs font-black uppercase" }, n2 = { class: "block pt-[0.15em] font-tusker-7600 text-2xl leading-[1.1] uppercase" }, r2 = { class: "block text-xs font-bold" }, i2 = ["aria-pressed"], a2 = { class: "w-full max-w-xs rounded-2xl border-[3px] border-black bg-white p-3 text-center font-bold text-black shadow-cartoon" }, o2 = { class: "text-sm" }, s2 = ["disabled"], c2 = ["disabled"], l2 = { class: "mx-auto flex w-full max-w-sm flex-col gap-2 text-center text-black max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-2.5 max-lg:shadow-cartoon lg:gap-3 lg:py-4" }, u2 = { class: "flex h-18 gap-2" }, d2 = ["aria-pressed"], f2 = { class: "block text-2xl tabular-nums" }, p2 = ["disabled"], m2 = ["disabled"], h2 = .024, g2 = 25, _2 = /* @__PURE__ */ Ea({
	__name: "BlowTheShackPage",
	props: {
		api: {},
		manef: {},
		max: {},
		card: {}
	},
	emits: ["feel"],
	setup(e, { emit: t }) {
		let n = [
			"Match a symbol on 3 or more reels in a row, from the left.",
			"6 hard hats: free spins. Max builds houses, then Manef blows them down for the prizes.",
			"3 Manefs: he climbs the mansion. The higher he gets, the more you win."
		], r = e, i = t, a = [
			"It's solid!",
			"Trust me.",
			"That'll hold.",
			"More tape!",
			"Up to code!",
			"Good enough!"
		], o = /* @__PURE__ */ U("idle"), s = /* @__PURE__ */ U(p1[0]), c = /* @__PURE__ */ U(0), l = /* @__PURE__ */ U(), u = /* @__PURE__ */ U(""), d = /* @__PURE__ */ U(!1), f = /* @__PURE__ */ U(0), p = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(!1), h = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(), _ = /* @__PURE__ */ U(), v = /* @__PURE__ */ U(), y = /* @__PURE__ */ U(0), b = /* @__PURE__ */ U(!1), x = /* @__PURE__ */ U(), S = /* @__PURE__ */ U(!1), C = /* @__PURE__ */ U(), w = /* @__PURE__ */ U(0), T = /* @__PURE__ */ U(), E = /* @__PURE__ */ U(), D = e_(), ee = [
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
		], O = (e, t) => new Map(e.map((e, n) => [t - n, e])), k = ee.map((e) => ({
			turned: 0,
			from: 0,
			to: 0,
			stopAt: 0,
			length: 0,
			spinning: !1,
			landedAt: -9999,
			faces: O(e, 0)
		})), A = [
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
		], j, M = vm(), N = td(() => M?.records[t_.title]?.text ?? ""), te = td(() => (M?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), ne = td(() => x.value && c1.filter((e) => d1(e, x.value) >= e.need).length), re = (e) => !!M?.data && M.coins < b1(s.value, e), ie, ae = [], oe = 0, ce = 0, le = -9999, P, ue = (e) => e.toLocaleString("en-CA"), de = () => !!document.querySelector("[role=dialog]"), fe = 0, pe, I = 0, me = !1, L = -1, he = [], R = "Good luck!", z, ge = 0, _e = 0, ve = "reels", ye = 0, be = 3, xe, V, Se, Ce = [], we = [], Te = {
			floor: 0,
			length: 0
		}, Ee = 0, et = /* @__PURE__ */ new Map(), tt = 1e400, nt = -1, rt = -9999, it = -9999, at = !1, ot = 0, st = 0, ct = 0, lt = 0, ut = [], H = 0, dt, ft = (e) => new Promise((t) => {
			let n = () => {
				dt = void 0, t();
			};
			dt = n, ut.push({
				until: H + e,
				done: () => dt === n && n()
			});
		}), pt = (e) => new Promise((t) => ut.push({
			until: H + e,
			done: t
		})), mt = td(() => o.value === "spinning" ? "Stop" : o.value === "bonus" ? p.value ? "Fast!" : "Faster" : `Spin ${s.value}`);
		function ht() {
			b.value = !1, localStorage.removeItem(`nullos.games.seen.${t_.id}`), w.value++;
		}
		function gt(e, t = 1500, n) {
			l.value = {
				key: ++ot,
				text: e,
				approved: n !== void 0,
				won: n,
				high: ve === "climb"
			}, clearTimeout(st), st = window.setTimeout(() => l.value = void 0, t);
		}
		function _t() {
			if (o.value === "spinning") {
				if (me) return;
				me = !0, Ct();
			} else o.value === "bonus" ? p.value = !0 : (!me || H - le > 300) && en();
		}
		function vt() {
			o.value === "spinning" ? _t() : dt?.();
		}
		function yt() {
			j = void 0, me = !1, he = [], rt = H;
			for (let e of k) e.spinning = !0, e.length = 0;
			D.tone(180, 420, .18, .12), D.tone(700, 260, .35, .03, "sawtooth");
		}
		let bt = (e) => new Promise((t) => {
			j = {
				symbols: e,
				done: t
			}, Ct();
		}), xt = (e, t) => e.filter((e) => e === t).length, St = (e, t) => !Se && (e === 2 || t === 5);
		function Ct() {
			if (!j) return;
			let e = me || h.value, t = H + (me ? 60 : e ? 130 : 380), n = 0, r = 0;
			k.forEach((i, a) => {
				let o = j.symbols[a];
				if (i.spinning) {
					t += me ? 70 : St(n, r) ? 1100 : e ? 80 : 210, i.from = i.turned, i.length = t - H, i.stopAt = t, i.to = Math.ceil(i.turned + Math.max(3, h2 * i.length / 2)), i.faces = new Map([...i.faces].filter(([e]) => e <= i.turned + 1));
					for (let [e, t] of O(o, i.to)) i.faces.set(e, t);
				}
				n += xt(o, "wolf"), r += xt(o, "hat");
			});
		}
		async function wt() {
			let e = ce, t = (e) => [...f1(e), ...e.secret ? [u1.id] : []];
			try {
				let n = await r.api.progress?.();
				if (!n || e !== ce || o.value !== "idle") return;
				if (x.value) {
					let e = t(x.value);
					ae.push(...t(n).filter((t) => !e.includes(t) && !ae.includes(t)));
				}
				x.value = n;
			} catch {}
		}
		function Tt() {
			if (!ae.length || C.value || l.value || o.value !== "idle" || de()) return;
			let e = [...c1, l1].filter((e) => ae.includes(e.id)), t = ++ot;
			e.length > 1 ? C.value = {
				key: t,
				over: `${e.length} milestones!`,
				title: e.at(-1).title,
				text: `Also ${e.slice(0, -1).map((e) => e.title).join(", ")}. ${e.length} free Shack Packs wait in your binder`
			} : e[0] ? C.value = {
				key: t,
				over: "Milestone!",
				title: e[0].title,
				text: "A free Shack Pack waits in your binder"
			} : C.value = {
				key: t,
				over: "Secret mission!",
				title: u1.title,
				text: u1.detail
			}, ae = e.length ? ae.filter((e) => e === u1.id) : [], E.value?.burst(.5, .42, 220), D.win(!0), i("feel", "success"), clearTimeout(oe), oe = window.setTimeout(() => C.value = void 0, e.length > 1 ? 3600 : 2600);
		}
		function Et() {
			f.value = f.value ? 0 : g2, f.value && o.value === "idle" && en();
		}
		async function en(e) {
			if (m.value = d.value = !1, o.value !== "idle") return;
			!e && f.value && f.value--;
			let t = ++ce;
			if (await tn(e), le = H, wt(), f.value) {
				do
					await pt((he.length ? 1e3 : 350) / (h.value ? 2 : 1));
				while (de() || C.value);
				f.value && t === ce && o.value === "idle" && en();
			}
		}
		async function tn(e) {
			D.unlock(), an(), u.value = "", l.value = void 0;
			let t = b1(s.value, e), n = P?.bet === s.value && P.buy === e ? P : void 0;
			if (u.value = n ? "" : M?.refuse(t) ?? "", u.value) return f.value = 0, i("feel", "error");
			o.value = "spinning", R = "Good luck!", I = s.value, c.value -= t, pe = M?.play(t_.title, t), yt(), i("feel", "light");
			let a = n?.id ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
			P = {
				id: a,
				bet: I,
				buy: e
			};
			let d = () => r.api.spin(a, I, e), m;
			try {
				m = await d().catch(() => new Promise((e) => setTimeout(e, 400)).then(d));
			} catch (e) {
				u.value = e.message, c.value += t, pe?.cancel(), f.value = 0, o.value = "idle";
				for (let e of k) e.turned = Math.ceil(e.turned), e.spinning = !1;
				return;
			}
			P = void 0;
			let h = m.reels.map((e) => [...e]);
			for (let { spot: e, under: t } of m.thrown) h[e % 5][Math.floor(e / 5)] = t;
			await bt(h), m.thrown.length && await nn(m);
			let { acts: _ } = m, v = m.won - _.reduce((e, t) => e + t.won, 0);
			rn(m.wins, v), _.length ? (o.value = "bonus", xe = _[0].kind === "climb" ? "wolf" : "hat", gt(`${xt(m.reels.flat(), xe)} ${xe === "wolf" ? "Manefs" : "hats"}!`, 1600), eh(g.value, 12), D.win(!0), D.tone(90, 45, .8, .3, "sawtooth"), i("feel", "success"), await pt(1700), an(), await sn(_, t), pe?.done(), p.value = !1, o.value = "idle") : (v ? on(v) : R = function(e) {
				let [t, n] = [xt(e, "wolf"), xt(e, "hat")];
				return t === 2 ? `${t} of 3 Manefs!` : n >= 4 ? `${n} of 6 hats!` : "Spin again!";
			}(m.reels.flat()), pe?.done(), o.value = "idle");
		}
		async function nn(e) {
			gt("Thanks, Max!", 1100), we = e.thrown.map((e) => e.spot), ye = H, we.forEach((e, t) => D.tone(500 + t * 90, 900 + t * 90, .16, .12, "triangle", .1 + t * .1)), i("feel", "success"), await pt(1100), k.forEach((t, n) => t.faces = O(e.reels[n], t.turned)), we = [], eh(g.value, 6), D.tone(150, 60, .14, .3, "square");
		}
		function rn(e, t) {
			he = e, L = -1, t && (c.value += t, pe?.win(t), it = H, at = t >= I * 10, z = {
				to: t,
				at: H,
				length: Math.min(1400, 300 + t / I * 120)
			}, ge = 0);
		}
		function an() {
			z && (R = `Win ${ue(z.to)}`), z = void 0;
		}
		function on(e) {
			let t = e / I;
			t >= 10 ? (gt(t >= 50 ? "Monster win!" : "Big win!", 2600, e), E.value?.burst(.5, .5, t >= 50 ? 320 : 200), eh(g.value, 14), D.win(!0), i("feel", "success")) : t > 1 && (E.value?.burst(.5, .55, 24 + t * 12), D.win(), i("feel", "success"));
		}
		async function sn(e, t) {
			V = {
				total: 0,
				text: ""
			};
			let n = e.reduce((e, t) => e + t.won, 0);
			for (let [t, n] of e.entries()) n.kind === "climb" ? (t && (gt(`Combo ${e.slice(0, t + 1).filter((e) => e.kind === "climb").length}x!`, 1300), D.win(!0)), await cn(n)) : await ln(n), D.hush();
			V.text = "Total win", c.value += n, pe?.win(n), n >= Math.max(t * 1.5, I * 10) ? on(n) : (gt(`+${ue(n)}`, 1700), n > t && (E.value?.burst(.5, .4, 90), D.win()), i("feel", "success")), await pt(2300), R = `Win ${ue(n)}`, V = Se = xe = void 0, he = [], be !== 3 && (be = 3, k.forEach((e) => e.faces.clear())), ve = "reels";
		}
		async function cn({ floor: e, won: t }) {
			ve = "climb", ye = H, Ee = 0, Te = {
				floor: e,
				length: 1500 + e * 260
			}, V.text = "How high will he climb?", await pt(Te.length + 250);
			let { prize: n } = g1[e];
			V.text = _1(n) ? "Let Max build!" : "What a view!", V.total += t, gt(_1(n) ? `${w1[n]}!` : typeof n == "number" ? `+${ue(t)}` : `${n}! +${ue(t)}`, 1600);
			let r = _1(n) || t >= I * 20;
			E.value?.burst(.5, .4, t >= I * 200 ? 400 : r ? 200 : 60), r && eh(g.value, 14), D.win(r), i("feel", "success"), await pt(2300);
		}
		async function ln({ kind: e, start: t, spins: n, houses: r }) {
			ve = "reels", xe = void 0, he = [], Se = t.map(() => 0), Ce = t.map(() => -9999), be * 5 !== t.length && (be = t.length / 5, k.forEach((e) => e.faces.clear())), R = `${w1[e]}!`;
			let o = 6;
			V.text = `${o} spins left`, await pt(350), un(t), await pt(900);
			for (let e of n) o--, V.text = o ? `${o} spin${o > 1 ? "s" : ""} left` : "Last spin!", R = a[fe++ % a.length], yt(), await pt(220), await bt(e.reels), un(e.frames), e.more && (o++, V.text = `${o} spin${o > 1 ? "s" : ""} left`, gt("+1 spin!", 900), D.win()), he = e.wins, e.won && (it = H, at = e.won >= I * 10, V.total += e.won, R = `Win ${ue(e.won)}`, D.tick(Math.min(12, Math.round(e.won / I * 4)), .12), e.won > I && (E.value?.burst(.5, .6, Math.min(200, 20 + e.won / I * 15)), D.win(e.won >= I * 10))), await pt(e.more ? 1e3 : e.won ? 800 : 350);
			ve = "houses", et = /* @__PURE__ */ new Map(), tt = 1e400, V.text = "Huff… and puff!", D.tone(120, 420, .8, .12, "sine"), await pt(1e3), V.text = "Tap to blow!";
			let s = [...r].sort((e, t) => Se[e.spot] - Se[t.spot]);
			for (let [e, { spot: t, prize: n, won: r }] of s.entries()) {
				let a = Se[t] === 3;
				a && (nt = t, D.heartbeat(), D.tone(90, 200, .4, .1, "sawtooth"), await ft(480), nt = -1), et.set(t, {
					text: n === "climb" ? "Climb!" : typeof n == "number" ? `+${ue(r)}` : n.toUpperCase(),
					at: H
				}), V.total += r, D.crowd(.25), D.tick(Math.min(e, 14), .13), i("feel", "light"), a && (eh(g.value, 6), E.value?.burst(.5, .4, n === "climb" ? 200 : 30)), typeof n == "string" && (gt(n === "climb" ? "Climb again!" : `${n}! +${ue(r)}`, 1300), D.win(!0), i("feel", "success"), await pt(1100)), await ft(a ? 480 : 240);
			}
			D.crowd(0), tt = H, V.text = "And the pigs?", await pt(1e3), D.tone(300, 210, .22, .12, "triangle");
			for (let e = 0; e < 3; e++) D.tone(620 + e * 130, 880 + e * 130, .1, .09, "square", .35 + e * .12);
			i("feel", "light"), await pt(1300);
		}
		function un(e) {
			let t = [...e.keys()].filter((t) => e[t] !== Se[t]);
			if (!t.length) return;
			let n = t.some((t) => e[t] === 3);
			for (let e of t) Ce[e] = H;
			Se = [...e], t.forEach((t, n) => D.tone(240 * e[t], 90, .09, .2, "square", n * .05)), n && (D.tick(10, .14), eh(g.value, 7)), i("feel", n ? "success" : "light");
		}
		function dn(e) {
			let t = 0, n = 0;
			if (L = -1, k.forEach((r, a) => {
				let o = j?.symbols[a] ?? [];
				if (r.spinning) {
					if (!j || !r.length) {
						r.turned += h2 * e;
						return;
					}
					St(t, n) && L < 0 && !me && (L = a);
					let s = Math.min(1, 1 - (r.stopAt - H) / r.length);
					if (r.turned = r.from + (r.to - r.from) * (1 - (1 - s) ** 2), s < 1) return;
					r.turned = r.to, r.spinning = !1, r.landedAt = H, r.faces = O(o, r.to), D.tone(150, 60, .1, .24, "sine");
					let c = xt(o, "wolf") * 2 + xt(o, "hat");
					c && D.tick(3 + c + a, .12), xt(o, "wolf") && !Se && eh(g.value, 4), i("feel", "light");
				}
				t += xt(o, "wolf"), n += xt(o, "hat");
			}), L >= 0 ? (R = t === 2 ? "One more Manef…" : "One more hat…", D.hum(180 + L * 40 + Math.sin(H / 60) * 14, .05), H > _e && (_e = H + 380, D.heartbeat(), i("feel", "light"))) : D.hush(), j && k.every((e) => !e.spinning)) {
				let { done: e } = j;
				j = void 0, L = -1, D.hush(), e();
			}
		}
		function fn(e) {
			ct = requestAnimationFrame(fn);
			let t = Math.min(50, Math.max(0, e - lt));
			lt = e, p.value && (t *= 3), H += t;
			let n = ut.filter((e) => e.until <= H);
			if (ut = ut.filter((e) => e.until > H), n.forEach((e) => e.done()), ae.length && Tt(), k.some((e) => e.spinning) && dn(t), z) {
				let e = Math.min(1, (H - z.at) / z.length);
				R = `Win ${ue(Math.round(z.to * (1 - (1 - e) ** 2)))}`, e * 12 > ge && D.tick(ge++, .05), e === 1 && an();
			}
			let r = T.value, a = r?.getContext("2d");
			if (!r || !a) return;
			let o = Math.min(2, window.devicePixelRatio || 1), s = Math.round(r.clientWidth * o), c = Math.round(r.clientHeight * o);
			(r.width !== s || r.height !== c) && (r.width = s, r.height = c), a.setTransform(o, 0, 0, o, 0, 0);
			let l = a1();
			y.value = l ? 10 : _.value?.offsetHeight ?? 0;
			let u = {
				w: r.clientWidth,
				h: r.clientHeight,
				ratio: o,
				top: y.value,
				bottom: l ? r.clientHeight - 12 : (v.value?.offsetTop ?? r.clientHeight) - 6
			};
			if (!u.w || u.bottom - u.top < 60) return;
			let d = [
				a,
				u,
				H
			];
			if (ve === "climb") {
				let e = Math.min(1, (H - ye) / Te.length), t = Te.floor * (1 - (1 - e) ** 2.4);
				Math.round(t) > Ee && (Ee = Math.round(t), D.tick(Ee, .12), i("feel", "light")), p0(...d, t, H - ye - Te.length, I, V);
			} else if (ve === "houses") {
				let e = new Map([...et].map(([e, t]) => [e, {
					text: t.text,
					for: H - t.at
				}]));
				g0(...d, {
					levels: Se,
					opened: e,
					over: H - tt,
					holding: nt
				}, V);
			} else f0(...d, {
				rows: be,
				turned: k.map((e) => e.turned),
				symbolAt: (e, t) => k[e].faces.get(t) ?? function(e) {
					let t = A[(e % A.length + A.length) % A.length];
					return t === "wolf" && Se ? "pint" : t;
				}(t * 7 + e * 4),
				spinning: k.map((e) => e.spinning),
				landedFor: k.map((e) => H - e.landedAt),
				tense: L,
				wins: he,
				hot: xe,
				frames: Se,
				builtFor: Ce.map((e) => H - e),
				thrown: we,
				throwing: (H - ye) / 1e3,
				sign: R,
				hud: V,
				blownFor: H - rt,
				wonFor: H - it,
				bigWin: at
			});
		}
		function pn() {
			document.hidden && (D.hush(), f.value = 0);
		}
		return ho(() => {
			ie = r1("#1b1446"), wt();
			for (let e of ["manef", "max"]) {
				if (!r[e]) continue;
				let t = new Image();
				t.onload = () => h_(e, t), t.src = r[e];
			}
			ct = requestAnimationFrame(fn), document.addEventListener("visibilitychange", pn);
		}), vo(() => {
			cancelAnimationFrame(ct), clearTimeout(st), clearTimeout(oe), ie?.(), pe?.leave(), document.removeEventListener("visibilitychange", pn), D.close();
		}), (t, r) => (K(), q("div", Sy, [
			J("div", {
				ref_key: "bar",
				ref: _,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(K(), Tl(Tg, {
				key: w.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: W(D),
				game: W(t_),
				"how-to": n,
				quiet: o.value === "bonus"
			}, {
				default: na(() => [rs(t.$slots, "header", {}, () => [r[14] ||= J("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Blow the Shack", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), W(M)?.data ? (K(), Tl(xy, {
				key: 0,
				coins: W(M).coins,
				best: N.value,
				place: te.value,
				of: W(M).data.week.length,
				goals: x.value && `${ne.value}/${W(c1).length}`,
				onClub: r[0] ||= (e) => b.value = !0,
				onGoals: r[1] ||= (e) => S.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of",
				"goals"
			])) : Z("", !0)], 512),
			S.value && x.value ? (K(), Tl(dv, {
				key: 0,
				progress: x.value,
				card: e.card,
				onClose: r[2] ||= (e) => S.value = !1
			}, null, 8, ["progress", "card"])) : Z("", !0),
			b.value && W(M) ? (K(), Tl(eg, {
				key: 1,
				club: W(M),
				onClose: r[3] ||= (e) => b.value = !1,
				onHowTo: ht
			}, null, 8, ["club"])) : Z("", !0),
			Y(ig, { keys: "Space to spin" }),
			J("div", {
				ref_key: "box",
				ref: g,
				class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black"
			}, [
				J("canvas", {
					ref_key: "canvas",
					ref: T,
					class: "absolute inset-0 block h-full w-full",
					onPointerdown: vt,
					role: "img",
					"aria-label": "A slot machine in a shack held together with tape. Manef, in a wolf costume, and Max, in a hard hat, look over the roof"
				}, null, 544),
				J("p", {
					class: F(["absolute left-2 rounded-full border-[3px] border-black px-2.5 font-black tabular-nums", [c.value > 0 ? "bg-greeny" : c.value < 0 ? "bg-reddy" : "invisible", o.value === "bonus" && "invisible"]]),
					style: se({ top: `${y.value + 4}px` }),
					"aria-label": "Up or down so far"
				}, B(c.value > 0 ? `+${ue(c.value)}` : ue(c.value)), 7),
				l.value ? (K(), q("div", {
					key: l.value.key,
					class: F(["pointer-events-none absolute inset-x-2 z-30 text-center", l.value.high ? "top-[30%]" : "top-[40%]"]),
					"aria-live": "polite"
				}, [ra((K(), q("p", { class: F(["inline-block pt-[0.2em] flat:text-5xl! font-tusker-7600 leading-[1.05] text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]", l.value.text.length > 9 ? "text-[min(3.5rem,14vw)] sm:text-7xl" : "text-7xl sm:text-8xl"]) }, [X(B(l.value.text), 1), l.value.won ? (K(), q("span", Cy, "+" + B(ue(l.value.won)), 1)) : Z("", !0)], 2)), [[W(nh), l.value.key]]), l.value.approved ? (K(), q("p", wy, "Approved by Max")) : Z("", !0)], 2)) : Z("", !0),
				C.value ? (K(), q("div", {
					key: C.value.key,
					class: "pointer-events-none absolute inset-x-3 top-[36%] z-30 flex justify-center flat:top-[24%]",
					role: "status"
				}, [ra((K(), q("div", Ty, [J("span", Ey, [Y(b0, {
					name: "trophy",
					class: "size-7"
				})]), J("span", e2, [
					J("b", t2, B(C.value.over), 1),
					J("span", n2, B(C.value.title), 1),
					J("span", r2, B(C.value.text), 1)
				])])), [[W(nh), C.value.key]])])) : Z("", !0),
				Y(rh, {
					ref_key: "confetti",
					ref: E
				}, null, 512),
				o.value === "bonus" ? Z("", !0) : (K(), q("button", {
					key: 2,
					type: "button",
					class: F(["absolute right-2 z-10 min-h-9 rounded-full border-[3px] border-black px-2.5 text-sm font-black after:absolute after:-inset-2", h.value ? "bg-yellowy" : "bg-white"]),
					style: se({ top: `${y.value + 4}px` }),
					"aria-pressed": h.value,
					onClick: r[4] ||= (e) => h.value = !h.value
				}, " Turbo ", 14, i2))
			], 512),
			m.value ? (K(), q("div", {
				key: 2,
				class: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4",
				role: "dialog",
				"aria-label": "Buy a bonus",
				onClick: r[8] ||= am((e) => m.value = !1, ["self"])
			}, [J("div", a2, [
				r[15] ||= J("p", { class: "font-tusker-7600 text-3xl uppercase" }, "Buy a bonus?", -1),
				J("p", o2, B(re("climb") ? `You have ${ue(W(M).coins)} coins.` : "It can pay less than it costs."), 1),
				J("button", {
					type: "button",
					class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-yellowy text-lg font-black disabled:opacity-40",
					disabled: re("free"),
					onClick: r[5] ||= (e) => en("free")
				}, "Free spins for " + B(ue(W(b1)(s.value, "free"))), 9, s2),
				J("button", {
					type: "button",
					class: "mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-pinky text-lg font-black disabled:opacity-40",
					disabled: re("climb"),
					onClick: r[6] ||= (e) => en("climb")
				}, "Mansion climb for " + B(ue(W(b1)(s.value, "climb"))), 9, c2),
				J("button", {
					type: "button",
					class: "mt-1 min-h-11 w-full font-black",
					onClick: r[7] ||= (e) => m.value = !1
				}, "No thanks")
			])])) : Z("", !0),
			J("div", {
				ref_key: "panel",
				ref: v,
				class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4"
			}, [Y(ah, { text: u.value }, null, 8, ["text"]), J("div", l2, [Y(Tm, {
				modelValue: s.value,
				"onUpdate:modelValue": r[10] ||= (e) => s.value = e,
				bets: W(p1),
				disabled: o.value !== "idle" || f.value > 0
			}, {
				default: na(() => [J("button", {
					type: "button",
					class: "min-h-11 rounded-full border-[3px] border-black bg-white px-3 text-sm font-black",
					onClick: r[9] ||= (e) => d.value = !0
				}, "Prizes")]),
				_: 1
			}, 8, [
				"modelValue",
				"bets",
				"disabled"
			]), J("div", u2, [
				J("button", {
					type: "button",
					class: F(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5", f.value ? "bg-reddy" : "bg-white"]),
					"aria-pressed": f.value > 0,
					onClick: Et
				}, [f.value ? (K(), q(G, { key: 0 }, [J("span", f2, B(f.value), 1), r[16] ||= J("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (K(), q(G, { key: 1 }, [r[17] ||= X("Auto", -1), J("span", { class: "block text-xs" }, B(g2) + " spins")], 64))], 10, d2),
				J("button", {
					type: "button",
					class: F(["min-w-0 flex-1 rounded-2xl border-[3px] border-black pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] whitespace-nowrap uppercase max-[359px]:text-2xl flat:text-2xl shadow-cartoon active:translate-y-0.5 disabled:opacity-50", [o.value === "spinning" ? "bg-reddy" : "bg-yellowy"]]),
					disabled: o.value === "bonus" && p.value,
					"data-key": "Space",
					onClick: r[11] ||= (e) => _t()
				}, B(mt.value), 11, p2),
				J("button", {
					type: "button",
					class: "w-18 shrink-0 rounded-2xl border-[3px] border-black bg-pinky leading-tight font-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
					disabled: o.value !== "idle" || f.value > 0,
					onClick: r[12] ||= (e) => m.value = !0
				}, [...r[18] ||= [X(" Buy", -1), J("span", { class: "block text-xs" }, "bonus", -1)]], 8, m2)
			])])], 512),
			d.value ? (K(), Tl(gy, {
				key: 3,
				bet: s.value,
				onClose: r[13] ||= (e) => d.value = !1
			}, null, 8, ["bet"])) : Z("", !0)
		]));
	}
});
// new-games/club.ts
function v2(e) {
	let t = (e) => {
		let t = n.data;
		return !n.pending || !t ? e : {
			...e,
			wins: e.wins.filter((e) => !e.mine || t.wins.some((t) => t.id === e.id)),
			week: t.week,
			best: t.best
		};
	}, n = gm({
		state: async () => t(await e.state()),
		react: async (...n) => t(await e.react(...n))
	});
	return n;
}
// new-games/nullo-crash/backdrop.ts
function y2(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var b2 = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), x2 = () => b2.matches, S2 = [
	10,
	20,
	50,
	100
], C2 = [
	"🔥",
	"😱",
	"🐔"
], w2 = 5e3, T2 = [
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
], E2 = .95, e4 = 15e-5, t4 = [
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
function n4(e, t) {
	let n = t4.findIndex((e) => e.id === t);
	if (n < 0) return !1;
	let r = Math.imul(e, 0x9e3779b1) ^ Math.imul(n + 1, 0x85ebca6b);
	return r = Math.imul(r ^ r >>> 16, 569420461), (((r = Math.imul(r ^ r >>> 15, 0x735a2d97)) ^ r >>> 15) >>> 0) / 2 ** 32 < t4[n].chance;
}
var r4 = 2200, i4 = {
	each: 60,
	once: 20,
	full: 20,
	more: 8
}, a4 = 4800, o4 = [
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
], s4 = (e) => o4.find((t) => e < t.to) ?? o4[4], c4 = (e) => e >= 10 ? 5 : e >= 5 ? 3 : e >= 2 ? 2 : 1, l4 = (e) => e4 * Math.max(0, e);
function u4(e) {
	return Math.min(50, Math.floor(Math.exp(l4(e)) * 100 + 1e-9) / 100);
}
var d4 = [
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
], f4 = (e, t) => Math.abs(Math.log(e / t)) < .1, p4 = (e) => e % 5 == 3, m4 = (e) => Math.log(e) / e4, h4 = (e, t, n) => ({
	id: `crash-${e}`,
	tier: t,
	title: n,
	detail: e < 50 ? `Bail out at ${e}x or higher` : "Ride all the way to the Moon, at 50x",
	of: "best",
	need: e
}), g4 = (e, t, n, r) => ({
	id: `crash-crew-${e}`,
	tier: t,
	title: n,
	detail: r,
	of: "met",
	need: e
}), _4 = [
	h4(2, "uncommon", "Double"),
	h4(5, "uncommon", "Edge of Space"),
	g4(5, "rare", "Good Company", "Meet 5 friends on the way up"),
	h4(10, "rare", "Space Station"),
	h4(20, "epic", "Asteroid Belt"),
	h4(30, "epic", "Comet Chaser"),
	h4(50, "lore", "Brand on the Moon"),
	g4(t4.length, "gooner", "Full Crew", `Meet all ${t4.length} friends, Sim on the Moon too`)
], v4 = {
	id: "crash-card",
	tier: "crown",
	title: "Brand Card",
	detail: "Reach every Nullo Crash milestone",
	card: "brand-crash"
}, y4 = {
	id: "secret-crash",
	title: "Close Call",
	detail: "Bailed out at 2x or higher, less than a tenth of a second before the bang",
	from: 2,
	ms: 100
}, b4 = (e, t) => Math.min(e.need, Math.floor(t[e.of])), x4 = {
	role: "dialog",
	"aria-label": "Your crew",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
}, S4 = { class: "flex items-center justify-between" }, C4 = { class: "font-tusker-7600 text-[1.7rem] whitespace-nowrap uppercase max-[359px]:text-xl" }, w4 = { class: "mt-3 grid grid-cols-3 gap-2" }, T4 = { class: "flex h-20 w-full items-end justify-center pt-1.5" }, E4 = ["src"], e3 = { class: "w-full border-t-[3px] border-black bg-white pt-1 leading-tight font-black" }, t3 = { class: "-mb-1 w-full bg-white pb-1 text-xs font-bold text-black/60" }, n3 = { class: "mt-1 divide-y-2 divide-black/10 rounded-2xl border-[3px] border-black" }, r3 = { class: "min-w-0 flex-1 leading-tight" }, i3 = { class: "font-black" }, a3 = { class: "block text-xs font-bold text-black/60" }, o3 = { class: "shrink-0 font-black tabular-nums" }, s3 = { class: "mt-4 font-tusker-7600 text-xl whitespace-nowrap uppercase" }, c3 = {
	key: 0,
	class: "mt-1 divide-y-2 divide-black/10 rounded-2xl border-[3px] border-black"
}, l3 = { class: "w-6 font-black" }, u3 = { class: "min-w-0 flex-1 truncate" }, d3 = { class: "font-black tabular-nums" }, f3 = {
	key: 1,
	class: "mt-1 font-bold"
}, p3 = /* @__PURE__ */ Ea({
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
		return (t, r) => (K(), q("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: r[1] ||= am((e) => t.$emit("close"), ["self"])
		}, [J("div", x4, [
			J("div", S4, [J("h2", C4, B(e.album ? `Your crew ${W(t4).filter((e) => n(e.id)).length}/${W(t4).length}` : "Landings"), 1), J("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			e.album ? (K(), q(G, { key: 0 }, [r[2] ||= J("p", { class: "mt-1 text-sm font-bold text-black/60" }, "Everyone has their own odds of showing up. Tap them when you fly past, while you're still aboard.", -1), J("ul", w4, [(K(!0), q(G, null, ns(W(t4), (t) => (K(), q("li", {
				key: t.id,
				class: F(["flex flex-col items-center overflow-hidden rounded-2xl border-[3px] border-black pb-1 text-center", n(t.id) ? "bg-yellowy" : "bg-black/10"])
			}, [
				J("span", T4, [e.photos[t.id] ? (K(), q("img", {
					key: 0,
					src: e.photos[t.id],
					alt: "",
					class: F(["max-h-full max-w-[85%] object-contain", !n(t.id) && "opacity-25 brightness-0"])
				}, null, 10, E4)) : Z("", !0)]),
				J("b", e3, B(n(t.id) ? t.name : "?"), 1),
				J("span", t3, B(t.at === W(50) ? "on the Moon" : `${t.at}x · ${Math.round(t.chance * 100)}%`) + B(n(t.id) > 1 ? ` · ×${n(t.id)}` : ""), 1)
			], 2))), 128))])], 64)) : Z("", !0),
			e.progress ? (K(), q(G, { key: 1 }, [
				r[3] ||= J("h3", { class: "mt-4 font-tusker-7600 text-xl whitespace-nowrap uppercase" }, "Milestones", -1),
				r[4] ||= J("p", { class: "text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
				J("ul", n3, [(K(!0), q(G, null, ns(W(_4).filter((t) => e.album || t.of === "best"), (t) => (K(), q("li", {
					key: t.id,
					class: F(["flex items-center gap-2 px-3 py-1.5", W(b4)(t, e.progress) >= t.need && "bg-greeny first:rounded-t-xl last:rounded-b-xl"])
				}, [J("span", r3, [J("b", i3, B(t.title), 1), J("span", a3, B(t.detail), 1)]), J("b", o3, B(W(b4)(t, e.progress) >= t.need ? "Done" : `${W(b4)(t, e.progress)}/${t.need}`), 1)], 2))), 128))])
			], 64)) : Z("", !0),
			e.landings ? (K(), q(G, { key: 2 }, [
				J("h3", s3, B(e.album ? "Best landers this week" : "This week"), 1),
				e.crew.week.length ? (K(), q("ol", c3, [(K(!0), q(G, null, ns(e.crew.week, (e, t) => (K(), q("li", {
					key: t,
					class: F(["flex items-center gap-2 px-3 py-1.5 font-bold", e.mine && "bg-yellowy first:rounded-t-xl last:rounded-b-xl"])
				}, [
					J("span", l3, B(t + 1), 1),
					J("span", u3, B(e.mine ? "You" : e.name), 1),
					J("span", d3, B(e.points) + " " + B(e.points === 1 ? "point" : "points"), 1)
				], 2))), 128))])) : (K(), q("p", f3, "Nobody landed yet. Bail out, then steer into the spa.")),
				r[5] ||= J("p", { class: "mt-2 text-sm font-bold text-black/60" }, "Spa 10, deck 3, grass 1. Double from 2x, triple from 5x, five times from 10x. Only points, no coins.", -1)
			], 64)) : Z("", !0)
		])]));
	}
}), m3 = {
	id: "nullo-crash",
	title: "Nullo Crash",
	route: "/nullo-crash"
}, h3 = (e) => {
	let t = Math.sin(e * 12.9898 + 4.1) * 43758.5453;
	return t - Math.floor(t);
}, g3 = 6;
function _3(e, t) {
	let n = Math.min(.9999, Math.max(0, t)) * g3, r = Math.floor(n), i = (t) => h3(e * 31 + t) * 2 - 1, a = Math.min(1, (n - r) * 2.5);
	return (r ? i(r - 1) : 0) * (1 - a) + i(r) * a;
}
var v3 = (e) => ({
	t: 0,
	x: 20 + h3(e * 17 + 5) * 170,
	v: 0
});
function y3(e, t, n, r) {
	for (let i = r; i > 0; i -= 8) {
		let r = Math.min(8, i) / 1e3;
		e.v += (Math.max(-1, Math.min(1, n)) * 380 + _3(t, e.t) * 250 - e.v * 1.5) * r, e.x = Math.max(-215, Math.min(225, e.x + e.v * r)), e.t = Math.min(1, e.t + r * 1e3 / a4);
	}
}
// new-games/nullo-crash/art.ts
var b3 = 3, x3 = "#000";
function S3(e) {
	x3 = "#1d14321f";
	try {
		return e();
	} finally {
		x3 = "#000";
	}
}
var C3 = "#6b3f2a";
function w3(e, t, n, r, i, a = b3) {
	let o = document.createElement("canvas");
	o.width = Math.ceil(n * a), o.height = Math.ceil(r * a);
	let s = o.getContext("2d");
	return s.scale(a, a), s.translate(-e, -t), s.lineJoin = s.lineCap = "round", s.strokeStyle = x3, i(s), {
		el: o,
		x: e,
		y: t,
		w: n,
		h: r
	};
}
function T3(e, t, n = 0, r = 0, i = 1) {
	e.drawImage(t.el, n + t.x * i, r + t.y * i, t.w * i, t.h * i);
}
function E3(e, t, n, r = 0) {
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
function e6(e, t, n, r, i, a = 0) {
	e.beginPath(), e.arc(n, r, i, 0, Math.PI * 2), e.fillStyle = t, e.fill(), a && (e.lineWidth = a, e.stroke());
}
function t6(e, t, n, r, i, ...a) {
	let o = e.createLinearGradient(t, n, r, i);
	return a.forEach((e, t) => o.addColorStop(t / (a.length - 1), e)), o;
}
var n6 = (e) => {
	let t = Math.sin(e * 127.1 + 11.7) * 43758.5453;
	return t - Math.floor(t);
}, r6 = () => w3(-164, -205, 314, 220, (e) => {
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
		e.fillStyle = t6(e, 0, n, 0, n + i, "#fff3b0", "#ffb93b"), e.fillRect(t, n, r, i), e.lineWidth = 3, e.strokeRect(t, n, r, i), Q(e, C3, 2, [[t + r / 2, n], [t + r / 2, n + i]], [[t, n + i / 2], [t + r, n + i / 2]]);
	};
	Q(e, x3, 11, [[60, -110], [60, -150]]), Q(e, "#8d95a5", 6, [[60, -110], [60, -150]]), E3(e, "#6b7384", [
		[47, -151],
		[60, -163],
		[73, -151]
	], 3);
	let n = t6(e, 0, -80, 0, 0, "#8a4a2c", "#b06a3a");
	E3(e, n, [
		[-24, -80],
		[128, -80],
		[128, 0],
		[-24, 0]
	], 3), Q(e, "#00000055", 2, [[-24, -20], [127, -20]], [[-24, -40], [127, -40]], [[-24, -60], [127, -60]]), E3(e, t6(e, 0, -124, 0, -72, "#59405f", "#3d2b4a"), [
		[-50, -124],
		[124, -124],
		[138, -72],
		[-14, -72]
	], 3.5), Q(e, "#00000066", 2, [[-34, -107], [128, -107]], [[-16, -90], [133, -90]]);
	let r = (e, t) => [e + (t + 124) * .2, t];
	for (let t = 6; t < 100; t += 25) E3(e, t6(e, t, -118, t + 24, -79, "#4f8fe0", "#1c3f8c"), [
		r(t, -118),
		r(t + 23, -118),
		r(t + 23, -79),
		r(t, -79)
	], 2.4), Q(e, "#a9cdf5", 1, ...[1, 2].map((e) => [r(t + 23 * e / 3, -117), r(t + 23 * e / 3, -80)]), ...[
		1,
		2,
		3
	].map((e) => [r(t + 1, -118 + 39 * e / 4), r(t + 22, -118 + 39 * e / 4)]));
	t(26, -56, 32, 28), t(80, -56, 32, 28), E3(e, n, [
		[-120, -78],
		[-66, -128],
		[-12, -78],
		[-12, -8],
		[-120, -8]
	], 3), Q(e, "#00000055", 2, [[-119, -28], [-13, -28]], [[-119, -50], [-13, -50]], [[-119, -72], [-13, -72]], [[-96, -95], [-36, -95]]), Q(e, x3, 17, [
		[-134, -73],
		[-66, -137],
		[2, -73]
	]), Q(e, "#59405f", 10.5, [
		[-134, -73],
		[-66, -137],
		[2, -73]
	]), e.fillStyle = "#5fd0b4", e.fillRect(-79, -62, 26, 54), e.lineWidth = 3, e.strokeRect(-79, -62, 26, 54), e6(e, "#ffe927", -59, -34, 2.6, 1.5), t(-113, -62, 24, 24), t(-43, -62, 24, 24), e.restore();
	let i = 4.5;
	for (let [t, n] of [[-126, -1], [0, 1]]) {
		let r = (r, i) => E3(e, i, [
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
		for (let { from: t, to: n, y: r } of a) E3(e, "#d9a064", [
			[t, r],
			[n, r],
			[n, r - i],
			[t, r - i]
		], 1.2);
		r(0, "#a5672f");
		for (let { from: t, to: n, y: r } of a) E3(e, "#f2c78d", [
			[t, r - .5],
			[n, r - .5],
			[n, r + 2.6],
			[t, r + 2.6]
		], 1.2);
	}
	E3(e, "#c98a4f", [
		[-128, -35],
		[2, -35],
		[2, -25],
		[-128, -25]
	], 3);
}), i6 = {
	x: -110,
	y: 15,
	pipe: {
		x: -96,
		y: -58
	}
}, a6 = () => w3(-170, -74, 285, 156, (e) => {
	let t = "#c98a4f", n = "#8a5630";
	for (let t of [
		-50,
		0,
		50,
		96
	]) e.fillStyle = n, e.lineWidth = 2.5, e.fillRect(t - 4, 62, 8, 15), e.strokeRect(t - 4, 62, 8, 15);
	E3(e, t, [
		[-54, 22],
		[96, 22],
		[106, 60],
		[-60, 60]
	], 3), Q(e, "#00000045", 1.6, [[-55, 30], [98, 30]], [[-57, 39], [101, 39]], [[-58, 49], [103, 49]]), E3(e, n, [
		[-60, 60],
		[106, 60],
		[106, 68],
		[-60, 68]
	], 3), e.save(), e.translate(-17, 15), e.scale(.85, .85);
	let r = (t, n, r) => {
		e.fillStyle = r ? "#a86c39" : "#b97a42", e.lineWidth = 2.2, r ? (e.fillRect(t - 7, n - 26, 14, 20), e.strokeRect(t - 7, n - 26, 14, 20), Q(e, C3, 1.6, [[t - 2.3, n - 25], [t - 2.3, n - 7]], [[t + 2.3, n - 25], [t + 2.3, n - 7]])) : (Q(e, C3, 3.6, [[t - 7, n - 8], [t - 8, n + 4]], [[t + 7, n - 8], [t + 8, n + 4]]), e.fillRect(t - 9, n - 27, 18, 19), e.strokeRect(t - 9, n - 27, 18, 19), Q(e, C3, 1.6, [[t - 3, n - 26], [t - 3, n - 9]], [[t + 3, n - 26], [t + 3, n - 9]]));
	};
	for (let e of [
		-4,
		26,
		56,
		86
	]) r(e, 22, !0);
	for (let t of [-18, 104]) Q(e, x3, 7, [[t, 18], [t, 37]]);
	for (let t of [-18, 104]) Q(e, n, 3, [[t, 18], [t, 37]]);
	E3(e, "#e0a565", [
		[-22, 8],
		[108, 8],
		[116, 20],
		[-30, 20]
	], 2.6), Q(e, "#00000040", 1.5, [[-26, 14], [112, 14]]), E3(e, n, [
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
	let { x: i, y: a, pipe: o } = i6;
	Q(e, x3, 10, [[o.x, a], [o.x, o.y]]), Q(e, "#8d95a5", 5.5, [[o.x, a], [o.x, o.y]]), E3(e, "#6b7384", [
		[o.x - 11, o.y],
		[o.x, o.y - 10],
		[o.x + 11, o.y]
	], 2.5);
	let [s, c, l] = [
		45,
		13,
		30
	];
	e.beginPath(), e.moveTo(i - s, a), e.lineTo(i - s + 2, a + l), e.quadraticCurveTo(i, a + l + c * 1.7, i + s - 2, a + l), e.lineTo(i + s, a), e.closePath(), e.fillStyle = t6(e, i - s, 0, i + s, 0, "#8f4f26", "#d9914f", "#e0a05c", "#8a4a24"), e.fill(), e.lineWidth = 3, e.stroke();
	for (let t = -3; t <= 3; t++) {
		let n = i + Math.sin(t * .42) * s, r = c * Math.cos(t * .42);
		Q(e, "#4a230c", 1.8, [[n, a + r], [n, a + l + r * .8]]);
	}
	for (let [t, n] of [[x3, 6.5], ["#9aa4b5", 3.2]]) e.strokeStyle = t, e.lineWidth = n, e.beginPath(), e.moveTo(i - s + 1, a + 17), e.quadraticCurveTo(i, a + 17 + c * 1.8, i + s - 1, a + 17), e.stroke();
	e.strokeStyle = x3, e.beginPath(), e.ellipse(i, a, s, c, 0, 0, Math.PI * 2), e.fillStyle = "#e0a565", e.fill(), e.lineWidth = 3, e.stroke(), e.beginPath(), e.ellipse(i, a + 1, s - 7, c - 4, 0, 0, Math.PI * 2), e.fillStyle = "#5cc4d8", e.fill(), e.lineWidth = 2, e.stroke(), Q(e, "#d9fbff", 2, [[i - 18, a], [i - 6, a + 2]], [[i + 6, a - 1], [i + 17, a + 1]]);
	for (let t of [-114, -84]) e.fillStyle = n, e.lineWidth = 2.5, e.fillRect(t - 4, 62, 8, 15), e.strokeRect(t - 4, 62, 8, 15);
	E3(e, t, [
		[-119, 48],
		[-50, 48],
		[-50, 60],
		[-122, 60]
	]), E3(e, n, [
		[-122, 60],
		[-50, 60],
		[-50, 68],
		[-122, 68]
	]), Q(e, "#00000045", 1.6, [[-119, 54], [-50, 54]]), Q(e, x3, 3, [
		[-58, 48],
		[-119, 48],
		[-122, 60],
		[-122, 68],
		[-50, 68]
	], [[-122, 60], [-50, 60]]);
}), o6 = (e, t, n) => w3(0, -16, e, t + 20, (r) => {
	let i = Array.from({ length: Math.round(e * t / (n ? 420 : 190)) }, (n, r) => ({
		x: n6(r + 801) * e,
		y: n6(r + 1907) * t,
		i: r
	}));
	i.sort((e, t) => e.y - t.y);
	for (let { x: e, y: a, i: o } of i) {
		let i = (3.5 + a / t * 4.5) * (n ? 1.5 : 1) * (.7 + n6(o + 33) * .6), s = [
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
		o % 9 == 0 && e6(r, [
			"#ffe9a8",
			"#f4b6d8",
			"#ffffff"
		][o / 9 % 3], e + i * .2, a - i * 1.3, i * .2, 0);
	}
}, 2);
function s6(e, t, n, r, i, a) {
	for (let o = 0; o < 6; o++) {
		let s = (o - 2.5) * .17 + (n6(a * 7 + o) - .5) * .25, c = r * (.65 + n6(a * 5 + o + 9) * .45), l = [t + s * c, n - c];
		e.strokeStyle = [
			"#2f6e53",
			"#438a63",
			"#579a69",
			"#3a7c5b",
			"#6aa871"
		][(a + o) % 5], e.lineWidth = 1.7 * i, e.beginPath(), e.moveTo(t + (o - 2.5) * 1.3 * i, n), e.quadraticCurveTo(t + s * c * .25, n - c * .6, l[0], l[1]), e.stroke(), o === 2 && a % 3 == 0 && Q(e, "#a9b27c", 2.4 * i, [l, [l[0] - s * 5 * i, l[1] + 5 * i]]);
	}
	e.strokeStyle = x3;
}
var c6 = (e, t, n, r, i, a) => w3(0, -70, e, t(0) + 140, (o) => {
	let s = (e, t) => i.every(([n, r], o) => {
		let [s, c] = i[Math.max(0, o - 1)], l = (n - s) ** 2 + (r - c) ** 2 || 1, u = Math.min(1, Math.max(0, ((e - s) * (n - s) + (t - c) * (r - c)) / l));
		return Math.hypot(e - s - (n - s) * u, t - c - (r - c) * u) > a;
	}), c = Array.from({ length: Math.round(e / n * .75) }, (n, i) => {
		let a = n6(i + 1201) * e;
		return {
			x: a,
			y: r(a) + n6(i + 1301) ** .7 * (t(a) - r(a)),
			i
		};
	}).filter(({ x: e, y: t }) => s(e, t));
	c.sort((e, t) => e.y - t.y);
	for (let { x: e, y: t, i: r } of c) s6(o, e, t, (17 + n6(r + 1401) * 15) * n, n, r);
}, 2);
function l6(e, t, n, r, i) {
	let a = .95 + n6(i + 3) * .6, o = .6 + n6(i + 6) * .45, s = Array.from({ length: 9 }, (e, s) => {
		let c = s / 9 * Math.PI * 2 + n6(i + 1), l = r * (.66 + n6(i * 9 + s) * .52);
		return [t + Math.cos(c) * l * a, n + Math.sin(c) * l * o];
	}), [c, l] = [
		["#a199b3", "#6a6484"],
		["#958dab", "#615b7b"],
		["#aaa0b4", "#726a88"],
		["#8b85a3", "#5c5677"]
	][Math.floor(n6(i + 5) * 4)];
	E3(e, t6(e, t, n - r * o, t + r * .4, n + r * o, c, l), s, 2.6);
	let u = [t + (n6(i + 11) - .5) * r * .5, n - r * o * .15], d = s.filter(([, e]) => e < n - r * o * .2);
	if (d.length > 1 && E3(e, "#ffffff30", [...d, u]), Q(e, "#00000026", 1.6, [u, s[1]], [u, s[4]]), r < 30) return;
	E3(e, "#00000026", [
		s[1],
		s[2],
		s[3],
		s[4],
		u
	]), E3(e, "#ffffff1c", [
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
		let n = n6(i + t + 60), [a, o] = [s[5 + t % 3], s[6 + t % 3]];
		e6(e, [
			"#5d9a68",
			"#7dbb6c",
			"#4a8560"
		][t % 3], a[0] + (o[0] - a[0]) * n, a[1] + (o[1] - a[1]) * n + r * .07, r * (.035 + n6(i + t + 80) * .045));
	}
}
var u6 = (e, t, n, r, i) => {
	let a = 0;
	for (let t = 0; t <= e; t += 8) a = Math.max(a, r(t));
	return w3(0, -t - 60, e, t + a + 96, (o) => {
		let s = n ? 1.5 : 1, c = [];
		for (let n = -10; n <= e + 10; n += 8) c.push([n, i(n) - t + 5 * s]);
		for (let t = e + 5; t > -10; t -= 8) c.push([t, r(t) - 3]);
		E3(o, "#6d6785", c);
		for (let n = -t - 24 * s, c = 0; n < a; c++) {
			let a = (5 + Math.max(0, Math.min(1.5, (n + t) / (t + 30))) * 8) * s;
			for (let l = -1; l * a * 2.1 < e + 30; l++) {
				let e = c * 97 + l, u = l * a * 2.1 + n6(e) * a * 1.6, d = n + n6(e + 7) * 5;
				if (d > r(u) - a * .2) continue;
				let f = (d - i(u) + t) / (16 * s);
				if (f < 1 && n6(e + 77) > .12 + Math.max(0, f + .5) * .6) continue;
				let p = a * (.62 + n6(e + 3) * .6), m = Array.from({ length: 8 }, (e, t) => {
					let n = t / 8 * Math.PI * 2 + .3, r = p * (.78 + n6(t + u) * .42);
					return [u + Math.cos(n) * r * 1.15, d + Math.sin(n) * r * .72];
				});
				E3(o, [
					"#79738f",
					"#827b97",
					"#726c88",
					"#8a829c"
				][Math.floor(n6(e + 5) * 4)], m, p > 8 ? 2.2 : 1.5), Q(o, "#ffffff1f", p * .16, [[u - p * .55, d - p * .28], [u + p * .1, d - p * .42]]);
			}
			n += 4 + a * .42;
		}
		let l = Array.from({ length: Math.round(e / (7 * s)) }, (n, r) => {
			let a = n6(r + 1601) * e;
			return {
				x: a,
				y: i(a) - t + (n6(r + 1701) ** 1.6 * 30 - 3) * s,
				i: r
			};
		}).filter(({ x: e, y: t }) => t < r(e) - 12 * s);
		l.sort((e, t) => e.y - t.y);
		for (let { x: e, y: t, i: r } of l) s6(o, e, t, (9 + n6(r + 1801) * 9) * s * (n ? .95 : .8), s * (n ? .9 : .8), r);
		let u = [];
		for (let t = 0; t < e / (n ? 13 : 8); t++) {
			let n = n6(t + 501) * e, i = r(n), a = (11 + n6(t + 521) * 13) * s, o = 26 * s + n6(t + 541) * (i - 26 * s);
			i > 45 * s ? u.push({
				x: n,
				y: o,
				r: a,
				n: t,
				wet: !1
			}) : t % 5 == 0 && u.push({
				x: n,
				y: i + (26 + n6(t + 561) * 22) * s,
				r: a * .55,
				n: t,
				wet: !0
			});
		}
		let d = n ? 128 : 58;
		for (let t = 0; t * d < e; t++) {
			let e = t + 900, i = t * d + n6(e) * d * .5, a = r(i), o = (33 + n6(e + 40) * 20) * (n ? 1.4 : .72);
			a <= 45 * s && u.push({
				x: i,
				y: a - o * (.2 + n6(e + 20) * .3),
				r: o,
				n: e,
				wet: !1
			});
		}
		u.sort((e, t) => e.y - t.y);
		for (let { x: e, y: t, r: n, n: r, wet: i } of u) i && (o.beginPath(), o.ellipse(e, t + n * .35, n * 1.5, n * .55, 0, 0, Math.PI * 2), o.fillStyle = "#ffe9dc99", o.fill()), l6(o, e, t, n, r);
	}, 2);
};
function d6(e, t, n, r, i, a, o = !1) {
	let s = r * .4;
	e.fillStyle = i, o || e.fillRect(t - r * .03, n - r * .12, r * .06, r * .14);
	for (let o = 0; o < 4; o++) {
		let c = n - r + o * r * .19, l = s * (.42 + o * .2) / 2 + 2, u = c + r * .33;
		E3(e, i, [
			[t, c],
			[t + l, u],
			[t + l * .4, u - r * .03],
			[t, u + r * .015],
			[t - l * .4, u - r * .03],
			[t - l, u]
		]), a && E3(e, a, [
			[t, c + 3],
			[t - l * .86, u - 2],
			[t - l * .4, u - r * .045]
		]);
	}
}
var f6 = (e, t, n, r, i, a) => w3(0, -t * 1.25, e, t * 1.25 + 4, (o) => {
	for (let s = -1; s * n < e + n; s++) d6(o, s * n + n6(s + a) * n * .6, 3, t * (.62 + n6(s * 3 + a) * .55), r, i);
}, 2), p6 = (e, t) => {
	let n = t ? 1.5 : 1;
	return w3(-30, -165 * n, e + 30, 215 * n, (t) => {
		for (let r = 0; r < 4; r++) {
			let [i, a] = [
				["#17304a", "#214b5c"],
				["#1a3c4e", "#286058"],
				["#1d4850", "#33735f"],
				["#205550", "#418a68"]
			][r];
			for (let o = 0; o * 25 * n < e + 30; o++) {
				let e = r * 53 + o;
				d6(t, (r * 11 + o * 25 + n6(e + 71) * 15) * n, (r * 11 + n6(e + 5) * 6) * n, (96 + n6(e + 17) * 52 - r * 5) * n, i, a);
			}
		}
	}, 2);
}, m6 = () => w3(-760, -200, 620, 290, (e) => {
	for (let t = 0; t < 4; t++) {
		let [n, r] = [
			["#17304a", "#214b5c"],
			["#1a3c4e", "#286058"],
			["#1d4850", "#33735f"],
			["#205550", "#418a68"]
		][t];
		for (let i = 0; i < 19; i++) {
			let a = t * 61 + i;
			d6(e, -172 - t * 13 - i * 30 - n6(a + 301) * 14, t * 21 + n6(a + 311) * 9, 118 + n6(a + 317) * 52, n, r);
		}
	}
}, 2), h6 = () => w3(-215, -290, 450, 300, (e) => {
	for (let t = 0; t < 2; t++) {
		let [n, r] = [["#15233f", "#1f4354"], ["#17304a", "#214b5c"]][t];
		for (let i = 0; i < 13; i++) {
			let a = t * 41 + i;
			d6(e, -152 + t * 11 + i * 25 + n6(a + 601) * 10, 0, 205 - t * 14 + n6(a + 611) * 58, n, r);
		}
	}
}, 2), g6 = () => w3(-200, -250, 110, 260, (e) => {
	Q(e, "#33241f", 8, [[-148, 4], [-148, -90]]), d6(e, -148, -42, 200, "#1a3c4e", "#286058", !0);
}), _6 = () => w3(-80, -205, 64, 225, (e) => {
	Q(e, x3, 9, [[-48, 15], [-48, -110]]), Q(e, "#5b3a2b", 5, [[-48, 15], [-48, -110]]), d6(e, -48, -76, 118, "#1d4850", "#33735f", !0);
}), v6 = () => w3(-220, -230, 180, 325, (e) => {
	let t = (e) => [-168 + e * 120, -40 - e * 28 + Math.sin(e * Math.PI) * 7], n = Array.from({ length: 13 }, (e, n) => t(n / 12));
	Q(e, x3, 2.6, n), Q(e, "#f4ead8", 1.2, n);
	let r = (n, r, i) => {
		let [a, o] = t(n);
		e.save(), e.translate(a, o), e.rotate(-.15), e.scale(r, r), i(), e.fillStyle = "#ffe927";
		for (let t of [-4.5, 4.5]) e.fillRect(t - .8, -2, 1.6, 4);
		e.restore();
	};
	r(.17, 1.4, () => {
		E3(e, "#ff5f5f", [
			[-6, 0],
			[6, 0],
			[7.5, 13],
			[1.2, 13],
			[0, 6],
			[-1.2, 13],
			[-7.5, 13]
		], 1.6), Q(e, "#fff", 1.4, [[-5, 2.6], [5, 2.6]]);
	}), r(.37, 1.3, () => {
		E3(e, "#ffe927", [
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
		]) e6(e, "#ff7ac0", t, n, 1.1);
	}), r(.71, 1.15, () => {
		E3(e, "#5fd0b4", [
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
		]) e6(e, "#fff", t, n, 1);
	}), r(.88, 1.05, () => {
		E3(e, "#6fa8ff", [
			[-6, 0],
			[6, 0],
			[6.5, 4],
			[1.5, 9],
			[-1.5, 9],
			[-6.5, 4]
		], 1.6);
	}), Q(e, x3, 12, [[-168, 88], [-168, -80]]), Q(e, "#5b3a2b", 7.5, [[-168, 88], [-168, -80]]);
	for (let [t, n] of [
		[58, -1],
		[22, -1],
		[-18, -1]
	]) Q(e, "#3d2620", 3, [[-168, t], [-168 + n * 9, t - 5]]);
	d6(e, -168, -24, 190, "#205550", "#418a68", !0);
}), y6 = () => w3(-120, -34, 240, 90, (e) => {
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
	let t = (t, n) => t6(e, 0, t, 0, n, "#aab3c2", "#59617a");
	E3(e, t(4, 32), [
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
		E3(e, i, [
			[t - r / 2, n],
			[t + r / 2, n],
			[t + r / 2, n + 9.5],
			[t - r / 2, n + 9.5]
		], 2.4), Q(e, "#00000050", 1.1, [[t - r / 2 + 4, n + 3.4], [t + r * .2, n + 3]], [[t - r * .15, n + 6.6], [t + r / 2 - 4, n + 6.3]]);
	}, r = (t, n) => {
		E3(e, "#e3b077", [
			[t - 6, n],
			[t + 6, n],
			[t + 6, n + 9.5],
			[t - 6, n + 9.5]
		], 2.4), e.strokeStyle = "#8a5630", e.lineWidth = 1.1;
		for (let r of [1.4, 3.2]) e.beginPath(), e.ellipse(t, n + 4.8, r * 1.2, r, 0, 0, Math.PI * 2), e.stroke();
		e.strokeStyle = x3;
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
		Q(e, x3, 5.5, [[t * 38, 1], [t * 24, 27]]), Q(e, "#8d95a5", 2.6, [[t * 38, 1], [t * 24, 27]]);
	}
	E3(e, "#59617a", [
		[-90, -15],
		[90, -15],
		[90, -10],
		[-90, -10]
	], 2.2), E3(e, t(-10, 0), [
		[-96, -10],
		[96, -10],
		[96, -6.5],
		[-96, -6.5]
	], 2.2), E3(e, "#454c63", [
		[-93, -6.5],
		[93, -6.5],
		[93, -3.5],
		[-93, -3.5]
	], 1.6), E3(e, t(-4, 1), [
		[-96, -3.5],
		[96, -3.5],
		[96, 0],
		[-96, 0]
	], 2.2);
	for (let t = -88; t <= 88; t += 16) e6(e, "#d7dde8", t, -8.2, 1.1);
	for (let t of [-1, 1]) {
		for (let n = 0; n < 4; n++) E3(e, n % 2 ? "#111" : "#ffe927", [
			[t * (96 - n * 5), -10],
			[t * (91 - n * 5), -10],
			[t * (91 - n * 5), -6.5],
			[t * (96 - n * 5), -6.5]
		]);
		Q(e, x3, 2, [[t * 96, -10], [t * 76, -10]], [[t * 96, -6.5], [t * 76, -6.5]]);
	}
	e.strokeStyle = x3, e.lineWidth = 4.5, e.beginPath(), e.moveTo(-98, 26), e.bezierCurveTo(-88, 46, -52, 44, -40, 38), e.bezierCurveTo(-30, 33, -26, 12, -16, -4), e.stroke(), e.strokeStyle = "#e8853b", e.lineWidth = 2, e.stroke(), e.strokeStyle = x3, E3(e, "#e8453c", [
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
function b6(e, t, n) {
	let r = 0, i = 0;
	for (let a = 1; a < t.length; a++) {
		let [o, s] = t[a - 1], [c, l] = t[a], u = Math.hypot(c - o, (l - s) * 1.5);
		for (; i < u; i += 14 * n, r++) {
			let t = i / u;
			e.beginPath(), e.ellipse(o + (c - o) * t + (n6(r + 41) - .5) * 4 * n, s + (l - s) * t, n * (6 + n6(r) * 1.8), n * 3.5, (n6(r + 9) - .5) * .4, 0, Math.PI * 2), e.fillStyle = [
				"#b9b1c4",
				"#a39bb1",
				"#cbc2cc"
			][r % 3], e.fill(), e.strokeStyle = x3, e.lineWidth = 1.7 * n, e.stroke();
		}
		i -= u;
	}
}
var x6 = (e, t, n, r, i) => w3(0, -t, e, t + 4, (a) => {
	for (let o = 0; o * 130 < e + 260; o++) {
		let e = o * 130 - 60 + n6(o + i) * 60, s = t * (.5 + n6(o * 5 + i) * .46), c = s * 1.35;
		E3(a, n, [
			[e - c, 4],
			[e, -s],
			[e + c, 4]
		]), E3(a, r, [
			[e - c * .22, -s * .78],
			[e, -s],
			[e + c * .22, -s * .78],
			[e + c * .09, -s * .71],
			[e, -s * .8],
			[e - c * .1, -s * .7]
		]);
	}
}, 2), S6 = (e, t, n) => w3(-110, -62, 220, 92, (r) => {
	let i = Array.from({ length: 9 }, (e, t) => {
		let r = t / 8;
		return [
			-84 + r * 168,
			-Math.sin(r * Math.PI) * 20 + n6(t + n) * 8,
			15 + Math.sin(r * Math.PI) * 18 + n6(t * 2 + n) * 5
		];
	});
	for (let [e, n, a] of i) e6(r, t, e, n + 4, a);
	for (let [t, n, a] of i) e6(r, e, t - 1, n - 3, a * .9);
}, 2), C6 = 42, w6 = 88, T6 = {
	half: 66,
	top: -4,
	bottom: 94
}, E6 = [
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
], eb = () => w3(-T6.half, T6.top, T6.half * 2, T6.bottom - T6.top, (e) => {
	let t = () => {
		e.beginPath(), e.moveTo(-62, 0), e.quadraticCurveTo(0, 17, 62, 0), e.quadraticCurveTo(62, 50, C6, w6), e.quadraticCurveTo(0, 97, -42, w6), e.quadraticCurveTo(-62, 50, -62, 0), e.closePath();
	};
	t(), e.fillStyle = t6(e, -62, 0, 62, 0, "#8f4f26", "#d9914f", "#e8a662", "#b86c35", "#7c4220"), e.fill(), e.save(), e.clip();
	for (let t = -3; t <= 3; t++) Q(e, "#4a230c", 2, [
		[t * 17.5, 0],
		[t * 17, 45],
		[t * 12, 100]
	]);
	for (let t = 0; t < 16; t++) {
		let n = (n6(t) - .5) * 110, r = 14 + n6(t + 40) * 70;
		Q(e, "#4a230c55", 1.2, [[n, r], [n * .98, r + 9 + n6(t + 9) * 9]]);
	}
	for (let t of [21, 74]) for (let [n, r] of [
		[x3, 13],
		["#9aa4b5", 8],
		["#dfe6f0", 2]
	]) e.strokeStyle = n, e.lineWidth = r, e.beginPath(), e.moveTo(-70, t - (r === 2 ? 2 : 0)), e.quadraticCurveTo(0, t + 15 - (r === 2 ? 2 : 0), 70, t - (r === 2 ? 2 : 0)), e.stroke();
	e.restore(), e.save(), e.translate(0, 53), e.rotate(-.045), e.fillStyle = "#ffe927", e.lineWidth = 3, e.beginPath(), e.roundRect(-42, -13, 84, 26, 3), e.fill(), e.stroke(), e.fillStyle = "#000", e.font = "25px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("BRAND", 0, 9.5, 66), e.fillStyle = "#c9d0dc";
	for (let t of [-1, 1]) e.save(), e.translate(t * 40, -t * 12), e.rotate(.75), e.fillRect(-8, -3, 16, 6), e.restore();
	e.restore(), t(), e.lineWidth = 3.5, e.stroke();
}), tb = () => w3(-66, -14, 132, 30, (e) => {
	e.beginPath(), e.ellipse(0, 0, 62, 11, 0, 0, Math.PI * 2), e.fillStyle = "#3a1c0c", e.fill(), e.lineWidth = 3.5, e.stroke();
}), nb = () => w3(-4, -4, 62, 84, (e) => {
	E3(e, t6(e, 0, 0, 50, 0, "#ff6161", "#c93444"), [
		[0, 0],
		[38, 34],
		[52, 76],
		[30, 66],
		[0, 56]
	], 3.5), Q(e, "#00000040", 2.5, [[9, 12], [9, 56]], [[19, 22], [19, 60]], [[29, 31], [29, 64]]);
}), rb = () => w3(-18, -34, 36, 74, (e) => {
	e.fillStyle = "#6b7384", e.lineWidth = 3, e.fillRect(-7, -31, 14, 10), e.strokeRect(-7, -31, 14, 10), e.fillRect(-8, 24, 16, 13), e.strokeRect(-8, 24, 16, 13), e.fillStyle = t6(e, -15, 0, 15, 0, "#cfd6e2", "#ffffff", "#a9b3c4"), e.beginPath(), e.roundRect(-15, -23, 30, 50, 12), e.fill(), e.stroke(), e.fillStyle = "#ff6161", e.fillRect(-13.5, -3, 27, 9), e.lineWidth = 2, e.strokeRect(-13.5, -3, 27, 9);
}), ib = () => w3(-26, -4, 52, 30, (e) => {
	E3(e, t6(e, -20, 0, 20, 0, "#59606f", "#c3cad6", "#454b58"), [
		[-13, 0],
		[13, 0],
		[22, 22],
		[-22, 22]
	], 3.5), Q(e, "#00000060", 2, [[-16, 9], [16, 9]]);
}), ab = (e) => w3(-T6.half, T6.top, T6.half * 2, 50, (t) => {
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
	t.lineTo(70, -10), t.closePath(), t.clip(), T3(t, e), t.restore(), Q(t, x3, 3, n);
}), ob = (e, t = 88) => w3(-t - 4, -t * .86, t * 2 + 8, t * .98, (n) => {
	let r = t * .8, i = e.length, a = (e) => -t + e * 2 * t / i;
	for (let o = 0; o < i; o++) {
		let [i, s] = [a(o), a(o + 1)];
		n.beginPath(), n.moveTo(i, 0), n.quadraticCurveTo(i * 1.02, -r * .86, 0, -r), n.quadraticCurveTo(s * 1.02, -r * .86, s, 0), n.quadraticCurveTo((i + s) / 2, -t * .13, i, 0), n.fillStyle = e[o], n.fill(), n.lineWidth = t > 50 ? 3 : 2.5, n.stroke();
	}
});
function sb(e, [t, n, r, i], a) {
	let o = a * i / r;
	return w3(-a / 2, -o, a, o, (s) => {
		s.imageSmoothingQuality = "high", s.drawImage(e, t, n, r, i, -a / 2, -o, a, o);
	}, 5);
}
var cb = [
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
function lb(e, t, n, r) {
	e.save(), e.translate(t, n);
	let i = e.createRadialGradient(-r * .4, -r * .45, r * .1, 0, 0, r);
	i.addColorStop(0, "#fffbe8"), i.addColorStop(.6, "#dcdeea"), i.addColorStop(1, "#a3a6c4"), e.strokeStyle = x3, e6(e, "#dcdeea", 0, 0, r, Math.min(4, r * .12) * 2), e.fillStyle = i, e.fill();
	for (let [t, n, i] of cb) {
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
var ub = () => w3(-46, -46, 92, 92, (e) => {
	e6(e, "#3f8fd8", 0, 0, 40), e.save(), e.clip();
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
	e.fillStyle = "#ffffffcc", e.fillRect(-34, -4, 30, 5), e.fillRect(4, 20, 28, 5), e6(e, "#06102e55", 26, 22, 44), e.restore(), e.lineWidth = 3, e.beginPath(), e.arc(0, 0, 40, 0, Math.PI * 2), e.stroke();
}), db = () => w3(-95, -45, 190, 90, (e) => {
	Q(e, x3, 9, [[-82, 0], [82, 0]]), Q(e, "#c3cad6", 4, [[-82, 0], [82, 0]]);
	for (let t of [
		-84,
		-52,
		32,
		64
	]) e.fillStyle = "#2f57b0", e.lineWidth = 3, e.fillRect(t, -36, 20, 72), e.strokeRect(t, -36, 20, 72), Q(e, "#8fb4ff", 1.5, [[t + 10, -35], [t + 10, 35]], [[t, -12], [t + 20, -12]], [[t, 12], [t + 20, 12]]);
	e.fillStyle = t6(e, 0, -14, 0, 14, "#fff", "#aab3c4"), e.beginPath(), e.roundRect(-25, -14, 50, 28, 10), e.fill(), e.lineWidth = 3, e.stroke();
	for (let t of [
		-13,
		0,
		13
	]) e6(e, "#ffd75e", t, 0, 3.6, 1.8);
}, 2), fb = (e) => w3(-34, -34, 68, 68, (t) => {
	let n = Array.from({ length: 9 }, (t, n) => {
		let r = n / 9 * Math.PI * 2, i = 21 + n6(n + e) * 10;
		return [Math.cos(r) * i, Math.sin(r) * i * .85];
	});
	E3(t, t6(t, -20, -20, 20, 24, "#b39a94", "#5f4a5c"), n, 3), e6(t, "#00000033", -7, -5, 6), e6(t, "#00000033", 9, 7, 4);
}, 2), pb = () => w3(-24, -150, 200, 176, (e) => {
	e.fillStyle = t6(e, 0, 0, 150, -126, "#8fe3ffee", "#8fe3ff00"), e.beginPath(), e.moveTo(-9, -14), e.lineTo(160, -146), e.lineTo(14, 10), e.fill(), e6(e, "#e8fbff", 0, 0, 15, 3), e6(e, "#9fd8ef", 4, 4, 6);
}, 2), mb = () => w3(-8, -134, 92, 140, (e) => {
	Q(e, x3, 8, [[0, 2], [0, -126]]), Q(e, "#dfe6f0", 3.5, [[0, 2], [0, -126]]), e.beginPath(), e.moveTo(2, -126), e.quadraticCurveTo(24, -136, 42, -126), e.quadraticCurveTo(60, -117, 78, -125), e.lineTo(78, -80), e.quadraticCurveTo(60, -72, 42, -81), e.quadraticCurveTo(24, -91, 2, -81), e.closePath(), e.fillStyle = "#ff9cdd", e.fill(), e.lineWidth = 3, e.stroke(), e.fillStyle = "#000", e.font = "20px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("NULLOS", 40, -96, 62);
}), hb = () => w3(-95, -110, 190, 225, (e) => {
	let t = t6(e, -60, 0, 60, 0, "#ffe27a", "#fff6c9", "#ffc233", "#d98a14");
	for (let t of [-1, 1]) for (let [n, r] of [[x3, 17], ["#ffc233", 10]]) e.strokeStyle = n, e.lineWidth = r, e.beginPath(), e.moveTo(t * 52, -78), e.bezierCurveTo(t * 100, -84, t * 92, -14, t * 34, -8), e.stroke();
	e.strokeStyle = x3, e.beginPath(), e.moveTo(-60, -98), e.lineTo(60, -98), e.bezierCurveTo(58, -20, 40, 18, 11, 24), e.lineTo(13, 58), e.lineTo(-13, 58), e.lineTo(-11, 24), e.bezierCurveTo(-40, 18, -58, -20, -60, -98), e.closePath(), e.fillStyle = t, e.fill(), e.lineWidth = 4, e.stroke(), E3(e, t, [
		[-34, 58],
		[34, 58],
		[42, 82],
		[-42, 82]
	], 4), E3(e, "#4a230c", [
		[-50, 82],
		[50, 82],
		[54, 108],
		[-54, 108]
	], 4), e.fillStyle = "#000", e.font = "50px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.fillText("50x", 0, -28, 84);
}, 2), gb = () => w3(0, 0, 4, 128, (e) => {
	e.fillStyle = t6(e, 0, 0, 0, 128, "#c891f300", "#c891f355", "#5fd0b4aa", "#8affc9ee", "#8affc900"), e.fillRect(0, 0, 4, 128);
}, 1), _b = () => w3(0, 0, 120, 160, (e) => {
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
}, 1), vb = () => w3(-110, -70, 220, 140, (e) => {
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
}), yb = "#b97a42", bb = (e, t, n, r, i) => {
	e6(e, i, t, n, r, 2.5), e.fillStyle = "#ffffff70", e.beginPath(), e.ellipse(t - r * .35, n - r * .4, r * .22, r * .34, .5, 0, Math.PI * 2), e.fill();
}, xb = (e, t, n, r = 3) => {
	e.beginPath(), n(), e.fillStyle = t, e.fill(), e.lineWidth = r, e.stroke();
}, Sb = (e, t, n) => {
	for (let [t, r, i] of n) e6(e, "#000", t, r, i + 2.5);
	for (let [r, i, a] of n) e6(e, t, r, i, a);
}, Cb = {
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
			for (let [n, r, i] of t) bb(e, n, r, 16, i);
		},
		front(e) {
			E3(e, yb, [
				[-38, 24],
				[38, 24],
				[30, 56],
				[-30, 56]
			], 3);
			for (let t = 0; t < 3; t++) Q(e, "#00000055", 1.8, [[-36 + t * 2, 32 + t * 8], [36 - t * 2, 32 + t * 8]]);
			for (let t = -3; t <= 3; t++) Q(e, "#00000055", 1.8, [[t * 10, 26], [t * 8.4, 55]]);
			E3(e, "#d9995a", [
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
			Q(e, "#000", 8.5, [[-16, -44], [-16, 56]]), Q(e, "#d9995a", 4.5, [[-16, -44], [-16, 56]]), xb(e, "#d9995a", () => e.ellipse(-16, 58, 6, 12, 0, 0, Math.PI * 2), 2.4), xb(e, "#e8453c", () => {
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
			]) e6(e, "#ffe927", t, n, 2.4);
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
		behind: (e) => e6(e, "#253a6e", 0, 6, 38, 3),
		front(e) {
			e.lineWidth = 3, e.beginPath(), e.arc(0, 6, 38, 0, Math.PI * 2), e.stroke(), e.lineWidth = 4, e.strokeStyle = "#ffffff90", e.beginPath(), e.arc(0, 6, 32, -2.7, -1.9), e.stroke(), e.strokeStyle = "#000", xb(e, "#aab3c2", () => e.ellipse(0, 36, 64, 17, 0, 0, Math.PI * 2)), xb(e, "#d5dbe6", () => e.ellipse(0, 31, 50, 9, 0, 0, Math.PI * 2), 2), [
				-46,
				-24,
				0,
				24,
				46
			].forEach((t, n) => e6(e, [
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
		behind: (e) => xb(e, "#2a2233", () => e.roundRect(-60, 14, 60, 20, 8)),
		front(e) {
			xb(e, "#2a2233", () => e.roundRect(-64, 12, 44, 24, 8)), xb(e, "#9fe3ff", () => {
				e.moveTo(24, 16), e.lineTo(38, -14), e.quadraticCurveTo(48, -4, 48, 14);
			}, 2.6), xb(e, "#ffe927", () => {
				e.moveTo(-34, 22), e.lineTo(20, 14), e.quadraticCurveTo(58, 10, 66, 34), e.lineTo(-30, 42), e.closePath();
			}), Q(e, "#111", 5, [[-14, 30], [34, 25]]), e6(e, "#fff", 57, 27, 4, 2), xb(e, "#2a2233", () => e.roundRect(-60, 38, 74, 17, 8));
			for (let t of [
				-48,
				-30,
				-12,
				4
			]) e6(e, "#8d95a5", t, 46.5, 5, 2);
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
		behind: (e) => Sb(e, "#aeb4e6", [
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
			Sb(e, "#dfe2ff", [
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
			E3(e, "#8b7f95", [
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
			], 3), E3(e, "#00000022", [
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
			]) e6(e, "#6b6078", t, n, r), e6(e, "#a397ad", t + 1, n + r * .35, r * .7);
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
			]) E3(e, t, [
				[-6, 40 - 22 * n],
				[-68, 18 + 14 * (1 - n)],
				[-52, 40],
				[-70, 60 - 6 * (1 - n)],
				[-6, 40 + 22 * n]
			], n === 1 ? 3 : 0);
		},
		front(e) {
			e6(e, "#ffd98a", 8, 42, 25, 3), e6(e, "#fff4c8", 2, 35, 13);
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
			]) e6(e, "#e0a44e", t, n, r);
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
			E3(e, "#bcbfd3", [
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
			]]) e6(e, "#8c8fae", t, n, r), e6(e, "#d5d8e6", t + 1, n + 2, r * .7);
			for (let t = 0; t < 5; t++) e6(e, "#a3a6c4", -36 + t * 18, 54 + n6(t) * 3, 1.6);
		}
	}
};
function wb(e, t) {
	let n = Cb[e];
	if (!n) return;
	let [r, i] = [t.naturalWidth, t.naturalHeight], [a, o, s, c] = [
		n.cut[0] * r,
		n.cut[1] * i,
		n.cut[2] * r,
		n.cut[3] * i
	], l = n.w * c / s;
	return w3(-76, -104, 152, 176, (e) => {
		n.behind?.(e), e.save(), n.clip && (n.clip(e), e.clip()), e.imageSmoothingQuality = "high", e.drawImage(t, a, o, s, c, n.x - n.w / 2, n.y - l, n.w, l), e.restore(), n.front?.(e);
	});
}
// new-games/nullo-crash/scene.ts
var Tb = (e) => 900 * e + 1400 * e * e, Eb = (e) => Tb(Math.log(e)), e8 = [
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
], t8 = [
	"#ff9cdd",
	"#5fd0b4",
	"#ffe927",
	"#70acfe",
	"#ffffff",
	"#ffa24b"
], n8 = [
	"#ff6161",
	"#ffe927",
	"#5fd0b4",
	"#70acfe",
	"#ff9cdd"
], r8 = [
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
], i8 = [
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
], a8 = (e) => {
	let t = Math.max(1, i8.findIndex(([t]) => e < t)), [[n, r], [i, a]] = [i8[t - 1], i8[t]];
	return r + (a - r) * Math.min(1, Math.max(0, (e - n) / (i - n)));
}, o8 = [
	[-110, -76],
	[22, -14],
	[136, 20]
], s8 = {
	w: 428,
	h: 500,
	scale: .3,
	x: -68,
	y: -130,
	lamp: {
		x: -11.5,
		y: -118
	}
}, c8 = (e) => Math.min(1, Math.max(0, e)), l8 = (e, t, n) => {
	let r = c8((e - t) / (n - t));
	return r * r * (3 - 2 * r);
}, u8 = (e, t) => (e % t + t) % t, d8 = (e) => {
	let t = Math.sin(e * 91.7 + 3.1) * 24634.6345;
	return t - Math.floor(t);
}, f8 = (e) => e[Math.floor(Math.random() * e.length)], p8 = (e, t) => e + Math.random() * (t - e);
function m8(e) {
	let t = 0;
	for (; t < e8.length - 2 && e > e8[t + 1][0];) t++;
	let [n, r] = [e8[t], e8[t + 1]], i = c8((e - n[0]) / (r[0] - n[0]));
	return [
		1,
		2,
		3
	].map((e) => `rgb(${n[e].map((t, n) => Math.round(t + (r[e][n] - t) * i)).join()})`);
}
var h8 = [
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
], g8 = (e) => h8.find((t) => e >= t.from).colors, _8 = [
	3.9,
	8.6,
	12.5
], v8 = [
	1.12,
	1.19,
	1.24,
	1.31,
	...Array.from({ length: 26 }, (e, t) => 13.2 * 1.017 ** t)
];
function y8(e) {
	let t = {
		shack: S3(r6),
		hull: eb(),
		tub: tb(),
		fin: nb(),
		tank: rb(),
		nozzle: ib(),
		chute: ob([
			"#ff6161",
			"#fff4d6",
			"#5fd0b4",
			"#ffe927",
			"#70acfe",
			"#ff9cdd"
		]),
		small: n8.map((e) => ob([
			e,
			"#fff",
			e,
			"#fff"
		], 30)),
		clouds: [[S6("#ffd9c2", "#c9779b", 1), S6("#ffcdbd", "#b56c9c", 5)], [S6("#c3c6ee", "#6a68ad", 9), S6("#aeb4e6", "#5a5ba4", 14)]],
		earth: S3(ub),
		station: S3(db),
		rocks: S3(() => [
			fb(1),
			fb(12),
			fb(23)
		]),
		comet: S3(pb),
		trophy: S3(hb),
		flag: S3(mb),
		curtain: gb(),
		nebula: _b(),
		ringed: S3(vb),
		yard: S3(a6),
		leftWood: S3(m6),
		behind: S3(h6),
		backTree: S3(g6),
		lineTree: S3(_6),
		pad: S3(y6),
		frontTree: S3(v6)
	}, n = ab(t.hull), r = document.createElement("canvas"), i, a, o = [], s = 0, c = 0, l = 0, u = 0, d = 9, f = 0, p = 0, m = 0, h = 0, g = 1, _ = {
		x: 0,
		y: 0
	}, v = 0, y = 0, b = [], x = [], S = [], C = 0, w = /* @__PURE__ */ new Map(), T, E = [], D = 0, ee = !1, O = !1, k = (e, t) => {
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
	function A(e, t, n, r) {
		for (let i = 0; i < t; i++) {
			let t = Math.random() * Math.PI * 2, i = n * p8(.25, 1);
			k(e, {
				vx: Math.cos(t) * i,
				vy: Math.sin(t) * i,
				...r()
			});
		}
	}
	function j(e, t, n) {
		b = b.filter((e) => (e.age += t) < e.life);
		for (let e of b) {
			e.vy += e.gravity * t;
			let r = Math.exp(-t * (e.kind === "paper" ? 1.6 : 1.9));
			e.vx *= r, e.kind !== "spark" && (e.vy *= r), e.x += e.vx * t, e.y += e.vy * t + (e.kind === "paper" ? 0 : n), e.kind === "smoke" && e.y > v - 6 && (e.y = v - 6);
		}
		let r = b.filter((e) => e.kind === "smoke"), i = (e) => {
			let t = e.age / e.life;
			return e.size * (.45 + .75 * Math.sqrt(t)) * (1 - l8(t, .55, 1));
		};
		for (let t of r) {
			let n = i(t);
			n < 1 || (e.fillStyle = t.color, e.beginPath(), e.arc(t.x, t.y, n, 0, Math.PI * 2), e.fill());
		}
		for (let t of b) {
			let n = t.age / t.life;
			t.kind !== "smoke" && (e.globalAlpha = 1 - l8(n, .6, 1), e.fillStyle = t.color, t.kind === "spark" ? (e.beginPath(), e.arc(t.x, t.y, t.size * (1 - n * .6), 0, Math.PI * 2), e.fill()) : (e.save(), e.translate(t.x, t.y), e.rotate(t.age * 6 + t.size), e.scale(1, Math.cos(t.age * 9 + t.size)), e.fillRect(-t.size * .7, -t.size * .45, t.size * 1.4, t.size * .9), e.restore()));
		}
		e.globalAlpha = 1;
	}
	function M(t, n, r, i, a) {
		if (i <= 0 || e) return;
		let o = Math.hypot(n, r) * .62;
		t.save(), t.translate(_.x, _.y), t.globalCompositeOperation = "lighter", t.lineCap = "round", [
			"255,255,255",
			"143,220,255",
			"255,170,235"
		].forEach((e, n) => {
			t.strokeStyle = `rgba(${e},${.75 * i})`, t.lineWidth = 1.4 + n * .7, t.beginPath();
			for (let e = n; e < 84; e += 3) {
				let n = d8(e + 301) * Math.PI * 2, r = (a / (900 - 420 * i) + d8(e + 401)) % 1, s = 60 + o * r * r, c = s + (12 + 230 * r) * i;
				t.moveTo(Math.cos(n) * s, Math.sin(n) * s), t.lineTo(Math.cos(n) * c, Math.sin(n) * c);
			}
			t.stroke();
		}), t.restore();
	}
	function N(t, n, r, i, a) {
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
	function te(e, t, n, r) {
		e.save(), e.globalCompositeOperation = "lighter", e.lineCap = "round", T2.forEach((i, a) => {
			let o = m - i.at;
			if (o < -.5 || o > 1.6) return;
			let s = i.x * t, c = n + i.y * (r - n);
			if (o < 0) {
				let t = 1 - (-o / .5) ** 2, n = r + (c - r) * t;
				e.strokeStyle = `rgba(${i.color},.9)`, e.lineWidth = 3, e.beginPath(), e.moveTo(s, n), e.lineTo(s + Math.sin(n / 9) * 2, n + 34 * (1 - t) + 8), e.stroke();
				return;
			}
			o < .3 && ae(e, s, c, 150 * g, i.color, .8 * (1 - o / .3));
			let l = Math.min(170, t * .3) * (.8 + d8(a + 71) * .4), u = (e, t) => {
				let n = e / 34 * Math.PI * 2 + a, r = l * (1 - Math.exp(-Math.max(0, t) * 3.4)) * (e % 2 ? 1 : .62);
				return [s + Math.cos(n) * r, c + Math.sin(n) * r + 46 * Math.max(0, t) ** 2];
			}, d = 1 - l8(o, .7, 1.6);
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
	function ne(e, t, n) {
		for (let r of [
			0,
			.14,
			.3
		]) {
			let i = (m - E2 - r) / .8;
			if (i <= 0 || i >= 1) continue;
			let a = Math.sqrt(i) * Math.min(t * .75, 620);
			e.strokeStyle = `rgba(255,240,180,${(1 - i) * .9})`, e.lineWidth = (1 - i) * 12 * g, e.beginPath(), e.ellipse(_.x, n, a, a * .16, 0, 0, Math.PI * 2), e.stroke();
		}
	}
	function re(e, t, n) {
		for (let r = 0; r < 46; r++) {
			let i = (m - 2 - d8(r + 501) * 2.6) / (1.25 + d8(r + 551) * .5);
			if (i <= 0 || i >= 1) continue;
			let a = (8 + d8(r + 601) * 7) * Math.min(1.3, g);
			e.save(), e.translate(d8(r + 651) * t, -20 + i * (.35 + .65 * i) * (n + 40)), e.rotate(r), e.scale(Math.max(.16, Math.abs(Math.cos(i * 9 + r))), 1), e.fillStyle = r % 3 ? "#ffc93c" : "#ffa24b", e.strokeStyle = "#000", e.lineWidth = 2, e.beginPath(), e.arc(0, 0, a, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = "#b8650a", e.lineWidth = 1.6, e.beginPath(), e.arc(0, 0, a * .6, 0, Math.PI * 2), e.stroke(), e.restore();
		}
	}
	function ie(e, t, n, r, i, a) {
		e.save(), e.translate(t, n), e.rotate(r), e.globalCompositeOperation = "lighter";
		for (let [t, n] of [[.3, .2], [.17, .34]]) {
			let r = e.createLinearGradient(0, 0, i, 0);
			r.addColorStop(0, `rgba(255,244,196,${n * a})`), r.addColorStop(.35, `rgba(255,238,170,${n * a * .55})`), r.addColorStop(1, "rgba(255,238,170,0)"), e.fillStyle = r, e.beginPath(), e.moveTo(0, 0), e.arc(0, 0, i, -t, t), e.closePath(), e.fill();
		}
		e.restore();
	}
	function ae(e, t, n, r, i, a) {
		if (a <= 0) return;
		let o = e.createRadialGradient(t, n, 0, t, n, r);
		o.addColorStop(0, `rgba(${i},${a})`), o.addColorStop(1, `rgba(${i},0)`), e.save(), e.globalCompositeOperation = "lighter", e.fillStyle = o, e.fillRect(t - r, n - r, r * 2, r * 2), e.restore();
	}
	function oe(t, n, r, i, a, o, s) {
		let c = (e) => [n[0] + (r[0] - n[0]) * e, n[1] + (r[1] - n[1]) * e + Math.sin(e * Math.PI) * i];
		t.strokeStyle = "#000", t.lineWidth = 2, t.beginPath();
		for (let e = 0; e <= 14; e++) t.lineTo(...c(e / 14));
		t.stroke();
		for (let n = 0; n < a; n++) {
			let [r, i] = c((n + .5) / a), l = e || (Math.floor(o / 900) + n) % 3 != 0;
			t.fillStyle = n8[n % n8.length], t.globalAlpha = l ? 1 : .45, t.beginPath(), t.arc(r, i + s, s, 0, Math.PI * 2), t.fill(), t.globalAlpha = 1, t.lineWidth = 1.5, t.stroke();
		}
	}
	function se(t, n, r, i, a, o, s) {
		let c = g8(o);
		t.save(), t.translate(n, r), t.scale(i, i), [
			1,
			.68,
			.36
		].forEach((r, i) => {
			let o = 19 * (.35 + r * .65), l = a * r + (e ? 0 : Math.sin(s / 31 + i * 2 + n) * 7 * r), u = e ? 0 : Math.sin(s / 47 + n) * 5;
			t.beginPath(), t.moveTo(-o * .8, 0), t.bezierCurveTo(-o * 1.35, a * .35 * r, -o * .5, a * .6 * r, u, l), t.bezierCurveTo(o * .5, a * .6 * r, o * 1.35, a * .35 * r, o * .8, 0), t.closePath(), t.fillStyle = c[i], t.fill(), i || (t.lineWidth = 3, t.strokeStyle = "#000", t.stroke());
		}), t.restore();
	}
	function ce(e) {
		a ? T3(e, a, s8.x, s8.y, s8.scale) : (e.lineWidth = 3, e.strokeStyle = "#000", e.fillStyle = "#2b3d6b", e.beginPath(), e.ellipse(0, 0, 54, 62, 0, Math.PI, 0), e.fill(), e.stroke(), e.fillStyle = "#e0a57c", e.beginPath(), e.arc(-14, -88, 30, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = "#1c1720", e.fillRect(-45, -114, 62, 9), e.strokeRect(-32, -92, 16, 11), e.strokeRect(-10, -92, 16, 11), e.beginPath(), e.arc(-13, -76, 9, .2, Math.PI - .2), e.stroke());
	}
	function le(e, t) {
		let { x: n, y: r } = s8.lamp;
		ae(e, n, r, 15 + t * 5, "255,246,205", .9);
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
			n.stroke(), n.translate(0, -34 * d), n.scale(1 + (1 - d) * .5, d), T3(n, t.small[s ? 1 : 2 + o.length % 3]), n.restore();
		}
		n.save(), n.rotate(u * .6);
		let f = e ? 0 : Math.sin(l / 130) * 3;
		if (c !== "spa") {
			let t = c === "air" && !e ? Math.sin(l / 110) * 3 : 0;
			Q(n, "#000", 6.4, [[-3, -8], [-4 - t, 0]], [[3, -8], [4 - t, 0]]), Q(n, "#e0a57c", 3.2, [[-3, -8], [-4 - t, 0]], [[3, -8], [4 - t, 0]]);
		}
		Q(n, "#000", 6, [[-5, -17], [-11, -27 + f]], [[5, -17], [11, -27 - f]]), Q(n, "#e0a57c", 3, [[-5, -17], [-11, -27 + f]], [[5, -17], [11, -27 - f]]), E3(n, s ? "#ff6161" : "#70acfe", [
			[-6, -20],
			[6, -20],
			[5, -6],
			[-5, -6]
		], 2), e6(n, "#e0a57c", 0, -26, 7, 2), n.fillStyle = s ? "#ffe927" : "#fff", n.beginPath(), n.arc(0, -27, 7.2, Math.PI, 0), n.fill(), n.stroke(), Q(n, "#000", 2.2, [[-7, -26], [7, -26]]);
		for (let e of [-1, 1]) e6(n, "#9fe3ff", e * 2.9, -25.6, 2.4, 1.3);
		n.restore(), n.font = "900 10px -apple-system, sans-serif", n.textAlign = "center", n.lineWidth = 3.4, n.fillStyle = s ? "#ffe927" : "#fff";
		let p = c === "air" ? 13 : -40;
		n.strokeText(o, 0, p), n.fillText(o, 0, p), n.restore();
	}
	function ue(t, n, r, i, a, o, s) {
		let c = (e, t) => [r + e * a, i + t * a], l = s4(n.x);
		t.strokeStyle = "#000", o8.forEach(([r, i], o) => {
			let u = [
				10,
				3,
				1
			][o], d = n.rest > 0 && l.points === u;
			if (n.rest > 0 && !d) return;
			let [f, p] = c(r, i - (d ? Math.min(1, n.rest * 1.4) * 34 : e ? 0 : Math.sin(s / 260 + o) * 3)), m = a * (d ? 1.5 : o ? .9 : 1.15);
			t.save(), t.translate(f, p), t.scale(m, m), t.font = "900 17px -apple-system, sans-serif";
			let h = `+${u * n.bonus}`, g = t.measureText(h).width / 2 + 7;
			t.beginPath(), t.roundRect(-g, -12, g * 2, 24, 9), t.fillStyle = o ? "#fff" : "#ffe927", t.fill(), t.lineWidth = 2.6, t.stroke(), d || E3(t, "#000", [
				[-5, 13],
				[5, 13],
				[0, 20]
			]), t.textAlign = "center", t.textBaseline = "middle", t.fillStyle = "#000", t.fillText(h, 0, 1), t.restore();
		});
		let u = (e) => s4(e).points === 10 ? "spa" : "stand";
		for (let e of n.others) P(t, ...c(e.x, a8(e.x)), a * 1.1, e.name, !1, u(e.x), s + e.id * 900, 0, 0);
		let [d, f] = c(n.x, a8(n.x)), p = o + (f - o) * n.t, m = n.rest > 0;
		m || (t.fillStyle = `rgba(0,0,0,${.12 + n.t * .3})`, t.beginPath(), t.ellipse(d, f, (16 - n.t * 5) * a, 4 * a, 0, 0, Math.PI * 2), t.fill());
		let h = m && l.points === 10;
		if (P(t, d, p, a * 1.35, "You", !0, m ? u(n.x) : "air", s, e ? 0 : Math.max(-.45, Math.min(.45, n.v / 420)), m ? Math.max(0, 1 - n.rest * 2.2) : Math.min(1, .3 + n.t * 9)), h || m && l.points === 0 && n.x < 0) {
			let r = e ? 0 : 26;
			for (let e = 0; e < r; e++) {
				let r = n.rest * (.9 + d8(e + 5) * .6);
				if (r > 1) continue;
				let i = -Math.PI * (.12 + d8(e) * .76), o = 70 + d8(e + 50) * 110;
				e6(t, h ? e % 3 ? "#9fe3ff" : "#fff" : e % 2 ? "#418a68" : "#205550", d + Math.cos(i) * o * r * a, p + (Math.sin(i) * o * r + 190 * r * r) * a, (1 - r) * 5.5 * a, 1.4);
			}
		}
	}
	return {
		meet(e, t) {
			let n = wb(e, t);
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
				A("paper", 34, 420, () => ({
					x: t,
					y: n,
					color: f8(t8),
					life: p8(.8, 1.5),
					size: p8(5, 9),
					gravity: 240
				}));
			}
		},
		pump() {
			D = 1;
			for (let e of [-1, 1]) k("smoke", {
				x: _.x + e * 68 * g,
				y: _.y + 24 * g,
				vx: e * p8(40, 120),
				vy: p8(-90, -30),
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
			}(e, s8.w, s8.h);
		},
		join(e, t) {
			let n = r8[e];
			n && (o[e] = sb(t, n.cut, n.w));
		},
		reset() {
			c = l = u = p = m = f = h = 0, d = 9, b = [], x = [], ee = O = !1, S = [], C = 0, E = [], T = void 0;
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
			l = 9 + e * 6, e === 1 && A("paper", 70, 700, () => ({
				color: f8(t8),
				life: p8(1, 1.9),
				size: p8(6, 10),
				gravity: 300
			})), f = 1, u = .35;
		},
		gate(t, n) {
			if (f = Math.max(f, n ? 1 : .6), !e) {
				n && (u = Math.max(u, .16));
				for (let e = 0; e < (n ? 34 : 18); e++) {
					let n = Math.random() * Math.PI * 2, r = p8(260, 560);
					k("spark", {
						x: _.x + Math.cos(n) * 110 * g,
						y: _.y + 30 * g + Math.sin(n) * 24 * g,
						vx: Math.cos(n) * r,
						vy: Math.sin(n) * r * .4 + 120,
						color: e % 3 ? `rgb(${t})` : "#fff",
						life: p8(.4, .9),
						size: p8(2, 4.5)
					});
				}
			}
		},
		moon(e) {
			ee = e, u = 1, l = 16, A("spark", 60, 900, () => ({
				color: f8([
					"#fff",
					"#ffe927",
					"#8fdcff"
				]),
				life: p8(.4, .9),
				size: p8(2, 5)
			}));
		},
		win() {
			u = .35, A("paper", 90, 760, () => ({
				color: f8(t8),
				life: p8(1.3, 2.2),
				size: p8(6, 11),
				gravity: 320
			}));
		},
		crash() {
			y = _.x, l = 26, u = 1, d = 0, A("spark", 54, 640, () => ({
				color: f8([
					"#ff6161",
					"#ffa24b",
					"#ffe927",
					"#fff"
				]),
				life: p8(.4, .9),
				size: p8(3, 7),
				gravity: 500
			})), A("smoke", 30, 330, () => ({
				color: f8([
					"#fff6e0",
					"#ffcf8a",
					"#c9b7d6",
					"#8d85a8"
				]),
				life: p8(.8, 1.7),
				size: p8(20, 42) * g,
				gravity: -40
			}));
			let e = (e, t, n) => x.push({
				x: e * g,
				y: t * g,
				vx: e * p8(4, 7) + p8(-60, 60),
				vy: p8(-420, -120) + t,
				turn: 0,
				spin: p8(-9, 9),
				draw: n
			});
			for (let n = 0; n < 7; n++) {
				let r = 108 / 7, i = -54 + n * r;
				e(i + r / 2, 58, (e) => {
					e.save(), e.beginPath(), e.rect(-7.714285714285714, -28, r, 58), e.clip(), T3(e, t.hull, -(i + r / 2), -58), e.restore(), e.lineWidth = 3, e.strokeStyle = "#000", e.strokeRect(-7.714285714285714, -28, r, 54);
				});
			}
			for (let n of [-1, 1]) e(n * 70, 56, (e) => T3(e, t.tank)), e(n * 50, 50, (e) => {
				e.scale(n, 1), T3(e, t.fin, -26, -40);
			});
			e(0, 100, (e) => T3(e, t.nozzle, 0, -10));
		},
		draw(a, C, P, F) {
			let { time: de, wait: fe, fuel: pe = 0, landing: I } = F, me = I ? "ground" : F.phase, L = I ? .3 * (1 - I.t) ** 1.6 : F.climb, he = Math.min(.05, Math.max(0, (de - s) / 1e3));
			s = de;
			let R = me === "flying", z = me === "crashed", ge = me === "top", _e = c8(L / 2.6);
			D *= Math.exp(-he * 9), (F.phase === "flying" || F.phase === "top") && (c += (1 - c) * (1 - Math.exp(-he * 1.7))), F.phase === "crashed" && (p += he), F.phase === "top" && (m += he), ge && !O && m >= .95 && (O = !0, l = 24, u = .45, A("paper", 110, 900, () => ({
				color: f8(t8),
				life: p8(1.6, 2.8),
				size: p8(6, 12),
				gravity: 210
			}))), l *= Math.exp(-he * 5), u = Math.max(0, u - he * 3.2), f *= Math.exp(-he * 2.4), d += he;
			let B = z ? 130 * p * p * Math.min(1, 1.6 / Math.max(p, .01)) : 0, ve = Math.max(0, Tb(L) - B), ye = c;
			I && (c = l = 0);
			let be = Math.max(-60, Math.min(140, ve - h));
			h = ve;
			let xe = Math.max(120, P - F.top - F.bottom), V = C >= 700, Se = V ? 150 : Math.max(24, Math.min(78, (xe - 290) * .4)), Ce = V ? C / 2 + 115 : C * .64, we = (e) => {
				let t = (t, n) => {
					let r = Math.min(1, Math.max(0, (e - t) / (n - t)));
					return r * r * (3 - 2 * r);
				}, n = t(Ce - (V ? 230 : 125), Ce - (V ? 90 : 45)), r = t(V ? Ce - 420 : C * .17, V ? Ce - 620 : -C * .06);
				return (n * (V ? 112 : 74) + r * (V ? 85 : 50)) * (1 + Math.sin(e / 31) * .07 + Math.sin(e / 13) * .04);
			};
			g = Math.max(.5, Math.min(V ? 1.5 : 1.12, xe / 335)), v = P - F.bottom - Se + ve;
			let Te = P - F.bottom - Se - 123 * g, Ee = F.top + (xe - 335 * g) / 2 + 150 * g, et = Te + (Math.min(Te, Ee) - Te) * c, tt = ge ? 1 - l8(m, 0, .9) : 1, nt = e ? 0 : tt * (R || ge ? Math.sin(de / 520) * (5 + _e * 13) * c : 0), rt = z ? Math.max(0, 1 - (p / .38 - 1) ** 2) * 62 - l8(p, .3, 1.1) * 60 - Math.max(0, p - .4) * 24 : 0, it = ge && !e ? Math.abs(Math.sin((m - E2) * 5.2)) * 13 * g * l8(m, 1.25, 1.6) : 0, at = ge ? (1 - tt) * 24 * g - it : e ? 0 : R ? Math.sin(de / 300) * 6 * c : 0, ot = me === "ground" && !I ? l8(3 - fe, 0, 3) : 0, st = e ? 0 : l + (R ? .3 + _e * .9 : 0) + ot * 1.6;
			_ = {
				x: Ce + (C / 2 - Ce) * c + nt,
				y: Math.min(et + at - rt * g, z ? v - 30 * g : 1e400)
			};
			let ct = V ? 1.25 : Math.min(.62, C / 390 * .62), lt = V ? C / 2 - 258 : 196 * ct, ut = 120 * ct + (V ? 16 : 8), H = (e) => (Math.sin(e / 53) * 9 + Math.sin(e / 21 + 2) * 5 + Math.sin(e / 127 + 1) * 8) * (V ? 1.1 : .5), dt = [...[
				[36, 9],
				[70, 12],
				[100, 15],
				[117, 28],
				[122, 48],
				[124, 72]
			].map(([e, t]) => [lt + e * ct, t * ct]), [Math.max(lt + 126 * ct, Ce - (V ? 90 : 60)), ut - (V ? 18 : 12)]];
			i && i.w === C || (i = S3(() => ({
				w: C,
				far: x6(C + 40, V ? 210 : 130, "#5b3f86", "#f7b3a4", 2),
				trees: f6(C + 40, V ? 120 : 84, 34, "#33285f", void 0, 4),
				near: f6(C + 40, V ? 190 : 118, 46, "#15233f", "#1f4354", 8),
				shore: u6(C + 40, V ? 58 : 30, V, (e) => we(e - 20), H),
				herbs: o6(C + 40, V ? 190 : 100, V),
				tall: c6(C + 40, (e) => ut - (V ? 20 : 8) + H(e), V ? 1.4 : .8, (e) => (e - 20 < lt - 125 * ct ? 88 : e - 20 < lt + 112 * ct ? 96 : 40) * ct, dt.map(([e, t]) => [e + 20, t]), V ? 21 : 11),
				wood: p6(V ? C / 2 + 180 : C - 120, V)
			}))), a.save();
			let [ft, pt, mt] = m8(L), ht = P - F.bottom * .75, gt = a.createLinearGradient(0, 0, 0, ht);
			gt.addColorStop(0, ft), gt.addColorStop(.55, pt), gt.addColorStop(1, mt), a.fillStyle = gt, a.fillRect(0, 0, C, P);
			let _t = e ? 1 : 1 + f * .045;
			a.translate(C / 2, _.y), a.scale(_t, _t), a.translate(-C / 2 + (Math.random() - .5) * st, -_.y + (Math.random() - .5) * st);
			let vt = V ? 1.5 : 1.42, yt = P - F.bottom - Se;
			if (I) {
				let e = Math.max(-10, V ? lt + 20 * ct - C / 2 / vt : 0);
				a.translate(0, yt - (xe < 300 ? 38 : 0)), a.scale(vt, vt), a.translate(-e, -yt);
			}
			a.lineJoin = a.lineCap = "round";
			let bt = l8(L, .1, 1.1);
			a.fillStyle = "#fff";
			let xt = V ? 170 : 90, St = R ? c8((L - 1.4) / 2) : 0;
			for (let t = 0; t < xt; t++) {
				let n = .03 + t % 3 * .035, r = u8(d8(t) * P + ve * n, P + 20) - 10, i = 1 - l8(r, ht * .35, ht * .8), o = e ? 1 : .72 + .28 * Math.sin(de / 260 + t * 1.7);
				a.globalAlpha = Math.max(bt, i * .55) * o * (.45 + t % 3 * .27);
				let s = 1.2 + t % 3 * .75;
				a.fillRect(d8(t + 500) * C, r, s, s * (1 + (e ? 0 : t % 3 * St * 3)));
			}
			a.globalAlpha = 1, L < 1 && ae(a, C * .76, ht - 70 + ve * .2, C * .5 + 90, "255,170,90", .5 * (1 - l8(L, 0, .8)));
			let Ct = l8(L, .66, .78) * (1 - l8(L, 1.65, 2.1)) * (1.55 - .55 * l8(L, .8, 1.3));
			if (Ct > .01) {
				let [n, i] = [Math.ceil(C / 5), Math.ceil(P / 5)];
				(r.width !== n || r.height !== i) && (r.width = n, r.height = i);
				let o = r.getContext("2d");
				o.globalCompositeOperation = "source-over", o.clearRect(0, 0, n, i), o.globalCompositeOperation = "lighter";
				let s = e ? 0 : de / 1e3;
				for (let e = 0; e < 3; e++) for (let r = 0; r < n; r++) {
					let n = r * 5, i = Math.sin(n / (95 + e * 34) + s * (.5 + e * .13) + e * 2) * 34 + Math.sin(n / 37 - s * .8 + e) * 9, a = P * (.24 + e * .05) + Math.sin(n / 21 + s * 1.6 + e * 4) * 26, c = P * (.05 + e * .13) + i + (L - .9) * 130;
					o.globalAlpha = Math.min(1, Ct * (.5 + .35 * Math.sin(n / 58 + s * .9 + e * 3)) * .42), o.drawImage(t.curtain.el, r, c / 5, 1, a / 5);
				}
				a.save(), a.globalCompositeOperation = "lighter", a.drawImage(r, -20, -20, C + 40, P + 40), a.restore();
			}
			let wt = l8(L, 2.25, 2.55) * (1 - l8(L, 3.3, 3.75));
			if (wt > 0 && (a.save(), a.globalCompositeOperation = "lighter", a.globalAlpha = wt * (e ? .85 : .85 + Math.sin(de / 1700) * .1), a.drawImage(t.nebula.el, -C * .1, -P * .2 + (L - 2.3) * P * .16, C * 1.2, P * 1.1), a.restore()), R && !e) for (let [e, t] of (p4(F.round ?? 0) ? [..._8, ...v8] : _8).entries()) {
				let n = (L - Math.log(t)) / l4(750);
				if (n <= 0 || n >= 1) continue;
				let r = (V ? 230 : 150) * Math.sin(n * Math.PI), i = C * (.25 + d8(e + 811) * 1.05) - n * C * .5, o = F.top * .7 + d8(e + 871) * xe * .8 + n * C * .24, s = a.createLinearGradient(i, o, i + r, o - r * .48);
				s.addColorStop(0, `rgba(255,255,255,${Math.sin(n * Math.PI)})`), s.addColorStop(1, "rgba(160,200,255,0)"), a.strokeStyle = s, a.lineWidth = 3, a.beginPath(), a.moveTo(i, o), a.lineTo(i + r, o - r * .48), a.stroke(), ae(a, i, o, 17, "255,255,255", Math.sin(n * Math.PI));
			}
			let Tt = (e, t, n, r, i, o = 0) => {
				let s = _.y + o + (ve - Eb(e)) * t;
				if (!(s + (n.y + n.h) * i < -20 || s + n.y * i > P + 20)) return T3(a, n, r, s, i), s;
			};
			M(a, C, P, R ? l8(L, Math.log(38), Math.log(50)) : ge ? 1 - l8(m, 0, .55) : 0, de), ge && N(a, C, P, l8(m, .7, 1.3), de);
			let Et = ge ? l8(m, 0, .95) : 0, en = Ee + 136 * g;
			if (L > 1.75) {
				let e = c8((L - 1.75) / 1.55), t = l8(L, 3.3, 3.9), n = Math.max(C * 1.05, 520), r = 15 * ((C * .27 + 20) / 15) ** e, i = (e, n) => e + (n - e) * t;
				a.globalAlpha = l8(L, 1.75, 1.95);
				let [o, s, c] = [
					i(C * .79, C / 2),
					i(F.top + xe * .2, en + n),
					r * (n / r) ** t
				];
				ae(a, o, s, c * 1.5, "210,220,255", .22), S3(() => lb(a, o, s, c)), a.globalAlpha = 1;
			}
			let tn = l8(L, 3.45, 3.85);
			tn > 0 && (a.globalAlpha = tn, T3(a, t.earth, C * .17, F.top + xe * .12, g), a.globalAlpha = 1);
			let nn = V ? 1.5 : .95;
			Tt(10, .3, t.station, C * .22, nn, -70), Tt(15, .2, t.ringed, C * .16, nn * 1.1, -90);
			for (let e = 0; e < 16; e++) {
				let n = e % 2 ? .02 + d8(e + 40) * .24 : .76 + d8(e + 40) * .24;
				Tt(17 + d8(e + 20) * 7, .24 + d8(e) * .12, t.rocks[e % 3], n * C, nn * (.45 + d8(e + 60) * .7));
			}
			Tt(31, .3, t.comet, C * .16, nn, -30);
			let rn = l8(L, .95, 1.5) * (1 - l8(L, 1.7, 2.5));
			if (rn > 0) {
				let e = C * 1.5 + 300, t = P - F.bottom + 110 - rn * 130 + e;
				for (let [n, r] of [
					[30, "#3f9dff22"],
					[16, "#6fc0ff44"],
					[6, "#bfe6ffaa"]
				]) a.fillStyle = r, a.beginPath(), a.arc(C / 2, t, e + n, 0, Math.PI * 2), a.fill();
				let n = a.createLinearGradient(0, t - e, 0, t - e + 230);
				n.addColorStop(0, "#3f8fd8"), n.addColorStop(1, "#0f2a5e"), a.fillStyle = n, a.beginPath(), a.arc(C / 2, t, e, 0, Math.PI * 2), a.fill();
				for (let n = 0; n < 46; n++) {
					let r = -Math.PI / 2 + (d8(n + 70) - .5) * (C / e) * 1.1, i = e - 12 - d8(n + 170) * 120;
					a.fillStyle = "#ffd98a", a.globalAlpha = .35 + d8(n + 270) * .6, a.fillRect(C / 2 + Math.cos(r) * i, t + Math.sin(r) * i, 2.4, 2.4);
				}
				a.globalAlpha = 1;
			}
			ve < 5e3 && (T3(a, i.far, -20, ht - 44 + ve * .22), a.fillStyle = "#5b3f86", a.fillRect(-20, ht - 42 + ve * .22, C + 40, P), T3(a, i.trees, -20, ht - 22 + ve * .42), a.fillStyle = "#33285f", a.fillRect(-20, ht - 20 + ve * .42, C + 40, P));
			let an = .55 + bt * .45, on = {
				x: _.x + s8.lamp.x * g,
				y: _.y + s8.lamp.y * g
			}, sn = -1.02 + (e ? 0 : Math.sin(de / 900) * .2 + Math.sin(de / 370) * .05), cn = (n) => {
				for (let r = 0; r < 26; r++) {
					if ((r % 4 == 0 && r > 7) !== n || r % 8 < 3 && r < 8) continue;
					let i = r > 7, o = i ? 1.5 + d8(r) * .42 : 1.1 + r * .045, s = n ? 1.3 : (i ? .85 : .6) + d8(r + 60) * .3, c = t.clouds[+(o > 1.45)][r % 2];
					a.globalAlpha = n ? .93 : .8;
					let l = n ? (r % 8 ? C + 40 : -40) + (d8(r + 30) - .5) * 60 : d8(r + 30) * (C + 120) - 60, u = e ? 0 : Math.sin(de / 4e3 + r) * 12;
					Tt(o, s, c, l + u, (n ? 1.5 : .75 + d8(r + 90) * .5) * (V ? 1.7 : 1));
				}
				a.globalAlpha = 1;
			};
			cn(!1);
			let ln = l8(L, .4, .62) * (1 - l8(L, .66, .72));
			if (ln > 0 && !I && (a.globalAlpha = ln * .5, a.fillStyle = "#b9b6e6", a.fillRect(-40, -40, C + 80, P + 80), a.globalAlpha = 1), I || ie(a, on.x, on.y, sn, Math.max(C, P) * .6, an * .55), !e && !I) {
				a.fillStyle = "#fffbe0";
				for (let e = 0; e < 30; e++) {
					let t = u8(d8(e + 900) * C + Math.sin(de / 1300 + e) * 14, C), n = u8(d8(e + 990) * P + ve * (.7 + e % 4 * .18) + de * .012, P), r = Math.abs(Math.atan2(n - on.y, t - on.x) - sn);
					if (r > .27) continue;
					let i = Math.hypot(t - on.x, n - on.y) / (P * .7);
					a.globalAlpha = c8((.27 - r) * 7) * c8(1.05 - i) * an, a.beginPath(), a.arc(t, n, 1.1 + e % 3 * .7, 0, Math.PI * 2), a.fill();
				}
				a.globalAlpha = 1;
			}
			let un = v - ut, dn = v + (V ? 34 : 20);
			if (un < P + 240) {
				T3(a, i.near, -20, un + 2), a.fillStyle = "#2f6b52", a.beginPath(), a.moveTo(-40, un - 6), a.quadraticCurveTo(C * .5, un - 14, C + 40, un - 2), a.lineTo(C + 40, dn), a.lineTo(-40, dn), a.fill(), T3(a, i.herbs, -20, un);
				let n = a.createLinearGradient(0, dn, 0, dn + 190);
				n.addColorStop(0, "#d9788f"), n.addColorStop(.35, "#7a4a92"), n.addColorStop(1, "#262a68"), a.fillStyle = n;
				let r = (t) => dn + we(t) + 3 + Math.sin(t / 23) * 3 + (e ? 0 : Math.sin(de / 700 + t / 41) * 2.2);
				a.beginPath();
				for (let e = -40; e <= C + 40; e += 10) a.lineTo(e, r(e));
				a.lineTo(C + 40, P + 600), a.lineTo(-40, P + 600), a.fill(), a.strokeStyle = "#ffe9dc", a.lineWidth = 3, a.beginPath();
				for (let e = -40; e <= C + 40; e += 10) a.lineTo(e, r(e));
				a.stroke(), a.strokeStyle = "#ffe9dc", a.lineWidth = 2;
				for (let t = 0; t < C / 15; t++) {
					let n = dn + 11 + d8(t + 611) * 150, r = d8(t + 640) * C + (e ? 0 : Math.sin(de / 1100 + t) * 7);
					n < dn + Math.max(we(r), we(r + 28)) + (V ? 52 : 26) || (a.globalAlpha = .25 + d8(t + 670) * .35, a.beginPath(), a.moveTo(r, n), a.lineTo(r + 10 + d8(t) * 18, n), a.stroke());
				}
				a.globalAlpha = 1;
				let s = lt;
				ae(a, s - 40 * ct, un - 40 * ct, 130 * ct, "255,190,90", .35), T3(a, t.behind, s, un, ct), T3(a, i.wood, s + 138 * ct, un), T3(a, t.leftWood, s, un, ct), T3(a, t.backTree, s, un, ct), T3(a, t.shack, s, un, ct), T3(a, t.lineTree, s, un, ct), S3(() => b6(a, dt.map(([e, t]) => [e, t + un]), ct)), T3(a, t.yard, s, un, ct), r8.forEach((t, n) => {
					let r = o[n];
					if (!r) return;
					let i = s + (i6.x + t.x) * ct, c = un + (i6.y + t.y + 3) * ct, l = e ? 0 : (1 + Math.sin(de / 1500 + n * 2)) * .9 * ct;
					a.save(), a.beginPath(), a.rect(i - 40 * ct, c - 80 * ct, 80 * ct, 80 * ct), a.clip(), T3(a, r, i, c + l, ct), a.restore(), a.strokeStyle = "#d9fbff", a.lineWidth = 1.6 * ct, a.beginPath(), a.ellipse(i, c, t.w * .46 * ct, 2.6 * ct, 0, 0, Math.PI), a.stroke();
				}), T3(a, i.tall, -20, un), T3(a, t.frontTree, s, un, ct), T3(a, i.shore, -20, dn);
				let c = (t, n, r, i, o) => {
					for (let c = 0; c < 4; c++) {
						let l = e ? c / 4 : (de / 2600 + c / 4) % 1;
						a.globalAlpha = o * (1 - l), a.fillStyle = "#f3e4ef", a.beginPath(), a.arc(s + (t + Math.sin(l * 5 + c) * 6 + l * 12) * ct, un + (n - l * r) * ct, (i + l * i * 2.2) * ct, 0, Math.PI * 2), a.fill();
					}
					a.globalAlpha = 1;
				};
				if (c(60, -194, 62, 5, .42), c(i6.pipe.x, i6.pipe.y - 14, 58, 5, .5), c(i6.x - 42, i6.y - 4, 30, 5, .3), c(i6.x + 40, i6.y - 2, 26, 5, .3), I || (a.globalAlpha = .26 * (1 - l8(L, 0, .25)), a.fillStyle = "#43306f", a.fillRect(-40, -40, C + 80, P + 80), a.globalAlpha = 1), T3(a, t.pad, Ce, v, g), I && (ue(a, I, lt, un, ct, yt - (yt - F.top - 70) / vt, de), !e && !I.rest)) {
					a.strokeStyle = "#fff", a.lineWidth = 2;
					for (let e = 0; e < 12; e++) {
						let t = u8(d8(e + 20) * C + de / 1e3 * I.wind * 260, C + 80) - 40;
						a.globalAlpha = Math.min(.65, Math.abs(I.wind) * .9), a.beginPath(), a.moveTo(t, yt - d8(e + 33) * xe * .62), a.lineTo(t + I.wind * 46, yt - d8(e + 33) * xe * .62), a.stroke();
					}
					a.globalAlpha = 1;
				}
			}
			if (I) {
				b = [], x = [], S = [], c = ye, a.restore();
				return;
			}
			if (R && !e && L > .12) {
				a.strokeStyle = "#fff", a.lineWidth = 2.5;
				for (let e = 0; e < (V ? 14 : 7); e++) {
					let t = d8(e + 300) * C;
					if (Math.abs(t - _.x) < 78 * g) continue;
					a.globalAlpha = Math.min(.3, _e * .45) * (.35 + e % 4 * .2);
					let n = 24 + _e * 150, r = u8(d8(e + 400) * P + ve * 1.9, P + n * 2) - n;
					a.beginPath(), a.moveTo(t, r), a.lineTo(t, r + n), a.stroke();
				}
				a.globalAlpha = 1;
			}
			let fn = R || ge && m < .92 || ot > .05;
			if (fn && !e) {
				let e = ot ? ot * 26 : 34;
				for (let t of E6) {
					let n = ge || _.y + (t.y + 24) * g > v - 60;
					!n && t.size !== 1 || Math.random() > he * e * (t.size === 1 ? 1.4 : 1) || k("smoke", {
						x: _.x + t.x * g,
						y: _.y + (t.y + (n ? 14 : 62)) * g,
						vx: n ? f8([-1, 1]) * p8(90, 330) : p8(-34, 34),
						vy: n ? p8(-24, 6) : p8(140, 300),
						life: n ? p8(.9, 1.8) : p8(.45, .9),
						size: (n ? p8(18, 34) : p8(9, 19)) * g,
						color: f8(ge ? [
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
			if (ge && !e && (te(a, C, F.top, en), ne(a, C, en)), j(a, he, be * .55), Et > .98) {
				let n = e ? 1 : c8((m - .95) / .3), r = n * (1 + Math.sin(n * Math.PI) * .25), i = Math.min(C / 2 - 44 * g, 138 * g);
				T3(a, t.trophy, C / 2 - i, en + 12 * g - 60 * g * r, .55 * g * r), T3(a, t.flag, C / 2 + 94 * g, en + 8 * g, .85 * g * r);
			}
			let pn = (t) => {
				if (!R || e) return;
				let n = F.record ?? 0, r = d4.filter((e) => !n || !f4(e.at, n)).map((e) => ({
					...e,
					gold: !1
				}));
				for (let { at: e, color: i, gold: o } of n ? [...r, {
					at: n,
					color: "255,205,60",
					gold: !0
				}] : r) {
					let n = (Math.log(e) - L) / l4(1e3);
					if (n > 1.6 || n < -.45) continue;
					let r = c8(-n / .45), s = _.y + 30 * g - (n > 0 ? n / 1.5 * (_.y + 40) : n * P * .9), c = Math.min(C * .46, 128 * g) * (1 + r * .7), l = c * (.2 + r * .08), u = (1 - r) * l8(1.6 - n, 0, .25);
					a.save(), a.globalCompositeOperation = "lighter";
					for (let [e, n] of [
						[22, .16],
						[11, .34],
						[4, 1]
					]) a.strokeStyle = `rgba(${i},${u * n})`, a.lineWidth = e * g, a.beginPath(), a.ellipse(_.x, s, c, l, 0, t ? 0 : Math.PI, t ? Math.PI : Math.PI * 2), a.stroke();
					a.restore(), o && t && n > .45 && (a.save(), a.globalAlpha = u * l8(n, .45, .6), a.font = `900 ${V ? 17 : 14}px -apple-system, sans-serif`, a.textAlign = "center", a.lineWidth = 4, a.strokeStyle = "#000", a.fillStyle = "#ffcd3c", a.strokeText("Your best", _.x, s + l + 20 * g), a.fillText("Your best", _.x, s + l + 20 * g), a.restore());
				}
			};
			if (pn(!1), fn && ae(a, _.x, _.y + 150 * g, (120 + _e * 60) * g, "255,140,60", .3 * (ot || 1)), a.save(), a.translate(_.x, _.y), a.scale(g, g), a.strokeStyle = "#000", z) {
				let r = e ? 1 : c8((p - .3) / .35), i = r < 1 ? r * (1 + Math.sin(r * Math.PI) * .3) : 1 + Math.sin(p * 5) * .015;
				a.rotate(e ? 0 : Math.sin(p * 2.7) * .15 * c8(p * 2));
				let o = -150 - 18 * r;
				if (r > 0) {
					a.lineWidth = 2, a.beginPath();
					for (let e of [
						-1,
						-.36,
						.36,
						1
					]) a.moveTo(e * 86 * i, o), a.lineTo(Math.sign(e) * 56, 4);
					a.stroke(), a.save(), a.translate(0, o), a.scale(i, r), T3(a, t.chute), a.restore();
				}
				T3(a, t.tub), ce(a), T3(a, n), le(a, an);
			} else {
				a.rotate(nt * .006 + (e ? 0 : ot * Math.sin(de / 28) * .012));
				let n = e ? 0 : f * .05;
				if (a.scale(1 - n, 1 + n), fn) {
					let e = ot ? 10 + ot * (26 + pe * 26) : ge ? 12 + 60 * tt : (46 + _e * 62 + f * 40) * (1 + pe * .45);
					for (let t of E6) se(a, t.x, t.y, t.size, e / (t.size === 1 ? 1 : .8), L, de);
				}
				T3(a, t.nozzle, 0, 90);
				for (let e of [-1, 1]) a.save(), a.scale(e, 1), T3(a, t.fin, 40, 30), T3(a, t.tank, 68, 54), a.restore();
				if (pe > 0) for (let t of [-1, 1]) {
					a.save(), a.beginPath(), a.roundRect(t * 68 - 13.5, 32, 27, 47, 11), a.clip(), a.fillStyle = pe === 1 ? "#ffe927" : "#ff7ac0", a.globalAlpha = .8;
					let n = 80 - 48 * pe - D * 3 + (e ? 0 : Math.sin(de / 170 + t) * 1.5);
					a.fillRect(t * 68 - 16, n, 32, 60), a.restore();
				}
				T3(a, t.tub), ce(a), T3(a, t.hull), oe(a, [-61, 1], [61, 1], 16, 9, de, 3.6), le(a, an);
			}
			a.restore(), pn(!0), cn(!0), a.strokeStyle = "#000", T = void 0;
			let mn = C / 2 - 74 * g, hn = Math.min(V ? 1.7 : 1.15, Math.max(.56, mn / 138));
			if (t4.forEach((t, n) => {
				let r = w.get(t.id), i = E.find((e) => e.id === t.id);
				if (!r) return;
				if (t.at === 50) {
					let t = ge ? e ? 1 : c8((m - .6) / .35) : 0;
					t && T3(a, r, C / 2 - Math.min(C / 2 - 66 * hn, 230 * g), en + 70 * g, hn * t);
					return;
				}
				if (i) {
					i.age += he;
					let e = i.age / .7;
					e < 1 && T3(a, r, i.x, i.y - e * 90, hn * (1 + Math.sin(e * Math.PI) * .35) * (1 - l8(e, .6, 1)));
					return;
				}
				let o = (L - Math.log(t.at)) / l4(r4);
				if (!R || o <= 0 || o >= 1 || !n4(F.round ?? 0, t.id)) return;
				let s = !V && xe < 300, c = n % 2 && !s ? 1 : -1, l = (1 - l8(o, 0, .16)) * (mn + 90), u = C / 2 + c * (V ? Math.min(C / 2 - 90 * hn, 250 * g) : C / 2 - 70 * hn) + c * l, d = _.y + (s ? 46 : V ? -40 : -62) * g - (1 - o) * 26 + l8(o, .84, 1) * P * .7 + (e ? 0 : Math.sin(de / 260) * 5);
				a.save(), a.translate(u, d), a.rotate(e ? 0 : Math.sin(de / 420) * .07);
				let f = F.aboard && !F.met?.[t.id];
				f && ae(a, 0, 0, 92 * hn, "255,233,120", .4), T3(a, r, 0, 0, hn), f && (a.scale(hn, hn), a.font = "900 15px -apple-system, sans-serif", a.textAlign = "center", a.textBaseline = "middle", a.beginPath(), a.roundRect(-46, 68, 92, 25, 10), a.fillStyle = "#ffe927", a.fill(), a.lineWidth = 2.6, a.stroke(), a.fillStyle = "#000", a.fillText(`Tap ${t.name}!`, 0, 81.5)), a.restore(), F.aboard && (T = {
					id: t.id,
					x: u,
					y: d,
					r: 82 * hn
				});
			}), x.length) {
				a.save();
				for (let e of x) {
					e.vy += 1150 * he, e.x += e.vx * he, e.y += e.vy * he + be * .8, e.turn += e.spin * he;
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
					a.globalAlpha = 1 - l8(e, .55, 1), a.beginPath();
					for (let e = 0; e < 26; e++) {
						let r = e / 26 * Math.PI * 2, i = t * n * (e % 2 ? .62 : .88 + d8(e) * .3);
						a.lineTo(Math.cos(r) * i, Math.sin(r) * i);
					}
					a.closePath(), a.fillStyle = r, a.fill(), n === 1 && (a.lineWidth = 4, a.strokeStyle = "#000", a.stroke());
				}
				a.restore();
			}
			S = S.filter((e) => (e.age += he) < (e.mine ? 3.4 : 2.7));
			for (let n of S) {
				let r = n.mine ? 1.35 : 1, i = Math.max(112 * g, (C / 2 - 40 * r) * (.8 + n.lane * .1)), o = C / 2 + n.side * Math.min(i, C / 2 - 34 * r, 300) * (1 - Math.exp(-n.age * 3.2)), s = _.y - 40 - n.lane * 74 * g + (n.age - .25) * (n.mine ? 44 : 62) - Math.exp(-n.age * 5) * 40, c = e ? 0 : Math.sin(n.age * 3.4 + n.lane) * .13;
				a.save(), a.translate(o, s), a.rotate(c), a.scale(r, r), a.globalAlpha = c8((n.mine ? 3.4 : 2.7) - n.age), a.strokeStyle = "#000", a.lineWidth = 2, a.beginPath();
				for (let e of [
					-28,
					-10,
					10,
					28
				]) a.moveTo(e, -22), a.lineTo(0, 2);
				a.stroke(), T3(a, t.small[(n.lane * 2 + +(n.side > 0)) % t.small.length], 0, -22), a.textAlign = "center", a.lineWidth = 4.5, a.fillStyle = "#fff", a.font = "900 13px -apple-system, sans-serif", a.strokeText(n.name, 0, 14), a.fillText(n.name, 0, 14), a.fillStyle = "#ffe927", a.font = "900 17px -apple-system, sans-serif", a.strokeText(n.won, 0, 32), a.fillText(n.won, 0, 32), a.restore();
			}
			a.restore(), ge && ee && !e && re(a, C, P), u > 0 && !e && (a.fillStyle = `rgba(255,250,230,${u * .75})`, a.fillRect(0, 0, C, P));
		}
	};
}
// new-games/nullo-crash/StatIcon.vue?vue&type=script&setup=true&lang.ts
var b8 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, x8 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, S8 = ["d"], C8 = /* @__PURE__ */ Ea({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (K(), q("svg", b8, [...r[0] ||= [
			J("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			J("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			J("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (K(), q("svg", x8, [J("path", { d: t[e.name] }, null, 8, S8)]));
	}
}), w8 = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, T8 = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", E8 = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", ex = "-mx-2 text-[11px] leading-tight whitespace-nowrap font-bold text-black/60", tx = /* @__PURE__ */ Ea({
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
		return (n, r) => (K(), q("div", w8, [
			J("div", { class: F([T8, "bg-yellowy"]) }, [ra((K(), q("span", {
				class: F(E8),
				style: se(t(e.coins.toLocaleString("en-CA")))
			}, [Y(C8, {
				name: "coin",
				class: "size-[0.83em]"
			}), X(B(e.coins.toLocaleString("en-CA")), 1)], 4)), [[W(nh), e.coins]]), J("span", { class: F(ex) }, "your coins")]),
			J("div", { class: F([T8, "bg-white"]) }, [ra((K(), q("span", {
				class: F(E8),
				style: se(t(e.best))
			}, [Y(C8, {
				name: "trophy",
				class: "size-[0.83em]"
			}), X(B(e.best || "–"), 1)], 4)), [[W(nh), e.best]]), J("span", { class: F(ex) }, "best jump")]),
			J("button", {
				type: "button",
				class: F([T8, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[0] ||= (e) => n.$emit("club")
			}, [J("span", {
				class: F(E8),
				style: se(t(`#${e.place}`))
			}, [Y(C8, {
				name: "crown",
				class: "size-[0.83em]"
			}), X(B(e.place ? `#${e.place}` : "–"), 1)], 4), J("span", { class: F(ex) }, B(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), nx = { class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black" }, rx = {
	class: "pointer-events-none absolute inset-0 overflow-hidden",
	"aria-hidden": "true"
}, ix = { class: "text-4xl leading-none" }, ax = { class: "rounded-full border-2 border-black bg-white px-1.5 text-xs font-black" }, ox = {
	key: 0,
	class: "flex flex-wrap items-stretch justify-center gap-2 [&>*]:pointer-events-auto"
}, sx = ["disabled"], cx = { class: "flex items-center gap-1 rounded-2xl border-[3px] border-black bg-white px-3 font-black shadow-cartoon" }, lx = ["max"], ux = {
	key: 1,
	class: "text-white [paint-order:stroke_fill] [-webkit-text-stroke:6px_#000] max-lg:[@media(max-height:760px)]:flex max-lg:[@media(max-height:760px)]:items-center max-lg:[@media(max-height:760px)]:justify-center max-lg:[@media(max-height:760px)]:gap-2"
}, dx = {
	key: 2,
	class: "mt-2 flex justify-center gap-1 max-lg:[@media(max-height:860px)]:hidden",
	"aria-label": "Last flights"
}, fx = ["aria-label"], px = {
	key: 3,
	class: "mt-4 lg:mt-8"
}, mx = { class: "inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black shadow-cartoon" }, hx = { class: "inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black max-lg:[@media(max-height:640px)]:text-base" }, gx = { class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:row-start-4 lg:px-4 flat:pb-2 flat:text-center" }, _x = ["aria-label", "onClick"], vx = ["aria-expanded"], yx = ["disabled"], bx = { class: "block pt-[0.12em] text-2xl leading-[1.15]" }, xx = { class: "-mt-[0.2em] flex items-center justify-center gap-2 pt-[0.32em] text-6xl leading-[1.1] tabular-nums" }, Sx = { class: "-mt-[0.2em] pt-[0.32em] font-tusker-7600 text-[2rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.7rem]" }, Cx = { class: "font-bold" }, wx = ["aria-valuenow"], Tx = {
	key: 0,
	class: "font-tusker-7600 text-2xl leading-none whitespace-nowrap uppercase"
}, Ex = {
	key: 1,
	class: "truncate font-bold"
}, e5 = { class: "font-tusker-7600 text-2xl leading-none font-normal uppercase tabular-nums" }, t5 = {
	key: 2,
	class: "font-tusker-7600 text-2xl leading-none uppercase"
}, n5 = {
	key: 3,
	class: "font-bold"
}, r5 = ["disabled"], i5 = { class: "flex items-center justify-center gap-2 pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] uppercase" }, a5 = { class: "text-xs font-bold" }, o5 = {
	key: 3,
	class: "font-bold"
}, s5 = "nullo-crash-air", c5 = 2300, l5 = 1700, u5 = /* @__PURE__ */ Ea({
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
		}, s = /* @__PURE__ */ U(), c = /* @__PURE__ */ U("loading"), l = /* @__PURE__ */ U(S2[0]), u = /* @__PURE__ */ U(1), d = /* @__PURE__ */ U(0), f = /* @__PURE__ */ U(0), p = /* @__PURE__ */ U(0), m = /* @__PURE__ */ U(!1), h = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(0), _ = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(!1), y = /* @__PURE__ */ U([]), b = /* @__PURE__ */ U(), x = /* @__PURE__ */ U(""), S = /* @__PURE__ */ U(), C = /* @__PURE__ */ U(), w = /* @__PURE__ */ U(), T = /* @__PURE__ */ U(), E = /* @__PURE__ */ U(), D = /* @__PURE__ */ U(0), ee = /* @__PURE__ */ U(!1), O = /* @__PURE__ */ U(0), k = window.matchMedia("(prefers-reduced-motion: reduce)").matches, A = vm(), j = y8(k), M = e_(), N = {
			pump: !!i.api.pump,
			land: !!i.api.land && !!i.api.crew,
			meet: !!i.api.meet && !!i.api.crew
		}, te = [...n, ...[
			"pump",
			"land",
			"meet"
		].filter((e) => N[e]).map((e) => r[e])], ne = /* @__PURE__ */ U(), re = /* @__PURE__ */ U(!1), ie = td(() => t4.filter((e) => ne.value?.met[e.id]).length), ae = td(() => ({
			best: A?.records[m3.title]?.best ?? 0,
			met: ie.value,
			secret: !!ne.value?.secret
		})), oe = [], ce;
		la(() => A?.data && ne.value ? [...function(e) {
			let t = _4.filter((t) => b4(t, e) >= t.need).map((e) => e.id);
			return t.length === _4.length ? [...t, v4.id] : t;
		}(ae.value), ...ae.value.secret ? [y4.id] : []] : void 0, (e) => {
			if (e) {
				for (let t of ce ? e.filter((e) => !ce.includes(e)) : []) oe.push(t === y4.id ? `Secret mission: ${y4.title}!` : `Milestone: ${[..._4, v4].find((e) => e.id === t).title}!`);
				ce = e;
			}
		});
		function le() {
			i.milestones && oe.length && !R.value && !b.value && c.value === "betting" && (nn(oe.length > 1 ? `${oe.length} milestones reached!` : oe[0], 2200), oe.length = 0, M.win(!0), a("feel", "success"));
		}
		let P = /* @__PURE__ */ U(0), ue = 0, de = !1, fe = 0, pe = 0, I = /* @__PURE__ */ U(""), me = /* @__PURE__ */ U(!1);
		function L() {
			me.value = !0, nn("Reload the page to test again", 2500), he();
		}
		function he() {
			if (!me.value || !s.value?.held) return;
			let e = performance.now();
			i.api.launch(void 0, !0).then((t) => er(t, e)).catch(() => {});
		}
		let R = /* @__PURE__ */ U(!1), z, ge = 0, _e, ve = {
			left: !1,
			right: !1
		}, ye = /* @__PURE__ */ new Set(), be = 0, xe = 0, V = 1e400, Se = 0, Ce = 0, we = 0, Te = 1, Ee = 0, et = 0, tt = 0, nt = 0, rt = !1, it = 1, at = 0, ot = 0, st = 0, ct = 0, lt = 0, ut = 0, H = -1e400, dt, ft = 0, pt = 0, mt = 0, ht = !1, gt = 0, _t = !1, vt = 2, yt = 16, bt = td(() => s.value?.players.find((e) => e.mine)), xt = td(() => s.value?.players.some((e) => !e.mine) ? [...s.value.players].sort((e, t) => Number(t.mine) - Number(e.mine)) : []), St = td(() => c.value === "flying" && !!bt.value && bt.value.cashedAt === void 0), Ct = td(() => c.value === "flying" || c.value === "crashed"), wt = td(() => s.value?.crashedAt === 50), Tt = td(() => A?.records[m3.title]?.text ?? ""), Et = td(() => (A?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), en = td(() => c.value === "crashed" ? wt.value ? "bg-gold" : "bg-reddy" : "bg-white"), tn = td(() => k ? 1 : 1 + Math.min(.2, Math.log(u.value) * .13) + p.value * .12);
		function nn(e, t = 1300) {
			b.value = {
				key: ++lt,
				text: e
			}, clearTimeout(ct), ct = window.setTimeout(() => b.value = void 0, t);
		}
		function rn(e, t) {
			y.value = [...y.value, {
				key: ++ut,
				emoji: e,
				name: t,
				left: 8 + Math.random() * 55
			}].slice(-12);
		}
		let an = { mounted(e, { value: t }) {
			let n = k ? 0 : -e.parentElement.clientHeight * .6, r = e.animate([
				{
					transform: `scale(${k ? 1 : .4})`,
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
		function on(e) {
			let t = performance.now();
			t - H < 500 || (H = t, v.value = !1, M.unlock(), M.tone(520, 900, .08, .06), a("feel", "light"), rn(e, "You"), i.api.cheer(e).catch(() => {}));
		}
		let sn = /* @__PURE__ */ U(), cn = /* @__PURE__ */ U(0), ln = /* @__PURE__ */ U(!1), un = 0, dn = 0, fn = [];
		function pn() {
			fn.splice(0).forEach(clearTimeout), sn.value = void 0;
		}
		function mn(e) {
			pn(), un = performance.now(), dn = 0, cn.value = 0, j.moon(e !== void 0), M.hush(), M.tone(1600, 90, E2, .12, "sawtooth"), M.tone(110, 26, .9, .36, "square", E2), M.tone(60, 24, 1.3, .36, "triangle", E2);
			let t = (e, t, n) => [
				1,
				1.26,
				1.5
			].forEach((r) => M.tone(e * r, e * r, n, .07, "sawtooth", E2 + t));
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
			for (let { at: e } of T2) {
				M.tone(500, 1500, .4, .02, "sine", e - .45), M.tone(130, 34, .45, .2, "square", e);
				for (let t = 0; t < 4; t++) M.tone(2600 - t * 300, 1400, .04, .03, "square", e + .12 + t * .07);
			}
			((e, t) => fn.push(window.setTimeout(t, k ? 0 : e)))(E2 * 1e3, () => {
				sn.value = { text: "On the Moon!" }, a("feel", "success");
			}), e !== void 0 && (fn.push(window.setTimeout(() => sn.value = {
				text: "50 times your bet!",
				won: e
			}, c5)), fn.push(window.setTimeout(() => a("feel", "success"), 4e3)));
		}
		function hn(e) {
			let t = sn.value?.won;
			if (t === void 0) return;
			let n = k ? 1 : Math.min(1, (e - un - c5) / l5);
			cn.value = Math.round(t * (1 - (1 - Math.max(0, n)) ** 2)), Math.floor(n * 16) > dn && (dn = Math.floor(n * 16), p.value = 1, dn < 16 ? M.tone(700 + dn * 70, 900 + dn * 90, .07, .08) : [
				1047,
				1319,
				1568,
				2093
			].forEach((e, t) => M.tone(e, e, .5, .1, "triangle", t * .05)));
		}
		function gn() {
			M.hush(), M.tone(150, 28, .9, .34, "sawtooth"), M.tone(75, 24, 1.1, .3, "square");
			for (let e = 0; e < 5; e++) M.tone(420 - e * 40, 160, .06, .07, "square", .12 + e * .09);
			M.tone(240, 620, .16, .1, "triangle", .36);
		}
		async function _n() {
			let e = performance.now();
			c.value === "betting" && N.pump && (M.unlock(), ue++, P.value = Math.min(1, P.value + 1 / i4.full), j.pump(), M.tone(170 + P.value * 420, 300 + P.value * 620, .07, .09, "square"), a("feel", "light"), e - fe > 400 && await vn());
		}
		async function vn() {
			if (!ue || de || !s.value) return;
			let e = Math.min(i4.once, ue);
			ue = 0, de = !0, fe = performance.now(), await i.api.pump?.(s.value.round, e).catch(() => {}), de = !1;
		}
		async function yn(e) {
			if (!s.value || ye.has(e)) return;
			ye.add(e), j.greet(e), M.win(), a("feel", "success");
			let t = t4.find((t) => t.id === e), n = ne.value?.met[e] ?? 0, { round: r, startAt: o } = s.value, c = o + m4(t.at) - performance.now() - be;
			c > -60 && await new Promise((e) => setTimeout(e, c + 60));
			try {
				ne.value = await i.api.meet(r, e), (ne.value.met[e] ?? 0) > n && nn(n ? `${t.name} again!` : `${t.name} joins your crew!`);
			} catch {}
		}
		function bn(e) {
			if (R.value) {
				_e = {
					id: e.pointerId,
					x: e.clientX
				}, S.value?.setPointerCapture(e.pointerId);
				return;
			}
			let { left: t, top: n } = S.value.getBoundingClientRect(), r = j.at(e.clientX - t, e.clientY - n);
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
			R.value && e.preventDefault();
		}
		function wn(e) {
			if (z) {
				if (z.t < 1) {
					if (y3(z, z.round, _e ? ge : Number(ve.right) - Number(ve.left), e), z.t < 1) return;
					let t = s4(z.x), n = t.points * c4(z.height);
					nn(n ? `${t.text} +${n}` : t.text), t.points === 10 ? (M.tone(900, 160, .35, .16, "sine"), M.win(!0)) : n ? M.win() : M.tone(260, 70, .4, .16, "sawtooth"), a("feel", n ? "success" : "error");
				}
				z.rest += e / 1e3, z.sent || (z.sent = !0, i.api.land(z.round, Math.round(z.x)).then((e) => ne.value = e).catch(() => {})), z.rest > 1.5 && (z = void 0, R.value = !1, _e = void 0, ge = 0);
			}
		}
		function Tn() {
			ee.value = !1, localStorage.removeItem(`nullos.games.seen.${s5}`), O.value++;
		}
		function En() {
			_.value = !0, clearTimeout(st), st = window.setTimeout(() => _.value = !1, 900);
		}
		function er(e, t) {
			let n = s.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			V *= 1.05, r - t <= V && (V = r - t, xe = e.serverNow - (t + r) / 2, !n || Math.abs(xe - be) > 1e3) && (be = xe), s.value = e, he(), P.value = ue || de ? Math.max(P.value, e.fuel ?? 0) : e.fuel ?? 0, P.value === 1 && pe !== e.round && e.crashedAt === void 0 && r + be < e.startAt && (pe = e.round, nn("Full tank!"), M.win());
			for (let { id: t, emoji: n, name: r, mine: i } of e.cheers) dt === void 0 || i || t <= dt || (rn(n, r), M.tone(420, 700, .06, .03));
			dt = Math.max(dt ?? 0, ...e.cheers.map((e) => e.id));
			let o = n?.round !== e.round;
			if (o) {
				n?.players.some((e) => e.mine) && i.api.crew?.().then((e) => ne.value = e).catch(() => {}), j.reset(), pn(), ye.clear(), ue = 0, P.value = e.fuel ?? 0, x.value = "";
				let t = u4(r + be - e.startAt);
				Ce = d4.filter((e) => e.at <= t).length, nt = 0, rt = !1, it = 1;
			}
			if (n && !o && e.players.forEach((e, t) => {
				e.mine || e.cashedAt === void 0 || n.players[t]?.cashedAt !== void 0 || (j.jump(e.name, `+${e.won}`), M.tone(700, 1e3, .1, .06));
			}), e.crashedAt !== void 0 && (o || n?.crashedAt === void 0) && (we = r, Te = o ? e.crashedAt : u.value, Se = Math.log(e.crashedAt), n && !document.hidden)) {
				if (e.crashedAt === 50 ? mn(bt.value?.cashedAt === 50 && !z ? bt.value.won : void 0) : (j.crash(), gn()), En(), b.value = void 0, bt.value?.cashedAt !== void 0 && e.crashedAt < 50) {
					let t = m4(e.crashedAt) - m4(bt.value.cashedAt);
					t < 1e3 && (nn(`${(Math.max(10, t) / 1e3).toFixed(2)}s to spare!`), j.win(), M.win()), a("feel", "light");
				} else bt.value && bt.value.cashedAt === void 0 && (M.tone(320, 35, .7, .16, "sawtooth", .25), a("feel", "error"));
			}
			bt.value?.cashedAt !== void 0 && et !== e.round && (et = e.round, Ee = r, En(), p.value = 1, N.land && n && bt.value.cashedAt < 50 && !document.hidden ? (z = {
				...v3(e.round),
				round: e.round,
				height: bt.value.cashedAt,
				rest: 0,
				sent: !1
			}, R.value = !0, nn("Steer into the spa!")) : bt.value.cashedAt < 50 && j.jump("You", `+${bt.value.won}`, !0), fn.length || (j.win(), M.win(bt.value.cashedAt >= 5)), a("feel", "success"), A?.refresh());
		}
		async function tr() {
			if (!(ht || document.hidden)) {
				ht = !0, gt = performance.now();
				try {
					let e = performance.now();
					er(await i.api.state(), e), _t && (x.value = ""), _t = !1;
				} catch (e) {
					_t = !0, x.value = e.message;
				} finally {
					ht = !1;
				}
			}
		}
		async function nr(e) {
			if (!m.value && s.value) {
				M.unlock(), m.value = !0, x.value = "", _t = !1, a("feel", "light");
				try {
					let t = performance.now();
					er(await e(s.value.round), t);
				} catch (e) {
					x.value = e.message;
				} finally {
					m.value = !1, A?.refresh(), h.value && or();
				}
			}
		}
		function rr() {
			if (!_.value) {
				if (!g.value && (x.value = A?.refuse(l.value) ?? "", x.value)) return a("feel", "error");
				if (M.unlock(), c.value === "betting") {
					let e = l.value;
					nr((t) => i.api.bet(t, e));
				} else g.value = g.value ? 0 : l.value, M.tone(330, g.value ? 620 : 220, .1), a("feel", "light");
			}
		}
		function ir(e) {
			l.value = e, g.value &&= e;
		}
		function ar() {
			St.value && !h.value && (h.value = !0, m.value || or());
		}
		function or() {
			if (h.value = !1, St.value) return nr((e) => i.api.cashOut(e).catch(() => i.api.cashOut(e)));
		}
		function sr(e, t) {
			let n = s.value;
			if (!n) return;
			be += Math.max(-t * .05, Math.min(t * .05, xe - be));
			let r = e + be - n.startAt;
			if (n.crashedAt !== void 0) c.value = "crashed", u.value = Te + (n.crashedAt - Te) * Math.min(1, Math.max(0, (e - we) / 220));
			else if (r < 0) {
				if (c.value = "betting", g.value && !bt.value && !m.value) {
					let e = g.value;
					g.value = 0, nr((t) => i.api.bet(t, e));
				}
				u.value = 1, Se = 0, d.value = Math.min(w2 / 1e3, Math.ceil(-r / 1e3)), r > -3e3 && M.crowd((1 + r / 3e3) * .07), d.value !== ot && (ot = d.value) <= 3 && (M.tone(440, 440, .12, .14), bt.value && a("feel", "light"));
			} else {
				if (c.value === "betting" && (ot = 0, j.liftoff(P.value), vn(), M.tone(120, 880, .5, .16), M.tone(60, 34, .9, .3, "sawtooth")), c.value !== "flying" && bt.value) {
					let e = A?.records[m3.title]?.best ?? 0;
					nt = e >= 1.5 && e < 50 && u4(r) < e ? e : 0;
				}
				c.value = "flying", Se = l4(r), u.value = u4(r), M.hum(110 * Math.exp(Se * .6), .05 + Math.min(.05, Se * .02)), M.crowd(.08 + Math.min(.05, Se * .02)), St.value && e > tt && (tt = e + Math.max(300, 950 - Se * 260), M.heartbeat(), a("feel", "light"));
				let t = d4[Ce];
				if (t && u.value >= t.at) {
					p.value = 1;
					let e = o[t.at];
					e && !(nt && f4(nt, t.at)) && nn(e), nt && f4(nt, t.at) || j.gate(t.color, t.at <= 10);
					let n = 392 * 1.122 ** Ce++;
					[
						1,
						1.26,
						1.5,
						2
					].forEach((e, t) => M.tone(n * e, n * e, .34, .07, "triangle", t * .045)), M.tone(200, 900, .3, .05, "sawtooth"), St.value && a("feel", t.at <= 10 ? "success" : "light");
				}
				St.value && nt && !rt && u.value > nt && (rt = !0, p.value = 1, nn("Past your best!"), j.gate("255,205,60", !0), [
					784,
					1047,
					1319,
					1568
				].forEach((e, t) => M.tone(e, e, .26, .1, "triangle", t * .06)), a("feel", "success")), St.value && Math.floor(u.value) > it && e - at > 130 && (it = Math.floor(u.value), at = e, M.tick(Math.min(14, it), .045));
			}
			bt.value?.won !== void 0 && (f.value = Math.round(bt.value.won * (1 - (1 - Math.min(1, Math.max(0, e - Ee) / 700)) ** 3)));
		}
		function cr(e) {
			pt = requestAnimationFrame(cr);
			let t = Math.min(100, Math.max(0, e - ft));
			ft = e, p.value = p.value < .01 ? 0 : p.value * Math.exp(-t / 130), sr(e, t), hn(e), wn(t), le();
			let n = S.value, r = n?.getContext("2d");
			if (!n || !r) return;
			t > 0 && t < 100 && (yt += (t - yt) * .05), yt > 24 && vt > 1.4 && (vt = Math.max(1.4, vt - .3), yt = 16);
			let i = Math.min(vt, window.devicePixelRatio || 1), a = Math.round(n.clientWidth * i), o = Math.round(n.clientHeight * i);
			(n.width !== a || n.height !== o) && (n.width = a, n.height = o), r.setTransform(i, 0, 0, i, 0, 0);
			let l = c.value === "crashed" ? wt.value ? "top" : "crashed" : c.value === "flying" ? "flying" : "ground", u = x2();
			ln.value = u;
			let d = !u && n.clientHeight <= 640, f = u ? 24 : (w.value?.offsetHeight ?? 0) - (T.value?.offsetHeight ?? 0) + 6;
			D.value = u || Ct.value ? f : (w.value?.offsetHeight ?? 0) + 2;
			let m = f + (u ? 130 : d ? 72 : 116), h = u ? 0 : (C.value?.offsetHeight ?? 0) - (E.value?.offsetTop ?? 0), g = s.value ? (s.value.startAt - e - be) / 1e3 : 9;
			j.draw(r, n.clientWidth, n.clientHeight, {
				phase: l,
				climb: Se,
				time: e,
				wait: g,
				top: m,
				bottom: h,
				fuel: P.value,
				aboard: St.value && N.meet,
				met: ne.value?.met,
				record: St.value ? nt : 0,
				round: s.value?.round,
				landing: z && {
					t: z.t,
					rest: z.rest,
					x: z.x,
					v: z.v,
					wind: _3(z.round, z.t),
					bonus: c4(z.height),
					others: (s.value?.landings ?? []).filter((e) => !e.mine)
				}
			});
		}
		function lr() {
			ue && performance.now() - fe > 400 && vn(), performance.now() - gt >= (c.value === "flying" ? 240 : c.value === "crashed" ? 400 : 1e3) && tr();
		}
		function ur() {
			document.hidden ? (M.hush(), g.value = 0) : tr();
		}
		let dr;
		return ho(() => {
			if (dr = y2("#1f2560"), i.brand) {
				let e = new Image();
				e.onload = () => j.dress(e), e.src = i.brand;
			}
			i.spa?.forEach((e, t) => {
				let n = new Image();
				n.onload = () => j.join(t, n), n.src = e;
			});
			for (let [e, t] of Object.entries(N.meet ? i.crew ?? {} : {})) {
				let n = new Image();
				n.onload = () => j.meet(e, n), n.src = t;
			}
			i.api.crew?.().then((e) => ne.value ??= e).catch(() => {}), window.addEventListener("keydown", Cn), window.addEventListener("keyup", Cn), tr(), pt = requestAnimationFrame(cr), mt = window.setInterval(lr, 60), document.addEventListener("visibilitychange", ur);
		}), vo(() => {
			pn(), dr?.(), cancelAnimationFrame(pt), clearInterval(mt), clearTimeout(st), clearTimeout(ct), document.removeEventListener("visibilitychange", ur), window.removeEventListener("keydown", Cn), window.removeEventListener("keyup", Cn), M.close();
		}), (t, n) => (K(), q("div", {
			ref_key: "root",
			ref: C,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#1f2560] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			J("div", {
				ref_key: "bar",
				ref: w,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(K(), Tl(Tg, {
				key: O.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: W(M),
				game: {
					...W(m3),
					id: s5
				},
				"how-to": te,
				quiet: Ct.value
			}, {
				default: na(() => [rs(t.$slots, "header", {}, () => [n[7] ||= J("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Nullo Crash", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), J("div", {
				ref_key: "boxes",
				ref: T,
				class: F(["transition-opacity duration-300", Ct.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [W(A)?.data ? (K(), Tl(tx, {
				key: 0,
				coins: W(A).coins,
				best: Tt.value,
				place: Et.value,
				of: W(A).data.week.length,
				onClub: n[0] ||= (e) => ee.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of"
			])) : Z("", !0)], 2)], 512),
			ee.value && W(A) ? (K(), Tl(eg, {
				key: 0,
				club: W(A),
				onClose: n[1] ||= (e) => ee.value = !1,
				onHowTo: Tn
			}, null, 8, ["club"])) : Z("", !0),
			re.value && ne.value ? (K(), Tl(p3, {
				key: 1,
				crew: ne.value,
				photos: i.crew ?? {},
				album: N.meet,
				landings: N.land,
				progress: e.milestones ? ae.value : void 0,
				onClose: n[2] ||= (e) => re.value = !1
			}, null, 8, [
				"crew",
				"photos",
				"album",
				"landings",
				"progress"
			])) : Z("", !0),
			Y(ig, { keys: N.land ? "Space to bet and to bail out, arrows to steer" : "Space to bet and to bail out" }, null, 8, ["keys"]),
			J("div", nx, [
				J("canvas", {
					ref_key: "canvas",
					ref: S,
					class: "absolute inset-0 block h-full w-full touch-none",
					role: "img",
					onPointerdown: bn,
					onPointermove: xn,
					onPointerup: Sn,
					onPointercancel: Sn,
					"aria-label": "Brand in a homemade rocket, with his headlamp on"
				}, null, 544),
				J("div", rx, [(K(!0), q(G, null, ns(y.value, (e) => ra((K(), q("span", {
					key: e.key,
					class: "absolute bottom-[36%] flex flex-col items-center lg:bottom-10",
					style: se({ left: `${e.left}%` })
				}, [J("span", ix, B(e.emoji), 1), J("span", ax, B(e.name), 1)], 4)), [[an, e.key]])), 128))]),
				J("div", {
					class: "pointer-events-none absolute inset-x-0 text-center",
					style: se({ top: `${D.value}px` })
				}, [
					c.value === "betting" ? (K(), q(G, { key: 0 }, [s.value?.held && !me.value ? (K(), q("div", ox, [
						J("button", {
							type: "button",
							class: "rounded-2xl border-[3px] border-black bg-yellowy px-4 pt-[0.12em] font-tusker-7600 text-2xl leading-[1.5] uppercase shadow-cartoon active:translate-y-0.5",
							disabled: m.value,
							onClick: n[3] ||= (e) => nr(() => i.api.launch(I.value || void 0))
						}, "Launch", 8, sx),
						J("label", cx, [
							n[8] ||= X(" to ", -1),
							ra(J("input", {
								"onUpdate:modelValue": n[4] ||= (e) => I.value = e,
								type: "number",
								inputmode: "decimal",
								min: "1",
								max: W(50),
								step: "any",
								placeholder: "random",
								class: "w-18 [appearance:textfield] bg-transparent text-center outline-none select-text",
								"aria-label": "Testing: how high it goes. Empty is random"
							}, null, 8, lx), [[
								nm,
								I.value,
								void 0,
								{ number: !0 }
							]]),
							n[9] ||= X(" x ", -1)
						]),
						n[10] ||= J("span", { class: "basis-full" }, null, -1),
						J("button", {
							type: "button",
							class: "rounded-full border-[3px] border-black bg-white px-3 py-0.5 text-sm font-black active:translate-y-0.5",
							onClick: L
						}, "See the real game")
					])) : (K(), q("div", ux, [n[11] ||= J("p", { class: "pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase" }, "Takeoff in", -1), ra((K(), q("p", { class: F(["-mt-[0.2em] pt-[0.3em] font-tusker-7600 text-7xl leading-none lg:text-8xl max-lg:[@media(max-height:760px)]:text-4xl", d.value <= 3 && "text-yellowy"]) }, [X(B(d.value), 1)], 2)), [[W(nh), d.value]])])), s.value?.history.length ? (K(), q("ol", dx, [(K(!0), q(G, null, ns(s.value.history.slice(0, 5), (e, t) => (K(), q("li", {
						key: t,
						class: F(["rounded-full border-2 border-black px-1.5 text-xs font-black", e >= 10 ? "bg-pinky" : e >= 2 ? "bg-greeny" : "bg-white"])
					}, B(e.toFixed(2)) + "x ", 3))), 128))])) : Z("", !0)], 64)) : c.value === "loading" ? Z("", !0) : ra((K(), q("span", {
						key: 1,
						"data-multiplier": "",
						class: F(["inline-block min-w-40 origin-top rounded-2xl border-[3px] border-black px-4 pt-[0.12em] font-tusker-7600 text-5xl leading-[1.15] tabular-nums shadow-cartoon transition-colors duration-300 will-change-transform lg:text-7xl", en.value]),
						style: se({ transform: `scale(${tn.value})` })
					}, B(u.value.toFixed(2)) + "x", 7)), [[sf, !sn.value || R.value || ln.value]]),
					sn.value && !R.value ? (K(), q("p", {
						key: sn.value.text,
						class: "font-tusker-7600 leading-[1.1] whitespace-nowrap text-yellowy uppercase [-webkit-text-stroke:9px_#000] [paint-order:stroke_fill] lg:mt-10",
						role: "status"
					}, [ra((K(), q("span", { class: F(["block pt-[0.25em]", sn.value.won === void 0 ? "text-[clamp(2rem,11vw,3rem)] lg:text-7xl" : "text-xl text-white lg:text-4xl"]) }, [X(B(sn.value.text), 1)], 2)), [[W(nh), sn.value.text]]), sn.value.won === void 0 ? Z("", !0) : (K(), q("span", {
						key: 0,
						class: "-mt-[0.1em] block pt-[0.25em] text-6xl tabular-nums lg:text-8xl",
						"aria-label": `You won ${sn.value.won}`,
						style: se({ transform: `scale(${1 + p.value * .09})` })
					}, "+" + B(cn.value.toLocaleString("en-CA")), 13, fx))])) : c.value === "crashed" && !b.value && !(wt.value && fn.length) ? (K(), q("p", px, [ra((K(), q("span", mx, [X(B(wt.value ? "Brand landed on the Moon!" : "Kaboom! Brand is fine."), 1)])), [[W(nh), s.value?.round]])])) : Z("", !0),
					b.value ? (K(), q("p", {
						key: b.value.key,
						class: "mt-6 max-lg:[@media(max-height:640px)]:mt-4 lg:mt-10",
						"aria-live": "polite"
					}, [ra((K(), q("span", hx, [X(B(b.value.text), 1)])), [[W(nh), b.value.key]])])) : Z("", !0)
				], 4)
			]),
			J("ul", {
				ref_key: "riders",
				ref: E,
				class: "relative z-10 flex h-13 shrink-0 items-center gap-1.5 overflow-x-auto px-2 pb-1 max-lg:mt-auto lg:col-start-2 lg:row-start-2 lg:pb-2 flat:hidden",
				"aria-label": "Who's in"
			}, [(K(!0), q(G, null, ns(xt.value, (e, t) => ra((K(), q("li", {
				key: t,
				class: F(["shrink-0 rounded-xl border-[3px] border-black px-2 text-center text-xs leading-tight font-bold transition-colors", e.cashedAt === void 0 ? c.value === "crashed" ? "bg-reddy" : e.mine ? "bg-yellowy" : "bg-white" : "bg-greeny"])
			}, [
				X(B(e.mine ? "You" : e.name), 1),
				n[12] ||= J("br", null, null, -1),
				X(" " + B(e.cashedAt === void 0 ? c.value === "crashed" ? `-${e.bet}` : e.bet : `${e.cashedAt.toFixed(2)}x +${e.won}`), 1)
			], 2)), [[W(nh), e.cashedAt]])), 128))], 512),
			J("div", gx, [
				Y(ah, { text: x.value }, null, 8, ["text"]),
				c.value === "loading" ? Z("", !0) : (K(), q("div", {
					key: 0,
					class: F(["absolute right-3 bottom-full mb-14 flex flex-col gap-1.5 transition-opacity duration-300 lg:static lg:mb-2 lg:flex-row lg:justify-center flat:inline-flex flat:mr-2 flat:align-top", [R.value && "max-lg:pointer-events-none max-lg:opacity-0", x.value && "flat:hidden!"]]),
					role: "group",
					"aria-label": "React to the flight"
				}, [(K(!0), q(G, null, ns(W(C2), (e) => (K(), q("button", {
					key: e,
					type: "button",
					class: F(["size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90", !v.value && "max-lg:hidden"]),
					"aria-label": `React ${e}`,
					onClick: (t) => on(e)
				}, B(e), 11, _x))), 128)), J("button", {
					type: "button",
					class: "size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90 lg:hidden",
					"aria-expanded": v.value,
					"aria-label": "React",
					onClick: n[5] ||= (e) => v.value = !v.value
				}, B(v.value ? "×" : "🙂"), 9, vx)], 2)),
				ne.value && (N.meet || N.land) ? (K(), q("button", {
					key: 1,
					type: "button",
					class: F(["absolute bottom-full left-3 mb-14 flex h-11 items-center gap-1.5 rounded-full border-[3px] border-black bg-white px-3 font-black text-black transition-opacity duration-300 active:scale-95 lg:static lg:mx-auto lg:mb-2 flat:inline-flex", [(Ct.value || R.value) && "max-lg:pointer-events-none max-lg:opacity-0", x.value && "flat:hidden!"]]),
					"aria-label": "Your crew, and the best landings",
					onClick: n[6] ||= (e) => re.value = !0
				}, [Y(C8, {
					name: "crew",
					class: "size-5"
				}), X(B(N.meet ? `${ie.value}/${W(t4).length}` : "Landings"), 1)], 2)) : Z("", !0),
				J("div", { class: F(["mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:p-2.5 lg:h-52 flat:h-41", St.value ? "max-lg:border-transparent" : "max-lg:border-black max-lg:bg-white max-lg:shadow-cartoon"]) }, [St.value ? (K(), q("button", {
					key: 0,
					type: "button",
					class: F(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5", u.value >= 10 ? "bg-pinky" : u.value >= 5 ? "bg-orangey" : u.value >= 2 ? "bg-yellowy" : "bg-greeny"]),
					disabled: h.value,
					"data-key": "Space",
					onPointerdown: am(ar, ["prevent"]),
					onClick: ar
				}, [J("span", bx, B(m.value || h.value ? "Jumping…" : "Bail out"), 1), ra((K(), q("span", xx, [Y(C8, {
					name: "coin",
					class: "size-11"
				}), X(B(Math.floor(bt.value.bet * u.value + 1e-9)), 1)])), [[W(nh), Math.floor(u.value)]])], 42, yx)) : bt.value && c.value === "betting" ? (K(), q(G, { key: 1 }, [
					ra((K(), q("p", Sx, [X("You're in for " + B(bt.value.bet) + "!", 1)])), [[W(nh), bt.value.bet]]),
					J("p", Cx, B(R.value ? "Slide on the picture to steer!" : N.pump ? P.value < 1 ? "Tap the rocket to pump it up!" : "Full tank! Hold on tight." : "Hold on tight, and bail out in time."), 1),
					N.pump ? (K(), q("div", {
						key: 0,
						class: F([R.value && "opacity-30", "mx-auto h-5 w-full max-w-60 overflow-hidden rounded-full border-[3px] border-black bg-white"]),
						role: "progressbar",
						"aria-label": "Tank",
						"aria-valuenow": Math.round(P.value * 100)
					}, [J("div", {
						class: F(["h-full origin-left transition-transform duration-150", P.value < 1 ? "bg-pinky" : "bg-yellowy"]),
						style: se({ transform: `scaleX(${P.value})` })
					}, null, 6)], 10, wx)) : Z("", !0)
				], 64)) : c.value === "loading" ? x.value ? Z("", !0) : (K(), q("p", o5, "Loading…")) : (K(), q(G, { key: 2 }, [
					bt.value?.cashedAt === W(50) ? (K(), q("p", Tx, "You reached the Moon!")) : bt.value?.cashedAt === void 0 ? bt.value ? (K(), q("p", t5, "You lost " + B(bt.value.bet), 1)) : (K(), q("p", n5, B(c.value === "betting" ? "Get in before takeoff!" : "Get in on the next flight!"), 1)) : (K(), q("p", Ex, [J("b", e5, "+" + B(f.value), 1), X(" at " + B(bt.value.cashedAt.toFixed(2)) + "x. " + B(c.value === "crashed" ? wt.value ? "All the way up!" : `It went to ${s.value?.crashedAt?.toFixed(2)}x.` : "How far will it go?"), 1)])),
					Y(Tm, {
						"model-value": l.value,
						bets: W(S2),
						disabled: m.value || _.value,
						"onUpdate:modelValue": ir
					}, null, 8, [
						"model-value",
						"bets",
						"disabled"
					]),
					J("button", {
						type: "button",
						class: F(["h-18 w-full shrink-0 rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", g.value ? "bg-yellowy" : "bg-greeny"]),
						disabled: m.value || _.value,
						"data-key": "Space",
						onClick: rr
					}, [J("span", i5, [Y(C8, {
						name: "rocket",
						class: "size-6"
					}), X(B(g.value ? `In for ${g.value}` : `Bet ${l.value}`), 1)]), J("span", a5, B(g.value ? "Next flight. Tap to cancel" : c.value === "betting" ? "On this flight" : "On the next flight"), 1)], 10, r5)
				], 64))], 2)
			])
		], 512));
	}
}), d5 = [
	10,
	20,
	50,
	100
], f5 = [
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
], p5 = (e) => e.filter(Boolean).length;
// new-games/bongaroo/backdrop.ts
function m5(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var h5 = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), g5 = () => h5.matches, _5 = (e, t, n, r, i) => ({
	id: `roo-${e}-${t}`,
	tier: n,
	title: r,
	detail: i,
	of: e,
	need: t
}), v5 = [
	_5("drops", 100, "uncommon", "Hop Along", "Drop 100 kangaroos"),
	_5("best", 6, "uncommon", "Big Hop", "Land in a 6x cup"),
	_5("row", 4, "rare", "On the Bounce", "Make a profit 4 drops in a row"),
	_5("sixes", 6, "rare", "Six Pack", "Hit 6x or better 6 times"),
	_5("drops", 1e3, "rare", "Bongaroo Race", "Drop 1000 kangaroos"),
	_5("best", 30, "epic", "Golden Kangaroo", "Land in a 30x cup"),
	_5("row", 6, "epic", "Unstoppaboo", "Make a profit 6 drops in a row"),
	_5("cups", f5.length, "lore", "Bottoms Up", `Land in all ${f5.length} cups`),
	_5("thirties", 5, "gooner", "King of the Pouch", "Hit 30x 5 times")
], y5 = {
	id: "roo-card",
	tier: "crown",
	title: "Jesse Card",
	detail: "Reach every Bongaroo milestone",
	card: "jesse-roo"
}, b5 = {
	id: "secret-roo",
	title: "Dizzy Kangaroo",
	detail: "One went left, right, left, right, all the way down"
}, x5 = (e, t) => Math.min(e.need, Math.floor(t[e.of]));
function S5(e) {
	let t = v5.filter((t) => x5(t, e) >= t.need).map((e) => e.id);
	return t.length === v5.length ? [...t, y5.id] : t;
}
// new-games/bongaroo/roo.ts
var C5 = 4;
function w5(e, t) {
	let n = document.createElement("canvas");
	n.width = n.height = e * 2 * C5;
	let r = n.getContext("2d");
	return r.scale(C5, C5), r.translate(e, e), r.lineJoin = r.lineCap = "round", r.strokeStyle = "#000", t(r), {
		el: n,
		half: e
	};
}
var T5 = (e, t, n = 1) => e.drawImage(t.el, -t.half * n, -t.half * n, t.half * 2 * n, t.half * 2 * n);
function E5(e, t, n, r, i, a = i, o = 0, s = 0) {
	e.beginPath(), e.ellipse(n, r, i, a, o, 0, Math.PI * 2), e.fillStyle = t, e.fill(), s && (e.lineWidth = s, e.stroke());
}
function e7(e, t, n, r = 0) {
	let i = new Path2D(t);
	e.fillStyle = n, e.fill(i), r && (e.lineWidth = r, e.stroke(i));
}
var t7 = (e) => w5(20, (t) => {
	for (let e of [-1, 1]) E5(t, "#c8793a", e * 5.4, -11, 3.1, 6.6, e * .28, 1.8), E5(t, "#ffc9a0", e * 5.4, -10.6, 1.3, 4, e * .28);
	E5(t, "#e0954f", 0, 0, 10, 9.4, 0, 2), e7(t, "M-9 4.500 Q0 9.500 9 4.500 L6 9 L0 14.500 L-6 9 Z", e, 1.8), E5(t, "#ffe0bd", 0, 3.2, 5.6, 4.3), E5(t, "#2a1206", 0, .9, 2.3, 1.6);
	for (let e of [-1, 1]) E5(t, "#000", e * 4.5, -2.4, 1.7, 2.2), E5(t, "#fff", e * 4.5 + .5, -3.1, .7);
});
function n7(e, t, n, r) {
	e.save(), e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.rotate(-.1 + r * .1);
	let i = (t, n) => {
		e.save(), e.translate(t, -26), e.rotate(r * .75), e7(e, "M-13 -8 Q6 -16 12 -2 Q12 8 2 14 L0 19 L24 21 Q30 25 24 28 L-6 28 Q-12 26 -9 19 L-6 12 Q-16 6 -13 -8 Z", n, 3), e.restore();
	};
	i(6, n), E5(e, n, 30, -93, 4, 11, .35, 3), e7(e, "M-70 -12 Q-44 -8 -24 -34 Q-12 -56 14 -62 Q20 -68 21 -78 Q24 -90 36 -88 Q42 -86 53 -78 Q58 -73 51 -69 Q42 -66 37 -66 Q37 -46 24 -30 Q8 -12 -12 -18 Q-36 2 -68 -4 Q-76 -8 -70 -12 Z", t, 3), e7(e, "M33 -52 Q33 -38 20 -28 Q10 -20 4 -22 Q18 -36 21 -52 Z", "#fff0c2"), E5(e, t, 24, -94, 4.4, 12, -.1, 3), E5(e, "#ffc9a0", 24.5, -93, 1.7, 7.5, -.1);
	for (let [n, r] of [[36, -44], [30, -38]]) E5(e, t, n, r, 9, 4.6, -.35, 2.6);
	E5(e, "#000", 38, -79, 2.3, 3), E5(e, "#fff", 38.8, -80.2, .9), E5(e, "#2a1206", 53, -75, 2.8, 2.4), i(-8, t), e.restore();
}
var r7 = (e, t) => w5(8, (n) => {
	n.beginPath();
	for (let e = 0; e <= 42; e++) {
		let t = e / 42 * Math.PI * 2, r = e % 3 == 0 ? 6.9 : 6;
		n.lineTo(Math.cos(t) * r, Math.sin(t) * r);
	}
	n.closePath(), n.fillStyle = e, n.fill(), n.lineWidth = 1.5, n.stroke(), E5(n, t, 0, 0, 3.7), E5(n, "#ffffffcc", -1.6, -2, 1.2, .8, -.6);
});
function i7(e, t, n) {
	let r = e.createLinearGradient(-34, 0, 40, 0);
	for (let [e, t] of [
		[0, "#a85a24"],
		[.35, "#e79a55"],
		[.6, "#d98540"],
		[1, "#8f4a1c"]
	]) r.addColorStop(e, t);
	e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000";
	let i = 1 - t * .12;
	for (let [t, n] of [[35, .2], [47, .55]]) E5(e, r, t, -88, 4.6, 12, n, 3), E5(e, "#ffc9a0", t, -87, 1.9, 7.5, n);
	e7(e, "M18 -58 Q22 -78 38 -80 Q56 -80 63 -68 Q66 -60 56 -58 Q46 -55 40 -44 Z", r, 3), E5(e, "#2a1206", 62.5, -67, 3.2, 2.6), n ? (e.lineWidth = 2.4, e.beginPath(), e.arc(47, -70, 3.4, .2, Math.PI - .2), e.stroke()) : (E5(e, "#000", 47, -70, 2.8, 3.6), E5(e, "#fff", 48, -71.5, 1.1)), e.save(), e.scale(i, 1 + t * .05), e7(e, "M-10 0 C-9 -14 -14 -18 -24 -28 C-42 -46 -34 -78 -4 -80 C26 -82 44 -62 38 -42 C33 -24 14 -20 11 0 Z", r, 3.5), e.strokeStyle = "#ffffff99", e.lineWidth = 5, e.beginPath(), e.moveTo(-23, -52), e.quadraticCurveTo(-22, -66, -9, -71), e.stroke(), e.strokeStyle = "#000", E5(e, "#d98540", 20, -44, 9, 5, .5, 2.6), E5(e, "#c8793a", -22, -24, 9, 5.5, -.7, 2.6), E5(e, "#3a1a08", 0, 0, 10.5, 3.6, 0, 2.6), e.restore();
}
function a7(e) {
	e.save(), e.rotate(2.3), e.strokeStyle = "#000", e.lineJoin = "round";
	let t = e.createLinearGradient(-13, 0, 13, 0);
	for (let [e, n] of [
		[0, "#9aa4b5"],
		[.35, "#ffffff"],
		[1, "#8a93a5"]
	]) t.addColorStop(e, n);
	e7(e, "M-9 0 H9 L13 6 V42 L10 47 H-10 L-13 42 V6 Z", t, 3), e7(e, "M-13 13 H13 V35 H-13 Z", "#ffe927", 2.5), e.font = "11px tusker-7600, Impact, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = "#000", e.rotate(Math.PI), e.fillText("ROO", 0, -24), e.restore();
}
// new-games/bongaroo/scene.ts
var o7 = [
	"#ffe927",
	"#ff9cdd",
	"#8fe8ff",
	"#7dffb0",
	"#ff6161"
], s7 = [
	"#ff3d6e",
	"#ff7a3d",
	"#ffc233",
	"#5fd0b4",
	"#70acfe",
	"#b79bff"
], c7 = (e) => s7[Math.min(e, 10 - e)], l7 = [
	"#ff6161",
	"#ffe927",
	"#5fd0b4",
	"#70acfe",
	"#ff9cdd"
], u7 = 2160, d7 = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), f7 = (e) => Math.abs(Math.sin(e * 91.7 + 3.1) * 24634.6345 % 1);
function p7(e, t, { top: n, bottom: r }) {
	let i = d7((t - n - r) * .13, 38, 58), a = t - r - i - 10, o = d7((a - n) / 390, .62, 1.4), s = {
		x: e / 2,
		y: n + 128 * o
	}, c = s.y + 27 * o, l = (a - c - 4) / 10, u = Math.min(e / 11.3, Math.max(34, l * 1.35), 66), d = d7(Math.min(u * .4, l * .62), 8, 19);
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
function m7(e, t, n, r, i, a) {
	if (a <= 0) return;
	let o = e.createRadialGradient(t, n, 0, t, n, r);
	o.addColorStop(0, `rgba(${i},${a})`), o.addColorStop(1, `rgba(${i},0)`), e.save(), e.globalCompositeOperation = "lighter", e.fillStyle = o, e.fillRect(t - r, n - r, r * 2, r * 2), e.restore();
}
function h7(e, t, n, r, i) {
	let a = e.createLinearGradient(0, 0, 0, i);
	for (let [e, t] of [
		[0, "#2a1250"],
		[.35, "#7a2a7e"],
		[.68, "#f0665f"],
		[1, "#ffb655"]
	]) a.addColorStop(e, t);
	e.fillStyle = a, e.fillRect(0, 0, t, n), m7(e, t / 2, r - 30, Math.max(260, t * .45), "255,220,130", .7), e.fillStyle = "#fff";
	for (let n = 0; n < 40; n++) e.globalAlpha = .2 + f7(n + 60) * .5, e.fillRect(f7(n) * t, f7(n + 30) * r * .45, 1.8, 1.8);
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
		let t = n * 15 + f7(n) * 9, i = 46 + f7(n + 12) * 50;
		e.fillStyle = n % 2 ? "#3a1a4e" : "#451f55";
		for (let n = 0; n < 3; n++) {
			let a = r + 8 - i + n * i * .24;
			e.beginPath(), e.moveTo(t, a), e.lineTo(t + 7 + n * 4, a + i * .42), e.lineTo(t - 7 - n * 4, a + i * .42), e.fill();
		}
	}
	let o = e.createLinearGradient(0, r, 0, n);
	o.addColorStop(0, "#4f8a4a"), o.addColorStop(.3, "#2c5a3c"), o.addColorStop(1, "#163226"), e.fillStyle = o, e.fillRect(0, r, t, n - r);
}
function g7(e, t, n, r, i, a, o) {
	e.strokeStyle = "#000", e.lineJoin = "round", e.lineWidth = 2.5, e.fillStyle = o > .65 ? "#fff" : c7(t), e.beginPath(), e.moveTo(n - i, r + 3), e.lineTo(n + i, r + 3), e.lineTo(n + i * .76, r + a), e.lineTo(n - i * .76, r + a), e.closePath(), e.fill(), e.stroke(), e.fillStyle = "rgba(0,0,0,.16)";
	for (let t of [.72, .84]) e.fillRect(n - i * (1 - .24 * t) + 1.5, r + a * t, i * 2 * (1 - .24 * t) - 3, 1.6);
	e.beginPath();
	for (let [t, a] of [
		[-.62, .3],
		[0, .36],
		[.62, .3]
	]) e.moveTo(n + t * i + a * i, r + 2), e.arc(n + t * i, r + 2, a * i * (1 + o * .5), 0, Math.PI * 2);
	e.lineWidth = 3, e.stroke(), e.fillStyle = "#fff6dc", e.fill(), e.fillStyle = "#000", e.textAlign = "center", e.textBaseline = "middle";
	let s = String(f5[t]);
	e.font = `${Math.min(40, (i * 2 + 3) * (s.length > 2 ? .37 : .52))}px tusker-7600, Impact, sans-serif`, e.fillText(s, n, r + a * .54);
}
function _7(e) {
	let t = new Map(o7.map((e) => [e, t7(e)])), n = [
		r7("#ffc233", "#fff0a8"),
		r7("#d5dbe8", "#ffffff"),
		r7("#ff6161", "#ffc2c2")
	], r = /* @__PURE__ */ new Map(), i = f5.map(() => 9), a = [], o = 0, s = 0, c = 0, l = 9, u = 0, d = 0, f, p = "", m, h;
	function g(e, t, n, r) {
		let { gap: i, slotTop: a, mouth: o, cup: s, k: c, radius: l } = p7(t, n, r), u = a - i * 1.4;
		if (h7(e, t, n, u, a), h) {
			let n = d7(t * .3, 150, 330);
			e.drawImage(h, t > 700 ? t * .03 : -n * .3, u - n * .62, n, n * .7);
		}
		let [d, f] = [t > 700 ? t * .86 : t - 27, t > 700 ? 190 : 96], p = t > 700 ? 78 : 40;
		e.lineWidth = 6, e.strokeStyle = "#2a1230";
		for (let t of [-1, 1]) e.beginPath(), e.moveTo(d + t * p, u + 14), e.lineTo(d + t * p, u - f), e.stroke();
		let m = p / 5;
		for (let t = 0; t < 3; t++) for (let n = 0; n < 10; n++) e.fillStyle = (t + n) % 2 ? "#fff4e0" : "#2a1230", e.fillRect(d - p + n * m, u - f + t * m, m + .3, m + .3);
		let g = (e) => i * (1.05 + 5 * d7((e - o.y) / (a - o.y))), [_, v] = [o.y - 6 * c, a + s * .55], y = (n) => {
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
				let a = f7(n * 9 + i) * t;
				e.beginPath(), e.moveTo(a, r + b * (.3 + f7(i + n) * .4)), e.lineTo(a + 26 + f7(i) * 30, r + b * (.3 + f7(i + n) * .4)), e.stroke();
			}
		}
		m7(e, t / 2, o.y + 40, i * 5, "255,190,120", .22), e.restore(), e.fillStyle = "rgba(15,3,18,.5)";
		let { peg: x } = p7(t, n, r);
		for (let t = 0; t < 10; t++) for (let n = 0; n <= t; n++) {
			let r = x(t, n);
			E5(e, e.fillStyle, r.x + 1.5, r.y + 3, l * .5);
		}
	}
	function _(t, n, r, i, o) {
		if (!e) for (let e = 0; e < r && a.length < 260; e++) a.push({
			x: t + (f7(e) - .5) * 16,
			y: n,
			vx: (f7(e + 300) - .5) * i * .75,
			vy: -i * (.35 + f7(e + 600) * .75),
			r: 1.6 + f7(e + 900) * 3.6,
			age: 0,
			life: .5 + f7(e + 1200) * .7,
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
			let a = f5[e];
			i[e] = 0, r && (u = Math.max(u, a >= 6 ? 1 : .45)), a >= 6 && (o = 1), a >= 30 && (l = 0), _(t, n + 6, a >= 30 ? 120 : a >= 6 ? 60 : a > 1 ? 18 : 7, a >= 6 ? 520 : a > 1 ? 260 : 150, c7(e));
		},
		release() {
			s = 1, c = 1;
		},
		draw(h, _, v, y, b, x, S) {
			let C = d7((b - d) / 1e3, 0, .05);
			d = b;
			let w = e ? 0 : b, T = (e) => Math.sin(w / u7 * e * Math.PI * 2), { gap: E, cup: D, slotTop: ee, radius: O, k, mouth: A, peg: j } = p7(_, v, S);
			o = Math.max(0, o - C / 1.8), s = Math.max(0, s - C * 5), c = Math.max(0, c - C * 1.6), u = Math.max(0, u - C / 1.1), l += C;
			let M = [
				_,
				v,
				y,
				Math.round(S.top),
				Math.round(S.bottom)
			].join();
			if (!f || p !== M) {
				p = M, f = document.createElement("canvas"), f.width = Math.round(_ * y), f.height = Math.round(v * y);
				let e = f.getContext("2d");
				e.scale(y, y), g(e, _, v, S);
			}
			if (h.drawImage(f, 0, 0, _, v), o > 0) {
				h.save(), h.globalCompositeOperation = "lighter", h.translate(_ / 2, A.y), h.rotate(w / 1500), h.fillStyle = `rgba(255,205,90,${o * .2})`, h.beginPath();
				for (let e = 0; e < 12; e++) {
					let t = e / 12 * Math.PI * 2;
					h.moveTo(0, 0), h.arc(0, 0, v, t, t + .24);
				}
				h.fill(), h.restore();
			}
			if (m) {
				let t = _ / 2 - E * 1.6, n = Math.min(230 * k, (t + 26) * 1.12, ee - S.top), r = n * m.width / m.height, i = e ? 0 : Math.abs(Math.sin((1 - u) * Math.PI * 3)) * u * 22 * k, a = _ > 700 ? _ / 2 - E * 2.6 - r : Math.min(-6, t - r), o = S.top + (_ > 700 ? 30 : 14) * k;
				h.save(), h.beginPath(), h.moveTo(0, 0), h.lineTo(_ / 2 - E * 1.05 - 5, 0), h.lineTo(_ / 2 - E * 1.05 - 5, A.y - 6 * k), h.lineTo(_ / 2 - E * 6.05 - 5, ee), h.lineTo(0, ee), h.clip(), h.save(), h.translate(a + r / 2, o + n), h.rotate(e ? 0 : T(1) * .016 + u * .05 * T(6)), h.drawImage(m, -r / 2, -n - i, r, n), h.restore();
				let s = e ? 0 : Math.max(0, T(1) * 6 - 5) + u, [c, l] = [a + r * .77, o + n * .31 - i];
				m7(h, c, l, 24 * k, "255,255,240", Math.min(.9, s)), h.restore();
			}
			for (let e = 0; e < 13; e++) {
				let t = e / 12, n = o > 0 ? Math.floor(w / 90 + e) % 2 == 0 : (Math.floor(w / 240) + e) % 3 == 0;
				for (let r of [-1, 1]) {
					let i = _ / 2 + r * E * (1.05 + 5 * t), a = A.y - 2 + (ee - A.y) * t, o = l7[e % l7.length];
					n && m7(h, i, a, 15, "255,226,150", .75), h.globalAlpha = n ? 1 : .6, E5(h, o, i, a, 3.6), h.globalAlpha = 1, h.lineWidth = 1.5, h.strokeStyle = "#000", h.stroke();
				}
			}
			for (let t = 0; t < 10; t++) for (let i = 0; i <= t; i++) {
				let { x: a, y: o } = j(t, i), s = r.get(t * 20 + i), c = s ? s.age += C : 9, l = Math.max(0, 1 - c / .4);
				l > 0 && s && (h.globalAlpha = l, h.strokeStyle = s.color, h.lineWidth = 2.5, h.beginPath(), h.arc(a, o, O * .6 + (e ? 4 : (1 - l) * 20), 0, Math.PI * 2), h.stroke(), h.globalAlpha = 1), h.save(), h.translate(a, o + (e ? 0 : Math.sin(l * Math.PI) * 3)), h.rotate(t * 1.3 + i * .7 + (e ? 0 : l * 1.4)), T5(h, n[(t + i) % 3], O / 12.5 * (1 + l * .35)), h.restore();
			}
			h.lineCap = "round";
			for (let e of x) {
				let t = e.partner;
				if (!t || !x.includes(t)) continue;
				let n = Math.hypot(e.x - t.x, e.y - t.y);
				if (!(n > E * 5.5)) for (let [r, i] of [["#000", 5.5], ["#fff4e0", 2.6]]) h.strokeStyle = r, h.lineWidth = i, h.beginPath(), h.moveTo(e.x, e.y + O * .6), h.quadraticCurveTo((e.x + t.x) / 2, (e.y + t.y) / 2 + Math.max(4, E * 1.3 - n * .2), t.x, t.y + O * .6), h.stroke();
			}
			for (let n of x) h.save(), h.translate(n.x, n.y), e || (h.rotate(n.side * (.3 - n.squash * .5)), h.scale(1 + n.squash * .24, 1 - n.squash * .24)), T5(h, t.get(n.color) ?? [...t.values()][0], O / 10), h.restore();
			h.textAlign = "center", h.textBaseline = "middle", f5.forEach((t, n) => {
				let r = i[n] += C, a = Math.max(0, 1 - r / .8), o = _ / 2 + (n - 5) * E, s = E / 2 - 1.5, c = ee + (e ? 0 : Math.sin(d7(r / .35) * Math.PI) * 9);
				t >= 30 && m7(h, o, c + D / 2, E * 1.15, "255,70,120", e ? .5 : .5 + T(2) * .25), a > 0 && m7(h, o, c, E * 1.5, "255,240,190", a * .8), g7(h, n, o, c, s, D, a);
			}), a = a.filter((e) => (e.age += C) < e.life);
			for (let e of a) e.vy += 900 * C, e.x += e.vx * C, e.y += e.vy * C, h.globalAlpha = 1 - (e.age / e.life) ** 2, E5(h, e.color, e.x, e.y, e.r);
			h.globalAlpha = 1, h.save(), h.translate(A.x, A.y), h.scale(k, k);
			let N = e ? 0 : c;
			if (N > 0 && (h.strokeStyle = "#ffb52e", h.lineWidth = 5 * Math.min(1, N * 2), h.beginPath(), h.moveTo(-13, -98), h.quadraticCurveTo(-6, -96, -4, -74), h.stroke()), h.rotate(e ? 0 : T(1) * .025 + s * T(11) * .05), i7(h, e ? 0 : s, !e && (w + 3e3) % 4320 < 130), h.restore(), h.save(), h.translate(A.x - 13 * k, A.y - 98 * k), h.scale(k * .72, k * .72), h.rotate(-.25 + N * .3 + (e ? 0 : T(1) * .05)), a7(h), h.restore(), l < 2.2 && !e) {
				let e = l / 2.2, [t, n] = [_ * (-.25 + e * 1.5), ee - Math.sin(e * Math.PI) * (ee - S.top) * .5], r = d7(_ / 210, 1.7, 3.4);
				m7(h, t, n - 40 * r, 120 * r, "255,214,90", .7), h.save();
				for (let t = 24; t > 0; t--) {
					let n = e - t * .009;
					n < 0 || (h.globalAlpha = (1 - t / 24) * .8, E5(h, l7[t % 5], _ * (-.25 + n * 1.5) - 26 * r, ee - Math.sin(n * Math.PI) * (ee - S.top) * .5 - (14 + f7(t) * 40) * r, 3 + f7(t + 9) * 5));
				}
				h.globalAlpha = 1, h.translate(t, n), h.scale(r, r), h.rotate((e - .5) * .6), n7(h, "#ffc23a", "#d98a1c", Math.sin(e * Math.PI)), h.restore();
			}
		}
	};
}
// new-games/bongaroo/StatIcon.vue?vue&type=script&setup=true&lang.ts
var v7 = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, y7 = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, b7 = ["d"], x7 = /* @__PURE__ */ Ea({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (K(), q("svg", v7, [...r[0] ||= [
			J("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			J("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			J("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (K(), q("svg", y7, [J("path", { d: t[e.name] }, null, 8, b7)]));
	}
}), S7 = {
	role: "dialog",
	"aria-label": "Milestones",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:rounded-3xl lg:border-b-[3px]"
}, C7 = { class: "flex items-center justify-between" }, w7 = { class: "pt-[0.12em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-xl" }, T7 = { class: "mt-3 space-y-2" }, E7 = { class: "flex items-center gap-2" }, e9 = { class: "min-w-0 flex-1 leading-tight" }, t9 = { class: "font-black" }, n9 = { class: "block text-xs font-bold text-black/70" }, r9 = { class: "shrink-0 text-sm font-black tabular-nums" }, i9 = {
	key: 0,
	class: "mt-1.5 grid grid-cols-11 gap-0.5 text-center text-[10px] font-black",
	"aria-label": "Cups"
}, a9 = {
	key: 1,
	class: "mt-1.5 block h-2 overflow-hidden rounded-full bg-black/10",
	"aria-hidden": "true"
}, o9 = ["src"], s9 = { class: "min-w-0 leading-tight" }, c9 = { class: "font-black" }, l9 = { class: "block text-xs font-bold text-black/70" }, u9 = { class: "mt-2 rounded-2xl border-[3px] border-dashed border-black/40 px-3 py-2 text-sm leading-tight font-bold text-black/70" }, d9 = { class: "font-black text-black" }, f9 = /* @__PURE__ */ Ea({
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
		}, r = S5(t.progress), i = v5.filter((e) => r.includes(e.id)).length, a = r.includes(y5.id), o = (e) => e === "best" ? "x" : "";
		return (t, s) => (K(), q("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: s[1] ||= am((e) => t.$emit("close"), ["self"])
		}, [J("div", S7, [
			J("div", C7, [J("h2", w7, "Milestones " + B(W(i)) + "/" + B(W(v5).length), 1), J("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: s[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			s[3] ||= J("p", { class: "mt-1 text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
			J("ul", T7, [(K(!0), q(G, null, ns(W(v5), (t) => (K(), q("li", {
				key: t.id,
				class: F(["rounded-2xl border-[3px] border-black px-3 py-2", W(r).includes(t.id) ? n[t.tier] : "bg-white"])
			}, [J("div", E7, [J("span", e9, [J("b", t9, B(t.title), 1), J("span", n9, B(t.detail), 1)]), J("b", r9, B(W(r).includes(t.id) ? "Done" : `${W(x5)(t, e.progress)}/${t.need}${o(t.of)}`), 1)]), t.of === "cups" ? (K(), q("ul", i9, [(K(!0), q(G, null, ns(W(f5), (t, n) => (K(), q("li", {
				key: n,
				class: F(["rounded-md border-2 py-0.5", e.progress.slots.includes(n) ? "border-black" : "border-transparent bg-black/10 text-black/60"]),
				style: se(e.progress.slots.includes(n) ? { background: W(c7)(n) } : void 0)
			}, B(t), 7))), 128))])) : W(r).includes(t.id) ? Z("", !0) : (K(), q("span", a9, [J("span", {
				class: F(["block h-full origin-left rounded-full", n[t.tier]]),
				style: se({ transform: `scaleX(${W(x5)(t, e.progress) / t.need})` })
			}, null, 6)]))], 2))), 128))]),
			J("div", { class: F(["mt-2 flex items-center gap-3 rounded-2xl border-[3px] border-black p-2.5", W(a) ? "bg-yellowy" : "bg-black/5"]) }, [e.card ? (K(), q("img", {
				key: 0,
				src: e.card,
				alt: "",
				class: F(["h-20 w-14 shrink-0 rounded-lg border-2 border-black bg-[#ffb45e] object-cover object-top", !W(a) && "brightness-0"])
			}, null, 10, o9)) : (K(), Tl(x7, {
				key: 1,
				name: "crown",
				class: "size-10"
			})), J("span", s9, [J("b", c9, B(W(y5).title), 1), J("span", l9, B(W(y5).detail) + ", and this commemorative card is yours", 1)])], 2),
			J("p", u9, [
				J("b", d9, "Secret mission: " + B(e.progress.secret ? W(b5).title : "???"), 1),
				s[2] ||= J("br", null, null, -1),
				X(B(e.progress.secret ? W(b5).detail : "Find it by yourself"), 1)
			])
		])]));
	}
}), p9 = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, m9 = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", h9 = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", g9 = "-mx-2 text-[11px] flat:text-[9.5px] leading-tight whitespace-nowrap font-bold text-black/60", _9 = /* @__PURE__ */ Ea({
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
		return (n, r) => (K(), q("div", p9, [
			J("div", { class: F([m9, "bg-yellowy"]) }, [ra((K(), q("span", {
				class: F(h9),
				style: se(t(e.coins.toLocaleString("en-CA")))
			}, [Y(x7, {
				name: "coin",
				class: "size-[0.83em]"
			}), X(B(e.coins.toLocaleString("en-CA")), 1)], 4)), [[W(nh), e.coins]]), J("span", { class: F(g9) }, "your coins")]),
			(K(), Tl(Eo(e.goals ? "button" : "div"), {
				type: e.goals && "button",
				class: F([[m9, e.goals && "active:translate-y-0.5"], "bg-white"]),
				"aria-label": e.goals && `Milestones: ${e.goals}. Best drop: ${e.best || "none yet"}`,
				onClick: r[0] ||= (t) => e.goals && n.$emit("goals")
			}, {
				default: na(() => [ra((K(), q("span", {
					class: F(h9),
					style: se(t(e.best))
				}, [Y(x7, {
					name: "trophy",
					class: "size-[0.83em]"
				}), X(B(e.best || "–"), 1)], 4)), [[W(nh), e.best]]), J("span", { class: F(g9) }, B(e.goals ? `best · ${e.goals} goals` : "best drop"), 1)]),
				_: 1
			}, 8, [
				"type",
				"class",
				"aria-label"
			])),
			J("button", {
				type: "button",
				class: F([m9, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[1] ||= (e) => n.$emit("club")
			}, [J("span", {
				class: F(h9),
				style: se(t(`#${e.place}`))
			}, [Y(x7, {
				name: "crown",
				class: "size-[0.83em]"
			}), X(B(e.place ? `#${e.place}` : "–"), 1)], 4), J("span", { class: F(g9) }, B(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), v9 = { class: "flex w-full max-w-xs items-center gap-3 rounded-2xl border-[3px] border-black bg-yellowy p-3 text-black shadow-cartoon" }, y9 = { class: "flex size-13 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white" }, b9 = { class: "min-w-0 leading-tight" }, x9 = { class: "block text-xs font-black uppercase" }, S9 = { class: "block pt-[0.15em] font-tusker-7600 text-2xl leading-[1.1] uppercase" }, C9 = { class: "block text-xs font-bold" }, w9 = { class: "mx-auto flex w-full max-w-sm flex-col gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-2.5 max-lg:shadow-cartoon lg:gap-3 lg:py-4" }, T9 = { class: "flex h-18 gap-2" }, E9 = ["aria-pressed"], eS = { class: "block text-2xl tabular-nums" }, tS = ["disabled"], nS = 12, rS = 25, iS = 450, aS = 700, oS = /* @__PURE__ */ Ea({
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
		], i = e, a = t, o = /* @__PURE__ */ U(d5[0]), s = /* @__PURE__ */ U(0), c = /* @__PURE__ */ U(0), l = /* @__PURE__ */ U(0), u = /* @__PURE__ */ U(), d = /* @__PURE__ */ U([]), f = /* @__PURE__ */ U(""), p = /* @__PURE__ */ U(), m = /* @__PURE__ */ U(), h = /* @__PURE__ */ U(), g = /* @__PURE__ */ U(0), _ = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(), y = /* @__PURE__ */ U(!1), b = /* @__PURE__ */ U(), x = /* @__PURE__ */ U(0), S = /* @__PURE__ */ U(), C = /* @__PURE__ */ U(), w = /* @__PURE__ */ U(), T = vm(), E = td(() => T?.records[n.title]?.text ?? ""), D = td(() => v.value && v5.filter((e) => x5(e, v.value) >= e.need).length), ee = td(() => (T?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), O = _7(Em()), k = e_(), A = [], j = [], M = 0, N = 0, te = 0, ne = 0, re = 0, ie = 0, ae = 0, oe, ce = 0, le, P = [], ue = 0, de = !1;
		async function fe() {
			de = !1;
			let e = (e) => [...S5(e), ...e.secret ? [b5.id] : []];
			try {
				let t = await i.api.progress?.();
				if (!t) return;
				if (A.length) {
					de = !0;
					return;
				}
				if (v.value) {
					let n = e(v.value);
					P.push(...e(t).filter((e) => !n.includes(e) && !P.includes(e)));
				}
				v.value = t;
			} catch {}
		}
		function pe() {
			if (!P.length || b.value || u.value || y.value || _.value) return;
			let e = [...v5, y5].filter((e) => P.includes(e.id)), t = ++ie;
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
				title: b5.title,
				text: b5.detail
			}, P = e.length ? P.filter((e) => e === b5.id) : [], w.value?.burst(.5, .42, 220), k.win(!0), [
				523,
				659,
				784,
				1047
			].forEach((e, t) => k.tone(e, e, .2, .09, "triangle", t * .09)), a("feel", "success"), clearTimeout(ue), ue = window.setTimeout(() => b.value = void 0, e.length > 1 ? 3600 : 2600);
		}
		let I = 2, me = 16;
		function L() {
			_.value = !1, localStorage.removeItem(`nullos.games.seen.${n.id}`), x.value++;
		}
		function he(e, t = 1500) {
			u.value = {
				key: ++ie,
				text: e
			}, clearTimeout(re), re = window.setTimeout(() => u.value = void 0, t);
		}
		function R() {
			c.value = c.value ? 0 : rS, ae = 0;
		}
		function z() {
			document.hidden && (c.value = 0);
		}
		async function ge() {
			if (A.length >= nS) return;
			if (k.unlock(), f.value = T?.refuse(o.value) ?? "", f.value) return c.value = 0, a("feel", "error");
			let e = {
				bet: o.value,
				ticket: T?.play(n.title, o.value),
				color: o7[ne++ % o7.length],
				hop: 0,
				t: 0,
				x: 0,
				y: 0,
				squash: 0,
				side: 0
			}, t = performance.now();
			oe && t - oe.at < aS ? (e.partner = oe.ball, oe.ball.partner = e, oe = void 0) : oe = {
				ball: e,
				at: t
			}, A.push(e), l.value -= e.bet, s.value = A.length, k.tone(190, 260, .07, .12), k.tone(230, 330, .07, .12, "sine", .08), k.tone(300, 620, .12, .1, "triangle", .16), a("feel", "light");
			let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`, u = () => i.api.drop(r, e.bet);
			try {
				e.drop = await u().catch(() => new Promise((e) => setTimeout(e, 400)).then(u));
			} catch (t) {
				f.value = t.message, c.value = 0, l.value += e.bet, e.ticket?.cancel(), e.partner && (e.partner.partner = void 0), oe?.ball === e && (oe = void 0), A = A.filter((t) => t !== e), s.value = A.length;
			}
		}
		function _e(e, t, n) {
			let r = p5(e.drop.path), i = f5[r], o = e.drop.won, s = o - e.bet;
			l.value += o, e.ticket?.win(o), e.ticket?.done(), e.net = s, O.hitSlot(r, t, n, s > 0), ce = s > 0 ? ce + 1 : 0;
			let u = s > 0 && (e.partner?.net ?? 0) > 0;
			d.value = [{
				key: ++M,
				slot: r
			}, ...d.value].slice(0, 6), j.push({
				x: t,
				y: n - 26,
				age: 0,
				won: o,
				up: s > 0
			});
			let [f, p] = [t / S.value.clientWidth, n / S.value.clientHeight];
			if (i >= 6) {
				if (he(i >= 30 ? "Bongaroo! 30x" : `${i}x!`, i >= 30 ? 2400 : 1500), w.value?.burst(f, p, i >= 30 ? 260 : 110), i >= 30 && w.value?.burst(.5, .3, 160), eh(S.value, i >= 30 ? 16 : 9), k.win(i >= 30), i >= 30) for (let e = 0; e < 7; e++) k.tone(260 * 1.19 ** e, 520 * 1.19 ** e, .16, .12, "triangle", .25 + e * .13);
				a("feel", "success");
			} else if (s > 0) {
				w.value?.burst(f, p, u ? 60 : 18);
				let e = 660 * 1.122 ** Math.min(6, ce - 1);
				k.tone(e, e * 1.5, .18, .14), u ? he("Team win!", 1100) : ce >= 3 && !c.value && he(`${ce} in a row!`, 1e3), a("feel", "success");
			} else k.tone(190, 120, .15, .12);
		}
		function ve(e) {
			N = requestAnimationFrame(ve);
			let t = Math.min(50, Math.max(0, e - te));
			te = e, c.value && e >= ae && A.length < nS && (ae = e + iS, c.value--, ge());
			let n = C.value, r = n?.getContext("2d");
			if (!n || !r) return;
			let i = n.clientWidth, a = n.clientHeight;
			t > 0 && t < 50 && (me += (t - me) * .05), me > 24 && I > 1.4 && (I = Math.max(1.4, I - .3), me = 16);
			let o = Math.min(I, window.devicePixelRatio || 1), l = g5(), u = {
				top: l ? 16 : m.value?.offsetHeight ?? 0,
				bottom: l ? 14 : (p.value?.offsetHeight ?? 0) - (h.value?.offsetTop ?? 0)
			};
			g.value = u.top, (n.width !== Math.round(i * o) || n.height !== Math.round(a * o)) && (n.width = Math.round(i * o), n.height = Math.round(a * o)), r.setTransform(o, 0, 0, o, 0, 0);
			let { mouth: d, spot: f } = p7(i, a, u), _ = [];
			for (let n of A) {
				let r = n.drop?.path;
				if (n.squash = Math.max(0, n.squash - t / 110), !r) {
					n.x = d.x, n.y = d.y + Math.sin(e / 90) * 2;
					continue;
				}
				let i = (e) => r.slice(0, e).filter(Boolean).length;
				n.hop === 0 && n.t === 0 && O.release();
				let a = i(Math.max(0, n.hop - 1)), o = Math.max(a, n.hop - 1 - a), s = n.hop >= 9 && o >= n.hop - 2 && !Em();
				for (n.t += t / (s ? 330 : 150); n.t >= 1 && n.hop <= 10;) --n.t, n.hop < 10 && (n.side = r[n.hop] ? 1 : -1, O.hitPeg(n.hop, i(n.hop), n.color), n.squash = 1, k.tick(n.hop, .045)), n.hop++;
				if (n.hop > 10) {
					let e = f(10, p5(r));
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
				A = A.filter((e) => !_.some(([t]) => t === e)), s.value = A.length;
				for (let [e, t, n] of _) _e(e, t, n);
				de = !0;
			}
			!A.length && !c.value && (de && fe(), pe()), O.draw(r, i, a, o, e, A, u), j = j.filter((e) => (e.age += t / 900) < 1), r.textAlign = "center", r.strokeStyle = "#000", r.lineJoin = "round", r.font = "26px tusker-7600, Impact, sans-serif", r.lineWidth = 6;
			for (let e of j) {
				let t = `+${e.won}`, n = Math.max(28, Math.min(i - 28, e.x));
				r.globalAlpha = Math.min(1, (1 - e.age) * 2), r.strokeText(t, n, e.y - e.age * 46), r.fillStyle = e.up ? "#5fd0b4" : "#d5dce4", r.fillText(t, n, e.y - e.age * 46);
			}
			r.globalAlpha = 1;
		}
		return ho(() => {
			le = m5("#2a1250"), fe();
			for (let [e, t] of [[i.jesse, O.meet], [i.shack, O.build]]) {
				if (!e) continue;
				let n = new Image();
				n.onload = () => t(n), n.src = e;
			}
			N = requestAnimationFrame(ve), document.addEventListener("visibilitychange", z);
		}), vo(() => {
			le?.(), cancelAnimationFrame(N), clearTimeout(re), clearTimeout(ue), document.removeEventListener("visibilitychange", z);
			for (let e of A) e.ticket?.leave();
			k.close();
		}), (t, i) => (K(), q("div", {
			ref_key: "root",
			ref: p,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#2a1250] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			J("div", {
				ref_key: "bar",
				ref: m,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(K(), Tl(Tg, {
				key: x.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: W(k),
				game: n,
				"how-to": r
			}, {
				default: na(() => [rs(t.$slots, "header", {}, () => [i[5] ||= J("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Bongaroo", -1)])]),
				_: 3
			}, 8, ["sound"])), W(T)?.data ? (K(), Tl(_9, {
				key: 0,
				coins: W(T).coins,
				best: E.value,
				place: ee.value,
				of: W(T).data.week.length,
				goals: v.value && `${D.value}/${W(v5).length}`,
				onClub: i[0] ||= (e) => _.value = !0,
				onGoals: i[1] ||= (e) => y.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of",
				"goals"
			])) : Z("", !0)], 512),
			_.value && W(T) ? (K(), Tl(eg, {
				key: 0,
				club: W(T),
				onClose: i[2] ||= (e) => _.value = !1,
				onHowTo: L
			}, null, 8, ["club"])) : Z("", !0),
			y.value && v.value ? (K(), Tl(f9, {
				key: 1,
				progress: v.value,
				card: e.card,
				onClose: i[3] ||= (e) => y.value = !1
			}, null, 8, ["progress", "card"])) : Z("", !0),
			Y(ig, { keys: "Space to drop a kangaroo" }),
			J("div", {
				ref_key: "box",
				ref: S,
				class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black"
			}, [
				J("canvas", {
					ref_key: "canvas",
					ref: C,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "A board full of bottle caps, with Jesse next to it. Little kangaroos hop down into the cups"
				}, null, 512),
				J("div", {
					class: "pointer-events-none absolute right-2 flex w-16 flex-col items-end gap-1",
					style: se({ top: `${g.value + 6}px` })
				}, [J("p", {
					class: F(["max-w-full rounded-full border-[3px] border-black px-2.5 font-black whitespace-nowrap tabular-nums", [l.value > 0 ? "bg-greeny" : l.value < 0 ? "bg-reddy" : "invisible", String(l.value).length > 4 ? "text-xs" : "text-base"]]),
					"aria-label": "Up or down so far"
				}, B(l.value > 0 ? `+${l.value}` : l.value), 3), Y(hp, {
					tag: "ol",
					class: "flex w-10 flex-col gap-1",
					"enter-from-class": "-translate-y-3 scale-50 opacity-0",
					"enter-active-class": "transition duration-200",
					"move-class": "transition duration-200",
					"aria-label": "Last drops"
				}, {
					default: na(() => [(K(!0), q(G, null, ns(d.value.slice(0, 4), (e) => (K(), q("li", {
						key: e.key,
						class: "rounded-lg border-2 border-black text-center text-xs font-black text-black",
						style: se({ background: W(c7)(e.slot) })
					}, B(W(f5)[e.slot]) + "x", 5))), 128))]),
					_: 1
				})], 4),
				u.value ? (K(), q("p", {
					key: u.value.key,
					class: "pointer-events-none absolute inset-x-2 top-[42%] z-30 text-center",
					"aria-live": "polite"
				}, [ra((K(), q("span", { class: F(["inline-block pt-[0.2em] font-tusker-7600 leading-[1.05] text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]", u.value.text.length > 9 ? "text-[min(3rem,13vw)] sm:text-7xl" : u.value.text.length > 5 ? "text-6xl" : "text-[7rem]"]) }, [X(B(u.value.text), 1)], 2)), [[W(nh), u.value.key]])])) : Z("", !0),
				b.value ? (K(), q("div", {
					key: b.value.key,
					class: "pointer-events-none absolute inset-x-3 top-[36%] z-30 flex justify-center",
					role: "status"
				}, [ra((K(), q("div", v9, [J("span", y9, [Y(x7, {
					name: "trophy",
					class: "size-7"
				})]), J("span", b9, [
					J("b", x9, B(b.value.over), 1),
					J("span", S9, B(b.value.title), 1),
					J("span", C9, B(b.value.text), 1)
				])])), [[W(nh), b.value.key]])])) : Z("", !0),
				Y(rh, {
					ref_key: "confetti",
					ref: w
				}, null, 512)
			], 512),
			J("div", {
				ref_key: "panel",
				ref: h,
				class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4"
			}, [Y(ah, { text: f.value }, null, 8, ["text"]), J("div", w9, [Y(Tm, {
				modelValue: o.value,
				"onUpdate:modelValue": i[4] ||= (e) => o.value = e,
				bets: W(d5)
			}, null, 8, ["modelValue", "bets"]), J("div", T9, [J("button", {
				type: "button",
				class: F(["w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black text-black shadow-cartoon active:translate-y-0.5", c.value ? "bg-reddy" : "bg-white"]),
				"aria-pressed": c.value > 0,
				onClick: R
			}, [c.value ? (K(), q(G, { key: 0 }, [J("span", eS, B(c.value), 1), i[6] ||= J("span", { class: "text-xs" }, "Stop auto", -1)], 64)) : (K(), q(G, { key: 1 }, [i[7] ||= X("Auto", -1), J("span", { class: "block text-xs" }, B(rS) + " drops")], 64))], 10, E9), J("button", {
				type: "button",
				class: "min-w-0 flex-1 rounded-2xl border-[3px] border-black bg-yellowy pt-[0.12em] font-tusker-7600 text-4xl leading-[1.1] text-black uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50",
				disabled: s.value >= nS,
				"data-key": "Space",
				onClick: ge
			}, " Drop " + B(o.value), 9, tS)])])], 512)
		], 512));
	}
}), sS = {
	id: "shack-street",
	title: "Shack Street",
	route: "/shack-street"
}, cS = [
	20,
	50,
	100,
	200
], lS = 5e4, uS = .03, dS = 1.5, fS = [
	10,
	25,
	50
], pS = (e, t, n) => e === "up" ? n / t : 2 - n / t, mS = (e, t, n, r) => Math.max(0, Math.floor(t * pS(e, n, r) * .97 + 1e-9)), hS = [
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
], gS = (e) => hS[e % hS.length];
// new-games/shack-street/backdrop.ts
function _S(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var vS = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), yS = () => vS.matches, bS = [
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
], xS = {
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
}, SS = (e) => gS(e).ticker, CS = (e) => xS[SS(e)].name, wS = (e, t, n, r, i) => ({
	id: `street-${e}-${t}`,
	tier: n,
	title: r,
	detail: i,
	of: e,
	need: t
}), TS = [
	wS("gain", 25, "uncommon", "Stonks", "Sell at +25% or better"),
	wS("gain", 50, "uncommon", "Bull Run", "Sell at +50% or better"),
	wS("short", 25, "rare", "Bear Hug", "Make 25% or more on a short"),
	wS("stocks", hS.length, "rare", "Portfolio", `Make money on all ${hS.length} stocks`),
	wS("gain", 100, "rare", "Diamond Hands", "Double your coins in one trade"),
	wS("bell", 5, "epic", "Closing Bell", "Win 5 trades that you hold until the bell"),
	wS("row", 7, "epic", "BK Listened", "Win 7 trades in a row"),
	wS("gain", 200, "lore", "Wolf of Shack Street", "Triple your coins in one trade"),
	wS("profit", 5e3, "gooner", "Shack Tycoon", "Make 5000 coins with winning trades")
], ES = {
	id: "street-card",
	tier: "crown",
	title: "Peep Card",
	detail: "Reach every Shack Street milestone",
	card: "peep-street"
}, eC = {
	id: "secret-street",
	title: "Paper Hands",
	detail: "Sold at a loss, then the price doubled before the bell",
	times: 2
}, tC = (e, t) => Math.min(e.need, Math.floor(t[e.of]));
function nC(e) {
	let t = TS.filter((t) => tC(t, e) >= t.need).map((e) => e.id);
	return t.length === TS.length ? [...t, ES.id] : t;
}
// new-games/shack-street/StatIcon.vue?vue&type=script&setup=true&lang.ts
var rC = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, iC = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, aC = ["d"], oC = /* @__PURE__ */ Ea({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			crew: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750",
			rocket: "M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z"
		};
		return (n, r) => e.name === "coin" ? (K(), q("svg", rC, [...r[0] ||= [
			J("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			J("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			J("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (K(), q("svg", iC, [J("path", { d: t[e.name] }, null, 8, aC)]));
	}
}), sC = {
	role: "dialog",
	"aria-label": "Milestones",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:rounded-3xl lg:border-b-[3px]"
}, cC = { class: "flex items-center justify-between" }, lC = { class: "pt-[0.12em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-xl" }, uC = { class: "mt-3 space-y-2" }, dC = { class: "flex items-center gap-2" }, fC = { class: "min-w-0 flex-1 leading-tight" }, pC = { class: "font-black" }, mC = { class: "block text-xs font-bold text-black/70" }, hC = { class: "shrink-0 text-sm font-black tabular-nums" }, gC = {
	key: 0,
	class: "mt-1.5 grid grid-cols-6 gap-1 text-center text-[11px] font-black",
	"aria-label": "Stocks"
}, _C = {
	key: 1,
	class: "mt-1.5 block h-2 overflow-hidden rounded-full bg-black/10",
	"aria-hidden": "true"
}, vC = ["src"], yC = { class: "min-w-0 leading-tight" }, bC = { class: "font-black" }, xC = { class: "block text-xs font-bold text-black/70" }, SC = { class: "mt-2 rounded-2xl border-[3px] border-dashed border-black/40 px-3 py-2 text-sm leading-tight font-bold text-black/70" }, CC = { class: "font-black text-black" }, wC = /* @__PURE__ */ Ea({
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
		}, r = nC(t.progress), i = TS.filter((e) => r.includes(e.id)).length, a = r.includes(ES.id), o = (e) => e === "gain" || e === "short" ? "%" : "";
		return (t, s) => (K(), q("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: s[1] ||= am((e) => t.$emit("close"), ["self"])
		}, [J("div", sC, [
			J("div", cC, [J("h2", lC, "Milestones " + B(W(i)) + "/" + B(W(TS).length), 1), J("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: s[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			s[3] ||= J("p", { class: "mt-1 text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
			J("ul", uC, [(K(!0), q(G, null, ns(W(TS), (t) => (K(), q("li", {
				key: t.id,
				class: F(["rounded-2xl border-[3px] border-black px-3 py-2", W(r).includes(t.id) ? n[t.tier] : "bg-white"])
			}, [J("div", dC, [J("span", fC, [J("b", pC, B(t.title), 1), J("span", mC, B(t.detail), 1)]), J("b", hC, B(W(r).includes(t.id) ? "Done" : `${W(tC)(t, e.progress)}/${t.need}${o(t.of)}`), 1)]), t.of === "stocks" ? (K(), q("ul", gC, [(K(!0), q(G, null, ns(Object.keys(W(xS)), (t) => (K(), q("li", {
				key: t,
				class: F(["rounded-md py-0.5", e.progress.tickers.includes(t) ? "bg-black text-white" : "bg-black/10 text-black/60"])
			}, B(t), 3))), 128))])) : W(r).includes(t.id) ? Z("", !0) : (K(), q("span", _C, [J("span", {
				class: F(["block h-full origin-left rounded-full", n[t.tier]]),
				style: se({ transform: `scaleX(${W(tC)(t, e.progress) / t.need})` })
			}, null, 6)]))], 2))), 128))]),
			J("div", { class: F(["mt-2 flex items-center gap-3 rounded-2xl border-[3px] border-black p-2.5", W(a) ? "bg-yellowy" : "bg-black/5"]) }, [e.card ? (K(), q("img", {
				key: 0,
				src: e.card,
				alt: "",
				class: F(["h-20 w-14 shrink-0 rounded-lg border-2 border-black bg-[#6a1f8c] object-cover object-top", !W(a) && "brightness-0"])
			}, null, 10, vC)) : (K(), Tl(oC, {
				key: 1,
				name: "crown",
				class: "size-10"
			})), J("span", yC, [J("b", bC, B(W(ES).title), 1), J("span", xC, B(W(ES).detail) + ", and this commemorative card is yours", 1)])], 2),
			J("p", SC, [
				J("b", CC, "Secret mission: " + B(e.progress.secret ? W(eC).title : "???"), 1),
				s[2] ||= J("br", null, null, -1),
				X(B(e.progress.secret ? W(eC).detail : "Find it by yourself"), 1)
			])
		])]));
	}
}), $ = (e) => Math.abs(Math.sin(e * 91.7 + 3.1) * 24634.6345 % 1);
function TC(e, t, ...n) {
	e.fillStyle = t, e.beginPath();
	for (let t = 0; t < n.length; t += 2) e.lineTo(n[t], n[t + 1]);
	e.closePath(), e.fill();
}
function EC(e, t, n, r, i, a, o = 0) {
	e.fillStyle = t, e.beginPath(), e.roundRect(n, r, i, a, o), e.fill();
}
function ew(e, t, n, r, i, a = i) {
	e.fillStyle = t, e.beginPath(), e.ellipse(n, r, i, a, 0, 0, Math.PI * 2), e.fill();
}
function tw(e, t, n, ...r) {
	e.strokeStyle = t, e.lineWidth = n, e.lineCap = e.lineJoin = "round", e.beginPath();
	for (let t = 0; t < r.length; t += 2) e.lineTo(r[t], r[t + 1]);
	e.stroke();
}
function nw(e, t, n, r, i, a = 1) {
	let o = e.createRadialGradient(t, n, 0, t, n, r);
	o.addColorStop(0, `rgba(${i},${a})`), o.addColorStop(1, `rgba(${i},0)`), e.fillStyle = o, e.fillRect(t - r, n - r, r * 2, r * 2);
}
function rw(e, t, n, r, i, a) {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = a, e.fillText(t, n, r + i * .06);
}
function iw(e, t, n, r, i, a = !1) {
	e.save(), e.translate(t, n), e.scale(a ? -r : r, r), i(), e.restore();
}
function aw(e, t, n, r = 0) {
	e.fillStyle = "#fff";
	for (let i = 0; i < 50; i++) e.globalAlpha = .12 + $(i + 90 + r) * .45, e.fillRect($(i + r) * t, $(i + 40 + r) * n * .5, 1.6, 1.6);
	e.globalAlpha = 1;
}
function ow(e, t, n, r, i, a, o) {
	e.fillStyle = t, e.beginPath(), e.moveTo(0, r + 2);
	for (let t = 0; t <= n + 8; t += 8) e.lineTo(t, r - i * (.55 + .3 * Math.sin(t / a + o) + .15 * Math.sin(t / (a * .37) + o * 2)));
	e.lineTo(n + 8, r + 2), e.fill();
}
function sw(e, t, n, r, i) {
	for (let a = 0; a < 4; a++) {
		let o = r - i + a * i * .2, s = i * (.1 + a * .055);
		TC(e, t, n, o, n + s, o + i * .34, n - s, o + i * .34);
	}
}
function cw(e) {
	TC(e, "#b9486a", -62, -4, -80, -34, -64, -34, -44, -8), EC(e, "#e9e4f7", -70, -13, 138, 25, 13), EC(e, "#ffb03b", -66, 3, 128, 4, 2), TC(e, "#2b1c58", 50, -9, 60, -9, 66, -2, 50, -2);
	for (let t = 0; t < 7; t++) EC(e, "#2b1c58", -40 + t * 11, -7, 5, 6, 2);
	TC(e, "#a79fd0", -12, 4, 16, 4, -22, 34, -36, 34), EC(e, "#7f76b0", -14, 14, 22, 9, 4);
}
function lw(e, t, n, r) {
	e.save(), e.translate(0, -r * 26), e.rotate(-.12 + r * .2), tw(e, t, 8, -14, -20, -34, -10, -52, -14 + r * 6), e.fillStyle = t, e.beginPath(), e.ellipse(-2, -28, 22, 14, -.65, 0, Math.PI * 2), e.fill(), tw(e, t, 11, 10, -40, 17, -56), ew(e, t, 23, -60, 9, 6), TC(e, t, 14, -62, 10, -80, 19, -65), TC(e, t, 18, -63, 19, -80, 24, -65), tw(e, t, 5, 11, -36, 22, -30), tw(e, t, 9, -8, -20, 4 - r * 14, -10), tw(e, t, 6, 4 - r * 14, -10, -8 - r * 14, 0, 10 - r * 12, 1), ew(e, "#ffe9c4", -1, -29, 8), rw(e, n, -1, -29, 12, "#2a0f1a"), e.restore();
}
var uw = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (e - t) / (n - t)));
	return r * r * (3 - 2 * r);
}, dw = (e, t) => {
	e.save(), e.globalCompositeOperation = "lighter", t(), e.restore();
};
function fw(e, t, n, r, i, a) {
	i < 0 || i > 1.5 || dw(e, () => {
		i < .25 && nw(e, t, n, r, a, .6 * (1 - i / .25)), e.lineCap = "round";
		let o = (e, i) => {
			let a = e / 26 * Math.PI * 2 + t, o = r * (1 - Math.exp(-Math.max(0, i) * 3.4)) * (e % 2 ? 1 : .6);
			return [t + Math.cos(a) * o, n + Math.sin(a) * o + 40 * i * i];
		};
		e.strokeStyle = `rgba(${a},${1 - uw(i, .6, 1.5)})`, e.lineWidth = 3, e.beginPath();
		for (let t = 0; t < 26; t++) e.moveTo(...o(t, i - .1)), e.lineTo(...o(t, i));
		e.stroke();
	});
}
function pw(e, t) {
	TC(e, "#8ff3ff", -t, -t * .25, -t * .55, -t * .8, t * .55, -t * .8, t, -t * .25, 0, t), TC(e, "#e4fdff", -t * .4, -t * .25, 0, -t * .8, t * .4, -t * .25), TC(e, "#3fb9e8", t * .4, -t * .25, t, -t * .25, 0, t), TC(e, "#c0f8ff", -t * .4, -t * .25, t * .4, -t * .25, 0, t);
}
var mw = () => typeof document < "u" && document.fonts.check("20px tusker-7600"), hw = () => mw() ? "letters" : "", gw = 200, _w, vw = "-";
function yw() {
	if (_w && vw === hw()) return _w;
	vw = hw(), _w = document.createElement("canvas"), _w.width = _w.height = 400;
	let e = _w.getContext("2d");
	e.translate(gw, gw);
	let t = (t, n, r) => {
		let i = e.createLinearGradient(-138.6, t, 138.6, n);
		return r.forEach((e, t) => i.addColorStop(t / (r.length - 1), e)), i;
	};
	ew(e, t(-198, 198, [
		"#fff3b8",
		"#ffc53d",
		"#b8620b",
		"#ffb52e",
		"#7c3a05"
	]), 0, 0, 198);
	for (let t = 0; t < 72; t++) {
		let n = t / 72 * Math.PI * 2;
		tw(e, t % 2 ? "#8f4a0566" : "#fff0b066", 5, Math.cos(n) * 198 * .92, Math.sin(n) * 198 * .92, Math.cos(n) * 198 * .98, Math.sin(n) * 198 * .98);
	}
	ew(e, "#8a4606", 0, 0, 172.26), ew(e, t(-198, 198, [
		"#c4700c",
		"#ffbe35",
		"#ffdf7c",
		"#f59f1c",
		"#c4700c"
	]), 0, 0, 166.32);
	for (let t = 0; t < 16; t++) e.save(), e.rotate(t / 16 * Math.PI * 2), tw(e, "#a85a08", 5, 0, -158.4, 0, -198 * (t % 2 ? .7 : .66), 198 * .07, -120.78), ew(e, "#a85a08", 198 * .07, -120.78, 7), ew(e, "#ffe9a0", 198 * .07, -120.78, 3), e.restore();
	return ew(e, "#a85a08", 0, 0, 108.9), ew(e, t(-99, 99, [
		"#ffe48a",
		"#ffb52e",
		"#e58a12"
	]), 0, 0, 198 * .52), rw(e, "G", 5, 8, 170.28, "#8a4606"), rw(e, "G", -3, -4, 170.28, "#fff6c9"), rw(e, "G", 0, 0, 170.28, "#c96f0a"), _w;
}
function bw(e, t, n, r, i) {
	let a = Math.cos(n), o = Math.sin(n) * t * .17, s = Math.max(.03, Math.abs(a));
	for (let n = 0; n <= 7; n++) ew(e, n % 2 ? "#b8650c" : "#8a4606", (n / 7 - .5) * o, 0, t * s, t);
	let c = o / 2 * (a < 0 ? -1 : 1), l = yw(), u = r > .05 ? 9 : 1;
	for (let n = 0; n < u; n++) {
		let a = u > 1 ? Math.sin(Math.floor(i / 90) * 7.3 + n * 2.1) ** 5 * r * t * .3 : 0, o = 400 / u;
		e.drawImage(l, 0, n * o, 400, o, c - t * s + a, -t + n * 2 * t / u, t * 2 * s, 2 * t / u + .6);
	}
}
var xw = {
	PEEP: {
		sky: [
			"#101a4d",
			"#3b2f80",
			"#e07a6b"
		],
		ground: "#151334",
		still(e, t, n, r) {
			aw(e, t, n * .7), nw(e, t * .7, n, 210 * r, "255,190,120", .55);
			for (let [i, a] of [
				[150, .1],
				[104, .14],
				[66, .2]
			]) e.globalAlpha = a, ew(e, "#ffd9a0", t * .52, n - 58 * r, i * r);
			e.globalAlpha = 1, ew(e, "#ffe3a6", t * .52, n - 58 * r, 44 * r);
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
				]) ew(e, "#ffc7c0", i * t + s * o * r, n * a + c * o * r, l * o * r * 1.15, l * o * r * .6);
				e.globalAlpha = 1;
			}
			ow(e, "#4a2f78", t, n, 46 * r, 90 * r, 1);
			let i = t * .42;
			EC(e, "#221d52", i, n - 44 * r, t - i + 10, 46 * r, 8);
			for (let a = i + 10 * r; a < t; a += 17 * r) EC(e, "#ffcf7a66", a, n - 33 * r, 11 * r, 17 * r, 2);
			iw(e, t * .2, n, r, () => {
				TC(e, "#2b2461", -10, 0, -7, -112, 7, -112, 10, 0), TC(e, "#3a3180", -25, -134, 25, -134, 17, -110, -17, -110), TC(e, "#9fe3ff", -21, -131, 21, -131, 16, -117, -16, -117), EC(e, "#2b2461", -23, -141, 46, 8, 3), tw(e, "#2b2461", 3, 0, -141, 0, -160);
			});
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			let l = t + 260 * r, u = i / 42 % l - 130 * r, d = n * .62 - u / t * n * .12, f = e.createLinearGradient(u - 170 * r, 0, u - 60 * r, 0);
			f.addColorStop(0, "#ffffff00"), f.addColorStop(1, "#ffffff55"), e.fillStyle = f, e.fillRect(u - 170 * r, d - 1, 110 * r, 5 * r), iw(e, u, d, r * .8, () => {
				e.rotate(-.1), cw(e);
			}), o > .03 && dw(e, () => {
				for (let a = 0; a < 4; a++) {
					e.save(), e.translate(t * (.44 + a * .17), n - 40 * r), e.rotate(Math.sin(i / 1500 + a * 1.7) * .42);
					let s = e.createLinearGradient(0, 0, 0, -n * .62);
					s.addColorStop(0, `rgba(${a % 2 ? "255,190,120" : "140,200,255"},${Math.min(.55, o * 1.3)})`), s.addColorStop(1, "rgba(140,140,255,0)"), TC(e, s, -3 * r, 0, -30 * r, -n * .62, 30 * r, -n * .62, 3 * r, 0), e.restore();
				}
			});
			let p = t * .71, m = a >= -.05;
			EC(e, "#0c0a24", p - 62 * r, n - 71 * r, 124 * r, 24 * r, 4), rw(e, m ? "PEEP AIR  ON TIME" : "PEEP AIR  DELAYED", p, n - 59 * r, 14 * r, m ? "#7dffc4" : "#ff8a7a");
			for (let a = 0; a < 1 + Math.round(o * 4); a++) {
				let [o, s] = [t * (1.05 - (i / 15e3 + $(a + 7)) % 1 * 1.1), n * (.34 + $(a + 3) * .2)];
				ew(e, "#ffffffcc", o, s, 1.8 * r), i % 900 < 450 && nw(e, o, s, 9 * r, a % 2 ? "255,90,90" : "120,255,190", .9);
			}
			s < 3.2 && [
				"255,120,190",
				"255,226,110",
				"110,230,255"
			].forEach((i, a) => {
				let o = (e) => [t * (-.15 + e * .62), n * (.93 - .1 * e * e) - (a + 1) * 13 * r - e * e * n * .12], c = Math.min(s, 2.2);
				dw(e, () => {
					for (let t = 0; t < 60; t++) {
						let n = c - t * .017;
						if (n < 0) break;
						let [a, l] = o(n);
						e.globalAlpha = (1 - t / 60) * .3 * (1 - uw(s, 2.1, 3.2)), ew(e, `rgb(${i})`, a, l, (3 + t * .2) * r);
					}
				});
				let [l, u] = o(s);
				iw(e, l, u, r, () => TC(e, "#fff", 13, 0, -8, -7, -4, 0, -8, 7));
			}), i % 1400 < 700 && nw(e, t * .2, n - 161 * r, 16 * r, "255,80,90", 1);
			let h = 26 * r;
			for (let a = 0; a * h < t + h; a++) ew(e, (a - Math.floor(i / 130)) % 6 == 0 ? "#fff4c4" : "#ffb03b66", a * h + 8, n + 7, 2.6 * r);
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
			nw(e, t * .5, n * .75, 260 * r, "255,170,60", .35);
			let i = (t, i) => iw(e, t, n, r * i, () => {
				let t = e.createLinearGradient(-52, 0, 52, 0);
				for (let [e, n] of [
					[0, "#6b2c10"],
					[.3, "#e08a45"],
					[.42, "#ffc58a"],
					[.6, "#b8591f"],
					[1, "#4f1e0a"]
				]) t.addColorStop(e, n);
				e.fillStyle = t, e.beginPath(), e.moveTo(-52, -18), e.lineTo(-52, -70), e.bezierCurveTo(-50, -112, -16, -112, -11, -142), e.lineTo(11, -142), e.bezierCurveTo(16, -112, 50, -112, 52, -70), e.lineTo(52, -18), e.closePath(), e.fill();
				for (let t of [-70, -30]) EC(e, "#3d1707", -53, t, 106, 4);
				ew(e, "#3d1707", 0, -50, 14), ew(e, "#ffcf6a", 0, -50, 10), tw(e, "#3d1707", 7, -34, -16, -38, 0), tw(e, "#3d1707", 7, 34, -16, 38, 0);
			});
			tw(e, "#a8561f", 9 * r, t * .21, n - 140 * r, t * .21, n - 172 * r, t * .52, n - 172 * r, t * .52, n - 116 * r), i(t * .21, 1), i(t * .52, .82);
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			let l = Math.sin(i / 173) + Math.sin(i / 61) > -1.7;
			if (t >= 360 && dw(e, () => {
				l && nw(e, t * .52, n - 226 * r, 84 * r, "90,255,170", .2 + o * .25), rw(e, "SPLIT THE G", t * .52, n - 226 * r, 23 * r, l ? "#6dffb4" : "#1f5a40");
			}), iw(e, t - 55 * r, n, r * 1.05, () => {
				let t = -8 - 88 * (.12 + .88 * c), n = (e) => 19 - e / 100 * 8;
				TC(e, "#ffffff22", -19, -4, -n(-104), -104, n(-104), -104, 19, -4), TC(e, "#1d0b07", -18, -6, -n(t) + 2, t, n(t) - 2, t, 18, -6), TC(e, "#7a3512", -18, -6, -n(-24) + 2, -24, n(-24) - 2, -24, 18, -6), e.globalAlpha = .8;
				for (let n = 0; n < 12; n++) {
					let r = (i / 1500 + $(n)) % 1;
					ew(e, "#c98a50", ($(n + 9) - .5) * 34, -10 + r * (t + 12), 1.3);
				}
				e.globalAlpha = 1, EC(e, "#fff3d6", -n(t) + 1, t - 11, n(t) * 2 - 2, 13, 5), tw(e, "#ffcf6a", 2, -n(-58) + 2, -58, n(-58) - 2, -58), rw(e, "G", 0, -58, 24, "#ffcf6a"), tw(e, "#ffffff77", 3, -n(-92) + 5, -92, -15, -16), TC(e, "#d9c7b0", -20, 0, -19, -6, 19, -6, 20, 0);
			}), s < 2.4) {
				let i = uw(s, 0, .34) - uw(s, 1.7, 2.4), a = s > .34 ? Math.exp(-(s - .34) * 6) : 0, [o, c] = [t * .5, n - 118 * r];
				for (let n of [-1, 1]) iw(e, o + n * (t * .75 * (1 - i) + 31 * r + a * 9 * r), c, r * 1.35, () => {
					e.rotate(-n * (.34 - a * .3)), e.lineWidth = 7, e.strokeStyle = "#e8d8c4", e.beginPath(), e.arc(n * 23, 0, 14, 0, Math.PI * 2), e.stroke(), EC(e, "#e8d8c4", -24, -34, 48, 70, 6), EC(e, "#d98a1e", -19, -20, 38, 50, 4);
					for (let t of [-9, 4]) EC(e, "#ffb84a", t, -14, 5, 38, 2);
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
					]) ew(e, "#fffaf0", t, n, r);
				});
				let l = s - .3;
				if (l > 0) for (let t = 0; t < 34; t++) {
					let n = -Math.PI * (.08 + $(t) * .84), i = (120 + $(t + 50) * 210) * r;
					e.globalAlpha = Math.max(0, 1 - l / 1.5), ew(e, t % 3 ? "#ffc65c" : "#fffaf0", o + Math.cos(n) * i * l, c - 45 * r + Math.sin(n) * i * l + 260 * r * l * l, (2.5 + $(t + 80) * 5) * r);
				}
				e.globalAlpha = 1;
			}
			for (let a = 0; a < 5; a++) {
				let o = (i / 3600 + a / 5) % 1;
				e.globalAlpha = .16 * Math.sin(o * Math.PI), ew(e, "#ffe6c4", t * .21 + Math.sin(o * 5 + a) * 10 * r, n - 175 * r - o * 90 * r, (9 + o * 22) * r);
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
			aw(e, t, n * .6, 7), nw(e, t * .5, n - 50 * r, 190 * r, "255,220,130", .7), ew(e, "#ffd06a", t * .5, n - 48 * r, 56 * r);
			let i = (t, i, a, o) => iw(e, t, n, r * i, () => {
				TC(e, a, -150, 0, -132, -44, -104, -66, -30, -76, 48, -72, 104, -58, 134, -28, 150, 0);
				for (let t of [
					-96,
					-58,
					-14,
					34,
					78
				]) tw(e, o, 5, t, -56, t - 8, -18);
			});
			i(t * .8, 1.15, "#a03a26", "#7c2a1c"), i(t * .04, .62, "#86301f", "#692417");
			let a = t * .5;
			TC(e, "#4a1a2c", a - 20 * r, n, a - 8 * r, n - 52 * r, t, n - 74 * r, t, n), TC(e, "#fbeeda", a - 20 * r, n - 66 * r, t, n - 98 * r, t, n - 91 * r, a - 16 * r, n - 60 * r);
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
				ew(e, o[Math.floor($(c) * 6)], s + i % 2 * 4 * r, l, 4 * r, 4.5 * r), ew(e, "#d99a6c", s + i % 2 * 4 * r, l - 6 * r, 2.7 * r);
			}
			iw(e, t * .24, n, r, () => {
				EC(e, "#3a1424", -46, -112, 6, 114), EC(e, "#3a1424", 40, -112, 6, 114);
				for (let t = 0; t < 12; t++) for (let n = 0; n < 3; n++) EC(e, (t + n) % 2 ? "#fbeeda" : "#26101c", -48 + t * 8, -122 + n * 8, 8, 8);
			});
			for (let i of [-17, -7]) EC(e, "#fbeedaaa", 0, n + i * r, t, 3 * r);
			for (let i = 6; i < t; i += 46 * r) EC(e, "#fbeedaaa", i, n - 19 * r, 4 * r, 21 * r);
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			dw(e, () => {
				let a = 3 + o * 12 + (s < 2.5 ? 34 : 0);
				for (let s = 0; s < a; s++) {
					let a = i / 260 + $(s) * 9;
					if (a % 9 > .7 + o * 1.6) continue;
					let c = s + Math.floor(a / 9) * 13;
					nw(e, t * (.52 + $(c) * .46), n - (24 + $(c + 5) * 46) * r, 17 * r, "255,255,240", 1);
				}
			});
			for (let a = 0; a < Math.round(o * 60); a++) {
				let o = (i / (3e3 + $(a) * 2600) + $(a + 11)) % 1;
				e.globalAlpha = Math.sin(o * Math.PI), iw(e, t * $(a + 30) + Math.sin(o * 9 + a) * 9 * r, n * (.4 + o * .62), r, () => {
					e.scale(1, Math.cos(i / 130 + a)), EC(e, [
						"#ff7aa8",
						"#ffe45a",
						"#6fd8c0",
						"#8fb4ff"
					][a % 4], -4, -3, 8, 6, 1);
				});
			}
			if (e.globalAlpha = 1, s < 2.3) {
				let i = s / 2.3, [a, o] = [t * (-.2 + i * 1.4), n - Math.sin(i * Math.PI) * n * .42];
				dw(e, () => nw(e, a, o - 60 * r, 130 * r, "255,214,90", .55));
				for (let a = 0; a < 70; a++) {
					let o = a * .007;
					if (i < o) break;
					let s = i - o;
					e.globalAlpha = (1 - a / 70) * .9, EC(e, [
						"#ff7aa8",
						"#ffe45a",
						"#6fd8c0",
						"#8fb4ff"
					][a % 4], t * (-.2 + s * 1.4) - 34 * r, n - Math.sin(s * Math.PI) * n * .42 - (20 + $(a) * 60) * r + a * 2, 8 * r, 5 * r, 1);
				}
				e.globalAlpha = 1, iw(e, a, o, r * 1.9, () => {
					e.rotate((i - .5) * .5), lw(e, "#ffc23a", "1", .4), TC(e, "#fff3b0", 10, -80, 8, -92, 14, -86, 18, -95, 22, -86, 28, -92, 26, -80);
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
				for (let t = 0; t < 3; t++) e.globalAlpha = .24 * (1 - t / 3), ew(e, "#ffb07a", d - (26 + t * 13) * r, n + (5 - t * 4) * r, (5 + t * 4) * r);
				e.globalAlpha = .3, ew(e, "#2a0a0a", d, n + 9 * r, (24 - f * 8) * r, 4 * r), e.globalAlpha = 1, iw(e, d, n + (6 + l) * r, r * .95, () => lw(e, a, o, f));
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
			aw(e, t, n, 3);
			let [i, a] = [t * .74, n - 178 * r];
			nw(e, i, a, 110 * r, "255,240,200", .4), ew(e, "#f3e6c0", i, a, 47 * r), ew(e, "#dfcfa4", i - 14 * r, a - 10 * r, 9 * r), ew(e, "#dfcfa4", i + 17 * r, a + 14 * r, 6 * r), ow(e, "#2a2c52", t, n, 74 * r, 70 * r, 4), iw(e, i, n, r, () => {
				TC(e, "#151227", -78, 0, -50, -46, -34, -88, -6, -124, 22, -126, 40, -92, 62, -50, 86, 0), e.translate(0, -124), TC(e, "#151227", -30, 2, -26, -24, -8, -38, 4, -50, 0, -64, 10, -60, 30, -84, 34, -76, 24, -56, 22, -40, 24, 2, 16, 2, 13, -20, 6, 2), tw(e, "#151227", 9, -26, -4, -44, 0, -50, -14);
			}), iw(e, t * .42, n, r, () => {
				TC(e, "#b98a35", -34, 0, -28, -20, -14, -9, -4, -30, 8, -8, 20, -17, 32, 0);
				for (let t = 0; t < 9; t++) tw(e, "#dcb155", 2, -28 + t * 7, -2, -34 + t * 8, -12 - $(t) * 14);
			}), iw(e, t * .12, n, r, () => {
				EC(e, "#e0a21c", -26, -36, 50, 26, 5), EC(e, "#ffe7a8", 4, -32, 15, 13, 2), EC(e, "#1a1420", -34, -12, 68, 14, 7);
				for (let t of [
					-24,
					-8,
					8,
					24
				]) ew(e, "#55506a", t, -5, 5);
				tw(e, "#e0a21c", 6, -4, -34, 64, -190), tw(e, "#e0a21c", 3, 12, -34, 72, -186);
				for (let t = .1; t < .95; t += .12) tw(e, "#e0a21c", 2, -4 + 68 * t, -34 - 156 * t, 12 + 60 * t, -34 - 152 * (t + .06));
			});
			for (let i = -10; i < t; i += 20 * r) TC(e, Math.round(i / (20 * r)) & 1 ? "#2b2130" : "#c99a1a", i, n + 12 * r, i + 20 * r, n + 12 * r, i + 13 * r, n + 21 * r, i - 7 * r, n + 21 * r);
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			let [l, u] = [t * .74, n - 178 * r];
			if (dw(e, () => {
				nw(e, t * .74, n - 178 * r, (120 + o * 130) * r, "255,190,70", o * .75), nw(e, l + 17 * r, u + 1 * r, (7 + o * 9) * r, o > .1 ? "255,214,80" : "255,90,80", 1), e.lineWidth = 2.5 * r;
				for (let t = 0; t < 3; t++) {
					let n = (i / 2600 + t / 3) % 1;
					e.strokeStyle = `rgba(255,240,200,${(.16 + o * .35) * (1 - n)})`, e.beginPath(), e.arc(l + 32 * r, u - 34 * r, (8 + n * 70) * r, -1.5, .15), e.stroke();
				}
			}), a < -.15) for (let n = 0; n < 9; n++) {
				let o = (i / 900 + $(n)) % 1;
				e.globalAlpha = Math.min(.5, -a) * Math.sin(o * Math.PI);
				let [s, c] = [l - o * t * .7, u + ($(n + 4) - .3) * 120 * r];
				tw(e, "#dfe6ff", 2.5 * r, s, c, s + 40 * r, c - 3 * r, s + 58 * r, c + 3 * r);
			}
			e.globalAlpha = 1;
			let d = t * .93, f = s < 3 ? uw(s, 2.4, 3) : 1;
			if (f > 0 && iw(e, d, n, r, () => {
				e.scale(1, f), EC(e, "#8c3b30", -32, -58, 64, 60);
				for (let t = 0; t < 6; t++) for (let n = 0; n < 4; n++) EC(e, "#6b2a24", -31 + n * 16 + t % 2 * 6, -56 + t * 10, 8, 2);
				TC(e, "#4a2028", -42, -56, 0, -90, 42, -56), EC(e, "#ffcf7a", -20, -44, 15, 16, 2), EC(e, "#2a1420", 6, -34, 17, 36, 2);
			}), s < 2.2) {
				dw(e, () => nw(e, d, n - 40 * r, 170 * r, "255,190,90", Math.max(0, .9 - s * 2.4)));
				for (let t = 0; t < 12; t++) e.globalAlpha = .5 * (1 - uw(s, .5, 2)), ew(e, t % 2 ? "#d8b59a" : "#a98a86", d + ($(t) - .62) * 230 * r * (1 - Math.exp(-s * 2.4)), n - $(t + 9) * 80 * r * (1 - Math.exp(-s * 2)), (10 + s * 13 + $(t + 3) * 9) * r);
				for (let t = 0; t < 40; t++) {
					let i = ($(t + 20) - .72) * 380 * r, a = -(130 + $(t + 70) * 330) * r, o = n - 34 * r + a * s + 330 * r * s * s;
					o > n + 14 * r || (e.globalAlpha = 1, iw(e, d + i * s, o, r, () => {
						e.rotate(s * (4 + $(t) * 8) + t), EC(e, t % 3 ? "#c4553f" : "#8c3b30", -7, -4, 14, 8, 1);
					}));
				}
				e.globalAlpha = 1;
			}
			let p = t * .12 + 66 * r, m = n - 189 * r, h = Math.sin(i / 950) * (.46 + o * .3) + (s < .8 ? Math.sin(s * 8) * (.8 - s) * 1.3 : 0);
			iw(e, p, m, r, () => {
				e.rotate(-h), tw(e, "#0e0b18", 3, 0, 0, 0, 112), ew(e, "#0e0b18", 0, 128, 21), ew(e, "#3d3a58", -6, 121, 7);
			});
			for (let a = 0; a < 6; a++) {
				let o = (i / (Math.PI * 950) + a * .04) % 1;
				e.globalAlpha = .22 * (1 - o), ew(e, "#d8b59a", t * .42 + ($(a) - .5) * 70 * r * (.5 + o), n - o * 34 * r, (5 + o * 15) * r);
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
			aw(e, t, n, 11), ew(e, "#fff2cc", t * .86, n - 215 * r, 17 * r), nw(e, t * .86, n - 215 * r, 60 * r, "255,240,200", .4), ow(e, "#4d4a86", t, n, 78 * r, 120 * r, 2);
			for (let i = -10, a = 0; i < t + 20; i += 17 * r, a++) sw(e, "#22335a", i, n, (76 + $(a) * 58) * r);
			for (let i = -4, a = 0; i < t + 20; i += 27 * r, a++) (i < t * .1 || i > t * .68) && sw(e, "#182746", i, n + 3, (100 + $(a + 20) * 60) * r);
			if (i) {
				let a = Math.min(t * .66, 290 * r);
				e.drawImage(i, t * .38 - a / 2, n - a * .645, a, a * .7);
			}
		},
		shore(e, t, n, r) {
			e.fillStyle = "#23462f", e.beginPath(), e.moveTo(0, n - 4 * r);
			for (let i = 0; i <= t + 6; i += 6) e.lineTo(i, n - (3 + $(i) * 5) * r);
			e.lineTo(t + 6, n + 8 * r), e.lineTo(0, n + 8 * r), e.fill();
			for (let i = 0, a = 0; i < t + 10; i += (11 + $(a) * 9) * r, a++) ew(e, [
				"#5a5f78",
				"#474b64",
				"#6b6f86"
			][a % 3], i, n + 9 * r, (8 + $(a + 5) * 5) * r, (4 + $(a + 9) * 3) * r);
		},
		moves(e, t, n, r, { time: i, trend: a, heat: o, party: s, level: c }) {
			dw(e, () => {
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
				e.globalAlpha = .24 * Math.sin(n * Math.PI), ew(e, "#e6e2ff", a + Math.sin(n * 4 + t) * 7 * r + n * 24 * r, o - n * 66 * r, (3 + n * 13) * r);
			}
			e.globalAlpha = 1;
			let [m, h] = p(-128, -44), [g, _] = p(128, -44), v = (e) => [m + (g - m) * e, h + (_ - h) * e + Math.abs(Math.sin(e * Math.PI * 4)) * 8 * r];
			e.strokeStyle = "#1a1430", e.lineWidth = 1.5, e.beginPath();
			for (let t = 0; t <= 40; t++) e.lineTo(...v(t / 40));
			e.stroke(), dw(e, () => {
				for (let t = 0; t < 17; t++) {
					let n = (t + Math.floor(i / 240)) % 4 == 0, [a, s] = v((t + .5) / 17);
					nw(e, a, s + 2, (n ? 11 + o * 7 : 6) * r, [
						"255,120,150",
						"255,226,110",
						"110,240,200",
						"130,180,255"
					][t % 4], n ? 1 : .55);
				}
			});
			let y = o >= .25;
			if (iw(e, t * .87, n, r, () => {
				EC(e, "#5c3a26", -3, -72, 6, 76), y && s < 1 && e.rotate(Math.sin(s * 22) * .12 * (1 - s)), EC(e, y ? "#5fd0b4" : "#f3ead6", -31, -72, 62, 36, 3), y ? rw(e, "SOLD!", 0, -54, 23, "#0d2b26") : (rw(e, "FOR SALE", 0, -60, 14, "#c03040"), rw(e, "as is", 0, -45, 11, "#2b2140"));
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
				fw(e, t * a, n * o, 84 * r, s - i * .28, c);
				let l = s - i * .28;
				l > 0 && l < 1 && dw(e, () => nw(e, t * a, n + 24 * r, 60 * r, c, .35 * (1 - l)));
			}
			for (let a = 0; a < 12; a++) {
				let o = (i / 5200 + $(a)) % 1;
				e.globalAlpha = .35 * Math.sin(o * Math.PI), EC(e, "#ffd9c4", $(a + 20) * t + o * 26, n + (17 + $(a + 40) * 34) * r, (16 + $(a) * 30) * r, 2);
			}
			for (let a = 0; a < 9; a++) e.globalAlpha = .5 + .5 * Math.sin(i / 420 + a * 2), ew(e, "#fff2a0", $(a + 60) * t + Math.sin(i / 1300 + a) * 14, n - (10 + $(a + 70) * 80) * r + Math.cos(i / 1e3 + a * 2) * 9, 1.8 * r);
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
			dw(e, () => {
				nw(e, t * .1, n * .42, 210 * r, "40,120,255", .3), nw(e, t * .95, n * .36, 230 * r, "255,60,190", .26), nw(e, t * .5, n, 300 * r, "255,90,200", .5);
			}), aw(e, t, n * 1.25, 5);
			for (let [i, a] of [[0, .4], [1, 1]]) {
				let o = (i ? 31 : 23) * r;
				for (let s = -4 * r, c = i * 50; s < t; s += o, c++) {
					let l = (20 + (Math.abs((s + o / 2) / t - .5) * 2) ** 1.5 * (i ? 104 : 150) + $(c + 3) * 40) * r, u = o - (i ? 9 : 5) * r, d = $(c + 31) > .4, f = d ? "#2effb0" : "#ff3d86";
					e.globalAlpha = a;
					let p = e.createLinearGradient(0, n - l, 0, n);
					if (p.addColorStop(0, d ? "#0f6a5c" : "#7a1747"), p.addColorStop(1, "#0c0628"), tw(e, f, 2 * r, s + u / 2, n - l - 17 * r, s + u / 2, n - l), EC(e, p, s, n - l, u, l + 2, 3 * r), e.strokeStyle = f, e.lineWidth = 1.6, e.beginPath(), e.roundRect(s, n - l, u, l + 6, 3 * r), e.stroke(), i) for (let t = n - l + 8 * r; t < n - 6 * r; t += 9 * r) for (let n = 0; n < 2; n++) $(c * 13 + t + n) > .45 && EC(e, d ? "#b6ffe6aa" : "#ffc4dcaa", s + (4 + n * 9) * r, t, 5 * r, 3.5 * r);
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
			dw(e, () => iw(e, f, p, r * .82, () => {
				let t = Math.sin(i / 420) * 9;
				nw(e, 0, 0, 100, "60,170,255", .22), e.strokeStyle = "#6fd6ff", e.fillStyle = "#1f5fd033", e.lineWidth = 2.6, e.lineJoin = "round", e.beginPath(), e.moveTo(-62, 4), e.bezierCurveTo(-60, -30, -8, -36, 30, -14), e.bezierCurveTo(48, -6, 58, -4 + t / 2, 70, -8 + t), e.bezierCurveTo(74, -22 + t, 84, -28 + t, 94, -26 + t), e.bezierCurveTo(90, -14 + t, 84, -8 + t, 80, -3 + t), e.bezierCurveTo(88, 2 + t, 92, 8 + t, 92, 16 + t), e.bezierCurveTo(80, 14 + t, 72, 8 + t, 66, 2 + t), e.bezierCurveTo(40, 22, -4, 30, -36, 24), e.bezierCurveTo(-52, 21, -62, 16, -62, 4), e.fill(), e.stroke(), e.beginPath();
				for (let t of [
					0,
					6,
					12
				]) e.moveTo(-58 + t, 10 + t * .5), e.lineTo(-14 + t, 12 + t * .6);
				e.moveTo(-14, 18), e.bezierCurveTo(-8, 34, 4, 40, 14, 40), e.bezierCurveTo(14, 30, 8, 22, 2, 18), e.stroke(), ew(e, "#fff", -40, -4, 3);
			})), dw(e, () => {
				nw(e, c, u, l * (2.3 + o), "255,180,60", .42 + o * .3), e.save(), e.translate(c, u), e.rotate(i / 4200);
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
					e.globalAlpha = .65 + i.near * .35, tw(e, "#58e6ff", 1.8 * r, i.px, i.py, a.px, a.py), TC(e, "#1c86c9", i.px - o, i.py - o * .5, i.px, i.py, i.px, i.py + o, i.px - o, i.py + o * .5), TC(e, "#0f5aa0", i.px + o, i.py - o * .5, i.px, i.py, i.px, i.py + o, i.px + o, i.py + o * .5), TC(e, "#a5f4ff", i.px, i.py - o, i.px + o, i.py - o * .5, i.px, i.py, i.px - o, i.py - o * .5);
				}
				e.globalAlpha = 1;
			};
			h(!1);
			let g = s < 2 ? (1 - (1 - s / 2) ** 3) * Math.PI * 6 : 0;
			iw(e, c, u, 1 + (s < .6 ? Math.sin(s / .6 * Math.PI) * .22 : 0), () => bw(e, l, Math.sin(i / 1700) * .62 + g, Math.max(0, -a - .35) * 1.4, i)), dw(e, () => {
				let t = i / 2300 % 1, n = Math.sin(Math.min(1, t * 3) * Math.PI), [a, o] = [c - l * .52, u - l * .62];
				n > 0 && (nw(e, a, o, l * .42 * n, "255,255,235", .95), tw(e, `rgba(255,255,240,${n})`, 2 * r, a - l * .4 * n, o, a + l * .4 * n, o), tw(e, `rgba(255,255,240,${n})`, 2 * r, a, o - l * .4 * n, a, o + l * .4 * n));
			}), h(!0);
			let _ = Math.min(130, 90 * r);
			e.save(), e.beginPath(), e.rect(0, n, t, _ + 200), e.clip(), dw(e, () => nw(e, c, n + 8 * r, t * .5, "255,170,70", .35)), e.strokeStyle = a < -.15 ? "#ff3d86" : "#a24dff", e.lineWidth = 1.6, e.beginPath();
			for (let r = -12; r <= 12; r++) e.moveTo(t / 2 + r * t * .055, n), e.lineTo(t / 2 + r * t * .4, n + _ * 1.6);
			for (let r = 0; r < 9; r++) {
				let a = ((r + i / 700 % 1) / 9) ** 2.2;
				e.moveTo(0, n + a * _ * 1.6), e.lineTo(t, n + a * _ * 1.6);
			}
			e.stroke(), e.restore(), EC(e, "#ffd0f6", 0, n - 1, t, 2);
			let v = Math.round(o * 16);
			for (let a = 0; a < v; a++) {
				let o = (i / (3400 + $(a) * 2200) + $(a + 40)) % 1;
				e.globalAlpha = Math.sin(o * Math.PI), iw(e, $(a + 60) * t, n * (.25 + o * .75), r, () => {
					e.scale(Math.max(.2, Math.abs(Math.cos(i / 500 + a))), 1), pw(e, 6 + $(a + 9) * 4);
				});
			}
			if (e.globalAlpha = 1, s < 2.4) {
				for (let t = 0; t < 26; t++) {
					let n = $(t + 5) * Math.PI * 2, i = (90 + $(t + 45) * 250) * r, a = (1 - Math.exp(-s * 2.2)) / 2.2;
					e.globalAlpha = 1 - uw(s, 1.2, 2.4), iw(e, c + Math.cos(n) * i * a * 2.2, u + Math.sin(n) * i * a * 2.2 + 70 * r * s * s, r, () => {
						e.rotate(s * 3 + t), pw(e, 6 + $(t + 85) * 7);
					});
				}
				e.globalAlpha = 1;
				for (let a of [-1, 1]) {
					let o = s - .12 - (a + 1) * .12;
					if (o < 0) continue;
					let l = 60 * o + 330 * o * o, [u, d] = [c + a * t * .31, n - l * r];
					dw(e, () => {
						for (let t = 0; t < 12; t++) ew(e, `rgba(${t < 4 ? "255,240,170" : t < 8 ? "255,140,80" : "200,90,255"},${.7 * (1 - t / 12)})`, u + Math.sin(t * 2 + i / 40) * t * .5, d + (12 + t * 8) * r, (6 - t * .35) * r);
					}), iw(e, u, d, r, () => {
						TC(e, "#ff3d86", -13, 12, -6, -2, 6, -2, 13, 12), e.fillStyle = "#f4f1ff", e.beginPath(), e.moveTo(-8, 10), e.bezierCurveTo(-10, -12, -4, -22, 0, -28), e.bezierCurveTo(4, -22, 10, -12, 8, 10), e.fill(), ew(e, "#3fb9e8", 0, -8, 4);
					});
				}
			}
		}
	}
};
function Sw(e, t, n, r, i, a, o) {
	let s = xw[t] ?? xw.GOON, c = e.createLinearGradient(0, 0, 0, i);
	s.sky.forEach((e, t) => c.addColorStop([
		0,
		.55,
		1
	][t], e)), e.fillStyle = c, e.fillRect(0, 0, n, r), s.still(e, n, i, a, o), e.fillStyle = "rgba(10,5,30,.2)", e.fillRect(0, 0, n, i), e.fillStyle = s.ground, e.fillRect(0, i, n, r), s.shore?.(e, n, i, a);
}
// new-games/shack-street/peep.ts
var Cw = [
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
], ww = [[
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
]], Tw = {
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
			...Cw,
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
			...ww,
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
			...Cw,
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
			...ww,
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
}, Ew = 2700, eT = {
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
}, tT = 75, nT = (e) => e * e * (3 - 2 * e);
function rT(e, t) {
	let n = e.filter((e) => e.at <= t).length - 1, r = e[n];
	if (!r) return;
	let i = e[n - 1], a = nT(Math.min(1, (t - r.at) / tT));
	if (r.is === "none") return i && i.is !== "none" && a < 1 ? {
		...eT[i.is],
		size: 1 - a
	} : void 0;
	let o = eT[r.is];
	if (!i || i.is === "none") return {
		...o,
		size: a
	};
	let s = eT[i.is], c = (e) => s[e] + (o[e] - s[e]) * a, l = r.is === "ah" || r.is === "eh" ? Math.sin((t - r.at) / 17) * 2.2 * a : 0;
	return {
		wide: c("wide") - l * .4,
		up: c("up"),
		down: c("down") + l,
		bite: c("bite"),
		tongue: c("tongue"),
		size: 1
	};
}
var iT = {
	...eT.ah,
	size: 1
};
function aT(e, { wide: t, up: n, down: r, bite: i, tongue: a, size: o }) {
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
var oT = ["aria-label"], sT = ["src"], cT = /* @__PURE__ */ Ea({
	__name: "PeepCall",
	props: {
		photo: {},
		side: {}
	},
	setup(e) {
		let t = e, n = Tw[t.side], r = /* @__PURE__ */ U(), i = /* @__PURE__ */ U(), a = /* @__PURE__ */ U(), o = /* @__PURE__ */ U(), s = /* @__PURE__ */ U([]), c = /* @__PURE__ */ U(), l = Em(), u = 0;
		function d(e) {
			let t = c.value?.getContext("2d");
			t && (t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, t.canvas.width, t.canvas.height), t.setTransform(2, 0, 0, 2, 20, 20), e && aT(t, e));
		}
		return ho(() => {
			let e = Ew, c = (t) => t / e;
			if (l) return d(iT);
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
				d(rT(n.mouths, e)), e < p && (u = requestAnimationFrame(m));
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
		}), yo(() => cancelAnimationFrame(u)), (t, l) => (K(), q("div", {
			class: "absolute bottom-0 left-0 aspect-[10/9] h-[min(78%,19rem)] max-w-[25rem]",
			role: "status",
			"aria-label": W(n).label
		}, [
			J("div", {
				ref_key: "rays",
				ref: a,
				class: "absolute -bottom-[12%] -left-[14%] aspect-square h-[118%] rounded-full bg-[repeating-conic-gradient(#ffe927_0_12deg,#ff9c2e_12deg_24deg)] [mask-image:radial-gradient(#000_25%,transparent_68%)]"
			}, null, 512),
			J("div", {
				ref_key: "body",
				ref: r,
				class: "absolute -bottom-[6%] -left-[7%] h-[88%] origin-bottom"
			}, [
				e.photo ? (K(), q("img", {
					key: 0,
					src: e.photo,
					alt: "",
					class: "block h-full w-auto max-w-none",
					draggable: "false"
				}, null, 8, sT)) : Z("", !0),
				e.photo ? (K(), q("canvas", {
					key: 1,
					ref_key: "mouth",
					ref: c,
					width: "280",
					height: "240",
					class: "absolute top-[50.4%] left-[32.7%] w-[28%]",
					"aria-hidden": "true"
				}, null, 512)) : Z("", !0),
				(K(), q("svg", {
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
					let n = Y(vl, null, e);
					return n.staticCount = t, n;
				}("<path d=\"M22 46 L28 74 L40 71 L35 43\" fill=\"#c9c9d6\"></path><path d=\"M12 32 L66 6 L78 58 L18 50 Z\" fill=\"#ff6161\"></path><path d=\"M12 32 L18 50 L8 50 L4 36 Z\" fill=\"#fff\"></path><ellipse cx=\"72\" cy=\"32\" rx=\"9\" ry=\"27\" transform=\"rotate(-13 72 32)\" fill=\"#ffe927\"></ellipse><path d=\"M89 20 L98 14 M92 33 L104 32 M90 46 L99 52\" stroke=\"#fff\"></path>", 5)]], 512))
			], 512),
			J("div", {
				ref_key: "balloon",
				ref: o,
				class: "absolute top-0 left-[56%] origin-[15%_110%] rounded-[1.4rem] border-[3px] border-black bg-white px-3.5 pt-2.5 pb-1.5 text-center font-tusker-7600 leading-[1.05] whitespace-nowrap text-black uppercase shadow-cartoon"
			}, [l[1] ||= J("svg", {
				viewBox: "0 0 30 26",
				class: "absolute top-[calc(100%-3px)] left-4 w-7",
				"aria-hidden": "true"
			}, [J("path", {
				d: "M3 0 L2 23 L24 0",
				fill: "#fff",
				stroke: "#000",
				"stroke-width": "3.2",
				"stroke-linejoin": "round"
			}), J("path", {
				d: "M4.600 -2 H22",
				stroke: "#fff",
				"stroke-width": "5"
			})], -1), (K(!0), q(G, null, ns(W(n).words, (e, t) => (K(), q("span", {
				key: t,
				ref_for: !0,
				ref_key: "words",
				ref: s,
				class: F(["-mt-[0.15em] block pt-[0.25em]", t === 2 ? "text-[2.6rem]" : t ? "text-2xl" : "text-4xl"]),
				style: se(t === 2 && { color: W(n).color })
			}, B(e.text), 7))), 128))], 512)
		], 8, oT));
	}
}), lT = 72, uT = 3;
function dT(e) {
	let t = document.createElement("canvas");
	t.width = t.height = 432;
	let n = t.getContext("2d");
	return n.scale(uT, uT), n.translate(lT, lT), n.lineWidth = 5, n.lineJoin = n.lineCap = "round", n.strokeStyle = "#000", e(n), t;
}
function fT(e, t, n) {
	let r = new Path2D(t);
	n && (e.fillStyle = n, e.fill(r)), e.stroke(r);
}
function pT(e, t, n, r, i, a, o = !1) {
	e.beginPath(), e.ellipse(t, n, r, i, 0, 0, Math.PI * 2), e.fillStyle = a, e.fill(), o && e.stroke();
}
function mT(e, t) {
	for (let n of [1, -1]) e.save(), e.scale(n, 1), t(), e.restore();
}
var hT = () => dT((e) => {
	mT(e, () => {
		fT(e, "M22 -22 C44 -20 54 -34 50 -60 C70 -42 68 -4 28 -4 Z", "#fff3d6"), fT(e, "M30 -6 C48 -14 60 -6 62 4 C50 12 38 10 30 4 Z", "#e0812a");
	}), fT(e, "M-34 -14 C-34 -40 34 -40 34 -14 C34 6 30 22 24 34 C18 52 -18 52 -24 34 C-30 22 -34 6 -34 -14 Z", "#ffa733"), fT(e, "M-13 -33 C-9 -22 -3 -24 0 -15 C4 -24 10 -22 13 -33 C6 -40 -6 -40 -13 -33 Z", "#8a4412"), fT(e, "M-28 28 C-28 10 28 10 28 28 C28 52 -28 52 -28 28 Z", "#ffdcae"), mT(e, () => {
		pT(e, 14, -6, 8, 9, "#fff", !0), pT(e, 12, -4, 4, 5, "#000"), e.lineWidth = 6, fT(e, "M4 -14 L24 -21"), e.lineWidth = 5, pT(e, 11, 26, 4.5, 5.5, "#000");
	}), e.strokeStyle = "#000", e.lineWidth = 9, fT(e, "M-7 33 C-9 47 9 47 7 33"), e.strokeStyle = "#ffe927", e.lineWidth = 4, fT(e, "M-7 33 C-9 47 9 47 7 33");
}), gT = () => dT((e) => {
	mT(e, () => {
		pT(e, 32, -32, 16, 16, "#7a4a2e", !0), pT(e, 32, -31, 7.5, 7.5, "#e8a98a");
	}), fT(e, "M-46 2 C-46 -44 46 -44 46 2 C46 34 26 46 0 46 C-26 46 -46 34 -46 2 Z", "#96603c"), fT(e, "M-23 20 C-23 2 23 2 23 20 C23 40 -23 40 -23 20 Z", "#f1cfa5"), pT(e, 0, 12, 9.5, 6.5, "#000"), fT(e, "M-12 29 C-7 21 7 21 12 29 C7 35 -7 35 -12 29 Z", "#8c1626"), e.lineWidth = 3, fT(e, "M-8 25 L-5 30 L-2 24.500 M8 25 L5 30 L2 24.500", "#fff"), e.lineWidth = 5, mT(e, () => {
		pT(e, 20, -7, 7.5, 8, "#fff", !0), pT(e, 18, -5, 4, 4.5, "#000"), e.lineWidth = 6, fT(e, "M9 -15 L31 -22"), e.lineWidth = 5;
	});
});
function _T() {
	let e = {
		bull: hT(),
		bear: gT()
	};
	return (t, n, r) => {
		let i = lT / 44 * r;
		t.drawImage(e[n], -i, -i, i * 2, i * 2);
	};
}
// new-games/shack-street/scene.ts
var vT = "95,208,180", yT = "255,97,97", bT = "255,213,74", xT = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e));
function ST(e, t, n, r, i, a = "#fff", o = "center") {
	e.font = `${i}px tusker-7600, Impact, sans-serif`, e.textAlign = o, e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = i * .26, e.strokeStyle = "#000", e.strokeText(t, n, r), e.fillStyle = a, e.fillText(t, n, r);
}
function CT(e) {
	let t = 80, n = 125, r, i = "", a, o = 0, s, c = _T(), l = "bull", u = "bull", d = 0, f = [], p = {
		x: 0,
		y: 0
	}, m = 0, h = bT, g = 0, _ = 0, v = 0, y = 0, b = 9;
	function x(t, n, c, l, u, d) {
		let f = [
			t,
			n,
			c,
			Math.round(l),
			d,
			!!s,
			hw()
		].join();
		if (r && i === f) return r;
		r && !i.startsWith(`${t},`) && (a = r, o = +!e), i = f, r = document.createElement("canvas"), r.width = Math.round(n * d), r.height = Math.round(c * d);
		let p = r.getContext("2d");
		return p.scale(d, d), Sw(p, t, n, c, l, u, s), r;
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
			let a = xT(i.age / i.life);
			if (i.kind === "spark") {
				i.vx *= Math.exp(-t * 2.5), i.vy = i.vy * Math.exp(-t * 2.5) + 260 * t, i.x += i.vx * t, i.y += i.vy * t, e.globalAlpha = 1 - a * a, e.fillStyle = i.color, e.beginPath(), e.arc(i.x, i.y, i.size * (1 - a * .6), 0, Math.PI * 2), e.fill();
				continue;
			}
			let o = Math.min(1, a / .35), s = xT((a - .35) / .65) ** 2.2, c = i.from.x + i.vx * o, l = i.from.y + i.vy * Math.sin(o * Math.PI / 2), u = c + (r.x - c) * s, d = l + (r.y - l) * s, f = i.size * (1 - s * .35);
			e.save(), e.translate(u, d), e.scale(Math.max(.2, Math.abs(Math.cos(i.age * 9 + i.vx))), 1), e.fillStyle = "#ffa24b", e.strokeStyle = "#000", e.lineWidth = 2, e.beginPath(), e.arc(0, 0, f, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = "#c2580a", e.lineWidth = 1.4, e.beginPath(), e.arc(0, 0, f * .6, 0, Math.PI * 2), e.stroke(), e.restore();
		}
		e.globalAlpha = 1;
	}
	return {
		build(e) {
			s = e;
		},
		smash(e) {
			b = 0, m = 1, h = bT, S(e ? 60 : 36, bT, e ? 460 : 340);
		},
		jolt(e) {
			m = 1, h = e ? vT : yT, S(26, h, 380);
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
			let { prices: D, tick: ee, price: O, trades: k, mine: A, roi: j, goal: M, time: N } = T, te = s - T.bottom, ne = te - (T.bottom ? 24 : 70), re = xT(Math.min(i / 390, ne / 440), .66, 1.8);
			r.drawImage(x(T.ticker, i, s, ne, re, f), 0, 0, i, s);
			let ie = A ? xT(parseFloat(j) / 100) : 0;
			if (y += (ie - y) * (1 - Math.exp(-w / 500)), v += w * (1 + y * 1.4), b += w / 1e3, xw[T.ticker]?.moves(r, i, ne, re, {
				time: e ? 9e3 : v,
				trend: _,
				heat: y,
				party: e ? 9 : b,
				level: xT(Math.log(O / 55) / Math.log(4))
			}), o > 0 && a && (o = Math.max(0, o - w / 700), r.globalAlpha = o, r.drawImage(a, 0, 0, i, s), r.globalAlpha = 1), !D.length) return;
			let ae = w / 1e3;
			m = Math.max(0, m - ae * 1.9), g += (+!!T.rush - g) * (1 - Math.exp(-ae * 3));
			let oe = !!A && j.startsWith("+");
			if (g > .02) {
				let t = e ? .7 : .6 + .4 * Math.sin(N / 190), n = r.createRadialGradient(i / 2, te * .55, i * .2, i / 2, te * .55, Math.max(i, te) * .75);
				n.addColorStop(0, "rgba(255,60,90,0)"), n.addColorStop(1, `rgba(255,60,90,${.42 * g * t})`), r.fillStyle = n, r.fillRect(0, 0, i, s);
			}
			let se = 1 - Math.exp(-w / 220), ce = [...D, O];
			M && Math.abs(Math.log(M.price / O)) < .22 && ce.push(M.price), t += (Math.min(...ce, 88) * .93 - t) * se, n += (Math.max(...ce, 114) * 1.07 - n) * se;
			let le = T.top + 26, P = te - 34, ue = Math.max(30, Math.min(100, ee * 1.1 + 5)), F = (e) => 8 + e / ue * (i - 74), de = (e) => P - Math.log(e / t) / Math.log(n / t) * (P - le);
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
			]) e < t || e > n || (r.fillStyle = "#ffffff18", r.fillRect(0, de(e), i, 1), r.fillStyle = "#ffffff80", r.fillText(String(e), i - 6, de(e) - 2));
			let fe = A ? oe ? vT : yT : "255,233,39", pe = `rgb(${fe})`, I = (e = 0) => {
				r.beginPath();
				for (let t = e; t < D.length; t++) r.lineTo(F(t), de(D[t]));
				r.lineTo(F(ee), de(O));
			}, me = F(ee), L = de(O);
			p = {
				x: me,
				y: L
			};
			let he = r.createLinearGradient(0, Math.min(L, de(Math.max(...D))), 0, te);
			he.addColorStop(0, `rgba(${fe},.42)`), he.addColorStop(1, `rgba(${fe},0)`), I(), r.lineTo(me, te), r.lineTo(F(0), te), r.closePath(), r.fillStyle = he, r.fill(), A && (I(A.openedAt), r.lineTo(me, de(A.price)), r.lineTo(F(A.openedAt), de(A.price)), r.closePath(), r.fillStyle = `rgba(${fe},.4)`, r.fill()), r.lineJoin = r.lineCap = "round";
			for (let [e, t, n] of [
				[
					18,
					pe,
					.18
				],
				[
					10,
					pe,
					.25
				],
				[
					5,
					pe,
					1
				],
				[
					1.6,
					"#fff",
					.8
				]
			]) I(), r.globalAlpha = n, r.lineWidth = e, r.strokeStyle = t, r.stroke();
			r.globalAlpha = 1;
			let R = (t, n, a, o, s = !1) => {
				let c = xT(de(t), le - 12, P + 14);
				s ? (r.globalAlpha = e ? .35 : .3 + .12 * Math.sin(N / 160), r.lineWidth = 12, r.strokeStyle = n, r.beginPath(), r.moveTo(0, c), r.lineTo(i, c), r.stroke(), r.globalAlpha = 1) : r.setLineDash([7, 7]), r.lineWidth = s ? 3 : 2, r.strokeStyle = n, r.beginPath(), r.moveTo(0, c), r.lineTo(i, c), r.stroke(), r.setLineDash([]), ST(r, a, 12, c + o * 13, s ? 17 : 13, n, "left");
			};
			if (A) {
				let e = A.side === "up";
				R(A.price, "#ffffffc0", e ? "You bought here" : "You shorted here", O >= A.price ? 1 : -1);
				let r = A.price * dS;
				!e && r < n * 1.1 && R(r, "#ff6161", "Your short ends here", -1), M && M.price > t && M.price < n && R(M.price, `rgb(${bT})`, M.text, e ? -1 : 1, !0);
			}
			for (let e of k) for (let [t, n] of [[e.openedAt, e.price], [e.closedAt, e.closedPrice]]) {
				if (t === void 0 || n === void 0) continue;
				let [a, o] = [F(t), de(n)], s = t === e.closedAt && n === e.closedPrice;
				r.fillStyle = e.side === "up" ? "#5fd0b4" : "#ff6161";
				let c = e.side === "up" ? 1 : -1;
				if (r.beginPath(), s ? r.arc(a, o, 5, 0, Math.PI * 2) : (r.moveTo(a, o + c * 7), r.lineTo(a - 7, o + c * 18), r.lineTo(a + 7, o + c * 18), r.closePath()), r.fill(), e.mine && s && e.won !== void 0 && t !== 100) {
					let t = e.won - e.amount;
					ST(r, t > 0 ? `+${t}` : String(t), xT(a, 24, i - 60), o + 17, 14, t > 0 ? `rgb(${vT})` : t < 0 ? `rgb(${yT})` : "#fff");
				}
				e.mine || ee - t > 8 || t === 100 || ST(r, `${e.name} ${s ? "out" : e.side === "up" ? "bought" : "shorted"}`, xT(a, 46, i - 60), o + c * 29, 13);
			}
			let z = A ? xT(parseFloat(j) / 100, 0, 1) : 0;
			if (T.open && !e && z > .1 && Math.random() < ae * (10 + z * 40) && S(1, z > .5 ? bT : vT, 140), m > 0 && !e) {
				let e = 1 - m;
				r.globalAlpha = m, r.strokeStyle = `rgb(${h})`;
				for (let [t, n] of [[1, 9], [.65, 4]]) r.lineWidth = n * m, r.beginPath(), r.arc(me, L, 22 + Math.sqrt(e) * 150 * t, 0, Math.PI * 2), r.stroke();
				r.globalAlpha = 1;
			}
			C(r, ae, "spark");
			let ge = D[Math.max(0, D.length - 5)], _e = xT(Math.log(O / ge) * 4, -1, 1);
			_ += (_e - _) * (1 - Math.exp(-ae * 7)), Math.abs(_e) > .08 && (u = _e > 0 ? "bull" : "bear"), u !== l && !d && (d = 1), d && (d = e ? 0 : Math.max(0, d - ae * 3.6)) < .5 && (l = u);
			let B = e ? .4 : N % 900 / 900, ve = 24 + z * 5 + (e ? 0 : m * 6);
			(function(e, t, n, r, i) {
				let a = e.createRadialGradient(t, n, 0, t, n, r);
				a.addColorStop(.3, `rgba(${i},.55)`), a.addColorStop(1, `rgba(${i},0)`), e.fillStyle = a, e.fillRect(t - r, n - r, r * 2, r * 2);
			})(r, me, L, ve * 2.1, fe), r.globalAlpha = (1 - B) * .8, r.strokeStyle = pe, r.lineWidth = 4, r.beginPath(), r.arc(me, L, ve + 8 + B * 24, 0, Math.PI * 2), r.stroke(), r.globalAlpha = 1, r.save(), r.translate(me, L - (e ? 0 : Math.abs(Math.sin(N / 210)) * 3)), r.rotate(e ? 0 : -_ * .4);
			let ye = Math.sin(d * Math.PI);
			r.scale(Math.max(.06, Math.abs(Math.cos(d * Math.PI))) * (1 + ye * .25), 1 + ye * .25), c(r, l, ve), r.restore(), A && ST(r, j, Math.min(me, i - 44), L - ve * 1.4 - 18 < le - 26 ? L + ve + 24 : L - ve * 1.4 - 18, 27 + z * 9, z > .5 ? `rgb(${bT})` : pe), C(r, ae, "coin", E);
		}
	};
}
// new-games/shack-street/StatBoxes.vue?vue&type=script&setup=true&lang.ts
var wT = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, TT = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", ET = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", eE = "-mx-2 text-[11px] flat:text-[9.5px] leading-tight whitespace-nowrap font-bold text-black/60", tE = /* @__PURE__ */ Ea({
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
		return (n, r) => (K(), q("div", wT, [
			J("div", { class: F([TT, "bg-yellowy"]) }, [ra((K(), q("span", {
				class: F(ET),
				style: se(t(e.coins.toLocaleString("en-CA")))
			}, [Y(oC, {
				name: "coin",
				class: "size-[0.83em]"
			}), X(B(e.coins.toLocaleString("en-CA")), 1)], 4)), [[W(nh), e.coins]]), J("span", { class: F(eE) }, "your coins")]),
			(K(), Tl(Eo(e.goals ? "button" : "div"), {
				type: e.goals && "button",
				class: F([[TT, e.goals && "active:translate-y-0.5"], "bg-white"]),
				"aria-label": e.goals && `Milestones: ${e.goals}. Best trade: ${e.best || "none yet"}`,
				onClick: r[0] ||= (t) => e.goals && n.$emit("goals")
			}, {
				default: na(() => [ra((K(), q("span", {
					class: F(ET),
					style: se(t(e.best))
				}, [Y(oC, {
					name: "trophy",
					class: "size-[0.83em]"
				}), X(B(e.best || "–"), 1)], 4)), [[W(nh), e.best]]), J("span", { class: F(eE) }, B(e.goals ? `best · ${e.goals} goals` : "best trade"), 1)]),
				_: 1
			}, 8, [
				"type",
				"class",
				"aria-label"
			])),
			J("button", {
				type: "button",
				class: F([TT, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[1] ||= (e) => n.$emit("club")
			}, [J("span", {
				class: F(ET),
				style: se(t(`#${e.place}`))
			}, [Y(oC, {
				name: "crown",
				class: "size-[0.83em]"
			}), X(B(e.place ? `#${e.place}` : "–"), 1)], 4), J("span", { class: F(eE) }, B(e.place ? `of ${e.of} this week` : "this week"), 1)])
		]));
	}
}), nE = { class: "text-xs font-bold text-white/80 max-lg:[@media(max-height:600px)]:hidden" }, rE = {
	"data-price": "",
	class: "pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] tabular-nums [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill] lg:text-6xl"
}, iE = { class: "flex justify-center gap-1.5 text-sm font-black tabular-nums" }, aE = { class: "relative" }, oE = {
	key: 0,
	class: "mt-1.5",
	role: "status"
}, sE = { class: "font-bold opacity-70" }, cE = { class: "flex w-full max-w-xs items-center gap-3 rounded-2xl border-[3px] border-black bg-yellowy p-3 text-black shadow-cartoon" }, lE = { class: "flex size-13 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white" }, uE = { class: "min-w-0 leading-tight" }, dE = { class: "block text-xs font-black uppercase" }, fE = { class: "block pt-[0.15em] font-tusker-7600 text-2xl leading-[1.1] uppercase" }, pE = { class: "block text-xs font-bold" }, mE = { class: "max-h-full w-full max-w-xs overflow-hidden rounded-2xl border-[3px] border-black bg-white p-3 text-center shadow-cartoon" }, hE = { class: "mt-1 space-y-1" }, gE = { class: "truncate" }, _E = {
	key: 0,
	class: "text-sm font-bold"
}, vE = {
	key: 0,
	class: "mt-2 border-t-2 border-black/10 pt-1.5 text-left text-xs leading-tight font-bold"
}, yE = { class: "font-black" }, bE = {
	class: "mt-1 block h-2 overflow-hidden rounded-full bg-black/10",
	"aria-hidden": "true"
}, xE = {
	key: 0,
	class: "flex gap-1.5 overflow-x-auto pb-2 max-lg:absolute max-lg:inset-x-3 max-lg:bottom-full",
	"aria-label": "Who's in"
}, SE = ["disabled"], CE = { class: "block pt-[0.12em] text-2xl leading-[1.15]" }, wE = { class: "-mt-[0.2em] flex items-center justify-center gap-2 pt-[0.32em] text-6xl leading-[1.1] tabular-nums" }, TE = { class: "block text-lg leading-tight tabular-nums" }, EE = { "data-roi": "" }, eD = { class: "leading-tight font-bold" }, tD = { class: "grid h-18 shrink-0 grid-cols-2 gap-2" }, nD = [
	"aria-pressed",
	"disabled",
	"data-key",
	"onClick"
], rD = { class: "block pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] whitespace-nowrap uppercase max-[359px]:text-2xl flat:text-2xl" }, iD = { class: "block text-xs leading-tight font-bold max-[359px]:text-[0.68rem]" }, aD = {
	key: 2,
	class: "font-bold"
}, oD = "shack-street-peep", sD = /* @__PURE__ */ Ea({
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
		], r = e, i = t, a = /* @__PURE__ */ U(), o = /* @__PURE__ */ U(cS[0]), s = /* @__PURE__ */ U(0), c = /* @__PURE__ */ U(100), l = /* @__PURE__ */ U("loading"), u = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(0), f = /* @__PURE__ */ U(!1), p = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(0), h = /* @__PURE__ */ U(), g = /* @__PURE__ */ U(), _ = /* @__PURE__ */ U(), v = /* @__PURE__ */ U(""), y = /* @__PURE__ */ U(), b = /* @__PURE__ */ U(), x = /* @__PURE__ */ U(), S = /* @__PURE__ */ U(), C = /* @__PURE__ */ U(), w = /* @__PURE__ */ U(), T = /* @__PURE__ */ U(0), E = /* @__PURE__ */ U(0), D = /* @__PURE__ */ U(!1), ee = /* @__PURE__ */ U(0), O = /* @__PURE__ */ U(0), k = /* @__PURE__ */ U(), A = /* @__PURE__ */ U(), j = /* @__PURE__ */ U(!1), M = /* @__PURE__ */ U(), N = /* @__PURE__ */ U(), te = vm(), ne = CT(window.matchMedia("(prefers-reduced-motion: reduce)").matches), re = e_(), ie = 0, ae = 0, oe = 1e400, ce = 0, le = 0, P = 0, ue = 0, de = "down", fe, pe = 2, I = 16, me, L = 1, he = [], R = 0, z = 0, ge = 0, _e = 0, ve = 0, ye = 0, be = 0, xe = 0, V = 0, Se = 0, Ce = !1, we = !1, Te = td(() => a.value?.prices.at(-1) ?? 100), Ee = td(() => a.value?.trades.find((e) => e.mine && e.closedAt === void 0)), et = (e) => e.won ?? mS(e.side, e.amount, e.price, Te.value), tt = td(() => Ee.value ? et(Ee.value) : 0), nt = td(() => {
			let e = Ee.value;
			return e ? `${lt(Math.round((tt.value / e.amount - 1) * 100))}%` : "";
		}), rt = td(() => {
			let e = Ee.value;
			if (!e || tt.value <= e.amount) return 0;
			let t = tt.value / e.amount;
			return t >= 2 ? 4 : t >= 1.5 ? 3 : t >= 1.25 ? 2 : 1;
		}), it = td(() => {
			let e = a.value?.trades.filter((e) => e.mine) ?? [];
			return {
				trades: e.length,
				profit: e.reduce((e, t) => e + et(t) - t.amount, 0)
			};
		}), at = td(() => te?.records[sS.title]?.text ?? ""), ot = td(() => (te?.data?.week.findIndex((e) => e.mine) ?? -1) + 1), st = td(() => Math.round((Te.value / 100 - 1) * 100)), ct = td(() => ({
			ticker: SS(a.value?.day ?? 0),
			name: CS(a.value?.day ?? 0)
		})), lt = (e) => e > 0 ? `+${e}` : String(e), ut = td(() => {
			let e = a.value;
			if (!e) return [];
			let t = e.trades.filter((t) => t.closedAt === void 0 || t.closedAt > e.prices.length - 17);
			return t.some((e) => !e.mine) ? t.sort((e, t) => Number(e.closedAt !== void 0) - Number(t.closedAt !== void 0) || Number(t.mine) - Number(e.mine)) : [];
		}), H = td(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of a.value?.trades ?? []) {
				let n = t.mine ? "You" : t.name, r = e.get(n) ?? {
					name: n,
					mine: t.mine,
					profit: 0
				};
				r.profit += et(t) - t.amount, e.set(n, r);
			}
			return [...e.values()].sort((e, t) => t.profit - e.profit).map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 3 || e.mine);
		}), dt = td(() => A.value && TS.filter((e) => tC(e, A.value) >= e.need).length), ft = td(() => {
			let e = A.value;
			if (!e) return;
			let t = (t) => tC(t, e) / t.need;
			return TS.filter((e) => t(e) < 1).map((e) => ({
				title: e.title,
				detail: e.detail,
				part: t(e)
			})).sort((e, t) => t.part - e.part)[0];
		});
		async function pt() {
			let e = (e) => [...nC(e), ...e.secret ? [eC.id] : []];
			try {
				let t = await r.api.progress?.();
				if (!t) return;
				if (A.value) {
					let n = e(A.value);
					he.push(...e(t).filter((e) => !n.includes(e) && !he.includes(e)));
				}
				A.value = t;
			} catch {}
		}
		function mt() {
			if (!he.length || M.value || g.value || O.value || Ee.value || j.value || D.value) return;
			let e = [...TS, ES].filter((e) => he.includes(e.id)), t = ++ge;
			e.length > 1 ? M.value = {
				key: t,
				over: `${e.length} milestones!`,
				title: e.at(-1).title,
				text: `Also ${e.slice(0, -1).map((e) => e.title).join(", ")}. ${e.length} free Shack Packs wait in your binder`
			} : e[0] ? M.value = {
				key: t,
				over: "Milestone!",
				title: e[0].title,
				text: e[0].id === ES.id ? "His card waits in your binder" : "A free Shack Pack waits in your binder"
			} : M.value = {
				key: t,
				over: "Secret mission!",
				title: eC.title,
				text: eC.detail
			}, he = e.length ? he.filter((e) => e === eC.id) : [], N.value?.burst(.5, .42, 220), re.win(!0), [
				523,
				659,
				784,
				1047
			].forEach((e, t) => re.tone(e, e, .2, .09, "triangle", t * .09)), i("feel", "success"), clearTimeout(R), R = window.setTimeout(() => M.value = void 0, e.length > 1 ? 3600 : 2600);
		}
		function ht(e) {
			g.value = {
				key: ++ge,
				text: e
			}, clearTimeout(_e), _e = window.setTimeout(() => g.value = void 0, 1400);
		}
		function gt(e) {
			O.value || Math.random() >= .3333333333333333 || (O.value = ++ue, de = e, g.value = void 0, function(e, t) {
				for (let [n, r, i, a, o] of Tw[t].voice) e.tone(r, i, a, o, "sawtooth", n / 1e3), e.tone(r * 1.5, i * 1.5, a, o * .45, "square", n / 1e3);
			}(re, e), i("feel", "success"), clearTimeout(P), P = window.setTimeout(() => O.value = 0, Ew));
		}
		function _t() {
			D.value = !1, localStorage.removeItem(`nullos.games.seen.${oD}`), ee.value++;
		}
		function vt() {
			p.value = !0, clearTimeout(ye), ye = window.setTimeout(() => p.value = !1, 600);
		}
		function yt(e) {
			let t = e.won - e.amount;
			if (te?.refresh(), pt(), vt(), re.hush(), t > 0) {
				m.value++;
				let n = e.won / e.amount;
				ht(L < .75 ? `Diamond hands! +${t}` : m.value > 2 ? `${m.value} in a row! +${t}` : `Sold! +${t}`), ne.pay(Math.min(26, 7 + Math.round((n - 1) * 26))), N.value?.burst(.5, .4, Math.min(320, 40 + n * 60)), n >= 1.5 && eh(y.value, 14), re.win(n >= 1.4);
				for (let e = 0; e < 8; e++) re.tone(1250 + e * 60, 1500 + e * 60, .05, .05, "triangle", .6 + e * .05);
				i("feel", "success"), e.closedAt < 92 && (fe = {
					at: e.closedAt,
					price: e.closedPrice,
					side: e.side,
					day: a.value.day
				});
			} else m.value = 0, e.forced ? (ht(e.side === "down" ? "Short squeezed!" : "Wiped out!"), eh(y.value, 16), re.lose(), i("feel", "error")) : (re.tone(300, 140, .35, .12), i("feel", "light"));
		}
		function bt(e, t) {
			let n = a.value;
			if (n && e.serverNow < n.serverNow) return;
			let r = performance.now();
			oe *= 1.02, r - t <= oe && (oe = r - t, ae = e.serverNow - (t + r) / 2, !n || Math.abs(ae - ie) > 1e3) && (ie = ae);
			let i = Ee.value, o = n?.day !== e.day;
			o && (c.value = n ? 100 : e.prices.at(-1), _.value = void 0, v.value = "", fe = void 0, ne.reset(), n && pt()), a.value = e;
			let s = [...e.yesterday, ...e.trades], l = e.prices.length - 1;
			if (n && !o && !document.hidden) for (let t = Math.max(n.prices.length, l - 3); t <= l; t++) {
				let n = e.prices[t] / e.prices[t - 1];
				n > 1.2 || n < .8 ? xt(t, n > 1) : t === l && re.tone(n > 1 ? 620 : 380, n > 1 ? 760 : 310, .06, Ee.value ? .07 : .03);
			}
			let u = Ee.value;
			u && u.id !== i?.id && (le = bS.filter((e) => tt.value / u.amount >= e.at).length, L = 1, fe = void 0);
			let d = i && s.find((e) => e.id === i.id && e.closedAt !== void 0);
			if (d && yt(d), fe && !Ee.value && l >= fe.at + 7) {
				let t = Math.round((e.prices[l] / fe.price - 1) * 100);
				(fe.side === "up" ? t <= -8 : t >= 8) && (ht(`Good call! It ${t < 0 ? "fell" : "rose"} ${Math.abs(t)}% since`), re.win()), fe = void 0;
			}
		}
		function xt(e, t) {
			_.value = {
				key: e,
				text: function(e, t, n) {
					let r = SS(e), i = xS[r][n ? "up" : "down"];
					return `${r} ${i[(e * 7 + t * 5) % i.length]}`;
				}(a.value.day, e, t),
				up: t
			}, clearTimeout(ve), ve = window.setTimeout(() => _.value = void 0, 3200);
			let n = Ee.value && Ee.value.side === "up" === t;
			eh(y.value, Ee.value ? 14 : 5), ne.jolt(t), t ? [
				523,
				659,
				784
			].forEach((e, t) => re.tone(e, e * 1.2, .14, .12, "square", t * .06)) : re.tone(420, 60, .5, .2, "sawtooth"), Ee.value && i("feel", n ? "success" : "error");
		}
		async function St() {
			if (!(Ce || document.hidden)) {
				Ce = !0, Se = performance.now();
				try {
					let e = performance.now();
					bt(await r.api.state(), e), we && (v.value = ""), we = !1;
				} catch (e) {
					we = !0, v.value = e.message;
				} finally {
					Ce = !1;
				}
			}
		}
		async function Ct(e) {
			if (f.value || p.value || !a.value) return;
			re.unlock(), f.value = !0, v.value = "", we = !1, i("feel", "light");
			let t = Ee.value;
			try {
				let t = performance.now();
				bt(await e(), t);
			} catch (e) {
				await St(), Ee.value?.id === t?.id && (v.value = e.message);
			} finally {
				f.value = !1, te?.refresh();
			}
		}
		async function wt(e) {
			if (v.value = te?.refuse(o.value) ?? "", v.value) return i("feel", "error");
			await Ct(() => r.api.open(e, o.value, s.value || void 0)), Ee.value && (vt(), e === "up" ? re.tone(300, 900, .18, .14) : re.tone(700, 240, .18, .14), gt(e));
		}
		function Tt() {
			let e = Ee.value;
			e && l.value === "open" && Ct(() => r.api.close(e.id));
		}
		function Et(e, t) {
			mt();
			let n = a.value;
			if (!n) return;
			ie += (ae - ie) * (1 - Math.exp(-t / 400));
			let r = e + ie, o = r >= n.openAt && r < n.closeAt;
			if (l.value === "open" && !o) {
				for (let e of [
					0,
					.22,
					.44
				]) re.tone(1300, 1250, .5, .12, "triangle", e);
				re.hush(), vt();
			}
			l.value = o ? "open" : "closed", ce = Math.min(100, Math.max(n.prices.length - 1, (r - n.openAt) / 500)), c.value += (Te.value - c.value) * (1 - Math.exp(-t / 110));
			let s = Math.max(0, Math.ceil(((o ? n.closeAt : n.nextAt) - r) / 1e3));
			o && s !== d.value && s <= 5 && re.tone(660, 660, .09, .12), d.value = s;
			let m = o && ce > 70;
			if (m && !u.value && (ht("Rush hour!"), [
				440,
				554,
				659,
				880
			].forEach((e, t) => re.tone(e, e, .14, .12, "square", t * .08))), u.value = m, o && h.value && !f.value && !p.value) {
				let e = h.value;
				h.value = void 0, Ee.value || wt(e);
			}
			if (!o) return;
			let g = Ee.value;
			if (!g) return;
			let _ = pS(g.side, g.price, c.value), v = _ * (1 - uS);
			L = Math.min(L, _), re.hum(150 * Math.min(4, Math.max(.5, _)), .035);
			let b = bS[le];
			if (b && v >= b.at) {
				let e = 440 * 1.122 ** le++;
				[
					1,
					1.26,
					1.5,
					2
				].forEach((t, n) => re.tone(e * t, e * t, .32, .08, "triangle", n * .045)), ne.smash(le > 1), eh(y.value, 6), O.value || ht(b.shout), i("feel", "success");
			}
			let x = g.side === "down" ? c.value / g.price > 1.3 : _ < .4;
			(u.value || _ > 1.4 || x) && e > z && (z = e + (x ? 420 : 750), re.heartbeat(), i("feel", "light"));
		}
		function en(e) {
			be = requestAnimationFrame(en);
			let t = Math.min(100, Math.max(0, e - V));
			V = e, Et(e, t);
			let n = k.value, r = n?.getContext("2d");
			if (!n || !r) return;
			t > 0 && t < 100 && (I += (t - I) * .05), I > 24 && pe > 1.4 && (pe = Math.max(1.4, pe - .3), I = 16);
			let i = Math.min(pe, window.devicePixelRatio || 1), o = Math.round(n.clientWidth * i), s = Math.round(n.clientHeight * i);
			(n.width !== o || n.height !== s) && (n.width = o, n.height = s), r.setTransform(i, 0, 0, i, 0, 0);
			let d = yS(), f = d ? 14 : (x.value?.offsetHeight ?? 0) - (S.value?.offsetHeight ?? 0) + 2;
			T.value = d || Ee.value ? f : x.value?.offsetHeight ?? 0, E.value = d ? 0 : (b.value?.offsetHeight ?? 0) - (C.value?.offsetTop ?? 0);
			let p = Ee.value, m = p && bS[le], h = m && function(e, t, n) {
				let r = n / (1 - uS), i = t * (e === "up" ? r : 2 - r);
				return i > 0 ? i : void 0;
			}(p.side, p.price, m.at);
			ne.draw(r, n.clientWidth, n.clientHeight, i, t, {
				ticker: ct.value.ticker,
				prices: a.value?.prices ?? [],
				tick: ce,
				price: c.value,
				trades: a.value?.trades ?? [],
				mine: p,
				roi: nt.value,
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
		function tn() {
			let e = a.value, t = e && performance.now() + ie >= e.nextAt;
			performance.now() - Se >= (t ? 200 : l.value === "closed" ? 1e3 : 350) && St();
		}
		function nn() {
			document.hidden ? (re.hush(), h.value = void 0) : St();
		}
		function rn() {
			me?.(), me = _S(xw[ct.value.ticker].sky[0]);
		}
		return la(() => ct.value.ticker, rn), ho(() => {
			if (rn(), r.shack) {
				let e = new Image();
				e.onload = () => ne.build(e), e.src = r.shack;
			}
			r.peep && (new Image().src = r.peep), St(), pt(), be = requestAnimationFrame(en), xe = window.setInterval(tn, 60), document.addEventListener("visibilitychange", nn);
		}), vo(() => {
			me?.(), cancelAnimationFrame(be), clearInterval(xe);
			for (let e of [
				_e,
				ve,
				ye,
				P,
				R
			]) clearTimeout(e);
			document.removeEventListener("visibilitychange", nn), re.close();
		}), (t, r) => (K(), q("div", {
			ref_key: "root",
			ref: b,
			class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#12082f] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
		}, [
			J("div", {
				ref_key: "bar",
				ref: x,
				class: "relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white"
			}, [(K(), Tl(Tg, {
				key: ee.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: W(re),
				game: {
					...W(sS),
					id: oD
				},
				"how-to": n,
				quiet: !!Ee.value
			}, {
				default: na(() => [rs(t.$slots, "header", {}, () => [r[7] ||= J("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Shack Street", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), J("div", {
				ref_key: "boxes",
				ref: S,
				class: F(["transition-opacity duration-300", Ee.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [W(te)?.data ? (K(), Tl(tE, {
				key: 0,
				coins: W(te).coins,
				best: at.value,
				place: ot.value,
				of: W(te).data.week.length,
				goals: A.value && `${dt.value}/${W(TS).length}`,
				onClub: r[0] ||= (e) => D.value = !0,
				onGoals: r[1] ||= (e) => j.value = !0
			}, null, 8, [
				"coins",
				"best",
				"place",
				"of",
				"goals"
			])) : Z("", !0)], 2)], 512),
			D.value && W(te) ? (K(), Tl(eg, {
				key: 0,
				club: W(te),
				onClose: r[2] ||= (e) => D.value = !1,
				onHowTo: _t
			}, null, 8, ["club"])) : Z("", !0),
			j.value && A.value ? (K(), Tl(wC, {
				key: 1,
				progress: A.value,
				card: e.card,
				onClose: r[3] ||= (e) => j.value = !1
			}, null, 8, ["progress", "card"])) : Z("", !0),
			Y(ig, { keys: "↑ to buy, ↓ to short, Space to close" }),
			J("div", {
				ref_key: "box",
				ref: y,
				class: "overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black"
			}, [
				J("canvas", {
					ref_key: "canvas",
					ref: k,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": "Price chart, with a bull on the tip of the line while it climbs, and a bear while it falls"
				}, null, 512),
				a.value ? (K(), q("div", {
					key: 0,
					ref_key: "label",
					ref: w,
					class: "pointer-events-none absolute inset-x-0 text-center text-white transition-[top] duration-300",
					style: se({ top: `${T.value}px` })
				}, [
					J("p", nE, B(ct.value.name), 1),
					J("p", rE, B(ct.value.ticker) + " " + B(c.value.toFixed(1)), 1),
					J("p", iE, [J("span", {
						class: F(["min-w-14 rounded-full px-2 text-black", st.value > 0 ? "bg-greeny" : st.value < 0 ? "bg-reddy" : "bg-white"]),
						"aria-label": "Change today"
					}, B(lt(st.value)) + "%", 3), l.value === "open" ? ra((K(), q("span", {
						key: 0,
						class: F(["relative overflow-hidden rounded-full px-2.5", u.value ? "bg-reddy text-black" : "bg-white/20"])
					}, [J("span", {
						class: "absolute inset-0 origin-left bg-white/25",
						style: se({
							transform: `scaleX(${d.value * 1e3 / W(lS)})`,
							transition: "transform 1s linear"
						})
					}, null, 4), J("span", aE, B(u.value ? `Rush hour! ${d.value}` : `Closes in ${d.value}`), 1)], 2)), [[W(nh), u.value ? d.value : 0]]) : Z("", !0)]),
					it.value.trades ? (K(), q("p", oE, [ra((K(), q("span", {
						"data-run": "",
						class: F(["inline-block rounded-full border-[3px] border-black px-3 text-base leading-[1.45] font-black text-black tabular-nums", it.value.profit > 0 ? "bg-greeny" : it.value.profit < 0 ? "bg-reddy" : "bg-white"])
					}, [X("Your run " + B(lt(it.value.profit)), 1), J("span", sE, " · " + B(it.value.trades) + " " + B(it.value.trades === 1 ? "trade" : "trades"), 1)], 2)), [[W(nh), it.value.trades]])])) : Z("", !0),
					_.value && l.value === "open" ? ra((K(), q("p", {
						key: _.value.key,
						class: F(["mx-auto mt-1.5 w-fit max-w-[94%] rounded-xl px-3 py-1 text-sm leading-tight font-black text-black", _.value.up ? "bg-greeny" : "bg-reddy"]),
						"aria-live": "polite"
					}, [X(B(_.value.text) + "! ", 1)], 2)), [[W(nh), _.value.key]]) : Z("", !0)
				], 4)) : Z("", !0),
				g.value ? (K(), q("p", {
					key: g.value.key,
					class: "pointer-events-none absolute inset-x-2 top-[47%] z-20 text-center",
					"aria-live": "polite"
				}, [ra((K(), q("span", { class: F(["inline-block pt-[0.25em] font-tusker-7600 leading-[1.1] text-yellowy uppercase [-webkit-text-stroke:9px_#000] [paint-order:stroke_fill]", g.value.text.length > 16 ? "text-3xl" : "text-5xl"]) }, [X(B(g.value.text), 1)], 2)), [[W(nh), g.value.key]])])) : Z("", !0),
				J("div", {
					class: "pointer-events-none absolute inset-x-0 z-10 overflow-hidden",
					style: se({
						top: `${T.value + 40}px`,
						bottom: `${Math.max(0, E.value - 16)}px`
					})
				}, [O.value ? (K(), Tl(cT, {
					key: O.value,
					side: W(de),
					photo: e.peep
				}, null, 8, ["side", "photo"])) : Z("", !0)], 4),
				M.value ? (K(), q("div", {
					key: M.value.key,
					class: "pointer-events-none absolute inset-x-3 top-[36%] z-30 flex justify-center",
					role: "status"
				}, [ra((K(), q("div", cE, [J("span", lE, [Y(oC, {
					name: "trophy",
					class: "size-7"
				})]), J("span", uE, [
					J("b", dE, B(M.value.over), 1),
					J("span", fE, B(M.value.title), 1),
					J("span", pE, B(M.value.text), 1)
				])])), [[W(nh), M.value.key]])])) : Z("", !0),
				Y(rh, {
					ref_key: "confetti",
					ref: N
				}, null, 512),
				l.value === "closed" && a.value && !O.value && !M.value ? (K(), q("div", {
					key: 3,
					class: "absolute inset-x-3 flex items-center justify-center",
					style: se({
						top: `${T.value + (w.value?.offsetHeight ?? 70) + 4}px`,
						bottom: `${E.value + 8}px`
					})
				}, [J("div", mE, [
					r[8] ||= J("h2", { class: "pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase" }, "Closing bell!", -1),
					J("ol", hE, [(K(!0), q(G, null, ns(H.value, (e) => (K(), q("li", {
						key: e.name,
						class: F(["flex justify-between rounded-lg px-2.5 py-0.5 text-sm font-black", e.mine ? "bg-yellowy" : "bg-black/5"])
					}, [J("span", gE, B(e.place) + ". " + B(e.name), 1), J("span", { class: F(["tabular-nums", e.profit > 0 ? "text-emerald-700" : "text-red-700"]) }, B(lt(e.profit)), 3)], 2))), 128)), H.value.length ? Z("", !0) : (K(), q("li", _E, "Nobody traded today."))]),
					ft.value ? (K(), q("p", vE, [
						J("b", yE, "Next: " + B(ft.value.title) + ".", 1),
						X(" " + B(ft.value.detail) + " ", 1),
						J("span", bE, [J("span", {
							class: "block h-full origin-left rounded-full bg-greeny",
							style: se({ transform: `scaleX(${ft.value.part})` })
						}, null, 4)])
					])) : Z("", !0)
				])], 4)) : Z("", !0)
			], 512),
			J("div", {
				ref_key: "panel",
				ref: C,
				class: "relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4"
			}, [
				Y(ah, { text: v.value }, null, 8, ["text"]),
				ut.value.length ? (K(), q("ul", xE, [(K(!0), q(G, null, ns(ut.value, (e) => (K(), q("li", {
					key: e.id,
					class: F(["shrink-0 rounded-xl px-2 py-0.5 text-center text-xs leading-tight font-bold tabular-nums", [et(e) > e.amount ? "bg-greeny" : "bg-reddy", e.closedAt !== void 0 && "opacity-50"]])
				}, [
					X(B(e.mine ? "You" : e.name), 1),
					r[9] ||= J("br", null, null, -1),
					X(" " + B(e.side === "up" ? "▲" : "▼") + " " + B(lt(et(e) - e.amount)), 1)
				], 2))), 128))])) : Z("", !0),
				J("div", { class: F(["mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:p-2.5 lg:h-52 flat:h-48", Ee.value && l.value === "open" ? "max-lg:border-transparent" : "max-lg:border-black max-lg:bg-white max-lg:shadow-cartoon"]) }, [Ee.value && l.value === "open" ? (K(), q("button", {
					key: 0,
					type: "button",
					class: F(["min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5", [
						"bg-reddy",
						"bg-greeny",
						"bg-yellowy",
						"bg-orangey",
						"bg-pinky"
					][rt.value]]),
					disabled: f.value || p.value,
					"data-key": "Space",
					onPointerdown: am(Tt, ["prevent"]),
					onClick: Tt
				}, [
					J("span", CE, B(f.value ? "Selling…" : Ee.value.side === "up" ? "Sell for" : "Close short for"), 1),
					ra((K(), q("span", wE, [Y(oC, {
						name: "coin",
						class: "size-11"
					}), X(B(tt.value), 1)])), [[W(nh), rt.value]]),
					J("span", TE, [J("span", EE, B(nt.value), 1), X(" on " + B(Ee.value.amount) + B(Ee.value.target ? ` · Auto +${Ee.value.target}%` : ""), 1)])
				], 42, SE)) : a.value ? (K(), q(G, { key: 1 }, [
					J("p", eD, B(l.value === "closed" ? `Opens in ${d.value}. Get in early?` : "Will it go up or down?"), 1),
					Y(Tm, {
						modelValue: o.value,
						"onUpdate:modelValue": r[4] ||= (e) => o.value = e,
						auto: s.value,
						"onUpdate:auto": [r[5] ||= (e) => s.value = e, r[6] ||= (e) => i("feel", "light")],
						bets: W(cS),
						disabled: f.value,
						autos: W(fS),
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
					J("div", tD, [(K(), q(G, null, ns([{
						side: "up",
						name: "Buy",
						hint: "Wins if it goes up",
						color: "bg-greeny"
					}, {
						side: "down",
						name: "Short",
						hint: "Wins if it goes down",
						color: "bg-reddy"
					}], (e) => J("button", {
						key: e.side,
						type: "button",
						class: F(["rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50", [e.color, h.value && h.value !== e.side && "opacity-40"]]),
						"aria-pressed": h.value === e.side,
						disabled: l.value === "open" && (f.value || p.value),
						"data-key": e.side === "up" ? "ArrowUp" : "ArrowDown",
						onClick: (t) => l.value === "open" ? wt(e.side) : function(e) {
							if (re.unlock(), v.value = h.value === e ? "" : te?.refuse(o.value) ?? "", v.value) return i("feel", "error");
							h.value = h.value === e ? void 0 : e, re.tone(330, h.value ? 620 : 220, .1), i("feel", "light");
						}(e.side)
					}, [J("span", rD, B(e.name) + " " + B(e.side === "up" ? "▲" : "▼"), 1), J("span", iD, B(h.value === e.side ? `In for ${o.value}! Tap to cancel` : e.hint), 1)], 10, nD)), 64))])
				], 64)) : v.value ? Z("", !0) : (K(), q("p", aD, "Loading…"))], 2)
			], 512)
		], 512));
	}
});
// new-games/split-the-g/backdrop.ts
function cD(e) {
	let t = [document.documentElement, document.body], n = t.map((e) => e.style.backgroundColor);
	if (window.innerWidth < 1024) for (let n of t) n.style.backgroundColor = e;
	return () => t.forEach((e, t) => e.style.backgroundColor = n[t]);
}
var lD = window.matchMedia("(min-width: 64rem), (orientation: landscape) and (max-height: 30rem)"), uD = () => lD.matches, dD = {
	id: "split-the-g",
	title: "Split the G",
	route: "/split-the-g"
}, fD = 88.7, pD = 1e3, mD = 84, hD = 7e3, gD = 180, _D = 500, vD = (e, t, n) => {
	let r = Math.max(0, Math.min(1, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, yD = [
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
], bD = 577, xD = 75, SD = 15 / xD, CD = (e) => Math.max(.03, Math.tan(e * Math.PI / 180)), wD = yD.map(function({ name: e, base: t, cone: n = 0, belly: r = [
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
	let o = (e) => t + n * e + r[0] * vD(r[1], r[2], e) + i[0] * vD(i[1], i[2], e) + a[0] * Math.exp(-(((e - a[1]) / a[2]) ** 2)), s = Array.from({ length: xD }, (e, t) => (t + .5) / xD), c = Math.sqrt(bD / s.reduce((e, t) => e + Math.PI * o(t) ** 2 * SD, 0)), l = (e) => c * o(Math.max(0, Math.min(1, e / 15))), u = s.map((e) => c * o(e)), d = u.reduce((e, t) => [...e, e.at(-1) + Math.PI * t * t * SD], [0]), f = l(15);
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
			let t = Math.max(0, Math.min(xD, e / 100 * xD)), n = Math.min(74, Math.floor(t));
			return d[n] + (d[n + 1] - d[n]) * (t - n);
		},
		levelOf(e) {
			let t = 0;
			for (; t < 74 && d[t + 1] < e;) t++;
			return 100 * (t + (e - d[t]) / (d[t + 1] - d[t])) / xD;
		},
		surfaceOf(e, t, n = 7.5) {
			let r = CD(t), i = n;
			for (let t = 0; t < 12; t++) {
				let t = 0, n = 0;
				for (let e = 0; e < xD; e++) {
					let a = u[e], o = ((e + .5) * SD - i) / r;
					if (o >= a) continue;
					if (o <= -a) {
						t += Math.PI * a * a * SD;
						continue;
					}
					let s = Math.sqrt(a * a - o * o);
					t += (a * a * Math.acos(o / a) - o * s) * SD, n += 2 * s / r * SD;
				}
				let a = Math.max(-2, Math.min(2, (e - t) / Math.max(4, n)));
				if (i += a, Math.abs(a) < 1e-4) break;
			}
			return i;
		},
		headOf: (e, t) => 10 * (e + f * CD(t) - 15) * Math.cos(t * Math.PI / 180)
	};
}), TD = (e = 0) => wD[(e % wD.length + wD.length) % wD.length];
function ED(e, t = 0) {
	let n = e >>> 0, r = () => {
		n = n + 0x6d2b79f5 >>> 0;
		let e = n;
		return e = Math.imul(e ^ e >>> 15, e | 1), (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 2 ** 32;
	};
	return {
		shape: TD(t),
		grip: .82 + r() * .4,
		thirst: .85 + r() * .35,
		rhythm: 6.3 + r() * 2.1,
		phase: r() * Math.PI * 2,
		sway: .3 + r() * .5,
		swayRhythm: 2 + r() * 2
	};
}
var eO = (e) => ({
	ticks: 0,
	beer: e.volumeOf(fD),
	level: fD,
	middle: fD / 100 * 15,
	foam: 15 * (1 - fD / 100),
	angle: 0,
	flow: 0,
	drank: 0,
	shirt: 0,
	breath: 0,
	dry: 0,
	over: !1
}), tO = (e, t) => Math.min(mD, t / pD * 80 * e.grip);
function nO(e, t, n) {
	if (t.over) return;
	let { shape: r } = e, i = .02, a = ++t.ticks * i;
	t.letGo === void 0 ? n === 0 && t.drank > 0 && (t.letGo = 0) : t.letGo += 20, t.letGo === void 0 ? t.angle += (tO(e, n) - t.angle) * (1 - Math.exp(-.125)) : t.letGo > gD && (t.angle *= Math.exp(-.02 / .3));
	let o = t.drank > 0 ? e.sway * Math.sin(e.swayRhythm * a + e.phase) : 0, s = Math.max(0, t.angle + o);
	t.middle = r.surfaceOf(t.beer, s, t.middle);
	let c = r.headOf(t.middle, s), l = c > 0 ? 1.8 * c ** 1.5 * e.thirst * (.75 + .25 * Math.sin(e.rhythm * a)) : 0;
	t.flow = Math.min(t.beer / i, l), t.beer -= t.flow * i, t.drank += t.flow * i, t.level = r.levelOf(t.beer), t.foam = Math.max(.5, t.foam - t.flow * i * .003), t.shirt += Math.max(0, t.flow - 60) * i, t.drank > 0 && (t.breath += 20, t.dry = t.flow > 0 ? 0 : t.dry + 20, t.breath >= 7e3 || t.dry >= _D) && (t.letGo ??= 0), t.over = t.letGo !== void 0 && t.letGo > gD && t.flow === 0;
}
var rO = (e, t) => t ? e.breath >= 7e3 ? "breath" : "dry" : "you", iO = (e, t, n, r, i) => ({
	id: `split-${e}-${t}`,
	tier: n,
	title: r,
	detail: i,
	of: e,
	need: t
}), aO = [
	iO("pints", 1, "uncommon", "First Round", "Drink a pint"),
	iO("best", 80, "uncommon", "Not Bad", "Score 80%"),
	iO("pints", 7, "rare", "The Regular", "Drink 7 pints"),
	iO("best", 95, "rare", "So Close", "Score 95%"),
	iO("shares", 3, "rare", "Round on Me", "Win a share of the jackpot 3 times"),
	iO("row", 7, "epic", "Open Tab", "Drink your pint 7 days in a row"),
	iO("best", 99, "epic", "Split It!", "Score 99%"),
	iO("shapes", wD.length, "lore", "Glass Collector", `Drink from all ${wD.length} glasses`),
	iO("splits", 5, "gooner", "Master of the G", "Score 99% 5 times")
], oO = {
	id: "secret-split",
	title: "Bad Aim",
	detail: "More beer on your shirt than in your mouth"
}, sO = (e, t) => Math.min(e.need, Math.floor(t[e.of])), cO = (e) => aO.filter((t) => sO(t, e) >= t.need).map((e) => e.id), lO = {
	role: "dialog",
	"aria-label": "Milestones",
	class: "max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:rounded-3xl lg:border-b-[3px]"
}, uO = { class: "flex items-center justify-between" }, dO = { class: "pt-[0.12em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-xl" }, fO = { class: "mt-3 space-y-2" }, pO = { class: "flex items-center gap-2" }, mO = { class: "min-w-0 flex-1 leading-tight" }, hO = { class: "font-black" }, gO = { class: "block text-xs font-bold text-black/70" }, _O = { class: "shrink-0 text-sm font-black tabular-nums" }, vO = {
	key: 0,
	class: "mt-1.5 grid grid-cols-4 gap-1 text-center text-[11px] font-black",
	"aria-label": "Glasses"
}, yO = {
	key: 1,
	class: "mt-1.5 block h-2 overflow-hidden rounded-full bg-black/10",
	"aria-hidden": "true"
}, bO = { class: "mt-2 rounded-2xl border-[3px] border-dashed border-black/40 px-3 py-2 text-sm leading-tight font-bold text-black/70" }, xO = { class: "font-black text-black" }, SO = /* @__PURE__ */ Ea({
	__name: "MilestoneSheet",
	props: { progress: {} },
	emits: ["close"],
	setup(e) {
		let t = e, n = {
			uncommon: "bg-greeny",
			rare: "bg-bluey",
			epic: "bg-purpley",
			lore: "bg-orangey",
			gooner: "bg-pinky"
		}, r = cO(t.progress), i = aO.filter((e) => r.includes(e.id)).length, a = (e) => e === "best" ? "%" : "";
		return (t, o) => (K(), q("div", {
			class: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center",
			onClick: o[1] ||= am((e) => t.$emit("close"), ["self"])
		}, [J("div", lO, [
			J("div", uO, [J("h2", dO, "Milestones " + B(W(i)) + "/" + B(W(aO).length), 1), J("button", {
				type: "button",
				class: "min-h-11 rounded-xl border-[3px] border-black px-4 font-black",
				onClick: o[0] ||= (e) => t.$emit("close")
			}, "Close")]),
			o[3] ||= J("p", { class: "mt-1 text-sm font-bold text-black/60" }, "A free Shack Pack for each. Collect them in your binder.", -1),
			J("ul", fO, [(K(!0), q(G, null, ns(W(aO), (t) => (K(), q("li", {
				key: t.id,
				class: F(["rounded-2xl border-[3px] border-black px-3 py-2", W(r).includes(t.id) ? n[t.tier] : "bg-white"])
			}, [J("div", pO, [J("span", mO, [J("b", hO, B(t.title), 1), J("span", gO, B(t.detail), 1)]), J("b", _O, B(W(r).includes(t.id) ? "Done" : `${W(sO)(t, e.progress)}/${t.need}${a(t.of)}`), 1)]), t.of === "shapes" ? (K(), q("ul", vO, [(K(!0), q(G, null, ns(W(wD), (t, n) => (K(), q("li", {
				key: t.name,
				class: F(["rounded-md py-0.5", e.progress.glasses.includes(n) ? "bg-black text-white" : "bg-black/10 text-black/60"])
			}, B(t.name), 3))), 128))])) : W(r).includes(t.id) ? Z("", !0) : (K(), q("span", yO, [J("span", {
				class: F(["block h-full origin-left rounded-full", n[t.tier]]),
				style: se({ transform: `scaleX(${W(sO)(t, e.progress) / t.need})` })
			}, null, 6)]))], 2))), 128))]),
			J("p", bO, [
				J("b", xO, "Secret mission: " + B(e.progress.secret ? W(oO).title : "???"), 1),
				o[2] ||= J("br", null, null, -1),
				X(B(e.progress.secret ? W(oO).detail : "Find it by yourself"), 1)
			])
		])]));
	}
}), CO = 360, wO = 470, TO = 310, EO = 100 / 15, ek = 9, tk = "#f3b98a", nk = "#fff1cf", rk = "#21100a", ik = (e, t, n) => e + (t - e) * n, ak = (e) => {
	let t = Math.sin(e * 127.1) * 43758.5453;
	return t - Math.floor(t);
}, ok = (() => {
	let e = 100 / 330, t = [[19, 23]], n = (e, n, r, i) => {
		for (let a = 0; a <= 10; a++) {
			let o = a / 10, s = 1 - o;
			t.push([0, 1].map((t) => s ** 3 * e[t] + 3 * s * s * o * n[t] + 3 * s * o * o * r[t] + o ** 3 * i[t]));
		}
	};
	return n([19, 27], [19, 52], [-19, 52], [-19, 27]), n([-19, -27], [-19, -52], [19, -52], [19, -27]), t.push([19, -7.5], [-1, -7.5]), t.map(([t, n]) => [t * e, n * e]);
})();
function sk(e) {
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
function ck(e, t) {
	e.beginPath();
	for (let [n, r] of t) e.lineTo(n, r);
	e.closePath();
}
function lk(e, t, n, r, i, a) {
	let o = e.createLinearGradient(0, 0, 0, n);
	o.addColorStop(0, "#3a1430"), o.addColorStop(.55, "#7a3022"), o.addColorStop(1, "#3b1a12"), e.fillStyle = o, e.fillRect(0, 0, t, n);
	let s = n * .42 + i * 90 * r, c = Math.ceil(t / r / 62) + 2;
	for (let [n, i] of [-120, -40].entries()) {
		e.fillStyle = "#00000038", e.fillRect(0, s + i * r, t, 9 * r);
		for (let t = 0; t < c * 2; t++) {
			let a = ak(t + n * 50), o = (t * 31 + a * 8) * r, c = (30 + a * 22) * r;
			e.fillStyle = [
				"#5fd0b430",
				"#ffc23338",
				"#ff616130",
				"#70acfe30"
			][Math.floor(a * 4)], e.beginPath(), e.roundRect(o, s + i * r - c, 17 * r, c, 5 * r), e.roundRect(o + 5 * r, s + i * r - c - 13 * r, 7 * r, 16 * r, 2 * r), e.fill();
		}
	}
	for (let t = 0; t < c * 3; t++) {
		let n = ak(t + 200), i = t * 27 * r + n * 20 * r, o = s + (-200 + ak(t + 300) * 190) * r, c = (9 + n * 17) * r;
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
function uk(e, t) {
	let n = (e) => t.shape.radiusAt(e / EO) * EO, r = t.shape.lip * EO, { width: i, height: a, level: o, middle: s, raise: c, time: l } = t, u = Math.min(i / CO, a / wO), d = t.angle * Math.PI / 180, [f, p, m] = [
		Math.cos(d),
		Math.sin(d),
		Math.tan(d)
	], h = t.calm ? 0 : t.dizzy ** 2, g = ik(.4, .42 - .12 * Math.min(1, t.angle / 60), c), [_, v] = [Math.cos(g), Math.sin(g)], y = ik(-12, -44, c) + (t.calm ? 0 : Math.sin(l / 900) * ik(1.2, .3, c)), b = ik(112, 30, c), x = (e, t) => Math.max(6, t * _ - e * v), S = (e, t, o = 0) => {
		let s = n(t) + o, c = s * Math.cos(e) - r, l = y + (t - 100) * f - c * p, d = b - (t - 100) * p - c * f, m = TO * u / x(l, d);
		return [i / 2 + s * Math.sin(e) * m, a / 2 - (l * _ + d * v) * m];
	}, C = (e, t) => {
		let i = n(t) * Math.cos(e) - r;
		return TO * u / x(y + (t - 100) * f - i * p, b - (t - 100) * p - i * f);
	}, w = Array.from({ length: 48 }, (e, t) => t / 48 * Math.PI * 2), T = (e, t) => {
		let r = t;
		for (let i = 0; i < 5; i++) r = Math.max(0, Math.min(100, t + n(r) * Math.cos(e) * m));
		return r;
	}, E = (e, t = 0) => w.map((n) => S(n, e(n), t)), D = E(() => 100), ee = E(() => 0), O = Math.min(ek, o * .6) * ik(1, .3, c);
	e.save(), h && (e.translate(i / 2, a / 2), e.rotate(Math.sin(l / 420) * .035 * h), e.scale(1 + .06 * h, 1 + .06 * h), e.translate(-i / 2, -a / 2)), lk(e, i, a, u, ik(0, -.2, c) + c * Math.min(1, t.angle / 60), l), e.lineJoin = e.lineCap = "round";
	let k = (t, n, r) => {
		for (let [i, a] of [[n + 8 * u, "#000"], [n, r]]) {
			e.strokeStyle = a, e.lineWidth = i, e.beginPath();
			for (let [n, r] of t) e.lineTo(n, r);
			e.stroke();
		}
	}, A = S(Math.PI / 2, 36, 6);
	k([[i / 2 + 215 * u, a + 60 * u], [A[0] + 14 * u, A[1] + 12 * u]], C(Math.PI / 2, 36) * 24, tk);
	for (let e of [
		22,
		32,
		42,
		52
	]) k([
		1.5,
		1.9,
		2.3,
		2.7,
		3.05 + e % 4 * .08
	].map((t) => S(t, e, 4)), C(2.4, e) * 8.5, tk);
	let j = sk([...D, ...ee]);
	ck(e, j), e.fillStyle = "#dcebff66", e.fill();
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
			for (let n = 1; n < ok.length; n++) {
				let [a, o] = [ok[n - 1], ok[n]], s = Math.hypot(o[0] - a[0], o[1] - a[1]) || 1, [c, l] = [(o[0] - a[0]) / s, (o[1] - a[1]) / s], u = n === 1 ? i : .5, d = n === ok.length - 1 ? i : n === ok.length - 2 ? t / 2 : .5, f = t / 2;
				ck(e, [
					r([a[0] - c * u - l * f, a[1] - l * u + c * f]),
					r([o[0] + c * d - l * f, o[1] + l * d + c * f]),
					r([o[0] + c * d + l * f, o[1] + l * d - c * f]),
					r([a[0] - c * u + l * f, a[1] - l * u - c * f])
				]), e.fill(), e.stroke();
			}
		}
	}, N = b * f + y * p > 0;
	N || M(-1), e.fillStyle = nk;
	for (let t = 0; t < 46; t++) {
		let n = Math.PI + (ak(t) - .5) * 2.6, r = 98 - ak(t + 70) * 66, i = r - T(n, s + O);
		if (i < 0) continue;
		let a = (1.6 + ak(t + 140) * 3.4) * Math.max(.45, 1 - i / 130), [o, l] = S(n, r - Math.min(5, i * .12)), u = C(n, r);
		e.globalAlpha = .88, e.beginPath(), e.ellipse(o, l, a * u, a * u * ik(1, .7, c), 0, 0, Math.PI * 2), e.fill();
	}
	e.globalAlpha = 1;
	let te = E((e) => T(e, s + O));
	if (o > 0) {
		ck(e, sk([...E((e) => T(e, s)), ...ee])), e.fillStyle = rk, e.fill(), ck(e, sk([...E((e) => T(e, s)), ...te])), e.fillStyle = nk, e.fill(), ck(e, te), e.fillStyle = "#ffe9b8", e.fill(), e.save(), e.clip();
		let n = C(Math.PI / 2, o);
		for (let t = 0; t < 30; t++) {
			let r = ak(t + 400) * Math.PI * 2, i = Math.sqrt(ak(t + 500)), [a, o] = [S(r, T(r, s + O)), S(r + Math.PI, T(r + Math.PI, s + O))], c = .5 - i / 2;
			e.fillStyle = t % 3 ? "#fff8e4" : "#e9c98f", e.beginPath(), e.ellipse(ik(a[0], o[0], c), ik(a[1], o[1], c), (1 + ak(t) * 2) * n, (.4 + ak(t) * .8) * n, 0, 0, Math.PI * 2), e.fill();
		}
		if (t.flow > 0) {
			let n = S(0, 100);
			e.fillStyle = rk, e.beginPath(), e.ellipse(n[0], n[1], (26 + 40 * t.flow + Math.sin(l / 60) * 3) * u, (16 + 62 * t.flow) * u, 0, 0, Math.PI * 2), e.fill();
		}
		e.restore();
	}
	if (N) {
		M(1), k([
			1.5,
			1.15,
			.8,
			.5
		].map((e) => S(e, 40 + (1.5 - e) * 8, 4)), C(.6, 45) * 9.5, tk), e.strokeStyle = "#ffffff70", e.lineWidth = 5 * u, e.beginPath();
		for (let t of [
			90,
			70,
			50
		]) e.lineTo(...S(-.95, t));
		e.stroke();
	}
	e.strokeStyle = "#000", e.lineWidth = 4 * u, ck(e, j), e.stroke();
	for (let [t, n] of [[ik(8, 13, c), "#000"], [ik(3, 6, c), "#eef6ff"]]) e.strokeStyle = n, e.lineWidth = t * u, ck(e, D), e.stroke();
	if (t.spill > 0) for (let n of [-1, 1]) {
		let r = S(n * .55, 100), i = (7 + 16 * t.spill) * u;
		e.fillStyle = rk, e.beginPath(), e.moveTo(r[0] - i / 2, r[1]), e.quadraticCurveTo(r[0] + n * 14 * u, (r[1] + a) / 2 + Math.sin(l / 50) * 4, r[0] + n * 20 * u - i, a + 20), e.lineTo(r[0] + n * 20 * u + i, a + 20), e.quadraticCurveTo(r[0] + n * 22 * u, (r[1] + a) / 2, r[0] + i / 2, r[1]), e.fill();
	}
	e.restore();
	let ne = .25 * c + .65 * t.dizzy ** 2, re = e.createRadialGradient(i / 2, a / 2, Math.min(i, a) * ik(.5, .22, t.dizzy), i / 2, a / 2, Math.hypot(i, a) * .56);
	re.addColorStop(0, "#0000"), re.addColorStop(1, `rgba(0,0,0,${ne})`), e.fillStyle = re, e.fillRect(0, 0, i, a);
}
var dk = 440, fk = 180, pk = (e) => dk - e / 100 * 330, mk = pk(62);
function hk(e, t) {
	let n = Array.from({ length: 41 }, (e, n) => [t.radiusAt(n / 40 * 15) * 330 / 15, pk(n * 2.5)]);
	e.beginPath();
	for (let [t, r] of n) e.lineTo(fk - t, r);
	for (let [t, r] of n.reverse()) e.lineTo(fk + t, r);
	e.closePath();
}
function gk(e, t, n, r = 0) {
	let [i, a] = [r + 22, 432], o = (e) => mk + (pk(e.level) - mk) * n, s = (e) => Math.max(i, Math.min(a, e)), c = [...t].sort((e, t) => t.level - e.level);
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
function _k(e, t) {
	let { level: n, stir: r, reveal: i, time: a } = t, o = pk(n), s = Math.min(30, n * .6), c = (e) => o + Math.sin(e / 13 + a / 70) * 2.6 * r + Math.sin(e / 29 - a / 110) * 2 * r, l = () => {
		e.beginPath();
		for (let t = 60; t <= 300; t += 6) e.lineTo(t, c(t));
	};
	if (e.lineJoin = e.lineCap = "round", e.strokeStyle = "#000", e.fillStyle = "#c98a4b", e.fillRect(-3600, dk, 7560, 470), e.lineWidth = 5, e.beginPath(), e.moveTo(-3600, dk), e.lineTo(3960, dk), e.stroke(), hk(e, t.shape), e.fillStyle = "#ffffffb0", e.fill(), e.save(), e.clip(), n > 0) {
		e.fillStyle = "#fff1cf", e.fillRect(0, o - s, 360, s + 6), e.fillStyle = "#21100a", l(), e.lineTo(300, dk), e.lineTo(60, dk), e.fill(), e.fillStyle = "#b98a5a";
		for (let t = 0; t < 26; t++) {
			let n = dk - (t * 47 + a * (.02 + t % 5 * .006)) % 330;
			n < o + 5 || (e.beginPath(), e.arc(95 + t * 61 % 170, n, 1 + t % 3 * .6, 0, Math.PI * 2), e.fill());
		}
	}
	e.restore();
	let u = mk, d = u + 7.5;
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
	e.restore(), n > 0 && (e.save(), hk(e, t.shape), e.clip(), e.strokeStyle = "#fff1cf", e.lineWidth = 3, l(), e.stroke(), e.restore()), e.strokeStyle = "#ffffffa0", e.lineWidth = 7, e.beginPath(), e.moveTo(98, 138), e.quadraticCurveTo(96, 220, 114, 285), e.stroke(), e.strokeStyle = "#000", e.lineWidth = 5, hk(e, t.shape), e.stroke(), i && vk(e);
}
function vk(e) {
	e.strokeStyle = "#ff6161", e.lineWidth = 2, e.setLineDash([7, 6]), e.beginPath(), e.moveTo(55, mk), e.lineTo(305, mk), e.stroke(), e.setLineDash([]);
}
// new-games/split-the-g/session.ts
var yk = 155, bk = {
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
}, xk = [..."BGGDGGBGBdcBcAAEAAcAcedcBGGDGGBGBdcBcBcAdcBGGG..gdggdggdgbagfdffdffdfagfeggdggcggBggcBcAdcBGGG.."];
function Sk(e) {
	let t = 0, n = 0, r = 0, i = 0;
	return {
		cheer(t) {
			r = Math.max(r, t);
			for (let n = 0; n < 3 + t * 5; n++) e.tone(1900 + Math.random() * 900, 1700, .12, .03, "sine", Math.random() * .7);
		},
		play(a, o) {
			for (r *= Math.exp(-Math.min(200, a - i) / 900), i = a, e.crowd(.03 * o + r * .3), t < a - 60 && (t = a + 80); t < a + 180;) {
				let r = xk[n % xk.length], i = n % 3 == 0, s = Math.max(0, (t - a) / 1e3);
				r !== "." && e.tone(bk[r], bk[r] * .998, i ? .2 : .14, (i ? .034 : .022) * o, "triangle", s), i && e.tone(n % 6 ? 105 : 84, 58, .1, .05 * o, "sine", s), n++, t += yk;
			}
		}
	};
}
// new-games/split-the-g/StatIcon.vue?vue&type=script&setup=true&lang.ts
var Ck = {
	key: 0,
	viewBox: "0 0 24 24",
	fill: "none",
	class: "shrink-0",
	"aria-hidden": "true"
}, wk = {
	key: 1,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "shrink-0",
	"aria-hidden": "true"
}, Tk = ["d"], Ek = /* @__PURE__ */ Ea({
	__name: "StatIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			trophy: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6",
			crown: "M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14",
			play: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
			again: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5"
		};
		return (n, r) => e.name === "coin" ? (K(), q("svg", Ck, [...r[0] ||= [
			J("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: "#ffa24b",
				stroke: "#000",
				"stroke-width": "2"
			}, null, -1),
			J("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				stroke: "#c2580a",
				"stroke-width": "1.2"
			}, null, -1),
			J("path", {
				d: "M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6",
				stroke: "#000",
				"stroke-width": "2.4",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)
		]])) : (K(), q("svg", wk, [J("path", { d: t[e.name] }, null, 8, Tk)]));
	}
}), eA = { class: "mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2" }, tA = "flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]", nA = "flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6", rA = "-mx-2 text-[11px] max-[359px]:text-[10px] leading-tight whitespace-nowrap font-bold text-black/60", iA = /* @__PURE__ */ Ea({
	__name: "StatBoxes",
	props: {
		pot: {},
		best: {},
		place: {},
		poured: {},
		goals: {}
	},
	emits: ["club", "goals"],
	setup(e) {
		let t = (e) => ({ fontSize: `min(1.5rem, calc((100cqw - 6px) / ${(String(e).length * .62 + .95).toFixed(2)}))` });
		return (n, r) => (K(), q("div", eA, [
			J("div", { class: F([tA, "bg-yellowy"]) }, [ra((K(), q("span", {
				class: F(nA),
				style: se(t(e.pot.toLocaleString("en-CA")))
			}, [Y(Ek, {
				name: "coin",
				class: "size-[0.83em]"
			}), X(B(e.pot.toLocaleString("en-CA")), 1)], 4)), [[W(nh), e.pot]]), J("span", { class: F(rA) }, "jackpot today")]),
			(K(), Tl(Eo(e.goals ? "button" : "div"), {
				type: e.goals && "button",
				class: F([[tA, e.goals && "active:translate-y-0.5"], "bg-white"]),
				"aria-label": e.goals && `Milestones: ${e.goals}. Best ever: ${e.best ? `${e.best.toFixed(2)}%` : "none yet"}`,
				onClick: r[0] ||= (t) => e.goals && n.$emit("goals")
			}, {
				default: na(() => [J("span", {
					class: F(nA),
					style: se(t(`${Math.floor(e.best * 10) / 10}%%`))
				}, [Y(Ek, {
					name: "trophy",
					class: "size-[0.83em]"
				}), X(B(e.best ? `${Math.floor(e.best * 10) / 10}%` : "–"), 1)], 4), J("span", { class: F(rA) }, B(e.goals ? `best · ${e.goals} goals` : "best ever"), 1)]),
				_: 1
			}, 8, [
				"type",
				"class",
				"aria-label"
			])),
			J("button", {
				type: "button",
				class: F([tA, "bg-white active:translate-y-0.5"]),
				"aria-label": "The club: this week, and big wins",
				onClick: r[1] ||= (e) => n.$emit("club")
			}, [J("span", {
				class: F(nA),
				style: se(t(e.place ? `#${e.place}` : e.poured))
			}, [Y(Ek, {
				name: "crown",
				class: "size-[0.83em]"
			}), X(B(e.place ? `#${e.place}` : e.poured), 1)], 4), J("span", { class: F(rA) }, B(e.place ? `of ${e.poured} today` : "drank today"), 1)])
		]));
	}
}), aA = {
	side: .95,
	low: -.55,
	high: .65
}, oA = 88, sA = Math.round(aA.side * 2 * oA), cA = Math.round((aA.high - aA.low) * oA), lA = (e, t, n = 0) => Math.sin((e / t + n) * Math.PI * 2), uA = (e, t, n, r) => {
	let i = ((e / t + n) % 1 + 1) % 1;
	return i < r ? Math.sin(i / r * Math.PI) ** .6 : 0;
}, dA = (e) => e % 3 == 0, fA = [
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
function pA() {
	let e = document.createElement("canvas");
	e.width = sA, e.height = cA;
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
			t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, sA, cA), t.translate(sA / 2, aA.high * oA), t.lineCap = t.lineJoin = "round";
			let s = .75 + .14 * lA(e, .53) + .09 * lA(e, .21, .3) + .06 * lA(e, 1.9);
			r(56, 8, 40, "255,120,40", .42 * s), r(57, 14, 17, "255,190,90", .6 * s);
			let c = (1 + lA(e, 5.6)) / 2;
			t.save(), t.translate(19 + lA(e, 8.3) * 1.5, 15), t.scale(.92, .92), o("#d8cdb8", "#3a2415", Math.max(c * .5, a), 1), t.fillStyle = "#1f4a34", t.fillRect(-5, -9, 10, 12), t.restore();
			for (let [e, t] of [
				26,
				31,
				36
			].entries()) i("#c9a24a", 1.8, [t, 15], [t + (e ? 0 : c * 2.4), 8]), n([
				"#1c0e08",
				"#2f9e5b",
				"#c23b2e"
			][e], t + (e ? 0 : c * 2.8), 6.6, 1.8, 2.4);
			fA.forEach(([n, r, i, s, c], l) => {
				t.save(), t.translate(n * oA + lA(e, 6 + l * .8, l * .37) * 1.3, 26 + Math.abs(lA(e, 3.4 + l * .3, l * .2)) * .6 - a * (2.4 + (dA(l) ? 0 : Math.abs(lA(e, .62, l * .17)) * 2))), t.rotate(lA(e, 7.1 + l, l * .21) * .05), t.scale(r, r), o(i, s, Math.max(uA(e, c, l * .31, .26), a), l % 2 ? 1 : -1), t.restore();
			}), t.save(), t.translate(-57, 25), t.rotate(lA(e, 2.48, .3) * .05), o("#5a3a22", "#c9b48a", 0, -1), n("#5b3418", 3, -7, 7, 7.4), n("#e6d3ac", 3.4, -7, 5.8, 6.2);
			let l = lA(e, .465) * 2.6;
			i("#5a3a22", 3.2, [8, -10], [11, -5], [6 + l, -7 - l]), t.restore(), t.save(), t.translate(-34, 23 - Math.abs(lA(e, .62)) * 1.1), t.rotate(lA(e, 2.48) * .06), t.scale(1.1, 1.1), o("#23563a", "#a8481c", 0, 1), t.save(), t.translate(-5, -12), t.rotate(.35), n("#a8501c", -3, 0, 4.2, 2.6), n("#a8501c", 1.4, 0, 3, 2), i("#3a1a0a", 1.2, [2, 0], [9, 0]), t.restore();
			let u = lA(e, .31) * 3.6 + lA(e, 1.24) * 2;
			i("#23563a", 3.4, [7, -10], [9, -5], [3 + u, -9]), i("#f0dcb4", .9, [6 + u, -7], [-9 + u, -14]), t.restore();
			let d = e / 11 % 1;
			if (d < .55) {
				let n = d / .55, r = Math.floor(e / 11) % 2 ? 1 : -1;
				t.save(), t.translate(r * (n * 2 - 1) * (sA / 2 + 34), 50 - Math.abs(lA(e, .74)) * 2.2), t.scale(2.1, 2.1), t.globalAlpha = .88, o(r > 0 ? "#2a1d1a" : "#1d2630", r > 0 ? "#160d08" : "#5b3418", .12, r), t.restore();
			}
			t.globalCompositeOperation = "source-atop", t.fillStyle = "rgba(30,12,5,0.24)", t.fillRect(-sA, -cA, sA * 2, cA * 2), t.globalCompositeOperation = "source-over";
			let f = uA(e, 7.3, .2, .05) > 0 ? .45 + .4 * lA(e, .09) ** 2 : .92 + .08 * lA(e, 1.7);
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
				let i = (r + .5) / 7, a = (n + i) * 44, o = -39 + Math.sin(i * Math.PI) * 6, s = lA(e, 3.1, a / 60) * 1.2;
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
				let a = i + lA(e, 5.2 + t * .7, t * .3) * 1.6, o = .86 + .09 * lA(e, 1.3 + t * .37, t) + .05 * lA(e, .41, t * .6);
				r(a, -24, 15, "255,176,92", .5 * o), n(`rgba(255,226,170,${o})`, a, -25, 2.6);
			}
		}
	};
}
// new-games/split-the-g/view.ts
var mA = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}", hA = "\nprecision highp float;\nuniform vec2 size;\nuniform vec3 eye, right, up, ahead;\nuniform vec4 lens; // zoom, spread, cm per pixel, y of the middle\nuniform vec4 beer; // middle, lean, foam, cos\nuniform vec4 mood; // flow, lace, stir, dizzy\nuniform vec3 world; // sin, cos, seconds\nuniform float spin, hand, drift, near, spill, rock;\n/* Seen from outside, thick glass bends the light so the beer seems to fill it to its edge. From inside, it's where it is. */\nfloat swell;\nuniform vec4 bones[22]; // four fingers of 4 (knuckle to tip), thumb of 4, wrist, elbow\nuniform vec4 ball; // everything but the sleeve fits in it\nuniform sampler2D pub, label;\n\nfloat hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }\nfloat noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);\n  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }\nfloat cloud(vec2 p){ return noise(p)*.5+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.2; }\n/* Around the glass. The front and the back are alike, so it has no seam. */\nfloat turnOf(vec3 p){ return abs(atan(p.z,-p.x)); }\n/* The line of the glass: see \"Line\" in sim.ts. */\nuniform vec4 line[3]; uniform float widest;\nfloat inside(float y){ float t=clamp(y/15.,0.,1.),k=(t-line[2].y)/line[2].z;\n  return line[0].x+line[0].y*t+line[0].z*smoothstep(line[0].w,line[1].x,t)+line[1].y*smoothstep(line[1].z,line[1].w,t)+line[2].x*exp(-k*k); }\nvec3 toWorld(vec3 d){ return vec3(d.x,d.y*world.y-d.z*world.x,-d.y*world.x-d.z*world.y); }\nvec3 room(vec3 d){ vec3 w=normalize(toWorld(d)); return pow(texture2D(pub,vec2(atan(w.x,w.z)/6.28318+.5,asin(clamp(w.y,-1.,1.))/3.14159+.5)).rgb,vec3(2.2)); }\n/* The same, with everyone in it. Only for what you look at: the glass keeps mirroring the empty room, so the beer never changes colour. */\nuniform sampler2D life; uniform vec3 stage; // half its width, its bottom, its height\nvec3 live(vec3 d){ vec3 w=normalize(toWorld(d)); vec2 at=vec2(atan(w.x,w.z),asin(clamp(w.y,-1.,1.)));\n  vec3 col=texture2D(pub,vec2(at.x/6.28318+.5,at.y/3.14159+.5)).rgb;\n  vec2 u=vec2(at.x/stage.x*.5+.5,(at.y-stage.y)/stage.z);\n  vec2 e=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(0.),vec2(.06),1.-u);\n  if(e.x*e.y>0.){ vec4 m=vec4(0.); vec2 o=vec2(.0066,.0104);\n    m+=texture2D(life,u)*.28+(texture2D(life,u+o)+texture2D(life,u-o)+texture2D(life,u+vec2(o.x,-o.y))+texture2D(life,u+vec2(-o.x,o.y)))*.18;\n    m*=e.x*e.y*.92; col=m.rgb+col*(1.-m.a); }\n  return pow(col,vec3(2.2)); }\n\nfloat shell(vec3 p){ float r=length(p.xz); float foot=inside(p.y)+.2-.25*smoothstep(-.6,-1.1,p.y);\n  return max((r-foot)*.94,max(-1.1-p.y,p.y-15.)); }\nfloat above(vec3 p){ return p.y-(beer.x+p.z*beer.y+p.x*rock); }\nfloat drink(vec3 p){ return max(max((length(p.xz)-inside(p.y)-swell)*.94,(above(p)-beer.z)*beer.w),-p.y); }\n\nfloat bone(vec3 p,vec4 a,vec4 b){ vec3 ab=b.xyz-a.xyz; float t=clamp(dot(p-a.xyz,ab)/dot(ab,ab),0.,1.); return length(p-a.xyz-ab*t)-mix(a.w,b.w,t); }\nfloat melt(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }\n/* Slimmer between the joints, fuller at the tip */\nfloat finger(vec3 p,vec4 a,vec4 b,vec4 c,vec4 d){ return melt(melt(bone(p,a,b),bone(p,b,c),.22),bone(p,c,d),.16); }\nvec4 four(vec3 p){ return vec4(finger(p,bones[0],bones[1],bones[2],bones[3]),finger(p,bones[4],bones[5],bones[6],bones[7]),finger(p,bones[8],bones[9],bones[10],bones[11]),finger(p,bones[12],bones[13],bones[14],bones[15])); }\nfloat thumb(vec3 p){ return melt(melt(bone(p,bones[16],bones[17]),bone(p,bones[17],bones[18]),.5),bone(p,bones[18],bones[19]),.2); }\nfloat glass(vec3 p){ return max(length(p.xz)-inside(p.y)-.2,-1.1-p.y); }\nfloat hands(vec3 p){\n  vec4 f=four(p);\n  // Side by side, with a fold between them\n  float d=melt(melt(f.x,f.y,.12),melt(f.z,f.w,.12),.12);\n  // The back of the hand, from the wrist to each knuckle\n  vec4 w=vec4(bones[20].xyz,bones[20].w*.86);\n  float palm=melt(melt(bone(p,w,bones[0]),bone(p,w,bones[4]),.5),melt(bone(p,w,bones[8]),bone(p,w,bones[12]),.5),.5);\n  palm=melt(palm,bone(p,bones[20],bones[21]),.5);\n  d=melt(d,palm,.35);\n  // The ball of the thumb, and the web of skin up to the index finger\n  vec4 web=vec4(mix(bones[0].xyz,bones[17].xyz,.35),.5);\n  d=melt(d,melt(thumb(p),bone(p,web,vec4(bones[17].xyz,.72)),1.),1.);\n  // Soft where it presses on the glass\n  return d<.4?max(d,-glass(p)):d; }\nfloat sleeve(vec3 p){ vec3 ab=bones[21].xyz-bones[20].xyz; float l=length(ab); vec3 u=ab/l; float t=dot(p-bones[20].xyz,u);\n  float r=length(p-bones[20].xyz-u*t);\n  float cuff=smoothstep(3.6,3.3,t);\n  float wide=mix(1.95+.05*t+(.1*sin(t*1.15+p.x*.7+1.)+.05*sin(t*2.3-p.z*1.1+p.x*.5))*smoothstep(3.6,5.,t),2.02+.05*sin((t-1.7)*1.9),cuff);\n  return max((r-wide)*.85,1.7-t); }\nfloat arm(vec3 p){ float b=length(p-ball.xyz)-ball.w; return min(b<-ball.w*.35&&dot(p-bones[20].xyz,bones[21].xyz-bones[20].xyz)<0.?9.:sleeve(p),b>.25?b:hands(p)); }\nvec3 slopeOf(vec3 p){ vec2 e=vec2(.025,-.025);\n  return normalize(e.xyy*arm(p+e.xyy)+e.yyx*arm(p+e.yyx)+e.yxy*arm(p+e.yxy)+e.xxx*arm(p+e.xxx)); }\n\nconst vec3 LAMP=vec3(-.45,.75,.5);\n\n/* A nail on the last joint: x is how much of it is nail, y is its edge */\nvec2 nailOn(vec3 p,vec4 a,vec4 b,vec3 out2){ vec3 along=normalize(b.xyz-a.xyz); out2=normalize(out2-along*dot(out2,along)); vec3 side=cross(along,out2);\n  vec3 q=p-b.xyz; float x=dot(q,side)/(b.w*.6),y=(dot(q,along)-b.w*.16)/(b.w*.74); float k=pow(pow(abs(x),2.6)+pow(abs(y),2.6),1./2.6);\n  float faces=smoothstep(.25,.45,dot(q,out2)/b.w); return vec2(smoothstep(1.,.93,k),smoothstep(1.16,1.02,k)*smoothstep(.86,.98,k))*faces; }\n\nvec3 cloth(vec3 p,vec3 n,vec3 d,vec3 l){\n  vec3 u=normalize(bones[21].xyz-bones[20].xyz); vec3 q=p-bones[20].xyz; float t=dot(q,u);\n  vec3 across=normalize(cross(u,vec3(0.,0.,1.))); float a=atan(dot(q,across),dot(q,cross(u,across)));\n  float cuff=smoothstep(3.6,3.45,t);\n  // Ribs on the cuff, knitted rows above it\n  float ribs=.5+.5*cos(a*34.); float knit=.5+.5*cos(a*46.+sin(t*15.)*1.1); knit=mix(knit,noise(vec2(a*20.,t*9.)),.4);\n  float lit=max(0.,dot(n,l)*.62+.38); lit*=lit;\n  vec3 c=vec3(.016,.058,.044)*mix(.6+.6*knit,.45+.8*ribs,cuff);\n  c*=1.-.6*smoothstep(.3,.0,abs(t-3.55));\n  return c*(lit*2.5+.3)+vec3(.05,.08,.065)*pow(1.-max(0.,dot(n,-d)),3.)*.7; }\n\nvec3 skin(vec3 p,vec3 d){\n  vec3 n=slopeOf(p); vec3 l=normalize(LAMP);\n  float bodyD=hands(p);\n  float cover=sleeve(p);\n  if(cover<bodyD) return cloth(p,n,d,l);\n  vec4 f=four(p); float th=thumb(p);\n  // Pores and fine lines\n  vec2 grain=vec2(p.x+p.z*.7,p.y+p.z*.4);\n  n=normalize(n+(vec3(noise(grain*11.),noise(grain*11.+40.),noise(grain*11.+80.))-.5)*.09);\n  // Folds across the joints\n  float folds=0.,red=0.;\n  for(int i=0;i<5;i++){\n    vec4 a=i==0?bones[1]:i==1?bones[5]:i==2?bones[9]:i==3?bones[13]:bones[18];\n    vec4 b=i==0?bones[2]:i==1?bones[6]:i==2?bones[10]:i==3?bones[14]:bones[19];\n    vec4 z=i==0?bones[0]:i==1?bones[4]:i==2?bones[8]:i==3?bones[12]:bones[17];\n    vec3 u=normalize(b.xyz-z.xyz); vec3 q=p-a.xyz; float t=dot(q,u)/a.w; float close=smoothstep(1.7,1.,length(q)/a.w); if(close<=0.) continue;\n    vec3 away=normalize(vec3(a.x,i==4?3.:0.,a.z)); float back=smoothstep(-.1,.5,dot(q,away)/a.w);\n    float wob=(noise(grain*4.+float(i)*9.)-.5)*.16;\n    float line1=smoothstep(.055,.0,abs(t+wob))+.7*smoothstep(.045,.0,abs(t-.24+wob*1.3))+.7*smoothstep(.045,.0,abs(t+.24+wob*.7));\n    folds+=line1*close*back; red+=smoothstep(1.5,.4,length(q)/a.w)*back; }\n  float lit=dot(n,l); float soft=max(0.,lit*.62+.38); soft*=soft;\n  // Light goes a little way into skin: shadows start out red\n  vec3 light=vec3(soft)+vec3(.2,.045,.02)*smoothstep(-.35,.1,lit)*smoothstep(.6,.1,lit);\n  float tone=cloud(grain*.9),spots=noise(grain*3.1+5.);\n  vec3 c=mix(vec3(.56,.29,.185),vec3(.68,.39,.265),tone);\n  c=mix(c,vec3(.64,.25,.175),.3*spots+.32*min(1.,red));\n  // Tips have more blood in them\n  float tips=min(min(length(p-bones[3].xyz)-bones[3].w,length(p-bones[7].xyz)-bones[7].w),min(length(p-bones[11].xyz)-bones[11].w,length(p-bones[19].xyz)-bones[19].w));\n  c=mix(c,vec3(.7,.27,.2),.38*smoothstep(.55,0.,tips));\n  c*=1.-.3*min(1.,folds);\n  // Dark between the fingers, under the thumb, by the glass and in the cuff\n  float a1=min(min(f.x,f.y),min(f.z,f.w)); vec4 g=f-a1; float next=min(min(max(g.x,g.y),max(g.y,g.z)),max(g.z,g.w));\n  float shade=mix(.34,1.,smoothstep(0.,.34,next+max(0.,a1)*1.6));\n  shade*=mix(.5,1.,smoothstep(.0,.5,abs(th-a1)+max(0.,min(th,a1))*2.));\n  shade*=.5+.5*smoothstep(0.,.75,glass(p));\n  shade*=.45+.55*smoothstep(0.,.55,cover);\n  // The nail of the thumb. Those of the fingers are behind the glass, facing away\n  vec2 nail=nailOn(p,bones[18],bones[19],normalize(vec3(bones[19].x,0.,bones[19].z))+vec3(0.,.75,.1));\n  c=mix(c,vec3(.74,.42,.335),nail.x); c=mix(c,vec3(.5,.2,.15),.5*nail.y);\n  vec3 h=normalize(l-d); float nh=max(0.,dot(n,h));\n  vec3 col=c*(light*1.7+vec3(.15,.12,.12))*shade;\n  col+=vec3(.4,.13,.06)*pow(1.-max(0.,dot(n,-d)),3.)*.3*shade;\n  // Skin shines a little, twice: wide and narrow\n  col+=vec3(1.,.87,.74)*(pow(nh,9.)*.045+pow(nh,42.)*.06)*shade*(.6+.8*spots);\n  return col+vec3(1.,.94,.86)*(pow(nh,70.)*.4+pow(1.-max(0.,dot(n,-d)),4.)*.12)*nail.x;\n}\n\n/** Small round bubbles: how far to the middle of the closest one. */\nfloat bubble(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 o=vec2(float(x),float(y)); vec2 c=o+vec2(hash(i+o),hash(i+o+31.))-f; d=min(d,dot(c,c)); } return sqrt(d); }\nvec3 head(vec3 p,bool top){\n  vec2 q=top?p.xz-vec2(0.,drift):vec2(turnOf(p)*3.8,p.y);\n  float fine=noise(q*17.)*.5+noise(q*34.)*.5, soft=cloud(q*1.3);\n  vec3 c=mix(vec3(.86,.66,.4),vec3(1.,.86,.62),soft*.6+.4);\n  c*=.93+.1*fine;\n  float size=noise(q*1.7+9.);\n  float big=bubble(q*4.5),tiny=bubble(q*15.);\n  float rare=step(.86,hash(floor(q*1.9)));\n  c*=1.-.11*smoothstep(.42,.05,tiny)*(.4+size);\n  c*=1.-.2*smoothstep(.2,.1,big)*smoothstep(.55,.8,size)+.1*smoothstep(.1,.04,big)*rare;\n  return c;\n}\n\nvec3 stout(vec3 p,vec3 n,vec3 d,float h){\n  float edge=pow(1.-abs(dot(n,d)),3.);\n  vec3 c=vec3(.0065,.0028,.002)+vec3(.16,.022,.006)*edge*.55;\n  // Nitrogen settling: pale waves that sink along the glass\n  float a=turnOf(p);\n  float wave=cloud(vec2(a*9.,p.y*.5+world.z*1.3))*.6+noise(vec2(a*34.,p.y*.9+world.z*2.4))*.4;\n  c+=vec3(.11,.055,.024)*mood.z*smoothstep(.3,.85,wave)*(.15+.85*smoothstep(-11.,0.,h));\n  // The line under the head is a little soft, as in a real pint\n  float soft=h+.05*(noise(vec2(a*26.,2.))-.5);\n  return mix(c,vec3(.2,.1,.045),smoothstep(-.2,0.,soft)*.8);\n}\n\n/** Foam left on the glass, in rings and flecks. */\nfloat lace(vec3 p){\n  float h=above(p)-beer.z; if(h<0.||p.y>14.7||p.y<0.) return 0.;\n  float a=turnOf(p);\n  // Torn, grainy patches with holes: nearly whole where the beer stood between two swallows, only flecks in between\n  float w=p.y+(cloud(vec2(a*1.7,2.))-.5)*1.3;\n  float stood=max(smoothstep(.35,.9,noise(vec2(w*1.3+2.,4.))),smoothstep(1.6,0.,h)*.8);\n  float torn=cloud(vec2(a*8.,p.y*2.3)+cloud(vec2(a*4.,p.y)+7.)*.8)*.6+noise(vec2(a*37.,p.y*10.))*.24+noise(vec2(a*83.,p.y*22.)+3.)*.16;\n  float edge=.66-.2*stood;\n  float web=smoothstep(edge,edge+.07,torn)*(.62+.38*smoothstep(edge+.03,edge+.2,torn));\n  // What runs back down, in thin streaks\n  float film=.02+.09*pow(noise(vec2(a*24.,p.y*.35)),3.);\n  float crest=h+.22*(cloud(vec2(a*7.,3.))-.5)+.08*noise(vec2(a*30.,5.));\n  return clamp(clamp(web*.9+film,0.,.9)*mix(1.,.6,smoothstep(1.,8.,h))*smoothstep(14.7,13.4,p.y)+.95*smoothstep(.2,.02,crest),0.,.97)*mood.y;\n}\nvec4 print(vec3 p){\n  float a=atan(p.x,p.z)-spin; vec2 uv=vec2((a*4.+1.2)/8.,(p.y-7.1)/5.);\n  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return vec4(0.);\n  return texture2D(label,uv);\n}\n\n/** The bar top, when the glass stands on it. */\nvec3 wood(vec3 p){\n  vec2 q=vec2(p.x*.16,p.y*1.5+cloud(vec2(p.x*.07,p.y*.4))*3.);\n  vec3 c=mix(vec3(.13,.045,.016),vec3(.3,.12,.045),cloud(q*vec2(1.,2.6)));\n  c*=.45+.65*exp((p.y+1.1)*.28);\n  return c*(1.-.7*exp(-abs(p.y+1.1)*1.5)*smoothstep(4.6,2.,abs(p.x)));\n}\n\n/** Where you look through the rim: x and z there, and y is how far. */\nvec3 onRim(vec3 o,vec3 d){ float t=(15.-o.y)/d.y; return vec3(o.x+d.x*t,t,o.z+d.z*t); }\n/** What you can't swallow runs over the rim at the corners of your mouth. out0 is how far past the rim, in cm. */\nvec3 over(vec3 col,vec3 p,float a,float out0){\n  float s=world.z,at=abs(a)-1.12;\n  float wob=(noise(vec2(out0*1.3-s*7.,a*3.))-.5)*.16+(noise(vec2(out0*3.1-s*11.,a*7.))-.5)*.07;\n  float wide=(.1+.3*spill)*(1.+.12*max(0.,out0))*smoothstep(-.5-1.6*spill,.1,out0);\n  float reach0=.5+7.*spill;\n  float m=(wide-.05-abs(at+wob))*line[2].w; m=min(m,(reach0-out0)*.6);\n  if(m<=-.12) return col;\n  // Thin at its edges, where the light comes through\n  float deep=smoothstep(0.,.45,m);\n  vec3 c=mix(vec3(.3,.115,.03),vec3(.02,.008,.004),deep);\n  // Foam that comes along, torn into streaks\n  float streak=noise(vec2(a*26.,out0*1.4-s*9.))*.6+noise(vec2(a*60.,out0*3.-s*14.))*.4;\n  float foam=smoothstep(.6,.8,streak+.55*(1.-smoothstep(-.9,.5,out0))-.1*deep);\n  c=mix(c,vec3(.72,.56,.36),foam*.62);\n  // Wet: it shines where it bends\n  float bend=noise(vec2(a*14.+wob*8.,out0*2.2-s*8.));\n  c+=vec3(1.,.8,.55)*(smoothstep(.72,.86,bend)*.4*deep+(1.-smoothstep(.05,.16,abs(m-.14)))*.12);\n  return mix(col,c,smoothstep(-.12,.1,m)*mix(.8,.97,deep)); }\n\nvoid main(){\n  vec2 s=gl_FragCoord.xy-size*.5;\n  if(mood.w>0.){ float k=sin(world.z*2.4)*.035*mood.w; s=mat2(cos(k),-sin(k),sin(k),cos(k))*s*(1.-.06*mood.w); }\n  vec3 ro=eye, rd=ahead*lens.x+(right*s.x+up*(s.y-lens.w))*lens.y;\n  vec3 look=rd;\n  bool side=lens.z>0.;\n  if(side){ ro+=right*s.x*lens.z+up*(s.y*lens.z+lens.w); look=ahead*30.+right*s.x*lens.z+up*(s.y*lens.z*.8+3.); }\n  rd=normalize(rd); look=normalize(look);\n\n  float tHand=1e3;\n  float tGlass=1e3;\n  { float b=dot(ro.xz,rd.xz),a=dot(rd.xz,rd.xz)+1e-6,c=dot(ro.xz,ro.xz)-widest; float k=b*b-a*c;\n    if(k>0.){ float t=max(0.,(-b-sqrt(k))/a),end=(-b+sqrt(k))/a;\n      for(int i=0;i<90;i++){ float d=shell(ro+rd*t); if(d<.006||(i==89&&d<.05)){tGlass=t;break;} t+=max(d,.004); if(t>end+.5) break; } } }\n\n  // Through the glass, to the beer\n  vec3 p=ro+rd*tGlass,q=p; float t=tGlass+.03; bool wet=false,opening=p.y>14.97;\n  swell=opening?0.:.13;\n  if(tGlass<999.){ for(int i=0;i<64;i++){ q=ro+rd*t; float d=drink(q); if(d<.008){wet=true;break;}\n    float e=opening?(inside(q.y)-length(q.xz))*.94:-shell(q); if(e<.004&&i>2) break; t+=max(.02,min(d,max(e,.02)+.02)); } q=ro+rd*t; }\n\n  // The hand, in front of the glass or behind it. Nobody sees it behind beer\n  if(hand>.5){\n    // Most of the picture can't touch it: skip that\n    vec3 m=ro-ball.xyz; float b=dot(m,rd),k=b*b-dot(m,m)+(ball.w+.05)*(ball.w+.05);\n    vec3 u=normalize(bones[21].xyz-bones[20].xyz),o=ro-bones[20].xyz; float du=dot(rd,u),ou=dot(o,u);\n    float A=1.-du*du+1e-5,B=dot(o,rd)-ou*du,C=dot(o,o)-ou*ou-9.; float K=B*B-A*C;\n    float from=1e3,to=0.;\n    if(k>0.){ from=-b-sqrt(k); to=-b+sqrt(k); }\n    if(K>0.){ float t0=(-B-sqrt(K))/A,t1=(-B+sqrt(K))/A; from=min(from,t0); to=max(to,t1); }\n    float k0=max(.5,from); to=min(to,wet?tGlass:75.);\n    for(int i=0;i<72;i++){ if(k0>to) break; float d=arm(ro+rd*k0); if(d<.01||(i==71&&d<.12)){tHand=k0;break;} k0+=d*.95; } }\n\n  vec3 back=live(look);\n  if(side&&ro.y+rd.y*20.<-1.1) back=wood(ro);\n  vec3 col;\n  if(tHand<tGlass) col=skin(ro+rd*tHand,rd);\n  else if(tGlass>999.) { col=back;\n    if(tHand<999.) col=skin(ro+rd*tHand,rd); }\n  else {\n    float r=length(p.xz);\n    float bend=(inside(p.y+.05)-inside(p.y-.05))*10.;\n    vec3 n=normalize(vec3(p.x/r,-bend,p.z/r));\n    bool rim=opening&&r>inside(15.)-.03;\n    float facing=opening?1.:abs(dot(n,rd));\n    vec4 ink=vec4(0.); float cling=0.;\n    if(!opening){ ink=print(p); cling=lace(p); }\n\n    if(wet){\n      float h=above(q); bool brim=opening&&t<tGlass+.05; bool top=brim||((h-beer.z)*beer.w>(length(q.xz)-inside(q.y))*.94-.004&&dot(rd,vec3(0.,beer.w,-beer.w*beer.y))<0.);\n      vec3 m=top?normalize(vec3(0.,1.,-beer.y)):normalize(vec3(q.x,0.,q.z));\n      if(!brim) h=top?beer.z:h;\n      if(!top&&h<0.) col=stout(q,m,rd,h);\n      else {\n        float lit=.66+.5*max(0.,dot(m,normalize(LAMP)));\n        float wall=length(q.xz)-inside(q.y);\n        col=head(q,top)*lit;\n        // Round, so it turns away from the light at the sides, and a little darker where the beer starts\n        if(side) col*=(.38+.62*smoothstep(0.,.95,facing))*(.86+.14*smoothstep(0.,.45,h));\n        if(top){\n          // It climbs a little against the glass, and lies in its shadow\n          col*=.8+.2*smoothstep(0.,-1.1,wall); col*=mix(.93,1.06,cloud(q.xz*.8-vec2(0.,drift*.8)));\n          // At your lips it gets thin, and the beer shows through\n          float lip=length(vec2(q.x*.55,q.z-line[2].w)); float thin=smoothstep(1.5,.2,lip+(cloud((q.xz-vec2(0.,drift))*3.)-.5)*1.1)*min(1.,mood.x*2.);\n          col=mix(col,vec3(.27,.13,.055),thin*.6); }\n        else col=mix(col,vec3(.45,.27,.13),smoothstep(.12,0.,h)*.6);\n      }\n    } else {\n      vec3 bent=normalize(rd-(opening?vec3(0.):n*.3*pow(1.-facing,2.)));\n      col=side?(q.y<-.0?mix(wood(ro),vec3(.02,.01,.008),.6):live(normalize(look-n*.35*pow(1.-facing,2.)))):live(bent);\n      if(tHand<999.) col=skin(ro+rd*tHand,rd)*.88;\n      col*=vec3(.9,.93,.92);\n      // The far wall, seen from inside\n      vec3 w=vec3(q.x,0.,q.z)/max(.1,length(q.xz));\n      if(q.y>0.){ float film=lace(q); float f=pow(1.-abs(dot(w,rd)),4.);\n        col=mix(col,col*.72+vec3(.05),f*.7);\n        vec4 behind=print(q); col=mix(col,vec3(.12,.1,.08),behind.a*.75);\n        col=mix(col,vec3(.8,.66,.45)*(.6+.25*max(0.,dot(-w,LAMP))),film);\n        col+=room(reflect(rd,-w))*(.03+.4*f); }\n    }\n\n    if(opening&&!rim){ }\n    else if(rim){ float shine=pow(noise(p.xz*.9+4.),2.); float e=min(1.,abs(r-inside(15.)-.09)/.1); col=col*mix(.75,.4,e)+vec3(.75,.78,.76)*(1.-e)*(.12+shine*.9)+room(reflect(rd,vec3(0.,1.,0.)))*.35; }\n    else {\n      col=mix(col,vec3(.86,.7,.46)*.75,cling);\n      float light=.45+.6*max(0.,dot(n,normalize(LAMP)));\n      col=mix(col,ink.rgb*light,ink.a);\n      float fresnel=.035+.75*pow(1.-facing,4.5);\n      vec3 mirror=room(side?reflect(look,n):reflect(rd,n));\n      col=col*(1.-fresnel*.8)+mirror*fresnel*1.3;\n      // Windows and lamps along the glass\n      float a=atan(n.x,n.z);\n      float strip=smoothstep(.09,.03,abs(a+.95+p.y*.004))*smoothstep(2.,5.,p.y)*smoothstep(14.6,12.5,p.y);\n      float thin=smoothstep(.035,.01,abs(a-1.08))*smoothstep(3.,6.,p.y)*smoothstep(14.,11.,p.y);\n      col+=vec3(1.,.93,.82)*(strip*.2+thin*.16);\n      if(p.y<0.) col=mix(col,vec3(.05,.03,.02)+mirror*.9,.55)+vec3(.25)*smoothstep(.12,.0,abs(p.y+.55))*(1.-facing);\n      col*=1.-.5*smoothstep(.32,.05,facing);\n    }\n  }\n  if(!side){\n    // The rim again, as a line that never gets thinner than a pixel: from far, it would fall apart into dashes\n    float lip=line[2].w+.09; vec3 h0=onRim(ro,rd),h1=onRim(ro,rd+right/lens.x),h2=onRim(ro,rd+up/lens.x);\n    float r0=length(h0.xz); float per=length(vec2(length(h1.xz)-r0,length(h2.xz)-r0))+1e-5;\n    if(h0.y>0.&&h1.y>0.&&h2.y>0.&&r0<20.){\n      float wide=max(.7,.1/per),off=abs(r0-lip)/per; float a0=atan(h0.x,h0.z);\n      float line0=(1.-smoothstep(wide-.5,wide+.6,off))*(1.-smoothstep(1.2,2.6,wide))\n        // Not past the sides, where a coarse picture would smear it\n        *step(abs(h0.x),lip+.1+h0.y/lens.x);\n      col=mix(col,vec3(.3,.29,.27)+vec3(.5,.47,.42)*pow(noise(h0.xz*.9+4.),2.),line0*.8);\n      if(spill>0.) col=over(col,h0,a0,r0-line[2].w);\n    }\n  }\n  // Your own face keeps the light off what's right under it\n  col*=1.-near*.55*smoothstep(-.28,-.56,s.y/size.y);\n  vec2 v=(gl_FragCoord.xy-size*.5)/size; float far=dot(v,v);\n  col*=1.-smoothstep(.12,.62,far)*(.45+.5*mood.w);\n  col*=1.-.55*mood.w*smoothstep(.02,.3,far);\n  col=col*1.25/(1.+col*.32);\n  col=pow(max(col,0.),vec3(1./2.2));\n  gl_FragColor=vec4(col+(hash(gl_FragCoord.xy+world.z)-.5)*.018,1.);\n}";
function gA() {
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
function _A(e) {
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
function vA() {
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
	return t.save(), t.translate(f, p), t.scale(1.08, 1.08), t.fillStyle = t.strokeStyle = "#d9ab4a", _A(t), t.restore(), t.font = `600 ${192 * .2}px Georgia, "Times New Roman", serif`, t.textAlign = "center", t.fillStyle = a, t.fillText("EST. AT THE SHACK", f, i + 65.28), e;
}
var yA = (e, t, n) => e + (t - e) * n;
function bA(e) {
	let t = e.getContext("webgl", {
		antialias: !1,
		alpha: !1,
		powerPreference: "high-performance"
	});
	if (!t || !t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT)?.precision) return;
	let n = t.createProgram(), r = t.getExtension("KHR_parallel_shader_compile");
	for (let [e, r] of [[t.VERTEX_SHADER, mA], [t.FRAGMENT_SHADER, hA]]) {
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
		for (let [t, [r, i]] of [["pub", gA()], ["label", vA()]].entries()) {
			e.activeTexture(e.TEXTURE0 + t), e.bindTexture(e.TEXTURE_2D, e.createTexture()), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !0), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, i);
			for (let [t, n] of [
				[e.TEXTURE_MIN_FILTER, e.LINEAR],
				[e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE],
				[e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE]
			]) e.texParameteri(e.TEXTURE_2D, t, n);
			e.uniform1i(e.getUniformLocation(n, r), t);
		}
	}
	let s = pA(), c = -1e400;
	function l(e, t, r) {
		if (!(t >= c && t - c < 45)) {
			if (c === -1e400) {
				e.activeTexture(e.TEXTURE2), e.bindTexture(e.TEXTURE_2D, e.createTexture());
				for (let [t, n] of [
					[e.TEXTURE_MIN_FILTER, e.LINEAR],
					[e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE],
					[e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE]
				]) e.texParameteri(e.TEXTURE_2D, t, n);
				e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), e.uniform1i(e.getUniformLocation(n, "life"), 2), d("stage", aA.side, aA.low, aA.high - aA.low);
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
				let e = r.calm ? 0 : Math.sin(r.time / 900) * yA(.12, .04, r.raise), a = yA(-1.1, -6.3, r.raise) + e, o = yA(12.6, 3.6, r.raise), c = x([
					0,
					-a,
					-o
				]), l = yA(.36, .38 - .08 * Math.min(1, r.angle / 60), r.raise);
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
				d("lens", 310 * S * yA(p, 1, r.raise), 1, 0, m * (1 - r.raise));
				let h = x([
					13,
					-22,
					4
				]), g = f(r.shape, r.calm ? 1 : r.grip), _ = g[20];
				g.push([
					h[0] + 2,
					h[1] + yA(4, 6, r.raise),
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
var xA = { class: "relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col lg:pb-[env(safe-area-inset-bottom)] overflow-hidden select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] bg-bluey flat:bg-white" }, SA = ["aria-label"], CA = {
	key: 0,
	class: "pointer-events-none absolute inset-x-0 bottom-20 mx-auto lg:bottom-3 w-fit rounded-full border-[3px] border-black bg-yellowy px-4 py-1 font-black shadow-cartoon"
}, wA = {
	key: 1,
	class: "pointer-events-none absolute inset-x-0 top-[16%] mx-auto w-fit rounded-2xl border-[3px] border-black bg-greeny px-5 pt-[0.12em] font-tusker-7600 text-4xl leading-[1.25] text-black uppercase shadow-cartoon"
}, TA = { class: "flex w-full max-w-xs items-center gap-3 rounded-2xl border-[3px] border-black bg-yellowy p-3 text-black shadow-cartoon" }, EA = { class: "flex size-13 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white" }, ej = { class: "min-w-0 leading-tight" }, tj = { class: "block text-xs font-black uppercase" }, nj = { class: "block pt-[0.15em] font-tusker-7600 text-2xl leading-[1.1] uppercase" }, rj = { class: "block text-xs font-bold" }, ij = {
	key: 0,
	class: "font-tusker-7600 text-6xl tabular-nums"
}, aj = { class: "-mt-[0.2em] pt-[0.32em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.35rem]" }, oj = { class: "text-sm font-bold" }, sj = { class: "flex items-center justify-center gap-1 text-sm font-bold text-black/60 [@media(max-height:600px)]:hidden" }, cj = ["aria-pressed", "onClick"], lj = { class: "w-6 text-center font-tusker-7600 text-lg leading-none" }, uj = { class: "min-w-0 flex-1 truncate" }, dj = {
	key: 0,
	class: "font-black text-emerald-700 tabular-nums"
}, fj = { class: "w-16 text-right tabular-nums" }, pj = {
	key: 0,
	class: "mt-2 flex gap-2"
}, mj = ["value"], hj = ["value"], gj = {
	key: 1,
	class: "mt-1.5 text-sm font-bold tabular-nums"
}, _j = { class: "text-sm font-bold" }, vj = {
	key: 0,
	class: "mt-2 flex items-center justify-center gap-2 text-sm font-black"
}, yj = ["value", "disabled"], bj = ["value"], xj = {
	key: 1,
	class: "mt-1 text-sm font-bold text-black/60"
}, Sj = {
	key: 2,
	class: "truncate text-sm font-bold text-black/60"
}, Cj = {
	key: 3,
	class: "truncate text-sm font-bold text-black/60"
}, wj = {
	key: 3,
	class: "font-bold"
}, Tj = {
	key: 4,
	class: "font-bold"
}, Ej = {
	key: 5,
	class: "font-tusker-7600 text-4xl uppercase [paint-order:stroke_fill] max-lg:[-webkit-text-stroke:6px_#000]"
}, eM = {
	key: 7,
	role: "alert",
	class: "rounded-xl bg-white px-3 py-1 font-bold text-red-700"
}, tM = ["disabled"], nM = { class: "pt-[0.12em]" }, rM = "split-the-g-pov", iM = /* @__PURE__ */ Ea({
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
		} }, o = /* @__PURE__ */ U("loading"), s = /* @__PURE__ */ U(""), c = /* @__PURE__ */ U(), l = td(() => c.value?.board.find((e) => e.mine)), u = td(() => (c.value?.board.findIndex((e) => e.mine) ?? -1) + 1), d = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(), p = /* @__PURE__ */ U(), m = /* @__PURE__ */ U(), h = /* @__PURE__ */ U(0), g = /* @__PURE__ */ U(!1), _ = /* @__PURE__ */ U(), v = vm(), y = (e) => v?.data && c.value.board[e].score > 0 ? fm(v.data.pot, e + 1) : 0, b = td(() => Math.max(v?.records[dD.title]?.best ?? 0, g.value ? l.value?.score ?? 0 : 0)), x = /* @__PURE__ */ U(!1), S = /* @__PURE__ */ U(), C = /* @__PURE__ */ U(!1), w = td(() => S.value && aO.filter((e) => sO(e, S.value) >= e.need).length), T = /* @__PURE__ */ U(), E = [];
		async function D() {
			let e = (e) => [...cO(e), ...e.secret ? [oO.id] : []];
			try {
				let t = await r.api.progress?.();
				if (!t) return;
				let n = S.value && e(S.value);
				if (S.value = t, !n) return;
				let a = aO.filter((e) => cO(t).includes(e.id) && !n.includes(e.id)), o = [];
				a.length > 1 ? o.push({
					over: `${a.length} milestones!`,
					title: a.at(-1).title,
					text: `Also ${a.slice(0, -1).map((e) => e.title).join(", ")}. ${a.length} free Shack Packs wait in your binder`
				}) : a[0] && o.push({
					over: "Milestone!",
					title: a[0].title,
					text: "A free Shack Pack waits in your binder"
				}), t.secret && !n.includes(oO.id) && o.push({
					over: "Secret mission!",
					title: oO.title,
					text: oO.detail
				}), E.forEach(clearTimeout), E = o.flatMap((e, t) => [window.setTimeout(() => {
					T.value = {
						key: performance.now(),
						...e
					}, m.value?.burst(.5, .35, 160), j.win(!0), i("feel", "success");
				}, 1600 + t * 3700), window.setTimeout(() => T.value = void 0, 5e3 + t * 3700)]);
			} catch {}
		}
		let ee = /* @__PURE__ */ U(0);
		function O() {
			x.value = !1, localStorage.removeItem(`nullos.games.seen.${rM}`), ee.value++;
		}
		let k = td(() => v?.data?.jackpot?.shares.map((e) => `${e.mine ? "You" : e.name} +${e.won}`).join(", ")), A = Em(), j = e_(), M = Sk(j), N = 0, te = 0, ne = -1e400, re = 0, ie = /* @__PURE__ */ U(""), ae = 0;
		function oe(e, t, n) {
			ne = performance.now(), re = n, M.cheer(t), ie.value = e, clearTimeout(ae), ae = window.setTimeout(() => ie.value = "", Math.min(1600, n));
		}
		let se = 0, ce = 0, le = 0, P = !1, ue = 0, de = 0, fe = 1, pe = 0, I, me = /* @__PURE__ */ function(e) {
			return vr(e, !0);
		}(TD(0)), L = /* @__PURE__ */ U();
		function he(e) {
			let t = e.target;
			L.value = Number(t.value), o.value === "ready" && (me.value = TD(L.value)), t.blur();
		}
		let R = eO(me.value), z = [], ge = 0, _e = 0, ve = /* @__PURE__ */ U(!1), ye = 0, be = 0, xe, V = /* @__PURE__ */ new Set(), Se = 0, Ce = 0, we = 0, Te = 0, Ee = /* @__PURE__ */ U(1), et = 0, tt = /* @__PURE__ */ U("you"), nt = 0, rt = {
			you: "Ahhh…",
			breath: "Out of breath!",
			dry: "It stopped running: one gulp only"
		}, it = 0, at = /* @__PURE__ */ U(), ot = /* @__PURE__ */ U(), st = {
			top: 0,
			bottom: 0
		}, ct = td(() => [
			"waiting",
			"drinking",
			"saving"
		].includes(o.value)), lt = td(() => [
			"ready",
			"starting",
			"done",
			"unsaved"
		].includes(o.value)), ut, H = /* @__PURE__ */ U(!1), dt = /* @__PURE__ */ U(!1), ft = /* @__PURE__ */ U(), pt = /* @__PURE__ */ U(0);
		function mt() {
			ut = ft.value && bA(ft.value), H.value = !!ut;
		}
		let ht = 0, gt = td(() => {
			let e = l.value;
			return e ? e.score >= 99 ? "Split it!" : e.score >= 95 ? "So close!" : e.score >= 80 ? "Not bad" : e.offBy > 0 ? "Too scared" : "Too greedy" : "";
		}), _t = td(() => {
			let e = l.value;
			if (!e) return "";
			let t = Math.abs(e.offBy / 100 * 15 * 10);
			return t < .05 ? "Right through the middle." : `${t.toFixed(1)} mm ${e.offBy > 0 ? "above" : "below"} the middle of the G`;
		}), vt = (e) => `${e}${e === 1 ? "st" : e === 2 ? "nd" : e === 3 ? "rd" : "th"}`;
		function yt(e) {
			let t = c.value && c.value.day !== e.day;
			c.value = e, [
				"loading",
				"ready",
				"saving",
				"done"
			].includes(o.value) && (me.value = TD(o.value === "ready" ? L.value ?? e.shape : e.shape)), e.redo && (L.value === void 0 || o.value === "saving") && (L.value = (e.shape + +!!e.board.some((e) => e.mine)) % wD.length), ce = performance.now() + e.resetsAt - e.serverNow, (o.value === "loading" || o.value === "done" && (t || !l.value)) && (l.value ? (Te = 62 + l.value.offBy, h.value = l.value.score, g.value = !0, se = 1e400, o.value = "done") : (xt(), g.value = !1, o.value = "ready"));
		}
		async function bt() {
			if (!(P || document.hidden || ![
				"loading",
				"ready",
				"done"
			].includes(o.value))) {
				P = !0, le = performance.now();
				try {
					let e = await r.api.state();
					[
						"loading",
						"ready",
						"done"
					].includes(o.value) && yt(e), o.value !== "ready" && (s.value = "");
				} catch (e) {
					c.value || (s.value = e.message);
				} finally {
					P = !1;
				}
			}
		}
		function xt() {
			R = eO(me.value), z = [], Te = fD, ye = we = 0, ve.value = !1, V.clear(), Ee.value = 1, et = 0, tt.value = "you";
		}
		async function St() {
			if (o.value === "ready" || o.value === "done" && g.value && c.value?.redo) {
				j.unlock(), o.value = "starting", s.value = "", E.forEach(clearTimeout), T.value = void 0;
				try {
					let e = await r.api.start(c.value?.redo ? L.value : void 0);
					I = {
						id: e.id,
						glass: ED(e.seed, e.shape)
					}, me.value = I.glass.shape, xt(), g.value = !1, o.value = "waiting", oe("Sláinte!", .35, 1500);
				} catch (e) {
					s.value = e.message, o.value = "ready";
				}
			}
		}
		let Ct = () => Math.max(240, Math.min(340, (p.value?.clientHeight ?? 0) * .75));
		function wt(e) {
			!ve.value && ["waiting", "drinking"].includes(o.value) && R.letGo === void 0 && (e && (p.value?.setPointerCapture(e.pointerId), be = e.clientY), xe = e?.pointerId, ve.value = !0, ye = 0, o.value === "waiting" && (ge = performance.now()), o.value = "drinking", i("feel", "light"));
		}
		function Tt(e) {
			if (!ve.value || e.pointerId !== xe) return;
			let t = Ct();
			be = Math.max(be, e.clientY), be = Math.min(be, e.clientY + t), ye = (be - e.clientY) / t * pD;
		}
		function Et(e) {
			!ve.value || e && e.pointerId !== xe || (ve.value = !1, R.drank ? (j.tone(500, 240, .1, .1), i("feel", "light")) : (xt(), o.value = "waiting"));
		}
		let en = [
			"Space",
			"ArrowUp",
			"ArrowDown"
		];
		function tn(e) {
			en.includes(e.code) && ["waiting", "drinking"].includes(o.value) && (e.type !== "keydown" || !e.target.closest?.("button, a, [role=dialog]") || ve.value) && (e.preventDefault(), e.type === "keyup" ? (V.delete(e.code), e.code === "Space" && Et()) : e.repeat || (V.add(e.code), e.code === "Space" && wt()));
		}
		function nn(e) {
			for (e - ge > 300 && (ge = e - 300); e - ge >= 20 && !R.over;) {
				ge += 20, V.has("Space") && (ye = Math.max(0, Math.min(pD, ye + (Number(V.has("ArrowUp")) - Number(V.has("ArrowDown"))) * 8)));
				let e = ve.value && z.length < 1500 ? Math.max(1, Math.min(pD, Math.round(ye))) : 0;
				z.length < 1500 && z.push(e);
				let t = R.letGo === void 0;
				nO(I.glass, R, e), t && R.letGo !== void 0 && (tt.value = rO(R, e > 0));
			}
			Te = R.level, Ee.value = Math.max(0, 1 - R.breath / hD), R.letGo !== void 0 && ve.value && (ve.value = !1, i("feel", "error"), j.tone(300, 120, .3, .15)), R.flow > 60 && e > nt && (nt = e + 150, j.tone(330, 130, .09, .07, "triangle"), i("feel", "light")), !R.drank && z.length > 750 && (xt(), o.value = "waiting"), R.flow > 0 && R.breath > we * 2e3 * Math.PI / I.glass.rhythm && (we++, j.tone(210, 95, .13, .2, "sine"), i("feel", "light")), Ee.value < .5 && e > de && !R.over && (de = e + 260 + Ee.value * 700, j.heartbeat()), R.over && (_e = e, j.tone(150, 60, .12, .25, "square", .75), rn());
		}
		async function rn() {
			if (I) {
				o.value = "saving", s.value = "";
				try {
					let e = await r.api.finish(I.id, z), t = _e + 1100 - performance.now();
					if (t > 0 && await new Promise((e) => setTimeout(e, t)), yt(e), !l.value) {
						I = void 0, xt(), o.value = "ready";
						return;
					}
					h.value = ue = 0, g.value = !1, N = performance.now(), o.value = "done";
				} catch (e) {
					s.value = e.message, o.value = "unsaved";
				}
			}
		}
		function an() {
			I = void 0, o.value = "loading", s.value = "", bt();
		}
		function on() {
			let { score: e } = l.value;
			g.value = !0, h.value = e, te = performance.now(), se = 0, D(), e >= 95 ? (m.value?.burst(.5, .5, e >= 99 ? 240 : 120), eh(p.value, e >= 99 ? 14 : 7), j.win(e >= 99), oe("", 1, 4200)) : e >= 80 ? (m.value?.burst(.5, .5, 30), j.tone(523, 784, .25, .14), oe("", .5, 2200)) : j.lose(), i("feel", e >= 80 ? "success" : "error");
		}
		function sn() {
			document.hidden ? Et() : bt();
		}
		function cn(e) {
			if (ht = requestAnimationFrame(cn), c.value && o.value === "done") {
				let t = Math.max(0, Math.ceil((ce - e) / 1e3)), n = (e) => String(e).padStart(2, "0");
				d.value = `${n(Math.floor(t / 3600))}:${n(Math.floor(t / 60) % 60)}:${n(t % 60)}`;
			}
			e - le > (e > ce ? 2e3 : 1e4) && bt();
			let t = c.value?.board ?? [];
			if (g.value && se < t.length && e > te + 500 + se * 160 && j.tick(se++ + 2, .08), o.value === "drinking" && I && nn(e), o.value === "done" && !g.value) {
				let t = Math.min(1, (e - N) / 900);
				h.value = l.value.score * (1 - (1 - t) ** 3), h.value > ue * 8 && j.tick(ue++, .07), t === 1 && on();
			}
			let n = Math.max(6, ...t.filter((e) => e.score > 0).map((e) => Math.abs(e.offBy))), r = o.value === "done" && g.value && e > te + 400 ? Math.min(2, Math.max(1, 50 / n)) : o.value === "done" && !A ? 2 : 1, i = Math.min(100, e - pe);
			pe = e, fe += (r - fe) * (1 - Math.exp(-i / 160));
			let a = o.value === "drinking" && !R.over ? R.angle : 0;
			Se += (a - Se) * (1 - Math.exp(-i / (R.over ? 170 : 40))), Ce += (Number(o.value === "drinking" && a > 4) - Ce) * (1 - Math.exp(-i / 150));
			let s = f.value, u = s?.getContext("2d");
			if (!s || !u) return;
			let p = Math.min(2, window.devicePixelRatio || 1), m = Math.round(s.clientWidth * p), v = Math.round(s.clientHeight * p);
			(s.width !== m || s.height !== v) && (s.width = m, s.height = v);
			let y = !uD(), b = st.bottom ? 1 - Math.exp(-i / 120) : 1;
			st.top += ((y ? at.value?.offsetHeight ?? 0 : 0) - st.top) * b, st.bottom += ((y ? ot.value?.offsetHeight ?? 0 : 0) - st.bottom) * b;
			let x = v - st.bottom * p, S = Math.min(m / 360, x / 470);
			u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, m, v), ut?.lost() && (ut = void 0, H.value = !1, ++pt.value < 6 && hi(mt));
			let C = o.value === "loading" ? fD : Te;
			it = me.value.surfaceOf(me.value.volumeOf(C), Se, it || 7.5);
			let w = o.value === "drinking" ? R.flow - 60 : 0;
			et += ((w > 0 ? Math.min(1, .3 + w / 120) : 0) - et) * (1 - Math.exp(-i / 70));
			let T = et > .02 ? et : 0, E = (e - N) / 1e3, D = o.value === "done" && !A && E < 1.3 ? .13 * Math.exp(-E * 2.4) * Math.sin(E * 13) * (1 - E / 1.3) : 0;
			M.play(e, o.value === "drinking" ? .4 : 1);
			let ee = Math.min(1, Math.max(0, (e - ne) / 260)) * Math.min(1, Math.max(0, (ne + re - e) / 500)), O = ut?.check();
			if (O === "failed" && (ut = void 0, H.value = !1), dt.value = O === "preparing", ut?.draw({
				shape: me.value,
				width: s.clientWidth,
				height: s.clientHeight,
				top: st.top,
				bottom: st.bottom,
				middle: o.value === "done" ? Te / 100 * 15 : it,
				foam: o.value === "done" ? 1.1 : R.foam,
				angle: Se,
				raise: Ce,
				grip: Ce,
				spill: T,
				rock: D,
				flow: Math.min(1, R.flow / 60),
				drank: R.drank,
				lace: o.value === "done" ? 1 : Math.min(1, R.drank / 50),
				stir: o.value === "done" ? .2 : .5,
				dizzy: o.value === "drinking" ? 1 - Ee.value : 0,
				time: e,
				calm: A,
				toast: ee,
				side: o.value === "done" ? {
					size: S / p * 22 * fe,
					y: x / p - (470 - mk) * (S / p)
				} : void 0
			}), ut && o.value !== "done") return;
			if (o.value !== "done") {
				uk(u, {
					shape: me.value,
					width: m,
					height: v,
					level: C,
					middle: it / 15 * 100,
					angle: Se,
					raise: Ce,
					flow: Math.min(1, R.flow / 60),
					spill: T,
					dizzy: o.value === "drinking" ? 1 - Ee.value : 0,
					time: e,
					calm: A
				});
				return;
			}
			if (u.setTransform(S, 0, 0, S, (m - 360 * S) / 2, x - 470 * S), u.translate(180, mk), u.scale(fe, fe), u.translate(-180, -mk), ut ? g.value && vk(u) : _k(u, {
				shape: me.value,
				level: Te,
				stir: Math.exp(-(e - N) / 260),
				reveal: g.value,
				time: e
			}), !g.value) return;
			let k = t.map((e, t) => ({
				...e,
				place: t + 1
			})).filter((e) => e.place <= 16 || e.mine);
			u.setTransform(S, 0, 0, S, (m - 360 * S) / 2, x - 470 * S), gk(u, k.reverse().slice(0, se).map((e) => ({
				name: e.mine ? "You" : e.name,
				level: 62 + e.offBy,
				mine: e.mine,
				place: e.place,
				dim: _.value !== void 0 && _.value !== e.place - 1
			})), fe, Math.max(0, (st.top * p - (x - 470 * S)) / S));
		}
		let ln;
		return ho(() => {
			ln = cD("#22120a"), mt(), bt(), D(), ht = requestAnimationFrame(cn), document.addEventListener("visibilitychange", sn), document.addEventListener("keydown", tn), document.addEventListener("keyup", tn);
		}), vo(() => {
			ln?.(), cancelAnimationFrame(ht), document.removeEventListener("visibilitychange", sn), document.removeEventListener("keydown", tn), document.removeEventListener("keyup", tn), clearTimeout(ae), E.forEach(clearTimeout), j.close(), ut?.close();
		}), (e, t) => (K(), q("div", xA, [
			J("div", {
				ref_key: "bar",
				ref: at,
				class: F(["relative z-50 transition-opacity duration-300 lg:col-start-2 lg:row-start-1 lg:bg-white", ct.value && "max-lg:pointer-events-none max-lg:opacity-0"])
			}, [(K(), Tl(Tg, {
				key: ee.value,
				class: "max-lg:[&_h1]:text-white [&>.h-11]:hidden",
				sound: W(j),
				game: {
					...W(dD),
					id: rM
				},
				"how-to": n,
				quiet: o.value !== "ready" && !(o.value === "done" && g.value)
			}, {
				default: na(() => [rs(e.$slots, "header", {}, () => [t[5] ||= J("h1", { class: "py-2 text-center font-tusker-7600 text-3xl uppercase" }, "Split the G", -1)])]),
				_: 3
			}, 8, [
				"sound",
				"game",
				"quiet"
			])), W(v)?.data ? (K(), Tl(iA, {
				key: 0,
				pot: W(v).data.pot,
				best: b.value,
				place: g.value ? u.value : 0,
				poured: c.value?.poured ?? 0,
				goals: S.value && `${w.value}/${W(aO).length}`,
				onGoals: t[0] ||= (e) => C.value = !0,
				onClub: t[1] ||= (e) => x.value = !0
			}, null, 8, [
				"pot",
				"best",
				"place",
				"poured",
				"goals"
			])) : Z("", !0)], 2),
			C.value && S.value ? (K(), Tl(SO, {
				key: 0,
				progress: S.value,
				onClose: t[2] ||= (e) => C.value = !1
			}, null, 8, ["progress"])) : Z("", !0),
			x.value && W(v) ? (K(), Tl(eg, {
				key: 1,
				club: W(v),
				onClose: t[3] ||= (e) => x.value = !1,
				onHowTo: O
			}, null, 8, ["club"])) : Z("", !0),
			Y(ig, { keys: "Hold Space, tip with ↑ and ↓, let go to stop" }),
			J("div", {
				ref_key: "stage",
				ref: p,
				class: "touch-none overflow-hidden select-none max-lg:absolute max-lg:inset-0 lg:relative lg:min-h-0 lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] lg:border-black",
				onPointerdown: t[4] ||= am((e) => wt(e), ["prevent"]),
				onPointermove: Tt,
				onPointerup: Et,
				onPointercancel: Et
			}, [
				ra((K(), q("canvas", {
					key: pt.value,
					ref_key: "realCanvas",
					ref: ft,
					class: "absolute inset-0 block h-full w-full",
					"aria-hidden": "true"
				})), [[sf, H.value]]),
				J("canvas", {
					ref_key: "canvas",
					ref: f,
					class: "absolute inset-0 block h-full w-full",
					role: "img",
					"aria-label": o.value === "done" ? "A pint glass with a G on it" : "A pint in your hand, seen through your own eyes"
				}, null, 8, SA),
				o.value === "waiting" ? (K(), q("p", CA, " Hold, and slide up to drink ")) : Z("", !0),
				ie.value ? ra((K(), q("p", wA, [X(B(ie.value), 1)])), [[W(nh), ie.value]]) : Z("", !0),
				T.value ? (K(), q("div", {
					key: T.value.key,
					class: "pointer-events-none absolute inset-x-3 top-[22%] z-30 flex justify-center",
					role: "status"
				}, [ra((K(), q("div", TA, [J("span", EA, [Y(Ek, {
					name: "trophy",
					class: "size-7"
				})]), J("span", ej, [
					J("b", tj, B(T.value.over), 1),
					J("span", nj, B(T.value.title), 1),
					J("span", rj, B(T.value.text), 1)
				])])), [[W(nh), T.value.key]])])) : Z("", !0),
				Y(rh, {
					ref_key: "confetti",
					ref: m
				}, null, 512)
			], 544),
			J("div", {
				ref_key: "panel",
				ref: ot,
				class: F(["relative z-10 flex shrink-0 items-center justify-center px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:h-72 lg:bg-white flat:h-auto flat:min-h-52 flat:pt-0 flat:pb-1", [!lt.value && "max-lg:bg-linear-to-t max-lg:from-black/80 max-lg:to-transparent max-lg:pt-10 max-lg:text-white", ct.value && "pointer-events-none max-lg:min-h-24"]])
			}, [J("div", {
				class: F(["w-full max-w-sm", lt.value && "max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-3 max-lg:shadow-cartoon"]),
				"aria-live": "polite"
			}, [
				o.value === "done" && l.value && !g.value ? (K(), q("p", ij, B(h.value.toFixed(2)) + "%", 1)) : o.value === "done" && l.value ? (K(), q(G, { key: 1 }, [
					ra((K(), q("h2", aj, [X(B(gt.value) + " " + B(l.value.score.toFixed(2)) + "%", 1)])), [[W(nh), gt.value]]),
					J("p", oj, B(_t.value) + B(_t.value.endsWith(".") ? "" : ".") + " " + B(l.value.shirt > 4 ? `${l.value.shirt} ml on your shirt.` : "") + " " + B(u.value === 1 && l.value.score ? "You're in the lead!" : `${vt(u.value)} of ${c.value.board.length} so far.`) + " " + B(y(u.value - 1) ? `Worth ${y(u.value - 1)} coins if it holds.` : ""), 1),
					J("p", sj, [Y(Ek, {
						name: "trophy",
						class: "size-4"
					}), X("Best ever: " + B(b.value.toFixed(2)) + "%" + B(b.value && l.value.score >= b.value ? " (new!)" : ""), 1)]),
					J("ol", { class: F(["mt-2 [@media(max-height:600px)]:hidden touch-pan-y overflow-y-auto overscroll-contain rounded-xl border-[3px] border-black text-left", c.value.redo ? "max-h-14 [@media(min-height:700px)]:max-h-29" : "max-h-28 [@media(min-height:700px)]:max-h-39"]) }, [(K(!0), q(G, null, ns(c.value.board, (e, t) => ra((K(), q("li", {
						key: t,
						class: "border-t border-black/10 first:border-t-0"
					}, [J("button", {
						type: "button",
						class: F(["flex min-h-9 w-full items-center gap-2 px-3 text-left text-sm font-bold", e.mine ? "bg-yellowy" : _.value === t && "bg-black/10"]),
						"aria-pressed": _.value === t,
						onClick: (e) => _.value = _.value === t ? void 0 : t
					}, [
						J("span", lj, B([
							"🥇",
							"🥈",
							"🥉"
						][t] ?? t + 1), 1),
						J("span", uj, B(e.mine ? "You" : e.name), 1),
						y(t) ? (K(), q("span", dj, "+" + B(y(t)), 1)) : Z("", !0),
						J("span", fj, B(e.score.toFixed(2)) + "%", 1)
					], 10, cj)])), [[a, e.mine]])), 128))], 2),
					c.value.redo ? (K(), q("div", pj, [J("select", {
						value: L.value,
						"aria-label": "Glass, for testing",
						class: "min-h-11 w-32 max-[359px]:w-24 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-2 text-base font-black",
						onChange: he
					}, [(K(!0), q(G, null, ns(W(wD), (e, t) => (K(), q("option", {
						key: e.name,
						value: t
					}, B(e.name), 9, hj))), 128))], 40, mj), J("button", {
						type: "button",
						class: "flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl border-[3px] border-black bg-greeny font-black whitespace-nowrap shadow-cartoon max-[359px]:text-sm active:translate-y-0.5",
						"data-key": "Space",
						onClick: St
					}, [Y(Ek, {
						name: "again",
						class: "size-5"
					}), t[6] ||= X("Drink another ", -1)])])) : (K(), q("p", gj, "Next pint in " + B(d.value), 1))
				], 64)) : o.value === "ready" || o.value === "starting" ? (K(), q(G, { key: 2 }, [
					t[8] ||= J("h2", { class: "pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] uppercase" }, "Split the G", -1),
					J("p", _j, B(c.value?.redo ? "" : `Today's glass: ${me.value.name}. `) + "Get the black line across the middle of the G, in one go. " + B(W(v)?.data ? "The 3 closest share the jackpot at midnight." : "A last mouthful goes down after you stop."), 1),
					c.value?.redo ? (K(), q("label", vj, [t[7] ||= X(" Glass (testing) ", -1), J("select", {
						value: L.value,
						disabled: o.value === "starting",
						class: "min-h-11 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-3 text-base font-black text-black",
						onChange: he
					}, [(K(!0), q(G, null, ns(W(wD), (e, t) => (K(), q("option", {
						key: e.name,
						value: t
					}, B(e.name), 9, bj))), 128))], 40, yj)])) : (K(), q("p", xj, B(c.value?.poured ? `${c.value.poured} drank theirs today. Drink yours to see where they landed.` : "Be the first to drink today."), 1)),
					k.value && !c.value?.redo ? (K(), q("p", Sj, "Last time: " + B(k.value), 1)) : c.value?.champion && !c.value.redo ? (K(), q("p", Cj, " Yesterday's winner: " + B(c.value.champion.name) + ", " + B(c.value.champion.score.toFixed(2)) + "% ", 1)) : Z("", !0)
				], 64)) : o.value === "loading" && !s.value ? (K(), q("p", wj, "Loading…")) : o.value === "waiting" ? (K(), q("p", Tj, "Your glass: " + B(me.value.name) + ". Ready when you are.", 1)) : o.value === "drinking" && (ve.value || tt.value === "you") ? (K(), q("p", Ej, B(Ee.value < .3 ? "Out of air…" : "Let go to stop"), 1)) : o.value === "drinking" || o.value === "saving" ? (K(), q("p", {
					key: 6,
					class: F(tt.value === "you" ? "font-bold" : "font-tusker-7600 text-3xl uppercase")
				}, B(rt[tt.value]), 3)) : Z("", !0),
				s.value ? (K(), q("p", eM, B(s.value), 1)) : Z("", !0),
				o.value === "ready" || o.value === "starting" ? (K(), q("button", {
					key: 8,
					type: "button",
					class: "mt-3 h-16 w-full rounded-2xl border-[3px] border-black flex items-center justify-center gap-2 bg-greeny font-tusker-7600 text-2xl whitespace-nowrap text-black max-[359px]:text-xl shadow-cartoon active:translate-y-0.5 disabled:opacity-60",
					disabled: o.value === "starting" || dt.value,
					"data-key": "Space",
					onClick: St
				}, [Y(Ek, {
					name: "play",
					class: "size-6"
				}), J("span", nM, B(dt.value ? "Pouring…" : "Grab today's pint"), 1)], 8, tM)) : o.value === "unsaved" ? (K(), q("button", {
					key: 9,
					type: "button",
					class: "mt-3 w-full rounded-2xl border-[3px] border-black bg-yellowy px-4 py-2.5 text-lg font-black shadow-cartoon active:translate-y-0.5",
					onClick: rn
				}, " Send my gulp again ")) : Z("", !0),
				o.value === "unsaved" ? (K(), q("button", {
					key: 10,
					type: "button",
					class: "mt-1 min-h-11 w-full font-black",
					onClick: an
				}, "Start over")) : Z("", !0)
			], 2)], 2)
		]));
	}
}), aM = { class: "flex items-center gap-2 px-2 pt-[max(0.25rem,env(safe-area-inset-top))] pb-1.5" }, oM = { class: "min-w-0 flex-1 truncate pt-[0.12em] text-center font-tusker-7600 text-xl leading-[1.15] uppercase sm:text-2xl flat:text-[1.05rem]" }, sM = /* @__PURE__ */ Ea({
	__name: "GameBar",
	props: { title: {} },
	emits: ["quit"],
	setup(e) {
		return (t, n) => (K(), q("header", aM, [
			J("a", {
				href: "/games",
				"aria-label": "Quit, back to the games",
				class: "flex min-h-11 shrink-0 items-center gap-1.5 rounded-[0.875rem] border-[3px] border-black bg-white px-3 font-tusker-7600 text-lg whitespace-nowrap uppercase shadow-[2px_2px_0_0_#000] active:translate-y-0.5",
				onClick: n[0] ||= am((e) => t.$emit("quit"), ["exact", "prevent"])
			}, [...n[1] ||= [J("svg", {
				viewBox: "0 0 24 24",
				class: "size-5",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "3",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [J("path", { d: "m12 19-7-7 7-7M19 12H5" })], -1), J("span", { class: "pt-[0.12em] leading-[1.15]" }, "Quit", -1)]]),
			J("h1", oM, B(e.title), 1),
			n[2] ||= J("span", { class: "w-11 shrink-0" }, null, -1)
		]));
	}
}), cM = {
	key: 1,
	class: "flex h-svh flex-col"
}, lM = {
	key: 0,
	class: "m-auto w-full max-w-sm p-4 text-center"
}, uM = {
	role: "alert",
	class: "rounded-2xl border-[3px] border-black bg-bluey p-5 shadow-cartoon"
}, dM = { class: "font-tusker-7600 text-3xl uppercase" }, fM = { class: "mt-1 font-bold" }, pM = /* @__PURE__ */ Ea({
	__name: "GameRoot",
	props: {
		page: { type: [Object, Function] },
		pageProps: {},
		title: {},
		check: { type: Function }
	},
	emits: ["quit"],
	setup(e) {
		let t = e, n = /* @__PURE__ */ U("checking"), r = /* @__PURE__ */ U("");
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
		return ho(() => document.addEventListener("keydown", a)), vo(() => document.removeEventListener("keydown", a)), (t, a) => n.value === "ready" ? (K(), Tl(Eo(e.page), de(su({ key: 0 }, e.pageProps)), {
			header: na(() => [Y(sM, {
				title: e.title,
				onQuit: a[0] ||= (e) => t.$emit("quit")
			}, null, 8, ["title"])]),
			_: 1
		}, 16)) : (K(), q("div", cM, [Y(sM, {
			title: e.title,
			onQuit: a[1] ||= (e) => t.$emit("quit")
		}, null, 8, ["title"]), n.value === "failed" ? (K(), q("div", lM, [J("div", uM, [
			J("h2", dM, B(e.title) + " can't start", 1),
			J("p", fM, B(r.value), 1),
			J("button", {
				type: "button",
				class: "mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5",
				onClick: i
			}, " Try again ")
		])])) : Z("", !0)]));
	}
}), mM = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:\"\";--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%}}}@layer theme{:root,:host{--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-emerald-700:oklch(50.8% .118 165.612);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--text-6xl:3.75rem;--text-6xl--line-height:1;--text-7xl:4.5rem;--text-7xl--line-height:1;--text-8xl:6rem;--text-8xl--line-height:1;--font-weight-normal:400;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--radius-3xl:1.5rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--color-yellowy:#ffe927;--color-bluey:#70acfe;--color-greeny:#5fd0b4;--color-pinky:#ff9cdd;--color-orangey:#ffa24b;--color-purpley:#c891f3;--color-reddy:#ff6161;--color-gold:#ffc233;--font-tusker-7600:tusker-7600, Impact, sans-serif}}@layer base,components;@layer utilities{.\\[container-type\\:inline-size\\]{container-type:inline-size}.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-x-2{inset-inline:calc(var(--spacing) * 2)}.inset-x-3{inset-inline:calc(var(--spacing) * 3)}.top-0{top:0}.top-1\\/2{top:50%}.top-1\\/3{top:33.3333%}.top-2{top:calc(var(--spacing) * 2)}.top-6{top:calc(var(--spacing) * 6)}.top-20{top:calc(var(--spacing) * 20)}.top-\\[16\\%\\]{top:16%}.top-\\[22\\%\\]{top:22%}.top-\\[30\\%\\]{top:30%}.top-\\[36\\%\\]{top:36%}.top-\\[38\\%\\]{top:38%}.top-\\[40\\%\\]{top:40%}.top-\\[42\\%\\]{top:42%}.top-\\[47\\%\\]{top:47%}.top-\\[50\\.4\\%\\]{top:50.4%}.top-\\[calc\\(100\\%-3px\\)\\]{top:calc(100% - 3px)}.top-full{top:100%}.right-2{right:calc(var(--spacing) * 2)}.right-3{right:calc(var(--spacing) * 3)}.-bottom-\\[6\\%\\]{bottom:-6%}.-bottom-\\[12\\%\\]{bottom:-12%}.bottom-0{bottom:0}.bottom-2{bottom:calc(var(--spacing) * 2)}.bottom-3{bottom:calc(var(--spacing) * 3)}.bottom-10{bottom:calc(var(--spacing) * 10)}.bottom-20{bottom:calc(var(--spacing) * 20)}.bottom-\\[8\\%\\]{bottom:8%}.bottom-\\[36\\%\\]{bottom:36%}.bottom-full{bottom:100%}.-left-\\[7\\%\\]{left:-7%}.-left-\\[14\\%\\]{left:-14%}.left-0{left:0}.left-2{left:calc(var(--spacing) * 2)}.left-3{left:calc(var(--spacing) * 3)}.left-4{left:calc(var(--spacing) * 4)}.left-\\[32\\.7\\%\\]{left:32.7%}.left-\\[56\\%\\]{left:56%}.left-\\[62\\%\\]{left:62%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.col-start-2{grid-column-start:2}.row-start-3{grid-row-start:3}.m-auto{margin:auto}.-mx-2{margin-inline:calc(var(--spacing) * -2)}.mx-2{margin-inline:calc(var(--spacing) * 2)}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-4{margin-inline:calc(var(--spacing) * 4)}.mx-auto{margin-inline:auto}.-mt-\\[0\\.1em\\]{margin-top:-.1em}.-mt-\\[0\\.2em\\]{margin-top:-.2em}.-mt-\\[0\\.15em\\]{margin-top:-.15em}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-auto{margin-top:auto}.-mb-1{margin-bottom:calc(var(--spacing) * -1)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-14{margin-bottom:calc(var(--spacing) * 14)}.-ml-1{margin-left:calc(var(--spacing) * -1)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.table{display:table}.aspect-\\[10\\/9\\]{aspect-ratio:10/9}.aspect-square{aspect-ratio:1}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-10{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.size-13{width:calc(var(--spacing) * 13);height:calc(var(--spacing) * 13)}.size-14{width:calc(var(--spacing) * 14);height:calc(var(--spacing) * 14)}.size-\\[0\\.83em\\]{width:.83em;height:.83em}.h-2{height:calc(var(--spacing) * 2)}.h-3{height:calc(var(--spacing) * 3)}.h-5{height:calc(var(--spacing) * 5)}.h-9{height:calc(var(--spacing) * 9)}.h-11{height:calc(var(--spacing) * 11)}.h-13{height:calc(var(--spacing) * 13)}.h-14{height:calc(var(--spacing) * 14)}.h-16{height:calc(var(--spacing) * 16)}.h-18{height:calc(var(--spacing) * 18)}.h-20{height:calc(var(--spacing) * 20)}.h-28{height:calc(var(--spacing) * 28)}.h-46{height:calc(var(--spacing) * 46)}.h-52{height:calc(var(--spacing) * 52)}.h-56{height:calc(var(--spacing) * 56)}.h-60{height:calc(var(--spacing) * 60)}.h-\\[1\\.9rem\\]{height:1.9rem}.h-\\[88\\%\\]{height:88%}.h-\\[88svh\\]{height:88svh}.h-\\[118\\%\\]{height:118%}.h-\\[min\\(78\\%\\,19rem\\)\\]{height:min(78%,19rem)}.h-full{height:100%}.h-svh{height:100svh}.max-h-14{max-height:calc(var(--spacing) * 14)}.max-h-28{max-height:calc(var(--spacing) * 28)}.max-h-\\[88svh\\]{max-height:88svh}.max-h-full{max-height:100%}.min-h-0{min-height:0}.min-h-9{min-height:calc(var(--spacing) * 9)}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-12{min-height:calc(var(--spacing) * 12)}.min-h-13{min-height:calc(var(--spacing) * 13)}.min-h-14{min-height:calc(var(--spacing) * 14)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-14{width:calc(var(--spacing) * 14)}.w-16{width:calc(var(--spacing) * 16)}.w-18{width:calc(var(--spacing) * 18)}.w-20{width:calc(var(--spacing) * 20)}.w-32{width:calc(var(--spacing) * 32)}.w-\\[22\\%\\]{width:22%}.w-\\[28\\%\\]{width:28%}.w-\\[46\\%\\]{width:46%}.w-auto{width:auto}.w-fit{width:fit-content}.w-full{width:100%}.max-w-60{max-width:calc(var(--spacing) * 60)}.max-w-\\[25rem\\]{max-width:25rem}.max-w-\\[85\\%\\]{max-width:85%}.max-w-\\[92\\%\\]{max-width:92%}.max-w-\\[94\\%\\]{max-width:94%}.max-w-full{max-width:100%}.max-w-md{max-width:var(--container-md)}.max-w-none{max-width:none}.max-w-sm{max-width:var(--container-sm)}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-14{min-width:calc(var(--spacing) * 14)}.min-w-40{min-width:calc(var(--spacing) * 40)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.basis-full{flex-basis:100%}.table-fixed{table-layout:fixed}.origin-\\[10\\%_60\\%\\]{transform-origin:10% 60%}.origin-\\[15\\%_110\\%\\]{transform-origin:15% 110%}.origin-bottom{transform-origin:bottom}.origin-left{transform-origin:0}.origin-top{transform-origin:top}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-3{--tw-translate-y:calc(var(--spacing) * -3);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-50{--tw-scale-x:50%;--tw-scale-y:50%;--tw-scale-z:50%;scale:var(--tw-scale-x) var(--tw-scale-y)}.-rotate-6{rotate:-6deg}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-pointer{cursor:pointer}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.\\[appearance\\:textfield\\]{appearance:textfield}.auto-cols-fr{grid-auto-columns:minmax(0,1fr)}.grid-flow-col{grid-auto-flow:column}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.grid-cols-11{grid-template-columns:repeat(11,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}:where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.divide-y-2>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(2px * var(--tw-divide-y-reverse));border-bottom-width:calc(2px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-black\\/10>:not(:last-child)){border-color:#0000001a}@supports (color:color-mix(in lab, red, red)){:where(.divide-black\\/10>:not(:last-child)){border-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\\[0\\.875rem\\]{border-radius:.875rem}.rounded-\\[1\\.4rem\\]{border-radius:1.4rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-3xl{border-top-left-radius:var(--radius-3xl);border-top-right-radius:var(--radius-3xl)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-4{border-style:var(--tw-border-style);border-width:4px}.border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.border-x-4{border-inline-style:var(--tw-border-style);border-inline-width:4px}.border-y-\\[3px\\]{border-block-style:var(--tw-border-style);border-block-width:3px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-t-\\[3px\\]{border-top-style:var(--tw-border-style);border-top-width:3px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\\[\\#8a4f2a\\]\\/25{border-color:oklab(48.9462% .0593914 .0733466/.25)}.border-black{border-color:var(--color-black)}.border-black\\/10{border-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.border-black\\/10{border-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.border-black\\/40{border-color:#0006}@supports (color:color-mix(in lab, red, red)){.border-black\\/40{border-color:color-mix(in oklab, var(--color-black) 40%, transparent)}}.border-red-600{border-color:var(--color-red-600)}.border-transparent{border-color:#0000}.bg-\\[\\#0d1b46\\]{background-color:#0d1b46}.bg-\\[\\#1f2560\\]{background-color:#1f2560}.bg-\\[\\#2a1250\\]{background-color:#2a1250}.bg-\\[\\#2a1838\\]{background-color:#2a1838}.bg-\\[\\#2f7d5b\\]{background-color:#2f7d5b}.bg-\\[\\#6a1f8c\\]{background-color:#6a1f8c}.bg-\\[\\#8a4f2a\\]{background-color:#8a4f2a}.bg-\\[\\#62bff7\\]{background-color:#62bff7}.bg-\\[\\#160a3d\\]{background-color:#160a3d}.bg-\\[\\#12082f\\]{background-color:#12082f}.bg-\\[\\#ffb45e\\]{background-color:#ffb45e}.bg-\\[\\#fff1cf\\]{background-color:#fff1cf}.bg-black{background-color:var(--color-black)}.bg-black\\/5{background-color:#0000000d}@supports (color:color-mix(in lab, red, red)){.bg-black\\/5{background-color:color-mix(in oklab, var(--color-black) 5%, transparent)}}.bg-black\\/10{background-color:#0000001a}@supports (color:color-mix(in lab, red, red)){.bg-black\\/10{background-color:color-mix(in oklab, var(--color-black) 10%, transparent)}}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab, red, red)){.bg-black\\/40{background-color:color-mix(in oklab, var(--color-black) 40%, transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-bluey{background-color:var(--color-bluey)}.bg-gold{background-color:var(--color-gold)}.bg-greeny{background-color:var(--color-greeny)}.bg-orangey{background-color:var(--color-orangey)}.bg-pinky{background-color:var(--color-pinky)}.bg-purpley{background-color:var(--color-purpley)}.bg-reddy{background-color:var(--color-reddy)}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/20{background-color:#fff3}@supports (color:color-mix(in lab, red, red)){.bg-white\\/20{background-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.bg-white\\/25{background-color:#ffffff40}@supports (color:color-mix(in lab, red, red)){.bg-white\\/25{background-color:color-mix(in oklab, var(--color-white) 25%, transparent)}}.bg-yellowy{background-color:var(--color-yellowy)}.bg-\\[repeating-conic-gradient\\(\\#ffe927_0_12deg\\,\\#ff9c2e_12deg_24deg\\)\\]{background-image:repeating-conic-gradient(#ffe927 0 12deg,#ff9c2e 12deg 24deg)}.\\[mask-image\\:radial-gradient\\(\\#000_25\\%\\,transparent_68\\%\\)\\]{-webkit-mask-image:radial-gradient(#000 25%,#0000 68%);mask-image:radial-gradient(#000 25%,#0000 68%)}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.object-top{object-position:top}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.pt-1{padding-top:var(--spacing)}.pt-1\\.5{padding-top:calc(var(--spacing) * 1.5)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-2\\.5{padding-top:calc(var(--spacing) * 2.5)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-\\[0\\.2em\\]{padding-top:.2em}.pt-\\[0\\.3em\\]{padding-top:.3em}.pt-\\[0\\.12em\\]{padding-top:.12em}.pt-\\[0\\.15em\\]{padding-top:.15em}.pt-\\[0\\.25em\\]{padding-top:.25em}.pt-\\[0\\.32em\\]{padding-top:.32em}.pt-\\[max\\(0\\.25rem\\,env\\(safe-area-inset-top\\)\\)\\]{padding-top:max(.25rem, env(safe-area-inset-top))}.pr-3{padding-right:calc(var(--spacing) * 3)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-\\[calc\\(1rem\\+env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:calc(1rem + env(safe-area-inset-bottom))}.pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.pb-\\[max\\(0\\.75rem\\,env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:max(.75rem, env(safe-area-inset-bottom))}.pl-1{padding-left:var(--spacing)}.pl-3{padding-left:calc(var(--spacing) * 3)}.pl-4{padding-left:calc(var(--spacing) * 4)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-tusker-7600{font-family:var(--font-tusker-7600)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[1\\.7rem\\]{font-size:1.7rem}.text-\\[2\\.6rem\\]{font-size:2.6rem}.text-\\[2rem\\]{font-size:2rem}.text-\\[7rem\\]{font-size:7rem}.text-\\[9rem\\]{font-size:9rem}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[clamp\\(2rem\\,11vw\\,3rem\\)\\]{font-size:clamp(2rem,11vw,3rem)}.text-\\[min\\(3\\.5rem\\,14vw\\)\\]{font-size:min(3.5rem,14vw)}.text-\\[min\\(3rem\\,13vw\\)\\]{font-size:min(3rem,13vw)}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.leading-\\[1\\.1\\]{--tw-leading:1.1;line-height:1.1}.leading-\\[1\\.3\\]{--tw-leading:1.3;line-height:1.3}.leading-\\[1\\.05\\]{--tw-leading:1.05;line-height:1.05}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.leading-\\[1\\.15\\]{--tw-leading:1.15;line-height:1.15}.leading-\\[1\\.25\\]{--tw-leading:1.25;line-height:1.25}.leading-\\[1\\.45\\]{--tw-leading:1.45;line-height:1.45}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.whitespace-nowrap{white-space:nowrap}.text-black{color:var(--color-black)}.text-black\\/60{color:#0009}@supports (color:color-mix(in lab, red, red)){.text-black\\/60{color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.text-black\\/70{color:#000000b3}@supports (color:color-mix(in lab, red, red)){.text-black\\/70{color:color-mix(in oklab, var(--color-black) 70%, transparent)}}.text-emerald-700{color:var(--color-emerald-700)}.text-red-600{color:var(--color-red-600)}.text-red-700{color:var(--color-red-700)}.text-white{color:var(--color-white)}.text-white\\/80{color:#fffc}@supports (color:color-mix(in lab, red, red)){.text-white\\/80{color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.text-yellowy{color:var(--color-yellowy)}.uppercase{text-transform:uppercase}.ordinal{--tw-ordinal:ordinal;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline{text-decoration-line:underline}.opacity-0{opacity:0}.opacity-25{opacity:.25}.opacity-30{opacity:.3}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[2px_2px_0_0_\\#000\\]{--tw-shadow:2px 2px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-\\[\\#8a4f2a\\]{--tw-ring-color:#8a4f2a}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.brightness-0{--tw-brightness:brightness(0%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[top\\]{transition-property:top;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.will-change-transform{will-change:transform}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.select-text{-webkit-user-select:text;user-select:text}.\\[-webkit-tap-highlight-color\\:transparent\\]{-webkit-tap-highlight-color:transparent}.\\[-webkit-text-stroke\\:5px_\\#000\\]{-webkit-text-stroke:5px #000}.\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}.\\[-webkit-text-stroke\\:9px_\\#000\\]{-webkit-text-stroke:9px #000}.\\[-webkit-text-stroke\\:10px_\\#000\\]{-webkit-text-stroke:10px #000}.\\[-webkit-text-stroke\\:12px_\\#000\\]{-webkit-text-stroke:12px #000}.\\[-webkit-touch-callout\\:none\\]{-webkit-touch-callout:none}.\\[paint-order\\:stroke_fill\\]{paint-order:stroke fill}.ring-inset{--tw-ring-inset:inset}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:-inset-2:after{content:var(--tw-content);inset:calc(var(--spacing) * -2)}.after\\:inset-x-0:after{content:var(--tw-content);inset-inline:0}.after\\:-inset-y-2:after{content:var(--tw-content);inset-block:calc(var(--spacing) * -2)}.first\\:rounded-t-xl:first-child{border-top-left-radius:var(--radius-xl);border-top-right-radius:var(--radius-xl)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.last\\:rounded-b-xl:last-child{border-bottom-right-radius:var(--radius-xl);border-bottom-left-radius:var(--radius-xl)}.active\\:translate-y-0\\.5:active{--tw-translate-y:calc(var(--spacing) * .5);translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-90:active{--tw-scale-x:90%;--tw-scale-y:90%;--tw-scale-z:90%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}@media not all and (width>=359px){.max-\\[359px\\]\\:h-6{height:calc(var(--spacing) * 6)}.max-\\[359px\\]\\:w-24{width:calc(var(--spacing) * 24)}.max-\\[359px\\]\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.max-\\[359px\\]\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.max-\\[359px\\]\\:text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.max-\\[359px\\]\\:text-\\[0\\.68rem\\]{font-size:.68rem}.max-\\[359px\\]\\:text-\\[1\\.7rem\\]{font-size:1.7rem}.max-\\[359px\\]\\:text-\\[1\\.35rem\\]{font-size:1.35rem}.max-\\[359px\\]\\:text-\\[10px\\]{font-size:10px}}@media (width>=40rem){.sm\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.sm\\:text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.sm\\:text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}}@media (width>=64rem),(orientation:landscape) and (height<=30rem){.lg\\:relative{position:relative}.lg\\:static{position:static}.lg\\:bottom-3{bottom:calc(var(--spacing) * 3)}.lg\\:bottom-10{bottom:calc(var(--spacing) * 10)}.lg\\:col-start-1{grid-column-start:1}.lg\\:col-start-2{grid-column-start:2}.lg\\:row-span-full{grid-row:1/-1}.lg\\:row-start-1{grid-row-start:1}.lg\\:row-start-2{grid-row-start:2}.lg\\:row-start-4{grid-row-start:4}.lg\\:mx-auto{margin-inline:auto}.lg\\:mt-8{margin-top:calc(var(--spacing) * 8)}.lg\\:mt-10{margin-top:calc(var(--spacing) * 10)}.lg\\:mb-2{margin-bottom:calc(var(--spacing) * 2)}.lg\\:block{display:block}.lg\\:grid{display:grid}.lg\\:hidden{display:none}.lg\\:h-52{height:calc(var(--spacing) * 52)}.lg\\:h-72{height:calc(var(--spacing) * 72)}.lg\\:h-\\[80svh\\]{height:80svh}.lg\\:min-h-0{min-height:0}.lg\\:grid-cols-\\[minmax\\(0\\,1fr\\)_26rem\\]{grid-template-columns:minmax(0,1fr) 26rem}.lg\\:grid-rows-\\[auto_auto_minmax\\(0\\,1fr\\)_auto\\]{grid-template-rows:auto auto minmax(0,1fr) auto}.lg\\:flex-row{flex-direction:row}.lg\\:items-center{align-items:center}.lg\\:justify-center{justify-content:center}.lg\\:gap-3{gap:calc(var(--spacing) * 3)}.lg\\:rounded-3xl{border-radius:var(--radius-3xl)}.lg\\:rounded-b-3xl{border-bottom-right-radius:var(--radius-3xl);border-bottom-left-radius:var(--radius-3xl)}.lg\\:border-y-0{border-block-style:var(--tw-border-style);border-block-width:0}.lg\\:border-t-0{border-top-style:var(--tw-border-style);border-top-width:0}.lg\\:border-r-\\[3px\\]{border-right-style:var(--tw-border-style);border-right-width:3px}.lg\\:border-b-\\[3px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.lg\\:border-black{border-color:var(--color-black)}.lg\\:bg-white{background-color:var(--color-white)}.lg\\:px-4{padding-inline:calc(var(--spacing) * 4)}.lg\\:py-4{padding-block:calc(var(--spacing) * 4)}.lg\\:pb-2{padding-bottom:calc(var(--spacing) * 2)}.lg\\:pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.lg\\:text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.lg\\:text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.lg\\:text-7xl{font-size:var(--text-7xl);line-height:var(--tw-leading,var(--text-7xl--line-height))}.lg\\:text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}}@media (width<=63.99rem) and (orientation:portrait),(width<=63.99rem) and (height>=30.01rem){.max-lg\\:pointer-events-none{pointer-events:none}.max-lg\\:absolute{position:absolute}.max-lg\\:inset-0{inset:0}.max-lg\\:inset-x-3{inset-inline:calc(var(--spacing) * 3)}.max-lg\\:bottom-full{bottom:100%}.max-lg\\:mt-auto{margin-top:auto}.max-lg\\:hidden{display:none}.max-lg\\:min-h-24{min-height:calc(var(--spacing) * 24)}.max-lg\\:rounded-\\[20px\\]{border-radius:20px}.max-lg\\:border-\\[3px\\]{border-style:var(--tw-border-style);border-width:3px}.max-lg\\:border-black{border-color:var(--color-black)}.max-lg\\:border-transparent{border-color:#0000}.max-lg\\:bg-white{background-color:var(--color-white)}.max-lg\\:bg-linear-to-t{--tw-gradient-position:to top}@supports (background-image:linear-gradient(in lab, red, red)){.max-lg\\:bg-linear-to-t{--tw-gradient-position:to top in oklab}}.max-lg\\:bg-linear-to-t{background-image:linear-gradient(var(--tw-gradient-stops))}.max-lg\\:from-black\\/80{--tw-gradient-from:#000c}@supports (color:color-mix(in lab, red, red)){.max-lg\\:from-black\\/80{--tw-gradient-from:color-mix(in oklab, var(--color-black) 80%, transparent)}}.max-lg\\:from-black\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.max-lg\\:to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.max-lg\\:p-2\\.5{padding:calc(var(--spacing) * 2.5)}.max-lg\\:p-3{padding:calc(var(--spacing) * 3)}.max-lg\\:pt-10{padding-top:calc(var(--spacing) * 10)}.max-lg\\:text-white{color:var(--color-white)}.max-lg\\:opacity-0{opacity:0}.max-lg\\:shadow-cartoon{--tw-shadow:3px 3px 0 0 var(--tw-shadow-color,#000);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.max-lg\\:\\[-webkit-text-stroke\\:6px_\\#000\\]{-webkit-text-stroke:6px #000}}@media (width<=63.99rem) and (orientation:landscape) and (height<=30rem){.flat\\:top-\\[24\\%\\]{top:24%}.flat\\:mr-2{margin-right:calc(var(--spacing) * 2)}.flat\\:hidden{display:none}.flat\\:hidden\\!{display:none!important}.flat\\:inline-flex{display:inline-flex}.flat\\:h-41{height:calc(var(--spacing) * 41)}.flat\\:h-48{height:calc(var(--spacing) * 48)}.flat\\:h-auto{height:auto}.flat\\:min-h-52{min-height:calc(var(--spacing) * 52)}.flat\\:bg-white{background-color:var(--color-white)}.flat\\:pt-0{padding-top:0}.flat\\:pb-1{padding-bottom:var(--spacing)}.flat\\:pb-2{padding-bottom:calc(var(--spacing) * 2)}.flat\\:text-center{text-align:center}.flat\\:align-top{vertical-align:top}.flat\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.flat\\:text-5xl\\!{font-size:var(--text-5xl)!important;line-height:var(--tw-leading,var(--text-5xl--line-height))!important}.flat\\:text-\\[1\\.05rem\\]{font-size:1.05rem}.flat\\:text-\\[9\\.5px\\]{font-size:9.5px}}.\\[\\&_button\\]\\:cursor-pointer button{cursor:pointer}@media (width<=63.99rem) and (orientation:portrait),(width<=63.99rem) and (height>=30.01rem){.max-lg\\:\\[\\&_h1\\]\\:text-white h1{color:var(--color-white)}}.\\[\\&\\>\\*\\]\\:pointer-events-auto>*{pointer-events:auto}.\\[\\&\\>\\.h-11\\]\\:hidden>.h-11{display:none}@media (height<=600px){.\\[\\@media\\(max-height\\:600px\\)\\]\\:hidden{display:none}}@media (width<=63.99rem) and (orientation:portrait),(width<=63.99rem) and (height>=30.01rem){@media (height<=600px){.max-lg\\:\\[\\@media\\(max-height\\:600px\\)\\]\\:hidden{display:none}}@media (height<=640px){.max-lg\\:\\[\\@media\\(max-height\\:640px\\)\\]\\:mt-4{margin-top:calc(var(--spacing) * 4)}.max-lg\\:\\[\\@media\\(max-height\\:640px\\)\\]\\:text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}}@media (height<=760px){.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:flex{display:flex}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:items-center{align-items:center}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:justify-center{justify-content:center}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:gap-2{gap:calc(var(--spacing) * 2)}.max-lg\\:\\[\\@media\\(max-height\\:760px\\)\\]\\:text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}}@media (height<=860px){.max-lg\\:\\[\\@media\\(max-height\\:860px\\)\\]\\:hidden{display:none}}}@media (height>=700px){.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-39{height:calc(var(--spacing) * 39)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:h-72{height:calc(var(--spacing) * 72)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:max-h-29{max-height:calc(var(--spacing) * 29)}.\\[\\@media\\(min-height\\:700px\\)\\]\\:max-h-39{max-height:calc(var(--spacing) * 39)}}}@media (width<=63.99rem) and (orientation:landscape) and (height<=30rem){[class*=_26rem\\]]{padding-right:env(safe-area-inset-right);grid-template-columns:minmax(0,1fr) 21rem}[role=dialog][aria-label=\"How to play\"]{max-width:34rem}}@media (width<=63.99rem) and (orientation:landscape) and (height<=22.5rem){html{font-size:87.5%}}[role=dialog][aria-label=\"How to play\"]{max-height:calc(100svh - 2.5rem);overflow-y:auto}[role=dialog][aria-label=\"How to play\"]>button{position:sticky;bottom:0}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-pan-x{syntax:\"*\";inherits:false}@property --tw-pan-y{syntax:\"*\";inherits:false}@property --tw-pinch-zoom{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-content{syntax:\"*\";inherits:false;initial-value:\"\"}@property --tw-gradient-position{syntax:\"*\";inherits:false}@property --tw-gradient-from{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:\"*\";inherits:false}@property --tw-gradient-via-stops{syntax:\"*\";inherits:false}@property --tw-gradient-from-position{syntax:\"<length-percentage>\";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:\"<length-percentage>\";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:\"<length-percentage>\";inherits:false;initial-value:100%}", hM = {
	"split-the-g": iM,
	"nullo-crash": u5,
	"blow-the-shack": _2,
	"shack-street": sD,
	bongaroo: oS
}, gM = "https://res.cloudinary.com/dhymmbgc8/image/upload/nullos/site/images/cards", _M = `${gM}/2022/brand.webp`, vM = [
	"2022/peep",
	"alt/2022-jesse-0",
	"2024/max"
].map((e) => `${gM}/${e}.webp`), yM = Object.fromEntries(Object.entries({
	peep: "2023/peep",
	bk: "alt/keo-bird",
	manef: "2022/manef",
	thomas: "alt/2024-thomas-1",
	jesse: "alt/2023-jesse-0",
	karl: "2025/karl",
	max: "2025/max",
	charles: "2024/charles",
	sim: "2023/sim"
}).map(([e, t]) => [e, `${gM}/${t}.webp`])), bM = "/new-games/shack-street-peep.webp", xM = "/new-games/shack-street-shack.webp", SM = `${gM}/2022/jesse.webp`, CM = `${gM}/2022/manef.webp`, wM = `${gM}/2022/max.webp`, TM = (e) => e === "state" ? 4e3 : e === "cashOut" ? 2500 : 8e3, EM = () => {
	throw Error("No connection to the server.");
};
function eN(e) {
	return new Proxy({}, { get: (t, n) => typeof n == "string" && !n.startsWith("__") ? async (...t) => {
		let r = await fetch("/api/new-games", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				game: e,
				call: n,
				args: t
			}),
			signal: AbortSignal.timeout?.(TM(n))
		}).catch(EM);
		if (!r.headers.get("Content-Type")?.includes("json")) throw Error("The server is an older version. Restart it with \"npm start\".");
		let i = await r.json().catch(EM);
		if (!r.ok) throw Error(i.message ?? "Something went wrong. Try again.");
		return i;
	} : void 0 });
}
var tN = "nullos.games.muted";
function nN(e, t, { title: n, feel: r, quit: i, sound: a }) {
	let o = document.createElement("style");
	o.textContent = mM, document.head.append(o), localStorage.setItem(tN, a.on ? "0" : "1");
	let s = eN("club"), c = {
		api: eN(t),
		onFeel: r,
		...t === "nullo-crash" && {
			brand: _M,
			spa: vM,
			crew: yM,
			milestones: !0
		},
		...t === "shack-street" && {
			peep: bM,
			shack: xM,
			card: "/images/cards/alt/peep-street.webp"
		},
		...t === "blow-the-shack" && {
			manef: CM,
			max: wM,
			card: "/images/cards/alt/manef-shack.webp"
		},
		...t === "bongaroo" && {
			jesse: SM,
			shack: xM,
			card: "/images/cards/alt/jesse-roo.webp"
		}
	}, l = cm(() => nd(pM, {
		page: hM[t],
		pageProps: c,
		title: n,
		check: () => s.state(),
		onQuit: i
	}));
	return l.provide(_m, v2(s)), l.mount(e), () => {
		l.unmount(), o.remove(), a.on = localStorage.getItem(tN) !== "1";
	};
}
export { nN as mount };
