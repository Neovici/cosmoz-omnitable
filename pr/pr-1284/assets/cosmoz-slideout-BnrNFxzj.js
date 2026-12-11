import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{B as t,C as n,D as r,Dt as i,E as a,Ht as o,I as s,It as c,Jt as l,Kt as u,L as d,Mt as f,O as p,Pt as m,R as h,Rt as g,S as _,T as v,Tt as y,Ut as b,Xt as x,Yt as S,a as ee,at as C,b as w,bt as T,ct as te,d as ne,et as re,ft as ie,i as ae,it as oe,lt as se,mt as ce,nt as E,ot as le,pt as ue,q as de,r as fe,rt as pe,st as me,tt as D,u as he,w as ge,x as _e,xt as O}from"./iframe-DxtXFicX.js";var ve,ye;function be(){return(be=e((()=>{ve={duration:250},ye=e=>(t,n,r)=>{let i=`max`+e.charAt(0).toUpperCase()+e.slice(1);Object.assign(t.style,{[i]:``,display:``,overflow:`hidden`});let{[e]:a}=t.getBoundingClientRect(),o=[0,a],[s,c]=n?o:o.slice().reverse(),l=t.animate([{[i]:`${s}px`},{[i]:`${c}px`}],{...ve,...r});l.onfinish=()=>Object.assign(t.style,{[i]:``,display:n?``:`none`,overflow:n?``:`visible`})}})))()}var xe;function Se(){return(Se=e((()=>{xe=(e=HTMLElement)=>class extends e{connectedCallback(){super.connectedCallback?.(),this.dispatchEvent(new CustomEvent(`connected`))}disconnectedCallback(){super.disconnectedCallback?.(),this.dispatchEvent(new CustomEvent(`disconnected`))}}})))()}var Ce,we;function Te(){return(Te=e((()=>{T(),S(),Se(),Ce=b`
	:host {
		position: fixed;
		left: -9999999999px;
		min-width: 72px;
		box-sizing: border-box;
		padding: var(--cosmoz-dropdown-spacing, 0px);
		z-index: var(--cosmoz-dropdown-z-index, 2);
		border-radius: var(--cosmoz-dropdown-border-radius, 15px);
	}
	:host(:popover-open) {
		margin: 0;
		border: 0;
		padding: 0;
		overflow: visible;
	}
	.wrap {
		background: var(
			--cosmoz-dropdown-menu-bg-color,
			var(--cz-color-bg-primary)
		);
		box-shadow: var(--cosmoz-dropdown-box-shadow, var(--cz-shadow-sm));
		border-radius: var(--cosmoz-dropdown-border-radius, var(--cz-radius-sm));
	}
	::slotted(*) {
		display: block;
	}
`,we=()=>l`<div class="wrap" part="wrap"><slot></slot></div>`,customElements.define(`cosmoz-dropdown-content`,xe(O(we,{styleSheets:[Ce]})))})))()}function Ee(e,t,n){return A(e,He(t,n))}function De(e,t){return typeof e==`function`?e(t):e}function Oe(e){return e.split(`-`)[0]}function ke(e){return e.split(`-`)[1]}function Ae(e){return e===`x`?`y`:`x`}function je(e){return e===`y`?`height`:`width`}function k(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function Me(e){return Ae(k(e))}function Ne(e,t,n){n===void 0&&(n=!1);let r=ke(e),i=Me(e),a=je(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=Re(o)),[o,Re(o)]}function Pe(e){let t=Re(e);return[Fe(e),t,Fe(t)]}function Fe(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}function Ie(e,t,n){switch(e){case`top`:case`bottom`:return n?t?qe:Ke:t?Ke:qe;case`left`:case`right`:return t?Je:Ye;default:return[]}}function Le(e,t,n,r){let i=ke(e),a=Ie(Oe(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(Fe)))),a}function Re(e){let t=Oe(e);return Ge[t]+e.slice(t.length)}function ze(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function Be(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:ze(e)}function Ve(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}var He,A,Ue,We,j,Ge,Ke,qe,Je,Ye;function Xe(){return(Xe=e((()=>{He=Math.min,A=Math.max,Ue=Math.round,We=Math.floor,j=e=>({x:e,y:e}),Ge={left:`right`,right:`left`,bottom:`top`,top:`bottom`},Ke=[`left`,`right`],qe=[`right`,`left`],Je=[`top`,`bottom`],Ye=[`bottom`,`top`]})))()}function Ze(e,t,n){let{reference:r,floating:i}=e,a=k(t),o=Me(t),s=je(o),c=Oe(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=ke(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function Qe(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=De(t,e),p=Be(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=Ve(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=Ve(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var $e,et,tt,nt;function rt(){return(rt=e((()=>{Xe(),$e=50,et=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:Qe},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=Ze(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<$e&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=Ze(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},tt=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=De(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=Oe(r),_=k(o),v=Oe(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[Re(o)]:Pe(o)),x=p!==`none`;!d&&x&&b.push(...Le(o,m,p,y));let S=[o,...b],ee=await s.detectOverflow(t,h),C=[],w=i.flip?.overflows||[];if(l&&C.push(ee[g]),u){let e=Ne(r,a,y);C.push(ee[e[0]],ee[e[1]])}if(w=[...w,{placement:r,overflows:C}],!C.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(u!==`alignment`||_===k(t)||w.every(e=>k(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:w},reset:{placement:t}};let n=w.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=w.filter(e=>{if(x){let t=k(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o}if(r!==n)return{reset:{placement:n}}}return{}}}},nt=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=De(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=k(i),p=Ae(f),m=u[p],h=u[f],g=(e,t)=>Ee(t+d[e===`y`?`top`:`left`],t,t-d[e===`y`?`bottom`:`right`]);o&&(m=g(p,m)),s&&(h=g(f,h));let _=c.fn({...t,[p]:m,[f]:h});return{..._,data:{x:_.x-n,y:_.y-r,enabled:{[p]:o,[f]:s}}}}}}})))()}function it(){return typeof window<`u`}function M(e){return at(e)?(e.nodeName||``).toLowerCase():`#document`}function N(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function P(e){return((at(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function at(e){return it()?e instanceof Node||e instanceof N(e).Node:!1}function F(e){return it()?e instanceof Element||e instanceof N(e).Element:!1}function I(e){return it()?e instanceof HTMLElement||e instanceof N(e).HTMLElement:!1}function ot(e){return!it()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof N(e).ShadowRoot}function st(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=L(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function ct(e){return/^(table|td|th)$/.test(M(e))}function lt(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}function ut(e){let t=F(e)?L(e):e;return z(t.transform)||z(t.translate)||z(t.scale)||z(t.rotate)||z(t.perspective)||!ft()&&(z(t.backdropFilter)||z(t.filter))||vt.test(t.willChange||``)||yt.test(t.contain||``)}function dt(e){let t=R(e);for(;I(t)&&!pt(t);){if(ut(t))return t;if(lt(t))return null;t=R(t)}return null}function ft(){return bt??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),bt}function pt(e){return/^(html|body|#document)$/.test(M(e))}function L(e){return N(e).getComputedStyle(e)}function mt(e){return F(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function R(e){if(M(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||ot(e)&&e.host||P(e);return ot(t)?t.host:t}function ht(e){let t=R(e);return pt(t)?(e.ownerDocument||e).body:I(t)&&st(t)?t:ht(t)}function gt(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=ht(e),i=r===e.ownerDocument?.body,a=N(r);if(i){let e=_t(a);return t.concat(a,a.visualViewport||[],st(r)?r:[],e&&n?gt(e):[])}return t.concat(r,gt(r,[],n))}function _t(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var vt,yt,z,bt;function xt(){return(xt=e((()=>{vt=/transform|translate|scale|rotate|perspective|filter/,yt=/paint|layout|strict|content/,z=e=>!!e&&e!==`none`})))()}function St(e){let t=L(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=I(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=Ue(n)!==a||Ue(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function Ct(e){return F(e)?e:e.contextElement}function B(e){let t=Ct(e);if(!I(t))return j(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=St(t),o=(a?Ue(n.width):n.width)/r,s=(a?Ue(n.height):n.height)/i;return o&&Number.isFinite(o)||(o=1),s&&Number.isFinite(s)||(s=1),{x:o,y:s}}function wt(e){let t=N(e);return!ft()||!t.visualViewport?Gt:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Tt(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===N(e)}function V(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=Ct(e),o=j(1);t&&(r?F(r)&&(o=B(r)):o=B(e));let s=Tt(a,n,r)?wt(a):j(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=N(a),t=F(r)?N(r):r,n=e,i=_t(n);for(;i&&t!==n;){let e=B(i),t=i.getBoundingClientRect(),r=L(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=N(i),i=_t(n)}}return Ve({width:u,height:d,x:c,y:l})}function Et(e,t){let n=mt(e).scrollLeft;return t?t.left+n:V(P(e)).left+n}function Dt(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-Et(e,n),y:n.top+t.scrollTop}}function Ot(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=P(r),s=t?lt(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=j(1),u=j(0),d=I(r);if((d||!a)&&((M(r)!==`body`||st(o))&&(c=mt(r)),d)){let e=V(r);l=B(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?Dt(o,c):j(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function kt(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function At(e){let t=mt(e),n=e.ownerDocument.body,r=A(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=A(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+Et(e),o=-t.scrollTop;return L(n).direction===`rtl`&&(a+=A(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}function jt(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=N(e),a=P(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!ft()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(Et(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=Kt&&(s-=o)}return{width:s,height:c,x:l,y:u}}function Mt(e,t){let n=V(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=B(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function Nt(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=jt(e,n,t);else if(t===`document`)r=At(P(e));else if(F(t))r=Mt(t,n);else{let n=wt(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return Ve(r)}function Pt(e,t){let n=t.get(e);if(n)return n;let r=gt(e,[],!1).filter(e=>F(e)&&M(e)!==`body`),i=null,a=L(e).position===`fixed`,o=a?R(e):e;for(;F(o)&&!pt(o);){let e=L(o),t=ut(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=R(o)}return t.set(e,r),r}function Ft(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?lt(t)?[]:Pt(t,this._c):[].concat(n),r],o=Nt(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=Nt(t,a[e],i);s=A(n.top,s),c=He(n.right,c),l=He(n.bottom,l),u=A(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function It(e){let{width:t,height:n}=St(e);return{width:t,height:n}}function Lt(e,t,n){let r=I(t),i=P(t),a=n===`fixed`,o=V(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=j(0);if((r||!a)&&((M(t)!==`body`||st(i))&&(s=mt(t)),r)){let e=V(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=Et(i));let l=i&&!r&&!a?Dt(i,s):j(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function Rt(e){return L(e).position===`static`}function zt(e,t){if(!I(e)||L(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return P(e)===n&&(n=n.ownerDocument.body),n}function Bt(e,t){let n=N(e);if(lt(e))return n;if(!I(e)){let t=R(e);for(;t&&!pt(t);){if(F(t)&&!Rt(t))return t;t=R(t)}return n}let r=zt(e,t);for(;r&&ct(r)&&Rt(r);)r=zt(r,t);return r&&pt(r)&&Rt(r)&&!ut(r)?n:r||dt(e)||n}function Vt(e){return L(e).direction===`rtl`}function Ht(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Ut(e,t,n){let r=null,i,a=P(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=We(d),h=We(a.clientWidth-(u+f)),g=We(a.clientHeight-(d+p)),_=We(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:A(0,He(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!Ht(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=N(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function Wt(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=Ct(e),u=i||a?[...l?gt(l):[],...t?gt(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?Ut(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?V(e):null;c&&g();function g(){let t=V(e);h&&!Ht(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var Gt,Kt,qt,Jt,Yt,Xt,Zt;function Qt(){return(Qt=e((()=>{rt(),Xe(),xt(),Gt=j(0),Kt=25,qt=async function(e){let t=this.getOffsetParent||Bt,n=this.getDimensions,r=await n(e.floating);return{reference:Lt(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}},Jt={convertOffsetParentRelativeRectToViewportRelativeRect:Ot,getDocumentElement:P,getClippingRect:Ft,getOffsetParent:Bt,getElementRects:qt,getClientRects:kt,getDimensions:It,getScale:B,isElement:F,isRTL:Vt},Yt=nt,Xt=tt,Zt=(e,t,n)=>{let r=new Map,i=n??{},a={...Jt,...i.platform,_c:r};return et(e,t,{...i,platform:a})}})))()}var $t,en;function tn(){return(tn=e((()=>{T(),Qt(),$t=[Xt({fallbackAxisSideDirection:`start`,crossAxis:!1}),Yt()],en=({placement:e=`bottom-start`,strategy:t,middleware:n=$t}={})=>{let[r,i]=f(),[a,s]=f(),[c,l]=f();return o(()=>{if(!r||!(a instanceof HTMLElement))l(void 0);else return Wt(r,a,()=>Zt(r,a,{placement:e,strategy:t,middleware:n}).then(l))},[r,a,e,t,n]),{setReference:i,setFloating:s,styles:g(()=>c?{left:`${c.x}px`,top:`${c.y}px`}:{},[c?.x,c?.y])}}})))()}var nn,rn,an;function on(){return(on=e((()=>{oe(),T(),nn=e=>e.matches(`:focus-within`)?!0:(e.shadowRoot?.querySelector(`[popover]`))?.matches(`:focus-within`)??!1,rn=({disabled:e,onFocus:t})=>{let[n,r]=f(),{focused:i,closed:a}=n||{},s=i&&!e,l=C({closed:a,onFocus:t}),u=c(e=>r(t=>({...t,closed:e})),[]),d=c(e=>{let t=e.currentTarget;return nn(t)?r(e=>({focused:!0,closed:!e?.closed})):t.focus()},[]);return o(()=>{if(!s)return;let e=e=>{if(e.defaultPrevented)return;let{closed:t}=l;e.key===`Escape`&&!t?(e.preventDefault(),u(!0)):[`ArrowUp`,`Up`].includes(e.key)&&t&&(e.preventDefault(),u(!1))};return document.addEventListener(`keydown`,e,!0),()=>document.removeEventListener(`keydown`,e,!0)},[s]),{focused:s,active:s&&!a,setClosed:u,onToggle:d,onFocus:c(e=>{let t=nn(e.currentTarget);r({focused:t}),l.onFocus?.(t)},[l])}},an=e=>{let t=rn(e),{onFocus:n}=t,r=i();return o(()=>{e.setAttribute(`tabindex`,`0`);let t=e=>{clearTimeout(r.current),n(e)},i=e=>{clearTimeout(r.current);let t=e.currentTarget;r.current=setTimeout(()=>n({currentTarget:t}),30)};return e.addEventListener(`focusin`,t),e.addEventListener(`focusout`,i),()=>{clearTimeout(r.current),e.removeEventListener(`focusin`,t),e.removeEventListener(`focusout`,i)}},[n]),t}})))()}var sn,cn,ln;function un(){return(un=e((()=>{fe(),T(),S(),n(),le(),ae(),Te(),tn(),on(),sn=e=>e.preventDefault(),cn=b`
	.anchor {
		padding: var(--cosmoz-dropdown-anchor-spacing);
	}

	cosmoz-button {
		width: 100%;
		pointer-events: none;
	}

	cosmoz-button::part(button) {
		width: auto;
		pointer-events: auto;
		border: none;
		cursor: pointer;
		background: transparent;
		padding: 0;

		height: auto;
	}

	::slotted(svg) {
		pointer-events: none;
	}

	@-moz-document url-prefix() {
		#content {
			left: auto;
		}
	}
`,ln=e=>{let{placement:t,strategy:n,middleware:r,render:a}=e,{active:s,onToggle:d}=an(e),f=i(),{styles:p,setReference:m,setFloating:h}=en({placement:t,strategy:n,middleware:r}),g=c(e=>{f.current=e,h(e)},[h]);return o(()=>{let e=f.current;e&&(s&&!e.matches(`:popover-open`)&&e.showPopover?.(),!s&&e.matches(`:popover-open`)&&e.hidePopover?.())},[s]),l`
		<div class="anchor" part="anchor" ${me(m)}>
			<cosmoz-button
				variant="tertiary"
				@mousedown=${sn}
				@click=${d}
				exportparts="button"
				id="dropdownButton"
			>
				<slot name="button">...</slot>
			</cosmoz-button>
		</div>
		<cosmoz-dropdown-content
			popover
			id="content"
			part="content"
			exportparts="wrap, content"
			style="${ee(p)}"
			${me(g)}
			><slot></slot>${_([a],()=>a?.()||u)}</cosmoz-dropdown-content
		>
	`},customElements.define(`cosmoz-dropdown`,O(ln,{styleSheets:[cn]}))})))()}var dn,fn,pn,mn,hn,gn;function _n(){return(_n=e((()=>{T(),S(),dn=b`
	:host {
		display: block;
		max-height: var(--cosmoz-dropdown-menu-max-height, calc(96dvh - 64px));
		background: var(
			--cosmoz-dropdown-menu-bg-color,
			var(--cz-color-bg-primary)
		);
		overflow-y: auto;
		padding: var(--cz-spacing) calc(var(--cz-spacing) * 1.5);
		border-radius: var(--cosmoz-dropdown-border-radius, var(--cz-radius-sm));
		border: 1px solid
			var(--cosmoz-dropdown-menu-border-color, var(--cz-color-border-primary));
	}
	::slotted(:not(slot)) {
		display: block;
		--paper-button_-_display: block;
		box-sizing: border-box;
		padding: calc(var(--cz-spacing) * 2) calc(var(--cz-spacing) * 2.5);
		border-radius: var(--cosmoz-dropdown-border-radius, var(--cz-radius-sm));
		background: var(--cosmoz-dropdown-menu-bg-color, transparent);
		color: var(--cosmoz-dropdown-menu-color, var(--cz-color-text-primary));
		transition:
			background 0.25s,
			color 0.25s;
		border: none;
		cursor: pointer;
		font-size: var(--cz-text-sm);
		line-height: var(--cz-text-sm-line-height);
		text-align: left;
		margin: 0;
		width: 100%;
		white-space: nowrap;
	}

	::slotted(:not(slot):hover) {
		background: var(
			--cosmoz-dropdown-menu-hover-color,
			var(--cz-color-bg-secondary)
		);
	}

	::slotted(:not(slot)[disabled]) {
		opacity: 0.5;
		pointer-events: none;
	}

	/* Button components own their padding, hover and disabled appearance. */
	::slotted([variant]),
	::slotted([variant]:hover) {
		padding: 0;
		background: none;
		--cosmoz-button-justify-content: flex-start;
	}

	::slotted([variant][disabled]) {
		opacity: 1;
	}
`,fn={ArrowDown:(e,t)=>(e+1)%t,ArrowUp:(e,t)=>(e>0?e:t)-1,Home:()=>0,End:(e,t)=>t-1},pn=e=>e instanceof HTMLElement&&!e.matches(`hr, [role="separator"]`),mn=e=>!e.hidden&&!e.hasAttribute(`disabled`)&&!e.disabled,hn=e=>{let t=i([]);return o(()=>{let n=e=>{let n=fn[e.key];if(!n||e.defaultPrevented)return;let r=(t.current??[]).filter(mn);if(r.length===0)return;e.preventDefault();let i=e.composedPath();r[n(r.findIndex(e=>i.includes(e)),r.length)].focus()};return e.addEventListener(`keydown`,n),e.focus=e=>(t.current??[]).find(mn)?.focus(e),()=>{e.removeEventListener(`keydown`,n),delete e.focus}},[]),l`<slot
		@slotchange=${e=>t.current=e.target.assignedElements({flatten:!0}).filter(pn)}
	></slot>`},customElements.define(`cosmoz-dropdown-list`,O(hn,{styleSheets:[dn]})),gn=({placement:e})=>l` <cosmoz-dropdown
		.placement=${e}
		part="dropdown"
		exportparts="anchor, button, content, wrap, dropdown"
	>
		<slot name="button" slot="button"></slot>
		<cosmoz-dropdown-list><slot></slot></cosmoz-dropdown-list>
	</cosmoz-dropdown>`,customElements.define(`cosmoz-dropdown-menu`,O(gn))})))()}function vn(){return(vn=e((()=>{un(),_n(),on(),pe()})))()}function H(){return(H=e((()=>{window.JSCompiler_renameProperty=function(e,t){return e}})))()}function yn(e,t){if(e&&Cn.test(e)||e===`//`)return e;if(wn===void 0){wn=!1;try{let e=new URL(`b`,`http://a`);e.pathname=`c%20d`,wn=e.href===`http://a/c%20d`}catch{}}if(t||=document.baseURI||window.location.href,wn)try{return new URL(e,t).href}catch{return e}return U||(U=document.implementation.createHTMLDocument(`temp`),U.base=U.createElement(`base`),U.head.appendChild(U.base),U.anchor=U.createElement(`a`),U.body.appendChild(U.anchor)),U.base.href=t,U.anchor.href=e,U.anchor.href||e}function bn(e,t){return e.replace(Sn,function(e,n,r,i){return n+`'`+yn(r.replace(/["']/g,``),t)+`'`+i})}function xn(e){return e.substring(0,e.lastIndexOf(`/`)+1)}var Sn,Cn,wn,U;function Tn(){return(Tn=e((()=>{H(),Sn=/(url\()([^)]*)(\))/g,Cn=/(^\/[^\/])|(^#)|(^[\w-\d]*:)/})))()}var En,Dn,On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn;function Bn(){return(Bn=e((()=>{H(),Tn(),En=!window.ShadyDOM||!window.ShadyDOM.inUse,!window.ShadyCSS||window.ShadyCSS.nativeCss,window.customElements.polyfillWrapFlushCallback,Dn=En&&`adoptedStyleSheets`in Document.prototype&&`replaceSync`in CSSStyleSheet.prototype&&(()=>{try{let e=new CSSStyleSheet;e.replaceSync(``);let t=document.createElement(`div`);return t.attachShadow({mode:`open`}),t.shadowRoot.adoptedStyleSheets=[e],t.shadowRoot.adoptedStyleSheets[0]===e}catch{return!1}})(),On=window.Polymer&&window.Polymer.rootPath||xn(document.baseURI||window.location.href),kn=window.Polymer&&window.Polymer.sanitizeDOMValue||void 0,window.Polymer&&window.Polymer.setPassiveTouchGestures,An=window.Polymer&&window.Polymer.strictTemplatePolicy||!1,jn=window.Polymer&&window.Polymer.allowTemplateFromDomModule||!1,Mn=window.Polymer&&window.Polymer.legacyOptimizations||!1,Nn=window.Polymer&&window.Polymer.legacyWarnings||!1,Pn=window.Polymer&&window.Polymer.syncInitialRender||!1,Fn=window.Polymer&&window.Polymer.legacyUndefined||!1,In=window.Polymer&&window.Polymer.orderedComputed||!1,Ln=window.Polymer&&window.Polymer.removeNestedTemplates||!1,Rn=window.Polymer&&window.Polymer.fastDomIf||!1,window.Polymer&&window.Polymer.suppressTemplateNotifications,window.Polymer&&window.Polymer.legacyNoObservedAttributes,zn=window.Polymer&&window.Polymer.useAdoptedStyleSheetsWithBuiltCSS||!1})))()}function Vn(){}var Hn,W;function G(){return(G=e((()=>{H(),Hn=0,Vn.prototype.__mixinApplications,Vn.prototype.__mixinSet,W=function(e){let t=e.__mixinApplications;t||(t=new WeakMap,e.__mixinApplications=t);let n=Hn++;function r(r){let i=r.__mixinSet;if(i&&i[n])return r;let a=t,o=a.get(r);if(!o){o=e(r),a.set(r,o);let t=Object.create(o.__mixinSet||i||null);t[n]=!0,o.__mixinSet=t}return o}return r}})))()}function Un(e,t){Kn[e]=qn[e.toLowerCase()]=t}function Wn(e){return Kn[e]||qn[e.toLowerCase()]}function Gn(e){e.querySelector(`style`)&&console.warn(`dom-module %s has style outside template`,e.id)}var Kn,qn,K;function Jn(){return(Jn=e((()=>{H(),Tn(),Bn(),Kn={},qn={},K=class extends HTMLElement{static get observedAttributes(){return[`id`]}static import(e,t){if(e){let n=Wn(e);return n&&t?n.querySelector(t):n}return null}attributeChangedCallback(e,t,n,r){t!==n&&this.register()}get assetpath(){if(!this.__assetpath){let e=window.HTMLImports&&HTMLImports.importForElement?HTMLImports.importForElement(this)||document:this.ownerDocument,t=yn(this.getAttribute(`assetpath`)||``,e.baseURI);this.__assetpath=xn(t)}return this.__assetpath}register(e){if(e||=this.id,e){if(An&&Wn(e)!==void 0)throw Un(e,null),Error(`strictTemplatePolicy: dom-module ${e} re-registered`);this.id=e,Un(e,this),Gn(this)}}},K.prototype.modules=Kn,customElements.define(`dom-module`,K)})))()}function Yn(e){return K.import(e)}function Xn(e){let t=bn((e.body?e.body:e).textContent,e.baseURI),n=document.createElement(`style`);return n.textContent=t,n}function Zn(e){let t=e.trim().split(/\s+/),n=[];for(let e=0;e<t.length;e++)n.push(...Qn(t[e]));return n}function Qn(e){let t=Yn(e);if(!t)return console.warn(`Could not find style data in module named`,e),[];if(t._styles===void 0){let e=[];e.push(...tr(t));let n=t.querySelector(`template`);n&&e.push(...$n(n,t.assetpath)),t._styles=e}return t._styles}function $n(e,t){if(!e._styles){let n=[],r=e.content.querySelectorAll(`style`);for(let e=0;e<r.length;e++){let i=r[e],a=i.getAttribute(rr);a&&n.push(...Zn(a).filter(function(e,t,n){return n.indexOf(e)===t})),t&&(i.textContent=bn(i.textContent,t)),n.push(i)}e._styles=n}return e._styles}function er(e){let t=Yn(e);return t?tr(t):[]}function tr(e){let t=[],n=e.querySelectorAll(nr);for(let e=0;e<n.length;e++){let r=n[e];if(r.import){let e=r.import,n=r.hasAttribute(ir);if(n&&!e._unscopedStyle){let t=Xn(e);t.setAttribute(ir,``),e._unscopedStyle=t}else e._style||=Xn(e);t.push(n?e._unscopedStyle:e._style)}}return t}var nr,rr,ir;function ar(){return(ar=e((()=>{Jn(),Tn(),nr=`link[rel=import][type~=css]`,rr=`include`,ir=`shady-unscoped`})))()}var q;function or(){return(or=e((()=>{q=window.ShadyDOM&&window.ShadyDOM.noPatch&&window.ShadyDOM.wrap?window.ShadyDOM.wrap:window.ShadyDOM?e=>ShadyDOM.patch(e):e=>e})))()}function sr(e){return e.indexOf(`.`)>=0}function J(e){let t=e.indexOf(`.`);return t===-1?e:e.slice(0,t)}function cr(e,t){return e.indexOf(t+`.`)===0}function lr(e,t){return t.indexOf(e+`.`)===0}function ur(e,t,n){return t+n.slice(e.length)}function dr(e){if(Array.isArray(e)){let t=[];for(let n=0;n<e.length;n++){let r=e[n].toString().split(`.`);for(let e=0;e<r.length;e++)t.push(r[e])}return t.join(`.`)}return e}function fr(e){return Array.isArray(e)?dr(e).split(`.`):e.toString().split(`.`)}function Y(e,t,n){let r=e,i=fr(t);for(let e=0;e<i.length;e++){if(!r)return;let t=i[e];r=r[t]}return n&&(n.path=i.join(`.`)),r}function pr(e,t,n){let r=e,i=fr(t),a=i[i.length-1];if(i.length>1){for(let e=0;e<i.length-1;e++){let t=i[e];if(r=r[t],!r)return}r[a]=n}else r[t]=n;return i.join(`.`)}function mr(){return(mr=e((()=>{H()})))()}function hr(e){return _r[e]||(_r[e]=e.indexOf(`-`)<0?e:e.replace(vr,e=>e[1].toUpperCase()))}function gr(e){return _r[e]||(_r[e]=e.replace(yr,`-$1`).toLowerCase())}var _r,vr,yr;function br(){return(br=e((()=>{H(),_r={},vr=/-[a-z]/g,yr=/([A-Z])/g})))()}function xr(){Tr=!1;let e=X.length;for(let t=0;t<e;t++){let e=X[t];if(e)try{e()}catch(e){setTimeout(()=>{throw e})}}X.splice(0,e),Cr+=e}var Sr,Cr,X,wr,Tr,Er,Dr,Or;function kr(){return(kr=e((()=>{H(),Sr=0,Cr=0,X=[],wr=0,Tr=!1,Er=document.createTextNode(``),new window.MutationObserver(xr).observe(Er,{characterData:!0}),Dr={after(e){return{run(t){return window.setTimeout(t,e)},cancel(e){window.clearTimeout(e)}}},run(e,t){return window.setTimeout(e,t)},cancel(e){window.clearTimeout(e)}},Or={run(e){return Tr||(Tr=!0,Er.textContent=wr++),X.push(e),Sr++},cancel(e){let t=e-Cr;if(t>=0){if(!X[t])throw Error(`invalid async handle: `+e);X[t]=null}}}})))()}var Ar,jr;function Mr(){return(Mr=e((()=>{H(),G(),kr(),or(),Ar=Or,jr=W(e=>{class t extends e{static createProperties(e){let t=this.prototype;for(let n in e)n in t||t._createPropertyAccessor(n)}static attributeNameForProperty(e){return e.toLowerCase()}static typeForProperty(e){}_createPropertyAccessor(e,t){this._addPropertyToAttributeMap(e),this.hasOwnProperty(JSCompiler_renameProperty(`__dataHasAccessor`,this))||(this.__dataHasAccessor=Object.assign({},this.__dataHasAccessor)),this.__dataHasAccessor[e]||(this.__dataHasAccessor[e]=!0,this._definePropertyAccessor(e,t))}_addPropertyToAttributeMap(e){this.hasOwnProperty(JSCompiler_renameProperty(`__dataAttributes`,this))||(this.__dataAttributes=Object.assign({},this.__dataAttributes));let t=this.__dataAttributes[e];return t||(t=this.constructor.attributeNameForProperty(e),this.__dataAttributes[t]=e),t}_definePropertyAccessor(e,t){Object.defineProperty(this,e,{get(){return this.__data[e]},set:t?function(){}:function(t){this._setPendingProperty(e,t,!0)&&this._invalidateProperties()}})}constructor(){super(),this.__dataEnabled=!1,this.__dataReady=!1,this.__dataInvalid=!1,this.__data={},this.__dataPending=null,this.__dataOld=null,this.__dataInstanceProps=null,this.__dataCounter=0,this.__serializing=!1,this._initializeProperties()}ready(){this.__dataReady=!0,this._flushProperties()}_initializeProperties(){for(let e in this.__dataHasAccessor)this.hasOwnProperty(e)&&(this.__dataInstanceProps=this.__dataInstanceProps||{},this.__dataInstanceProps[e]=this[e],delete this[e])}_initializeInstanceProperties(e){Object.assign(this,e)}_setProperty(e,t){this._setPendingProperty(e,t)&&this._invalidateProperties()}_getProperty(e){return this.__data[e]}_setPendingProperty(e,t,n){let r=this.__data[e],i=this._shouldPropertyChange(e,t,r);return i&&(this.__dataPending||(this.__dataPending={},this.__dataOld={}),this.__dataOld&&!(e in this.__dataOld)&&(this.__dataOld[e]=r),this.__data[e]=t,this.__dataPending[e]=t),i}_isPropertyPending(e){return!!(this.__dataPending&&this.__dataPending.hasOwnProperty(e))}_invalidateProperties(){!this.__dataInvalid&&this.__dataReady&&(this.__dataInvalid=!0,Ar.run(()=>{this.__dataInvalid&&(this.__dataInvalid=!1,this._flushProperties())}))}_enableProperties(){this.__dataEnabled||(this.__dataEnabled=!0,this.__dataInstanceProps&&=(this._initializeInstanceProperties(this.__dataInstanceProps),null),this.ready())}_flushProperties(){this.__dataCounter++;let e=this.__data,t=this.__dataPending,n=this.__dataOld;this._shouldPropertiesChange(e,t,n)&&(this.__dataPending=null,this.__dataOld=null,this._propertiesChanged(e,t,n)),this.__dataCounter--}_shouldPropertiesChange(e,t,n){return!!t}_propertiesChanged(e,t,n){}_shouldPropertyChange(e,t,n){return n!==t&&(n===n||t===t)}attributeChangedCallback(e,t,n,r){t!==n&&this._attributeToProperty(e,n),super.attributeChangedCallback&&super.attributeChangedCallback(e,t,n,r)}_attributeToProperty(e,t,n){if(!this.__serializing){let r=this.__dataAttributes,i=r&&r[e]||e;this[i]=this._deserializeValue(t,n||this.constructor.typeForProperty(i))}}_propertyToAttribute(e,t,n){this.__serializing=!0,n=arguments.length<3?this[e]:n,this._valueToNodeAttribute(this,n,t||this.constructor.attributeNameForProperty(e)),this.__serializing=!1}_valueToNodeAttribute(e,t,n){let r=this._serializeValue(t);(n===`class`||n===`name`||n===`slot`)&&(e=q(e)),r===void 0?e.removeAttribute(n):e.setAttribute(n,r===``&&window.trustedTypes?window.trustedTypes.emptyScript:r)}_serializeValue(e){switch(typeof e){case`boolean`:return e?``:void 0;default:return e?.toString()}}_deserializeValue(e,t){switch(t){case Boolean:return e!==null;case Number:return Number(e);default:return e}}}return t})})))()}function Nr(e,t){if(!Pr[t]){let n=e[t];n!==void 0&&(e.__data?e._setPendingProperty(t,n):(e.__dataProto?e.hasOwnProperty(JSCompiler_renameProperty(`__dataProto`,e))||(e.__dataProto=Object.create(e.__dataProto)):e.__dataProto={},e.__dataProto[t]=n))}}var Pr,Fr,Ir,Lr;function Rr(){return(Rr=e((()=>{for(H(),G(),br(),Mr(),Pr={},Fr=HTMLElement.prototype;Fr;){let e=Object.getOwnPropertyNames(Fr);for(let t=0;t<e.length;t++)Pr[e[t]]=!0;Fr=Object.getPrototypeOf(Fr)}Ir=window.trustedTypes?e=>trustedTypes.isHTML(e)||trustedTypes.isScript(e)||trustedTypes.isScriptURL(e):()=>!1,Lr=W(e=>{let t=jr(e);class n extends t{static createPropertiesForAttributes(){let e=this.observedAttributes;for(let t=0;t<e.length;t++)this.prototype._createPropertyAccessor(hr(e[t]))}static attributeNameForProperty(e){return gr(e)}_initializeProperties(){this.__dataProto&&=(this._initializeProtoProperties(this.__dataProto),null),super._initializeProperties()}_initializeProtoProperties(e){for(let t in e)this._setProperty(t,e[t])}_ensureAttribute(e,t){let n=this;n.hasAttribute(e)||this._valueToNodeAttribute(n,t,e)}_serializeValue(e){switch(typeof e){case`object`:if(e instanceof Date)return e.toString();if(e){if(Ir(e))return e;try{return JSON.stringify(e)}catch{return``}}default:return super._serializeValue(e)}}_deserializeValue(e,t){let n;switch(t){case Object:try{n=JSON.parse(e)}catch{n=e}break;case Array:try{n=JSON.parse(e)}catch{n=null,console.warn(`Polymer::Attributes: couldn't decode Array as JSON: ${e}`)}break;case Date:n=isNaN(e)?String(e):Number(e),n=new Date(n);break;default:n=super._deserializeValue(e,t)}return n}_definePropertyAccessor(e,t){Nr(this,e),super._definePropertyAccessor(e,t)}_hasAccessor(e){return this.__dataHasAccessor&&this.__dataHasAccessor[e]}_isPropertyPending(e){return!!(this.__dataPending&&e in this.__dataPending)}}return n})})))()}function zr(){if(!Jr){Jr=!0;let e=document.createElement(`textarea`);e.placeholder=`a`,Yr=e.placeholder===e.textContent}return Yr}function Br(e){zr()&&e.localName===`textarea`&&e.placeholder&&e.placeholder===e.textContent&&(e.textContent=null)}function Vr(e){let t=e.getAttribute(`is`);if(t&&qr[t]){let n=e;for(n.removeAttribute(`is`),e=n.ownerDocument.createElement(t),n.parentNode.replaceChild(e,n),e.appendChild(n);n.attributes.length;){let{name:t}=n.attributes[0];Xr(e,n,t),n.removeAttribute(t)}}return e}function Hr(e,t){let n=t.parentInfo&&Hr(e,t.parentInfo);if(n){for(let e=n.firstChild,r=0;e;e=e.nextSibling)if(t.parentIndex===r++)return e}else return e}function Ur(e,t,n,r){r.id&&(t[r.id]=n)}function Wr(e,t,n){if(n.events&&n.events.length)for(let r=0,i=n.events,a;r<i.length&&(a=i[r]);r++)e._addMethodEventListenerToNode(t,a.name,a.value,e)}function Gr(e,t,n,r){n.templateInfo&&(t._templateInfo=n.templateInfo,t._parentTemplateInfo=r)}function Kr(e,t,n){return e=e._methodHost||e,function(t){e[n]?e[n](t,t.detail):console.warn("listener method `"+n+"` not defined")}}var qr,Jr,Yr,Xr,Zr;function Qr(){return(Qr=e((()=>{H(),G(),qr={"dom-if":!0,"dom-repeat":!0},Jr=!1,Yr=!1,Xr=(()=>{let e=window.trustedTypes&&window.trustedTypes.createPolicy(`polymer-template-event-attribute-policy`,{createScript:e=>e});return(t,n,r)=>{let i=n.getAttribute(r);e&&r.startsWith(`on-`)?t.setAttribute(r,e.createScript(i,r)):t.setAttribute(r,i)}})(),Zr=W(e=>{class t extends e{static _parseTemplate(e,t){if(!e._templateInfo){let n=e._templateInfo={};n.nodeInfoList=[],n.nestedTemplate=!!t,n.stripWhiteSpace=t&&t.stripWhiteSpace||e.hasAttribute&&e.hasAttribute(`strip-whitespace`),this._parseTemplateContent(e,n,{parent:null})}return e._templateInfo}static _parseTemplateContent(e,t,n){return this._parseTemplateNode(e.content,t,n)}static _parseTemplateNode(e,t,n){let r=!1,i=e;return i.localName==`template`&&!i.hasAttribute(`preserve-content`)?r=this._parseTemplateNestedTemplate(i,t,n)||r:i.localName===`slot`&&(t.hasInsertionPoint=!0),Br(i),i.firstChild&&this._parseTemplateChildNodes(i,t,n),i.hasAttributes&&i.hasAttributes()&&(r=this._parseTemplateNodeAttributes(i,t,n)||r),r||n.noted}static _parseTemplateChildNodes(e,t,n){if(e.localName!==`script`&&e.localName!==`style`)for(let r=e.firstChild,i=0,a;r;r=a){if(r.localName==`template`&&(r=Vr(r)),a=r.nextSibling,r.nodeType===Node.TEXT_NODE){let n=a;for(;n&&n.nodeType===Node.TEXT_NODE;)r.textContent+=n.textContent,a=n.nextSibling,e.removeChild(n),n=a;if(t.stripWhiteSpace&&!r.textContent.trim()){e.removeChild(r);continue}}let o={parentIndex:i,parentInfo:n};this._parseTemplateNode(r,t,o)&&(o.infoIndex=t.nodeInfoList.push(o)-1),r.parentNode&&i++}}static _parseTemplateNestedTemplate(e,t,n){let r=e,i=this._parseTemplate(r,t);return(i.content=r.content.ownerDocument.createDocumentFragment()).appendChild(r.content),n.templateInfo=i,!0}static _parseTemplateNodeAttributes(e,t,n){let r=!1,i=Array.from(e.attributes);for(let a=i.length-1,o;o=i[a];a--)r=this._parseTemplateNodeAttribute(e,t,n,o.name,o.value)||r;return r}static _parseTemplateNodeAttribute(e,t,n,r,i){return r.slice(0,3)===`on-`?(e.removeAttribute(r),n.events=n.events||[],n.events.push({name:r.slice(3),value:i}),!0):r===`id`&&(n.id=i,!0)}static _contentForTemplate(e){let t=e._templateInfo;return t&&t.content||e.content}_stampTemplate(e,t){e&&!e.content&&window.HTMLTemplateElement&&HTMLTemplateElement.decorate&&HTMLTemplateElement.decorate(e),t||=this.constructor._parseTemplate(e);let n=t.nodeInfoList,r=t.content||e.content,i=document.importNode(r,!0);i.__noInsertionPoint=!t.hasInsertionPoint;let a=i.nodeList=Array(n.length);i.$={};for(let e=0,r=n.length,o;e<r&&(o=n[e]);e++){let n=a[e]=Hr(i,o);Ur(this,i.$,n,o),Gr(this,n,o,t),Wr(this,n,o)}return i=i,i}_addMethodEventListenerToNode(e,t,n,r){r||=e;let i=Kr(r,t,n);return this._addEventListenerToNode(e,t,i),i}_addEventListenerToNode(e,t,n){e.addEventListener(t,n)}_removeEventListenerFromNode(e,t,n){e.removeEventListener(t,n)}}return t})})))()}function $r(e,t,n){let r=e[t];if(!r)r=e[t]={};else if(!e.hasOwnProperty(t)&&(r=e[t]=Object.create(e[t]),n))for(let e in r){let t=r[e],n=r[e]=Array(t.length);for(let e=0;e<t.length;e++)n[e]=t[e]}return r}function ei(e,t,n,r,i,a){if(t){let o=!1,s=Pi++;for(let c in n){let l=t[i?J(c):c];if(l)for(let t=0,u=l.length,d;t<u&&(d=l[t]);t++)d.info&&d.info.lastRun===s||i&&!ni(c,d.trigger)||(d.info&&(d.info.lastRun=s),d.fn(e,c,n,r,d.info,i,a),o=!0)}return o}return!1}function ti(e,t,n,r,i,a,o,s){let c=!1,l=t[o?J(r):r];if(l)for(let t=0,u=l.length,d;t<u&&(d=l[t]);t++)d.info&&d.info.lastRun===n||o&&!ni(r,d.trigger)||(d.info&&(d.info.lastRun=n),d.fn(e,r,i,a,d.info,o,s),c=!0);return c}function ni(e,t){if(t){let n=t.name;return n==e||!!(t.structured&&cr(n,e))||!!(t.wildcard&&lr(n,e))}return!0}function ri(e,t,n,r,i){let a=typeof i.method==`string`?e[i.method]:i.method,o=i.property;a?a.call(e,e.__data[o],r[o]):i.dynamicFn||console.warn("observer method `"+i.method+"` not defined")}function ii(e,t,n,r,i){let a=e[Z.NOTIFY],o,s=Pi++;for(let c in t)t[c]&&(a&&ti(e,a,s,c,n,r,i)||i&&ai(e,c,n))&&(o=!0);let c;o&&(c=e.__dataHost)&&c._invalidateProperties&&c._invalidateProperties()}function ai(e,t,n){let r=J(t);return r!==t&&(oi(e,gr(r)+`-changed`,n[t],t),!0)}function oi(e,t,n,r){let i={value:n,queueProperty:!0};r&&(i.path=r),q(e).dispatchEvent(new CustomEvent(t,{detail:i}))}function si(e,t,n,r,i,a){let o=(a?J(t):t)==t?null:t,s=o?Y(e,o):e.__data[t];o&&s===void 0&&(s=n[t]),oi(e,i.eventName,s,o)}function ci(e,t,n,r,i){let a,o=e.detail,s=o&&o.path;s?(r=ur(n,r,s),a=o&&o.value):a=e.currentTarget[n],a=i?!a:a,t[Z.READ_ONLY]&&t[Z.READ_ONLY][r]||!t._setPendingPropertyOrPath(r,a,!0,!!s)||o&&o.queueProperty||t._invalidateProperties()}function li(e,t,n,r,i){let a=e.__data[t];kn&&(a=kn(a,i.attrName,`attribute`,e)),e._propertyToAttribute(t,i.attrName,a)}function ui(e,t,n,r){let i=e[Z.COMPUTE];if(i){if(In){Pi++;let a=di(e),o=[];for(let e in t)zi(e,i,o,a,r);let s;for(;s=o.shift();)pi(e,``,t,n,s)&&zi(s.methodInfo,i,o,a,r);Object.assign(n,e.__dataOld),Object.assign(t,e.__dataPending),e.__dataPending=null}else{let a=t;for(;ei(e,i,a,n,r);)Object.assign(n,e.__dataOld),Object.assign(t,e.__dataPending),a=e.__dataPending,e.__dataPending=null}}}function di(e){let t=e.constructor.__orderedComputedDeps;if(!t){t=new Map;let n=e[Z.COMPUTE],{counts:r,ready:i,total:a}=fi(e),o;for(;o=i.shift();){t.set(o,t.size);let e=n[o];e&&e.forEach(e=>{let t=e.info.methodInfo;--a,--r[t]===0&&i.push(t)})}a!==0&&console.warn(`Computed graph for ${e.localName} incomplete; circular?`),e.constructor.__orderedComputedDeps=t}return t}function fi(e){let t=e[Ii],n={},r=e[Z.COMPUTE],i=[],a=0;for(let e in t){let r=t[e];a+=n[e]=r.args.filter(e=>!e.literal).length+ +!!r.dynamicFn}for(let e in r)t[e]||i.push(e);return{counts:n,ready:i,total:a}}function pi(e,t,n,r,i){let a=Ti(e,t,n,r,i);if(a===Fi)return!1;let o=i.methodInfo;return e.__dataHasAccessor&&e.__dataHasAccessor[o]?e._setPendingProperty(o,a,!0):(e[o]=a,!1)}function mi(e,t,n){let r=e.__dataLinkedPaths;if(r){let i;for(let a in r){let o=r[a];lr(a,t)?(i=ur(a,o,t),e._setPendingPropertyOrPath(i,n,!0,!0)):lr(o,t)&&(i=ur(o,a,t),e._setPendingPropertyOrPath(i,n,!0,!0))}}}function hi(e,t,n,r,i,a,o){n.bindings=n.bindings||[];let s={kind:r,target:i,parts:a,literal:o,isCompound:a.length!==1};if(n.bindings.push(s),bi(s)){let{event:e,negate:t}=s.parts[0];s.listenerEvent=e||gr(i)+`-changed`,s.listenerNegate=t}let c=t.nodeInfoList.length;for(let n=0;n<s.parts.length;n++){let r=s.parts[n];r.compoundIndex=n,gi(e,t,s,r,c)}}function gi(e,t,n,r,i){if(!r.literal){if(n.kind===`attribute`&&n.target[0]===`-`)console.warn(`Cannot set attribute `+n.target+` because "-" is not a valid attribute starting character`);else{let a=r.dependencies,o={index:i,binding:n,part:r,evaluator:e};for(let n=0;n<a.length;n++){let r=a[n];typeof r==`string`&&(r=ki(r),r.wildcard=!0),e._addTemplatePropertyEffect(t,r.rootProperty,{fn:_i,info:o,trigger:r})}}}}function _i(e,t,n,r,i,a,o){let s=o[i.index],c=i.binding,l=i.part;if(a&&l.source&&t.length>l.source.length&&c.kind==`property`&&!c.isCompound&&s.__isPropertyEffectsClient&&s.__dataHasAccessor&&s.__dataHasAccessor[c.target]){let r=n[t];t=ur(l.source,c.target,t),s._setPendingPropertyOrPath(t,r,!1,!0)&&e._enqueueClient(s)}else{let o=i.evaluator._evaluateBinding(e,l,t,n,r,a);o!==Fi&&vi(e,s,c,l,o)}}function vi(e,t,n,r,i){if(i=yi(t,i,n,r),kn&&(i=kn(i,n.target,n.kind,t)),n.kind==`attribute`)e._valueToNodeAttribute(t,i,n.target);else{let r=n.target;t.__isPropertyEffectsClient&&t.__dataHasAccessor&&t.__dataHasAccessor[r]?t[Z.READ_ONLY]&&t[Z.READ_ONLY][r]||!t._setPendingProperty(r,i)||e._enqueueClient(t):e._setUnmanagedPropertyToNode(t,r,i)}}function yi(e,t,n,r){if(n.isCompound){let i=e.__dataCompoundStorage[n.target];i[r.compoundIndex]=t,t=i.join(``)}return n.kind!==`attribute`&&(n.target===`textContent`||n.target===`value`&&(e.localName===`input`||e.localName===`textarea`))&&(t??=``),t}function bi(e){return!!e.target&&e.kind!=`attribute`&&e.kind!=`text`&&!e.isCompound&&e.parts[0].mode===`{`}function xi(e,t){let{nodeList:n,nodeInfoList:r}=t;if(r.length)for(let t=0;t<r.length;t++){let i=r[t],a=n[t],o=i.bindings;if(o)for(let t=0;t<o.length;t++){let n=o[t];Si(a,n),Ci(a,e,n)}a.__dataHost=e}}function Si(e,t){if(t.isCompound){let n=e.__dataCompoundStorage||(e.__dataCompoundStorage={}),r=t.parts,i=Array(r.length);for(let e=0;e<r.length;e++)i[e]=r[e].literal;let a=t.target;n[a]=i,t.literal&&t.kind==`property`&&(a===`className`&&(e=q(e)),e[a]=t.literal)}}function Ci(e,t,n){if(n.listenerEvent){let r=n.parts[0];e.addEventListener(n.listenerEvent,function(e){ci(e,t,n.target,r.source,r.negate)})}}function wi(e,t,n,r,i,a){a=t.static||a&&(typeof a!=`object`||a[t.methodName]);let o={methodName:t.methodName,args:t.args,methodInfo:i,dynamicFn:a};for(let i=0,a;i<t.args.length&&(a=t.args[i]);i++)a.literal||e._addPropertyEffect(a.rootProperty,n,{fn:r,info:o,trigger:a});return a&&e._addPropertyEffect(t.methodName,n,{fn:r,info:o}),o}function Ti(e,t,n,r,i){let a=e._methodHost||e,o=a[i.methodName];if(o){let r=e._marshalArgs(i.args,t,n);return r===Fi?Fi:o.apply(a,r)}i.dynamicFn||console.warn("method `"+i.methodName+"` not defined")}function Ei(e){let t=``;for(let n=0;n<e.length;n++){let r=e[n].literal;t+=r||``}return t}function Di(e){let t=e.match(/([^\s]+?)\(([\s\S]*)\)/);if(t){let e={methodName:t[1],static:!0,args:Bi};return t[2].trim()?Oi(t[2].replace(/\\,/g,`&comma;`).split(`,`),e):e}return null}function Oi(e,t){return t.args=e.map(function(e){let n=ki(e);return n.literal||(t.static=!1),n},this),t}function ki(e){let t=e.trim().replace(/&comma;/g,`,`).replace(/\\(.)/g,`$1`),n={name:t,value:``,literal:!1},r=t[0];switch(r===`-`&&(r=t[1]),r>=`0`&&r<=`9`&&(r=`#`),r){case`'`:case`"`:n.value=t.slice(1,-1),n.literal=!0;break;case`#`:n.value=Number(t),n.literal=!0}return n.literal||(n.rootProperty=J(t),n.structured=sr(t),n.structured&&(n.wildcard=t.slice(-2)==`.*`,n.wildcard&&(n.name=t.slice(0,-2)))),n}function Ai(e,t,n){let r=Y(e,n);return r===void 0&&(r=t[n]),r}function ji(e,t,n,r){let i={indexSplices:r};Fn&&!e._overrideLegacyUndefined&&(t.splices=i),e.notifyPath(n+`.splices`,i),e.notifyPath(n+`.length`,t.length),Fn&&!e._overrideLegacyUndefined&&(i.indexSplices=[])}function Mi(e,t,n,r,i,a){ji(e,t,n,[{index:r,addedCount:i,removed:a,object:t,type:`splice`}])}function Ni(e){return e[0].toUpperCase()+e.substring(1)}var Pi,Fi,Z,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui;function Wi(){return(Wi=e((()=>{H(),or(),G(),mr(),br(),Rr(),Qr(),Bn(),Pi=0,Fi=[],Z={COMPUTE:`__computeEffects`,REFLECT:`__reflectEffects`,NOTIFY:`__notifyEffects`,PROPAGATE:`__propagateEffects`,OBSERVE:`__observeEffects`,READ_ONLY:`__readOnly`},Ii=`__computeInfo`,Li=/[A-Z]/,Ri=(e,t,n)=>{let r=0,i=t.length-1,a=-1;for(;r<=i;){let o=r+i>>1,s=n.get(t[o].methodInfo)-n.get(e.methodInfo);if(s<0)r=o+1;else if(s>0)i=o-1;else{a=o;break}}a<0&&(a=i+1),t.splice(a,0,e)},zi=(e,t,n,r,i)=>{let a=t[i?J(e):e];if(a)for(let t=0;t<a.length;t++){let o=a[t];o.info.lastRun!==Pi&&(!i||ni(e,o.trigger))&&(o.info.lastRun=Pi,Ri(o.info,n,r))}},Bi=[],Vi=RegExp(`(\\[\\[|{{)\\s*(?:(!)\\s*)?((?:[a-zA-Z_$][\\w.:$\\-*]*)\\s*(?:\\(\\s*(?:(?:(?:((?:[a-zA-Z_$][\\w.:$\\-*]*)|(?:[-+]?[0-9]*\\.?[0-9]+(?:[eE][-+]?[0-9]+)?)|(?:(?:'(?:[^'\\\\]|\\\\.)*')|(?:"(?:[^"\\\\]|\\\\.)*")))\\s*)(?:,\\s*(?:((?:[a-zA-Z_$][\\w.:$\\-*]*)|(?:[-+]?[0-9]*\\.?[0-9]+(?:[eE][-+]?[0-9]+)?)|(?:(?:'(?:[^'\\\\]|\\\\.)*')|(?:"(?:[^"\\\\]|\\\\.)*")))\\s*))*)?)\\)\\s*)?)(?:]]|}})`,`g`),Hi=W(e=>{let t=Zr(Lr(e));class n extends t{constructor(){super(),this.__isPropertyEffectsClient=!0,this.__dataClientsReady,this.__dataPendingClients,this.__dataToNotify,this.__dataLinkedPaths,this.__dataHasPaths,this.__dataCompoundStorage,this.__dataHost,this.__dataTemp,this.__dataClientsInitialized,this.__data,this.__dataPending,this.__dataOld,this.__computeEffects,this.__computeInfo,this.__reflectEffects,this.__notifyEffects,this.__propagateEffects,this.__observeEffects,this.__readOnly,this.__templateInfo,this._overrideLegacyUndefined}get PROPERTY_EFFECT_TYPES(){return Z}_initializeProperties(){super._initializeProperties(),this._registerHost(),this.__dataClientsReady=!1,this.__dataPendingClients=null,this.__dataToNotify=null,this.__dataLinkedPaths=null,this.__dataHasPaths=!1,this.__dataCompoundStorage=this.__dataCompoundStorage||null,this.__dataHost=this.__dataHost||null,this.__dataTemp={},this.__dataClientsInitialized=!1}_registerHost(){if(Ui.length){let e=Ui[Ui.length-1];e._enqueueClient(this),this.__dataHost=e}}_initializeProtoProperties(e){this.__data=Object.create(e),this.__dataPending=Object.create(e),this.__dataOld={}}_initializeInstanceProperties(e){let t=this[Z.READ_ONLY];for(let n in e)t&&t[n]||(this.__dataPending=this.__dataPending||{},this.__dataOld=this.__dataOld||{},this.__data[n]=this.__dataPending[n]=e[n])}_addPropertyEffect(e,t,n){this._createPropertyAccessor(e,t==Z.READ_ONLY);let r=$r(this,t,!0)[e];r||=this[t][e]=[],r.push(n)}_removePropertyEffect(e,t,n){let r=$r(this,t,!0)[e],i=r.indexOf(n);i>=0&&r.splice(i,1)}_hasPropertyEffect(e,t){let n=this[t];return!!(n&&n[e])}_hasReadOnlyEffect(e){return this._hasPropertyEffect(e,Z.READ_ONLY)}_hasNotifyEffect(e){return this._hasPropertyEffect(e,Z.NOTIFY)}_hasReflectEffect(e){return this._hasPropertyEffect(e,Z.REFLECT)}_hasComputedEffect(e){return this._hasPropertyEffect(e,Z.COMPUTE)}_setPendingPropertyOrPath(e,t,n,r){if(r||J(Array.isArray(e)?e[0]:e)!==e){if(!r){let n=Y(this,e);if(e=pr(this,e,t),!e||!super._shouldPropertyChange(e,t,n))return!1}if(this.__dataHasPaths=!0,this._setPendingProperty(e,t,n))return mi(this,e,t),!0}else if(this.__dataHasAccessor&&this.__dataHasAccessor[e])return this._setPendingProperty(e,t,n);else this[e]=t;return!1}_setUnmanagedPropertyToNode(e,t,n){(n!==e[t]||typeof n==`object`)&&(t===`className`&&(e=q(e)),e[t]=n)}_setPendingProperty(e,t,n){let r=this.__dataHasPaths&&sr(e),i=r?this.__dataTemp:this.__data;return this._shouldPropertyChange(e,t,i[e])?(this.__dataPending||(this.__dataPending={},this.__dataOld={}),e in this.__dataOld||(this.__dataOld[e]=this.__data[e]),r?this.__dataTemp[e]=t:this.__data[e]=t,this.__dataPending[e]=t,(r||this[Z.NOTIFY]&&this[Z.NOTIFY][e])&&(this.__dataToNotify=this.__dataToNotify||{},this.__dataToNotify[e]=n),!0):!1}_setProperty(e,t){this._setPendingProperty(e,t,!0)&&this._invalidateProperties()}_invalidateProperties(){this.__dataReady&&this._flushProperties()}_enqueueClient(e){this.__dataPendingClients=this.__dataPendingClients||[],e!==this&&this.__dataPendingClients.push(e)}_flushClients(){this.__dataClientsReady?this.__enableOrFlushClients():(this.__dataClientsReady=!0,this._readyClients(),this.__dataReady=!0)}__enableOrFlushClients(){let e=this.__dataPendingClients;if(e){this.__dataPendingClients=null;for(let t=0;t<e.length;t++){let n=e[t];n.__dataEnabled?n.__dataPending&&n._flushProperties():n._enableProperties()}}}_readyClients(){this.__enableOrFlushClients()}setProperties(e,t){for(let n in e)!t&&this[Z.READ_ONLY]&&this[Z.READ_ONLY][n]||this._setPendingPropertyOrPath(n,e[n],!0);this._invalidateProperties()}ready(){this._flushProperties(),this.__dataClientsReady||this._flushClients(),this.__dataPending&&this._flushProperties()}_propertiesChanged(e,t,n){let r=this.__dataHasPaths;this.__dataHasPaths=!1;let i;ui(this,t,n,r),i=this.__dataToNotify,this.__dataToNotify=null,this._propagatePropertyChanges(t,n,r),this._flushClients(),ei(this,this[Z.REFLECT],t,n,r),ei(this,this[Z.OBSERVE],t,n,r),i&&ii(this,i,t,n,r),this.__dataCounter==1&&(this.__dataTemp={})}_propagatePropertyChanges(e,t,n){this[Z.PROPAGATE]&&ei(this,this[Z.PROPAGATE],e,t,n),this.__templateInfo&&this._runEffectsForTemplate(this.__templateInfo,e,t,n)}_runEffectsForTemplate(e,t,n,r){let i=(t,r)=>{ei(this,e.propertyEffects,t,n,r,e.nodeList);for(let i=e.firstChild;i;i=i.nextSibling)this._runEffectsForTemplate(i,t,n,r)};e.runEffects?e.runEffects(i,t,r):i(t,r)}linkPaths(e,t){e=dr(e),t=dr(t),this.__dataLinkedPaths=this.__dataLinkedPaths||{},this.__dataLinkedPaths[e]=t}unlinkPaths(e){e=dr(e),this.__dataLinkedPaths&&delete this.__dataLinkedPaths[e]}notifySplices(e,t){let n={path:``},r=Y(this,e,n);ji(this,r,n.path,t)}get(e,t){return Y(t||this,e)}set(e,t,n){n?pr(n,e,t):this[Z.READ_ONLY]&&this[Z.READ_ONLY][e]||!this._setPendingPropertyOrPath(e,t,!0)||this._invalidateProperties()}push(e,...t){let n={path:``},r=Y(this,e,n),i=r.length,a=r.push(...t);return t.length&&Mi(this,r,n.path,i,t.length,[]),a}pop(e){let t={path:``},n=Y(this,e,t),r=!!n.length,i=n.pop();return r&&Mi(this,n,t.path,n.length,0,[i]),i}splice(e,t,n,...r){let i={path:``},a=Y(this,e,i);t<0?t=a.length-Math.floor(-t):t&&=Math.floor(t);let o;return o=arguments.length===2?a.splice(t):a.splice(t,n,...r),(r.length||o.length)&&Mi(this,a,i.path,t,r.length,o),o}shift(e){let t={path:``},n=Y(this,e,t),r=!!n.length,i=n.shift();return r&&Mi(this,n,t.path,0,0,[i]),i}unshift(e,...t){let n={path:``},r=Y(this,e,n),i=r.unshift(...t);return t.length&&Mi(this,r,n.path,0,t.length,[]),i}notifyPath(e,t){let n;if(arguments.length==1){let r={path:``};t=Y(this,e,r),n=r.path}else n=Array.isArray(e)?dr(e):e;this._setPendingPropertyOrPath(n,t,!0,!0)&&this._invalidateProperties()}_createReadOnlyProperty(e,t){this._addPropertyEffect(e,Z.READ_ONLY),t&&(this[`_set`+Ni(e)]=function(t){this._setProperty(e,t)})}_createPropertyObserver(e,t,n){let r={property:e,method:t,dynamicFn:!!n};this._addPropertyEffect(e,Z.OBSERVE,{fn:ri,info:r,trigger:{name:e}}),n&&this._addPropertyEffect(t,Z.OBSERVE,{fn:ri,info:r,trigger:{name:t}})}_createMethodObserver(e,t){let n=Di(e);if(!n)throw Error(`Malformed observer expression '`+e+`'`);wi(this,n,Z.OBSERVE,Ti,null,t)}_createNotifyingProperty(e){this._addPropertyEffect(e,Z.NOTIFY,{fn:si,info:{eventName:gr(e)+`-changed`,property:e}})}_createReflectedProperty(e){let t=this.constructor.attributeNameForProperty(e);t[0]===`-`?console.warn(`Property `+e+` cannot be reflected to attribute `+t+` because "-" is not a valid starting attribute name. Use a lowercase first letter for the property instead.`):this._addPropertyEffect(e,Z.REFLECT,{fn:li,info:{attrName:t}})}_createComputedProperty(e,t,n){let r=Di(t);if(!r)throw Error(`Malformed computed expression '`+t+`'`);let i=wi(this,r,Z.COMPUTE,pi,e,n);$r(this,Ii)[e]=i}_marshalArgs(e,t,n){let r=this.__data,i=[];for(let a=0,o=e.length;a<o;a++){let{name:o,structured:s,wildcard:c,value:l,literal:u}=e[a];if(!u){if(c){let e=lr(o,t),i=Ai(r,n,e?t:o);l={path:e?t:o,value:i,base:e?Y(r,o):i}}else l=s?Ai(r,n,o):r[o]}if(Fn&&!this._overrideLegacyUndefined&&l===void 0&&e.length>1)return Fi;i[a]=l}return i}static addPropertyEffect(e,t,n){this.prototype._addPropertyEffect(e,t,n)}static createPropertyObserver(e,t,n){this.prototype._createPropertyObserver(e,t,n)}static createMethodObserver(e,t){this.prototype._createMethodObserver(e,t)}static createNotifyingProperty(e){this.prototype._createNotifyingProperty(e)}static createReadOnlyProperty(e,t){this.prototype._createReadOnlyProperty(e,t)}static createReflectedProperty(e){this.prototype._createReflectedProperty(e)}static createComputedProperty(e,t,n){this.prototype._createComputedProperty(e,t,n)}static bindTemplate(e){return this.prototype._bindTemplate(e)}_bindTemplate(e,t){let n=this.constructor._parseTemplate(e),r=this.__preBoundTemplateInfo==n;if(!r)for(let e in n.propertyEffects)this._createPropertyAccessor(e);if(t){if(n=Object.create(n),n.wasPreBound=r,!this.__templateInfo)this.__templateInfo=n;else{let t=e._parentTemplateInfo||this.__templateInfo,r=t.lastChild;n.parent=t,t.lastChild=n,n.previousSibling=r,r?r.nextSibling=n:t.firstChild=n}}else this.__preBoundTemplateInfo=n;return n}static _addTemplatePropertyEffect(e,t,n){let r=e.hostProps=e.hostProps||{};r[t]=!0;let i=e.propertyEffects=e.propertyEffects||{};(i[t]=i[t]||[]).push(n)}_stampTemplate(e,t){t||=this._bindTemplate(e,!0),Ui.push(this);let n=super._stampTemplate(e,t);if(Ui.pop(),t.nodeList=n.nodeList,!t.wasPreBound){let e=t.childNodes=[];for(let t=n.firstChild;t;t=t.nextSibling)e.push(t)}return n.templateInfo=t,xi(this,t),this.__dataClientsReady&&(this._runEffectsForTemplate(t,this.__data,null,!1),this._flushClients()),n}_removeBoundDom(e){let t=e.templateInfo,{previousSibling:n,nextSibling:r,parent:i}=t;n?n.nextSibling=r:i&&(i.firstChild=r),r?r.previousSibling=n:i&&(i.lastChild=n),t.nextSibling=t.previousSibling=null;let a=t.childNodes;for(let e=0;e<a.length;e++){let t=a[e];q(q(t).parentNode).removeChild(t)}}static _parseTemplateNode(e,n,r){let i=t._parseTemplateNode.call(this,e,n,r);if(e.nodeType===Node.TEXT_NODE){let t=this._parseBindings(e.textContent,n);t&&(e.textContent=Ei(t)||` `,hi(this,n,r,`text`,`textContent`,t),i=!0)}return i}static _parseTemplateNodeAttribute(e,n,r,i,a){let o=this._parseBindings(a,n);if(o){let t=i,a=`property`;Li.test(i)?a=`attribute`:i[i.length-1]==`$`&&(i=i.slice(0,-1),a=`attribute`);let s=Ei(o);return s&&a==`attribute`&&(i==`class`&&e.hasAttribute(`class`)&&(s+=` `+e.getAttribute(i)),e.setAttribute(i,s)),a==`attribute`&&t==`disable-upgrade$`&&e.setAttribute(i,``),e.localName===`input`&&t===`value`&&e.setAttribute(t,``),e.removeAttribute(t),a===`property`&&(i=hr(i)),hi(this,n,r,a,i,o,s),!0}return t._parseTemplateNodeAttribute.call(this,e,n,r,i,a)}static _parseTemplateNestedTemplate(e,n,r){let i=t._parseTemplateNestedTemplate.call(this,e,n,r),a=e.parentNode,o=r.templateInfo,s=a.localName===`dom-if`,c=a.localName===`dom-repeat`;Ln&&(s||c)&&(a.removeChild(e),r=r.parentInfo,r.templateInfo=o,r.noted=!0,i=!1);let l=o.hostProps;if(Rn&&s)l&&(n.hostProps=Object.assign(n.hostProps||{},l),Ln||(r.parentInfo.noted=!0));else for(let e in l){let t=[{mode:`{`,source:e,dependencies:[e],hostProp:!0}];hi(this,n,r,`property`,`_host_`+e,t)}return i}static _parseBindings(e,t){let n=[],r=0,i;for(;(i=Vi.exec(e))!==null;){i.index>r&&n.push({literal:e.slice(r,i.index)});let a=i[1][0],o=!!i[2],s=i[3].trim(),c=!1,l=``,u=-1;a==`{`&&(u=s.indexOf(`::`))>0&&(l=s.substring(u+2),s=s.substring(0,u),c=!0);let d=Di(s),f=[];if(d){let{args:e,methodName:n}=d;for(let t=0;t<e.length;t++){let n=e[t];n.literal||f.push(n)}let r=t.dynamicFns;(r&&r[n]||d.static)&&(f.push(n),d.dynamicFn=!0)}else f.push(s);n.push({source:s,mode:a,negate:o,customEvent:c,signature:d,dependencies:f,event:l}),r=Vi.lastIndex}if(r&&r<e.length){let t=e.substring(r);t&&n.push({literal:t})}return n.length?n:null}static _evaluateBinding(e,t,n,r,i,a){let o;return o=t.signature?Ti(e,n,r,i,t.signature):n==t.source?a&&sr(n)?Y(e,n):e.__data[n]:Y(e,t.source),t.negate&&(o=!o),o}}return n}),Ui=[]})))()}function Gi(){qi++}function Ki(e){Ji.push(e)}var qi,Ji;function Yi(){return(Yi=e((()=>{qi=0,Ji=[]})))()}function Xi(e){let t={};for(let n in e){let r=e[n];t[n]=typeof r==`function`?{type:r}:r}return t}var Zi;function Qi(){return(Qi=e((()=>{H(),G(),Yi(),Mr(),Zi=W(e=>{let t=jr(e);function n(e){let t=Object.getPrototypeOf(e);return t.prototype instanceof i?t:null}function r(e){if(!e.hasOwnProperty(JSCompiler_renameProperty(`__ownProperties`,e))){let t=null;if(e.hasOwnProperty(JSCompiler_renameProperty(`properties`,e))){let n=e.properties;n&&(t=Xi(n))}e.__ownProperties=t}return e.__ownProperties}class i extends t{static get observedAttributes(){if(!this.hasOwnProperty(JSCompiler_renameProperty(`__observedAttributes`,this))){Ki(this.prototype);let e=this._properties;this.__observedAttributes=e?Object.keys(e).map(e=>this.prototype._addPropertyToAttributeMap(e)):[]}return this.__observedAttributes}static finalize(){if(!this.hasOwnProperty(JSCompiler_renameProperty(`__finalized`,this))){let e=n(this);e&&e.finalize(),this.__finalized=!0,this._finalizeClass()}}static _finalizeClass(){let e=r(this);e&&this.createProperties(e)}static get _properties(){if(!this.hasOwnProperty(JSCompiler_renameProperty(`__properties`,this))){let e=n(this);this.__properties=Object.assign({},e&&e._properties,r(this))}return this.__properties}static typeForProperty(e){let t=this._properties[e];return t&&t.type}_initializeProperties(){Gi(),this.constructor.finalize(),super._initializeProperties()}connectedCallback(){super.connectedCallback&&super.connectedCallback(),this._enableProperties()}disconnectedCallback(){super.disconnectedCallback&&super.disconnectedCallback()}}return i})})))()}var $i,ea,ta;function na(){return(na=e((()=>{H(),Bn(),G(),ar(),Tn(),Jn(),Wi(),Qi(),or(),$i=`3.5.2`,ea=window.ShadyCSS&&window.ShadyCSS.cssBuild,ta=W(e=>{let t=Zi(Hi(e));function n(e){if(!e.hasOwnProperty(JSCompiler_renameProperty(`__propertyDefaults`,e))){e.__propertyDefaults=null;let t=e._properties;for(let n in t){let r=t[n];`value`in r&&(e.__propertyDefaults=e.__propertyDefaults||{},e.__propertyDefaults[n]=r)}}return e.__propertyDefaults}function r(e){return e.hasOwnProperty(JSCompiler_renameProperty(`__ownObservers`,e))||(e.__ownObservers=e.hasOwnProperty(JSCompiler_renameProperty(`observers`,e))?e.observers:null),e.__ownObservers}function i(e,t,n,r){n.computed&&(n.readOnly=!0),n.computed&&(e._hasReadOnlyEffect(t)?console.warn(`Cannot redefine computed property '${t}'.`):e._createComputedProperty(t,n.computed,r)),n.readOnly&&!e._hasReadOnlyEffect(t)?e._createReadOnlyProperty(t,!n.computed):n.readOnly===!1&&e._hasReadOnlyEffect(t)&&console.warn(`Cannot make readOnly property '${t}' non-readOnly.`),n.reflectToAttribute&&!e._hasReflectEffect(t)?e._createReflectedProperty(t):n.reflectToAttribute===!1&&e._hasReflectEffect(t)&&console.warn(`Cannot make reflected property '${t}' non-reflected.`),n.notify&&!e._hasNotifyEffect(t)?e._createNotifyingProperty(t):n.notify===!1&&e._hasNotifyEffect(t)&&console.warn(`Cannot make notify property '${t}' non-notify.`),n.observer&&e._createPropertyObserver(t,n.observer,r[n.observer]),e._addPropertyToAttributeMap(t)}function a(e,t,n,r){if(!ea){let i=t.content.querySelectorAll(`style`),a=$n(t),o=er(n),s=t.content.firstElementChild;for(let n=0;n<o.length;n++){let i=o[n];i.textContent=e._processStyleText(i.textContent,r),t.content.insertBefore(i,s)}let c=0;for(let t=0;t<a.length;t++){let n=a[t],o=i[c];o===n?c++:(n=n.cloneNode(!0),o.parentNode.insertBefore(n,o)),n.textContent=e._processStyleText(n.textContent,r)}}if(window.ShadyCSS&&window.ShadyCSS.prepareTemplate(t,n),zn&&ea&&Dn){let n=t.content.querySelectorAll(`style`);if(n){let t=``;Array.from(n).forEach(e=>{t+=e.textContent,e.parentNode.removeChild(e)}),e._styleSheet=new CSSStyleSheet,e._styleSheet.replaceSync(t)}}}function o(e){let t=null;if(e&&(!An||jn)&&(t=K.import(e,`template`),An&&!t))throw Error(`strictTemplatePolicy: expecting dom-module or null template for ${e}`);return t}class s extends t{static get polymerElementVersion(){return $i}static _finalizeClass(){t._finalizeClass.call(this);let e=r(this);e&&this.createObservers(e,this._properties),this._prepareTemplate()}static _prepareTemplate(){let e=this.template;e&&(typeof e==`string`?(console.error(`template getter must return HTMLTemplateElement`),e=null):Mn||(e=e.cloneNode(!0))),this.prototype._template=e}static createProperties(e){for(let t in e)i(this.prototype,t,e[t],e)}static createObservers(e,t){let n=this.prototype;for(let r=0;r<e.length;r++)n._createMethodObserver(e[r],t)}static get template(){if(!this.hasOwnProperty(JSCompiler_renameProperty(`_template`,this))){let e=this.prototype.hasOwnProperty(JSCompiler_renameProperty(`_template`,this.prototype))?this.prototype._template:void 0;typeof e==`function`&&(e=e()),this._template=e===void 0?this.hasOwnProperty(JSCompiler_renameProperty(`is`,this))&&o(this.is)||Object.getPrototypeOf(this.prototype).constructor.template:e}return this._template}static set template(e){this._template=e}static get importPath(){if(!this.hasOwnProperty(JSCompiler_renameProperty(`_importPath`,this))){let e=this.importMeta;if(e)this._importPath=xn(e.url);else{let e=K.import(this.is);this._importPath=e&&e.assetpath||Object.getPrototypeOf(this.prototype).constructor.importPath}}return this._importPath}constructor(){super(),this._template,this._importPath,this.rootPath,this.importPath,this.root,this.$}_initializeProperties(){this.constructor.finalize(),this.constructor._finalizeTemplate(this.localName),super._initializeProperties(),this.rootPath=On,this.importPath=this.constructor.importPath;let e=n(this.constructor);if(e)for(let t in e){let n=e[t];if(this._canApplyPropertyDefault(t)){let e=typeof n.value==`function`?n.value.call(this):n.value;this._hasAccessor(t)?this._setPendingProperty(t,e,!0):this[t]=e}}}_canApplyPropertyDefault(e){return!this.hasOwnProperty(e)}static _processStyleText(e,t){return bn(e,t)}static _finalizeTemplate(e){let t=this.prototype._template;if(t&&!t.__polymerFinalized){t.__polymerFinalized=!0;let n=this.importPath,r=n?yn(n):``;a(this,t,e,r),this.prototype._bindTemplate(t)}}connectedCallback(){window.ShadyCSS&&this._template&&window.ShadyCSS.styleElement(this),super.connectedCallback()}ready(){this._template&&(this.root=this._stampTemplate(this._template),this.$=this.root.$),super.ready()}_readyClients(){this._template&&(this.root=this._attachDom(this.root)),super._readyClients()}_attachDom(e){let t=q(this);if(t.attachShadow)return e?(t.shadowRoot||(t.attachShadow({mode:`open`,shadyUpgradeFragment:e}),t.shadowRoot.appendChild(e),this.constructor._styleSheet&&(t.shadowRoot.adoptedStyleSheets=[this.constructor._styleSheet])),Pn&&window.ShadyDOM&&window.ShadyDOM.flushInitial(t.shadowRoot),t.shadowRoot):null;throw Error("ShadowDOM not available. PolymerElement can create dom as children instead of in ShadowDOM by setting `this.root = this;` before `ready`.")}updateStyles(e){window.ShadyCSS&&window.ShadyCSS.styleSubtree(this,e)}resolveUrl(e,t){return!t&&this.importPath&&(t=yn(this.importPath)),yn(e,t)}static _parseTemplateContent(e,n,r){return n.dynamicFns=n.dynamicFns||this._properties,t._parseTemplateContent.call(this,e,n,r)}static _addTemplatePropertyEffect(e,n,r){return!Nn||n in this._properties||r.info.part.signature&&r.info.part.signature.static||r.info.part.hostProp||e.nestedTemplate||console.warn(`Property '${n}' used in template but not declared in 'properties'; attribute will not be observed.`),t._addTemplatePropertyEffect.call(this,e,n,r)}}return s})})))()}function ra(e){if(e instanceof oa)return e.value;throw Error(`non-literal value passed to Polymer's htmlLiteral function: ${e}`)}function ia(e){if(e instanceof HTMLTemplateElement)return e.innerHTML;if(e instanceof oa)return ra(e);throw Error(`non-template value passed to Polymer's html function: ${e}`)}var aa,oa,sa,ca;function la(){return(la=e((()=>{H(),aa=window.trustedTypes&&trustedTypes.createPolicy(`polymer-html-literal`,{createHTML:e=>e}),oa=class{constructor(e,t){ca(e,t);let n=t.reduce((t,n,r)=>t+ra(n)+e[r+1],e[0]);this.value=n.toString()}toString(){return this.value}},sa=function(e,...t){ca(e,t);let n=document.createElement(`template`),r=t.reduce((t,n,r)=>t+ia(n)+e[r+1],e[0]);return aa&&(r=aa.createHTML(r)),n.innerHTML=r,n},ca=(e,t)=>{if(!Array.isArray(e)||!Array.isArray(e.raw)||t.length!==e.length-1)throw TypeError(`Invalid call to the html template tag`)}})))()}var ua;function da(){return(da=e((()=>{na(),la(),ua=ta(HTMLElement)})))()}var fa,pa;function ma(){return(ma=e((()=>{fe(),h(),T(),ge(),le(),fa=()=>{let e=g(()=>matchMedia(`(max-width: 899px)`),[]),[t,n]=f(e.matches),[r,a]=f(!1),s=i();return o(()=>{let t=()=>{s.current?.close(),a(!1),n(e.matches)};return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[e]),{mobile:t,opened:r,sheet:s,open:()=>{s.current?.showModal(),a(!0)},close:()=>s.current?.close(),onClose:()=>a(!1)}},pa=({sheet:e,close:n,onClose:r},i)=>l`
	<dialog
		class="action-sheet"
		part="action-sheet"
		aria-labelledby="actions-heading"
		${me(t=>e.current=t)}
		@close=${r}
		@click=${t=>{let r=e.current;if(!r||t.target!==r)return;let{left:i,right:a,top:o,bottom:s}=r.getBoundingClientRect();(t.clientX<i||t.clientX>a||t.clientY<o||t.clientY>s)&&n()}}
	>
		<header class="sheet-header">
			<h2 id="actions-heading">${v(`Actions`)||`Actions`}</h2>
			<cosmoz-button
				variant="tertiary"
				icon-only
				aria-label=${v(`Close`)||`Close`}
				@click=${n}
				>${t()}</cosmoz-button
			>
		</header>
		<div class="sheet-actions" @click=${n}>${i}</div>
	</dialog>
`})))()}var ha;function ga(){return(ga=e((()=>{T(),ha=b`
	@media (max-width: 899px) {
		:host {
			--cz-control-height-md: 44px;
			--cz-control-height-sm: 44px;
			background-color: var(--cosmoz-bottom-bar-bg-color, transparent);
			border-color: transparent;
			box-shadow: var(--cosmoz-bottom-bar-shadow, none);
		}

		#bar {
			height: 52px;
			padding-inline: 12px;
			justify-content: flex-end;
		}

		#info {
			flex: 0 1 auto;
		}

		:host(:not([has-info])) #info {
			display: none;
		}

		#bottomBarToolbar::slotted(*) {
			flex: 1 0 auto;
			max-inline-size: 320px;
			margin-inline-end: auto;
		}

		#bottomBarMenu::slotted(*) {
			box-sizing: border-box;
			width: 100%;
			min-height: 48px;
			--cz-control-height-sm: 48px;
			--cosmoz-button-justify-content: flex-start;
			--cz-text-xs: var(--cz-text-sm);
		}
	}

	.action-sheet {
		position: fixed;
		inset: auto 0 0;
		margin: 0 auto;
		box-sizing: border-box;
		width: min(100%, 480px);
		max-width: 100%;
		max-height: min(75dvh, 640px);
		padding: 0 12px max(16px, env(safe-area-inset-bottom));
		border: 0;
		border-radius: var(--cz-radius-3xl) var(--cz-radius-3xl) 0 0;
		background: var(--cz-glass-sheen), var(--cz-color-bg-primary);
		box-shadow: var(--cz-shadow-2xl);
		color: var(--cz-color-text-primary);
		font-family: var(--cz-font-body);
		overflow: hidden;
	}
	.action-sheet[open] {
		display: flex;
		flex-direction: column;
	}
	.action-sheet::backdrop {
		background: var(--cosmoz-overlay-backdrop-color);
	}
	.sheet-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex: none;
		gap: 16px;
		padding: 12px 4px 8px 12px;
	}
	.sheet-header h2 {
		margin: 0;
		font-size: var(--cz-text-base);
		font-weight: var(--cz-font-weight-semibold);
	}
	.sheet-actions {
		min-height: 0;
		overflow-y: auto;
		overscroll-behavior: contain;
		border-radius: var(--cz-radius-xl);
		background: var(--cz-color-bg-secondary);
		padding: 4px;
	}
`})))()}var _a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma;function Na(){return(Na=e((()=>{fe(),be(),vn(),pe(),h(),he(),T(),da(),ge(),S(),ma(),ga(),_a=`bottom-bar-toolbar`,va=`bottom-bar-menu`,ya=b`
	:host {
		display: block;
		overflow: hidden;
		bottom: 0;
		left: 0;
		width: 100%;
		max-width: 100%; /* Firefox fix */
		transition: max-height 0.3s ease;
		flex: none;
		background-color: var(
			--cosmoz-bottom-bar-bg-color,
			var(--cz-color-bg-secondary)
		);
		border-top: 1px solid var(--cz-color-border-secondary);
		box-shadow: var(--cosmoz-bottom-bar-shadow, none);
		z-index: 1;
	}

	:host([force-open]) {
		transition: none;
	}

	[hidden],
	::slotted([hidden]) {
		display: none !important;
	}

	#bar {
		height: calc(
			var(--cz-control-height-md, 32px) + var(--cz-spacing, 4px) * 4
		);
		padding: 0 3%;
		display: flex;
		align-items: center;
		gap: calc(var(--cz-spacing, 4px) * 2);
	}

	#info {
		flex: 1 1 auto;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	#dropdown {
		flex: none;
	}

	#bottomBarToolbar::slotted(*) {
		flex: 0 0 auto;
		min-width: 0;
	}

	.menu {
		max-width: min(300px, calc(100dvw - var(--cz-spacing, 4px) * 4));
	}

	.menu > cosmoz-dropdown-list {
		max-height: var(--cosmoz-dropdown-menu-max-height, min(60dvh, 30rem));
	}

	#bottomBarMenu::slotted([variant]) {
		padding: 0;
		background: none;
		--cosmoz-button-justify-content: flex-start;
	}

	@media (prefers-reduced-motion: reduce) {
		:host {
			transition: none;
		}
	}

	:host([hide-actions]) #bottomBarToolbar,
	:host([hide-actions]) #bottomBarMenu,
	:host([hide-actions]) #dropdown,
	:host([hide-actions]) #menuButton {
		display: none;
	}

	:host(:not([has-menu-items])) #dropdown,
	:host(:not([has-menu-items])) #menuButton {
		display: none;
	}
`,ba=Symbol(`openMenu`),xa=e=>{let t=e.currentTarget.closest(`#dropdown`);t&&(t.opened=!1)},Sa=e=>{e.shadowRoot?.querySelector(`#menuButton`)?.click()},Ca=e=>e.nodeType===Node.ELEMENT_NODE&&e.getAttribute(`slot`)!==`info`&&e.tagName!==`TEMPLATE`&&e.tagName!==`STYLE`&&e.tagName!==`DOM-REPEAT`&&e.tagName!==`DOM-IF`&&e.getAttribute(`slot`)!==`extra`,wa=e=>{let t=[...e.childNodes],n=[];for(let e of t)if(e.tagName===`SLOT`){let t=e.assignedElements({flatten:!0});n.push(...t)}else n.push(e);return n},Ta=e=>{let t=wa(e).filter(Ca).filter(e=>!e.hidden).sort((e,t)=>(Number(e.dataset.index)||0)-(Number(t.dataset.index)||0));if(t.length===0)return t;let n=t.reduce((e,t)=>parseInt(e.dataset.priority??`0`,10)>=parseInt(t.dataset.priority??`0`,10)?e:t,{dataset:{priority:`-1000`}});return[n,...t.filter(e=>e!==n)]},Ea={variant:`tertiary`,size:`sm`},Da=new WeakMap,Oa=e=>e.constructor.observedAttributes?.includes(`variant`)??!1,ka=(e,t,n,r)=>{let i=t?_a:va;if(e.setAttribute(`slot`,i),e.setAttribute(`tabindex`,`0`),Oa(e)){Da.has(e)||Da.set(e,{variant:e.getAttribute(`variant`),size:e.getAttribute(`size`)});let n=t?Da.get(e):Ea;Object.entries(n).forEach(([t,n])=>n==null?e.removeAttribute(t):e.setAttribute(t,n))}e.classList.toggle(r,!t),e.classList.toggle(n,t)},Aa=(e,t,n)=>{let r=Ta(e),{maxToolbarItems:i=1}=e;if(!(r.length>0)){e.toggleAttribute(`has-menu-items`,!1);return}let a=r.slice(0,i),o=r.slice(a.length);a.forEach(e=>ka(e,!0,t,n)),o.forEach(e=>ka(e,!1,t,n)),e.toggleAttribute(`has-menu-items`,o.length>0);let s=e.shadowRoot?.querySelector(`#bar`);if(!s?.clientWidth)return;let c=s.getBoundingClientRect(),l=getComputedStyle(s),u=c.left+parseFloat(l.paddingLeft),d=c.right-parseFloat(l.paddingRight),f=()=>s.scrollWidth>s.clientWidth||a.some(e=>{let t=e.getBoundingClientRect();return e.scrollWidth>e.clientWidth||t.left<u-.5||t.right>d+.5});for(;a.length>0&&f();)ka(a.pop(),!1,t,n),e.toggleAttribute(`has-menu-items`,!0)},ja=e=>{let{active:t=!1,maxToolbarItems:n=1}=e,r=fa(),a=i(!1);ne({activity:ba,callback:()=>Sa(e),check:()=>t&&!e.hasAttribute(`hide-actions`),element:()=>e.shadowRoot?.querySelector(`#menuButton`)},[t]);let s=g(()=>ye(`height`),[]);m(()=>{a.current?s(e,t):s(e,t,{duration:0}),a.current=!0},[t]);let d=i([]),f=c(()=>{d.current=Ta(e),Aa(e,`cosmoz-bottom-bar-toolbar`,`cosmoz-bottom-bar-menu`)},[n]),p=i(null),h=c(()=>{let t=p.current;t&&(t.disconnect(),wa(e).filter(Ca).forEach(e=>{t.observe(e,{attributes:!0,attributeFilter:[`hidden`]})}))},[]);o(()=>{p.current=new MutationObserver(()=>{h(),f()}),h(),f();let t=new MutationObserver(()=>{h(),f()});t.observe(e,{childList:!0,subtree:!0,characterData:!0});let n=new ResizeObserver(f);return n.observe(e),()=>{p.current?.disconnect(),p.current=null,t.disconnect(),n.disconnect()}},[f]),m(f,[r.mobile]);let _=c(()=>{h();let t=Ta(e),n=d.current??[];(t.length!==n.length||t.some((e,t)=>e!==n[t]))&&f()},[f]);return l` <div id="bar" part="bar">
			<div id="info" part="info">
				<slot
					name="info"
					@slotchange=${t=>e.toggleAttribute(`has-info`,t.target.assignedNodes({flatten:!0}).length>0)}
				></slot>
			</div>
			<slot
				id="bottomBarToolbar"
				name="bottom-bar-toolbar"
				@slotchange=${_}
			></slot>
			${r.mobile?l`<cosmoz-button
							id="menuButton"
							variant="tertiary"
							icon-only
							aria-label=${v(`More actions`)||`More actions`}
							aria-haspopup="dialog"
							aria-expanded=${String(r.opened)}
							@click=${r.open}
							>${de()}</cosmoz-button
						>`:l`<cosmoz-dropdown-next
							id="dropdown"
							part="dropdown"
							placement="top span-left"
						>
							<cosmoz-button
								id="menuButton"
								slot="button"
								variant="tertiary"
								icon-only
								aria-label=${v(`More actions`)||`More actions`}
								>${de()}</cosmoz-button
							>
							<div class="menu" part="menu" @click=${xa}>
								<cosmoz-dropdown-list>
									<slot id="bottomBarMenu" name="bottom-bar-menu"></slot>
								</cosmoz-dropdown-list>
							</div>
						</cosmoz-dropdown-next>`}
			<slot name="extra" id="extraSlot"></slot>
		</div>
		${r.mobile?pa(r,l`<slot id="bottomBarMenu" name="bottom-bar-menu"></slot>`):u}
		<div hidden style="display:none">
			<slot id="content" @slotchange=${_}></slot>
		</div>`},customElements.define(`cosmoz-bottom-bar`,O(ja,{observedAttributes:[`active`,`max-toolbar-items`],styleSheets:[ya,ha]})),Ma=`
	<slot name="extra" slot="extra"></slot>
	<slot name="bottom-bar-toolbar" slot="bottom-bar-toolbar"></slot>
	<slot name="bottom-bar-menu" slot="bottom-bar-menu"></slot>
`,l(Object.assign([Ma],{raw:[Ma]})),sa(Object.assign([Ma],{raw:[Ma]}))})))()}function Pa(){return(Pa=e((()=>{Na()})))()}var Fa,Ia,La;function Ra(){return(Ra=e((()=>{H(),G(),kr(),Fa=class e{constructor(){this._asyncModule=null,this._callback=null,this._timer=null}setConfig(e,t){this._asyncModule=e,this._callback=t,this._timer=this._asyncModule.run(()=>{this._timer=null,Ia.delete(this),this._callback()})}cancel(){this.isActive()&&(this._cancelAsync(),Ia.delete(this))}_cancelAsync(){this.isActive()&&(this._asyncModule.cancel(this._timer),this._timer=null)}flush(){this.isActive()&&(this.cancel(),this._callback())}isActive(){return this._timer!=null}static debounce(t,n,r){return t instanceof e?t._cancelAsync():t=new e,t.setConfig(n,r),t}},Ia=new Set,La=function(e){Ia.add(e)}})))()}function za(){return(za=e((()=>{H(),Ra()})))()}var Ba,Va,Ha;function Ua(){return(Ua=e((()=>{Ba=Symbol(`memo`),Va=e=>{let t=Ba,n=Ba,r;return function(i,a){if(t===i&&n===a)return r;let o=e(i,a);return r=o,t=i,n=a,o}},Ha=e=>{let t=Ba,n=Ba,r=Ba,i;return function(a,o,s){if(t===a&&n===o&&r===s)return i;let c=e(a,o,s);return i=c,t=a,n=o,r=s,c}}})))()}var Wa,Ga,Ka;function qa(){return(qa=e((()=>{T(),S(),Wa=b`
	@keyframes rotating {
		100% {
			transform: rotate(360deg);
		}
	}

	:host {
		--cosmoz-spinner-width: 20px;
		--cosmoz-spinner-height: 20px;
		display: inline-block;
		vertical-align: middle;
		border-radius: 50%;
		width: var(--cosmoz-spinner-width, 22px);
		height: var(--cosmoz-spinner-height, 22px);
		border: 2px solid rgba(0, 0, 0, 0.1);
		border-top: 2px solid #5f5a92;
		animation: rotating 1.2s infinite cubic-bezier(0.785, 0.135, 0.15, 0.86);
		box-sizing: border-box;
		margin: 0 4px;
		flex: none !important;
	}
`,Ga=()=>u,Ka=O(Ga,{styleSheets:[Wa]}),customElements.define(`cosmoz-spinner`,Ka)})))()}function Ja(){return(Ja=e((()=>{qa()})))()}var Ya,Xa,Za,Qa,$a,eo;function to(){return(to=e((()=>{a(),s(),r(),T(),Ya=[`T`,` `],Xa=e=>{if(!e||typeof e!=`string`)return;let t;return Ya.some(n=>e.match(n)?(t=e.split(n),!0):!1),t||[e]},Za=(e,t)=>{let n=Xa(e),r=Xa(t);return{minDate:Array.isArray(n)?n.shift():null,minTime:Array.isArray(n)?n.shift():null,maxDate:Array.isArray(r)?r.shift():null,maxTime:Array.isArray(r)?r.shift():null}},Qa=(e,t)=>{if(e||t)return!e&&t?`T${t}`:e&&!t?e:`${e}T${t}`},$a=e=>{if(e){for(let t of Ya)if(e.match(t)){let n=e.split(t);return{date:n.shift(),time:n.shift()}}return{date:e}}},eo=e=>{let{dateLabel:t,timeLabel:n,min:r,max:i,step:a=`1`,value:s}=e,{minDate:c,maxDate:u,minTime:d,maxTime:f}=g(()=>Za(r,i),[r,i]),{date:m,time:h}=g(()=>$a(s)??{},[s]);return o(()=>{e.dispatchEvent(new CustomEvent(`cosmoz-datetime-input-value-changed`,{bubbles:!0,composed:!0}))},[s]),l`
		<style>
			:host {
				display: flex;
				flex-direction: row;
				gap: var(--cz-spacing);
			}
		</style>
		<cosmoz-input
			label="${t}"
			type="date"
			.value="${m}"
			@value-changed="${t=>p(e,`value`,Qa(t.target.value,h))}"
			.min="${c}"
			.max="${u}"
		></cosmoz-input>
		<cosmoz-input
			label="${n}"
			type="time"
			.value="${h}"
			@value-changed="${t=>p(e,`value`,Qa(m,t.target.value))}"
			step="${a}"
			.min="${d}"
			.max="${f}"
		></cosmoz-input>
	`},customElements.define(`cosmoz-datetime-input`,O(eo,{observedAttributes:[`date-label`,`time-label`,`min`,`max`,`step`],styleSheets:[d]}))})))()}function no(){return(no=e((()=>{to()})))()}var ro,io;function ao(){return(ao=e((()=>{ro=e=>t=>{let n=t.match(e);return n&&{result:n,url:new URL(t,document.location.origin)}},io=(e,t)=>{for(let n of e){let e=n.rule,r=typeof e==`function`?e(t):ro(e)(t);if(r)return{...n,route:n,match:r,url:t}}}})))()}function oo(){return(oo=e((()=>{T()})))()}var so,co,lo,uo;function fo(){return(fo=e((()=>{T(),ao(),so=()=>window.location.href.replace(window.location.origin,``),co=()=>{let[e,t]=f(so);return o(()=>{let e=()=>t(so);return window.addEventListener(`popstate`,e),()=>window.removeEventListener(`popstate`,e)},[t]),e},lo=e=>{let t=co();return g(()=>io(e,t),[e,t])},uo=(e,t=null,{notify:n=!0,replace:r=!0}={})=>{(r?history.replaceState:history.pushState).call(history,t,``,e),n&&queueMicrotask(()=>window.dispatchEvent(new CustomEvent(`popstate`,{bubbles:!1})))}})))()}var po;function mo(){return(mo=e((()=>{T(),fo(),po=e=>{let t=lo(e);return{route:t,result:g(()=>{if(t){let{handle:e,...n}=t;return e(n)}},[t])}}})))()}var ho,go;function _o(){return(_o=e((()=>{T(),ho=(e,t,n)=>e.dispatchEvent(new CustomEvent(t,{bubbles:!1,cancelable:!1,composed:!0,...n})),go=(e,t,n)=>{o(()=>{n?(ho(e,`route-loading`,{detail:t}),Promise.resolve(n).then(()=>ho(e,`route-loaded`,{detail:t})).catch(n=>ho(e,`route-error`,{detail:{route:t,error:n}}))):ho(e,`route-not-found`)},[n])}})))()}var vo;function yo(){return(yo=e((()=>{S(),n(),w(),T(),mo(),_o(),vo=e=>{let t=e.routes,{route:n,result:r}=po(t);return go(e,n,r),_([r],()=>_e(Promise.resolve(r).catch(()=>u),u))},customElements.define(`cosmoz-router`,O(vo))})))()}function bo(){return(bo=e((()=>{oo(),fo(),mo(),yo()})))()}var xo,So,Co;function wo(){return(wo=e((()=>{se(),xo=()=>new URL(location.hash.replace(/^#!?/iu,``).replace(`%23`,`#`),location.origin),So=(e,t=te)=>{let n=new URLSearchParams(xo().hash.replace(`#`,``)).getAll(e);switch(n.length){case 0:return;case 1:return t(n[0]);default:return n.map(t)}},Co=(e,t=te)=>{let n=Array.from(new URLSearchParams(xo().hash.replace(`#`,``)).entries()).filter(([t])=>t.startsWith(e)).map(([n,r])=>t([n.replace(e,``),r])).filter(([,e])=>e!=null);return Object.fromEntries(n)}})))()}function*To(e,t){if(e!==void 0){let n=0;for(let r of e)yield t(r,n++)}}function Eo(){return(Eo=e((()=>{})))()}function Do(e,t){return t===void 0?t={autoBom:!1}:typeof t!=`object`&&(console.warn(`Deprecated: Expected third argument to be a object`),t={autoBom:!t}),t.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type)?new Blob([`﻿`,e],{type:e.type}):e}function Oo(e,t,n){var r=new XMLHttpRequest;r.open(`GET`,e),r.responseType=`blob`,r.onload=function(){Mo(r.response,t,n)},r.onerror=function(){console.error(`could not download file`)},r.send()}function ko(e){var t=new XMLHttpRequest;t.open(`HEAD`,e,!1);try{t.send()}catch{}return t.status>=200&&t.status<=299}function Ao(e){try{e.dispatchEvent(new MouseEvent(`click`))}catch{var t=document.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),e.dispatchEvent(t)}}var Q,jo,Mo;function No(){return(No=e((()=>{Q=typeof window==`object`&&window.window===window?window:typeof self==`object`&&self.self===self?self:typeof global==`object`&&global.global===global?global:void 0,jo=Q.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),Mo=Q.saveAs||(typeof window!=`object`||window!==Q?function(){}:`download`in HTMLAnchorElement.prototype&&!jo?function(e,t,n){var r=Q.URL||Q.webkitURL,i=document.createElement(`a`);t=t||e.name||`download`,i.download=t,i.rel=`noopener`,typeof e==`string`?(i.href=e,i.origin===location.origin?Ao(i):ko(i.href)?Oo(e,t,n):Ao(i,i.target=`_blank`)):(i.href=r.createObjectURL(e),setTimeout(function(){r.revokeObjectURL(i.href)},4e4),setTimeout(function(){Ao(i)},0))}:`msSaveOrOpenBlob`in navigator?function(e,t,n){if(t=t||e.name||`download`,typeof e==`string`){if(ko(e))Oo(e,t,n);else{var r=document.createElement(`a`);r.href=e,r.target=`_blank`,setTimeout(function(){Ao(r)})}}else navigator.msSaveOrOpenBlob(Do(e,n),t)}:function(e,t,n,r){if(r||=open(``,`_blank`),r&&(r.document.title=r.document.body.innerText=`downloading...`),typeof e==`string`)return Oo(e,t,n);var i=e.type===`application/octet-stream`,a=/constructor/i.test(Q.HTMLElement)||Q.safari,o=/CriOS\/[\d]+/.test(navigator.userAgent);if((o||i&&a||jo)&&typeof FileReader<`u`){var s=new FileReader;s.onloadend=function(){var e=s.result;e=o?e:e.replace(/^data:[^;]*;/,`data:attachment/file;`),r?r.location.href=e:location=e,r=null},s.readAsDataURL(e)}else{var c=Q.URL||Q.webkitURL,l=c.createObjectURL(e);r?r.location=l:location.href=l,r=null,setTimeout(function(){c.revokeObjectURL(l)},4e4)}}),Q.saveAs=Mo.saveAs=Mo})))()}var Po;function Fo(){return(Fo=e((()=>{Po=function(e){e&&console.log(e)}})))()}var Io;function Lo(){return(Lo=e((()=>{Fo(),Io=class{constructor(e,t){this._filename=e,this.buffer=null,this.lastDownloadBlobUrl=null,this._mimeType=t}generate(){}createDownloadUrl(){this.buffer||this.generate();let e=new Blob([this.buffer],{type:this._mimeType});return this.lastDownloadBlobUrl&&window.URL.revokeObjectURL(this.lastDownloadBlobUrl),this.lastDownloadBlobUrl=URL.createObjectURL(e),this.lastDownloadBlobUrl}createDownloadLink(e){let t=e instanceof HTMLAnchorElement?e:document.createElement(`a`);return typeof e==`string`&&(t.innerHTML=e),t.href=this.createDownloadUrl(),t.download=this._filename,t.hasChildNodes||(t.innerText=this._filename),Po(`Link created for file `+this._filename),t}}})))()}var Ro,zo,Bo;function Vo(){return(Vo=e((()=>{Fo(),Lo(),Ro=null,zo=class extends Io{constructor(e,t){super(e,`application/zip`),this.files=[],this.createFolderEntries=!!t;let n=new Date;this.timeInt=Math.round(n.getSeconds()/2)|n.getMinutes()<<5|n.getHours()<<11,this.dateInt=n.getFullYear()-1980<<9|n.getMonth()+1<<5|n.getDate()}addFileFromString(e,t){let n=new TextEncoder(`utf-8`).encode(t);return this.addFileFromUint8Array(e,n),this}addFileFromUint8Array(e,t){if(!(t instanceof Uint8Array))throw Error(`invalid parameter`);return this.files.push({name:e.replace(`\\`,`/`),data:t}),this}generate(){Po(`NullZip archive generation started`);let e={};for(let t of this.files)t.size=t.data?t.data.byteLength:0,t.crc=t.data?this.crc(t.data):0,e[t.name]=t;let t=[];if(this.createFolderEntries){let n=/\//giu;for(let r of this.files){let i=r.name;for(let r=n.exec(i);r!==null;r=n.exec(i)){let n={name:i.substr(0,r.index+1),size:0,crc:0,data:new Uint8Array};e[n.name]===void 0&&(e[n.name]=n,t.push(n))}}}Array.prototype.push.apply(this.files,t),this.files.sort((e,t)=>e.name.length-t.name.length||e.name.localeCompare(t.name));let n=this.files.reduce((e,t)=>e+76+t.name.length*2+t.size,22);Po(`Estimated file size: `+n),this.buffer=new ArrayBuffer(n);let r=new Bo(this.buffer),i=this.hex2u8a(`504b0304140000000000`);for(let e of this.files)e.offs=r.i,r.writeByteArray(i),r.uint16(this.timeInt),r.uint16(this.dateInt),r.uint32(e.crc),r.uint32(e.size),r.uint32(e.size),r.uint16(e.name.length),r.uint16(0),r.writeASCII(e.name),e.size>0&&r.writeByteArray(e.data);let a=r.i,o=this.hex2u8a(`504b01023f00140000000000`);for(let e of this.files)r.writeByteArray(o),r.uint16(this.timeInt),r.uint16(this.dateInt),r.uint32(e.crc),r.uint32(e.size),r.uint32(e.size),r.uint16(e.name.length),r.uint16(0),r.uint16(0),r.uint16(0),r.uint16(0),r.uint32(e.size?32:48),r.uint32(e.offs),r.writeASCII(e.name);let s=r.i-a;return r.writeByteArray(this.hex2u8a(`504b050600000000`)),r.uint16(this.files.length),r.uint16(this.files.length),r.uint32(s),r.uint32(a),r.uint16(0),Po(`Finished creating zip. size=`+r.i+`, predicted size=`+n),this.buffer}crc(e){let t,n,r=-1;if(!Ro)for(Ro=[],n=0;n<256;t=++n){for(let e=0;e<8;e++)t=t&1?3988292384^t>>>1:t>>>1;Ro[n]=t}for(let t=0;t<e.byteLength;t++)r=r>>>8^Ro[(r^e[t])&255];return(r^-1)>>>0}hex2u8a(e){let t=new Uint8Array(Math.ceil(e.length/2));for(let n=0;n<t.length;n++)t[n]=parseInt(e.substr(n*2,2),16);return t}},Bo=class{constructor(e){this.dw=new DataView(e),this.i=0,this.le=!0,this.utf8encoder=new TextEncoder(`utf-8`)}uint8(e){this.dw.setUint8(this.i++,e)}uint16(e){this.dw.setUint16(this.i,e,this.le),this.i+=2}uint32(e){this.dw.setUint32(this.i,e,this.le),this.i+=4}writeByteArray(e){if(!(e instanceof Uint8Array))throw Error(`invalid parameter`);new Uint8Array(this.dw.buffer).set(e,this.i),this.i+=e.byteLength}writeASCII(e){for(let t=0;t<e.length;t++)this.dw.setUint8(this.i++,e.charCodeAt(t)&255)}}})))()}var Ho,Uo,Wo,Go,$,Ko,qo;function Jo(){return(Jo=e((()=>{Lo(),Vo(),Ho=`application/vnd.openxmlformats-officedocument.spreadsheetml`,Uo=`http://schemas.openxmlformats.org`,Wo=`${Uo}/spreadsheetml/2006/main`,Go=`${Uo}/package/2006`,$=`${Uo}/officeDocument/2006/relationships`,Ko=[{id:164,code:`yyyy&quot;-&quot;mm&quot;-&quot;dd`},{id:165,code:`yyyy&quot;-&quot;mm&quot;-&quot;dd&quot; &quot;h&quot;:&quot;mm&quot;:&quot;ss`}],qo=class extends Io{constructor(e,t){super(e,`${Ho}.sheet`),this.sheets=[],this.frozen=!!(t&&t.frozen),this.autoFilter=!!(t&&t.filter)}addSheetFromData(e,t){let n=this.sheets.length+1;return this.sheets.push({id:n,name:this.escapeXml(t||`Sheet`+n),data:e}),this}generate(){let e=[{name:`xl/styles.xml`,xml:`<styleSheet xmlns="${Wo}" xmlns:mc="${Uo}/markup-compatibility/2006"><numFmts count="${Ko.length}">${Ko.map(e=>`<numFmt numFmtId="${e.id}" formatCode="${e.code}" />`)}</numFmts><fonts count="2"><font><sz val="10.0"/><color rgb="FF000000"/><name val="Arial"/></font><font><b/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="lightGray"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/></border></borders><cellStyleXfs count="1"><xf borderId="0" fillId="0" fontId="0" numFmtId="0" applyAlignment="1" applyFont="1"/></cellStyleXfs><cellXfs><xf borderId="0" fillId="0" fontId="0" numFmtId="0" xfId="0" applyAlignment="1" applyFont="1"><alignment/></xf><xf borderId="0" fillId="0" fontId="1" numFmtId="0" xfId="0" applyAlignment="1" applyFont="1"><alignment/></xf><xf borderId="0" fillId="0" fontId="0" numFmtId="164" xfId="0" applyAlignment="1" applyFont="1" applyNumberFormat="1"><alignment /></xf><xf borderId="0" fillId="0" fontId="0" numFmtId="165" xfId="0" applyAlignment="1" applyFont="1" applyNumberFormat="1"><alignment /></xf></cellXfs><cellStyles count="1"><cellStyle xfId="0" name="Normal" builtinId="0"/></cellStyles><dxfs count="0"/></styleSheet>`},{name:`xl/sharedStrings.xml`,xml:`<sst xmlns="${Wo}" count="2" uniqueCount="2"><si><t>text here</t></si></sst>`},{name:`xl/workbook.xml`,xml:`<workbook xmlns="${Wo}" xmlns:r="${$}"><workbookPr/><sheets>`+this.sheets.map(e=>`<sheet state="visible" name="${e.name}" sheetId="${e.id}" r:id="rId${e.id+2}"/>`).join(``)+`</sheets><definedNames/><calcPr/></workbook>`},{name:`xl/_rels/workbook.xml.rels`,xml:`<Relationships xmlns="${Go}/relationships"><Relationship Id="rId1" Type="${$}/styles" Target="styles.xml" /><Relationship Id="rId2" Type="${$}/sharedStrings" Target="sharedStrings.xml"/>`+this.sheets.map(e=>`<Relationship Id="rId${e.id+2}" Type="${$}/worksheet" Target="worksheets/sheet${e.id}.xml"/>`).join(``)+`</Relationships>`},{name:`[Content_Types].xml`,xml:`<Types xmlns="${Go}/content-types"><Default ContentType="application/xml" Extension="xml"/><Default ContentType="application/vnd.openxmlformats-package.relationships+xml" Extension="rels"/>`+this.sheets.map(e=>`<Override ContentType="${Ho}.worksheet+xml" PartName="/xl/worksheets/sheet${e.id}.xml"/>`).join(``)+`<Override ContentType="${Ho}.sharedStrings+xml" PartName="/xl/sharedStrings.xml"/><Override ContentType="${Ho}.styles+xml" PartName="/xl/styles.xml" /><Override ContentType="${Ho}.sheet.main+xml" PartName="/xl/workbook.xml"/></Types>`},{name:`_rels/.rels`,xml:`<Relationships xmlns="${Go}/relationships"><Relationship Id="rId1" Type="${$}/officeDocument" Target="xl/workbook.xml"/></Relationships>`}],t=this.sheets.map(e=>{let t=0,n=e.data.map((e,n)=>{let r=this.frozen&&n===0?` s="1"`:``;e.length>t&&(t=e.length);let i=e.map((e,t)=>{let i=this.colName(t)+(n+1);return typeof e==`number`?`<c r="${i}"${r}><v>${e}</v></c>`:e instanceof Date?`<c s="${e.getHours()||e.getMinutes()||e.getSeconds()?3:2}"><v>${this.dateToExcelDate(e)}</v></c>`:`<c t="inlineStr"${r}><is><t>${this.escapeXml(e.toString())}</t></is></c>`});return`<row r="${n+1}">${i.join(``)}</row>`});return{name:`xl/worksheets/sheet${e.id}.xml`,xml:`<worksheet xmlns="${Wo}"><sheetViews><sheetView workbookViewId="0"`+(this.frozen?` tabSelected="1"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView>`:`/>`)+`</sheetViews><sheetFormatPr customHeight="1" defaultColWidth="17.5" defaultRowHeight="15.75"/><sheetData>${n.join(``)}</sheetData>`+(this.autoFilter?`<autoFilter ref="A1:${this.colName(t)}${e.data.length}"/>`:``)+`</worksheet>`}}),n=new zo(this._filename,!1);return[...e,...t].forEach(e=>n.addFileFromString(e.name,e.xml)),this.buffer=n.generate(),this.buffer}colName(e){return e<26?String.fromCharCode(e+65):String.fromCharCode(Math.floor(e/26+64))+String.fromCharCode(Math.floor(e%26+65))}escapeXml(e){return e.replace(/[<>&'"]/gu,e=>[`&lt;`,`&gt;`,`&amp;`,`&apos;`,`&quot;`][`<>&'"`.indexOf(e)])}dateToExcelDate(e){return 25569+(e.getTime()-e.getTimezoneOffset()*6e4)/864e5}}})))()}function Yo(){return(Yo=e((()=>{S(),D()})))()}function Xo(){return(Xo=e((()=>{S(),D()})))()}function Zo(){return(Zo=e((()=>{S(),D()})))()}function Qo(){return(Qo=e((()=>{S(),D()})))()}function $o(){return($o=e((()=>{S(),D()})))()}var es;function ts(){return(ts=e((()=>{S(),D(),es=({slot:e,title:t,className:n,width:r=`24`,height:i=`24`,styles:a}={})=>l`
  <svg
    slot=${E(e)}
    class=${`announcement-icon ${n??``}`}
    viewBox="0 0 24 24"
    preserveAspectRatio="xMidYMid meet"
    focusable="false"
    width=${r}
    height=${i}
    style=${E(a)}
  >
    ${re(t,()=>x`<title>${t}</title>`)}
    <path
      d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 9h-2V5h2v6zm0 4h-2v-2h2v2z"
    />
  </svg>
`})))()}function ns(){return(ns=e((()=>{S(),D()})))()}function rs(){return(rs=e((()=>{S(),D()})))()}function is(){return(is=e((()=>{S(),D()})))()}function as(){return(as=e((()=>{S(),D()})))()}function os(){return(os=e((()=>{S(),D()})))()}function ss(){return(ss=e((()=>{S(),D()})))()}function cs(){return(cs=e((()=>{S(),D()})))()}function ls(){return(ls=e((()=>{S(),D()})))()}function us(){return(us=e((()=>{S(),D()})))()}function ds(){return(ds=e((()=>{S(),D()})))()}var fs;function ps(){return(ps=e((()=>{S(),D(),fs=({slot:e,title:t,className:n,width:r=`24`,height:i=`24`,styles:a}={})=>l`
  <svg
    slot=${E(e)}
    class=${`delete-icon ${n??``}`}
    viewBox="0 0 24 24"
    preserveAspectRatio="xMidYMid meet"
    focusable="false"
    width=${r}
    height=${i}
    style=${E(a)}
  >
    ${re(t,()=>x`<title>${t}</title>`)}
    <path
      d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
    />
  </svg>
`})))()}function ms(){return(ms=e((()=>{S(),D()})))()}function hs(){return(hs=e((()=>{S(),D()})))()}function gs(){return(gs=e((()=>{S(),D()})))()}var _s;function vs(){return(vs=e((()=>{S(),D(),_s=({slot:e,title:t,className:n,width:r=`24`,height:i=`24`,styles:a}={})=>l`
  <svg
    slot=${E(e)}
    class=${`error-icon ${n??``}`}
    viewBox="0 0 24 24"
    preserveAspectRatio="xMidYMid meet"
    focusable="false"
    width=${r}
    height=${i}
    style=${E(a)}
  >
    ${re(t,()=>x`<title>${t}</title>`)}
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
    />
  </svg>
`})))()}function ys(){return(ys=e((()=>{S(),D()})))()}function bs(){return(bs=e((()=>{S(),D()})))()}function xs(){return(xs=e((()=>{S(),D()})))()}function Ss(){return(Ss=e((()=>{S(),D()})))()}function Cs(){return(Cs=e((()=>{S(),D()})))()}function ws(){return(ws=e((()=>{S(),D()})))()}function Ts(){return(Ts=e((()=>{S(),D()})))()}function Es(){return(Es=e((()=>{S(),D()})))()}function Ds(){return(Ds=e((()=>{S(),D()})))()}function Os(){return(Os=e((()=>{S(),D()})))()}function ks(){return(ks=e((()=>{S(),D()})))()}function As(){return(As=e((()=>{S(),D()})))()}function js(){return(js=e((()=>{S(),D()})))()}function Ms(){return(Ms=e((()=>{S(),D()})))()}function Ns(){return(Ns=e((()=>{S(),D()})))()}function Ps(){return(Ps=e((()=>{S(),D()})))()}function Fs(){return(Fs=e((()=>{S(),D()})))()}function Is(){return(Is=e((()=>{S(),D()})))()}function Ls(){return(Ls=e((()=>{S(),D()})))()}function Rs(){return(Rs=e((()=>{S(),D()})))()}function zs(){return(zs=e((()=>{S(),D()})))()}function Bs(){return(Bs=e((()=>{S(),D()})))()}function Vs(){return(Vs=e((()=>{S(),D()})))()}function Hs(){return(Hs=e((()=>{S(),D()})))()}function Us(){return(Us=e((()=>{S(),D()})))()}function Ws(){return(Ws=e((()=>{S(),D()})))()}function Gs(){return(Gs=e((()=>{S(),D()})))()}function Ks(){return(Ks=e((()=>{S(),D()})))()}function qs(){return(qs=e((()=>{S(),D()})))()}function Js(){return(Js=e((()=>{S(),D()})))()}function Ys(){return(Ys=e((()=>{S(),D()})))()}function Xs(){return(Xs=e((()=>{S(),D()})))()}function Zs(){return(Zs=e((()=>{S(),D()})))()}function Qs(){return(Qs=e((()=>{S(),D()})))()}function $s(){return($s=e((()=>{S(),D()})))()}function ec(){return(ec=e((()=>{S(),D()})))()}function tc(){return(tc=e((()=>{S(),D()})))()}function nc(){return(nc=e((()=>{S(),D()})))()}function rc(){return(rc=e((()=>{S(),D()})))()}function ic(){return(ic=e((()=>{S(),D()})))()}function ac(){return(ac=e((()=>{S(),D()})))()}function oc(){return(oc=e((()=>{S(),D()})))()}function sc(){return(sc=e((()=>{S(),D()})))()}function cc(){return(cc=e((()=>{S(),D()})))()}function lc(){return(lc=e((()=>{S(),D()})))()}function uc(){return(uc=e((()=>{Yo(),Xo(),Zo(),Qo(),$o(),ts(),ns(),rs(),is(),as(),os(),ss(),cs(),ls(),us(),ds(),ps(),ms(),hs(),gs(),vs(),ys(),bs(),xs(),Ss(),Cs(),ws(),Ts(),Es(),Ds(),Os(),ks(),As(),js(),Ms(),Ns(),Ps(),Fs(),Is(),Ls(),Rs(),zs(),Bs(),Vs(),Hs(),Us(),Ws(),Gs(),Ks(),qs(),Js(),Ys(),Xs(),Zs(),Qs(),$s(),ec(),tc(),nc(),rc(),ic(),ac(),oc(),sc(),cc(),lc()})))()}var dc,fc;function pc(){return(pc=e((()=>{be(),dc=(e,t)=>{Object.assign(e.style,{display:t?``:`none`})},fc=class extends HTMLElement{static get observedAttributes(){return[`opened`]}toggle=ye(`height`);constructor(){super();let e=new CSSStyleSheet;e.replaceSync(`
      :host { display: block; }
		`);let t=this.attachShadow({mode:`open`});t.appendChild(document.createElement(`slot`)),t.adoptedStyleSheets=[e]}connectedCallback(){dc(this,this.getAttribute(`opened`)!=null)}attributeChangedCallback(e,t,n){if(e===`opened`){let e=n!=null;return this.isConnected?this.toggle(this,e):dc(this,e)}}},customElements.define(`cosmoz-collapse`,fc)})))()}function mc(){return(mc=e((()=>{pc()})))()}var hc;function gc(){return(gc=e((()=>{ue(),ie(),hc=ce`
	:host([popover]) {
		box-sizing: border-box;
		position: fixed;
		inset: 0 0 0 auto;
		height: 100%;
		max-height: 100%;
		width: var(--cosmoz-slideout-width, min(400px, 100vw));
		max-width: 100vw;
		margin: 0;
		padding: 0;
		border: none;
		border-left: var(
			--cosmoz-slideout-border,
			1px solid var(--cz-color-border-secondary, #e9eaeb)
		);
		background: var(--cosmoz-slideout-bg, var(--cz-color-bg-primary, #fff));
		color: var(--cosmoz-slideout-color, var(--cz-color-text-primary, #181d27));
		box-shadow: var(
			--cosmoz-slideout-shadow,
			var(--cz-shadow-xl, -8px 0 24px rgb(10 13 18 / 18%))
		);
		flex-direction: column;
		overflow: hidden;

		translate: 0 0;
		--_dur: var(
			--cosmoz-slideout-exit-duration,
			var(--cosmoz-slideout-duration, 0.3s)
		);
		--_ease: var(--cosmoz-slideout-easing, cubic-bezier(0.4, 0, 0.2, 1));
		transition:
			translate var(--_dur) var(--_ease),
			overlay var(--_dur) var(--_ease) allow-discrete,
			display var(--_dur) var(--_ease) allow-discrete,
			width 0.2s var(--_ease);
	}

	:host(:popover-open) {
		display: flex;
		--_dur: var(--cosmoz-slideout-duration, 0.3s);
	}

	:host(:not(:popover-open)) {
		translate: 100% 0;
	}

	@starting-style {
		:host(:popover-open) {
			translate: 100% 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:host([popover]) {
			transition: none;
		}
	}

	:host([full-screen]) {
		width: var(--cosmoz-slideout-full-screen-width, 100vw);
	}

	slot {
		flex: 1;
		min-height: 0;
	}
`})))()}var _c,vc,yc;function bc(){return(bc=e((()=>{T(),_c=e=>e.replace(/-([a-z])/gu,(e,t)=>t.toUpperCase()),vc=e=>`${e}-changed`,yc=e=>{let t=y(),n=_c(e),r=()=>n in t&&!!t[n],i=r(),a=c(n=>{let i=r(),a=typeof n==`function`?n(i):n;if(a===i)return!1;let o=new CustomEvent(vc(e),{detail:{value:a},cancelable:!0,bubbles:!0});return t.dispatchEvent(o),!o.defaultPrevented&&(t.toggleAttribute(e,a),!0)},[e]),o=c(n=>{n!==r()&&t.toggleAttribute(e,n)},[e]);return m(()=>{t.toggleAttribute(e,r())},[i]),[i,a,o]}})))()}var xc;function Sc(){return(Sc=e((()=>{oe(),T(),xc=({opened:e,noEscape:t,close:n})=>{let r=C({opened:e,noEscape:t,close:n}),i=c(e=>{e.key===`Escape`&&!r.noEscape&&r.opened&&(e.preventDefault(),r.close())},[]);o(()=>{if(!(`CloseWatcher`in window))return document.addEventListener(`keydown`,i),()=>document.removeEventListener(`keydown`,i)},[i])}})))()}var Cc;function wc(){return(wc=e((()=>{oe(),T(),Cc=({opened:e,noEscape:t,close:n})=>{let r=C({close:n});o(()=>{if(!e||t||!(`CloseWatcher`in window))return;let n=new CloseWatcher;return n.oncancel=e=>{r.close()===!1&&e.preventDefault()},()=>{n.destroy()}},[e,t])}})))()}var Tc;function Ec(){return(Ec=e((()=>{T(),Tc=()=>{let e=i({host:y(),opener:null,armed:!1,capture(){e.opener=document.activeElement,e.armed=!1},arm(){e.armed=e.host.contains(document.activeElement)},restore(){let{opener:t,armed:n}=e;if(e.armed=!1,!n||!t?.isConnected)return;let r=document.activeElement?.closest?.(`:popover-open`);r&&r!==e.host||t.focus({preventScroll:!0})}}).current;return e}})))()}var Dc;function Oc(){return(Oc=e((()=>{T(),bc(),Dc=()=>{let[e,t]=yc(`full-screen`);return{fullScreen:e,toggle:c(()=>{t(e=>!e)},[t])}}})))()}var kc;function Ac(){return(Ac=e((()=>{oe(),T(),kc=({opened:e,close:t})=>{let n=C({opened:e,close:t}),r=c(e=>{n.opened&&!e.defaultPrevented&&(e.stopPropagation(),n.close())},[]),i=y();o(()=>(i.addEventListener(`request-close`,r),()=>i.removeEventListener(`request-close`,r)),[])}})))()}var jc;function Mc(){return(Mc=e((()=>{T(),jc=e=>{let t=y(),n=t.controls??={};return g(()=>Object.assign(n,e),[e])}})))()}var Nc;function Pc(){return(Pc=e((()=>{T(),Nc=(e,t)=>{let n=y();o(()=>{let r=n.matches(`:popover-open`);e&&!r?(t.capture(),n.showPopover()):!e&&r&&(t.arm(),n.hidePopover(),t.restore())},[e])}})))()}var Fc;function Ic(){return(Ic=e((()=>{T(),bc(),Sc(),wc(),Ec(),Oc(),Ac(),Mc(),Pc(),Fc=({noEscape:e=!1})=>{let[t,n]=yc(`opened`),r=c(()=>n(!0),[n]),i=c(()=>n(!1),[n]);kc({opened:t,close:i}),Cc({opened:t,noEscape:e,close:i}),xc({opened:t,noEscape:e,close:i});let a=Tc();Nc(t,a);let{fullScreen:o,toggle:s}=Dc();return jc({open:r,close:i,toggleFullScreen:s}),{opened:t,open:r,close:i,fullScreen:o,toggleFullScreen:s}}})))()}var Lc,Rc;function zc(){return(zc=e((()=>{s(),T(),gc(),Ic(),Lc=e=>(Fc(e),l`<slot></slot>`),Rc=class extends HTMLElement{controls;connectedCallback(){this.hasAttribute(`popover`)||this.setAttribute(`popover`,`manual`),this.hasAttribute(`role`)||this.setAttribute(`role`,`dialog`),this.hasAttribute(`aria-modal`)||this.setAttribute(`aria-modal`,`false`),this.hasAttribute(`tabindex`)||this.setAttribute(`tabindex`,`-1`)}open(){this.controls?.open()}close(){this.controls?.close()}toggleFullScreen(){this.controls?.toggleFullScreen()}},customElements.define(`cosmoz-slideout`,O(Lc,{baseElement:Rc,observedAttributes:[`opened`,`full-screen`,`no-escape`],styleSheets:[d,hc]}))})))()}export{La as A,mr as B,no as C,Ha as D,Va as E,sa as F,vn as H,la as I,kr as L,Pa as M,ua as N,za as O,da as P,Dr as R,uo as S,Ua as T,pr as V,wo as _,vs as a,bo as b,es as c,Jo as d,No as f,xo as g,To as h,_s as i,Ra as j,Fa as k,ts as l,Eo as m,mc as n,fs as o,Mo as p,uc as r,ps as s,zc as t,qo as u,Co as v,Ja as w,fo as x,So as y,Y as z};