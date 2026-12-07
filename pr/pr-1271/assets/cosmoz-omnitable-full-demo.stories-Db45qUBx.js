import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{A as t,At as n,Bt as r,Dt as i,E as a,G as o,Gt as s,Ht as c,I as l,It as u,Jt as d,Kt as f,Mt as p,O as m,P as h,Pt as g,Q as _,R as v,Rt as y,S as b,T as x,U as S,Ut as ee,V as te,X as C,Yt as w,Z as ne,_t as re,a as T,at as E,b as ie,bt as ae,ct as oe,d as se,dt as ce,et as le,f as ue,ft as de,g as fe,gt as pe,h as me,ht as he,i as ge,it as _e,kt as ve,l as ye,lt as be,m as xe,mt as Se,n as D,nt as Ce,o as we,ot as Te,p as Ee,pt as De,q as Oe,r as O,rt as ke,st as Ae,tt as je,u as k,ut as Me,vt as A,w as j,x as M,y as Ne,yt as N,z as Pe}from"./iframe-DrW1CtY6.js";import{A as Fe,B as P,C as Ie,D as Le,E as Re,F,G as ze,H as Be,I as Ve,J as He,K as Ue,L as We,M as Ge,N as Ke,O as qe,P as I,R as Je,S as Ye,T as Xe,U as Ze,V as L,W as Qe,X as $e,Y as et,Z as tt,_ as nt,a as rt,d as it,f as at,g as ot,h as st,j as ct,k as lt,l as ut,m as dt,n as ft,r as pt,s as mt,t as ht,u as gt,v as _t,w as vt,x as yt,y as bt,z as xt}from"./dist-BFY23IL8.js";import{n as St,t as Ct}from"./table-demo-helper-Dj0p9yas.js";var wt;function Tt(){return(Tt=e((()=>{A(),wt=()=>d`<style>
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
</style>`,customElements.define(`cz-spinner`,N(wt))})))()}var Et,Dt;function R(){return(R=e((()=>{h(),ce(),oe(),A(),Et=de`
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
`,Dt=()=>d`
	<style>
		${Et}
	</style>
	${v({className:`icon`,width:`18`,height:`18`})}
`,customElements.define(`cosmoz-clear-button`,N(Dt))})))()}var z,Ot,kt,At,jt,B;function V(){return(V=e((()=>{L(),z=({valuePath:e},t)=>P(t,e),Ot=z,kt=z,At=({valuePath:e},t)=>n=>{let r=P(n,e);return r!=null&&r.toString().toLowerCase().trim().includes(t.toLowerCase().trim())},jt=(e,t)=>t===``||t==null?null:t,B=e=>class extends e{static get properties(){return{isOmnitableColumn:{type:Boolean,value:!0},title:{type:String},valuePath:{type:String,notify:!0},values:{type:Array,notify:!0},filter:{type:Object},noLocalFilter:{type:Boolean},disabled:{type:Boolean,value:!1,notify:!0},editable:{type:Boolean,notify:!0},loading:{type:Boolean,value:!1,notify:!0},externalValues:{type:Boolean,value:!1,notify:!0},name:{type:String},sortOn:{type:String},groupOn:{type:String},noSort:{type:Boolean,value:!1},disabledFiltering:{type:Boolean,value:!1},width:{type:String,value:`75px`},minWidth:{type:String,value:`40px`},flex:{type:String,value:`1`},cellClass:{type:String,value:`default-cell`},headerCellClass:{type:String,value:`default-header-cell`},priority:{type:Number,value:0},hidden:{type:Boolean,notify:!0},align:{type:String,value:`left`},headerAlign:{type:String,value:null},renderHeader:{type:Function},renderCell:{type:Function},renderEditCell:{type:Function},renderGroup:{type:Function},mini:{type:Number,value:null},renderMini:{type:Function}}}static get observers(){return[`notifyFilterChange(filter)`]}notifyFilterChange(e){this.__ownChange||this.dispatchEvent(new CustomEvent(`legacy-filter-changed`,{detail:{name:this.name,state:this.legacyFilterToState(e)},bubbles:!0}))}legacyFilterToState(e){return{filter:e}}getFilterFn(){}getString(e,t){return z(e,t)}toXlsxValue(e,t){return Ot(e,t)}cellTitleFn(e,t){return this.getString(e,t)}headerTitleFn(e){return e.title}serializeFilter(e,t){return jt(e,t)}deserializeFilter(e,t){if(t==null)return null;if(typeof t==`string`)try{return window.decodeURIComponent(t)}catch{return null}return t}getComparableValue(e,t){return kt(e,t)}computeSource(e,t){return t}_propertiesChanged(e,t,n){super._propertiesChanged(e,t,n),this.dispatchEvent(new CustomEvent(`cosmoz-column-prop-changed`,{bubbles:!0}))}}})))()}var Mt,Nt,Pt,Ft,It,Lt,Rt;function zt(){return(zt=e((()=>{M(),R(),F(),w(),V(),Mt=e=>t=>e(n=>{if(n.inputValue===void 0&&t.target.value===``)return n;clearTimeout(n.t);let r=setTimeout(()=>e(e=>({...e,filter:e.inputValue})),1e3);return{...n,inputValue:t.target.value,t:r}}),Nt=e=>()=>e(e=>({...e,filter:e.inputValue})),Pt=e=>t=>{t.keyCode===13&&(t.preventDefault(),e(e=>({...e,filter:e.inputValue})))},Ft=e=>t=>e(e=>({...e,headerFocused:t.detail.value})),It=e=>()=>e(e=>({...e,filter:null,inputValue:null})),Lt=e=>e!=null&&e!==``,Rt=class extends B(I){static get properties(){return{minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},inputValue:{type:Object,notify:!0}}}getFilterFn(e,t){if(t!=null&&t!==``)return At(e,t)}renderCell(e,{item:t}){return d`<span class="default-column">${z(e,t)}</span>`}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${z(e,t)}
		></cosmoz-input>`}renderHeader(e,{filter:t,inputValue:n,headerFocused:r},i){return d`<cosmoz-input
			variant="inline"
			label=${e.title}
			?disabled=${e.disabledFiltering}
			.value=${n??t}
			@value-changed=${Mt(i)}
			focused=${r}
			@focused-changed=${Ft(i)}
			@keydown=${Pt(i)}
			@blur=${Nt(i)}
		>
			${C(!e.disabledFiltering,()=>d`<cosmoz-clear-button
						suffix
						slot="suffix"
						?visible=${Lt(t)}
						light
						@click=${It(i)}
					></cosmoz-clear-button>`)}
		</cosmoz-input>`}legacyFilterToState(e){return{filter:e,inputValue:e}}},customElements.define(`cosmoz-omnitable-column`,Rt)})))()}var Bt,Vt,Ht;function H(){return(H=e((()=>{M(),A(),w(),Bt=[`label`,`value`,`slot`,`always-float-label`,`disabled`,`variant`],Vt=ee`
	${m}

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
`,Ht=e=>{let{label:n,value:r,slot:i}=e;e.toggleAttribute(`has-value`,!!r);let a=d`<div
		id="input"
		part="input"
		role="button"
		class="control"
		slot=${i}
	>
		${r||``}
	</div>`;return t(a,{label:n})},customElements.define(`cosmoz-omnitable-dropdown-input`,N(Ht,{observedAttributes:Bt,styleSheets:[Vt]}))})))()}var Ut;function Wt(){return(Wt=e((()=>{Qe(),w(),Ge(),H(),Ut=({title:e,tooltip:t=``,filterText:n=``,onOpenedChanged:r,content:i,align:a=`left`,externalValues:o=null})=>{let s={filtered:!!n,...o!=null&&{[`external-values-${o}`]:!0}};return d`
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
			class=${ct({...s,dropdown:!0})}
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
	`}})))()}var Gt,Kt;function qt(){return(qt=e((()=>{E(),Je(),Fe(),Le(),Gt=e=>e?typeof e.close==`function`||e.matches(`cosmoz-dropdown`)?e:Gt(e.parentElement):null,Kt=e=>class extends e{static get properties(){return{disabled:{type:Boolean,value:!1},filter:{type:Object,notify:!0},values:{type:Array,value(){return[]}},headerFocused:{type:Boolean,notify:!0},min:{type:Number,value:null},max:{type:Number,value:null},limits:{type:Function},autoupdate:{type:String,value:!0},locale:{type:String,value:null},align:{type:String,value:`left`},_filterInput:{type:Object,value(){return{min:null,max:null}}},_range:{type:Object,computed:`_computeRange(values.*)`},_limit:{type:Object,computed:`_computeLimit(_range, _filterInput.*, min, max)`,value(){return{}}},_tooltip:{type:String,computed:`_computeTooltip(title, _filterText)`},_fromClasses:{type:String,computed:`_computeInputClasses(_filterInput.min)`},_toClasses:{type:String,computed:`_computeInputClasses(_filterInput.max)`}}}static get observers(){return[`_filterInputChanged(_filterInput.*, autoupdate)`,`_filterChanged(filter.*)`,`_updateLimits(limits, headerFocused)`]}disconnectedCallback(){this._limitInputDebouncer&&this._limitInputDebouncer.cancel(),super.disconnectedCallback()}_computeInputClasses(e){return e!=null&&e!==``?`has-value`:``}toNumber(e,t,n){if(e==null||e===``)return;let r=typeof e==`number`?e:Number(e);if(Number.isNaN(r))return;if(n==null||t==null)return r;let i=this.toNumber(t);return i==null?r:n(r,i)}toValue(){return this.toNumber.apply(this,arguments)}getComparableValue(e,t){if(e==null)return;let n=e;return t!=null&&(n=this.get(t,e)),this.toValue(n)}renderValue(){}getInputString(e,t=this.valuePath){let n=this.toValue(this.get(t,e));return this._toInputString(n)}_computeRange(e){let t=e.base,n=Array.isArray(t)&&t.length&&t.map(e=>this.toValue(e)).filter(e=>e!=null);return!n||n.length<1?{min:null,max:null}:n.reduce((e,t)=>({min:this.toValue(t,e.min,Math.min),max:this.toValue(t,e.max,Math.max)}),{})}_computeLimit(e,t,n,r){if(!e)return;let i=t.base,a=this.toValue(n),o=this.toValue(r),s=a??this.toValue(e.min),c=o??this.toValue(e.max);return{fromMin:s,fromMax:this.toValue(c,this._fromInputString(i.max,`max`),Math.min),toMin:this.toValue(s,this._fromInputString(i.min,`min`),Math.max),toMax:c}}_computeFilterText(e){if(e.base==null)return;let t=e.base,n=this.toValue(t.min),r=this.toValue(t.max),i=[];return n!=null&&i.push(this.renderValue(n)),i.push(` - `),r!=null&&i.push(this.renderValue(r)),i.length>1?i.join(``):void 0}_computeTooltip(e,t){return t==null?e:`${e}: ${t}`}_fromInputString(e){return this.toValue(e)}_toInputString(e){return this.toValue(e)??null}_getDefaultFilter(){return{min:null,max:null}}_filterInputChanged(e,t){let n=e.path.split(`.`)[1];this.__inputChangePath=n||null,t&&(this._limitInputDebouncer=qe.debounce(this._limitInputDebouncer,xt.after(600),()=>{this._limitInput(),this._updateFilter()}),lt(this._limitInputDebouncer))}_clearFrom(){this.set(`_filterInput.min`,null),this._updateFilter()}_clearTo(){this.set(`_filterInput.max`,null),this._updateFilter()}_onBlur(){this._limitInput(),this._updateFilter()}_onKeyDown(e){let t=e.currentTarget,n=Array.from(t.parentElement.querySelectorAll(`cosmoz-input`)),r=n[n.findIndex(e=>e===t)+1],i=!r,a=n[0]===t;switch(e.keyCode){case 13:if(e.preventDefault(),!i)r.focus();else{let e=this._limitInput();this._updateFilter(),e||this._closeParent(t)}break;case 9:(i&&!e.shiftKey||a&&e.shiftKey)&&this._closeParent(t)}}_closeParent(e){let t=Gt(e);t&&(typeof t.close==`function`?t.close():(t.shadowRoot?.querySelector(`[popover]`)?.hidePopover(),e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,composed:!0}))))}_onDropdownOpenedChanged({currentTarget:e,type:t,detail:n}){(t===`focus`||n?.value===!0)&&setTimeout(()=>{e.querySelector(`cosmoz-input:focus`)||e.querySelector(`cosmoz-input`)?.focus()},100)}_limitInput(){let e=this._filterInput,t=this.__inputChangePath,n=t?this._fromInputString(this.get(t,e),t):null;if(this.__inputChangePath=null,n==null)return!1;let r=this._limit,i=t===`min`?`from`:`to`,a=this.get(i+`Min`,r),o=this.get(i+`Max`,r),s=this.toValue(n,a,Math.max),c=this.toValue(s,o,Math.min);return this.getComparableValue(n)!==this.getComparableValue(c)&&(this.set([`_filterInput`,t],this._toInputString(c,t)),this._limitInputDebouncer&&this._limitInputDebouncer.cancel(),!0)}_updateFilter(){let e=this._filterInput,t=this.filter,n=this._fromInputString(e.min,`min`),r=this._fromInputString(e.max,`max`);(this.getComparableValue(n)!==this.getComparableValue(t,`min`)||this.getComparableValue(r)!==this.getComparableValue(t,`max`))&&this.set(`filter`,{min:n,max:r})}_filterChanged(e){if(this._filterInput==null)return;let t=this._filterInput,n=e.base,r=this._fromInputString(t.min,`min`),i=this._fromInputString(t.max,`max`);(this.getComparableValue(r)!==this.getComparableValue(n,`min`)||this.getComparableValue(i)!==this.getComparableValue(n,`max`))&&(this.set(`_filterInput`,{min:this._toInputString(n.min),max:this._toInputString(n.max)}),this._limitInputDebouncer&&this._limitInputDebouncer.cancel())}hasFilter(){let e=this.filter;return e==null?!1:this.toValue(e.min)!=null||this.toValue(e.max)!=null}resetFilter(){this.filter=this._getDefaultFilter()}_updateLimits(e,t){e&&Promise.resolve(Te(e,{active:t})).then(e=>{let{min:t,max:n}=e??{};Object.assign(this,{...t==null?{}:{min:t},...n==null?{}:{max:n}})})}}})))()}var Jt;function Yt(){return(Yt=e((()=>{F(),w(),Jt=e=>class extends e{static get template(){return Ve`<div id="output" style="position:relative;"></div>`}connectedCallback(){super.connectedCallback();let e=this;f(e.render(),e.$.output)}_propertiesChanged(e,t,n){super._propertiesChanged(e,t,n);let r=this;requestAnimationFrame(()=>f(r.render(),r.$.output))}}})))()}var Xt;function Zt(){return(Zt=e((()=>{M(),F(),D(),w(),Wt(),H(),qt(),Yt(),Xt=class extends Kt(Jt(I)){static get properties(){return{currency:{type:String},autodetect:{type:Boolean,value:!1},rates:{type:Object},autoupdate:{type:String,value:!1},_filterText:{type:String,computed:`_computeFilterText(filter.*, _formatters)`},headerFocused:{type:Boolean,value:!1}}}static get observers(){return[`_valuesChanged(autodetect, currency, values)`]}render(){let e=e=>{this.headerFocused=e.type===`focus`,this._onDropdownOpenedChanged(e)};return d`
			${C(this.disabled,()=>d`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>d`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ut({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:d`
							<h3>${this.title}</h3>
							<cosmoz-input
								class=${this._fromClasses}
								type="number"
								title=${O(`Minimum amount`)}
								label=${O(`Min amount`)}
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
								title=${O(`Maximum amount`)}
								label=${O(`Max amount`)}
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
		`}_valuesChanged(e,t,n){if(!Array.isArray(n)||n.length<1||!e&&t)return;let r=n.reduce((e,t)=>{if(t.currency){let n=t.currency;e[n]=(e[n]||0)+1}return e},{}),i=Object.keys(r)[0];Object.keys(r).reduce((e,t)=>{let n=Math.max(e,r[t]);return n===r[t]&&(i=t),n},0),this.set(`currency`,i)}toAmount(e,t,n){if(e==null||e===``)return;if(typeof e!=`object`||e.currency==null||e.currency===``)return null;let r=this.toNumber(e.amount);if(r==null||Number.isNaN(r))return null;let i={currency:e.currency,amount:r};if(n==null||t==null)return i;let a=this.toAmount(t);if(a==null)return i;let o=this.rates||{},s=i.amount*(o[i.currency]||1),c=a.amount*(o[a.currency]||1);return this.toNumber(s,c,n)===s?i:a}toValue(){return this.toAmount.apply(this,arguments)}getComparableValue(e,t){let n=super.getComparableValue(e,t);if(n==null)return;let r=this.toNumber(n.amount),i=this.rates;return i==null?r:r*(i[n.currency]||1)}getString(e,t=this.valuePath){let n=this.toValue(this.get(t,e));return n===void 0?``:n===null?`Invalid value`:this.renderValue(n)}getCurrency(e,t){let n=this.get(t,e);return n&&n.currency}getFormatter(e,t){let n=e+(t||``)||``,r=this._formatters=this._formatters||{};return r[n]||(r[n]=new Intl.NumberFormat(t||void 0,{style:`currency`,currency:e})),r[n]}renderValue(e){let t=this.toAmount(e);return t==null?``:this.getFormatter(t.currency,this.locale).format(e.amount)}_amountValueChanged(e){let t=e.target.value,n=e.model.item,r=this.get(this.valuePath,n),i={amount:Number(t),currency:r.currency};this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,this.renderValue.bind(this))}_toInputString(e){let t=this.toValue(e);return t==null?null:this.toNumber(t.amount)}_toInputStringAmount(e){let t=this.rates;if(t==null)return this._toInputString(e);let n=this.toValue(e);return n==null?null:(this.toNumber(n.amount)*(t[n.currency]||1)/(t[this.currency]||1)).toFixed(2)}_fromInputString(e,t){let n=this.toNumber(e);if(n!=null)return this.toValue({amount:n,currency:t&&this.get([`filter`,t,`currency`])||this.currency})}},customElements.define(`cosmoz-omnitable-amount-range-input`,Xt)})))()}var U,Qt,$t,en,W,tn,nn,rn;function an(){return(an=e((()=>{vt(),L(),U=(e,t,n)=>{if(e==null||e===``)return;let r=typeof e==`number`?e:Number(e);if(Number.isNaN(r))return;if(n==null||t==null)return r;let i=U(t);return i==null?r:n(r,i)},Qt=e=>{let t=U(e);return t==null?null:t.toString()},$t=({valuePath:e},t)=>{let n=U(e?P(t,e):t);return Qt(n)},en=e=>Qt(e)??``,W=({valuePath:e,maximumFractionDigits:t},n)=>{if(n==null)return;let r=e?P(n,e):n,i=U(r);if(i!=null)return t===null?i:U(i.toFixed(t))},tn=Re((e,t,n)=>{let r={localeMatcher:`best fit`};return t!==null&&(r.minimumFractionDigits=t),n!==null&&(r.maximumFractionDigits=n),new Intl.NumberFormat(e||void 0,r)}),nn=({valuePath:e,locale:t,minimumFractionDigits:n,maximumFractionDigits:r},i)=>{let a=e?P(i,e):i;if(a==null)return``;let o=U(a);if(o!=null)return tn(t,n,r).format(o)},rn=(e,t)=>n=>{let r=W(e,n);if(r==null)return!1;let i=W({...e,valuePath:`min`},t),a=W({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))}})))()}var G,K,on,sn,cn,ln,un,dn,fn,pn,mn;function hn(){return(hn=e((()=>{L(),an(),G=(e={},t,n,r)=>{if(t==null||t===``)return;if(typeof t!=`object`||t.currency==null||t.currency===``)return null;let i=U(t.amount);if(i==null||Number.isNaN(i))return null;let a={currency:t.currency,amount:i};if(r==null||n==null)return a;let o=G(e,n);if(o==null)return a;let s=a.amount*(e[a.currency]||1),c=o.amount*(e[o.currency]||1);return U(s,c,r)===s?a:o},K=({valuePath:e,rates:t},n)=>{if(n==null)return;let r=n;e!=null&&(r=P(n,e));let i=G(t,r);if(i==null)return;let a=U(i.amount);return t==null||a==null?a:a*(t?.[i.currency]||1)},on=(e,t)=>n=>{let r=K(e,n);if(r===void 0)return!1;let i=K({...e,valuePath:`min`},t),a=K({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))},sn={},cn=(e,t)=>{let n=e+(t||``)||``;return sn[n]||(sn[n]=new Intl.NumberFormat(t||void 0,{style:`currency`,currency:e})),sn[n]},ln=(e,t,n)=>{let r=G(e,t);return r==null?``:cn(r.currency,n).format(r.amount)},un=({valuePath:e,rates:t,locale:n},r)=>{let i=G(t,e?P(r,e):void 0);return i===void 0?``:i===null?`Invalid value`:ln(t,i,n)},dn=e=>e?e.amount+e.currency:``,fn=e=>{if(e==null||e===``)return;let t=e.match(/^(-?[\d]+)([\D]+?)$/iu);if(!(!Array.isArray(t)||t.length<0))return{amount:Number(t[1]),currency:t[2]}},pn=({valuePath:e},t)=>e?P(t,e)?.currency:null,mn=({valuePath:e},t)=>e?P(t,e)?.amount:void 0})))()}var gn,_n,vn,yn,bn,xn,Sn;function Cn(){return(Cn=e((()=>{vt(),A(),gn=Symbol(`column`),_n=e=>{let t=!0,n=e.map(e=>e.name);return e.forEach(e=>{e.name??(t=!1,console.error(`The name attribute needs to be set on all columns! Missing on column`,e))}),e.forEach(e=>{n.indexOf(e.name)!==n.lastIndexOf(e.name)&&(t=!1,console.error(`The name attribute needs to be unique among all columns! Not unique on column`,e))}),t},vn=(e,t)=>{let n=e.valuePath??e.name;return{name:e.name,title:e.title,valuePath:n,groupOn:e.groupOn??n,sortOn:e.sortOn??n,noSort:e.noSort,disabledFiltering:t||e.disabledFiltering,minWidth:e.minWidth,width:e.width,flex:e.flex,priority:e.priority,getString:e.getString,getComparableValue:e.getComparableValue,serializeFilter:e.serializeFilter,deserializeFilter:e.deserializeFilter,toXlsxValue:e.toXlsxValue,renderHeader:e.renderHeader,renderCell:e.renderCell,renderEditCell:e.renderEditCell,renderGroup:e.renderGroup,cellTitleFn:e.cellTitleFn,headerTitleFn:e.headerTitleFn,getFilterFn:e.getFilterFn,headerCellClass:e.headerCellClass,cellClass:e.cellClass,editable:e.editable,values:e.values,source:Xe(e.computeSource),noLocalFilter:e.noLocalFilter,mini:e.mini,renderMini:e.renderMini,align:e.align,headerAlign:e.headerAlign,loading:e.loading,externalValues:e.externalValues,computeSource:e.computeSource,trueLabel:e.trueLabel,falseLabel:e.falseLabel,valueProperty:e.valueProperty,textProperty:e.textProperty,emptyLabel:e.emptyLabel,emptyValue:e.emptyValue,min:e.min,max:e.max,locale:e.locale,autoupdate:e.autoupdate,maximumFractionDigits:e.maximumFractionDigits,minimumFractionDigits:e.minimumFractionDigits,currency:e.currency,rates:e.rates,autodetect:e.autodetect,ownerTree:e.ownerTree,keyProperty:e.keyProperty,...e.getConfig?.(e),[gn]:e}},yn=e=>e.isOmnitableColumn&&!e.hidden,bn=e=>{let t=e.filter(yn);return _n(t)?t:[]},xn=(e,t,n)=>(Array.isArray(t)?e.filter(e=>t.includes(e.name)):e.filter(e=>!e.disabled)).map(e=>vn(e,n)),Sn=(e,{enabledColumns:t,disabledFiltering:n})=>{let[r,i]=p([]);return g(()=>{let r,a=[],o=e.shadowRoot.querySelector(`#columnsSlot`),s=e=>()=>{let r=o.assignedNodes({flatten:!0});if(e)a=r;else{let e=r.filter(e=>!a.includes(e)),t=a.filter(e=>!r.includes(e)),n=[...e,...t].some(e=>e.isOmnitableColumn);if(a=r,!n)return}i(xn(bn(r),t,n))},c=e=>{cancelAnimationFrame(r),r=requestAnimationFrame(s(e?.type===`cosmoz-column-prop-changed`))};return c(),o.addEventListener(`slotchange`,c),e.addEventListener(`cosmoz-column-prop-changed`,c),()=>{o.removeEventListener(`slotchange`,c),e.removeEventListener(`cosmoz-column-prop-changed`,c),cancelAnimationFrame(r)}},[t,n]),r}})))()}var wn,Tn,En,Dn,On,kn;function q(){return(q=e((()=>{L(),Cn(),wn=(e,t)=>Array.isArray(e)?e.map(e=>P(e,t)).filter((e,t,n)=>e!=null&&n.indexOf(e)===t):void 0,Tn=({externalValues:e,values:t,valuePath:n},r)=>{if(e)return e;if(typeof t==`function`)return t;if(n!==void 0)return wn(r,n)},En=e=>typeof e==`object`&&!!e,Dn=e=>Object.assign(Object.create(Object.getPrototypeOf(e)),e),On=(e,t)=>{let n=Dn(e),r=e,i=n;for(let e of t){let t=Reflect.get(r,e);if(!En(t))break;let n=Array.isArray(t)?t.slice():Dn(t);Reflect.set(i,e,n),r=t,i=n}return n},kn=(e,t,n,r)=>{let{valuePath:i}=t,a=i===void 0?void 0:P(n,i);if(r===a)return n;let o=n;if(i!==void 0){let e=Ze(i);if(!(e.length<2?n:P(n,e.slice(0,-1))))return n;o=On(n,e.slice(0,-1)),Be(o,i,r)}let s={item:n,newItem:o,valuePath:i,value:r,oldValue:a,column:t[gn]};return e.dispatchEvent(new CustomEvent(`column-item-changed`,{bubbles:!0,composed:!0,detail:s})),o}})))()}var An;function jn(){return(jn=e((()=>{M(),R(),F(),w(),L(),V(),Zt(),hn(),q(),An=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},autoupdate:{type:Boolean,value:!1,notify:!0},currency:{type:String,notify:!0},autodetect:{type:Boolean,value:!1,notify:!0},rates:{type:Object,notify:!0},width:{type:String,value:`70px`},cellClass:{type:String,value:`amount-cell`},headerCellClass:{type:String,value:`amount-header-cell`},align:{type:String,value:`right`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=K({...e,valuePath:`min`},t),r=K({...e,valuePath:`max`},t);if(n!=null||r!=null)return on(e,t)}getString(e,t){return un(e,t)}toXlsxValue(e,t){return un(e,t)}getComparableValue(e,t){return K(e,t)}serializeFilter({rates:e},t){if(t==null)return;let n=G(e,t.min),r=G(e,t.max);if(n!=null||r!=null)return dn(n)+`~`+dn(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:fn(n[1]),max:fn(n[2])}:null}renderCell(e,{item:t}){return d`<span>${e.getString(e,t)}</span>`}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="number"
			@change=${r=>n({amount:r.target.value,currency:P(t,e.valuePath)?.currency})}
			.value=${mn(e,t)}
		>
			<div slot="suffix">${pn(e,t)}</div>
		</cosmoz-input>`}renderHeader({title:e,min:t,max:n,limits:r,locale:i,rates:a,currency:o,autoupdate:s,autodetect:c,disabledFiltering:l,headerAlign:u,align:f},{filter:p},m,h){return d`<cosmoz-omnitable-amount-range-input
			.title=${e}
			?disabled=${l}
			.filter=${p}
			.values=${h}
			.rates=${a}
			.min=${t}
			.max=${n}
			.limits=${r}
			.locale=${i}
			.currency=${o}
			.autoupdate=${s}
			.autodetect=${c}
			.align=${u??f}
			@filter-changed=${({detail:{value:e}})=>m(t=>({...t,filter:e}))}
			@header-focused-changed=${({detail:{value:e}})=>m(t=>({...t,headerFocused:e}))}
		></cosmoz-omnitable-amount-range-input>`}computeSource(e,t){return Tn(e,t)}},customElements.define(`cosmoz-omnitable-column-amount`,An)})))()}var Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un;function Wn(){return(Wn=e((()=>{we(),E(),ye(),L(),q(),Mn=(e,t)=>{if(!Array.isArray(e))return;let n=[];return e.reduce((e,t)=>Array.isArray(t)?(t.forEach(t=>{e.push(t)}),e):(e.push(t),e),[]).filter((e,r,i)=>{if(i.indexOf(e)!==r)return!1;if(t){let r=P(e,t);if(n.indexOf(r)!==-1)return!1;n.push(r)}return!0})},Nn=(e,t,n)=>{if(e==null)return[];if(Array.isArray(e)){let r=Mn(e,t);if(!r?.length)return[];let i=n??`label`,a=e=>String(typeof e==`object`&&e?P(e,i??``)??``:e??``);return r.sort((e,t)=>a(e).localeCompare(a(t)))}if(typeof e==`object`){let r=t??`id`,i=n??`label`;return Object.entries(e).map(([e,t])=>({[r]:e,[i]:t})).sort((e,t)=>String(e[i]??``).localeCompare(String(t[i]??``)))}return[]},Pn=(e,t,n)=>T(t&&P(e,t)).map(k(n)),Fn=({valuePath:e,textProperty:t},n)=>Pn(n,e,t).filter(e=>e!=null).join(`, `),In=Fn,Ln=({valueProperty:e,valuePath:t,emptyValue:n,emptyProperty:r},i)=>a=>{let o=k(e),s=T(P(a,t));return i.some(t=>s.length===0&&k(r||e)(t)===n||s.some(e=>o(e)===o(t)))},Rn=e=>t=>e(e=>({...e,filter:t})),zn=e=>t=>e(e=>({...e,headerFocused:t})),Bn=e=>t=>e(e=>({...e,query:t})),Vn=({emptyValue:e,emptyLabel:t,emptyProperty:n,textProperty:r,valueProperty:i},a)=>{let o=Nn(a,i,r);return!t||e===void 0||!r||!(n||i)||!o?o:[{[r]:t,[n||i]:e},...o]},Hn=(e,t)=>Vn(e,wn(t,e.valuePath)),Un=e=>class extends e{static get properties(){return{textProperty:{type:String},valueProperty:{type:String},emptyLabel:{type:String},emptyValue:{type:Object},emptyProperty:{type:String}}}getConfig(e){return{emptyProperty:e.emptyProperty}}getString(e,t){return Fn(e,t)}toXlsxValue(e,t){return In(e,t)}getComparableValue({valuePath:e,valueProperty:t},n){let r=P(n,e);return t==null?r:T(r).map(k(t)).sort().join(` `)}getFilterFn(e,t){if(t&&Array.isArray(t)&&t.length!==0)return Ln(e,t)}serializeFilter(e,t){return Array.isArray(t)&&t.length===0?null:JSON.stringify(t)}deserializeFilter(e,t){if(t==null)return null;try{return JSON.parse(decodeURIComponent(t))}catch(e){let n=e;return console.error(`Failed to deserialize filter value:`,{error:n?.name,message:n?.message,filterLength:typeof t==`string`?t.length:null}),null}}computeSource(e,t){return e.externalValues||typeof e.values==`function`?async(...t)=>Vn(e,await Promise.resolve(Te(e.values,...t))):Hn(e,t)}}})))()}var Gn,Kn,qn;function Jn(){return(Jn=e((()=>{ge(),Ie(),F(),w(),we(),ye(),Wn(),V(),A(),L(),Cn(),Gn=({valuePath:e,textProperty:t,valueProperty:n},r)=>{let i=t?ue(t):k(n),a=T(e&&P(r,e)).map(i);return a.length>1?a.filter(Boolean).join(`,`):a[0]},Kn=({valueProperty:e,valuePath:t,emptyValue:n,emptyProperty:r},i)=>{let a=k(e),o=k(r||e),s=new Set(i.filter(e=>e.excluded).map(e=>a(e.item))),c=new Set(i.filter(e=>!e.excluded).map(e=>a(e.item))),l=i.some(e=>e.excluded&&o(e.item)===n),u=i.some(e=>!e.excluded&&o(e.item)===n);return e=>{let n=T(P(e,t)).map(a);return n.length===0?!l&&(u||c.size===0):!n.some(e=>s.has(e))&&(c.size===0||n.some(e=>c.has(e)))}},qn=class extends Un(B(I)){static get properties(){return{headerCellClass:{type:String,value:`autocomplete-header-cell`},minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},showSingle:{type:Boolean},preserveOrder:{type:Boolean},limit:{type:Number},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,showSingle:e.showSingle,preserveOrder:e.preserveOrder,limit:e.limit,textual:e.textual}}renderCell(e,{item:t}){return d`<span class="default-column"
			>${e.getString(e,t)}</span
		>`}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${z(e,t)}
		></cosmoz-input>`}renderHeader(e,{filter:t,query:n},r,i){return d`<cosmoz-autocomplete-excluding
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
			.itemRenderer=${e[gn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.limit=${e.limit}
			@opened-changed=${e=>zn(r)(e.detail.value)}
			@value-changed=${ve(Rn(r))}
			@text-changed=${ve(Bn(r))}
			>${C(e.loading,()=>d`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-excluding
		>`}getComparableValue(e,t){return Gn(e,t)}getFilterFn(e,t){if(t&&Array.isArray(t)&&t.length!==0)return Kn(e,t)}},customElements.define(`cosmoz-omnitable-column-autocomplete-excluding`,qn)})))()}var Yn,Xn;function Zn(){return(Zn=e((()=>{ge(),Ie(),F(),w(),we(),ye(),Wn(),V(),L(),Cn(),Yn=({valuePath:e,textProperty:t,valueProperty:n},r)=>{let i=t?ue(t):k(n),a=T(e&&P(r,e)).map(i);return a.length>1?a.filter(Boolean).join(`,`):a[0]},Xn=class extends Un(B(I)){static get properties(){return{headerCellClass:{type:String,value:`autocomplete-header-cell`},minWidth:{type:String,value:`55px`},editMinWidth:{type:String,value:`55px`},keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},showSingle:{type:Boolean},preserveOrder:{type:Boolean},limit:{type:Number},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,showSingle:e.showSingle,preserveOrder:e.preserveOrder,limit:e.limit,textual:e.textual}}renderCell(e,{item:t}){return d`<span class="default-column"
			>${e.getString(e,t)}</span
		>`}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${z(e,t)}
		></cosmoz-input>`}renderHeader(e,{filter:t,query:n},r,i){return d`<cosmoz-autocomplete-ui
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
			.itemRenderer=${e[gn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.limit=${e.limit}
			.onChange=${Rn(r)}
			@opened-changed=${e=>zn(r)(e.detail.value)}
			.onText=${Bn(r)}
			>${C(e.loading,()=>d`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}getComparableValue(e,t){return Yn(e,t)}},customElements.define(`cosmoz-omnitable-column-autocomplete`,Xn)})))()}var Qn,$n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr;function fr(){return(fr=e((()=>{F(),V(),ge(),vt(),L(),w(),Qn=(e,t)=>t.find(({value:t})=>e===t),$n=(e,t,n)=>{let r=Qn(t,n);return r?r.text:e},er=(e,t,n,r)=>$n(e,P(t,n),r),tr=({valuePath:e},t,n)=>Qn(P(t,e),n),nr=e=>t=>{e(e=>({...e,filter:t?.[0]?.value??null}))},rr=e=>t=>{e(e=>({...e,headerFocused:t}))},ir=e=>t=>{e(e=>({...e,query:t}))},ar=e=>t=>e(t?.[0]?.value),or=({valuePath:e,trueLabel:t,falseLabel:n},r)=>P(r,e)?t:n,sr=({valuePath:e},t)=>n=>P(n,e)===t,cr=Xe((e,t)=>[{text:e,value:!0},{text:t,value:!1}]),lr=({valuePath:e,trueLabel:t,falseLabel:n},r)=>e?P(r,e)?t:n:``,ur=(e,t)=>{try{return JSON.parse(t)}catch{return null}},dr=class extends B(I){static get properties(){return{trueLabel:{type:String,value:`True`},falseLabel:{type:String,value:`False`},flex:{type:String,value:`0`},cellClass:{type:String,value:`boolean-cell`}}}getString(e,t){return or(e,t)}renderCell(e,{item:t}){return or(e,t)}renderEditCell(e,{item:t},n){let{trueLabel:r,falseLabel:i}=e;return d`<cosmoz-autocomplete
			compact
			mode="select"
			.title=${er(e.title,t,e.valuePath,cr(r,i))}
			.source=${cr(r,i)}
			.textProperty=${`text`}
			.value=${tr(e,t,cr(r,i))}
			.onChange=${ar(n)}
			.limit=${1}
			>${C(e.loading,()=>d`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete
		>`}renderHeader(e,{filter:t,query:n},r,i){return d`<cosmoz-autocomplete-ui
			?disabled=${e.disabledFiltering}
			variant="inline"
			.label=${e.title}
			.title=${er(e.title,t,e.valuePath,i)}
			.source=${i}
			.textProperty=${`text`}
			.value=${Qn(t,i)}
			.text=${n}
			.onChange=${nr(r)}
			@opened-changed=${e=>rr(r)(e.detail.value)}
			.onText=${ir(r)}
			.limit=${1}
			>${C(e.loading,()=>d`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}computeSource({trueLabel:e,falseLabel:t}){return cr(e,t)}getFilterFn(e,t){if(t!=null)return sr(e,t)}toXlsxValue(e,t){return lr(e,t)}deserializeFilter(e,t){return ur(e,t)}},customElements.define(`cosmoz-omnitable-column-boolean`,dr)})))()}var pr;function mr(){return(mr=e((()=>{Se(),qt(),pr=e=>class extends Kt(e){static get properties(){return{max:{type:Date,value:null},min:{type:Date,value:null},_filterText:{type:String,computed:`_computeFilterText(filter.*, formatter)`},formatter:{type:Object,computed:`_computeFormatter(locale)`}}}toDate(e,t,n){if(e==null||e===``)return;let r=e;if(r instanceof Date||(typeof e==`string`&&(r=this.getAbsoluteISOString(r)),r=new Date(r)),Number.isNaN(r.getTime()))return null;if(n==null||t==null)return r;let i=this.toDate(t);if(i==null)return r;let a=this.getComparableValue(r);return n(a,this.getComparableValue(i))===a?r:i}toValue(){return this.toDate.apply(this,arguments)}getComparableValue(e,t){let n=super.getComparableValue(e,t);if(n!=null)return this.toNumber(n.getTime())}getString(e,t=this.valuePath,n=this.formatter){let r=this.toValue(this.get(t,e));return r===void 0?``:r===null?`Invalid Date`:this.renderValue(r,n)}getAbsoluteISOString(e){return e.length===19?e+this._getTimezoneString(e):e}_getTimezoneString(e){let t=-new Date(e).getTimezoneOffset()/60;return(t<0?`-`:`+`)+[`0`,Math.abs(t)].join(``).substr(-2)+`:00`}renderValue(e,t=this.formatter){if(t==null)return;let n=this.toValue(e);if(n!=null)return t.format(n)}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0)}_toInputString(e){let t=this.toValue(e);return t==null?null:this._toLocalISOString(t).slice(0,10)}_dateValueChanged(e){let t=e.currentTarget.value,n=e.model.item,r=this.get(this.valuePath,n),i=this._fromInputString(t);this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,this.renderValue.bind(this))}_toLocalISOString(e){return he(e)}}})))()}var hr;function gr(){return(gr=e((()=>{M(),F(),D(),w(),mr(),Wt(),H(),Yt(),hr=class extends pr(Jt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return d`
			${C(this.disabled,()=>d`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>d`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ut({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:d`
							<h3>${this.title}</h3>
							<cosmoz-input
								type="date"
								label=${O(`From date`)}
								min=${this._toInputString(this._limit.fromMin)}
								max=${this._toInputString(this._limit.fromMax)}
								.value=${this._filterInput?.min}
								@value-changed=${e=>this.set(`_filterInput.min`,e.detail.value)}
							></cosmoz-input>
							<cosmoz-input
								type="date"
								label=${O(`Until date`)}
								min=${this._toInputString(this._limit.toMin)}
								max=${this._toInputString(this._limit.toMax)}
								.value=${this._filterInput?.max}
								@value-changed=${e=>this.set(`_filterInput.max`,e.detail.value)}
							></cosmoz-input>
						`})}
				`)}
		`}_fromInputString(e,t){let n=this.toDate(e);if(n!=null)return t===`min`&&n.setHours(0,0,0,0),t===`max`&&n.setHours(23,59,59),n}_filterInputChanged(e,t){let n=e.path.split(`.`)[1]&&e.value;n&&n.match(/^0+/u)?this._limitInputDebouncer.cancel():super._filterInputChanged(e,t)}},customElements.define(`cosmoz-omnitable-date-range-input`,hr)})))()}var _r,vr,yr,J,Y,br,xr,Sr,Cr,wr,Tr,Er,Dr,Or,kr;function Ar(){return(Ar=e((()=>{Se(),L(),an(),_r=e=>{let t=-new Date(e).getTimezoneOffset()/60;return(t<0?`-`:`+`)+[`0`,Math.abs(t)].join(``).substr(-2)+`:00`},vr=e=>e.length===19?e+_r(e):e,yr=e=>{if(e==null||e===``)return;let t=e;return!(t instanceof Date)&&(typeof e==`string`&&(t=vr(t)),t=De(t),!t)||Number.isNaN(t.getTime())?null:t},J=({valuePath:e},t)=>{if(t==null)return;let n=t;e!=null&&(n=P(t,e));let r=yr(n);if(r!=null)return U(r.getTime())},Y=(e,t,n)=>{let r=yr(e);if(r==null)return null;if(n==null||t==null)return r;let i=Y(t);if(i==null)return r;let a=J({},r),o=J({},i);return a==null||o==null||n(a,o)===a?r:i},br=(e,t)=>{if(t==null)return;let n=Y(e);if(n!=null)return t.format(n)},xr={},Sr=e=>{let t=e||``;return xr[t]||(xr[t]=new Intl.DateTimeFormat(e||void 0)),xr[t]},Cr=({valuePath:e,locale:t},n)=>{let r=P(n,e||``);return r===void 0?``:(r=Y(r),r===null?`Invalid Date`:br(r,Sr(t)))},wr=e=>{let t=Y(e);if(t==null)return null;let n=he(t);return n==null?null:n.slice(0,10)},Tr=({valuePath:e},t)=>wr(P(t,e||``)),Er=(e,t)=>{let n=Y(e);if(n!=null)return t===`min`&&n.setHours(0,0,0,0),t===`max`&&n.setHours(23,59,59),n},Dr=e=>wr(e)??``,Or=({valuePath:e},t)=>{if(!e)return``;let n=Y(P(t,e));if(!n)return``;let r=Y(he(n));return r?(r.setHours(0,0,0,0),r):``},kr=(e,t)=>n=>{let r=J(e,n);if(r==null)return!1;let i=J({...e,valuePath:`min`},t),a=J({...e,valuePath:`max`},t);return!(r<(i??-1/0)||r>(a??1/0))}})))()}var jr;function Mr(){return(Mr=e((()=>{M(),F(),w(),V(),gr(),q(),Ar(),R(),jr=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`date-header-cell`},width:{type:String,value:`100px`},minWidth:{type:String,value:`82px`},flex:{type:String,value:`0`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=J({...e,valuePath:`min`},t),r=J({...e,valuePath:`max`},t);if(n!=null||r!=null)return kr(e,t)}getString(e,t){return Cr(e,t)}toXlsxValue(e,t){return Or(e,t)}getComparableValue(e,t){return J(e,t)}serializeFilter(e,t){if(t==null)return;let n=Y(t.min),r=Y(t.max);if(n!=null||r!=null)return Dr(n)+`~`+Dr(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:Y(n[1]),max:Y(n[2])}:null}renderCell(e,{item:t}){return d`<div class="omnitable-cell-date">
			${Cr(e,t)}
		</div>`}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="date"
			@change=${e=>n(Er(e.target.value))}
			.value=${Tr(e,t)}
		></cosmoz-input>`}renderHeader({title:e,min:t,max:n,limits:r,locale:i,disabledFiltering:a,headerAlign:o,align:s},{filter:c},l,u){return d`<cosmoz-omnitable-date-range-input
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
		></cosmoz-omnitable-date-range-input>`}computeSource(e,t){return Tn(e,t)}},customElements.define(`cosmoz-omnitable-column-date`,jr)})))()}var Nr;function Pr(){return(Pr=e((()=>{F(),D(),w(),mr(),Wt(),H(),Yt(),Nr=class extends pr(Jt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return d`
			${C(this.disabled,()=>d`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>d`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ut({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:d`
							<h3>${this.title}</h3>
							<cosmoz-datetime-input
								date-label=${O(`From date`)}
								time-label=${O(`From time`)}
								min=${this._toInputString(this._limit.fromMin)}
								max=${this._toInputString(this._limit.fromMax)}
								step=${this.filterStep}
								.value=${this._filterInput?.min}
								@value-changed=${e=>this.set(`_filterInput.min`,e.detail.value)}
							></cosmoz-datetime-input>
							<cosmoz-datetime-input
								date-label=${O(`To date`)}
								time-label=${O(`To time`)}
								min=${this._toInputString(this._limit.toMin)}
								max=${this._toInputString(this._limit.toMax)}
								step=${this.filterStep}
								.value=${this._filterInput?.max}
								@value-changed=${e=>this.set(`_filterInput.max`,e.detail.value)}
							></cosmoz-datetime-input>
						`})}
				`)}
		`}_toInputString(e){let t=this.toValue(e);if(t!=null)return this._toLocalISOString(t).slice(0,19)}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0,{year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`})}},customElements.define(`cosmoz-omnitable-datetime-range-input`,Nr)})))()}var Fr,Ir,Lr,Rr,zr,Br;function Vr(){return(Vr=e((()=>{L(),Ar(),Fr={},Ir=e=>{let t=e||``;return Fr[t]||(Fr[t]=new Intl.DateTimeFormat(e||void 0,{year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`})),Fr[t]},Lr=({valuePath:e,locale:t},n)=>{let r=Y(P(n,e||``));return r===void 0?``:r===null?`Invalid Date`:br(r,Ir(t))},Rr=({valuePath:e},t)=>e?P(t,e):``,zr=e=>{let t=Y(e);return t==null?``:t.toISOString().slice(0,19).replace(/:/gu,`.`)},Br=e=>{if(e!=null&&e!==``&&typeof e==`string`)return Y(e.replace(/\./gu,`:`)+`Z`)}})))()}var Hr;function Ur(){return(Ur=e((()=>{Ye(),R(),F(),w(),V(),Pr(),q(),Ar(),Vr(),Hr=class extends B(I){static get is(){return`cosmoz-omnitable-column-datetime`}static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`datetime-header-cell`},width:{type:String,value:`210px`},minWidth:{type:String,value:`128px`},flex:{type:String,value:`0`},filterStep:{type:Number,value:1}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=J({...e,valuePath:`min`},t),r=J({...e,valuePath:`max`},t);if(n!=null||r!=null)return kr(e,t)}getString(e,t){return Lr(e,t)}toXlsxValue(e,t){return Rr(e,t)}getComparableValue(e,t){return J(e,t)}serializeFilter(e,t){if(t==null)return;let n=Y(t.min),r=Y(t.max);if(n!=null||r!=null)return zr(n)+`~`+zr(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:Br(n[1]),max:Br(n[2])}:null}renderCell(e,{item:t}){return Lr(e,t)}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(Er(e.target.value))}
			.value=${Lr(e,t)}
		></cosmoz-input>`}renderHeader({title:e,min:t,max:n,limits:r,locale:i,filterStep:a,disabledFiltering:o,headerAlign:s,align:c},{filter:l},u,f){return d`<cosmoz-omnitable-datetime-range-input
			.title=${e}
			?disabled=${o}
			.filter=${l}
			.values=${f}
			.min=${t}
			.max=${n}
			.limits=${r}
			.locale=${i}
			.filterStep=${a}
			.align=${s??c}
			@filter-changed=${({detail:{value:e}})=>u(t=>({...t,filter:e}))}
			@header-focused-changed=${({detail:{value:e}})=>u(t=>({...t,headerFocused:e}))}
		></cosmoz-omnitable-datetime-range-input>`}computeSource(e,t){return Tn(e,t)}},customElements.define(Hr.is,Hr)})))()}var Wr;function Gr(){return(Gr=e((()=>{ge(),Ie(),F(),w(),Wn(),V(),Wr=class extends Un(B(I)){renderCell({valuePath:e,textProperty:t},{item:n}){let r=Pn(n,e,t).map(e=>d`<li>${e}</li>`);return d`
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
		`}renderEditCell(){return`not implemented`}renderHeader(e,{filter:t,query:n},r,i){return d`<cosmoz-autocomplete-ui
			variant="inline"
			class="external-values-${e.externalValues}"
			?disabled=${e.disabledFiltering}
			.label=${e.title}
			.source=${i}
			.textProperty=${e.textProperty}
			.value=${t}
			.text=${n}
			.onChange=${Rn(r)}
			@opened-changed=${e=>zn(r)(e.detail.value)}
			.onText=${Bn(r)}
			>${C(e.loading,()=>d`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		> `}},customElements.define(`cosmoz-omnitable-column-list-horizontal`,Wr)})))()}var Kr,qr;function Jr(){return(Jr=e((()=>{ce(),be(),oe(),A(),D(),Kr=de`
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
`,qr=({items:e})=>{let[t,n]=p(!1),r=Array.isArray(e)?e:[],i=y(()=>Math.max(0,r.length-1),[r]);if(r.length===0)return null;let a=r.length>2,o=r[0],s=a&&!t?[]:r.slice(1),c=e=>{e.stopPropagation(),e.preventDefault(),n(e=>!e)};return d`
		<ul>
			<li>
				<span>${o}</span>
			</li>
			<li class="see-more" ?hidden=${!a||t}>
				<a href="#" @click=${c}
					>${O(`and {0} more`,{0:i})}</a
				>
			</li>
			${s.map(e=>d`
					<li>
						<span class="item">${e}</span>
					</li>
				`)}
			<li class="see-less" ?hidden=${!a||!t}>
				<a href="#" @click=${c}>${O(`See less`)}</a>
			</li>
		</ul>
	`},customElements.define(`cosmoz-omnitable-column-list-data`,N(qr,{styleSheets:[Me(Kr)]}))})))()}var Yr;function Xr(){return(Xr=e((()=>{Jr(),F(),w(),ge(),Wn(),V(),Cn(),Yr=class extends Un(B(I)){static get properties(){return{keepOpened:{type:Boolean,value:!0},keepQuery:{type:Boolean},textual:{type:Function}}}getConfig(e){return{...super.getConfig?.(e),keepOpened:e.keepOpened,keepQuery:e.keepQuery,textual:e.textual}}renderCell({valuePath:e,textProperty:t},{item:n}){return d`<cosmoz-omnitable-column-list-data
			.items=${Pn(n,e,t)}
		></cosmoz-omnitable-column-list-data>`}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="text"
			.value=${Fn(e,t)}
			@change=${e=>n(e.target.value.split(/,\s*/gu))}
		></cosmoz-input>`}renderHeader(e,{filter:t,query:n},r,i){return d`<cosmoz-autocomplete-ui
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
			.itemRenderer=${e[gn]?.itemRenderer}
			.value=${t}
			.text=${n}
			.onChange=${Rn(r)}
			@opened-changed=${e=>zn(r)(e.detail.value)}
			.onText=${Bn(r)}
			>${C(e.loading,()=>d`<cosmoz-spinner slot="suffix"></cosmoz-spinner>`)}</cosmoz-autocomplete-ui
		>`}},customElements.define(`cosmoz-omnitable-column-list`,Yr)})))()}var Zr;function Qr(){return(Qr=e((()=>{M(),F(),D(),w(),Wt(),H(),qt(),Yt(),Zr=class extends Kt(Jt(I)){static get properties(){return{maximumFractionDigits:{type:Number,value:null},minimumFractionDigits:{type:Number,value:null},formatter:{type:Object,computed:`_computeFormatter(locale, minimumFractionDigits, maximumFractionDigits)`},autoupdate:{type:String,value:!1},_filterText:{type:String,computed:`_computeFilterText(filter.*, formatter)`},headerFocused:{type:Boolean,value:!1}}}render(){let e=e=>{this.headerFocused=e.type===`focus`,this._onDropdownOpenedChanged(e)};return d`
			${C(this.disabled,()=>d`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>d`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ut({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:d`
							<h3>${this.title}</h3>
							<cosmoz-input
								class=${this._fromClasses}
								type="number"
								label=${O(`From`)}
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
								label=${O(`To`)}
								.value=${this._filterInput?.max}
								@value-changed=${e=>{this.set(`_filterInput.max`,e.detail.value)}}
								@blur=${e=>this._onBlur(e)}
								@keydown=${e=>this._onKeyDown(e)}
								min=${this._toInputString(this._limit.toMin)}
								max=${this._toInputString(this._limit.toMax)}
							></cosmoz-input>
						`})}
				`)}
		`}_computeFormatter(e,t,n){let r={localeMatcher:`best fit`};return t!==null&&(r.minimumFractionDigits=t),n!==null&&(r.maximumFractionDigits=n),new Intl.NumberFormat(e||void 0,r)}getComparableValue(e,t){if(e==null)return;let n=e;if(t!=null&&(n=this.get(t,e)),n=this.toValue(n),n==null)return;let r=this.maximumFractionDigits;return r===null?n:this.toValue(n.toFixed(r))}renderValue(e,t=this.formatter){let n=this.toNumber(e);if(n!=null)return t.format(n)}},customElements.define(`cosmoz-omnitable-number-range-input`,Zr)})))()}var $r;function ei(){return(ei=e((()=>{M(),R(),F(),w(),V(),L(),Qr(),q(),an(),$r=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},limits:{type:Function},locale:{type:String,value:null,notify:!0},autoupdate:{type:Boolean,value:!1,notify:!0},cellClass:{type:String,value:`number-cell`},width:{type:String,value:`30px`},minWidth:{type:String,value:`30px`},headerCellClass:{type:String,value:`number-header-cell`},maximumFractionDigits:{type:Number,value:null},minimumFractionDigits:{type:Number,value:null},align:{type:String,value:`right`}}}getConfig(e){return{limits:e.limits}}getFilterFn(e,t){let n=W({...e,valuePath:`min`},t),r=W({...e,valuePath:`max`},t);if(n!=null||r!=null)return rn(e,t)}getString(e,t){return nn(e,t)}toXlsxValue({valuePath:e},t){return P(t,e)}getComparableValue(e,t){return W(e,t)}serializeFilter(e,t){if(t==null)return;let n=U(t.min),r=U(t.max);if(n!=null||r!=null)return en(n)+`~`+en(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:U(n[1]),max:U(n[2])}:null}renderCell(e,{item:t}){return d`<div class="omnitable-cell-number">
			${nn(e,t)}
		</div>`}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="number"
			@change=${e=>n(e.target.value)}
			.value=${$t(e,t)}
		></cosmoz-input>`}renderHeader({title:e,min:t,max:n,limits:r,locale:i,maximumFractionDigits:a,minimumFractionDigits:o,autoupdate:s,disabledFiltering:c,headerAlign:l,align:u},{filter:f},p,m){return d`<cosmoz-omnitable-number-range-input
			.title=${e}
			?disabled=${c}
			.filter=${f}
			.values=${m}
			.min=${t}
			.max=${n}
			.limits=${r}
			.locale=${i}
			.maximumFractionDigits=${a}
			.minimumFractionDigits=${o}
			.autoupdate=${s}
			.align=${l??u}
			@filter-changed=${({detail:{value:e}})=>p(t=>({...t,filter:e}))}
			@header-focused-changed=${({detail:{value:e}})=>p(t=>({...t,headerFocused:e}))}
		></cosmoz-omnitable-number-range-input>`}computeSource(e,t){return Tn(e,t)}},customElements.define(`cosmoz-omnitable-column-number`,$r)})))()}var ti;function ni(){return(ni=e((()=>{M(),F(),D(),w(),mr(),Wt(),H(),Yt(),ti=class extends pr(Jt(I)){render(){let e=e=>{this.headerFocused=e.type===`focus`};return d`
			${C(this.disabled,()=>d`
					<cosmoz-omnitable-dropdown-input
						variant="inline"
						disabled
						text-align=${this.align}
						.label=${this.title}
						.value=${this._filterText??``}
					></cosmoz-omnitable-dropdown-input>
				`,()=>d`
					<cosmoz-clear-button
						@click=${()=>this.resetFilter()}
						?visible=${this.hasFilter()}
					></cosmoz-clear-button>
					${Ut({title:this.title,tooltip:this._tooltip,filterText:this._filterText,align:this.align,externalValues:this.externalValues,onOpenedChanged:e,content:d`
							<h3>${this.title}</h3>
							<cosmoz-input
								type="time"
								label=${O(`From time`)}
								step=${this.filterStep}
								.value=${this._filterInput.min}
								@value-changed=${e=>this.set(`_filterInput.min`,e.detail.value)}
							></cosmoz-input>
							<cosmoz-input
								type="time"
								label=${O(`Until time`)}
								step=${this.filterStep}
								.value=${this._filterInput.max}
								@value-changed=${e=>this.set(`_filterInput.max`,e.detail.value)}
							></cosmoz-input>
						`})}
				`)}
		`}get _fixedDate(){return`1970-01-01`}toDate(e,t,n){let r=typeof e==`string`&&e.length>3&&e.length<=9?this.getAbsoluteISOString(this._fixedDate+`T`+e):e;return super.toDate(r,t,n)}_toInputString(e){let t=this.toValue(e);return t==null?null:this._toLocalISOString(t).slice(11,19)}getComparableValue(e,t){if(e==null)return;let n=this._toInputString(t==null?e:this.get(t,e));if(n!=null&&(n=this.toValue(this.getAbsoluteISOString(this._fixedDate+`T`+n)),n!=null))return this.toNumber(n.getTime())}_timeValueChanged(e){let t=e.target.value,n=e.model.item,r=this.toDate(n.date),i=this.toDate(r==null?t:r.toISOString().slice(0,10)+`T`+t);i??(this.set(this.valuePath,i,n),this._fireItemChangeEvent(n,this.valuePath,r,(e=>e).bind(this)))}_computeFormatter(e){return new Intl.DateTimeFormat(e||void 0,{hour:`numeric`,minute:`numeric`,second:`numeric`})}},customElements.define(`cosmoz-omnitable-time-range-input`,ti)})))()}var X,ri,ii,ai,oi,si,ci,li,ui,di;function fi(){return(fi=e((()=>{Se(),L(),Ar(),an(),X=(e,t,n)=>{let r=typeof e==`string`&&e.length>3&&e.length<=9?vr(`1970-01-01T`+e):e;return Y(r,t,n)},ri={},ii=e=>{let t=e||``;return ri[t]||(ri[t]=new Intl.DateTimeFormat(e||void 0,{hour:`numeric`,minute:`numeric`,second:`numeric`})),ri[t]},ai=({valuePath:e,locale:t},n)=>{let r=X(P(n,e||``));return r===void 0?``:r===null?`Invalid Date`:br(r,ii(t))},oi=(e,t)=>e.valuePath?ai(e,t):``,si=e=>{let t=X(e);if(t==null)return null;let n=he(t);return n&&n.slice(11,19)},ci=({valuePath:e},t)=>{if(t==null)return;let n=si(e==null?t:P(t,e));if(n==null)return;let r=X(vr(`1970-01-01T`+n));return r==null?r:U(r.getTime())},li=(e,t)=>n=>{let r=ci(e,n);if(r==null)return!1;let i=ci({...e,valuePath:`min`},t),a=ci({...e,valuePath:`max`},t);return i==null||a==null?!1:!(r<i||r>a)},ui=e=>{let t=X(e);return t==null?``:t.toISOString().slice(11,19).replace(/:/gu,`.`)},di=e=>{if(e!=null&&e!==``)return X(typeof e==`string`?e.replace(/\./gu,`:`)+`Z`:e)}})))()}var pi;function mi(){return(mi=e((()=>{M(),R(),F(),w(),V(),ni(),q(),fi(),pi=class extends B(I){static get properties(){return{min:{type:Number,value:null,notify:!0},max:{type:Number,value:null,notify:!0},locale:{type:String,value:null,notify:!0},headerCellClass:{type:String,value:`time-header-cell`},minWidth:{type:String,value:`63px`},width:{type:String,value:`210px`},flex:{type:String,value:`0`},filterStep:{type:String,value:`1`}}}getFilterFn(e,t){let n=ci({...e,valuePath:`min`},t),r=ci({...e,valuePath:`max`},t);if(n!=null||r!=null)return li(e,t)}getString(e,t){return ai(e,t)}toXlsxValue(e,t){return oi(e,t)}getComparableValue(e,t){return ci(e,t)}serializeFilter(e,t){if(t==null)return;let n=X(t.min),r=X(t.max);if(n!=null||r!=null)return ui(n)+`~`+ui(r)}deserializeFilter(e,t){if(typeof t!=`string`||t===``)return null;let n=t.match(/^([^~]+)?~([^~]+)?/iu);return Array.isArray(n)?{min:di(n[1]),max:di(n[2])}:null}renderCell(e,{item:t}){return ai(e,t)}renderEditCell(e,{item:t},n){return d`<cosmoz-input
			compact
			type="text"
			@change=${e=>n(e.target.value)}
			.value=${ai(e,t)}
		></cosmoz-input>`}renderHeader({title:e,min:t,max:n,locale:r,filterStep:i,disabledFiltering:a,headerAlign:o,align:s},{filter:c},l,u){return d`<cosmoz-omnitable-time-range-input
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
		></cosmoz-omnitable-time-range-input>`}computeSource(e,t){return Tn(e,t)}},customElements.define(`cosmoz-omnitable-column-time`,pi)})))()}function hi(){return(hi=e((()=>{jn(),Jn(),Zn(),fr(),Mr(),Ur(),Gr(),Xr(),ei(),mi()})))()}var gi;function _i(){return(_i=e((()=>{A(),w(),gi=({column:e,item:t,selected:n,folded:r,group:i})=>{if(!e)return s;let a=e.renderGroup??e.renderCell;return a?a(e,{item:t,selected:n,folded:r,group:i}):s},customElements.define(`cosmoz-omnitable-group-row`,N(gi,{useShadowDOM:!1}))})))()}var vi;function yi(){return(yi=e((()=>{A(),w(),vi=e=>{let{column:t}=e;return c(()=>{let n=0,r=0,i=i=>{e.dispatchEvent(new CustomEvent(`column-resize`,{bubbles:!0,composed:!0,detail:{newWidth:Math.ceil(r+i.pageX-n),column:t}}))},a=()=>{document.removeEventListener(`pointermove`,i),document.removeEventListener(`pointerup`,a)},o=t=>{n=t.pageX,r=e.previousElementSibling.getBoundingClientRect().width,document.addEventListener(`pointermove`,i),document.addEventListener(`pointerup`,a)};return e.addEventListener(`pointerdown`,o),()=>e.removeEventListener(`pointerdown`,o)},[t]),s},customElements.define(`cosmoz-omnitable-resize-nub`,N(vi))})))()}var bi,xi,Si,Ci;function wi(){return(wi=e((()=>{tt(),A(),ne(),h(),bi=({column:e,on:t,descending:n,setOn:r,setDescending:i})=>{let{name:a,title:s}=e??{};return d`<cosmoz-button
		variant="tertiary"
		class="sg"
		title=${_(s)}
		data-on=${_(a===t&&(n?`desc`:`asc`)||void 0)}
		@click=${e=>{let t=e.currentTarget?.dataset.on;t||(r(a),i(!1)),t===`asc`?i(!0):t===`desc`&&(r(),i(!1))}}
	>
		<span>${s}</span> ${a===t?Oe({width:`12`,height:`12`}):o({width:`12`,height:`12`})}
	</cosmoz-button>`},xi=({columns:e,...t})=>e?.map(e=>bi({column:e,...t})),Si=()=>d`
	<sort-and-group-consumer
		class="sgs"
		.render=${({columns:e,groupOn:t,setGroupOn:n,groupOnDescending:r,setGroupOnDescending:i}={})=>xi({columns:e?.filter?.(e=>e.groupOn),on:t,setOn:n,descending:r,setDescending:i})}
	>
	</sort-and-group-consumer>
`,Ci=()=>d`
	<sort-and-group-consumer
		class="sgs"
		.render=${({columns:e,sortOn:t,setSortOn:n,descending:r,setDescending:i}={})=>xi({columns:e?.filter?.(e=>e.sortOn&&!e.noSort),on:t,setOn:n,descending:r,setDescending:i})}
	>
	</sort-and-group-consumer>
`})))()}function Ti(e,t,{suffix:n=``,read:r,write:i,ready:a=!0,multi:o}={}){let s=je({param:t,suffix:n,link:o?Ai:ki,write:i??_e}),l=y(()=>{if(t==null)return!1;if(o){let e=nt(t+n);return Object.keys(e).length>0}return _t(t+n)!==void 0},[]),[d,f]=p(()=>{if(t==null)return e;if(o){let i=nt(t+n,r);return Object.keys(i).length>0?i:e}return _t(t+n,r)??e}),m=u(e=>f(t=>{let n=Ei(e)?e(t):e;return s.param!=null&&yt(s.link(s.param+s.suffix,n,s.write),null,{notify:!1}),n}),[]);return c(()=>{s.param!=null&&a&&!l&&e!=null&&m(e)},[a]),[d,m]}var Ei,Di,Oi,ki,Ai;function ji(){return(ji=e((()=>{bt(),E(),le(),ot(),A(),Ei=e=>typeof e==`function`,Di=e=>(t,n,r=_e)=>{let i=st(),a=new URLSearchParams(i.hash.replace(`#`,``));return e(t,n,r,a),`#!`+Object.assign(i,{hash:a}).href.replace(location.origin,``)},Oi=e=>e==null||e===``,ki=Di((e,t,n,r)=>Oi(n(t))?r.delete(e):r.set(e,n(t))),Ai=Di((e,t,n,r)=>{let i=Object.entries(t),a=i.map(n).filter(([,e])=>e!==void 0);if(a.length===0&&i.length>0)return;let o=e;Array.from(r.keys()).filter(e=>e.startsWith(o)).forEach(e=>r.delete(e)),a.forEach(([t,n])=>Oi(n)?r.delete(e+t):r.set(e+t,n))})})))()}var Mi,Ni,Pi,Fi,Ii;function Li(){return(Li=e((()=>{A(),ji(),Mi=e=>[!0,`true`,1,`yes`,`on`].includes(e),Ni=e=>e===``||(e==null?void 0:Mi(e)),Pi=(e,t,n)=>u(r=>{e(r),n(e=>({...e,[t]:r}))},[e,t,n]),Fi=(e,t,{settings:n,setSettings:r,resetRef:i,ready:a=!0})=>{let[o,s]=Ti(n.sortOn,t,{suffix:`-sortOn`,ready:a}),[l,d]=Ti(Ni(n.descending),t,{suffix:`-descending`,read:Ni,ready:a}),[f,p]=Ti(n.groupOn,t,{suffix:`-groupOn`,ready:a}),[m,h]=Ti(Ni(n.groupOnDescending),t,{suffix:`-groupOnDescending`,read:Ni,ready:a}),g=y(()=>e.find(e=>e.name===o),[e,o]),_=y(()=>e.find(e=>e.name===f),[e,f]),v={groupOn:f,setGroupOn:Pi(p,`groupOn`,r),groupOnDescending:m,setGroupOnDescending:Pi(h,`groupOnDescending`,r),sortOn:o,setSortOn:Pi(s,`sortOn`,r),descending:l,setDescending:Pi(d,`descending`,r),columns:e},b=y(()=>v,Object.values(v)),x=u(e=>{s(typeof e.sortOn==`string`?e.sortOn:void 0),p(typeof e.groupOn==`string`?e.groupOn:void 0),d(typeof e.descending==`boolean`?e.descending:void 0),h(typeof e.groupOnDescending==`boolean`?e.groupOnDescending:void 0)},[]);return c(()=>void(i.current=x),[]),{...b,sortAndGroup:b,groupOnColumn:_,sortOnColumn:g}},Ii=ae(void 0),customElements.define(`sort-and-group-provider`,Ii.Provider),customElements.define(`sort-and-group-consumer`,N(({render:e})=>e(r(Ii)),{useShadowDOM:!1}))})))()}var Ri,zi;function Bi(){return(Bi=e((()=>{A(),fe(),yi(),wi(),Li(),Ri=({data:e,columns:t,groupOnColumn:n,filters:r,setFilterState:i,sortAndGroup:{sortOn:a,setSortOn:o,descending:s,setDescending:c}={}})=>me(t,e=>e.name,t=>[d`<div
				class="cell ${t.headerCellClass} header-cell"
				align="${t.headerAlign??t.align??`left`}"
				part="cell header-cell cell-${t.name} header-cell-${t.name}"
				?hidden="${t===n}"
				title="${t.headerTitleFn(t)}"
				name="${t.name}"
			>
				${t.renderHeader(t,r[t.name]??{},e=>i(t.name,e),t.source(t,e))}
				${C(!t.noSort,()=>bi({on:a,setOn:o,descending:s,setDescending:c,column:t}))}
			</div>`,d`<cosmoz-omnitable-resize-nub
				.column="${t}"
				name="${t.name}"
			></cosmoz-omnitable-resize-nub>`]),zi=({columns:e,settingsConfig:t,hideSelectAll:n,...i})=>{let a=r(Ii);return d`
		${C(e,e=>Ri({columns:e,sortAndGroup:a,...i}))}
		${C(!n,()=>d` <cosmoz-omnitable-settings
					.config=${t}
					part="settings"
				></cosmoz-omnitable-settings>`)}
	`},customElements.define(`cosmoz-omnitable-header-row`,N(zi,{useShadowDOM:!1}))})))()}var Vi,Hi;function Ui(){return(Ui=e((()=>{ce(),be(),oe(),A(),Vi=de`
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
`,Hi=({column:e})=>d`
	<div class="label" title="${e.title}" part="item-expand-label">
		${e.title}
	</div>
	<div class="value" part="item-expand-value">
		<slot></slot>
	</div>
`,customElements.define(`cosmoz-omnitable-item-expand-line`,N(Hi,{styleSheets:[Me(Vi)]}))})))()}var Wi;function Gi(){return(Gi=e((()=>{A(),w(),Ui(),Wi=({columns:e,item:t,selected:n,expanded:r,groupOnColumn:i})=>dt(e,e=>d`<cosmoz-omnitable-item-expand-line
				.column=${e}
				?hidden=${e===i}
				exportparts="item-expand-label, item-expand-value"
				>${e.renderCell(e,{item:t,selected:n,expanded:r})}</cosmoz-omnitable-item-expand-line
			>`),customElements.define(`cosmoz-omnitable-item-expand`,N(Wi,{useShadowDOM:!1}))})))()}var Ki,qi;function Ji(){return(Ji=e((()=>{A(),fe(),Ki=(e,t,n)=>e.editable?e.renderEditCell(e,t,n(e)):e.renderCell(e,t),qi=({columns:e,groupOnColumn:t,item:n,index:r,selected:a,expanded:o,onItemChange:s})=>{let[c,l]=p(void 0),u=i(void 0),f=c?.base===n?c.current:n,m=e=>t=>{let r=u.current,i=r!==void 0&&r.base===n?r.current:n,a=s(e,i)(t);a!==i&&(u.current={base:n,current:a},l(u.current))};return me(e,e=>e.name,e=>d`<div
				class="cell itemRow-cell ${e.cellClass??``}"
				align="${e.align??`left`}"
				part="cell itemRow-cell cell-${e.name} itemRow-cell-${e.name}"
				?hidden="${e===t}"
				?editable="${e.editable}"
				title="${e.cellTitleFn(e,f)}"
				name="${e.name}"
			>
				${Ki(e,{item:f,index:r,selected:a,expanded:o},m)}
			</div>`)},customElements.define(`cosmoz-omnitable-item-row`,N(qi,{useShadowDOM:!1}))})))()}var Yi,Xi;function Zi(){return(Zi=e((()=>{ce(),oe(),Yi=de`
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
`,Xi=de`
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

	${Yi}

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
`})))()}var Qi,$i;function ea(){return(ea=e((()=>{it(),Qi=e=>{let t=e.replace(/"/gu,`""`);return t.search(/("|,|\n)/gu)>=0?`"`+t+`"`:e},$i=(e,t,n)=>{let r=e.map(e=>Qi(e.title)).join(`;`)+`
`,i=t.map(t=>e.map(e=>{let n=e.getString(e,t);return n==null?``:Qi(String(n))}).join(`;`)+`
`);i.unshift(r),at(new File(i,n,{type:`text/csv;charset=utf-8`}))}})))()}var ta,na;function ra(){return(ra=e((()=>{gt(),it(),ta=(e,t)=>{let n=e.map(e=>e.title),r=t.map(t=>e.map(e=>e.toXlsxValue(e,t)??``));return r.unshift(n),r},na=(e,t,n,r)=>{let i=ta(e,t),a=new ut(n).addSheetFromData(i,r).generate();at(new File([a],n,{type:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`}))}})))()}var ia,aa,oa,Z,sa;function Q(){return(Q=e((()=>{ia=new WeakMap,aa=e=>ia.get(e),oa=(e,t)=>{ia.set(e,t)},Z=Symbol(`All`),sa=(e,t)=>{if(typeof e.findLastIndex==`function`)return e.findLastIndex(t);for(let n=e.length-1;n>=0;n--)if(t(e[n],n,e))return n;return-1}})))()}var ca;function la(){return(la=e((()=>{Qe(),h(),D(),w(),ea(),ra(),Q(),ca=({columns:e,selectedItems:t,setSelectedItems:n,csvFilename:r,xlsxFilename:i,xlsxSheetname:a,topPlacement:o,enableSelectAll:s,allSelected:c,allItemsCount:l})=>{let u=t===Z,f=u||t.length>0,p=t!==Z&&s&&c,m=t=>d`<cosmoz-dropdown-menu
			part="extra"
			slot="extra"
			.placement=${o}
		>
			${te({slot:`button`})}
			<cosmoz-button
				variant="tertiary"
				@click=${()=>$i(e,t,r)}
			>
				${O(`Save selected items as CSV`)}
			</cosmoz-button>
			<cosmoz-button
				variant="tertiary"
				@click=${()=>na(e,t,i,a)}
			>
				${O(`Save selected items as XLSX`)}
			</cosmoz-button>
			<slot name="download-menu"></slot
		></cosmoz-dropdown-menu>`,h=C(u,()=>l===void 0?O(`All items selected`):O(`All {count} items selected`,{count:l}),()=>O(`{count} selected item`,{count:t===Z?0:t.length}));return d`<cosmoz-bottom-bar
		id="bottomBar"
		?active=${f}
		part="bottomBar"
		exportparts="bar: bottomBar-bar, info: bottomBar-info, buttons: bottomBar-buttons"
	>
		<slot name="info" slot="info">
			${h}
			${C(p,()=>d`&nbsp;<span
							part="select-all-items"
							class="selectAllItems"
							role="button"
							tabindex="0"
							style="cursor: pointer; color: var(--cz-color-text-brand);"
							@click=${()=>n(Z)}
						>
							${O(`Select all items`)}
						</span>`)}
		</slot>
		<slot name="actions" id="actions"></slot>
		<slot name="bottom-bar-toolbar" slot="bottom-bar-toolbar"></slot>
		<slot name="bottom-bar-menu" slot="bottom-bar-menu"></slot>
		${C(t!==Z,()=>m(t))}
	</cosmoz-bottom-bar>`}})))()}var ua;function da(){return(da=e((()=>{w(),ua=({allSelected:e,onAllCheckboxChange:t,sortAndGroup:n,dataIsValid:r,data:i,columns:a,filters:o,groupOnColumn:s,setFilterState:c,settingsConfig:l,hideSelectAll:u})=>d`<sort-and-group-provider .value=${n}>
		<div class="header" id="header" part="header">
			${C(!u,()=>d`<input
						class="checkbox all"
						type="checkbox"
						.checked=${e}
						@input=${t}
						?disabled=${!r}
						part="all"
					/>`)}
			${C(u,()=>d` <cosmoz-omnitable-settings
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
	</sort-and-group-provider>`})))()}var fa,pa;function ma(){return(ma=e((()=>{A(),fa=ee`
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
`,pa=({settingsConfig:e})=>{let{columns:t,collapsed:n}=e,r=t.filter(e=>!n.some(t=>t.name===e.name));return d`<div class="skeleton">
		${Array.from({length:5},()=>d`<div>
					<div class="checkbox"></div>
					${r.map(e=>d`<div
								class="cell"
								part=${`cell-${e.name}`}
								name=${e.name}
							></div>`)}
				</div>`)}
	</div>`},customElements.define(`cosmoz-omnitable-skeleton`,N(pa,{styleSheets:[fa]}))})))()}var ha;function ga(){return(ga=e((()=>{A(),ma(),ft(),D(),w(),ha=(e,t)=>{let{settingsConfig:n}=e,{processedItems:r,dataIsValid:i,filterIsTooStrict:a,loading:o,displayEmptyGroups:s,compareItemsFn:c,selectedItems:l,setSelectedItems:u,renderItem:f,renderGroup:p,error:m}=t;return d`${C(!o&&!i&&!m,()=>d`<div class="tableContent-empty">
					<slot name="empty-set-message">
						${mt({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
						<div class="tableContent-empty-message">
							<h3>${O(`Working set empty`)}</h3>
							<p>${O(`No data to display`)}</p>
						</div>
					</slot>
				</div>`)}
		${C(a,()=>d`<div class="tableContent-empty">
					${mt({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
					<div>
						<h3>${O(`Filter too strict`)}</h3>
						<p>${O(`No matches for selection`)}</p>
					</div>
				</div>`)}
		${C(o&&!r.length,()=>d`<div class="tableContent-empty overlay has-skeleton">
					<cosmoz-omnitable-skeleton
						.settingsConfig=${n}
					></cosmoz-omnitable-skeleton>
				</div>`)}
		${C(o&&r.length,()=>d`<div class="tableContent-empty overlay spinner"></div>`)}
		${C(m,()=>d`<div class="tableContent-empty overlay">
					${pt({width:`40px`,height:`40px`,styles:`fill: currentColor;`})}
					<div class="tableContent-empty-message">
						<h3>${O(`Error loading data`)}</h3>
						<p>${m.message}</p>
					</div>
				</div>`)}
		<div class="tableContent-scroller" id="scroller" part="scroller">
			<cosmoz-grouped-list
				id="groupedList"
				.data=${r}
				.selectedItems=${l}
				@selected-items-changed=${ve(u)}
				.displayEmptyGroups=${s}
				.compareItemsFn=${c}
				.renderItem=${f}
				.renderGroup=${p}
			></cosmoz-grouped-list>
			<slot name="extraContent"></slot>
		</div>`}})))()}var _a,va;function ya(){return(ya=e((()=>{ce(),oe(),Zi(),_a=de`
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
	${Yi}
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
`,va=de`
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
`})))()}var ba,xa;function Sa(){return(Sa=e((()=>{le(),A(),ba=e=>{let t=parseInt(e??``,10);return isFinite(t)?t:void 0},xa=e=>{let{config:t}=e,{settings:n,setSettings:r,collapsed:i,requestTween:a}=t,o=je({collapsed:i,settings:n.columns,requestTween:a,setSettings:u(e=>r(t=>({...t,columns:e})),[r])});return{...t,onDown:u(e=>{let t=e.target instanceof Element?e.target:null;t&&t.closest(`.pull`)&&(o.handle=e.currentTarget instanceof HTMLElement?e.currentTarget:null)},[o]),onDragStart:u(e=>{let t=e.target instanceof HTMLElement?e.target:null,n=ba(t?.dataset.index);if(!t||!o.handle?.contains(t)||n==null)return e.preventDefault();o.handle=null,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`omnitable/sort-index`,String(n)),e.dataTransfer.setData(`text/plain`,String(n)),setTimeout(()=>t.classList.add(`drag`),0),t.addEventListener(`dragend`,e=>{(e.target instanceof HTMLElement?e.target:null)?.classList.remove(`drag`)},{once:!0})},[o]),onDragEnter:u(e=>{let t=e.currentTarget instanceof HTMLElement?e.currentTarget:null;t&&t===e.target&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`,t.classList.add(`dragover`))},[]),onDragOver:u(e=>{e.preventDefault(),e.currentTarget instanceof HTMLElement&&e.currentTarget.classList.add(`dragover`)},[]),onDragLeave:u(e=>{let t=e.currentTarget instanceof HTMLElement?e.currentTarget:null;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||t.classList.remove(`dragover`))},[]),onDrop:u(e=>{let t=ba(e.dataTransfer?.getData(`omnitable/sort-index`)),n=e.currentTarget instanceof HTMLElement?e.currentTarget:null,r=ba(n?.dataset.index),{settings:i,setSettings:a,requestTween:s}=o;n?.classList.remove(`dragover`),e.preventDefault();let c=i.slice();c.splice(r+(t>=r?0:-1),0,c.splice(t,1)[0]),s?.(),a(c)},[o]),onToggle:u(e=>{let{settings:t,setSettings:n,requestTween:r}=o,i=t.map(e=>({...e,disabled:e.disabled||o.collapsed?.some(t=>t.name===e.name)})),a=e.target instanceof HTMLInputElement?e.target:null,s=ba((e.target instanceof Element?e.target:null)?.closest(`[data-index]`)?.getAttribute(`data-index`));s!=null&&(i.splice(s,1,{...t[s],disabled:!a?.checked,priority:a?.checked?t.reduce((e,t)=>Math.max(e,t.priority??0),0)+1:t[s]?.priority}),r?.(),n(i))},[o])}}})))()}var Ca,wa,Ta,Ea;function Da(){return(Da=e((()=>{tt(),ht(),Ue(),h(),be(),oe(),pe(),A(),D(),wi(),ya(),Sa(),Ca=[He({apply({availableHeight:e,elements:t}){Object.assign(t.floating.style,{maxHeight:`${Math.max(0,e)}px`})}}),...ze],wa=({onDragStart:e,onDragEnter:t,onDragOver:n,onDragLeave:r,onDrop:i,onDown:a,onToggle:o,collapsed:s,filters:c})=>(l,u)=>{let f=!!s?.find(e=>e.name===l.name),p=!l.disabled&&!f;return d` <div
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
				aria-label=${O(`Reorder column`)}
				variant="tertiary"
				icon-only
				class="pull"
				>${Pe({width:`16`,height:`16`})}</cosmoz-button
			>
			<label class="title" ?has-filter=${!re(c[l.name]?.filter)}
				>${l.title}</label
			>
			<input
				class="checkbox"
				type="checkbox"
				.checked=${p}
				@click=${o}
				.indeterminate=${f}
			/>
		</div>`},Ta=e=>{let{settings:t,settingsId:n,onSave:r,onReset:i,hasChanges:a,canReset:o,opened:s,setOpened:c,...u}=xa(e);return d` <div class="headline">
			<span> ${O(`Sort and filter`)} </span>
			<cosmoz-button
				variant="tertiary"
				aria-label="${O(`Close settings`)}"
				@click=${e=>{let t=e.currentTarget instanceof HTMLElement?e.currentTarget:null;t?.focus(),t?.blur()}}
			>
				${l({width:`16`,height:`16`})}
			</cosmoz-button>
		</div>

		<div class="contents">
			<div
				class="heading"
				?data-opened=${s.columns}
				@click=${()=>c(e=>({...e,columns:!e.columns}))}
				part="columns columns-heading"
			>
				${O(`Columns`)} ${Oe({width:`20`,height:`20`})}
			</div>
			<cosmoz-collapse
				?opened="${s.columns}"
				part="columns columns-content"
			>
				<div class="list">${t.columns?.map(wa(u))}</div>
			</cosmoz-collapse>

			<div
				class="heading"
				?data-opened=${s.sort}
				@click=${()=>c(e=>({...e,sort:!e.sort}))}
			>
				${O(`Sort on`)} ${Oe({width:`20`,height:`20`})}
			</div>
			<cosmoz-collapse ?opened=${s.sort}> ${Ci()} </cosmoz-collapse>

			<div
				class="heading"
				?data-opened=${s.group}
				@click=${()=>c(e=>({...e,group:!e.group}))}
				part="groups groups-heading"
			>
				${O(`Group on`)} ${Oe({width:`20`,height:`20`})}
			</div>
			<cosmoz-collapse ?opened=${s.group} part="groups groups-heading"
				>${Si()}</cosmoz-collapse
			>
		</div>

		${C(n,()=>d`<div class="buttons">
					<cosmoz-button
						variant="tertiary"
						@click=${i}
						?disabled=${!o}
					>
						${O(`Reset`)}
					</cosmoz-button>
					<cosmoz-button
						variant="primary"
						@click=${r}
						?disabled=${!a}
					>
						${O(`Save`)}
					</cosmoz-button>
				</div>`)}`},customElements.define(`cosmoz-omnitable-settings-ui`,N(Ta,{styleSheets:[Me(_a)]})),Ea=({config:e,newLayout:t})=>d`
	<cosmoz-dropdown
		.placement="${t?`bottom-start`:`bottom-end`}"
		.middleware="${Ca}"
	>
		<div title="${O(`Sort and filter`)}" slot="button">
			${C(t,()=>d`<div class="headerDots">...</div>`,()=>d` ${S({width:`20`,height:`20`,styles:`color: var(--cz-color-text-primary)`})}`)}
			${C(e?.badge,()=>d`<div class="badge"></div>`)}
		</div>
		<cosmoz-omnitable-settings-ui
			exportparts="columns, groups"
			.config=${e}
		></cosmoz-omnitable-settings-ui>
	</cosmoz-dropdown>
`,customElements.define(`cosmoz-omnitable-settings`,N(Ea,{styleSheets:[Me(va)]}))})))()}var Oa,ka,Aa,ja,Ma;function Na(){return(Na=e((()=>{ye(),Oa=[`sortOn`,`descending`,`groupOn`,`groupOnDescending`],ka=e=>t=>typeof t==`object`&&!!t&&`name`in t&&t.name===e,Aa=(e=[],t=[],n=[])=>{let r=t.filter(t=>e.some(ka(t.name))),i=e.filter(e=>e.name!=null&&!t.some(ka(e.name))&&!n.some(ka(e.name))),a=n.filter(e=>!t.some(ka(e.name)));return[...r,...a.flatMap(t=>{let n=e.find(e=>e.name===t.name);return n?{...t,title:n.title??t.title??``,minWidth:parseInt(n.minWidth??`0`,10)}:[]}),...i.map(e=>{let{name:t,title:n,priority:r,minWidth:i,width:a,flex:o}=e;return{name:t??``,title:n??``,priority:r??0,minWidth:parseInt(i??`0`,10),width:parseInt(a??`0`,10),flex:parseInt(o??`0`,10)}})]},ja=(e,t)=>({...t,...se(Array.from(Oa))(e),columns:e.columns?.map(se([`name`,`priority`,`width`,`flex`,`disabled`]))??t?.columns}),Ma=({columns:e,settings:t,savedSettings:n,initial:r})=>({...Object.fromEntries(Oa.flatMap(e=>r?.[e]==null?[]:[[e,r[e]]])),...n?se(Array.from(Oa))(n):{},...t,columns:Aa(e,t?.columns,n?.columns)})})))()}var Pa;function Fa(){return(Fa=e((()=>{Pa=({prefix:e=`omnitable-`}={})=>({write:async(t,n)=>{let r=e+t;try{n?localStorage.setItem(r,JSON.stringify(n)):localStorage.removeItem(r)}catch(e){console.error(e)}},read:async t=>{if(!t)return null;try{let n=localStorage.getItem(e+t);return n==null?null:JSON.parse(n)}catch(e){return console.error(e),null}}})})))()}var Ia,La;function Ra(){return(Ra=e((()=>{A(),Fa(),Ia=ae(Pa),La=()=>{let e=r(Ia);return y(()=>e(),[e])}})))()}function za(){return(za=e((()=>{Ra()})))()}var Ba;function Va(){return(Va=e((()=>{A(),za(),Na(),Ba=(e,t,n,r)=>{let[i,a]=p(e?void 0:null),{read:o,write:s}=La();return c(async()=>{e&&a(await o(e))},[e,o]),{settingsId:e,savedSettings:i,onSave:u(async()=>{if(!e)return;let r=ja(t,i);await s(e,r),n(),a(r)},[t,i]),onReset:u(async()=>{n(),e&&i!=null&&(await s(e),a(null)),r?.()},[e,i,s,r]),hasChanges:t!=null,canReset:t!=null||i!=null}}})))()}var Ha;function Ua(){return(Ua=e((()=>{A(),Cn(),Na(),Va(),Ha=({settingsId:e,host:t})=>{let n=y(()=>Object.fromEntries(Oa.map(e=>[e,t[e]])),[]),r=i(),a=u(()=>{r.current?.(n)},[n]),[o,s]=p(),[c,l]=p({columns:!0,sort:!0}),{savedSettings:d,...f}=Ba(e,o,s,a),{enabledColumns:m,disabledFiltering:h}=t,g=Sn(t,{enabledColumns:m,disabledFiltering:h}),_=y(()=>Ma({columns:g,settings:o,savedSettings:d??void 0,initial:n}),[g,o,d]),v=y(()=>_.columns.map(e=>g.find(t=>t.name===e.name)).filter(e=>e!==void 0),[g,..._.columns.map(e=>e.name)]);return{...f,savedSettings:d,opened:c,setOpened:l,settings:_,columns:v,setSettings:s,resetRef:r}}})))()}function Wa(){return(Wa=e((()=>{Da(),Ua()})))()}var Ga,Ka;function qa(){return(qa=e((()=>{Ga=e=>Number.isFinite(e)?e:0,Ka=(e,t)=>{let n=[],[r,i]=e.reduce(([e,t],{width:n,flex:r})=>[e+n,t+r],[0,0]),a=t-r,o=Ga(a/i),s=0,c=0,l=0;for(let t=0;t<e.length;t++){let{width:i,minWidth:u,flex:d}=e[t];u>i+(a>=0?o*d:i*a/r)?(s+=i,c+=u,l+=d,n[t]=u):d===0&&(s+=i,c+=i,n[t]=i)}r-=s,a=t-c-r,i-=l,o=Ga(a/i);for(let t=0;t<e.length;t++){if(n[t]!=null)continue;let{width:i,flex:s}=e[t],c=a>=0?o*s:i*a/r;n[t]=i+c}return n}})))()}var Ja,Ya,Xa;function Za(){return(Za=e((()=>{qa(),Q(),Ja=(e,t)=>{let n=sa(e,e=>e!=null&&e>0),r=(e,t)=>`.cell[name="${e}"], cosmoz-omnitable-skeleton::part(cell-${e}){width: ${t}px;padding: 0 min(3px, ${t/2}px)}`,i=e=>`cosmoz-omnitable-resize-nub[name="${e}"]{display:none}`,a=e=>`cosmoz-omnitable-resize-nub[name="${e}"], .cell[name="${e}"]{display:none}`,o=0,s=0;return t.map((t,c)=>{let l=e[c];if(l==null||l===0)return a(t.name);o+=l;let u=Math.round(o),d=u-s;s=u;let f=r(t.name,d);return c===n?`${f}\n${i(t.name)}`:f}).join(`
`)},Ya=(e,t,n)=>{let r=e.filter(e=>!e.hidden),i=r.reduce((e,{width:t})=>e+t,0);if(r.length>1&&i>t)return Ya(r.slice(1),t,n);let a=r.reduce(([e,t],n,r)=>[Math.max(e,n.index),n.index>e?r:t],[-1,-1])[1];return a!==-1&&(r[a].flex=1),Ka(r,t).reduce((e,t,n)=>(e[r[n].index]=t,e),Array(n).fill(void 0))},Xa=(e,t)=>e.length===0?`.cell {display: none;}`:Ja(e,t)})))()}var Qa;function $a(){return($a=e((()=>{A(),Qa=(e,t)=>c(()=>{let n=new ResizeObserver(([e])=>{e.contentRect?.width!==0&&t(e.contentRect.width-104)});return n.observe(e),()=>n.unobserve(e)},[])})))()}var eo;function to(){return(to=e((()=>{A(),$a(),eo=e=>{let[t,n]=p(()=>e.getBoundingClientRect().width-104);return Qa(e,n),t}})))()}var no;function ro(){return(ro=e((()=>{A(),Za(),no=({canvasWidth:e,groupOnColumn:t,layoutColumns:n,config:r})=>y(()=>{if(!Array.isArray(r)||e==null||e===0)return[];let i=r.map((e,n)=>({minWidth:e.minWidth,width:e.width,flex:e.flex,priority:e.priority,name:e.name,index:n,hidden:e.name===t?.name||e.disabled})).map(e=>n==null?e:{...e,hidden:!n.includes(e.name)}).sort(({index:e,priority:t},{index:n,priority:r})=>t===r?n-e:t-r);return Ya(i,e,i.length)},[e,t,r])})))()}var io;function ao(){return(ao=e((()=>{A(),io=({host:e,canvasWidth:t,columns:n})=>{let r=e.miniBreakpoint??480,i=y(()=>t<=r,[t,r]),a=y(()=>i?n?.filter(e=>e.mini!=null).sort((e,t)=>(e.mini??0)-(t.mini??0)):[],[n,i]),o=y(()=>a.slice(1),[a]),s=a[0],l=!!s&&e.renderItem==null;return c(()=>{e.toggleAttribute(`mini`,l)},[l]),{isMini:l&&i,hasMiniColumn:l,miniColumn:s,miniColumns:o}}})))()}var oo;function so(){return(so=e((()=>{A(),oo=({host:e,canvasWidth:t,layout:n,setSettings:r,requestTween:a})=>{let o=i();o.current=e=>{a(),r(r=>{let i=r.columns,{detail:{newWidth:a,column:o}}=e,s=i.findIndex(e=>e.name===o.name),c=[],l=i.reduce((e,t)=>Math.max(e,t.priority),-1/0);for(let e=0;e<n.length;e++)if(c[e]={...i[e]},e<s&&n[e]&&(c[e].width=n[e],c[e].flex=0,c[e].priority=l),e===s){let r=n.reduce((e,t,n)=>n<s&&t?e-t:e,t);c[e].width=Math.min(r,Math.max(a,i[e].minWidth)),c[e].flex=0,c[e].priority=l}return{...r,columns:c}})},c(()=>{let t=e=>o.current?.(e);return e.addEventListener(`column-resize`,t),()=>e.removeEventListener(`column-resize`,t)},[])}})))()}var co,lo,uo;function fo(){return(fo=e((()=>{E(),le(),A(),co=(e,t)=>{let n=y(()=>{let t=!1,n,r=()=>{t&&(n=requestAnimationFrame(r),e()&&(t=!1))};return{start:()=>{t=!0,cancelAnimationFrame(n),r()},stop:()=>{t=!1,cancelAnimationFrame(n)}}},[]);c(()=>{n.start()},t),c(()=>()=>n.stop(),[])},lo=(e=0,t=0)=>Math.abs(e-t)<.1,uo=(e,t=1.9,n=Ae,r)=>{let i=je({target:e,speedFactor:t,onConverge:r}),a=u(()=>{if(!i.tween)return i.tween=i.target,n(i.tween),i.onConverge?.(),!0;if(i.target.every((e,t)=>i.tween[t]===e))return n(i.tween),i.onConverge?.(),!0;if(i.tween=i.target.map((e,t)=>lo(i.tween[t],e)?e:(i.tween[t]??0)+((e??0)-(i.tween[t]??0))/i.speedFactor||0),n(i.tween),i.tween.every((e,t)=>e===i.target[t]))return i.onConverge?.(),!0},[]);co(a,[e])}})))()}var po,mo,ho;function go(){return(go=e((()=>{le(),A(),Za(),to(),ro(),ao(),so(),fo(),po=e=>{let t=y(()=>new CSSStyleSheet,[]);return c(()=>{e.shadowRoot.adoptedStyleSheets=[...e.shadowRoot.adoptedStyleSheets,t]},[]),t},mo=e=>{c(()=>{e.toggleAttribute(`compact`,e.compact===!0)},[e.compact])},ho=({host:e,columns:t,settings:n,setSettings:r,resizeSpeedFactor:i,sortAndGroupOptions:a})=>{let o=eo(e),{isMini:s,hasMiniColumn:c,miniColumn:l,miniColumns:d}=io({host:e,canvasWidth:o,columns:t});mo(e);let{groupOnColumn:f}=a,m=c?[l.name]:e.headerColumns??null,h=no({canvasWidth:o,groupOnColumn:f,layoutColumns:m,config:n.columns}),g=po(e),_=n.columns.filter((e,t)=>h[t]==null&&e.name!==f?.name&&!e.disabled).map(e=>e.name),v=y(()=>_.map(e=>t.find(t=>t.name===e)),[t,_.join()]),[b,x]=p(1),S=u(()=>x(i??1.9),[i]),ee=u(()=>x(1),[]),te=je({columns:n.columns});return uo(h,b,e=>{let t=Xa(e,te.columns);g.replaceSync(t)},ee),oo({host:e,canvasWidth:o,layout:h,setSettings:e=>r(e(n)),requestTween:S}),{isMini:s,collapsedColumns:v,miniColumns:d,requestTween:S}}})))()}var _o;function vo(){return(vo=e((()=>{_o=({host:e,...t})=>{let{csvFilename:n=`omnitable.csv`,xlsxFilename:r=`omnitable.xlsx`,xlsxSheetname:i=`Omnitable`,topPlacement:a=`top-end`}=e;return{csvFilename:n,xlsxFilename:r,xlsxSheetname:i,topPlacement:a,...t}}})))()}var yo;function bo(){return(bo=e((()=>{A(),Q(),yo=({host:e,selectedItems:t,data:n,dataIsValid:r,columns:i,sortAndGroupOptions:a,collapsedColumns:o,settings:s,filterFunctions:c,settingS:l,filters:u,setFilterState:d,hideSelectAll:f,headerColumns:p,requestTween:m,...h})=>{let g=y(()=>p==null?i:i.filter(e=>p.includes(e.name)),[i,p]),_=t===Z||!!n&&n.length>0&&Array.isArray(t)&&t.length===n.length,v=t=>{if(!(t.target instanceof HTMLInputElement))return;let n=e.shadowRoot.querySelector(`#groupedList`);t.target.checked?n.selectAll():n.deselectAll()},{groupOnColumn:b}=a,x=y(()=>[b,...o,...s.columns.filter(e=>e.disabled)].some(e=>!!e&&!!e.name&&Object.keys(c).includes(e.name)),[c,s,o]);return{allSelected:_,onAllCheckboxChange:v,data:n,dataIsValid:r,columns:g,settingsConfig:y(()=>({...l,collapsed:o,badge:x,filters:u,requestTween:m}),[l,o,x,u,m]),filters:u,groupOnColumn:b,setFilterState:d,hideSelectAll:f,sortAndGroup:a.sortAndGroup,...h}}})))()}var xo,So;function Co(){return(Co=e((()=>{tt(),h(),A(),D(),xo=e=>e?`groupRow groupRow-folded`:`groupRow`,So=(e,t,{selected:n,folded:r,toggleFold:i,onCheckboxChange:a,groupOnColumn:o,dataIsValid:s})=>d` <div
		class="${xo(r)}"
		part="groupRow groupRow-${t}"
	>
		<input
			class="checkbox"
			type="checkbox"
			.checked=${n}
			.dataItem=${e}
			@input=${a}
			?disabled=${!s}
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
			aria-label=${O(`Expand or collapse`)}
			variant="tertiary"
			icon-only
			class="expand"
			?aria-expanded="${r}"
			@click=${i}
		>
			${Oe({width:`16`,height:`16`})}
		</cosmoz-button>
	</div>`})))()}var wo;function To(){return(To=e((()=>{w(),wo=({item:e,index:t})=>n=>C((n?.length??0)>0,()=>d`
				<div class="itemRow-minis" part="item-minis">
					${n.map(n=>d`<div
								class="itemRow-mini"
								part="item-mini item-mini-${n.name}"
							>
								${(n.renderMini??n.renderCell)(n,{item:e,index:t})}
							</div>`)}
				</div>
			`)})))()}var Eo;function Do(){return(Do=e((()=>{tt(),h(),pe(),A(),D(),To(),Eo=(e,t,{selected:n,expanded:r,toggleCollapse:i,columns:a,collapsedColumns:o,miniColumns:s,onItemClick:c,onCheckboxChange:l,onItemChange:u,rowPartFn:f,groupOnColumn:p,dataIsValid:m,onRowContextMenu:h})=>d`
	<div
		?selected=${n}
		part="${[`itemRow`,`itemRow-${t}`,f?.(e,t)].filter(Boolean).join(` `)}"
		.dataIndex=${t}
		.dataItem=${e}
		class="itemRow"
		@click=${c}
		@contextmenu=${h}
	>
		<div class="itemRow-wrapper" part="itemRow-wrapper">
			<input
				class="checkbox"
				type="checkbox"
				part="checkbox"
				.checked=${n}
				.dataItem=${e}
				@input=${l}
				?disabled=${!m}
			/>
			<cosmoz-omnitable-item-row
				part="itemRow-inner"
				.columns=${a}
				.index=${t}
				.selected=${n}
				.expanded=${r}
				.item=${e}
				.groupOnColumn=${p}
				.onItemChange=${u}
			>
			</cosmoz-omnitable-item-row>
			<cosmoz-button
				aria-label=${O(`Expand or collapse`)}
				variant="tertiary"
				icon-only
				class="expand"
				?hidden="${re(o.length)}"
				?aria-expanded="${r}"
				@click="${i}"
			>
				${Oe({width:`16`,height:`16`})}
			</cosmoz-button>
		</div>
		${wo({item:e,index:t})(s)}
	</div>
	<cosmoz-omnitable-item-expand
		.columns=${o}
		.item=${e}
		?selected=${n}
		?expanded=${r}
		.groupOnColumn=${p}
		part="item-expand"
	>
	</cosmoz-omnitable-item-expand>
`})))()}var Oo,ko,Ao,jo;function Mo(){return(Mo=e((()=>{A(),w(),Ce(),et(),Oo=4,ko=(e=document)=>{let t=e.activeElement;return t?.shadowRoot?.activeElement?ko(t.shadowRoot):t},Ao=e=>[e,...e.querySelectorAll(`*`)].flatMap(e=>[...e.getAttribute(`role`)===`menuitem`?[e]:[],...e.shadowRoot?[...e.shadowRoot.children].flatMap(Ao):[]]),jo=(e,t,n)=>{let[r,a]=p(),o=i(),l=i(t),f=i({at:0}),m=e.rowMenu;l.current=t;let h=u((e,t)=>{let n=e.dataItem,r=l.current,i=Array.isArray(r)&&r.length>1&&r.includes(n);a({...t,items:i?r:[n],opener:ko()??void 0})},[]),g=u(e=>{e.stopPropagation();let t=e.currentTarget,n=e.composedPath().find(e=>e.dataItem),{trigger:r,at:i}=f.current;if(!n||r===t&&performance.now()-i<500)return;let{left:a,bottom:o}=t.getBoundingClientRect();h(n,{x:a,y:o+Oo,trigger:t})},[h]),_=u(e=>{e.composedPath().some(e=>e instanceof Element&&e.matches(`a[href]`))||document.getSelection()?.type===`Range`||(e.preventDefault(),h(e.currentTarget,{x:e.clientX,y:e.clientY}))},[h]);return c(()=>a(void 0),[n]),c(()=>{let t=o.current;if(!r||!t)return;t.showPopover(),t.focus(),r.trigger?.setAttribute(`aria-expanded`,`true`);let{width:n,height:i}=t.getBoundingClientRect(),a=r.y+i>innerHeight?r.y-i-Oo:r.y;t.style.left=`${Math.max(Oo,Math.min(r.x,innerWidth-n-Oo))}px`,t.style.top=`${Math.max(Oo,a)}px`;let s=e=>!e.composedPath().includes(t)&&t.hidePopover(),c=e.shadowRoot;return c.addEventListener(`scroll`,s,!0),()=>{c.removeEventListener(`scroll`,s,!0),r.trigger?.removeAttribute(`aria-expanded`)}},[r]),{onRowMenu:m?g:void 0,onRowContextMenu:m?_:void 0,renderRowMenu:()=>r&&m?d`<div
					popover="auto"
					class="row-menu"
					part="row-menu"
					role="menu"
					tabindex="-1"
					style=${$e({left:`${r.x}px`,top:`${r.y}px`})}
					${ke(e=>o.current=e)}
					@keydown=${e=>{if(e.defaultPrevented)return;let t=Ao(o.current),n=t.length-1,r=t.indexOf(ko()),i={ArrowDown:r<n?r+1:0,ArrowUp:r>0?r-1:n,Home:0,End:n}[e.key],a=i===void 0?void 0:t[i];a&&(e.preventDefault(),a.focus())}}
					@beforetoggle=${e=>{e.newState===`closed`&&(f.current={trigger:r.trigger,at:performance.now()},r.hadFocus=!!o.current?.matches(`:focus-within`))}}
					@toggle=${e=>{if(e.newState!==`closed`)return;let t=ko(),n=!t||t===document.body||!!o.current?.matches(`:focus-within`);r.hadFocus&&n&&(r.trigger??r.opener)?.focus(),a(void 0)}}
					@click=${e=>{e.composedPath().some(e=>e instanceof Element&&e.getAttribute(`role`)===`menuitem`)&&o.current?.hidePopover()}}
				>
					${m(r.items)}
				</div>`:s}}})))()}var No,Po,Fo;function Io(){return(Io=e((()=>{A(),Co(),Do(),Mo(),Q(),q(),No=e=>e instanceof HTMLInputElement,Po=e=>e instanceof HTMLElement,Fo=({host:e,error:t,dataIsValid:n,processedItems:r,columns:a,collapsedColumns:o,miniColumns:s,sortAndGroupOptions:l,rowPartFn:d,selectedItems:f,...p})=>{let{loading:m=!1,displayEmptyGroups:h=!1,compareItemsFn:g}=e,_=e.renderItem??Eo,v=e.renderGroup??So,b=i({shiftKey:!1,ctrlKey:!1}),x=u(t=>{if(!No(t.target))return;let n=t.target,r=n.dataItem,i=n.checked,a=e.shadowRoot.querySelector(`#groupedList`);b.current.shiftKey?a.toggleSelectTo(r,i):b.current.ctrlKey?(n.checked=!0,a.selectOnly(r)):a.toggleSelect(r,i),t.preventDefault(),t.stopPropagation()},[]);c(()=>{let t=({shiftKey:e,ctrlKey:t})=>{b.current={shiftKey:e,ctrlKey:t}};return e.addEventListener(`click`,t,!0),()=>e.removeEventListener(`click`,t,!0)},[]);let S=u(t=>{if(!Po(t.currentTarget))return;let n=t.currentTarget,r=t.composedPath();r.slice(0,r.indexOf(n)).some(e=>e instanceof Element&&e.matches(`a, .checkbox, .expand`))||e.dispatchEvent(new window.CustomEvent(`omnitable-item-click`,{bubbles:!0,composed:!0,detail:{item:n.dataItem,index:aa(n.dataItem)??n.dataIndex}}))},[]),{onRowMenu:ee,onRowContextMenu:te,renderRowMenu:C}=jo(e,f,r),{groupOnColumn:w}=l,ne=u((t,n)=>r=>kn(e,t,n,r),[]);return{...p,selectedItems:f,renderRowMenu:C,processedItems:r,dataIsValid:n,filterIsTooStrict:n&&r.length<1,loading:m,compareItemsFn:g,displayEmptyGroups:h,error:t,renderItem:y(()=>(e,t,r)=>_(e,aa(e)??t,{...r,columns:a,collapsedColumns:o,miniColumns:s,onItemClick:S,onCheckboxChange:x,onItemChange:ne,rowPartFn:d,groupOnColumn:w,dataIsValid:n,onRowMenu:ee,onRowContextMenu:te}),[_,ee,te,a,o,s,S,x,ne,d,w,n]),renderGroup:y(()=>(e,t,r)=>v(e,aa(e)??t,{...r,columns:a,onCheckboxChange:x,groupOnColumn:w,dataIsValid:n}),[v,a,x,w,n])}}})))()}var Lo;function Ro(){return(Ro=e((()=>{Lo=(e,t)=>{if(e===t)return 0;if(e==null)return-1;if(t==null)return 1;let n=typeof e,r=typeof t;return n===`object`&&r===`object`?e.toString()<t.toString()?-1:1:n===`number`&&r===`number`?e-t:n===`string`&&r===`string`?e<t?-1:1:n===`boolean`&&r===`boolean`?e?-1:1:(console.warn(`unsupported sort`,n,e,r,t),0)}})))()}var zo,Bo,Vo,Ho,Uo;function Wo(){return(Wo=e((()=>{E(),A(),Ro(),Cn(),ji(),Q(),zo=(e,t)=>(n,r)=>Lo(e(n),e(r))*(t?-1:1),Bo=e=>e.replace(/([a-z0-9])([A-Z])/gu,`$1-$2`).toLowerCase(),Vo=(e,t)=>{e&&t&&Object.entries(t).forEach(([t,n])=>{let r=e[gn];r.__ownChange=!0,Object.assign(r,{[t]:n}),r.__ownChange=!1,r.dispatchEvent(new CustomEvent(`${Bo(t)}-changed`,{bubbles:!0,detail:{value:n}}))})},Ho=Symbol(`unparsed`),Uo=({data:e,columns:t,hashParam:n,sortAndGroupOptions:r,noLocalSort:i,noLocalFilter:a})=>{let{groupOnColumn:o,groupOnDescending:s,sortOnColumn:l,descending:d}=r,f=u(([e,n])=>{let r=t.find(({name:t})=>t===e);return r==null?[e,void 0]:[e,n.filter&&r.serializeFilter(r,n.filter)]},[t]),p=u(([e,n])=>{let r=t.find(({name:t})=>t===e);if(r==null)return[e,{[Ho]:n}];let i={filter:r.deserializeFilter(r,n)};return Vo(r,i),[e,i]},[t]),[m,h]=Ti({},n,{multi:!0,suffix:`-filter--`,write:f,read:p}),g=u((e,n)=>h(r=>{let i=Te(n,r[e]);return Vo(t.find(t=>t.name===e),i),{...r,[e]:{...r[e],...i}}}),[t,h]),_=y(()=>Object.values(m).map(e=>e.filter),[m]),v=y(()=>Object.fromEntries(t.map(e=>[e.name,!e.noLocalFilter&&e.getFilterFn(e,m[e.name]?.filter)]).filter(e=>!!e[1])),[t,..._]),b=y(()=>!Array.isArray(e)||e.length===0?[]:Object.entries(v).length===0||a?e.slice():e.filter(e=>Object.values(v).every(t=>t(e))),[e,v,a]),x=y(()=>{if(!i&&!o&&l!=null&&l.sortOn!=null)return b.slice().sort(zo(e=>l.getComparableValue({...l,valuePath:l.sortOn},e),d));if(o!=null&&o.groupOn!=null){let e=b.reduce((e,t)=>{let n=o.getComparableValue({...o,valuePath:o.groupOn},t);if(n===void 0)return e;let r=e.find(e=>e.id===n);return r?(r.items.push(t),e):(r={id:n,name:n,items:[t]},[...e,r])},[]);return e.sort(zo(e=>o.getComparableValue({...o,valuePath:o.groupOn},e.items[0]),s)),!l||i?e:e.filter(e=>Array.isArray(e.items)).map(e=>(e.items.sort(zo(e=>l.getComparableValue({...l,valuePath:l.sortOn},e),d)),e))}return b},[b,o,s,l,d,i]),S=y(()=>{let e=0,t=0,n=[];return x.forEach(r=>{if(`items`in r&&Array.isArray(r.items))oa(r,t++),r.items.forEach(t=>{oa(t,e++),n.push(t)});else return oa(r,e++),n.push(r)},[]),n},[x]);return c(()=>{h(e=>Object.values(e).some(e=>e[Ho]!=null)?Object.fromEntries(Object.entries(e).map(([e,t])=>{let n=t[Ho];return n==null?[e,t]:p([e,n])})):e)},[p]),{processedItems:x,visibleData:S,filters:m,filterFunctions:v,setFilterState:g}}})))()}var Go,Ko,qo;function Jo(){return(Jo=e((()=>{x(),b(),A(),Go=e=>{let t=t=>{let n=e.data.indexOf(t);if(n<0)return null;let r=e.data.splice(n,1);if(e.data=e.data.slice(),Array.isArray(r)&&r.length>0)return r[0]},n=(t,n)=>{e.data.splice(t,1,n),e.data=e.data.slice()};return{removeItem:t,removeItems(e){let n=[];for(let r=e.length-1;r>=0;--r){let i=t(e[r]);i!=null&&n.push(i)}return n},replaceItemAtIndex:n,replaceItem(t,r){let i=e.data.indexOf(t);i>-1&&n(i,r)},selectItem(t){e.shadowRoot.querySelector(`#groupedList`).select(t)},selectAll(){e.shadowRoot.querySelector(`#groupedList`).selectAll()},deselectAll(){e.shadowRoot.querySelector(`#groupedList`).deselectAll()},deselectItem(t){e.shadowRoot.querySelector(`#groupedList`).deselect(t)},isItemSelected(t){return e.shadowRoot.querySelector(`#groupedList`).isItemSelected(t)}}},Ko=e=>{let[t,n]=p(!1);return c(()=>{e&&n(!0)},[e]),t},qo=({host:e,visibleData:t,filters:r,ready:i=!0,...o})=>{let{setFilterState:s}=o,l=y(()=>Go(e),[]),[u,d]=n(`selectedItems`,[]);a(o,Object.values(o)),a(l,Object.values(l)),c(()=>{let t=e=>{if(!(e instanceof CustomEvent))return;let t=e.detail;s(t.name,e=>({...typeof e==`object`&&e?e:{},...t.state}))};return e.addEventListener(`legacy-filter-changed`,t),()=>e.removeEventListener(`legacy-filter-changed`,t)},[]),j(`visibleData`,t),j(`sortedFilteredGroupedItems`,o.sortedFilteredGroupedItems),j(`sortOn`,o.sortOn),j(`descending`,o.descending),j(`isMini`,o.isMini),j(`settingsReady`,Ko(i));let f=y(()=>Object.fromEntries(Object.entries(r).filter(([,{filter:e}])=>e!==void 0).map(([e,{filter:t}])=>[e,t])),[r]);return j(`filters`,f,Object.values(f)),{selectedItems:u,setSelectedItems:d}}})))()}var Yo;function Xo(){return(Xo=e((()=>{Wa(),go(),vo(),bo(),Io(),Wo(),Jo(),Li(),Yo=e=>{let{hashParam:t,settingsId:n,data:r,resizeSpeedFactor:i,noLocal:a,noLocalSort:o=a,noLocalFilter:s=a,error:c,rowPartFn:l}=e,u=Ha({settingsId:n,host:e}),{settings:d,setSettings:f,columns:p,resetRef:m,savedSettings:h}=u,g=h!==void 0,_=Fi(p,t,{settings:d,setSettings:f,resetRef:m,ready:g}),{processedItems:v,visibleData:y,filters:b,setFilterState:x,filterFunctions:S}=Uo({data:r,columns:p,hashParam:t,sortAndGroupOptions:_,noLocalSort:o,noLocalFilter:s}),{isMini:ee,collapsedColumns:te,miniColumns:C,requestTween:w}=ho({host:e,columns:p,settings:d,setSettings:f,resizeSpeedFactor:i,sortAndGroupOptions:_}),ne=r&&Array.isArray(r)&&r.length>0,{selectedItems:re,setSelectedItems:T}=qo({host:e,visibleData:y,sortedFilteredGroupedItems:v,columns:p,filters:b,setFilterState:x,isMini:ee,ready:g,..._}),E=yo({host:e,selectedItems:re,sortAndGroupOptions:_,dataIsValid:ne,data:r,columns:p,filters:b,collapsedColumns:te,settings:d,filterFunctions:S,settingS:u,setFilterState:x,hideSelectAll:e.hideSelectAll===!0,headerColumns:e.headerColumns??null,requestTween:w});return{header:E,list:Fo({host:e,error:c,dataIsValid:ne,processedItems:v,selectedItems:re,setSelectedItems:T,columns:p,collapsedColumns:te,miniColumns:C,sortAndGroupOptions:_,rowPartFn:l}),footer:_o({host:e,selectedItems:re,allSelected:E.allSelected,setSelectedItems:T,columns:p,enableSelectAll:e.enableSelectAll,allItemsCount:e.allItemsCount})}}})))()}var Zo;function Qo(){return(Qo=e((()=>{A(),w(),Zo=e=>{let{item:t,index:n,renderFn:r}=e;return t==null||n==null||r==null?s:r(t,n)},customElements.define(`cosmoz-grouped-list-row`,N(Zo,{useShadowDOM:!1}))})))()}var $o,es,$,ts,ns,rs;function is(){return(is=e((()=>{$o=new WeakMap,es=e=>$o.get(e),$=e=>e?e.items instanceof Array:!1,ts=e=>{if(!Array.isArray(e)||e.length===0)return;let t=Array.isArray(e[0]?.items);if(!e.every(e=>Array.isArray(e.items)===t))throw Error(`Data must be homogeneous.`)},ns=(e,t,n)=>{if(Array.isArray(e))return ts(e),e.reduce((e,r)=>{let i=r;return i.items?i.items.length?n(r)?e.concat(r):e.concat(r,i.items.map(e=>($o.set(e,i),e))):t?e.concat(r):e:e.concat(r)},[])},rs=(e,t)=>e===t})))()}var as,os,ss,cs,ls;function us(){return(us=e((()=>{is(),as=e=>typeof e==`string`||typeof e==`number`||typeof e==`symbol`||typeof e==`object`&&!!e,os=e=>`id`in e&&as(e.id)?e.id:e,ss=e=>({flag:e,added:[],removed:[],all:new Set,allItems:!0}),cs=class{constructor(){this.set=new Set}of(e){return this.keys!==e&&(this.keys=e,this.set=new Set(e)),this.set}},ls=class{constructor(e={}){this.expandedMemo=new cs,this.foldedMemo=new cs,this.state={expandedItems:[],foldedGroups:[]},this.liveKeys=new Set,this.keyFn=e.itemKey??os}keyOf(e){return this.keyFn(e)}setItems(e){if(e===this.items)return;this.items=e;let t=new Set;for(let n of e??[])if(t.add(this.keyOf(n)),$(n))for(let e of n.items??[])typeof e==`object`&&e&&t.add(this.keyOf(e));this.liveKeys=t}getState(){return this.state}keysOf(e){let t=e===`expanded`?this.state.expandedItems:this.state.foldedGroups;return(e===`expanded`?this.expandedMemo:this.foldedMemo).of(t)}isExpanded(e){return this.keysOf(`expanded`).has(this.keyOf(e))}isFolded(e){return this.keysOf(`folded`).has(this.keyOf(e))}toggle(e,t,n){if(!this.liveKeys.has(e))return;let r=t===`expanded`?this.state.expandedItems:this.state.foldedGroups,i=this.keysOf(t).has(e),a=n===void 0?!i:n;if(a===i)return;let o=a?[...r,e]:r.filter(t=>t!==e);return this.state=t===`expanded`?{expandedItems:o,foldedGroups:this.state.foldedGroups}:{expandedItems:this.state.expandedItems,foldedGroups:o},{flag:t,added:a?[e]:[],removed:a?[]:[e],all:new Set([e])}}}})))()}var ds;function fs(){return(fs=e((()=>{A(),us(),is(),ds=e=>{let[t]=p(()=>new ls),[n,r]=p();return t.setItems(e),{toggleFold:u((e,n)=>{if(!$(e))return;let i=t.toggle(t.keyOf(e),`folded`,n);return i!==void 0&&r(i),i},[]),toggleCollapse:u((e,n)=>{if($(e))return;let i=t.toggle(t.keyOf(e),`expanded`,n===void 0?void 0:!n);return i!==void 0&&r(i),i},[]),isExpanded:u(e=>t.isExpanded(e),[]),isFolded:u(e=>t.isFolded(e),[]),keyOf:u(e=>t.keyOf(e),[]),stateChange:n}}})))()}var ps,ms,hs,gs,_s;function vs(){return(vs=e((()=>{A(),Q(),us(),is(),ps=e=>$(e)&&e.items?e.items:[e],ms=(e,t,n)=>{let r=t.map(e),i=n.map(e);return{flag:`selected`,added:r,removed:i,all:new Set([...r,...i])}},hs=(e,t,n)=>{if(e===t)return;if(e===Z||t===Z)return ss(`selected`);let r=new Set(e.map(n)),i=new Set(t.map(n)),a=[...i].filter(e=>!r.has(e)),o=[...r].filter(e=>!i.has(e));if(a.length!==0||o.length!==0)return{flag:`selected`,added:a,removed:o,all:new Set([...a,...o])}},gs=(e,t,n)=>{let{pending:r,selectedItems:i}=e;if(r.length===0)return hs(i,t,n);let a=[],o=[],s=new Set;for(let e of r){if(e.allItems)return e;for(let t of e.added)a.push(t),s.add(t);for(let t of e.removed)o.push(t),s.add(t)}return Array.isArray(i)&&Array.isArray(t)&&a.length-o.length===t.length-i.length?{flag:`selected`,added:a,removed:o,all:s}:hs(i,t,n)},_s=({compareItemsFn:e,data:t,flatData:r,keyOf:i=os})=>{let[a,o]=n(`selectedItems`,()=>[]),s=y(()=>({selectedItems:a,data:t,flatData:r,compareItemsFn:e,keyOf:i,lastSelection:void 0,pending:[],change:void 0}),[]);s.selectedItems!==a&&(s.change=gs(s,a,i),s.pending=[]),s.selectedItems=a,s.data=t,s.flatData=r,s.compareItemsFn=e,s.keyOf=i;let l=u(e=>{let t=s.selectedItems;return t===Z||t.includes(e)},[]),d=u(e=>s.selectedItems===Z||(e.items?.every(l)??!1),[l]),f=u(e=>l(e)||$(e)&&d(e),[l,d]),p=u(e=>{let t=ps(e),n=s.selectedItems;if(n!==Z){let e=t.filter(e=>!n.includes(e));e.length>0&&s.pending.push(ms(s.keyOf,e,[]))}o(e=>e===Z?e:[...e,...t.filter(t=>!e.includes(t))]),s.lastSelection=e},[]),m=u(e=>{let t=ps(e),n=s.selectedItems;if(n===Z)s.pending.push(ss(`selected`));else{let e=t.filter(e=>n.includes(e));e.length>0&&s.pending.push(ms(s.keyOf,[],e))}o(e=>e===Z?(s.flatData??[]).filter(e=>!$(e)).filter(e=>!t.includes(e)):e.filter(e=>!t.includes(e))),s.lastSelection=e},[]),h=u(e=>{s.pending.push(ss(`selected`)),o(ps(e).slice()),s.lastSelection=e},[]),g=u(()=>{s.pending.push(ss(`selected`)),o(s.data.flatMap(e=>ps(e))),s.lastSelection=void 0},[]),_=u(()=>{let e=s.selectedItems;(e===Z||e.length>0)&&s.pending.push(ss(`selected`)),o([]),s.lastSelection=void 0},[]),v=u((e,t=!f(e))=>t?p(e):m(e),[f,p,m]),b=u((e,t)=>{let{flatData:n,compareItemsFn:r,lastSelection:i}=s;if(!n)return;let a=i?n.findIndex(e=>r(e,i)):-1;if(a<0)return v(e,t);let[o,c]=[a,n.indexOf(e)].sort((e,t)=>e-t);n.slice(o,c+1).forEach((e,n,r)=>{n>0&&n<r.length-1&&$(e)||v(e,t)}),s.lastSelection=e},[v]);return c(()=>o(t=>t!==Z&&t.length>0&&r?r.filter(n=>t.find(t=>e(n,t))):t),[r]),{selectedItems:a,selectionChange:s.change,isItemSelected:l,isGroupSelected:d,isSelected:f,select:p,deselect:m,selectOnly:h,selectAll:g,deselectAll:_,toggleSelect:v,toggleSelectTo:b}}})))()}var ys,bs,xs,Ss;function Cs(){return(Cs=e((()=>{Ee(),x(),A(),w(),Qo(),fs(),vs(),is(),ys={host:{position:`relative`,display:`flex`,flexDirection:`column`}},bs=(e,t,n)=>{if(n.allItems||n.all.has(t(e)))return!0;if($(e))return(e.items??[]).some(e=>n.all.has(t(e)));let r=es(e);return r!==void 0&&n.all.has(t(r))},xs=e=>{let{data:t,renderItem:n,renderGroup:r,displayEmptyGroups:i,compareItemsFn:o=rs}=e,{toggleFold:s,toggleCollapse:c,isExpanded:l,isFolded:d,keyOf:f,stateChange:p}=ds(t),m=y(()=>ns(t,i,d),[t,i,p]),h=u(t=>{for(let n of e.querySelectorAll(`cosmoz-grouped-list-row`)){if(n.closest(`cosmoz-grouped-list`)!==e)continue;let r=n.item;r!=null&&bs(r,f,t)&&(n.rev=t)}},[f]),_=u((e,t)=>{let n=s(e,t);return n!==void 0&&h(n),n},[s,h]),v=u((e,t)=>{let n=c(e,t);return n!==void 0&&h(n),n},[c,h]),{selectionChange:b,isItemSelected:x,isGroupSelected:S,isSelected:ee,select:te,deselect:C,selectOnly:w,selectAll:ne,deselectAll:re,toggleSelect:T,toggleSelectTo:E}=_s({compareItemsFn:o,data:t,flatData:m,keyOf:f});g(()=>{b!==void 0&&h(b)},[b,h]);let ie=u((e,t)=>$(e)?r(e,t,{selected:S(e),folded:d(e),toggleSelect:t=>T(e,typeof t==`boolean`?t:void 0),toggleFold:()=>_(e)}):n(e,t,{selected:x(e),expanded:l(e),toggleSelect:t=>T(e,typeof t==`boolean`?t:void 0),toggleCollapse:()=>v(e)}),[n,r]);g(()=>{Object.assign(e.style,ys.host)},[]);let ae={toggleFold:_,toggleCollapse:v,isItemSelected:x,isGroupSelected:S,isSelected:ee,select:te,deselect:C,selectOnly:w,selectAll:ne,deselectAll:re,toggleSelect:T,toggleSelectTo:E};return a(ae,Object.values(ae)),{renderRow:ie,flatData:m}},Ss=({renderRow:e,flatData:t})=>xe({items:t,renderItem:(t,n)=>d`<cosmoz-grouped-list-row
				.item=${t}
				.index=${n}
				.renderFn=${e}
			></cosmoz-grouped-list-row>`})})))()}var ws;function Ts(){return(Ts=e((()=>{A(),Cs(),ws=e=>Ss(xs(e)),customElements.define(`cosmoz-grouped-list`,N(ws,{useShadowDOM:!1}))})))()}function Es(){return(Es=e((()=>{Ts()})))()}var Ds,Os,ks;function As(){return(As=e((()=>{Ke(),zt(),hi(),_i(),Bi(),Gi(),Ji(),A(),We(),w(),Ge(),ie(),Zi(),la(),da(),ga(),Xo(),Q(),Es(),Co(),Do(),Ds=e=>window.ShadyCSS?.ApplyShim?.transformCssText?.(e)||e,Os=e=>{let{header:t,list:n,footer:r}=Yo(e),i=n.loading&&n.processedItems.length>0,a=r.selectedItems===Z||r.selectedItems.length>0;return d`
		<style>
			${Ne([],()=>Ds(Xi))}
		</style>

		<div
			class=${ct({mainContainer:!0,"has-selection":a})}
		>
			${ua(t)}
			<div
				class=${ct({tableContent:!0,"has-spinner":i})}
				id="tableContent"
			>
				${ha(t,n)}
			</div>
			${ca(r)}
		</div>
		${n.renderRowMenu()}

		<div id="columns">
			<slot id="columnsSlot"></slot>
		</div>
	`},customElements.define(`cosmoz-omnitable`,N(Os,{observedAttributes:[`hash-param`,`sort-on`,`group-on`,`descending`,`group-on-descending`,`hide-select-all`,`settings-id`,`no-local`,`no-local-sort`,`no-local-filter`,`disabled-filtering`,`loading`,`mini-breakpoint`,`compact`,`inline`,`enable-select-all`]})),ks=`
	<slot name="actions" slot="actions"></slot>
`,d(Object.assign([ks],{raw:[ks]})),Ve(Object.assign([ks],{raw:[ks]}))})))()}var js,Ms,Ns,Ps,Fs;function Is(){return(Is=e((()=>{w(),tt(),ft(),Tt(),As(),St(),js={title:`Components/ComsmozOmnitableFullDemo`,component:`cosmoz-omnitable`,tags:[`autodocs`],args:{loading:!1,locale:`en`,sortOn:``,groupOn:``,descending:!1,groupOnDescending:!1,hashParam:``,settingsId:``,selectedItems:[],disabledFiltering:!1,enableSelectAll:!1,allItemsCount:1e4},argTypes:{loading:{control:`boolean`,description:`Show loading state`,table:{defaultValue:{summary:`false`}}},locale:{control:`select`,options:[`en`,`fr`,`sv`],description:`Language locale`,table:{defaultValue:{summary:`en`}}},selectedItems:{control:`object`,description:`Show selected items`},allItemsCount:{control:`number`,description:`Total number of items`},data:{control:`object`,description:`Show specified items`},sortOn:{control:`text`,description:`Column property name to sort on (e.g., "amount", "date", "id")`},groupOn:{control:`text`,description:`Column property name to group on (e.g., "amount", "date", "id")`},descending:{control:`boolean`,description:`Sort on descending`},groupOnDescending:{control:`boolean`,description:`Group on descending`},hashParam:{control:`text`,description:`Hash parameter for URL state management`},settingsId:{control:`text`,description:`ID for storing table settings`},disabledFiltering:{control:`boolean`,description:`Disable filter inputs in all column headers`,table:{defaultValue:{summary:`false`}}}},render:e=>d`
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
                    ${rt({styles:`vertical-align: middle; fill: currentColor;`})}
                    <span>Remove items</span>
                </cosmoz-button>
            </cosmoz-omnitable>
        `,play:async()=>{console.log(`Current hash:`,window.location.hash)}},Ms={args:{data:Ct(10,10,10)}},Ns={args:{data:Ct(2,2,10)}},Ps={args:{data:[]}},Fs=[`TableWithLargeData`,`TableWithSmallData`,`TableWithNoData`],Ms.parameters={...Ms.parameters,docs:{...Ms.parameters?.docs,source:{originalSource:`{
  args: {
    data: generateTableDemoData(10, 10, 10)
  }
}`,...Ms.parameters?.docs?.source}}},Ns.parameters={...Ns.parameters,docs:{...Ns.parameters?.docs,source:{originalSource:`{
  args: {
    data: generateTableDemoData(2, 2, 10)
  }
}`,...Ns.parameters?.docs?.source}}},Ps.parameters={...Ps.parameters,docs:{...Ps.parameters?.docs,source:{originalSource:`{
  args: {
    data: []
  }
}`,...Ps.parameters?.docs?.source}}}})))()}Is();export{Ms as TableWithLargeData,Ps as TableWithNoData,Ns as TableWithSmallData,Fs as __namedExportsOrder,js as default};