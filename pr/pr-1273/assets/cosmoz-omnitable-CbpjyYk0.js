import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{$ as t,At as n,Bt as r,C as i,Dt as a,E as o,G as s,Gt as c,Ht as l,I as u,It as d,J as f,Jt as p,Kt as m,L as h,M as g,Mt as _,O as v,P as y,Pt as b,Q as x,Rt as S,S as C,St as w,Tt as ee,U as T,Ut as te,V as ne,X as re,Y as ie,Yt as E,_ as ae,_t as D,a as oe,at as se,b as ce,bt as le,ct as ue,d as de,dt as fe,et as pe,f as me,ft as he,gt as O,ht as ge,i as _e,it as ve,kt as ye,l as be,lt as xe,m as Se,mt as Ce,n as k,nt as we,o as Te,ot as Ee,p as De,pt as Oe,qt as ke,r as A,rt as Ae,st as je,tt as Me,u as j,ut as M,v as Ne,vt as Pe,w as Fe,wt as Ie,xt as Le,y as N,z as Re}from"./iframe-D-6Xowv0.js";import{A as ze,B as P,C as Be,D as Ve,E as He,F,G as Ue,H as We,I as Ge,J as Ke,K as qe,L as Je,M as Ye,N as Xe,O as Ze,P as I,R as Qe,S as $e,T as et,U as tt,V as L,W as nt,X as rt,Y as it,Z as at,_ as ot,d as st,f as ct,g as lt,h as ut,j as dt,k as ft,l as pt,m as mt,n as ht,r as gt,s as _t,t as vt,u as yt,v as bt,w as xt,x as St,y as Ct,z as wt}from"./dist-CRkDVU-1.js";var Tt,Et;function R(){return(R=e((()=>{g(),xe(),Ee(),O(),Tt=M`
	:host {
		display: flex;
		cursor: pointer;
	}
	:host(:not([light])) {
		position: absolute;
		right: calc(var(--cz-spacing) * -4);
		z-index: 1;
	}

	:host(:not([visible])) {
		display: none !important;
	}

	:host .icon {
		top: 10px;
		color: var(--cz-color-text-disabled);
		border-radius: var(--cz-radius-full);
		box-sizing: border-box;
		transition:
			background-color 0.25s,
			color 0.25s;
		float: right;
	}

	:host .icon:hover {
		opacity: 0.6;
	}
`,Et=()=>p`
	<style>
		${Tt}
	</style>
	${u({className:`icon`,width:`18`,height:`18`})}
`,customElements.define(`cosmoz-clear-button`,D(Et))})))()}var z,Dt,Ot,kt,At,B;function V(){return(V=e((()=>{L(),z=({valuePath:e},t)=>P(t,e),Dt=z,Ot=z,kt=({valuePath:e},t)=>n=>{let r=P(n,e);return r!=null&&r.toString().toLowerCase().trim().includes(t.toLowerCase().trim())},At=(e,t)=>t===``||t==null?null:t,B=e=>class extends e{static get properties(){return{isOmnitableColumn:{type:Boolean,value:!0},title:{type:String},valuePath:{type:String,notify:!0},values:{type:Array,notify:!0},filter:{type:Object},noLocalFilter:{type:Boolean},disabled:{type:Boolean,value:!1,notify:!0},editable:{type:Boolean,notify:!0},loading:{type:Boolean,value:!1,notify:!0},externalValues:{type:Boolean,value:!1,notify:!0},name:{type:String},sortOn:{type:String},groupOn:{type:String},noSort:{type:Boolean,value:!1},disabledFiltering:{type:Boolean,value:!1},width:{type:String,value:`75px`},minWidth:{type:String,value:`40px`},flex:{type:String,value:`1`},cellClass:{type:String,value:`default-cell`},headerCellClass:{type:String,value:`default-header-cell`},priority:{type:Number,value:0},hidden:{type:Boolean,notify:!0},align:{type:String,value:`left`},headerAlign:{type:String,value:null},renderHeader:{type:Function},renderCell:{type:Function},renderEditCell:{type:Function},renderGroup:{type:Function},mini:{type:Number,value:null},renderMini:{type:Function}}}static get observers(){return[`notifyFilterChange(filter)`]}notifyFilterChange(e){this.__ownChange||this.dispatchEvent(new CustomEvent(`legacy-filter-changed`,{detail:{name:this.name,state:this.legacyFilterToState(e)},bubbles:!0}))}legacyFilterToState(e){return{filter:e}}getFilterFn(){}getString(e,t){return z(e,t)}toXlsxValue(e,t){return Dt(e,t)}cellTitleFn(e,t){return this.getString(e,t)}headerTitleFn(e){return e.title}serializeFilter(e,t){return At(e,t)}deserializeFilter(e,t){if(t==null)return null;if(typeof t==`string`)try{return window.decodeURIComponent(t)}catch{return null}return t}getComparableValue(e,t){return Ot(e,t)}computeSource(e,t){return t}_propertiesChanged(e,t,n){super._propertiesChanged(e,t,n),this.dispatchEvent(new CustomEvent(`cosmoz-column-prop-changed`,{bubbles:!0}))}}})))()}var jt,Mt,Nt,Pt,Ft,It,Lt;function Rt(){return(Rt=e((()=>{N(),R(),F(),E(),V(),jt=e=>t=>e(n=>{if(n.inputValue===void 0&&t.target.value===``)return n;clearTimeout(n.t);let r=setTimeout(()=>e(e=>({...e,filter:e.inputValue})),1e3);return{...n,inputValue:t.target.value,t:r}}),Mt=e=>()=>e(e=>({...e,filter:e.inputValue})),Nt=e=>t=>{t.keyCode===13&&(t.preventDefault(),e(e=>({...e,filter:e.inputValue})))},Pt=e=>t=>e(e=>({...e,headerFocused:t.detail.value})),Ft=e=>()=>e(e=>({...e,filter:null,inputValue:null})),It=e=>e!=null&&e!==``,Lt=class extends B(I){static get properties(){return{minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},inputValue:{type:Object,notify:!0}}}getFilterFn(e,t){if(t!=null&&t!==``)return kt(e,t)}renderCell(e,{item:t}){return p`<span class="default-column">${z(e,t)}</span>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${z(e,t)}
		></cosmoz-input>`}renderHeader(e,{filter:t,inputValue:n,headerFocused:r},i){return p`<cosmoz-input
			variant="inline"
			label=${e.title}
			?disabled=${e.disabledFiltering}
			.value=${n??t}
			@value-changed=${jt(i)}
			focused=${r}
			@focused-changed=${Pt(i)}
			@keydown=${Nt(i)}
			@blur=${Mt(i)}
		>
			${f(!e.disabledFiltering,()=>p`<cosmoz-clear-button
						suffix
						slot="suffix"
						?visible=${It(t)}
						light
						@click=${Ft(i)}
					></cosmoz-clear-button>`)}
		</cosmoz-input>`}legacyFilterToState(e){return{filter:e,inputValue:e}}},customElements.define(`cosmoz-omnitable-column`,Lt)})))()}var zt,Bt,Vt;function H(){return(H=e((()=>{N(),O(),E(),zt=[`label`,`value`,`slot`,`always-float-label`,`disabled`,`variant`],Bt=te`
	${o}

	:host {
		--text-align: left;
	}

	:host([text-align='right']) {
		--text-align: right;
	}

	:host([text-align='center']) {
		--text-align: center;
	}

	label {
		text-align: var(--text-align);
	}

	#input {
		text-align: var(--text-align);
	}

	.wrap {
		height: 40px;
	}

	#input {
		margin-top: -4px;
	}
`,Vt=e=>{let{label:t,value:n,slot:r}=e;e.toggleAttribute(`has-value`,!!n);let i=p`<div
		id="input"
		part="input"
		role="button"
		class="control"
		slot=${r}
	>
		${n||``}
	</div>`;return v(i,{label:t})},customElements.define(`cosmoz-omnitable-dropdown-input`,D(Vt,{observedAttributes:zt,styleSheets:[Bt]}))})))()}var Ht;function Ut(){return(Ut=e((()=>{nt(),E(),Ye(),H(),Ht=({title:e,tooltip:t=``,filterText:n=``,onOpenedChanged:r,content:i,align:a=`left`,externalValues:o=null})=>{let s={filtered:!!n,...o!=null&&{[`external-values-${o}`]:!0}};return p`
		<style>
			.dropdown {
				outline: none;
			}

			.dropdown::part(button) {
				border: none;
				cursor: pointer;
				outline: none;
				background: transparent;
				border-radius: unset;
				position: relative;
				width: 100%;
				height: 100%;
				min-height: calc(var(--cz-spacing) * 8);
				display: flex;
				flex-direction: column;
				align-items: stretch;
				justify-content: center;
			}

			.dropdown-content {
				position: absolute !important;
				height: auto !important;
				top: calc(var(--cz-spacing) * -7.5);
				left: 0;
				right: 0;
				width: fit-content;
			}

			.dropdown-content h3 {
				font-size: var(--cz-text-sm);
				line-height: var(--cz-text-sm-line-height);
				font-weight: var(--cz-font-weight-medium);
				margin: 0;
				color: var(--cz-color-text-primary);
			}

			.dropdown-content {
				padding: calc(var(--cz-spacing) * 2.5);
				min-width: 120px;
				height: 100%;
				position: relative;
				text-align: left;
				background: var(--cz-color-bg-primary);
				border-radius: var(--cz-radius-sm);
				backdrop-filter: blur(16px) saturate(180%);
				-webkit-backdrop-filter: blur(16px) saturate(180%);
				box-shadow: var(--cz-shadow-md);
			}
		</style>

		<cosmoz-dropdown
			@focus=${r}
			class=${dt({...s,dropdown:!0})}
			title=${t||``}
		>
			<cosmoz-omnitable-dropdown-input
				variant="inline"
				class="input"
				slot="button"
				.label=${e}
				.placeholder=${e}
				.value=${n??``}
				text-align=${a}
				?always-float-label=${n?.length>0}
			></cosmoz-omnitable-dropdown-input>
			<div class="dropdown-content">${i}</div>
		</cosmoz-dropdown>
	`}})))()}var Wt,Gt;function Kt(){return(Kt=e((()=>{Ae(),Qe(),ze(),Ve(),Wt=e=>e?typeof e.close==`function`||e.matches(`cosmoz-dropdown`)?e:Wt(e.parentElement):null,Gt=e=>class extends e{static get properties(){return{disabled:{type:Boolean,value:!1},filter:{type:Object,notify:!0},values:{type:Array,value(){return[]}},headerFocused:{type:Boolean,notify:!0},min:{type:Number,value:null},max:{type:Number,value:null},limits:{type:Function},autoupdate:{type:String,value:!0},locale:{type:String,value:null},align:{type:String,value:`left`},_filterInput:{type:Object,value(){return{min:null,max:null}}},_range:{type:Object,computed:`_computeRange(values.*)`},_limit:{type:Object,computed:`_computeLimit(_range, _filterInput.*, min, max)`,value(){return{}}},_tooltip:{type:String,computed:`_computeTooltip(title, _filterText)`},_fromClasses:{type:String,computed:`_computeInputClasses(_filterInput.min)`},_toClasses:{type:String,computed:`_computeInputClasses(_filterInput.max)`}}}static get observers(){return[`_filterInputChanged(_filterInput.*, autoupdate)`,`_filterChanged(filter.*)`,`_updateLimits(limits, headerFocused)`]}disconnectedCallback(){this._limitInputDebouncer&&this._limitInputDebouncer.cancel(),super.disconnectedCallback()}_computeInputClasses(e){return e!=null&&e!==``?`has-value`:``}toNumber(e,t,n){if(e==null||e===``)return;let r=typeof e==`number`?e:Number(e);if(Number.isNaN(r))return;if(n==null||t==null)return r;let i=this.toNumber(t);return i==null?r:n(r,i)}toValue(){return this.toNumber.apply(this,arguments)}getComparableValue(e,t){if(e==null)return;let n=e;return t!=null&&(n=this.get(t,e)),this.toValue(n)}renderValue(){}getInputString(e,t=this.valuePath){let n=this.toValue(this.get(t,e));return this._toInputString(n)}_computeRange(e){let t=e.base,n=Array.isArray(t)&&t.length&&t.map(e=>this.toValue(e)).filter(e=>e!=null);return!n||n.length<1?{min:null,max:null}:n.reduce((e,t)=>({min:this.toValue(t,e.min,Math.min),max:this.toValue(t,e.max,Math.max)}),{})}_computeLimit(e,t,n,r){if(!e)return;let i=t.base,a=this.toValue(n),o=this.toValue(r),s=a??this.toValue(e.min),c=o??this.toValue(e.max);return{fromMin:s,fromMax:this.toValue(c,this._fromInputString(i.max,`max`),Math.min),toMin:this.toValue(s,this._fromInputString(i.min,`min`),Math.max),toMax:c}}_computeFilterText(e){if(e.base==null)return;let t=e.base,n=this.toValue(t.min),r=this.toValue(t.max),i=[];return n!=null&&i.push(this.renderValue(n)),i.push(` - `),r!=null&&i.push(this.renderValue(r)),i.length>1?i.join(``):void 0}_computeTooltip(e,t){return t==null?e:`${e}: ${t}`}_fromInputString(e){return this.toValue(e)}_toInputString(e){return this.toValue(e)??null}_getDefaultFilter(){return{min:null,max:null}}_filterInputChanged(e,t){let n=e.path.split(`.`)[1];this.__inputChangePath=n||null,t&&(this._limitInputDebouncer=Ze.debounce(this._limitInputDebouncer,wt.after(600),()=>{this._limitInput(),this._updateFilter()}),ft(this._limitInputDebouncer))}_clearFrom(){this.set(`_filterInput.min`,null),this._updateFilter()}_clearTo(){this.set(`_filterInput.max`,null),this._updateFilter()}_onBlur(){this._limitInput(),this._updateFilter()}_onKeyDown(e){let t=e.currentTarget,n=Array.from(t.parentElement.querySelectorAll(`cosmoz-input`)),r=n[n.findIndex(e=>e===t)+1],i=!r,a=n[0]===t;switch(e.keyCode){case 13:if(e.preventDefault(),!i)r.focus();else{let e=this._limitInput();this._updateFilter(),e||this._closeParent(t)}break;case 9:(i&&!e.shiftKey||a&&e.shiftKey)&&this._closeParent(t)}}_closeParent(e){let t=Wt(e);t&&(typeof t.close==`function`?t.close():(t.shadowRoot?.querySelector(`[popover]`)?.hidePopover(),e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,composed:!0}))))}_onDropdownOpenedChanged({currentTarget:e,type:t,detail:n}){(t===`focus`||n?.value===!0)&&setTimeout(()=>{e.querySelector(`cosmoz-input:focus`)||e.querySelector(`cosmoz-input`)?.focus()},100)}_limitInput(){let e=this._filterInput,t=this.__inputChangePath,n=t?this._fromInputString(this.get(t,e),t):null;if(this.__inputChangePath=null,n==null)return!1;let r=this._limit,i=t===`min`?`from`:`to`,a=this.get(i+`Min`,r),o=this.get(i+`Max`,r),s=this.toValue(n,a,Math.max),c=this.toValue(s,o,Math.min);return this.getComparableValue(n)!==this.getComparableValue(c)&&(this.set([`_filterInput`,t],this._toInputString(c,t)),this._limitInputDebouncer&&this._limitInputDebouncer.cancel(),!0)}_updateFilter(){let e=this._filterInput,t=this.filter,n=this._fromInputString(e.min,`min`),r=this._fromInputString(e.max,`max`);(this.getComparableValue(n)!==this.getComparableValue(t,`min`)||this.getComparableValue(r)!==this.getComparableValue(t,`max`))&&this.set(`filter`,{min:n,max:r})}_filterChanged(e){if(this._filterInput==null)return;let t=this._filterInput,n=e.base,r=this._fromInputString(t.min,`min`),i=this._fromInputString(t.max,`max`);(this.getComparableValue(r)!==this.getComparableValue(n,`min`)||this.getComparableValue(i)!==this.getComparableValue(n,`max`))&&(this.set(`_filterInput`,{min:this._toInputString(n.min),max:this._toInputString(n.max)}),this._limitInputDebouncer&&this._limitInputDebouncer.cancel())}hasFilter(){let e=this.filter;return e==null?!1:this.toValue(e.min)!=null||this.toValue(e.max)!=null}resetFilter(){this.filter=this._getDefaultFilter()}_updateLimits(e,t){e&&Promise.resolve(ve(e,{active:t})).then(e=>{let{min:t,max:n}=e??{};Object.assign(this,{...t==null?{}:{min:t},...n==null?{}:{max:n}})})}}})))()}var qt;function Jt(){return(Jt=e((()=>{F(),E(),qt=e=>class extends e{static get template(){return Ge`<div id="output" style="position:relative;"></div>`}connectedCallback(){super.connectedCallback();let e=this;m(e.render(),e.$.output)}_propertiesChanged(e,t,n){super._propertiesChanged(e,t,n);let r=this;requestAnimationFrame(()=>m(r.render(),r.$.output))}}})))()}var Yt;function Xt(){return(Xt=e((()=>{N(),F(),k(),E(),Ut(),H(),Kt(),Jt(),Yt=class extends Gt(qt(I)){static get properties(){return{currency:{type:String},autodetect:{type:Boolean,value:!1},rates:{type:Object},autoupdate:{type:String,value:!1},_filterText:{type:String,computed:`_computeFilterText(filter.*, _formatters)`},headerFocused:{type:Boolean,value:!1}}}static get observers(){return[`_valuesChanged(autodetect, currency, values)`]}render(){let e=e=>{this.headerFocused=e.type===`focus`,this._onDropdownOpenedChanged(e)};return p`
			${f(this.disabled,()=>p`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>p`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ht({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
							<h3>${this.title}</h3>
							<cosmoz-input
								class=${this._fromClasses}
								type="number"
								title=${A(`Minimum amount`)}
								label=${A(`Min amount`)}
								.value=${this._filterInput?.min}
								@value-changed=${e=>{this.set(`_filterInput.min`,e.detail.value)}}
								@blur=${e=>this._onBlur(e)}
								@keydown=${e=>this._onKeyDown(e)}
								min=${this._toInputStringAmount(this._limit.fromMin)}
								max=${this._toInputStringAmount(this._limit.fromMax)}
							>
								<div slot="suffix" suffix>${this.filter?.min?.currency}</div>
							</cosmoz-input>
							<cosmoz-input
								class=${this._toClasses}
								type="number"
								title=${A(`Maximum amount`)}
								label=${A(`Max amount`)}
								.value=${this._filterInput?.max}
								@value-changed=${e=>{this.set(`_filterInput.max`,e.detail.value)}}
								@blur=${e=>this._onBlur(e)}
								@keydown=${e=>this._onKeyDown(e)}
								min=${this._toInputStringAmount(this._limit.toMin)}
								max=${this._toInputStringAmount(this._limit.toMax)}
							>
								<div slot="suffix" suffix>${this.filter?.max?.currency}</div>
							</cosmoz-input>
						`})}
				`)}
		`}_valuesChanged(e,t,n){if(!Array.isArray(n)||n.length<1||!e&&t)return;let r=n.reduce((e,t)=>{if(t.currency){let n=t.currency;e[n]=(e[n]||0)+1}return e},{}),i=Object.keys(r)[0];Object.keys(r).reduce((e,t)=>{let n=Math.max(e,r[t]);return n===r[t]&&(i=t),n},0),this.set(`currency`,i)}toAmount(e,t,n){if(e==null||e===``)return;if(typeof e!=`object`||e.currency==null||e.currency===``)return null;let r=this.toNumber(e.amount);if(r==null||Number.isNaN(r))return null;let i={currency:e.currency,amount:r};if(n==null||t==null)return i;let a=this.toAmount(t);if(a==null)return i;let o=this.rates||{},s=i.amount*(o[i.currency]||1),c=a.amount*(o[a.currency]||1);return this.toNumber(s,c,n)===s?i:a}toValue(){return this.toAmount.apply(this,arguments)}getComparableValue(e,t){let n=super.getComparableValue(e,t);if(n==null)return;let r=this.toNumber(n.amount),i=this.rates;return i==null?r:r*(i[n.currency]||1)}getString(e,t=this.valuePath){let n=this.toValue(this.get(t,e));return n===void 0?``:n===null?`Invalid value`:this.renderValue(n)}getCurrency(e,t){let n=this.get(t,e);return n&&n.currency}getFormatter(e,t){let n=e+(t||``)||``,r=this._formatters=this._formatters||{};return r[n]||(r[n]=new Intl.NumberFormat(t||void 0,{style:`currency`,currency:e})),r[n]}renderValue(e){let t=this.toAmount(e);return t==null?``:this.getFormatter(t.currency,this.locale).format(e.amount)}_amountValueChanged(e){let t=e.target.value,n=e.model.item,r=this.get(this.valuePath,n),i={amount:Number(t),currency:r.currency};this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,this.renderValue.bind(this))}_toInputString(e){let t=this.toValue(e);return t==null?null:this.toNumber(t.amount)}_toInputStringAmount(e){let t=this.rates;if(t==null)return this._toInputString(e);let n=this.toValue(e);return n==null?null:(this.toNumber(n.amount)*(t[n.currency]||1)/(t[this.currency]||1)).toFixed(2)}_fromInputString(e,t){let n=this.toNumber(e);if(n!=null)return this.toValue({amount:n,currency:t&&this.get([`filter`,t,`currency`])||this.currency})}},customElements.define(`cosmoz-omnitable-amount-range-input`,Yt)})))()}var U,Zt,Qt,$t,W,en,tn,nn;function rn(){return(rn=e((()=>{xt(),L(),U=(e,t,n)=>{if(e==null||e===``)return;let r=typeof e==`number`?e:Number(e);if(Number.isNaN(r))return;if(n==null||t==null)return r;let i=U(t);return i==null?r:n(r,i)},Zt=e=>{let t=U(e);return t==null?null:t.toString()},Qt=({valuePath:e},t)=>{let n=U(e?P(t,e):t);return Zt(n)},$t=e=>Zt(e)??``,W=({valuePath:e,maximumFractionDigits:t},n)=>{if(n==null)return;let r=e?P(n,e):n,i=U(r);if(i!=null)return t===null?i:U(i.toFixed(t))},en=He((e,t,n)=>{let r={localeMatcher:`best fit`};return t!==null&&(r.minimumFractionDigits=t),n!==null&&(r.maximumFractionDigits=n),new Intl.NumberFormat(e||void 0,r)}),tn=({valuePath:e,locale:t,minimumFractionDigits:n,maximumFractionDigits:r},i)=>{let a=e?P(i,e):i;if(a==null)return``;let o=U(a);if(o!=null)return en(t,n,r).format(o)},nn=(e,t)=>n=>{let r=W(e,n);if(r==null)return!1;let i=W({...e,valuePath:`min`},t),a=W({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))}})))()}var G,K,an,on,sn,cn,ln,un,dn,fn,pn;function mn(){return(mn=e((()=>{L(),rn(),G=(e={},t,n,r)=>{if(t==null||t===``)return;if(typeof t!=`object`||t.currency==null||t.currency===``)return null;let i=U(t.amount);if(i==null||Number.isNaN(i))return null;let a={currency:t.currency,amount:i};if(r==null||n==null)return a;let o=G(e,n);if(o==null)return a;let s=a.amount*(e[a.currency]||1),c=o.amount*(e[o.currency]||1);return U(s,c,r)===s?a:o},K=({valuePath:e,rates:t},n)=>{if(n==null)return;let r=n;e!=null&&(r=P(n,e));let i=G(t,r);if(i==null)return;let a=U(i.amount);return t==null||a==null?a:a*(t?.[i.currency]||1)},an=(e,t)=>n=>{let r=K(e,n);if(r===void 0)return!1;let i=K({...e,valuePath:`min`},t),a=K({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))},on={},sn=(e,t)=>{let n=e+(t||``)||``;return on[n]||(on[n]=new Intl.NumberFormat(t||void 0,{style:`currency`,currency:e})),on[n]},cn=(e,t,n)=>{let r=G(e,t);return r==null?``:sn(r.currency,n).format(r.amount)},ln=({valuePath:e,rates:t,locale:n},r)=>{let i=G(t,e?P(r,e):void 0);return i===void 0?``:i===null?`Invalid value`:cn(t,i,n)},un=e=>e?e.amount+e.currency:``,dn=e=>{if(e==null||e===``)return;let t=e.match(/^(-?[\d]+)([\D]+?)$/iu);if(!(!Array.isArray(t)||t.length<0))return{amount:Number(t[1]),currency:t[2]}},fn=({valuePath:e},t)=>e?P(t,e)?.currency:null,pn=({valuePath:e},t)=>e?P(t,e)?.amount:void 0})))()}var hn,gn,_n,vn,yn,bn,xn;function Sn(){return(Sn=e((()=>{xt(),O(),hn=Symbol(`column`),gn=e=>{let t=!0,n=e.map(e=>e.name);return e.forEach(e=>{e.name??(t=!1,console.error(`The name attribute needs to be set on all columns! Missing on column`,e))}),e.forEach(e=>{n.indexOf(e.name)!==n.lastIndexOf(e.name)&&(t=!1,console.error(`The name attribute needs to be unique among all columns! Not unique on column`,e))}),t},_n=(e,t)=>{let n=e.valuePath??e.name;return{name:e.name,title:e.title,valuePath:n,groupOn:e.groupOn??n,sortOn:e.sortOn??n,noSort:e.noSort,disabledFiltering:t||e.disabledFiltering,minWidth:e.minWidth,width:e.width,flex:e.flex,priority:e.priority,getString:e.getString,getComparableValue:e.getComparableValue,serializeFilter:e.serializeFilter,deserializeFilter:e.deserializeFilter,toXlsxValue:e.toXlsxValue,renderHeader:e.renderHeader,renderCell:e.renderCell,renderEditCell:e.renderEditCell,renderGroup:e.renderGroup,cellTitleFn:e.cellTitleFn,headerTitleFn:e.headerTitleFn,getFilterFn:e.getFilterFn,headerCellClass:e.headerCellClass,cellClass:e.cellClass,editable:e.editable,values:e.values,source:et(e.computeSource),noLocalFilter:e.noLocalFilter,mini:e.mini,renderMini:e.renderMini,align:e.align,headerAlign:e.headerAlign,loading:e.loading,externalValues:e.externalValues,computeSource:e.computeSource,trueLabel:e.trueLabel,falseLabel:e.falseLabel,valueProperty:e.valueProperty,textProperty:e.textProperty,emptyLabel:e.emptyLabel,emptyValue:e.emptyValue,min:e.min,max:e.max,locale:e.locale,autoupdate:e.autoupdate,maximumFractionDigits:e.maximumFractionDigits,minimumFractionDigits:e.minimumFractionDigits,currency:e.currency,rates:e.rates,autodetect:e.autodetect,ownerTree:e.ownerTree,keyProperty:e.keyProperty,...e.getConfig?.(e),[hn]:e}},vn=e=>e.isOmnitableColumn&&!e.hidden,yn=e=>{let t=e.filter(vn);return gn(t)?t:[]},bn=(e,t,n)=>(Array.isArray(t)?e.filter(e=>t.includes(e.name)):e.filter(e=>!e.disabled)).map(e=>_n(e,n)),xn=(e,{enabledColumns:t,disabledFiltering:n})=>{let[r,i]=_([]);return b(()=>{let r,a=[],o=e.shadowRoot.querySelector(`#columnsSlot`),s=e=>()=>{let r=o.assignedNodes({flatten:!0});if(e)a=r;else{let e=r.filter(e=>!a.includes(e)),t=a.filter(e=>!r.includes(e)),n=[...e,...t].some(e=>e.isOmnitableColumn);if(a=r,!n)return}i(bn(yn(r),t,n))},c=e=>{cancelAnimationFrame(r),r=requestAnimationFrame(s(e?.type===`cosmoz-column-prop-changed`))};return c(),o.addEventListener(`slotchange`,c),e.addEventListener(`cosmoz-column-prop-changed`,c),()=>{o.removeEventListener(`slotchange`,c),e.removeEventListener(`cosmoz-column-prop-changed`,c),cancelAnimationFrame(r)}},[t,n]),r}})))()}var Cn,wn,Tn,En,Dn,On;function q(){return(q=e((()=>{L(),Sn(),Cn=(e,t)=>Array.isArray(e)?e.map(e=>P(e,t)).filter((e,t,n)=>e!=null&&n.indexOf(e)===t):void 0,wn=({externalValues:e,values:t,valuePath:n},r)=>{if(e)return e;if(typeof t==`function`)return t;if(n!==void 0)return Cn(r,n)},Tn=e=>typeof e==`object`&&!!e,En=e=>Object.assign(Object.create(Object.getPrototypeOf(e)),e),Dn=(e,t)=>{let n=En(e),r=e,i=n;for(let e of t){let t=Reflect.get(r,e);if(!Tn(t))break;let n=Array.isArray(t)?t.slice():En(t);Reflect.set(i,e,n),r=t,i=n}return n},On=(e,t,n,r)=>{let{valuePath:i}=t,a=i===void 0?void 0:P(n,i);if(r===a)return n;let o=n;if(i!==void 0){let e=tt(i);if(!(e.length<2?n:P(n,e.slice(0,-1))))return n;o=Dn(n,e.slice(0,-1)),We(o,i,r)}let s={item:n,newItem:o,valuePath:i,value:r,oldValue:a,column:t[hn]};return e.dispatchEvent(new CustomEvent(`column-item-changed`,{bubbles:!0,composed:!0,detail:s})),o}})))()}var kn;function An(){return(An=e((()=>{N(),R(),F(),E(),L(),V(),Xt(),mn(),q(),kn=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},autoupdate:{type:Boolean,value:!1,notify:!0},currency:{type:String,notify:!0},autodetect:{type:Boolean,value:!1,notify:!0},rates:{type:Object,notify:!0},width:{type:String,value:`70px`},cellClass:{type:String,value:`amount-cell`},headerCellClass:{type:String,value:`amount-header-cell`},align:{type:String,value:`right`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=K({...e,valuePath:`min`},t),r=K({...e,valuePath:`max`},t);if(n!=null||r!=null)return an(e,t)}getString(e,t){return ln(e,t)}toXlsxValue(e,t){return ln(e,t)}getComparableValue(e,t){return K(e,t)}serializeFilter({rates:e},t){if(t==null)return;let n=G(e,t.min),r=G(e,t.max);if(n!=null||r!=null)return un(n)+`~`+un(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:dn(n[1]),max:dn(n[2])}:null}renderCell(e,{item:t}){return p`<span>${e.getString(e,t)}</span>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="number"
			@change=${r=>n({amount:r.target.value,currency:P(t,e.valuePath)?.currency})}
			.value=${pn(e,t)}
		>
			<div slot="suffix">${fn(e,t)}</div>
		</cosmoz-input>`}renderHeader({title:e,min:t,max:n,limits:r,locale:i,rates:a,currency:o,autoupdate:s,autodetect:c,disabledFiltering:l,headerAlign:u,align:d},{filter:f},m,h){return p`<cosmoz-omnitable-amount-range-input
			.title=${e}
			?disabled=${l}
			.filter=${f}
			.values=${h}
			.rates=${a}
			.min=${t}
			.max=${n}
			.limits=${r}
			.locale=${i}
			.currency=${o}
			.autoupdate=${s}
			.autodetect=${c}
			.align=${u??d}
			@filter-changed=${({detail:{value:e}})=>m(t=>({...t,filter:e}))}
			@header-focused-changed=${({detail:{value:e}})=>m(t=>({...t,headerFocused:e}))}
		></cosmoz-omnitable-amount-range-input>`}computeSource(e,t){return wn(e,t)}},customElements.define(`cosmoz-omnitable-column-amount`,kn)})))()}var jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn;function Un(){return(Un=e((()=>{Te(),Ae(),be(),L(),q(),jn=(e,t)=>{if(!Array.isArray(e))return;let n=[];return e.reduce((e,t)=>Array.isArray(t)?(t.forEach(t=>{e.push(t)}),e):(e.push(t),e),[]).filter((e,r,i)=>{if(i.indexOf(e)!==r)return!1;if(t){let r=P(e,t);if(n.indexOf(r)!==-1)return!1;n.push(r)}return!0})},Mn=(e,t,n)=>{if(e==null)return[];if(Array.isArray(e)){let r=jn(e,t);if(!r?.length)return[];let i=n??`label`,a=e=>String(typeof e==`object`&&e?P(e,i??``)??``:e??``);return r.sort((e,t)=>a(e).localeCompare(a(t)))}if(typeof e==`object`){let r=t??`id`,i=n??`label`;return Object.entries(e).map(([e,t])=>({[r]:e,[i]:t})).sort((e,t)=>String(e[i]??``).localeCompare(String(t[i]??``)))}return[]},Nn=(e,t,n)=>oe(t&&P(e,t)).map(j(n)),Pn=({valuePath:e,textProperty:t},n)=>Nn(n,e,t).filter(e=>e!=null).join(`, `),Fn=Pn,In=({valueProperty:e,valuePath:t,emptyValue:n,emptyProperty:r},i)=>a=>{let o=j(e),s=oe(P(a,t));return i.some(t=>s.length===0&&j(r||e)(t)===n||s.some(e=>o(e)===o(t)))},Ln=e=>t=>e(e=>({...e,filter:t})),Rn=e=>t=>e(e=>({...e,headerFocused:t})),zn=e=>t=>e(e=>({...e,query:t})),Bn=({emptyValue:e,emptyLabel:t,emptyProperty:n,textProperty:r,valueProperty:i},a)=>{let o=Mn(a,i,r);return!t||e===void 0||!r||!(n||i)||!o?o:[{[r]:t,[n||i]:e},...o]},Vn=(e,t)=>Bn(e,Cn(t,e.valuePath)),Hn=e=>class extends e{static get properties(){return{textProperty:{type:String},valueProperty:{type:String},emptyLabel:{type:String},emptyValue:{type:Object},emptyProperty:{type:String}}}getConfig(e){return{emptyProperty:e.emptyProperty}}getString(e,t){return Pn(e,t)}toXlsxValue(e,t){return Fn(e,t)}getComparableValue({valuePath:e,valueProperty:t},n){let r=P(n,e);return t==null?r:oe(r).map(j(t)).sort().join(` `)}getFilterFn(e,t){if(t&&Array.isArray(t)&&t.length!==0)return In(e,t)}serializeFilter(e,t){return Array.isArray(t)&&t.length===0?null:JSON.stringify(t)}deserializeFilter(e,t){if(t==null)return null;try{return JSON.parse(decodeURIComponent(t))}catch(e){let n=e;return console.error(`Failed to deserialize filter value:`,{error:n?.name,message:n?.message,filterLength:typeof t==`string`?t.length:null}),null}}computeSource(e,t){return e.externalValues||typeof e.values==`function`?async(...t)=>Bn(e,await Promise.resolve(ve(e.values,...t))):Vn(e,t)}}})))()}var Wn,Gn,Kn;function qn(){return(qn=e((()=>{_e(),Be(),F(),E(),Te(),be(),Un(),V(),O(),L(),Sn(),Wn=({valuePath:e,textProperty:t,valueProperty:n},r)=>{let i=t?me(t):j(n),a=oe(e&&P(r,e)).map(i);return a.length>1?a.filter(Boolean).join(`,`):a[0]},Gn=({valueProperty:e,valuePath:t,emptyValue:n,emptyProperty:r},i)=>{let a=j(e),o=j(r||e),s=new Set(i.filter(e=>e.excluded).map(e=>a(e.item))),c=new Set(i.filter(e=>!e.excluded).map(e=>a(e.item))),l=i.some(e=>e.excluded&&o(e.item)===n),u=i.some(e=>!e.excluded&&o(e.item)===n);return e=>{let n=oe(P(e,t)).map(a);return n.length===0?!l&&(u||c.size===0):!n.some(e=>s.has(e))&&(c.size===0||n.some(e=>c.has(e)))}},Kn=class extends Hn(B(I)){static get properties(){return{headerCellClass:{type:String,value:`autocomplete-header-cell`},minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},showSingle:{type:Boolean},preserveOrder:{type:Boolean},limit:{type:Number},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,showSingle:e.showSingle,preserveOrder:e.preserveOrder,limit:e.limit,textual:e.textual}}renderCell(e,{item:t}){return p`<span class="default-column"
			>${e.getString(e,t)}</span
		>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${z(e,t)}
		></cosmoz-input>`}renderHeader(e,{filter:t,query:n},r,i){return p`<cosmoz-autocomplete-excluding
			variant="inline"
			class="external-values-${e.externalValues}"
			?disabled=${e.disabledFiltering}
			?keep-opened=${e.keepOpened}
			?keep-query=${e.keepQuery}
			?show-single=${e.showSingle}
			?preserve-order=${e.preserveOrder}
			.textual=${e.textual}
			.label=${e.title}
			.source=${i}
			.textProperty=${e.textProperty}
			.valueProperty=${e.valueProperty}
			.itemRenderer=${e[hn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.limit=${e.limit}
			@opened-changed=${e=>Rn(r)(e.detail.value)}
			@value-changed=${ye(Ln(r))}
			@text-changed=${ye(zn(r))}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-excluding
		>`}getComparableValue(e,t){return Wn(e,t)}getFilterFn(e,t){if(t&&Array.isArray(t)&&t.length!==0)return Gn(e,t)}},customElements.define(`cosmoz-omnitable-column-autocomplete-excluding`,Kn)})))()}var Jn,Yn;function Xn(){return(Xn=e((()=>{_e(),Be(),F(),E(),Te(),be(),Un(),V(),L(),Sn(),Jn=({valuePath:e,textProperty:t,valueProperty:n},r)=>{let i=t?me(t):j(n),a=oe(e&&P(r,e)).map(i);return a.length>1?a.filter(Boolean).join(`,`):a[0]},Yn=class extends Hn(B(I)){static get properties(){return{headerCellClass:{type:String,value:`autocomplete-header-cell`},minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},showSingle:{type:Boolean},preserveOrder:{type:Boolean},limit:{type:Number},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,showSingle:e.showSingle,preserveOrder:e.preserveOrder,limit:e.limit,textual:e.textual}}renderCell(e,{item:t}){return p`<span class="default-column"
			>${e.getString(e,t)}</span
		>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${z(e,t)}
		></cosmoz-input>`}renderHeader(e,{filter:t,query:n},r,i){return p`<cosmoz-autocomplete-ui
			variant="inline"
			class="external-values-${e.externalValues}"
			?disabled=${e.disabledFiltering}
			?keep-opened=${e.keepOpened}
			?keep-query=${e.keepQuery}
			?show-single=${e.showSingle}
			?preserve-order=${e.preserveOrder}
			.textual=${e.textual}
			.label=${e.title}
			.source=${i}
			.textProperty=${e.textProperty}
			.valueProperty=${e.valueProperty}
			.itemRenderer=${e[hn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.limit=${e.limit}
			.onChange=${Ln(r)}
			@opened-changed=${e=>Rn(r)(e.detail.value)}
			.onText=${zn(r)}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}getComparableValue(e,t){return Jn(e,t)}},customElements.define(`cosmoz-omnitable-column-autocomplete`,Yn)})))()}var Zn,Qn,$n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur;function dr(){return(dr=e((()=>{F(),V(),_e(),xt(),L(),E(),Zn=(e,t)=>t.find(({value:t})=>e===t),Qn=(e,t,n)=>{let r=Zn(t,n);return r?r.text:e},$n=(e,t,n,r)=>Qn(e,P(t,n),r),er=({valuePath:e},t,n)=>Zn(P(t,e),n),tr=e=>t=>{e(e=>({...e,filter:t?.[0]?.value??null}))},nr=e=>t=>{e(e=>({...e,headerFocused:t}))},rr=e=>t=>{e(e=>({...e,query:t}))},ir=e=>t=>e(t?.[0]?.value),ar=({valuePath:e,trueLabel:t,falseLabel:n},r)=>P(r,e)?t:n,or=({valuePath:e},t)=>n=>P(n,e)===t,sr=et((e,t)=>[{text:e,value:!0},{text:t,value:!1}]),cr=({valuePath:e,trueLabel:t,falseLabel:n},r)=>e?P(r,e)?t:n:``,lr=(e,t)=>{try{return JSON.parse(t)}catch{return null}},ur=class extends B(I){static get properties(){return{trueLabel:{type:String,value:`True`},falseLabel:{type:String,value:`False`},flex:{type:String,value:`0`},cellClass:{type:String,value:`boolean-cell`}}}getString(e,t){return ar(e,t)}renderCell(e,{item:t}){return ar(e,t)}renderEditCell(e,{item:t},n){let{trueLabel:r,falseLabel:i}=e;return p`<cosmoz-autocomplete
			compact
			mode="select"
			.title=${$n(e.title,t,e.valuePath,sr(r,i))}
			.source=${sr(r,i)}
			.textProperty=${`text`}
			.value=${er(e,t,sr(r,i))}
			.onChange=${ir(n)}
			.limit=${1}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete
		>`}renderHeader(e,{filter:t,query:n},r,i){return p`<cosmoz-autocomplete-ui
			?disabled=${e.disabledFiltering}
			variant="inline"
			.label=${e.title}
			.title=${$n(e.title,t,e.valuePath,i)}
			.source=${i}
			.textProperty=${`text`}
			.value=${Zn(t,i)}
			.text=${n}
			.onChange=${tr(r)}
			@opened-changed=${e=>nr(r)(e.detail.value)}
			.onText=${rr(r)}
			.limit=${1}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}computeSource({trueLabel:e,falseLabel:t}){return sr(e,t)}getFilterFn(e,t){if(t!=null)return or(e,t)}toXlsxValue(e,t){return cr(e,t)}deserializeFilter(e,t){return lr(e,t)}},customElements.define(`cosmoz-omnitable-column-boolean`,ur)})))()}var fr;function pr(){return(pr=e((()=>{he(),Kt(),fr=e=>class extends Gt(e){static get properties(){return{max:{type:Date,value:null},min:{type:Date,value:null},_filterText:{type:String,computed:`_computeFilterText(filter.*, formatter)`},formatter:{type:Object,computed:`_computeFormatter(locale)`}}}toDate(e,t,n){if(e==null||e===``)return;let r=e;if(r instanceof Date||(typeof e==`string`&&(r=this.getAbsoluteISOString(r)),r=new Date(r)),Number.isNaN(r.getTime()))return null;if(n==null||t==null)return r;let i=this.toDate(t);if(i==null)return r;let a=this.getComparableValue(r);return n(a,this.getComparableValue(i))===a?r:i}toValue(){return this.toDate.apply(this,arguments)}getComparableValue(e,t){let n=super.getComparableValue(e,t);if(n!=null)return this.toNumber(n.getTime())}getString(e,t=this.valuePath,n=this.formatter){let r=this.toValue(this.get(t,e));return r===void 0?``:r===null?`Invalid Date`:this.renderValue(r,n)}getAbsoluteISOString(e){return e.length===19?e+this._getTimezoneString(e):e}_getTimezoneString(e){let t=-new Date(e).getTimezoneOffset()/60;return(t<0?`-`:`+`)+[`0`,Math.abs(t)].join(``).substr(-2)+`:00`}renderValue(e,t=this.formatter){if(t==null)return;let n=this.toValue(e);if(n!=null)return t.format(n)}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0)}_toInputString(e){let t=this.toValue(e);return t==null?null:this._toLocalISOString(t).slice(0,10)}_dateValueChanged(e){let t=e.currentTarget.value,n=e.model.item,r=this.get(this.valuePath,n),i=this._fromInputString(t);this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,this.renderValue.bind(this))}_toLocalISOString(e){return Oe(e)}}})))()}var mr;function hr(){return(hr=e((()=>{N(),F(),k(),E(),pr(),Ut(),H(),Jt(),mr=class extends fr(qt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return p`
			${f(this.disabled,()=>p`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>p`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ht({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
							<h3>${this.title}</h3>
							<cosmoz-input
								type="date"
								label=${A(`From date`)}
								min=${this._toInputString(this._limit.fromMin)}
								max=${this._toInputString(this._limit.fromMax)}
								.value=${this._filterInput?.min}
								@value-changed=${e=>this.set(`_filterInput.min`,e.detail.value)}
							></cosmoz-input>
							<cosmoz-input
								type="date"
								label=${A(`Until date`)}
								min=${this._toInputString(this._limit.toMin)}
								max=${this._toInputString(this._limit.toMax)}
								.value=${this._filterInput?.max}
								@value-changed=${e=>this.set(`_filterInput.max`,e.detail.value)}
							></cosmoz-input>
						`})}
				`)}
		`}_fromInputString(e,t){let n=this.toDate(e);if(n!=null)return t===`min`&&n.setHours(0,0,0,0),t===`max`&&n.setHours(23,59,59),n}_filterInputChanged(e,t){let n=e.path.split(`.`)[1]&&e.value;n&&n.match(/^0+/u)?this._limitInputDebouncer.cancel():super._filterInputChanged(e,t)}},customElements.define(`cosmoz-omnitable-date-range-input`,mr)})))()}var gr,_r,vr,J,Y,yr,br,xr,Sr,Cr,wr,Tr,Er,Dr,Or;function kr(){return(kr=e((()=>{he(),L(),rn(),gr=e=>{let t=-new Date(e).getTimezoneOffset()/60;return(t<0?`-`:`+`)+[`0`,Math.abs(t)].join(``).substr(-2)+`:00`},_r=e=>e.length===19?e+gr(e):e,vr=e=>{if(e==null||e===``)return;let t=e;return!(t instanceof Date)&&(typeof e==`string`&&(t=_r(t)),t=fe(t),!t)||Number.isNaN(t.getTime())?null:t},J=({valuePath:e},t)=>{if(t==null)return;let n=t;e!=null&&(n=P(t,e));let r=vr(n);if(r!=null)return U(r.getTime())},Y=(e,t,n)=>{let r=vr(e);if(r==null)return null;if(n==null||t==null)return r;let i=Y(t);if(i==null)return r;let a=J({},r),o=J({},i);return a==null||o==null||n(a,o)===a?r:i},yr=(e,t)=>{if(t==null)return;let n=Y(e);if(n!=null)return t.format(n)},br={},xr=e=>{let t=e||``;return br[t]||(br[t]=new Intl.DateTimeFormat(e||void 0)),br[t]},Sr=({valuePath:e,locale:t},n)=>{let r=P(n,e||``);return r===void 0?``:(r=Y(r),r===null?`Invalid Date`:yr(r,xr(t)))},Cr=e=>{let t=Y(e);if(t==null)return null;let n=Oe(t);return n==null?null:n.slice(0,10)},wr=({valuePath:e},t)=>Cr(P(t,e||``)),Tr=(e,t)=>{let n=Y(e);if(n!=null)return t===`min`&&n.setHours(0,0,0,0),t===`max`&&n.setHours(23,59,59),n},Er=e=>Cr(e)??``,Dr=({valuePath:e},t)=>{if(!e)return``;let n=Y(P(t,e));if(!n)return``;let r=Y(Oe(n));return r?(r.setHours(0,0,0,0),r):``},Or=(e,t)=>n=>{let r=J(e,n);if(r==null)return!1;let i=J({...e,valuePath:`min`},t),a=J({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))}})))()}var Ar;function jr(){return(jr=e((()=>{N(),F(),E(),V(),hr(),q(),kr(),R(),Ar=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`date-header-cell`},width:{type:String,value:`100px`},minWidth:{type:String,value:`82px`},flex:{type:String,value:`0`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=J({...e,valuePath:`min`},t),r=J({...e,valuePath:`max`},t);if(n!=null||r!=null)return Or(e,t)}getString(e,t){return Sr(e,t)}toXlsxValue(e,t){return Dr(e,t)}getComparableValue(e,t){return J(e,t)}serializeFilter(e,t){if(t==null)return;let n=Y(t.min),r=Y(t.max);if(n!=null||r!=null)return Er(n)+`~`+Er(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:Y(n[1]),max:Y(n[2])}:null}renderCell(e,{item:t}){return p`<div class="omnitable-cell-date">
			${Sr(e,t)}
		</div>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="date"
			@change=${e=>n(Tr(e.target.value))}
			.value=${wr(e,t)}
		></cosmoz-input>`}renderHeader({title:e,min:t,max:n,limits:r,locale:i,disabledFiltering:a,headerAlign:o,align:s},{filter:c},l,u){return p`<cosmoz-omnitable-date-range-input
			.title=${e}
			?disabled=${a}
			.filter=${c}
			.values=${u}
			.min=${t}
			.max=${n}
			.limits=${r}
			.locale=${i}
			.align=${o??s}
			@filter-changed=${({detail:{value:e}})=>l(t=>({...t,filter:e}))}
			@header-focused-changed=${({detail:{value:e}})=>l(t=>({...t,headerFocused:e}))}
		></cosmoz-omnitable-date-range-input>`}computeSource(e,t){return wn(e,t)}},customElements.define(`cosmoz-omnitable-column-date`,Ar)})))()}var Mr;function Nr(){return(Nr=e((()=>{F(),k(),E(),pr(),Ut(),H(),Jt(),Mr=class extends fr(qt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return p`
			${f(this.disabled,()=>p`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>p`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ht({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
							<h3>${this.title}</h3>
							<cosmoz-datetime-input
								date-label=${A(`From date`)}
								time-label=${A(`From time`)}
								min=${this._toInputString(this._limit.fromMin)}
								max=${this._toInputString(this._limit.fromMax)}
								step=${this.filterStep}
								.value=${this._filterInput?.min}
								@value-changed=${e=>this.set(`_filterInput.min`,e.detail.value)}
							></cosmoz-datetime-input>
							<cosmoz-datetime-input
								date-label=${A(`To date`)}
								time-label=${A(`To time`)}
								min=${this._toInputString(this._limit.toMin)}
								max=${this._toInputString(this._limit.toMax)}
								step=${this.filterStep}
								.value=${this._filterInput?.max}
								@value-changed=${e=>this.set(`_filterInput.max`,e.detail.value)}
							></cosmoz-datetime-input>
						`})}
				`)}
		`}_toInputString(e){let t=this.toValue(e);if(t!=null)return this._toLocalISOString(t).slice(0,19)}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0,{year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`})}},customElements.define(`cosmoz-omnitable-datetime-range-input`,Mr)})))()}var Pr,Fr,Ir,Lr,Rr,zr;function Br(){return(Br=e((()=>{L(),kr(),Pr={},Fr=e=>{let t=e||``;return Pr[t]||(Pr[t]=new Intl.DateTimeFormat(e||void 0,{year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`})),Pr[t]},Ir=({valuePath:e,locale:t},n)=>{let r=Y(P(n,e||``));return r===void 0?``:r===null?`Invalid Date`:yr(r,Fr(t))},Lr=({valuePath:e},t)=>e?P(t,e):``,Rr=e=>{let t=Y(e);return t==null?``:t.toISOString().slice(0,19).replace(/:/gu,`.`)},zr=e=>{if(e!=null&&e!==``&&typeof e==`string`)return Y(e.replace(/\./gu,`:`)+`Z`)}})))()}var Vr;function Hr(){return(Hr=e((()=>{$e(),R(),F(),E(),V(),Nr(),q(),kr(),Br(),Vr=class extends B(I){static get is(){return`cosmoz-omnitable-column-datetime`}static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`datetime-header-cell`},width:{type:String,value:`210px`},minWidth:{type:String,value:`128px`},flex:{type:String,value:`0`},filterStep:{type:Number,value:1}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=J({...e,valuePath:`min`},t),r=J({...e,valuePath:`max`},t);if(n!=null||r!=null)return Or(e,t)}getString(e,t){return Ir(e,t)}toXlsxValue(e,t){return Lr(e,t)}getComparableValue(e,t){return J(e,t)}serializeFilter(e,t){if(t==null)return;let n=Y(t.min),r=Y(t.max);if(n!=null||r!=null)return Rr(n)+`~`+Rr(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:zr(n[1]),max:zr(n[2])}:null}renderCell(e,{item:t}){return Ir(e,t)}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(Tr(e.target.value))}
			.value=${Ir(e,t)}
		></cosmoz-input>`}renderHeader({title:e,min:t,max:n,limits:r,locale:i,filterStep:a,disabledFiltering:o,headerAlign:s,align:c},{filter:l},u,d){return p`<cosmoz-omnitable-datetime-range-input
			.title=${e}
			?disabled=${o}
			.filter=${l}
			.values=${d}
			.min=${t}
			.max=${n}
			.limits=${r}
			.locale=${i}
			.filterStep=${a}
			.align=${s??c}
			@filter-changed=${({detail:{value:e}})=>u(t=>({...t,filter:e}))}
			@header-focused-changed=${({detail:{value:e}})=>u(t=>({...t,headerFocused:e}))}
		></cosmoz-omnitable-datetime-range-input>`}computeSource(e,t){return wn(e,t)}},customElements.define(Vr.is,Vr)})))()}var Ur;function Wr(){return(Wr=e((()=>{_e(),Be(),F(),E(),Un(),V(),Ur=class extends Hn(B(I)){renderCell({valuePath:e,textProperty:t},{item:n}){let r=Nn(n,e,t).map(e=>p`<li>${e}</li>`);return p`
			<style>
				ul {
					padding: 0;
					display: inline;
					list-style: none;
				}
				ul li {
					display: inline;
				}
				ul li:after {
					content: ', ';
				}
				ul li:last-child:after {
					content: '';
				}
			</style>
			<ul>
				${r}
			</ul>
		`}renderEditCell(){return`not implemented`}renderHeader(e,{filter:t,query:n},r,i){return p`<cosmoz-autocomplete-ui
			variant="inline"
			class="external-values-${e.externalValues}"
			?disabled=${e.disabledFiltering}
			.label=${e.title}
			.source=${i}
			.textProperty=${e.textProperty}
			.value=${t}
			.text=${n}
			.onChange=${Ln(r)}
			@opened-changed=${e=>Rn(r)(e.detail.value)}
			.onText=${zn(r)}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		> `}},customElements.define(`cosmoz-omnitable-column-list-horizontal`,Ur)})))()}var Gr,Kr;function qr(){return(qr=e((()=>{xe(),je(),Ee(),O(),k(),Gr=M`
	:host {
		display: block;
	}

	:host a {
		color: var(--primary-link-color, inherit);
	}

	[hidden] {
		display: none;
	}

	ul {
		list-style-type: none;
		margin: 0.3em 0;
		padding-left: 0;
	}

	li {
		text-overflow: ellipsis;
		overflow: hidden;
	}
`,Kr=({items:e})=>{let[t,n]=_(!1),r=Array.isArray(e)?e:[],i=S(()=>Math.max(0,r.length-1),[r]);if(r.length===0)return null;let a=r.length>2,o=r[0],s=a&&!t?[]:r.slice(1),c=e=>{e.stopPropagation(),e.preventDefault(),n(e=>!e)};return p`
		<ul>
			<li>
				<span>${o}</span>
			</li>
			<li class="see-more" ?hidden=${!a||t}>
				<a href="#" @click=${c}
					>${A(`and {0} more`,{0:i})}</a
				>
			</li>
			${s.map(e=>p`
					<li>
						<span class="item">${e}</span>
					</li>
				`)}
			<li class="see-less" ?hidden=${!a||!t}>
				<a href="#" @click=${c}>${A(`See less`)}</a>
			</li>
		</ul>
	`},customElements.define(`cosmoz-omnitable-column-list-data`,D(Kr,{styleSheets:[ue(Gr)]}))})))()}var Jr;function Yr(){return(Yr=e((()=>{qr(),F(),E(),_e(),Un(),V(),Sn(),Jr=class extends Hn(B(I)){static get properties(){return{keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,textual:e.textual}}renderCell({valuePath:e,textProperty:t},{item:n}){return p`<cosmoz-omnitable-column-list-data
			.items=${Nn(n,e,t)}
		></cosmoz-omnitable-column-list-data>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			.value=${Pn(e,t)}
			@change=${e=>n(e.target.value.split(/,\s*/gu))}
		></cosmoz-input>`}renderHeader(e,{filter:t,query:n},r,i){return p`<cosmoz-autocomplete-ui
			variant="inline"
			class="external-values-${e.externalValues}"
			?disabled=${e.disabledFiltering}
			?keep-opened=${e.keepOpened}
			?keep-query=${e.keepQuery}
			.textual=${e.textual}
			.column=${e}
			.label=${e.title}
			.source=${i}
			.textProperty=${e.textProperty}
			.valueProperty=${e.valueProperty}
			.itemRenderer=${e[hn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.onChange=${Ln(r)}
			@opened-changed=${e=>Rn(r)(e.detail.value)}
			.onText=${zn(r)}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}},customElements.define(`cosmoz-omnitable-column-list`,Jr)})))()}var Xr;function Zr(){return(Zr=e((()=>{N(),F(),k(),E(),Ut(),H(),Kt(),Jt(),Xr=class extends Gt(qt(I)){static get properties(){return{maximumFractionDigits:{type:Number,value:null},minimumFractionDigits:{type:Number,value:null},formatter:{type:Object,computed:`_computeFormatter(locale, minimumFractionDigits, maximumFractionDigits)`},autoupdate:{type:String,value:!1},_filterText:{type:String,computed:`_computeFilterText(filter.*, formatter)`},headerFocused:{type:Boolean,value:!1}}}render(){let e=e=>{this.headerFocused=e.type===`focus`,this._onDropdownOpenedChanged(e)};return p`
			${f(this.disabled,()=>p`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>p`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ht({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
							<h3>${this.title}</h3>
							<cosmoz-input
								class=${this._fromClasses}
								type="number"
								label=${A(`From`)}
								.value=${this._filterInput?.min}
								@value-changed=${e=>{this.set(`_filterInput.min`,e.detail.value)}}
								@blur=${e=>this._onBlur(e)}
								@keydown=${e=>this._onKeyDown(e)}
								min=${this._toInputString(this._limit.fromMin)}
								max=${this._toInputString(this._limit.fromMax)}
							></cosmoz-input>
							<cosmoz-input
								class=${this._toClasses}
								type="number"
								label=${A(`To`)}
								.value=${this._filterInput?.max}
								@value-changed=${e=>{this.set(`_filterInput.max`,e.detail.value)}}
								@blur=${e=>this._onBlur(e)}
								@keydown=${e=>this._onKeyDown(e)}
								min=${this._toInputString(this._limit.toMin)}
								max=${this._toInputString(this._limit.toMax)}
							></cosmoz-input>
						`})}
				`)}
		`}_computeFormatter(e,t,n){let r={localeMatcher:`best fit`};return t!==null&&(r.minimumFractionDigits=t),n!==null&&(r.maximumFractionDigits=n),new Intl.NumberFormat(e||void 0,r)}getComparableValue(e,t){if(e==null)return;let n=e;if(t!=null&&(n=this.get(t,e)),n=this.toValue(n),n==null)return;let r=this.maximumFractionDigits;return r===null?n:this.toValue(n.toFixed(r))}renderValue(e,t=this.formatter){let n=this.toNumber(e);if(n!=null)return t.format(n)}},customElements.define(`cosmoz-omnitable-number-range-input`,Xr)})))()}var Qr;function $r(){return($r=e((()=>{N(),R(),F(),E(),V(),L(),Zr(),q(),rn(),Qr=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},autoupdate:{type:Boolean,value:!1,notify:!0},cellClass:{type:String,value:`number-cell`},width:{type:String,value:`30px`},minWidth:{type:String,value:`30px`},headerCellClass:{type:String,value:`number-header-cell`},maximumFractionDigits:{type:Number,value:null},minimumFractionDigits:{type:Number,value:null},align:{type:String,value:`right`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=W({...e,valuePath:`min`},t),r=W({...e,valuePath:`max`},t);if(n!=null||r!=null)return nn(e,t)}getString(e,t){return tn(e,t)}toXlsxValue({valuePath:e},t){return P(t,e)}getComparableValue(e,t){return W(e,t)}serializeFilter(e,t){if(t==null)return;let n=U(t.min),r=U(t.max);if(n!=null||r!=null)return $t(n)+`~`+$t(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:U(n[1]),max:U(n[2])}:null}renderCell(e,{item:t}){return p`<div class="omnitable-cell-number">
			${tn(e,t)}
		</div>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="number"
			@change=${e=>n(e.target.value)}
			.value=${Qt(e,t)}
		></cosmoz-input>`}renderHeader({title:e,min:t,max:n,limits:r,locale:i,maximumFractionDigits:a,minimumFractionDigits:o,autoupdate:s,disabledFiltering:c,headerAlign:l,align:u},{filter:d},f,m){return p`<cosmoz-omnitable-number-range-input
			.title=${e}
			?disabled=${c}
			.filter=${d}
			.values=${m}
			.min=${t}
			.max=${n}
			.limits=${r}
			.locale=${i}
			.maximumFractionDigits=${a}
			.minimumFractionDigits=${o}
			.autoupdate=${s}
			.align=${l??u}
			@filter-changed=${({detail:{value:e}})=>f(t=>({...t,filter:e}))}
			@header-focused-changed=${({detail:{value:e}})=>f(t=>({...t,headerFocused:e}))}
		></cosmoz-omnitable-number-range-input>`}computeSource(e,t){return wn(e,t)}},customElements.define(`cosmoz-omnitable-column-number`,Qr)})))()}var ei;function ti(){return(ti=e((()=>{N(),F(),k(),E(),pr(),Ut(),H(),Jt(),ei=class extends fr(qt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return p`
			${f(this.disabled,()=>p`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>p`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ht({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
							<h3>${this.title}</h3>
							<cosmoz-input
								type="time"
								label=${A(`From time`)}
								step=${this.filterStep}
								.value=${this._filterInput.min}
								@value-changed=${e=>this.set(`_filterInput.min`,e.detail.value)}
							></cosmoz-input>
							<cosmoz-input
								type="time"
								label=${A(`Until time`)}
								step=${this.filterStep}
								.value=${this._filterInput.max}
								@value-changed=${e=>this.set(`_filterInput.max`,e.detail.value)}
							></cosmoz-input>
						`})}
				`)}
		`}get _fixedDate(){return`1970-01-01`}toDate(e,t,n){let r=typeof e==`string`&&e.length>3&&e.length<=9?this.getAbsoluteISOString(this._fixedDate+`T`+e):e;return super.toDate(r,t,n)}_toInputString(e){let t=this.toValue(e);return t==null?null:this._toLocalISOString(t).slice(11,19)}getComparableValue(e,t){if(e==null)return;let n=this._toInputString(t==null?e:this.get(t,e));if(n!=null&&(n=this.toValue(this.getAbsoluteISOString(this._fixedDate+`T`+n)),n!=null))return this.toNumber(n.getTime())}_timeValueChanged(e){let t=e.target.value,n=e.model.item,r=this.toDate(n.date),i=this.toDate(r==null?t:r.toISOString().slice(0,10)+`T`+t);i??(this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,(e=>e).bind(this)))}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0,{hour:`numeric`,minute:`numeric`,second:`numeric`})}},customElements.define(`cosmoz-omnitable-time-range-input`,ei)})))()}var X,ni,ri,ii,ai,oi,si,ci,li,ui;function di(){return(di=e((()=>{he(),L(),kr(),rn(),X=(e,t,n)=>{let r=typeof e==`string`&&e.length>3&&e.length<=9?_r(`1970-01-01T`+e):e;return Y(r,t,n)},ni={},ri=e=>{let t=e||``;return ni[t]||(ni[t]=new Intl.DateTimeFormat(e||void 0,{hour:`numeric`,minute:`numeric`,second:`numeric`})),ni[t]},ii=({valuePath:e,locale:t},n)=>{let r=X(P(n,e||``));return r===void 0?``:r===null?`Invalid Date`:yr(r,ri(t))},ai=(e,t)=>e.valuePath?ii(e,t):``,oi=e=>{let t=X(e);if(t==null)return null;let n=Oe(t);return n&&n.slice(11,19)},si=({valuePath:e},t)=>{if(t==null)return;let n=oi(e==null?t:P(t,e));if(n==null)return;let r=X(_r(`1970-01-01T`+n));return r==null?r:U(r.getTime())},ci=(e,t)=>n=>{let r=si(e,n);if(r==null)return!1;let i=si({...e,valuePath:`min`},t),a=si({...e,valuePath:`max`},t);return i==null||a==null?!1:!(r<i||r>a)},li=e=>{let t=X(e);return t==null?``:t.toISOString().slice(11,19).replace(/:/gu,`.`)},ui=e=>{if(e!=null&&e!==``)return X(typeof e==`string`?e.replace(/\./gu,`:`)+`Z`:e)}})))()}var fi;function pi(){return(pi=e((()=>{N(),R(),F(),E(),V(),ti(),q(),di(),fi=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`time-header-cell`},minWidth:{type:String,value:`63px`},width:{type:String,value:`210px`},flex:{type:String,value:`0`},filterStep:{type:String,value:`1`}}}getFilterFn(e,t){let n=si({...e,valuePath:`min`},t),r=si({...e,valuePath:`max`},t);if(n!=null||r!=null)return ci(e,t)}getString(e,t){return ii(e,t)}toXlsxValue(e,t){return ai(e,t)}getComparableValue(e,t){return si(e,t)}serializeFilter(e,t){if(t==null)return;let n=X(t.min),r=X(t.max);if(n!=null||r!=null)return li(n)+`~`+li(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:ui(n[1]),max:ui(n[2])}:null}renderCell(e,{item:t}){return ii(e,t)}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${ii(e,t)}
		></cosmoz-input>`}renderHeader({title:e,min:t,max:n,locale:r,filterStep:i,disabledFiltering:a,headerAlign:o,align:s},{filter:c},l,u){return p`<cosmoz-omnitable-time-range-input
			.title=${e}
			?disabled=${a}
			.filter=${c}
			.values=${u}
			.min=${t}
			.max=${n}
			.locale=${r}
			.filterStep=${i}
			.align=${o??s}
			@filter-changed=${({detail:{value:e}})=>l(t=>({...t,filter:e}))}
			@header-focused-changed=${({detail:{value:e}})=>l(t=>({...t,headerFocused:e}))}
		></cosmoz-omnitable-time-range-input>`}computeSource(e,t){return wn(e,t)}},customElements.define(`cosmoz-omnitable-column-time`,fi)})))()}function mi(){return(mi=e((()=>{An(),qn(),Xn(),dr(),jr(),Hr(),Wr(),Yr(),$r(),pi()})))()}var hi;function gi(){return(gi=e((()=>{O(),E(),hi=({column:e,item:t,selected:n,folded:r,group:i})=>{if(!e)return c;let a=e.renderGroup??e.renderCell;return a?a(e,{item:t,selected:n,folded:r,group:i}):c},customElements.define(`cosmoz-omnitable-group-row`,D(hi,{useShadowDOM:!1}))})))()}var _i;function vi(){return(vi=e((()=>{O(),E(),_i=e=>{let{column:t}=e;return l(()=>{let n=0,r=0,i=i=>{e.dispatchEvent(new CustomEvent(`column-resize`,{bubbles:!0,composed:!0,detail:{newWidth:Math.ceil(r+i.pageX-n),column:t}}))},a=()=>{document.removeEventListener(`pointermove`,i),document.removeEventListener(`pointerup`,a)},o=t=>{n=t.pageX,r=e.previousElementSibling.getBoundingClientRect().width,document.addEventListener(`pointermove`,i),document.addEventListener(`pointerup`,a)};return e.addEventListener(`pointerdown`,o),()=>e.removeEventListener(`pointerdown`,o)},[t]),c},customElements.define(`cosmoz-omnitable-resize-nub`,D(_i))})))()}var yi,bi,xi,Si;function Ci(){return(Ci=e((()=>{at(),O(),ie(),g(),yi=({column:e,on:t,descending:n,setOn:r,setDescending:i})=>{let{name:a,title:o}=e??{};return p`<cosmoz-button
		variant="tertiary"
		class="sg"
		title=${re(o)}
		data-on=${re(a===t&&(n?`desc`:`asc`)||void 0)}
		@click=${e=>{let t=e.currentTarget?.dataset.on;t||(r(a),i(!1)),t===`asc`?i(!0):t===`desc`&&(r(),i(!1))}}
	>
		<span>${o}</span> ${a===t?s({width:`12`,height:`12`}):T({width:`12`,height:`12`})}
	</cosmoz-button>`},bi=({columns:e,...t})=>e?.map(e=>yi({column:e,...t})),xi=()=>p`
	<sort-and-group-consumer
		class="sgs"
		.render=${({columns:e,groupOn:t,setGroupOn:n,groupOnDescending:r,setGroupOnDescending:i}={})=>bi({columns:e?.filter?.(e=>e.groupOn),on:t,setOn:n,descending:r,setDescending:i})}
	>
	</sort-and-group-consumer>
`,Si=()=>p`
	<sort-and-group-consumer
		class="sgs"
		.render=${({columns:e,sortOn:t,setSortOn:n,descending:r,setDescending:i}={})=>bi({columns:e?.filter?.(e=>e.sortOn&&!e.noSort),on:t,setOn:n,descending:r,setDescending:i})}
	>
	</sort-and-group-consumer>
`})))()}function wi(e,n,{suffix:r=``,read:i,write:a,ready:o=!0,multi:s}={}){let c=t({param:n,suffix:r,link:s?ki:Oi,write:a??we}),u=S(()=>{if(n==null)return!1;if(s){let e=ot(n+r);return Object.keys(e).length>0}return bt(n+r)!==void 0},[]),[f,p]=_(()=>{if(n==null)return e;if(s){let t=ot(n+r,i);return Object.keys(t).length>0?t:e}return bt(n+r,i)??e}),m=d(e=>p(t=>{let n=Ti(e)?e(t):e;return c.param!=null&&St(c.link(c.param+c.suffix,n,c.write),null,{notify:!1}),n}),[]);return l(()=>{c.param!=null&&o&&!u&&e!=null&&m(e)},[o]),[f,m]}var Ti,Ei,Di,Oi,ki;function Ai(){return(Ai=e((()=>{Ct(),Ae(),x(),lt(),O(),Ti=e=>typeof e==`function`,Ei=e=>(t,n,r=we)=>{let i=ut(),a=new URLSearchParams(i.hash.replace(`#`,``));return e(t,n,r,a),`#!`+Object.assign(i,{hash:a}).href.replace(location.origin,``)},Di=e=>e==null||e===``,Oi=Ei((e,t,n,r)=>Di(n(t))?r.delete(e):r.set(e,n(t))),ki=Ei((e,t,n,r)=>{let i=Object.entries(t),a=i.map(n).filter(([,e])=>e!==void 0);if(a.length===0&&i.length>0)return;let o=e;Array.from(r.keys()).filter(e=>e.startsWith(o)).forEach(e=>r.delete(e)),a.forEach(([t,n])=>Di(n)?r.delete(e+t):r.set(e+t,n))})})))()}var ji,Mi,Ni,Pi,Fi;function Ii(){return(Ii=e((()=>{O(),Ai(),ji=e=>[!0,`true`,1,`yes`,`on`].includes(e),Mi=e=>e===``||(e==null?void 0:ji(e)),Ni=(e,t,n)=>d(r=>{e(r),n(e=>({...e,[t]:r}))},[e,t,n]),Pi=(e,t,{settings:n,setSettings:r,resetRef:i,ready:a=!0})=>{let[o,s]=wi(n.sortOn,t,{suffix:`-sortOn`,ready:a}),[c,u]=wi(Mi(n.descending),t,{suffix:`-descending`,read:Mi,ready:a}),[f,p]=wi(n.groupOn,t,{suffix:`-groupOn`,ready:a}),[m,h]=wi(Mi(n.groupOnDescending),t,{suffix:`-groupOnDescending`,read:Mi,ready:a}),g=S(()=>e.find(e=>e.name===o),[e,o]),_=S(()=>e.find(e=>e.name===f),[e,f]),v={groupOn:f,setGroupOn:Ni(p,`groupOn`,r),groupOnDescending:m,setGroupOnDescending:Ni(h,`groupOnDescending`,r),sortOn:o,setSortOn:Ni(s,`sortOn`,r),descending:c,setDescending:Ni(u,`descending`,r),columns:e},y=S(()=>v,Object.values(v)),b=d(e=>{s(typeof e.sortOn==`string`?e.sortOn:void 0),p(typeof e.groupOn==`string`?e.groupOn:void 0),u(typeof e.descending==`boolean`?e.descending:void 0),h(typeof e.groupOnDescending==`boolean`?e.groupOnDescending:void 0)},[]);return l(()=>void(i.current=b),[]),{...y,sortAndGroup:y,groupOnColumn:_,sortOnColumn:g}},Fi=Pe(void 0),customElements.define(`sort-and-group-provider`,Fi.Provider),customElements.define(`sort-and-group-consumer`,D(({render:e})=>e(r(Fi)),{useShadowDOM:!1}))})))()}var Li,Ri;function zi(){return(zi=e((()=>{O(),Se(),vi(),Ci(),Ii(),Li=({data:e,columns:t,groupOnColumn:n,filters:r,setFilterState:i,sortAndGroup:{sortOn:a,setSortOn:o,descending:s,setDescending:c}={}})=>De(t,e=>e.name,t=>[p`<div
				class="cell ${t.headerCellClass} header-cell"
				align="${t.headerAlign??t.align??`left`}"
				part="cell header-cell cell-${t.name} header-cell-${t.name}"
				?hidden="${t===n}"
				title="${t.headerTitleFn(t)}"
				name="${t.name}"
			>
				${t.renderHeader(t,r[t.name]??{},e=>i(t.name,e),t.source(t,e))}
				${f(!t.noSort,()=>yi({on:a,setOn:o,descending:s,setDescending:c,column:t}))}
			</div>`,p`<cosmoz-omnitable-resize-nub
				.column="${t}"
				name="${t.name}"
			></cosmoz-omnitable-resize-nub>`]),Ri=({columns:e,settingsConfig:t,hideSelectAll:n,...i})=>{let a=r(Fi);return p`
		${f(e,e=>Li({columns:e,sortAndGroup:a,...i}))}
		${f(!n,()=>p` <cosmoz-omnitable-settings
					.config=${t}
					part="settings"
				></cosmoz-omnitable-settings>`)}
	`},customElements.define(`cosmoz-omnitable-header-row`,D(Ri,{useShadowDOM:!1}))})))()}var Bi,Vi;function Hi(){return(Hi=e((()=>{xe(),je(),Ee(),O(),Bi=M`
	:host {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
	}

	.label {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		flex: initial;
		align-self: start;
	}

	.value {
		text-align: right;
		flex-grow: 1;
		flex-basis: 100px;
		white-space: nowrap;
	}
`,Vi=({column:e})=>p`
	<div class="label" title="${e.title}" part="item-expand-label">
		${e.title}
	</div>
	<div class="value" part="item-expand-value">
		<slot></slot>
	</div>
`,customElements.define(`cosmoz-omnitable-item-expand-line`,D(Vi,{styleSheets:[ue(Bi)]}))})))()}var Ui;function Wi(){return(Wi=e((()=>{O(),E(),Hi(),Ui=({columns:e,item:t,selected:n,expanded:r,groupOnColumn:i})=>mt(e,e=>p`<cosmoz-omnitable-item-expand-line
				.column=${e}
				?hidden=${e===i}
				exportparts="item-expand-label, item-expand-value"
				>${e.renderCell(e,{item:t,selected:n,expanded:r})}</cosmoz-omnitable-item-expand-line
			>`),customElements.define(`cosmoz-omnitable-item-expand`,D(Ui,{useShadowDOM:!1}))})))()}var Gi,Ki;function qi(){return(qi=e((()=>{O(),Se(),Gi=(e,t,n)=>e.editable?e.renderEditCell(e,t,n(e)):e.renderCell(e,t),Ki=({columns:e,groupOnColumn:t,item:n,index:r,selected:i,expanded:o,onItemChange:s})=>{let[c,l]=_(void 0),u=a(void 0),d=c?.base===n?c.current:n,f=e=>t=>{let r=u.current,i=r!==void 0&&r.base===n?r.current:n,a=s(e,i)(t);a!==i&&(u.current={base:n,current:a},l(u.current))};return De(e,e=>e.name,e=>p`<div
				class="cell itemRow-cell ${e.cellClass??``}"
				align="${e.align??`left`}"
				part="cell itemRow-cell cell-${e.name} itemRow-cell-${e.name}"
				?hidden="${e===t}"
				?editable="${e.editable}"
				title="${e.cellTitleFn(e,d)}"
				name="${e.name}"
			>
				${Gi(e,{item:d,index:r,selected:i,expanded:o},f)}
			</div>`)},customElements.define(`cosmoz-omnitable-item-row`,D(Ki,{useShadowDOM:!1}))})))()}var Ji,Yi;function Xi(){return(Xi=e((()=>{xe(),Ee(),Ji=M`
	.checkbox {
		box-sizing: border-box;
		width: calc(var(--cz-spacing) * 4);
		height: calc(var(--cz-spacing) * 4);
		background: transparent;
		border-radius: var(--cz-radius-xs);
		appearance: none;
		-webkit-appearance: none;
		outline: none;
		position: relative;
		user-select: none;
		cursor: pointer;
		display: inline-block;
		box-shadow: inset 0 0 0 1px var(--cz-color-border-primary);
		-webkit-tap-highlight-color: rgba(0, 0, 0, 0);
		transition: background-color 140ms;
		margin: 1px calc(var(--cz-spacing) * 3);
		flex: none;
	}

	.checkbox:checked {
		background: rgb(
			from var(--cz-color-bg-brand-solid) r g b / calc(alpha * 0.85)
		);
		box-shadow: none;
	}

	.checkbox:checked::before {
		content: '';
		position: absolute;
		box-sizing: content-box;
		width: 4px;
		height: 9px;
		border: 2px solid var(--cz-color-text-on-brand);
		border-top: none;
		border-left: none;
		transform-origin: 4px 9px;
		transform: translate(2px) rotate(45deg);
	}

	.checkbox::after {
		content: '';
		display: block;
		bottom: -5px;
		left: -5px;
		right: -5px;
		top: -5px;
	}

	.checkbox:hover {
		box-shadow: inset 0 0 0 1px var(--cz-color-fg-tertiary);
	}

	.checkbox:checked:hover {
		box-shadow: 0 0 2px 4px var(--cz-color-bg-quaternary);
	}

	.checkbox:indeterminate::before {
		content: '';
		position: absolute;
		width: 8px;
		height: 2px;
		left: 4px;
		top: 7px;
		background-color: var(--cz-color-text-brand);
	}
`,Yi=M`
	:host {
		display: flex;
		flex-direction: column;
		position: relative;
		overflow: hidden;
		color: var(--cz-color-text-secondary);
		/* Links in cells read as text; the row is the click target. */
		--cz-link-color: currentColor;
		--cz-link-color-hover: var(--cz-color-text-primary);
	}
	:host a {
		color: inherit;
		text-decoration: var(--cosmoz-omnitable-link-decoration, none);
	}
	:host a:hover {
		text-decoration: var(--cosmoz-omnitable-link-decoration-hover, underline);
		text-underline-offset: 2px;
		color: var(--cz-color-text-primary);
	}

	/* The wrapping div that contains the header, the table content and the footer */
	.mainContainer {
		display: flex;
		flex-direction: column;
		flex: auto;
	}

	#columns {
		display: none;
	}

	.header {
		position: relative;
		display: flex;
		align-items: flex-end;
		padding-inline: calc(var(--cz-spacing) * 2);
	}

	/* Hairline rules on pseudo-elements stay straight under the rounded
	   row fills. */
	.header::after,
	.itemRow::after {
		content: '';
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		border-bottom: 1px solid var(--cz-color-border-secondary);
		pointer-events: none;
	}
	.header::after {
		inset-inline: calc(var(--cz-spacing) * 2);
	}

	[hidden] {
		display: none;
	}

	cosmoz-grouped-list-row {
		width: 100%;
	}

	.header > cosmoz-omnitable-header-row {
		flex: auto;
	}

	cosmoz-omnitable-header-row {
		white-space: nowrap;
	}

	cosmoz-omnitable-header-row > div {
		display: inline-block;
		box-sizing: border-box;
		padding: 0 3px;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
	cosmoz-omnitable-header-row > div[hidden] {
		display: none !important;
	}

	cosmoz-omnitable-resize-nub {
		display: inline-block;
		position: absolute;
		bottom: 0;
		width: 7px;
		height: 100%;
		margin-left: -3px;
		/* While the header is hovered, a short faint tick marks where a column
		   can be resized; it runs the full height in the brand colour while
		   the tick itself is hovered. */
		background: linear-gradient(
				var(--cz-color-border-secondary),
				var(--cz-color-border-secondary)
			)
			center / 1px 0 no-repeat;
		cursor: ew-resize;
		z-index: 1000;
		user-select: none;
		transition: background-size 120ms;
	}
	.header:hover cosmoz-omnitable-resize-nub {
		background-size: 1px 14px;
	}
	.header cosmoz-omnitable-resize-nub:hover {
		background-image: linear-gradient(
			var(--cz-color-border-brand),
			var(--cz-color-border-brand)
		);
		background-size: 1px 100%;
	}

	.time-header-cell,
	.datetime-header-cell,
	.date-header-cell,
	.amount-header-cell,
	.number-header-cell {
		position: relative;
	}

	cosmoz-omnitable-item-row {
		display: flex;
		white-space: nowrap;
	}

	cosmoz-omnitable-item-row > div {
		display: block;
		flex: none;
		padding: 0 3px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		box-sizing: border-box;
		align-self: center;
	}

	cosmoz-omnitable-item-row > div[hidden] {
		display: none !important;
	}

	.tableContent {
		overflow-y: auto;
		min-height: 40px;
		display: flex;
		flex-direction: column;
		position: relative;
		flex: auto;
		background-color: var(--cz-color-bg-primary);
	}
	/* A refresh keeps the current rows readable and only dims them once it
	   takes longer than a quick search. Where the wait is shown, and with what
	   text, is up to the app. */
	.tableContent-scroller {
		transition: opacity var(--cz-duration-fast, 150ms)
			var(--cz-ease-out, ease-out);
	}
	.tableContent-empty.spinner {
		pointer-events: none;
	}
	.tableContent.has-spinner > .tableContent-scroller {
		opacity: 0.5;
		transition: opacity var(--cz-duration-normal, 250ms)
			var(--cz-ease-out, ease-out) 400ms;
	}
	@media (prefers-reduced-motion: reduce) {
		.tableContent-scroller {
			transition: none;
		}
		.tableContent.has-spinner > .tableContent-scroller {
			transition: opacity 0s 400ms;
		}
	}

	/* Empty data set styling: a small icon over a short title and line,
	   centred and quiet, so an empty list doesn't shout. */
	.tableContent-empty {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: calc(var(--cz-spacing) * 3);
		text-align: center;
		color: var(--cz-color-text-quaternary);
	}
	.tableContent-empty > svg,
	.tableContent-empty > slot > svg {
		width: calc(var(--cz-spacing) * 10);
		height: calc(var(--cz-spacing) * 10);
	}

	.tableContent-empty.has-skeleton {
		flex-direction: row;
		justify-content: stretch;
	}
	.tableContent-empty.overlay {
		z-index: 1;
	}
	.tableContent-empty > div {
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding-bottom: calc(var(--cz-spacing) * 6);
	}
	.tableContent-empty.overlay > div {
		padding-bottom: 0;
	}
	.tableContent-empty.overlay.has-skeleton {
		align-items: flex-start;
	}
	.tableContent-empty div.tableContent-empty-message {
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding-bottom: calc(var(--cz-spacing) * 6);
	}
	.tableContent-empty.overlay div.tableContent-empty-message {
		padding-bottom: 0;
	}
	.tableContent-empty p {
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		color: var(--cz-color-text-tertiary);
		margin: 0;
	}
	.tableContent-empty h3 {
		font-size: var(--cz-text-base);
		line-height: var(--cz-text-base-line-height);
		font-weight: var(--cz-font-weight-semibold);
		color: var(--cz-color-text-secondary);
		white-space: nowrap;
		margin: 0 0 var(--cz-spacing);
	}

	/* End of empty data set styling */
	.tableContent-scroller {
		flex: auto;
		position: relative;
		overflow: auto;
		overflow-x: hidden;
		will-change: transform;
		flex-basis: 0.000001px;
		display: flex;
		flex-direction: column;
	}

	/* Rows sit inside the table's edge; a hover or a selection reads as one
	   rounded fill. */
	.itemRow {
		position: relative;
		margin-inline: calc(var(--cz-spacing) * 2);
		border-radius: var(--cz-radius-md);
		font-variant-numeric: tabular-nums;
		transition: background-color 120ms;
	}
	.itemRow-wrapper {
		display: flex;
		align-items: center;
		min-height: calc(var(--cz-spacing) * 10);
		padding-right: calc(var(--cz-spacing) * 2);
	}

	/* A selected row takes the brand tint, so a selection
	   reads at a glance down a long list. */
	.itemRow[selected] {
		background-color: color-mix(
			in oklab,
			var(--cz-color-bg-brand-secondary) 55%,
			transparent
		);
	}

	.itemRow-cell {
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
	}

	.tableContent .itemRow-cell paper-dropdown-menu {
		margin-top: calc(var(--cz-spacing) * 2);
	}

	cosmoz-omnitable-item-expand[expanded] {
		display: flex;
		flex-direction: column;
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		margin: 0 calc(var(--cz-spacing) * 2) var(--cz-spacing);
		padding: calc(var(--cz-spacing) * 3) 4%;
		border-radius: var(--cz-radius-md);
		background-color: var(--cz-color-bg-secondary-subtle);
		box-shadow: inset 0 1px 2px
			color-mix(in oklab, var(--cz-color-black) 4%, transparent);
		animation: expand-in 0.25s ease;
	}

	@keyframes expand-in {
		from {
			opacity: 0;
			transform: translateY(-4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	cosmoz-omnitable-item-expand:not([expanded]) {
		display: none;
	}

	.groupRow {
		display: flex;
		align-items: center;
		background-color: var(--cz-color-bg-secondary-subtle);
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		font-weight: var(--cz-font-weight-semibold);
		color: var(--cz-color-text-primary);
		margin-inline: calc(var(--cz-spacing) * 2);
		border-radius: var(--cz-radius-md);
	}

	.groupRow-label {
		display: flex;
		flex: auto;
		align-items: center;
		flex-wrap: wrap;
		padding-left: calc(var(--cz-spacing) * 2);
		margin: 0;
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		font-weight: var(--cz-font-weight-regular);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.groupRow-label > cosmoz-omnitable-group-row {
		flex: auto;
	}

	.groupRow-badge {
		background: var(--cz-color-bg-success-solid);
		color: var(--cz-color-bg-secondary);
		height: calc(var(--cz-spacing) * 7);
		width: calc(var(--cz-spacing) * 7);
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--cz-radius-full);
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		font-weight: var(--cz-font-weight-regular);
	}

	.rtl {
		direction: rtl;
	}

	/* @deprecated use the column align property + .cell[align] rules instead.
	   Kept for backward compat with consumers using cellClass; remove in a future major version. */
	.align-left {
		text-align: left;
	}

	.align-right {
		text-align: right;
	}

	.cell[align='right'] {
		text-align: right;
	}

	.cell[align='left'] {
		text-align: left;
	}

	.cell[align='center'] {
		text-align: center;
	}

	/* Selection actions float over the list as a raised bar, not a slab
	   across it. The raised shadow is newer than some consumers' tokens. */
	cosmoz-bottom-bar {
		--cz-backdrop-filter-glass: none;
		position: absolute;
		inset-inline: 0;
		bottom: calc(var(--cz-spacing) * 4);
		width: fit-content;
		max-width: calc(100% - var(--cz-spacing) * 8);
		margin-inline: auto;
		border: 0;
		border-radius: var(--cz-radius-xl);
		/* Solid, not glass, and so are its buttons: text over a live blur
		   renders differently from one frame to the next, which breaks
		   screenshot tests of a selection. */
		background: var(--cz-color-bg-primary);
		box-shadow:
			var(--cz-shadow-raised, 0 0 0 1px var(--cz-color-border-secondary)),
			var(--cz-shadow-lg);
		color: var(--cz-color-text-primary);
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		z-index: 2;
	}
	cosmoz-bottom-bar::part(bar) {
		height: calc(var(--cz-spacing) * 13);
		gap: calc(var(--cz-spacing) * 2);
		padding-block: 0;
		padding-inline: calc(var(--cz-spacing) * 4) calc(var(--cz-spacing) * 2);
	}
	.mainContainer.has-selection .tableContent-scroller {
		padding-bottom: calc(var(--cz-spacing) * 20);
	}

	.boolean-cell[editable] {
		overflow: initial;
	}

	.omnitable-cell-number,
	.omnitable-cell-date {
		font-variant-numeric: tabular-nums;
	}

	.itemRow:hover {
		background-color: var(--cz-color-bg-primary-hover);
	}
	.itemRow[selected]:hover {
		background-color: color-mix(
			in oklab,
			var(--cz-color-bg-brand-secondary) 80%,
			transparent
		);
	}

	.groupRow:hover .checkbox:not(:checked):not(:hover) {
		box-shadow: 0 0 0 2px
			rgb(from var(--cz-color-text-primary) r g b / calc(alpha * 0.75)) inset;
	}
	.groupRow:hover cosmoz-button.expand::part(button):not(:hover),
	.groupRow:hover .expand:not(:hover):not(cosmoz-button),
	.itemRow:hover cosmoz-button.expand::part(button):not(:hover),
	.itemRow:hover .expand:not(:hover):not(cosmoz-button) {
		color: var(--cz-color-fg-secondary);
	}

	${Ji}

	@media (hover: hover) {
		.itemRow cosmoz-button.expand:not([aria-expanded]) {
			opacity: 0;
			transition: opacity 120ms;
		}
		.itemRow:is(:hover, :focus-within) cosmoz-button.expand {
			opacity: 1;
		}
	}

	.all {
		align-self: center;
	}

	cosmoz-button.expand {
		width: calc(var(--cz-spacing) * 6);
		height: calc(var(--cz-spacing) * 6);
		flex: none;
	}
	cosmoz-button.expand::part(button) {
		width: calc(var(--cz-spacing) * 6);
		height: calc(var(--cz-spacing) * 6);
		padding: 0;
		flex: none;
		display: flex;
		align-items: center;
		justify-content: center;
		border: none;
		border-radius: 50%;
		cursor: pointer;
		background: none;
		transition: 0.25s background ease-in;
		outline: none;
		color: var(--cz-color-fg-quaternary);
		background: transparent;
	}

	.groupRow cosmoz-button.expand::part(button),
	.groupRow .expand:not(cosmoz-button) {
		margin: var(--cz-spacing);
	}
	.groupRow cosmoz-button.expand::part(button) {
		margin: 0;
	}
	.groupRow cosmoz-button.expand {
		margin: var(--cz-spacing);
	}

	.expand:not([aria-expanded]) svg {
		transform: scaleY(1);
	}
	cosmoz-button.expand::part(button):active,
	.expand:active:not(cosmoz-button) {
		background: rgb(
			from var(--cz-color-text-primary) r g b / calc(alpha * 0.15)
		);
	}
	cosmoz-button.expand::part(button):hover,
	.expand:hover:not(cosmoz-button) {
		color: rgb(from var(--cz-color-text-primary) r g b / calc(alpha * 0.75));
	}

	cosmoz-button.sg::part(button),
	.sg:not(cosmoz-button) {
		display: inline-flex;
		cursor: pointer;
		align-items: center;
		overflow: hidden;
		flex: none;
		background: none;
		border: none;
		outline: none;
		color: inherit;
		padding: 0;
		transition: transform 0.3s ease;
		opacity: 0;

		height: auto;
		width: auto;
		gap: 0;
	}
	cosmoz-button.sg {
		display: inline-flex;
		flex: none;
	}
	.sg span {
		display: none;
	}
	.sg svg {
		display: block;
		width: 12px;
		height: 12px;
	}
	cosmoz-button.sg[data-on]::part(button),
	.sg[data-on]:not(cosmoz-button) {
		color: var(--cz-color-text-primary);
	}
	cosmoz-button.sg:not([data-on='desc'])::part(button),
	.sg:not([data-on='desc']):not(cosmoz-button) {
		transform: scaleY(-1);
	}
	.cell:hover cosmoz-button.sg::part(button),
	.cell:hover .sg:not(cosmoz-button),
	cosmoz-button.sg[data-on]::part(button),
	.sg[data-on]:not(cosmoz-button) {
		opacity: 1;
	}

	.header-cell {
		display: inline-flex;
		vertical-align: top;
		position: relative;
	}
	.header-cell :not(.sg, cosmoz-clear-button) {
		min-width: 0;
		flex: auto;
	}

	.itemRow-minis {
		display: flex;
		justify-content: space-between;
		margin: 14px 12px 12px 12px;
		color: var(--cz-color-text-primary);
	}

	:host(:is([mini], [compact])) {
		--checkbox-offset: calc(var(--cz-spacing) * 2);
	}

	:host([mini]) .itemRow cosmoz-button.expand::part(button),
	:host([mini]) .itemRow .expand:not(cosmoz-button),
	:host([mini]) cosmoz-omnitable-item-expand {
		display: none;
	}
	:host([mini]) .itemRow cosmoz-button.expand {
		display: none;
	}

	:host([mini]) .header > cosmoz-omnitable-header-row {
		flex: 0;
	}

	:host(:is([mini], [compact])) .groupRow {
		padding-left: var(--checkbox-offset);
	}

	:host(:is([mini], [compact])) .header {
		padding-left: var(--checkbox-offset);
		justify-content: space-between;
	}

	:host([mini]) .itemRow::after {
		display: none;
	}

	:host([mini]) .itemRow {
		border-radius: 12px;
		box-shadow: inset 0 0 0 2px var(--cz-color-border-tertiary);
		margin-block: var(--checkbox-offset);
		margin-inline: var(--checkbox-offset);
		padding-block: 4px;
		border: none;
	}

	:host(:is([mini], [compact])) .tableContent {
		overflow: hidden;
	}

	:host(:is([mini], [compact])) .tableContent-scroller::-webkit-scrollbar {
		width: 4px;
	}

	:host(:is([mini], [compact]))
		.tableContent-scroller::-webkit-scrollbar-track {
		background: transparent;
	}

	:host(:is([mini], [compact]))
		.tableContent-scroller::-webkit-scrollbar-thumb {
		background: transparent;
	}

	:host(:is([mini], [compact]))
		.tableContent-scroller:hover::-webkit-scrollbar-thumb {
		background: var(--cz-color-bg-tertiary);
	}

	:host(:is([mini], [compact]))
		.tableContent-scroller::-webkit-scrollbar-button {
		width: 0px;
	}

	:host([mini]) cosmoz-omnitable-settings::part(columns) {
		display: none;
	}

	/* Per-row action menu: one solid raised popover at the pointer or the
	   consumer's own button. */
	.row-menu {
		position: fixed;
		inset: auto;
		margin: 0;
		min-width: 220px;
		max-width: 320px;
		max-height: min(420px, calc(100dvh - 16px));
		overflow-y: auto;
		box-sizing: border-box;
		padding: var(--cz-spacing);
		border: 0;
		border-radius: var(--cz-radius-lg);
		background: var(--cz-color-bg-primary);
		box-shadow:
			var(--cz-shadow-raised, 0 0 0 1px var(--cz-color-border-secondary)),
			var(--cz-shadow-lg);
		color: var(--cz-color-text-primary);
		font-family: inherit;
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		outline: none;
	}

	:host([inline]) {
		overflow: visible;
	}
	:host([inline]) .tableContent {
		overflow-y: visible;
		flex: none;
	}
	:host([inline]) .tableContent-scroller {
		overflow: visible;
		flex-basis: auto;
	}
`})))()}var Zi,Qi;function $i(){return($i=e((()=>{st(),Zi=e=>{let t=e.replace(/"/gu,`""`);return t.search(/("|,|\n)/gu)>=0?`"`+t+`"`:e},Qi=(e,t,n)=>{let r=e.map(e=>Zi(e.title)).join(`;`)+`
`,i=t.map(t=>e.map(e=>{let n=e.getString(e,t);return n==null?``:Zi(String(n))}).join(`;`)+`
`);i.unshift(r),ct(new File(i,n,{type:`text/csv;charset=utf-8`}))}})))()}var ea,ta;function na(){return(na=e((()=>{yt(),st(),ea=(e,t)=>{let n=e.map(e=>e.title),r=t.map(t=>e.map(e=>e.toXlsxValue(e,t)??``));return r.unshift(n),r},ta=(e,t,n,r)=>{let i=ea(e,t),a=new pt(n).addSheetFromData(i,r).generate();ct(new File([a],n,{type:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`}))}})))()}var ra,ia,aa,Z,oa;function Q(){return(Q=e((()=>{ra=new WeakMap,ia=e=>ra.get(e),aa=(e,t)=>{ra.set(e,t)},Z=Symbol(`All`),oa=(e,t)=>{if(typeof e.findLastIndex==`function`)return e.findLastIndex(t);for(let n=e.length-1;n>=0;n--)if(t(e[n],n,e))return n;return-1}})))()}var sa;function ca(){return(ca=e((()=>{nt(),g(),k(),E(),$i(),na(),Q(),sa=({columns:e,selectedItems:t,setSelectedItems:n,csvFilename:r,xlsxFilename:i,xlsxSheetname:a,topPlacement:o,enableSelectAll:s,allSelected:c,allItemsCount:l})=>{let u=t===Z,d=u||t.length>0,m=t!==Z&&s&&c,h=t=>p`<cosmoz-dropdown-menu
			part="extra"
			slot="extra"
			.placement=${o}
		>
			${Re({slot:`button`})}
			<cosmoz-button
				variant="tertiary"
				@click=${()=>Qi(e,t,r)}
			>
				${A(`Save selected items as CSV`)}
			</cosmoz-button>
			<cosmoz-button
				variant="tertiary"
				@click=${()=>ta(e,t,i,a)}
			>
				${A(`Save selected items as XLSX`)}
			</cosmoz-button>
			<slot name="download-menu"></slot
		></cosmoz-dropdown-menu>`,g=f(u,()=>l===void 0?A(`All items selected`):A(`All {count} items selected`,{count:l}),()=>A(`{count} selected item`,{count:t===Z?0:t.length}));return p`<cosmoz-bottom-bar
		id="bottomBar"
		?active=${d}
		part="bottomBar"
		exportparts="bar: bottomBar-bar, info: bottomBar-info, buttons: bottomBar-buttons"
	>
		<slot name="info" slot="info">
			${g}
			${f(m,()=>p`&nbsp;<span
							part="select-all-items"
							class="selectAllItems"
							role="button"
							tabindex="0"
							style="cursor: pointer; color: var(--cz-color-text-brand);"
							@click=${()=>n(Z)}
						>
							${A(`Select all items`)}
						</span>`)}
		</slot>
		<slot name="actions" id="actions"></slot>
		<slot name="bottom-bar-toolbar" slot="bottom-bar-toolbar"></slot>
		<slot name="bottom-bar-menu" slot="bottom-bar-menu"></slot>
		${f(t!==Z,()=>h(t))}
	</cosmoz-bottom-bar>`}})))()}var la;function ua(){return(ua=e((()=>{E(),la=({allSelected:e,onAllCheckboxChange:t,sortAndGroup:n,dataIsValid:r,data:i,columns:a,filters:o,groupOnColumn:s,setFilterState:c,settingsConfig:l,hideSelectAll:u})=>p`<sort-and-group-provider .value=${n}>
		<div class="header" id="header" part="header">
			${f(!u,()=>p`<input
						class="checkbox all"
						type="checkbox"
						.checked=${e}
						@input=${t}
						?disabled=${!r}
						part="all"
					/>`)}
			${f(u,()=>p` <cosmoz-omnitable-settings
						.newLayout="${!0}"
						.config=${l}
					></cosmoz-omnitable-settings>`)}

			<cosmoz-omnitable-header-row
				part="headerRow"
				.data=${i}
				.columns=${a}
				.filters=${o}
				.groupOnColumn=${s}
				.setFilterState=${c}
				.settingsConfig=${l}
				.hideSelectAll=${u}
			></cosmoz-omnitable-header-row>
		</div>
	</sort-and-group-provider>`})))()}var da,fa;function pa(){return(pa=e((()=>{O(),da=te`
	:host {
		max-width: 100%;
		overflow-x: hidden;
		padding-inline: calc(var(--cz-spacing) * 3) calc(var(--cz-spacing) * 12);
	}
	.skeleton {
		width: 100%;
	}
	.skeleton > div {
		height: calc(var(--cz-spacing) * 4.5);
		display: flex;
		padding-block: 11px;
		width: 100%;
	}
	.skeleton > div:not(:last-child) {
		border-bottom: 1px solid var(--cz-color-bg-secondary);
	}
	.skeleton > div div:not(.handle) {
		background-image: linear-gradient(
			90deg,
			var(--cz-color-bg-quaternary),
			var(--cz-color-bg-secondary),
			var(--cz-color-bg-quaternary)
		);
		background-size: 1000%;
		background-position: right;
		border-radius: 4px;
		animation: sweep 1.5s cubic-bezier(0.3, 1, 0.3, 1) infinite;
	}
	.skeleton > div div:not(.checkbox):not(:last-of-type) {
		margin-right: 7px;
	}
	.skeleton > div div.checkbox {
		min-width: 16px;
		margin-left: 0;
		margin-right: 12px;
	}
	@keyframes sweep {
		0% {
			background-position: right;
		}
		100% {
			background-position: left;
		}
	}
`,fa=({settingsConfig:e})=>{let{columns:t,collapsed:n}=e,r=t.filter(e=>!n.some(t=>t.name===e.name));return p`<div class="skeleton">
		${Array.from({length:5},()=>p`<div>
					<div class="checkbox"></div>
					${r.map(e=>p`<div
								class="cell"
								part=${`cell-${e.name}`}
								name=${e.name}
							></div>`)}
				</div>`)}
	</div>`},customElements.define(`cosmoz-omnitable-skeleton`,D(fa,{styleSheets:[da]}))})))()}var ma;function ha(){return(ha=e((()=>{O(),pa(),ht(),k(),E(),ma=(e,t)=>{let{settingsConfig:n}=e,{processedItems:r,dataIsValid:i,filterIsTooStrict:a,loading:o,displayEmptyGroups:s,compareItemsFn:c,selectedItems:l,setSelectedItems:u,renderItem:d,renderGroup:m,error:h}=t;return p`${f(!o&&!i&&!h,()=>p`<div class="tableContent-empty">
					<slot name="empty-set-message">
						${_t({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
						<div class="tableContent-empty-message">
							<h3>${A(`Working set empty`)}</h3>
							<p>${A(`No data to display`)}</p>
						</div>
					</slot>
				</div>`)}
		${f(a,()=>p`<div class="tableContent-empty">
					${_t({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
					<div>
						<h3>${A(`Filter too strict`)}</h3>
						<p>${A(`No matches for selection`)}</p>
					</div>
				</div>`)}
		${f(o&&!r.length,()=>p`<div class="tableContent-empty overlay has-skeleton">
					<cosmoz-omnitable-skeleton
						.settingsConfig=${n}
					></cosmoz-omnitable-skeleton>
				</div>`)}
		${f(o&&r.length,()=>p`<div class="tableContent-empty overlay spinner"></div>`)}
		${f(h,()=>p`<div class="tableContent-empty overlay">
					${gt({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
					<div class="tableContent-empty-message">
						<h3>${A(`Error loading data`)}</h3>
						<p>${h.message}</p>
					</div>
				</div>`)}
		<div class="tableContent-scroller" id="scroller" part="scroller">
			<cosmoz-grouped-list
				id="groupedList"
				.data=${r}
				.selectedItems=${l}
				@selected-items-changed=${ye(u)}
				.displayEmptyGroups=${s}
				.compareItemsFn=${c}
				.renderItem=${d}
				.renderGroup=${m}
			></cosmoz-grouped-list>
			<slot name="extraContent"></slot>
		</div>`}})))()}var ga,_a;function va(){return(va=e((()=>{xe(),Ee(),Xi(),ga=M`
	:host {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		max-height: 60vh;
		outline: none;
		min-width: 270px;
		background-color: var(--cz-color-bg-tertiary);
		box-shadow: var(--cz-shadow-2xl);
		border-radius: 6px;
		z-index: 1;
	}

	.headline {
		padding: 10px 14px;
		display: flex;
		align-items: center;
		justify-content: space-between;

		& span {
			font-weight: var(--cz-font-weight-medium);
			font-size: var(--cz-text-xs);
			line-height: var(--cz-text-xs-line-height);
			color: var(--cz-color-text-primary);
			text-transform: uppercase;
		}
	}

	.contents {
		overflow-y: auto;
		scrollbar-width: 2px;
		scrollbar-gutter: stable;
		text-transform: uppercase;
		color: var(--cz-color-text-primary);
	}
	.contents::-webkit-scrollbar {
		width: 3px;
	}
	.contents::-webkit-scrollbar-thumb {
		background: var(--cz-color-fg-quaternary);
	}
	.contents::-webkit-scrollbar-track-piece:start,
	.contents::-webkit-scrollbar-track-piece:end {
		background: transparent;
	}

	.heading {
		box-shadow: inset 0px -1px 0px var(--cz-color-border-primary);
		font-weight: var(--cz-font-weight-medium);
		font-size: var(--cz-text-xs);
		line-height: var(--cz-text-xs-line-height);
		color: var(--cz-color-text-primary);
		padding: 14px;
		display: flex;
		cursor: pointer;
		align-items: center;
	}
	.heading svg {
		margin-left: auto;
		margin-right: 4px;
	}
	.heading[data-opened] svg {
		transform: scaleY(-1);
	}
	cosmoz-collapse[opened] + .heading {
		box-shadow:
			inset 0px -1px 0px var(--cz-color-border-primary),
			inset 0px 1px 0px var(--cz-color-border-primary);
	}

	.list {
		flex: 1;
		padding: 2px 14px;
		min-width: 232px;
	}
	.item {
		display: flex;
		align-items: center;
	}
	.item.drag {
		opacity: 0.6;
		pointer-events: none;
	}
	.item.dragover {
		box-shadow: 0 -2px 0 0 currentColor;
	}
	cosmoz-button.pull::part(button),
	.pull:not(cosmoz-button) {
		border: none;
		padding: 0;
		font-size: 0;
		vertical-align: bottom;
		outline: none;
		background: transparent;
		cursor: move;
		margin-right: 12px;
		color: var(--cz-color-fg-quaternary);

		height: auto;
	}
	cosmoz-button.pull::part(button) {
		margin-right: 0;
	}
	cosmoz-button.pull {
		margin-right: 12px;
	}
	.title {
		flex: auto;
		overflow: hidden;
		text-overflow: ellipsis;
		font-weight: var(--cz-font-weight-regular);
		font-size: var(--cz-text-xs);
		line-height: var(--cz-text-xs-line-height);
		color: var(--cz-color-text-secondary);
	}
	.title[has-filter] {
		font-weight: bold;
	}
	${Ji}
	.checkbox {
		margin: 4px 0;
	}

	.buttons {
		display: flex;
		gap: 8px;
		padding: 12px 14px;
		box-shadow: inset 0px 1px 0px var(--cz-color-border-primary);

		& cosmoz-button {
			flex: 1;
		}
	}

	/* sortgroups */
	.sgs {
		display: grid;
		column-gap: 7px;
		row-gap: 8px;
		grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
		grid-template-rows: auto;
		padding: 14px;
	}
	cosmoz-button.sg::part(button),
	.sg:not(cosmoz-button) {
		color: inherit;
		box-shadow: inset 0 0 0 2px var(--cz-color-border-primary);
		border: none;
		border-radius: var(--cz-radius-sm);
		font-size: var(--cz-text-xs);
		line-height: var(--cz-text-xs-line-height);
		text-transform: uppercase;
		text-align: left;
		padding: 6px 12px;
		background: transparent;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: space-between;
		transition:
			background 0.3s ease,
			box-shadow 0.3s ease;

		height: auto;
	}
	cosmoz-button.sg {
		display: flex;
	}
	.sg span {
		overflow: hidden;
		text-overflow: ellipsis;
	}
	cosmoz-button.sg[data-on]::part(button),
	.sg[data-on]:not(cosmoz-button) {
		background: var(--cz-color-bg-brand-secondary);
		box-shadow: none;
	}
	.sg svg {
		margin-left: 4px;
		flex: none;
		vertical-align: middle;
		transition: transform 0.3s ease;
	}

	.sg:not([data-on='desc']) svg {
		transform: scaleY(-1);
	}
`,_a=M`
	:host {
		display: contents;
		color: var(
			--cosmoz-omnitable-settings-color,
			var(--cz-text-color, #101010)
		);
		--cosmoz-dropdown-box-shadow:
			0 3px 4px 0 rgb(0 0 0 / 14%), 0 1px 8px 0 rgb(0 0 0 / 12%),
			0 3px 3px -2px rgb(0 0 0 / 40%);
	}
	cosmoz-dropdown {
		outline: none;
	}
	cosmoz-dropdown::part(button) {
		border: none;
		cursor: pointer;
		outline: none;
		padding: 0;
		background: transparent;
		color: inherit;
		width: 40px;
		height: 40px;
		transition: color 0.3s ease;
	}
	cosmoz-dropdown::part(button):hover {
		color: var(--cz-color-text-primary);
	}
	cosmoz-dropdown::part(anchor) {
		display: inline-block;
	}
	.badge {
		position: absolute;
		top: 1px;
		right: 1px;
		background-color: var(--cz-color-bg-brand-solid);
		width: 8px;
		height: 8px;
		border-radius: 100%;
	}
	.headerDots {
		align-items: center;
		color: var(--cz-color-text-primary);
		display: flex;
		font-size: 20px;
		margin-left: 12px;
		min-width: 30px;
		transform: rotate(90deg);
	}
	cosmoz-omnitable-settings-ui {
		display: flex;
	}
`})))()}var ya,ba;function xa(){return(xa=e((()=>{x(),O(),ya=e=>{let t=parseInt(e??``,10);return isFinite(t)?t:void 0},ba=e=>{let{config:n}=e,{settings:r,setSettings:i,collapsed:a,requestTween:o}=n,s=t({collapsed:a,settings:r.columns,requestTween:o,setSettings:d(e=>i(t=>({...t,columns:e})),[i])});return{...n,onDown:d(e=>{let t=e.target instanceof Element?e.target:null;t&&t.closest(`.pull`)&&(s.handle=e.currentTarget instanceof HTMLElement?e.currentTarget:null)},[s]),onDragStart:d(e=>{let t=e.target instanceof HTMLElement?e.target:null,n=ya(t?.dataset.index);if(!t||!s.handle?.contains(t)||n==null)return e.preventDefault();s.handle=null,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`omnitable/sort-index`,String(n)),e.dataTransfer.setData(`text/plain`,String(n)),setTimeout(()=>t.classList.add(`drag`),0),t.addEventListener(`dragend`,e=>{(e.target instanceof HTMLElement?e.target:null)?.classList.remove(`drag`)},{once:!0})},[s]),onDragEnter:d(e=>{let t=e.currentTarget instanceof HTMLElement?e.currentTarget:null;t&&t===e.target&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`,t.classList.add(`dragover`))},[]),onDragOver:d(e=>{e.preventDefault(),e.currentTarget instanceof HTMLElement&&e.currentTarget.classList.add(`dragover`)},[]),onDragLeave:d(e=>{let t=e.currentTarget instanceof HTMLElement?e.currentTarget:null;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||t.classList.remove(`dragover`))},[]),onDrop:d(e=>{let t=ya(e.dataTransfer?.getData(`omnitable/sort-index`)),n=e.currentTarget instanceof HTMLElement?e.currentTarget:null,r=ya(n?.dataset.index),{settings:i,setSettings:a,requestTween:o}=s;n?.classList.remove(`dragover`),e.preventDefault();let c=i.slice();c.splice(r+(t>=r?0:-1),0,c.splice(t,1)[0]),o?.(),a(c)},[s]),onToggle:d(e=>{let{settings:t,setSettings:n,requestTween:r}=s,i=t.map(e=>({...e,disabled:e.disabled||s.collapsed?.some(t=>t.name===e.name)})),a=e.target instanceof HTMLInputElement?e.target:null,o=ya((e.target instanceof Element?e.target:null)?.closest(`[data-index]`)?.getAttribute(`data-index`));o!=null&&(i.splice(o,1,{...t[o],disabled:!a?.checked,priority:a?.checked?t.reduce((e,t)=>Math.max(e,t.priority??0),0)+1:t[o]?.priority}),r?.(),n(i))},[s])}}})))()}var Sa,Ca,wa,Ta;function Ea(){return(Ea=e((()=>{at(),vt(),qe(),g(),je(),Ee(),Ce(),O(),k(),Ci(),va(),xa(),Sa=[Ke({apply({availableHeight:e,elements:t}){Object.assign(t.floating.style,{maxHeight:`${Math.max(0,e)}px`})}}),...Ue],Ca=({onDragStart:e,onDragEnter:t,onDragOver:n,onDragLeave:r,onDrop:i,onDown:a,onToggle:o,collapsed:s,filters:c})=>(l,u)=>{let d=!!s?.find(e=>e.name===l.name),f=!l.disabled&&!d;return p` <div
			class="item"
			data-index=${u}
			@mousedown=${a}
			draggable="true"
			@dragstart=${e}
			@dragenter=${t}
			@dragover=${n}
			@dragleave=${r}
			@drop=${i}
		>
			<cosmoz-button
				aria-label=${A(`Reorder column`)}
				variant="tertiary"
				icon-only
				class="pull"
				>${h({width:`16`,height:`16`})}</cosmoz-button
			>
			<label class="title" ?has-filter=${!ge(c[l.name]?.filter)}
				>${l.title}</label
			>
			<input
				class="checkbox"
				type="checkbox"
				.checked=${f}
				@click=${o}
				.indeterminate=${d}
			/>
		</div>`},wa=e=>{let{settings:t,settingsId:n,onSave:r,onReset:i,hasChanges:a,canReset:o,opened:c,setOpened:l,...u}=ba(e);return p` <div class="headline">
			<span> ${A(`Sort and filter`)} </span>
			<cosmoz-button
				variant="tertiary"
				aria-label="${A(`Close settings`)}"
				@click=${e=>{let t=e.currentTarget instanceof HTMLElement?e.currentTarget:null;t?.focus(),t?.blur()}}
			>
				${y({width:`16`,height:`16`})}
			</cosmoz-button>
		</div>

		<div class="contents">
			<div
				class="heading"
				?data-opened=${c.columns}
				@click=${()=>l(e=>({...e,columns:!e.columns}))}
				part="columns columns-heading"
			>
				${A(`Columns`)} ${s({width:`20`,height:`20`})}
			</div>
			<cosmoz-collapse
				?opened="${c.columns}"
				part="columns columns-content"
			>
				<div class="list">${t.columns?.map(Ca(u))}</div>
			</cosmoz-collapse>

			<div
				class="heading"
				?data-opened=${c.sort}
				@click=${()=>l(e=>({...e,sort:!e.sort}))}
			>
				${A(`Sort on`)} ${s({width:`20`,height:`20`})}
			</div>
			<cosmoz-collapse ?opened=${c.sort}> ${Si()} </cosmoz-collapse>

			<div
				class="heading"
				?data-opened=${c.group}
				@click=${()=>l(e=>({...e,group:!e.group}))}
				part="groups groups-heading"
			>
				${A(`Group on`)} ${s({width:`20`,height:`20`})}
			</div>
			<cosmoz-collapse ?opened=${c.group} part="groups groups-heading"
				>${xi()}</cosmoz-collapse
			>
		</div>

		${f(n,()=>p`<div class="buttons">
					<cosmoz-button
						variant="tertiary"
						@click=${i}
						?disabled=${!o}
					>
						${A(`Reset`)}
					</cosmoz-button>
					<cosmoz-button
						variant="primary"
						@click=${r}
						?disabled=${!a}
					>
						${A(`Save`)}
					</cosmoz-button>
				</div>`)}`},customElements.define(`cosmoz-omnitable-settings-ui`,D(wa,{styleSheets:[ue(ga)]})),Ta=({config:e,newLayout:t})=>p`
	<cosmoz-dropdown
		.placement="${t?`bottom-start`:`bottom-end`}"
		.middleware="${Sa}"
	>
		<div title="${A(`Sort and filter`)}" slot="button">
			${f(t,()=>p`<div class="headerDots">...</div>`,()=>p` ${ne({width:`20`,height:`20`,styles:`color: var(--cz-color-text-primary)`})}`)}
			${f(e?.badge,()=>p`<div class="badge"></div>`)}
		</div>
		<cosmoz-omnitable-settings-ui
			exportparts="columns, groups"
			.config=${e}
		></cosmoz-omnitable-settings-ui>
	</cosmoz-dropdown>
`,customElements.define(`cosmoz-omnitable-settings`,D(Ta,{styleSheets:[ue(_a)]}))})))()}var Da,Oa,ka,Aa,ja;function Ma(){return(Ma=e((()=>{be(),Da=[`sortOn`,`descending`,`groupOn`,`groupOnDescending`],Oa=e=>t=>typeof t==`object`&&!!t&&`name`in t&&t.name===e,ka=(e=[],t=[],n=[])=>{let r=t.filter(t=>e.some(Oa(t.name))),i=e.filter(e=>e.name!=null&&!t.some(Oa(e.name))&&!n.some(Oa(e.name))),a=n.filter(e=>!t.some(Oa(e.name)));return[...r,...a.flatMap(t=>{let n=e.find(e=>e.name===t.name);return n?{...t,title:n.title??t.title??``,minWidth:parseInt(n.minWidth??`0`,10)}:[]}),...i.map(e=>{let{name:t,title:n,priority:r,minWidth:i,width:a,flex:o}=e;return{name:t??``,title:n??``,priority:r??0,minWidth:parseInt(i??`0`,10),width:parseInt(a??`0`,10),flex:parseInt(o??`0`,10)}})]},Aa=(e,t)=>({...t,...de(Array.from(Da))(e),columns:e.columns?.map(de([`name`,`priority`,`width`,`flex`,`disabled`]))??t?.columns}),ja=({columns:e,settings:t,savedSettings:n,initial:r})=>({...Object.fromEntries(Da.flatMap(e=>r?.[e]==null?[]:[[e,r[e]]])),...n?de(Array.from(Da))(n):{},...t,columns:ka(e,t?.columns,n?.columns)})})))()}var Na;function Pa(){return(Pa=e((()=>{Na=({prefix:e=`omnitable-`}={})=>({write:async(t,n)=>{let r=e+t;try{n?localStorage.setItem(r,JSON.stringify(n)):localStorage.removeItem(r)}catch(e){console.error(e)}},read:async t=>{if(!t)return null;try{let n=localStorage.getItem(e+t);return n==null?null:JSON.parse(n)}catch(e){return console.error(e),null}}})})))()}var Fa,Ia;function La(){return(La=e((()=>{O(),Pa(),Fa=Pe(Na),Ia=()=>{let e=r(Fa);return S(()=>e(),[e])}})))()}function Ra(){return(Ra=e((()=>{La()})))()}var za;function Ba(){return(Ba=e((()=>{O(),Ra(),Ma(),za=(e,t,n,r)=>{let[i,a]=_(e?void 0:null),{read:o,write:s}=Ia();return l(async()=>{e&&a(await o(e))},[e,o]),{settingsId:e,savedSettings:i,onSave:d(async()=>{if(!e)return;let r=Aa(t,i);await s(e,r),n(),a(r)},[t,i]),onReset:d(async()=>{n(),e&&i!=null&&(await s(e),a(null)),r?.()},[e,i,s,r]),hasChanges:t!=null,canReset:t!=null||i!=null}}})))()}var Va;function Ha(){return(Ha=e((()=>{O(),Sn(),Ma(),Ba(),Va=({settingsId:e,host:t})=>{let n=S(()=>Object.fromEntries(Da.map(e=>[e,t[e]])),[]),r=a(),i=d(()=>{r.current?.(n)},[n]),[o,s]=_(),[c,l]=_({columns:!0,sort:!0}),{savedSettings:u,...f}=za(e,o,s,i),{enabledColumns:p,disabledFiltering:m}=t,h=xn(t,{enabledColumns:p,disabledFiltering:m}),g=S(()=>ja({columns:h,settings:o,savedSettings:u??void 0,initial:n}),[h,o,u]),v=S(()=>g.columns.map(e=>h.find(t=>t.name===e.name)).filter(e=>e!==void 0),[h,...g.columns.map(e=>e.name)]);return{...f,savedSettings:u,opened:c,setOpened:l,settings:g,columns:v,setSettings:s,resetRef:r}}})))()}function Ua(){return(Ua=e((()=>{Ea(),Ha()})))()}var Wa,Ga;function Ka(){return(Ka=e((()=>{Wa=e=>Number.isFinite(e)?e:0,Ga=(e,t)=>{let n=[],[r,i]=e.reduce(([e,t],{width:n,flex:r})=>[e+n,t+r],[0,0]),a=t-r,o=Wa(a/i),s=0,c=0,l=0;for(let t=0;t<e.length;t++){let{width:i,minWidth:u,flex:d}=e[t];u>i+(a>=0?o*d:i*a/r)?(s+=i,c+=u,l+=d,n[t]=u):d===0&&(s+=i,c+=i,n[t]=i)}r-=s,a=t-c-r,i-=l,o=Wa(a/i);for(let t=0;t<e.length;t++){if(n[t]!=null)continue;let{width:i,flex:s}=e[t],c=a>=0?o*s:i*a/r;n[t]=i+c}return n}})))()}var qa,Ja,Ya;function Xa(){return(Xa=e((()=>{Ka(),Q(),qa=(e,t)=>{let n=oa(e,e=>e!=null&&e>0),r=(e,t)=>`.cell[name="${e}"], cosmoz-omnitable-skeleton::part(cell-${e}){width: ${t}px;padding: 0 min(3px, ${t/2}px)}`,i=e=>`cosmoz-omnitable-resize-nub[name="${e}"]{display:none}`,a=e=>`cosmoz-omnitable-resize-nub[name="${e}"], .cell[name="${e}"]{display:none}`,o=0,s=0;return t.map((t,c)=>{let l=e[c];if(l==null||l===0)return a(t.name);o+=l;let u=Math.round(o),d=u-s;s=u;let f=r(t.name,d);return c===n?`${f}\n${i(t.name)}`:f}).join(`
`)},Ja=(e,t,n)=>{let r=e.filter(e=>!e.hidden),i=r.reduce((e,{width:t})=>e+t,0);if(r.length>1&&i>t)return Ja(r.slice(1),t,n);let a=r.reduce(([e,t],n,r)=>[Math.max(e,n.index),n.index>e?r:t],[-1,-1])[1];return a!==-1&&(r[a].flex=1),Ga(r,t).reduce((e,t,n)=>(e[r[n].index]=t,e),Array(n).fill(void 0))},Ya=(e,t)=>e.length===0?`.cell {display: none;}`:qa(e,t)})))()}var Za;function Qa(){return(Qa=e((()=>{O(),Za=(e,t)=>l(()=>{let n=new ResizeObserver(([e])=>{e.contentRect?.width!==0&&t(e.contentRect.width-104)});return n.observe(e),()=>n.unobserve(e)},[])})))()}var $a;function eo(){return(eo=e((()=>{O(),Qa(),$a=e=>{let[t,n]=_(()=>e.getBoundingClientRect().width-104);return Za(e,n),t}})))()}var to;function no(){return(no=e((()=>{O(),Xa(),to=({canvasWidth:e,groupOnColumn:t,layoutColumns:n,config:r})=>S(()=>{if(!Array.isArray(r)||e==null||e===0)return[];let i=r.map((e,n)=>({minWidth:e.minWidth,width:e.width,flex:e.flex,priority:e.priority,name:e.name,index:n,hidden:e.name===t?.name||e.disabled})).map(e=>n==null?e:{...e,hidden:!n.includes(e.name)}).sort(({index:e,priority:t},{index:n,priority:r})=>t===r?n-e:t-r);return Ja(i,e,i.length)},[e,t,r])})))()}var ro;function io(){return(io=e((()=>{O(),ro=({host:e,canvasWidth:t,columns:n})=>{let r=e.miniBreakpoint??480,i=S(()=>t<=r,[t,r]),a=S(()=>i?n?.filter(e=>e.mini!=null).sort((e,t)=>(e.mini??0)-(t.mini??0)):[],[n,i]),o=S(()=>a.slice(1),[a]),s=a[0],c=!!s&&e.renderItem==null;return l(()=>{e.toggleAttribute(`mini`,c)},[c]),{isMini:c&&i,hasMiniColumn:c,miniColumn:s,miniColumns:o}}})))()}var ao;function oo(){return(oo=e((()=>{O(),ao=({host:e,canvasWidth:t,layout:n,setSettings:r,requestTween:i})=>{let o=a();o.current=e=>{i(),r(r=>{let i=r.columns,{detail:{newWidth:a,column:o}}=e,s=i.findIndex(e=>e.name===o.name),c=[],l=i.reduce((e,t)=>Math.max(e,t.priority),-1/0);for(let e=0;e<n.length;e++)if(c[e]={...i[e]},e<s&&n[e]&&(c[e].width=n[e],c[e].flex=0,c[e].priority=l),e===s){let r=n.reduce((e,t,n)=>n<s&&t?e-t:e,t);c[e].width=Math.min(r,Math.max(a,i[e].minWidth)),c[e].flex=0,c[e].priority=l}return{...r,columns:c}})},l(()=>{let t=e=>o.current?.(e);return e.addEventListener(`column-resize`,t),()=>e.removeEventListener(`column-resize`,t)},[])}})))()}var so,co,lo;function uo(){return(uo=e((()=>{Ae(),x(),O(),so=(e,t)=>{let n=S(()=>{let t=!1,n,r=()=>{t&&(n=requestAnimationFrame(r),e()&&(t=!1))};return{start:()=>{t=!0,cancelAnimationFrame(n),r()},stop:()=>{t=!1,cancelAnimationFrame(n)}}},[]);l(()=>{n.start()},t),l(()=>()=>n.stop(),[])},co=(e=0,t=0)=>Math.abs(e-t)<.1,lo=(e,n=1.9,r=se,i)=>{let a=t({target:e,speedFactor:n,onConverge:i}),o=d(()=>{if(!a.tween)return a.tween=a.target,r(a.tween),a.onConverge?.(),!0;if(a.target.every((e,t)=>a.tween[t]===e))return r(a.tween),a.onConverge?.(),!0;if(a.tween=a.target.map((e,t)=>co(a.tween[t],e)?e:(a.tween[t]??0)+((e??0)-(a.tween[t]??0))/a.speedFactor||0),r(a.tween),a.tween.every((e,t)=>e===a.target[t]))return a.onConverge?.(),!0},[]);so(o,[e])}})))()}var fo,po,mo;function ho(){return(ho=e((()=>{x(),O(),Xa(),eo(),no(),io(),oo(),uo(),fo=e=>{let t=S(()=>new CSSStyleSheet,[]);return l(()=>{e.shadowRoot.adoptedStyleSheets=[...e.shadowRoot.adoptedStyleSheets,t]},[]),t},po=e=>{l(()=>{e.toggleAttribute(`compact`,e.compact===!0)},[e.compact])},mo=({host:e,columns:n,settings:r,setSettings:i,resizeSpeedFactor:a,sortAndGroupOptions:o})=>{let s=$a(e),{isMini:c,hasMiniColumn:l,miniColumn:u,miniColumns:f}=ro({host:e,canvasWidth:s,columns:n});po(e);let{groupOnColumn:p}=o,m=l?[u.name]:e.headerColumns??null,h=to({canvasWidth:s,groupOnColumn:p,layoutColumns:m,config:r.columns}),g=fo(e),v=r.columns.filter((e,t)=>h[t]==null&&e.name!==p?.name&&!e.disabled).map(e=>e.name),y=S(()=>v.map(e=>n.find(t=>t.name===e)),[n,v.join()]),[b,x]=_(1),C=d(()=>x(a??1.9),[a]),w=d(()=>x(1),[]),ee=t({columns:r.columns});return lo(h,b,e=>{let t=Ya(e,ee.columns);g.replaceSync(t)},w),ao({host:e,canvasWidth:s,layout:h,setSettings:e=>i(e(r)),requestTween:C}),{isMini:c,collapsedColumns:y,miniColumns:f,requestTween:C}}})))()}var go;function _o(){return(_o=e((()=>{go=({host:e,...t})=>{let{csvFilename:n=`omnitable.csv`,xlsxFilename:r=`omnitable.xlsx`,xlsxSheetname:i=`Omnitable`,topPlacement:a=`top-end`}=e;return{csvFilename:n,xlsxFilename:r,xlsxSheetname:i,topPlacement:a,...t}}})))()}var vo;function yo(){return(yo=e((()=>{O(),Q(),vo=({host:e,selectedItems:t,data:n,dataIsValid:r,columns:i,sortAndGroupOptions:a,collapsedColumns:o,settings:s,filterFunctions:c,settingS:l,filters:u,setFilterState:d,hideSelectAll:f,headerColumns:p,requestTween:m,...h})=>{let g=S(()=>p==null?i:i.filter(e=>p.includes(e.name)),[i,p]),_=t===Z||!!n&&n.length>0&&Array.isArray(t)&&t.length===n.length,v=t=>{if(!(t.target instanceof HTMLInputElement))return;let n=e.shadowRoot.querySelector(`#groupedList`);t.target.checked?n.selectAll():n.deselectAll()},{groupOnColumn:y}=a,b=S(()=>[y,...o,...s.columns.filter(e=>e.disabled)].some(e=>!!e&&!!e.name&&Object.keys(c).includes(e.name)),[c,s,o]);return{allSelected:_,onAllCheckboxChange:v,data:n,dataIsValid:r,columns:g,settingsConfig:S(()=>({...l,collapsed:o,badge:b,filters:u,requestTween:m}),[l,o,b,u,m]),filters:u,groupOnColumn:y,setFilterState:d,hideSelectAll:f,sortAndGroup:a.sortAndGroup,...h}}})))()}var bo,xo;function So(){return(So=e((()=>{at(),g(),O(),k(),bo=e=>e?`groupRow groupRow-folded`:`groupRow`,xo=(e,t,{selected:n,folded:r,toggleFold:i,onCheckboxChange:a,groupOnColumn:o,dataIsValid:c})=>p` <div
		class="${bo(r)}"
		part="groupRow groupRow-${t}"
	>
		<input
			class="checkbox"
			type="checkbox"
			.checked=${n}
			.dataItem=${e}
			@input=${a}
			?disabled=${!c}
		/>
		<h3 class="groupRow-label">
			<div><span>${o?.title}</span>: &nbsp;</div>
			<cosmoz-omnitable-group-row
				.column=${o}
				.item=${e.items?.[0]}
				.selected=${n}
				.folded=${r}
				.group=${e}
			></cosmoz-omnitable-group-row>
		</h3>
		<div class="groupRow-badge">${e.items.length}</div>
		<cosmoz-button
			aria-label=${A(`Expand or collapse`)}
			variant="tertiary"
			icon-only
			class="expand"
			?aria-expanded="${r}"
			@click=${i}
		>
			${s({width:`16`,height:`16`})}
		</cosmoz-button>
	</div>`})))()}var Co;function wo(){return(wo=e((()=>{E(),Co=({item:e,index:t})=>n=>f((n?.length??0)>0,()=>p`
				<div class="itemRow-minis" part="item-minis">
					${n.map(n=>p`<div
								class="itemRow-mini"
								part="item-mini item-mini-${n.name}"
							>
								${(n.renderMini??n.renderCell)(n,{item:e,index:t})}
							</div>`)}
				</div>
			`)})))()}var To;function Eo(){return(Eo=e((()=>{at(),g(),Ce(),O(),k(),wo(),To=(e,t,{selected:n,expanded:r,toggleCollapse:i,columns:a,collapsedColumns:o,miniColumns:c,onItemClick:l,onCheckboxChange:u,onItemChange:d,rowPartFn:f,groupOnColumn:m,dataIsValid:h,onRowContextMenu:g})=>p`
	<div
		?selected=${n}
		part="${[`itemRow`,`itemRow-${t}`,f?.(e,t)].filter(Boolean).join(` `)}"
		.dataIndex=${t}
		.dataItem=${e}
		class="itemRow"
		@click=${l}
		@contextmenu=${g}
	>
		<div class="itemRow-wrapper" part="itemRow-wrapper">
			<input
				class="checkbox"
				type="checkbox"
				part="checkbox"
				.checked=${n}
				.dataItem=${e}
				@input=${u}
				?disabled=${!h}
			/>
			<cosmoz-omnitable-item-row
				part="itemRow-inner"
				.columns=${a}
				.index=${t}
				.selected=${n}
				.expanded=${r}
				.item=${e}
				.groupOnColumn=${m}
				.onItemChange=${d}
			>
			</cosmoz-omnitable-item-row>
			<cosmoz-button
				aria-label=${A(`Expand or collapse`)}
				variant="tertiary"
				icon-only
				class="expand"
				?hidden="${ge(o.length)}"
				?aria-expanded="${r}"
				@click="${i}"
			>
				${s({width:`16`,height:`16`})}
			</cosmoz-button>
		</div>
		${Co({item:e,index:t})(c)}
	</div>
	<cosmoz-omnitable-item-expand
		.columns=${o}
		.item=${e}
		?selected=${n}
		?expanded=${r}
		.groupOnColumn=${m}
		part="item-expand"
	>
	</cosmoz-omnitable-item-expand>
`})))()}var Do,Oo,ko,Ao;function jo(){return(jo=e((()=>{O(),E(),pe(),it(),Do=4,Oo=(e=document)=>{let t=e.activeElement;return t?.shadowRoot?.activeElement?Oo(t.shadowRoot):t},ko=e=>[e,...e.querySelectorAll(`*`)].flatMap(e=>[...e.getAttribute(`role`)===`menuitem`?[e]:[],...e.shadowRoot?[...e.shadowRoot.children].flatMap(ko):[]]),Ao=(e,t,n)=>{let[r,i]=_(),o=a(),s=a(t),u=a({at:0}),f=e.rowMenu;s.current=t;let m=d((e,t)=>{let n=e.dataItem,r=s.current,a=Array.isArray(r)&&r.length>1&&r.includes(n);i({...t,items:a?r:[n],opener:Oo()??void 0})},[]),h=d(e=>{e.stopPropagation();let t=e.currentTarget,n=e.composedPath().find(e=>e.dataItem),{trigger:r,at:i}=u.current;if(!n||r===t&&performance.now()-i<500)return;let{left:a,bottom:o}=t.getBoundingClientRect();m(n,{x:a,y:o+Do,trigger:t})},[m]),g=d(e=>{e.composedPath().some(e=>e instanceof Element&&e.matches(`a[href]`))||document.getSelection()?.type===`Range`||(e.preventDefault(),m(e.currentTarget,{x:e.clientX,y:e.clientY}))},[m]);return l(()=>i(void 0),[n]),l(()=>{let t=o.current;if(!r||!t)return;t.showPopover(),t.focus(),r.trigger?.setAttribute(`aria-expanded`,`true`);let{width:n,height:i}=t.getBoundingClientRect(),a=r.y+i>innerHeight?r.y-i-Do:r.y;t.style.left=`${Math.max(Do,Math.min(r.x,innerWidth-n-Do))}px`,t.style.top=`${Math.max(Do,a)}px`;let s=e=>!e.composedPath().includes(t)&&t.hidePopover(),c=e.shadowRoot;return c.addEventListener(`scroll`,s,!0),()=>{c.removeEventListener(`scroll`,s,!0),r.trigger?.removeAttribute(`aria-expanded`)}},[r]),{onRowMenu:f?h:void 0,onRowContextMenu:f?g:void 0,renderRowMenu:()=>r&&f?p`<div
					popover="auto"
					class="row-menu"
					part="row-menu"
					role="menu"
					tabindex="-1"
					style=${rt({left:`${r.x}px`,top:`${r.y}px`})}
					${Me(e=>o.current=e)}
					@keydown=${e=>{if(e.defaultPrevented)return;let t=ko(o.current),n=t.length-1,r=t.indexOf(Oo()),i={ArrowDown:r<n?r+1:0,ArrowUp:r>0?r-1:n,Home:0,End:n}[e.key],a=i===void 0?void 0:t[i];a&&(e.preventDefault(),a.focus())}}
					@beforetoggle=${e=>{e.newState===`closed`&&(u.current={trigger:r.trigger,at:performance.now()},r.hadFocus=!!o.current?.matches(`:focus-within`))}}
					@toggle=${e=>{if(e.newState!==`closed`)return;let t=Oo(),n=!t||t===document.body||!!o.current?.matches(`:focus-within`);r.hadFocus&&n&&(r.trigger??r.opener)?.focus(),i(void 0)}}
					@click=${e=>{e.composedPath().some(e=>e instanceof Element&&e.getAttribute(`role`)===`menuitem`)&&o.current?.hidePopover()}}
				>
					${f(r.items)}
				</div>`:c}}})))()}var Mo,No,Po;function Fo(){return(Fo=e((()=>{O(),So(),Eo(),jo(),Q(),q(),Mo=e=>e instanceof HTMLInputElement,No=e=>e instanceof HTMLElement,Po=({host:e,error:t,dataIsValid:n,processedItems:r,columns:i,collapsedColumns:o,miniColumns:s,sortAndGroupOptions:c,rowPartFn:u,selectedItems:f,...p})=>{let{loading:m=!1,displayEmptyGroups:h=!1,compareItemsFn:g}=e,_=e.renderItem??To,v=e.renderGroup??xo,y=a({shiftKey:!1,ctrlKey:!1}),b=d(t=>{if(!Mo(t.target))return;let n=t.target,r=n.dataItem,i=n.checked,a=e.shadowRoot.querySelector(`#groupedList`);y.current.shiftKey?a.toggleSelectTo(r,i):y.current.ctrlKey?(n.checked=!0,a.selectOnly(r)):a.toggleSelect(r,i),t.preventDefault(),t.stopPropagation()},[]);l(()=>{let t=({shiftKey:e,ctrlKey:t})=>{y.current={shiftKey:e,ctrlKey:t}};return e.addEventListener(`click`,t,!0),()=>e.removeEventListener(`click`,t,!0)},[]);let x=d(t=>{if(!No(t.currentTarget))return;let n=t.currentTarget,r=t.composedPath();r.slice(0,r.indexOf(n)).some(e=>e instanceof Element&&e.matches(`a, .checkbox, .expand`))||e.dispatchEvent(new window.CustomEvent(`omnitable-item-click`,{bubbles:!0,composed:!0,detail:{item:n.dataItem,index:ia(n.dataItem)??n.dataIndex}}))},[]),{onRowMenu:C,onRowContextMenu:w,renderRowMenu:ee}=Ao(e,f,r),{groupOnColumn:T}=c,te=d((t,n)=>r=>On(e,t,n,r),[]);return{...p,selectedItems:f,renderRowMenu:ee,processedItems:r,dataIsValid:n,filterIsTooStrict:n&&r.length<1,loading:m,compareItemsFn:g,displayEmptyGroups:h,error:t,renderItem:S(()=>(e,t,r)=>_(e,ia(e)??t,{...r,columns:i,collapsedColumns:o,miniColumns:s,onItemClick:x,onCheckboxChange:b,onItemChange:te,rowPartFn:u,groupOnColumn:T,dataIsValid:n,onRowMenu:C,onRowContextMenu:w}),[_,C,w,i,o,s,x,b,te,u,T,n]),renderGroup:S(()=>(e,t,r)=>v(e,ia(e)??t,{...r,columns:i,onCheckboxChange:b,groupOnColumn:T,dataIsValid:n}),[v,i,b,T,n])}}})))()}var Io;function Lo(){return(Lo=e((()=>{Io=(e,t)=>{if(e===t)return 0;if(e==null)return-1;if(t==null)return 1;let n=typeof e,r=typeof t;return n===`object`&&r===`object`?e.toString()<t.toString()?-1:1:n===`number`&&r===`number`?e-t:n===`string`&&r===`string`?e<t?-1:1:n===`boolean`&&r===`boolean`?e?-1:1:(console.warn(`unsupported sort`,n,e,r,t),0)}})))()}var Ro,zo,Bo,Vo,Ho;function Uo(){return(Uo=e((()=>{Ae(),O(),Lo(),Sn(),Ai(),Q(),Ro=(e,t)=>(n,r)=>Io(e(n),e(r))*(t?-1:1),zo=e=>e.replace(/([a-z0-9])([A-Z])/gu,`$1-$2`).toLowerCase(),Bo=(e,t)=>{e&&t&&Object.entries(t).forEach(([t,n])=>{let r=e[hn];r.__ownChange=!0,Object.assign(r,{[t]:n}),r.__ownChange=!1,r.dispatchEvent(new CustomEvent(`${zo(t)}-changed`,{bubbles:!0,detail:{value:n}}))})},Vo=Symbol(`unparsed`),Ho=({data:e,columns:t,hashParam:n,sortAndGroupOptions:r,noLocalSort:i,noLocalFilter:a})=>{let{groupOnColumn:o,groupOnDescending:s,sortOnColumn:c,descending:u}=r,f=d(([e,n])=>{let r=t.find(({name:t})=>t===e);return r==null?[e,void 0]:[e,n.filter&&r.serializeFilter(r,n.filter)]},[t]),p=d(([e,n])=>{let r=t.find(({name:t})=>t===e);if(r==null)return[e,{[Vo]:n}];let i={filter:r.deserializeFilter(r,n)};return Bo(r,i),[e,i]},[t]),[m,h]=wi({},n,{multi:!0,suffix:`-filter--`,write:f,read:p}),g=d((e,n)=>h(r=>{let i=ve(n,r[e]);return Bo(t.find(t=>t.name===e),i),{...r,[e]:{...r[e],...i}}}),[t,h]),_=S(()=>Object.values(m).map(e=>e.filter),[m]),v=S(()=>Object.fromEntries(t.map(e=>[e.name,!e.noLocalFilter&&e.getFilterFn(e,m[e.name]?.filter)]).filter(e=>!!e[1])),[t,..._]),y=S(()=>!Array.isArray(e)||e.length===0?[]:Object.entries(v).length===0||a?e.slice():e.filter(e=>Object.values(v).every(t=>t(e))),[e,v,a]),b=S(()=>{if(!i&&!o&&c!=null&&c.sortOn!=null)return y.slice().sort(Ro(e=>c.getComparableValue({...c,valuePath:c.sortOn},e),u));if(o!=null&&o.groupOn!=null){let e=y.reduce((e,t)=>{let n=o.getComparableValue({...o,valuePath:o.groupOn},t);if(n===void 0)return e;let r=e.find(e=>e.id===n);return r?(r.items.push(t),e):(r={id:n,name:n,items:[t]},[...e,r])},[]);return e.sort(Ro(e=>o.getComparableValue({...o,valuePath:o.groupOn},e.items[0]),s)),!c||i?e:e.filter(e=>Array.isArray(e.items)).map(e=>(e.items.sort(Ro(e=>c.getComparableValue({...c,valuePath:c.sortOn},e),u)),e))}return y},[y,o,s,c,u,i]),x=S(()=>{let e=0,t=0,n=[];return b.forEach(r=>{if(`items`in r&&Array.isArray(r.items))aa(r,t++),r.items.forEach(t=>{aa(t,e++),n.push(t)});else return aa(r,e++),n.push(r)},[]),n},[b]);return l(()=>{h(e=>Object.values(e).some(e=>e[Vo]!=null)?Object.fromEntries(Object.entries(e).map(([e,t])=>{let n=t[Vo];return n==null?[e,t]:p([e,n])})):e)},[p]),{processedItems:b,visibleData:x,filters:m,filterFunctions:v,setFilterState:g}}})))()}var Wo,Go,Ko;function qo(){return(qo=e((()=>{i(),ce(),O(),Wo=e=>{let t=t=>{let n=e.data.indexOf(t);if(n<0)return null;let r=e.data.splice(n,1);if(e.data=e.data.slice(),Array.isArray(r)&&r.length>0)return r[0]},n=(t,n)=>{e.data.splice(t,1,n),e.data=e.data.slice()};return{removeItem:t,removeItems(e){let n=[];for(let r=e.length-1;r>=0;--r){let i=t(e[r]);i!=null&&n.push(i)}return n},replaceItemAtIndex:n,replaceItem(t,r){let i=e.data.indexOf(t);i>-1&&n(i,r)},selectItem(t){e.shadowRoot.querySelector(`#groupedList`).select(t)},selectAll(){e.shadowRoot.querySelector(`#groupedList`).selectAll()},deselectAll(){e.shadowRoot.querySelector(`#groupedList`).deselectAll()},deselectItem(t){e.shadowRoot.querySelector(`#groupedList`).deselect(t)},isItemSelected(t){return e.shadowRoot.querySelector(`#groupedList`).isItemSelected(t)}}},Go=e=>{let[t,n]=_(!1);return l(()=>{e&&n(!0)},[e]),t},Ko=({host:e,visibleData:t,filters:r,ready:i=!0,...a})=>{let{setFilterState:o}=a,s=S(()=>Wo(e),[]),[c,u]=n(`selectedItems`,[]);Fe(a,Object.values(a)),Fe(s,Object.values(s)),l(()=>{let t=e=>{if(!(e instanceof CustomEvent))return;let t=e.detail;o(t.name,e=>({...typeof e==`object`&&e?e:{},...t.state}))};return e.addEventListener(`legacy-filter-changed`,t),()=>e.removeEventListener(`legacy-filter-changed`,t)},[]),C(`visibleData`,t),C(`sortedFilteredGroupedItems`,a.sortedFilteredGroupedItems),C(`sortOn`,a.sortOn),C(`descending`,a.descending),C(`isMini`,a.isMini),C(`settingsReady`,Go(i));let d=S(()=>Object.fromEntries(Object.entries(r).filter(([,{filter:e}])=>e!==void 0).map(([e,{filter:t}])=>[e,t])),[r]);return C(`filters`,d,Object.values(d)),{selectedItems:c,setSelectedItems:u}}})))()}var Jo;function Yo(){return(Yo=e((()=>{Ua(),ho(),_o(),yo(),Fo(),Uo(),qo(),Ii(),Jo=e=>{let{hashParam:t,settingsId:n,data:r,resizeSpeedFactor:i,noLocal:a,noLocalSort:o=a,noLocalFilter:s=a,error:c,rowPartFn:l}=e,u=Va({settingsId:n,host:e}),{settings:d,setSettings:f,columns:p,resetRef:m,savedSettings:h}=u,g=h!==void 0,_=Pi(p,t,{settings:d,setSettings:f,resetRef:m,ready:g}),{processedItems:v,visibleData:y,filters:b,setFilterState:x,filterFunctions:S}=Ho({data:r,columns:p,hashParam:t,sortAndGroupOptions:_,noLocalSort:o,noLocalFilter:s}),{isMini:C,collapsedColumns:w,miniColumns:ee,requestTween:T}=mo({host:e,columns:p,settings:d,setSettings:f,resizeSpeedFactor:i,sortAndGroupOptions:_}),te=r&&Array.isArray(r)&&r.length>0,{selectedItems:ne,setSelectedItems:re}=Ko({host:e,visibleData:y,sortedFilteredGroupedItems:v,columns:p,filters:b,setFilterState:x,isMini:C,ready:g,..._}),ie=vo({host:e,selectedItems:ne,sortAndGroupOptions:_,dataIsValid:te,data:r,columns:p,filters:b,collapsedColumns:w,settings:d,filterFunctions:S,settingS:u,setFilterState:x,hideSelectAll:e.hideSelectAll===!0,headerColumns:e.headerColumns??null,requestTween:T});return{header:ie,list:Po({host:e,error:c,dataIsValid:te,processedItems:v,selectedItems:ne,setSelectedItems:re,columns:p,collapsedColumns:w,miniColumns:ee,sortAndGroupOptions:_,rowPartFn:l}),footer:go({host:e,selectedItems:ne,allSelected:ie.allSelected,setSelectedItems:re,columns:p,enableSelectAll:e.enableSelectAll,allItemsCount:e.allItemsCount})}}})))()}var Xo,Zo,$,Qo,$o,es;function ts(){return(ts=e((()=>{Xo=new WeakMap,Zo=e=>Xo.get(e),$=e=>e?e.items instanceof Array:!1,Qo=e=>{if(!Array.isArray(e)||e.length===0)return;let t=Array.isArray(e[0]?.items);if(!e.every(e=>Array.isArray(e.items)===t))throw Error(`Data must be homogeneous.`)},$o=(e,t,n)=>{if(Array.isArray(e))return Qo(e),e.reduce((e,r)=>{let i=r;return i.items?i.items.length?n(r)?e.concat(r):e.concat(r,i.items.map(e=>(Xo.set(e,i),e))):t?e.concat(r):e:e.concat(r)},[])},es=(e,t)=>e===t})))()}var ns,rs,is,as,os;function ss(){return(ss=e((()=>{ts(),ns=e=>typeof e==`string`||typeof e==`number`||typeof e==`symbol`||typeof e==`object`&&!!e,rs=e=>`id`in e&&ns(e.id)?e.id:e,is=e=>({flag:e,added:[],removed:[],all:new Set,allItems:!0}),as=class{constructor(){this.set=new Set}of(e){return this.keys!==e&&(this.keys=e,this.set=new Set(e)),this.set}},os=class{constructor(e={}){this.expandedMemo=new as,this.foldedMemo=new as,this.state={expandedItems:[],foldedGroups:[]},this.liveKeys=new Set,this.keyFn=e.itemKey??rs}keyOf(e){return this.keyFn(e)}setItems(e){if(e===this.items)return;this.items=e;let t=new Set;for(let n of e??[])if(t.add(this.keyOf(n)),$(n))for(let e of n.items??[])typeof e==`object`&&e&&t.add(this.keyOf(e));this.liveKeys=t}getState(){return this.state}keysOf(e){let t=e===`expanded`?this.state.expandedItems:this.state.foldedGroups;return(e===`expanded`?this.expandedMemo:this.foldedMemo).of(t)}isExpanded(e){return this.keysOf(`expanded`).has(this.keyOf(e))}isFolded(e){return this.keysOf(`folded`).has(this.keyOf(e))}toggle(e,t,n){if(!this.liveKeys.has(e))return;let r=t===`expanded`?this.state.expandedItems:this.state.foldedGroups,i=this.keysOf(t).has(e),a=n===void 0?!i:n;if(a===i)return;let o=a?[...r,e]:r.filter(t=>t!==e);return this.state=t===`expanded`?{expandedItems:o,foldedGroups:this.state.foldedGroups}:{expandedItems:this.state.expandedItems,foldedGroups:o},{flag:t,added:a?[e]:[],removed:a?[]:[e],all:new Set([e])}}}})))()}var cs,ls,us,ds;function fs(){return(fs=e((()=>{ss(),ts(),cs=e=>$(e)?`group`:`item`,ls=new WeakMap,us=e=>{let t=rs(e);if(typeof t==`object`&&t){let e=ls.get(t);return e===void 0&&(e=Symbol(),ls.set(t,e)),e}return t},ds=class extends Event{constructor(e,t){super(`visibilityChanged`,{bubbles:!1}),this.first=e,this.last=t}}})))()}var ps,ms,hs;function gs(){return(gs=e((()=>{ps=class{constructor(e){this.count=e.length,this.heights=Array.from(e),this.tree=Array(this.count+1).fill(0);for(let e=1;e<=this.count;e+=1)this.tree[e]=this.heights[e-1];for(let e=1;e<=this.count;e+=1){let t=e+(e&-e);t<=this.count&&(this.tree[t]+=this.tree[e])}}get size(){return this.count}get total(){return this.prefix(this.count)}prefix(e){let t=0;for(let n=Math.min(Math.max(Math.floor(e),0),this.count);n>0;n-=n&-n)t+=this.tree[n];return t}set(e,t){let n=Math.floor(e);if(n<0||n>=this.count)return;let r=t-this.heights[n];if(r!==0){this.heights[n]=t;for(let e=n+1;e<=this.count;e+=e&-e)this.tree[e]+=r}}indexAt(e){let t=0,n=e;for(let e=this.maxStep();e>0;e=Math.floor(e/2)){let r=t+e;r<=this.count&&this.tree[r]<=n&&(t=r,n-=this.tree[r])}return t}maxStep(){let e=1;for(;e*2<=this.count;)e*=2;return e}},ms=class{constructor(e){this.keyOf=e.keyOf,this.estimateOf=e.estimateOf,this.measured=new Map}get(e){let t=this.measured.get(this.keyOf(e));return t===void 0?this.estimateOf(e):t}set(e,t){this.measured.set(this.keyOf(e),t)}invalidate(){this.measured.clear()}rebuild(e){let t=new Set;for(let n of e)t.add(this.keyOf(n));for(let e of this.measured.keys())t.has(e)||this.measured.delete(e)}},hs=(e,t,n)=>t.prefix(n)-e.prefix(n)})))()}var _s,vs;function ys(){return(ys=e((()=>{O(),E(),_s=e=>{let{item:t,index:n,renderFn:r}=e;return t==null||n==null||r==null?c:r(t,n)},vs=class extends D(_s,{useShadowDOM:!1}){connectedMoveCallback(){}},customElements.define(`cosmoz-grouped-list-row`,vs)})))()}var bs,xs;function Ss(){return(Ss=e((()=>{E(),Le(),Ie(),fs(),gs(),ys(),bs=class extends le{constructor(e){if(super(e),this.items=[],this.overscan=5,this.estimatedRowHeight=48,this.anchor=null,this.rows=[],this.bindings=[],this.placed=[],this.heights=[],this.averages=new Map,this.counted=new Map,this.windowScroll=!1,this.ready=!1,this.firstIndex=0,this.lastIndex=-1,this.frameHandle=0,this.onScroll=()=>{this.scheduleFrame()},this.onResize=()=>{this.scheduleFrame()},e.type!==ee.CHILD)throw Error(`recycleRows can only be used in child expressions`)}render(e){return ke}update(e,[t]){this.host===void 0&&(this.paramsScroller=t.scroller,this.install(e)),this.renderRow=t.renderRow,this.overscan=t.overscan??5,this.estimatedRowHeight=t.estimatedRowHeight??48;let n=t.items??[];if(n!==this.items){let e=this.metrics.indexAt(this.scrollPos()),t=this.metrics.prefix(e);this.items=n,this.cache.rebuild(n),this.pruneCounts(n),this.rebuildModel(),this.applyReanchor(e,t)}return this.ensureReady()?(this.resizePool(),this.sync(!0),this.scheduleFrame(),ke):(this.scheduleFrame(),ke)}disconnected(){this.teardownListeners(),this.frameHandle!==0&&(cancelAnimationFrame(this.frameHandle),this.frameHandle=0)}reconnected(){this.setupListeners(),this.scheduleFrame()}install(e){this.host=e.parentNode,this.anchor=e.startNode,this.cache=new ms({keyOf:us,estimateOf:e=>{let t=this.averages.get(cs(e));return t!==void 0&&t.count>0?t.sum/t.count:this.estimatedRowHeight}}),this.metrics=new ps([])}findScroller(){if(this.paramsScroller!==void 0){this.scroller=this.paramsScroller;return}let e=this.host??null;for(;e!==null;){if(e instanceof Element){let t=getComputedStyle(e),n=t.overflow||t.overflowY;if(n!==``&&n!==`visible`){this.windowScroll=!(e instanceof HTMLElement),this.scroller=e instanceof HTMLElement?e:void 0;return}}e=e instanceof ShadowRoot?e.host:e.parentNode??null}this.windowScroll=!0}ensureReady(){return this.ready?!0:this.anchor?.isConnected??!1?(this.ready=!0,this.findScroller(),this.setupListeners(),!0):!1}setupListeners(){(this.scroller??window).addEventListener(`scroll`,this.onScroll,{passive:!0}),window.addEventListener(`resize`,this.onResize)}teardownListeners(){(this.scroller??window).removeEventListener(`scroll`,this.onScroll),window.removeEventListener(`resize`,this.onResize)}scheduleFrame(){this.frameHandle===0&&(this.frameHandle=requestAnimationFrame(()=>{if(this.frameHandle=0,!this.ensureReady())return;let e=this.metrics.indexAt(this.scrollPos()),t=this.metrics.prefix(e);this.measureActive(),this.refitEstimates(),this.applyReanchor(e,t),this.resizePool(),this.sync(!0)}))}applyReanchor(e,t){if(!this.isBound(e))return;let n=hs({prefix:()=>t},this.metrics,e);n!==0&&this.setScroll(this.scrollPos()+n)}isBound(e){return this.bindings.some(t=>t?.index===e)}measureActive(){for(let e=0;e<this.rows.length;e+=1){let t=this.bindings[e];if(t===void 0)continue;let n=this.rows[e].offsetHeight;n<=0||n===this.heights[t.index]||(this.cache.set(t.item,n),this.countMeasurement(t.item,n),this.heights[t.index]=n,this.metrics.set(t.index,n))}}countMeasurement(e,t){let n=us(e),r=cs(e),i=this.counted.get(n),a=this.averages.get(r)??{sum:0,count:0};i===void 0?(a.sum+=t,a.count+=1):a.sum+=t-i.height,this.counted.set(n,{kind:r,height:t}),this.averages.set(r,a)}refitEstimates(){for(let e=0;e<this.items.length;e+=1)if(this.cache.get(this.items[e])!==this.heights[e]){this.rebuildModel();return}}pruneCounts(e){let t=new Set;for(let n of e)t.add(us(n));for(let[e,n]of this.counted){if(t.has(e))continue;let r=this.averages.get(n.kind);r!==void 0&&(r.sum-=n.height,--r.count),this.counted.delete(e)}}rebuildModel(){this.heights=this.items.map(e=>this.cache.get(e)),this.metrics=new ps(this.heights)}resizePool(){let e=Math.min(this.capacity(),this.items.length),t=this.insertTarget();if(e>0&&this.spacer===void 0){let e=document.createElement(`div`);e.className=`row-pool-spacer`,e.style.cssText=`flex:none`,t.insertBefore(e,this.anchor),this.spacer=e}for(;this.rows.length<e;){let e=document.createElement(`cosmoz-grouped-list-row`);e.style.cssText=`position:absolute;top:0;left:0;right:0;will-change:transform`,t.insertBefore(e,this.anchor),this.rows.push(e),this.bindings.push(void 0),this.placed.push(NaN)}for(;this.rows.length>e;)this.rows.pop().remove(),this.bindings.pop(),this.placed.pop()}insertTarget(){return this.anchor?.parentNode??this.host}capacity(){return Math.ceil(this.viewportHeight()/20)+2*this.overscan+1}windowSize(){return Math.min(this.capacity()-1,Math.ceil(this.viewportHeight()/this.estimatedRowHeight)+2*this.overscan)}viewportHeight(){return this.windowScroll?window.innerHeight:this.scroller?.clientHeight??window.innerHeight}scrollPos(){return this.windowScroll?window.scrollY:this.scroller?.scrollTop??window.scrollY}setScroll(e){this.windowScroll?window.scrollTo(window.scrollX,e):this.scroller.scrollTop=e}sync(e){let{items:t,rows:n,bindings:r}=this,i=t.length,a=n.length;if(a===0){this.emitVisibility(0,-1);return}let o=Math.min(this.windowSize(),i,a),s=this.metrics.indexAt(this.scrollPos()),c=Math.min(Math.max(0,s-this.overscan),Math.max(0,i-o)),l=Math.min(c+o,i),u=Math.min(c+a,i);for(let e=c;e<l;e+=1)this.bindSlot(e%a,t[e],e);if(e){let e=new Map;for(let t=l;t<u;t+=1)e.set(t%a,t);for(let n=0;n<a;n+=1){let i=r[n];if(i!==void 0&&i.index>=c&&i.index<l)continue;if(i!==void 0&&this.isLive(i,n,a)){this.bindSlot(n,i.item,i.index);continue}let o=e.get(n);this.bindSlot(n,o===void 0?void 0:t[o],o??-1)}}for(let e=0;e<a;e+=1)this.place(e);this.spacer.style.height=`${this.metrics.total}px`,this.emitVisibility(c,l-1)}isLive(e,t,n){return e.index>=0&&e.index<this.items.length&&this.items[e.index]===e.item&&e.index%n===t}bindSlot(e,t,n){let r=this.rows[e],i=this.bindings[e],a=n>0?this.items[n-1]:null;if(t===void 0){if(i===void 0)return;this.bindings[e]=void 0,r.item=void 0,r.index=void 0}else(i===void 0||i.item!==t||i.index!==n||i.renderFn!==this.renderRow||i.renderCtx!==a)&&(this.bindings[e]={item:t,index:n,renderFn:this.renderRow,renderCtx:a},r.item=t,r.index=n,r.renderFn=this.renderRow,r.renderCtx=a)}place(e){let t=this.bindings[e];if(t===void 0)return;let n=this.metrics.prefix(t.index);n!==this.placed[e]&&(this.placed[e]=n,this.rows[e].style.transform=`translate3d(0, ${n}px, 0)`)}emitVisibility(e,t){(e!==this.firstIndex||t!==this.lastIndex)&&(this.firstIndex=e,this.lastIndex=t,this.host.dispatchEvent(new ds(e,t)))}},xs=w(bs)})))()}var Cs;function ws(){return(ws=e((()=>{O(),ss(),ts(),Cs=e=>{let[t]=_(()=>new os),[n,r]=_();return t.setItems(e()),{toggleFold:d((n,i)=>{if(!$(n))return;t.setItems(e());let a=t.toggle(t.keyOf(n),`folded`,i);return a!==void 0&&r(a),a},[]),toggleCollapse:d((n,i)=>{if($(n))return;t.setItems(e());let a=t.toggle(t.keyOf(n),`expanded`,i===void 0?void 0:!i);return a!==void 0&&r(a),a},[]),isExpanded:d(e=>t.isExpanded(e),[]),isFolded:d(e=>t.isFolded(e),[]),keyOf:d(e=>t.keyOf(e),[]),stateChange:n}}})))()}var Ts,Es,Ds,Os,ks;function As(){return(As=e((()=>{O(),Q(),ss(),ts(),Ts=e=>$(e)&&e.items?e.items:[e],Es=(e,t,n)=>{let r=t.map(e),i=n.map(e);return{flag:`selected`,added:r,removed:i,all:new Set([...r,...i])}},Ds=(e,t,n)=>{if(e===t)return;if(e===Z||t===Z)return is(`selected`);let r=new Set(e),i=new Set(t),a=t.filter(e=>!r.has(e)),o=e.filter(e=>!i.has(e));if(a.length===0&&o.length===0)return;let s=a.map(n),c=o.map(n);return{flag:`selected`,added:s,removed:c,all:new Set([...s,...c])}},Os=(e,t,n)=>{let{pending:r,selectedItems:i}=e;if(r.length===0)return Ds(i,t,n);let a=[],o=[],s=new Set;for(let e of r){if(e.allItems)return e;for(let t of e.added)a.push(t),s.add(t);for(let t of e.removed)o.push(t),s.add(t)}return Array.isArray(i)&&Array.isArray(t)&&a.length-o.length===t.length-i.length?{flag:`selected`,added:a,removed:o,all:s}:Ds(i,t,n)},ks=({compareItemsFn:e,data:t,flatData:r,keyOf:i=rs})=>{let[a,o]=n(`selectedItems`,()=>[]),s=S(()=>({selectedItems:a,data:t,flatData:r,compareItemsFn:e,keyOf:i,lastSelection:void 0,pending:[],change:void 0}),[]);s.selectedItems!==a&&(s.change=Os(s,a,i),s.pending=[]),s.selectedItems=a,s.data=t,s.flatData=r,s.compareItemsFn=e,s.keyOf=i;let c=d(e=>{let t=s.selectedItems;return t===Z||t.includes(e)},[]),u=d(e=>s.selectedItems===Z||(e.items?.every(c)??!1),[c]),f=d(e=>c(e)||$(e)&&u(e),[c,u]),p=d(e=>{let t=Ts(e),n=s.selectedItems;if(n!==Z){let e=t.filter(e=>!n.includes(e));e.length>0&&s.pending.push(Es(s.keyOf,e,[]))}o(e=>e===Z?e:[...e,...t.filter(t=>!e.includes(t))]),s.lastSelection=e},[]),m=d(e=>{let t=Ts(e),n=s.selectedItems;if(n===Z)s.pending.push(is(`selected`));else{let e=t.filter(e=>n.includes(e));e.length>0&&s.pending.push(Es(s.keyOf,[],e))}o(e=>e===Z?(s.flatData??[]).filter(e=>!$(e)).filter(e=>!t.includes(e)):e.filter(e=>!t.includes(e))),s.lastSelection=e},[]),h=d(e=>{s.pending.push(is(`selected`)),o(Ts(e).slice()),s.lastSelection=e},[]),g=d(()=>{s.pending.push(is(`selected`)),o(s.data.flatMap(e=>Ts(e))),s.lastSelection=void 0},[]),_=d(()=>{let e=s.selectedItems;(e===Z||e.length>0)&&s.pending.push(is(`selected`)),o([]),s.lastSelection=void 0},[]),v=d((e,t=!f(e))=>t?p(e):m(e),[f,p,m]),y=d((e,t)=>{let{flatData:n,compareItemsFn:r,lastSelection:i}=s;if(!n)return;let a=i?n.findIndex(e=>r(e,i)):-1;if(a<0)return v(e,t);let[o,c]=[a,n.indexOf(e)].sort((e,t)=>e-t);n.slice(o,c+1).forEach((e,n,r)=>{n>0&&n<r.length-1&&$(e)||v(e,t)}),s.lastSelection=e},[v]);return l(()=>o(t=>t!==Z&&t.length>0&&r?r.filter(n=>t.find(t=>e(n,t))):t),[r]),{selectedItems:a,selectionChange:s.change,isItemSelected:c,isGroupSelected:u,isSelected:f,select:p,deselect:m,selectOnly:h,selectAll:g,deselectAll:_,toggleSelect:v,toggleSelectTo:y}}})))()}var js,Ms,Ns,Ps;function Fs(){return(Fs=e((()=>{i(),O(),Ss(),ws(),As(),ts(),js={host:{position:`relative`,display:`flex`,flexDirection:`column`}},Ms=(e,t,n)=>{if(n.allItems||n.all.has(t(e)))return!0;if($(e))return(e.items??[]).some(e=>n.all.has(t(e)));let r=Zo(e);return r!==void 0&&n.all.has(t(r))},Ns=e=>{let{data:t,renderItem:n,renderGroup:r,displayEmptyGroups:i,compareItemsFn:a=es}=e,{toggleFold:o,toggleCollapse:s,isExpanded:c,isFolded:l,keyOf:u,stateChange:f}=Cs(()=>e.data),p=S(()=>$o(t,i,l),[t,i,f]),m=d(t=>{for(let n of e.querySelectorAll(`cosmoz-grouped-list-row`)){if(n.closest(`cosmoz-grouped-list`)!==e)continue;let r=n.item;r!=null&&Ms(r,u,t)&&(n.rev=t)}},[u]),h=d((e,t)=>{let n=o(e,t);return n!==void 0&&m(n),n},[o,m]),g=d((e,t)=>{let n=s(e,t);return n!==void 0&&m(n),n},[s,m]),{selectionChange:_,isItemSelected:v,isGroupSelected:y,isSelected:x,select:C,deselect:w,selectOnly:ee,selectAll:T,deselectAll:te,toggleSelect:ne,toggleSelectTo:re}=ks({compareItemsFn:a,data:t,flatData:p,keyOf:u});b(()=>{_!==void 0&&m(_)},[_,m]);let ie=d((e,t)=>$(e)?r(e,t,{selected:y(e),folded:l(e),toggleSelect:t=>ne(e,typeof t==`boolean`?t:void 0),toggleFold:()=>h(e)}):n(e,t,{selected:v(e),expanded:c(e),toggleSelect:t=>ne(e,typeof t==`boolean`?t:void 0),toggleCollapse:()=>g(e)}),[n,r]);b(()=>{Object.assign(e.style,js.host)},[]);let E={toggleFold:h,toggleCollapse:g,isItemSelected:v,isGroupSelected:y,isSelected:x,select:C,deselect:w,selectOnly:ee,selectAll:T,deselectAll:te,toggleSelect:ne,toggleSelectTo:re};return Fe(E,Object.values(E)),{renderRow:ie,flatData:p}},Ps=({renderRow:e,flatData:t})=>xs({items:t,renderRow:e})})))()}var Is;function Ls(){return(Ls=e((()=>{O(),Fs(),Is=e=>Ps(Ns(e)),customElements.define(`cosmoz-grouped-list`,D(Is,{useShadowDOM:!1}))})))()}function Rs(){return(Rs=e((()=>{Ls()})))()}var zs,Bs,Vs;function Hs(){return(Hs=e((()=>{Xe(),Rt(),mi(),gi(),zi(),Wi(),qi(),O(),Je(),E(),Ye(),Ne(),Xi(),ca(),ua(),ha(),Yo(),Q(),Rs(),So(),Eo(),zs=e=>window.ShadyCSS?.ApplyShim?.transformCssText?.(e)||e,Bs=e=>{let{header:t,list:n,footer:r}=Jo(e),i=n.loading&&n.processedItems.length>0,a=r.selectedItems===Z||r.selectedItems.length>0;return p`
		<style>
			${ae([],()=>zs(Yi))}
		</style>

		<div
			class=${dt({mainContainer:!0,"has-selection":a})}
		>
			${la(t)}
			<div
				class=${dt({tableContent:!0,"has-spinner":i})}
				id="tableContent"
			>
				${ma(t,n)}
			</div>
			${sa(r)}
		</div>
		${n.renderRowMenu()}

		<div id="columns">
			<slot id="columnsSlot"></slot>
		</div>
	`},customElements.define(`cosmoz-omnitable`,D(Bs,{observedAttributes:[`hash-param`,`sort-on`,`group-on`,`descending`,`group-on-descending`,`hide-select-all`,`settings-id`,`no-local`,`no-local-sort`,`no-local-filter`,`disabled-filtering`,`loading`,`mini-breakpoint`,`compact`,`inline`,`enable-select-all`]})),Vs=`
	<slot name="actions" slot="actions"></slot>
`,p(Object.assign([Vs],{raw:[Vs]})),Ge(Object.assign([Vs],{raw:[Vs]}))})))()}export{Hs as t};