import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{$ as t,At as n,Bt as r,C as i,Dt as a,E as o,G as s,Gt as c,Ht as l,I as u,It as d,J as f,Jt as p,Kt as m,L as h,M as g,Mt as _,O as v,P as y,Pt as b,Q as x,Rt as S,S as C,St as w,Tt as ee,U as te,Ut as ne,V as T,X as re,Y as ie,Yt as E,_ as ae,_t as D,a as oe,at as se,b as ce,bt as le,ct as ue,d as de,dt as fe,et as pe,f as me,ft as he,gt as O,ht as ge,i as _e,it as ve,kt as ye,l as be,lt as xe,m as Se,mt as Ce,n as k,nt as we,o as Te,ot as Ee,p as De,pt as Oe,qt as ke,r as A,rt as Ae,st as je,tt as Me,u as j,ut as M,v as Ne,vt as Pe,w as Fe,wt as Ie,xt as Le,y as N,z as Re}from"./iframe-PRs9K1Ge.js";import{A as ze,B as P,C as Be,D as Ve,E as He,F,G as Ue,H as We,I as Ge,J as Ke,K as qe,L as Je,M as Ye,N as Xe,O as Ze,P as I,R as Qe,S as $e,T as et,U as tt,V as L,W as nt,X as rt,Y as it,Z as at,_ as ot,a as st,d as ct,f as lt,g as ut,h as dt,j as ft,k as pt,l as mt,m as ht,n as gt,r as _t,s as vt,t as yt,u as bt,v as xt,w as St,x as Ct,y as wt,z as Tt}from"./dist-1SfDfOIA.js";import{n as Et,t as Dt}from"./table-demo-helper-Dj0p9yas.js";var Ot;function kt(){return(kt=e((()=>{O(),Ot=()=>p`<style>
	@keyframes rotating {
		100% {
			transform: rotate(360deg);
		}
	}

	:host {
		display: inline-block;
		vertical-align: middle;
		border-radius: 50%;
		width: 22px;
		height: 22px;
		border: 2px solid rgba(0, 0, 0, 0.1);
		border-top: 2px solid #5f5a92;
		animation: rotating 1.2s infinite cubic-bezier(0.785, 0.135, 0.15, 0.86);
		box-sizing: border-box;
		margin: 0 4px;
	}
</style>`,customElements.define(`cz-spinner`,D(Ot))})))()}var At,jt;function R(){return(R=e((()=>{g(),xe(),Ee(),O(),At=M`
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
`,jt=()=>p`
	<style>
		${At}
	</style>
	${u({className:`icon`,width:`18`,height:`18`})}
`,customElements.define(`cosmoz-clear-button`,D(jt))})))()}var z,Mt,Nt,Pt,Ft,B;function V(){return(V=e((()=>{L(),z=({valuePath:e},t)=>P(t,e),Mt=z,Nt=z,Pt=({valuePath:e},t)=>n=>{let r=P(n,e);return r!=null&&r.toString().toLowerCase().trim().includes(t.toLowerCase().trim())},Ft=(e,t)=>t===``||t==null?null:t,B=e=>class extends e{static get properties(){return{isOmnitableColumn:{type:Boolean,value:!0},title:{type:String},valuePath:{type:String,notify:!0},values:{type:Array,notify:!0},filter:{type:Object},noLocalFilter:{type:Boolean},disabled:{type:Boolean,value:!1,notify:!0},editable:{type:Boolean,notify:!0},loading:{type:Boolean,value:!1,notify:!0},externalValues:{type:Boolean,value:!1,notify:!0},name:{type:String},sortOn:{type:String},groupOn:{type:String},noSort:{type:Boolean,value:!1},disabledFiltering:{type:Boolean,value:!1},width:{type:String,value:`75px`},minWidth:{type:String,value:`40px`},flex:{type:String,value:`1`},cellClass:{type:String,value:`default-cell`},headerCellClass:{type:String,value:`default-header-cell`},priority:{type:Number,value:0},hidden:{type:Boolean,notify:!0},align:{type:String,value:`left`},headerAlign:{type:String,value:null},renderHeader:{type:Function},renderCell:{type:Function},renderEditCell:{type:Function},renderGroup:{type:Function},mini:{type:Number,value:null},renderMini:{type:Function}}}static get observers(){return[`notifyFilterChange(filter)`]}notifyFilterChange(e){this.__ownChange||this.dispatchEvent(new CustomEvent(`legacy-filter-changed`,{detail:{name:this.name,state:this.legacyFilterToState(e)},bubbles:!0}))}legacyFilterToState(e){return{filter:e}}getFilterFn(){}getString(e,t){return z(e,t)}toXlsxValue(e,t){return Mt(e,t)}cellTitleFn(e,t){return this.getString(e,t)}headerTitleFn(e){return e.title}serializeFilter(e,t){return Ft(e,t)}deserializeFilter(e,t){if(t==null)return null;if(typeof t==`string`)try{return window.decodeURIComponent(t)}catch{return null}return t}getComparableValue(e,t){return Nt(e,t)}computeSource(e,t){return t}_propertiesChanged(e,t,n){super._propertiesChanged(e,t,n),this.dispatchEvent(new CustomEvent(`cosmoz-column-prop-changed`,{bubbles:!0}))}}})))()}var It,Lt,Rt,zt,Bt,Vt,Ht;function Ut(){return(Ut=e((()=>{N(),R(),F(),E(),V(),It=e=>t=>e(n=>{if(n.inputValue===void 0&&t.target.value===``)return n;clearTimeout(n.t);let r=setTimeout(()=>e(e=>({...e,filter:e.inputValue})),1e3);return{...n,inputValue:t.target.value,t:r}}),Lt=e=>()=>e(e=>({...e,filter:e.inputValue})),Rt=e=>t=>{t.keyCode===13&&(t.preventDefault(),e(e=>({...e,filter:e.inputValue})))},zt=e=>t=>e(e=>({...e,headerFocused:t.detail.value})),Bt=e=>()=>e(e=>({...e,filter:null,inputValue:null})),Vt=e=>e!=null&&e!==``,Ht=class extends B(I){static get properties(){return{minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},inputValue:{type:Object,notify:!0}}}getFilterFn(e,t){if(t!=null&&t!==``)return Pt(e,t)}renderCell(e,{item:t}){return p`<span class="default-column">${z(e,t)}</span>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${z(e,t)}
		></cosmoz-input>`}renderHeader(e,{filter:t,inputValue:n,headerFocused:r},i){return p`<cosmoz-input
			variant="inline"
			label=${e.title}
			?disabled=${e.disabledFiltering}
			.value=${n??t}
			@value-changed=${It(i)}
			focused=${r}
			@focused-changed=${zt(i)}
			@keydown=${Rt(i)}
			@blur=${Lt(i)}
		>
			${f(!e.disabledFiltering,()=>p`<cosmoz-clear-button
						suffix
						slot="suffix"
						?visible=${Vt(t)}
						light
						@click=${Bt(i)}
					></cosmoz-clear-button>`)}
		</cosmoz-input>`}legacyFilterToState(e){return{filter:e,inputValue:e}}},customElements.define(`cosmoz-omnitable-column`,Ht)})))()}var Wt,Gt,Kt;function H(){return(H=e((()=>{N(),O(),E(),Wt=[`label`,`value`,`slot`,`always-float-label`,`disabled`,`variant`],Gt=ne`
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
`,Kt=e=>{let{label:t,value:n,slot:r}=e;e.toggleAttribute(`has-value`,!!n);let i=p`<div
		id="input"
		part="input"
		role="button"
		class="control"
		slot=${r}
	>
		${n||``}
	</div>`;return v(i,{label:t})},customElements.define(`cosmoz-omnitable-dropdown-input`,D(Kt,{observedAttributes:Wt,styleSheets:[Gt]}))})))()}var qt;function Jt(){return(Jt=e((()=>{nt(),E(),Ye(),H(),qt=({title:e,tooltip:t=``,filterText:n=``,onOpenedChanged:r,content:i,align:a=`left`,externalValues:o=null})=>{let s={filtered:!!n,...o!=null&&{[`external-values-${o}`]:!0}};return p`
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
			class=${ft({...s,dropdown:!0})}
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
	`}})))()}var Yt,Xt;function Zt(){return(Zt=e((()=>{Ae(),Qe(),ze(),Ve(),Yt=e=>e?typeof e.close==`function`||e.matches(`cosmoz-dropdown`)?e:Yt(e.parentElement):null,Xt=e=>class extends e{static get properties(){return{disabled:{type:Boolean,value:!1},filter:{type:Object,notify:!0},values:{type:Array,value(){return[]}},headerFocused:{type:Boolean,notify:!0},min:{type:Number,value:null},max:{type:Number,value:null},limits:{type:Function},autoupdate:{type:String,value:!0},locale:{type:String,value:null},align:{type:String,value:`left`},_filterInput:{type:Object,value(){return{min:null,max:null}}},_range:{type:Object,computed:`_computeRange(values.*)`},_limit:{type:Object,computed:`_computeLimit(_range, _filterInput.*, min, max)`,value(){return{}}},_tooltip:{type:String,computed:`_computeTooltip(title, _filterText)`},_fromClasses:{type:String,computed:`_computeInputClasses(_filterInput.min)`},_toClasses:{type:String,computed:`_computeInputClasses(_filterInput.max)`}}}static get observers(){return[`_filterInputChanged(_filterInput.*, autoupdate)`,`_filterChanged(filter.*)`,`_updateLimits(limits, headerFocused)`]}disconnectedCallback(){this._limitInputDebouncer&&this._limitInputDebouncer.cancel(),super.disconnectedCallback()}_computeInputClasses(e){return e!=null&&e!==``?`has-value`:``}toNumber(e,t,n){if(e==null||e===``)return;let r=typeof e==`number`?e:Number(e);if(Number.isNaN(r))return;if(n==null||t==null)return r;let i=this.toNumber(t);return i==null?r:n(r,i)}toValue(){return this.toNumber.apply(this,arguments)}getComparableValue(e,t){if(e==null)return;let n=e;return t!=null&&(n=this.get(t,e)),this.toValue(n)}renderValue(){}getInputString(e,t=this.valuePath){let n=this.toValue(this.get(t,e));return this._toInputString(n)}_computeRange(e){let t=e.base,n=Array.isArray(t)&&t.length&&t.map(e=>this.toValue(e)).filter(e=>e!=null);return!n||n.length<1?{min:null,max:null}:n.reduce((e,t)=>({min:this.toValue(t,e.min,Math.min),max:this.toValue(t,e.max,Math.max)}),{})}_computeLimit(e,t,n,r){if(!e)return;let i=t.base,a=this.toValue(n),o=this.toValue(r),s=a??this.toValue(e.min),c=o??this.toValue(e.max);return{fromMin:s,fromMax:this.toValue(c,this._fromInputString(i.max,`max`),Math.min),toMin:this.toValue(s,this._fromInputString(i.min,`min`),Math.max),toMax:c}}_computeFilterText(e){if(e.base==null)return;let t=e.base,n=this.toValue(t.min),r=this.toValue(t.max),i=[];return n!=null&&i.push(this.renderValue(n)),i.push(` - `),r!=null&&i.push(this.renderValue(r)),i.length>1?i.join(``):void 0}_computeTooltip(e,t){return t==null?e:`${e}: ${t}`}_fromInputString(e){return this.toValue(e)}_toInputString(e){return this.toValue(e)??null}_getDefaultFilter(){return{min:null,max:null}}_filterInputChanged(e,t){let n=e.path.split(`.`)[1];this.__inputChangePath=n||null,t&&(this._limitInputDebouncer=Ze.debounce(this._limitInputDebouncer,Tt.after(600),()=>{this._limitInput(),this._updateFilter()}),pt(this._limitInputDebouncer))}_clearFrom(){this.set(`_filterInput.min`,null),this._updateFilter()}_clearTo(){this.set(`_filterInput.max`,null),this._updateFilter()}_onBlur(){this._limitInput(),this._updateFilter()}_onKeyDown(e){let t=e.currentTarget,n=Array.from(t.parentElement.querySelectorAll(`cosmoz-input`)),r=n[n.findIndex(e=>e===t)+1],i=!r,a=n[0]===t;switch(e.keyCode){case 13:if(e.preventDefault(),!i)r.focus();else{let e=this._limitInput();this._updateFilter(),e||this._closeParent(t)}break;case 9:(i&&!e.shiftKey||a&&e.shiftKey)&&this._closeParent(t)}}_closeParent(e){let t=Yt(e);t&&(typeof t.close==`function`?t.close():(t.shadowRoot?.querySelector(`[popover]`)?.hidePopover(),e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,composed:!0}))))}_onDropdownOpenedChanged({currentTarget:e,type:t,detail:n}){(t===`focus`||n?.value===!0)&&setTimeout(()=>{e.querySelector(`cosmoz-input:focus`)||e.querySelector(`cosmoz-input`)?.focus()},100)}_limitInput(){let e=this._filterInput,t=this.__inputChangePath,n=t?this._fromInputString(this.get(t,e),t):null;if(this.__inputChangePath=null,n==null)return!1;let r=this._limit,i=t===`min`?`from`:`to`,a=this.get(i+`Min`,r),o=this.get(i+`Max`,r),s=this.toValue(n,a,Math.max),c=this.toValue(s,o,Math.min);return this.getComparableValue(n)!==this.getComparableValue(c)&&(this.set([`_filterInput`,t],this._toInputString(c,t)),this._limitInputDebouncer&&this._limitInputDebouncer.cancel(),!0)}_updateFilter(){let e=this._filterInput,t=this.filter,n=this._fromInputString(e.min,`min`),r=this._fromInputString(e.max,`max`);(this.getComparableValue(n)!==this.getComparableValue(t,`min`)||this.getComparableValue(r)!==this.getComparableValue(t,`max`))&&this.set(`filter`,{min:n,max:r})}_filterChanged(e){if(this._filterInput==null)return;let t=this._filterInput,n=e.base,r=this._fromInputString(t.min,`min`),i=this._fromInputString(t.max,`max`);(this.getComparableValue(r)!==this.getComparableValue(n,`min`)||this.getComparableValue(i)!==this.getComparableValue(n,`max`))&&(this.set(`_filterInput`,{min:this._toInputString(n.min),max:this._toInputString(n.max)}),this._limitInputDebouncer&&this._limitInputDebouncer.cancel())}hasFilter(){let e=this.filter;return e==null?!1:this.toValue(e.min)!=null||this.toValue(e.max)!=null}resetFilter(){this.filter=this._getDefaultFilter()}_updateLimits(e,t){e&&Promise.resolve(ve(e,{active:t})).then(e=>{let{min:t,max:n}=e??{};Object.assign(this,{...t==null?{}:{min:t},...n==null?{}:{max:n}})})}}})))()}var Qt;function $t(){return($t=e((()=>{F(),E(),Qt=e=>class extends e{static get template(){return Ge`<div id="output" style="position:relative;"></div>`}connectedCallback(){super.connectedCallback();let e=this;m(e.render(),e.$.output)}_propertiesChanged(e,t,n){super._propertiesChanged(e,t,n);let r=this;requestAnimationFrame(()=>m(r.render(),r.$.output))}}})))()}var en;function tn(){return(tn=e((()=>{N(),F(),k(),E(),Jt(),H(),Zt(),$t(),en=class extends Xt(Qt(I)){static get properties(){return{currency:{type:String},autodetect:{type:Boolean,value:!1},rates:{type:Object},autoupdate:{type:String,value:!1},_filterText:{type:String,computed:`_computeFilterText(filter.*, _formatters)`},headerFocused:{type:Boolean,value:!1}}}static get observers(){return[`_valuesChanged(autodetect, currency, values)`]}render(){let e=e=>{this.headerFocused=e.type===`focus`,this._onDropdownOpenedChanged(e)};return p`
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
					${qt({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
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
		`}_valuesChanged(e,t,n){if(!Array.isArray(n)||n.length<1||!e&&t)return;let r=n.reduce((e,t)=>{if(t.currency){let n=t.currency;e[n]=(e[n]||0)+1}return e},{}),i=Object.keys(r)[0];Object.keys(r).reduce((e,t)=>{let n=Math.max(e,r[t]);return n===r[t]&&(i=t),n},0),this.set(`currency`,i)}toAmount(e,t,n){if(e==null||e===``)return;if(typeof e!=`object`||e.currency==null||e.currency===``)return null;let r=this.toNumber(e.amount);if(r==null||Number.isNaN(r))return null;let i={currency:e.currency,amount:r};if(n==null||t==null)return i;let a=this.toAmount(t);if(a==null)return i;let o=this.rates||{},s=i.amount*(o[i.currency]||1),c=a.amount*(o[a.currency]||1);return this.toNumber(s,c,n)===s?i:a}toValue(){return this.toAmount.apply(this,arguments)}getComparableValue(e,t){let n=super.getComparableValue(e,t);if(n==null)return;let r=this.toNumber(n.amount),i=this.rates;return i==null?r:r*(i[n.currency]||1)}getString(e,t=this.valuePath){let n=this.toValue(this.get(t,e));return n===void 0?``:n===null?`Invalid value`:this.renderValue(n)}getCurrency(e,t){let n=this.get(t,e);return n&&n.currency}getFormatter(e,t){let n=e+(t||``)||``,r=this._formatters=this._formatters||{};return r[n]||(r[n]=new Intl.NumberFormat(t||void 0,{style:`currency`,currency:e})),r[n]}renderValue(e){let t=this.toAmount(e);return t==null?``:this.getFormatter(t.currency,this.locale).format(e.amount)}_amountValueChanged(e){let t=e.target.value,n=e.model.item,r=this.get(this.valuePath,n),i={amount:Number(t),currency:r.currency};this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,this.renderValue.bind(this))}_toInputString(e){let t=this.toValue(e);return t==null?null:this.toNumber(t.amount)}_toInputStringAmount(e){let t=this.rates;if(t==null)return this._toInputString(e);let n=this.toValue(e);return n==null?null:(this.toNumber(n.amount)*(t[n.currency]||1)/(t[this.currency]||1)).toFixed(2)}_fromInputString(e,t){let n=this.toNumber(e);if(n!=null)return this.toValue({amount:n,currency:t&&this.get([`filter`,t,`currency`])||this.currency})}},customElements.define(`cosmoz-omnitable-amount-range-input`,en)})))()}var U,nn,rn,an,W,on,sn,cn;function ln(){return(ln=e((()=>{St(),L(),U=(e,t,n)=>{if(e==null||e===``)return;let r=typeof e==`number`?e:Number(e);if(Number.isNaN(r))return;if(n==null||t==null)return r;let i=U(t);return i==null?r:n(r,i)},nn=e=>{let t=U(e);return t==null?null:t.toString()},rn=({valuePath:e},t)=>{let n=U(e?P(t,e):t);return nn(n)},an=e=>nn(e)??``,W=({valuePath:e,maximumFractionDigits:t},n)=>{if(n==null)return;let r=e?P(n,e):n,i=U(r);if(i!=null)return t===null?i:U(i.toFixed(t))},on=He((e,t,n)=>{let r={localeMatcher:`best fit`};return t!==null&&(r.minimumFractionDigits=t),n!==null&&(r.maximumFractionDigits=n),new Intl.NumberFormat(e||void 0,r)}),sn=({valuePath:e,locale:t,minimumFractionDigits:n,maximumFractionDigits:r},i)=>{let a=e?P(i,e):i;if(a==null)return``;let o=U(a);if(o!=null)return on(t,n,r).format(o)},cn=(e,t)=>n=>{let r=W(e,n);if(r==null)return!1;let i=W({...e,valuePath:`min`},t),a=W({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))}})))()}var G,un,dn,fn,pn,mn,hn,gn,_n,vn,yn;function bn(){return(bn=e((()=>{L(),ln(),G=(e={},t,n,r)=>{if(t==null||t===``)return;if(typeof t!=`object`||t.currency==null||t.currency===``)return null;let i=U(t.amount);if(i==null||Number.isNaN(i))return null;let a={currency:t.currency,amount:i};if(r==null||n==null)return a;let o=G(e,n);if(o==null)return a;let s=a.amount*(e[a.currency]||1),c=o.amount*(e[o.currency]||1);return U(s,c,r)===s?a:o},un=({valuePath:e,rates:t},n)=>{if(n==null)return;let r=n;e!=null&&(r=P(n,e));let i=G(t,r);if(i==null)return;let a=U(i.amount);return t==null||a==null?a:a*(t?.[i.currency]||1)},dn=(e,t)=>n=>{let r=un(e,n);if(r===void 0)return!1;let i=un({...e,valuePath:`min`},t),a=un({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))},fn={},pn=(e,t)=>{let n=e+(t||``)||``;return fn[n]||(fn[n]=new Intl.NumberFormat(t||void 0,{style:`currency`,currency:e})),fn[n]},mn=(e,t,n)=>{let r=G(e,t);return r==null?``:pn(r.currency,n).format(r.amount)},hn=({valuePath:e,rates:t,locale:n},r)=>{let i=G(t,e?P(r,e):void 0);return i===void 0?``:i===null?`Invalid value`:mn(t,i,n)},gn=e=>e?e.amount+e.currency:``,_n=e=>{if(e==null||e===``)return;let t=e.match(/^(-?[\d]+)([\D]+?)$/iu);if(!(!Array.isArray(t)||t.length<0))return{amount:Number(t[1]),currency:t[2]}},vn=({valuePath:e},t)=>e?P(t,e)?.currency:null,yn=({valuePath:e},t)=>e?P(t,e)?.amount:void 0})))()}var xn,Sn,Cn,wn,Tn,En,Dn;function On(){return(On=e((()=>{St(),O(),xn=Symbol(`column`),Sn=e=>{let t=!0,n=e.map(e=>e.name);return e.forEach(e=>{e.name??(t=!1,console.error(`The name attribute needs to be set on all columns! Missing on column`,e))}),e.forEach(e=>{n.indexOf(e.name)!==n.lastIndexOf(e.name)&&(t=!1,console.error(`The name attribute needs to be unique among all columns! Not unique on column`,e))}),t},Cn=(e,t)=>{let n=e.valuePath??e.name;return{name:e.name,title:e.title,valuePath:n,groupOn:e.groupOn??n,sortOn:e.sortOn??n,noSort:e.noSort,disabledFiltering:t||e.disabledFiltering,minWidth:e.minWidth,width:e.width,flex:e.flex,priority:e.priority,getString:e.getString,getComparableValue:e.getComparableValue,serializeFilter:e.serializeFilter,deserializeFilter:e.deserializeFilter,toXlsxValue:e.toXlsxValue,renderHeader:e.renderHeader,renderCell:e.renderCell,renderEditCell:e.renderEditCell,renderGroup:e.renderGroup,cellTitleFn:e.cellTitleFn,headerTitleFn:e.headerTitleFn,getFilterFn:e.getFilterFn,headerCellClass:e.headerCellClass,cellClass:e.cellClass,editable:e.editable,values:e.values,source:et(e.computeSource),noLocalFilter:e.noLocalFilter,mini:e.mini,renderMini:e.renderMini,align:e.align,headerAlign:e.headerAlign,loading:e.loading,externalValues:e.externalValues,computeSource:e.computeSource,trueLabel:e.trueLabel,falseLabel:e.falseLabel,valueProperty:e.valueProperty,textProperty:e.textProperty,emptyLabel:e.emptyLabel,emptyValue:e.emptyValue,min:e.min,max:e.max,locale:e.locale,autoupdate:e.autoupdate,maximumFractionDigits:e.maximumFractionDigits,minimumFractionDigits:e.minimumFractionDigits,currency:e.currency,rates:e.rates,autodetect:e.autodetect,ownerTree:e.ownerTree,keyProperty:e.keyProperty,...e.getConfig?.(e),[xn]:e}},wn=e=>e.isOmnitableColumn&&!e.hidden,Tn=e=>{let t=e.filter(wn);return Sn(t)?t:[]},En=(e,t,n)=>(Array.isArray(t)?e.filter(e=>t.includes(e.name)):e.filter(e=>!e.disabled)).map(e=>Cn(e,n)),Dn=(e,{enabledColumns:t,disabledFiltering:n})=>{let[r,i]=_([]);return b(()=>{let r,a=[],o=e.shadowRoot.querySelector(`#columnsSlot`),s=e=>()=>{let r=o.assignedNodes({flatten:!0});if(e)a=r;else{let e=r.filter(e=>!a.includes(e)),t=a.filter(e=>!r.includes(e)),n=[...e,...t].some(e=>e.isOmnitableColumn);if(a=r,!n)return}i(En(Tn(r),t,n))},c=e=>{cancelAnimationFrame(r),r=requestAnimationFrame(s(e?.type===`cosmoz-column-prop-changed`))};return c(),o.addEventListener(`slotchange`,c),e.addEventListener(`cosmoz-column-prop-changed`,c),()=>{o.removeEventListener(`slotchange`,c),e.removeEventListener(`cosmoz-column-prop-changed`,c),cancelAnimationFrame(r)}},[t,n]),r}})))()}var kn,An,jn,Mn,Nn,Pn;function K(){return(K=e((()=>{L(),On(),kn=(e,t)=>Array.isArray(e)?e.map(e=>P(e,t)).filter((e,t,n)=>e!=null&&n.indexOf(e)===t):void 0,An=({externalValues:e,values:t,valuePath:n},r)=>{if(e)return e;if(typeof t==`function`)return t;if(n!==void 0)return kn(r,n)},jn=e=>typeof e==`object`&&!!e,Mn=e=>Object.assign(Object.create(Object.getPrototypeOf(e)),e),Nn=(e,t)=>{let n=Mn(e),r=e,i=n;for(let e of t){let t=Reflect.get(r,e);if(!jn(t))break;let n=Array.isArray(t)?t.slice():Mn(t);Reflect.set(i,e,n),r=t,i=n}return n},Pn=(e,t,n,r)=>{let{valuePath:i}=t,a=i===void 0?void 0:P(n,i);if(r===a)return n;let o=n;if(i!==void 0){let e=tt(i);if(!(e.length<2?n:P(n,e.slice(0,-1))))return n;o=Nn(n,e.slice(0,-1)),We(o,i,r)}let s={item:n,newItem:o,valuePath:i,value:r,oldValue:a,column:t[xn]};return e.dispatchEvent(new CustomEvent(`column-item-changed`,{bubbles:!0,composed:!0,detail:s})),o}})))()}var Fn;function In(){return(In=e((()=>{N(),R(),F(),E(),L(),V(),tn(),bn(),K(),Fn=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},autoupdate:{type:Boolean,value:!1,notify:!0},currency:{type:String,notify:!0},autodetect:{type:Boolean,value:!1,notify:!0},rates:{type:Object,notify:!0},width:{type:String,value:`70px`},cellClass:{type:String,value:`amount-cell`},headerCellClass:{type:String,value:`amount-header-cell`},align:{type:String,value:`right`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=un({...e,valuePath:`min`},t),r=un({...e,valuePath:`max`},t);if(n!=null||r!=null)return dn(e,t)}getString(e,t){return hn(e,t)}toXlsxValue(e,t){return hn(e,t)}getComparableValue(e,t){return un(e,t)}serializeFilter({rates:e},t){if(t==null)return;let n=G(e,t.min),r=G(e,t.max);if(n!=null||r!=null)return gn(n)+`~`+gn(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:_n(n[1]),max:_n(n[2])}:null}renderCell(e,{item:t}){return p`<span>${e.getString(e,t)}</span>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="number"
			@change=${r=>n({amount:r.target.value,currency:P(t,e.valuePath)?.currency})}
			.value=${yn(e,t)}
		>
			<div slot="suffix">${vn(e,t)}</div>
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
		></cosmoz-omnitable-amount-range-input>`}computeSource(e,t){return An(e,t)}},customElements.define(`cosmoz-omnitable-column-amount`,Fn)})))()}var Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn;function Yn(){return(Yn=e((()=>{Te(),Ae(),be(),L(),K(),Ln=(e,t)=>{if(!Array.isArray(e))return;let n=[];return e.reduce((e,t)=>Array.isArray(t)?(t.forEach(t=>{e.push(t)}),e):(e.push(t),e),[]).filter((e,r,i)=>{if(i.indexOf(e)!==r)return!1;if(t){let r=P(e,t);if(n.indexOf(r)!==-1)return!1;n.push(r)}return!0})},Rn=(e,t,n)=>{if(e==null)return[];if(Array.isArray(e)){let r=Ln(e,t);if(!r?.length)return[];let i=n??`label`,a=e=>String(typeof e==`object`&&e?P(e,i??``)??``:e??``);return r.sort((e,t)=>a(e).localeCompare(a(t)))}if(typeof e==`object`){let r=t??`id`,i=n??`label`;return Object.entries(e).map(([e,t])=>({[r]:e,[i]:t})).sort((e,t)=>String(e[i]??``).localeCompare(String(t[i]??``)))}return[]},zn=(e,t,n)=>oe(t&&P(e,t)).map(j(n)),Bn=({valuePath:e,textProperty:t},n)=>zn(n,e,t).filter(e=>e!=null).join(`, `),Vn=Bn,Hn=({valueProperty:e,valuePath:t,emptyValue:n,emptyProperty:r},i)=>a=>{let o=j(e),s=oe(P(a,t));return i.some(t=>s.length===0&&j(r||e)(t)===n||s.some(e=>o(e)===o(t)))},Un=e=>t=>e(e=>({...e,filter:t})),Wn=e=>t=>e(e=>({...e,headerFocused:t})),Gn=e=>t=>e(e=>({...e,query:t})),Kn=({emptyValue:e,emptyLabel:t,emptyProperty:n,textProperty:r,valueProperty:i},a)=>{let o=Rn(a,i,r);return!t||e===void 0||!r||!(n||i)||!o?o:[{[r]:t,[n||i]:e},...o]},qn=(e,t)=>Kn(e,kn(t,e.valuePath)),Jn=e=>class extends e{static get properties(){return{textProperty:{type:String},valueProperty:{type:String},emptyLabel:{type:String},emptyValue:{type:Object},emptyProperty:{type:String}}}getConfig(e){return{emptyProperty:e.emptyProperty}}getString(e,t){return Bn(e,t)}toXlsxValue(e,t){return Vn(e,t)}getComparableValue({valuePath:e,valueProperty:t},n){let r=P(n,e);return t==null?r:oe(r).map(j(t)).sort().join(` `)}getFilterFn(e,t){if(t&&Array.isArray(t)&&t.length!==0)return Hn(e,t)}serializeFilter(e,t){return Array.isArray(t)&&t.length===0?null:JSON.stringify(t)}deserializeFilter(e,t){if(t==null)return null;try{return JSON.parse(decodeURIComponent(t))}catch(e){let n=e;return console.error(`Failed to deserialize filter value:`,{error:n?.name,message:n?.message,filterLength:typeof t==`string`?t.length:null}),null}}computeSource(e,t){return e.externalValues||typeof e.values==`function`?async(...t)=>Kn(e,await Promise.resolve(ve(e.values,...t))):qn(e,t)}}})))()}var Xn,Zn,Qn;function $n(){return($n=e((()=>{_e(),Be(),F(),E(),Te(),be(),Yn(),V(),O(),L(),On(),Xn=({valuePath:e,textProperty:t,valueProperty:n},r)=>{let i=t?me(t):j(n),a=oe(e&&P(r,e)).map(i);return a.length>1?a.filter(Boolean).join(`,`):a[0]},Zn=({valueProperty:e,valuePath:t,emptyValue:n,emptyProperty:r},i)=>{let a=j(e),o=j(r||e),s=new Set(i.filter(e=>e.excluded).map(e=>a(e.item))),c=new Set(i.filter(e=>!e.excluded).map(e=>a(e.item))),l=i.some(e=>e.excluded&&o(e.item)===n),u=i.some(e=>!e.excluded&&o(e.item)===n);return e=>{let n=oe(P(e,t)).map(a);return n.length===0?!l&&(u||c.size===0):!n.some(e=>s.has(e))&&(c.size===0||n.some(e=>c.has(e)))}},Qn=class extends Jn(B(I)){static get properties(){return{headerCellClass:{type:String,value:`autocomplete-header-cell`},minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},showSingle:{type:Boolean},preserveOrder:{type:Boolean},limit:{type:Number},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,showSingle:e.showSingle,preserveOrder:e.preserveOrder,limit:e.limit,textual:e.textual}}renderCell(e,{item:t}){return p`<span class="default-column"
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
			.itemRenderer=${e[xn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.limit=${e.limit}
			@opened-changed=${e=>Wn(r)(e.detail.value)}
			@value-changed=${ye(Un(r))}
			@text-changed=${ye(Gn(r))}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-excluding
		>`}getComparableValue(e,t){return Xn(e,t)}getFilterFn(e,t){if(t&&Array.isArray(t)&&t.length!==0)return Zn(e,t)}},customElements.define(`cosmoz-omnitable-column-autocomplete-excluding`,Qn)})))()}var er,tr;function nr(){return(nr=e((()=>{_e(),Be(),F(),E(),Te(),be(),Yn(),V(),L(),On(),er=({valuePath:e,textProperty:t,valueProperty:n},r)=>{let i=t?me(t):j(n),a=oe(e&&P(r,e)).map(i);return a.length>1?a.filter(Boolean).join(`,`):a[0]},tr=class extends Jn(B(I)){static get properties(){return{headerCellClass:{type:String,value:`autocomplete-header-cell`},minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},showSingle:{type:Boolean},preserveOrder:{type:Boolean},limit:{type:Number},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,showSingle:e.showSingle,preserveOrder:e.preserveOrder,limit:e.limit,textual:e.textual}}renderCell(e,{item:t}){return p`<span class="default-column"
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
			.itemRenderer=${e[xn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.limit=${e.limit}
			.onChange=${Un(r)}
			@opened-changed=${e=>Wn(r)(e.detail.value)}
			.onText=${Gn(r)}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}getComparableValue(e,t){return er(e,t)}},customElements.define(`cosmoz-omnitable-column-autocomplete`,tr)})))()}var rr,ir,ar,or,sr,cr,lr,ur,dr,fr,pr,mr,hr,gr;function _r(){return(_r=e((()=>{F(),V(),_e(),St(),L(),E(),rr=(e,t)=>t.find(({value:t})=>e===t),ir=(e,t,n)=>{let r=rr(t,n);return r?r.text:e},ar=(e,t,n,r)=>ir(e,P(t,n),r),or=({valuePath:e},t,n)=>rr(P(t,e),n),sr=e=>t=>{e(e=>({...e,filter:t?.[0]?.value??null}))},cr=e=>t=>{e(e=>({...e,headerFocused:t}))},lr=e=>t=>{e(e=>({...e,query:t}))},ur=e=>t=>e(t?.[0]?.value),dr=({valuePath:e,trueLabel:t,falseLabel:n},r)=>P(r,e)?t:n,fr=({valuePath:e},t)=>n=>P(n,e)===t,pr=et((e,t)=>[{text:e,value:!0},{text:t,value:!1}]),mr=({valuePath:e,trueLabel:t,falseLabel:n},r)=>e?P(r,e)?t:n:``,hr=(e,t)=>{try{return JSON.parse(t)}catch{return null}},gr=class extends B(I){static get properties(){return{trueLabel:{type:String,value:`True`},falseLabel:{type:String,value:`False`},flex:{type:String,value:`0`},cellClass:{type:String,value:`boolean-cell`}}}getString(e,t){return dr(e,t)}renderCell(e,{item:t}){return dr(e,t)}renderEditCell(e,{item:t},n){let{trueLabel:r,falseLabel:i}=e;return p`<cosmoz-autocomplete
			compact
			mode="select"
			.title=${ar(e.title,t,e.valuePath,pr(r,i))}
			.source=${pr(r,i)}
			.textProperty=${`text`}
			.value=${or(e,t,pr(r,i))}
			.onChange=${ur(n)}
			.limit=${1}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete
		>`}renderHeader(e,{filter:t,query:n},r,i){return p`<cosmoz-autocomplete-ui
			?disabled=${e.disabledFiltering}
			variant="inline"
			.label=${e.title}
			.title=${ar(e.title,t,e.valuePath,i)}
			.source=${i}
			.textProperty=${`text`}
			.value=${rr(t,i)}
			.text=${n}
			.onChange=${sr(r)}
			@opened-changed=${e=>cr(r)(e.detail.value)}
			.onText=${lr(r)}
			.limit=${1}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}computeSource({trueLabel:e,falseLabel:t}){return pr(e,t)}getFilterFn(e,t){if(t!=null)return fr(e,t)}toXlsxValue(e,t){return mr(e,t)}deserializeFilter(e,t){return hr(e,t)}},customElements.define(`cosmoz-omnitable-column-boolean`,gr)})))()}var vr;function yr(){return(yr=e((()=>{he(),Zt(),vr=e=>class extends Xt(e){static get properties(){return{max:{type:Date,value:null},min:{type:Date,value:null},_filterText:{type:String,computed:`_computeFilterText(filter.*, formatter)`},formatter:{type:Object,computed:`_computeFormatter(locale)`}}}toDate(e,t,n){if(e==null||e===``)return;let r=e;if(r instanceof Date||(typeof e==`string`&&(r=this.getAbsoluteISOString(r)),r=new Date(r)),Number.isNaN(r.getTime()))return null;if(n==null||t==null)return r;let i=this.toDate(t);if(i==null)return r;let a=this.getComparableValue(r);return n(a,this.getComparableValue(i))===a?r:i}toValue(){return this.toDate.apply(this,arguments)}getComparableValue(e,t){let n=super.getComparableValue(e,t);if(n!=null)return this.toNumber(n.getTime())}getString(e,t=this.valuePath,n=this.formatter){let r=this.toValue(this.get(t,e));return r===void 0?``:r===null?`Invalid Date`:this.renderValue(r,n)}getAbsoluteISOString(e){return e.length===19?e+this._getTimezoneString(e):e}_getTimezoneString(e){let t=-new Date(e).getTimezoneOffset()/60;return(t<0?`-`:`+`)+[`0`,Math.abs(t)].join(``).substr(-2)+`:00`}renderValue(e,t=this.formatter){if(t==null)return;let n=this.toValue(e);if(n!=null)return t.format(n)}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0)}_toInputString(e){let t=this.toValue(e);return t==null?null:this._toLocalISOString(t).slice(0,10)}_dateValueChanged(e){let t=e.currentTarget.value,n=e.model.item,r=this.get(this.valuePath,n),i=this._fromInputString(t);this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,this.renderValue.bind(this))}_toLocalISOString(e){return Oe(e)}}})))()}var br;function xr(){return(xr=e((()=>{N(),F(),k(),E(),yr(),Jt(),H(),$t(),br=class extends vr(Qt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return p`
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
					${qt({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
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
		`}_fromInputString(e,t){let n=this.toDate(e);if(n!=null)return t===`min`&&n.setHours(0,0,0,0),t===`max`&&n.setHours(23,59,59),n}_filterInputChanged(e,t){let n=e.path.split(`.`)[1]&&e.value;n&&n.match(/^0+/u)?this._limitInputDebouncer.cancel():super._filterInputChanged(e,t)}},customElements.define(`cosmoz-omnitable-date-range-input`,br)})))()}var Sr,Cr,wr,q,J,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr;function Fr(){return(Fr=e((()=>{he(),L(),ln(),Sr=e=>{let t=-new Date(e).getTimezoneOffset()/60;return(t<0?`-`:`+`)+[`0`,Math.abs(t)].join(``).substr(-2)+`:00`},Cr=e=>e.length===19?e+Sr(e):e,wr=e=>{if(e==null||e===``)return;let t=e;return!(t instanceof Date)&&(typeof e==`string`&&(t=Cr(t)),t=fe(t),!t)||Number.isNaN(t.getTime())?null:t},q=({valuePath:e},t)=>{if(t==null)return;let n=t;e!=null&&(n=P(t,e));let r=wr(n);if(r!=null)return U(r.getTime())},J=(e,t,n)=>{let r=wr(e);if(r==null)return null;if(n==null||t==null)return r;let i=J(t);if(i==null)return r;let a=q({},r),o=q({},i);return a==null||o==null||n(a,o)===a?r:i},Tr=(e,t)=>{if(t==null)return;let n=J(e);if(n!=null)return t.format(n)},Er={},Dr=e=>{let t=e||``;return Er[t]||(Er[t]=new Intl.DateTimeFormat(e||void 0)),Er[t]},Or=({valuePath:e,locale:t},n)=>{let r=P(n,e||``);return r===void 0?``:(r=J(r),r===null?`Invalid Date`:Tr(r,Dr(t)))},kr=e=>{let t=J(e);if(t==null)return null;let n=Oe(t);return n==null?null:n.slice(0,10)},Ar=({valuePath:e},t)=>kr(P(t,e||``)),jr=(e,t)=>{let n=J(e);if(n!=null)return t===`min`&&n.setHours(0,0,0,0),t===`max`&&n.setHours(23,59,59),n},Mr=e=>kr(e)??``,Nr=({valuePath:e},t)=>{if(!e)return``;let n=J(P(t,e));if(!n)return``;let r=J(Oe(n));return r?(r.setHours(0,0,0,0),r):``},Pr=(e,t)=>n=>{let r=q(e,n);if(r==null)return!1;let i=q({...e,valuePath:`min`},t),a=q({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))}})))()}var Ir;function Lr(){return(Lr=e((()=>{N(),F(),E(),V(),xr(),K(),Fr(),R(),Ir=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`date-header-cell`},width:{type:String,value:`100px`},minWidth:{type:String,value:`82px`},flex:{type:String,value:`0`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=q({...e,valuePath:`min`},t),r=q({...e,valuePath:`max`},t);if(n!=null||r!=null)return Pr(e,t)}getString(e,t){return Or(e,t)}toXlsxValue(e,t){return Nr(e,t)}getComparableValue(e,t){return q(e,t)}serializeFilter(e,t){if(t==null)return;let n=J(t.min),r=J(t.max);if(n!=null||r!=null)return Mr(n)+`~`+Mr(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:J(n[1]),max:J(n[2])}:null}renderCell(e,{item:t}){return p`<div class="omnitable-cell-date">
			${Or(e,t)}
		</div>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="date"
			@change=${e=>n(jr(e.target.value))}
			.value=${Ar(e,t)}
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
		></cosmoz-omnitable-date-range-input>`}computeSource(e,t){return An(e,t)}},customElements.define(`cosmoz-omnitable-column-date`,Ir)})))()}var Rr;function zr(){return(zr=e((()=>{F(),k(),E(),yr(),Jt(),H(),$t(),Rr=class extends vr(Qt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return p`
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
					${qt({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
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
		`}_toInputString(e){let t=this.toValue(e);if(t!=null)return this._toLocalISOString(t).slice(0,19)}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0,{year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`})}},customElements.define(`cosmoz-omnitable-datetime-range-input`,Rr)})))()}var Br,Vr,Hr,Ur,Wr,Gr;function Kr(){return(Kr=e((()=>{L(),Fr(),Br={},Vr=e=>{let t=e||``;return Br[t]||(Br[t]=new Intl.DateTimeFormat(e||void 0,{year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`})),Br[t]},Hr=({valuePath:e,locale:t},n)=>{let r=J(P(n,e||``));return r===void 0?``:r===null?`Invalid Date`:Tr(r,Vr(t))},Ur=({valuePath:e},t)=>e?P(t,e):``,Wr=e=>{let t=J(e);return t==null?``:t.toISOString().slice(0,19).replace(/:/gu,`.`)},Gr=e=>{if(e!=null&&e!==``&&typeof e==`string`)return J(e.replace(/\./gu,`:`)+`Z`)}})))()}var qr;function Jr(){return(Jr=e((()=>{$e(),R(),F(),E(),V(),zr(),K(),Fr(),Kr(),qr=class extends B(I){static get is(){return`cosmoz-omnitable-column-datetime`}static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`datetime-header-cell`},width:{type:String,value:`210px`},minWidth:{type:String,value:`128px`},flex:{type:String,value:`0`},filterStep:{type:Number,value:1}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=q({...e,valuePath:`min`},t),r=q({...e,valuePath:`max`},t);if(n!=null||r!=null)return Pr(e,t)}getString(e,t){return Hr(e,t)}toXlsxValue(e,t){return Ur(e,t)}getComparableValue(e,t){return q(e,t)}serializeFilter(e,t){if(t==null)return;let n=J(t.min),r=J(t.max);if(n!=null||r!=null)return Wr(n)+`~`+Wr(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:Gr(n[1]),max:Gr(n[2])}:null}renderCell(e,{item:t}){return Hr(e,t)}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(jr(e.target.value))}
			.value=${Hr(e,t)}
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
		></cosmoz-omnitable-datetime-range-input>`}computeSource(e,t){return An(e,t)}},customElements.define(qr.is,qr)})))()}var Yr;function Xr(){return(Xr=e((()=>{_e(),Be(),F(),E(),Yn(),V(),Yr=class extends Jn(B(I)){renderCell({valuePath:e,textProperty:t},{item:n}){let r=zn(n,e,t).map(e=>p`<li>${e}</li>`);return p`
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
			.onChange=${Un(r)}
			@opened-changed=${e=>Wn(r)(e.detail.value)}
			.onText=${Gn(r)}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		> `}},customElements.define(`cosmoz-omnitable-column-list-horizontal`,Yr)})))()}var Zr,Qr;function $r(){return($r=e((()=>{xe(),je(),Ee(),O(),k(),Zr=M`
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
`,Qr=({items:e})=>{let[t,n]=_(!1),r=Array.isArray(e)?e:[],i=S(()=>Math.max(0,r.length-1),[r]);if(r.length===0)return null;let a=r.length>2,o=r[0],s=a&&!t?[]:r.slice(1),c=e=>{e.stopPropagation(),e.preventDefault(),n(e=>!e)};return p`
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
	`},customElements.define(`cosmoz-omnitable-column-list-data`,D(Qr,{styleSheets:[ue(Zr)]}))})))()}var ei;function ti(){return(ti=e((()=>{$r(),F(),E(),_e(),Yn(),V(),On(),ei=class extends Jn(B(I)){static get properties(){return{keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,textual:e.textual}}renderCell({valuePath:e,textProperty:t},{item:n}){return p`<cosmoz-omnitable-column-list-data
			.items=${zn(n,e,t)}
		></cosmoz-omnitable-column-list-data>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			.value=${Bn(e,t)}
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
			.itemRenderer=${e[xn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.onChange=${Un(r)}
			@opened-changed=${e=>Wn(r)(e.detail.value)}
			.onText=${Gn(r)}
			>${f(e.loading,()=>p`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}},customElements.define(`cosmoz-omnitable-column-list`,ei)})))()}var ni;function ri(){return(ri=e((()=>{N(),F(),k(),E(),Jt(),H(),Zt(),$t(),ni=class extends Xt(Qt(I)){static get properties(){return{maximumFractionDigits:{type:Number,value:null},minimumFractionDigits:{type:Number,value:null},formatter:{type:Object,computed:`_computeFormatter(locale, minimumFractionDigits, maximumFractionDigits)`},autoupdate:{type:String,value:!1},_filterText:{type:String,computed:`_computeFilterText(filter.*, formatter)`},headerFocused:{type:Boolean,value:!1}}}render(){let e=e=>{this.headerFocused=e.type===`focus`,this._onDropdownOpenedChanged(e)};return p`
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
					${qt({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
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
		`}_computeFormatter(e,t,n){let r={localeMatcher:`best fit`};return t!==null&&(r.minimumFractionDigits=t),n!==null&&(r.maximumFractionDigits=n),new Intl.NumberFormat(e||void 0,r)}getComparableValue(e,t){if(e==null)return;let n=e;if(t!=null&&(n=this.get(t,e)),n=this.toValue(n),n==null)return;let r=this.maximumFractionDigits;return r===null?n:this.toValue(n.toFixed(r))}renderValue(e,t=this.formatter){let n=this.toNumber(e);if(n!=null)return t.format(n)}},customElements.define(`cosmoz-omnitable-number-range-input`,ni)})))()}var ii;function ai(){return(ai=e((()=>{N(),R(),F(),E(),V(),L(),ri(),K(),ln(),ii=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},autoupdate:{type:Boolean,value:!1,notify:!0},cellClass:{type:String,value:`number-cell`},width:{type:String,value:`30px`},minWidth:{type:String,value:`30px`},headerCellClass:{type:String,value:`number-header-cell`},maximumFractionDigits:{type:Number,value:null},minimumFractionDigits:{type:Number,value:null},align:{type:String,value:`right`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=W({...e,valuePath:`min`},t),r=W({...e,valuePath:`max`},t);if(n!=null||r!=null)return cn(e,t)}getString(e,t){return sn(e,t)}toXlsxValue({valuePath:e},t){return P(t,e)}getComparableValue(e,t){return W(e,t)}serializeFilter(e,t){if(t==null)return;let n=U(t.min),r=U(t.max);if(n!=null||r!=null)return an(n)+`~`+an(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:U(n[1]),max:U(n[2])}:null}renderCell(e,{item:t}){return p`<div class="omnitable-cell-number">
			${sn(e,t)}
		</div>`}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="number"
			@change=${e=>n(e.target.value)}
			.value=${rn(e,t)}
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
		></cosmoz-omnitable-number-range-input>`}computeSource(e,t){return An(e,t)}},customElements.define(`cosmoz-omnitable-column-number`,ii)})))()}var oi;function si(){return(si=e((()=>{N(),F(),k(),E(),yr(),Jt(),H(),$t(),oi=class extends vr(Qt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return p`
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
					${qt({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:p`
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
		`}get _fixedDate(){return`1970-01-01`}toDate(e,t,n){let r=typeof e==`string`&&e.length>3&&e.length<=9?this.getAbsoluteISOString(this._fixedDate+`T`+e):e;return super.toDate(r,t,n)}_toInputString(e){let t=this.toValue(e);return t==null?null:this._toLocalISOString(t).slice(11,19)}getComparableValue(e,t){if(e==null)return;let n=this._toInputString(t==null?e:this.get(t,e));if(n!=null&&(n=this.toValue(this.getAbsoluteISOString(this._fixedDate+`T`+n)),n!=null))return this.toNumber(n.getTime())}_timeValueChanged(e){let t=e.target.value,n=e.model.item,r=this.toDate(n.date),i=this.toDate(r==null?t:r.toISOString().slice(0,10)+`T`+t);i??(this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,(e=>e).bind(this)))}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0,{hour:`numeric`,minute:`numeric`,second:`numeric`})}},customElements.define(`cosmoz-omnitable-time-range-input`,oi)})))()}var Y,ci,li,ui,di,fi,pi,mi,hi,gi;function _i(){return(_i=e((()=>{he(),L(),Fr(),ln(),Y=(e,t,n)=>{let r=typeof e==`string`&&e.length>3&&e.length<=9?Cr(`1970-01-01T`+e):e;return J(r,t,n)},ci={},li=e=>{let t=e||``;return ci[t]||(ci[t]=new Intl.DateTimeFormat(e||void 0,{hour:`numeric`,minute:`numeric`,second:`numeric`})),ci[t]},ui=({valuePath:e,locale:t},n)=>{let r=Y(P(n,e||``));return r===void 0?``:r===null?`Invalid Date`:Tr(r,li(t))},di=(e,t)=>e.valuePath?ui(e,t):``,fi=e=>{let t=Y(e);if(t==null)return null;let n=Oe(t);return n&&n.slice(11,19)},pi=({valuePath:e},t)=>{if(t==null)return;let n=fi(e==null?t:P(t,e));if(n==null)return;let r=Y(Cr(`1970-01-01T`+n));return r==null?r:U(r.getTime())},mi=(e,t)=>n=>{let r=pi(e,n);if(r==null)return!1;let i=pi({...e,valuePath:`min`},t),a=pi({...e,valuePath:`max`},t);return i==null||a==null?!1:!(r<i||r>a)},hi=e=>{let t=Y(e);return t==null?``:t.toISOString().slice(11,19).replace(/:/gu,`.`)},gi=e=>{if(e!=null&&e!==``)return Y(typeof e==`string`?e.replace(/\./gu,`:`)+`Z`:e)}})))()}var vi;function yi(){return(yi=e((()=>{N(),R(),F(),E(),V(),si(),K(),_i(),vi=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`time-header-cell`},minWidth:{type:String,value:`63px`},width:{type:String,value:`210px`},flex:{type:String,value:`0`},filterStep:{type:String,value:`1`}}}getFilterFn(e,t){let n=pi({...e,valuePath:`min`},t),r=pi({...e,valuePath:`max`},t);if(n!=null||r!=null)return mi(e,t)}getString(e,t){return ui(e,t)}toXlsxValue(e,t){return di(e,t)}getComparableValue(e,t){return pi(e,t)}serializeFilter(e,t){if(t==null)return;let n=Y(t.min),r=Y(t.max);if(n!=null||r!=null)return hi(n)+`~`+hi(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:gi(n[1]),max:gi(n[2])}:null}renderCell(e,{item:t}){return ui(e,t)}renderEditCell(e,{item:t},n){return p`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${ui(e,t)}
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
		></cosmoz-omnitable-time-range-input>`}computeSource(e,t){return An(e,t)}},customElements.define(`cosmoz-omnitable-column-time`,vi)})))()}function bi(){return(bi=e((()=>{In(),$n(),nr(),_r(),Lr(),Jr(),Xr(),ti(),ai(),yi()})))()}var xi;function Si(){return(Si=e((()=>{O(),E(),xi=({column:e,item:t,selected:n,folded:r,group:i})=>{if(!e)return c;let a=e.renderGroup??e.renderCell;return a?a(e,{item:t,selected:n,folded:r,group:i}):c},customElements.define(`cosmoz-omnitable-group-row`,D(xi,{useShadowDOM:!1}))})))()}var Ci;function wi(){return(wi=e((()=>{O(),E(),Ci=e=>{let{column:t}=e;return l(()=>{let n=0,r=0,i=i=>{e.dispatchEvent(new CustomEvent(`column-resize`,{bubbles:!0,composed:!0,detail:{newWidth:Math.ceil(r+i.pageX-n),column:t}}))},a=()=>{document.removeEventListener(`pointermove`,i),document.removeEventListener(`pointerup`,a)},o=t=>{n=t.pageX,r=e.previousElementSibling.getBoundingClientRect().width,document.addEventListener(`pointermove`,i),document.addEventListener(`pointerup`,a)};return e.addEventListener(`pointerdown`,o),()=>e.removeEventListener(`pointerdown`,o)},[t]),c},customElements.define(`cosmoz-omnitable-resize-nub`,D(Ci))})))()}var Ti,Ei,Di,Oi;function ki(){return(ki=e((()=>{at(),O(),ie(),g(),Ti=({column:e,on:t,descending:n,setOn:r,setDescending:i})=>{let{name:a,title:o}=e??{};return p`<cosmoz-button
		variant="tertiary"
		class="sg"
		title=${re(o)}
		data-on=${re(a===t&&(n?`desc`:`asc`)||void 0)}
		@click=${e=>{let t=e.currentTarget?.dataset.on;t||(r(a),i(!1)),t===`asc`?i(!0):t===`desc`&&(r(),i(!1))}}
	>
		<span>${o}</span> ${a===t?s({width:`12`,height:`12`}):te({width:`12`,height:`12`})}
	</cosmoz-button>`},Ei=({columns:e,...t})=>e?.map(e=>Ti({column:e,...t})),Di=()=>p`
	<sort-and-group-consumer
		class="sgs"
		.render=${({columns:e,groupOn:t,setGroupOn:n,groupOnDescending:r,setGroupOnDescending:i}={})=>Ei({columns:e?.filter?.(e=>e.groupOn),on:t,setOn:n,descending:r,setDescending:i})}
	>
	</sort-and-group-consumer>
`,Oi=()=>p`
	<sort-and-group-consumer
		class="sgs"
		.render=${({columns:e,sortOn:t,setSortOn:n,descending:r,setDescending:i}={})=>Ei({columns:e?.filter?.(e=>e.sortOn&&!e.noSort),on:t,setOn:n,descending:r,setDescending:i})}
	>
	</sort-and-group-consumer>
`})))()}function Ai(e,n,{suffix:r=``,read:i,write:a,ready:o=!0,multi:s}={}){let c=t({param:n,suffix:r,link:s?Fi:Pi,write:a??we}),u=S(()=>{if(n==null)return!1;if(s){let e=ot(n+r);return Object.keys(e).length>0}return xt(n+r)!==void 0},[]),[f,p]=_(()=>{if(n==null)return e;if(s){let t=ot(n+r,i);return Object.keys(t).length>0?t:e}return xt(n+r,i)??e}),m=d(e=>p(t=>{let n=ji(e)?e(t):e;return c.param!=null&&Ct(c.link(c.param+c.suffix,n,c.write),null,{notify:!1}),n}),[]);return l(()=>{c.param!=null&&o&&!u&&e!=null&&m(e)},[o]),[f,m]}var ji,Mi,Ni,Pi,Fi;function Ii(){return(Ii=e((()=>{wt(),Ae(),x(),ut(),O(),ji=e=>typeof e==`function`,Mi=e=>(t,n,r=we)=>{let i=dt(),a=new URLSearchParams(i.hash.replace(`#`,``));return e(t,n,r,a),`#!`+Object.assign(i,{hash:a}).href.replace(location.origin,``)},Ni=e=>e==null||e===``,Pi=Mi((e,t,n,r)=>Ni(n(t))?r.delete(e):r.set(e,n(t))),Fi=Mi((e,t,n,r)=>{let i=Object.entries(t),a=i.map(n).filter(([,e])=>e!==void 0);if(a.length===0&&i.length>0)return;let o=e;Array.from(r.keys()).filter(e=>e.startsWith(o)).forEach(e=>r.delete(e)),a.forEach(([t,n])=>Ni(n)?r.delete(e+t):r.set(e+t,n))})})))()}var Li,Ri,zi,Bi,Vi;function Hi(){return(Hi=e((()=>{O(),Ii(),Li=e=>[!0,`true`,1,`yes`,`on`].includes(e),Ri=e=>e===``||(e==null?void 0:Li(e)),zi=(e,t,n)=>d(r=>{e(r),n(e=>({...e,[t]:r}))},[e,t,n]),Bi=(e,t,{settings:n,setSettings:r,resetRef:i,ready:a=!0})=>{let[o,s]=Ai(n.sortOn,t,{suffix:`-sortOn`,ready:a}),[c,u]=Ai(Ri(n.descending),t,{suffix:`-descending`,read:Ri,ready:a}),[f,p]=Ai(n.groupOn,t,{suffix:`-groupOn`,ready:a}),[m,h]=Ai(Ri(n.groupOnDescending),t,{suffix:`-groupOnDescending`,read:Ri,ready:a}),g=S(()=>e.find(e=>e.name===o),[e,o]),_=S(()=>e.find(e=>e.name===f),[e,f]),v={groupOn:f,setGroupOn:zi(p,`groupOn`,r),groupOnDescending:m,setGroupOnDescending:zi(h,`groupOnDescending`,r),sortOn:o,setSortOn:zi(s,`sortOn`,r),descending:c,setDescending:zi(u,`descending`,r),columns:e},y=S(()=>v,Object.values(v)),b=d(e=>{s(typeof e.sortOn==`string`?e.sortOn:void 0),p(typeof e.groupOn==`string`?e.groupOn:void 0),u(typeof e.descending==`boolean`?e.descending:void 0),h(typeof e.groupOnDescending==`boolean`?e.groupOnDescending:void 0)},[]);return l(()=>void(i.current=b),[]),{...y,sortAndGroup:y,groupOnColumn:_,sortOnColumn:g}},Vi=Pe(void 0),customElements.define(`sort-and-group-provider`,Vi.Provider),customElements.define(`sort-and-group-consumer`,D(({render:e})=>e(r(Vi)),{useShadowDOM:!1}))})))()}var Ui,Wi;function Gi(){return(Gi=e((()=>{O(),Se(),wi(),ki(),Hi(),Ui=({data:e,columns:t,groupOnColumn:n,filters:r,setFilterState:i,sortAndGroup:{sortOn:a,setSortOn:o,descending:s,setDescending:c}={}})=>De(t,e=>e.name,t=>[p`<div
				class="cell ${t.headerCellClass} header-cell"
				align="${t.headerAlign??t.align??`left`}"
				part="cell header-cell cell-${t.name} header-cell-${t.name}"
				?hidden="${t===n}"
				title="${t.headerTitleFn(t)}"
				name="${t.name}"
			>
				${t.renderHeader(t,r[t.name]??{},e=>i(t.name,e),t.source(t,e))}
				${f(!t.noSort,()=>Ti({on:a,setOn:o,descending:s,setDescending:c,column:t}))}
			</div>`,p`<cosmoz-omnitable-resize-nub
				.column="${t}"
				name="${t.name}"
			></cosmoz-omnitable-resize-nub>`]),Wi=({columns:e,settingsConfig:t,hideSelectAll:n,...i})=>{let a=r(Vi);return p`
		${f(e,e=>Ui({columns:e,sortAndGroup:a,...i}))}
		${f(!n,()=>p` <cosmoz-omnitable-settings
					.config=${t}
					part="settings"
				></cosmoz-omnitable-settings>`)}
	`},customElements.define(`cosmoz-omnitable-header-row`,D(Wi,{useShadowDOM:!1}))})))()}var Ki,qi;function Ji(){return(Ji=e((()=>{xe(),je(),Ee(),O(),Ki=M`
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
`,qi=({column:e})=>p`
	<div class="label" title="${e.title}" part="item-expand-label">
		${e.title}
	</div>
	<div class="value" part="item-expand-value">
		<slot></slot>
	</div>
`,customElements.define(`cosmoz-omnitable-item-expand-line`,D(qi,{styleSheets:[ue(Ki)]}))})))()}var Yi;function Xi(){return(Xi=e((()=>{O(),E(),Ji(),Yi=({columns:e,item:t,selected:n,expanded:r,groupOnColumn:i})=>ht(e,e=>p`<cosmoz-omnitable-item-expand-line
				.column=${e}
				?hidden=${e===i}
				exportparts="item-expand-label, item-expand-value"
				>${e.renderCell(e,{item:t,selected:n,expanded:r})}</cosmoz-omnitable-item-expand-line
			>`),customElements.define(`cosmoz-omnitable-item-expand`,D(Yi,{useShadowDOM:!1}))})))()}var Zi,Qi;function $i(){return($i=e((()=>{O(),Se(),Zi=(e,t,n)=>e.editable?e.renderEditCell(e,t,n(e)):e.renderCell(e,t),Qi=({columns:e,groupOnColumn:t,item:n,index:r,selected:i,expanded:o,onItemChange:s})=>{let[c,l]=_(void 0),u=a(void 0),d=c?.base===n?c.current:n,f=e=>t=>{let r=u.current,i=r!==void 0&&r.base===n?r.current:n,a=s(e,i)(t);a!==i&&(u.current={base:n,current:a},l(u.current))};return De(e,e=>e.name,e=>p`<div
				class="cell itemRow-cell ${e.cellClass??``}"
				align="${e.align??`left`}"
				part="cell itemRow-cell cell-${e.name} itemRow-cell-${e.name}"
				?hidden="${e===t}"
				?editable="${e.editable}"
				title="${e.cellTitleFn(e,d)}"
				name="${e.name}"
			>
				${Zi(e,{item:d,index:r,selected:i,expanded:o},f)}
			</div>`)},customElements.define(`cosmoz-omnitable-item-row`,D(Qi,{useShadowDOM:!1}))})))()}var ea,ta;function na(){return(na=e((()=>{xe(),Ee(),ea=M`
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
`,ta=M`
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

	${ea}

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
`})))()}var ra,ia;function aa(){return(aa=e((()=>{ct(),ra=e=>{let t=e.replace(/"/gu,`""`);return t.search(/("|,|\n)/gu)>=0?`"`+t+`"`:e},ia=(e,t,n)=>{let r=e.map(e=>ra(e.title)).join(`;`)+`
`,i=t.map(t=>e.map(e=>{let n=e.getString(e,t);return n==null?``:ra(String(n))}).join(`;`)+`
`);i.unshift(r),lt(new File(i,n,{type:`text/csv;charset=utf-8`}))}})))()}var oa,sa;function ca(){return(ca=e((()=>{bt(),ct(),oa=(e,t)=>{let n=e.map(e=>e.title),r=t.map(t=>e.map(e=>e.toXlsxValue(e,t)??``));return r.unshift(n),r},sa=(e,t,n,r)=>{let i=oa(e,t),a=new mt(n).addSheetFromData(i,r).generate();lt(new File([a],n,{type:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`}))}})))()}var la,ua,da,X,fa;function Z(){return(Z=e((()=>{la=new WeakMap,ua=e=>la.get(e),da=(e,t)=>{la.set(e,t)},X=Symbol(`All`),fa=(e,t)=>{if(typeof e.findLastIndex==`function`)return e.findLastIndex(t);for(let n=e.length-1;n>=0;n--)if(t(e[n],n,e))return n;return-1}})))()}var pa;function ma(){return(ma=e((()=>{nt(),g(),k(),E(),aa(),ca(),Z(),pa=({columns:e,selectedItems:t,setSelectedItems:n,csvFilename:r,xlsxFilename:i,xlsxSheetname:a,topPlacement:o,enableSelectAll:s,allSelected:c,allItemsCount:l})=>{let u=t===X,d=u||t.length>0,m=t!==X&&s&&c,h=t=>p`<cosmoz-dropdown-menu
			part="extra"
			slot="extra"
			.placement=${o}
		>
			${Re({slot:`button`})}
			<cosmoz-button
				variant="tertiary"
				@click=${()=>ia(e,t,r)}
			>
				${A(`Save selected items as CSV`)}
			</cosmoz-button>
			<cosmoz-button
				variant="tertiary"
				@click=${()=>sa(e,t,i,a)}
			>
				${A(`Save selected items as XLSX`)}
			</cosmoz-button>
			<slot name="download-menu"></slot
		></cosmoz-dropdown-menu>`,g=f(u,()=>l===void 0?A(`All items selected`):A(`All {count} items selected`,{count:l}),()=>A(`{count} selected item`,{count:t===X?0:t.length}));return p`<cosmoz-bottom-bar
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
							@click=${()=>n(X)}
						>
							${A(`Select all items`)}
						</span>`)}
		</slot>
		<slot name="actions" id="actions"></slot>
		<slot name="bottom-bar-toolbar" slot="bottom-bar-toolbar"></slot>
		<slot name="bottom-bar-menu" slot="bottom-bar-menu"></slot>
		${f(t!==X,()=>h(t))}
	</cosmoz-bottom-bar>`}})))()}var ha;function ga(){return(ga=e((()=>{E(),ha=({allSelected:e,onAllCheckboxChange:t,sortAndGroup:n,dataIsValid:r,data:i,columns:a,filters:o,groupOnColumn:s,setFilterState:c,settingsConfig:l,hideSelectAll:u})=>p`<sort-and-group-provider .value=${n}>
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
	</sort-and-group-provider>`})))()}var _a,va;function ya(){return(ya=e((()=>{O(),_a=ne`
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
`,va=({settingsConfig:e})=>{let{columns:t,collapsed:n}=e,r=t.filter(e=>!n.some(t=>t.name===e.name));return p`<div class="skeleton">
		${Array.from({length:5},()=>p`<div>
					<div class="checkbox"></div>
					${r.map(e=>p`<div
								class="cell"
								part=${`cell-${e.name}`}
								name=${e.name}
							></div>`)}
				</div>`)}
	</div>`},customElements.define(`cosmoz-omnitable-skeleton`,D(va,{styleSheets:[_a]}))})))()}var ba;function xa(){return(xa=e((()=>{O(),ya(),gt(),k(),E(),ba=(e,t)=>{let{settingsConfig:n}=e,{processedItems:r,dataIsValid:i,filterIsTooStrict:a,loading:o,displayEmptyGroups:s,compareItemsFn:c,selectedItems:l,setSelectedItems:u,renderItem:d,renderGroup:m,error:h}=t;return p`${f(!o&&!i&&!h,()=>p`<div class="tableContent-empty">
					<slot name="empty-set-message">
						${vt({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
						<div class="tableContent-empty-message">
							<h3>${A(`Working set empty`)}</h3>
							<p>${A(`No data to display`)}</p>
						</div>
					</slot>
				</div>`)}
		${f(a,()=>p`<div class="tableContent-empty">
					${vt({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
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
					${_t({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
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
		</div>`}})))()}var Sa,Ca;function wa(){return(wa=e((()=>{xe(),Ee(),na(),Sa=M`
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
	${ea}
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
`,Ca=M`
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
`})))()}var Ta,Ea;function Da(){return(Da=e((()=>{x(),O(),Ta=e=>{let t=parseInt(e??``,10);return isFinite(t)?t:void 0},Ea=e=>{let{config:n}=e,{settings:r,setSettings:i,collapsed:a,requestTween:o}=n,s=t({collapsed:a,settings:r.columns,requestTween:o,setSettings:d(e=>i(t=>({...t,columns:e})),[i])});return{...n,onDown:d(e=>{let t=e.target instanceof Element?e.target:null;t&&t.closest(`.pull`)&&(s.handle=e.currentTarget instanceof HTMLElement?e.currentTarget:null)},[s]),onDragStart:d(e=>{let t=e.target instanceof HTMLElement?e.target:null,n=Ta(t?.dataset.index);if(!t||!s.handle?.contains(t)||n==null)return e.preventDefault();s.handle=null,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`omnitable/sort-index`,String(n)),e.dataTransfer.setData(`text/plain`,String(n)),setTimeout(()=>t.classList.add(`drag`),0),t.addEventListener(`dragend`,e=>{(e.target instanceof HTMLElement?e.target:null)?.classList.remove(`drag`)},{once:!0})},[s]),onDragEnter:d(e=>{let t=e.currentTarget instanceof HTMLElement?e.currentTarget:null;t&&t===e.target&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`,t.classList.add(`dragover`))},[]),onDragOver:d(e=>{e.preventDefault(),e.currentTarget instanceof HTMLElement&&e.currentTarget.classList.add(`dragover`)},[]),onDragLeave:d(e=>{let t=e.currentTarget instanceof HTMLElement?e.currentTarget:null;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||t.classList.remove(`dragover`))},[]),onDrop:d(e=>{let t=Ta(e.dataTransfer?.getData(`omnitable/sort-index`)),n=e.currentTarget instanceof HTMLElement?e.currentTarget:null,r=Ta(n?.dataset.index),{settings:i,setSettings:a,requestTween:o}=s;n?.classList.remove(`dragover`),e.preventDefault();let c=i.slice();c.splice(r+(t>=r?0:-1),0,c.splice(t,1)[0]),o?.(),a(c)},[s]),onToggle:d(e=>{let{settings:t,setSettings:n,requestTween:r}=s,i=t.map(e=>({...e,disabled:e.disabled||s.collapsed?.some(t=>t.name===e.name)})),a=e.target instanceof HTMLInputElement?e.target:null,o=Ta((e.target instanceof Element?e.target:null)?.closest(`[data-index]`)?.getAttribute(`data-index`));o!=null&&(i.splice(o,1,{...t[o],disabled:!a?.checked,priority:a?.checked?t.reduce((e,t)=>Math.max(e,t.priority??0),0)+1:t[o]?.priority}),r?.(),n(i))},[s])}}})))()}var Oa,ka,Aa,ja;function Ma(){return(Ma=e((()=>{at(),yt(),qe(),g(),je(),Ee(),Ce(),O(),k(),ki(),wa(),Da(),Oa=[Ke({apply({availableHeight:e,elements:t}){Object.assign(t.floating.style,{maxHeight:`${Math.max(0,e)}px`})}}),...Ue],ka=({onDragStart:e,onDragEnter:t,onDragOver:n,onDragLeave:r,onDrop:i,onDown:a,onToggle:o,collapsed:s,filters:c})=>(l,u)=>{let d=!!s?.find(e=>e.name===l.name),f=!l.disabled&&!d;return p` <div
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
		</div>`},Aa=e=>{let{settings:t,settingsId:n,onSave:r,onReset:i,hasChanges:a,canReset:o,opened:c,setOpened:l,...u}=Ea(e);return p` <div class="headline">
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
				<div class="list">${t.columns?.map(ka(u))}</div>
			</cosmoz-collapse>

			<div
				class="heading"
				?data-opened=${c.sort}
				@click=${()=>l(e=>({...e,sort:!e.sort}))}
			>
				${A(`Sort on`)} ${s({width:`20`,height:`20`})}
			</div>
			<cosmoz-collapse ?opened=${c.sort}> ${Oi()} </cosmoz-collapse>

			<div
				class="heading"
				?data-opened=${c.group}
				@click=${()=>l(e=>({...e,group:!e.group}))}
				part="groups groups-heading"
			>
				${A(`Group on`)} ${s({width:`20`,height:`20`})}
			</div>
			<cosmoz-collapse ?opened=${c.group} part="groups groups-heading"
				>${Di()}</cosmoz-collapse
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
				</div>`)}`},customElements.define(`cosmoz-omnitable-settings-ui`,D(Aa,{styleSheets:[ue(Sa)]})),ja=({config:e,newLayout:t})=>p`
	<cosmoz-dropdown
		.placement="${t?`bottom-start`:`bottom-end`}"
		.middleware="${Oa}"
	>
		<div title="${A(`Sort and filter`)}" slot="button">
			${f(t,()=>p`<div class="headerDots">...</div>`,()=>p` ${T({width:`20`,height:`20`,styles:`color: var(--cz-color-text-primary)`})}`)}
			${f(e?.badge,()=>p`<div class="badge"></div>`)}
		</div>
		<cosmoz-omnitable-settings-ui
			exportparts="columns, groups"
			.config=${e}
		></cosmoz-omnitable-settings-ui>
	</cosmoz-dropdown>
`,customElements.define(`cosmoz-omnitable-settings`,D(ja,{styleSheets:[ue(Ca)]}))})))()}var Na,Pa,Fa,Ia,La;function Ra(){return(Ra=e((()=>{be(),Na=[`sortOn`,`descending`,`groupOn`,`groupOnDescending`],Pa=e=>t=>typeof t==`object`&&!!t&&`name`in t&&t.name===e,Fa=(e=[],t=[],n=[])=>{let r=t.filter(t=>e.some(Pa(t.name))),i=e.filter(e=>e.name!=null&&!t.some(Pa(e.name))&&!n.some(Pa(e.name))),a=n.filter(e=>!t.some(Pa(e.name)));return[...r,...a.flatMap(t=>{let n=e.find(e=>e.name===t.name);return n?{...t,title:n.title??t.title??``,minWidth:parseInt(n.minWidth??`0`,10)}:[]}),...i.map(e=>{let{name:t,title:n,priority:r,minWidth:i,width:a,flex:o}=e;return{name:t??``,title:n??``,priority:r??0,minWidth:parseInt(i??`0`,10),width:parseInt(a??`0`,10),flex:parseInt(o??`0`,10)}})]},Ia=(e,t)=>({...t,...de(Array.from(Na))(e),columns:e.columns?.map(de([`name`,`priority`,`width`,`flex`,`disabled`]))??t?.columns}),La=({columns:e,settings:t,savedSettings:n,initial:r})=>({...Object.fromEntries(Na.flatMap(e=>r?.[e]==null?[]:[[e,r[e]]])),...n?de(Array.from(Na))(n):{},...t,columns:Fa(e,t?.columns,n?.columns)})})))()}var za;function Ba(){return(Ba=e((()=>{za=({prefix:e=`omnitable-`}={})=>({write:async(t,n)=>{let r=e+t;try{n?localStorage.setItem(r,JSON.stringify(n)):localStorage.removeItem(r)}catch(e){console.error(e)}},read:async t=>{if(!t)return null;try{let n=localStorage.getItem(e+t);return n==null?null:JSON.parse(n)}catch(e){return console.error(e),null}}})})))()}var Va,Ha;function Ua(){return(Ua=e((()=>{O(),Ba(),Va=Pe(za),Ha=()=>{let e=r(Va);return S(()=>e(),[e])}})))()}function Wa(){return(Wa=e((()=>{Ua()})))()}var Ga;function Ka(){return(Ka=e((()=>{O(),Wa(),Ra(),Ga=(e,t,n,r)=>{let[i,a]=_(e?void 0:null),{read:o,write:s}=Ha();return l(async()=>{e&&a(await o(e))},[e,o]),{settingsId:e,savedSettings:i,onSave:d(async()=>{if(!e)return;let r=Ia(t,i);await s(e,r),n(),a(r)},[t,i]),onReset:d(async()=>{n(),e&&i!=null&&(await s(e),a(null)),r?.()},[e,i,s,r]),hasChanges:t!=null,canReset:t!=null||i!=null}}})))()}var qa;function Ja(){return(Ja=e((()=>{O(),On(),Ra(),Ka(),qa=({settingsId:e,host:t})=>{let n=S(()=>Object.fromEntries(Na.map(e=>[e,t[e]])),[]),r=a(),i=d(()=>{r.current?.(n)},[n]),[o,s]=_(),[c,l]=_({columns:!0,sort:!0}),{savedSettings:u,...f}=Ga(e,o,s,i),{enabledColumns:p,disabledFiltering:m}=t,h=Dn(t,{enabledColumns:p,disabledFiltering:m}),g=S(()=>La({columns:h,settings:o,savedSettings:u??void 0,initial:n}),[h,o,u]),v=S(()=>g.columns.map(e=>h.find(t=>t.name===e.name)).filter(e=>e!==void 0),[h,...g.columns.map(e=>e.name)]);return{...f,savedSettings:u,opened:c,setOpened:l,settings:g,columns:v,setSettings:s,resetRef:r}}})))()}function Ya(){return(Ya=e((()=>{Ma(),Ja()})))()}var Xa,Za;function Qa(){return(Qa=e((()=>{Xa=e=>Number.isFinite(e)?e:0,Za=(e,t)=>{let n=[],[r,i]=e.reduce(([e,t],{width:n,flex:r})=>[e+n,t+r],[0,0]),a=t-r,o=Xa(a/i),s=0,c=0,l=0;for(let t=0;t<e.length;t++){let{width:i,minWidth:u,flex:d}=e[t];u>i+(a>=0?o*d:i*a/r)?(s+=i,c+=u,l+=d,n[t]=u):d===0&&(s+=i,c+=i,n[t]=i)}r-=s,a=t-c-r,i-=l,o=Xa(a/i);for(let t=0;t<e.length;t++){if(n[t]!=null)continue;let{width:i,flex:s}=e[t],c=a>=0?o*s:i*a/r;n[t]=i+c}return n}})))()}var $a,eo,to;function no(){return(no=e((()=>{Qa(),Z(),$a=(e,t)=>{let n=fa(e,e=>e!=null&&e>0),r=(e,t)=>`.cell[name="${e}"], cosmoz-omnitable-skeleton::part(cell-${e}){width: ${t}px;padding: 0 min(3px, ${t/2}px)}`,i=e=>`cosmoz-omnitable-resize-nub[name="${e}"]{display:none}`,a=e=>`cosmoz-omnitable-resize-nub[name="${e}"], .cell[name="${e}"]{display:none}`,o=0,s=0;return t.map((t,c)=>{let l=e[c];if(l==null||l===0)return a(t.name);o+=l;let u=Math.round(o),d=u-s;s=u;let f=r(t.name,d);return c===n?`${f}\n${i(t.name)}`:f}).join(`
`)},eo=(e,t,n)=>{let r=e.filter(e=>!e.hidden),i=r.reduce((e,{width:t})=>e+t,0);if(r.length>1&&i>t)return eo(r.slice(1),t,n);let a=r.reduce(([e,t],n,r)=>[Math.max(e,n.index),n.index>e?r:t],[-1,-1])[1];return a!==-1&&(r[a].flex=1),Za(r,t).reduce((e,t,n)=>(e[r[n].index]=t,e),Array(n).fill(void 0))},to=(e,t)=>e.length===0?`.cell {display: none;}`:$a(e,t)})))()}var ro;function io(){return(io=e((()=>{O(),ro=(e,t)=>l(()=>{let n=new ResizeObserver(([e])=>{e.contentRect?.width!==0&&t(e.contentRect.width-104)});return n.observe(e),()=>n.unobserve(e)},[])})))()}var ao;function oo(){return(oo=e((()=>{O(),io(),ao=e=>{let[t,n]=_(()=>e.getBoundingClientRect().width-104);return ro(e,n),t}})))()}var so;function co(){return(co=e((()=>{O(),no(),so=({canvasWidth:e,groupOnColumn:t,layoutColumns:n,config:r})=>S(()=>{if(!Array.isArray(r)||e==null||e<=0)return[];let i=r.map((e,n)=>({minWidth:e.minWidth,width:e.width,flex:e.flex,priority:e.priority,name:e.name,index:n,hidden:e.name===t?.name||e.disabled})).map(e=>n==null?e:{...e,hidden:!n.includes(e.name)}).sort(({index:e,priority:t},{index:n,priority:r})=>t===r?n-e:t-r);return eo(i,e,i.length)},[e,t,r])})))()}var lo;function uo(){return(uo=e((()=>{O(),lo=({host:e,canvasWidth:t,columns:n})=>{let r=e.miniBreakpoint??480,i=S(()=>t<=r,[t,r]),a=S(()=>i?n?.filter(e=>e.mini!=null).sort((e,t)=>(e.mini??0)-(t.mini??0)):[],[n,i]),o=S(()=>a.slice(1),[a]),s=a[0],c=!!s&&e.renderItem==null;return l(()=>{e.toggleAttribute(`mini`,c)},[c]),{isMini:c&&i,hasMiniColumn:c,miniColumn:s,miniColumns:o}}})))()}var fo;function po(){return(po=e((()=>{O(),fo=({host:e,canvasWidth:t,layout:n,setSettings:r,requestTween:i})=>{let o=a();o.current=e=>{i(),r(r=>{let i=r.columns,{detail:{newWidth:a,column:o}}=e,s=i.findIndex(e=>e.name===o.name),c=[],l=i.reduce((e,t)=>Math.max(e,t.priority),-1/0);for(let e=0;e<n.length;e++)if(c[e]={...i[e]},e<s&&n[e]&&(c[e].width=n[e],c[e].flex=0,c[e].priority=l),e===s){let r=n.reduce((e,t,n)=>n<s&&t?e-t:e,t);c[e].width=Math.min(r,Math.max(a,i[e].minWidth)),c[e].flex=0,c[e].priority=l}return{...r,columns:c}})},l(()=>{let t=e=>o.current?.(e);return e.addEventListener(`column-resize`,t),()=>e.removeEventListener(`column-resize`,t)},[])}})))()}var mo,ho,go;function _o(){return(_o=e((()=>{Ae(),x(),O(),mo=(e,t)=>{let n=S(()=>{let t=!1,n,r=()=>{t&&(n=requestAnimationFrame(r),e()&&(t=!1))};return{start:()=>{t=!0,cancelAnimationFrame(n),r()},stop:()=>{t=!1,cancelAnimationFrame(n)}}},[]);l(()=>{n.start()},t),l(()=>()=>n.stop(),[])},ho=(e=0,t=0)=>Math.abs(e-t)<.1,go=(e,n=1.9,r=se,i)=>{let a=t({target:e,speedFactor:n,onConverge:i}),o=d(()=>{if(!a.tween)return a.tween=a.target,r(a.tween),a.onConverge?.(),!0;if(a.target.every((e,t)=>a.tween[t]===e))return r(a.tween),a.onConverge?.(),!0;if(a.tween=a.target.map((e,t)=>ho(a.tween[t],e)?e:(a.tween[t]??0)+((e??0)-(a.tween[t]??0))/a.speedFactor||0),r(a.tween),a.tween.every((e,t)=>e===a.target[t]))return a.onConverge?.(),!0},[]);mo(o,[e])}})))()}var vo,yo,bo;function xo(){return(xo=e((()=>{x(),O(),no(),oo(),co(),uo(),po(),_o(),vo=e=>{let t=S(()=>new CSSStyleSheet,[]);return l(()=>{e.shadowRoot.adoptedStyleSheets=[...e.shadowRoot.adoptedStyleSheets,t]},[]),t},yo=e=>{l(()=>{e.toggleAttribute(`compact`,e.compact===!0)},[e.compact])},bo=({host:e,columns:n,settings:r,setSettings:i,resizeSpeedFactor:a,sortAndGroupOptions:o})=>{let s=ao(e),{isMini:c,hasMiniColumn:l,miniColumn:u,miniColumns:f}=lo({host:e,canvasWidth:s,columns:n});yo(e);let{groupOnColumn:p}=o,m=l?[u.name]:e.headerColumns??null,h=so({canvasWidth:s,groupOnColumn:p,layoutColumns:m,config:r.columns}),g=vo(e),v=h.length===0?[]:r.columns.filter((e,t)=>h[t]==null&&e.name!==p?.name&&!e.disabled).map(e=>e.name),y=S(()=>v.map(e=>n.find(t=>t.name===e)).filter(e=>e!=null),[n,v.join()]),[b,x]=_(1),C=d(()=>x(a??1.9),[a]),w=d(()=>x(1),[]),ee=t({columns:r.columns});return go(h,b,e=>{let t=to(e,ee.columns);g.replaceSync(t)},w),fo({host:e,canvasWidth:s,layout:h,setSettings:e=>i(e(r)),requestTween:C}),{isMini:c,collapsedColumns:y,miniColumns:f,requestTween:C}}})))()}var So;function Co(){return(Co=e((()=>{So=({host:e,...t})=>{let{csvFilename:n=`omnitable.csv`,xlsxFilename:r=`omnitable.xlsx`,xlsxSheetname:i=`Omnitable`,topPlacement:a=`top-end`}=e;return{csvFilename:n,xlsxFilename:r,xlsxSheetname:i,topPlacement:a,...t}}})))()}var wo;function To(){return(To=e((()=>{O(),Z(),wo=({host:e,selectedItems:t,data:n,dataIsValid:r,columns:i,sortAndGroupOptions:a,collapsedColumns:o,settings:s,filterFunctions:c,settingS:l,filters:u,setFilterState:d,hideSelectAll:f,headerColumns:p,requestTween:m,...h})=>{let g=S(()=>p==null?i:i.filter(e=>p.includes(e.name)),[i,p]),_=t===X||!!n&&n.length>0&&Array.isArray(t)&&t.length===n.length,v=t=>{if(!(t.target instanceof HTMLInputElement))return;let n=e.shadowRoot.querySelector(`#groupedList`);t.target.checked?n.selectAll():n.deselectAll()},{groupOnColumn:y}=a,b=S(()=>[y,...o,...s.columns.filter(e=>e.disabled)].some(e=>!!e&&!!e.name&&Object.keys(c).includes(e.name)),[c,s,o]);return{allSelected:_,onAllCheckboxChange:v,data:n,dataIsValid:r,columns:g,settingsConfig:S(()=>({...l,collapsed:o,badge:b,filters:u,requestTween:m}),[l,o,b,u,m]),filters:u,groupOnColumn:y,setFilterState:d,hideSelectAll:f,sortAndGroup:a.sortAndGroup,...h}}})))()}var Eo,Do;function Oo(){return(Oo=e((()=>{at(),g(),O(),k(),Eo=e=>e?`groupRow groupRow-folded`:`groupRow`,Do=(e,t,{selected:n,folded:r,toggleFold:i,onCheckboxChange:a,groupOnColumn:o,dataIsValid:c})=>p` <div
		class="${Eo(r)}"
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
	</div>`})))()}var ko;function Ao(){return(Ao=e((()=>{E(),Se(),ko=({item:e,index:t})=>n=>f((n?.length??0)>0,()=>p`
				<div class="itemRow-minis" part="item-minis">
					${De(n,e=>e.name,n=>p`<div
								class="itemRow-mini"
								part="item-mini item-mini-${n.name}"
							>
								${(n.renderMini??n.renderCell)(n,{item:e,index:t})}
							</div>`)}
				</div>
			`)})))()}var jo;function Mo(){return(Mo=e((()=>{O(),Ao(),jo=({columns:e,item:t,index:n})=>ko({item:t,index:n})(e),customElements.define(`cosmoz-omnitable-item-minis`,D(jo,{useShadowDOM:!1}))})))()}var No;function Po(){return(Po=e((()=>{at(),g(),Ce(),O(),k(),Mo(),No=(e,t,{selected:n,expanded:r,toggleCollapse:i,columns:a,collapsedColumns:o,miniColumns:c,onItemClick:l,onCheckboxChange:u,onItemChange:d,rowPartFn:f,groupOnColumn:m,dataIsValid:h,onRowContextMenu:g})=>p`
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
		<cosmoz-omnitable-item-minis
			.columns=${c}
			.item=${e}
			.index=${t}
		></cosmoz-omnitable-item-minis>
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
`})))()}var Fo;function Io(){return(Io=e((()=>{O(),Fo=(e,t,n=Object.is)=>{let r=a({value:e,settled:e,lastChange:0,lastApply:-1/0,timer:0}).current,[,i]=_(0),o=()=>{r.timer=0,!n(r.settled,r.value)&&(r.lastApply=performance.now(),r.settled=r.value,i(e=>e+1))};if(!n(r.value,e)){let n=performance.now(),i=n-r.lastChange>t,a=Math.max(i?n:n+t,r.lastApply+t);r.value=e,r.lastChange=n,clearTimeout(r.timer),t<=0||a<=n?(r.lastApply=n,r.settled=e,r.timer=0):r.timer=window.setTimeout(o,a-n)}return l(()=>()=>clearTimeout(r.timer),[]),r.settled}})))()}var Lo,Ro,zo,Bo,Vo,Ho,Uo;function Wo(){return(Wo=e((()=>{O(),Io(),Lo=e=>Array.from(e.querySelectorAll(`cosmoz-grouped-list-row`)).filter(t=>t.closest(`cosmoz-grouped-list`)===e),Ro=(e,t)=>{let n=e.querySelector(t);return n!==null&&n.closest(`cosmoz-grouped-list-row`)===e?n:null},zo=(e,t,n)=>{let r=Ro(e,t);return r==null||(r.columns=n,!1)},Bo=(e,t,n)=>{let r={};for(let i of Lo(e)){let e=!1;if(n.columns){let n=Ro(i,`cosmoz-omnitable-item-row`);n==null?e=!0:n.columns=t.columns}n.collapsed&&Ro(i,`cosmoz-omnitable-item-expand`)==null&&(e=!0),n.minis&&Ro(i,`cosmoz-omnitable-item-minis`)==null&&(e=!0),e&&(i.rev=r)}},Vo=(e,t,n)=>{for(let r of Lo(e))n.collapsed&&(zo(r,`cosmoz-omnitable-item-expand`,t.collapsedColumns),Ro(r,`.itemRow-wrapper cosmoz-button.expand`)?.toggleAttribute(`hidden`,t.collapsedColumns.length===0)),n.minis&&zo(r,`cosmoz-omnitable-item-minis`,t.miniColumns)},Ho=(e,t)=>e.collapsedColumns===t.collapsedColumns&&e.miniColumns===t.miniColumns,Uo=(e,t)=>{let n=e.resizeSettleMs??150,r=Fo({collapsedColumns:t.collapsedColumns,miniColumns:t.miniColumns},n,Ho),i=a(t),o=a(r);b(()=>{let n=i.current,r={columns:n.columns!==t.columns,collapsed:n.collapsedColumns!==t.collapsedColumns,minis:n.miniColumns!==t.miniColumns};if(i.current=t,!r.columns&&!r.collapsed&&!r.minis)return;let a=e.shadowRoot?.querySelector(`#groupedList`);a!=null&&Bo(a,t,r)},[e,t.columns,t.collapsedColumns,t.miniColumns]),b(()=>{let n=o.current,i={collapsed:n.collapsedColumns!==r.collapsedColumns,minis:n.miniColumns!==r.miniColumns};if(o.current=r,!i.collapsed&&!i.minis)return;let a=e.shadowRoot?.querySelector(`#groupedList`);a!=null&&Vo(a,{columns:t.columns,collapsedColumns:r.collapsedColumns,miniColumns:r.miniColumns},i)},[e,r.collapsedColumns,r.miniColumns])}})))()}var Go,Ko,qo,Jo;function Yo(){return(Yo=e((()=>{O(),E(),pe(),it(),Go=4,Ko=(e=document)=>{let t=e.activeElement;return t?.shadowRoot?.activeElement?Ko(t.shadowRoot):t},qo=e=>[e,...e.querySelectorAll(`*`)].flatMap(e=>[...e.getAttribute(`role`)===`menuitem`?[e]:[],...e.shadowRoot?[...e.shadowRoot.children].flatMap(qo):[]]),Jo=(e,t,n)=>{let[r,i]=_(),o=a(),s=a(t),u=a({at:0}),f=e.rowMenu;s.current=t;let m=d((e,t)=>{let n=e.dataItem,r=s.current,a=Array.isArray(r)&&r.length>1&&r.includes(n);i({...t,items:a?r:[n],opener:Ko()??void 0})},[]),h=d(e=>{e.stopPropagation();let t=e.currentTarget,n=e.composedPath().find(e=>e.dataItem),{trigger:r,at:i}=u.current;if(!n||r===t&&performance.now()-i<500)return;let{left:a,bottom:o}=t.getBoundingClientRect();m(n,{x:a,y:o+Go,trigger:t})},[m]),g=d(e=>{e.composedPath().some(e=>e instanceof Element&&e.matches(`a[href]`))||document.getSelection()?.type===`Range`||(e.preventDefault(),m(e.currentTarget,{x:e.clientX,y:e.clientY}))},[m]);return l(()=>i(void 0),[n]),l(()=>{let t=o.current;if(!r||!t)return;t.showPopover(),t.focus(),r.trigger?.setAttribute(`aria-expanded`,`true`);let{width:n,height:i}=t.getBoundingClientRect(),a=r.y+i>innerHeight?r.y-i-Go:r.y;t.style.left=`${Math.max(Go,Math.min(r.x,innerWidth-n-Go))}px`,t.style.top=`${Math.max(Go,a)}px`;let s=e=>!e.composedPath().includes(t)&&t.hidePopover(),c=e.shadowRoot;return c.addEventListener(`scroll`,s,!0),()=>{c.removeEventListener(`scroll`,s,!0),r.trigger?.removeAttribute(`aria-expanded`)}},[r]),{onRowMenu:f?h:void 0,onRowContextMenu:f?g:void 0,renderRowMenu:()=>r&&f?p`<div
					popover="auto"
					class="row-menu"
					part="row-menu"
					role="menu"
					tabindex="-1"
					style=${rt({left:`${r.x}px`,top:`${r.y}px`})}
					${Me(e=>o.current=e)}
					@keydown=${e=>{if(e.defaultPrevented)return;let t=qo(o.current),n=t.length-1,r=t.indexOf(Ko()),i={ArrowDown:r<n?r+1:0,ArrowUp:r>0?r-1:n,Home:0,End:n}[e.key],a=i===void 0?void 0:t[i];a&&(e.preventDefault(),a.focus())}}
					@beforetoggle=${e=>{e.newState===`closed`&&(u.current={trigger:r.trigger,at:performance.now()},r.hadFocus=!!o.current?.matches(`:focus-within`))}}
					@toggle=${e=>{if(e.newState!==`closed`)return;let t=Ko(),n=!t||t===document.body||!!o.current?.matches(`:focus-within`);r.hadFocus&&n&&(r.trigger??r.opener)?.focus(),i(void 0)}}
					@click=${e=>{e.composedPath().some(e=>e instanceof Element&&e.getAttribute(`role`)===`menuitem`)&&o.current?.hidePopover()}}
				>
					${f(r.items)}
				</div>`:c}}})))()}var Xo,Zo,Qo;function $o(){return($o=e((()=>{O(),Oo(),Po(),Wo(),Yo(),Z(),K(),Xo=e=>e instanceof HTMLInputElement,Zo=e=>e instanceof HTMLElement,Qo=({host:e,error:t,dataIsValid:n,processedItems:r,columns:i,collapsedColumns:o,miniColumns:s,sortAndGroupOptions:c,rowPartFn:u,selectedItems:f,...p})=>{let{loading:m=!1,displayEmptyGroups:h=!1,compareItemsFn:g}=e,_=e.renderItem??No,v=e.renderGroup??Do,y=a({shiftKey:!1,ctrlKey:!1}),b=d(t=>{if(!Xo(t.target))return;let n=t.target,r=n.dataItem,i=n.checked,a=e.shadowRoot.querySelector(`#groupedList`);y.current.shiftKey?a.toggleSelectTo(r,i):y.current.ctrlKey?(n.checked=!0,a.selectOnly(r)):a.toggleSelect(r,i),t.preventDefault(),t.stopPropagation()},[]);l(()=>{let t=({shiftKey:e,ctrlKey:t})=>{y.current={shiftKey:e,ctrlKey:t}};return e.addEventListener(`click`,t,!0),()=>e.removeEventListener(`click`,t,!0)},[]);let x=d(t=>{if(!Zo(t.currentTarget))return;let n=t.currentTarget,r=t.composedPath();r.slice(0,r.indexOf(n)).some(e=>e instanceof Element&&e.matches(`a, .checkbox, .expand`))||e.dispatchEvent(new window.CustomEvent(`omnitable-item-click`,{bubbles:!0,composed:!0,detail:{item:n.dataItem,index:ua(n.dataItem)??n.dataIndex}}))},[]),{onRowMenu:C,onRowContextMenu:w,renderRowMenu:ee}=Jo(e,f,r),{groupOnColumn:te}=c,ne=d((t,n)=>r=>Pn(e,t,n,r),[]),T=a({columns:i,collapsedColumns:o,miniColumns:s,groupOnColumn:te,dataIsValid:n,rowPartFn:u,onItemClick:x,onCheckboxChange:b,onItemChange:ne,onRowMenu:C,onRowContextMenu:w}).current;return Object.assign(T,{columns:i,collapsedColumns:o,miniColumns:s,groupOnColumn:te,dataIsValid:n,rowPartFn:u,onItemClick:x,onCheckboxChange:b,onItemChange:ne,onRowMenu:C,onRowContextMenu:w}),Uo(e,{columns:i,collapsedColumns:o,miniColumns:s}),{...p,selectedItems:f,renderRowMenu:ee,processedItems:r,dataIsValid:n,filterIsTooStrict:n&&r.length<1,loading:m,compareItemsFn:g,displayEmptyGroups:h,error:t,renderItem:S(()=>(e,t,n)=>_(e,ua(e)??t,{...n,columns:T.columns,collapsedColumns:T.collapsedColumns,miniColumns:T.miniColumns,onItemClick:T.onItemClick,onCheckboxChange:T.onCheckboxChange,onItemChange:T.onItemChange,rowPartFn:T.rowPartFn,groupOnColumn:T.groupOnColumn,dataIsValid:T.dataIsValid,onRowMenu:T.onRowMenu,onRowContextMenu:T.onRowContextMenu}),[_]),renderGroup:S(()=>(e,t,n)=>v(e,ua(e)??t,{...n,columns:T.columns,onCheckboxChange:T.onCheckboxChange,groupOnColumn:T.groupOnColumn,dataIsValid:T.dataIsValid}),[v])}}})))()}var es;function ts(){return(ts=e((()=>{es=(e,t)=>{if(e===t)return 0;if(e==null)return-1;if(t==null)return 1;let n=typeof e,r=typeof t;return n===`object`&&r===`object`?e.toString()<t.toString()?-1:1:n===`number`&&r===`number`?e-t:n===`string`&&r===`string`?e<t?-1:1:n===`boolean`&&r===`boolean`?e?-1:1:(console.warn(`unsupported sort`,n,e,r,t),0)}})))()}var ns,rs,is,as,os;function ss(){return(ss=e((()=>{Ae(),O(),ts(),On(),Ii(),Z(),ns=(e,t)=>(n,r)=>es(e(n),e(r))*(t?-1:1),rs=e=>e.replace(/([a-z0-9])([A-Z])/gu,`$1-$2`).toLowerCase(),is=(e,t)=>{e&&t&&Object.entries(t).forEach(([t,n])=>{let r=e[xn];r.__ownChange=!0,Object.assign(r,{[t]:n}),r.__ownChange=!1,r.dispatchEvent(new CustomEvent(`${rs(t)}-changed`,{bubbles:!0,detail:{value:n}}))})},as=Symbol(`unparsed`),os=({data:e,columns:t,hashParam:n,sortAndGroupOptions:r,noLocalSort:i,noLocalFilter:a})=>{let{groupOnColumn:o,groupOnDescending:s,sortOnColumn:c,descending:u}=r,f=d(([e,n])=>{let r=t.find(({name:t})=>t===e);return r==null?[e,void 0]:[e,n.filter&&r.serializeFilter(r,n.filter)]},[t]),p=d(([e,n])=>{let r=t.find(({name:t})=>t===e);if(r==null)return[e,{[as]:n}];let i={filter:r.deserializeFilter(r,n)};return is(r,i),[e,i]},[t]),[m,h]=Ai({},n,{multi:!0,suffix:`-filter--`,write:f,read:p}),g=d((e,n)=>h(r=>{let i=ve(n,r[e]);return is(t.find(t=>t.name===e),i),{...r,[e]:{...r[e],...i}}}),[t,h]),_=S(()=>Object.values(m).map(e=>e.filter),[m]),v=S(()=>Object.fromEntries(t.map(e=>[e.name,!e.noLocalFilter&&e.getFilterFn(e,m[e.name]?.filter)]).filter(e=>!!e[1])),[t,..._]),y=S(()=>!Array.isArray(e)||e.length===0?[]:Object.entries(v).length===0||a?e.slice():e.filter(e=>Object.values(v).every(t=>t(e))),[e,v,a]),b=S(()=>{if(!i&&!o&&c!=null&&c.sortOn!=null)return y.slice().sort(ns(e=>c.getComparableValue({...c,valuePath:c.sortOn},e),u));if(o!=null&&o.groupOn!=null){let e=y.reduce((e,t)=>{let n=o.getComparableValue({...o,valuePath:o.groupOn},t);if(n===void 0)return e;let r=e.find(e=>e.id===n);return r?(r.items.push(t),e):(r={id:n,name:n,items:[t]},[...e,r])},[]);return e.sort(ns(e=>o.getComparableValue({...o,valuePath:o.groupOn},e.items[0]),s)),!c||i?e:e.filter(e=>Array.isArray(e.items)).map(e=>(e.items.sort(ns(e=>c.getComparableValue({...c,valuePath:c.sortOn},e),u)),e))}return y},[y,o,s,c,u,i]),x=S(()=>{let e=0,t=0,n=[];return b.forEach(r=>{if(`items`in r&&Array.isArray(r.items))da(r,t++),r.items.forEach(t=>{da(t,e++),n.push(t)});else return da(r,e++),n.push(r)},[]),n},[b]);return l(()=>{h(e=>Object.values(e).some(e=>e[as]!=null)?Object.fromEntries(Object.entries(e).map(([e,t])=>{let n=t[as];return n==null?[e,t]:p([e,n])})):e)},[p]),{processedItems:b,visibleData:x,filters:m,filterFunctions:v,setFilterState:g}}})))()}var cs,ls,us;function ds(){return(ds=e((()=>{i(),ce(),O(),cs=e=>{let t=t=>{let n=e.data.indexOf(t);if(n<0)return null;let r=e.data.splice(n,1);if(e.data=e.data.slice(),Array.isArray(r)&&r.length>0)return r[0]},n=(t,n)=>{e.data.splice(t,1,n),e.data=e.data.slice()};return{removeItem:t,removeItems(e){let n=[];for(let r=e.length-1;r>=0;--r){let i=t(e[r]);i!=null&&n.push(i)}return n},replaceItemAtIndex:n,replaceItem(t,r){let i=e.data.indexOf(t);i>-1&&n(i,r)},selectItem(t){e.shadowRoot.querySelector(`#groupedList`).select(t)},selectAll(){e.shadowRoot.querySelector(`#groupedList`).selectAll()},deselectAll(){e.shadowRoot.querySelector(`#groupedList`).deselectAll()},deselectItem(t){e.shadowRoot.querySelector(`#groupedList`).deselect(t)},isItemSelected(t){return e.shadowRoot.querySelector(`#groupedList`).isItemSelected(t)}}},ls=e=>{let[t,n]=_(!1);return l(()=>{e&&n(!0)},[e]),t},us=({host:e,visibleData:t,filters:r,ready:i=!0,...a})=>{let{setFilterState:o}=a,s=S(()=>cs(e),[]),[c,u]=n(`selectedItems`,[]);Fe(a,Object.values(a)),Fe(s,Object.values(s)),l(()=>{let t=e=>{if(!(e instanceof CustomEvent))return;let t=e.detail;o(t.name,e=>({...typeof e==`object`&&e?e:{},...t.state}))};return e.addEventListener(`legacy-filter-changed`,t),()=>e.removeEventListener(`legacy-filter-changed`,t)},[]),C(`visibleData`,t),C(`sortedFilteredGroupedItems`,a.sortedFilteredGroupedItems),C(`sortOn`,a.sortOn),C(`descending`,a.descending),C(`isMini`,a.isMini),C(`settingsReady`,ls(i));let d=S(()=>Object.fromEntries(Object.entries(r).filter(([,{filter:e}])=>e!==void 0).map(([e,{filter:t}])=>[e,t])),[r]);return C(`filters`,d,Object.values(d)),{selectedItems:c,setSelectedItems:u}}})))()}var fs;function ps(){return(ps=e((()=>{Ya(),xo(),Co(),To(),$o(),ss(),ds(),Hi(),fs=e=>{let{hashParam:t,settingsId:n,data:r,resizeSpeedFactor:i,noLocal:a,noLocalSort:o=a,noLocalFilter:s=a,error:c,rowPartFn:l}=e,u=qa({settingsId:n,host:e}),{settings:d,setSettings:f,columns:p,resetRef:m,savedSettings:h}=u,g=h!==void 0,_=Bi(p,t,{settings:d,setSettings:f,resetRef:m,ready:g}),{processedItems:v,visibleData:y,filters:b,setFilterState:x,filterFunctions:S}=os({data:r,columns:p,hashParam:t,sortAndGroupOptions:_,noLocalSort:o,noLocalFilter:s}),{isMini:C,collapsedColumns:w,miniColumns:ee,requestTween:te}=bo({host:e,columns:p,settings:d,setSettings:f,resizeSpeedFactor:i,sortAndGroupOptions:_}),ne=r&&Array.isArray(r)&&r.length>0,{selectedItems:T,setSelectedItems:re}=us({host:e,visibleData:y,sortedFilteredGroupedItems:v,columns:p,filters:b,setFilterState:x,isMini:C,ready:g,..._}),ie=wo({host:e,selectedItems:T,sortAndGroupOptions:_,dataIsValid:ne,data:r,columns:p,filters:b,collapsedColumns:w,settings:d,filterFunctions:S,settingS:u,setFilterState:x,hideSelectAll:e.hideSelectAll===!0,headerColumns:e.headerColumns??null,requestTween:te});return{header:ie,list:Qo({host:e,error:c,dataIsValid:ne,processedItems:v,selectedItems:T,setSelectedItems:re,columns:p,collapsedColumns:w,miniColumns:ee,sortAndGroupOptions:_,rowPartFn:l}),footer:So({host:e,selectedItems:T,allSelected:ie.allSelected,setSelectedItems:re,columns:p,enableSelectAll:e.enableSelectAll,allItemsCount:e.allItemsCount})}}})))()}var ms,hs,Q,gs,_s,vs;function ys(){return(ys=e((()=>{ms=new WeakMap,hs=e=>ms.get(e),Q=e=>e?e.items instanceof Array:!1,gs=e=>{if(!Array.isArray(e)||e.length===0)return;let t=Array.isArray(e[0]?.items);if(!e.every(e=>Array.isArray(e.items)===t))throw Error(`Data must be homogeneous.`)},_s=(e,t,n)=>{if(Array.isArray(e))return gs(e),e.reduce((e,r)=>{let i=r;return i.items?i.items.length?n(r)?e.concat(r):e.concat(r,i.items.map(e=>(ms.set(e,i),e))):t?e.concat(r):e:e.concat(r)},[])},vs=(e,t)=>e===t})))()}var bs,xs,Ss,Cs,ws;function Ts(){return(Ts=e((()=>{ys(),bs=e=>typeof e==`string`||typeof e==`number`||typeof e==`symbol`||typeof e==`object`&&!!e,xs=e=>`id`in e&&bs(e.id)?e.id:e,Ss=e=>({flag:e,added:[],removed:[],all:new Set,allItems:!0}),Cs=class{constructor(){this.set=new Set}of(e){return this.keys!==e&&(this.keys=e,this.set=new Set(e)),this.set}},ws=class{constructor(e={}){this.expandedMemo=new Cs,this.foldedMemo=new Cs,this.state={expandedItems:[],foldedGroups:[]},this.liveKeys=new Set,this.keyFn=e.itemKey??xs}keyOf(e){return this.keyFn(e)}setItems(e){if(e===this.items)return;this.items=e;let t=new Set;for(let n of e??[])if(t.add(this.keyOf(n)),Q(n))for(let e of n.items??[])typeof e==`object`&&e&&t.add(this.keyOf(e));this.liveKeys=t}getState(){return this.state}keysOf(e){let t=e===`expanded`?this.state.expandedItems:this.state.foldedGroups;return(e===`expanded`?this.expandedMemo:this.foldedMemo).of(t)}isExpanded(e){return this.keysOf(`expanded`).has(this.keyOf(e))}isFolded(e){return this.keysOf(`folded`).has(this.keyOf(e))}toggle(e,t,n){if(!this.liveKeys.has(e))return;let r=t===`expanded`?this.state.expandedItems:this.state.foldedGroups,i=this.keysOf(t).has(e),a=n===void 0?!i:n;if(a===i)return;let o=a?[...r,e]:r.filter(t=>t!==e);return this.state=t===`expanded`?{expandedItems:o,foldedGroups:this.state.foldedGroups}:{expandedItems:this.state.expandedItems,foldedGroups:o},{flag:t,added:a?[e]:[],removed:a?[]:[e],all:new Set([e])}}}})))()}var Es,Ds,$,Os;function ks(){return(ks=e((()=>{Ts(),ys(),Es=e=>Q(e)?`group`:`item`,Ds=new WeakMap,$=e=>{let t=xs(e);if(typeof t==`object`&&t){let e=Ds.get(t);return e===void 0&&(e=Symbol(),Ds.set(t,e)),e}return t},Os=class extends Event{constructor(e,t){super(`visibilityChanged`,{bubbles:!1}),this.first=e,this.last=t}}})))()}var As,js,Ms;function Ns(){return(Ns=e((()=>{As=class{constructor(e){this.count=e.length,this.heights=Array.from(e),this.tree=Array(this.count+1).fill(0);for(let e=1;e<=this.count;e+=1)this.tree[e]=this.heights[e-1];for(let e=1;e<=this.count;e+=1){let t=e+(e&-e);t<=this.count&&(this.tree[t]+=this.tree[e])}}get size(){return this.count}get total(){return this.prefix(this.count)}prefix(e){let t=0;for(let n=Math.min(Math.max(Math.floor(e),0),this.count);n>0;n-=n&-n)t+=this.tree[n];return t}set(e,t){let n=Math.floor(e);if(n<0||n>=this.count)return;let r=t-this.heights[n];if(r!==0){this.heights[n]=t;for(let e=n+1;e<=this.count;e+=e&-e)this.tree[e]+=r}}indexAt(e){let t=0,n=e;for(let e=this.maxStep();e>0;e=Math.floor(e/2)){let r=t+e;r<=this.count&&this.tree[r]<=n&&(t=r,n-=this.tree[r])}return t}maxStep(){let e=1;for(;e*2<=this.count;)e*=2;return e}},js=class{constructor(e){this.keyOf=e.keyOf,this.estimateOf=e.estimateOf,this.measured=new Map}get(e){let t=this.measured.get(this.keyOf(e));return t===void 0?this.estimateOf(e):t}set(e,t){this.measured.set(this.keyOf(e),t)}invalidate(){this.measured.clear()}rebuild(e){let t=new Set;for(let n of e)t.add(this.keyOf(n));for(let e of this.measured.keys())t.has(e)||this.measured.delete(e)}},Ms=(e,t,n)=>t.prefix(n)-e.prefix(n)})))()}var Ps,Fs;function Is(){return(Is=e((()=>{O(),E(),Ps=e=>{let{item:t,index:n,renderFn:r}=e;return t==null||n==null||r==null?c:r(t,n)},Fs=class extends D(Ps,{useShadowDOM:!1}){connectedMoveCallback(){}},customElements.define(`cosmoz-grouped-list-row`,Fs)})))()}var Ls,Rs,zs,Bs,Vs,Hs;function Us(){return(Us=e((()=>{E(),Le(),Ie(),ks(),Ns(),Is(),Ls=e=>Object.freeze({get collected(){return e.collected},get applied(){return e.applied},get staleMeasuresDropped(){return e.staleMeasuresDropped},get measuredIndexes(){return new Set(e.measured)}}),Rs=.5,zs=6,Bs=e=>{let t=e.map(()=>!1),n=e.map(()=>-1),r=e.map(()=>1),i=-1;for(let t=0;t<e.length;t+=1){for(let i=0;i<t;i+=1)e[i]<e[t]&&r[i]+1>r[t]&&(r[t]=r[i]+1,n[t]=i);(i<0||r[t]>r[i])&&(i=t)}for(let e=i;e>=0;e=n[e])t[e]=!0;return t},Vs=class extends le{constructor(e){if(super(e),this.items=[],this.overscan=5,this.estimatedRowHeight=48,this.anchor=null,this.rows=[],this.bindings=[],this.placed=[],this.budget=0,this.heights=[],this.averages=new Map,this.counted=new Map,this.frameSeq=0,this.windowScroll=!1,this.ready=!1,this.firstIndex=0,this.lastIndex=-1,this.frameHandle=0,this.pinnedSlot=-1,this.measureMode=`ro`,this.pendingMeasures=[],this.syncMeasureQueued=!1,this.estimatesMoved=!1,this.tally={collected:0,applied:0,staleMeasuresDropped:0,measured:new Set},this.poolMetrics=Ls(this.tally),this.onScroll=()=>{this.scheduleFrame()},this.onResize=()=>{this.scheduleFrame()},this.onFocusOut=()=>{queueMicrotask(()=>{this.rows.findIndex(e=>e.matches(`:focus-within`))!==this.pinnedSlot&&this.sync()})},this.onResizeEntries=e=>{for(let t of e){let e=this.rows.findIndex(e=>e===t.target);if(e<0)continue;let n=this.bindings[e];if(n===void 0)continue;let r=t.borderBoxSize,i=r.length>0?r[0].blockSize:t.contentRect.height;i<=0||(this.pendingMeasures.push({slot:e,item:n.item,index:n.index,height:i}),this.tally.collected+=1)}this.scheduleFrame()},e.type!==ee.CHILD)throw Error(`recycleRows can only be used in child expressions`)}render(e){return ke}update(e,[t]){this.host===void 0&&(this.paramsScroller=t.scroller,this.install(e)),this.renderRow=t.renderRow,this.measureMode=t.measure??`ro`,this.overscan=Math.max(1,t.overscan??5);let n=t.estimatedRowHeight??48;n!==this.estimatedRowHeight&&(this.estimatesMoved=!0),this.estimatedRowHeight=n;let r=t.items??[];if(r!==this.items){let e=this.anchorAt();this.items=r,this.cache.rebuild(r),this.pruneCounts(r),this.rebuildModel(),this.applyReanchor(e)}return this.ensureReady()?(this.resizePool(),this.sync(),this.measureMode===`sync`&&this.queueSyncMeasure(),this.scheduleFrame(),ke):(this.scheduleFrame(),ke)}disconnected(){this.teardownListeners(),this.frameHandle!==0&&(cancelAnimationFrame(this.frameHandle),this.frameHandle=0)}reconnected(){this.setupListeners(),this.scheduleFrame()}install(e){if(this.host=e.parentNode,this.anchor=e.startNode,this.cache=new js({keyOf:$,estimateOf:e=>{let t=this.averages.get(Es(e));return t!==void 0&&t.count>0?t.sum/t.count:this.estimatedRowHeight}}),this.metrics=new As([]),this.host instanceof HTMLElement){let e=this.host;e.recycleRowsMetrics=this.poolMetrics}}findScroller(){if(this.paramsScroller!==void 0){this.scroller=this.paramsScroller;return}let e=this.host??null;for(;e!==null;){if(e instanceof Element){let t=getComputedStyle(e),n=t.overflow||t.overflowY;if(n!==``&&n!==`visible`){this.windowScroll=!(e instanceof HTMLElement),this.scroller=e instanceof HTMLElement?e:void 0;return}}e=e instanceof ShadowRoot?e.host:e.parentNode??null}this.windowScroll=!0}ensureReady(){return this.ready?!0:this.anchor?.isConnected??!1?(this.ready=!0,this.findScroller(),this.setupListeners(),!0):!1}setupListeners(){(this.scroller??window).addEventListener(`scroll`,this.onScroll,{passive:!0}),window.addEventListener(`resize`,this.onResize),this.host?.addEventListener(`focusout`,this.onFocusOut),this.ro=new ResizeObserver(this.onResizeEntries);for(let e of this.rows)this.ro.observe(e)}teardownListeners(){(this.scroller??window).removeEventListener(`scroll`,this.onScroll),window.removeEventListener(`resize`,this.onResize),this.host?.removeEventListener(`focusout`,this.onFocusOut),this.ro?.disconnect(),this.ro=void 0,this.pendingMeasures=[]}scheduleFrame(){this.frameHandle===0&&(this.frameHandle=requestAnimationFrame(()=>{if(this.frameHandle=0,!this.ensureReady())return;this.frameSeq+=1,this.flushMeasures();let e=this.anchorAt();this.refitEstimates(),e!==void 0&&this.measuredEarlier(e.key)&&this.applyReanchor(e),this.resizePool(),this.sync()}))}measuredEarlier(e){let t=this.counted.get(e);return t!==void 0&&t.frame<this.frameSeq}anchorAt(){let e=this.metrics.indexAt(this.scrollPos());if(e>=this.items.length)return;let t=this.items[e];return{key:$(t),index:e,top:this.metrics.prefix(e)}}applyReanchor(e){if(e===void 0||!this.isBound(e))return;let t=this.indexOfAnchor(e);if(t<0)return;let n=Ms({prefix:()=>e.top},this.metrics,t);n!==0&&this.setScroll(this.scrollPos()+n)}indexOfAnchor(e){return e.index<this.items.length&&$(this.items[e.index])===e.key?e.index:this.items.findIndex(t=>$(t)===e.key)}isBound(e){return this.bindings.some(t=>t!==void 0&&$(t.item)===e.key)}flushMeasures(){if(this.pendingMeasures.length===0)return;let e=this.pendingMeasures;this.pendingMeasures=[];for(let t of e){let e=this.bindings[t.slot];if(e===void 0||e.item!==t.item||e.index!==t.index||t.index>=this.items.length){this.tally.staleMeasuresDropped+=1;continue}let n=this.heights[t.index],r=t.height-n,i=this.metrics.prefix(t.index)+Math.min(n,t.height);this.applyMeasure(t.item,t.index,t.height),r!==0&&i<this.scrollPos()&&this.setScroll(this.scrollPos()+r)}}applyMeasure(e,t,n){this.cache.set(e,n),this.countMeasurement(e,n),this.heights[t]=n,this.metrics.set(t,n),this.tally.applied+=1,this.tally.measured.add(t)}queueSyncMeasure(){if(this.syncMeasureQueued)return;this.syncMeasureQueued=!0;let e=zs,t=()=>{if(e>0){--e,queueMicrotask(t);return}if(this.syncMeasureQueued=!1,!this.ready||this.measureMode!==`sync`)return;let n=this.anchorAt();this.measureActive(),this.refitEstimates(),this.applyReanchor(n),this.sync()};queueMicrotask(t)}measureActive(){let e=[];for(let t=0;t<this.rows.length;t+=1){let n=this.bindings[t];if(n===void 0)continue;let r=this.rows[t].offsetHeight;r<=0||e.push({item:n.item,index:n.index,height:r})}for(let t of e)this.applyMeasure(t.item,t.index,t.height)}countMeasurement(e,t){let n=$(e),r=Es(e),i=this.counted.get(n),a=this.averages.get(r)??{sum:0,count:0},o=a.count>0?a.sum/a.count:this.estimatedRowHeight;i===void 0?(a.sum+=t,a.count+=1):a.sum+=t-i.height,this.counted.set(n,{kind:r,height:t,frame:this.frameSeq}),this.averages.set(r,a),Math.abs(a.sum/a.count-o)>=Rs&&(this.estimatesMoved=!0)}refitEstimates(){this.estimatesMoved&&(this.estimatesMoved=!1,this.rebuildModel())}pruneCounts(e){let t=new Set;for(let n of e)t.add($(n));for(let[e,n]of this.counted){if(t.has(e))continue;let r=this.averages.get(n.kind);r!==void 0&&(r.sum-=n.height,--r.count),this.counted.delete(e)}}rebuildModel(){this.heights=this.items.map(e=>this.cache.get(e)),this.metrics=new As(this.heights)}resizePool(){this.budget=Math.max(this.budget,this.capacity());let e=Math.min(this.budget,this.items.length),t=this.insertTarget();if(e>0&&this.spacer===void 0){let e=document.createElement(`div`);e.className=`row-pool-spacer`,e.style.cssText=`flex:none`,t.insertBefore(e,this.anchor),this.spacer=e}for(;this.rows.length<e;){let e=document.createElement(`cosmoz-grouped-list-row`);e.style.cssText=`position:absolute;top:0;left:0;right:0;will-change:transform`,t.insertBefore(e,this.anchor),this.rows.push(e),this.bindings.push(void 0),this.placed.push(NaN),this.ro?.observe(e)}for(;this.rows.length>e;)this.dropRow()}dropRow(){let e=this.rows.length-1;e===this.pinnedSlot&&(e=this.rows.findIndex((e,t)=>t!==this.pinnedSlot)),!(e<0)&&(this.ro?.unobserve(this.rows[e]),this.rows[e].remove(),this.rows.splice(e,1),this.bindings.splice(e,1),this.placed.splice(e,1),this.pinnedSlot>e&&--this.pinnedSlot)}insertTarget(){return this.anchor?.parentNode??this.host}capacity(){return Math.ceil(this.viewportHeight()/20)+2*this.overscan+1}viewportHeight(){return this.windowScroll?window.innerHeight:this.scroller?.clientHeight??window.innerHeight}scrollPos(){return this.windowScroll?window.scrollY:this.scroller?.scrollTop??window.scrollY}setScroll(e){this.windowScroll?window.scrollTo(window.scrollX,e):this.scroller.scrollTop=e}sync(){let{items:e,rows:t,bindings:n}=this,r=e.length,i=t.length;if(i===0){this.emitVisibility(0,-1);return}this.refreshPin();let a=this.pinnedSlot,o=Math.min(this.metrics.indexAt(this.scrollPos()),Math.max(0,r-1)),s=Math.min(this.metrics.indexAt(this.scrollPos()+this.viewportHeight()-1),r-1),c=Math.min(Math.max(0,s-o+1)+2*this.overscan,r,i),l=Math.min(Math.max(0,o-this.overscan),Math.max(0,r-c)),u=Math.min(l+c,r),d=Math.min(l+i,r),f=this.ghostIndex(l,u),p=new Set,m=new Set;for(let e=l;e<u;e+=1)e!==f&&m.add(e%i);for(let t=l;t<u;t+=1){if(t===f)continue;let n=t%i;(n===a||p.has(n))&&(n=this.escapeSlot(m,p),n<0)||(p.add(n),this.bindSlot(n,e[t],t))}a>=0&&p.add(a);let h=new Map;for(let e=u;e<d;e+=1)h.set(e%i,e);for(let t=0;t<i;t+=1){if(p.has(t))continue;let r=n[t];if(r!==void 0&&this.isLive(r)){this.bindSlot(t,r.item,r.index);continue}let i=h.get(t);this.bindSlot(t,i===void 0?void 0:e[i],i??-1)}for(let e=0;e<i;e+=1)this.applyPark(e,l,u),this.place(e);this.orderRows(l,u),this.spacer.style.height=`${this.metrics.total}px`,this.emitVisibility(l,u-1)}isLive(e){return e.index>=0&&e.index<this.items.length&&this.items[e.index]===e.item&&e.index%this.rows.length===this.bindings.indexOf(e)}escapeSlot(e,t){let n=this.rows.length;for(let r=0;r<n;r+=1)if(r!==this.pinnedSlot&&!t.has(r)&&!e.has(r)&&this.bindings[r]===void 0)return r;for(let r=0;r<n;r+=1)if(r!==this.pinnedSlot&&!t.has(r)&&!e.has(r))return r;return-1}refreshPin(){let e=this.rows.findIndex(e=>e.matches(`:focus-within`));if(e===this.pinnedSlot){this.markStale(e);return}let t=this.pinnedSlot;this.pinnedSlot=e,t>=0&&this.releaseRow(t),this.markStale(e)}releaseRow(e){let t=this.bindings[e];if(this.setStale(this.rows[e],!1),t===void 0)return;let n=$(t.item),r=this.items.findIndex(e=>$(e)===n);this.bindSlot(e,r<0?void 0:this.items[r],r)}markStale(e){if(e<0)return;let t=this.bindings[e];this.setStale(this.rows[e],t!==void 0&&!this.isCurrent(t))}setStale(e,t){e.hasAttribute(`data-stale-item`)!==t&&e.toggleAttribute(`data-stale-item`,t)}isCurrent(e){return this.items[e.index]===e.item}ghostIndex(e,t){let n=this.pinnedSlot;if(n<0)return-1;let r=this.bindings[n];return r===void 0?-1:r.index>=e&&r.index<t?r.index:-1}isParked(e,t,n){if(e===this.pinnedSlot)return!1;let r=this.bindings[e];if(r===void 0||r.index<t||r.index>=n)return!0;let i=this.metrics.prefix(r.index);return i<0||i>=this.metrics.total}applyPark(e,t,n){let r=this.isParked(e,t,n),i=this.rows[e];i.hasAttribute(`inert`)!==r&&i.toggleAttribute(`inert`,r);let a=r?`hidden`:``;i.style.visibility!==a&&(i.style.visibility=a),i.hasAttribute(`aria-hidden`)!==r&&i.toggleAttribute(`aria-hidden`,r)}rowOrder(e,t){let n=[],r=[];for(let i=0;i<this.rows.length;i+=1)(this.isParked(i,e,t)?r:n).push(i);return n.sort((e,t)=>this.bindings[e].index-this.bindings[t].index),[...n,...r].map(e=>this.rows[e])}orderRows(e,t){let n=this.rowOrder(e,t),r=this.rows[0].parentNode;if(r===null)return;let i=new Map,a=0;for(let e of Array.from(r.childNodes)){let t=this.rows.find(t=>t===e);t!==void 0&&(i.set(t,a),a+=1)}let o=Bs(n.map(e=>i.get(e)??-1)),s=this.anchor;for(let e=n.length-1;e>=0;--e){let t=n[e];o[e]||this.moveRowBefore(t,s,r),s=t}}moveRowBefore(e,t,n){t!==e&&e.parentNode===n&&t.parentNode===n&&(typeof n.moveBefore==`function`?n.moveBefore(e,t):e.matches(`:focus-within`)||n.insertBefore(e,t))}releaseItem(e,t){for(let n=0;n<this.bindings.length;n+=1)n!==t&&n!==this.pinnedSlot&&this.bindings[n]?.item===e&&this.bindSlot(n,void 0,-1)}bindSlot(e,t,n){let r=this.rows[e],i=this.bindings[e],a=n>0?this.items[n-1]:null;if(t===void 0){if(i===void 0)return;this.bindings[e]=void 0,r.item=void 0,r.index=void 0}else this.releaseItem(t,e),(i===void 0||i.item!==t||i.index!==n||i.renderFn!==this.renderRow||i.renderCtx!==a)&&(this.bindings[e]={item:t,index:n,renderFn:this.renderRow,renderCtx:a},r.item=t,r.index=n,r.renderFn=this.renderRow,r.renderCtx=a,this.ro?.unobserve(r),this.ro?.observe(r))}place(e){let t=this.bindings[e];if(t===void 0)return;let n=this.metrics.prefix(t.index);n!==this.placed[e]&&(this.placed[e]=n,this.rows[e].style.transform=`translate3d(0, ${n}px, 0)`)}emitVisibility(e,t){(e!==this.firstIndex||t!==this.lastIndex)&&(this.firstIndex=e,this.lastIndex=t,this.host.dispatchEvent(new Os(e,t)))}},Hs=w(Vs)})))()}var Ws;function Gs(){return(Gs=e((()=>{O(),Ts(),ys(),Ws=e=>{let[t]=_(()=>new ws),[n,r]=_();return t.setItems(e()),{toggleFold:d((n,i)=>{if(!Q(n))return;t.setItems(e());let a=t.toggle(t.keyOf(n),`folded`,i);return a!==void 0&&r(a),a},[]),toggleCollapse:d((n,i)=>{if(Q(n))return;t.setItems(e());let a=t.toggle(t.keyOf(n),`expanded`,i===void 0?void 0:!i);return a!==void 0&&r(a),a},[]),isExpanded:d(e=>t.isExpanded(e),[]),isFolded:d(e=>t.isFolded(e),[]),keyOf:d(e=>t.keyOf(e),[]),stateChange:n}}})))()}var Ks,qs,Js,Ys,Xs,Zs,Qs;function $s(){return($s=e((()=>{O(),Z(),Ts(),ys(),Ks=e=>Q(e)&&e.items?e.items:[e],qs=(e,t)=>{let n=new Set,r=new Map,i=t=>{n.add(t);let i=e.keyOf(t);r.has(i)||r.set(i,t)};for(let e of t){i(e);for(let t of Q(e)?e.items??[]:[])typeof t==`object`&&t&&i(t)}return[n,r]},Js=(e,t)=>{let n=e.dataOf?e.dataOf():e.data;if(!Array.isArray(n)||n.length===0&&!e.seenData)return t;if(e.seenData=!0,e.liveByKey===void 0||e.liveFor!==n){let[t,r]=qs(e,n);e.liveRefs=t,e.liveByKey=r,e.liveFor=n}return e.liveRefs.has(t)?t:e.liveByKey.get(e.keyOf(t))},Ys=(e,t,n)=>{let r=t.map(e),i=n.map(e);return{flag:`selected`,added:r,removed:i,all:new Set([...r,...i])}},Xs=(e,t,n)=>{if(e===t)return;if(e===X||t===X)return Ss(`selected`);let r=new Set(e),i=new Set(t),a=t.filter(e=>!r.has(e)),o=e.filter(e=>!i.has(e));if(a.length===0&&o.length===0)return;let s=a.map(n),c=o.map(n);return{flag:`selected`,added:s,removed:c,all:new Set([...s,...c])}},Zs=(e,t,n)=>{let{pending:r,selectedItems:i}=e;if(r.length===0)return Xs(i,t,n);let a=[],o=[],s=new Set;for(let e of r){if(e.allItems)return e;for(let t of e.added)a.push(t),s.add(t);for(let t of e.removed)o.push(t),s.add(t)}return Array.isArray(i)&&Array.isArray(t)&&a.length-o.length===t.length-i.length?{flag:`selected`,added:a,removed:o,all:s}:Xs(i,t,n)},Qs=({compareItemsFn:e,data:t,flatData:r,keyOf:i=xs,dataOf:a})=>{let[o,s]=n(`selectedItems`,()=>[]),c=S(()=>({selectedItems:o,data:t,flatData:r,compareItemsFn:e,keyOf:i,dataOf:a,lastSelection:void 0,pending:[],change:void 0,liveRefs:void 0,liveByKey:void 0,liveFor:void 0,seenData:!1}),[]);c.selectedItems!==o&&(c.change=Zs(c,o,i),c.pending=[]),c.selectedItems=o,c.data=t,c.seenData=c.seenData||Array.isArray(t)&&t.length>0,c.flatData=r,c.compareItemsFn=e,c.keyOf=i,c.dataOf=a;let u=d(e=>{let t=c.selectedItems;return t===X||t.includes(e)},[]),f=d(e=>c.selectedItems===X||(e.items?.every(u)??!1),[u]),p=d(e=>u(e)||Q(e)&&f(e),[u,f]),m=d(e=>{let t=Js(c,e);if(t===void 0)return;let n=Ks(t),r=c.selectedItems;if(r!==X){let e=n.filter(e=>!r.includes(e));e.length>0&&c.pending.push(Ys(c.keyOf,e,[]))}s(e=>e===X?e:[...e,...n.filter(t=>!e.includes(t))]),c.lastSelection=e},[]),h=d(e=>{let t=Js(c,e);if(t===void 0)return;let n=Ks(t),r=c.selectedItems;if(r===X)c.pending.push(Ss(`selected`));else{let e=n.filter(e=>r.includes(e));e.length>0&&c.pending.push(Ys(c.keyOf,[],e))}s(e=>e===X?(c.flatData??[]).filter(e=>!Q(e)).filter(e=>!n.includes(e)):e.filter(e=>!n.includes(e))),c.lastSelection=e},[]),g=d(e=>{let t=Js(c,e);t!==void 0&&(c.pending.push(Ss(`selected`)),s(Ks(t).slice()),c.lastSelection=e)},[]),_=d(()=>{c.pending.push(Ss(`selected`)),s(c.data.flatMap(e=>Ks(e))),c.lastSelection=void 0},[]),v=d(()=>{let e=c.selectedItems;(e===X||e.length>0)&&c.pending.push(Ss(`selected`)),s([]),c.lastSelection=void 0},[]),y=d((e,t=!p(e))=>t?m(e):h(e),[p,m,h]),b=d((e,t)=>{let{flatData:n,compareItemsFn:r,lastSelection:i}=c;if(!n)return;let a=Js(c,e);if(a===void 0)return;let o=i?n.findIndex(e=>r(e,i)):-1;if(o<0)return y(a,t);let[s,l]=[o,n.indexOf(a)].sort((e,t)=>e-t);n.slice(s,l+1).forEach((e,n,r)=>{n>0&&n<r.length-1&&Q(e)||y(e,t)}),c.lastSelection=a},[y]);return l(()=>s(t=>t!==X&&t.length>0&&r?r.filter(n=>t.find(t=>e(n,t))):t),[r]),{selectedItems:o,selectionChange:c.change,isItemSelected:u,isGroupSelected:f,isSelected:p,select:m,deselect:h,selectOnly:g,selectAll:_,deselectAll:v,toggleSelect:y,toggleSelectTo:b}}})))()}var ec,tc,nc,rc;function ic(){return(ic=e((()=>{i(),O(),Us(),Gs(),$s(),ys(),ec={host:{position:`relative`,display:`flex`,flexDirection:`column`}},tc=(e,t,n)=>{if(n.allItems||n.all.has(t(e)))return!0;if(Q(e))return(e.items??[]).some(e=>n.all.has(t(e)));let r=hs(e);return r!==void 0&&n.all.has(t(r))},nc=e=>{let{data:t,renderItem:n,renderGroup:r,displayEmptyGroups:i,compareItemsFn:a=vs}=e,{toggleFold:o,toggleCollapse:s,isExpanded:c,isFolded:l,keyOf:u,stateChange:f}=Ws(()=>e.data),p=S(()=>_s(t,i,l),[t,i,f]),m=d(t=>{for(let n of e.querySelectorAll(`cosmoz-grouped-list-row`)){if(n.closest(`cosmoz-grouped-list`)!==e)continue;let r=n.item;r!=null&&tc(r,u,t)&&(n.rev=t)}},[u]),h=d((e,t)=>{let n=o(e,t);return n!==void 0&&m(n),n},[o,m]),g=d((e,t)=>{let n=s(e,t);return n!==void 0&&m(n),n},[s,m]),{selectionChange:_,isItemSelected:v,isGroupSelected:y,isSelected:x,select:C,deselect:w,selectOnly:ee,selectAll:te,deselectAll:ne,toggleSelect:T,toggleSelectTo:re}=Qs({compareItemsFn:a,data:t,flatData:p,keyOf:u,dataOf:()=>e.data});b(()=>{_!==void 0&&m(_)},[_,m]);let ie=d((e,t)=>Q(e)?r(e,t,{selected:y(e),folded:l(e),toggleSelect:t=>T(e,typeof t==`boolean`?t:void 0),toggleFold:()=>h(e)}):n(e,t,{selected:v(e),expanded:c(e),toggleSelect:t=>T(e,typeof t==`boolean`?t:void 0),toggleCollapse:()=>g(e)}),[n,r]);b(()=>{Object.assign(e.style,ec.host)},[]);let E={toggleFold:h,toggleCollapse:g,isItemSelected:v,isGroupSelected:y,isSelected:x,select:C,deselect:w,selectOnly:ee,selectAll:te,deselectAll:ne,toggleSelect:T,toggleSelectTo:re};return Fe(E,Object.values(E)),{renderRow:ie,flatData:p}},rc=({renderRow:e,flatData:t})=>Hs({items:t,renderRow:e})})))()}var ac;function oc(){return(oc=e((()=>{O(),ic(),ac=e=>rc(nc(e)),customElements.define(`cosmoz-grouped-list`,D(ac,{useShadowDOM:!1}))})))()}function sc(){return(sc=e((()=>{oc()})))()}var cc,lc,uc;function dc(){return(dc=e((()=>{Xe(),Ut(),bi(),Si(),Gi(),Xi(),$i(),O(),Je(),E(),Ye(),Ne(),na(),ma(),ga(),xa(),ps(),Z(),sc(),Oo(),Po(),cc=e=>window.ShadyCSS?.ApplyShim?.transformCssText?.(e)||e,lc=e=>{let{header:t,list:n,footer:r}=fs(e),i=n.loading&&n.processedItems.length>0,a=r.selectedItems===X||r.selectedItems.length>0;return p`
		<style>
			${ae([],()=>cc(ta))}
		</style>

		<div
			class=${ft({mainContainer:!0,"has-selection":a})}
		>
			${ha(t)}
			<div
				class=${ft({tableContent:!0,"has-spinner":i})}
				id="tableContent"
			>
				${ba(t,n)}
			</div>
			${pa(r)}
		</div>
		${n.renderRowMenu()}

		<div id="columns">
			<slot id="columnsSlot"></slot>
		</div>
	`},customElements.define(`cosmoz-omnitable`,D(lc,{observedAttributes:[`hash-param`,`sort-on`,`group-on`,`descending`,`group-on-descending`,`hide-select-all`,`settings-id`,`no-local`,`no-local-sort`,`no-local-filter`,`disabled-filtering`,`loading`,`mini-breakpoint`,`compact`,`inline`,`enable-select-all`]})),uc=`
	<slot name="actions" slot="actions"></slot>
`,p(Object.assign([uc],{raw:[uc]})),Ge(Object.assign([uc],{raw:[uc]}))})))()}var fc,pc,mc,hc,gc;function _c(){return(_c=e((()=>{E(),at(),gt(),kt(),dc(),Et(),fc={title:`Components/ComsmozOmnitableFullDemo`,component:`cosmoz-omnitable`,tags:[`autodocs`],args:{loading:!1,locale:`en`,sortOn:``,groupOn:``,descending:!1,groupOnDescending:!1,hashParam:``,settingsId:``,selectedItems:[],disabledFiltering:!1,enableSelectAll:!1,allItemsCount:1e4},argTypes:{loading:{control:`boolean`,description:`Show loading state`,table:{defaultValue:{summary:`false`}}},locale:{control:`select`,options:[`en`,`fr`,`sv`],description:`Language locale`,table:{defaultValue:{summary:`en`}}},selectedItems:{control:`object`,description:`Show selected items`},allItemsCount:{control:`number`,description:`Total number of items`},data:{control:`object`,description:`Show specified items`},sortOn:{control:`text`,description:`Column property name to sort on (e.g., "amount", "date", "id")`},groupOn:{control:`text`,description:`Column property name to group on (e.g., "amount", "date", "id")`},descending:{control:`boolean`,description:`Sort on descending`},groupOnDescending:{control:`boolean`,description:`Group on descending`},hashParam:{control:`text`,description:`Hash parameter for URL state management`},settingsId:{control:`text`,description:`ID for storing table settings`},disabledFiltering:{control:`boolean`,description:`Disable filter inputs in all column headers`,table:{defaultValue:{summary:`false`}}}},render:e=>p`
            <style>
                cosmoz-omnitable {
                    min-height: 400px;
                }
            </style>

            <cosmoz-omnitable
                id="omnitable"
                .loading=${e.loading}
                .data=${e.data}
                .selectedItems=${e.selectedItems}
                .allItemsCount=${e.allItemsCount}
                hash-param=${e.hashParam}
                sort-on=${e.sortOn}
                group-on=${e.groupOn}
                .descending=${e.descending}
                .group-on-descending=${e.groupOnDescending}
                settings-id=${e.settingsId}
                ?disabled-filtering=${e.disabledFiltering}
                ?enable-select-all=${e.enableSelectAll}
            >
                <cosmoz-omnitable-column
                    priority="-1"
                    title="Name"
                    name="name"
                    value-path="name"
                    flex="2"
                >
                </cosmoz-omnitable-column>

                <cosmoz-omnitable-column-amount
                    title="Amount"
                    name="amount"
                    value-path="amount"
                    locale=${e.locale}
                    rates='{"EUR": 1, "USD":0.8169982616, "AUD":0.6529827192, "SEK": 0.1019271438}'
                ></cosmoz-omnitable-column-amount>

                <cosmoz-omnitable-column-date
                    title="Date"
                    name="date"
                    value-path="date"
                    locale=${e.locale}
                ></cosmoz-omnitable-column-date>

                <cosmoz-omnitable-column-autocomplete
                    flex="0"
                    width="40px"
                    title="Id"
                    name="id"
                    value-path="id"
                ></cosmoz-omnitable-column-autocomplete>

                <cosmoz-omnitable-column-boolean
                    title="Boolean"
                    name="bool"
                    value-path="bool"
                    true-label="Yes"
                    false-label="No"
                ></cosmoz-omnitable-column-boolean>

                <cosmoz-omnitable-column-autocomplete
                    title="Group"
                    name="group"
                    value-path="group"
                    flex="0"
                    width="125px"
                ></cosmoz-omnitable-column-autocomplete>

                <cosmoz-omnitable-column-autocomplete
                    title="Object"
                    name="object"
                    value-path="object"
                    value-property="value"
                    text-property="label"
                    flex="0"
                    width="125px"
                    empty-label="None"
                    empty-value="nada"
                ></cosmoz-omnitable-column-autocomplete>

                <cosmoz-omnitable-column-autocomplete-excluding
                    title="Categories"
                    name="categories"
                    value-path="categories"
                    value-property="value"
                    text-property="label"
                    width="150px"
                    empty-label="None"
                    empty-value="nada"
                ></cosmoz-omnitable-column-autocomplete-excluding>

                <cosmoz-omnitable-column-date
                    title="DateJSON"
                    name="datejson"
                    value-path="dateJSON"
                    locale=${e.locale}
                ></cosmoz-omnitable-column-date>

                <cosmoz-omnitable-column-time
                    title="Time"
                    name="time"
                    value-path="date"
                    locale=${e.locale}
                ></cosmoz-omnitable-column-time>

                <cosmoz-omnitable-column-datetime
                    title="Datetime"
                    name="datetime"
                    value-path="date"
                    locale=${e.locale}
                ></cosmoz-omnitable-column-datetime>

                <cosmoz-omnitable-column-list
                    title="List"
                    name="list"
                    value-path="list"
                ></cosmoz-omnitable-column-list>

                <cosmoz-omnitable-column-list-horizontal
                    title="Object list"
                    name="objectList"
                    value-path="objectList"
                    value-property="value"
                    text-property="name"
                ></cosmoz-omnitable-column-list-horizontal>

                <cosmoz-omnitable-column
                    title="Sub-property"
                    name="sub-property"
                    value-path="sub.subProp"
                ></cosmoz-omnitable-column>

                <cosmoz-omnitable-column
                    title="Custom template"
                    name="custom-name"
                    value-path="name"
                ></cosmoz-omnitable-column>

                <cosmoz-omnitable-column-number
                    title="Value"
                    name="value"
                    value-path="value"
                    locale=${e.locale}
                    priority="1"
                ></cosmoz-omnitable-column-number>

                <cosmoz-button slot="actions">
                    ${st({styles:`vertical-align: middle; fill: currentColor;`})}
                    <span>Remove items</span>
                </cosmoz-button>
            </cosmoz-omnitable>
        `,play:async()=>{console.log(`Current hash:`,window.location.hash)}},pc={args:{data:Dt(10,10,10)}},mc={args:{data:Dt(2,2,10)}},hc={args:{data:[]}},gc=[`TableWithLargeData`,`TableWithSmallData`,`TableWithNoData`],pc.parameters={...pc.parameters,docs:{...pc.parameters?.docs,source:{originalSource:`{
  args: {
    data: generateTableDemoData(10, 10, 10)
  }
}`,...pc.parameters?.docs?.source}}},mc.parameters={...mc.parameters,docs:{...mc.parameters?.docs,source:{originalSource:`{
  args: {
    data: generateTableDemoData(2, 2, 10)
  }
}`,...mc.parameters?.docs?.source}}},hc.parameters={...hc.parameters,docs:{...hc.parameters?.docs,source:{originalSource:`{
  args: {
    data: []
  }
}`,...hc.parameters?.docs?.source}}}})))()}_c();export{pc as TableWithLargeData,hc as TableWithNoData,mc as TableWithSmallData,gc as __namedExportsOrder,fc as default};