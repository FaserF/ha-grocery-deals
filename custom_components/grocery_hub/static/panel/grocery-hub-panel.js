// ../../repo-template/frontend-template/node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", ee = h.reactiveElementPolyfillSupport, v = (e, t) => e, y = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, b = (e, t) => !l(e, t), te = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	useDefault: !1,
	hasChanged: b
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var x = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = te) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? te;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? y : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? y : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? b)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[v("elementProperties")] = /* @__PURE__ */ new Map(), x[v("finalized")] = /* @__PURE__ */ new Map(), ee?.({ ReactiveElement: x }), (h.reactiveElementVersions ??= []).push("2.1.2");
// ../../repo-template/frontend-template/node_modules/lit-html/lit-html.js
var S = globalThis, ne = (e) => e, re = S.trustedTypes, ie = re ? re.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ae = "$lit$", oe = `lit$${Math.random().toFixed(9).slice(2)}$`, C = "?" + oe, se = `<${C}>`, ce = document, le = () => ce.createComment(""), ue = (e) => e === null || typeof e != "object" && typeof e != "function", de = Array.isArray, fe = (e) => de(e) || typeof e?.[Symbol.iterator] == "function", pe = "[ 	\n\f\r]", me = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, he = /-->/g, ge = />/g, _e = RegExp(`>|${pe}(?:([^\\s"'>=/]+)(${pe}*=${pe}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), et = /'/g, tt = /"/g, nt = /^(?:script|style|textarea|title)$/i, rt = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), w = rt(1), T = rt(2), it = Symbol.for("lit-noChange"), E = Symbol.for("lit-nothing"), at = /* @__PURE__ */ new WeakMap(), ot = ce.createTreeWalker(ce, 129);
function st(e, t) {
	if (!de(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ie === void 0 ? t : ie.createHTML(t);
}
var ct = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = me;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === me ? c[1] === "!--" ? o = he : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = _e) : (nt.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = _e) : o = ge : o === _e ? c[0] === ">" ? (o = i ?? me, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? _e : c[3] === "\"" ? tt : et) : o === tt || o === et ? o = _e : o === he || o === ge ? o = me : (o = _e, i = void 0);
		let d = o === _e && e[t + 1].startsWith("/>") ? " " : "";
		a += o === me ? n + se : l >= 0 ? (r.push(s), n.slice(0, l) + ae + n.slice(l) + oe + d) : n + oe + (l === -2 ? t : d);
	}
	return [st(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, lt = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ct(t, n);
		if (this.el = e.createElement(l, r), ot.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = ot.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ae)) {
					let t = u[o++], n = i.getAttribute(e).split(oe), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? O : r[1] === "?" ? pt : r[1] === "@" ? mt : ft
					}), i.removeAttribute(e);
				} else e.startsWith(oe) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (nt.test(i.tagName)) {
					let e = i.textContent.split(oe), t = e.length - 1;
					if (t > 0) {
						i.textContent = re ? re.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], le()), ot.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], le());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === C) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(oe, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += oe.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = ce.createElement("template");
		return n.innerHTML = e, n;
	}
};
function ut(e, t, n = e, r) {
	if (t === it) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ue(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = ut(e, i._$AS(e, t.values), i, r)), t;
}
var dt = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? ce).importNode(t, !0);
		ot.currentNode = r;
		let i = ot.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new D(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ht(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = ot.nextNode(), a++);
		}
		return ot.currentNode = ce, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, D = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = E, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = ut(this, e, t), ue(e) ? e === E || e == null || e === "" ? (this._$AH !== E && this._$AR(), this._$AH = E) : e !== this._$AH && e !== it && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? fe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== E && ue(this._$AH) ? this._$AA.nextSibling.data = e : this.T(ce.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = lt.createElement(st(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new dt(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = at.get(e.strings);
		return t === void 0 && at.set(e.strings, t = new lt(e)), t;
	}
	k(t) {
		de(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(le()), this.O(le()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ne(e).nextSibling;
			ne(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, ft = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = E, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = E;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = ut(this, e, t, 0), (a = !ue(e) || e !== this._$AH && e !== it) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = ut(this, r[n + o], t, o)) === it && (s = this._$AH[o]), a ||= !ue(s) || s !== this._$AH[o], s === E ? e = E : e !== E && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === E ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, O = class extends ft {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === E ? void 0 : e;
	}
}, pt = class extends ft {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== E);
	}
}, mt = class extends ft {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = ut(this, e, t, 0) ?? E) === it) return;
		let n = this._$AH, r = e === E && n !== E || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== E && (n === E || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ht = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		ut(this, e);
	}
};
(0, S.litHtmlPolyfillSupport)?.(lt, D), (S.litHtmlVersions ??= []).push("3.3.3");
var gt = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new D(t.insertBefore(le(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, _t = globalThis, k = class extends x {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = gt(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return it;
	}
};
k._$litElement$ = !0, k.finalized = !0, _t.litElementHydrateSupport?.({ LitElement: k }), (0, _t.litElementPolyfillSupport)?.({ LitElement: k }), (_t.litElementVersions ??= []).push("4.2.2");
// ../../repo-template/frontend-template/node_modules/@lit/reactive-element/decorators/custom-element.js
var en = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, tn = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	hasChanged: b
}, nn = (e = tn, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function A(e) {
	return (t, n) => typeof n == "object" ? nn(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// ../../repo-template/frontend-template/node_modules/@lit/reactive-element/decorators/state.js
function j(e) {
	return A({
		...e,
		state: !0,
		attribute: !1
	});
}
// ../../repo-template/frontend-template/node_modules/@lit/reactive-element/decorators/base.js
var rn = (e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n), an = {
	name: "Grocery Hub",
	domain: "grocery_hub",
	version: "2.0.0-dev0",
	githubRepo: "",
	documentation: "https://faserf.github.io/ha-grocery-deals/",
	issueTracker: "https://github.com/FaserF/ha-grocery-deals/issues",
	codeowners: ["@FaserF"],
	license: "MIT",
	credits: [],
	readmeSections: [
		{
			id: "overview",
			title: "Overview",
			html: "<p>  &lt;img src=&quot;https://capsule-render.vercel.app/api?type=waving&amp;color=03a9f4&amp;height=200&amp;section=header&amp;text=Grocery%20Hub&amp;fontSize=44&amp;fontColor=ffffff&amp;fontAlignY=40&amp;desc=Unified%20Home%20Assistant%20Supermarket%20Hub%20%26%20Simulated%20Digital%20Bl%C3%A4tterkatalog%20for%20REWE%2C%20EDE...&amp;descAlignY=68&amp;descSize=18&quot; alt=&quot;Grocery Hub Banner&quot; width=&quot;100%&quot;&gt;</p>\n<p><a href=\"https://github.com/FaserF/ha-grocery-deals/actions/workflows/ci.yml/badge.svg\" target=\"_blank\" rel=\"noopener noreferrer\">![CI</a>](https://github.com/FaserF/ha-grocery-deals/actions/workflows/ci.yml)</p>\n<p><a href=\"https://img.shields.io/github/downloads/FaserF/ha-grocery-deals/latest/grocery_hub.zip?label=Downloads%20(Current%20release\" target=\"_blank\" rel=\"noopener noreferrer\">![Downloads (Current release)</a>&amp;style=flat-square)](https://github.com/FaserF/ha-grocery-deals/releases)</p>\n<p><a href=\"https://img.shields.io/github/v/release/FaserF/ha-grocery-deals?style=flat-square\" target=\"_blank\" rel=\"noopener noreferrer\">![GitHub Release</a>](https://github.com/FaserF/ha-grocery-deals/releases)</p>\n<p><a href=\"https://img.shields.io/github/license/FaserF/ha-grocery-deals.svg?style=flat-square\" target=\"_blank\" rel=\"noopener noreferrer\">![License</a>](LICENSE)</p>\n<p><a href=\"https://img.shields.io/badge/HA-Marketplace-blue.svg?style=flat-square\" target=\"_blank\" rel=\"noopener noreferrer\">![Home Assistant Marketplace (fka HACS)</a>](https://my.home-assistant.io/redirect/marketplace_repository/?repository=FaserF/ha-grocery-deals&amp;category=integration)</p>\n<p><a href=\"https://my.home-assistant.io/badges/config_flow_start.svg\" target=\"_blank\" rel=\"noopener noreferrer\">![Add to Home Assistant</a>](https://my.home-assistant.io/redirect/config_flow_start/?domain=grocery_hub)</p>\n<p><a href=\"https://img.shields.io/badge/docs-Astro_Starlight-blue.svg?style=flat-square\" target=\"_blank\" rel=\"noopener noreferrer\">![Documentation</a>](https://faserf.github.io/ha-grocery-deals/)</p>\n<p>Unified Home Assistant Supermarket Hub &amp; Simulated Digital Blätterkatalog for REWE, EDEKA/Netto, Lidl (+ Lidl Plus), ALDI Nord/Süd, Norma, and PENNY.</p>"
		},
		{
			id: "quick-links",
			title: "🧭 Quick Links",
			html: "<p>| | | | |</p>\n<p>| :--- | :--- | :--- | :--- |</p>\n<p>| <a href=\"https://faserf.github.io/ha-grocery-deals/\" target=\"_blank\" rel=\"noopener noreferrer\">📖 Docs</a> | [✨ Features](#-features) | [📦 Installation](#-installation) | <a href=\"https://github.com/FaserF/ha-grocery-deals/issues\" target=\"_blank\" rel=\"noopener noreferrer\">🐛 Issues</a> |</p>\n<p>| <a href=\"https://fabiseitz.de/ha\" target=\"_blank\" rel=\"noopener noreferrer\">🏠 All HA Projects</a> | [🤝 Contributing](#-contributing) | [❤️ Support](#-support-this-project) | [📄 License](#-license) |</p>"
		},
		{
			id: "documentation-guides",
			title: "📖 Documentation & Guides",
			html: "<p>&gt; Browse the interactive documentation UI at <strong><a href=\"https://faserf.github.io/ha-grocery-deals/\" target=\"_blank\" rel=\"noopener noreferrer\">https://faserf.github.io/ha-grocery-deals/</a></strong> — featuring full-text search, dark/light mode, configuration guides, and FAQ.</p>\n<p><a href=\"https://faserf.github.io/ha-grocery-deals/security/\" target=\"_blank\" rel=\"noopener noreferrer\">🛡️ Security</a></p>"
		},
		{
			id: "architecture-overview",
			title: "🏗️ Architecture Overview",
			html: "<p>Unified Home Assistant Supermarket Hub &amp; Simulated Digital Blätterkatalog for REWE, EDEKA/Netto, Lidl (+ Lidl Plus), ALDI Nord/Süd, Norma, and PENNY. (<code>v2.0.0-dev0</code>)</p>\n<ul>\n<li><strong>Type:</strong> <code>ha-integration</code></li>\n<li><strong>Repository:</strong> <code>https://github.com/FaserF/ha-grocery-deals</code></li>\n<li><strong>HA Domain:</strong> <code>grocery_hub</code> (<code>cloud_polling</code>)</li>\n<li><strong>Detected CLI Flags:</strong> 3 option(s)</li>\n</ul>"
		},
		{
			id: "prerequisites",
			title: "📋 Prerequisites",
			html: "<ul>\n<li>Home Assistant <code>2025.1.0+</code></li>\n<li>HACS / Home Assistant Marketplace (recommended) or manual copy</li>\n</ul>"
		},
		{
			id: "quickstart",
			title: "🚀 Quickstart",
			html: "<p>1. Install via <strong>Home Assistant Marketplace (fka HACS)</strong> or copy <code>custom_components/grocery_hub</code> into your HA <code>/config/custom_components/</code>.</p>\n<p>2. Restart Home Assistant.</p>\n<p>3. Go to <strong>Settings → Devices &amp; Services → Add Integration</strong> and select <strong>Grocery Hub</strong>.</p>"
		},
		{
			id: "configuration",
			title: "⚙️ Configuration",
			html: "<p>| Key | Scope | Type | Description |</p>\n<p>| :--- | :--- | :--- | :--- |</p>\n<p>| <code>product_filters</code> | <code>config:hub, options:init</code> | <code>string/auto</code> | Watchlist keywords (comma-separated) |</p>\n<p>| <code>update_interval</code> | <code>config:hub, options:init</code> | <code>string/auto</code> | Update interval (hours) |</p>\n<p>| <code>show_in_sidebar</code> | <code>config:hub, options:init</code> | <code>string/auto</code> | Show Grocery Hub in sidebar |</p>\n<p>| <code>auto_detect_providers</code> | <code>config:hub, options:init</code> | <code>string/auto</code> | Auto-include all connected stores |</p>\n<p>| <code>default_todo_entity</code> | <code>config:hub, options:init</code> | <code>string/auto</code> | Default Shopping List (todo.*) |</p>\n<p>| <code>zip_code</code> | <code>config:rewe</code> | <code>string/auto</code> | ZIP Code |</p>\n<p>| <code>market_id</code> | <code>config:rewe, config:edeka, config:norma</code> | <code>string/auto</code> | Market ID (optional) |</p>\n<p>| <code>card_number</code> | <code>config:rewe, config:edeka, config:lidl, config:norma, options:init</code> | <code>string/auto</code> | Loyalty / Bonus Card Number (optional) |</p>\n<p>| <code>is_netto</code> | <code>config:edeka</code> | <code>string/auto</code> | Netto Marken-Discount market |</p>\n<p>| <code>country</code> | <code>config:lidl</code> | <code>string/auto</code> | Country code (e.g. DE, AT, CH) |</p>\n<p>| <code>store_key</code> | <code>config:lidl</code> | <code>string/auto</code> | Store Key |</p>\n<p>| <code>refresh_token</code> | <code>config:lidl</code> | <code>string/auto</code> | Lidl Plus Refresh Token (optional) |</p>\n<p>| <code>region</code> | <code>config:aldi</code> | <code>string/auto</code> | ALDI Region (sued / nord) |</p>\n<p>| <code>rewe_id</code> | <code>config:penny</code> | <code>string/auto</code> | REWE/PENNY Account ID (optional) |</p>\n<p>| <code>privacy_accepted</code> | <code>config:privacy</code> | <code>string/auto</code> | I understand and accept this data processing |</p>\n<p>| <code>sentinel_issues_opt_in</code> | <code>config:privacy</code> | <code>string/auto</code> | Optional: Share redacted error &amp; diagnostic reports via HA Sentinel |</p>\n<p>| <code>sentinel_analytics_opt_in</code> | <code>config:privacy</code> | <code>string/auto</code> | Optional: Share anonymous usage counters via HA Sentinel |</p>\n<p>| <code>sync_receipts_to_finance_hub</code> | <code>options:init</code> | <code>option</code> | Auto-sync receipts to Finance Hub |</p>\n<p>| <code>default_view_mode</code> | <code>options:init</code> | <code>option</code> | Default catalog view (flipbook / grid) |</p>\n<p>| <code>offers_per_page</code> | <code>options:init</code> | <code>option</code> | Offers per flyer page (4–12) |</p>\n<p>| <code>legacy_cleanup_mode</code> | <code>options:init</code> | <code>option</code> | Legacy entry cleanup (remove / disable / keep) |</p>\n<p>| <code>remove_legacy_marketplace_repos</code> | <code>options:init</code> | <code>option</code> | Auto-remove legacy repos from HA Marketplace |</p>\n<p>| <code>auto_activate_coupons</code> | <code>options:init</code> | <code>option</code> | Auto-activate Lidl Plus coupons |</p>"
		},
		{
			id: "services-endpoints",
			title: "🔌 Services & Endpoints",
			html: "<p><strong>Home Assistant Services:</strong> <code>grocery_hub.activate_coupon</code>, <code>grocery_hub.refresh_all</code></p>"
		},
		{
			id: "automatic-faserf-ecosystem-connectors",
			title: "🔗 Automatic FaserF Ecosystem Connectors",
			html: "<p>| Connector | Protocol | Integration |</p>\n<p>| :--- | :--- | :--- |</p>\n<p>| <strong>Home Assistant Supervisor / Core</strong> | <code>native</code> | Standardized <code>faserf-ha-templates</code> / <code>faserf-addon-sdk</code> lifecycle &amp; repairs |</p>"
		},
		{
			id: "troubleshooting",
			title: "🛠️ Troubleshooting",
			html: "<ul>\n<li><code>cannot_connect</code>: Failed to connect. Please check host, network, or service availability.</li>\n<li><code>invalid_auth</code>: Invalid authentication credentials.</li>\n<li><code>invalid_url</code>: Invalid URL format.</li>\n<li><code>no_results</code>: No matching results found. Please adjust your search.</li>\n<li><code>privacy_required</code>: Please confirm the data processing notice to continue.</li>\n<li><code>timeout</code>: Connection timed out. Please try again.</li>\n<li><code>unknown</code>: Unexpected error occurred.</li>\n</ul>"
		},
		{
			id: "installation",
			title: "📦 Installation",
			html: "<h4>Home Assistant Marketplace (fka HACS) (Recommended)</h4>\n<p>1. Open <strong>Home Assistant Marketplace</strong> (or <strong>HACS</strong>) in Home Assistant.</p>\n<p>2. Search for <strong>ha-grocery-deals</strong> (or add <code>https://github.com/FaserF/ha-grocery-deals</code> as a custom repository).</p>\n<p>3. Download the integration and restart Home Assistant.</p>\n<p>4. Add the integration via <strong>Settings → Devices &amp; Services → Add Integration</strong> (<code>grocery_hub</code>).</p>\n<p>&gt; 💡 <strong>Browse all FaserF Home Assistant integrations &amp; add-ons:</strong> <a href=\"https://fabiseitz.de/ha\" target=\"_blank\" rel=\"noopener noreferrer\">https://fabiseitz.de/ha</a></p>"
		},
		{
			id: "support-this-project",
			title: "❤️ Support This Project",
			html: "<p>&gt; I maintain this project in my <strong>free time</strong> — bug hunting, new features, and testing on real hardware. Every donation helps keep open-source projects independent and 100% free.</p>\n<p>&lt;div align=&quot;center&quot;&gt;</p>\n<p><a href=\"https://img.shields.io/badge/Sponsor%20on-GitHub-%23EA4AAA?style=for-the-badge&amp;logo=github-sponsors&amp;logoColor=white\" target=\"_blank\" rel=\"noopener noreferrer\">![GitHub Sponsors</a>](https://github.com/sponsors/FaserF)&amp;nbsp;&amp;nbsp;</p>\n<p><a href=\"https://img.shields.io/badge/Donate%20via-PayPal-%2300457C?style=for-the-badge&amp;logo=paypal&amp;logoColor=white\" target=\"_blank\" rel=\"noopener noreferrer\">![PayPal</a>](https://paypal.me/FaserF)</p>\n<p>&lt;/div&gt;</p>\n<p>More sponsorship options: <a href=\"https://github.com/sponsors/FaserF\" target=\"_blank\" rel=\"noopener noreferrer\">https://github.com/sponsors/FaserF</a></p>"
		},
		{
			id: "autonomous-agent-commands",
			title: "🤖 Autonomous Agent Commands",
			html: "<p>Interact with <code>faserf-hermes-agent[bot]</code> in issues and pull requests:</p>\n<ul>\n<li><code>@faserf-hermes-agent review</code> — Request an on-demand automated code review.</li>\n<li><code>@faserf-hermes-agent resolve</code> — Request autonomous investigation and bugfix PR generation.</li>\n<li><code>@faserf-hermes-agent help</code> — Display supported commands and capabilities.</li>\n</ul>"
		},
		{
			id: "contributing",
			title: "🤝 Contributing",
			html: "<p>Contributions, issues, and feature requests are welcome via the <a href=\"https://github.com/FaserF/ha-grocery-deals/issues\" target=\"_blank\" rel=\"noopener noreferrer\">issues page</a>.</p>"
		},
		{
			id: "license",
			title: "📄 License",
			html: "<p>Distributed under the [MIT License](LICENSE).</p>"
		}
	],
	readmeConfigSectionId: "configuration",
	panelConfig: {
		showInSidebar: !0,
		startTab: "overview",
		overviewMode: "default",
		customSubpage: {
			enabled: !0,
			id: "custom",
			label: "Details"
		},
		title: "Grocery Hub",
		icon: "mdi:puzzle"
	},
	fieldDocs: {
		steps: {
			user: {
				data: {},
				dataDescriptions: {},
				title: "Grocery Hub Setup",
				description: "{start_banner}\n\nAdd the central Grocery Hub or connect a supermarket provider."
			},
			hub: {
				data: {
					product_filters: "Watchlist keywords (comma-separated)",
					update_interval: "Update interval (hours)",
					show_in_sidebar: "Show Grocery Hub in sidebar",
					auto_detect_providers: "Auto-include all connected stores",
					default_todo_entity: "Default Shopping List (todo.*)"
				},
				dataDescriptions: {
					product_filters: "Comma-separated product keywords to track across all supermarkets (e.g. Butter, Milch, Kaffee).",
					update_interval: "How often to refresh aggregated offers and insights (1–24 hours).",
					show_in_sidebar: "Add the Grocery Hub Flyer Catalog panel directly to the Home Assistant sidebar.",
					auto_detect_providers: "Automatically aggregate offers, coupons, and receipts from all configured store entries.",
					default_todo_entity: "Target todo.* entity used when adding offers to your shopping list from the panel."
				},
				title: "Configure Grocery Hub"
			},
			rewe: {
				data: {
					zip_code: "ZIP Code",
					market_id: "Market ID (optional)",
					card_number: "Loyalty / Bonus Card Number (optional)"
				},
				dataDescriptions: {
					zip_code: "German postal code used to find nearby REWE markets and weekly flyers.",
					market_id: "Specific REWE market ID (wwIdent); leave blank to auto-select from your ZIP code.",
					card_number: "Optional REWE Bonus / loyalty card number to display as a scannable QR code."
				},
				title: "Add REWE Market"
			},
			edeka: {
				data: {
					market_id: "Market ID",
					is_netto: "Netto Marken-Discount market",
					card_number: "PAYBACK / Loyalty Card Number (optional)"
				},
				dataDescriptions: {
					market_id: "Store identifier for your preferred EDEKA or Netto Marken-Discount market.",
					is_netto: "Enable this if the market ID belongs to Netto Marken-Discount instead of EDEKA.",
					card_number: "Optional PAYBACK or loyalty card number to display as a scannable QR code."
				},
				title: "Add EDEKA / Netto Market"
			},
			lidl: {
				data: {
					country: "Country code (e.g. DE, AT, CH)",
					store_key: "Store Key",
					refresh_token: "Lidl Plus Refresh Token (optional)",
					card_number: "Loyalty Card Number (optional)"
				},
				dataDescriptions: {
					country: "Two-letter country code for Lidl regional offers and Lidl Plus (e.g. DE, AT, CH).",
					store_key: "Lidl store identifier used to fetch store-specific weekly offers.",
					refresh_token: "Optional Lidl Plus OAuth refresh token for coupons, loyalty ID, and receipts.",
					card_number: "Optional loyalty card number shown as a QR code if no Lidl Plus ID is fetched."
				},
				title: "Add Lidl Store"
			},
			aldi: {
				data: { region: "ALDI Region (sued / nord)" },
				dataDescriptions: { region: "Select ALDI Süd (sued) or ALDI Nord (nord) for weekly flyer offers." },
				title: "Add ALDI Region"
			},
			norma: {
				data: {
					market_id: "Store ID",
					username: "Norma Account Username (optional)",
					password: "Norma Account Password (optional)",
					card_number: "Loyalty Card Number (optional)"
				},
				dataDescriptions: {
					market_id: "Store identifier for your Norma branch (defaults to 'default').",
					username: "Optional Norma account username/email for personalized offers and coupons.",
					password: "Optional Norma account password stored securely in Home Assistant.",
					card_number: "Optional Norma loyalty card number to display as a scannable QR code."
				},
				title: "Add Norma Store"
			},
			penny: {
				data: { rewe_id: "REWE/PENNY Account ID (optional)" },
				dataDescriptions: { rewe_id: "Optional REWE/PENNY customer account ID used to retrieve eBon digital receipts." },
				title: "Add PENNY eBons"
			},
			reconfigure: {
				data: {
					product_filters: "Watchlist keywords (comma-separated)",
					update_interval: "Update interval (hours)",
					show_in_sidebar: "Show Grocery Hub in sidebar",
					auto_detect_providers: "Auto-include all connected stores",
					default_todo_entity: "Default Shopping List (todo.*)",
					zip_code: "ZIP Code",
					market_id: "Market ID (optional)",
					is_netto: "Netto Marken-Discount market",
					country: "Country code (e.g. DE, AT, CH)",
					store_key: "Store Key",
					refresh_token: "Lidl Plus Refresh Token (optional)",
					region: "ALDI Region (sued / nord)",
					username: "Account Username (optional)",
					password: "Account Password (optional)",
					rewe_id: "REWE/PENNY Account ID (optional)",
					card_number: "Loyalty Card Number (optional)"
				},
				dataDescriptions: {
					product_filters: "Comma-separated product keywords to track across all supermarkets.",
					update_interval: "How often to refresh data from the provider (1–24 hours).",
					show_in_sidebar: "Add the Grocery Hub Flyer Catalog panel to the Home Assistant sidebar.",
					auto_detect_providers: "Automatically aggregate offers, coupons, and receipts from all configured stores.",
					default_todo_entity: "Target todo.* entity used when adding offers to your shopping list.",
					zip_code: "German postal code used to locate nearby REWE markets.",
					market_id: "Store identifier for your preferred supermarket branch.",
					is_netto: "Enable if this market ID belongs to Netto Marken-Discount.",
					country: "Two-letter country code for Lidl offers and Lidl Plus.",
					store_key: "Lidl store identifier for store-specific offers.",
					refresh_token: "Optional Lidl Plus refresh token for coupons and receipts.",
					region: "Select ALDI Süd (sued) or ALDI Nord (nord).",
					username: "Optional account username for personalized offers.",
					password: "Optional account password (leave blank to keep existing password).",
					rewe_id: "Optional REWE/PENNY customer account ID for eBon receipts.",
					card_number: "Optional loyalty card number shown as a scannable QR code."
				},
				title: "Reconfigure Grocery Hub",
				description: "Update connection details or settings for this Grocery Hub entry."
			},
			privacy: {
				data: {
					privacy_accepted: "I understand and accept this data processing",
					sentinel_issues_opt_in: "Optional: Share redacted error & diagnostic reports via HA Sentinel",
					sentinel_analytics_opt_in: "Optional: Share anonymous usage counters via HA Sentinel"
				},
				dataDescriptions: {
					privacy_accepted: "Confirm that you understand how supermarket APIs and local Home Assistant storage are used.",
					sentinel_issues_opt_in: "Optionally forward redacted error diagnostics to HA Sentinel to help improve reliability.",
					sentinel_analytics_opt_in: "Optionally share anonymous usage counts (no personal data) via HA Sentinel."
				},
				title: "Data Processing & Optional Community Support",
				description: "**{integration_name}** — Transparency Summary:\n\n- **Data processed:** {data_scope}\n- **External APIs / Data sources:** {external_apis}\n- **Destination:** {destination}\n- **Update frequency:** {frequency}\n- **Local storage:** {storage}\n\n{sentinel_status_hint}"
			},
			init: {
				data: {
					product_filters: "Watchlist keywords (comma-separated)",
					update_interval: "Update interval (hours)",
					show_in_sidebar: "Show Grocery Hub in sidebar",
					auto_detect_providers: "Auto-include all connected stores",
					default_todo_entity: "Default Shopping List (todo.*)",
					sync_receipts_to_finance_hub: "Auto-sync receipts to Finance Hub",
					default_view_mode: "Default catalog view (flipbook / grid)",
					offers_per_page: "Offers per flyer page (4–12)",
					legacy_cleanup_mode: "Legacy entry cleanup (remove / disable / keep)",
					remove_legacy_marketplace_repos: "Auto-remove legacy repos from HA Marketplace",
					card_number: "Loyalty Card Number",
					auto_activate_coupons: "Auto-activate Lidl Plus coupons",
					skip_special_coupons: "Skip special selection coupons",
					user_token: "User API Token (optional)",
					username: "Account Username (optional)",
					password: "Account Password (optional)"
				},
				dataDescriptions: {
					product_filters: "Comma-separated product keywords to monitor for discounts and best-price alerts.",
					update_interval: "How often to poll for updated offers, coupons, and receipts (1–24 hours).",
					show_in_sidebar: "Display the Grocery Hub Flyer Catalog shortcut in the Home Assistant sidebar.",
					auto_detect_providers: "Automatically include offers and receipts from all configured store entries.",
					default_todo_entity: "Default Home Assistant todo.* entity used when adding offers to a shopping list.",
					sync_receipts_to_finance_hub: "Automatically push newly fetched supermarket receipts to Finance Hub when installed.",
					default_view_mode: "Initial panel layout when opening Grocery Hub: simulated flyer flipbook or filterable grid.",
					offers_per_page: "Maximum number of offer tiles rendered per simulated flyer page (4–12).",
					legacy_cleanup_mode: "How to handle migrated legacy supermarket entries: remove, disable, or keep them.",
					remove_legacy_marketplace_repos: "Automatically unregister replaced legacy repositories from HA Marketplace / HACS.",
					card_number: "Loyalty or bonus card number rendered as a scannable QR code in the panel.",
					auto_activate_coupons: "Automatically activate eligible digital coupons during coordinator refreshes.",
					skip_special_coupons: "Do not auto-activate Lidl Plus special selection coupons that require manual choice.",
					user_token: "Optional user authentication token for personalized REWE/EDEKA features.",
					username: "Optional Norma account username for personalized offers and coupons.",
					password: "Optional Norma account password (leave blank to keep existing value)."
				},
				title: "Grocery Hub Options"
			}
		},
		flatLabels: {
			product_filters: "Watchlist keywords (comma-separated)",
			update_interval: "Update interval (hours)",
			show_in_sidebar: "Show Grocery Hub in sidebar",
			auto_detect_providers: "Auto-include all connected stores",
			default_todo_entity: "Default Shopping List (todo.*)",
			zip_code: "ZIP Code",
			market_id: "Market ID (optional)",
			card_number: "Loyalty Card Number",
			is_netto: "Netto Marken-Discount market",
			country: "Country code (e.g. DE, AT, CH)",
			store_key: "Store Key",
			refresh_token: "Lidl Plus Refresh Token (optional)",
			region: "ALDI Region (sued / nord)",
			username: "Account Username (optional)",
			password: "Account Password (optional)",
			rewe_id: "REWE/PENNY Account ID (optional)",
			privacy_accepted: "I understand and accept this data processing",
			sentinel_issues_opt_in: "Optional: Share redacted error & diagnostic reports via HA Sentinel",
			sentinel_analytics_opt_in: "Optional: Share anonymous usage counters via HA Sentinel",
			sync_receipts_to_finance_hub: "Auto-sync receipts to Finance Hub",
			default_view_mode: "Default catalog view (flipbook / grid)",
			offers_per_page: "Offers per flyer page (4–12)",
			legacy_cleanup_mode: "Legacy entry cleanup (remove / disable / keep)",
			remove_legacy_marketplace_repos: "Auto-remove legacy repos from HA Marketplace",
			auto_activate_coupons: "Auto-activate Lidl Plus coupons",
			skip_special_coupons: "Skip special selection coupons",
			user_token: "User API Token (optional)"
		},
		flatDescriptions: {
			product_filters: "Comma-separated product keywords to monitor for discounts and best-price alerts.",
			update_interval: "How often to poll for updated offers, coupons, and receipts (1–24 hours).",
			show_in_sidebar: "Display the Grocery Hub Flyer Catalog shortcut in the Home Assistant sidebar.",
			auto_detect_providers: "Automatically include offers and receipts from all configured store entries.",
			default_todo_entity: "Default Home Assistant todo.* entity used when adding offers to a shopping list.",
			zip_code: "German postal code used to locate nearby REWE markets.",
			market_id: "Store identifier for your preferred supermarket branch.",
			card_number: "Loyalty or bonus card number rendered as a scannable QR code in the panel.",
			is_netto: "Enable if this market ID belongs to Netto Marken-Discount.",
			country: "Two-letter country code for Lidl offers and Lidl Plus.",
			store_key: "Lidl store identifier for store-specific offers.",
			refresh_token: "Optional Lidl Plus refresh token for coupons and receipts.",
			region: "Select ALDI Süd (sued) or ALDI Nord (nord).",
			username: "Optional Norma account username for personalized offers and coupons.",
			password: "Optional Norma account password (leave blank to keep existing value).",
			rewe_id: "Optional REWE/PENNY customer account ID for eBon receipts.",
			privacy_accepted: "Confirm that you understand how supermarket APIs and local Home Assistant storage are used.",
			sentinel_issues_opt_in: "Optionally forward redacted error diagnostics to HA Sentinel to help improve reliability.",
			sentinel_analytics_opt_in: "Optionally share anonymous usage counts (no personal data) via HA Sentinel.",
			sync_receipts_to_finance_hub: "Automatically push newly fetched supermarket receipts to Finance Hub when installed.",
			default_view_mode: "Initial panel layout when opening Grocery Hub: simulated flyer flipbook or filterable grid.",
			offers_per_page: "Maximum number of offer tiles rendered per simulated flyer page (4–12).",
			legacy_cleanup_mode: "How to handle migrated legacy supermarket entries: remove, disable, or keep them.",
			remove_legacy_marketplace_repos: "Automatically unregister replaced legacy repositories from HA Marketplace / HACS.",
			auto_activate_coupons: "Automatically activate eligible digital coupons during coordinator refreshes.",
			skip_special_coupons: "Do not auto-activate Lidl Plus special selection coupons that require manual choice.",
			user_token: "Optional user authentication token for personalized REWE/EDEKA features."
		}
	}
}, on = "faserf-theme", sn = "faserf-oled", cn = "data-faserf-eco", ln = "data-faserf-brand", un = "data-faserf-theme", dn = "data-faserf-oled", fn = [
	"faserf_addon_theme",
	"faserf_theme",
	"faserf-theme-pref",
	"theme"
];
function pn(e) {
	if (!e) return null;
	let t = e.trim().toLowerCase();
	return t === "auto" ? { theme: "auto" } : t === "light" ? {
		theme: "light",
		oled: !1
	} : t === "dark" ? { theme: "dark" } : t === "glass" ? {
		theme: "dark",
		oled: !1
	} : t === "minimal" ? {
		theme: "light",
		oled: !1
	} : t === "oled" ? {
		theme: "dark",
		oled: !0
	} : null;
}
function mn(e) {
	try {
		return globalThis.localStorage?.getItem(e) ?? null;
	} catch {
		return null;
	}
}
function hn(e, t) {
	try {
		globalThis.localStorage?.setItem(e, t);
	} catch {}
}
function gn(e) {
	let t = e.trim().toLowerCase();
	if (!t) return null;
	let n = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);
	if (n) {
		let e = n[1], t = e.length === 3 ? e.split("").map((e) => e + e).join("") : e, r = Number.parseInt(t.slice(0, 2), 16) / 255, i = Number.parseInt(t.slice(2, 4), 16) / 255, a = Number.parseInt(t.slice(4, 6), 16) / 255;
		return .2126 * r + .7152 * i + .0722 * a;
	}
	let r = /^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/.exec(t);
	if (r) {
		let e = Number(r[1]) / 255, t = Number(r[2]) / 255, n = Number(r[3]) / 255;
		return .2126 * e + .7152 * t + .0722 * n;
	}
	let i = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/.exec(t);
	if (i) {
		let e = i[2] === "%" ? Number(i[1]) / 100 : Number(i[1]);
		return Math.max(0, Math.min(1, e * e));
	}
	let a = /^hsla?\(\s*[\d.]+(?:deg|rad|turn|grad)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/.exec(t);
	if (a) {
		let e = Number(a[2]) / 100;
		return Math.max(0, Math.min(1, e));
	}
	return null;
}
function _n(e, t) {
	if (typeof e?.themes?.darkMode == "boolean") return e.themes.darkMode;
	let n = t ?? globalThis.document?.documentElement;
	if (n && typeof globalThis.getComputedStyle == "function") {
		let e = gn(globalThis.getComputedStyle(n).getPropertyValue("--primary-background-color"));
		if (e !== null) return e < .5;
	}
	return null;
}
function er(e, t, n) {
	if (e === "light") return "light";
	if (e === "dark") return "dark";
	let r = _n(t, n);
	return r === null ? typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark" : r ? "dark" : "light";
}
function tr(e = globalThis.document?.documentElement ?? null) {
	let t = mn(on), n = mn(sn), r = pn(t);
	if (r) {
		let e = n === "1" || n !== "0" && !!r.oled;
		return t !== r.theme && hn(on, r.theme), n === null && r.oled !== void 0 && hn(sn, e ? "1" : "0"), {
			theme: r.theme,
			oled: e
		};
	}
	for (let e of fn) {
		let t = pn(mn(e));
		if (t) {
			let e = !!t.oled;
			return hn(on, t.theme), hn(sn, e ? "1" : "0"), {
				theme: t.theme,
				oled: e
			};
		}
	}
	let i = pn(e?.getAttribute("data-faserf-theme"));
	if (i) {
		let e = !!i.oled;
		return hn(on, i.theme), hn(sn, e ? "1" : "0"), {
			theme: i.theme,
			oled: e
		};
	}
	return {
		theme: "auto",
		oled: n === "1"
	};
}
function nr(e, t, n) {
	let r = n?.root ?? globalThis.document?.documentElement ?? null, i = er(e, n?.hass, r), a = i === "dark" && t;
	return n?.persist !== !1 && (hn(on, e), hn(sn, t ? "1" : "0")), r && (r.setAttribute(un, e), r.style.colorScheme = i, a ? r.setAttribute(dn, "") : r.removeAttribute(dn), n?.eco && r.setAttribute(cn, n.eco), n?.brand && r.setAttribute(ln, n.brand), r.dispatchEvent(new CustomEvent("faserf:theme-change", {
		bubbles: !0,
		detail: {
			theme: e,
			oled: t,
			resolved: i
		}
	}))), {
		theme: e,
		oled: t,
		resolved: i
	};
}
function rr(e, t) {
	if (typeof globalThis.matchMedia != "function") return () => void 0;
	let n = globalThis.matchMedia("(prefers-color-scheme: light)"), r = () => {
		let n = tr(t?.root);
		n.theme === "auto" && e(nr("auto", n.oled, {
			root: t?.root,
			hass: t?.hass,
			persist: !1
		}));
	};
	return n.addEventListener?.("change", r), () => n.removeEventListener?.("change", r);
}
function ir(e) {
	if (e && typeof e == "string") try {
		return Intl.getCanonicalLocales(e.replace("_", "-"))[0];
	} catch {}
}
function ar(e) {
	if (typeof e == "string") return ir(e) ?? ar();
	let t = e ?? {}, n = t.hass ?? (t.locale && typeof t.locale == "object" ? t : void 0), r = [
		typeof t.locale == "string" ? t.locale : void 0,
		n?.locale && typeof n.locale == "object" ? n.locale.language : void 0,
		n?.language ?? (typeof t.language == "string" ? t.language : void 0),
		typeof document < "u" ? document.documentElement?.lang : void 0,
		typeof navigator < "u" ? navigator.language : void 0
	];
	for (let e of r) {
		let t = ir(e);
		if (t) return t;
	}
	return "en";
}
function or(e) {
	return e == null ? !0 : typeof e == "string" ? e.trim() === "" : typeof e == "number" ? !Number.isFinite(e) : e instanceof Date && Number.isNaN(e.getTime());
}
function sr(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e == "bigint") return Number(e);
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	return null;
}
function cr(e) {
	if (e == null || e === "") return null;
	let t = e instanceof Date ? e : new Date(e);
	return Number.isNaN(t.getTime()) ? null : t;
}
function lr(e) {
	let { locale: t, hass: n, fallback: r, ...i } = e ?? {};
	return {
		locale: ar({
			locale: t,
			hass: n
		}),
		fallback: r ?? "—",
		intl: i
	};
}
function M(e, t) {
	let { locale: n, fallback: r, intl: i } = lr(t), a = sr(e);
	if (a === null) return r;
	try {
		return new Intl.NumberFormat(n, {
			maximumFractionDigits: 2,
			...i
		}).format(a);
	} catch {
		return String(a);
	}
}
function ur(e, t = "EUR", n) {
	return M(e, {
		style: "currency",
		currency: t,
		maximumFractionDigits: 2,
		...n
	});
}
function dr(e, t) {
	let { locale: n, fallback: r, intl: i } = lr(t), a = cr(e);
	if (!a) return r;
	let o = Object.keys(i).some((e) => e !== "timeZone" && e !== "hour12");
	try {
		return new Intl.DateTimeFormat(n, o ? i : {
			dateStyle: "medium",
			...i
		}).format(a);
	} catch {
		return a.toISOString();
	}
}
function fr(e, t) {
	let n = t?.fallback ?? "—";
	if (or(e)) return n;
	if (typeof e == "string") {
		let t = e.trim();
		return t === "undefined" || t === "null" || t === "NaN" || t === "Invalid Date" || t === "[object Object]" ? n : e;
	}
	if (typeof e == "number" || typeof e == "bigint") return M(e, t);
	if (typeof e == "boolean") return e ? "✓" : "✗";
	if (e instanceof Date) return function(e, t) {
		return dr(e, {
			dateStyle: "medium",
			timeStyle: "short",
			...t
		});
	}(e, t);
	if (Array.isArray(e)) {
		let r = e.map((e) => fr(e, {
			...t,
			fallback: ""
		})).filter(Boolean);
		return r.length ? r.join(", ") : n;
	}
	if (typeof e == "object") {
		let r = e;
		for (let e of [
			"label",
			"name",
			"title",
			"value",
			"state"
		]) if (e in r && !or(r[e]) && typeof r[e] != "object") return fr(r[e], t);
		let i = e.toString;
		if (i && i !== Object.prototype.toString) {
			let t = String(e);
			return t && t !== "[object Object]" ? t : n;
		}
		return n;
	}
	return n;
}
function pr(e, t = "Unexpected error") {
	if (or(e)) return t;
	if (typeof e == "string") return e;
	if (e instanceof Error) return e.message || e.name || t;
	if (typeof e == "object") {
		let t = e;
		for (let e of [
			"message",
			"error",
			"detail",
			"statusText",
			"reason"
		]) {
			let n = t[e];
			if (typeof n == "string" && n.trim()) return n;
			if (n && typeof n == "object") {
				let e = pr(n, "");
				if (e) return e;
			}
		}
		if (typeof t.status == "number") return `HTTP ${t.status}`;
	}
	return fr(e, { fallback: t });
}
// ../../repo-template/frontend-template/ui-core/dist/components/states.js
var mr, hr, gr, _r = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ei = class extends k {
	constructor() {
		super(...arguments), this.heading = "No data available", this.description = "", this.actionLabel = "";
	}
	render() {
		return w`
      <div class="wrap" role="status" data-faserf-empty>
        <h3>${this.heading}</h3>
        ${this.description ? w`<p>${this.description}</p>` : null}
        <slot></slot>
        ${this.actionLabel ? w`
              <button
                type="button"
                @click=${() => this.dispatchEvent(new CustomEvent("action", {
			bubbles: !0,
			composed: !0
		}))}
              >
                ${this.actionLabel}
              </button>
            ` : null}
      </div>
    `;
	}
};
mr = ei, mr.styles = o`
    :host {
      display: block;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-2xl, 2.5rem) var(--faserf-space-md, 1rem);
      border: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, transparent);
      color: var(--faserf-text-muted, #94a3b8);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 600;
      color: var(--faserf-text, #f3f6fb);
    }
    p {
      margin: 0;
      max-width: 44ch;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    button {
      margin-top: var(--faserf-space-xs, 0.5rem);
      appearance: none;
      border: 1px solid transparent;
      border-radius: var(--faserf-radius-full, 999px);
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-lg, 1.25rem);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, _r([A({ type: String })], ei.prototype, "heading", void 0), _r([A({ type: String })], ei.prototype, "description", void 0), _r([A({
	type: String,
	attribute: "action-label"
})], ei.prototype, "actionLabel", void 0);
var ti = class extends k {
	constructor() {
		super(...arguments), this.heading = "Something went wrong", this.message = "", this.retryLabel = "Retry", this.hideRetry = !1;
	}
	_onRetry() {
		this.dispatchEvent(new CustomEvent("retry", {
			bubbles: !0,
			composed: !0
		})), this.dispatchEvent(new CustomEvent("faserf-retry", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return w`
      <div class="wrap" role="alert" data-faserf-error>
        <h3>${this.heading}</h3>
        ${this.message ? w`<p>${this.message}</p>` : null}
        <slot></slot>
        ${this.hideRetry ? null : w`<button type="button" data-retry-btn @click=${this._onRetry}>${this.retryLabel}</button>`}
      </div>
    `;
	}
};
hr = ti, hr.styles = o`
    :host {
      display: block;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-xl, 2rem) var(--faserf-space-md, 1rem);
      border: 1px solid color-mix(in oklch, var(--faserf-err, #ef4444) 40%, transparent);
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.08));
      color: var(--faserf-text, #f3f6fb);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
      color: var(--faserf-err, #ef4444);
    }
    p {
      margin: 0;
      max-width: 48ch;
      font-size: var(--faserf-text-sm, 0.875rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    button {
      margin-top: var(--faserf-space-xs, 0.5rem);
      appearance: none;
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      border-radius: var(--faserf-radius-full, 999px);
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-lg, 1.25rem);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, _r([A({ type: String })], ti.prototype, "heading", void 0), _r([A({ type: String })], ti.prototype, "message", void 0), _r([A({
	type: String,
	attribute: "retry-label"
})], ti.prototype, "retryLabel", void 0), _r([A({
	type: Boolean,
	attribute: "hide-retry"
})], ti.prototype, "hideRetry", void 0);
var ni = class extends k {
	constructor() {
		super(...arguments), this.count = 3, this.height = "1.25rem", this.label = "Loading…";
	}
	render() {
		let e = Array.from({ length: Math.max(1, this.count) });
		return w`
      <div class="stack" role="status" aria-busy="true" aria-label=${this.label} data-faserf-skeleton>
        ${e.map(() => w`<div class="bar" style=${`--skeleton-height:${this.height}`}></div>`)}
      </div>
    `;
	}
};
gr = ni, gr.styles = o`
    :host {
      display: block;
    }
    .stack {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    .bar {
      position: relative;
      overflow: hidden;
      border-radius: var(--faserf-radius-sm, 10px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.14));
      height: var(--skeleton-height, 1.25rem);
    }
    .bar::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        transparent 0%,
        color-mix(in oklch, var(--faserf-text, #ffffff) 12%, transparent) 50%,
        transparent 100%
      );
      animation: shimmer 1.35s var(--faserf-ease-standard, ease) infinite;
    }
    @keyframes shimmer {
      from {
        transform: translate3d(-100%, 0, 0);
      }
      to {
        transform: translate3d(100%, 0, 0);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .bar::after {
        animation: none;
      }
    }
  `, _r([A({ type: Number })], ni.prototype, "count", void 0), _r([A({ type: String })], ni.prototype, "height", void 0), _r([A({ type: String })], ni.prototype, "label", void 0), customElements.get("faserf-empty-state") || customElements.define("faserf-empty-state", ei), customElements.get("faserf-error-state") || customElements.define("faserf-error-state", ti), customElements.get("faserf-skeleton") || customElements.define("faserf-skeleton", ni);
// ../../repo-template/frontend-template/ui-core/dist/view-state.js
function N(e) {
	if (!e || typeof e != "object") return !1;
	let t = e.status;
	return t === "loading" || t === "empty" || t === "error" || t === "data";
}
function ri(e) {
	return or(e) ? !0 : Array.isArray(e) ? e.length === 0 : e instanceof Map || e instanceof Set ? e.size === 0 : typeof e == "object" && Object.getPrototypeOf(e) === Object.prototype && Object.keys(e).length === 0;
}
function ii(e) {
	if (N(e)) return e.status === "error" ? {
		...e,
		message: e.message || pr(e.error)
	} : e;
	if (e.loading) return { status: "loading" };
	if (e.error !== null && e.error !== void 0 && e.error !== "") return {
		status: "error",
		error: e.error,
		message: pr(e.error),
		heading: e.errorHeading,
		retryLabel: e.retryLabel
	};
	let t = e.data;
	return t == null || (e.isEmpty ? e.isEmpty(t) : ri(t)) ? {
		status: "empty",
		heading: e.emptyHeading,
		description: e.emptyDescription,
		actionLabel: e.emptyActionLabel
	} : {
		status: "data",
		data: t
	};
}
function ai(e, t) {
	let n = ii(e);
	switch (n.status) {
		case "loading": return t.loading();
		case "error": return t.error(n.message, n);
		case "empty": return t.empty(n);
		case "data": return t.data(n.data);
	}
}
function oi(e, t) {
	return ai(e, {
		loading: () => w`
      <faserf-skeleton
        .count=${t.skeletonCount ?? 3}
        .height=${t.skeletonHeight ?? "1.25rem"}
        .label=${t.skeletonLabel ?? "Loading…"}
      ></faserf-skeleton>
    `,
		error: (e, n) => w`
      <faserf-error-state
        .heading=${n.heading ?? t.errorHeading ?? "Something went wrong"}
        .message=${e}
        .retryLabel=${n.retryLabel ?? t.retryLabel ?? "Retry"}
        ?hide-retry=${!t.onRetry}
        @retry=${() => t.onRetry?.()}
      ></faserf-error-state>
    `,
		empty: (e) => w`
      <faserf-empty-state
        .heading=${e.heading ?? t.emptyHeading ?? "No data available"}
        .description=${e.description ?? t.emptyDescription ?? ""}
        .actionLabel=${e.actionLabel ?? t.emptyActionLabel ?? ""}
        @action=${() => t.onEmptyAction?.()}
      ></faserf-empty-state>
    `,
		data: (e) => t.renderData(e)
	});
}
// ../../repo-template/frontend-template/ui-core/dist/tokens.generated.js
var si = {
	snappy: {
		cssVar: "--faserf-spring-snappy",
		linear: "linear(0, 0.0085 1.7%, 0.0318 3.3%, 0.1101 6.7%, 0.5267 19.2%, 0.7155 25.8%, 0.8516 32.5%, 0.9387 39.2%, 0.9921 46.7%, 1.0096 51.7%, 1.0177 56.7%, 1.019 65.8%, 1)",
		durationMs: 356
	},
	fluid: {
		cssVar: "--faserf-spring-fluid",
		linear: "linear(0, 0.0194 2.5%, 0.0901 5.8%, 0.5185 19.2%, 0.6956 25.8%, 0.8229 32.5%, 0.9062 39.2%, 0.9407 43.3%, 0.965 47.5%, 0.9841 52.5%, 0.9967 58.3%, 1.005 71.7%, 1)",
		durationMs: 468
	},
	bouncy: {
		cssVar: "--faserf-spring-bouncy",
		linear: "linear(0, 0.0279 2.5%, 0.1319 5.8%, 0.6487 16.7%, 0.8779 22.5%, 1.0082 27.5%, 1.08 32.5%, 1.104 36.7%, 1.1031 41.7%, 1.0181 60%, 0.993 70%, 0.9889 80%, 1)",
		durationMs: 484
	},
	playerSheet: {
		cssVar: "--faserf-spring-player-sheet",
		linear: "linear(0, 0.0209 2.5%, 0.0726 5%, 0.4553 17.5%, 0.627 24.2%, 0.7536 30.8%, 0.85 38.3%, 0.8937 43.3%, 0.9252 48.3%, 0.9509 54.2%, 0.968 60%, 0.9896 75%, 1)",
		durationMs: 630
	},
	tabPill: {
		cssVar: "--faserf-spring-tab-pill",
		linear: "linear(0, 0.0076 1.7%, 0.0285 3.3%, 0.1005 6.7%, 0.5608 20.8%, 0.7464 27.5%, 0.8811 34.2%, 0.9673 40.8%, 0.995 44.2%, 1.0183 48.3%, 1.0316 52.5%, 1.038 57.5%, 1.0356 65%, 1)",
		durationMs: 426
	},
	spatialSnappy: {
		cssVar: "--faserf-spring-spatial-snappy",
		linear: "linear(0, 0.0034 0.8%, 0.0284 2.5%, 0.1332 5.8%, 0.6399 16.7%, 0.8329 21.7%, 0.9672 26.7%, 1.0452 31.7%, 1.0756 35.8%, 1.0831 40.8%, 1.0718 45.8%, 1.0183 60%, 0.9998 68.3%, 0.993 80%, 1)",
		durationMs: 380
	},
	spatialStandard: {
		cssVar: "--faserf-spring-spatial-standard",
		linear: "linear(0, 0.0085 1.7%, 0.0317 3.3%, 0.1099 6.7%, 0.526 19.2%, 0.7148 25.8%, 0.851 32.5%, 0.9383 39.2%, 0.9919 46.7%, 1.0095 51.7%, 1.0177 56.7%, 1.0191 65.8%, 1)",
		durationMs: 416
	},
	spatialGentle: {
		cssVar: "--faserf-spring-spatial-gentle",
		linear: "linear(0, 0.0186 2.5%, 0.0863 5.8%, 0.4997 19.2%, 0.6738 25.8%, 0.8013 32.5%, 0.8873 39.2%, 0.9241 43.3%, 0.9552 48.3%, 0.9756 53.3%, 0.99 59.2%, 1.0022 73.3%, 1)",
		durationMs: 508
	},
	pressScale: {
		cssVar: "--faserf-spring-press-scale",
		linear: "linear(0, 0.0052 0.8%, 0.0436 2.5%, 0.1547 5%, 0.694 13.3%, 0.9213 17.5%, 1.0727 21.7%, 1.1113 23.3%, 1.1478 25.8%, 1.1623 28.3%, 1.1555 31.7%, 1.1294 35%, 1.0187 45.8%, 0.9917 50%, 0.9773 54.2%, 0.9747 60.8%, 1.003 81.7%, 1)",
		durationMs: 322
	},
	transportPress: {
		cssVar: "--faserf-spring-transport-press",
		linear: "linear(0, 0.0034 0.8%, 0.0282 2.5%, 0.1329 5.8%, 0.6454 16.7%, 0.8425 21.7%, 0.9796 26.7%, 1.0587 31.7%, 1.0884 35.8%, 1.0945 40%, 1.0826 45%, 1.018 60%, 0.9977 68.3%, 0.991 79.2%, 1)",
		durationMs: 378
	},
	nextKick: {
		cssVar: "--faserf-spring-next-kick",
		linear: "linear(0, 0.0052 0.8%, 0.043 2.5%, 0.1522 5%, 0.6793 13.3%, 0.9017 17.5%, 1.0515 21.7%, 1.1285 25.8%, 1.1474 29.2%, 1.1395 32.5%, 1.0177 46.7%, 0.9943 50.8%, 0.9818 55%, 0.979 61.7%, 1.0023 83.3%, 1)",
		durationMs: 534
	},
	glyphSwap: {
		cssVar: "--faserf-spring-glyph-swap",
		linear: "linear(0, 0.0049 0.8%, 0.0411 2.5%, 0.1453 5%, 0.6958 14.2%, 0.8991 18.3%, 1.035 22.5%, 1.106 26.7%, 1.1255 30%, 1.1215 33.3%, 1.0178 48.3%, 0.9987 52.5%, 0.9867 57.5%, 0.9846 64.2%, 1.0011 85.8%, 1)",
		durationMs: 608
	},
	pauseShrink: {
		cssVar: "--faserf-spring-pause-shrink",
		linear: "linear(0, 0.008 1.7%, 0.0301 3.3%, 0.1052 6.7%, 0.5437 20%, 0.7307 26.7%, 0.866 33.3%, 0.9525 40%, 0.9807 43.3%, 1.0047 47.5%, 1.019 51.7%, 1.027 56.7%, 1.0268 65%, 1)",
		durationMs: 556
	},
	navRepulsion: {
		cssVar: "--faserf-spring-nav-repulsion",
		linear: "linear(0, 0.0415 1.7%, 0.1519 3.3%, 1.0837 12.5%, 1.2326 15%, 1.3018 17.5%, 1.3081 19.2%, 1.2885 20.8%, 0.9827 30.8%, 0.9331 33.3%, 0.9139 35%, 0.9052 36.7%, 0.9137 40%, 1.0026 49.2%, 1.019 51.7%, 1.029 55%, 1.0256 59.2%, 1.0001 67.5%, 0.9917 72.5%, 1.0025 90.8%, 1)",
		durationMs: 1036
	},
	containerMorph: {
		cssVar: "--faserf-spring-container-morph",
		linear: "linear(0, 0.0194 2.5%, 0.0905 5.8%, 0.5291 19.2%, 0.712 25.8%, 0.8289 31.7%, 0.9177 38.3%, 0.9537 42.5%, 0.9783 46.7%, 0.9965 51.7%, 1.0062 56.7%, 1.0109 68.3%, 1)",
		durationMs: 452
	},
	focusGlide: {
		cssVar: "--faserf-spring-focus-glide",
		linear: "linear(0, 0.0085 1.7%, 0.0318 3.3%, 0.1101 6.7%, 0.5267 19.2%, 0.7155 25.8%, 0.8516 32.5%, 0.9387 39.2%, 0.9921 46.7%, 1.0096 51.7%, 1.0177 56.7%, 1.019 65.8%, 1)",
		durationMs: 356
	},
	dragSettle: {
		cssVar: "--faserf-spring-drag-settle",
		linear: "linear(0, 0.0079 1.7%, 0.0297 3.3%, 0.1042 6.7%, 0.5689 20.8%, 0.7513 27.5%, 0.8682 33.3%, 0.9559 40%, 0.9844 43.3%, 1.0086 47.5%, 1.0229 51.7%, 1.0305 56.7%, 1.0294 65%, 1)",
		durationMs: 364
	},
	predictiveBack: {
		cssVar: "--faserf-spring-predictive-back",
		linear: "linear(0, 0.0071 1.7%, 0.0264 3.3%, 0.0911 6.7%, 0.485 20.8%, 0.6612 28.3%, 0.7783 35%, 0.87 42.5%, 0.9059 46.7%, 0.9379 51.7%, 0.9635 57.5%, 0.98 63.3%, 0.9976 77.5%, 1)",
		durationMs: 362
	}
};
// ../../repo-template/frontend-template/ui-core/dist/motion.js
function ci(e, t, n = 1) {
	return Number((2 * e * Math.sqrt(t * n)).toFixed(2));
}
ci(.78, 520), ci(.86, 320), ci(.58, 420);
function li(e) {
	let t = globalThis.document;
	if (!t || typeof t.startViewTransition != "function" || typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) try {
		let t = e();
		return t instanceof Promise ? t.then(() => void 0) : Promise.resolve();
	} catch (e) {
		return Promise.reject(e);
	}
	try {
		let n = t.startViewTransition(() => e());
		return Promise.resolve(n?.finished ?? n?.updateCallbackDone).then(() => void 0, () => void 0);
	} catch {
		let t = e();
		return t instanceof Promise ? t.then(() => void 0) : Promise.resolve();
	}
}
[
	{
		name: "private_key",
		pattern: "-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\\s\\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----",
		replacement: "[REDACTED_PRIVATE_KEY]",
		ignore_case: !1
	},
	{
		name: "github_token",
		pattern: "\\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,255}\\b|\\bgithub_pat_[A-Za-z0-9_]{20,255}\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "jwt",
		pattern: "\\beyJ[A-Za-z0-9_-]{8,}\\.eyJ[A-Za-z0-9_-]{8,}\\.[A-Za-z0-9_-]{8,}\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "known_api_token",
		pattern: "\\b(?:sk-[A-Za-z0-9_-]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|\\d{8,10}:[A-Za-z0-9_-]{35})\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "auth_header",
		pattern: "((?:Authorization|X-Api-Key|X-Auth-Token|Cookie|Set-Cookie)\\s*[:=]\\s*(?:(?:Bearer|Basic|Token)\\s+)?)([^\\s;\"']+)",
		replacement: "$1[REDACTED_TOKEN]",
		ignore_case: !0
	},
	{
		name: "bearer_inline",
		pattern: "(\\bBearer\\s+)([A-Za-z0-9._~+/=-]{8,})",
		replacement: "$1[REDACTED_TOKEN]",
		ignore_case: !0
	},
	{
		name: "url_credentials",
		pattern: "\\b([a-zA-Z][a-zA-Z0-9+.-]*://)([^:@/\\s]+):([^@/\\s]+)@",
		replacement: "$1[REDACTED_CRED]@",
		ignore_case: !1
	},
	{
		name: "kv_secret",
		pattern: "((?:password|passwd|pwd|secret|token|api[_-]?key|access_token|refresh_token|client_secret|pin|passphrase|session_id|session_token|cookie)\\s*[:=]\\s*['\"]?)([^\\s'\",;}\\]]+)",
		replacement: "$1[REDACTED_SECRET]",
		ignore_case: !0
	},
	{
		name: "private_domain",
		pattern: "\\b[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9-]+)*\\.(?:tailnet\\.[a-zA-Z0-9.-]+|ts\\.net|local|lan|home\\.arpa|internal|fritz\\.box)\\b",
		replacement: "[REDACTED_HOST]",
		ignore_case: !0
	},
	{
		name: "email",
		pattern: "\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b",
		replacement: "[REDACTED_EMAIL]",
		ignore_case: !1
	},
	{
		name: "ipv4",
		pattern: "\\b(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b",
		replacement: "[REDACTED_IP]",
		ignore_case: !1
	},
	{
		name: "mac",
		pattern: "\\b(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\\b",
		replacement: "[REDACTED_MAC]",
		ignore_case: !1
	},
	{
		name: "uuid",
		pattern: "\\b[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\\b",
		replacement: "[REDACTED_UUID]",
		ignore_case: !1
	},
	{
		name: "unix_user_path",
		pattern: "(?:/home|/Users)/[^/\\s]+",
		replacement: "/home/[REDACTED_USER]",
		ignore_case: !1
	},
	{
		name: "win_user_path",
		pattern: "C:\\\\Users\\\\[^\\\\\\s]+",
		replacement: "C:\\Users\\[REDACTED_USER]",
		ignore_case: !0
	}
].map((e) => [new RegExp(e.pattern, e.ignore_case ? "gi" : "g"), e.replacement]);
// ../../repo-template/frontend-template/ui-core/dist/settings-pillars.js
var ui = [
	"media_cinema",
	"music_player",
	"video_hub",
	"streaming_hub",
	"hermes_agents",
	"remote_cast_handoff",
	"automations_messaging",
	"plugins_extensions"
];
(function(e = "web_pwa") {
	let t = [];
	return e === "android_tv" || e === "android_phone" ? t.push({
		id: "os_settings",
		label: "Android Settings",
		iconKey: "android_settings",
		order: 0
	}) : e === "windows_desktop" && t.push({
		id: "os_settings",
		label: "Windows Settings",
		iconKey: "android_settings",
		order: 0
	}), t.push({
		id: "launcher_settings",
		label: "Launcher Settings",
		iconKey: "launcher",
		order: 1
	}, {
		id: "in_app_settings",
		label: "In-App Settings",
		iconKey: "apps",
		order: 2,
		modules: ui
	}, {
		id: "updates",
		label: "Updates",
		iconKey: "updates",
		order: 3,
		defaultHiddenInLauncher: !0
	}, {
		id: "about",
		label: "About",
		iconKey: "about",
		order: 4
	}), t;
})("web_pwa");
// ../../repo-template/frontend-template/ui-core/dist/components/connector-badge.js
var di, fi = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, pi = {
	connected: {
		label: "Connected",
		icon: "●",
		tone: "ok"
	},
	degraded: {
		label: "Degraded",
		icon: "◐",
		tone: "warn"
	},
	auth_required: {
		label: "Auth Required",
		icon: "!",
		tone: "err"
	},
	discovering: {
		label: "Discovering…",
		icon: "○",
		tone: "info"
	},
	unconfigured: {
		label: "Not Linked",
		icon: "○",
		tone: "muted"
	}
}, P = class extends k {
	constructor() {
		super(...arguments), this.service = "", this.label = "", this.status = "unconfigured", this.href = "", this.actionLabel = "";
	}
	_emit(e) {
		this.dispatchEvent(new CustomEvent(e, {
			bubbles: !0,
			composed: !0,
			detail: {
				service: this.service,
				status: this.status,
				href: this.href
			}
		}));
	}
	render() {
		let e = pi[this.status] ?? pi.unconfigured, t = this.label || this.service || "Service", n = typeof this.latencyMs == "number" && Number.isFinite(this.latencyMs) && this.latencyMs >= 0, r = this.status === "auth_required" ? "Re-auth" : this.status === "unconfigured" ? "Connect" : this.href ? "Open" : "", i = this.actionLabel || r, a = this.status === "auth_required" ? "reauth" : "connect";
		return w`
      <span
        class=${`badge ${e.tone}`}
        role="status"
        data-faserf-connector=${this.service || t}
        data-status=${this.status}
      >
        <span class="dot" aria-hidden="true">${e.icon}</span>
        <span class="label">${t}</span>
        <span class="meta">${e.label}${n ? ` · ${Math.round(this.latencyMs)}ms` : ""}</span>
        ${i && this.href && this.status === "connected" ? w`<a class="link" href=${this.href}>${i}</a>` : i ? w`
                <button type="button" class="action" @click=${() => this._emit(a)}>
                  ${i}
                </button>
              ` : null}
      </span>
    `;
	}
};
di = P, di.styles = o`
    :host {
      display: inline-block;
      max-width: 100%;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      max-width: 100%;
      padding: 0.35rem 0.75rem;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.28));
      background: var(--faserf-surface, rgba(25, 32, 46, 0.92));
      color: var(--faserf-text, #f3f6fb);
      font-size: var(--faserf-text-xs, 0.78rem);
      line-height: 1.25;
      vertical-align: middle;
    }
    .badge.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 42%, transparent);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.12));
    }
    .badge.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 45%, transparent);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.12));
    }
    .badge.err {
      border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 48%, transparent);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.12));
    }
    .badge.info {
      border-color: color-mix(in oklch, var(--faserf-info, #38bdf8) 45%, transparent);
      background: var(--faserf-info-soft, rgba(56, 189, 248, 0.12));
    }
    .dot {
      font-size: 0.7rem;
      font-weight: 800;
      flex: 0 0 auto;
    }
    .ok .dot {
      color: var(--faserf-ok, #22c55e);
    }
    .warn .dot {
      color: var(--faserf-warn, #f59e0b);
    }
    .err .dot {
      color: var(--faserf-err, #ef4444);
    }
    .info .dot {
      color: var(--faserf-info, #38bdf8);
    }
    .muted .dot {
      color: var(--faserf-text-muted, #94a3b8);
    }
    .label {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .meta {
      color: var(--faserf-text-muted, #94a3b8);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .action,
    a.link {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      margin-block: -0.35rem;
      margin-inline-end: -0.5rem;
      padding: 0 0.7rem;
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-xs, 0.76rem);
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      white-space: nowrap;
    }
    .action:hover,
    a.link:hover {
      border-color: var(--faserf-accent, oklch(0.58 0.17 265));
    }
    .action:focus-visible,
    a.link:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, fi([A({ type: String })], P.prototype, "service", void 0), fi([A({ type: String })], P.prototype, "label", void 0), fi([A({ type: String })], P.prototype, "status", void 0), fi([A({
	type: Number,
	attribute: "latency-ms"
})], P.prototype, "latencyMs", void 0), fi([A({ type: String })], P.prototype, "href", void 0), fi([A({
	type: String,
	attribute: "action-label"
})], P.prototype, "actionLabel", void 0), customElements.get("faserf-connector-badge") || customElements.define("faserf-connector-badge", P);
// ../../repo-template/frontend-template/ui-core/dist/components/peer-onboarding.js
var mi, hi = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, gi = class extends k {
	constructor() {
		super(...arguments), this.peers = [], this.scanning = !1, this.heading = "Connected FaserF Services", this.description = "Auto-discovered peers on your network via MQTT/mDNS.", this.allowManual = !0, this._manualUrl = "", this._manualError = "";
	}
	_onManualSubmit(e) {
		e.preventDefault();
		let t = this._manualUrl.trim();
		try {
			let e = new URL(t);
			if (e.protocol !== "http:" && e.protocol !== "https:") throw Error("URL must start with http:// or https://");
			this._manualError = "", this.dispatchEvent(new CustomEvent("manual-connect", {
				bubbles: !0,
				composed: !0,
				detail: { base_url: e.origin + e.pathname.replace(/\/$/, "") }
			})), this._manualUrl = "";
		} catch {
			this._manualError = "Enter a valid URL starting with http:// or https://";
		}
	}
	render() {
		return w`
      <section class="panel" aria-label=${this.heading} data-faserf-peer-onboarding>
        <div class="head">
          <div>
            <h3>${this.heading}</h3>
            <p class="sub">${this.description}</p>
          </div>
          <button
            type="button"
            @click=${() => this.dispatchEvent(new CustomEvent("refresh", {
			bubbles: !0,
			composed: !0
		}))}
          >
            ${this.scanning ? "Scanning…" : "Scan Again"}
          </button>
        </div>

        ${this.scanning && !this.peers.length ? w`<faserf-skeleton count="2" height="3.5rem" label="Scanning for peer services"></faserf-skeleton>` : this.peers.length ? w`
                <div class="peer-list">
                  ${this.peers.map((e) => w`
                      <article class="peer" data-peer=${e.service}>
                        <div class="peer-info">
                          <faserf-connector-badge
                            service=${e.service}
                            label=${`${e.service} (${e.instance_id})`}
                            status=${e.status ?? "unconfigured"}
                            .latencyMs=${e.latency_ms}
                            href=${e.base_url}
                            @connect=${() => this.dispatchEvent(new CustomEvent("pair", {
			bubbles: !0,
			composed: !0,
			detail: e
		}))}
                            @reauth=${() => this.dispatchEvent(new CustomEvent("reauth", {
			bubbles: !0,
			composed: !0,
			detail: e
		}))}
                          ></faserf-connector-badge>
                          <span class="peer-url">${e.base_url} · v${e.version}</span>
                          ${e.capabilities.length ? w`
                                <div class="chips">
                                  ${e.capabilities.map((e) => w`<span class="chip">${e.replace(/_/g, " ")}</span>`)}
                                </div>
                              ` : null}
                        </div>
                      </article>
                    `)}
                </div>
              ` : w`<div class="empty">No peers discovered yet. Start a peer service or add a URL manually below.</div>`}
        ${this.allowManual ? w`
              <form class="manual" novalidate @submit=${this._onManualSubmit}>
                <input
                  type="url"
                  required
                  placeholder="https://service.local:8080"
                  aria-label="Manual service URL"
                  .value=${this._manualUrl}
                  @input=${(e) => {
			this._manualUrl = e.target.value, this._manualError &&= "";
		}}
                />
                <button type="submit" class="primary">Add URL</button>
                ${this._manualError ? w`<p class="err-msg" role="alert">${this._manualError}</p>` : null}
              </form>
            ` : null}
      </section>
    `;
	}
};
mi = gi, mi.styles = o`
    :host {
      display: block;
    }
    .panel {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-md, 1rem);
      padding: var(--faserf-space-lg, 1.25rem);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, #141923);
      color: var(--faserf-text, #f3f6fb);
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      flex-wrap: wrap;
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
    }
    .sub {
      margin: 0.25rem 0 0;
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .peer-list {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-sm, 0.75rem);
    }
    .peer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      flex-wrap: wrap;
      padding: 0.85rem 1rem;
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.24));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.08));
    }
    .peer-info {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      min-width: 0;
      flex: 1 1 200px;
    }
    .peer-url {
      font-size: var(--faserf-text-xs, 0.76rem);
      color: var(--faserf-text-muted, #94a3b8);
      font-family: var(--faserf-font-mono, ui-monospace, monospace);
      word-break: break-all;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.3rem;
    }
    .chip {
      padding: 0.15rem 0.5rem;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.18));
      font-size: 0.72rem;
      color: var(--faserf-text-muted, #cbd5e1);
    }
    .empty {
      padding: 1.25rem;
      text-align: center;
      border: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-md, 14px);
      color: var(--faserf-text-muted, #94a3b8);
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    form.manual {
      display: flex;
      gap: var(--faserf-space-xs, 0.5rem);
      flex-wrap: wrap;
      align-items: flex-start;
      padding-top: var(--faserf-space-xs, 0.5rem);
      border-top: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.24));
    }
    input[type="url"] {
      flex: 1 1 220px;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 0.85rem;
      border-radius: var(--faserf-radius-md, 12px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.08));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    input[type="url"]:user-invalid {
      border-color: var(--faserf-err, #ef4444);
    }
    button {
      appearance: none;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 1rem;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.85rem);
      font-weight: 600;
      cursor: pointer;
    }
    button.primary {
      border-color: transparent;
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .err-msg {
      width: 100%;
      margin: 0;
      font-size: var(--faserf-text-xs, 0.78rem);
      color: var(--faserf-err, #ef4444);
    }
  `, hi([A({ type: Array })], gi.prototype, "peers", void 0), hi([A({ type: Boolean })], gi.prototype, "scanning", void 0), hi([A({ type: String })], gi.prototype, "heading", void 0), hi([A({ type: String })], gi.prototype, "description", void 0), hi([A({
	type: Boolean,
	attribute: "allow-manual"
})], gi.prototype, "allowManual", void 0), hi([j()], gi.prototype, "_manualUrl", void 0), hi([j()], gi.prototype, "_manualError", void 0), customElements.get("faserf-peer-onboarding") || customElements.define("faserf-peer-onboarding", gi);
// ../../repo-template/frontend-template/ui-core/dist/components/app-shell.js
var F, _i = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ea = class extends k {
	constructor() {
		super(...arguments), this.heading = "", this.subtitle = "", this.hasNav = !1, this.headingLevel = 1;
	}
	_renderHeading() {
		if (!this.heading) return null;
		switch (this.headingLevel) {
			case 2: return w`<h2 class="title">${this.heading}</h2>`;
			case 3: return w`<h3 class="title">${this.heading}</h3>`;
			case 4: return w`<h4 class="title">${this.heading}</h4>`;
			case 5: return w`<h5 class="title">${this.heading}</h5>`;
			case 6: return w`<h6 class="title">${this.heading}</h6>`;
			default: return w`<h1 class="title">${this.heading}</h1>`;
		}
	}
	render() {
		return w`
      <a class="skip-link" href="#main-content">Skip to content</a>
      <header>
        <div class="brand">
          <slot name="brand"></slot>
          ${this.heading || this.subtitle ? w`
                <div class="titles">
                  ${this._renderHeading()}
                  ${this.subtitle ? w`<p class="subtitle">${this.subtitle}</p>` : null}
                </div>
              ` : null}
        </div>
        <div class="actions"><slot name="actions"></slot></div>
      </header>
      <div class=${`layout ${this.hasNav ? "has-nav" : ""}`}>
        <aside aria-label="Sidebar navigation"><slot name="nav"></slot></aside>
        <main id="main-content">
          <slot name="banners"></slot>
          <slot></slot>
          <slot name="footer"></slot>
        </main>
      </div>
      <div class="dock"><slot name="dock"></slot></div>
    `;
	}
};
F = ea, F.styles = o`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
      background: var(--faserf-bg, #0b0f17);
      color: var(--faserf-text, #f3f6fb);
    }
    header {
      position: sticky;
      top: 0;
      z-index: var(--faserf-z-sticky, 30);
      min-height: var(--faserf-nav-height, 3.75rem);
      padding: env(safe-area-inset-top, 0px) var(--faserf-space-md, 1rem) 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      background: var(--faserf-glass-elevated, var(--faserf-surface, rgba(16, 22, 32, 0.85)));
      border-bottom: 1px solid var(--faserf-glass-border, var(--faserf-border, rgba(127, 127, 127, 0.22)));
      backdrop-filter: var(--faserf-nav-blur, blur(20px) saturate(160%));
      -webkit-backdrop-filter: var(--faserf-nav-blur, blur(20px) saturate(160%));
    }
    .skip-link {
      position: absolute;
      inset-inline-start: 0.75rem;
      inset-block-start: -100%;
      z-index: var(--faserf-z-toast, 100);
      padding: 0.6rem 1rem;
      border-radius: var(--faserf-radius-md, 12px);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      font-weight: 600;
      text-decoration: none;
    }
    .skip-link:focus {
      inset-block-start: 0.75rem;
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      header {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: var(--faserf-surface, #101620);
      }
    }
    .brand {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      min-width: 0;
    }
    .titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .title {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .subtitle {
      margin: 0;
      font-size: var(--faserf-text-xs, 0.75rem);
      color: var(--faserf-text-muted, #94a3b8);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .layout {
      flex: 1;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      width: 100%;
      max-width: var(--faserf-container-max, 1200px);
      margin: 0 auto;
    }
    @media (min-width: 641px) {
      .layout.has-nav {
        grid-template-columns: 14rem minmax(0, 1fr);
      }
      .dock {
        display: none;
      }
    }
    aside {
      display: none;
      padding: var(--faserf-space-md, 1rem);
      border-inline-end: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
    }
    @media (min-width: 641px) {
      .layout.has-nav aside {
        display: block;
      }
    }
    main {
      padding: var(--faserf-space-md, 1rem);
      padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
      min-width: 0;
    }
    @media (min-width: 641px) {
      main {
        padding: var(--faserf-space-lg, 1.5rem);
      }
    }
    .dock {
      position: fixed;
      inset-inline: var(--faserf-space-sm, 0.75rem);
      bottom: max(var(--faserf-space-sm, 0.75rem), env(safe-area-inset-bottom, 0px));
      z-index: var(--faserf-z-sticky, 40);
      display: flex;
      justify-content: center;
      pointer-events: none;
    }
    .dock ::slotted(*) {
      pointer-events: auto;
    }
  `, _i([A({ type: String })], ea.prototype, "heading", void 0), _i([A({ type: String })], ea.prototype, "subtitle", void 0), _i([A({
	type: Boolean,
	attribute: "has-nav"
})], ea.prototype, "hasNav", void 0), _i([A({
	type: Number,
	attribute: "heading-level"
})], ea.prototype, "headingLevel", void 0), customElements.get("faserf-app-shell") || customElements.define("faserf-app-shell", ea);
// ../../repo-template/frontend-template/ui-core/dist/components/footer.js
var ta, na = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ra = "https://github.com/FaserF", ia = "https://github.com/FaserF/repo-template", aa = "AI Transparency: Artificial intelligence assists in developing, reviewing, and maintaining FaserF open-source repositories under human oversight.", oa = class extends k {
	constructor() {
		super(...arguments), this.repoUrl = ia, this.profileUrl = ra, this.sponsorUrl = "", this.attributionUrl = ia, this.attributionLabel = "FaserF/repo-template", this.showAiNotice = !0, this.aiNotice = aa;
	}
	render() {
		return w`
      <footer data-faserf-footer>
        <div class="extra"><slot></slot></div>
        <div class="links">
          <a href=${this.repoUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-repo>
            GitHub Repository ↗
          </a>
          <a href=${this.profileUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-profile>
            @FaserF ↗
          </a>
          ${this.sponsorUrl ? w`<a href=${this.sponsorUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-sponsor class="sponsor">♥ Support / Donate</a>` : null}
          <a href=${this.attributionUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-attribution>
            ${this.attributionLabel}
          </a>
        </div>
        ${this.showAiNotice ? w`<p class="ai" data-faserf-ai-notice>${this.aiNotice}</p>` : null}
      </footer>
    `;
	}
};
ta = oa, ta.styles = o`
    :host {
      display: block;
      margin-top: var(--faserf-space-xl, 2rem);
    }
    footer {
      border-top: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      padding: var(--faserf-space-lg, 1.5rem) var(--faserf-space-md, 1rem) calc(var(--faserf-space-lg, 1.5rem) + env(safe-area-inset-bottom, 0px));
      color: var(--faserf-text-muted, #94a3b8);
      font-size: var(--faserf-text-xs, 0.8rem);
      text-align: center;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
    }
    a {
      color: var(--faserf-text-muted, #94a3b8);
      text-decoration: none;
      min-height: var(--faserf-tap-min, 44px);
      display: inline-flex;
      align-items: center;
      padding-inline: var(--faserf-space-2xs, 0.25rem);
      border-radius: var(--faserf-radius-sm, 8px);
    }
    a:hover {
      color: var(--faserf-accent-text, var(--faserf-accent, oklch(0.58 0.17 265)));
      text-decoration: underline;
    }
    a:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .sponsor {
      color: var(--faserf-accent-text, var(--faserf-accent, oklch(0.58 0.17 265)));
      font-weight: 600;
    }
    .ai {
      margin: var(--faserf-space-sm, 0.75rem) auto 0;
      max-width: 60ch;
      line-height: 1.5;
      color: var(--faserf-text-subtle, #94a3b8);
    }
    .extra {
      margin-bottom: var(--faserf-space-sm, 0.75rem);
    }
  `, na([A({
	type: String,
	attribute: "repo-url"
})], oa.prototype, "repoUrl", void 0), na([A({
	type: String,
	attribute: "profile-url"
})], oa.prototype, "profileUrl", void 0), na([A({
	type: String,
	attribute: "sponsor-url"
})], oa.prototype, "sponsorUrl", void 0), na([A({
	type: String,
	attribute: "attribution-url"
})], oa.prototype, "attributionUrl", void 0), na([A({
	type: String,
	attribute: "attribution-label"
})], oa.prototype, "attributionLabel", void 0), na([A({
	type: Boolean,
	attribute: "show-ai-notice"
})], oa.prototype, "showAiNotice", void 0), na([A({
	type: String,
	attribute: "ai-notice"
})], oa.prototype, "aiNotice", void 0), customElements.get("faserf-footer") || customElements.define("faserf-footer", oa);
// ../../repo-template/frontend-template/ui-core/dist/components/theme-switch.js
var sa, ca = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, la = a(si.tabPill.linear), ua = a(`${si.tabPill.durationMs}ms`), da = class extends k {
	constructor() {
		super(...arguments), this.theme = "auto", this.oled = !1, this.hideOled = !1, this._onExternalChange = (e) => {
			let t = e.detail;
			t && (this.theme = t.theme, this.oled = t.oled);
		};
	}
	connectedCallback() {
		super.connectedCallback();
		let e = tr();
		this.theme = e.theme, this.oled = e.oled, nr(this.theme, this.oled, { persist: !1 }), this._unwatch = rr((e) => {
			this.theme = e.theme, this.oled = e.oled;
		}), globalThis.document?.documentElement?.addEventListener("faserf:theme-change", this._onExternalChange);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._unwatch?.(), globalThis.document?.documentElement?.removeEventListener("faserf:theme-change", this._onExternalChange);
	}
	updated() {
		this._syncThumb();
	}
	_syncThumb() {
		let e = this.renderRoot.querySelector(".group"), t = e?.querySelector("[role=\"radio\"][aria-checked=\"true\"]");
		if (!e || !t) return;
		let n = t.offsetWidth;
		n > 0 && (e.style.setProperty("--thumb-x", `${t.offsetLeft}px`), e.style.setProperty("--thumb-w", `${n}px`), e.dataset.thumbReady = "true");
	}
	_selectTheme(e) {
		li(() => {
			this.theme = e;
			let t = nr(e, this.oled, { persist: !0 });
			this.dispatchEvent(new CustomEvent("change", {
				bubbles: !0,
				composed: !0,
				detail: t
			}));
		});
	}
	_toggleOled() {
		li(() => {
			this.oled = !this.oled;
			let e = nr(this.theme, this.oled, { persist: !0 });
			this.dispatchEvent(new CustomEvent("change", {
				bubbles: !0,
				composed: !0,
				detail: e
			}));
		});
	}
	_onRadioKeyDown(e, t) {
		let n = [
			"auto",
			"light",
			"dark"
		], r = -1;
		if (e.key === "ArrowRight" || e.key === "ArrowDown") r = (t + 1) % n.length;
		else if (e.key === "ArrowLeft" || e.key === "ArrowUp") r = (t - 1 + n.length) % n.length;
		else if (e.key === "Home") r = 0;
		else if (e.key === "End") r = n.length - 1;
		else return;
		e.preventDefault();
		let i = n[r];
		this._selectTheme(i), this.renderRoot.querySelectorAll("[role=\"radio\"]")[r]?.focus();
	}
	render() {
		let e = [
			{
				id: "auto",
				label: "Auto"
			},
			{
				id: "light",
				label: "Light"
			},
			{
				id: "dark",
				label: "Dark"
			}
		], t = this.theme === "light";
		return w`
      <div class="group" role="radiogroup" aria-label="Color theme">
        <span class="thumb" aria-hidden="true"></span>
        ${e.map((e, t) => w`
            <button
              type="button"
              role="radio"
              data-faserf-theme-option=${e.id}
              aria-checked=${String(this.theme === e.id)}
              tabindex=${this.theme === e.id ? 0 : -1}
              @click=${() => this._selectTheme(e.id)}
              @keydown=${(e) => this._onRadioKeyDown(e, t)}
            >
              ${e.label}
            </button>
          `)}
      </div>
      ${this.hideOled ? null : w`
            <button
              type="button"
              class="oled"
              data-oled-toggle
              aria-pressed=${String(this.oled && !t)}
              ?disabled=${t}
              @click=${this._toggleOled}
            >
              OLED
            </button>
          `}
    `;
	}
};
sa = da, sa.styles = o`
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      flex-wrap: wrap;
    }
    .group {
      position: relative;
      display: inline-flex;
      align-items: center;
      padding: 3px;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.1));
      gap: 2px;
      isolation: isolate;
    }
    .thumb {
      position: absolute;
      top: 3px;
      bottom: 3px;
      left: 0;
      z-index: 0;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      pointer-events: none;
      opacity: 0;
      transform: translate3d(var(--thumb-x, 3px), 0, 0);
      width: var(--thumb-w, 0px);
      transition:
        transform var(--faserf-spring-tab-pill-dur, ${ua}) var(--faserf-spring-tab-pill, ${la}),
        width var(--faserf-spring-tab-pill-dur, ${ua}) var(--faserf-spring-tab-pill, ${la}),
        opacity var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease);
    }
    .group[data-thumb-ready="true"] .thumb {
      opacity: 1;
    }
    button {
      position: relative;
      z-index: 1;
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--faserf-text-muted, oklch(0.712 0.012 286));
      font: inherit;
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-sm, 0.75rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition:
        color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease),
        border-color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease),
        transform var(--faserf-duration-xs, 120ms) var(--faserf-ease-emphasized, ease-out);
    }
    button:hover:not(:disabled) {
      color: var(--faserf-text, oklch(0.985 0 0));
    }
    button:active:not(:disabled) {
      transform: scale(0.97);
    }
    button[aria-pressed="true"],
    button[aria-checked="true"] {
      color: var(--faserf-on-accent, oklch(0.99 0 0));
    }
    .group:not([data-thumb-ready="true"]) button[aria-checked="true"],
    .oled[aria-pressed="true"] {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent, oklch(0.58 0.17 265)));
      outline-offset: 2px;
    }
    .oled {
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.1));
    }
    .oled:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    @media (prefers-reduced-motion: reduce) {
      .thumb,
      button {
        transition: none;
      }
      button:active:not(:disabled) {
        transform: none;
      }
    }
  `, ca([A({ type: String })], da.prototype, "theme", void 0), ca([A({ type: Boolean })], da.prototype, "oled", void 0), ca([A({
	type: Boolean,
	attribute: "hide-oled"
})], da.prototype, "hideOled", void 0), customElements.get("faserf-theme-switch") || customElements.define("faserf-theme-switch", da);
// ../../repo-template/frontend-template/ui-core/dist/components/about-sheet.js
var fa, I = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, pa = class extends k {
	constructor() {
		super(...arguments), this.open = !1, this.heading = "About", this.version = "", this.license = "MIT", this.githubRepo = "", this.credits = [], this._lastFocus = null;
	}
	_getDeepActiveElement() {
		let e = globalThis.document?.activeElement ?? null;
		for (; e && "shadowRoot" in e && e.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
		return e;
	}
	updated(e) {
		if (!e.has("open")) return;
		let t = this._dialog;
		t && (this.open ? (this._lastFocus = this._getDeepActiveElement(), t.open || (typeof t.showModal == "function" ? t.showModal() : t.setAttribute("open", ""))) : t.open && (typeof t.close == "function" ? t.close() : t.removeAttribute("open"), this._lastFocus?.focus?.(), this._lastFocus = null));
	}
	_requestClose() {
		this.open && (this.open = !1, this.dispatchEvent(new CustomEvent("close", {
			bubbles: !0,
			composed: !0
		})));
	}
	_onBackdropClick(e) {
		e.target === this._dialog && this._requestClose();
	}
	render() {
		let e = this.githubRepo ? `https://github.com/${this.githubRepo}` : "", t = e ? `${e}/issues/new/choose` : "";
		return w`
      <dialog
        aria-labelledby="about-sheet-title"
        @cancel=${(e) => {
			e.preventDefault(), this._requestClose();
		}}
        @click=${this._onBackdropClick}
      >
        <div class="panel">
          <header>
            <div>
              <h2 id="about-sheet-title">${this.heading}</h2>
              <p class="meta">
                ${this.version ? `v${this.version} · ` : ""}${this.license}
              </p>
            </div>
            <button type="button" class="close" aria-label="Close dialog" @click=${this._requestClose}>
              ✕
            </button>
          </header>
          <div class="body">
            <div class="actions">
              ${e ? w`<a class="action" href=${e} target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>` : null}
              ${t ? w`<a class="action primary" href=${t} target="_blank" rel="noopener noreferrer">Report Issue ↗</a>` : null}
            </div>
            ${this.credits.length > 0 ? w`
                  <div class="credits">
                    ${this.credits.map((e) => w`<span class="chip">${e}</span>`)}
                  </div>
                ` : null}
            <slot></slot>
          </div>
        </div>
      </dialog>
    `;
	}
};
fa = pa, fa.styles = o`
    dialog {
      padding: 0;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      border-radius: var(--faserf-radius-xl, 24px);
      background: var(--faserf-surface, #141923);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-4, 0 24px 64px rgba(0, 0, 0, 0.45));
      width: min(34rem, calc(100vw - 2rem));
      max-height: min(86dvh, 42rem);
      overflow: hidden;
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
      transition:
        opacity var(--faserf-duration-base, 220ms) var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1)),
        transform var(--faserf-duration-base, 220ms) var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1)),
        overlay var(--faserf-duration-base, 220ms) allow-discrete,
        display var(--faserf-duration-base, 220ms) allow-discrete;
    }
    @starting-style {
      dialog[open] {
        opacity: 0;
        transform: translate3d(0, 14px, 0) scale(0.97);
      }
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
    dialog::backdrop {
      background: var(--faserf-overlay, rgba(0, 0, 0, 0.6));
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      opacity: 1;
      transition:
        opacity var(--faserf-duration-base, 220ms) ease,
        overlay var(--faserf-duration-base, 220ms) allow-discrete,
        display var(--faserf-duration-base, 220ms) allow-discrete;
    }
    @media (prefers-reduced-motion: reduce) {
      dialog,
      dialog::backdrop {
        transition: none;
        transform: none;
      }
      dialog::backdrop {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
      }
    }
    .panel {
      display: flex;
      flex-direction: column;
      max-height: min(86dvh, 42rem);
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-md, 1rem) var(--faserf-space-lg, 1.5rem);
      border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
    }
    h2 {
      margin: 0;
      font-size: var(--faserf-text-lg, 1.125rem);
      font-weight: 700;
    }
    .meta {
      margin: 2px 0 0;
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .close {
      appearance: none;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      color: var(--faserf-text, #f3f6fb);
      min-width: var(--faserf-tap-min, 44px);
      min-height: var(--faserf-tap-min, 44px);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    .close:focus-visible,
    .action:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .body {
      padding: var(--faserf-space-lg, 1.5rem);
      overflow-y: auto;
      overscroll-behavior: contain;
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-md, 1rem);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    .action {
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      color: var(--faserf-text, #f3f6fb);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
    }
    .action.primary {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      border-color: transparent;
    }
    .credits {
      display: flex;
      flex-wrap: wrap;
      gap: var(--faserf-space-2xs, 0.35rem);
    }
    .chip {
      padding: 4px 10px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      font-size: var(--faserf-text-xs, 0.78rem);
    }
  `, I([A({
	type: Boolean,
	reflect: !0
})], pa.prototype, "open", void 0), I([A({ type: String })], pa.prototype, "heading", void 0), I([A({ type: String })], pa.prototype, "version", void 0), I([A({ type: String })], pa.prototype, "license", void 0), I([A({
	type: String,
	attribute: "github-repo"
})], pa.prototype, "githubRepo", void 0), I([A({ type: Array })], pa.prototype, "credits", void 0), I([function(e, t) {
	return (t, n, r) => {
		let i = (t) => t.renderRoot?.querySelector(e) ?? null;
		return rn(t, n, { get() {
			return i(this);
		} });
	};
}("dialog")], pa.prototype, "_dialog", void 0), customElements.get("faserf-about-sheet") || customElements.define("faserf-about-sheet", pa);
// ../../repo-template/frontend-template/ui-core/dist/components/status-banner.js
var ma, ha = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ga = class extends k {
	constructor() {
		super(...arguments), this.mode = "hidden", this.message = "", this.autoListen = !0, this._updateCallback = null, this._onNeedRefresh = (e) => {
			let t = e.detail;
			this._updateCallback = typeof t?.updateSW == "function" ? t.updateSW : null, this.mode = "update", this.message = t?.message ?? "A new version is available.";
		}, this._onOfflineReady = (e) => {
			let t = e.detail;
			this.mode = "offline-ready", this.message = t?.message ?? "App is ready to work offline.";
		}, this._onOffline = () => {
			this.mode = "offline", this.message = "You are offline. Changes will sync when reconnected.";
		}, this._onOnline = () => {
			this.mode === "offline" && (this.mode = "hidden");
		};
	}
	connectedCallback() {
		super.connectedCallback(), this.autoListen && globalThis.window !== void 0 && (globalThis.window.addEventListener("faserf:sw-need-refresh", this._onNeedRefresh), globalThis.window.addEventListener("faserf:sw-offline-ready", this._onOfflineReady), globalThis.window.addEventListener("offline", this._onOffline), globalThis.window.addEventListener("online", this._onOnline), globalThis.navigator !== void 0 && globalThis.navigator.onLine === !1 && this.mode === "hidden" && this._onOffline());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), globalThis.window !== void 0 && (globalThis.window.removeEventListener("faserf:sw-need-refresh", this._onNeedRefresh), globalThis.window.removeEventListener("faserf:sw-offline-ready", this._onOfflineReady), globalThis.window.removeEventListener("offline", this._onOffline), globalThis.window.removeEventListener("online", this._onOnline));
	}
	_onReload() {
		this._updateCallback ? this._updateCallback() : globalThis.location?.reload(), this.dispatchEvent(new CustomEvent("reload", {
			bubbles: !0,
			composed: !0
		}));
	}
	_onDismiss() {
		this.mode = "hidden", this.dispatchEvent(new CustomEvent("dismiss", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		if (this.mode === "hidden") return null;
		let e = this.mode === "offline" ? "warn" : this.mode === "offline-ready" ? "ok" : "info", t = this.message || (this.mode === "offline" ? "You are currently offline." : this.mode === "update" ? "A new version is available." : "App is ready to work offline.");
		return w`
      <div class=${`banner ${e}`} role="status" aria-live="polite" data-faserf-status-banner=${this.mode}>
        <span>${t}</span>
        <div class="actions">
          ${this.mode === "update" ? w`<button type="button" class="primary" @click=${this._onReload}>Reload</button>` : null}
          <button type="button" aria-label="Dismiss status message" @click=${this._onDismiss}>Dismiss</button>
        </div>
      </div>
    `;
	}
};
ma = ga, ma.styles = o`
    :host {
      display: block;
    }
    .banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-sm, 0.75rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, #18202c);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.2));
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    .banner.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 45%, transparent);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.12));
    }
    .banner.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 45%, transparent);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.12));
    }
    .banner.info {
      border-color: color-mix(in oklch, var(--faserf-info, var(--faserf-accent)) 45%, transparent);
      background: var(--faserf-info-soft, var(--faserf-accent-soft));
    }
    .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    button {
      appearance: none;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface, transparent);
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-xs, 0.8rem);
      font-weight: 600;
      cursor: pointer;
    }
    button.primary {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      border-color: transparent;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, ha([A({ type: String })], ga.prototype, "mode", void 0), ha([A({ type: String })], ga.prototype, "message", void 0), ha([A({
	type: Boolean,
	attribute: "auto-listen"
})], ga.prototype, "autoListen", void 0), ha([j()], ga.prototype, "_updateCallback", void 0), customElements.get("faserf-status-banner") || customElements.define("faserf-status-banner", ga);
// ../../repo-template/frontend-template/ui-core/dist/components/toast.js
var _a, eo = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, to = class extends k {
	constructor() {
		super(...arguments), this.open = !1, this.message = "", this.tone = "info", this.actionLabel = "";
	}
	render() {
		return !this.open || !this.message ? null : w`
      <div class=${`toast ${this.tone}`} role="status" aria-live="polite" data-faserf-toast>
        <span>${this.message}</span>
        <div class="actions">
          ${this.actionLabel ? w`
                <button
                  type="button"
                  @click=${() => this.dispatchEvent(new CustomEvent("action", {
			bubbles: !0,
			composed: !0
		}))}
                >
                  ${this.actionLabel}
                </button>
              ` : null}
          <button
            type="button"
            aria-label="Dismiss notification"
            @click=${() => {
			this.open = !1, this.dispatchEvent(new CustomEvent("dismiss", {
				bubbles: !0,
				composed: !0
			}));
		}}
          >
            ✕
          </button>
        </div>
      </div>
    `;
	}
};
_a = to, _a.styles = o`
    :host {
      display: block;
    }
    .toast {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, #18202c);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-3, 0 18px 44px rgba(0, 0, 0, 0.35));
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    .toast.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 50%, transparent);
    }
    .toast.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 50%, transparent);
    }
    .toast.err {
      border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 50%, transparent);
    }
    .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-2xs, 0.25rem);
    }
    button {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--faserf-text, #f3f6fb);
      min-width: var(--faserf-tap-min, 44px);
      min-height: var(--faserf-tap-min, 44px);
      padding-inline: var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    button:hover {
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.14));
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, eo([A({
	type: Boolean,
	reflect: !0
})], to.prototype, "open", void 0), eo([A({ type: String })], to.prototype, "message", void 0), eo([A({ type: String })], to.prototype, "tone", void 0), eo([A({
	type: String,
	attribute: "action-label"
})], to.prototype, "actionLabel", void 0), customElements.get("faserf-toast") || customElements.define("faserf-toast", to);
// ../../repo-template/frontend-template/ui-core/dist/components/faserf-live-card.js
var no, L = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, R = class extends k {
	constructor() {
		super(...arguments), this.open = !0, this.variant = "card", this.tone = "info", this.heading = "", this.message = "", this.badge = "", this.occurrenceCount = 1, this.progress = null, this.eta = "", this.details = "", this.expanded = !1, this.checklist = [], this.silent = !1, this.actions = [], this.undoLabel = "", this.dismissible = !0;
	}
	emit(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		if (!this.open) return E;
		let e = this.progress !== null && Number.isFinite(this.progress) ? Math.min(100, Math.max(0, this.progress)) : null, t = this.silent ? "off" : this.tone === "err" ? "assertive" : "polite";
		return w`
      <section class=${`shell ${this.tone}`} role=${this.silent ? "region" : "status"} aria-live=${t} data-faserf-live-card>
        <div class="top">
          <div class="pills">
            ${this.badge ? w`<span class="pill" data-live-badge>${this.badge}</span>` : E}
            ${this.occurrenceCount > 1 ? w`<span class="pill count" data-occurrence-count>×${this.occurrenceCount}</span>` : E}
            ${this.silent ? w`<span class="pill silent" data-silent-indicator>Silent</span>` : E}
            ${this.heading ? w`<h3>${this.heading}</h3>` : E}
          </div>
          ${this.dismissible ? w`<button type="button" class="link" aria-label="Dismiss notification" data-dismiss-btn @click=${() => {
			this.open = !1, this.emit("dismiss");
		}}>✕</button>` : E}
        </div>
        ${this.message ? w`<p class="msg">${this.message}</p>` : E}
        ${e !== null || this.eta ? w`
              <div class="progress-wrap">
                <div class="progress-meta">
                  ${e === null ? E : w`<span class="eta">${Math.round(e)}%</span>`}
                  ${this.eta ? w`<span class="eta" data-live-eta>${this.eta}</span>` : E}
                </div>
                ${e === null ? E : w`<div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(e)}><div class="fill" style=${`width:${e}%`}></div></div>`}
              </div>
            ` : E}
        ${this.checklist.length > 0 ? w`
              <ul class="checklist" data-live-checklist>
                ${this.checklist.map((e) => w`
                  <li>
                    <label>
                      <input type="checkbox" .checked=${e.checked} @change=${(t) => this.emit("checklist-toggle", {
			id: e.id,
			checked: t.target.checked
		})} />
                      <span>${e.label}</span>
                    </label>
                  </li>
                `)}
              </ul>
            ` : E}
        ${this.details ? w`
              <div>
                <button type="button" class="link" aria-expanded=${String(this.expanded)} data-details-toggle @click=${() => {
			this.expanded = !this.expanded, this.emit("details-toggle", { expanded: this.expanded });
		}}>
                  ${this.expanded ? "Hide details" : "Show details"}
                </button>
                ${this.expanded ? w`<div class="details-box" data-details-panel>${this.details}</div>` : E}
              </div>
            ` : E}
        ${this.actions.length > 0 || this.undoLabel ? w`
              <div class="actions">
                ${this.undoLabel ? w`<button type="button" data-undo-btn @click=${() => this.emit("undo")}>${this.undoLabel}</button>` : E}
                ${this.actions.map((e) => w`
                  <button type="button" class=${e.tone ?? ""} data-action-id=${e.id} @click=${() => this.emit("live-action", { actionId: e.id })}>${e.label}</button>
                `)}
              </div>
            ` : E}
      </section>
    `;
	}
};
no = R, no.styles = o`
    :host {
      display: block;
      container-type: inline-size;
    }
    .shell {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-md, 1rem) var(--faserf-space-lg, 1.25rem);
      border-radius: var(--faserf-radius-lg, 18px);
      border: 1px solid var(--faserf-glass-border, var(--faserf-border, rgba(127, 127, 127, 0.22)));
      background: var(--faserf-glass-bg, var(--faserf-surface, #18202c));
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.24));
      font-family: var(--faserf-font-sans, system-ui, sans-serif);
    }
    :host([variant="toast"]) .shell {
      padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-xl, 24px);
    }
    .shell.ok { border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 50%, transparent); }
    .shell.warn { border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 50%, transparent); }
    .shell.err { border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 55%, transparent); }
    .top, .pills, .progress-meta, .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-2xs, 0.25rem);
      flex-wrap: wrap;
    }
    .top, .progress-meta { justify-content: space-between; }
    .pill {
      display: inline-flex;
      align-items: center;
      padding: 2px var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-full, 999px);
      font-size: var(--faserf-text-xs, 0.75rem);
      font-weight: 600;
      background: var(--faserf-accent-soft, rgba(99, 102, 241, 0.16));
      color: var(--faserf-accent-text, var(--faserf-text, #f3f6fb));
    }
    .pill.count {
      font-family: var(--faserf-font-mono, monospace);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.16));
      color: var(--faserf-warn, #f59e0b);
    }
    .pill.silent {
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.18));
      color: var(--faserf-text-muted, #94a3b8);
    }
    h3 { margin: 0; font-size: var(--faserf-text-base, 0.95rem); font-weight: 700; }
    .msg { margin: 0; font-size: var(--faserf-text-sm, 0.875rem); color: var(--faserf-text-muted, #cbd5e1); }
    .track {
      width: 100%;
      height: 6px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.22));
      overflow: hidden;
    }
    .fill {
      height: 100%;
      border-radius: inherit;
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      transition: width 180ms ease;
    }
    .eta { font-family: var(--faserf-font-mono, monospace); font-size: var(--faserf-text-xs, 0.75rem); color: var(--faserf-text-muted, #94a3b8); }
    .details-box {
      padding: var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-md, 12px);
      background: var(--faserf-surface-2, rgba(15, 23, 42, 0.5));
      font-size: var(--faserf-text-xs, 0.78rem);
      color: var(--faserf-text-muted, #94a3b8);
      white-space: pre-wrap;
    }
    .checklist { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
    .checklist label { display: flex; align-items: center; gap: var(--faserf-space-xs, 0.5rem); font-size: var(--faserf-text-sm, 0.85rem); cursor: pointer; }
    button {
      appearance: none;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      color: var(--faserf-text, #f3f6fb);
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      padding-inline: var(--faserf-space-sm, 0.75rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
    }
    button.primary { background: var(--faserf-accent, oklch(0.58 0.17 265)); color: var(--faserf-on-accent, #0b1220); border-color: transparent; }
    button.danger { background: var(--faserf-err-soft, rgba(239, 68, 68, 0.16)); color: var(--faserf-err, #ef4444); }
    button.link { border: none; background: transparent; min-height: 32px; padding-inline: var(--faserf-space-2xs, 0.25rem); color: var(--faserf-accent-text, #38bdf8); }
    button:focus-visible { outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent)); outline-offset: 2px; }
  `, L([A({
	type: Boolean,
	reflect: !0
})], R.prototype, "open", void 0), L([A({
	type: String,
	reflect: !0
})], R.prototype, "variant", void 0), L([A({
	type: String,
	reflect: !0
})], R.prototype, "tone", void 0), L([A({ type: String })], R.prototype, "heading", void 0), L([A({ type: String })], R.prototype, "message", void 0), L([A({ type: String })], R.prototype, "badge", void 0), L([A({
	type: Number,
	attribute: "occurrence-count"
})], R.prototype, "occurrenceCount", void 0), L([A({ type: Number })], R.prototype, "progress", void 0), L([A({ type: String })], R.prototype, "eta", void 0), L([A({ type: String })], R.prototype, "details", void 0), L([A({ type: Boolean })], R.prototype, "expanded", void 0), L([A({ attribute: !1 })], R.prototype, "checklist", void 0), L([A({
	type: Boolean,
	reflect: !0
})], R.prototype, "silent", void 0), L([A({ attribute: !1 })], R.prototype, "actions", void 0), L([A({
	type: String,
	attribute: "undo-label"
})], R.prototype, "undoLabel", void 0), L([A({ type: Boolean })], R.prototype, "dismissible", void 0), customElements.get("faserf-live-card") || customElements.define("faserf-live-card", R);
// ../../repo-template/frontend-template/ui-core/dist/components/card.js
var ro, io = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ao = class extends k {
	constructor() {
		super(...arguments), this.heading = "", this.subtitle = "", this.interactive = !1;
	}
	render() {
		return w`
      <article data-faserf-card>
        ${this.heading || this.subtitle ? w`
              <header>
                <div>
                  ${this.heading ? w`<h3>${this.heading}</h3>` : null}
                  ${this.subtitle ? w`<p class="sub">${this.subtitle}</p>` : null}
                </div>
                <slot name="actions"></slot>
              </header>
            ` : null}
        <div class="body"><slot></slot></div>
        <div class="footer"><slot name="footer"></slot></div>
      </article>
    `;
	}
};
ro = ao, ro.styles = o`
    :host {
      display: block;
      container-type: inline-size;
    }
    article {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-lg, 1.25rem);
      border-radius: var(--faserf-radius-lg, 18px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
      box-shadow: var(--faserf-shadow-1, 0 4px 16px rgba(0, 0, 0, 0.12));
      color: var(--faserf-text, #f3f6fb);
    }
    :host([interactive]) article:hover {
      border-color: var(--faserf-accent, oklch(0.58 0.17 265));
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.2));
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-lg, 1.05rem);
      font-weight: 700;
    }
    .sub {
      margin: 2px 0 0;
      font-size: var(--faserf-text-xs, 0.82rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .footer:empty {
      display: none;
    }
  `, io([A({ type: String })], ao.prototype, "heading", void 0), io([A({ type: String })], ao.prototype, "subtitle", void 0), io([A({
	type: Boolean,
	reflect: !0
})], ao.prototype, "interactive", void 0), customElements.get("faserf-card") || customElements.define("faserf-card", ao);
// ../../repo-template/frontend-template/ui-core/dist/components/stat.js
var oo, so = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, co = class extends k {
	constructor() {
		super(...arguments), this.label = "", this.value = "", this.delta = "", this.trend = "neutral", this.subtitle = "";
	}
	render() {
		return w`
      <div class="stat" data-faserf-stat>
        <div class="label">${this.label}</div>
        <div class="value">${fr(this.value)}</div>
        ${this.delta || this.subtitle ? w`
              <div class="meta">
                ${this.delta ? w`<span class=${`delta ${this.trend}`}>${this.delta}</span>` : null}
                ${this.subtitle ? w`<span>${this.subtitle}</span>` : null}
              </div>
            ` : null}
      </div>
    `;
	}
};
oo = co, oo.styles = o`
    :host {
      display: block;
    }
    .stat {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-2xs, 0.25rem);
      padding: var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
    }
    .label {
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--faserf-text-muted, #94a3b8);
    }
    .value {
      font-size: var(--faserf-text-3xl, clamp(1.5rem, 3vw, 2.1rem));
      font-weight: 800;
      letter-spacing: -0.025em;
      font-variant-numeric: tabular-nums;
      color: var(--faserf-text, #f3f6fb);
    }
    .meta {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .delta {
      font-weight: 700;
      padding: 2px 8px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.14));
    }
    .delta.ok {
      color: var(--faserf-ok, #22c55e);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.14));
    }
    .delta.warn {
      color: var(--faserf-warn, #f59e0b);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.14));
    }
    .delta.err {
      color: var(--faserf-err, #ef4444);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.14));
    }
  `, so([A({ type: String })], co.prototype, "label", void 0), so([A({ type: String })], co.prototype, "value", void 0), so([A({ type: String })], co.prototype, "delta", void 0), so([A({ type: String })], co.prototype, "trend", void 0), so([A({ type: String })], co.prototype, "subtitle", void 0), customElements.get("faserf-stat") || customElements.define("faserf-stat", co);
// ../../repo-template/frontend-template/ui-core/dist/components/data-table.js
var lo, uo = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, fo = class extends k {
	constructor() {
		super(...arguments), this.columns = [], this.rows = [], this.loading = !1, this.error = "", this.emptyTitle = "No records found", this.emptyDescription = "", this.caption = "";
	}
	render() {
		return this.loading ? w`<faserf-skeleton count="4" height="2.25rem"></faserf-skeleton>` : this.error ? w`
        <faserf-error-state
          heading="Failed to load data"
          .message=${pr(this.error)}
          @retry=${(e) => {
			e.stopPropagation(), this.dispatchEvent(new CustomEvent("retry", {
				bubbles: !0,
				composed: !0
			}));
		}}
        ></faserf-error-state>
      ` : this.rows.length ? w`
      <div class="table-wrap" data-faserf-data-table>
        <table role="table">
          ${this.caption ? w`<caption>${this.caption}</caption>` : null}
          <thead role="rowgroup">
            <tr role="row">
              ${this.columns.map((e) => w`<th scope="col" role="columnheader" class=${`align-${e.align ?? "left"}`}>${e.label}</th>`)}
            </tr>
          </thead>
          <tbody role="rowgroup">
            ${this.rows.map((e) => w`
                <tr role="row">
                  ${this.columns.map((t) => w`
                      <td role="cell" data-label=${t.label} class=${`align-${t.align ?? "left"}`}>
                        ${fr(e[t.key])}
                      </td>
                    `)}
                </tr>
              `)}
          </tbody>
        </table>
      </div>
    ` : w`
        <faserf-empty-state
          .heading=${this.emptyTitle}
          .description=${this.emptyDescription}
        ></faserf-empty-state>
      `;
	}
};
lo = fo, lo.styles = o`
    :host {
      display: block;
      container-type: inline-size;
    }
    .table-wrap {
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    th,
    td {
      padding: var(--faserf-space-sm, 0.75rem) var(--faserf-space-md, 1rem);
      border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.16));
      text-align: start;
      font-variant-numeric: tabular-nums;
    }
    .align-left {
      text-align: start;
    }
    .align-right {
      text-align: end;
    }
    .align-center {
      text-align: center;
    }
    th {
      font-size: var(--faserf-text-xs, 0.75rem);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--faserf-text-muted, #94a3b8);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.06));
    }
    tr:last-child td {
      border-bottom: none;
    }
    @container (max-width: 34rem) {
      table,
      thead,
      tbody,
      tr,
      td {
        display: block;
        width: 100%;
        box-sizing: border-box;
      }
      thead {
        display: none;
      }
      tr {
        border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
        padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-sm, 0.75rem);
      }
      td,
      td.align-left,
      td.align-right,
      td.align-center {
        display: flex;
        justify-content: space-between;
        gap: var(--faserf-space-sm, 0.75rem);
        border-bottom: none;
        padding: 4px 0;
        text-align: end;
      }
      td::before {
        content: attr(data-label);
        font-weight: 600;
        color: var(--faserf-text-muted, #94a3b8);
        text-align: start;
      }
    }
  `, uo([A({ type: Array })], fo.prototype, "columns", void 0), uo([A({ type: Array })], fo.prototype, "rows", void 0), uo([A({ type: Boolean })], fo.prototype, "loading", void 0), uo([A({ type: String })], fo.prototype, "error", void 0), uo([A({
	type: String,
	attribute: "empty-title"
})], fo.prototype, "emptyTitle", void 0), uo([A({
	type: String,
	attribute: "empty-description"
})], fo.prototype, "emptyDescription", void 0), uo([A({ type: String })], fo.prototype, "caption", void 0), customElements.get("faserf-data-table") || customElements.define("faserf-data-table", fo);
// ../../repo-template/frontend-template/ui-core/dist/components/charts.js
var po = [
	"var(--faserf-accent)",
	"var(--faserf-ok)",
	"var(--faserf-info)",
	"var(--faserf-warn)",
	"var(--faserf-err)",
	"var(--faserf-accent-300)"
];
function mo(e, t = {}) {
	let n = e.filter((e) => typeof e.value == "number" && Number.isFinite(e.value) && e.value > 0), r = n.reduce((e, t) => e + t.value, 0);
	if (r <= 0) return w`<faserf-empty-state heading=${t.emptyHeading ?? "No allocation data yet"}></faserf-empty-state>`;
	let i = t.size ?? 164, a = i / 2, o = i / 2, s = Math.max(24, i * .35), c = 2 * Math.PI * s, l = t.formatValue ?? ((e) => M(e)), u = t.selectedIndex ?? null, d = u !== null && u >= 0 && u < n.length ? n[u] : null, f = d ? d.label : t.centerLabel ?? "Total", p = d ? `${l(d.value)} (${(d.value / r * 100).toFixed(1)}%)` : t.centerValue ?? l(r), m = 0;
	return w`
    <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">
      ${T`
        <svg
          role="img"
          aria-label=${t.title ?? "Distribution chart"}
          width=${i}
          height=${i}
          viewBox="0 0 ${i} ${i}"
          style="flex-shrink:0;cursor:${t.onSelect ? "pointer" : "default"};"
          @click=${() => t.onSelect?.(null)}
        >
          <circle cx=${a} cy=${o} r=${s} fill="none" stroke="var(--faserf-surface-2)" stroke-width="18" />
          ${n.map((e, n) => {
		let i = e.value / r * c, l = m;
		m += i;
		let d = u === n, f = u !== null && !d, p = e.color ?? po[n % po.length];
		return T`
              <circle
                cx=${a}
                cy=${o}
                r=${s}
                fill="none"
                stroke=${p}
                stroke-width=${d ? 22 : 18}
                opacity=${f ? .42 : 1}
                stroke-dasharray="${i.toFixed(2)} ${(c - i).toFixed(2)}"
                stroke-dashoffset=${(-l).toFixed(2)}
                transform="rotate(-90 ${a} ${o})"
                style="transition:stroke-width 160ms ease, opacity 160ms ease;"
                @click=${(e) => {
			e.stopPropagation(), t.onSelect?.(d ? null : n);
		}}
              />
            `;
	})}
          <text x=${a} y=${o - 6} text-anchor="middle" fill="var(--faserf-text-muted)" font-size="11">${f.slice(0, 18)}</text>
          <text x=${a} y=${o + 14} text-anchor="middle" fill="var(--faserf-text)" font-size="13" font-weight="700" style="font-variant-numeric:tabular-nums;">${p}</text>
        </svg>
      `}
      <div style="display:flex;flex-direction:column;gap:6px;flex:1 1 180px;min-width:0;">
        ${n.map((e, n) => {
		let i = u === n, a = e.color ?? po[n % po.length], o = (e.value / r * 100).toFixed(1);
		return w`
            <button
              type="button"
              style="display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:var(--faserf-tap-min,44px);padding:6px 10px;border-radius:var(--faserf-radius-sm,10px);border:1px solid ${i ? "var(--faserf-accent)" : "var(--faserf-border)"};background:${i ? "var(--faserf-accent-soft)" : "var(--faserf-surface-2)"};color:var(--faserf-text);font:inherit;font-size:var(--faserf-text-sm,0.875rem);cursor:pointer;text-align:left;"
              @click=${() => t.onSelect?.(i ? null : n)}
            >
              <span style="display:inline-flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:999px;background:${a};flex-shrink:0;"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${e.label}</span>
              </span>
              <span class="faserf-num" style="white-space:nowrap;font-weight:600;">
                ${l(e.value)} <span style="color:var(--faserf-text-muted);font-weight:400;">(${o}%)</span>
              </span>
            </button>
          `;
	})}
      </div>
    </div>
  `;
}
function ho(e, t = {}) {
	if (!e.length) return w`<faserf-empty-state heading=${t.emptyHeading ?? "No breakdown data available"}></faserf-empty-state>`;
	let n = e.slice(0, t.maxItems ?? 12), r = Math.max(...n.map((e) => Math.max(0, e.pct ?? e.value)), 1);
	return w`
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${n.map((e) => {
		let n = Math.min(100, Math.max(0, (e.pct ?? e.value) / r * 100)), i = e.color ?? t.defaultColor ?? "var(--faserf-accent)", a = e.displayValue ?? M(e.value), o = e.pct === void 0 ? null : `${e.pct.toFixed(1)}%`;
		return w`
          <div
            role=${t.onSelect ? "button" : "presentation"}
            tabindex=${t.onSelect ? "0" : "-1"}
            style="display:flex;flex-direction:column;gap:4px;cursor:${t.onSelect ? "pointer" : "default"};"
            @click=${() => t.onSelect?.(e.label)}
            @keydown=${(n) => {
			t.onSelect && (n.key === "Enter" || n.key === " ") && (n.preventDefault(), t.onSelect(e.label));
		}}
          >
            <div style="display:flex;justify-content:space-between;gap:8px;font-size:var(--faserf-text-sm,0.875rem);">
              <span>${e.label}</span>
              <span class="faserf-num">
                <strong>${a}</strong>
                ${o ? w` <span style="color:var(--faserf-text-muted);">· ${o}</span>` : null}
              </span>
            </div>
            <div style="height:8px;border-radius:999px;background:var(--faserf-surface-2);overflow:hidden;">
              <div style="height:100%;width:${n.toFixed(1)}%;border-radius:999px;background:${i};transition:width 240ms var(--faserf-ease-emphasized);"></div>
            </div>
          </div>
        `;
	})}
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/panel-shell/styles.js
var go = o`
  ${o`
  :host {
    position: relative;
    isolation: isolate;
    overflow-x: clip;
    display: block;
    min-height: 100dvh;
    background: var(--ha-panel-background, var(--primary-background-color, var(--faserf-bg)));
    color: var(--primary-text-color, var(--faserf-text));
    font-family: var(--ha-font-family-body, var(--faserf-font-sans));
    -webkit-font-smoothing: antialiased;
    --accent: var(--primary-color, var(--faserf-accent));
    --accent-fg: var(--text-primary-color, var(--faserf-on-accent));
    --surface: var(--ha-card-background, var(--card-background-color, var(--faserf-surface)));
    --surface-2: var(--secondary-background-color, var(--faserf-surface-2));
    --border: var(--divider-color, var(--faserf-border));
    --muted: var(--secondary-text-color, var(--faserf-text-muted));
    --pos: var(--success-color, var(--faserf-ok));
    --neg: var(--error-color, var(--faserf-err));
    --warn: var(--warning-color, var(--faserf-warn));
    --card-radius: var(--ha-card-border-radius, var(--faserf-radius-md));
    --ha-rail-width: 224px;
  }

  :host::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background: var(--ha-ui-ambient-mesh, none);
  }

  :host([data-faserf-oled])::before,
  :host([data-faserf-eco])::before {
    background: none;
  }

  .ha-topbar,
  .ha-content {
    position: relative;
    z-index: 1;
  }

  * {
    box-sizing: border-box;
  }

  .ha-topbar {
    position: sticky;
    top: 0;
    z-index: 30;
    width: 100%;
    max-width: 100%;
    height: calc(56px + env(safe-area-inset-top, 0px));
    padding: env(safe-area-inset-top, 0px) max(10px, env(safe-area-inset-right, 0px)) 0 max(8px, env(safe-area-inset-left, 0px));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    background: var(--ha-panel-toolbar-background, var(--ha-ui-glass-elevated, var(--surface)));
    color: var(--app-header-text-color, var(--primary-text-color));
    border-bottom: 1px solid var(--ha-ui-glass-border, var(--border));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(185%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(185%));
    transition:
      height 260ms var(--ha-ui-spring, cubic-bezier(0.22, 1, 0.36, 1)),
      box-shadow 220ms ease,
      background 220ms ease;
  }

  :host([data-scroll-compact]) .ha-topbar {
    height: calc(46px + env(safe-area-inset-top, 0px));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-soft);
  }

  .ha-topbar-left,
  .ha-topbar-right {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
  }

  .ha-topbar-left {
    flex: 1 1 auto;
    overflow: hidden;
  }

  .ha-topbar-right {
    flex: 0 0 auto;
  }

  @media (max-width: 519px) {
    .ha-topbar {
      gap: 4px;
      padding-left: max(4px, env(safe-area-inset-left, 0px));
      padding-right: max(6px, env(safe-area-inset-right, 0px));
    }
    .ha-topbar-left,
    .ha-topbar-right {
      gap: 2px;
    }
    .ha-topbar .ha-icon-btn {
      min-width: 38px;
      min-height: 38px;
      width: 38px;
      height: 38px;
    }
    .ha-topbar-title {
      font-size: 0.96rem;
    }
  }

  .ha-mobile-more-wrap {
    display: inline-flex;
    position: relative;
  }

  .ha-desktop-action {
    display: none !important;
  }

  @media (min-width: 520px) {
    .ha-mobile-more-wrap {
      display: none !important;
    }
    .ha-desktop-action {
      display: inline-flex !important;
    }
  }

  .ha-overflow-menu {
    position: absolute;
    top: 48px;
    right: 0;
    z-index: 60;
    min-width: 196px;
    max-width: calc(100vw - 24px);
    background: var(--ha-ui-glass-elevated, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-radius: 14px;
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(24px) saturate(165%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(24px) saturate(165%));
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ha-overflow-item {
    border: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.84rem;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 10px;
    border-radius: 9px;
    text-align: left;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .ha-overflow-item:hover {
    background: var(--surface-2);
  }

  .ha-topbar-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    margin-left: 2px;
  }

  .ha-topbar-icon {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    background: color-mix(in oklch, var(--accent) 16%, transparent);
    color: var(--accent);
  }

  .ha-topbar-title {
    margin: 0;
    font-size: 1.04rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-icon-btn {
    position: relative;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--app-header-text-color, var(--primary-text-color));
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.15s ease, transform 0.14s ease;
  }

  .ha-icon-btn:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }

  .ha-icon-btn:hover:not(:disabled) {
    background: var(--surface-2);
  }

  .ha-icon-btn:active:not(:disabled) {
    transform: scale(0.94);
  }

  .ha-icon-btn.active {
    color: var(--accent);
    background: color-mix(in oklch, var(--accent) 14%, transparent);
  }

  .ha-icon-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .ha-badge-dot {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    border: 2px solid var(--app-header-background-color, var(--surface));
  }

  @keyframes ha-spin {
    to {
      transform: rotate(360deg);
    }
  }

  .ha-spin {
    animation: ha-spin 0.9s linear infinite;
  }

  .ha-dock {
    position: fixed;
    left: max(12px, env(safe-area-inset-left, 0px));
    right: max(12px, env(safe-area-inset-right, 0px));
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    z-index: 35;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    pointer-events: none;
    transform: translate3d(0, 0, 0) scale(1);
    opacity: 1;
    will-change: transform, opacity;
    transition:
      transform 320ms var(--ha-ui-spring, cubic-bezier(0.22, 1, 0.36, 1)),
      opacity 220ms ease;
  }

  :host([data-scroll-hidden]) .ha-dock {
    transform: translate3d(0, calc(100% + 28px), 0) scale(0.94);
    opacity: 0;
  }

  :host([data-scroll-hidden]) .ha-dock .ha-nav-strip,
  :host([data-scroll-hidden]) .ha-dock .ha-dock-action {
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .ha-topbar,
    .ha-dock,
    .ha-icon-btn,
    .ha-nav-strip button,
    .ha-dock-action,
    .ha-skeleton {
      transition: none !important;
      animation: none !important;
    }
  }

  .ha-nav-strip {
    pointer-events: auto;
    flex: 1 1 auto;
    min-width: 0;
    max-width: 480px;
    overflow: hidden;
    display: flex;
    align-items: stretch;
    justify-content: space-around;
    gap: 2px;
    padding: 4px;
    border-radius: 999px;
    background: var(--ha-ui-glass-elevated, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
  }

  .ha-dock-action {
    pointer-events: auto;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    background: var(--ha-ui-glass-elevated, var(--surface));
    color: var(--primary-text-color);
    font: inherit;
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    cursor: pointer;
    transition: transform var(--ha-ui-spring-fast, 200ms ease), color 160ms ease, border-color 160ms ease;
  }

  .ha-dock-action-label {
    display: none;
    font-size: 0.84rem;
    font-weight: 600;
  }
`}

  .ha-dock-action:hover {
    border-color: var(--accent);
  }

  .ha-dock-action:active {
    transform: scale(0.94);
  }

  .ha-dock-action.active {
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 45%, var(--ha-ui-glass-border));
    background: color-mix(in srgb, var(--accent) 16%, var(--ha-ui-glass-elevated));
  }

  .ha-nav-strip button {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    min-height: var(--faserf-tap-min, 44px);
    border: none;
    border-radius: 999px;
    padding: 7px 8px;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.69rem;
    font-weight: 600;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    cursor: pointer;
    transition: background 180ms ease, color 180ms ease, transform 140ms ease;
  }

  .ha-nav-strip button:focus-visible,
  .ha-dock-action:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }

  .ha-nav-strip button .ha-nav-label {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ha-nav-badge {
    font-size: 0.66rem;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent);
    display: none;
  }

  .ha-nav-strip button:hover {
    color: var(--primary-text-color);
    background: var(--surface-2);
  }

  .ha-nav-strip button.active {
    background: color-mix(in oklch, var(--accent) 14%, transparent);
    color: var(--accent);
  }

  .ha-content {
    max-width: 1280px;
    margin: 0 auto;
    padding: 14px max(12px, env(safe-area-inset-right, 0px)) calc(104px + env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }

  .ha-kpi-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }

  .ha-desktop-only {
    display: none;
  }

  .ha-mobile-only {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .ha-mobile-row {
    background: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  @keyframes ha-shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  .ha-skeleton {
    border-radius: 10px;
    background: linear-gradient(
      90deg,
      var(--surface-2) 25%,
      color-mix(in srgb, var(--muted) 18%, transparent) 50%,
      var(--surface-2) 75%
    );
    background-size: 200% 100%;
    animation: ha-shimmer 1.3s ease-in-out infinite;
  }

  .ha-toast {
    position: fixed;
    left: max(12px, env(safe-area-inset-left, 0px));
    right: max(12px, env(safe-area-inset-right, 0px));
    bottom: calc(76px + env(safe-area-inset-bottom, 0px));
    z-index: 45;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 12px;
    background: var(--ha-ui-glass-elevated, var(--surface));
    color: var(--primary-text-color);
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-left: 4px solid var(--accent);
    backdrop-filter: var(--ha-ui-glass-blur, blur(20px));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(20px));
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    font-size: 0.85rem;
  }

  .ha-toast.ok {
    border-left-color: var(--pos);
  }

  .ha-toast.err {
    border-left-color: var(--neg);
  }

  @media (min-width: 641px) {
    .ha-kpi-grid {
      grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
      gap: 12px;
    }
    .ha-desktop-only {
      display: block;
    }
    .ha-mobile-only {
      display: none;
    }
    .ha-dock {
      top: calc(56px + env(safe-area-inset-top, 0px) + 10px);
      bottom: auto;
    }
    .ha-content {
      padding-top: 76px;
      padding-bottom: calc(28px + env(safe-area-inset-bottom, 0px));
    }
    .ha-toast {
      left: auto;
      right: max(20px, env(safe-area-inset-right, 0px));
      bottom: calc(20px + env(safe-area-inset-bottom, 0px));
      max-width: 420px;
    }
  }

  @media (min-width: 960px) {
    .ha-topbar {
      padding-left: calc(var(--ha-rail-width) + 16px);
      padding-right: 18px;
    }
    .ha-dock {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: var(--ha-rail-width);
      flex-direction: column;
      justify-content: flex-start;
      align-items: stretch;
      padding: calc(14px + env(safe-area-inset-top, 0px)) 10px calc(16px + env(safe-area-inset-bottom, 0px));
      background: var(--ha-ui-glass-elevated, var(--surface));
      border-right: 1px solid var(--ha-ui-glass-border, var(--border));
      backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
      -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
      pointer-events: auto;
      gap: 12px;
      transform: none !important;
      opacity: 1 !important;
    }
    .ha-nav-strip {
      position: sticky;
      top: 14px;
      max-width: none;
      flex-direction: column;
      justify-content: flex-start;
      gap: 4px;
      padding: 0;
      border-radius: 0;
      background: transparent;
      border: none;
      box-shadow: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    .ha-nav-strip button {
      flex: 0 0 auto;
      flex-direction: row;
      justify-content: flex-start;
      gap: 10px;
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 0.84rem;
    }
    .ha-nav-badge {
      display: inline-block;
      margin-left: auto;
    }
    .ha-dock-action {
      width: 100%;
      height: auto;
      border-radius: 12px;
      padding: 10px 12px;
      justify-content: flex-start;
      box-shadow: none;
      background: var(--surface-2);
    }
    .ha-dock-action-label {
      display: inline;
    }
    .ha-content {
      max-width: none;
      margin-left: var(--ha-rail-width);
      padding: 20px 24px 36px;
    }
  }
`;
function _o(e, t = !1) {
	let n = e || "/";
	try {
		let e = window.parent && window.parent !== window ? window.parent : window;
		if (e.history?.pushState) {
			t ? e.history.replaceState(e.history.state, "", n) : e.history.pushState(null, "", n), e.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: t } }));
			return;
		}
	} catch {}
	try {
		window.parent?.location?.assign(n);
	} catch {
		window.location.assign(n);
	}
}
function es() {
	try {
		if (window.parent && window.parent !== window) {
			if (window.parent.history.length > 1) {
				window.parent.history.back();
				return;
			}
			window.parent.location.assign("/");
			return;
		}
	} catch {}
	window.history.length > 1 ? window.history.back() : window.location.assign("/");
}
function ts(e, t) {
	let n = tr(e), r = typeof t == "boolean" ? t : e.hass?.themes?.darkMode, i = n.theme === "auto" && typeof r == "boolean" ? r ? "dark" : "light" : n.theme;
	return nr(i, i === "dark" && n.oled, {
		root: e,
		persist: !1
	}), i;
}
function ns(e) {
	e.host.hasAttribute("data-faserf-theme") || ts(e.host);
	let t = e.standalone ? !1 : e.showSidebarToggle ?? !0, n = e.standalone ? !1 : e.showBack ?? !0;
	return w`
    <header class="ha-topbar">
      <div class="ha-topbar-left">
        ${t ? w`
              <button
                class="ha-icon-btn"
                title="Toggle Home Assistant sidebar"
                aria-label="Toggle Home Assistant sidebar"
                @click=${() => function(e) {
		e.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0
		}));
		try {
			((window.parent?.document)?.querySelector("home-assistant"))?.dispatchEvent(new CustomEvent("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		} catch {}
	}(e.host)}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
                </svg>
              </button>
            ` : E}
        ${n ? w`
              <button
                class="ha-icon-btn"
                title="Back to Home Assistant"
                aria-label="Back to Home Assistant"
                @click=${() => e.onBack ? e.onBack() : es()}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                </svg>
              </button>
            ` : E}
        <div class="ha-topbar-title-wrap">
          <div class="ha-topbar-icon" aria-hidden="true">${e.icon}</div>
          <h1 class="ha-topbar-title">${e.title}</h1>
        </div>
      </div>
      <div class="ha-topbar-right">${e.actions ?? E}</div>
    </header>
  `;
}
function rs(e, t, n, r = "Panel sections", i) {
	let a = w`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/>
    </svg>
  `;
	return w`
    <div class="ha-dock">
      <nav class="ha-nav-strip" aria-label=${r}>
        ${e.map((e) => w`
            <button
              class=${t === e.id ? "active" : ""}
              aria-current=${t === e.id ? "page" : "false"}
              @click=${() => n(e.id)}
            >
              ${e.icon ?? E}
              <span class="ha-nav-label">${e.shortLabel ?? e.label}</span>
              ${e.badge === void 0 ? E : w`<span class="ha-nav-badge">${e.badge}</span>`}
            </button>
          `)}
      </nav>
      ${i ? w`
            <button
              class="ha-dock-action ${i.active ? "active" : ""}"
              title=${i.label ?? "Settings & About"}
              aria-label=${i.label ?? "Settings & About"}
              @click=${i.onClick}
            >
              ${i.icon ?? a}
              <span class="ha-dock-action-label">${i.label ?? "System"}</span>
            </button>
          ` : E}
    </div>
  `;
}
function is(e, t = typeof window < "u" ? window.location.search : "", n = typeof window < "u" ? window.location.pathname : "", r = typeof window < "u" ? window.location.hash : "") {
	let i = new URLSearchParams(t), a = function(e) {
		let t = (e || "").replace(/^#/, "").trim();
		return t ? t.includes("=") ? new URLSearchParams(t) : new URLSearchParams(`tab=${encodeURIComponent(t)}`) : new URLSearchParams();
	}(r), o = i.get("config_entry") || a.get("config_entry") || void 0, s = i.get("step") || a.get("step") || void 0, c = (i.get("tab") || i.get("view") || a.get("tab") || a.get("view") || "").toLowerCase(), l = (i.get("sub") || a.get("sub") || "").toLowerCase(), u = i.get("section") || a.get("section") || void 0, d = (n || "").replace(/\/+$/, "").toLowerCase();
	if (o || c === "settings" || c === "config" || d.endsWith("/settings") || d.endsWith("/config")) return {
		tab: "system",
		sysTab: "config",
		entryId: o,
		...s ? { stepId: s } : {}
	};
	if (c === "about" || d.endsWith("/about")) return {
		tab: "system",
		sysTab: "about",
		aboutSubTab: l === "readme" || l === "issues" || l === "overview" ? l : void 0,
		readmeSectionId: u
	};
	if (c === "custom" && e?.customSubpage?.enabled !== !1) return {
		tab: "custom",
		sysTab: "config"
	};
	if (c === "overview" && e?.overviewMode !== "disabled") return {
		tab: "overview",
		sysTab: "config"
	};
	let f = e?.startTab;
	return f === "settings" ? {
		tab: "system",
		sysTab: "config"
	} : f === "about" ? {
		tab: "system",
		sysTab: "about"
	} : f === "custom" && e?.customSubpage?.enabled !== !1 || e?.overviewMode === "disabled" && e?.customSubpage?.enabled !== !1 ? {
		tab: "custom",
		sysTab: "config"
	} : {
		tab: "overview",
		sysTab: "config"
	};
}
function as(e, t) {
	let n = `/config/integrations/integration/${encodeURIComponent(e)}`;
	return t ? `${n}#config_entry=${encodeURIComponent(t)}` : n;
}
function os(e) {
	if (typeof window < "u" && window.history?.replaceState) try {
		let t = new URL(window.location.href), n = t.searchParams;
		n.delete("config_entry"), n.delete("step"), n.delete("sub"), n.delete("section"), e.tab === "system" ? e.sysTab === "about" ? (n.set("tab", "about"), e.aboutSubTab && e.aboutSubTab !== "overview" && (n.set("sub", e.aboutSubTab), e.aboutSubTab === "readme" && e.readmeSectionId && n.set("section", e.readmeSectionId))) : (n.set("tab", "settings"), e.entryId && n.set("config_entry", e.entryId), e.stepId && n.set("step", e.stepId)) : e.tab && e.tab !== "overview" ? n.set("tab", e.tab) : n.delete("tab");
		let r = n.toString(), i = `${t.pathname}${r ? `?${r}` : ""}${t.hash}`;
		i !== `${window.location.pathname}${window.location.search}${window.location.hash}` && window.history.replaceState(window.history.state, "", i);
	} catch {}
}
o`
  .rf-card {
    background: var(--faserf-surface, var(--ha-card-background));
    border: 1px solid var(--faserf-border, var(--divider-color));
    border-radius: var(--faserf-radius-lg, 16px);
    padding: 0.875rem 1rem;
    color: var(--faserf-text, var(--primary-text-color));
  }
  .rf-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .rf-title-group {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
  }
  .rf-dot {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    flex: 0 0 auto;
    background: var(--faserf-text-subtle);
  }
  .rf-dot.is-online {
    background: var(--faserf-ok);
  }
  .rf-dot.is-offline {
    background: var(--faserf-err);
  }
  .rf-title {
    font-weight: 600;
    font-size: 0.95rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .rf-sub {
    font-size: 0.8rem;
    color: var(--faserf-text-muted, var(--secondary-text-color));
  }
  .rf-actions {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }
  .rf-btn {
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 0.75rem;
    border-radius: var(--faserf-radius-md, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: inherit;
    font: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
  }
  .rf-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 0.5rem;
    margin-top: 0.75rem;
  }
  .rf-metric {
    background: var(--faserf-surface-2);
    border-radius: var(--faserf-radius-sm, 8px);
    padding: 0.5rem 0.65rem;
  }
  .rf-metric-label {
    font-size: 0.75rem;
    color: var(--faserf-text-muted);
  }
  .rf-metric-val {
    font-size: 0.95rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;
// ../../repo-template/frontend-template/node_modules/lit-html/directive.js
var ss = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, cs = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), ls = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, us = class extends ls {
	constructor(e) {
		if (super(e), this.it = E, e.type !== ss.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === E || e == null) return this._t = void 0, this.it = e;
		if (e === it) return e;
		if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (e === this.it) return this._t;
		this.it = e;
		let t = [e];
		return t.raw = t, this._t = {
			_$litType$: this.constructor.resultType,
			strings: t,
			values: []
		};
	}
};
us.directiveName = "unsafeHTML", us.resultType = 1;
var ds = cs(us), fs = o`
  .ha-subtabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ha-subtab {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text-muted, var(--muted));
    border-radius: 999px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 8px 14px;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 180ms var(--ha-ui-spring);
  }
  .ha-subtab:focus-visible,
  .ha-link-tile:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-subtab.active {
    background: var(--faserf-accent, var(--accent));
    color: var(--faserf-on-accent, var(--accent-fg));
    border-color: transparent;
  }
  .ha-link-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }
  .ha-link-tile {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 13px 15px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--ha-ui-glass-bg, var(--faserf-surface, var(--surface)));
    border: 1px solid var(--ha-ui-glass-border, var(--faserf-border, var(--border)));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: transform var(--ha-ui-spring-fast), border-color 180ms ease;
  }
  button.ha-link-tile {
    width: 100%;
  }
  .ha-link-tile:hover {
    border-color: var(--accent);
    transform: translate3d(0, -1px, 0);
  }
  .ha-link-tile-sub {
    font-size: 0.74rem;
    color: var(--muted);
  }
  .ha-about-owner {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .ha-about-owner:hover {
    text-decoration: underline;
  }
  .ha-md h4 {
    margin: 14px 0 6px;
    font-size: 0.94rem;
    color: var(--primary-text-color);
  }
  .ha-md p,
  .ha-md li {
    font-size: 0.85rem;
    line-height: 1.55;
    color: var(--primary-text-color);
  }
  .ha-md code {
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--surface-2);
    font-size: 0.8em;
  }
  .ha-md pre {
    overflow-x: auto;
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    font-size: 0.78rem;
  }
  .ha-md a {
    color: var(--accent);
  }
  .ha-issue-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    padding: 11px 0;
    border-bottom: 1px solid var(--ha-ui-glass-border);
    text-decoration: none;
    color: inherit;
  }
  .ha-issue-row:last-child {
    border-bottom: none;
  }
  .ha-issue-row:hover strong {
    color: var(--accent);
  }
  .ha-about-footer {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--ha-ui-glass-border);
    font-size: 0.75rem;
    color: var(--muted);
    text-align: center;
  }
  .ha-about-footer a {
    color: var(--accent);
    margin: 0 8px;
    text-decoration: none;
    font-weight: 500;
  }
  .ha-about-footer a:hover {
    text-decoration: underline;
  }
  @media (prefers-reduced-motion: reduce) {
    .ha-subtab,
    .ha-link-tile {
      transition: none !important;
    }
  }
`, ps = o`
  .ha-glass-card,
  .ha-ui-card {
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-glass-border);
    border-radius: var(--card-radius, 14px);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-card-box-shadow, 0 4px 18px rgba(0, 0, 0, 0.08));
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 16px;
    margin-bottom: 12px;
    contain: layout style;
    transition:
      transform var(--ha-ui-spring-fast),
      border-color 160ms ease,
      box-shadow 180ms ease;
  }

  .ha-glass-card.interactive:hover,
  .ha-ui-card.interactive:hover {
    border-color: color-mix(in srgb, var(--accent) 44%, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float);
    transform: translate3d(0, -2px, 0);
  }

  .ha-glass-card.interactive:active,
  .ha-ui-card.interactive:active {
    transform: translate3d(0, 0, 0) scale(0.985);
  }

  .ha-hero-card {
    position: relative;
    overflow: hidden;
    background:
      radial-gradient(
        120% 90% at 10% 0%,
        color-mix(in srgb, var(--accent) 16%, transparent) 0%,
        transparent 60%
      ),
      var(--ha-ui-glass-elevated);
    border: 1px solid color-mix(in srgb, var(--accent) 24%, var(--ha-ui-glass-border));
    border-radius: calc(var(--card-radius, 14px) + 2px);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-soft);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 18px 20px;
    margin-bottom: 14px;
  }

  .ha-hero-eyebrow {
    font-size: 0.74rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
  }

  .ha-hero-value {
    font-size: clamp(1.7rem, 3.6vw, 2.35rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    margin: 4px 0 6px;
    line-height: 1.1;
  }

  .ha-hero-sub {
    font-size: 0.84rem;
    color: var(--muted);
  }

  .ha-ui-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 999px;
    background: var(--surface-2);
    color: var(--primary-text-color);
    border: 1px solid transparent;
    white-space: nowrap;
  }

  .ha-ui-pill.pos {
    background: rgba(16, 185, 129, 0.14);
    border-color: rgba(16, 185, 129, 0.25);
    color: var(--pos);
  }

  .ha-ui-pill.neg {
    background: rgba(239, 68, 68, 0.14);
    border-color: rgba(239, 68, 68, 0.25);
    color: var(--neg);
  }

  .ha-ui-pill.warn {
    background: rgba(245, 158, 11, 0.14);
    border-color: rgba(245, 158, 11, 0.25);
    color: var(--warn);
  }

  .ha-ui-pill.accent {
    background: color-mix(in srgb, var(--accent) 16%, transparent);
    border-color: color-mix(in srgb, var(--accent) 30%, transparent);
    color: color-mix(in srgb, var(--accent) 82%, var(--primary-text-color));
  }

  .ha-ui-btn {
    border: 1px solid var(--ha-ui-glass-border);
    border-radius: 10px;
    padding: 8px 14px;
    cursor: pointer;
    font: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    background: var(--surface);
    color: var(--primary-text-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition:
      transform 120ms var(--ha-ui-spring),
      border-color 160ms ease,
      background-color 160ms ease;
  }

  .ha-ui-btn:hover:not(:disabled) {
    border-color: var(--accent);
  }

  .ha-ui-btn:active:not(:disabled) {
    transform: scale(0.97);
  }

  .ha-ui-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .ha-ui-btn.primary {
    background: var(--accent);
    color: var(--accent-fg, #ffffff);
    border-color: transparent;
  }

  .ha-ui-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgba(0, 0, 0, 0.56);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  .ha-ui-modal {
    width: min(560px, 100%);
    max-height: 86vh;
    overflow-y: auto;
    border-radius: 16px;
    background: var(--ha-ui-glass-elevated);
    border: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 18px 20px;
    animation: ha-modal-in 240ms var(--ha-ui-spring) both;
  }

  .ha-ui-empty {
    text-align: center;
    padding: 28px 16px;
    color: var(--muted);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .ha-ui-empty-title {
    font-size: 0.96rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .ha-ui-skeleton {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
    background: var(--surface-2);
    contain: strict;
  }

  .ha-ui-skeleton::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      transparent 0%,
      color-mix(in srgb, var(--muted) 16%, transparent) 50%,
      transparent 100%
    );
    animation: ha-shimmer-gpu 1.35s var(--ha-ui-spring) infinite;
    will-change: transform;
  }

  @keyframes ha-shimmer-gpu {
    from {
      transform: translate3d(-100%, 0, 0);
    }
    to {
      transform: translate3d(100%, 0, 0);
    }
  }

  /* Shared layout, typography, and compact control utilities */
  .ha-stack { display: flex; flex-direction: column; gap: 12px; }
  .ha-stack-sm { display: flex; flex-direction: column; gap: 8px; }
  .ha-stack-xs { display: flex; flex-direction: column; gap: 4px; }
  .ha-row { display: flex; align-items: center; gap: 8px; }
  .ha-row-wrap { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .ha-row-between { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
  .ha-row-around { display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap; gap: 16px; }
  .ha-flex-1 { flex: 1; min-width: 0; }
  .ha-divider-top { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--ha-ui-glass-border); }
  .ha-heading-sm { margin: 0; font-size: 0.96rem; font-weight: 600; }
  .ha-muted { color: var(--muted); font-size: 0.85rem; }
  .ha-caption { color: var(--muted); font-size: 0.76rem; }
  .ha-mono { font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace); }
  .ha-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .ha-text-pos { color: var(--pos); }
  .ha-text-warn { color: var(--warn); }
  .ha-text-neg { color: var(--neg); }
  .ha-text-accent { color: var(--accent); }
  .ha-check-label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 0.82rem; }
  .ha-card-danger { border-color: color-mix(in srgb, var(--neg) 45%, transparent); }
  .ha-ui-btn.sm { min-height: 28px; padding: 3px 9px; font-size: 0.74rem; border-radius: 8px; }
  .ha-ui-btn.danger { color: var(--neg); }
  .ha-ui-input-code {
    width: 100%; box-sizing: border-box; font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace);
    font-size: 0.78rem; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2); color: inherit;
  }
  a.ha-ui-btn { text-decoration: none; }
  .ha-card-warn { border-color: color-mix(in srgb, var(--warn) 45%, transparent); }
  .ha-kpi-value { font-size: 1.35rem; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }
  .ha-kpi-value.lg { font-size: 1.45rem; }
  .ha-kpi-value.sm { font-size: 1.15rem; }
  .ha-kpi-label { font-size: 0.74rem; color: var(--muted); }
  .ha-code-block {
    margin: 0; padding: 10px; border-radius: 10px;
    background: var(--surface-2); overflow: auto; font-size: 0.76rem;
    font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace);
  }
  .ha-input {
    border: 1px solid var(--ha-ui-glass-border); border-radius: 10px;
    background: var(--surface-2); color: inherit; padding: 6px 10px;
    font-size: 0.82rem; font-weight: 400; text-align: left; box-sizing: border-box;
  }
  .ha-input.full { width: 100%; }
  .ha-btn-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
  .ha-btn-row.end { justify-content: flex-end; }
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/primitives.js
function ms(e, t = "neutral") {
	return w`<span class="ha-ui-pill ${t === "neutral" ? "" : t}">${e}</span>`;
}
function hs(e) {
	return w`
    <section class="ha-hero-card gpu-layer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
        <div>
          <div class="ha-hero-eyebrow">${e.eyebrow}</div>
          <div class="ha-hero-value">${e.value}</div>
          ${e.subtitle ? w`<div class="ha-hero-sub">${e.subtitle}</div>` : E}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${e.badge ?? E}
          ${e.actions ?? E}
        </div>
      </div>
    </section>
  `;
}
function gs(e = 4, t = 88) {
	return w`
    <div class="ha-kpi-grid" aria-busy="true" aria-label="Loading">
      ${Array.from({ length: e }).map(() => w`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function _s(e = 4, t = 44) {
	return w`
    <div style="display:flex;flex-direction:column;gap:8px" aria-busy="true">
      ${Array.from({ length: e }).map(() => w`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function ec(e) {
	return w`
    <div class="ha-ui-empty">
      <div class="ha-ui-empty-title">${e.title}</div>
      ${e.subtitle ? w`<div style="font-size:0.84rem;max-width:380px">${e.subtitle}</div>` : E}
      ${e.actionLabel && e.onAction ? w`<button class="ha-ui-btn primary" @click=${e.onAction}>${e.actionLabel}</button>` : E}
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/about-view.js
var tc = 3e5, nc = /* @__PURE__ */ new Map();
async function rc(e, t = !1, n) {
	if (!e) return [];
	let r = nc.get(e);
	if (!t && r && Date.now() - r.at < tc) return r.items;
	let i = `/repos/${e}/issues?state=open&per_page=8`;
	if (n && typeof n.callWS == "function") try {
		let t = await n.callWS({
			type: "ha_sentinel/github_proxy",
			path: i
		});
		if (t?.status === 200 && Array.isArray(t.data)) {
			let n = t.data.filter((e) => !e.pull_request);
			return nc.set(e, {
				at: Date.now(),
				items: n
			}), n;
		}
	} catch {}
	let a = typeof AbortController < "u" ? new AbortController() : void 0, o = a ? setTimeout(() => a.abort(), 5e3) : void 0;
	try {
		let t = await fetch(`https://api.github.com${i}`, {
			headers: { Accept: "application/vnd.github+json" },
			signal: a?.signal
		});
		if (!t.ok) throw Error(`GitHub API ${t.status}`);
		let n = (await t.json()).filter((e) => !e.pull_request);
		return nc.set(e, {
			at: Date.now(),
			items: n
		}), n;
	} catch (e) {
		if (r) return r.items;
		throw e;
	} finally {
		o !== void 0 && clearTimeout(o);
	}
}
function ic(e, t, n, r, i) {
	let a = i?.locale === "de", o = e.issueTracker ? `${e.issueTracker.replace(/\/$/, "")}/new/choose` : "", s = e.githubRepo ? `https://github.com/${e.githubRepo}/releases` : "", c = as(e.domain), l = (e) => {
		i?.onNavigateHa ? i.onNavigateHa(e) : _o(e);
	}, u = `${e.domain} v${e.version}`;
	return w`
    <div class="ha-tab-enter">
      ${hs({
		eyebrow: e.domain,
		value: e.name,
		subtitle: `${a ? "Lizenz" : "License"}: ${e.license}${e.codeowners.length ? ` • ${a ? "Betreuer" : "Maintainers"}: ${e.codeowners.join(", ")}` : ""}`,
		badge: ms(`v${e.version}`, "accent"),
		actions: w`
          ${i?.onOpenSettings ? w`
                <button type="button" class="ha-ui-btn" @click=${i.onOpenSettings}>
                  ${a ? "Einstellungen" : "Settings"}
                </button>
              ` : E}
          ${o ? w`
                <a class="ha-ui-btn primary" href=${o} target="_blank" rel="noopener noreferrer">
                  ${a ? "Problem melden" : "Report Issue"}
                </a>
              ` : E}
        `
	})}

      <div class="ha-subtabs" role="tablist" aria-label=${a ? "Über-Bereiche" : "About sections"}>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "overview" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "overview" ? "active" : ""}"
          @click=${() => n({ subTab: "overview" })}
        >
          ${a ? "Übersicht & Credits" : "Overview & Credits"}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "readme" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "readme" ? "active" : ""}"
          @click=${() => n({ subTab: "readme" })}
        >
          README (${e.readmeSections.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "issues" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "issues" ? "active" : ""}"
          @click=${() => n({ subTab: "issues" })}
        >
          ${a ? "Offene Issues" : "Open Issues"} ${t.issues ? `(${t.issues.length})` : ""}
        </button>
      </div>

      ${t.subTab === "overview" ? w`
            <div class="ha-link-grid">
              ${e.documentation ? w`
                    <a class="ha-link-tile" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Repository</span>
                      <strong>GitHub &amp; Docs ↗</strong>
                      <span class="ha-link-tile-sub">${e.githubRepo || (a ? "Dokumentation öffnen" : "Open documentation")}</span>
                    </a>
                  ` : E}
              ${s ? w`
                    <a class="ha-link-tile" href=${s} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">${a ? "Änderungen" : "Changelog"}</span>
                      <strong>${a ? "Releases & Hinweise ↗" : "Releases & Notes ↗"}</strong>
                      <span class="ha-link-tile-sub">v${e.version}</span>
                    </a>
                  ` : E}
              ${e.issueTracker ? w`
                    <a class="ha-link-tile" href=${e.issueTracker} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Support</span>
                      <strong>Issue Tracker ↗</strong>
                      <span class="ha-link-tile-sub">${a ? "Bugs & Ideen melden" : "Report bugs & features"}</span>
                    </a>
                  ` : E}
              ${i?.standalone ? E : w`
                    <a
                      class="ha-link-tile"
                      href=${c}
                      target="_top"
                      @click=${(e) => {
		i?.onNavigateHa && (e.preventDefault(), l(c));
	}}
                    >
                      <span class="ha-hero-eyebrow">Home Assistant</span>
                      <strong>${a ? "Geräte & Dienste ↗" : "Devices & Services ↗"}</strong>
                      <span class="ha-link-tile-sub">${e.domain}</span>
                    </a>
                  `}
              ${i?.onCopyText ? w`
                    <button
                      type="button"
                      class="ha-link-tile"
                      @click=${() => i.onCopyText?.(u)}
                    >
                      <span class="ha-hero-eyebrow">${a ? "Diagnose-Info" : "Diagnostic Info"}</span>
                      <strong>${u}</strong>
                      <span class="ha-link-tile-sub">${a ? "Zum Kopieren tippen" : "Tap to copy for bug reports"}</span>
                    </button>
                  ` : w`
                    <div class="ha-link-tile" style="cursor:default">
                      <span class="ha-hero-eyebrow">${a ? "Lizenz" : "License"}</span>
                      <strong>${e.license}</strong>
                      <span class="ha-link-tile-sub">${u}</span>
                    </div>
                  `}
            </div>

            <div class="ha-glass-card">
              <div class="ha-hero-eyebrow">${a ? "Credits & Danksagung" : "Credits & Attribution"}</div>
              <p style="margin:8px 0 0;font-size:0.86rem;line-height:1.55">
                ${a ? "Basierend auf dem " : "Powered by the "}
                <a href="https://github.com/FaserF/repo-template" target="_blank" rel="noopener noreferrer" class="ha-about-owner">
                  HA-UI Standard (FaserF/repo-template) ↗
                </a>
                ${a ? " — einem einheitlichen, modernen Home-Assistant-Panel- und Konfigurationsframework von " : " — a unified, glassmorphic Home Assistant panel & configuration framework maintained by "}
                <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" class="ha-about-owner">@FaserF</a>${e.codeowners.length ? w` (${function(e) {
		return w`${e.map((e, t) => {
			let n = e.replace(/^@/, "").trim();
			return w`${t > 0 ? ", " : ""}<a class="ha-about-owner" href=${`https://github.com/${encodeURIComponent(n)}`} target="_blank" rel="noopener noreferrer">@${n}</a>`;
		})}`;
	}(e.codeowners)})` : ""}.
              </p>
              ${e.credits.length ? w`
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
                      ${e.credits.map((e) => ms(e, "neutral"))}
                    </div>
                  ` : E}
            </div>
          ` : t.subTab === "readme" ? ac(e, t, n, a) : oc(e, t, o, a, r)}

      ${function(e, t) {
		return w`
    <footer class="ha-about-footer" data-faserf-footer>
      <div>
        <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" data-faserf-footer-profile>@FaserF ↗</a>
        ${""}
        <a href="https://github.com/FaserF/repo-template" target="_blank" rel="noopener noreferrer" data-faserf-footer-attribution>FaserF/repo-template</a>
      </div>
      <div data-faserf-ai-notice style="margin-top:6px;opacity:0.82;">
        ${e ? "KI-Transparenz: Künstliche Intelligenz unterstützt die Entwicklung und Wartung von FaserF Open-Source-Repositories unter menschlicher Kontrolle." : "AI Transparency: Artificial intelligence assists in developing and maintaining FaserF open-source repositories under human oversight."}
      </div>
    </footer>
  `;
	}(a)}
    </div>
  `;
}
function ac(e, t, n, r) {
	if (!e.readmeSections.length) return ec({
		title: r ? "Keine README gefunden" : "No README found",
		subtitle: r ? "Lege eine README.md im Repository-Root an." : "Add a README.md to the repository root."
	});
	let i = e.readmeSections.find((e) => e.id === t.readmeSectionId) ?? e.readmeSections[0];
	return w`
    <div class="ha-subtabs" role="tablist" aria-label=${r ? "README-Kapitel" : "README chapters"}>
      ${e.readmeSections.map((e) => w`
          <button
            type="button"
            role="tab"
            aria-selected=${e.id === i.id ? "true" : "false"}
            class="ha-subtab ${e.id === i.id ? "active" : ""}"
            @click=${() => n({ readmeSectionId: e.id })}
          >
            ${e.title}
          </button>
        `)}
    </div>
    <div class="ha-glass-card ha-md">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h3 style="margin:0;font-size:1.05rem">${i.title}</h3>
        ${e.documentation ? w`
              <a class="ha-ui-btn" style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            ` : E}
      </div>
      ${ds(i.html)}
    </div>
  `;
}
function oc(e, t, n, r, i) {
	if (t.issuesLoading) return _s(4, 52);
	if (t.issuesError) return ec({
		title: r ? "GitHub-Issues konnten nicht geladen werden" : "Could not load GitHub issues",
		subtitle: t.issuesError,
		actionLabel: i ? r ? "Erneut versuchen" : "Retry" : void 0,
		onAction: i
	});
	let a = t.issues ?? [];
	return a.length ? w`
    <div class="ha-glass-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap">
        <span class="ha-hero-eyebrow">${r ? "Offene GitHub-Issues" : "Open GitHub Issues"} (${e.githubRepo})</span>
        ${i ? w`<button type="button" class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem;min-height:var(--faserf-tap-min,44px)" @click=${i}>${r ? "Aktualisieren" : "Refresh"}</button>` : E}
      </div>
      ${a.map((e) => w`
          <a class="ha-issue-row" href=${e.html_url} target="_blank" rel="noopener noreferrer">
            <div>
              <strong>#${e.number} ${e.title}</strong>
              <div style="font-size:0.76rem;color:var(--muted);margin-top:3px">
                ${r ? "Erstellt am" : "Opened"} ${e.created_at.slice(0, 10)}
              </div>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              ${(e.labels ?? []).slice(0, 2).map((e) => ms(e.name, "accent"))}
            </div>
          </a>
        `)}
    </div>
  ` : ec({
		title: r ? "Keine offenen Issues" : "No Open Issues",
		subtitle: e.githubRepo ? r ? `Alles sieht sauber aus in ${e.githubRepo}.` : `Everything looks clean in ${e.githubRepo}.` : r ? "Kein GitHub-Repository verknüpft." : "No GitHub repository linked.",
		actionLabel: n ? r ? "Neues Issue öffnen" : "Open New Issue" : void 0,
		onAction: n ? () => window.open(n, "_blank", "noopener,noreferrer") : void 0
	});
}
// ../../repo-template/frontend-template/node_modules/dompurify/dist/purify.es.mjs
function sc(e, t) {
	this.v = e, this.k = t;
}
function cc(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function lc(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && (o = n.return) != null && (o = o.call(n), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function uc(e, t) {
	return lc(e, t) || dc(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function dc(e, t) {
	if (e) {
		if (typeof e == "string") return cc(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? cc(e, t) : void 0;
	}
}
function fc(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof sc;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
fc.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, fc.prototype.next = function(e) {
	return this._invoke("next", e);
}, fc.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, fc.prototype.return = function(e) {
	return this._invoke("return", e);
};
var pc = Object.entries, mc = Object.keys, hc = Object.setPrototypeOf, gc = Object.getPrototypeOf, _c = Object.getOwnPropertyDescriptor, z = Object.freeze, B = Object.seal, el = Object.create, tl = Reflect.apply, nl = Reflect.construct, V = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
}, H = K(Array.prototype.forEach), rl = K(Array.prototype.lastIndexOf), il = K(Array.prototype.pop), al = K(Array.prototype.push), ol = K(Array.prototype.slice), sl = K(Array.prototype.splice), cl = Array.isArray, ll = uu(Set), ul = K(Set.prototype.add), dl = K(Set.prototype.has), fl = K(Set.prototype.delete), pl = uu(Map), ml = K(Map.prototype.get), hl = K(Map.prototype.set), gl = K(String.prototype.toLowerCase), _l = K(String.prototype.toString), eu = K(String.prototype.match), tu = K(String.prototype.replace), U = K(String.prototype.indexOf), nu = K(String.prototype.trim), ru = K(Number.prototype.toString), iu = K(Boolean.prototype.toString), au = typeof BigInt > "u" ? null : K(BigInt.prototype.toString), ou = typeof Symbol > "u" ? null : K(Symbol.prototype.toString), W = K(Object.prototype.hasOwnProperty), su = K(Object.prototype.toString), cu = RegExp.prototype.test, G = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), tl(cu, e, [t]);
}, lu = uu(TypeError);
function K(e) {
	return function(t) {
		return tl(e, t, [...arguments].slice(1));
	};
}
function uu(e) {
	return function() {
		return nl(e, [...arguments]);
	};
}
function q(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : gl;
	if (hc(e, null), !cl(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		e[typeof i == "string" ? n(i) : i] = !0;
	}
	return e;
}
function du(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t[n] = W(e, n) ? e[n] : null;
	return t;
}
function fu(e) {
	let t = el(null);
	for (let r of pc(e)) {
		var n = uc(r, 2);
		let e = n[0], i = n[1];
		t[e] = cl(i) ? du(i) : i && typeof i == "object" && i.constructor === Object ? fu(i) : i;
	}
	return t;
}
function pu(e) {
	let t = el(null), n = mc(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function mu(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return ru(e);
		case "boolean": return iu(e);
		case "bigint": return au ? au(e) : "0";
		case "symbol": return ou ? ou(e) : "Symbol()";
		case "undefined": return su(e);
		case "function":
		case "object": {
			if (e === null) return su(e);
			let t = e, n = hu(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : su(e);
			}
			return su(e);
		}
		default: return su(e);
	}
}
function hu(e, t) {
	for (; e !== null;) {
		let n = _c(e, t);
		if (n) {
			if (n.get) return K(n.get);
			if (typeof n.value == "function") return K(n.value);
		}
		e = gc(e);
	}
	return function() {
		return null;
	};
}
function gu(e, t) {
	for (; e !== null;) {
		let n = _c(e, t);
		if (n) return n.get ? K(n.get) : null;
		e = gc(e);
	}
	return null;
}
function _u(e) {
	if (!e) return !1;
	try {
		return G(e, ""), !0;
	} catch {
		return !1;
	}
}
var ed = z(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), td = z(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), nd = z([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), rd = z([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), id = z(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), ad = z([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"none"
]), od = z(["#text"]), sd = z(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), cd = z(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), ld = z(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), ud = z([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), dd = B(/{{[\w\W]*|^[\w\W]*}}/g), fd = B(/<%[\w\W]*|^[\w\W]*%>/g), pd = B(/\${[\w\W]*/g), md = B(/{{|}}|\${|<%|%>/), hd = B(/[{}%$<]+$/g), gd = B(/[^\t\n\f\r ]/), _d = B(/\u0000/g), ef = B(/^data-[\-\w.\u00B7-\uFFFF]+$/), tf = B(/^aria-[\-\w]+$/), nf = B(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), rf = B(/^(?:\w+script|data):/i), af = B(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), of = B(/^html$/i), sf = B(/^[a-z][.\w]*(-[.\w]+)+$/i), cf = B(/<[/\w!]/g), lf = B(/<[/\w]/g), uf = B(/<[/\w]|^-?>|--!?>|<!-$/g), df = B(/<\/no(script|embed|frames)/i), ff = B(/\/>/i), pf = B(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), mf = B(/^[\r\n\t ]+/);
function hf(e) {
	let t = e.getAttributes, n = e.getChildNodes, r = e.getParentNode, i = e.getShadowRoot, a = e.removeChild, o = e.MutationObserver, s = e.readNodeType, c = e.readNodeName, l = e.isDocumentFragment, u = e.stripAttributeNode, d = e.isPatchLinkageAttribute, f = e.transformCase, p = e.isAllowedAttribute, m = e.isSafeForXml, h = e.getRemoved, g = e.createNodeIterator, _ = e.sanitizeNode, ee = e.runShadowNodeHooks, v = null, y = null, b = function() {
		return {
			visitedNodes: v,
			returnCounts: y
		};
	}, te = function() {
		v = ll(), y = pl();
	}, x = function(e) {
		v = e.visitedNodes, y = e.returnCounts;
	}, S = function(e, t) {
		let r = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], a = [e];
		for (; a.length > 0;) {
			let e = a.pop();
			if (t(e) === !1) continue;
			if (r && s(e) === V.element) {
				let t = i(e);
				l(t) && a.push(t);
			}
			let o = n(e);
			if (o) for (let e = o.length - 1; e >= 0; --e) a.push(o[e]);
		}
	}, ne = function(e, n) {
		let r = t(e);
		if (r) for (let t = r.length - 1; t >= 0; --t) {
			let i = r[t], a = i && i.name;
			typeof a == "string" && !(n && p(a)) && u(e, i, a);
		}
	}, re = function(e) {
		S(e, (e) => {
			s(e) === V.element && ne(e, !0);
		});
	}, ie = function(e) {
		re(e);
		let t = n(e);
		t && H(ol(t), (t) => {
			try {
				a(e, t);
			} catch {}
		}), s(e) === V.element && ne(e, !1);
	}, ae = function(e) {
		let t = [];
		return S(e, (e) => {
			t.push(e);
		}, !0), t;
	}, oe = function(e) {
		let t = null;
		return o && H(e, (e) => {
			s(e) === V.element && f(c(e)) === "selectedcontent" && (t ||= new o(() => void 0)).observe(e, { childList: !0 });
		}), t;
	}, C = function(e) {
		H(e.takeRecords(), (e) => {
			H(e.addedNodes, re), H(e.removedNodes, re);
		}), e.disconnect();
	}, se = function(e, t) {
		let n = ll();
		H(ae(e), (e) => {
			s(e) === V.element && ul(n, e);
		}), H(t, (e) => {
			s(e) === V.element && !dl(n, e) && ne(e, !0);
		});
	}, ce = function(e, t) {
		let n = !1;
		return H(h(), (t) => {
			t.element && (n ||= t.element === e, re(t.element));
		}), se(e, t), n;
	}, le = function(e, t) {
		ie(e), ce(e, t);
	}, ue = "the tree kept changing during in-place sanitization; refusing to return it", de = function(e) {
		if (!v) return;
		ul(v, e);
		let t = ml(y, e);
		if (t !== void 0) {
			if (t >= 8) throw lu(ue);
			hl(y, e, t + 1);
		}
	}, fe = function(e) {
		v && (fl(v, e), ml(y, e) === void 0 && hl(y, e, 0));
	}, pe = function(e, t, n, r) {
		let i = g(e), a;
		for (; a = i.nextNode();) dl(r, a) && !dl(v, a) && (t && ee(a), _(a, n));
	};
	return {
		saveTracking: b,
		startTracking: te,
		restoreTracking: x,
		markVisited: de,
		unmarkVisited: fe,
		neutralizeSubtree: re,
		neutralizePatchLinkage: function(e) {
			m() && S(e, (t) => {
				let n = s(t);
				if (n === V.processingInstruction || n === V.comment && G(lf, t.data)) {
					let n = t === e ? null : r(t);
					return n && (al(h(), { element: t }), a(n, t)), !1;
				}
				if (n === V.element) {
					let e = t, n = f(c(t));
					try {
						e.hasAttribute && e.hasAttribute("patchsrc") && e.removeAttribute("patchsrc"), e.hasAttribute && e.hasAttribute("for") && d("for", n) && e.removeAttribute("for");
					} catch {}
				}
				return !0;
			});
		},
		collectLiveNodes: ae,
		observeMirrorTargets: oe,
		neutralizeMirrorCopies: C,
		sanitizeUnvisitedNodes: function(e, t) {
			let n = v, r = null, i = () => (r || (r = ll(), H(t, (e) => {
				ul(r, e);
			})), r);
			for (let t = 0;; t++) {
				let r = ae(e), a = [e], o = !1;
				if (H(r, (e) => {
					s(e) === V.documentFragment ? al(a, e) : !o && !dl(n, e) && (o = dl(i(), e));
				}), !o) return;
				if (t >= 8) throw lu(ue);
				H(a, (t, n) => {
					pe(t, n > 0, e, i());
				});
			}
		},
		neutralizeDiscarded: ce,
		failClosed: le
	};
}
var gf = z(q({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), _f = z(q({}, ["textarea", "title"])), ep = z(q({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
])), tp = function() {
	return typeof window > "u" ? null : window;
}, np = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, rp = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, ip = function(e, t, n, r) {
	return W(e, t) && cl(e[t]) ? q(r.base ? pu(r.base) : {}, e[t], r.transform) : n;
}, ap = function(e, t, n) {
	let r = W(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? fu(r) : n;
};
function op() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : tp(), t = (e) => op(e);
	if (t.version = "3.5.2", t.removed = [], !e || !e.document || e.document.nodeType !== V.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = e.HTMLTemplateElement, a = e.Node, o = e.Element, s = e.NodeFilter, c = e.DOMParser, l = e.MutationObserver, u = e.trustedTypes, d = o.prototype, f = hu(d, "removeChild"), p = hu(d, "removeAttributeNode"), m = hu(d, "nextSibling"), h = hu(d, "closest"), g = hu(d, "childNodes"), _ = hu(d, "parentNode"), ee = hu(d, "shadowRoot"), v = hu(d, "attributes"), y = a && a.prototype ? hu(a.prototype, "nodeType") : null, b = a && a.prototype ? hu(a.prototype, "nodeName") : null, te = a && a.prototype ? hu(a.prototype, "ownerDocument") : null, x = function(e) {
		return y ? y(e) : e.nodeType;
	}, S = function(e) {
		return b ? b(e) : e.nodeName;
	}, ne = r.currentScript, re = ne && b && gl(b(ne)) === "script" ? ne : null, ie = gu(d, "namespaceURI"), ae = function(e) {
		return ie ? ie(e) : e.namespaceURI;
	}, oe = function(e) {
		return x(e) === V.element ? v(e) : null;
	};
	if (typeof i == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let C, se = "", ce, le = !1, ue = 0, de = function() {
		if (ue > 0) throw lu("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, fe = function(e, t) {
		de(), ue++;
		try {
			return C[e](t);
		} finally {
			ue--;
		}
	}, pe = function(e) {
		return fe("createHTML", e);
	}, me = function(e) {
		return fe("createScriptURL", e);
	}, he = function(e) {
		return C && fn ? pe(e) : e;
	}, ge = function() {
		return le ||= (ce = np(u, re), !0), ce;
	}, _e = n, et = _e.implementation, tt = _e.createNodeIterator, nt = _e.createDocumentFragment, rt = _e.getElementsByTagName, w = r.importNode, T = rp();
	t.isSupported = !!et && typeof et.createDocument == "function";
	let it = dd, E = fd, at = pd, ot = ef, st = tf, ct = rf, lt = af, ut = sf, dt = nf, D = null, ft = q({}, [
		...ed,
		...td,
		...nd,
		...id,
		...od
	]), O = null, pt = q({}, [
		...sd,
		...cd,
		...ld,
		...ud
	]), mt = null, ht = null, gt = null, _t = null, k = null, en = !0, tn = !0, nn = !1, A = !0, j = !1, rn = !0, an = !1, on = !1, sn = null, cn = null, ln = !1, un = !1, dn = !1, fn = !1, pn = !0, mn = !1, hn = "user-content-", gn = !0, _n = !1, er = null, tr = !1, nr = null, rr = q({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), ir = null, ar = q({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), or = null, sr = q({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), cr = "http://www.w3.org/1998/Math/MathML", lr = "http://www.w3.org/2000/svg", M = "http://www.w3.org/1999/xhtml", ur = M, dr = null, fr = q({}, [
		cr,
		lr,
		M
	], _l), pr = z(q({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), mr = null, hr = z(q({}, ["annotation-xml"])), gr = null, _r = z(el(null)), ei = q({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), ti = null, ni = ["application/xhtml+xml", "text/html"], N = null, ri = null, ii = null, ai = n.createElement("form"), oi = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, si = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = fu(e), ti = ni.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, N = ti === "application/xhtml+xml" ? _l : gl, D = ip(e, "ALLOWED_TAGS", ft, { transform: N }), O = ip(e, "ALLOWED_ATTR", pt, { transform: N }), dr = ip(e, "ALLOWED_NAMESPACES", fr, { transform: _l }), or = ip(e, "ADD_URI_SAFE_ATTR", sr, {
			transform: N,
			base: sr
		}), ir = ip(e, "ADD_DATA_URI_TAGS", ar, {
			transform: N,
			base: ar
		}), nr = ip(e, "FORBID_CONTENTS", rr, { transform: N }), ht = ip(e, "FORBID_TAGS", el(null), { transform: N }), gt = ip(e, "FORBID_ATTR", el(null), { transform: N }), tr = W(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? fu(e.USE_PROFILES) : e.USE_PROFILES : !1, en = e.ALLOW_ARIA_ATTR !== !1, tn = e.ALLOW_DATA_ATTR !== !1, nn = e.ALLOW_UNKNOWN_PROTOCOLS || !1, A = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, j = e.SAFE_FOR_TEMPLATES || !1, rn = e.SAFE_FOR_XML !== !1, an = e.WHOLE_DOCUMENT || !1, un = e.RETURN_DOM || !1, dn = e.RETURN_DOM_FRAGMENT || !1, fn = e.RETURN_TRUSTED_TYPE || !1, ln = e.FORCE_BODY || !1, pn = e.SANITIZE_DOM !== !1, mn = e.SANITIZE_NAMED_PROPS || !1, gn = e.KEEP_CONTENT !== !1, _n = e.IN_PLACE || !1, dt = _u(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : nf, ur = typeof e.NAMESPACE == "string" ? e.NAMESPACE : M, mr = ap(e, "MATHML_TEXT_INTEGRATION_POINTS", pr), gr = ap(e, "HTML_INTEGRATION_POINTS", hr);
		let t = ap(e, "CUSTOM_ELEMENT_HANDLING", _r);
		if (mt = el(null), W(t, "tagNameCheck") && oi(t.tagNameCheck) && (mt.tagNameCheck = t.tagNameCheck), W(t, "attributeNameCheck") && oi(t.attributeNameCheck) && (mt.attributeNameCheck = t.attributeNameCheck), W(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (mt.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), B(mt), j && (tn = !1), dn && (un = !0), tr && ((W(e, "ALLOWED_TAGS") || W(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), D = q({}, od), O = el(null), tr.html === !0 && (q(D, ed), q(O, sd)), tr.svg === !0 && (q(D, td), q(O, cd), q(O, ud)), tr.svgFilters === !0 && (q(D, nd), q(O, cd), q(O, ud)), tr.mathMl === !0 && (q(D, id), q(O, ld), q(O, ud))), _t = null, k = null, W(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? _t = e.ADD_TAGS : cl(e.ADD_TAGS) && (D === ft && (D = pu(D)), q(D, e.ADD_TAGS, N))), W(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? k = e.ADD_ATTR : cl(e.ADD_ATTR) && (O === pt && (O = pu(O)), q(O, e.ADD_ATTR, N))), W(e, "ADD_FORBID_CONTENTS") && cl(e.ADD_FORBID_CONTENTS) && (nr === rr && (nr = pu(nr)), q(nr, e.ADD_FORBID_CONTENTS, N)), gn && (D["#text"] = !0), an && q(D, [
			"html",
			"head",
			"body"
		]), D.table && (D.tbody = !0, delete ht.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw lu("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw lu("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = C;
			C = e.TRUSTED_TYPES_POLICY;
			try {
				se = pe("");
			} catch (e) {
				throw C = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (C = void 0, se = "") : (C === void 0 && (C = ge()), C && typeof se == "string" && (se = pe("")));
		ri = z(e);
	}, ci = q({}, [
		...td,
		...nd,
		...rd
	]), li = q({}, [...id, ...ad]), ui = function(e, t, n) {
		return t === M ? e === "svg" : t === cr ? e === "svg" && (n === "annotation-xml" || mr[n]) : !!ci[e];
	}, di = function(e, t, n) {
		return t === M ? e === "math" : t === lr ? e === "math" && gr[n] : !!li[e];
	}, fi = function(e, t, n) {
		return t === lr && !gr[n] || t === cr && !mr[n] ? !1 : !li[e] && (ei[e] || !ci[e]);
	}, pi = function(e) {
		let t = ae(e), n = gl(S(e)), r = _(e), i = ur, a = "template";
		return r && x(r) === V.element && (i = ae(r), a = gl(S(r))), dr[t] ? t === lr ? ui(n, i, a) : t === cr ? di(n, i, a) : t === M ? fi(n, i, a) : ti === "application/xhtml+xml" : !1;
	}, P = function(e) {
		al(t.removed, { element: e }), F.unmarkVisited(e);
		let n = e ? _(e) : null;
		if (!n) throw lu("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		f(n, e);
	}, mi = function(e, t, n) {
		try {
			p(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, hi = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (al(t.removed, {
			attribute: r || null,
			from: n
		}), r) mi(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (un || dn) try {
				P(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, gi = function(e, t) {
		return rn ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, F = hf({
		getAttributes: v,
		getChildNodes: g,
		getParentNode: _,
		getShadowRoot: ee,
		removeChild: f,
		MutationObserver: l,
		readNodeType: x,
		readNodeName: S,
		isDocumentFragment: (e) => da(e),
		stripAttributeNode: mi,
		isPatchLinkageAttribute: gi,
		transformCase: (e) => N(e),
		isAllowedAttribute: (e) => !!O[N(e)],
		isSafeForXml: () => rn,
		getRemoved: () => t.removed,
		createNodeIterator: (e) => ta(e),
		sanitizeNode(e, t) {
			so(e, t);
		},
		runShadowNodeHooks(e) {
			I(T.uponSanitizeShadowNode, e, null);
		}
	}), _i = function(e) {
		let t = g(e)[0];
		t && gl(S(t)) === "remove" && P(t);
	}, ea = function(e) {
		let t = null, r = null;
		if (ln) e = "<remove></remove>" + e;
		else {
			let t = eu(e, mf);
			r = t && t[0];
		}
		ti === "application/xhtml+xml" && ur === M && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = C ? pe(e) : e;
		if (ur === M) try {
			t = new c().parseFromString(i, ti);
		} catch {}
		if (!t || !t.documentElement) {
			t = et.createDocument(ur, "template", null);
			try {
				t.documentElement.innerHTML = i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return ln && _i(a), e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), ur === M ? rt.call(t, an ? "html" : "body")[0] : an ? t.documentElement : a;
	}, ta = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = te ? te(e) : e.ownerDocument;
		return tt.call(n || e, e, (t ? 0 : s.SHOW_ELEMENT) | s.SHOW_COMMENT | s.SHOW_TEXT | s.SHOW_PROCESSING_INSTRUCTION | s.SHOW_CDATA_SECTION, null);
	}, na = function(e) {
		return e = tu(e, it, " "), e = tu(e, E, " "), e = tu(e, at, " ");
	}, ra = function(e) {
		ca(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && H(t, (e) => {
			da(e.content) && ra(e.content);
		});
	}, ia = q({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]), aa = function(e) {
		if (ti === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && H(t, (t) => {
			H(ol(g(t)), (n) => {
				let r = x(n);
				if (!(r === V.text ? G(gd, n.data) : r === V.element && !ia[gl(S(n))])) return;
				let i = t;
				for (; i && gl(S(i)) !== "table";) i = i === e ? null : _(i);
				let a = i && i !== e ? _(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, oa = function(e) {
		if (ti === "application/xhtml+xml") return !1;
		let t = e.querySelectorAll?.call(e, "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr");
		if (!t || t.length === 0) return !1;
		let n = !1;
		return H(t, (e) => {
			if (n) return;
			let t = _(e), r = t && x(t) === V.element ? h(t, "table,caption,td,th") : null;
			r && gl(S(r)) !== "table" && (n = !0);
		}), n;
	}, sa = function(e, t) {
		return U(e, "{") !== -1 && U(t, "{") !== -1 || U(e, "}") !== -1 && U(t, "}") !== -1 || U(e, "$") !== -1 && U(t, "{") !== -1 || U(e, "<") !== -1 && U(t, "%") !== -1 || U(e, "%") !== -1 && U(t, ">") !== -1;
	}, ca = function(e) {
		aa(e), e.normalize();
		let t = ta(e, !0), n = null, r = [], i = "", a = "", o = t.nextNode();
		for (; o;) {
			let e = o.data;
			if (G(_d, e) && (e = tu(e, _d, ""), o.data = e), G(md, e) && (e = na(e), o.data = e), e && x(o) === V.text) {
				let t = e[0], s = e.slice(-1);
				if (U("{}%$<", s) !== -1 && (i += s, al(r, o)), U("{}%>", t) !== -1 && (a += t), n) {
					let t = n.data;
					G(md, t[t.length - 1] + e[0]) && (n.data = na(t + e[0]));
				}
				n = o;
			}
			o = t.nextNode();
		}
		sa(i, a) && oa(e) && H(r, (e) => {
			e.data = tu(e.data, hd, "");
		});
	}, la = function(e) {
		let t = b ? b(e) : null;
		return typeof t != "string" || N(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== v(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== y(e) || e.childNodes !== g(e);
	}, ua = function(e) {
		if (!y || typeof e != "object" || !e) return null;
		try {
			let t = y(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, da = function(e) {
		return ua(e) === V.documentFragment;
	}, fa = function(e) {
		return ua(e) !== null;
	};
	function I(e, n, r) {
		e.length !== 0 && H(e, (e) => {
			e.call(t, n, r, ri);
		});
	}
	let pa = function(e, t) {
		let n = !!ep[t], r = !!gf[t];
		return !n && !r && !_f[t] || ae(e) !== M ? !1 : n ? e.hasChildNodes() : fa(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && G(cf, e.textContent);
	}, ma = function(e, t, n, r) {
		return !!(rn && n === V.element && (t !== "body" || _(e) !== r) && e.hasChildNodes() && !fa(e.firstElementChild) && G(cf, e.textContent) && G(cf, e.innerHTML) || rn && n === V.element && pa(e, t) || n === V.processingInstruction || rn && n === V.comment && G(uf, e.data));
	}, ha = function(e, t) {
		return e instanceof RegExp ? G(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, ga = function(e, t, n) {
		if (!ht[t] && R(t) && ha(mt.tagNameCheck, t)) return !1;
		if (gn && !nr[t] && !nr[gl(t)]) {
			let t = _(e), r = g(e);
			if (r && t && e !== n) {
				let n = r.length;
				for (let i = n - 1; i >= 0; --i) t.insertBefore(r[i], m(e));
			}
		}
		return P(e), !0;
	}, _a = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? pu(t) : t;
	}, eo = function(e, t) {
		return e === t || _(e) !== null ? !1 : (_n && F.neutralizeSubtree(e), F.unmarkVisited(e), !0);
	}, to = function(e, n) {
		if (F.markVisited(e), I(T.beforeSanitizeElements, e, null), eo(e, n)) return !0;
		if (la(e)) return P(e), !0;
		let r = N(S(e)), i = x(e);
		if (D = _a(T.uponSanitizeElement, D, ft, sn), I(T.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: D
		}), eo(e, n)) return !0;
		if (ma(e, r, i, n)) return P(e), !0;
		if ((ht[r] || !D[r] && !(_t && _t(r))) && ga(e, r, n)) return !0;
		if (i === V.element && !pi(e) || (r === "noscript" || r === "noembed" || r === "noframes") && G(df, e.innerHTML)) return P(e), !0;
		if (j && i === V.text) {
			let n = e.textContent, r = na(n);
			n !== r && (al(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return I(T.afterSanitizeElements, e, null), eo(e, n);
	}, no = function(e, t, r) {
		if (gt[t] || gi(t, e) || pn && (t === "id" || t === "name") && (r in n || r in ai)) return !1;
		if (tn && G(ot, t) || en && G(st, t)) return !0;
		if (!(O[t] || k && k(t, e))) return R(e) && ha(mt.tagNameCheck, e) && ha(mt.attributeNameCheck, t, e) || t === "is" && mt.allowCustomizedBuiltInElements && ha(mt.tagNameCheck, r);
		if (or[t]) return !0;
		let i = tu(r, lt, "");
		return G(dt, i) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && U(r, "data:") === 0 && ir[e] || nn && !G(ct, i) ? !0 : !r;
	}, L = q({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), R = function(e) {
		return !L[gl(e)] && G(ut, e);
	}, ro = function(e, t, n, r) {
		if (C && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return pe(r);
			case "TrustedScriptURL": return me(r);
		}
		return r;
	}, io = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !la(e) || (P(e), !1);
		} catch {
			return hi(t, e), !1;
		}
	}, ao = function(e, t) {
		return rn && G(pf, t) ? !0 : gl(e) === "attributename" && U(t, "href") !== -1;
	}, oo = function(e, n) {
		if (I(T.beforeSanitizeAttributes, e, null), eo(e, n)) return;
		let r = oe(e);
		if (!r || la(e)) return;
		O = _a(T.uponSanitizeAttribute, O, pt, cn);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: O,
			forceKeepAttr: void 0
		}, a = r.length, o = N(S(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = N(s), d = l, f = s === "value" ? d : nu(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, I(T.uponSanitizeAttribute, e, i), f = i.attrValue, mn && (u === "id" || u === "name") && U(f, hn) !== 0 && (hi(s, e, n), f = hn + f, p = !0), ao(s, f) ? hi(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !A && G(ff, f) ? hi(s, e, n) : (j && (f = na(f)), no(o, u, f) ? (f = ro(o, u, c, f)) !== d && io(e, s, c, f) && p && il(t.removed) : hi(s, e, n)) : hi(s, e, n));
		}
		I(T.afterSanitizeAttributes, e, null), eo(e, n);
	}, so = function(e, t) {
		to(e, t), oo(e, t), da(e.content) && uo(e.content);
	}, co = function(e) {
		if (!D.selectedcontent && !_t) return;
		let t = e.querySelectorAll?.call(e, "selectedcontent");
		t && t.length !== 0 && H(ol(t), (e) => {
			let t = ta(e), n = t.nextNode();
			for (; n = t.nextNode();) so(n, e);
		});
	}, lo = function(e) {
		return er !== null && dl(er, e);
	}, uo = function(e) {
		er && ul(er, e);
		let t = null, n = ta(e);
		for (I(T.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (I(T.uponSanitizeShadowNode, t, null), so(t, e), x(t) === V.element) {
			let e = ee(t);
			da(e) && !lo(e) && (fo(e), uo(e));
		}
		co(e), j && ca(e), I(T.afterSanitizeShadowDOM, e, null);
	}, fo = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				lo(e.shadow) || uo(e.shadow);
				continue;
			}
			let n = e.node, r = x(n) === V.element, i = g(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = b ? b(n) : null;
				if (typeof e == "string" && N(e) === "template") {
					let e = n.content;
					da(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = ee(n);
				da(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	}, po = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (typeof (e ||= "") != "string" && !fa(e) && typeof (e = mu(e)) != "string") throw lu("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		on ? (D = sn, O = cn) : si(n), ii = ri, t.removed = [];
		let c = _n && typeof e != "string" && fa(e), l = [], u = F.saveTracking();
		if (er = fa(e) ? ll() : null, c) {
			F.neutralizePatchLinkage(e), l = F.collectLiveNodes(e);
			let t = S(e);
			if (typeof t == "string") {
				let n = N(t);
				if (!D[n] || ht[n]) throw F.failClosed(e, l), lu("root node is forbidden and cannot be sanitized in-place");
			}
			if (la(e)) throw F.failClosed(e, l), lu("root node is clobbered and cannot be sanitized in-place");
			F.startTracking();
		} else if (fa(e)) {
			i = ea("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === V.element && ae(a) === M;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), fo(i);
		} else {
			if (!un && !j && !an && e.indexOf("<") === -1) return he(e);
			if (!(i = ea(e))) return un ? null : fn ? se : "";
		}
		let d = c ? e : i, f = null;
		try {
			c && (f = F.observeMirrorTargets(l), fo(e));
			let t = ta(d);
			for (; o = t.nextNode();) so(o, d);
			c ? F.sanitizeUnvisitedNodes(e, l) : co(i);
		} catch (t) {
			throw c && F.failClosed(e, l), t;
		} finally {
			f && F.neutralizeMirrorCopies(f), F.restoreTracking(u);
		}
		if (c) {
			if (F.neutralizeDiscarded(e, l)) throw lu("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return j && ra(e), e;
		}
		if (un) {
			if (j && ra(i), dn) for (s = nt.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (O.shadowroot || O.shadowrootmode) && (s = w.call(r, s, !0)), s;
		}
		j && ca(i);
		let p = an ? i.outerHTML : i.innerHTML;
		return an && D["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && G(of, i.ownerDocument.doctype.name) && (p = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + p), he(p);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = ii, i = D, a = O, o = t.removed, s = er;
		ii = null;
		try {
			return po(e, n);
		} finally {
			ii = r, er = s, r && (on || si(r), D = i, O = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		si(e), on = !0, sn = D, cn = O;
	}, t.clearConfig = function() {
		ri = null, on = !1, sn = null, cn = null, C = ce, se = "";
	}, t.isValidAttribute = function(e, t, n) {
		ri || si({});
		let r = N(e), i = N(t);
		return typeof n == "string" && (ao(t, n) || !A && G(ff, n)) ? !1 : no(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && W(T, e) && al(T[e], t);
	}, t.removeHook = function(e, t) {
		if (W(T, e)) {
			if (t !== void 0) {
				let n = rl(T[e], t);
				return n === -1 ? void 0 : sl(T[e], n, 1)[0];
			}
			return il(T[e]);
		}
	}, t.removeHooks = function(e) {
		W(T, e) && (T[e] = []);
	}, t.removeAllHooks = function() {
		T = rp();
	}, t;
}
op();
// \0@oxc-project+runtime@0.163.0/helpers/esm/typeof.js
function sp(e) {
	"@babel/helpers - typeof";
	return sp = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, sp(e);
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/toPrimitive.js
function cp(e, t) {
	if (sp(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (sp(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/defineProperty.js
function J(e, t, n) {
	return (t = function(e) {
		var t = cp(e, "string");
		return sp(t) == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// ../../repo-template/frontend-template/node_modules/marked/lib/marked.esm.js
var lp;
function up() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var dp = up();
function fp(e) {
	dp = e;
}
var pp = { exec: () => null };
function Y(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(X.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var X = {
	codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
	outputLinkReplace: /\\([\[\]])/g,
	indentCodeCompensation: /^(\s+)(?:```)/,
	beginningSpace: /^\s+/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	multipleSpaceGlobal: /\s+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	listReplaceTabs: /^\t+/,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: /^\[[ xX]\] /,
	listReplaceTask: /^\[[ xX]\] +/,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<(.*)>$/,
	tableDelimiter: /[:|]/,
	tableAlignChars: /^\||\| *$/g,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignRight: /^ *-+: *$/,
	tableAlignCenter: /^ *:-+: *$/,
	tableAlignLeft: /^ *:-+ *$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/gi,
	caret: /(^|[^\[])\^/g,
	percentDecode: /%25/g,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
	hrRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
	fencesBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
	headingBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
	htmlBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, mp = /^(?:[ \t]*(?:\n|$))+/, hp = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, gp = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, _p = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, em = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, tm = /(?:[*+-]|\d{1,9}[.)])/, nm = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, rm = Y(nm).replace(/bull/g, tm).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), im = Y(nm).replace(/bull/g, tm).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), am = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, om = /^[^\n]+/, sm = /(?!\s*\])(?:\\.|[^\[\]\\])+/, cm = Y(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", sm).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), lm = Y(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, tm).getRegex(), um = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", dm = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, fm = Y("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", dm).replace("tag", um).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), pm = Y(am).replace("hr", _p).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", um).getRegex(), mm = {
	blockquote: Y(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", pm).getRegex(),
	code: hp,
	def: cm,
	fences: gp,
	heading: em,
	hr: _p,
	html: fm,
	lheading: rm,
	list: lm,
	newline: mp,
	paragraph: pm,
	table: pp,
	text: om
}, hm = Y("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", _p).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", um).getRegex(), gm = {
	...mm,
	lheading: im,
	table: hm,
	paragraph: Y(am).replace("hr", _p).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", hm).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", um).getRegex()
}, _m = {
	...mm,
	html: Y("^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))").replace("comment", dm).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: pp,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: Y(am).replace("hr", _p).replace("heading", " *#{1,6} *[^\n]").replace("lheading", rm).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, eh = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, th = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, nh = /^( {2,}|\\)\n(?!\s*$)/, rh = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, ih = /[\p{P}\p{S}]/u, ah = /[\s\p{P}\p{S}]/u, oh = /[^\s\p{P}\p{S}]/u, sh = Y(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, ah).getRegex(), ch = /(?!~)[\p{P}\p{S}]/u, lh = /(?!~)[\s\p{P}\p{S}]/u, uh = /(?:[^\s\p{P}\p{S}]|~)/u, dh = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, fh = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, ph = Y(fh, "u").replace(/punct/g, ih).getRegex(), mh = Y(fh, "u").replace(/punct/g, ch).getRegex(), hh = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", gh = Y(hh, "gu").replace(/notPunctSpace/g, oh).replace(/punctSpace/g, ah).replace(/punct/g, ih).getRegex(), _h = Y(hh, "gu").replace(/notPunctSpace/g, uh).replace(/punctSpace/g, lh).replace(/punct/g, ch).getRegex(), eg = Y("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, oh).replace(/punctSpace/g, ah).replace(/punct/g, ih).getRegex(), tg = Y(/\\(punct)/, "gu").replace(/punct/g, ih).getRegex(), ng = Y(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), rg = Y(dm).replace("(?:-->|$)", "-->").getRegex(), ig = Y("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", rg).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), ag = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, og = Y(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", ag).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), sg = Y(/^!?\[(label)\]\[(ref)\]/).replace("label", ag).replace("ref", sm).getRegex(), cg = Y(/^!?\[(ref)\](?:\[\])?/).replace("ref", sm).getRegex(), lg = {
	_backpedal: pp,
	anyPunctuation: tg,
	autolink: ng,
	blockSkip: dh,
	br: nh,
	code: th,
	del: pp,
	emStrongLDelim: ph,
	emStrongRDelimAst: gh,
	emStrongRDelimUnd: eg,
	escape: eh,
	link: og,
	nolink: cg,
	punctuation: sh,
	reflink: sg,
	reflinkSearch: Y("reflink|nolink(?!\\()", "g").replace("reflink", sg).replace("nolink", cg).getRegex(),
	tag: ig,
	text: rh,
	url: pp
}, ug = {
	...lg,
	link: Y(/^!?\[(label)\]\((.*?)\)/).replace("label", ag).getRegex(),
	reflink: Y(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ag).getRegex()
}, dg = {
	...lg,
	emStrongRDelimAst: _h,
	emStrongLDelim: mh,
	url: Y(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
	text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, fg = {
	...dg,
	br: Y(nh).replace("{2,}", "*").getRegex(),
	text: Y(dg.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, pg = {
	normal: mm,
	gfm: gm,
	pedantic: _m
}, mg = {
	normal: lg,
	gfm: dg,
	breaks: fg,
	pedantic: ug
}, hg = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, gg = (e) => hg[e];
function _g(e, t) {
	if (t) {
		if (X.escapeTest.test(e)) return e.replace(X.escapeReplace, gg);
	} else if (X.escapeTestNoEncode.test(e)) return e.replace(X.escapeReplaceNoEncode, gg);
	return e;
}
function e_(e) {
	try {
		e = encodeURI(e).replace(X.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function t_(e, t) {
	let n = e.replace(X.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(X.splitPipe), r = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) n[r] = n[r].trim().replace(X.slashPipe, "|");
	return n;
}
function n_(e, t, n) {
	let r = e.length;
	if (r === 0) return "";
	let i = 0;
	for (; i < r;) {
		let a = e.charAt(r - i - 1);
		if (a === t && !n) i++;
		else if (a !== t && n) i++;
		else break;
	}
	return e.slice(0, r - i);
}
function r_(e, t) {
	if (e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && --n < 0) return r;
	return n > 0 ? -2 : -1;
}
function i_(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = e[1].replace(i.other.outputLinkReplace, "$1");
	r.state.inLink = !0;
	let c = {
		type: e[0].charAt(0) === "!" ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: r.inlineTokens(s)
	};
	return r.state.inLink = !1, c;
}
function a_(e, t, n) {
	let r = e.match(n.other.indentCodeCompensation);
	if (r === null) return t;
	let i = r[1];
	return t.split("\n").map((e) => {
		let t = e.match(n.other.beginningSpace);
		if (t === null) return e;
		let [r] = t;
		return r.length >= i.length ? e.slice(i.length) : e;
	}).join("\n");
}
var o_ = class {
	constructor(e) {
		J(this, "options", void 0), J(this, "rules", void 0), J(this, "lexer", void 0), this.options = e || dp;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.rules.block.code.exec(e);
		if (t) {
			let e = t[0].replace(this.rules.other.codeRemoveIndent, "");
			return {
				type: "code",
				raw: t[0],
				codeBlockStyle: "indented",
				text: this.options.pedantic ? e : n_(e, "\n")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = a_(e, t[3] || "", this.rules);
			return {
				type: "code",
				raw: e,
				lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e = t[2].trim();
			if (this.rules.other.endingHash.test(e)) {
				let t = n_(e, "#");
				(this.options.pedantic || !t || this.rules.other.endingSpaceChar.test(t)) && (e = t.trim());
			}
			return {
				type: "heading",
				raw: t[0],
				depth: t[1].length,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: n_(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = n_(t[0], "\n").split("\n"), n = "", r = "", i = [];
			for (; e.length > 0;) {
				let t = !1, a = [], o = 0;
				for (; o < e.length; o++) if (this.rules.other.blockquoteStart.test(e[o])) a.push(e[o]), t = !0;
				else if (!t) a.push(e[o]);
				else break;
				e = e.slice(o);
				let s = a.join("\n"), c = s.replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
				n = n ? `${n}
${s}` : s, r = r ? `${r}
${c}` : c;
				let l = this.lexer.state.top;
				if (this.lexer.state.top = !0, this.lexer.blockTokens(c, i, !0), this.lexer.state.top = l, e.length === 0) break;
				let u = i.at(-1);
				if (u?.type === "code") break;
				if (u?.type === "blockquote") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.blockquote(a);
					i[i.length - 1] = o, n = n.substring(0, n.length - t.raw.length) + o.raw, r = r.substring(0, r.length - t.text.length) + o.text;
					break;
				}
				if (u?.type === "list") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.list(a);
					i[i.length - 1] = o, n = n.substring(0, n.length - u.raw.length) + o.raw, r = r.substring(0, r.length - t.raw.length) + o.raw, e = a.substring(i.at(-1).raw.length).split("\n");
				}
			}
			return {
				type: "blockquote",
				raw: n,
				tokens: i,
				text: r
			};
		}
	}
	list(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			let n = t[1].trim(), r = n.length > 1, i = {
				type: "list",
				raw: "",
				ordered: r,
				start: r ? +n.slice(0, -1) : "",
				loose: !1,
				items: []
			};
			n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
			let a = this.rules.other.listItemRegex(n), o = !1;
			for (; e;) {
				let n = !1, r = "", s = "";
				if (!(t = a.exec(e)) || this.rules.block.hr.test(e)) break;
				r = t[0], e = e.substring(r.length);
				let c = t[2].split("\n", 1)[0].replace(this.rules.other.listReplaceTabs, (e) => " ".repeat(3 * e.length)), l = e.split("\n", 1)[0], u = !c.trim(), d = 0;
				if (this.options.pedantic ? (d = 2, s = c.trimStart()) : u ? d = t[1].length + 1 : (d = t[2].search(this.rules.other.nonSpaceChar), d = d > 4 ? 1 : d, s = c.slice(d), d += t[1].length), u && this.rules.other.blankLine.test(l) && (r += l + "\n", e = e.substring(l.length + 1), n = !0), !n) {
					let t = this.rules.other.nextBulletRegex(d), n = this.rules.other.hrRegex(d), i = this.rules.other.fencesBeginRegex(d), a = this.rules.other.headingBeginRegex(d), o = this.rules.other.htmlBeginRegex(d);
					for (; e;) {
						let f = e.split("\n", 1)[0], p;
						if (l = f, this.options.pedantic ? (l = l.replace(this.rules.other.listReplaceNesting, "  "), p = l) : p = l.replace(this.rules.other.tabCharGlobal, "    "), i.test(l) || a.test(l) || o.test(l) || t.test(l) || n.test(l)) break;
						if (p.search(this.rules.other.nonSpaceChar) >= d || !l.trim()) s += "\n" + p.slice(d);
						else {
							if (u || c.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || i.test(c) || a.test(c) || n.test(c)) break;
							s += "\n" + l;
						}
						!u && !l.trim() && (u = !0), r += f + "\n", e = e.substring(f.length + 1), c = p.slice(d);
					}
				}
				i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(r) && (o = !0));
				let f = null, p;
				this.options.gfm && (f = this.rules.other.listIsTask.exec(s)) && (p = f[0] !== "[ ] ", s = s.replace(this.rules.other.listReplaceTask, "")), i.items.push({
					type: "list_item",
					raw: r,
					task: !!f,
					checked: p,
					loose: !1,
					text: s,
					tokens: []
				}), i.raw += r;
			}
			let s = i.items.at(-1);
			if (s) s.raw = s.raw.trimEnd(), s.text = s.text.trimEnd();
			else return;
			i.raw = i.raw.trimEnd();
			for (let e = 0; e < i.items.length; e++) if (this.lexer.state.top = !1, i.items[e].tokens = this.lexer.blockTokens(i.items[e].text, []), !i.loose) {
				let t = i.items[e].tokens.filter((e) => e.type === "space");
				i.loose = t.length > 0 && t.some((e) => this.rules.other.anyLine.test(e.raw));
			}
			if (i.loose) for (let e = 0; e < i.items.length; e++) i.items[e].loose = !0;
			return i;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) return {
			type: "html",
			block: !0,
			raw: t[0],
			pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
			text: t[0]
		};
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			let e = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: t[0],
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let t = this.rules.block.table.exec(e);
		if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
		let n = t_(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
			type: "table",
			raw: t[0],
			header: [],
			align: [],
			rows: []
		};
		if (n.length === r.length) {
			for (let e of r) this.rules.other.tableAlignRight.test(e) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(e) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(e) ? a.align.push("left") : a.align.push(null);
			for (let e = 0; e < n.length; e++) a.header.push({
				text: n[e],
				tokens: this.lexer.inline(n[e]),
				header: !0,
				align: a.align[e]
			});
			for (let e of i) a.rows.push(t_(e, a.header.length).map((e, t) => ({
				text: e,
				tokens: this.lexer.inline(e),
				header: !1,
				align: a.align[t]
			})));
			return a;
		}
	}
	lheading(e) {
		let t = this.rules.block.lheading.exec(e);
		if (t) return {
			type: "heading",
			raw: t[0],
			depth: t[2].charAt(0) === "=" ? 1 : 2,
			text: t[1],
			tokens: this.lexer.inline(t[1])
		};
	}
	paragraph(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let e = t[1].charAt(t[1].length - 1) === "\n" ? t[1].slice(0, -1) : t[1];
			return {
				type: "paragraph",
				raw: t[0],
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	text(e) {
		let t = this.rules.block.text.exec(e);
		if (t) return {
			type: "text",
			raw: t[0],
			text: t[0],
			tokens: this.lexer.inline(t[0])
		};
	}
	escape(e) {
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		let t = this.rules.inline.link.exec(e);
		if (t) {
			let e = t[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(e)) {
				if (!this.rules.other.endAngleBracket.test(e)) return;
				let t = n_(e.slice(0, -1), "\\");
				if ((e.length - t.length) % 2 == 0) return;
			} else {
				let e = r_(t[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let n = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + e;
					t[2] = t[2].substring(0, e), t[0] = t[0].substring(0, n).trim(), t[3] = "";
				}
			}
			let n = t[2], r = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(n);
				e && (n = e[1], r = e[3]);
			} else r = t[3] ? t[3].slice(1, -1) : "";
			return n = n.trim(), this.rules.other.startAngleBracket.test(n) && (n = this.options.pedantic && !this.rules.other.endAngleBracket.test(e) ? n.slice(1) : n.slice(1, -1)), i_(t, {
				href: n && n.replace(this.rules.inline.anyPunctuation, "$1"),
				title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
			}, t[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n;
		if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
			let e = t[(n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
			if (!e) {
				let e = n[0].charAt(0);
				return {
					type: "text",
					raw: e,
					text: e
				};
			}
			return i_(n, e, n[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (r && !(r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) && (!(r[1] || r[2]) || !n || this.rules.inline.punctuation.exec(n))) {
			let n = [...r[0]].length - 1, i, a, o = n, s = 0, c = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
			for (c.lastIndex = 0, t = t.slice(-1 * e.length + n); (r = c.exec(t)) != null;) {
				if (!(i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6])) continue;
				if (a = [...i].length, r[3] || r[4]) {
					o += a;
					continue;
				}
				if ((r[5] || r[6]) && n % 3 && !((n + a) % 3)) {
					s += a;
					continue;
				}
				if ((o -= a) > 0) continue;
				a = Math.min(a, a + o + s);
				let t = [...r[0]][0].length, c = e.slice(0, n + r.index + t + a);
				if (Math.min(n, a) % 2) {
					let e = c.slice(1, -1);
					return {
						type: "em",
						raw: c,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let l = c.slice(2, -2);
				return {
					type: "strong",
					raw: c,
					text: l,
					tokens: this.lexer.inlineTokens(l)
				};
			}
		}
	}
	codespan(e) {
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let e = t[2].replace(this.rules.other.newLineCharGlobal, " "), n = this.rules.other.nonSpaceChar.test(e), r = this.rules.other.startingSpaceChar.test(e) && this.rules.other.endingSpaceChar.test(e);
			return n && r && (e = e.substring(1, e.length - 1)), {
				type: "codespan",
				raw: t[0],
				text: e
			};
		}
	}
	br(e) {
		let t = this.rules.inline.br.exec(e);
		if (t) return {
			type: "br",
			raw: t[0]
		};
	}
	del(e) {
		let t = this.rules.inline.del.exec(e);
		if (t) return {
			type: "del",
			raw: t[0],
			text: t[2],
			tokens: this.lexer.inlineTokens(t[2])
		};
	}
	autolink(e) {
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let e, n;
			if (t[2] === "@") e = t[0], n = "mailto:" + e;
			else {
				let r;
				do
					r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
				while (r !== t[0]);
				e = t[0], n = t[1] === "www." ? "http://" + t[0] : t[0];
			}
			return {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	inlineText(e) {
		let t = this.rules.inline.text.exec(e);
		if (t) {
			let e = this.lexer.state.inRawBlock;
			return {
				type: "text",
				raw: t[0],
				text: t[0],
				escaped: e
			};
		}
	}
}, s_ = class e {
	constructor(e) {
		J(this, "tokens", void 0), J(this, "options", void 0), J(this, "state", void 0), J(this, "tokenizer", void 0), J(this, "inlineQueue", void 0), this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || dp, this.options.tokenizer = this.options.tokenizer || new o_(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			top: !0
		};
		let t = {
			other: X,
			block: pg.normal,
			inline: mg.normal
		};
		this.options.pedantic ? (t.block = pg.pedantic, t.inline = mg.pedantic) : this.options.gfm && (t.block = pg.gfm, t.inline = this.options.breaks ? mg.breaks : mg.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: pg,
			inline: mg
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		return new e(n).inlineTokens(t);
	}
	lex(e) {
		e = e.replace(X.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		for (this.options.pedantic && (e = e.replace(X.tabCharGlobal, "    ").replace(X.spaceLine, "")); e;) {
			let r;
			if (this.options.extensions?.block?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if (r = this.tokenizer.space(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.raw.length === 1 && n !== void 0 ? n.raw += "\n" : t.push(r);
				continue;
			}
			if (r = this.tokenizer.code(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += "\n" + r.raw, n.text += "\n" + r.text, this.inlineQueue.at(-1).src = n.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.fences(e)) || (r = this.tokenizer.heading(e)) || (r = this.tokenizer.hr(e)) || (r = this.tokenizer.blockquote(e)) || (r = this.tokenizer.list(e)) || (r = this.tokenizer.html(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.def(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += "\n" + r.raw, n.text += "\n" + r.raw, this.inlineQueue.at(-1).src = n.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
					href: r.href,
					title: r.title
				});
				continue;
			}
			if ((r = this.tokenizer.table(e)) || (r = this.tokenizer.lheading(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let i = e;
			if (this.options.extensions?.startBlock) {
				let t = 1e400, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1e400 && t >= 0 && (i = e.substring(0, t + 1));
			}
			if (this.state.top && (r = this.tokenizer.paragraph(i))) {
				let a = t.at(-1);
				n && a?.type === "paragraph" ? (a.raw += "\n" + r.raw, a.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : t.push(r), n = i.length !== e.length, e = e.substring(r.raw.length);
			} else if (r = this.tokenizer.text(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += "\n" + r.raw, n.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return this.state.top = !0, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	inlineTokens(e, t = []) {
		let n = e, r = null;
		if (this.tokens.links) {
			let e = Object.keys(this.tokens.links);
			if (e.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null;) e.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
		}
		for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null;) n = n.slice(0, r.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
		for (; (r = this.tokenizer.rules.inline.blockSkip.exec(n)) != null;) n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
		let i = !1, a = "";
		for (; e;) {
			i || (a = ""), i = !1;
			let r;
			if (this.options.extensions?.inline?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if ((r = this.tokenizer.escape(e)) || (r = this.tokenizer.tag(e)) || (r = this.tokenizer.link(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.reflink(e, this.tokens.links)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.type === "text" && n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.emStrong(e, n, a)) || (r = this.tokenizer.codespan(e)) || (r = this.tokenizer.br(e)) || (r = this.tokenizer.del(e)) || (r = this.tokenizer.autolink(e)) || !this.state.inLink && (r = this.tokenizer.url(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let o = e;
			if (this.options.extensions?.startInline) {
				let t = 1e400, n = e.slice(1), r;
				this.options.extensions.startInline.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1e400 && t >= 0 && (o = e.substring(0, t + 1));
			}
			if (r = this.tokenizer.inlineText(o)) {
				e = e.substring(r.raw.length), r.raw.slice(-1) !== "_" && (a = r.raw.slice(-1)), i = !0;
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return t;
	}
}, c_ = class {
	constructor(e) {
		J(this, "options", void 0), J(this, "parser", void 0), this.options = e || dp;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").match(X.notSpaceStart)?.[0], i = e.replace(X.endingNewline, "") + "\n";
		return r ? "<pre><code class=\"language-" + _g(r) + "\">" + (n ? i : _g(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : _g(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return "<hr>\n";
	}
	list(e) {
		let t = e.ordered, n = e.start, r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let i = t ? "ol" : "ul", a = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + i + a + ">\n" + r + "</" + i + ">\n";
	}
	listitem(e) {
		let t = "";
		if (e.task) {
			let n = this.checkbox({ checked: !!e.checked });
			e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + _g(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
				type: "text",
				raw: n + " ",
				text: n + " ",
				escaped: !0
			}) : t += n + " ";
		}
		return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\">";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let t = 0; t < e.header.length; t++) n += this.tablecell(e.header[t]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let t = 0; t < e.rows.length; t++) {
			let i = e.rows[t];
			n = "";
			for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
			r += this.tablerow({ text: n });
		}
		return r &&= `<tbody>${r}</tbody>`, "<table>\n<thead>\n" + t + "</thead>\n" + r + "</table>\n";
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${_g(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, tokens: n }) {
		let r = this.parser.parseInline(n), i = e_(e);
		if (i === null) return r;
		e = i;
		let a = "<a href=\"" + e + "\"";
		return t && (a += " title=\"" + _g(t) + "\""), a += ">" + r + "</a>";
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(r, this.parser.textRenderer));
		let i = e_(e);
		if (i === null) return _g(n);
		e = i;
		let a = `<img src="${e}" alt="${n}"`;
		return t && (a += ` title="${_g(t)}"`), a += ">";
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : _g(e.text);
	}
}, l_ = class {
	strong({ text: e }) {
		return e;
	}
	em({ text: e }) {
		return e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e }) {
		return e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e }) {
		return "" + e;
	}
	image({ text: e }) {
		return "" + e;
	}
	br() {
		return "";
	}
}, u_ = class e {
	constructor(e) {
		J(this, "options", void 0), J(this, "renderer", void 0), J(this, "textRenderer", void 0), this.options = e || dp, this.options.renderer = this.options.renderer || new c_(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new l_();
	}
	static parse(t, n) {
		return new e(n).parse(t);
	}
	static parseInline(t, n) {
		return new e(n).parseInline(t);
	}
	parse(e, t = !0) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = i, t = this.options.extensions.renderers[e.type].call({ parser: this }, e);
				if (t !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"html",
					"paragraph",
					"text"
				].includes(e.type)) {
					n += t || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "space":
					n += this.renderer.space(a);
					continue;
				case "hr":
					n += this.renderer.hr(a);
					continue;
				case "heading":
					n += this.renderer.heading(a);
					continue;
				case "code":
					n += this.renderer.code(a);
					continue;
				case "table":
					n += this.renderer.table(a);
					continue;
				case "blockquote":
					n += this.renderer.blockquote(a);
					continue;
				case "list":
					n += this.renderer.list(a);
					continue;
				case "html":
					n += this.renderer.html(a);
					continue;
				case "paragraph":
					n += this.renderer.paragraph(a);
					continue;
				case "text": {
					let i = a, o = this.renderer.text(i);
					for (; r + 1 < e.length && e[r + 1].type === "text";) i = e[++r], o += "\n" + this.renderer.text(i);
					n += t ? this.renderer.paragraph({
						type: "paragraph",
						raw: o,
						text: o,
						tokens: [{
							type: "text",
							raw: o,
							text: o,
							escaped: !0
						}]
					}) : o;
					continue;
				}
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
	parseInline(e, t = this.renderer) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = this.options.extensions.renderers[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(i.type)) {
					n += e || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "escape":
					n += t.text(a);
					break;
				case "html":
					n += t.html(a);
					break;
				case "link":
					n += t.link(a);
					break;
				case "image":
					n += t.image(a);
					break;
				case "strong":
					n += t.strong(a);
					break;
				case "em":
					n += t.em(a);
					break;
				case "codespan":
					n += t.codespan(a);
					break;
				case "br":
					n += t.br(a);
					break;
				case "del":
					n += t.del(a);
					break;
				case "text":
					n += t.text(a);
					break;
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
}, d_ = (lp = class {
	constructor(e) {
		J(this, "options", void 0), J(this, "block", void 0), this.options = e || dp;
	}
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	provideLexer() {
		return this.block ? s_.lex : s_.lexInline;
	}
	provideParser() {
		return this.block ? u_.parse : u_.parseInline;
	}
}, J(lp, "passThroughHooks", /* @__PURE__ */ new Set([
	"preprocess",
	"postprocess",
	"processAllTokens"
])), lp), f_ = new class {
	constructor(...e) {
		J(this, "defaults", up()), J(this, "options", this.setOptions), J(this, "parse", this.parseMarkdown(!0)), J(this, "parseInline", this.parseMarkdown(!1)), J(this, "Parser", u_), J(this, "Renderer", c_), J(this, "TextRenderer", l_), J(this, "Lexer", s_), J(this, "Tokenizer", o_), J(this, "Hooks", d_), this.use(...e);
	}
	walkTokens(e, t) {
		let n = [];
		for (let r of e) switch (n = n.concat(t.call(this, r)), r.type) {
			case "table": {
				let e = r;
				for (let r of e.header) n = n.concat(this.walkTokens(r.tokens, t));
				for (let r of e.rows) for (let e of r) n = n.concat(this.walkTokens(e.tokens, t));
				break;
			}
			case "list": {
				let e = r;
				n = n.concat(this.walkTokens(e.items, t));
				break;
			}
			default: {
				let e = r;
				this.defaults.extensions?.childTokens?.[e.type] ? this.defaults.extensions.childTokens[e.type].forEach((r) => {
					let i = e[r].flat(1e400);
					n = n.concat(this.walkTokens(i, t));
				}) : e.tokens && (n = n.concat(this.walkTokens(e.tokens, t)));
			}
		}
		return n;
	}
	use(...e) {
		let t = this.defaults.extensions || {
			renderers: {},
			childTokens: {}
		};
		return e.forEach((e) => {
			let n = { ...e };
			if (n.async = this.defaults.async || n.async || !1, e.extensions && (e.extensions.forEach((e) => {
				if (!e.name) throw Error("extension name required");
				if ("renderer" in e) {
					let n = t.renderers[e.name];
					n ? t.renderers[e.name] = function(...t) {
						let r = e.renderer.apply(this, t);
						return r === !1 && (r = n.apply(this, t)), r;
					} : t.renderers[e.name] = e.renderer;
				}
				if ("tokenizer" in e) {
					if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
					let n = t[e.level];
					n ? n.unshift(e.tokenizer) : t[e.level] = [e.tokenizer], e.start && (e.level === "block" ? t.startBlock ? t.startBlock.push(e.start) : t.startBlock = [e.start] : e.level === "inline" && (t.startInline ? t.startInline.push(e.start) : t.startInline = [e.start]));
				}
				"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
			}), n.extensions = t), e.renderer) {
				let t = this.defaults.renderer || new c_(this.defaults);
				for (let n in e.renderer) {
					if (!(n in t)) throw Error(`renderer '${n}' does not exist`);
					if (["options", "parser"].includes(n)) continue;
					let r = n, i = e.renderer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n || "";
					};
				}
				n.renderer = t;
			}
			if (e.tokenizer) {
				let t = this.defaults.tokenizer || new o_(this.defaults);
				for (let n in e.tokenizer) {
					if (!(n in t)) throw Error(`tokenizer '${n}' does not exist`);
					if ([
						"options",
						"rules",
						"lexer"
					].includes(n)) continue;
					let r = n, i = e.tokenizer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.tokenizer = t;
			}
			if (e.hooks) {
				let t = this.defaults.hooks || new d_();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r], a = t[r];
					t[r] = d_.passThroughHooks.has(n) ? (e) => {
						if (this.defaults.async) return Promise.resolve(i.call(t, e)).then((e) => a.call(t, e));
						let n = i.call(t, e);
						return a.call(t, n);
					} : (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.hooks = t;
			}
			if (e.walkTokens) {
				let t = this.defaults.walkTokens, r = e.walkTokens;
				n.walkTokens = function(e) {
					let n = [];
					return n.push(r.call(this, e)), t && (n = n.concat(t.call(this, e))), n;
				};
			}
			this.defaults = {
				...this.defaults,
				...n
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return s_.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return u_.parse(e, t ?? this.defaults);
	}
	parseMarkdown(e) {
		return (t, n) => {
			let r = { ...n }, i = {
				...this.defaults,
				...r
			}, a = this.onError(!!i.silent, !!i.async);
			if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (t == null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
			if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
			i.hooks && (i.hooks.options = i, i.hooks.block = e);
			let o = i.hooks ? i.hooks.provideLexer() : e ? s_.lex : s_.lexInline, s = i.hooks ? i.hooks.provideParser() : e ? u_.parse : u_.parseInline;
			if (i.async) return Promise.resolve(i.hooks ? i.hooks.preprocess(t) : t).then((e) => o(e, i)).then((e) => i.hooks ? i.hooks.processAllTokens(e) : e).then((e) => i.walkTokens ? Promise.all(this.walkTokens(e, i.walkTokens)).then(() => e) : e).then((e) => s(e, i)).then((e) => i.hooks ? i.hooks.postprocess(e) : e).catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let e = o(t, i);
				i.hooks && (e = i.hooks.processAllTokens(e)), i.walkTokens && this.walkTokens(e, i.walkTokens);
				let n = s(e, i);
				return i.hooks && (n = i.hooks.postprocess(n)), n;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += "\nPlease report this to https://github.com/markedjs/marked.", e) {
				let e = "<p>An error occurred:</p><pre>" + _g(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
}();
function Z(e, t) {
	return f_.parse(e, t);
}
Z.options = Z.setOptions = function(e) {
	return f_.setOptions(e), Z.defaults = f_.defaults, fp(Z.defaults), Z;
}, Z.getDefaults = up, Z.defaults = dp, Z.use = function(...e) {
	return f_.use(...e), Z.defaults = f_.defaults, fp(Z.defaults), Z;
}, Z.walkTokens = function(e, t) {
	return f_.walkTokens(e, t);
}, Z.parseInline = f_.parseInline, Z.Parser = u_, Z.parser = u_.parse, Z.Renderer = c_, Z.TextRenderer = l_, Z.Lexer = s_, Z.lexer = s_.lex, Z.Tokenizer = o_, Z.Hooks = d_, Z.parse = Z, Z.options, Z.setOptions, Z.use, Z.walkTokens, Z.parseInline, u_.parse, s_.lex, o`
  .ha-md-rich {
    font-size: 0.88rem;
    line-height: 1.52;
    word-break: break-word;
  }
  .ha-md-rich h1,
  .ha-md-rich h2,
  .ha-md-rich h3,
  .ha-md-rich h4 {
    margin: 10px 0 4px;
    font-weight: 700;
    line-height: 1.3;
  }
  .ha-md-rich p {
    margin: 0 0 8px;
  }
  .ha-md-rich p:last-child {
    margin-bottom: 0;
  }
  .ha-md-rich ul,
  .ha-md-rich ol {
    margin: 4px 0 8px;
    padding-left: 20px;
  }
  .ha-md-rich blockquote {
    margin: 6px 0;
    padding: 6px 12px;
    border-left: 3px solid var(--accent);
    background: var(--surface-2);
    border-radius: 0 8px 8px 0;
    color: var(--muted);
  }
  .ha-md-rich code {
    font-family: var(--paper-font-code_-_font-family, ui-monospace, SFMono-Regular, monospace);
    font-size: 0.82em;
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--surface-2);
  }
  .ha-md-rich pre {
    margin: 8px 0;
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.28);
    border: 1px solid var(--ha-ui-glass-border);
    overflow-x: auto;
    font-size: 0.8rem;
  }
  .ha-md-rich pre code {
    background: transparent;
    padding: 0;
  }
  .ha-md-rich table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0;
    font-size: 0.82rem;
  }
  .ha-md-rich th,
  .ha-md-rich td {
    padding: 6px 8px;
    border: 1px solid var(--ha-ui-glass-border);
    text-align: left;
  }
  .ha-file-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 1px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 14%, transparent);
    border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
    color: var(--accent);
    font-family: var(--paper-font-code_-_font-family, ui-monospace, monospace);
    font-size: 0.78em;
    cursor: pointer;
    text-decoration: none;
  }
`, o`
    .ha-chat-shell {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .ha-chat-master-detail {
      display: grid;
      grid-template-columns: 320px minmax(0, 1fr);
      min-height: min(68dvh, 720px);
      height: min(74dvh, 780px);
      border-radius: 18px;
      overflow: hidden;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-bg);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    }
    .ha-chat-sidebar {
      display: flex;
      flex-direction: column;
      border-right: 1px solid var(--ha-ui-glass-border);
      background: var(--surface-1, var(--ha-ui-glass-bg));
      min-height: 0;
    }
    .ha-chat-sidebar-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 14px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-sidebar-search {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px 10px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-sidebar-search input {
      width: 100%;
      box-sizing: border-box;
      border-radius: 10px;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--surface-2, rgba(255, 255, 255, 0.04));
      color: var(--primary-text-color);
      padding: 7px 10px;
      font: inherit;
      font-size: 0.82rem;
    }
    .ha-chat-sidebar-search input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, Highlight);
      outline-offset: 2px;
      border-color: color-mix(in srgb, var(--accent) 55%, var(--ha-ui-glass-border));
    }
    .ha-chat-sidebar-filters {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 0.72rem;
      color: var(--muted);
    }
    .ha-chat-session-list {
      flex: 1 1 auto;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      padding: 6px;
      gap: 4px;
    }
    .ha-chat-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-bottom: 4px;
    }
    .ha-chat-group-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      padding: 6px 8px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--muted);
      font: inherit;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      cursor: pointer;
    }
    .ha-chat-group-head:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.04));
      color: var(--primary-text-color);
    }
    .ha-chat-group-body {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding-left: 2px;
    }
    .ha-chat-session-wrap {
      position: relative;
      display: flex;
      align-items: stretch;
      border-radius: 12px;
      border: 1px solid transparent;
      transition: background 140ms ease, border-color 140ms ease;
    }
    .ha-chat-session-wrap:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.05));
    }
    .ha-chat-session-wrap.active {
      background: color-mix(in srgb, var(--accent) 16%, var(--ha-ui-glass-elevated));
      border-color: color-mix(in srgb, var(--accent) 34%, var(--ha-ui-glass-border));
    }
    .ha-chat-session-item {
      display: flex;
      align-items: center;
      gap: 9px;
      flex: 1 1 auto;
      min-width: 0;
      text-align: left;
      padding: 8px 10px;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
    }
    .ha-chat-avatar {
      position: relative;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      font-size: 0.76rem;
      font-weight: 700;
      background: color-mix(in srgb, var(--accent) 20%, var(--surface-2));
      color: var(--primary-text-color);
    }
    .ha-chat-avatar-dot {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--pos, #22c55e);
      border: 2px solid var(--surface-1, var(--ha-ui-glass-bg));
    }
    .ha-chat-session-content {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1 1 auto;
      min-width: 0;
    }
    .ha-chat-session-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      min-width: 0;
    }
    .ha-chat-session-title {
      font-size: 0.84rem;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ha-chat-session-sub {
      font-size: 0.72rem;
      color: var(--muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ha-chat-session-actions {
      display: none;
      align-items: center;
      gap: 2px;
      padding-right: 4px;
      flex-shrink: 0;
    }
    .ha-chat-session-wrap:hover .ha-chat-session-actions,
    .ha-chat-session-wrap:focus-within .ha-chat-session-actions,
    .ha-chat-session-wrap.active .ha-chat-session-actions {
      display: flex;
    }
    .ha-chat-mini-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: none;
      background: transparent;
      color: var(--muted);
      cursor: pointer;
      font-size: 0.74rem;
      padding: 0;
    }
    .ha-chat-mini-btn:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.1));
      color: var(--primary-text-color);
    }
    .ha-chat-mini-btn.danger:hover {
      color: var(--neg);
    }
    .ha-chat-detail {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
    }
    .ha-chat-detail-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 14px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-elevated);
      flex-wrap: wrap;
    }
    .ha-chat-readonly-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 14px;
      font-size: 0.76rem;
      color: var(--warn, #f59e0b);
      background: color-mix(in srgb, var(--warn, #f59e0b) 10%, transparent);
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-detail-body {
      flex: 1 1 auto;
      overflow-y: auto;
      padding: 12px 14px;
      min-height: 0;
    }
    .ha-chat-detail-foot {
      padding: 10px 12px;
      border-top: 1px solid var(--ha-ui-glass-border);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .ha-chat-toolbar {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 0.74rem;
    }
    .ha-chat-back-btn {
      display: none;
    }
    @media (max-width: 780px) {
      .ha-chat-master-detail {
        grid-template-columns: 1fr;
        height: calc(100dvh - 180px - env(safe-area-inset-bottom, 0px));
        min-height: 440px;
      }
      .ha-chat-master-detail.show-detail .ha-chat-sidebar {
        display: none;
      }
      .ha-chat-master-detail:not(.show-detail) .ha-chat-detail {
        display: none;
      }
      .ha-chat-back-btn {
        display: inline-flex;
      }
      .ha-chat-session-actions {
        display: flex;
      }
    }
    .ha-chat-feed {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 58vh;
      overflow-y: auto;
      padding: 4px 2px;
    }
    .ha-chat-detail-body .ha-chat-feed {
      max-height: none;
      height: 100%;
    }
    .ha-chat-msg {
      max-width: min(88%, 720px);
      padding: 11px 14px;
      border-radius: 16px;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-bg);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
      animation: ha-tab-enter 200ms var(--ha-ui-spring) both;
    }
    .ha-chat-msg.user {
      align-self: flex-end;
      background: color-mix(in srgb, var(--accent) 18%, var(--ha-ui-glass-elevated));
      border-color: color-mix(in srgb, var(--accent) 34%, var(--ha-ui-glass-border));
      border-bottom-right-radius: 5px;
    }
    .ha-chat-msg.assistant {
      align-self: flex-start;
      border-bottom-left-radius: 5px;
    }
    .ha-chat-msg.system {
      align-self: center;
      max-width: 100%;
      font-size: 0.78rem;
      color: var(--muted);
    }
    .ha-chat-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.72rem;
      color: var(--muted);
      margin-bottom: 5px;
    }
    .ha-chat-time {
      font-size: 0.68rem;
      color: var(--muted);
      text-align: right;
      margin-top: 5px;
      opacity: 0.78;
    }
    @keyframes ha-blink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .ha-stream-cursor {
      display: inline-block;
      width: 7px;
      height: 14px;
      margin-left: 2px;
      vertical-align: text-bottom;
      border-radius: 2px;
      background: var(--accent);
      animation: ha-blink 900ms steps(1) infinite;
    }
    .ha-steps-card,
    .ha-tool-group {
      margin-top: 8px;
      padding: 8px 10px;
      border-radius: 12px;
      background: var(--surface-2);
      border: 1px solid var(--ha-ui-glass-border);
      font-size: 0.8rem;
    }
    .ha-step-row {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 3px 0;
    }
    .ha-diff-block {
      margin-top: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      background: rgba(0, 0, 0, 0.25);
      border: 1px solid var(--ha-ui-glass-border);
      font-family: var(--paper-font-code_-_font-family, ui-monospace, monospace);
      font-size: 0.76rem;
      white-space: pre-wrap;
      overflow-x: auto;
    }
    .ha-quick-replies {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .ha-chat-composer {
      display: flex;
      gap: 8px;
      align-items: flex-end;
      padding: 8px;
      border-radius: 16px;
      background: var(--ha-ui-glass-elevated);
      border: 1px solid var(--ha-ui-glass-border);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    }
    .ha-chat-input {
      flex: 1 1 auto;
      min-height: 40px;
      max-height: 150px;
      resize: vertical;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.88rem;
      padding: 6px 8px;
    }
    .ha-chat-input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, Highlight);
      outline-offset: 2px;
      border-radius: 6px;
    }
  `;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/styles.js
var p_ = o`
  .ha-cfg-appearance-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 9px 14px;
    margin-bottom: 12px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-glass-border);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
  }
  .ha-cfg-appearance-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .ha-cfg-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ha-cfg-label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ha-cfg-label {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .ha-cfg-req {
    color: var(--neg);
    margin-left: 3px;
    font-weight: 700;
  }
  .ha-cfg-info-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    border-radius: 50%;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--muted);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
    transition: border-color 150ms ease, color 150ms ease, background 150ms ease;
  }
  .ha-cfg-info-btn:hover,
  .ha-cfg-info-btn.active {
    border-color: var(--accent);
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 14%, transparent);
  }
  .ha-cfg-info-btn:focus-visible,
  .ha-cfg-pill-opt:focus-visible,
  .ha-cfg-menu-card:focus-visible,
  .ha-cfg-input:focus-visible,
  .ha-cfg-select:focus-visible,
  .ha-cfg-textarea:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-cfg-info-box {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--accent) 8%, var(--surface-2));
    border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--ha-ui-glass-border));
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--primary-text-color);
  }
  .ha-cfg-info-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
  }
  .ha-cfg-input,
  .ha-cfg-select,
  .ha-cfg-textarea {
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 12px;
    border-radius: 10px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.86rem;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ha-cfg-input:focus,
  .ha-cfg-select:focus,
  .ha-cfg-textarea:focus {
    border-color: var(--accent);
  }
  .ha-cfg-input[aria-invalid="true"],
  .ha-cfg-select[aria-invalid="true"],
  .ha-cfg-textarea[aria-invalid="true"] {
    border-color: var(--neg);
  }
  .ha-cfg-toggle-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 11px 13px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    margin-bottom: 12px;
  }
  .ha-cfg-toggle-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .ha-switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    flex-shrink: 0;
    cursor: pointer;
  }
  .ha-switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  .ha-switch-track {
    position: relative;
    display: block;
    width: 44px;
    height: 24px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--muted) 35%, transparent);
    border: 1px solid var(--ha-ui-glass-border);
    transition: background 180ms ease, border-color 180ms ease;
  }
  .ha-switch-track::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.25);
    transition: transform 180ms var(--ha-ui-spring);
  }
  .ha-switch input:checked + .ha-switch-track {
    background: var(--accent);
    border-color: transparent;
  }
  .ha-switch input:checked + .ha-switch-track::after {
    transform: translateX(20px);
  }
  .ha-cfg-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .ha-cfg-pill-opt {
    min-height: var(--faserf-tap-min, 44px);
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--muted);
    border-radius: 10px;
    padding: 7px 14px;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 150ms ease;
  }
  .ha-cfg-pill-opt.active {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 50%, transparent);
  }
  .ha-cfg-range-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .ha-cfg-range-row input[type="range"] {
    flex: 1 1 auto;
    accent-color: var(--accent);
    min-height: var(--faserf-tap-min, 44px);
  }
  .ha-cfg-menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 10px;
  }
  .ha-cfg-menu-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 14px 16px;
    border-radius: 12px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--primary-text-color);
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 160ms ease, transform var(--ha-ui-spring-fast), background 160ms ease;
  }
  .ha-cfg-menu-card:hover {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 6%, var(--surface-2));
    transform: translate3d(0, -1px, 0);
  }
  .ha-cfg-err {
    font-size: 0.77rem;
    color: var(--neg);
    margin-top: 2px;
    font-weight: 500;
  }
  .ha-cfg-err-banner {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--neg) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--neg) 35%, transparent);
    color: var(--neg);
    font-size: 0.82rem;
    margin-bottom: 12px;
  }
  .ha-cfg-saved-banner {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--pos) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--pos) 35%, transparent);
    color: var(--pos);
    font-size: 0.82rem;
    margin-bottom: 12px;
  }
  .ha-cfg-step-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--ha-ui-glass-border);
  }
  .ha-cfg-step-badges {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .ha-cfg-actions {
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--ha-ui-glass-border);
  }
  .ha-cfg-actions-right {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-left: auto;
  }
  @media (prefers-reduced-motion: reduce) {
    .ha-switch-track,
    .ha-switch-track::after,
    .ha-cfg-menu-card,
    .ha-cfg-pill-opt {
      transition: none !important;
    }
  }
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/api.js
function m_(e, t) {
	if (!e) return !1;
	let n = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]);
	for (let r of n) {
		let n = e[r], i = t[r];
		if (n !== i && JSON.stringify(n ?? null) !== JSON.stringify(i ?? null)) return !0;
	}
	return !1;
}
function h_(e) {
	let t = {};
	for (let n of e?.data_schema ?? []) {
		let e = n.description?.suggested_value;
		e === void 0 ? n.default === void 0 ? n.type === "boolean" || n.selector?.boolean !== void 0 ? t[n.name] = !1 : n.selector?.select?.multiple ? t[n.name] = [] : t[n.name] = "" : t[n.name] = n.default : t[n.name] = e;
	}
	return t;
}
function g_(e) {
	return (e?.locale?.language || e?.language || "en").toLowerCase();
}
function __(e, t) {
	return e === "de" || e === "en" ? e : g_(t).startsWith("de") ? "de" : "en";
}
function e1(e, t, n) {
	if (n) return n[`component.${e}.options.${t}`] || n[`component.${e}.config.${t}`];
}
function t1(e, t, n, r = "en") {
	let i = e1(e, `error.${t}`, n);
	if (i) return i;
	let a = {
		cannot_connect: ["Failed to connect.", "Verbindung fehlgeschlagen."],
		invalid_auth: ["Invalid authentication credentials.", "Ungültige Zugangsdaten."],
		unknown: ["Unexpected error occurred.", "Ein unerwarteter Fehler ist aufgetreten."]
	}[t];
	return a ? r === "de" ? a[1] : a[0] : t.replace(/_/g, " ");
}
function n1(e, t, n, r = "en") {
	return t ? e1(e, `abort.${t}`, n) || (t === "already_configured" ? r === "de" ? "Dieser Dienst ist bereits eingerichtet." : "This service is already configured." : t.replace(/_/g, " ")) : r === "de" ? "Der Konfigurationsdialog wurde beendet." : "The configuration flow ended.";
}
async function r1(e, t) {
	if (!e.callWS) return {};
	let n = g_(e) || "en", r = (r) => e.callWS({
		type: "frontend/get_translations",
		category: r,
		integration: t,
		language: n
	}).then((e) => e?.resources ?? {}).catch(() => ({})), [i, a] = await Promise.all([r("options"), r("config")]);
	return {
		...a,
		...i
	};
}
async function i1(e, t, n, r) {
	let i = r?.entries && r.entries.length > 0 ? r.entries : await e.callApi("GET", `config/config_entries/entry?domain=${encodeURIComponent(t)}`);
	if (!i.length) return {
		entries: [],
		flow: null,
		values: {},
		initialValues: {},
		dirty: !1,
		stepHistory: [],
		loading: !1
	};
	let a = i.find((e) => e.entry_id === n) ?? i[0];
	if (a.supports_options === !1) return {
		entries: i,
		selectedEntryId: a.entry_id,
		flow: null,
		values: {},
		initialValues: {},
		dirty: !1,
		stepHistory: [],
		liveTranslations: r?.liveTranslations ?? {},
		loading: !1
	};
	let o = r?.liveTranslations !== void 0 && Object.keys(r.liveTranslations).length > 0 ? Promise.resolve(r.liveTranslations) : r1(e, t), [s, c] = await Promise.all([e.callApi("POST", "config/config_entries/options/flow", { handler: a.entry_id }), o]), l = h_(s);
	return {
		entries: i,
		selectedEntryId: a.entry_id,
		flow: s,
		stepHistory: s.step_id ? [s.step_id] : [],
		values: { ...l },
		initialValues: l,
		dirty: !1,
		liveTranslations: c,
		loading: !1,
		error: ""
	};
}
async function a1(e, t, n, r) {
	let i = r ? o1(r, n) : n;
	return e.callApi("POST", `config/config_entries/options/flow/${t}`, i);
}
function o1(e, t) {
	let n = {}, r = new Map(e.map((e) => [e.name, e]));
	for (let [e, i] of Object.entries(t)) (!r.get(e)?.optional || i !== "" && i != null) && (n[e] = i);
	return n;
}
async function s1(e, t) {
	await e.callApi("POST", `config/config_entries/entry/${encodeURIComponent(t)}/reload`);
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/field-controls.js
function c1(e, t, n) {
	let { field: r, value: i, labelEl: a, infoBtn: o, infoBox: s, errEl: c, invalid: l, onValueChange: u } = e, d = Array.isArray(t) ? t.map((e) => Array.isArray(e) ? [String(e[0]), String(e[1])] : e && typeof e == "object" && "value" in e ? [String(e.value), String(e.label ?? e.value)] : [String(e), String(e)]) : Object.entries(t).map(([e, t]) => [e, String(t)]);
	if (n) {
		let e = Array.isArray(i) ? i.map(String) : [];
		return w`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${a}${o}</div>
        ${s}
        <div class="ha-cfg-pills">
          ${d.map(([t, n]) => {
			let i = e.includes(t);
			return w`
              <button
                type="button"
                class="ha-cfg-pill-opt ${i ? "active" : ""}"
                aria-pressed=${i ? "true" : "false"}
                @click=${() => {
				let n = i ? e.filter((e) => e !== t) : [...e, t];
				u(r.name, n);
			}}
              >
                ${n}
              </button>
            `;
		})}
        </div>
        ${c}
      </div>
    `;
	}
	if (d.length > 0 && d.length <= 4) {
		let e = String(i ?? "");
		return w`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${a}${o}</div>
        ${s}
        <div class="ha-cfg-pills">
          ${d.map(([t, n]) => w`
              <button
                type="button"
                class="ha-cfg-pill-opt ${e === t ? "active" : ""}"
                aria-pressed=${e === t ? "true" : "false"}
                @click=${() => u(r.name, t)}
              >
                ${n}
              </button>
            `)}
        </div>
        ${c}
      </div>
    `;
	}
	return w`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${a}${o}</div>
      ${s}
      <select
        class="ha-cfg-select"
        aria-invalid=${l}
        .value=${String(i ?? "")}
        @change=${(e) => u(r.name, e.target.value)}
      >
        ${d.map(([e, t]) => w`<option value=${e} ?selected=${String(i ?? "") === e}>${t}</option>`)}
      </select>
      ${c}
    </div>
  `;
}
function l1(e) {
	let { field: t, value: n, labelEl: r, infoBtn: i, infoBox: a, errEl: o, invalid: s, de: c, onValueChange: l, opts: u } = e, d = t.selector?.entity?.domain, f = Array.isArray(d) ? d.map(String) : d ? [String(d)] : null, p = Object.keys(u?.hass?.states ?? {}).filter((e) => !f || f.some((t) => e.startsWith(`${t}.`))).sort();
	return w`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${r}${i}</div>
      ${a}
      <select
        class="ha-cfg-select"
        aria-invalid=${s}
        .value=${String(n ?? "")}
        @change=${(e) => l(t.name, e.target.value)}
      >
        <option value="">${c ? "— Entität wählen —" : "— Select Entity —"}</option>
        ${p.map((e) => {
		let t = u?.hass?.states?.[e]?.attributes?.friendly_name;
		return w`<option value=${e} ?selected=${String(n ?? "") === e}>${t ? `${t} (${e})` : e}</option>`;
	})}
      </select>
      ${o}
    </div>
  `;
}
function u1(e, t, n) {
	let { field: r, value: i, infoBtn: a, infoBox: o, errEl: s, invalid: c, onValueChange: l } = e, u = r.selector?.number, d = u?.min ?? r.valueMin, f = u?.max ?? r.valueMax, p = u?.step ?? (r.type === "float" ? .1 : 1), m = u?.unit_of_measurement, h = d !== void 0 && f !== void 0 && f > d, g = Number(i ?? d ?? 0);
	return w`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row"><span class="ha-cfg-label">${t}${m ? ` (${m})` : ""}${n}</span>${a}</div>
      ${o}
      <div class="ha-cfg-range-row">
        ${h ? w`
              <input
                type="range"
                min=${d}
                max=${f}
                step=${p}
                .value=${String(g)}
                @input=${(e) => l(r.name, Number(e.target.value))}
              />
            ` : E}
        <input
          class="ha-cfg-input"
          aria-invalid=${c}
          style=${h ? "max-width:110px" : ""}
          type="number"
          min=${d ?? E}
          max=${f ?? E}
          step=${p}
          .value=${String(i ?? "")}
          @input=${(e) => {
		let t = e.target.value;
		l(r.name, t === "" ? 0 : Number(t));
	}}
        />
      </div>
      ${s}
    </div>
  `;
}
function d1(e) {
	let { field: t, value: n, labelEl: r, infoBtn: i, infoBox: a, errEl: o, invalid: s, de: c, onValueChange: l } = e, u = typeof n == "string" ? n : JSON.stringify(n ?? {}, null, 2), d = !1;
	if (typeof n == "string" && n.trim()) try {
		JSON.parse(n);
	} catch {
		d = !0;
	}
	return w`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${r}${i}</div>
      ${a}
      <textarea
        class="ha-cfg-textarea"
        aria-invalid=${d || s === "true" ? "true" : "false"}
        rows="4"
        .value=${u}
        @change=${(e) => {
		let n = e.target.value;
		try {
			l(t.name, JSON.parse(n));
		} catch {
			l(t.name, n);
		}
	}}
      ></textarea>
      ${d ? w`<div class="ha-cfg-err" role="alert">${c ? "Ungültiges JSON-Format." : "Invalid JSON syntax."}</div>` : E}
      ${o}
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/fields.js
function f1(e) {
	return e.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function p1(e, t, n, r, i) {
	let a = t ? n?.fieldDocs?.steps?.[t] : void 0, o = r && t ? i?.[`component.${r}.options.step.${t}.data.${e}`] || i?.[`component.${r}.config.step.${t}.data.${e}`] : void 0, s = r && t ? i?.[`component.${r}.options.step.${t}.data_description.${e}`] || i?.[`component.${r}.config.step.${t}.data_description.${e}`] : void 0;
	return {
		label: o || a?.data?.[e] || n?.fieldDocs?.flatLabels?.[e] || f1(e),
		description: s || a?.dataDescriptions?.[e] || n?.fieldDocs?.flatDescriptions?.[e] || void 0
	};
}
function m1(e, t, n, r, i) {
	if (!n) return E;
	let a = r === "de", o = i?.meta, s = [`${a ? "Typ" : "Type"}: ${e.type || "custom"}`];
	e.default !== void 0 && e.default !== "" && s.push(`${a ? "Standard" : "Default"}: ${String(e.default)}`);
	let c = e.selector?.number?.min ?? e.valueMin, l = e.selector?.number?.max ?? e.valueMax;
	return (c !== void 0 || l !== void 0) && s.push(`${a ? "Bereich" : "Range"}: ${c ?? "—"} .. ${l ?? "—"}`), w`
    <div class="ha-cfg-info-box">
      <div>${t || (a ? "Keine detaillierte Beschreibung für diese Einstellung hinterlegt." : "No detailed inline description configured for this setting.")}</div>
      <div style="font-size:0.72rem;color:var(--muted);margin-top:5px">${s.join(" • ")}</div>
      <div class="ha-cfg-info-links">
        ${i?.onOpenReadme && o?.readmeConfigSectionId ? w`
              <button
                type="button"
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)"
                @click=${() => i.onOpenReadme?.(o.readmeConfigSectionId)}
              >
                ${a ? "README & Konfig öffnen" : "Open README & Config"}
              </button>
            ` : E}
        ${o?.documentation ? w`
              <a
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)"
                href=${o.documentation}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Docs ↗
              </a>
            ` : E}
      </div>
    </div>
  `;
}
function h1(e, t, n, r) {
	if (!r) return E;
	let i = n === "de" ? "Details & Dokumentation anzeigen" : "Show setting details & documentation";
	return w`
    <button
      type="button"
      class="ha-cfg-info-btn ${t ? "active" : ""}"
      title=${i}
      aria-label=${i}
      aria-expanded=${t ? "true" : "false"}
      @click=${(t) => {
		t.preventDefault(), t.stopPropagation(), r(e);
	}}
    >
      i
    </button>
  `;
}
function g1(e, t, n, r, i, a, o) {
	let s = o?.meta?.domain ?? "", c = __(o?.locale, o?.hass), l = c === "de", { label: u, description: d } = p1(e.name, r, o?.meta, s, n.liveTranslations), f = e.required === !0 && !e.optional ? w`<span class="ha-cfg-req" aria-hidden="true">*</span>` : w``, p = w`<span class="ha-cfg-label">${u}${f}</span>`, m = !!n.openInfoKeys?.[e.name], h = h1(e.name, m, c, o?.onToggleInfo), g = m1(e, d, m, c, o), _ = i ? t1(s, i, n.liveTranslations, c) : void 0, ee = _ ? w`<div class="ha-cfg-err" role="alert">${_}</div>` : E, v = _ ? "true" : "false", y = {
		field: e,
		value: t,
		state: n,
		labelEl: p,
		infoBtn: h,
		infoBox: g,
		errEl: ee,
		invalid: v,
		de: l,
		onValueChange: a,
		opts: o
	};
	if (e.type === "boolean" || e.selector?.boolean !== void 0) return w`
      <div class="ha-cfg-toggle-card">
        <div class="ha-cfg-toggle-top">
          <div style="display:flex;align-items:center;gap:8px;min-width:0">${p}${h}</div>
          <label class="ha-switch">
            <input
              type="checkbox"
              .checked=${!!t}
              aria-label=${u}
              @change=${(t) => a(e.name, t.target.checked)}
            />
            <span class="ha-switch-track"></span>
          </label>
        </div>
        ${g}
        ${ee}
      </div>
    `;
	let b = e.options ?? e.selector?.select?.options;
	if (b) return c1(y, b, e.selector?.select?.multiple);
	if (e.selector?.entity !== void 0 && o?.hass?.states) return l1(y);
	if (e.type === "integer" || e.type === "float" || e.selector?.number) return u1(y, u, f);
	if (e.selector?.object !== void 0) return d1(y);
	if (e.selector?.text?.multiline) return w`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${p}${h}</div>
        ${g}
        <textarea class="ha-cfg-textarea" aria-invalid=${v} rows="3" .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}></textarea>
        ${ee}
      </div>
    `;
	if (e.selector?.time !== void 0 || e.selector?.date !== void 0) return w`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${p}${h}</div>
        ${g}
        <input class="ha-cfg-input" aria-invalid=${v} type=${e.selector?.time === void 0 ? "date" : "time"} .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)} />
        ${ee}
      </div>
    `;
	let te = e.selector?.text?.type, x = te === "password" || /token|password|secret|api_key|passphrase/i.test(e.name), S = !!n.revealedSecrets?.[e.name];
	return w`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${p}${h}</div>
      ${g}
      <div style="display:flex;gap:6px;align-items:center">
        <input class="ha-cfg-input" aria-invalid=${v} type=${x && !S ? "password" : te === "url" || te === "email" ? te : "text"} autocomplete=${x ? "new-password" : "off"}
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)} />
        ${x && o?.onToggleSecret ? w`
              <button type="button" class="ha-ui-btn" style="min-height:var(--faserf-tap-min,44px);padding:8px 12px;font-size:0.76rem;flex-shrink:0"
                @click=${() => o.onToggleSecret?.(e.name)}>
                ${S ? l ? "Verbergen" : "Hide" : l ? "Anzeigen" : "Show"}
              </button>
            ` : E}
      </div>
      ${ee}
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/view.js
function _1(e, t, n, r, i, a, o) {
	let s = a === "de", c = t.menu_options ?? [], l = Array.isArray(c) ? c.map((e) => [e, f1(e)]) : Object.entries(c).map(([e, t]) => [e, String(t)]);
	return w`
    <div class="ha-cfg-step-head">
      <div>
        <strong style="font-size:0.96rem">${r}</strong>
        ${i ? w`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${i}</div>` : E}
      </div>
      ${ms(s ? "Aktion wählen" : "Choose Action", "accent")}
    </div>
    <div class="ha-cfg-menu-grid">
      ${l.map(([r, i]) => {
		let a = function(e, t, n, r, i) {
			return {
				label: t && e1(e, `step.${t}.menu_options.${n}`, i) || r,
				description: t ? e1(e, `step.${t}.menu_option_descriptions.${n}`, i) : void 0
			};
		}(e, t.step_id, r, i, n.liveTranslations);
		return w`
          <button
            type="button"
            class="ha-cfg-menu-card"
            @click=${() => o?.onSelectMenu?.(r)}
          >
            <strong style="font-size:0.9rem">${a.label}</strong>
            <span style="font-size:0.76rem;color:var(--muted)">
              ${a.description || (s ? `${a.label} öffnen →` : `Open ${a.label} step →`)}
            </span>
          </button>
        `;
	})}
    </div>
    ${(n.stepHistory?.length ?? 0) > 1 && o?.onBackStep ? w`
          <div class="ha-cfg-actions">
            <button type="button" class="ha-ui-btn" @click=${o.onBackStep}>
              ← ${s ? "Zurück" : "Back"}
            </button>
          </div>
        ` : E}
  `;
}
function e0(e, t, n, r, i, a, o) {
	let s = __(o?.locale, o?.hass), c = s === "de", l = (e) => {
		o?.onNavigateHa ? o.onNavigateHa(e) : _o(e);
	}, u = tr(a), d = a ? w`
        <div class="ha-cfg-appearance-bar">
          <div class="ha-cfg-appearance-meta">
            <span>${c ? "Darstellung (dieses Gerät)" : "Appearance (this device)"}</span>
          </div>
          <faserf-theme-switch
            .theme=${u.theme}
            .oled=${u.oled}
            @change=${(e) => {
		nr(e.detail.theme, e.detail.oled, {
			root: a,
			persist: !0
		}), a.requestUpdate?.();
	}}
          ></faserf-theme-switch>
        </div>
      ` : E;
	if (t.loading) return w`${d}${_s(4, 54)}`;
	let f = t.entries ?? [];
	if (!f.length) return w`${d}${ec({
		title: c ? "Keine Konfigurationseinträge gefunden" : "No Config Entries Found",
		subtitle: c ? `Richte ${e} unter Einstellungen → Geräte & Dienste ein.` : `Configure ${e} in Home Assistant Settings → Devices & Services.`,
		actionLabel: c ? "HA-Integrationen öffnen" : "Open HA Integrations",
		onAction: () => l(as(e))
	})}`;
	let p = f.find((e) => e.entry_id === t.selectedEntryId) ?? f[0], m = as(e, p.entry_id), h = t.flow, g = h?.data_schema ?? [], _ = h?.step_id ? o?.meta?.fieldDocs?.steps?.[h.step_id] : void 0, ee = function(e, t, n, r) {
		return t ? {
			title: e1(e, `step.${t}.title`, n) || r?.title,
			description: e1(e, `step.${t}.description`, n) || r?.description
		} : r ?? {};
	}(e, h?.step_id, t.liveTranslations, _), v = ee.title || (h?.step_id ? f1(h.step_id) : c ? "Optionen" : "Options"), y = p.state === "loaded" ? c ? "Geladen" : "Loaded" : p.state === "setup_retry" ? c ? "Wiederholen" : "Retrying" : p.state, b = (t.stepHistory?.length ?? 0) > 1 && !!o?.onBackStep, te = typeof window < "u" ? `${window.location.origin}${window.location.pathname}?tab=settings&config_entry=${encodeURIComponent(p.entry_id)}` : `?tab=settings&config_entry=${encodeURIComponent(p.entry_id)}`;
	return w`
    <div class="ha-tab-enter">
      ${d}
      ${hs({
		eyebrow: c ? `Integrationseinstellungen • ${e}` : `Integration Settings • ${e}`,
		value: p.title || e,
		subtitle: `${c ? "Status" : "Entry state"}: ${y}${h?.step_id ? ` • ${c ? "Schritt" : "Step"}: ${v}` : ""}`,
		badge: ms(y, p.state === "loaded" ? "pos" : "warn"),
		actions: w`
          ${o?.onReloadEntry ? w`
                <button
                  type="button"
                  class="ha-ui-btn"
                  ?disabled=${t.reloadingEntry}
                  @click=${() => o.onReloadEntry?.(p.entry_id)}
                >
                  ${t.reloadingEntry ? c ? "Lädt neu…" : "Reloading…" : c ? "Neu laden" : "Reload Entry"}
                </button>
              ` : E}
          ${o?.onCopyDeepLink ? w`
                <button
                  type="button"
                  class="ha-ui-btn"
                  title=${c ? "Direktlink zu diesen Einstellungen kopieren" : "Copy direct link to these settings"}
                  @click=${() => o.onCopyDeepLink?.(te)}
                >
                  ${c ? "Link" : "Copy Link"}
                </button>
              ` : E}
          ${o?.standalone ? E : w`
                <a
                  class="ha-ui-btn"
                  href=${m}
                  target="_top"
                  @click=${(e) => {
			o?.onNavigateHa && (e.preventDefault(), l(m));
		}}
                >
                  ${c ? "HA-Einstellungen ↗" : "HA Settings ↗"}
                </a>
              `}
        `
	})}

      ${f.length > 1 ? w`
            <div class="ha-glass-card">
              <label class="ha-cfg-label" for="ha-cfg-entry">${c ? "Konfigurationseintrag" : "Config Entry"}</label>
              <select
                id="ha-cfg-entry"
                class="ha-cfg-select"
                style="margin-top:6px"
                .value=${p.entry_id}
                @change=${(e) => i(e.target.value)}
              >
                ${f.map((e) => w`<option value=${e.entry_id}>${e.title}</option>`)}
              </select>
            </div>
          ` : E}

      <div class="ha-glass-card">
        ${h?.type === "create_entry" ? ec({
		title: c ? "Einstellungen gespeichert" : "Settings Saved",
		subtitle: c ? "Deine Konfigurationsänderungen wurden übernommen." : "Your configuration changes have been applied.",
		actionLabel: c ? "Optionen erneut öffnen" : "Re-open Options",
		onAction: () => i(p.entry_id)
	}) : h?.type === "show_progress" ? ec({
		title: c ? "Vorgang läuft…" : "Operation In Progress",
		subtitle: h.progress_action ? `${c ? "Schritt" : "Step"}: ${f1(h.progress_action)}` : c ? "Home Assistant wendet diese Einstellung gerade an…" : "Home Assistant is applying this configuration step…",
		actionLabel: c ? "Fortschritt prüfen" : "Check Progress",
		onAction: () => i(p.entry_id)
	}) : h?.type === "abort" ? ec({
		title: c ? "Dialog abgebrochen" : "Options Flow Aborted",
		subtitle: n1(e, h.reason, t.liveTranslations, s),
		actionLabel: c ? "Neu starten" : "Restart Flow",
		onAction: () => i(p.entry_id)
	}) : h?.type === "menu" && h.menu_options ? _1(e, h, t, v, ee.description, s, o) : g.length ? w`
                      <div class="ha-cfg-step-head">
                        <div>
                          <strong style="font-size:0.96rem">${v}</strong>
                          ${ee.description ? w`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${ee.description}</div>` : E}
                        </div>
                        <div class="ha-cfg-step-badges">
                          ${t.dirty ? ms(c ? "Ungespeichert" : "Unsaved", "warn") : E}
                          ${(t.stepHistory?.length ?? 0) > 1 ? ms(`${c ? "Schritt" : "Step"} ${t.stepHistory?.length}`, "accent") : E}
                        </div>
                      </div>
                      ${h?.errors?.base ? w`<div class="ha-cfg-err-banner" role="alert">${t1(e, h.errors.base, t.liveTranslations, s)}</div>` : E}
                      ${g.map((e) => g1(e, t.values[e.name], t, h?.step_id, h?.errors?.[e.name], n, o))}
                      ${t.error ? w`<div class="ha-cfg-err-banner" role="alert">${t.error}</div>` : E}
                      ${t.savedMsg ? w`<div class="ha-cfg-saved-banner">${t.savedMsg}</div>` : E}
                      <div class="ha-cfg-actions">
                        ${b ? w`
                              <button type="button" class="ha-ui-btn" ?disabled=${t.saving} @click=${o.onBackStep}>
                                ← ${c ? "Zurück" : "Back"}
                              </button>
                            ` : E}
                        <div class="ha-cfg-actions-right">
                          <button type="button" class="ha-ui-btn" ?disabled=${t.saving} @click=${() => i(p.entry_id)}>
                            ${c ? "Zurücksetzen" : "Reset"}
                          </button>
                          <button type="button" class="ha-ui-btn primary" ?disabled=${t.saving} @click=${r}>
                            ${t.saving ? c ? "Speichert…" : "Applying…" : c ? "Speichern & weiter" : "Save & Continue"}
                          </button>
                        </div>
                      </div>
                    ` : ec({
		title: c ? "Keine Inline-Optionen verfügbar" : "No Inline Options Available",
		subtitle: c ? "Diese Integration nutzt entitätsbasierte oder Zero-Config-Einstellungen." : "This integration uses entity-based or zero-config settings.",
		actionLabel: c ? "In HA-Einstellungen öffnen" : "Open in HA Settings",
		onAction: () => l(m)
	})}
      </div>
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/controls-styles.js
var t0 = o`
  .ha-filter-bar {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 12px;
  }
  .ha-filter-top {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .ha-search-wrap {
    position: relative;
    flex: 1 1 220px;
    min-width: 0;
  }
  .ha-search-input {
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 12px 9px 34px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    font-size: 0.86rem;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ha-search-input:focus-visible {
    border-color: var(--faserf-accent, var(--accent));
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-search-icon {
    position: absolute;
    left: 11px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
    pointer-events: none;
  }
  .ha-chip-row {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
  }
  .ha-chip-row::-webkit-scrollbar {
    display: none;
  }
  .ha-chip {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text-muted, var(--muted));
    border-radius: 999px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 14px;
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    transition: all 160ms var(--ha-ui-spring);
  }
  .ha-chip.active {
    background: var(--faserf-accent-soft, color-mix(in oklch, var(--accent) 16%, transparent));
    color: var(--faserf-accent-text, var(--accent));
    border-color: color-mix(in oklch, var(--faserf-accent, var(--accent)) 45%, transparent);
  }
  .ha-seg {
    display: inline-flex;
    padding: 3px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    gap: 2px;
  }
  .ha-seg button {
    border: none;
    border-radius: 9px;
    padding: 6px 12px;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 150ms ease, color 150ms ease;
  }
  .ha-seg button.active {
    background: var(--ha-ui-glass-elevated);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
  }
  .ha-prog-track {
    height: 8px;
    border-radius: 999px;
    background: var(--surface-2);
    overflow: hidden;
  }
  .ha-prog-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
    transition: width 320ms var(--ha-ui-spring);
  }
  .ha-prog-fill.pos { background: var(--pos); }
  .ha-prog-fill.warn { background: var(--warn); }
  .ha-prog-fill.neg { background: var(--neg); }

  .ha-table-wrap {
    overflow-x: auto;
    border-radius: 12px;
  }
  .ha-data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }
  .ha-data-table th {
    text-align: left;
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    padding: 9px 10px;
    border-bottom: 1px solid var(--ha-ui-glass-border);
    white-space: nowrap;
  }
  .ha-data-table td {
    padding: 10px;
    border-bottom: 1px solid color-mix(in srgb, var(--ha-ui-glass-border) 65%, transparent);
    vertical-align: middle;
  }
  .ha-data-table tr:last-child td {
    border-bottom: none;
  }
  .ha-data-table tr:hover td {
    background: color-mix(in srgb, var(--surface-2) 60%, transparent);
  }
  .ha-mobile-cards {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-mobile-card {
    padding: 12px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
  }
  @media (min-width: 640px) {
    .ha-mobile-cards {
      display: none;
    }
  }
  @media (max-width: 639px) {
    .ha-table-wrap {
      display: none;
    }
  }

  .ha-drawer-backdrop {
    position: fixed;
    inset: 0;
    z-index: 65;
    background: rgba(0, 0, 0, 0.52);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
  }
  .ha-drawer {
    width: 100%;
    max-height: 88dvh;
    overflow-y: auto;
    overscroll-behavior: contain;
    border-radius: 20px 20px 0 0;
    background: var(--ha-ui-glass-elevated);
    border-top: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-shadow-float);
    padding: 18px 18px calc(18px + env(safe-area-inset-bottom, 0px));
    animation: ha-modal-in 220ms var(--ha-ui-spring) both;
  }
  @media (min-width: 640px) {
    .ha-drawer-backdrop {
      align-items: stretch;
    }
    .ha-drawer {
      width: min(440px, 92vw);
      height: 100%;
      max-height: 100%;
      border-radius: 20px 0 0 20px;
      border-top: none;
      border-left: 1px solid var(--ha-ui-glass-border);
      padding: 20px;
    }
  }

  .ha-pulse {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    color: var(--muted);
  }
  .ha-pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--pos);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--pos) 22%, transparent);
  }
  .ha-pulse-dot.off {
    background: var(--neg);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--neg) 22%, transparent);
  }
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/controls.js
function n0(e) {
	return w`
    <div class="ha-filter-bar">
      <div class="ha-filter-top">
        <div class="ha-search-wrap">
          <svg class="ha-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            class="ha-search-input"
            type="search"
            data-ha-search
            placeholder=${e.placeholder ?? "Search..."}
            .value=${e.query}
            @input=${(t) => e.onQueryChange(t.target.value)}
          />
        </div>
        ${e.countLabel ? ms(e.countLabel, "neutral") : E}
        ${e.rightSlot ?? E}
      </div>
      ${e.chips?.length && e.onChipChange ? w`
            <div class="ha-chip-row" role="tablist">
              ${e.chips.map((t) => w`
                  <button
                    type="button"
                    class="ha-chip ${e.activeChip === t.id ? "active" : ""}"
                    @click=${() => e.onChipChange?.(t.id)}
                  >
                    ${t.label}${t.count === void 0 ? "" : ` (${t.count})`}
                  </button>
                `)}
            </div>
          ` : E}
    </div>
  `;
}
function r0(e, t = "info", n, r, i) {
	return e ? w`
    <div class="ha-toast ${t === "info" ? "" : t}" role="status" aria-live="polite">
      <span>${e}</span>
      <div style="display:flex;align-items:center;gap:6px">
        ${n && r ? w`<button class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem" @click=${r}>${n}</button>` : E}
        ${i ? w`<button class="ha-icon-btn" style="min-width:var(--faserf-tap-min,44px);min-height:var(--faserf-tap-min,44px)" aria-label="Dismiss" @click=${i}>✕</button>` : E}
      </div>
    </div>
  ` : E;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/overview-view-sections.js
function i0(e, t) {
	let n = e.toLowerCase();
	return n === "unavailable" || n === "unknown" || n === "error" || n === "problem" ? "neg" : n === "on" || n === "connected" || n === "ok" || n === "home" || n === "active" ? "pos" : n === "off" || n === "idle" || n === "standby" || n === "not_home" ? "neutral" : t === "update" && n === "on" ? "warn" : "accent";
}
function a0(e) {
	if (e == null) return "—";
	if (typeof e == "object") try {
		return JSON.stringify(e, null, 2);
	} catch {
		return String(e);
	}
	return String(e);
}
async function o0(e, t, n, r, i) {
	if (!e.callService) return;
	let [a] = t.split(".");
	i.onStateChange({ busyEntityId: t });
	try {
		await e.callService(a, n, {
			entity_id: t,
			...r
		}), i.onNotify?.(`Updated ${t}`);
	} catch (e) {
		i.onNotify?.(e instanceof Error ? e.message : String(e), !0);
	} finally {
		i.onStateChange({ busyEntityId: void 0 });
	}
}
function s0(e, t) {
	e && e.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
async function c0(e, t) {
	try {
		await navigator.clipboard?.writeText(e), t.onNotify?.(`Copied ${e}`);
	} catch {
		t.onNotify?.(e);
	}
}
function l0(e, t, n, r, i, a) {
	if (!t || !e.callService || t.state === "unavailable") return E;
	let [o] = n.split(".");
	if (o === "switch" || o === "light" || o === "input_boolean") {
		let r = t.state === "on";
		return w`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void o0(e, n, r ? "turn_off" : "turn_on", {}, a)}
      >
        ${r ? "Turn Off" : "Turn On"}
      </button>
    `;
	}
	if (o === "button" || o === "input_button") return w`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void o0(e, n, "press", {}, a)}
      >
        Press
      </button>
    `;
	if (o === "select" && Array.isArray(t.attributes?.options)) {
		let r = t.attributes.options;
		return w`
      <select
        class="ha-ov-inline-input"
        .value=${t.state}
        ?disabled=${i}
        @change=${(t) => void o0(e, n, "select_option", { option: t.target.value }, a)}
      >
        ${r.map((e) => w`<option value=${e} ?selected=${e === t.state}>${e}</option>`)}
      </select>
    `;
	}
	return o === "number" ? w`
      <input
        class="ha-ov-inline-input"
        type="number"
        min=${Number(t.attributes?.min ?? 0)}
        max=${Number(t.attributes?.max ?? 100)}
        step=${Number(t.attributes?.step ?? 1)}
        .value=${t.state}
        ?disabled=${i}
        @change=${(t) => void o0(e, n, "set_value", { value: Number(t.target.value) }, a)}
      />
    ` : E;
}
function u0(e, t, n, r) {
	return w`
    <div class="ha-ov-kpi-row">
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Entities</div>
        <div class="ha-ov-kpi-val">${e.entities.length}</div>
      </div>
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Devices</div>
        <div class="ha-ov-kpi-val">${t || 1}</div>
      </div>
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Active</div>
        <div class="ha-ov-kpi-val" style="color:var(--pos)">${Math.max(0, e.entities.length - n)}</div>
      </div>
      <div class="ha-ov-kpi" style="cursor:pointer" @click=${() => r.onStateChange({ onlyIssues: !e.onlyIssues })}>
        <div class="ha-hero-eyebrow">${e.onlyIssues ? "Filter: Issues" : "Issues"}</div>
        <div class="ha-ov-kpi-val" style="color:${n ? "var(--warn)" : "var(--muted)"}">${n}</div>
      </div>
    </div>
  `;
}
function d0(e, t, n, r, i) {
	let a = t[n.entity_id], o = n.entity_id.split(".")[0] || "entity", s = String(a?.attributes?.friendly_name || n.name || n.original_name || n.entity_id), c = a ? String(a.state) : "unknown", l = a?.attributes?.unit_of_measurement ? ` ${a.attributes.unit_of_measurement}` : "", u = !!r.expandedEntityIds[n.entity_id], d = Object.entries(a?.attributes ?? {}).filter(([e]) => e !== "friendly_name" && e !== "icon");
	return w`
    <div class="ha-ov-ent-row">
      <div class="ha-ov-ent-main">
        <div class="ha-ov-ent-info" style="cursor:pointer" @click=${(e) => s0(e.currentTarget, n.entity_id)}>
          <div class="ha-ov-ent-name">${s}</div>
          <div class="ha-ov-ent-id">${n.entity_id}</div>
        </div>
        <div class="ha-ov-ent-actions">
          ${e ? l0(e, a, n.entity_id, o, r.busyEntityId === n.entity_id, i) : E}
          ${ms(`${c}${l}`, i0(c, o))}
          <button
            class="ha-ov-inline-btn"
            title="Copy Entity ID"
            @click=${() => void c0(n.entity_id, i)}
          >
            Copy ID
          </button>
          <button
            class="ha-ov-inline-btn"
            title="Open HA History & More Info"
            @click=${(e) => s0(e.currentTarget, n.entity_id)}
          >
            Details
          </button>
          <button
            class="ha-ov-inline-btn"
            title="Inspect Attributes"
            aria-expanded=${u ? "true" : "false"}
            @click=${() => i.onStateChange({ expandedEntityIds: {
		...r.expandedEntityIds,
		[n.entity_id]: !u
	} })}
          >
            ${u ? "Hide Attrs" : `Attrs (${d.length})`}
          </button>
        </div>
      </div>
      ${u ? w`
            <div class="ha-ov-attr-box">
              ${d.length ? w`
                    <div class="ha-ov-attr-grid">
                      ${d.map(([e, t]) => w`
                          <div class="ha-ov-attr-item">
                            <span class="ha-ov-attr-k">${e}</span>
                            <span class="ha-ov-attr-v">${a0(t)}</span>
                          </div>
                        `)}
                    </div>
                  ` : w`<div style="font-size:0.78rem;color:var(--muted)">No extra attributes reported.</div>`}
            </div>
          ` : E}
    </div>
  `;
}
function f0(e, t, n, r, i, a, o) {
	let s = i === "__integration__" ? void 0 : n.devices[i];
	return w`
    <div class="ha-glass-card">
      <div class="ha-ov-dev-head">
        <div>
          <strong style="font-size:0.96rem">${s ? s.name_by_user || s.name || s.model || "Device" : `${t.name} Entities`}</strong>
          <div class="ha-ov-dev-meta">${(s ? [
		s.manufacturer,
		s.model,
		s.sw_version ? `FW ${s.sw_version}` : ""
	].filter(Boolean) : [`${a.length} ungrouped entity(s)`]).join(" • ") || "Integration Device"}</div>
        </div>
        ${ms(`${a.length} entities`, "neutral")}
      </div>
      <div class="ha-ov-ent-list">
        ${a.map((t) => d0(e, r, t, n, o))}
      </div>
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/overview-view.js
var p0 = o`
  .ha-ov-kpi-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 8px;
    margin-bottom: 12px;
  }
  .ha-ov-kpi {
    padding: 12px 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-ov-kpi-val {
    font-size: 1.35rem;
    font-weight: 800;
    line-height: 1.15;
    margin-top: 4px;
    font-variant-numeric: tabular-nums;
  }
  .ha-ov-dev-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    flex-wrap: wrap;
    padding-bottom: 10px;
    margin-bottom: 8px;
    border-bottom: 1px solid var(--faserf-border, var(--border));
  }
  .ha-ov-dev-meta {
    font-size: 0.76rem;
    color: var(--faserf-text-muted, var(--muted));
    margin-top: 2px;
  }
  .ha-ov-ent-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ha-ov-ent-row {
    border-radius: var(--faserf-radius-sm, 10px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
    padding: 10px 12px;
    transition: border-color 150ms ease;
  }
  .ha-ov-ent-row:hover {
    border-color: color-mix(in oklch, var(--faserf-accent, var(--accent)) 45%, var(--faserf-border, var(--border)));
  }
  .ha-ov-ent-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }
  .ha-ov-ent-info {
    min-width: 0;
    flex: 1 1 200px;
  }
  .ha-ov-ent-name {
    font-size: 0.87rem;
    font-weight: 600;
    color: var(--primary-text-color);
    word-break: break-word;
  }
  .ha-ov-ent-id {
    font-size: 0.73rem;
    color: var(--muted);
    font-family: var(--ha-font-family-code, ui-monospace, monospace);
    word-break: break-all;
  }
  .ha-ov-ent-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .ha-ov-attr-box {
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px dashed var(--faserf-border, var(--border));
  }
  .ha-ov-attr-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
    gap: 6px 12px;
    font-size: 0.78rem;
  }
  .ha-ov-attr-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 6px 8px;
    border-radius: 8px;
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    min-width: 0;
  }
  .ha-ov-attr-k {
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--faserf-text-muted, var(--muted));
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
  .ha-ov-attr-v {
    font-size: 0.78rem;
    color: var(--faserf-text, var(--primary-text-color));
    word-break: break-word;
    white-space: pre-wrap;
  }
  .ha-ov-inline-btn {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    border-radius: 8px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 12px;
    font: inherit;
    font-size: 0.76rem;
    font-weight: 600;
    cursor: pointer;
  }
  .ha-ov-inline-btn:hover {
    border-color: var(--faserf-accent, var(--accent));
    color: var(--faserf-accent-text, var(--accent));
  }
  .ha-ov-inline-input {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    border-radius: 8px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 4px 10px;
    font: inherit;
    font-size: 0.78rem;
    max-width: 150px;
  }
`;
async function m0(e, t) {
	if (!e.callWS) return {
		entities: Object.keys(e.states ?? {}).filter((e) => e.includes(t)).map((e) => ({
			entity_id: e,
			platform: t
		})),
		devices: {},
		loading: !1
	};
	let [n, r] = await Promise.all([e.callWS({ type: "config/entity_registry/list" }), e.callWS({ type: "config/device_registry/list" })]), i = {}, a = /* @__PURE__ */ new Set();
	for (let e of r ?? []) i[e.id] = e, e.identifiers?.some(([e]) => e === t) && a.add(e.id);
	return {
		entities: (n ?? []).filter((e) => !e.disabled_by && (e.platform === t || (e.device_id ? a.has(e.device_id) : !1))),
		devices: i,
		loading: !1,
		error: ""
	};
}
function h0(e, t, n, r, i) {
	if (n.loading && !n.entities.length) return w`<div class="ha-tab-enter">${i?.headerSlot ?? E}${gs(3, 92)}</div>`;
	if (n.error) return ec({
		title: "Could not load integration entities",
		subtitle: n.error,
		actionLabel: "Retry",
		onAction: r.onReload
	});
	let a = e?.states ?? {}, o = n.query.trim().toLowerCase(), s = /* @__PURE__ */ new Set(), c = 0;
	for (let e of n.entities) {
		let t = e.entity_id.split(".")[0] || "entity";
		s.add(t);
		let n = a[e.entity_id]?.state ?? "unknown";
		(n === "unavailable" || n === "unknown") && c++;
	}
	let l = n.entities.filter((e) => {
		let t = e.entity_id.split(".")[0] || "entity";
		if (n.platformFilter !== "all" && t !== n.platformFilter) return !1;
		let r = a[e.entity_id], i = r?.state ?? "unknown";
		if (n.onlyIssues && i !== "unavailable" && i !== "unknown") return !1;
		if (!o) return !0;
		let s = String(r?.attributes?.friendly_name || e.name || e.original_name || "").toLowerCase();
		return e.entity_id.toLowerCase().includes(o) || s.includes(o) || i.toLowerCase().includes(o);
	}), u = /* @__PURE__ */ new Map();
	for (let e of l) {
		let t = e.device_id || "__integration__", n = u.get(t) ?? [];
		n.push(e), u.set(t, n);
	}
	let d = [{
		id: "all",
		label: "All",
		count: n.entities.length
	}, ...Array.from(s).sort().map((e) => ({
		id: e,
		label: e.replace(/_/g, " "),
		count: n.entities.filter((t) => t.entity_id.startsWith(`${e}.`)).length
	}))], f = new Set(n.entities.map((e) => e.device_id).filter(Boolean)).size;
	return w`
    <div class="ha-tab-enter">
      ${i?.headerSlot ?? hs({
		eyebrow: t.domain,
		value: t.name,
		subtitle: `v${t.version} • ${n.entities.length} entities across ${f || 1} device(s)`,
		badge: ms(c === 0 ? "Healthy" : `${c} Attention`, c === 0 ? "pos" : "warn"),
		actions: w`
          <button class="ha-ui-btn" @click=${r.onReload}>Refresh</button>
          ${r.onOpenSettings ? w`<button class="ha-ui-btn primary" @click=${r.onOpenSettings}>Settings</button>` : E}
        `
	})}

      ${u0(n, f, c, r)}

      ${i?.connectorsSlot ?? E}

      ${i?.beforeDevicesSlot ?? E}

      ${n0({
		query: n.query,
		placeholder: "Search entities, states, or IDs...",
		onQueryChange: (e) => r.onStateChange({ query: e }),
		chips: d,
		activeChip: n.platformFilter,
		onChipChange: (e) => r.onStateChange({ platformFilter: e })
	})}

      ${l.length ? Array.from(u.entries()).map(([i, o]) => f0(e, t, n, a, i, o, r)) : ec({
		title: n.entities.length ? "No matching entities" : "No entities registered yet",
		subtitle: n.entities.length ? "Try clearing the search query or platform filter." : `Configure ${t.name} in Settings to add devices and entities.`,
		actionLabel: n.entities.length ? "Clear Filters" : r.onOpenSettings ? "Open Settings" : void 0,
		onAction: n.entities.length ? () => r.onStateChange({
			query: "",
			platformFilter: "all",
			onlyIssues: !1
		}) : r.onOpenSettings
	})}

      ${i?.afterDevicesSlot ?? E}
    </div>
  `;
}
// ../../repo-template/frontend-template/pwa-core/dist/offline-queue.js
var g0 = [
	"/auth/",
	"/health",
	"logs/client",
	"telemetry"
];
function _0() {
	return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `faserf-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function ev(e, t) {
	typeof globalThis.window?.dispatchEvent == "function" && typeof CustomEvent == "function" && globalThis.window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
var tv = class {
	constructor(e = {}) {
		this.isFlushing = !1, this.lastDecision = null, this.lastDecisionTime = 0;
		let t = e.appId || "default";
		this.storageKey = `faserf_offline_queue:${t}`, this.maxItems = e.maxItems ?? 50, this.maxRetentionMs = e.maxRetentionMs ?? 3e5, this.baseBackoffMs = e.baseBackoffMs ?? 5e3, this.maxBackoffMs = e.maxBackoffMs ?? 3e5, this.decisionCooldownMs = e.decisionCooldownMs ?? 12e4, this.excludePatterns = e.excludePatterns ?? g0;
	}
	read() {
		try {
			let e = globalThis.localStorage?.getItem(this.storageKey);
			if (!e) return [];
			let t = JSON.parse(e);
			return Array.isArray(t) ? t : [];
		} catch {
			return [];
		}
	}
	write(e) {
		try {
			globalThis.localStorage?.setItem(this.storageKey, JSON.stringify(e));
		} catch {}
	}
	getAll() {
		return this.read();
	}
	count() {
		return this.read().length;
	}
	enqueue(e) {
		let t = e.method.toUpperCase();
		if (t !== "POST" && t !== "PUT" && t !== "PATCH" && t !== "DELETE" || e.silent || e.isRetry || this.excludePatterns.some((t) => typeof t == "string" ? e.url.includes(t) : t.test(e.url))) return null;
		let n = this.read();
		if (n.length >= this.maxItems) return null;
		let r = e.data;
		if (typeof r == "string") try {
			r = JSON.parse(r);
		} catch {}
		let i = {
			id: _0(),
			url: e.url,
			method: t,
			data: r,
			params: e.params,
			headers: e.headers,
			timestamp: Date.now(),
			retries: 0,
			extendedRetention: !1
		};
		return n.push(i), this.write(n), ev("faserf:offline-queue-updated", {
			count: n.length,
			storageKey: this.storageKey
		}), i.id;
	}
	remove(e) {
		let t = this.read().filter((t) => t.id !== e);
		this.write(t), ev("faserf:offline-queue-updated", {
			count: t.length,
			storageKey: this.storageKey
		});
	}
	clear() {
		this.write([]), ev("faserf:offline-queue-updated", {
			count: 0,
			storageKey: this.storageKey
		});
	}
	extendRetention(e) {
		let t = this.read(), n = t.find((t) => t.id === e);
		n && (n.extendedRetention = !0, this.write(t));
	}
	incrementRetry(e, t = Date.now()) {
		let n = this.read(), r = n.find((t) => t.id === e);
		r && (r.retries = (r.retries || 0) + 1, r.lastAttempt = t, this.write(n), ev("faserf:offline-queue-updated", {
			count: n.length,
			storageKey: this.storageKey
		}));
	}
	recordUserDecision(e, t = Date.now()) {
		this.lastDecision = e, this.lastDecisionTime = t;
	}
	getCachedDecision(e = Date.now()) {
		return this.lastDecision && e - this.lastDecisionTime < this.decisionCooldownMs ? this.lastDecision : null;
	}
	checkExpired(e = Date.now()) {
		let t = this.read(), n = [], r = !1, i = t.map((t) => {
			if (t.extendedRetention) return t;
			if (e - t.timestamp >= this.maxRetentionMs && !t.prompted) {
				let i = this.getCachedDecision(e);
				if (i === "keep") return r = !0, {
					...t,
					extendedRetention: !0,
					prompted: !0
				};
				if (i === "discard") return r = !0, null;
				r = !0;
				let a = {
					...t,
					prompted: !0
				};
				return n.push(a), a;
			}
			return t;
		}).filter((e) => e !== null);
		r && (this.write(i), ev("faserf:offline-queue-updated", {
			count: i.length,
			storageKey: this.storageKey
		}));
		for (let e of n) ev("faserf:offline-action-expired", {
			id: e.id,
			url: e.url,
			method: e.method,
			timestamp: e.timestamp
		});
		return n;
	}
	async flush(e, t = Date.now()) {
		let n = {
			total: 0,
			succeeded: 0,
			discarded: 0,
			deferred: 0,
			abortedOffline: !1
		};
		if (this.isFlushing) return n;
		this.isFlushing = !0;
		try {
			let r = this.read();
			if (n.total = r.length, r.length === 0) return n;
			for (let i of r) {
				let r = i.retries || 0, a = i.lastAttempt ?? i.timestamp, o = Math.min(this.baseBackoffMs * 2 ** r, this.maxBackoffMs);
				if (r > 0 && t - a < o) n.deferred += 1;
				else try {
					let t = await e(i), r = typeof t == "object" && t && "status" in t ? t.status : void 0;
					if (typeof r == "number" && r >= 400) throw Object.assign(/* @__PURE__ */ Error(`HTTP ${r}`), { status: r });
					this.remove(i.id), n.succeeded += 1, ev("faserf:data-synchronized", {
						id: i.id,
						url: i.url,
						method: i.method
					});
				} catch (e) {
					this.incrementRetry(i.id, t);
					let r = nv(e);
					if (r === 502 || r === 503 || r === 504 || rv(e)) {
						n.abortedOffline = !0;
						break;
					}
					r !== null && r >= 400 && r < 500 && r !== 401 && r !== 408 && r !== 429 ? (this.remove(i.id), n.discarded += 1) : n.deferred += 1;
				}
			}
			return n;
		} finally {
			this.isFlushing = !1;
		}
	}
};
function nv(e) {
	if (typeof e == "object" && e) {
		let t = e;
		if (typeof t.status == "number") return t.status;
		if (typeof t.response?.status == "number") return t.response.status;
	}
	return null;
}
function rv(e) {
	return e instanceof Error ? e.code === "ERR_NETWORK" || e.name === "TypeError" || /network error|failed to fetch|load failed/i.test(e.message) : !1;
}
// ../../repo-template/frontend-template/pwa-core/dist/network-supervisor.js
var iv = class {
	constructor(e = {}) {
		this.listeners = /* @__PURE__ */ new Set(), this.status = "online", this.isRetrying = !1, this.lastError = null, this.tickTimer = null, this.started = !1, this.handleOnline = () => {
			this.checkNow();
		}, this.handleOffline = () => {
			this.markOffline("Browser reported offline");
		}, this.initialIntervalSec = e.initialIntervalSec ?? 15, this.maxIntervalSec = e.maxIntervalSec ?? 60, this.stepSec = e.stepSec ?? 15, this.healthUrl = e.healthUrl, this.reloadOnReconnect = e.reloadOnReconnect ?? !1, this.customProbe = e.probe, this.retryIntervalSec = this.initialIntervalSec, this.secondsToRetry = this.initialIntervalSec, e.onStatusChange && this.listeners.add(e.onStatusChange), e.onReconnect && (this.onReconnectCb = e.onReconnect), globalThis.navigator !== void 0 && globalThis.navigator.onLine === !1 && (this.status = "offline");
	}
	getSnapshot() {
		return {
			status: this.status,
			isRetrying: this.isRetrying,
			secondsToRetry: this.secondsToRetry,
			retryIntervalSec: this.retryIntervalSec,
			lastError: this.lastError
		};
	}
	subscribe(e) {
		return this.listeners.add(e), e(this.getSnapshot()), () => {
			this.listeners.delete(e);
		};
	}
	emit() {
		let e = this.getSnapshot();
		for (let t of this.listeners) t(e);
	}
	start() {
		this.started || (this.started = !0, globalThis.window?.addEventListener("online", this.handleOnline), globalThis.window?.addEventListener("offline", this.handleOffline), this.status === "offline" && this.ensureTimer());
	}
	stop() {
		this.started && (this.started = !1, globalThis.window?.removeEventListener("online", this.handleOnline), globalThis.window?.removeEventListener("offline", this.handleOffline), this.clearTimer());
	}
	markOffline(e = "Server unreachable") {
		this.status = "offline", this.lastError = e, this.emit(), this.ensureTimer();
	}
	markOnline() {
		let e = this.status !== "online";
		this.status = "online", this.lastError = null, this.isRetrying = !1, this.retryIntervalSec = this.initialIntervalSec, this.secondsToRetry = this.initialIntervalSec, this.clearTimer(), this.emit(), e && (this.onReconnectCb?.(), this.reloadOnReconnect && typeof globalThis.window?.location?.reload == "function" && globalThis.window.location.reload());
	}
	async checkNow() {
		if (this.isRetrying) return this.status === "online";
		this.isRetrying = !0, this.status = "connecting", this.emit();
		try {
			return await this.executeProbe() ? (this.markOnline(), !0) : (this.scheduleNextRetry("Health check returned non-OK"), !1);
		} catch (e) {
			return this.scheduleNextRetry(e instanceof Error ? e.message : "Health probe failed"), !1;
		} finally {
			this.isRetrying = !1, this.emit();
		}
	}
	async executeProbe() {
		return this.customProbe ? this.customProbe() : this.healthUrl ? (await fetch(this.healthUrl, {
			method: "GET",
			cache: "no-store"
		})).ok : globalThis.navigator === void 0 || globalThis.navigator.onLine;
	}
	scheduleNextRetry(e) {
		this.status = "offline", this.lastError = e, this.retryIntervalSec = Math.min(this.retryIntervalSec + this.stepSec, this.maxIntervalSec), this.secondsToRetry = this.retryIntervalSec, this.ensureTimer();
	}
	ensureTimer() {
		this.tickTimer === null && this.started && (this.tickTimer = setInterval(() => {
			this.status === "online" ? this.clearTimer() : this.secondsToRetry <= 1 ? (this.secondsToRetry = this.retryIntervalSec, this.checkNow()) : (--this.secondsToRetry, this.emit());
		}, 1e3));
	}
	clearTimer() {
		this.tickTimer !== null && (clearInterval(this.tickTimer), this.tickTimer = null);
	}
}, av = class {
	constructor(e = {}) {
		this.startupTimer = null, this.recoveryTimer = null, this.memoryTimer = null, this.longTaskObserver = null, this.battery = null, this.batteryHandler = null, this.started = !1, this.storageKey = e.storageKey ?? "faserf_perf_mode", this.startupGraceMs = e.startupGraceMs ?? 2500, this.cooldownOnMs = e.cooldownOnMs ?? 15e3, this.cooldownOffMs = e.cooldownOffMs ?? 18e4, this.memoryPollMs = e.memoryPollMs ?? 1e4, this.className = e.className ?? "faserf-low-perf", this.onChange = e.onChange, this.preference = e.initialPreference ?? this.loadPreference(), this.lastSwitchAt = Date.now() - this.cooldownOffMs;
	}
	loadPreference() {
		try {
			let e = globalThis.localStorage?.getItem(this.storageKey);
			if (e === "intelligent" || e === "always-on" || e === "always-off") return e;
		} catch {}
		return "intelligent";
	}
	getPreference() {
		return this.preference;
	}
	setPreference(e) {
		this.preference = e;
		try {
			globalThis.localStorage?.setItem(this.storageKey, e);
		} catch {}
		this.started && (this.stop(), this.start());
	}
	reportFrameDelta(e) {
		this.preference === "intelligent" && e > 20 && this.applyMode(!0, `frame delta ${Math.round(e)}ms > 20ms threshold`);
	}
	getRecommendedShaderScale() {
		return this.isActive() ? .2 : .35;
	}
	isActive() {
		return !!globalThis.document?.documentElement?.classList.contains(this.className);
	}
	evaluateStaticResources() {
		let e = globalThis.navigator;
		if (e) {
			if (typeof e.hardwareConcurrency == "number" && e.hardwareConcurrency > 0 && e.hardwareConcurrency <= 4) return "limited CPU cores detected";
			if (typeof e.deviceMemory == "number" && e.deviceMemory > 0 && e.deviceMemory < 4) return "limited device memory detected";
			if (e.connection?.saveData === !0) return "OS data saver active";
		}
		return typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches ? "system reduced motion preference active" : this.battery && this.battery.level < .2 && !this.battery.charging ? "low battery detected" : null;
	}
	checkMemoryPressure() {
		let e = globalThis.performance?.memory;
		return !e || !e.jsHeapSizeLimit ? !1 : e.usedJSHeapSize / e.jsHeapSizeLimit > .85;
	}
	applyMode(e, t, n = !1, r = Date.now()) {
		let i = globalThis.document?.documentElement;
		if (!i || e === i.classList.contains(this.className)) return !1;
		if (!n) {
			let t = r - this.lastSwitchAt;
			if (e && t < this.cooldownOnMs || !e && t < this.cooldownOffMs) return !1;
		}
		return this.lastSwitchAt = r, i.classList.toggle(this.className, e), i.classList.toggle("low-perf", e), this.onChange?.(e, t), typeof globalThis.window?.dispatchEvent == "function" && typeof CustomEvent == "function" && globalThis.window.dispatchEvent(new CustomEvent("faserf:low-perf-changed", { detail: {
			active: e,
			reason: t
		} })), !0;
	}
	start() {
		if (this.started) return;
		if (this.started = !0, this.preference === "always-on") {
			this.applyMode(!0, "always-on preference active", !0);
			return;
		}
		if (this.preference === "always-off") {
			this.applyMode(!1, "always-off preference active", !0);
			return;
		}
		let e = globalThis.navigator;
		typeof e?.getBattery == "function" && e.getBattery().then((e) => {
			this.started && (this.battery = e, this.batteryHandler = () => {
				let e = this.evaluateStaticResources();
				e ? this.applyMode(!0, e) : this.checkMemoryPressure() || this.applyMode(!1, "battery state restored");
			}, e.addEventListener("levelchange", this.batteryHandler), e.addEventListener("chargingchange", this.batteryHandler), this.batteryHandler());
		}).catch(() => {}), this.startupTimer = setTimeout(() => {
			let e = this.evaluateStaticResources();
			e ? this.applyMode(!0, e) : (this.checkMemoryPressure() && this.applyMode(!0, "application memory pressure"), this.initLongTaskObserver());
		}, this.startupGraceMs), this.memoryTimer = setInterval(() => {
			globalThis.document?.visibilityState === "visible" && this.checkMemoryPressure() && this.applyMode(!0, "application memory pressure");
		}, this.memoryPollMs);
	}
	initLongTaskObserver() {
		if (typeof PerformanceObserver < "u") try {
			let e = 0, t = Date.now();
			this.longTaskObserver = new PerformanceObserver((n) => {
				if (globalThis.document?.visibilityState !== "visible") return;
				let r = Date.now();
				r - t > 1e4 && (e = 0);
				for (let i of n.getEntries()) i.duration > 100 && (e += 1, t = r, e >= 4 && (this.applyMode(!0, "sustained main-thread load"), e = 0, this.recoveryTimer && clearTimeout(this.recoveryTimer), this.recoveryTimer = setTimeout(() => {
					!this.evaluateStaticResources() && !this.checkMemoryPressure() && this.applyMode(!1, "system load stabilized");
				}, this.cooldownOffMs)));
			}), this.longTaskObserver.observe({ entryTypes: ["longtask"] });
		} catch {}
	}
	stop() {
		this.started = !1, this.startupTimer && clearTimeout(this.startupTimer), this.recoveryTimer && clearTimeout(this.recoveryTimer), this.memoryTimer && clearInterval(this.memoryTimer), this.startupTimer = null, this.recoveryTimer = null, this.memoryTimer = null, this.longTaskObserver?.disconnect(), this.longTaskObserver = null, this.battery && this.batteryHandler && (this.battery.removeEventListener("levelchange", this.batteryHandler), this.battery.removeEventListener("chargingchange", this.batteryHandler)), this.battery = null, this.batteryHandler = null;
	}
};
Object.freeze({
	ha: {
		l: .6,
		c: .15,
		h: 240
	},
	jellyfin: {
		l: .55,
		c: .2,
		h: 300
	},
	infra: {
		l: .6,
		c: .11,
		h: 190
	},
	app: {
		l: .58,
		c: .17,
		h: 265
	},
	nexscore: {
		l: .62,
		c: .17,
		h: 150
	},
	switchcraft: {
		l: .6,
		c: .18,
		h: 30
	}
}), Object.freeze({ type: "SKIP_WAITING" });
// ../../repo-template/frontend-template/pwa-core/dist/subapp-catalog.js
var Q = (e, t, n = "default", r = !1, i = !1, a = !0) => ({
	channelId: `vapp_${e}`,
	groupId: t,
	importance: n,
	supportsLiveUpdates: r,
	supportsBubbles: i,
	supportsBadge: a
}), $ = (e, t, n) => ({
	id: e,
	label: t,
	deepLinkUri: n
}), ov = [
	{
		id: "settings",
		virtualPackage: "de.faserf.virtual.settings",
		title: "Settings",
		shortTitle: "Settings",
		subtitle: "Unified Pixel & Google TV preferences",
		category: "CORE",
		iconKey: "settings",
		accentColorHex: "#334155",
		backgroundColorHex: "#0A0F1A",
		pwaSubdomainSlug: "settings",
		webRoute: "settings",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("settings", "group_vapp_core", "low"),
		shortcuts: [$("settings_display", "Display & Theme", "faserf-app://settings?section=appearance"), $("settings_servers", "Servers & Sync", "faserf-app://settings?section=servers")],
		shareTargetMimeTypes: []
	},
	{
		id: "tv_remote",
		virtualPackage: "de.faserf.virtual.tvremote",
		title: "Remote",
		shortTitle: "Remote",
		subtitle: "D-Pad, apps, files & debloat",
		category: "CORE",
		iconKey: "tv_remote",
		accentColorHex: "#0891B2",
		backgroundColorHex: "#06151C",
		pwaSubdomainSlug: "remote",
		webRoute: "smarthome",
		webTab: "remote",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !0,
		notificationChannel: Q("tv_remote", "group_vapp_core", "low", !1, !1, !1),
		shortcuts: [$("remote_dpad", "D-Pad", "faserf-app://tv_remote"), $("remote_apps", "TV Apps", "faserf-app://tv_remote?tab=apps")],
		shareTargetMimeTypes: []
	},
	{
		id: "media",
		virtualPackage: "de.faserf.virtual.media",
		title: "Media",
		shortTitle: "Media",
		subtitle: "Movies, series, YouTube, Live TV & downloads",
		category: "CORE",
		iconKey: "media",
		accentColorHex: "#4F46E5",
		backgroundColorHex: "#0C0A1F",
		pwaSubdomainSlug: "media",
		webRoute: "media",
		webTab: "discover",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("media", "group_vapp_core", "default", !0, !1, !0),
		shortcuts: [
			$("media_cinema", "Cinema", "faserf-app://media?tab=cinema"),
			$("media_video", "Videos", "faserf-app://media?tab=video"),
			$("media_live", "Live TV", "faserf-app://media?tab=live_offline")
		],
		shareTargetMimeTypes: ["text/plain", "video/*"]
	},
	{
		id: "music",
		virtualPackage: "de.faserf.virtual.music",
		title: "Music",
		shortTitle: "Music",
		subtitle: "Music libraries, radio, queue & synced lyrics",
		category: "CORE",
		iconKey: "music",
		accentColorHex: "#059669",
		backgroundColorHex: "#051912",
		pwaSubdomainSlug: "music",
		webRoute: "media",
		webTab: "library",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("music", "group_vapp_core", "low", !0, !1, !0),
		shortcuts: [$("music_radio", "Live Radio", "faserf-app://music?tab=radio"), $("music_library", "Library", "faserf-app://music?tab=library")],
		shareTargetMimeTypes: ["text/plain", "audio/*"]
	},
	{
		id: "shorts",
		virtualPackage: "de.faserf.virtual.shorts",
		title: "Shorts",
		shortTitle: "Shorts",
		subtitle: "YouTube Shorts, Reels & TikTok with focus limits",
		category: "CORE",
		iconKey: "shorts",
		accentColorHex: "#E11D48",
		backgroundColorHex: "#1A050B",
		pwaSubdomainSlug: "shorts",
		webRoute: "media",
		webTab: "video",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Q("shorts", "group_vapp_core", "default"),
		shortcuts: [$("shorts_feed", "Open Feed", "faserf-app://shorts")],
		shareTargetMimeTypes: ["text/plain"]
	},
	{
		id: "hermes",
		virtualPackage: "de.faserf.virtual.hermes",
		title: "Hermes",
		shortTitle: "Hermes",
		subtitle: "AI agent hub & connected domain apps",
		category: "CORE",
		iconKey: "hermes",
		accentColorHex: "#2563EB",
		backgroundColorHex: "#081226",
		pwaSubdomainSlug: "hermes",
		webRoute: "hermes",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("hermes", "group_vapp_core", "high", !1, !0, !0),
		shortcuts: [$("hermes_chat", "New Chat", "faserf-app://chats"), $("hermes_monitor", "Monitor", "faserf-app://monitor")],
		shareTargetMimeTypes: [
			"text/plain",
			"image/*",
			"*/*"
		]
	},
	{
		id: "agents",
		virtualPackage: "de.faserf.virtual.hermes.agy",
		title: "Agents",
		shortTitle: "Agents",
		subtitle: "Antigravity fleet, chat, quota & Android node",
		category: "CORE",
		iconKey: "agents",
		accentColorHex: "#7C3AED",
		backgroundColorHex: "#100B1F",
		pwaSubdomainSlug: "agents",
		webRoute: "antigravity",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("agents", "group_vapp_core", "default"),
		shortcuts: [$("agents_fleet", "Fleet Status", "faserf-app://agents")],
		shareTargetMimeTypes: []
	},
	{
		id: "integrations",
		virtualPackage: "de.faserf.virtual.integrations",
		title: "Plugins",
		shortTitle: "Plugins",
		subtitle: "Connected servers, plugins & extensions",
		category: "CORE",
		iconKey: "integrations",
		accentColorHex: "#0D9488",
		backgroundColorHex: "#051917",
		pwaSubdomainSlug: "plugins",
		webRoute: "plugins",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("integrations", "group_vapp_core", "low"),
		shortcuts: [$("plugins_sync", "Sync Plugins", "faserf-app://integrations")],
		shareTargetMimeTypes: []
	},
	{
		id: "updates",
		virtualPackage: "de.faserf.virtual.updates",
		title: "Updates",
		shortTitle: "Updates",
		subtitle: "App updates, release notes & channel manager",
		category: "CORE",
		iconKey: "updates",
		accentColorHex: "#16A34A",
		backgroundColorHex: "#06190D",
		pwaSubdomainSlug: "updates",
		webRoute: "settings",
		webTab: "updates",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("updates", "group_vapp_core", "default", !0, !1, !0),
		shortcuts: [$("updates_check", "Check Updates", "faserf-app://updates")],
		shareTargetMimeTypes: []
	},
	{
		id: "store",
		virtualPackage: "de.faserf.virtual.store",
		title: "Store",
		shortTitle: "Store",
		subtitle: "F-Droid, GitHub Releases, Play Market & WinGet apps",
		category: "CORE",
		iconKey: "store",
		accentColorHex: "#1D4ED8",
		backgroundColorHex: "#081024",
		pwaSubdomainSlug: "store",
		webRoute: "apps",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("store", "group_vapp_core", "default"),
		shortcuts: [$("store_apps", "Browse Apps", "faserf-app://store")],
		shareTargetMimeTypes: []
	},
	{
		id: "messaging_hub",
		virtualPackage: "de.faserf.virtual.messaginghub",
		title: "Messages",
		shortTitle: "Messages",
		subtitle: "Unified inbox across WhatsApp, Telegram & Signal",
		category: "CORE",
		iconKey: "messaging_hub",
		accentColorHex: "#0284C7",
		backgroundColorHex: "#051520",
		pwaSubdomainSlug: "messages",
		webRoute: "comms",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("messaging_hub", "group_vapp_core", "high", !1, !0, !0),
		shortcuts: [$("msg_inbox", "Inbox", "faserf-app://messaging-hub")],
		shareTargetMimeTypes: ["text/plain", "image/*"]
	},
	{
		id: "google_home",
		virtualPackage: "de.faserf.virtual.googlehome",
		title: "Google Home",
		shortTitle: "Home",
		subtitle: "Smart home rooms, devices & Gemini assistant",
		category: "CORE",
		iconKey: "google_home",
		accentColorHex: "#0EA5E9",
		backgroundColorHex: "#061621",
		pwaSubdomainSlug: "home",
		webRoute: "smarthome",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("google_home", "group_vapp_core", "default"),
		shortcuts: [$("gh_rooms", "Rooms", "faserf-app://google-home")],
		shareTargetMimeTypes: []
	},
	{
		id: "virtual_android",
		virtualPackage: "de.faserf.virtual.android",
		title: "Cloud Phone",
		shortTitle: "Cloud Phone",
		subtitle: "Remote cloud Android screen, apps & notifications",
		category: "CORE",
		iconKey: "virtual_android",
		accentColorHex: "#3B82F6",
		backgroundColorHex: "#091326",
		pwaSubdomainSlug: "cloudphone",
		webRoute: "apps",
		webTab: "cloud",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Q("virtual_android", "group_vapp_core", "default"),
		shortcuts: [$("va_screen", "Open Screen", "faserf-app://virtual-android")],
		shareTargetMimeTypes: []
	},
	{
		id: "chats",
		virtualPackage: "de.faserf.virtual.hermes.chats",
		title: "Chats",
		shortTitle: "Chats",
		subtitle: "Main & specialist threads synced with Telegram",
		category: "HERMES_ASSISTANT",
		iconKey: "chats",
		accentColorHex: "#2563EB",
		backgroundColorHex: "#081226",
		pwaSubdomainSlug: "chats",
		webRoute: "hermes",
		webTab: "chats",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("chats", "group_vapp_hermes", "high", !1, !0, !0),
		shortcuts: [$("chats_new", "New Thread", "faserf-app://chats")],
		shareTargetMimeTypes: ["text/plain"]
	},
	{
		id: "monitor",
		virtualPackage: "de.faserf.virtual.hermes.monitor",
		title: "Monitor",
		shortTitle: "Monitor",
		subtitle: "Live services, stacks, schedules & health",
		category: "HERMES_FLEET",
		iconKey: "monitor",
		accentColorHex: "#0891B2",
		backgroundColorHex: "#06151C",
		pwaSubdomainSlug: "monitor",
		webRoute: "hermes",
		webTab: "monitor",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("monitor", "group_vapp_hermes", "default", !0, !1, !0),
		shortcuts: [$("monitor_health", "Health", "faserf-app://monitor")],
		shareTargetMimeTypes: []
	},
	{
		id: "automations",
		virtualPackage: "de.faserf.virtual.hermes.automations",
		title: "Routines",
		shortTitle: "Routines",
		subtitle: "Scenes, routines & cross-device schedules",
		category: "HERMES_FLEET",
		iconKey: "automations",
		accentColorHex: "#D97706",
		backgroundColorHex: "#1C1205",
		pwaSubdomainSlug: "routines",
		webRoute: "routines",
		webTab: null,
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("automations", "group_vapp_hermes", "default"),
		shortcuts: [$("routines_studio", "Routine Studio", "faserf-app://routines")],
		shareTargetMimeTypes: []
	},
	{
		id: "news",
		virtualPackage: "de.faserf.virtual.hermes.news",
		title: "News",
		shortTitle: "News",
		subtitle: "Personalized feed, Reader & daily briefing",
		category: "HERMES_KNOWLEDGE",
		iconKey: "news",
		accentColorHex: "#6366F1",
		backgroundColorHex: "#0E0F24",
		pwaSubdomainSlug: "news",
		webRoute: "hermes",
		webTab: "news",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("news", "group_vapp_hermes", "low"),
		shortcuts: [$("news_brief", "Daily Briefing", "faserf-app://news")],
		shareTargetMimeTypes: []
	},
	{
		id: "coding_fleet",
		virtualPackage: "de.faserf.virtual.hermes.coding",
		title: "Coding",
		shortTitle: "Coding",
		subtitle: "Remote coding sessions, PRs & checks",
		category: "HERMES_FLEET",
		iconKey: "coding_fleet",
		accentColorHex: "#9333EA",
		backgroundColorHex: "#150924",
		pwaSubdomainSlug: "coding",
		webRoute: "hermes",
		webTab: "coding",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("coding_fleet", "group_vapp_hermes", "default", !0, !1, !0),
		shortcuts: [$("coding_sessions", "Sessions", "faserf-app://coding_fleet")],
		shareTargetMimeTypes: []
	},
	{
		id: "team_agora",
		virtualPackage: "de.faserf.virtual.hermes.agora",
		title: "Agora",
		shortTitle: "Agora",
		subtitle: "Specialists, Council threads & Kanban tasks",
		category: "HERMES_ASSISTANT",
		iconKey: "team_agora",
		accentColorHex: "#4338CA",
		backgroundColorHex: "#0C0A24",
		pwaSubdomainSlug: "agora",
		webRoute: "hermes",
		webTab: "agora",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("team_agora", "group_vapp_hermes", "default"),
		shortcuts: [$("agora_board", "Council Board", "faserf-app://team_agora")],
		shareTargetMimeTypes: []
	},
	{
		id: "knowledge_memory",
		virtualPackage: "de.faserf.virtual.hermes.memory",
		title: "Memory",
		shortTitle: "Memory",
		subtitle: "Hybrid RAG search, notes & action receipts",
		category: "HERMES_KNOWLEDGE",
		iconKey: "knowledge_memory",
		accentColorHex: "#0F766E",
		backgroundColorHex: "#051917",
		pwaSubdomainSlug: "memory",
		webRoute: "hermes",
		webTab: "memory",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("knowledge_memory", "group_vapp_hermes", "low"),
		shortcuts: [$("memory_search", "Search Memory", "faserf-app://knowledge_memory")],
		shareTargetMimeTypes: []
	},
	{
		id: "finance",
		virtualPackage: "de.faserf.virtual.hermes.finance",
		title: "Finance",
		shortTitle: "Finance",
		subtitle: "Portfolio X-Ray, cashflow & savings analytics",
		category: "HERMES_LIFESTYLE",
		iconKey: "finance",
		accentColorHex: "#15803D",
		backgroundColorHex: "#061A0D",
		pwaSubdomainSlug: "finance",
		webRoute: "hermes",
		webTab: "finance",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("finance", "group_vapp_hermes", "default"),
		shortcuts: [$("finance_overview", "Overview", "faserf-app://finance")],
		shareTargetMimeTypes: []
	},
	{
		id: "gameseerr",
		virtualPackage: "de.faserf.virtual.hermes.gameseerr",
		title: "GameSeerr",
		shortTitle: "GameSeerr",
		subtitle: "Discover PC/Switch games & 1-tap requests",
		category: "HERMES_LIFESTYLE",
		iconKey: "gameseerr",
		accentColorHex: "#DB2777",
		backgroundColorHex: "#1D0712",
		pwaSubdomainSlug: "gameseerr",
		webRoute: "hermes",
		webTab: "gameseerr",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("gameseerr", "group_vapp_hermes", "default"),
		shortcuts: [$("gameseerr_discover", "Discover", "faserf-app://gameseerr")],
		shareTargetMimeTypes: []
	},
	{
		id: "shop_studio",
		virtualPackage: "de.faserf.virtual.hermes.shop",
		title: "Shop Studio",
		shortTitle: "Shop",
		subtitle: "Digital product drafts & publish queue",
		category: "HERMES_LIFESTYLE",
		iconKey: "shop_studio",
		accentColorHex: "#EA580C",
		backgroundColorHex: "#1D0D05",
		pwaSubdomainSlug: "shop",
		webRoute: "hermes",
		webTab: "shop",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("shop_studio", "group_vapp_hermes", "default"),
		shortcuts: [$("shop_queue", "Publish Queue", "faserf-app://shop_studio")],
		shareTargetMimeTypes: []
	},
	{
		id: "omnidesk",
		virtualPackage: "de.faserf.virtual.hermes.omnidesk",
		title: "OmniDesk",
		shortTitle: "OmniDesk",
		subtitle: "8000 Hz keyboard, Desk Glow & Ambilight",
		category: "HERMES_FLEET",
		iconKey: "omnidesk",
		accentColorHex: "#06B6D4",
		backgroundColorHex: "#05191F",
		pwaSubdomainSlug: "omnidesk",
		webRoute: "hermes",
		webTab: "omnidesk",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("omnidesk", "group_vapp_hermes", "low", !1, !1, !1),
		shortcuts: [$("omnidesk_glow", "Desk Glow", "faserf-app://omnidesk")],
		shareTargetMimeTypes: []
	},
	{
		id: "pwa_host",
		virtualPackage: "de.faserf.virtual.hermes.pwa",
		title: "Web Apps",
		shortTitle: "Web Apps",
		subtitle: "Self-hosted web panels & pinned shortcuts",
		category: "HERMES_WEB",
		iconKey: "pwa_host",
		accentColorHex: "#475569",
		backgroundColorHex: "#0B1018",
		pwaSubdomainSlug: "webapps",
		webRoute: "apps",
		webTab: "pwa",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("pwa_host", "group_vapp_hermes", "low"),
		shortcuts: [$("pwa_manager", "Manage Web Apps", "faserf-app://pwa_host")],
		shareTargetMimeTypes: []
	}
], sv = [
	{
		id: "nexscore",
		virtualPackage: "de.faserf.virtual.nexscore",
		title: "NexScore",
		shortTitle: "NexScore",
		subtitle: "Live scoreboards, game rooms & digital decks",
		category: "PLUGIN",
		iconKey: "nexscore",
		accentColorHex: "#4F46E5",
		backgroundColorHex: "#0C0A24",
		pwaSubdomainSlug: "nexscore",
		webRoute: "nexscore",
		webTab: null,
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("nexscore", "group_vapp_hermes", "default"),
		shortcuts: [$("nexscore_open", "Scoreboard", "faserf-app://nexscore")],
		shareTargetMimeTypes: []
	},
	{
		id: "switchcraft",
		virtualPackage: "de.faserf.virtual.switchcraft",
		title: "SwitchCraft",
		shortTitle: "SwitchCraft",
		subtitle: "Silent installer packaging, WinGet & Intune tools",
		category: "PLUGIN",
		iconKey: "switchcraft",
		accentColorHex: "#0EA5E9",
		backgroundColorHex: "#061621",
		pwaSubdomainSlug: "switchcraft",
		webRoute: "switchcraft",
		webTab: null,
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Q("switchcraft", "group_vapp_hermes", "default"),
		shortcuts: [$("switchcraft_open", "Open SwitchCraft", "faserf-app://switchcraft")],
		shareTargetMimeTypes: []
	},
	{
		id: "morphe",
		virtualPackage: "de.faserf.virtual.morphe",
		title: "Morphe",
		shortTitle: "Morphe",
		subtitle: "Managed APK patching, updates & fleet sync",
		category: "PLUGIN",
		iconKey: "morphe",
		accentColorHex: "#A855F7",
		backgroundColorHex: "#140A24",
		pwaSubdomainSlug: "morphe",
		webRoute: "plugins",
		webTab: "morphe",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Q("morphe", "group_vapp_hermes", "default"),
		shortcuts: [$("morphe_open", "Patch Manager", "faserf-app://integrations")],
		shareTargetMimeTypes: []
	}
];
[...ov, ...sv];
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/resilience.js
var cv = class {
	constructor(e, t) {
		this.queue = new tv({ appId: `ha-${e}` }), this.perfEngine = new av({ storageKey: `faserf_ha_perf:${e}` }), this.supervisor = new iv({ onStatusChange: (e) => t?.(this.buildState(e)) });
	}
	buildState(e) {
		return {
			status: e.status,
			queuedCount: this.queue.count(),
			secondsToRetry: e.secondsToRetry,
			isRetrying: e.isRetrying,
			lowPerf: this.perfEngine.isActive()
		};
	}
	getState() {
		return this.buildState(this.supervisor.getSnapshot());
	}
	start(e) {
		this.perfEngine.start(), e && (this.unsubscribe = this.supervisor.subscribe((t) => e(this.buildState(t)))), this.supervisor.start();
	}
	stop() {
		this.unsubscribe?.(), this.unsubscribe = void 0, this.supervisor.stop(), this.perfEngine.stop();
	}
}, lv = o`
  .ha-offline-banner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 8px 14px;
    margin-bottom: 12px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #fef3c7;
    background: rgba(245, 158, 11, 0.16);
    border: 1px solid rgba(245, 158, 11, 0.35);
  }

  .ha-offline-banner.offline {
    color: #ffe4e6;
    background: rgba(244, 63, 94, 0.16);
    border-color: rgba(244, 63, 94, 0.38);
  }

  .ha-offline-badge {
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 0.72rem;
    background: rgba(255, 255, 255, 0.12);
    font-family: var(--faserf-font-mono, monospace);
  }
`, uv = o`
  :host {
    color-scheme: light dark;
    --ha-ui-spring: var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1));
    --ha-ui-spring-fast: var(--faserf-duration-fast, 160ms) var(--ha-ui-spring);
    --ha-ui-spring-slow: var(--faserf-duration-slow, 360ms) var(--ha-ui-spring);

    --ha-ui-glass-bg: var(--faserf-glass-bg, color-mix(in oklch, var(--ha-card-background, var(--card-background-color, Canvas)) 78%, transparent));
    --ha-ui-glass-elevated: var(--faserf-glass-elevated, color-mix(in oklch, var(--ha-card-background, var(--card-background-color, Canvas)) 90%, transparent));
    --ha-ui-glass-border: var(--faserf-glass-border, var(--ha-card-border-color, color-mix(in oklch, var(--primary-text-color, CanvasText) 12%, transparent)));
    --ha-ui-glass-highlight: inset 0 1px 0 var(--faserf-glass-highlight, color-mix(in oklch, var(--primary-text-color, CanvasText) 8%, transparent));
    --ha-ui-glass-blur: var(--faserf-glass-blur, blur(26px) saturate(170%));
    --ha-ui-shadow-soft: var(--faserf-shadow-2, 0 6px 20px oklch(0 0 0 / 0.14));
    --ha-ui-shadow-float: var(--faserf-shadow-3, 0 14px 36px oklch(0 0 0 / 0.24));
    --ha-ui-spatial-perspective: var(--faserf-spatial-perspective, 1200px);
    --ha-ui-spatial-rim-top: var(--faserf-spatial-rim-top, oklch(1 0 0 / 0.14));
    --ha-ui-shadow-spatial-card: var(--faserf-shadow-spatial-card, 0 2px 6px oklch(0 0 0 / 0.2), 0 14px 34px oklch(0 0 0 / 0.34), inset 0 1px 0 oklch(1 0 0 / 0.14));
    --ha-ui-shadow-spatial-hero: var(--faserf-shadow-spatial-hero, 0 4px 12px oklch(0 0 0 / 0.28), 0 24px 60px oklch(0 0 0 / 0.46), inset 0 1px 0 oklch(1 0 0 / 0.14));
    --ha-ui-focus-ring: 0 0 0 2px var(--faserf-focus-ring, Highlight);
    --ha-list-padding: 8px 0;
    --ha-list-gap: 4px;
    --ha-ui-hairline: var(--faserf-border, color-mix(in oklch, var(--primary-text-color, CanvasText) 10%, transparent));
    --ha-ui-hairline-strong: var(--faserf-border-strong, color-mix(in oklch, var(--primary-text-color, CanvasText) 22%, transparent));
    --ha-ui-sheet-bg: var(--faserf-glass-elevated, var(--ha-card-background, var(--card-background-color, Canvas)));
    --ha-ui-gain: var(--faserf-ok, oklch(0.72 0.16 150));
    --ha-ui-gain-bg: var(--faserf-ok-soft, oklch(0.72 0.16 150 / 0.16));
    --ha-ui-loss: var(--faserf-err, oklch(0.68 0.19 25));
    --ha-ui-loss-bg: var(--faserf-err-soft, oklch(0.68 0.19 25 / 0.16));
  }

  /* Allow HA --primary-color to override accent ONLY when data-faserf-eco is absent */
  :host(:not([data-faserf-eco])) {
    --faserf-accent: var(--primary-color, oklch(0.60 0.15 240));
  }

  .privacy-val,
  .faserf-privacy-val {
    transition: filter var(--faserf-duration-fast, 160ms) ease;
  }

  :host([data-faserf-privacy="hidden"]) .privacy-val,
  :host([data-faserf-privacy="hidden"]) .faserf-privacy-val {
    filter: blur(8px);
    user-select: none;
    pointer-events: none;
  }

  .faserf-num,
  .num {
    font-variant-numeric: tabular-nums;
    font-feature-settings: "tnum" 1, "lnum" 1;
  }

  :host([data-faserf-theme="light"]),
  :host([data-faserf-theme="light"]) {
    color-scheme: light;
    --primary-background-color: var(--faserf-bg, oklch(0.985 0 0));
    --ha-panel-background: var(--faserf-bg, oklch(0.985 0 0));
    --card-background-color: var(--faserf-surface, oklch(1 0 0));
    --ha-card-background: var(--faserf-surface, oklch(1 0 0));
    --primary-text-color: var(--faserf-text, oklch(0.141 0.005 286));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.442 0.015 286));
    --divider-color: var(--faserf-border, oklch(0.141 0.005 286 / 0.08));
  }

  :host([data-faserf-theme="dark"]),
  :host([data-faserf-theme="dark"]) {
    color-scheme: dark;
    --primary-background-color: var(--faserf-bg, oklch(0.141 0.005 286));
    --ha-panel-background: var(--faserf-bg, oklch(0.141 0.005 286));
    --card-background-color: var(--faserf-surface, oklch(0.178 0.006 286));
    --ha-card-background: var(--faserf-surface, oklch(0.178 0.006 286));
    --primary-text-color: var(--faserf-text, oklch(0.985 0 0));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.712 0.012 286));
    --divider-color: var(--faserf-border, oklch(1 0 0 / 0.08));
  }

  :host([data-faserf-theme="dark"][data-faserf-oled]),
  :host([data-faserf-theme="oled"]) {
    color-scheme: dark;
    --primary-background-color: var(--faserf-bg, oklch(0 0 0));
    --ha-panel-background: var(--faserf-bg, oklch(0 0 0));
    --card-background-color: var(--faserf-surface, oklch(0.115 0.008 265));
    --ha-card-background: var(--faserf-surface, oklch(0.115 0.008 265));
    --primary-text-color: var(--faserf-text, oklch(0.975 0.005 250));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.73 0.020 255));
    --divider-color: var(--faserf-border, oklch(1 0 0 / 0.13));
  }

  .gpu-layer {
    transform: translate3d(0, 0, 0);
    backface-visibility: hidden;
    contain: layout style;
  }

  .ha-ui-spring {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition:
      transform var(--ha-ui-spring-slow),
      opacity var(--faserf-duration-base, 240ms) var(--ha-ui-spring),
      border-color var(--faserf-duration-fast, 160ms) ease,
      background-color var(--faserf-duration-fast, 160ms) ease,
      box-shadow var(--faserf-duration-fast, 160ms) ease;
  }

  :where(a, button, input, select, textarea, [tabindex]):focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
  }

  @keyframes ha-tab-enter {
    from { opacity: 0; transform: translate3d(0, 8px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }

  .ha-tab-enter {
    animation: ha-tab-enter var(--faserf-duration-base, 240ms) var(--ha-ui-spring) both;
  }

  @keyframes ha-modal-in {
    from { opacity: 0; transform: translate3d(0, 12px, 0) scale(0.985); }
    to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }

  @keyframes ha-nl-spin {
    0% { transform: rotate(0deg); }
    50% { transform: rotate(270deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes ha-nl-pulse {
    0%, 100% { opacity: 0.35; transform: scale(0.95); }
    50% { opacity: 1; transform: scale(1.08); }
  }

  .ha-nl-spinner {
    display: inline-block;
    width: 24px;
    height: 24px;
    border-radius: var(--faserf-radius-full, 9999px);
    border: 2.5px solid var(--faserf-accent, currentColor);
    border-top-color: transparent;
    animation: ha-nl-spin 1.4s cubic-bezier(0.8, 0, 0.2, 1) infinite;
    will-change: transform;
  }

  .ha-nl-dots {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .ha-nl-dot {
    width: 7px;
    height: 7px;
    border-radius: var(--faserf-radius-full, 9999px);
    background: var(--faserf-accent, currentColor);
    animation: ha-nl-pulse 1.8s cubic-bezier(0.25, 0.8, 0.25, 1) infinite;
  }

  :host(.faserf-low-perf) *,
  :host(.low-perf) * {
    animation: none !important;
    transition: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }

  @media (prefers-reduced-motion: reduce) {
    .ha-ui-spring,
    .ha-tab-enter,
    .ha-skeleton,
    .ha-ui-skeleton,
    .ha-ui-skeleton::after,
    .ha-nl-spinner,
    .ha-nl-dot {
      animation: none !important;
      transition: none !important;
    }
  }
`, dv = o`
  .ha-bento-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 14px;
  }

  @media (min-width: 720px) {
    .ha-bento-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
    }
  }

  .ha-bento-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 14px;
    border-radius: 16px;
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-hairline, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight), 0 4px 16px rgba(0, 0, 0, 0.06);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    min-width: 0;
    transition: transform var(--ha-ui-spring-fast), border-color 160ms ease;
  }

  .ha-bento-card.clickable {
    cursor: pointer;
    text-align: left;
    font: inherit;
    color: inherit;
    width: 100%;
  }

  .ha-bento-card.clickable:hover {
    border-color: color-mix(in srgb, var(--accent) 42%, var(--ha-ui-glass-border));
    transform: translate3d(0, -1px, 0);
  }

  .ha-bento-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }

  .ha-bento-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.045em;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-bento-val {
    font-size: clamp(1.12rem, 2.2vw, 1.38rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    font-variant-numeric: tabular-nums;
    line-height: 1.15;
  }

  .ha-bento-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: auto;
    padding-top: 2px;
  }

  .ha-bento-sub {
    font-size: 0.75rem;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-sparkline {
    width: 64px;
    height: 22px;
    flex-shrink: 0;
    overflow: visible;
  }

  .ha-sts-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 16px;
    border-radius: 16px;
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-hairline, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
  }

  .ha-sts-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }

  .ha-sts-val {
    font-size: 1.65rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }

  .ha-sts-track {
    position: relative;
    height: 10px;
    border-radius: 999px;
    background: var(--surface-2);
    overflow: hidden;
  }

  .ha-sts-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--ha-ui-gain, var(--pos));
    transition: width 360ms var(--ha-ui-spring);
  }

  .ha-sts-fill.warn {
    background: var(--warn);
  }

  .ha-sts-fill.neg {
    background: var(--ha-ui-loss, var(--neg));
  }

  .ha-sts-meta {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.78rem;
    color: var(--muted);
    flex-wrap: wrap;
  }

  .ha-group-header {
    position: sticky;
    top: 56px;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 7px 10px;
    margin: 8px 0 2px;
    border-radius: 10px;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: var(--muted);
    background: color-mix(in srgb, var(--surface) 88%, transparent);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--ha-ui-hairline, transparent);
  }

  .ha-fab {
    position: fixed;
    right: 18px;
    bottom: calc(84px + env(safe-area-inset-bottom, 0px));
    z-index: 36;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 52px;
    min-width: 52px;
    padding: 0 18px;
    border: none;
    border-radius: 999px;
    background: var(--accent);
    color: var(--accent-fg, oklch(0.99 0 0));
    font: inherit;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: var(--faserf-fab-shadow, 0 10px 28px color-mix(in oklch, var(--accent) 38%, transparent));
    touch-action: manipulation;
    transition: transform 140ms var(--ha-ui-spring), filter 140ms ease;
  }

  .ha-fab:hover {
    filter: brightness(1.06);
    transform: translate3d(0, -2px, 0);
  }

  .ha-fab:active {
    transform: scale(0.95);
  }

  @media (min-width: 960px) {
    .ha-fab {
      right: 28px;
      bottom: 28px;
    }
  }

  .ha-sync-bar {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--ha-ui-hairline, var(--border));
    background: var(--surface-2);
    font-size: 0.75rem;
    color: var(--muted);
  }

  .ha-sync-bar button {
    border: none;
    background: transparent;
    color: var(--accent);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    padding: 0 2px;
  }

  .ha-seg-group {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 3px;
    border-radius: 11px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .ha-seg-group::-webkit-scrollbar {
    display: none;
  }

  .ha-seg-btn {
    border: none;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.76rem;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 8px;
    cursor: pointer;
    white-space: nowrap;
    transition: background 150ms ease, color 150ms ease;
  }

  .ha-seg-btn:hover:not(:disabled) {
    color: var(--primary-text-color);
  }

  .ha-seg-btn.active {
    background: var(--surface);
    color: var(--primary-text-color);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
  }

  .ha-seg-btn:disabled {
    opacity: 0.38;
    cursor: not-allowed;
  }

  ${o`
  .ha-status-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface-2);
    color: var(--muted);
    font: inherit;
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    max-width: 100%;
    transition: border-color 140ms ease, background 140ms ease;
  }

  .ha-status-pill:hover {
    border-color: var(--accent);
  }

  .ha-status-pill .ha-status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--muted);
  }

  .ha-status-pill.ok {
    color: var(--pos);
    border-color: color-mix(in srgb, var(--pos) 30%, transparent);
    background: color-mix(in srgb, var(--pos) 10%, transparent);
  }
  .ha-status-pill.ok .ha-status-dot { background: var(--pos); }

  .ha-status-pill.warn {
    color: var(--warn);
    border-color: color-mix(in srgb, var(--warn) 35%, transparent);
    background: color-mix(in srgb, var(--warn) 10%, transparent);
  }
  .ha-status-pill.warn .ha-status-dot { background: var(--warn); }

  .ha-status-pill.err {
    color: var(--neg);
    border-color: color-mix(in srgb, var(--neg) 35%, transparent);
    background: color-mix(in srgb, var(--neg) 10%, transparent);
  }
  .ha-status-pill.err .ha-status-dot { background: var(--neg); }

  .ha-status-pill.info {
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 32%, transparent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
  }
  .ha-status-pill.info .ha-status-dot { background: var(--accent); }

  .ha-greeting-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
    padding: 2px 2px 0;
  }

  .ha-greeting-title {
    margin: 0;
    font-size: 1.32rem;
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.2;
  }

  .ha-greeting-sub {
    margin: 3px 0 0;
    font-size: 0.84rem;
    color: var(--muted);
  }

  .ha-briefing-strip {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  @media (min-width: 640px) {
    .ha-briefing-strip {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
  }

  .ha-briefing-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 11px 12px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    font-size: 0.82rem;
    line-height: 1.38;
    text-align: left;
    color: inherit;
    font-family: inherit;
    width: 100%;
  }

  .ha-briefing-item.clickable {
    cursor: pointer;
    transition: border-color 140ms ease, transform 120ms ease;
  }

  .ha-briefing-item.clickable:hover {
    border-color: var(--accent);
    transform: translate3d(0, -1px, 0);
  }

  .ha-briefing-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
    background: var(--accent);
  }
  .ha-briefing-dot.pos { background: var(--pos); }
  .ha-briefing-dot.warn { background: var(--warn); }
  .ha-briefing-dot.neg { background: var(--neg); }

  .ha-brand-badge {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    border: 1px solid rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .ha-disclosure {
    margin-top: 10px;
    border-top: 1px solid var(--border);
    padding-top: 8px;
  }

  .ha-disclosure > summary {
    cursor: pointer;
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 6px 4px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--muted);
    user-select: none;
  }

  .ha-disclosure > summary::-webkit-details-marker {
    display: none;
  }

  .ha-disclosure > summary::after {
    content: "▾";
    font-size: 0.82rem;
    transition: transform 160ms ease;
  }

  .ha-disclosure[open] > summary::after {
    transform: rotate(180deg);
  }
`}
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/fintech-primitives.js
function fv(e, t = "accent") {
	if (e.length < 2) return w``;
	let n = Math.min(...e), r = Math.max(...e) - n || 1, i = e.map((t, i) => {
		let a = i / (e.length - 1) * 64, o = 20 - (t - n) / r * 18;
		return `${a.toFixed(1)},${o.toFixed(1)}`;
	});
	return T`
    <svg class="ha-sparkline" viewBox="0 0 ${64} ${22}" preserveAspectRatio="none" aria-hidden="true">
      <polyline fill="none" stroke=${t === "pos" ? "var(--ha-ui-gain, #10b981)" : t === "neg" ? "var(--ha-ui-loss, #ef4444)" : t === "warn" ? "var(--warn, #f59e0b)" : "var(--accent, #03a9f4)"} stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points=${i.join(" ")} />
    </svg>
  `;
}
function pv(e) {
	let t = e.deltaTone ?? "neutral", n = e.privacy ? "ha-bento-val privacy-val" : "ha-bento-val", r = w`
    <div class="ha-bento-top">
      <span class="ha-bento-label">${e.label}</span>
      ${e.delta ? w`<span class="ha-ui-pill ${t === "neutral" ? "" : t}" style="font-size:0.68rem;padding:2px 7px;">${e.delta}</span>` : E}
    </div>
    <div class=${n}>${e.value}</div>
    <div class="ha-bento-foot">
      <span class="ha-bento-sub">${e.sub ?? ""}</span>
      ${e.sparkline && e.sparkline.length >= 2 ? fv(e.sparkline, t) : E}
    </div>
  `;
	return e.onClick ? w`<button type="button" class="ha-bento-card clickable" @click=${e.onClick}>${r}</button>` : w`<div class="ha-bento-card">${r}</div>`;
}
o`
  dialog.ha-sheet-dialog {
    position: fixed;
    inset: auto 0 0 0;
    margin: 0 auto;
    width: 100%;
    max-width: 600px;
    max-height: min(88dvh, 820px);
    display: flex;
    flex-direction: column;
    border-radius: 22px 22px 0 0;
    background: var(--ha-ui-sheet-bg, var(--surface));
    color: var(--primary-text-color, var(--faserf-text));
    border: 1px solid var(--ha-ui-glass-border);
    border-bottom: none;
    box-shadow: var(--faserf-sheet-shadow, var(--faserf-shadow-4));
    padding: 8px 18px calc(18px + env(safe-area-inset-bottom, 0px));
    overflow: hidden;
    opacity: 1;
    transform: translate3d(0, 0, 0);
    transition:
      opacity 220ms var(--ha-ui-spring),
      transform 260ms var(--ha-ui-spring),
      overlay 220ms allow-discrete,
      display 220ms allow-discrete;
  }

  dialog.ha-sheet-dialog::backdrop {
    background: var(--faserf-overlay, rgba(0, 0, 0, 0.56));
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    opacity: 1;
    transition:
      opacity 200ms ease,
      overlay 200ms allow-discrete,
      display 200ms allow-discrete;
  }

  @starting-style {
    dialog.ha-sheet-dialog[open] {
      opacity: 0;
      transform: translate3d(0, 28px, 0);
    }
    dialog.ha-sheet-dialog[open]::backdrop {
      opacity: 0;
    }
  }

  @media (min-width: 720px) {
    dialog.ha-sheet-dialog {
      inset: 0;
      margin: auto;
      width: min(620px, calc(100vw - 40px));
      max-height: min(86dvh, 780px);
      border-radius: 20px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
      padding: 18px 22px 22px;
    }

    @starting-style {
      dialog.ha-sheet-dialog[open] {
        opacity: 0;
        transform: translate3d(0, 12px, 0) scale(0.97);
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    dialog.ha-sheet-dialog,
    dialog.ha-sheet-dialog::backdrop {
      transition: none;
      transform: none;
    }
    dialog.ha-sheet-dialog::backdrop {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }

  .ha-sheet-handle {
    width: 40px;
    height: 4px;
    border-radius: 999px;
    background: var(--ha-ui-hairline-strong, var(--border));
    margin: 2px auto 12px;
    flex-shrink: 0;
  }

  @media (min-width: 720px) {
    .ha-sheet-handle {
      display: none;
    }
  }

  .ha-sheet-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
    flex-shrink: 0;
  }

  .ha-sheet-title {
    margin: 0;
    font-size: 1.08rem;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .ha-sheet-subtitle {
    margin: 2px 0 0;
    font-size: 0.8rem;
    color: var(--muted);
  }

  .ha-sheet-body {
    flex: 1 1 auto;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding-inline-end: 2px;
  }

  .ha-sheet-footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 14px;
    margin-top: 12px;
    border-top: 1px solid var(--ha-ui-hairline, var(--border));
    flex-shrink: 0;
  }
`, o`
  dialog.ha-cmd-dialog {
    position: fixed;
    inset: min(12dvh, 92px) 16px auto 16px;
    margin: 0 auto;
    padding: 0;
    width: min(580px, calc(100vw - 32px));
    max-height: min(72dvh, 520px);
    display: flex;
    flex-direction: column;
    border-radius: 18px;
    background: var(--ha-ui-sheet-bg, var(--surface));
    color: var(--primary-text-color, var(--faserf-text));
    border: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-4));
    overflow: hidden;
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
    transition:
      opacity 180ms var(--ha-ui-spring),
      transform 220ms var(--ha-ui-spring),
      overlay 180ms allow-discrete,
      display 180ms allow-discrete;
  }

  dialog.ha-cmd-dialog::backdrop {
    background: var(--faserf-overlay, rgba(0, 0, 0, 0.56));
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    opacity: 1;
    transition:
      opacity 180ms ease,
      overlay 180ms allow-discrete,
      display 180ms allow-discrete;
  }

  @starting-style {
    dialog.ha-cmd-dialog[open] {
      opacity: 0;
      transform: translate3d(0, 10px, 0) scale(0.97);
    }
    dialog.ha-cmd-dialog[open]::backdrop {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    dialog.ha-cmd-dialog,
    dialog.ha-cmd-dialog::backdrop {
      transition: none;
      transform: none;
    }
    dialog.ha-cmd-dialog::backdrop {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }

  .ha-cmd-input-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--ha-ui-hairline, var(--border));
  }

  .ha-cmd-input {
    flex: 1;
    border: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.96rem;
    padding: 4px 0;
  }

  .ha-cmd-input:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
    border-radius: 6px;
  }

  .ha-cmd-kbd {
    font-size: 0.68rem;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 6px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    color: var(--muted);
  }

  .ha-cmd-list {
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ha-cmd-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    text-align: start;
    border: none;
    border-radius: 10px;
    padding: 10px 12px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }

  .ha-cmd-item:hover,
  .ha-cmd-item.active,
  .ha-cmd-item[aria-selected="true"] {
    background: color-mix(in srgb, var(--accent) 14%, var(--surface-2));
  }

  .ha-cmd-item:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: -2px;
  }

  .ha-cmd-item-title {
    font-size: 0.88rem;
    font-weight: 600;
  }

  .ha-cmd-item-sub {
    font-size: 0.76rem;
    color: var(--muted);
  }

  .ha-cmd-empty {
    padding: 22px 16px;
    text-align: center;
    font-size: 0.84rem;
    color: var(--muted);
  }
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/panel-base-helpers.js
function mv() {
	return {
		entities: [],
		devices: {},
		query: "",
		platformFilter: "all",
		expandedEntityIds: {}
	};
}
function hv() {
	return {
		subTab: "overview",
		readmeSectionId: "overview"
	};
}
function gv() {
	return {
		status: "online",
		queuedCount: 0,
		secondsToRetry: 15,
		isRetrying: !1,
		lowPerf: !1
	};
}
function _v(e) {
	let t = e;
	return (t?.locale?.language ?? t?.language ?? "").toLowerCase().startsWith("de");
}
function ey(e, t, n, r, i, a) {
	let o = t?.path || (typeof window < "u" ? window.location.pathname : ""), s = typeof window < "u" ? window.location.search : "", c = typeof window < "u" ? window.location.hash : "", l = is(e.panelConfig, s, o, c), u = !!l.entryId || /[?&](tab|view|config_entry|step)=/i.test(s) || /(config_entry=|tab=|settings|about)/i.test(c) || /\/(settings|config|about)\/?$/i.test(o);
	if (!a && !u) return {
		shouldApply: !1,
		tab: "",
		sysTab: "config",
		shouldLoadConfig: !1
	};
	let d = /[?&]tab=([a-z0-9_-]+)/i.exec(s)?.[1]?.toLowerCase(), f = n.map((e) => e.id.toLowerCase()), p = d && f.includes(d) ? d : l.tab, m = l.aboutSubTab || l.readmeSectionId ? {
		...l.aboutSubTab ? { subTab: l.aboutSubTab } : {},
		...l.readmeSectionId ? { readmeSectionId: l.readmeSectionId } : {}
	} : void 0, h = !(a || !r || p !== "system" || l.sysTab !== "config" || i.loading || i.entries && (!l.entryId || i.selectedEntryId === l.entryId));
	return {
		shouldApply: !0,
		tab: p,
		sysTab: l.sysTab,
		preferredEntryId: l.entryId,
		aboutPatch: m,
		shouldLoadConfig: h
	};
}
function ty(e, t, n, r, i) {
	return {
		tab: e,
		sysTab: t,
		entryId: e === "system" && t === "config" ? n ?? r : void 0,
		aboutSubTab: i.subTab,
		readmeSectionId: i.readmeSectionId
	};
}
function ny(e, t, n) {
	if (t.type === "form" || t.type === "menu") {
		let n = [...e.stepHistory ?? [], t.step_id || t.type], r = t.type === "form" ? h_(t) : e.initialValues;
		return {
			...e,
			saving: !1,
			flow: t,
			stepHistory: n,
			values: t.type === "form" ? { ...r } : e.values,
			initialValues: r,
			dirty: !1
		};
	}
	return {
		...e,
		saving: !1,
		flow: t,
		dirty: !1,
		savedMsg: n ? "Einstellungen gespeichert." : "Settings saved."
	};
}
function ry(e, t, n, r, i) {
	let a = e.panelConfig, o = a?.overviewMode !== "disabled", s = t.length === 0 && a?.customSubpage?.enabled !== !1, c = [], l = {
		id: "overview",
		label: i ? "Übersicht" : "Overview",
		badge: r || void 0,
		icon: T`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`
	}, u = {
		id: "custom",
		label: a?.customSubpage?.label || "Details",
		icon: T`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.2 2.1 6.8L12 16l-6.6 4 2.1-6.8L2 9h7z"/></svg>`
	};
	o && c.push(l);
	for (let e of t) c.push({
		id: e.id,
		label: e.label,
		icon: e.icon,
		badge: e.badge
	});
	return s && c.push(u), {
		tabs: c,
		overviewEnabled: o,
		customEnabled: s,
		defaultTab: o ? "overview" : t[0]?.id ?? "custom",
		activeDomainTab: t.find((e) => e.id === n),
		activePrimary: n === "system" ? "" : n
	};
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/panel-base-views.js
async function iy(e, t, n) {
	try {
		return {
			...n,
			...await m0(e, t)
		};
	} catch (e) {
		return {
			...n,
			loading: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function ay(e, t, n, r) {
	try {
		return {
			...n,
			...await i1(e, t, r, {
				entries: n.entries,
				liveTranslations: n.liveTranslations
			})
		};
	} catch (e) {
		return {
			...n,
			loading: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function oy(e, t, n, r) {
	let i = t.flow?.flow_id;
	if (!i) return t;
	try {
		return ny(t, await a1(e, i, r ?? t.values, r ? void 0 : t.flow?.data_schema), n);
	} catch (e) {
		return {
			...t,
			saving: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function sy(e, t, n) {
	try {
		return {
			...t,
			issues: await rc(e, !1, n),
			issuesLoading: !1
		};
	} catch (e) {
		return {
			...t,
			issuesLoading: !1,
			issuesError: e instanceof Error ? e.message : String(e)
		};
	}
}
function cy(e) {
	let { meta: t, cfg: n, about: r, isGerman: i, sysTab: a } = e;
	return w`
    <div class="ha-subtabs">
      <button
        class="ha-subtab ${a === "config" ? "active" : ""}"
        @click=${() => e.onOpenSystem("config")}
      >
        ${i ? "Einstellungen" : "Settings"}
      </button>
      <button
        class="ha-subtab ${a === "about" ? "active" : ""}"
        @click=${() => e.onOpenSystem("about")}
      >
        ${i ? "Über & README" : "About & README"}
      </button>
    </div>
    ${a === "config" ? e0(t.domain, n, (t, r) => {
		let i = {
			...n.values,
			[t]: r
		};
		e.onCfgChange({
			...n,
			values: i,
			dirty: m_(n.initialValues, i)
		});
	}, () => e.onSaveConfig(), (t) => e.onLoadConfig(t), e.hostEl, {
		meta: t,
		hass: e.hass,
		locale: i ? "de" : "en",
		standalone: e.standalone,
		onToggleInfo: (t) => {
			e.onCfgChange({
				...n,
				openInfoKeys: {
					...n.openInfoKeys,
					[t]: !n.openInfoKeys?.[t]
				}
			});
		},
		onToggleSecret: (t) => {
			e.onCfgChange({
				...n,
				revealedSecrets: {
					...n.revealedSecrets,
					[t]: !n.revealedSecrets?.[t]
				}
			});
		},
		onSelectMenu: (t) => e.onSaveConfig({ next_step_id: t }),
		onBackStep: () => e.onBackConfigStep(),
		onOpenReadme: (t) => {
			e.onAboutPatch({
				subTab: "readme",
				readmeSectionId: t
			}), e.onOpenSystem("about");
		},
		onReloadEntry: (t) => e.onReloadEntry(t),
		onNavigateHa: (e) => _o(e),
		onCopyDeepLink: (t) => e.onCopyText(t)
	}) : ic(t, r, (t) => {
		e.onAboutPatch(t), t.subTab === "issues" && !r.issues && !r.issuesLoading && e.onLoadIssues();
	}, () => e.onLoadIssues(), {
		locale: i ? "de" : "en",
		standalone: e.standalone,
		onNavigateHa: (e) => _o(e),
		onCopyText: (t) => e.onCopyText(t),
		onOpenSettings: () => e.onOpenSystem("config")
	})}
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/panel-base.js
var ly, uy = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, dy = class extends k {
	constructor() {
		super(...arguments), this.narrow = !1, this.standalone = !1, this._tab = "overview", this._sysTab = "config", this._toast = "", this._overview = mv(), this._about = hv(), this._cfg = { values: {} }, this._resilienceState = gv(), this._onLocationChanged = () => {
			this._applyRouteFromLocation(!1);
		};
	}
	renderHomeSection() {
		return E;
	}
	renderCustomSection() {
		return E;
	}
	getDomainTabs() {
		return [];
	}
	get topBarActions() {
		return E;
	}
	get isGerman() {
		return _v(this.hass);
	}
	getOverviewSlots() {}
	get panelIcon() {
		return T`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 12h6M12 9v6"/></svg>`;
	}
	_applyRouteFromLocation(e = !1) {
		let t = ey(this.repoMeta, this.route, this.getDomainTabs(), !!this.hass, this._cfg, e);
		t.shouldApply && (this._tab = t.tab, this._sysTab = t.sysTab, this._preferredEntryId = t.preferredEntryId, t.aboutPatch && (this._about = {
			...this._about,
			...t.aboutPatch
		}), t.shouldLoadConfig && this._loadConfig(t.preferredEntryId));
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.repoMeta;
		ts(this), this._about = {
			...this._about,
			readmeSectionId: e.readmeSections[0]?.id ?? "overview"
		}, this._applyRouteFromLocation(!0), typeof window < "u" && (window.addEventListener("location-changed", this._onLocationChanged), window.addEventListener("popstate", this._onLocationChanged));
		let t = (e) => {
			this._resilienceState = e, this.classList.toggle("faserf-low-perf", e.lowPerf);
		};
		this._resilience = new cv(e.domain ?? "panel", t), this._resilience.start(t);
	}
	disconnectedCallback() {
		typeof window < "u" && (window.removeEventListener("location-changed", this._onLocationChanged), window.removeEventListener("popstate", this._onLocationChanged)), this._resilience?.stop(), this._resilience = void 0, this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), super.disconnectedCallback();
	}
	willUpdate(e) {
		e.has("route") && e.get("route") !== void 0 && this._applyRouteFromLocation(!1), e.has("hass") && this.hass && (this._tab === "system" && this._sysTab === "config" && !this._cfg.entries && !this._cfg.loading && this._loadConfig(this._preferredEntryId), this._overview.entities.length || this._overview.loading || this._overview.error || this._loadOverview());
	}
	showToast(e, t = 2600) {
		this._toast = e, this._toastTimer !== void 0 && window.clearTimeout(this._toastTimer), this._toastTimer = window.setTimeout(() => {
			this._toast = "", this._toastTimer = void 0;
		}, t);
	}
	async copyText(e) {
		try {
			await navigator.clipboard.writeText(e), this.showToast(this.isGerman ? "In Zwischenablage kopiert." : "Copied to clipboard.");
		} catch {
			this.showToast(this.isGerman ? "Kopieren fehlgeschlagen." : "Copy failed.");
		}
	}
	_goBackConfigStep() {
		(this._cfg.stepHistory?.length ?? 0) <= 1 || this._loadConfig(this._cfg.selectedEntryId ?? this._preferredEntryId);
	}
	async _loadOverview() {
		this.hass && (this._overview = {
			...this._overview,
			loading: !0,
			error: ""
		}, this._overview = await iy(this.hass, this.repoMeta.domain, this._overview));
	}
	_syncUrl() {
		os(ty(this._tab, this._sysTab, this._cfg.selectedEntryId, this._preferredEntryId, this._about));
	}
	_openSystem(e = "config", t) {
		this._tab = "system", this._sysTab = e, t && (this._preferredEntryId = t), this._syncUrl(), e === "config" && this.hass && (!this._cfg.entries || t) && !this._cfg.loading && this._loadConfig(t ?? this._preferredEntryId), e === "about" && this._about.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
	}
	async _loadConfig(e) {
		this.hass && (this._cfg = {
			...this._cfg,
			loading: !0,
			error: "",
			savedMsg: ""
		}, this._cfg = await ay(this.hass, this.repoMeta.domain, this._cfg, e), this._tab === "system" && this._sysTab === "config" && this._syncUrl());
	}
	async _saveConfig(e) {
		this.hass && this._cfg.flow?.flow_id && (this._cfg = {
			...this._cfg,
			saving: !0,
			error: "",
			savedMsg: ""
		}, this._cfg = await oy(this.hass, this._cfg, this.isGerman, e));
	}
	async _reloadEntry(e) {
		if (this.hass) {
			this._cfg = {
				...this._cfg,
				reloadingEntry: !0,
				error: ""
			};
			try {
				await s1(this.hass, e), this.showToast("Integration entry reloaded."), await this._loadConfig(e), await this._loadOverview();
			} catch (e) {
				this._cfg = {
					...this._cfg,
					error: e instanceof Error ? e.message : String(e)
				};
			} finally {
				this._cfg = {
					...this._cfg,
					reloadingEntry: !1
				};
			}
		}
	}
	async _loadIssues() {
		this._about = {
			...this._about,
			issuesLoading: !0,
			issuesError: ""
		}, this._about = await sy(this.repoMeta.githubRepo, this._about, this.hass);
	}
	getOverviewCallbacks() {
		return {
			onStateChange: (e) => {
				this._overview = {
					...this._overview,
					...e
				};
			},
			onReload: () => void this._loadOverview(),
			onNotify: (e) => this.showToast(e),
			onOpenSettings: () => this._openSystem("config")
		};
	}
	render() {
		let e = this.repoMeta, { tabs: t, overviewEnabled: n, customEnabled: r, defaultTab: i, activeDomainTab: a, activePrimary: o } = ry(e, this.getDomainTabs(), this._tab, this._overview.entities.length, this.isGerman), s = this.topBarActions;
		return w`
      ${ns({
			host: this,
			title: e.name || e.panelConfig?.title || e.domain,
			icon: this.panelIcon,
			standalone: this.standalone,
			actions: s === E ? void 0 : s,
			showBack: !this.standalone && this._tab !== i,
			onBack: () => {
				this._tab = i, this._syncUrl();
			}
		})}
      <div class="ha-content">
        ${this._tab === "overview" && n ? w`${this.renderHomeSection()}${h0(this.hass, e, this._overview, this.getOverviewCallbacks(), this.getOverviewSlots())}` : a ? w`${a.render()}` : this._tab === "custom" && r ? w`${this.renderCustomSection()}` : cy({
			hostEl: this,
			meta: e,
			hass: this.hass,
			isGerman: this.isGerman,
			standalone: this.standalone,
			sysTab: this._sysTab,
			cfg: this._cfg,
			about: this._about,
			onOpenSystem: (e) => this._openSystem(e),
			onCfgChange: (e) => {
				this._cfg = e;
			},
			onSaveConfig: (e) => void this._saveConfig(e),
			onLoadConfig: (e) => void this._loadConfig(e),
			onBackConfigStep: () => this._goBackConfigStep(),
			onReloadEntry: (e) => void this._reloadEntry(e),
			onAboutPatch: (e) => {
				this._about = {
					...this._about,
					...e
				}, this._syncUrl();
			},
			onLoadIssues: () => void this._loadIssues(),
			onCopyText: (e) => void this.copyText(e)
		})}
      </div>
      ${this._toast ? r0(this._toast, "info", void 0, void 0, () => {
			this._toast = "";
		}) : E}
      ${rs(t, o, (e) => {
			this._tab = e, this._syncUrl();
		}, "Navigation", {
			active: this._tab === "system",
			label: this.isGerman ? "Einstellungen & Über" : "Settings & About",
			onClick: () => this._openSystem(this._sysTab)
		})}
    `;
	}
};
ly = dy, ly.baseStyles = [
	uv,
	go,
	ps,
	t0,
	p0,
	fs,
	p_,
	lv
], uy([A({ attribute: !1 })], dy.prototype, "hass", void 0), uy([A({ attribute: !1 })], dy.prototype, "route", void 0), uy([A({ type: Boolean })], dy.prototype, "narrow", void 0), uy([A({ type: Boolean })], dy.prototype, "standalone", void 0), uy([j()], dy.prototype, "_tab", void 0), uy([j()], dy.prototype, "_sysTab", void 0), uy([j()], dy.prototype, "_preferredEntryId", void 0), uy([j()], dy.prototype, "_toast", void 0), uy([j()], dy.prototype, "_overview", void 0), uy([j()], dy.prototype, "_about", void 0), uy([j()], dy.prototype, "_cfg", void 0), uy([j()], dy.prototype, "_resilienceState", void 0);
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/charts.js
var fy = o`
  .ha-chart-card {
    padding: var(--faserf-space-md, 1rem);
    border-radius: var(--faserf-radius-lg, 18px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-chart-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .ha-chart-title {
    margin: 0;
    font-size: var(--faserf-text-base, 1rem);
    font-weight: 700;
    color: var(--faserf-text);
  }
`, py, my = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, hy = class extends k {
	constructor() {
		super(...arguments), this._config = {}, this.eco = "ha";
	}
	setConfig(e) {
		this._config = e ?? {};
	}
	getCardSize() {
		return 3;
	}
	getGridOptions() {
		return {
			columns: 12,
			rows: 3,
			min_columns: 6,
			min_rows: 2
		};
	}
	updated(e) {
		if (super.updated(e), e.has("hass")) {
			let e = tr(this), t = er(e.theme, this.hass, this);
			nr(e.theme, e.oled, {
				root: this,
				eco: this.eco,
				hass: this.hass
			}), this.setAttribute("data-faserf-resolved-theme", t);
		}
	}
	findStateBySuffix(e) {
		let t = this.hass?.states ?? {}, n = Object.keys(t).find((t) => t.startsWith("sensor.") && e.some((e) => t.endsWith(e)));
		return n ? t[n].state : null;
	}
};
py = hy, py.styles = [uv, o`
      :host {
        display: block;
      }
      ha-card {
        display: block;
        padding: var(--faserf-space-md, 1rem);
        background: var(--ha-card-background, var(--faserf-surface));
        border: 1px solid var(--ha-card-border-color, var(--faserf-border));
        border-radius: var(--ha-card-border-radius, var(--faserf-radius-lg, 18px));
        color: var(--primary-text-color, var(--faserf-text));
      }
      .dc-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .dc-title {
        margin: 0;
        font-size: var(--faserf-text-base, 1rem);
        font-weight: 700;
      }
      .dc-link {
        color: var(--faserf-accent-text, var(--primary-color));
        text-decoration: none;
        font-size: var(--faserf-text-xs, 0.78rem);
        font-weight: 600;
        min-height: var(--faserf-tap-min, 44px);
        display: inline-flex;
        align-items: center;
      }
      .dc-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
        gap: 8px;
      }
      .dc-tile {
        background: var(--faserf-surface-2, var(--secondary-background-color));
        border: 1px solid var(--faserf-border, var(--divider-color));
        border-radius: var(--faserf-radius-sm, 10px);
        padding: 10px;
        text-align: center;
      }
      .dc-val {
        font-size: var(--faserf-text-lg, 1.125rem);
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: var(--faserf-text, var(--primary-text-color));
      }
      .dc-lbl {
        font-size: var(--faserf-text-xs, 0.75rem);
        color: var(--faserf-text-muted, var(--secondary-text-color));
      }
    `], my([A({ attribute: !1 })], hy.prototype, "hass", void 0), my([j()], hy.prototype, "_config", void 0), o`
  .ha-fe-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 12px 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    margin-bottom: 12px;
  }
  .ha-fe-crumbs {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    font-size: var(--faserf-text-sm, 0.875rem);
  }
  .ha-fe-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(192px, 1fr));
    gap: 10px;
  }
  .ha-fe-tile {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
    padding: 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    transition: border-color var(--faserf-duration-fast, 160ms) ease;
  }
  .ha-fe-tile:hover {
    border-color: var(--faserf-accent);
  }
  .ha-fe-btn {
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: var(--faserf-text);
    font: inherit;
    font-size: var(--faserf-text-xs, 0.78rem);
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .ha-fe-btn.primary {
    background: var(--faserf-accent);
    color: var(--faserf-on-accent);
    border-color: transparent;
  }
`, o`
  .ha-ir-card {
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-lg, 18px);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ha-ir-field label {
    display: block;
    font-size: var(--faserf-text-sm, 0.875rem);
    font-weight: 600;
    margin-bottom: 4px;
    color: var(--faserf-text);
  }
  .ha-ir-input,
  .ha-ir-textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: var(--faserf-text);
    font: inherit;
    min-height: var(--faserf-tap-min, 44px);
  }
  .ha-ir-textarea {
    min-height: 96px;
    resize: vertical;
  }
  .ha-ir-pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
    background: var(--faserf-surface-2);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-sm, 10px);
    padding: 12px;
    font-family: var(--faserf-font-mono);
    font-size: var(--faserf-text-xs, 0.78rem);
    max-height: 240px;
    overflow: auto;
  }
`, o`
  .ha-quota-buckets {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 10px;
  }
  .ha-quota-bucket {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .ha-quota-bucket-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.76rem;
    color: var(--muted);
  }
  .ha-quota-bucket-head strong {
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .ha-quota-bar-track {
    height: 7px;
    border-radius: 999px;
    background: var(--surface-2, rgba(255, 255, 255, 0.08));
    overflow: hidden;
  }
  .ha-quota-bar-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
    transition: width 300ms var(--ha-ui-spring, ease);
  }
  .ha-quota-bar-fill.warn {
    background: var(--warn, #f59e0b);
  }
  .ha-quota-bar-fill.neg {
    background: var(--neg, #ef4444);
  }
  .ha-breakdown-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-breakdown-row {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .ha-breakdown-head {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.78rem;
  }
  .ha-breakdown-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ha-breakdown-value {
    color: var(--muted);
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .ha-spark-bars {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 54px;
    padding-top: 4px;
  }
  .ha-spark-col {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    height: 100%;
    min-width: 0;
  }
  .ha-spark-bar {
    width: 100%;
    min-height: 2px;
    border-radius: 4px 4px 0 0;
    background: color-mix(in srgb, var(--accent) 80%, transparent);
    transition: height 240ms ease;
  }
  .ha-spark-lbl {
    font-size: 0.62rem;
    color: var(--muted);
    margin-top: 2px;
    white-space: nowrap;
  }
`, o`
  .ha-log-shell {
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-lg, 18px);
    overflow: hidden;
  }
  .ha-log-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    padding: 10px 12px;
    border-bottom: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
  }
  .ha-log-list {
    max-height: 420px;
    overflow: auto;
    font-family: var(--faserf-font-mono);
    font-size: var(--faserf-text-xs, 0.78rem);
  }
  .ha-log-row {
    display: grid;
    grid-template-columns: auto auto 1fr;
    gap: 8px;
    padding: 6px 12px;
    border-bottom: 1px solid var(--faserf-border);
    align-items: baseline;
  }
  .ha-log-row:last-child {
    border-bottom: none;
  }
  .ha-log-lvl {
    font-weight: 700;
    text-transform: uppercase;
    font-size: 0.7rem;
  }
  .ha-log-lvl.error { color: var(--faserf-err); }
  .ha-log-lvl.warning { color: var(--faserf-warn); }
  .ha-log-lvl.info { color: var(--faserf-info); }
  .ha-log-lvl.debug { color: var(--faserf-text-muted); }
`, o`
  .ha-std-shell {
    display: flex;
    flex-direction: column;
    gap: var(--faserf-space-md, 1rem);
    container-type: inline-size;
  }
  .ha-std-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 4px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
  }
  .ha-std-tab {
    appearance: none;
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 14px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid transparent;
    background: transparent;
    color: var(--faserf-text-muted, var(--muted));
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }
  .ha-std-tab[aria-selected="true"] {
    background: var(--faserf-accent, var(--accent));
    color: var(--faserf-on-accent, #ffffff);
  }
  .ha-std-tab:focus-visible,
  .ha-std-refresh:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
  }
  .ha-std-kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: var(--faserf-space-sm, 0.75rem);
  }
  .ha-std-card {
    padding: var(--faserf-density-pad, 1rem);
    border-radius: var(--faserf-radius-lg, 18px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-std-kpi-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--faserf-text-muted, var(--muted));
  }
  .ha-std-kpi-value {
    margin-block-start: 4px;
    font-size: clamp(1.25rem, 1rem + 0.8cqi, 1.65rem);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }
  .ha-std-kpi-sub {
    margin-block-start: 2px;
    font-size: 0.78rem;
    color: var(--faserf-text-muted, var(--muted));
  }
  .ha-std-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-std-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
    font-variant-numeric: tabular-nums;
  }
  .ha-std-refresh {
    appearance: none;
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 14px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface-2, var(--surface-2));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
  }
  @container (max-width: 34rem) {
    .ha-std-row {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`;
// panel/src/catalog-styles.ts
var gy = o`
  .gh-wrap { display: flex; flex-direction: column; gap: var(--space-3, 12px); padding-bottom: 18px; }
  .gh-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
  .gh-toolbar-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .gh-store-strip { display: flex; gap: 8px; overflow-x: auto; padding: 2px 0 6px; scrollbar-width: thin; }
  .gh-pill {
    border: 1px solid var(--line);
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    border-radius: var(--radius-full, 999px);
    padding: 6px 13px;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    transition: transform 140ms ease, background 140ms ease, border-color 140ms ease;
  }
  .gh-pill:hover { transform: translateY(-1px); border-color: var(--accent); }
  .gh-pill.active {
    background: var(--gh-store-primary, var(--accent));
    color: var(--accent-ink, var(--surface));
    border-color: transparent;
  }
  .gh-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; background: var(--gh-store-primary, var(--accent)); }
  .gh-count { opacity: 0.8; font-weight: 600; font-size: 0.74rem; font-variant-numeric: tabular-nums; }
  .gh-seg {
    display: inline-flex;
    border-radius: var(--radius-full, 999px);
    padding: 3px;
    background: var(--surface-2, var(--surface));
    border: 1px solid var(--line);
  }
  .gh-seg button {
    border: 0;
    background: transparent;
    color: var(--ink);
    padding: 5px 12px;
    border-radius: var(--radius-full, 999px);
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
  }
  .gh-seg button.active { background: var(--accent); color: var(--accent-ink, var(--surface)); }
  .gh-ext-btn {
    text-decoration: none;
    font-size: 0.78rem;
    font-weight: 700;
    padding: 6px 11px;
    border-radius: var(--radius-full, 999px);
    border: 1px solid var(--line);
    color: var(--ink);
    background: var(--surface-2, var(--surface));
  }

  /* Insights & KPIs */
  .gh-kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
    grid-auto-rows: 1fr;
    gap: var(--space-3, 12px);
    align-items: stretch;
  }
  .gh-kpi-grid > *, .gh-kpi-grid .ha-bento-card {
    height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .gh-split-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--space-3, 12px);
  }
  .gh-section-title {
    margin: 0 0 var(--space-2, 8px);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* Simulated Flyer Catalog */
  .gh-flyer-shell { display: flex; flex-direction: column; gap: 10px; }
  .gh-chapters { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; }
  .gh-chapter {
    border: 1px solid var(--line);
    border-radius: var(--radius-sm, 8px);
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 700;
    cursor: pointer;
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    white-space: nowrap;
  }
  .gh-chapter.active {
    background: var(--gh-store-primary, var(--accent));
    border-color: transparent;
    color: var(--accent-ink, var(--surface));
  }
  .gh-spread {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px;
    perspective: 1400px;
    transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
  }
  @media (min-width: 960px) { .gh-spread.two-up { grid-template-columns: 1fr 1fr; } }
  .gh-page {
    background: var(--surface);
    color: var(--ink);
    border-radius: var(--radius-lg, 14px);
    border: 1px solid var(--line);
    overflow: hidden;
    box-shadow: var(--shadow-md, 0 12px 32px color-mix(in srgb, var(--ink) 12%, transparent));
    display: flex;
    flex-direction: column;
    min-height: 460px;
  }
  .gh-page-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    color: var(--accent-ink, var(--surface));
    background: var(--gh-store-primary, var(--accent));
    border-bottom: 4px solid var(--gh-store-accent, var(--warn));
  }
  .gh-page-brand { font-size: 1.05rem; font-weight: 900; letter-spacing: 0.03em; text-transform: uppercase; }
  .gh-page-cat { font-size: 0.78rem; font-weight: 700; opacity: 0.94; }
  .gh-page-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 12px;
    flex: 1;
    background: var(--surface-2, var(--surface));
  }
  @media (min-width: 600px) { .gh-page-grid { grid-template-columns: repeat(3, 1fr); } }
  .gh-tile {
    position: relative;
    background: var(--surface);
    border-radius: var(--radius-md, 10px);
    border: 1px solid var(--line);
    padding: 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 6px;
    cursor: pointer;
    transition: transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease;
  }
  .gh-tile:hover {
    transform: translateY(-2px);
    border-color: var(--accent);
    box-shadow: var(--shadow-sm, 0 6px 16px color-mix(in srgb, var(--ink) 12%, transparent));
  }
  .gh-badge {
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 2;
    padding: 3px 7px;
    border-radius: 6px;
    font-size: 0.7rem;
    font-weight: 900;
    transform: rotate(-4deg);
    background: var(--gh-badge-bg, var(--err));
    color: var(--gh-badge-fg, var(--surface));
  }
  .gh-img-box {
    height: 96px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: var(--radius-sm, 8px);
    background: var(--surface-2, var(--surface));
  }
  .gh-img-box img { max-width: 100%; max-height: 100%; object-fit: contain; }
  .gh-tile-title {
    font-size: 0.78rem;
    font-weight: 800;
    line-height: 1.2;
    color: var(--ink);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .gh-tile-sub {
    font-size: 0.66rem;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .gh-price-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 4px; margin-top: 2px; }
  .gh-price-tag {
    background: var(--gh-price-bg, var(--warn));
    color: var(--gh-price-fg, var(--ink));
    padding: 3px 7px;
    border-radius: 6px;
    font-weight: 900;
    line-height: 1;
    display: inline-flex;
    align-items: flex-start;
    font-variant-numeric: tabular-nums;
  }
  .gh-price-eu { font-size: 1.25rem; }
  .gh-price-ct { font-size: 0.72rem; margin-left: 1px; margin-top: 1px; }
  .gh-old-price {
    font-size: 0.7rem;
    color: var(--muted);
    text-decoration: line-through;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .gh-quick-actions { display: flex; gap: 4px; justify-content: flex-end; }
  .gh-icon-btn {
    border: 1px solid var(--line);
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    border-radius: 6px;
    padding: 2px 6px;
    font-size: 0.7rem;
    font-weight: 700;
    cursor: pointer;
  }
  .gh-icon-btn.watched {
    background: color-mix(in srgb, var(--warn) 24%, var(--surface));
    border-color: var(--warn);
  }
  .gh-page-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 12px;
    font-size: 0.7rem;
    color: var(--muted);
    background: var(--surface);
    border-top: 1px solid var(--line);
  }
  .gh-nav-bar { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 6px 0; }
  .gh-nav-btn {
    border: 1px solid var(--line);
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    border-radius: var(--radius-full, 999px);
    padding: 7px 16px;
    font-weight: 700;
    cursor: pointer;
  }
  .gh-nav-btn:disabled { opacity: 0.4; cursor: default; }
  .gh-scrubber { width: 160px; accent-color: var(--gh-store-primary, var(--accent)); }

  /* Grid, Watchlist, Loyalty, Modal */
  .gh-filters { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  .gh-input {
    flex: 1;
    min-width: 180px;
    padding: 8px 12px;
    border-radius: var(--radius-md, 10px);
    border: 1px solid var(--line);
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    font-size: 0.86rem;
  }
  .gh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 10px; }
  .gh-card {
    border-radius: var(--radius-lg, 12px);
    padding: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .gh-card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
    flex-wrap: wrap;
  }
  .gh-card-title { margin: 0 0 10px; font-size: 0.96rem; font-weight: 700; color: var(--ink); }
  .gh-card-title-flush { margin: 0; font-size: 0.96rem; font-weight: 700; color: var(--ink); }
  .gh-watchlist-head { font-weight: 800; font-size: 0.86rem; margin-bottom: 8px; }
  .gh-watchlist-row { display: flex; flex-wrap: wrap; gap: 8px; }
  .gh-coupon-card { display: flex; flex-direction: column; gap: 6px; }
  .gh-coupon-title { font-weight: 800; font-size: 0.86rem; }
  .gh-coupon-meta { font-size: 0.78rem; color: var(--muted); }
  .gh-receipt-list { display: flex; flex-direction: column; gap: 8px; }
  .gh-receipt-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .gh-receipt-store { font-weight: 800; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .gh-receipt-meta { font-size: 0.78rem; color: var(--muted); }
  .gh-receipt-total { font-weight: 900; font-size: 1rem; font-variant-numeric: tabular-nums; }
  .gh-synced-pill {
    font-size: 0.7rem;
    padding: 2px 7px;
    border-radius: var(--radius-full, 999px);
    background: var(--ok);
    color: var(--accent-ink, var(--surface));
  }
  .gh-qr-card {
    background: var(--surface);
    color: var(--ink);
    border-radius: var(--radius-lg, 14px);
    padding: 14px;
    text-align: center;
    cursor: pointer;
    border: 1px solid var(--line);
  }
  .gh-qr-card img { width: 150px; height: 150px; object-fit: contain; image-rendering: pixelated; }
  .gh-qr-store { font-weight: 900; margin-bottom: 6px; }
  .gh-qr-code { padding: 20px; font-family: var(--font-mono, monospace); font-variant-numeric: tabular-nums; }
  .gh-qr-hint { font-size: 0.75rem; color: var(--muted); margin-top: 6px; }
  .gh-modal-backdrop {
    position: fixed;
    inset: 0;
    background: color-mix(in srgb, var(--ink) 55%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    padding: 16px;
  }
  .gh-modal {
    background: var(--surface);
    color: var(--ink);
    border: 1px solid var(--line);
    border-radius: var(--radius-xl, 16px);
    max-width: 480px;
    width: 100%;
    padding: 18px;
    max-height: 90vh;
    overflow-y: auto;
  }
  .gh-modal-qr { text-align: center; }
  .gh-modal-qr img { width: 260px; height: 260px; image-rendering: pixelated; }
  .gh-modal-qr-title { margin: 0 0 8px; }
  .gh-modal-qr-num { font-family: var(--font-mono, monospace); font-size: 1.1rem; margin-top: 8px; font-variant-numeric: tabular-nums; }
  .gh-modal-close { margin-top: 14px; }
  .gh-modal-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
  }
  .gh-modal-meta { font-size: 0.76rem; font-weight: 800; color: var(--muted); }
  .gh-modal-title { margin: 2px 0 6px; }
  .gh-modal-img-wrap {
    text-align: center;
    background: var(--surface-2, var(--surface));
    border: 1px solid var(--line);
    border-radius: var(--radius-md, 10px);
    padding: 10px;
    margin: 8px 0;
  }
  .gh-modal-img-wrap img { max-height: 170px; object-fit: contain; }
  .gh-modal-price-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 10px 0;
    gap: 8px;
  }
  .gh-modal-price { font-size: 1.5rem; font-weight: 900; font-variant-numeric: tabular-nums; }
  .gh-modal-base-price { font-size: 0.76rem; color: var(--muted); }
  .gh-discount-badge {
    margin-left: 8px;
    background: var(--err, #b91c1c);
    color: var(--err-ink, #ffffff);
    padding: 2px 7px;
    border-radius: 6px;
    font-size: 0.75rem;
    font-weight: 800;
  }
  .gh-modal-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .gh-modal-similar {
    margin-top: 14px;
    border-top: 1px solid var(--line);
    padding-top: 10px;
  }
  .gh-modal-similar-head { font-size: 0.78rem; font-weight: 800; margin-bottom: 6px; }
  .gh-modal-similar-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    padding: 3px 0;
    gap: 8px;
  }
  .gh-empty { padding: 32px 16px; text-align: center; color: var(--muted); font-size: 0.9rem; }
  .gh-toast {
    position: fixed;
    bottom: 84px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--ink);
    color: var(--surface);
    padding: 8px 16px;
    border-radius: var(--radius-full, 999px);
    font-size: 0.82rem;
    font-weight: 700;
    z-index: 10000;
  }
  :is(
    .gh-pill,
    .gh-seg button,
    .gh-ext-btn,
    .gh-chapter,
    .gh-tile,
    .gh-icon-btn,
    .gh-nav-btn,
    .gh-qr-card,
    .gh-input,
    .gh-scrubber
  ):focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    .gh-pill,
    .gh-tile,
    .gh-spread {
      transition: none !important;
    }
    .gh-pill:hover,
    .gh-tile:hover {
      transform: none !important;
    }
  }
  svg text { fill: currentColor !important; }
  :host {
    --faserf-text: currentColor;
    --faserf-text-muted: currentColor;
  }
`, _y = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='120' viewBox='0 0 160 120'%3E%3Crect width='160' height='120' rx='12' fill='%23e5e7eb'/%3E%3Cpath d='M52 78l16-20 14 16 10-12 16 16H52z' fill='%239ca3af'/%3E%3Ccircle cx='66' cy='46' r='8' fill='%239ca3af'/%3E%3C/svg%3E";
// panel/src/views/flipbook-view.ts
function e2(e, t) {
	let n = e.currentTarget;
	n && ((n.dataset.fallbackStage || "0") === "0" && t && t.startsWith("https://") ? (n.dataset.fallbackStage = "1", n.src = t ? `/api/grocery_hub/image?url=${encodeURIComponent(t)}` : "") : (n.dataset.fallbackStage = "2", n.src = _y));
}
function t2(e, t, n, r) {
	let i = function(e) {
		let t = (e || "").replace(/\s+/g, " ").trim(), n = t.match(/(\d+)[.,](\d{2})/);
		return n ? {
			euros: n[1],
			cents: n[2],
			currency: "€"
		} : {
			euros: t || "—",
			cents: "",
			currency: ""
		};
	}(e.price_display), a = t.has(e.title.toLowerCase());
	return w`
    <article
      class="gh-tile"
      style=${r ? `--gh-badge-bg:${r.badge_bg};--gh-badge-fg:${r.badge_fg};--gh-price-bg:${r.price_bg};--gh-price-fg:${r.price_fg};` : ""}
      @click=${() => n.onSelectOffer(e)}
      @keydown=${(t) => {
		(t.key === "Enter" || t.key === " ") && (t.preventDefault(), n.onSelectOffer(e));
	}}
      role="button"
      tabindex="0"
      aria-label=${`${e.title}, ${e.price_display}`}
    >
      ${e.discount_badge ? w`<span class="gh-badge">${e.discount_badge}</span>` : e.is_bonus ? w`<span class="gh-badge">APP</span>` : E}
      <div class="gh-img-box">
        <img
          src=${e.image_url || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='120' viewBox='0 0 160 120'%3E%3Crect width='160' height='120' rx='12' fill='%23e5e7eb'/%3E%3Cpath d='M52 78l16-20 14 16 10-12 16 16H52z' fill='%239ca3af'/%3E%3Ccircle cx='66' cy='46' r='8' fill='%239ca3af'/%3E%3C/svg%3E"}
          alt=${e.title}
          loading="lazy"
          referrerpolicy="no-referrer"
          @error=${(t) => e2(t, e.image_url)}
        />
      </div>
      <div>
        <div class="gh-tile-title">${e.title}</div>
        <div class="gh-tile-sub">${e.base_price || e.brand || e.store_name}</div>
      </div>
      <div class="gh-price-row">
        <div>
          ${e.old_price_display ? w`<div class="gh-old-price">${e.old_price_display}</div>` : E}
          <div class="gh-price-tag">
            <span class="gh-price-eu">${i.euros}</span>
            ${i.cents ? w`<span class="gh-price-ct">,${i.cents} ${i.currency}</span>` : E}
          </div>
        </div>
        <div class="gh-quick-actions" @click=${(e) => e.stopPropagation()}>
          <button
            type="button"
            class="gh-icon-btn ${a ? "watched" : ""}"
            title="Watchlist"
            aria-label=${a ? `Remove ${e.title} from watchlist` : `Add ${e.title} to watchlist`}
            aria-pressed=${a ? "true" : "false"}
            @click=${() => n.onToggleWatch(e)}
          >
            ${a ? "★" : "☆"}
          </button>
          <button
            type="button"
            class="gh-icon-btn"
            title="Add to Shopping List"
            aria-label=${`Add ${e.title} to shopping list`}
            @click=${() => n.onAddToTodo(e)}
          >
            +
          </button>
        </div>
      </div>
    </article>
  `;
}
function n2(e, t, n, r, i, a) {
	if (!e.length) return w`
      <div class="gh-card gh-empty">
        No flyer offers available yet. Connect a supermarket in <b>Config</b> or press <b>Refresh</b>.
      </div>
    `;
	let o = Math.max(0, Math.min(t, e.length - 1)), s = n ? 2 : 1, c = n ? e.slice(o, o + 2) : [e[o]], l = c[0], u = r.get(l.store), d = new Set(e.map((e) => e.store)).size > 1, f = [], p = /* @__PURE__ */ new Set();
	e.forEach((e, t) => {
		let n = `${e.store}:${e.category}`;
		if (!p.has(n)) {
			p.add(n);
			let i = r.get(e.store);
			f.push({
				label: d ? `${i?.name || e.store} · ${e.category}` : e.category,
				firstIdx: t,
				store: e.store,
				color: i?.primary || "var(--accent)"
			});
		}
	});
	let m = o <= 0, h = o + s >= e.length;
	return w`
    <div class="gh-flyer-shell">
      <div class="gh-chapters">
        ${f.map((e) => {
		let t = l.store === e.store && l.category === e.label.replace(/^.*·\s*/, "");
		return w`
              <button
                type="button"
                aria-pressed=${t ? "true" : "false"}
                class="gh-chapter ${t ? "active" : ""}"
                style=${l.store === e.store ? `--gh-store-primary:${u?.primary || e.color};` : ""}
                @click=${() => a.onPageChange(e.firstIdx)}
              >
                ${e.label}
              </button>
            `;
	})}
      </div>

      <div class="gh-spread ${n && c.length > 1 ? "two-up" : ""}">
        ${c.map((t, n) => {
		let s = r.get(t.store);
		return w`
            <section class="gh-page" style=${s ? `--gh-store-primary:${s.primary};--gh-store-accent:${s.accent};` : ""}>
              <header class="gh-page-head">
                <div>
                  <div class="gh-page-brand">${s?.name || t.store}</div>
                  <div class="gh-page-cat">${t.category}</div>
                </div>
                <div class="gh-page-cat">
                  ${s?.valid_until ? `Gültig bis ${s.valid_until}` : "Wochenangebote"}
                </div>
              </header>
              <div class="gh-page-grid">
                ${t.items.map((e) => t2(e, i, a, r.get(e.provider)))}
              </div>
              <footer class="gh-page-foot">
                <span>${s?.name || t.store} Digital Prospekt</span>
                <span>Seite ${o + n + 1} / ${e.length}</span>
              </footer>
            </section>
          `;
	})}
      </div>

      <div class="gh-nav-bar">
        <button
          class="gh-nav-btn"
          ?disabled=${m}
          @click=${() => a.onPageChange(Math.max(0, o - s))}
        >
          ← Zurück
        </button>
        <input
          class="gh-scrubber"
          type="range"
          aria-label="Flyer page selector"
          min="0"
          max=${Math.max(0, e.length - 1)}
          .value=${String(o)}
          @input=${(e) => {
		let t = Number(e.target.value);
		a.onPageChange(t);
	}}
        />
        <span style="font-size:0.8rem;font-weight:700;">
          ${c.length > 1 ? `${o + 1}–${o + c.length} / ${e.length}` : `${o + 1} / ${e.length}`}
        </span>
        <button
          class="gh-nav-btn"
          ?disabled=${h}
          @click=${() => a.onPageChange(Math.min(e.length - 1, o + s))}
        >
          Weiter →
        </button>
      </div>
    </div>
  `;
}
// panel/src/views/grid-view.ts
function r2(e, t, n, r, i, a, o) {
	let s = i.search.trim().toLowerCase(), c = e.filter((e) => {
		if (i.onlyBonus && !e.is_bonus || i.week === "current" && e.is_next_week || i.week === "next" && !e.is_next_week) return !1;
		if (s) {
			let t = `${e.title} ${e.brand} ${e.category} ${e.store_name}`.toLowerCase();
			return s.split(/\s+/).every((e) => t.includes(e));
		}
		return !0;
	});
	return c.sort((e, t) => i.sortBy === "price" ? (e.price ?? 9999) - (t.price ?? 9999) : i.sortBy === "store" ? e.store_name.localeCompare(t.store_name) : (t.discount_percent ?? 0) - (e.discount_percent ?? 0)), w`
    <div class="gh-wrap">
      ${t.length ? w`
            <div class="gh-card">
              <div class="gh-watchlist-head">
                ★ Watchlist Price Comparison
              </div>
              <div class="gh-watchlist-row">
                ${t.map((e) => w`
                    <button
                      class="gh-pill"
                      @click=${() => a({ search: e.query })}
                    >
                      <span>${e.query}</span>
                      <span class="gh-count">
                        ${e.best_price_display ? `${e.best_price_display} @ ${e.best_store}` : "No deal"}
                      </span>
                    </button>
                  `)}
              </div>
            </div>
          ` : E}

      <div class="gh-filters">
        <input
          class="gh-input"
          type="search"
          placeholder="Search offers (e.g. Butter, Milch, Kaffee)…"
          .value=${i.search}
          @input=${(e) => a({ search: e.target.value })}
        />
        <select
          class="gh-pill"
          .value=${i.sortBy}
          @change=${(e) => a({ sortBy: e.target.value })}
        >
          <option value="discount">Sort: Best Discount %</option>
          <option value="price">Sort: Lowest Price</option>
          <option value="store">Sort: Store</option>
        </select>
        <button
          class="gh-pill ${i.onlyBonus ? "active" : ""}"
          @click=${() => a({ onlyBonus: !i.onlyBonus })}
        >
          App / Bonus Only
        </button>
      </div>

      ${c.length ? w`
            <div class="gh-grid">
              ${c.slice(0, 120).map((e) => t2(e, r, o, n.get(e.provider)))}
            </div>
          ` : w`<div class="gh-card gh-empty">No matching offers found.</div>`}
    </div>
  `;
}
// panel/src/views/catalog-view.ts
function i2(e) {
	let { payload: t, selectedStore: n, mode: r, pageIndex: i, twoUp: a, filter: o, loading: s, cb: c } = e;
	if (!t && s) return w`<div class="gh-card gh-empty">Loading digital Flyer Catalog…</div>`;
	let l = t?.stores || [], u = new Map(l.map((e) => [e.id, e])), d = new Set((t?.product_filters || []).map((e) => e.trim().toLowerCase())), f = t?.offers || [], p = n === "all" ? f : f.filter((e) => e.provider === n), m = [];
	t?.pages_by_store && (n === "all" ? Object.values(t.pages_by_store).forEach((e) => {
		m = m.concat(e);
	}) : m = t.pages_by_store[n] || []);
	let h = n === "all" ? void 0 : u.get(n);
	return w`
    <div class="gh-wrap">
      <div class="gh-toolbar">
        <div class="gh-seg" role="tablist" aria-label="Catalog view mode">
          <button
            type="button"
            role="tab"
            aria-selected=${r === "flipbook" ? "true" : "false"}
            class=${r === "flipbook" ? "active" : ""}
            @click=${() => e.onModeChange("flipbook")}
          >
            📖 Flyer Catalog
          </button>
          <button
            type="button"
            role="tab"
            aria-selected=${r === "grid" ? "true" : "false"}
            class=${r === "grid" ? "active" : ""}
            @click=${() => e.onModeChange("grid")}
          >
            ⊞ Grid & Compare
          </button>
        </div>
        <div class="gh-toolbar-actions">
          ${h?.prospekt_url ? w`
                <a
                  class="gh-ext-btn"
                  href=${h.prospekt_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ↗ Official Flyer
                </a>
              ` : E}
          <button class="gh-pill" ?disabled=${s} @click=${e.onRefresh}>
            ${s ? "Refreshing…" : "↻ Refresh"}
          </button>
        </div>
      </div>

      <div class="gh-store-strip" role="group" aria-label="Filter by supermarket">
        <button
          type="button"
          aria-pressed=${n === "all" ? "true" : "false"}
          class="gh-pill ${n === "all" ? "active" : ""}"
          @click=${() => e.onSelectStore("all")}
        >
          All Stores <span class="gh-count">${f.length}</span>
        </button>
        ${l.map((t) => w`
            <button
              type="button"
              aria-pressed=${n === t.id ? "true" : "false"}
              class="gh-pill ${n === t.id ? "active" : ""}"
              style="--gh-store-primary:${t.primary};"
              @click=${() => e.onSelectStore(t.id)}
            >
              <span class="gh-dot" style="background:${t.primary};"></span>
              ${t.name}
              <span class="gh-count">${t.offer_count}</span>
            </button>
          `)}
      </div>

      ${r === "flipbook" ? n2(m, i, a, u, d, c) : r2(p, t?.watchlist || [], u, d, o, e.onFilterChange, c)}
    </div>
  `;
}
function a2(e, t, n, r, i, a, o) {
	if (!e) return E;
	let s = e.title.split(/\s+/)[0]?.toLowerCase() || "", c = s.length >= 3 ? t.filter((t) => t.id !== e.id && t.title.toLowerCase().includes(s)).slice(0, 4) : [], l = r || n[0]?.entity_id || "todo.shopping_list";
	return w`
    <div class="gh-modal-backdrop" @click=${i}>
      <div
        class="gh-modal"
        role="dialog"
        aria-modal="true"
        aria-label=${e.title}
        @click=${(e) => e.stopPropagation()}
      >
        <div class="gh-modal-head">
          <div>
            <div class="gh-modal-meta">
              ${e.store_name} · ${e.category}
            </div>
            <h3 class="gh-modal-title">${e.title}</h3>
          </div>
          <button
            type="button"
            class="gh-icon-btn"
            aria-label="Close offer details"
            @click=${i}
          >✕</button>
        </div>
        <div class="gh-modal-img-wrap">
          <img
            src=${e.image_url || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='120' viewBox='0 0 160 120'%3E%3Crect width='160' height='120' rx='12' fill='%23e5e7eb'/%3E%3Cpath d='M52 78l16-20 14 16 10-12 16 16H52z' fill='%239ca3af'/%3E%3Ccircle cx='66' cy='46' r='8' fill='%239ca3af'/%3E%3C/svg%3E"}
            alt=${e.title}
            referrerpolicy="no-referrer"
            @error=${(t) => e2(t, e.image_url)}
          />
        </div>
        <div class="gh-modal-price-row">
          <div>
            <span class="gh-modal-price">${e.price_display}</span>
            ${e.old_price_display ? w`<span class="gh-old-price" style="margin-left:8px;">${e.old_price_display}</span>` : E}
            ${e.discount_badge ? w`<span class="gh-discount-badge">${e.discount_badge}</span>` : E}
          </div>
          <div class="gh-modal-base-price">${e.base_price}</div>
        </div>
        <div class="gh-modal-actions">
          <button type="button" class="gh-pill active" @click=${() => a(e, l)}>
            + Add to Shopping List
          </button>
          <button type="button" class="gh-pill" @click=${() => o(e)}>
            ★ Toggle Watchlist
          </button>
          ${e.prospekt_url ? w`
                <a class="gh-ext-btn" href=${e.prospekt_url} target="_blank" rel="noopener noreferrer">
                  ↗ Prospekt
                </a>
              ` : E}
        </div>
        ${c.length ? w`
              <div class="gh-modal-similar">
                <div class="gh-modal-similar-head">
                  Similar Deals at Other Stores
                </div>
                ${c.map((e) => w`
                    <div class="gh-modal-similar-row">
                      <span>${e.store_name}: ${e.title}</span>
                      <b>${e.price_display}</b>
                    </div>
                  `)}
              </div>
            ` : E}
      </div>
    </div>
  `;
}
// panel/src/views/custom-view.ts
function o2(e, t) {
	if (!e && !t) return null;
	let n = e?.offers ?? [], r = n.map((e) => e.discount_percent).filter((e) => typeof e == "number" && Number.isFinite(e) && e > 0), i = r.length > 0 ? r.reduce((e, t) => e + t, 0) / r.length / 100 : 0, a = n.filter((e) => e.is_bonus).length, o = (t?.receipts ?? []).reduce((e, t) => e + (typeof t.total == "number" && Number.isFinite(t.total) ? t.total : 0), 0), s = (t?.coupons ?? []).filter((e) => e.activated).length, c = (e?.stores ?? []).slice(0, 8).sort((e, t) => t.offer_count - e.offer_count).map((e) => ({
		label: e.name,
		value: e.offer_count,
		displayValue: M(e.offer_count)
	})), l = (e?.watchlist ?? []).filter((e) => e.on_sale || e.match_count > 0).length;
	return {
		totalOffers: n.length,
		storeCount: e?.stores?.length ?? 0,
		avgDiscount: i,
		bonusCount: a,
		regularCount: Math.max(0, n.length - a),
		totalReceiptsValue: o,
		couponsActive: s,
		storeBars: c,
		watchlistHits: l
	};
}
function s2(e, t) {
	let n = o2(t?.catalog ?? null, t?.loyalty ?? null), r = {
		loading: !!t?.loading && !n,
		error: null,
		data: n,
		isEmpty: (e) => !e || e.totalOffers === 0 && e.couponsActive === 0
	};
	return w`
    <div class="ha-tab-enter gh-wrap">
      ${hs({
		eyebrow: `${e.domain} · deals & loyalty`,
		value: e.panelConfig?.customSubpage?.label || "Deals Intelligence",
		subtitle: "Supermarket savings breakdown, loyalty cards, coupons & receipts",
		badge: ms(`v${e.version}`, "accent")
	})}

      ${oi(r, {
		skeletonCount: 4,
		emptyHeading: "No grocery deal metrics yet",
		emptyDescription: "Refresh offers or connect a supermarket provider in Config to see savings analytics.",
		emptyActionLabel: t?.onRefresh ? "Refresh Offers" : void 0,
		onEmptyAction: t?.onRefresh,
		renderData: (e) => w`
          <div class="gh-kpi-grid">
            ${pv({
			label: "Active Offers",
			value: M(e.totalOffers),
			delta: `${M(e.storeCount)} stores`,
			deltaTone: "accent"
		})}
            ${pv({
			label: "Avg Discount",
			value: function(e, t) {
				return M(e, {
					style: "percent",
					maximumFractionDigits: 1,
					...t
				});
			}(e.avgDiscount, { maximumFractionDigits: 1 }),
			delta: `${M(e.bonusCount)} app/bonus`,
			deltaTone: e.avgDiscount >= .2 ? "pos" : "accent"
		})}
            ${pv({
			label: "Watchlist Hits",
			value: M(e.watchlistHits),
			delta: `${M(e.couponsActive)} coupons active`,
			deltaTone: e.watchlistHits > 0 ? "pos" : "warn"
		})}
            ${pv({
			label: "Receipts Total",
			value: ur(e.totalReceiptsValue, "EUR"),
			delta: "Synced spend history",
			deltaTone: "accent"
		})}
          </div>

          <div class="gh-split-grid">
            <div class="gh-card">
              <h3 class="gh-section-title">Offers by Supermarket</h3>
              ${e.storeBars.length ? ho(e.storeBars) : w`<p class="gh-coupon-meta">No store breakdown available.</p>`}
            </div>
            <div class="gh-card">
              <h3 class="gh-section-title">Deal Type Split</h3>
              ${mo([{
			label: "Regular",
			value: e.regularCount
		}, {
			label: "App / Bonus",
			value: e.bonusCount
		}], {
			size: 132,
			centerLabel: "Deals"
		})}
            </div>
          </div>
        `
	})}
    </div>
  `;
}
// panel/src/views/loyalty-view.ts
function c2(e, t, n, r) {
	if (!e) return w`<div class="gh-card gh-empty">Loading loyalty cards, coupons & receipts…</div>`;
	let i = new Set(e.synced_receipt_ids || []);
	return w`
    <div class="gh-wrap">
      <div class="gh-card">
        <h3 class="gh-card-title">Loyalty Card QR Codes</h3>
        ${e.cards.length ? w`
              <div class="gh-grid">
                ${e.cards.map((e) => w`
                    <div
                      class="gh-qr-card"
                      role="button"
                      tabindex="0"
                      aria-label=${`Enlarge ${e.store_name} loyalty card QR code`}
                      @click=${() => t(e)}
                      @keydown=${(n) => {
		(n.key === "Enter" || n.key === " ") && (n.preventDefault(), t(e));
	}}
                    >
                      <div class="gh-qr-store">${e.store_name}</div>
                      ${e.image_url ? w`<img src=${e.image_url} alt=${e.store_name} />` : w`<div class="gh-qr-code">${e.card_number}</div>`}
                      <div class="gh-qr-hint">Tap to enlarge for scanner</div>
                    </div>
                  `)}
              </div>
            ` : w`<div class="gh-empty">No loyalty cards configured yet. Add card numbers in Config.</div>`}
      </div>

      <div class="gh-card">
        <h3 class="gh-card-title">Digital Coupons (${e.coupons.length})</h3>
        ${e.coupons.length ? w`
              <div class="gh-grid">
                ${e.coupons.map((e) => w`
                    <div class="gh-card gh-coupon-card">
                      <div class="gh-coupon-title">${e.title}</div>
                      <div class="gh-coupon-meta">
                        ${e.discount} ${e.valid_until ? `· until ${e.valid_until}` : ""}
                      </div>
                      <button
                        class="gh-pill ${e.activated ? "active" : ""}"
                        ?disabled=${e.activated}
                        @click=${() => n(e)}
                      >
                        ${e.activated ? "✓ Activated" : "Activate Coupon"}
                      </button>
                    </div>
                  `)}
              </div>
            ` : w`<div class="gh-empty">No active coupons (connect Lidl Plus or Norma).</div>`}
      </div>

      <div class="gh-card">
        <div class="gh-card-head">
          <h3 class="gh-card-title-flush">Supermarket Receipts (${e.receipts.length})</h3>
          ${e.finance_hub_available && r ? w`<button class="gh-pill active" @click=${r}>↻ Sync to Finance Hub</button>` : E}
        </div>
        ${e.receipts.length ? w`
              <div class="gh-receipt-list">
                ${e.receipts.map((e) => {
		let t = i.has(`${e.provider}:${e.id}`);
		return w`
                    <div class="gh-card gh-receipt-row">
                      <div>
                        <div class="gh-receipt-store">
                          ${e.market || e.store_name}
                          ${t ? w`<span class="gh-synced-pill">✓ Finance Hub</span>` : E}
                        </div>
                        <div class="gh-receipt-meta">${e.store_name} · ${e.date} · ${e.item_count} items</div>
                      </div>
                      <div class="gh-receipt-total">${e.total_display}</div>
                    </div>
                  `;
	})}
              </div>
            ` : w`<div class="gh-empty">No receipts stored yet (connect Lidl Plus or PENNY eBons).</div>`}
      </div>
    </div>
  `;
}
function l2(e, t) {
	return e ? w`
    <div class="gh-modal-backdrop" @click=${t}>
      <div
        class="gh-modal gh-modal-qr"
        role="dialog"
        aria-modal="true"
        aria-label=${`${e.store_name} loyalty card`}
        @click=${(e) => e.stopPropagation()}
      >
        <h2 class="gh-modal-qr-title">${e.store_name}</h2>
        ${e.image_url ? w`<img src=${e.image_url} alt=${e.store_name} />` : E}
        <div class="gh-modal-qr-num">${e.card_number}</div>
        <button type="button" class="gh-nav-btn gh-modal-close" @click=${t}>Close</button>
      </div>
    </div>
  ` : E;
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
function u2(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// panel/src/index.ts
var d2 = class extends dy {
	constructor(...e) {
		super(...e), this._catalog = null, this._loyalty = null, this._loading = !1, this._selectedStore = "all", this._mode = "flipbook", this._pageIndex = 0, this._twoUp = typeof window < "u" ? window.innerWidth >= 960 : !0, this._filter = {
			search: "",
			sortBy: "discount",
			onlyBonus: !1,
			week: "all"
		}, this._activeOffer = null, this._enlargedCard = null, this._hubToast = "", this._loadedOnce = !1, this._appliedDefaultMode = !1, this._hubToastTimer = null, this._resizeHandler = () => {
			this._twoUp = window.innerWidth >= 960;
		}, this._keyHandler = (e) => {
			if (e.key === "Escape") {
				this._activeOffer &&= null, this._enlargedCard &&= null;
				return;
			}
			if (this._mode !== "flipbook" || this._activeOffer || this._enlargedCard) return;
			let t = Math.max(0, this._activePageCount() - 1), n = this._twoUp ? 2 : 1;
			e.key === "ArrowRight" && (this._pageIndex = Math.min(t, this._pageIndex + n)), e.key === "ArrowLeft" && (this._pageIndex = Math.max(0, this._pageIndex - n));
		};
	}
	_activePageCount() {
		let e = this._catalog?.pages_by_store;
		return e ? this._selectedStore === "all" ? Object.values(e).reduce((e, t) => e + t.length, 0) : (e[this._selectedStore] || []).length : 0;
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener("resize", this._resizeHandler), window.addEventListener("keydown", this._keyHandler);
	}
	disconnectedCallback() {
		window.removeEventListener("resize", this._resizeHandler), window.removeEventListener("keydown", this._keyHandler), this._hubToastTimer !== null && (window.clearTimeout(this._hubToastTimer), this._hubToastTimer = null), super.disconnectedCallback();
	}
	updated(e) {
		super.updated?.(e), this.hass?.callWS && !this._loadedOnce && (this._loadedOnce = !0, this._loadAll());
	}
	get repoMeta() {
		return an;
	}
	_showToast(e) {
		this._hubToast = e, this._hubToastTimer !== null && window.clearTimeout(this._hubToastTimer), this._hubToastTimer = window.setTimeout(() => {
			this._hubToast === e && (this._hubToast = ""), this._hubToastTimer = null;
		}, 2600);
	}
	async _loadAll() {
		if (this.hass?.callWS) {
			this._loading = !0;
			try {
				let [e, t] = await Promise.all([this.hass.callWS({ type: "grocery_hub/catalog" }), this.hass.callWS({ type: "grocery_hub/loyalty" })]);
				this._catalog = e, this._loyalty = t, !this._appliedDefaultMode && e?.default_view_mode && (this._mode = e.default_view_mode === "grid" ? "grid" : "flipbook", this._appliedDefaultMode = !0);
			} catch (e) {
				console.error("Failed loading Grocery Hub data:", e), this._showToast("Failed to load catalog");
			} finally {
				this._loading = !1;
			}
		}
	}
	async _refreshAll() {
		if (this.hass?.callWS) {
			this._loading = !0;
			try {
				await this.hass.callWS({ type: "grocery_hub/refresh" }), await this._loadAll(), this._showToast("Offers refreshed");
			} finally {
				this._loading = !1;
			}
		}
	}
	async _addToTodo(e, t) {
		if (!this.hass?.callWS) return;
		let n = t || this._catalog?.default_todo_entity || this._catalog?.todo_entities?.[0]?.entity_id || "todo.shopping_list", r = `${e.title} (${e.price_display} @ ${e.store_name})`;
		try {
			await this.hass.callWS({
				type: "grocery_hub/add_to_todo",
				entity_id: n,
				item: r
			}), this._showToast(`Added to ${n}`);
		} catch {
			this._showToast("Could not add to shopping list");
		}
	}
	async _toggleWatch(e) {
		if (this.hass?.callWS) try {
			let t = await this.hass.callWS({
				type: "grocery_hub/toggle_watchlist",
				keyword: e.title
			});
			this._showToast(t.added ? "Added to watchlist" : "Removed from watchlist"), await this._loadAll();
		} catch {
			this._showToast("Could not update watchlist");
		}
	}
	async _activateCoupon(e) {
		if (this.hass?.callWS) try {
			await this.hass.callWS({
				type: "grocery_hub/activate_coupon",
				coupon_id: e.id,
				entry_id: e.entry_id
			}), this._showToast("Coupon activated"), await this._loadAll();
		} catch {
			this._showToast("Coupon activation failed");
		}
	}
	async _syncReceiptsToFinanceHub() {
		if (this.hass?.callWS) try {
			let e = await this.hass.callWS({ type: "grocery_hub/sync_receipts" });
			this._showToast(`Synced ${e.synced} receipt(s) to Finance Hub`), await this._loadAll();
		} catch {
			this._showToast("Finance Hub sync failed");
		}
	}
	renderHomeSection() {
		return w`
      ${i2({
			payload: this._catalog,
			selectedStore: this._selectedStore,
			mode: this._mode,
			pageIndex: this._pageIndex,
			twoUp: this._twoUp,
			filter: this._filter,
			loading: this._loading,
			onSelectStore: (e) => {
				this._selectedStore = e, this._pageIndex = 0;
			},
			onModeChange: (e) => {
				this._mode = e;
			},
			onFilterChange: (e) => {
				this._filter = {
					...this._filter,
					...e
				};
			},
			onRefresh: () => void this._refreshAll(),
			cb: {
				onPageChange: (e) => {
					this._pageIndex = e;
				},
				onSelectOffer: (e) => {
					this._activeOffer = e;
				},
				onAddToTodo: (e) => void this._addToTodo(e),
				onToggleWatch: (e) => void this._toggleWatch(e)
			}
		})}
      ${a2(this._activeOffer, this._catalog?.offers || [], this._catalog?.todo_entities || [], this._catalog?.default_todo_entity || "", () => {
			this._activeOffer = null;
		}, (e, t) => void this._addToTodo(e, t), (e) => void this._toggleWatch(e))}
      ${this._hubToast ? w`<div class="gh-toast" role="status" aria-live="polite">${this._hubToast}</div>` : E}
    `;
	}
	renderCustomSection() {
		return w`
      ${s2(an, {
			catalog: this._catalog,
			loyalty: this._loyalty,
			loading: this._loading,
			onRefresh: () => void this._refreshAll()
		})}
      ${c2(this._loyalty, (e) => {
			this._enlargedCard = e;
		}, (e) => void this._activateCoupon(e), () => void this._syncReceiptsToFinanceHub())}
      ${l2(this._enlargedCard, () => {
			this._enlargedCard = null;
		})}
      ${this._hubToast ? w`<div class="gh-toast" role="status" aria-live="polite">${this._hubToast}</div>` : E}
    `;
	}
}, f2 = (d2.styles = [
	...dy.baseStyles,
	dv,
	fy,
	gy
], d2);
u2([j()], f2.prototype, "_catalog", void 0), u2([j()], f2.prototype, "_loyalty", void 0), u2([j()], f2.prototype, "_loading", void 0), u2([j()], f2.prototype, "_selectedStore", void 0), u2([j()], f2.prototype, "_mode", void 0), u2([j()], f2.prototype, "_pageIndex", void 0), u2([j()], f2.prototype, "_twoUp", void 0), u2([j()], f2.prototype, "_filter", void 0), u2([j()], f2.prototype, "_activeOffer", void 0), u2([j()], f2.prototype, "_enlargedCard", void 0), u2([j()], f2.prototype, "_hubToast", void 0), f2 = u2([en("grocery-hub-panel")], f2);
export { f2 as GroceryHubPanel };
