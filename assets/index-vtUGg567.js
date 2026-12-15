const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-BJgryV_l.js","assets/class-map-2-DfxVH1.js","assets/define-D9WA1jkt.js","assets/async-directive-B855lZ6S.js","assets/unsafe-html-BEVOFO04.js","assets/define-IHAGB16g.js","assets/landing-B3NLoQx8.js","assets/code-block-Bk3NnwHF.js","assets/getting-started-Ch2NjLo6.js","assets/doc-utils-XkOyWBCy.js","assets/configuration-DeJHflpX.js","assets/api-Dl3UszFN.js","assets/theming-hrqYM8pb.js","assets/filters-Df1TuQYX.js","assets/types-DPNAgA2W.js","assets/basic-Cj38Q7tD.js","assets/single-select-D1zj5y5L.js","assets/multi-select-KauqA_5B.js","assets/disabled-assets-DWyMBTcS.js","assets/theming-BDcagV8P.js","assets/custom-theming-WGDAB7l9.js","assets/default-filters-BsVG0nYE.js","assets/forced-filters-BDrQphVv.js","assets/enabled-filters-DD7XaFyV.js","assets/enabled-metadata-fields-BNbVoe6y.js","assets/thumbnail-metadata-B1FvdDd4.js","assets/approval-users-C2lUoqfm.js","assets/human-readable-metadata-MgkM0OsW.js","assets/hidden-tabs-DouVkxOy.js","assets/root-folder-CuSozvrW.js","assets/folder-filter-options-BrFSZY_e.js","assets/events-DwygJiAV.js","assets/react-wrapper-BXYjOtmk.js","assets/inline-ggn8OEfn.js","assets/sticky-filters-CtFnvBHq.js","assets/grid-size-0tLZr5qE.js","assets/preferences-Cosrs106.js","assets/uploader-C6cpSOzR.js","assets/folder-selection-jdhFPjvH.js","assets/ai-search-7HKa_O8b.js","assets/transformations-CBEyk6Te.js","assets/variants-CFlKGiKr.js","assets/language-switcher-C80hhn52.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function s(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=s(r);fetch(r.href,o)}})();const ml="modulepreload",vl=function(t){return"/asset-picker/"+t},Fo={},B=function(e,s,i){let r=Promise.resolve();if(s&&s.length>0){let a=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const n=document.querySelector("meta[property=csp-nonce]"),l=(n==null?void 0:n.nonce)||(n==null?void 0:n.getAttribute("nonce"));r=a(s.map(c=>{if(c=vl(c),c in Fo)return;Fo[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":ml,h||(p.as="script"),p.crossOrigin="",p.href=c,l&&p.setAttribute("nonce",l),document.head.appendChild(p),h)return new Promise((g,v)=>{p.addEventListener("load",g),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(a){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=a,window.dispatchEvent(n),!n.defaultPrevented)throw a}return r.then(a=>{for(const n of a||[])n.status==="rejected"&&o(n.reason);return e().catch(o)})};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const fi=globalThis,Ir=fi.ShadowRoot&&(fi.ShadyCSS===void 0||fi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Dr=Symbol(),To=new WeakMap;let ja=class{constructor(e,s,i){if(this._$cssResult$=!0,i!==Dr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(Ir&&e===void 0){const i=s!==void 0&&s.length===1;i&&(e=To.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&To.set(s,e))}return e}toString(){return this.cssText}};const bl=t=>new ja(typeof t=="string"?t:t+"",void 0,Dr),E=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((i,r,o)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[o+1],t[0]);return new ja(s,t,Dr)},_l=(t,e)=>{if(Ir)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const i=document.createElement("style"),r=fi.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}},Oo=Ir?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const i of e.cssRules)s+=i.cssText;return bl(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:xl,defineProperty:yl,getOwnPropertyDescriptor:wl,getOwnPropertyNames:$l,getOwnPropertySymbols:kl,getPrototypeOf:Sl}=Object,Ft=globalThis,Lo=Ft.trustedTypes,Cl=Lo?Lo.emptyScript:"",Wi=Ft.reactiveElementPolyfillSupport,Ps=(t,e)=>t,yi={toAttribute(t,e){switch(e){case Boolean:t=t?Cl:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},Rr=(t,e)=>!xl(t,e),Po={attribute:!0,type:String,converter:yi,reflect:!1,useDefault:!1,hasChanged:Rr};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),Ft.litPropertyMetadata??(Ft.litPropertyMetadata=new WeakMap);let ls=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=Po){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,s);r!==void 0&&yl(this.prototype,e,r)}}static getPropertyDescriptor(e,s,i){const{get:r,set:o}=wl(this.prototype,e)??{get(){return this[s]},set(a){this[s]=a}};return{get:r,set(a){const n=r==null?void 0:r.call(this);o==null||o.call(this,a),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Po}static _$Ei(){if(this.hasOwnProperty(Ps("elementProperties")))return;const e=Sl(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Ps("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ps("properties"))){const s=this.properties,i=[...$l(s),...kl(s)];for(const r of i)this.createProperty(r,s[r])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[i,r]of s)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[s,i]of this.elementProperties){const r=this._$Eu(s,i);r!==void 0&&this._$Eh.set(r,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const r of i)s.unshift(Oo(r))}else e!==void 0&&s.push(Oo(e));return s}static _$Eu(e,s){const i=s.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(s=>s(this))}addController(e){var s;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((s=e.hostConnected)==null||s.call(e))}removeController(e){var s;(s=this._$EO)==null||s.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _l(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(s=>{var i;return(i=s.hostConnected)==null?void 0:i.call(s)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(s=>{var i;return(i=s.hostDisconnected)==null?void 0:i.call(s)})}attributeChangedCallback(e,s,i){this._$AK(e,i)}_$ET(e,s){var o;const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){const a=(((o=i.converter)==null?void 0:o.toAttribute)!==void 0?i.converter:yi).toAttribute(s,i.type);this._$Em=e,a==null?this.removeAttribute(r):this.setAttribute(r,a),this._$Em=null}}_$AK(e,s){var o,a;const i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){const n=i.getPropertyOptions(r),l=typeof n.converter=="function"?{fromAttribute:n.converter}:((o=n.converter)==null?void 0:o.fromAttribute)!==void 0?n.converter:yi;this._$Em=r;const c=l.fromAttribute(s,n.type);this[r]=c??((a=this._$Ej)==null?void 0:a.get(r))??c,this._$Em=null}}requestUpdate(e,s,i,r=!1,o){var a;if(e!==void 0){const n=this.constructor;if(r===!1&&(o=this[e]),i??(i=n.getPropertyOptions(e)),!((i.hasChanged??Rr)(o,s)||i.useDefault&&i.reflect&&o===((a=this._$Ej)==null?void 0:a.get(e))&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,s,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:i,reflect:r,wrapped:o},a){i&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,a??s??this[e]),o!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(s=void 0),this._$AL.set(e,s)),r===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var i;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[o,a]of this._$Ep)this[o]=a;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[o,a]of r){const{wrapped:n}=a,l=this[o];n!==!0||this._$AL.has(o)||l===void 0||this.C(o,void 0,a,l)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),(i=this._$EO)==null||i.forEach(r=>{var o;return(o=r.hostUpdate)==null?void 0:o.call(r)}),this.update(s)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(s)}willUpdate(e){}_$AE(e){var s;(s=this._$EO)==null||s.forEach(i=>{var r;return(r=i.hostUpdated)==null?void 0:r.call(i)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(s=>this._$ET(s,this[s]))),this._$EM()}updated(e){}firstUpdated(e){}};ls.elementStyles=[],ls.shadowRootOptions={mode:"open"},ls[Ps("elementProperties")]=new Map,ls[Ps("finalized")]=new Map,Wi==null||Wi({ReactiveElement:ls}),(Ft.reactiveElementVersions??(Ft.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ms=globalThis,Mo=t=>t,wi=Ms.trustedTypes,Io=wi?wi.createPolicy("lit-html",{createHTML:t=>t}):void 0,Ba="$lit$",Ct=`lit$${Math.random().toFixed(9).slice(2)}$`,Va="?"+Ct,Al=`<${Va}>`,Yt=document,Rs=()=>Yt.createComment(""),zs=t=>t===null||typeof t!="object"&&typeof t!="function",zr=Array.isArray,El=t=>zr(t)||typeof(t==null?void 0:t[Symbol.iterator])=="function",Xi=`[ 	
\f\r]`,Ss=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Do=/-->/g,Ro=/>/g,Nt=RegExp(`>|${Xi}(?:([^\\s"'>=/]+)(${Xi}*=${Xi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),zo=/'/g,No=/"/g,Ka=/^(?:script|style|textarea|title)$/i,qa=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),d=qa(1),Et=qa(2),gt=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Uo=new WeakMap,Bt=Yt.createTreeWalker(Yt,129);function Ha(t,e){if(!zr(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Io!==void 0?Io.createHTML(e):e}const Fl=(t,e)=>{const s=t.length-1,i=[];let r,o=e===2?"<svg>":e===3?"<math>":"",a=Ss;for(let n=0;n<s;n++){const l=t[n];let c,h,u=-1,p=0;for(;p<l.length&&(a.lastIndex=p,h=a.exec(l),h!==null);)p=a.lastIndex,a===Ss?h[1]==="!--"?a=Do:h[1]!==void 0?a=Ro:h[2]!==void 0?(Ka.test(h[2])&&(r=RegExp("</"+h[2],"g")),a=Nt):h[3]!==void 0&&(a=Nt):a===Nt?h[0]===">"?(a=r??Ss,u=-1):h[1]===void 0?u=-2:(u=a.lastIndex-h[2].length,c=h[1],a=h[3]===void 0?Nt:h[3]==='"'?No:zo):a===No||a===zo?a=Nt:a===Do||a===Ro?a=Ss:(a=Nt,r=void 0);const g=a===Nt&&t[n+1].startsWith("/>")?" ":"";o+=a===Ss?l+Al:u>=0?(i.push(c),l.slice(0,u)+Ba+l.slice(u)+Ct+g):l+Ct+(u===-2?n:g)}return[Ha(t,o+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class Ns{constructor({strings:e,_$litType$:s},i){let r;this.parts=[];let o=0,a=0;const n=e.length-1,l=this.parts,[c,h]=Fl(e,s);if(this.el=Ns.createElement(c,i),Bt.currentNode=this.el.content,s===2||s===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=Bt.nextNode())!==null&&l.length<n;){if(r.nodeType===1){if(r.hasAttributes())for(const u of r.getAttributeNames())if(u.endsWith(Ba)){const p=h[a++],g=r.getAttribute(u).split(Ct),v=/([.?@])?(.*)/.exec(p);l.push({type:1,index:o,name:v[2],strings:g,ctor:v[1]==="."?Ol:v[1]==="?"?Ll:v[1]==="@"?Pl:Ki}),r.removeAttribute(u)}else u.startsWith(Ct)&&(l.push({type:6,index:o}),r.removeAttribute(u));if(Ka.test(r.tagName)){const u=r.textContent.split(Ct),p=u.length-1;if(p>0){r.textContent=wi?wi.emptyScript:"";for(let g=0;g<p;g++)r.append(u[g],Rs()),Bt.nextNode(),l.push({type:2,index:++o});r.append(u[p],Rs())}}}else if(r.nodeType===8)if(r.data===Va)l.push({type:2,index:o});else{let u=-1;for(;(u=r.data.indexOf(Ct,u+1))!==-1;)l.push({type:7,index:o}),u+=Ct.length-1}o++}}static createElement(e,s){const i=Yt.createElement("template");return i.innerHTML=e,i}}function hs(t,e,s=t,i){var a,n;if(e===gt)return e;let r=i!==void 0?(a=s._$Co)==null?void 0:a[i]:s._$Cl;const o=zs(e)?void 0:e._$litDirective$;return(r==null?void 0:r.constructor)!==o&&((n=r==null?void 0:r._$AO)==null||n.call(r,!1),o===void 0?r=void 0:(r=new o(t),r._$AT(t,s,i)),i!==void 0?(s._$Co??(s._$Co=[]))[i]=r:s._$Cl=r),r!==void 0&&(e=hs(t,r._$AS(t,e.values),r,i)),e}class Tl{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:i}=this._$AD,r=((e==null?void 0:e.creationScope)??Yt).importNode(s,!0);Bt.currentNode=r;let o=Bt.nextNode(),a=0,n=0,l=i[0];for(;l!==void 0;){if(a===l.index){let c;l.type===2?c=new vs(o,o.nextSibling,this,e):l.type===1?c=new l.ctor(o,l.name,l.strings,this,e):l.type===6&&(c=new Ml(o,this,e)),this._$AV.push(c),l=i[++n]}a!==(l==null?void 0:l.index)&&(o=Bt.nextNode(),a++)}return Bt.currentNode=Yt,r}p(e){let s=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,s),s+=i.strings.length-2):i._$AI(e[s])),s++}}class vs{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,s,i,r){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=i,this.options=r,this._$Cv=(r==null?void 0:r.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=hs(this,e,s),zs(e)?e===m||e==null||e===""?(this._$AH!==m&&this._$AR(),this._$AH=m):e!==this._$AH&&e!==gt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):El(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==m&&zs(this._$AH)?this._$AA.nextSibling.data=e:this.T(Yt.createTextNode(e)),this._$AH=e}$(e){var o;const{values:s,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Ns.createElement(Ha(i.h,i.h[0]),this.options)),i);if(((o=this._$AH)==null?void 0:o._$AD)===r)this._$AH.p(s);else{const a=new Tl(r,this),n=a.u(this.options);a.p(s),this.T(n),this._$AH=a}}_$AC(e){let s=Uo.get(e.strings);return s===void 0&&Uo.set(e.strings,s=new Ns(e)),s}k(e){zr(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let i,r=0;for(const o of e)r===s.length?s.push(i=new vs(this.O(Rs()),this.O(Rs()),this,this.options)):i=s[r],i._$AI(o),r++;r<s.length&&(this._$AR(i&&i._$AB.nextSibling,r),s.length=r)}_$AR(e=this._$AA.nextSibling,s){var i;for((i=this._$AP)==null?void 0:i.call(this,!1,!0,s);e!==this._$AB;){const r=Mo(e).nextSibling;Mo(e).remove(),e=r}}setConnected(e){var s;this._$AM===void 0&&(this._$Cv=e,(s=this._$AP)==null||s.call(this,e))}}class Ki{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,i,r,o){this.type=1,this._$AH=m,this._$AN=void 0,this.element=e,this.name=s,this._$AM=r,this.options=o,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=m}_$AI(e,s=this,i,r){const o=this.strings;let a=!1;if(o===void 0)e=hs(this,e,s,0),a=!zs(e)||e!==this._$AH&&e!==gt,a&&(this._$AH=e);else{const n=e;let l,c;for(e=o[0],l=0;l<o.length-1;l++)c=hs(this,n[i+l],s,l),c===gt&&(c=this._$AH[l]),a||(a=!zs(c)||c!==this._$AH[l]),c===m?e=m:e!==m&&(e+=(c??"")+o[l+1]),this._$AH[l]=c}a&&!r&&this.j(e)}j(e){e===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Ol extends Ki{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===m?void 0:e}}class Ll extends Ki{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==m)}}class Pl extends Ki{constructor(e,s,i,r,o){super(e,s,i,r,o),this.type=5}_$AI(e,s=this){if((e=hs(this,e,s,0)??m)===gt)return;const i=this._$AH,r=e===m&&i!==m||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==m&&(i===m||r);r&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var s;typeof this._$AH=="function"?this._$AH.call(((s=this.options)==null?void 0:s.host)??this.element,e):this._$AH.handleEvent(e)}}class Ml{constructor(e,s,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){hs(this,e)}}const Wg={I:vs},Ji=Ms.litHtmlPolyfillSupport;Ji==null||Ji(Ns,vs),(Ms.litHtmlVersions??(Ms.litHtmlVersions=[])).push("3.3.3");const Il=(t,e,s)=>{const i=(s==null?void 0:s.renderBefore)??e;let r=i._$litPart$;if(r===void 0){const o=(s==null?void 0:s.renderBefore)??null;i._$litPart$=r=new vs(e.insertBefore(Rs(),o),o,void 0,s??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const qt=globalThis;let T=class extends ls{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var s;const e=super.createRenderRoot();return(s=this.renderOptions).renderBefore??(s.renderBefore=e.firstChild),e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Il(s,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return gt}};var Ua;T._$litElement$=!0,T.finalized=!0,(Ua=qt.litElementHydrateSupport)==null||Ua.call(qt,{LitElement:T});const Zi=qt.litElementPolyfillSupport;Zi==null||Zi({LitElement:T});(qt.litElementVersions??(qt.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Dl={attribute:!0,type:String,converter:yi,reflect:!1,hasChanged:Rr},Rl=(t=Dl,e,s)=>{const{kind:i,metadata:r}=s;let o=globalThis.litPropertyMetadata.get(r);if(o===void 0&&globalThis.litPropertyMetadata.set(r,o=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),i==="accessor"){const{name:a}=s;return{set(n){const l=e.get.call(this);e.set.call(this,n),this.requestUpdate(a,l,t,!0,n)},init(n){return n!==void 0&&this.C(a,void 0,t,n),n}}}if(i==="setter"){const{name:a}=s;return function(n){const l=this[a];e.call(this,n),this.requestUpdate(a,l,t,!0,n)}}throw Error("Unsupported decorator location: "+i)};function f(t){return(e,s)=>typeof s=="object"?Rl(t,e,s):((i,r,o)=>{const a=r.hasOwnProperty(o);return r.constructor.createProperty(o,i),a?Object.getOwnPropertyDescriptor(r,o):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function y(t){return f({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const zl=(t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,s),s);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function et(t,e){return(s,i,r)=>{const o=a=>{var n;return((n=a.renderRoot)==null?void 0:n.querySelector(t))??null};return zl(s,i,{get(){return o(this)}})}}class Nl{constructor(e){this.listeners=new Set,this._notifying=!1,this._pendingState=null,this.state=e}getState(){return this.state}setState(e){if(this._notifying){this._pendingState={...this._pendingState||{},...e};return}const s=this.state;this.state={...s,...e},this._notifying=!0;try{this.listeners.forEach(i=>i(this.state,s))}finally{this._notifying=!1}if(this._pendingState){const i=this._pendingState;this._pendingState=null,this.setState(i)}}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}destroy(){this.listeners.clear()}}function Ul(){return new Nl({t:(t,e,s)=>{const i=(r,o)=>r.replace(/\{\{(\w+)\}\}/g,(a,n)=>String(o[n]??""));if(typeof e=="string")return i(e,s??{});if(typeof e=="object"&&e!==null){const r=e,o=r.count;if(o!==void 0){const a=String((o===1?r.defaultValue_one:r.defaultValue_other)??r.defaultValue??t);return i(a,r)}return i(String(r.defaultValue??t),r)}return t},config:null,projectToken:"",sassKey:"",permissions:null,brandColor:"",cdnPermalinkEnabled:!1,isOpen:!1,activeTab:"assets",viewMode:"grid",searchQuery:"",isAISearchActive:!1,sortBy:"modified_at",sortDirection:"desc",previewAsset:null,isPreviewOpen:!1,assets:[],folders:[],folderPreviews:{},labels:[],tags:[],currentFolder:null,currentFolderPath:"/",breadcrumb:[],activeLabelUuid:null,collections:[],activeCollectionUuid:null,activeCollectionFolders:[],activeCollectionFolder:null,isLoadingCollectionFolders:!1,offset:0,limit:100,totalCount:0,totalIsLowerBound:!1,totalFolderCount:0,isLoading:!1,isSelectingAll:!1,hasMore:!1,filters:{metadata:{pinned:[],visible:[],applied:{}},pinned:[],applied:{}},fileTypes:[],metadataFields:[],regionalVariantGroups:[],regionalFilters:{},selectedAssets:new Map,selectedFolders:new Map,disabledAssetIds:new Set,disabledFolderIds:new Set,isResolvingFolders:!1,permissionChecking:0,permissionProgress:{done:0,total:0},permissionBlocked:!1})}const er=(t,e)=>t.replace(/\{\{(\w+)\}\}/g,(s,i)=>String(e[i]??"")),$i=(t,e,s)=>{if(typeof e=="string")return er(e,s??{});if(typeof e=="object"&&e!==null){const i=e,r=i.count;if(r!==void 0){const o=String((r===1?i.defaultValue_one:i.defaultValue_other)??i.defaultValue??t);return er(o,i)}return er(String(i.defaultValue??t),i)}return t},M=t=>typeof t=="string",Cs=()=>{let t,e;const s=new Promise((i,r)=>{t=i,e=r});return s.resolve=t,s.reject=e,s},jo=t=>t==null?"":""+t,jl=(t,e,s)=>{t.forEach(i=>{e[i]&&(s[i]=e[i])})},Bl=/###/g,Bo=t=>t&&t.indexOf("###")>-1?t.replace(Bl,"."):t,Vo=t=>!t||M(t),Is=(t,e,s)=>{const i=M(e)?e.split("."):e;let r=0;for(;r<i.length-1;){if(Vo(t))return{};const o=Bo(i[r]);!t[o]&&s&&(t[o]=new s),Object.prototype.hasOwnProperty.call(t,o)?t=t[o]:t={},++r}return Vo(t)?{}:{obj:t,k:Bo(i[r])}},Ko=(t,e,s)=>{const{obj:i,k:r}=Is(t,e,Object);if(i!==void 0||e.length===1){i[r]=s;return}let o=e[e.length-1],a=e.slice(0,e.length-1),n=Is(t,a,Object);for(;n.obj===void 0&&a.length;)o=`${a[a.length-1]}.${o}`,a=a.slice(0,a.length-1),n=Is(t,a,Object),n&&n.obj&&typeof n.obj[`${n.k}.${o}`]<"u"&&(n.obj=void 0);n.obj[`${n.k}.${o}`]=s},Vl=(t,e,s,i)=>{const{obj:r,k:o}=Is(t,e,Object);r[o]=r[o]||[],r[o].push(s)},ki=(t,e)=>{const{obj:s,k:i}=Is(t,e);if(s)return s[i]},Kl=(t,e,s)=>{const i=ki(t,s);return i!==void 0?i:ki(e,s)},Ga=(t,e,s)=>{for(const i in e)i!=="__proto__"&&i!=="constructor"&&(i in t?M(t[i])||t[i]instanceof String||M(e[i])||e[i]instanceof String?s&&(t[i]=e[i]):Ga(t[i],e[i],s):t[i]=e[i]);return t},rs=t=>t.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&");var ql={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","/":"&#x2F;"};const Hl=t=>M(t)?t.replace(/[&<>"'\/]/g,e=>ql[e]):t;class Gl{constructor(e){this.capacity=e,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(e){const s=this.regExpMap.get(e);if(s!==void 0)return s;const i=new RegExp(e);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(e,i),this.regExpQueue.push(e),i}}const Yl=[" ",",","?","!",";"],Ql=new Gl(20),Wl=(t,e,s)=>{e=e||"",s=s||"";const i=Yl.filter(a=>e.indexOf(a)<0&&s.indexOf(a)<0);if(i.length===0)return!0;const r=Ql.getRegExp(`(${i.map(a=>a==="?"?"\\?":a).join("|")})`);let o=!r.test(t);if(!o){const a=t.indexOf(s);a>0&&!r.test(t.substring(0,a))&&(o=!0)}return o},_r=function(t,e){let s=arguments.length>2&&arguments[2]!==void 0?arguments[2]:".";if(!t)return;if(t[e])return t[e];const i=e.split(s);let r=t;for(let o=0;o<i.length;){if(!r||typeof r!="object")return;let a,n="";for(let l=o;l<i.length;++l)if(l!==o&&(n+=s),n+=i[l],a=r[n],a!==void 0){if(["string","number","boolean"].indexOf(typeof a)>-1&&l<i.length-1)continue;o+=l-o+1;break}r=a}return r},Si=t=>t&&t.replace("_","-"),Xl={type:"logger",log(t){this.output("log",t)},warn(t){this.output("warn",t)},error(t){this.output("error",t)},output(t,e){console&&console[t]&&console[t].apply(console,e)}};class Ci{constructor(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.init(e,s)}init(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.prefix=s.prefix||"i18next:",this.logger=e||Xl,this.options=s,this.debug=s.debug}log(){for(var e=arguments.length,s=new Array(e),i=0;i<e;i++)s[i]=arguments[i];return this.forward(s,"log","",!0)}warn(){for(var e=arguments.length,s=new Array(e),i=0;i<e;i++)s[i]=arguments[i];return this.forward(s,"warn","",!0)}error(){for(var e=arguments.length,s=new Array(e),i=0;i<e;i++)s[i]=arguments[i];return this.forward(s,"error","")}deprecate(){for(var e=arguments.length,s=new Array(e),i=0;i<e;i++)s[i]=arguments[i];return this.forward(s,"warn","WARNING DEPRECATED: ",!0)}forward(e,s,i,r){return r&&!this.debug?null:(M(e[0])&&(e[0]=`${i}${this.prefix} ${e[0]}`),this.logger[s](e))}create(e){return new Ci(this.logger,{prefix:`${this.prefix}:${e}:`,...this.options})}clone(e){return e=e||this.options,e.prefix=e.prefix||this.prefix,new Ci(this.logger,e)}}var rt=new Ci;class qi{constructor(){this.observers={}}on(e,s){return e.split(" ").forEach(i=>{this.observers[i]||(this.observers[i]=new Map);const r=this.observers[i].get(s)||0;this.observers[i].set(s,r+1)}),this}off(e,s){if(this.observers[e]){if(!s){delete this.observers[e];return}this.observers[e].delete(s)}}emit(e){for(var s=arguments.length,i=new Array(s>1?s-1:0),r=1;r<s;r++)i[r-1]=arguments[r];this.observers[e]&&Array.from(this.observers[e].entries()).forEach(a=>{let[n,l]=a;for(let c=0;c<l;c++)n(...i)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(a=>{let[n,l]=a;for(let c=0;c<l;c++)n.apply(n,[e,...i])})}}class qo extends qi{constructor(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{ns:["translation"],defaultNS:"translation"};super(),this.data=e||{},this.options=s,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(e){this.options.ns.indexOf(e)<0&&this.options.ns.push(e)}removeNamespaces(e){const s=this.options.ns.indexOf(e);s>-1&&this.options.ns.splice(s,1)}getResource(e,s,i){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};const o=r.keySeparator!==void 0?r.keySeparator:this.options.keySeparator,a=r.ignoreJSONStructure!==void 0?r.ignoreJSONStructure:this.options.ignoreJSONStructure;let n;e.indexOf(".")>-1?n=e.split("."):(n=[e,s],i&&(Array.isArray(i)?n.push(...i):M(i)&&o?n.push(...i.split(o)):n.push(i)));const l=ki(this.data,n);return!l&&!s&&!i&&e.indexOf(".")>-1&&(e=n[0],s=n[1],i=n.slice(2).join(".")),l||!a||!M(i)?l:_r(this.data&&this.data[e]&&this.data[e][s],i,o)}addResource(e,s,i,r){let o=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{silent:!1};const a=o.keySeparator!==void 0?o.keySeparator:this.options.keySeparator;let n=[e,s];i&&(n=n.concat(a?i.split(a):i)),e.indexOf(".")>-1&&(n=e.split("."),r=s,s=n[1]),this.addNamespaces(s),Ko(this.data,n,r),o.silent||this.emit("added",e,s,i,r)}addResources(e,s,i){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{silent:!1};for(const o in i)(M(i[o])||Array.isArray(i[o]))&&this.addResource(e,s,o,i[o],{silent:!0});r.silent||this.emit("added",e,s,i)}addResourceBundle(e,s,i,r,o){let a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{silent:!1,skipCopy:!1},n=[e,s];e.indexOf(".")>-1&&(n=e.split("."),r=i,i=s,s=n[1]),this.addNamespaces(s);let l=ki(this.data,n)||{};a.skipCopy||(i=JSON.parse(JSON.stringify(i))),r?Ga(l,i,o):l={...l,...i},Ko(this.data,n,l),a.silent||this.emit("added",e,s,i)}removeResourceBundle(e,s){this.hasResourceBundle(e,s)&&delete this.data[e][s],this.removeNamespaces(s),this.emit("removed",e,s)}hasResourceBundle(e,s){return this.getResource(e,s)!==void 0}getResourceBundle(e,s){return s||(s=this.options.defaultNS),this.options.compatibilityAPI==="v1"?{...this.getResource(e,s)}:this.getResource(e,s)}getDataByLanguage(e){return this.data[e]}hasLanguageSomeTranslations(e){const s=this.getDataByLanguage(e);return!!(s&&Object.keys(s)||[]).find(r=>s[r]&&Object.keys(s[r]).length>0)}toJSON(){return this.data}}var Ya={processors:{},addPostProcessor(t){this.processors[t.name]=t},handle(t,e,s,i,r){return t.forEach(o=>{this.processors[o]&&(e=this.processors[o].process(e,s,i,r))}),e}};const Ho={};class Ai extends qi{constructor(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};super(),jl(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils"],e,this),this.options=s,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=rt.create("translator")}changeLanguage(e){e&&(this.language=e)}exists(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{interpolation:{}};if(e==null)return!1;const i=this.resolve(e,s);return i&&i.res!==void 0}extractFromKey(e,s){let i=s.nsSeparator!==void 0?s.nsSeparator:this.options.nsSeparator;i===void 0&&(i=":");const r=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator;let o=s.ns||this.options.defaultNS||[];const a=i&&e.indexOf(i)>-1,n=!this.options.userDefinedKeySeparator&&!s.keySeparator&&!this.options.userDefinedNsSeparator&&!s.nsSeparator&&!Wl(e,i,r);if(a&&!n){const l=e.match(this.interpolator.nestingRegexp);if(l&&l.length>0)return{key:e,namespaces:M(o)?[o]:o};const c=e.split(i);(i!==r||i===r&&this.options.ns.indexOf(c[0])>-1)&&(o=c.shift()),e=c.join(r)}return{key:e,namespaces:M(o)?[o]:o}}translate(e,s,i){if(typeof s!="object"&&this.options.overloadTranslationOptionHandler&&(s=this.options.overloadTranslationOptionHandler(arguments)),typeof s=="object"&&(s={...s}),s||(s={}),e==null)return"";Array.isArray(e)||(e=[String(e)]);const r=s.returnDetails!==void 0?s.returnDetails:this.options.returnDetails,o=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator,{key:a,namespaces:n}=this.extractFromKey(e[e.length-1],s),l=n[n.length-1],c=s.lng||this.language,h=s.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(c&&c.toLowerCase()==="cimode"){if(h){const A=s.nsSeparator||this.options.nsSeparator;return r?{res:`${l}${A}${a}`,usedKey:a,exactUsedKey:a,usedLng:c,usedNS:l,usedParams:this.getUsedParamsDetails(s)}:`${l}${A}${a}`}return r?{res:a,usedKey:a,exactUsedKey:a,usedLng:c,usedNS:l,usedParams:this.getUsedParamsDetails(s)}:a}const u=this.resolve(e,s);let p=u&&u.res;const g=u&&u.usedKey||a,v=u&&u.exactUsedKey||a,b=Object.prototype.toString.apply(p),x=["[object Number]","[object Function]","[object RegExp]"],k=s.joinArrays!==void 0?s.joinArrays:this.options.joinArrays,_=!this.i18nFormat||this.i18nFormat.handleAsObject,D=!M(p)&&typeof p!="boolean"&&typeof p!="number";if(_&&p&&D&&x.indexOf(b)<0&&!(M(k)&&Array.isArray(p))){if(!s.returnObjects&&!this.options.returnObjects){this.options.returnedObjectHandler||this.logger.warn("accessing an object - but returnObjects options is not enabled!");const A=this.options.returnedObjectHandler?this.options.returnedObjectHandler(g,p,{...s,ns:n}):`key '${a} (${this.language})' returned an object instead of string.`;return r?(u.res=A,u.usedParams=this.getUsedParamsDetails(s),u):A}if(o){const A=Array.isArray(p),F=A?[]:{},L=A?v:g;for(const z in p)if(Object.prototype.hasOwnProperty.call(p,z)){const te=`${L}${o}${z}`;F[z]=this.translate(te,{...s,joinArrays:!1,ns:n}),F[z]===te&&(F[z]=p[z])}p=F}}else if(_&&M(k)&&Array.isArray(p))p=p.join(k),p&&(p=this.extendTranslation(p,e,s,i));else{let A=!1,F=!1;const L=s.count!==void 0&&!M(s.count),z=Ai.hasDefaultValue(s),te=L?this.pluralResolver.getSuffix(c,s.count,s):"",W=s.ordinal&&L?this.pluralResolver.getSuffix(c,s.count,{ordinal:!1}):"",H=L&&!s.ordinal&&s.count===0&&this.pluralResolver.shouldUseIntlApi(),X=H&&s[`defaultValue${this.options.pluralSeparator}zero`]||s[`defaultValue${te}`]||s[`defaultValue${W}`]||s.defaultValue;!this.isValidLookup(p)&&z&&(A=!0,p=X),this.isValidLookup(p)||(F=!0,p=a);const G=(s.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&F?void 0:p,U=z&&X!==p&&this.options.updateMissing;if(F||A||U){if(this.logger.log(U?"updateKey":"missingKey",c,l,a,U?X:p),o){const V=this.resolve(a,{...s,keySeparator:!1});V&&V.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let q=[];const ee=this.languageUtils.getFallbackCodes(this.options.fallbackLng,s.lng||this.language);if(this.options.saveMissingTo==="fallback"&&ee&&ee[0])for(let V=0;V<ee.length;V++)q.push(ee[V]);else this.options.saveMissingTo==="all"?q=this.languageUtils.toResolveHierarchy(s.lng||this.language):q.push(s.lng||this.language);const J=(V,se,ve)=>{const ke=z&&ve!==p?ve:G;this.options.missingKeyHandler?this.options.missingKeyHandler(V,l,se,ke,U,s):this.backendConnector&&this.backendConnector.saveMissing&&this.backendConnector.saveMissing(V,l,se,ke,U,s),this.emit("missingKey",V,l,se,p)};this.options.saveMissing&&(this.options.saveMissingPlurals&&L?q.forEach(V=>{const se=this.pluralResolver.getSuffixes(V,s);H&&s[`defaultValue${this.options.pluralSeparator}zero`]&&se.indexOf(`${this.options.pluralSeparator}zero`)<0&&se.push(`${this.options.pluralSeparator}zero`),se.forEach(ve=>{J([V],a+ve,s[`defaultValue${ve}`]||X)})}):J(q,a,X))}p=this.extendTranslation(p,e,s,u,i),F&&p===a&&this.options.appendNamespaceToMissingKey&&(p=`${l}:${a}`),(F||A)&&this.options.parseMissingKeyHandler&&(this.options.compatibilityAPI!=="v1"?p=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${l}:${a}`:a,A?p:void 0):p=this.options.parseMissingKeyHandler(p))}return r?(u.res=p,u.usedParams=this.getUsedParamsDetails(s),u):p}extendTranslation(e,s,i,r,o){var a=this;if(this.i18nFormat&&this.i18nFormat.parse)e=this.i18nFormat.parse(e,{...this.options.interpolation.defaultVariables,...i},i.lng||this.language||r.usedLng,r.usedNS,r.usedKey,{resolved:r});else if(!i.skipInterpolation){i.interpolation&&this.interpolator.init({...i,interpolation:{...this.options.interpolation,...i.interpolation}});const c=M(e)&&(i&&i.interpolation&&i.interpolation.skipOnVariables!==void 0?i.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let h;if(c){const p=e.match(this.interpolator.nestingRegexp);h=p&&p.length}let u=i.replace&&!M(i.replace)?i.replace:i;if(this.options.interpolation.defaultVariables&&(u={...this.options.interpolation.defaultVariables,...u}),e=this.interpolator.interpolate(e,u,i.lng||this.language||r.usedLng,i),c){const p=e.match(this.interpolator.nestingRegexp),g=p&&p.length;h<g&&(i.nest=!1)}!i.lng&&this.options.compatibilityAPI!=="v1"&&r&&r.res&&(i.lng=this.language||r.usedLng),i.nest!==!1&&(e=this.interpolator.nest(e,function(){for(var p=arguments.length,g=new Array(p),v=0;v<p;v++)g[v]=arguments[v];return o&&o[0]===g[0]&&!i.context?(a.logger.warn(`It seems you are nesting recursively key: ${g[0]} in key: ${s[0]}`),null):a.translate(...g,s)},i)),i.interpolation&&this.interpolator.reset()}const n=i.postProcess||this.options.postProcess,l=M(n)?[n]:n;return e!=null&&l&&l.length&&i.applyPostProcessor!==!1&&(e=Ya.handle(l,e,s,this.options&&this.options.postProcessPassResolved?{i18nResolved:{...r,usedParams:this.getUsedParamsDetails(i)},...i}:i,this)),e}resolve(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i,r,o,a,n;return M(e)&&(e=[e]),e.forEach(l=>{if(this.isValidLookup(i))return;const c=this.extractFromKey(l,s),h=c.key;r=h;let u=c.namespaces;this.options.fallbackNS&&(u=u.concat(this.options.fallbackNS));const p=s.count!==void 0&&!M(s.count),g=p&&!s.ordinal&&s.count===0&&this.pluralResolver.shouldUseIntlApi(),v=s.context!==void 0&&(M(s.context)||typeof s.context=="number")&&s.context!=="",b=s.lngs?s.lngs:this.languageUtils.toResolveHierarchy(s.lng||this.language,s.fallbackLng);u.forEach(x=>{this.isValidLookup(i)||(n=x,!Ho[`${b[0]}-${x}`]&&this.utils&&this.utils.hasLoadedNamespace&&!this.utils.hasLoadedNamespace(n)&&(Ho[`${b[0]}-${x}`]=!0,this.logger.warn(`key "${r}" for languages "${b.join(", ")}" won't get resolved as namespace "${n}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),b.forEach(k=>{if(this.isValidLookup(i))return;a=k;const _=[h];if(this.i18nFormat&&this.i18nFormat.addLookupKeys)this.i18nFormat.addLookupKeys(_,h,k,x,s);else{let A;p&&(A=this.pluralResolver.getSuffix(k,s.count,s));const F=`${this.options.pluralSeparator}zero`,L=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(p&&(_.push(h+A),s.ordinal&&A.indexOf(L)===0&&_.push(h+A.replace(L,this.options.pluralSeparator)),g&&_.push(h+F)),v){const z=`${h}${this.options.contextSeparator}${s.context}`;_.push(z),p&&(_.push(z+A),s.ordinal&&A.indexOf(L)===0&&_.push(z+A.replace(L,this.options.pluralSeparator)),g&&_.push(z+F))}}let D;for(;D=_.pop();)this.isValidLookup(i)||(o=D,i=this.getResource(k,x,D,s))}))})}),{res:i,usedKey:r,exactUsedKey:o,usedLng:a,usedNS:n}}isValidLookup(e){return e!==void 0&&!(!this.options.returnNull&&e===null)&&!(!this.options.returnEmptyString&&e==="")}getResource(e,s,i){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};return this.i18nFormat&&this.i18nFormat.getResource?this.i18nFormat.getResource(e,s,i,r):this.resourceStore.getResource(e,s,i,r)}getUsedParamsDetails(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const s=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],i=e.replace&&!M(e.replace);let r=i?e.replace:e;if(i&&typeof e.count<"u"&&(r.count=e.count),this.options.interpolation.defaultVariables&&(r={...this.options.interpolation.defaultVariables,...r}),!i){r={...r};for(const o of s)delete r[o]}return r}static hasDefaultValue(e){const s="defaultValue";for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&s===i.substring(0,s.length)&&e[i]!==void 0)return!0;return!1}}const tr=t=>t.charAt(0).toUpperCase()+t.slice(1);class Go{constructor(e){this.options=e,this.supportedLngs=this.options.supportedLngs||!1,this.logger=rt.create("languageUtils")}getScriptPartFromCode(e){if(e=Si(e),!e||e.indexOf("-")<0)return null;const s=e.split("-");return s.length===2||(s.pop(),s[s.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(s.join("-"))}getLanguagePartFromCode(e){if(e=Si(e),!e||e.indexOf("-")<0)return e;const s=e.split("-");return this.formatLanguageCode(s[0])}formatLanguageCode(e){if(M(e)&&e.indexOf("-")>-1){if(typeof Intl<"u"&&typeof Intl.getCanonicalLocales<"u")try{let r=Intl.getCanonicalLocales(e)[0];if(r&&this.options.lowerCaseLng&&(r=r.toLowerCase()),r)return r}catch{}const s=["hans","hant","latn","cyrl","cans","mong","arab"];let i=e.split("-");return this.options.lowerCaseLng?i=i.map(r=>r.toLowerCase()):i.length===2?(i[0]=i[0].toLowerCase(),i[1]=i[1].toUpperCase(),s.indexOf(i[1].toLowerCase())>-1&&(i[1]=tr(i[1].toLowerCase()))):i.length===3&&(i[0]=i[0].toLowerCase(),i[1].length===2&&(i[1]=i[1].toUpperCase()),i[0]!=="sgn"&&i[2].length===2&&(i[2]=i[2].toUpperCase()),s.indexOf(i[1].toLowerCase())>-1&&(i[1]=tr(i[1].toLowerCase())),s.indexOf(i[2].toLowerCase())>-1&&(i[2]=tr(i[2].toLowerCase()))),i.join("-")}return this.options.cleanCode||this.options.lowerCaseLng?e.toLowerCase():e}isSupportedCode(e){return(this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(e=this.getLanguagePartFromCode(e)),!this.supportedLngs||!this.supportedLngs.length||this.supportedLngs.indexOf(e)>-1}getBestMatchFromCodes(e){if(!e)return null;let s;return e.forEach(i=>{if(s)return;const r=this.formatLanguageCode(i);(!this.options.supportedLngs||this.isSupportedCode(r))&&(s=r)}),!s&&this.options.supportedLngs&&e.forEach(i=>{if(s)return;const r=this.getLanguagePartFromCode(i);if(this.isSupportedCode(r))return s=r;s=this.options.supportedLngs.find(o=>{if(o===r)return o;if(!(o.indexOf("-")<0&&r.indexOf("-")<0)&&(o.indexOf("-")>0&&r.indexOf("-")<0&&o.substring(0,o.indexOf("-"))===r||o.indexOf(r)===0&&r.length>1))return o})}),s||(s=this.getFallbackCodes(this.options.fallbackLng)[0]),s}getFallbackCodes(e,s){if(!e)return[];if(typeof e=="function"&&(e=e(s)),M(e)&&(e=[e]),Array.isArray(e))return e;if(!s)return e.default||[];let i=e[s];return i||(i=e[this.getScriptPartFromCode(s)]),i||(i=e[this.formatLanguageCode(s)]),i||(i=e[this.getLanguagePartFromCode(s)]),i||(i=e.default),i||[]}toResolveHierarchy(e,s){const i=this.getFallbackCodes(s||this.options.fallbackLng||[],e),r=[],o=a=>{a&&(this.isSupportedCode(a)?r.push(a):this.logger.warn(`rejecting language code not found in supportedLngs: ${a}`))};return M(e)&&(e.indexOf("-")>-1||e.indexOf("_")>-1)?(this.options.load!=="languageOnly"&&o(this.formatLanguageCode(e)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&o(this.getScriptPartFromCode(e)),this.options.load!=="currentOnly"&&o(this.getLanguagePartFromCode(e))):M(e)&&o(this.formatLanguageCode(e)),i.forEach(a=>{r.indexOf(a)<0&&o(this.formatLanguageCode(a))}),r}}let Jl=[{lngs:["ach","ak","am","arn","br","fil","gun","ln","mfe","mg","mi","oc","pt","pt-BR","tg","tl","ti","tr","uz","wa"],nr:[1,2],fc:1},{lngs:["af","an","ast","az","bg","bn","ca","da","de","dev","el","en","eo","es","et","eu","fi","fo","fur","fy","gl","gu","ha","hi","hu","hy","ia","it","kk","kn","ku","lb","mai","ml","mn","mr","nah","nap","nb","ne","nl","nn","no","nso","pa","pap","pms","ps","pt-PT","rm","sco","se","si","so","son","sq","sv","sw","ta","te","tk","ur","yo"],nr:[1,2],fc:2},{lngs:["ay","bo","cgg","fa","ht","id","ja","jbo","ka","km","ko","ky","lo","ms","sah","su","th","tt","ug","vi","wo","zh"],nr:[1],fc:3},{lngs:["be","bs","cnr","dz","hr","ru","sr","uk"],nr:[1,2,5],fc:4},{lngs:["ar"],nr:[0,1,2,3,11,100],fc:5},{lngs:["cs","sk"],nr:[1,2,5],fc:6},{lngs:["csb","pl"],nr:[1,2,5],fc:7},{lngs:["cy"],nr:[1,2,3,8],fc:8},{lngs:["fr"],nr:[1,2],fc:9},{lngs:["ga"],nr:[1,2,3,7,11],fc:10},{lngs:["gd"],nr:[1,2,3,20],fc:11},{lngs:["is"],nr:[1,2],fc:12},{lngs:["jv"],nr:[0,1],fc:13},{lngs:["kw"],nr:[1,2,3,4],fc:14},{lngs:["lt"],nr:[1,2,10],fc:15},{lngs:["lv"],nr:[1,2,0],fc:16},{lngs:["mk"],nr:[1,2],fc:17},{lngs:["mnk"],nr:[0,1,2],fc:18},{lngs:["mt"],nr:[1,2,11,20],fc:19},{lngs:["or"],nr:[2,1],fc:2},{lngs:["ro"],nr:[1,2,20],fc:20},{lngs:["sl"],nr:[5,1,2,3],fc:21},{lngs:["he","iw"],nr:[1,2,20,21],fc:22}],Zl={1:t=>+(t>1),2:t=>+(t!=1),3:t=>0,4:t=>t%10==1&&t%100!=11?0:t%10>=2&&t%10<=4&&(t%100<10||t%100>=20)?1:2,5:t=>t==0?0:t==1?1:t==2?2:t%100>=3&&t%100<=10?3:t%100>=11?4:5,6:t=>t==1?0:t>=2&&t<=4?1:2,7:t=>t==1?0:t%10>=2&&t%10<=4&&(t%100<10||t%100>=20)?1:2,8:t=>t==1?0:t==2?1:t!=8&&t!=11?2:3,9:t=>+(t>=2),10:t=>t==1?0:t==2?1:t<7?2:t<11?3:4,11:t=>t==1||t==11?0:t==2||t==12?1:t>2&&t<20?2:3,12:t=>+(t%10!=1||t%100==11),13:t=>+(t!==0),14:t=>t==1?0:t==2?1:t==3?2:3,15:t=>t%10==1&&t%100!=11?0:t%10>=2&&(t%100<10||t%100>=20)?1:2,16:t=>t%10==1&&t%100!=11?0:t!==0?1:2,17:t=>t==1||t%10==1&&t%100!=11?0:1,18:t=>t==0?0:t==1?1:2,19:t=>t==1?0:t==0||t%100>1&&t%100<11?1:t%100>10&&t%100<20?2:3,20:t=>t==1?0:t==0||t%100>0&&t%100<20?1:2,21:t=>t%100==1?1:t%100==2?2:t%100==3||t%100==4?3:0,22:t=>t==1?0:t==2?1:(t<0||t>10)&&t%10==0?2:3};const ec=["v1","v2","v3"],tc=["v4"],Yo={zero:0,one:1,two:2,few:3,many:4,other:5},sc=()=>{const t={};return Jl.forEach(e=>{e.lngs.forEach(s=>{t[s]={numbers:e.nr,plurals:Zl[e.fc]}})}),t};class ic{constructor(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.languageUtils=e,this.options=s,this.logger=rt.create("pluralResolver"),(!this.options.compatibilityJSON||tc.includes(this.options.compatibilityJSON))&&(typeof Intl>"u"||!Intl.PluralRules)&&(this.options.compatibilityJSON="v3",this.logger.error("Your environment seems not to be Intl API compatible, use an Intl.PluralRules polyfill. Will fallback to the compatibilityJSON v3 format handling.")),this.rules=sc(),this.pluralRulesCache={}}addRule(e,s){this.rules[e]=s}clearCache(){this.pluralRulesCache={}}getRule(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(this.shouldUseIntlApi()){const i=Si(e==="dev"?"en":e),r=s.ordinal?"ordinal":"cardinal",o=JSON.stringify({cleanedCode:i,type:r});if(o in this.pluralRulesCache)return this.pluralRulesCache[o];let a;try{a=new Intl.PluralRules(i,{type:r})}catch{if(!e.match(/-|_/))return;const l=this.languageUtils.getLanguagePartFromCode(e);a=this.getRule(l,s)}return this.pluralRulesCache[o]=a,a}return this.rules[e]||this.rules[this.languageUtils.getLanguagePartFromCode(e)]}needsPlural(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const i=this.getRule(e,s);return this.shouldUseIntlApi()?i&&i.resolvedOptions().pluralCategories.length>1:i&&i.numbers.length>1}getPluralFormsOfKey(e,s){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return this.getSuffixes(e,i).map(r=>`${s}${r}`)}getSuffixes(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const i=this.getRule(e,s);return i?this.shouldUseIntlApi()?i.resolvedOptions().pluralCategories.sort((r,o)=>Yo[r]-Yo[o]).map(r=>`${this.options.prepend}${s.ordinal?`ordinal${this.options.prepend}`:""}${r}`):i.numbers.map(r=>this.getSuffix(e,r,s)):[]}getSuffix(e,s){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const r=this.getRule(e,i);return r?this.shouldUseIntlApi()?`${this.options.prepend}${i.ordinal?`ordinal${this.options.prepend}`:""}${r.select(s)}`:this.getSuffixRetroCompatible(r,s):(this.logger.warn(`no plural rule found for: ${e}`),"")}getSuffixRetroCompatible(e,s){const i=e.noAbs?e.plurals(s):e.plurals(Math.abs(s));let r=e.numbers[i];this.options.simplifyPluralSuffix&&e.numbers.length===2&&e.numbers[0]===1&&(r===2?r="plural":r===1&&(r=""));const o=()=>this.options.prepend&&r.toString()?this.options.prepend+r.toString():r.toString();return this.options.compatibilityJSON==="v1"?r===1?"":typeof r=="number"?`_plural_${r.toString()}`:o():this.options.compatibilityJSON==="v2"||this.options.simplifyPluralSuffix&&e.numbers.length===2&&e.numbers[0]===1?o():this.options.prepend&&i.toString()?this.options.prepend+i.toString():i.toString()}shouldUseIntlApi(){return!ec.includes(this.options.compatibilityJSON)}}const Qo=function(t,e,s){let i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:".",r=arguments.length>4&&arguments[4]!==void 0?arguments[4]:!0,o=Kl(t,e,s);return!o&&r&&M(s)&&(o=_r(t,s,i),o===void 0&&(o=_r(e,s,i))),o},sr=t=>t.replace(/\$/g,"$$$$");class rc{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.logger=rt.create("interpolator"),this.options=e,this.format=e.interpolation&&e.interpolation.format||(s=>s),this.init(e)}init(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e.interpolation||(e.interpolation={escapeValue:!0});const{escape:s,escapeValue:i,useRawValueToEscape:r,prefix:o,prefixEscaped:a,suffix:n,suffixEscaped:l,formatSeparator:c,unescapeSuffix:h,unescapePrefix:u,nestingPrefix:p,nestingPrefixEscaped:g,nestingSuffix:v,nestingSuffixEscaped:b,nestingOptionsSeparator:x,maxReplaces:k,alwaysFormat:_}=e.interpolation;this.escape=s!==void 0?s:Hl,this.escapeValue=i!==void 0?i:!0,this.useRawValueToEscape=r!==void 0?r:!1,this.prefix=o?rs(o):a||"{{",this.suffix=n?rs(n):l||"}}",this.formatSeparator=c||",",this.unescapePrefix=h?"":u||"-",this.unescapeSuffix=this.unescapePrefix?"":h||"",this.nestingPrefix=p?rs(p):g||rs("$t("),this.nestingSuffix=v?rs(v):b||rs(")"),this.nestingOptionsSeparator=x||",",this.maxReplaces=k||1e3,this.alwaysFormat=_!==void 0?_:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const e=(s,i)=>s&&s.source===i?(s.lastIndex=0,s):new RegExp(i,"g");this.regexp=e(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=e(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=e(this.nestingRegexp,`${this.nestingPrefix}(.+?)${this.nestingSuffix}`)}interpolate(e,s,i,r){let o,a,n;const l=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},c=g=>{if(g.indexOf(this.formatSeparator)<0){const k=Qo(s,l,g,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(k,void 0,i,{...r,...s,interpolationkey:g}):k}const v=g.split(this.formatSeparator),b=v.shift().trim(),x=v.join(this.formatSeparator).trim();return this.format(Qo(s,l,b,this.options.keySeparator,this.options.ignoreJSONStructure),x,i,{...r,...s,interpolationkey:b})};this.resetRegExp();const h=r&&r.missingInterpolationHandler||this.options.missingInterpolationHandler,u=r&&r.interpolation&&r.interpolation.skipOnVariables!==void 0?r.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;return[{regex:this.regexpUnescape,safeValue:g=>sr(g)},{regex:this.regexp,safeValue:g=>this.escapeValue?sr(this.escape(g)):sr(g)}].forEach(g=>{for(n=0;o=g.regex.exec(e);){const v=o[1].trim();if(a=c(v),a===void 0)if(typeof h=="function"){const x=h(e,o,r);a=M(x)?x:""}else if(r&&Object.prototype.hasOwnProperty.call(r,v))a="";else if(u){a=o[0];continue}else this.logger.warn(`missed to pass in variable ${v} for interpolating ${e}`),a="";else!M(a)&&!this.useRawValueToEscape&&(a=jo(a));const b=g.safeValue(a);if(e=e.replace(o[0],b),u?(g.regex.lastIndex+=a.length,g.regex.lastIndex-=o[0].length):g.regex.lastIndex=0,n++,n>=this.maxReplaces)break}}),e}nest(e,s){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r,o,a;const n=(l,c)=>{const h=this.nestingOptionsSeparator;if(l.indexOf(h)<0)return l;const u=l.split(new RegExp(`${h}[ ]*{`));let p=`{${u[1]}`;l=u[0],p=this.interpolate(p,a);const g=p.match(/'/g),v=p.match(/"/g);(g&&g.length%2===0&&!v||v.length%2!==0)&&(p=p.replace(/'/g,'"'));try{a=JSON.parse(p),c&&(a={...c,...a})}catch(b){return this.logger.warn(`failed parsing options string in nesting for key ${l}`,b),`${l}${h}${p}`}return a.defaultValue&&a.defaultValue.indexOf(this.prefix)>-1&&delete a.defaultValue,l};for(;r=this.nestingRegexp.exec(e);){let l=[];a={...i},a=a.replace&&!M(a.replace)?a.replace:a,a.applyPostProcessor=!1,delete a.defaultValue;let c=!1;if(r[0].indexOf(this.formatSeparator)!==-1&&!/{.*}/.test(r[1])){const h=r[1].split(this.formatSeparator).map(u=>u.trim());r[1]=h.shift(),l=h,c=!0}if(o=s(n.call(this,r[1].trim(),a),a),o&&r[0]===e&&!M(o))return o;M(o)||(o=jo(o)),o||(this.logger.warn(`missed to resolve ${r[1]} for nesting ${e}`),o=""),c&&(o=l.reduce((h,u)=>this.format(h,u,i.lng,{...i,interpolationkey:r[1].trim()}),o.trim())),e=e.replace(r[0],o),this.regexp.lastIndex=0}return e}}const oc=t=>{let e=t.toLowerCase().trim();const s={};if(t.indexOf("(")>-1){const i=t.split("(");e=i[0].toLowerCase().trim();const r=i[1].substring(0,i[1].length-1);e==="currency"&&r.indexOf(":")<0?s.currency||(s.currency=r.trim()):e==="relativetime"&&r.indexOf(":")<0?s.range||(s.range=r.trim()):r.split(";").forEach(a=>{if(a){const[n,...l]=a.split(":"),c=l.join(":").trim().replace(/^'+|'+$/g,""),h=n.trim();s[h]||(s[h]=c),c==="false"&&(s[h]=!1),c==="true"&&(s[h]=!0),isNaN(c)||(s[h]=parseInt(c,10))}})}return{formatName:e,formatOptions:s}},os=t=>{const e={};return(s,i,r)=>{let o=r;r&&r.interpolationkey&&r.formatParams&&r.formatParams[r.interpolationkey]&&r[r.interpolationkey]&&(o={...o,[r.interpolationkey]:void 0});const a=i+JSON.stringify(o);let n=e[a];return n||(n=t(Si(i),r),e[a]=n),n(s)}};class ac{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.logger=rt.create("formatter"),this.options=e,this.formats={number:os((s,i)=>{const r=new Intl.NumberFormat(s,{...i});return o=>r.format(o)}),currency:os((s,i)=>{const r=new Intl.NumberFormat(s,{...i,style:"currency"});return o=>r.format(o)}),datetime:os((s,i)=>{const r=new Intl.DateTimeFormat(s,{...i});return o=>r.format(o)}),relativetime:os((s,i)=>{const r=new Intl.RelativeTimeFormat(s,{...i});return o=>r.format(o,i.range||"day")}),list:os((s,i)=>{const r=new Intl.ListFormat(s,{...i});return o=>r.format(o)})},this.init(e)}init(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{interpolation:{}};this.formatSeparator=s.interpolation.formatSeparator||","}add(e,s){this.formats[e.toLowerCase().trim()]=s}addCached(e,s){this.formats[e.toLowerCase().trim()]=os(s)}format(e,s,i){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};const o=s.split(this.formatSeparator);if(o.length>1&&o[0].indexOf("(")>1&&o[0].indexOf(")")<0&&o.find(n=>n.indexOf(")")>-1)){const n=o.findIndex(l=>l.indexOf(")")>-1);o[0]=[o[0],...o.splice(1,n)].join(this.formatSeparator)}return o.reduce((n,l)=>{const{formatName:c,formatOptions:h}=oc(l);if(this.formats[c]){let u=n;try{const p=r&&r.formatParams&&r.formatParams[r.interpolationkey]||{},g=p.locale||p.lng||r.locale||r.lng||i;u=this.formats[c](n,g,{...h,...r,...p})}catch(p){this.logger.warn(p)}return u}else this.logger.warn(`there was no format function for ${c}`);return n},e)}}const nc=(t,e)=>{t.pending[e]!==void 0&&(delete t.pending[e],t.pendingCount--)};class lc extends qi{constructor(e,s,i){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};super(),this.backend=e,this.store=s,this.services=i,this.languageUtils=i.languageUtils,this.options=r,this.logger=rt.create("backendConnector"),this.waitingReads=[],this.maxParallelReads=r.maxParallelReads||10,this.readingCalls=0,this.maxRetries=r.maxRetries>=0?r.maxRetries:5,this.retryTimeout=r.retryTimeout>=1?r.retryTimeout:350,this.state={},this.queue=[],this.backend&&this.backend.init&&this.backend.init(i,r.backend,r)}queueLoad(e,s,i,r){const o={},a={},n={},l={};return e.forEach(c=>{let h=!0;s.forEach(u=>{const p=`${c}|${u}`;!i.reload&&this.store.hasResourceBundle(c,u)?this.state[p]=2:this.state[p]<0||(this.state[p]===1?a[p]===void 0&&(a[p]=!0):(this.state[p]=1,h=!1,a[p]===void 0&&(a[p]=!0),o[p]===void 0&&(o[p]=!0),l[u]===void 0&&(l[u]=!0)))}),h||(n[c]=!0)}),(Object.keys(o).length||Object.keys(a).length)&&this.queue.push({pending:a,pendingCount:Object.keys(a).length,loaded:{},errors:[],callback:r}),{toLoad:Object.keys(o),pending:Object.keys(a),toLoadLanguages:Object.keys(n),toLoadNamespaces:Object.keys(l)}}loaded(e,s,i){const r=e.split("|"),o=r[0],a=r[1];s&&this.emit("failedLoading",o,a,s),!s&&i&&this.store.addResourceBundle(o,a,i,void 0,void 0,{skipCopy:!0}),this.state[e]=s?-1:2,s&&i&&(this.state[e]=0);const n={};this.queue.forEach(l=>{Vl(l.loaded,[o],a),nc(l,e),s&&l.errors.push(s),l.pendingCount===0&&!l.done&&(Object.keys(l.loaded).forEach(c=>{n[c]||(n[c]={});const h=l.loaded[c];h.length&&h.forEach(u=>{n[c][u]===void 0&&(n[c][u]=!0)})}),l.done=!0,l.errors.length?l.callback(l.errors):l.callback())}),this.emit("loaded",n),this.queue=this.queue.filter(l=>!l.done)}read(e,s,i){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0,o=arguments.length>4&&arguments[4]!==void 0?arguments[4]:this.retryTimeout,a=arguments.length>5?arguments[5]:void 0;if(!e.length)return a(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:e,ns:s,fcName:i,tried:r,wait:o,callback:a});return}this.readingCalls++;const n=(c,h)=>{if(this.readingCalls--,this.waitingReads.length>0){const u=this.waitingReads.shift();this.read(u.lng,u.ns,u.fcName,u.tried,u.wait,u.callback)}if(c&&h&&r<this.maxRetries){setTimeout(()=>{this.read.call(this,e,s,i,r+1,o*2,a)},o);return}a(c,h)},l=this.backend[i].bind(this.backend);if(l.length===2){try{const c=l(e,s);c&&typeof c.then=="function"?c.then(h=>n(null,h)).catch(n):n(null,c)}catch(c){n(c)}return}return l(e,s,n)}prepareLoading(e,s){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3?arguments[3]:void 0;if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),r&&r();M(e)&&(e=this.languageUtils.toResolveHierarchy(e)),M(s)&&(s=[s]);const o=this.queueLoad(e,s,i,r);if(!o.toLoad.length)return o.pending.length||r(),null;o.toLoad.forEach(a=>{this.loadOne(a)})}load(e,s,i){this.prepareLoading(e,s,{},i)}reload(e,s,i){this.prepareLoading(e,s,{reload:!0},i)}loadOne(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"";const i=e.split("|"),r=i[0],o=i[1];this.read(r,o,"read",void 0,void 0,(a,n)=>{a&&this.logger.warn(`${s}loading namespace ${o} for language ${r} failed`,a),!a&&n&&this.logger.log(`${s}loaded namespace ${o} for language ${r}`,n),this.loaded(e,a,n)})}saveMissing(e,s,i,r,o){let a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{},n=arguments.length>6&&arguments[6]!==void 0?arguments[6]:()=>{};if(this.services.utils&&this.services.utils.hasLoadedNamespace&&!this.services.utils.hasLoadedNamespace(s)){this.logger.warn(`did not save key "${i}" as the namespace "${s}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(i==null||i==="")){if(this.backend&&this.backend.create){const l={...a,isUpdate:o},c=this.backend.create.bind(this.backend);if(c.length<6)try{let h;c.length===5?h=c(e,s,i,r,l):h=c(e,s,i,r),h&&typeof h.then=="function"?h.then(u=>n(null,u)).catch(n):n(null,h)}catch(h){n(h)}else c(e,s,i,r,n,l)}!e||!e[0]||this.store.addResource(e[0],s,i,r)}}}const Wo=()=>({debug:!1,initImmediate:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:["dev"],fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,simplifyPluralSuffix:!0,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!0,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:t=>{let e={};if(typeof t[1]=="object"&&(e=t[1]),M(t[1])&&(e.defaultValue=t[1]),M(t[2])&&(e.tDescription=t[2]),typeof t[2]=="object"||typeof t[3]=="object"){const s=t[3]||t[2];Object.keys(s).forEach(i=>{e[i]=s[i]})}return e},interpolation:{escapeValue:!0,format:t=>t,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0}}),Xo=t=>(M(t.ns)&&(t.ns=[t.ns]),M(t.fallbackLng)&&(t.fallbackLng=[t.fallbackLng]),M(t.fallbackNS)&&(t.fallbackNS=[t.fallbackNS]),t.supportedLngs&&t.supportedLngs.indexOf("cimode")<0&&(t.supportedLngs=t.supportedLngs.concat(["cimode"])),t),ai=()=>{},cc=t=>{Object.getOwnPropertyNames(Object.getPrototypeOf(t)).forEach(s=>{typeof t[s]=="function"&&(t[s]=t[s].bind(t))})};class Us extends qi{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},s=arguments.length>1?arguments[1]:void 0;if(super(),this.options=Xo(e),this.services={},this.logger=rt,this.modules={external:[]},cc(this),s&&!this.isInitialized&&!e.isClone){if(!this.options.initImmediate)return this.init(e,s),this;setTimeout(()=>{this.init(e,s)},0)}}init(){var e=this;let s=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=arguments.length>1?arguments[1]:void 0;this.isInitializing=!0,typeof s=="function"&&(i=s,s={}),!s.defaultNS&&s.defaultNS!==!1&&s.ns&&(M(s.ns)?s.defaultNS=s.ns:s.ns.indexOf("translation")<0&&(s.defaultNS=s.ns[0]));const r=Wo();this.options={...r,...this.options,...Xo(s)},this.options.compatibilityAPI!=="v1"&&(this.options.interpolation={...r.interpolation,...this.options.interpolation}),s.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=s.keySeparator),s.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=s.nsSeparator);const o=h=>h?typeof h=="function"?new h:h:null;if(!this.options.isClone){this.modules.logger?rt.init(o(this.modules.logger),this.options):rt.init(null,this.options);let h;this.modules.formatter?h=this.modules.formatter:typeof Intl<"u"&&(h=ac);const u=new Go(this.options);this.store=new qo(this.options.resources,this.options);const p=this.services;p.logger=rt,p.resourceStore=this.store,p.languageUtils=u,p.pluralResolver=new ic(u,{prepend:this.options.pluralSeparator,compatibilityJSON:this.options.compatibilityJSON,simplifyPluralSuffix:this.options.simplifyPluralSuffix}),h&&(!this.options.interpolation.format||this.options.interpolation.format===r.interpolation.format)&&(p.formatter=o(h),p.formatter.init(p,this.options),this.options.interpolation.format=p.formatter.format.bind(p.formatter)),p.interpolator=new rc(this.options),p.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this)},p.backendConnector=new lc(o(this.modules.backend),p.resourceStore,p,this.options),p.backendConnector.on("*",function(g){for(var v=arguments.length,b=new Array(v>1?v-1:0),x=1;x<v;x++)b[x-1]=arguments[x];e.emit(g,...b)}),this.modules.languageDetector&&(p.languageDetector=o(this.modules.languageDetector),p.languageDetector.init&&p.languageDetector.init(p,this.options.detection,this.options)),this.modules.i18nFormat&&(p.i18nFormat=o(this.modules.i18nFormat),p.i18nFormat.init&&p.i18nFormat.init(this)),this.translator=new Ai(this.services,this.options),this.translator.on("*",function(g){for(var v=arguments.length,b=new Array(v>1?v-1:0),x=1;x<v;x++)b[x-1]=arguments[x];e.emit(g,...b)}),this.modules.external.forEach(g=>{g.init&&g.init(this)})}if(this.format=this.options.interpolation.format,i||(i=ai),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const h=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);h.length>0&&h[0]!=="dev"&&(this.options.lng=h[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(h=>{this[h]=function(){return e.store[h](...arguments)}}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(h=>{this[h]=function(){return e.store[h](...arguments),e}});const l=Cs(),c=()=>{const h=(u,p)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),l.resolve(p),i(u,p)};if(this.languages&&this.options.compatibilityAPI!=="v1"&&!this.isInitialized)return h(null,this.t.bind(this));this.changeLanguage(this.options.lng,h)};return this.options.resources||!this.options.initImmediate?c():setTimeout(c,0),l}loadResources(e){let i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ai;const r=M(e)?e:this.language;if(typeof e=="function"&&(i=e),!this.options.resources||this.options.partialBundledLanguages){if(r&&r.toLowerCase()==="cimode"&&(!this.options.preload||this.options.preload.length===0))return i();const o=[],a=n=>{if(!n||n==="cimode")return;this.services.languageUtils.toResolveHierarchy(n).forEach(c=>{c!=="cimode"&&o.indexOf(c)<0&&o.push(c)})};r?a(r):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(l=>a(l)),this.options.preload&&this.options.preload.forEach(n=>a(n)),this.services.backendConnector.load(o,this.options.ns,n=>{!n&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),i(n)})}else i(null)}reloadResources(e,s,i){const r=Cs();return typeof e=="function"&&(i=e,e=void 0),typeof s=="function"&&(i=s,s=void 0),e||(e=this.languages),s||(s=this.options.ns),i||(i=ai),this.services.backendConnector.reload(e,s,o=>{r.resolve(),i(o)}),r}use(e){if(!e)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!e.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");return e.type==="backend"&&(this.modules.backend=e),(e.type==="logger"||e.log&&e.warn&&e.error)&&(this.modules.logger=e),e.type==="languageDetector"&&(this.modules.languageDetector=e),e.type==="i18nFormat"&&(this.modules.i18nFormat=e),e.type==="postProcessor"&&Ya.addPostProcessor(e),e.type==="formatter"&&(this.modules.formatter=e),e.type==="3rdParty"&&this.modules.external.push(e),this}setResolvedLanguage(e){if(!(!e||!this.languages)&&!(["cimode","dev"].indexOf(e)>-1))for(let s=0;s<this.languages.length;s++){const i=this.languages[s];if(!(["cimode","dev"].indexOf(i)>-1)&&this.store.hasLanguageSomeTranslations(i)){this.resolvedLanguage=i;break}}}changeLanguage(e,s){var i=this;this.isLanguageChangingTo=e;const r=Cs();this.emit("languageChanging",e);const o=l=>{this.language=l,this.languages=this.services.languageUtils.toResolveHierarchy(l),this.resolvedLanguage=void 0,this.setResolvedLanguage(l)},a=(l,c)=>{c?(o(c),this.translator.changeLanguage(c),this.isLanguageChangingTo=void 0,this.emit("languageChanged",c),this.logger.log("languageChanged",c)):this.isLanguageChangingTo=void 0,r.resolve(function(){return i.t(...arguments)}),s&&s(l,function(){return i.t(...arguments)})},n=l=>{!e&&!l&&this.services.languageDetector&&(l=[]);const c=M(l)?l:this.services.languageUtils.getBestMatchFromCodes(l);c&&(this.language||o(c),this.translator.language||this.translator.changeLanguage(c),this.services.languageDetector&&this.services.languageDetector.cacheUserLanguage&&this.services.languageDetector.cacheUserLanguage(c)),this.loadResources(c,h=>{a(h,c)})};return!e&&this.services.languageDetector&&!this.services.languageDetector.async?n(this.services.languageDetector.detect()):!e&&this.services.languageDetector&&this.services.languageDetector.async?this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(n):this.services.languageDetector.detect(n):n(e),r}getFixedT(e,s,i){var r=this;const o=function(a,n){let l;if(typeof n!="object"){for(var c=arguments.length,h=new Array(c>2?c-2:0),u=2;u<c;u++)h[u-2]=arguments[u];l=r.options.overloadTranslationOptionHandler([a,n].concat(h))}else l={...n};l.lng=l.lng||o.lng,l.lngs=l.lngs||o.lngs,l.ns=l.ns||o.ns,l.keyPrefix!==""&&(l.keyPrefix=l.keyPrefix||i||o.keyPrefix);const p=r.options.keySeparator||".";let g;return l.keyPrefix&&Array.isArray(a)?g=a.map(v=>`${l.keyPrefix}${p}${v}`):g=l.keyPrefix?`${l.keyPrefix}${p}${a}`:a,r.t(g,l)};return M(e)?o.lng=e:o.lngs=e,o.ns=s,o.keyPrefix=i,o}t(){return this.translator&&this.translator.translate(...arguments)}exists(){return this.translator&&this.translator.exists(...arguments)}setDefaultNamespace(e){this.options.defaultNS=e}hasLoadedNamespace(e){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const i=s.lng||this.resolvedLanguage||this.languages[0],r=this.options?this.options.fallbackLng:!1,o=this.languages[this.languages.length-1];if(i.toLowerCase()==="cimode")return!0;const a=(n,l)=>{const c=this.services.backendConnector.state[`${n}|${l}`];return c===-1||c===0||c===2};if(s.precheck){const n=s.precheck(this,a);if(n!==void 0)return n}return!!(this.hasResourceBundle(i,e)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages||a(i,e)&&(!r||a(o,e)))}loadNamespaces(e,s){const i=Cs();return this.options.ns?(M(e)&&(e=[e]),e.forEach(r=>{this.options.ns.indexOf(r)<0&&this.options.ns.push(r)}),this.loadResources(r=>{i.resolve(),s&&s(r)}),i):(s&&s(),Promise.resolve())}loadLanguages(e,s){const i=Cs();M(e)&&(e=[e]);const r=this.options.preload||[],o=e.filter(a=>r.indexOf(a)<0&&this.services.languageUtils.isSupportedCode(a));return o.length?(this.options.preload=r.concat(o),this.loadResources(a=>{i.resolve(),s&&s(a)}),i):(s&&s(),Promise.resolve())}dir(e){if(e||(e=this.resolvedLanguage||(this.languages&&this.languages.length>0?this.languages[0]:this.language)),!e)return"rtl";const s=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],i=this.services&&this.services.languageUtils||new Go(Wo());return s.indexOf(i.getLanguagePartFromCode(e))>-1||e.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},s=arguments.length>1?arguments[1]:void 0;return new Us(e,s)}cloneInstance(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ai;const i=e.forkResourceStore;i&&delete e.forkResourceStore;const r={...this.options,...e,isClone:!0},o=new Us(r);return(e.debug!==void 0||e.prefix!==void 0)&&(o.logger=o.logger.clone(e)),["store","services","language"].forEach(n=>{o[n]=this[n]}),o.services={...this.services},o.services.utils={hasLoadedNamespace:o.hasLoadedNamespace.bind(o)},i&&(o.store=new qo(this.store.data,r),o.services.resourceStore=o.store),o.translator=new Ai(o.services,r),o.translator.on("*",function(n){for(var l=arguments.length,c=new Array(l>1?l-1:0),h=1;h<l;h++)c[h-1]=arguments[h];o.emit(n,...c)}),o.init(r,s),o.translator.options=r,o.translator.backendConnector.services.utils={hasLoadedNamespace:o.hasLoadedNamespace.bind(o)},o}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const Te=Us.createInstance();Te.createInstance=Us.createInstance;Te.createInstance;Te.dir;Te.init;Te.loadResources;Te.reloadResources;Te.use;Te.changeLanguage;Te.getFixedT;Te.t;Te.exists;Te.setDefaultNamespace;Te.hasLoadedNamespace;Te.loadNamespaces;Te.loadLanguages;const Qa=["__proto__","constructor","prototype"];function Wa(t){return!(typeof t!="string"||t.length===0||t.length>128||Qa.indexOf(t)>-1||t.indexOf("..")>-1||t.indexOf("\\")>-1||/[?#%\s@]/.test(t)||/[\x00-\x1F\x7F]/.test(t))}function Xa(t){return!(!Wa(t)||t.indexOf("/")>-1)}function dc(t){return Wa(t)}const hc={lng:Xa,ns:dc};function ni(t){return typeof t!="string"?t:t.replace(/[\r\n\x00-\x1F\x7F]/g," ")}function pc(t){if(typeof t!="string"||t.length===0)return t;try{const e=new URL(t);return e.username||e.password?(e.username="",e.password="",e.toString()):t}catch{return t.replace(/(\/\/)[^/@\s]+@/g,"$1")}}function Ja(){return typeof XMLHttpRequest=="function"||typeof XMLHttpRequest=="object"}function uc(t){return!!t&&typeof t.then=="function"}function fc(t){return uc(t)?t:Promise.resolve(t)}const gc=/\{\{(.+?)\}\}/g;function Jo(t,e){let s=!1;const i=t.replace(gc,(r,o)=>{const a=o.trim();if(Qa.indexOf(a)>-1)return r;const n=e[a];if(n==null)return r;const l=hc[a]||Xa,c=String(n).split("+");for(const h of c)if(!l(h))return s=!0,r;return c.join("+")});return s?null:i}const Ht=typeof globalThis<"u"?globalThis:typeof global<"u"?global:typeof window<"u"?window:void 0;let Ei;typeof fetch=="function"?Ei=fetch:Ht&&typeof Ht.fetch=="function"&&(Ei=Ht.fetch);const Zo=Ja()&&Ht?Ht.XMLHttpRequest:void 0,mc=typeof ActiveXObject=="function"&&Ht?Ht.ActiveXObject:void 0,Za=["__proto__","constructor","prototype"],xr=(t,e)=>{if(e&&typeof e=="object"){let s="";for(const i of Object.keys(e))Za.indexOf(i)>-1||(s+="&"+encodeURIComponent(i)+"="+encodeURIComponent(e[i]));if(!s)return t;t=t+(t.indexOf("?")!==-1?"&":"?")+s.slice(1)}return t},ea=(t,e,s,i)=>{const r=o=>{if(!o.ok)return s(o.statusText||"Error",{status:o.status});o.text().then(a=>{s(null,{status:o.status,data:a})}).catch(s)};if(i){const o=i(t,e);if(o instanceof Promise){o.then(r).catch(s);return}}typeof fetch=="function"?fetch(t,e).then(r).catch(s):Ei(t,e).then(r).catch(s)},vc=(t,e,s,i)=>{t.queryStringParams&&(e=xr(e,t.queryStringParams));const r={...typeof t.customHeaders=="function"?t.customHeaders():t.customHeaders};typeof window>"u"&&typeof global<"u"&&typeof global.process<"u"&&global.process.versions&&global.process.versions.node&&(r["User-Agent"]=`i18next-http-backend (node/${global.process.version}; ${global.process.platform} ${global.process.arch})`),s&&(r["Content-Type"]="application/json");const o=typeof t.requestOptions=="function"?t.requestOptions(s):t.requestOptions,a={method:s?"POST":"GET",body:s?t.stringify(s):void 0,headers:r,...t._omitFetchOptions?{}:o},n=typeof t.alternateFetch=="function"&&t.alternateFetch.length>=1?t.alternateFetch:void 0;try{ea(e,a,i,n)}catch(l){if(!o||Object.keys(o).length===0||!l.message||l.message.indexOf("not implemented")<0)return i(l);try{Object.keys(o).forEach(c=>{delete a[c]}),ea(e,a,i,n),t._omitFetchOptions=!0}catch(c){i(c)}}},bc=(t,e,s,i)=>{s&&typeof s=="object"&&(s=xr("",s).slice(1)),t.queryStringParams&&(e=xr(e,t.queryStringParams));try{const r=Zo?new Zo:new mc("MSXML2.XMLHTTP.3.0");r.open(s?"POST":"GET",e,1),t.crossDomain||r.setRequestHeader("X-Requested-With","XMLHttpRequest"),r.withCredentials=!!t.withCredentials,s&&r.setRequestHeader("Content-Type","application/x-www-form-urlencoded"),r.overrideMimeType&&r.overrideMimeType("application/json");let o=t.customHeaders;if(o=typeof o=="function"?o():o,o)for(const a of Object.keys(o))Za.indexOf(a)>-1||r.setRequestHeader(a,o[a]);r.onreadystatechange=()=>{r.readyState>3&&i(r.status>=400?r.statusText:null,{status:r.status,data:r.responseText})},r.send(s)}catch(r){console&&console.log(r)}},_c=(t,e,s,i)=>{if(typeof s=="function"&&(i=s,s=void 0),i=i||(()=>{}),Ei&&e.indexOf("file:")!==0)return vc(t,e,s,i);if(Ja()||typeof ActiveXObject=="function")return bc(t,e,s,i);i(new Error("No fetch and no xhr implementation found!"))},xc=()=>({loadPath:"/locales/{{lng}}/{{ns}}.json",addPath:"/locales/add/{{lng}}/{{ns}}",parse:t=>JSON.parse(t),stringify:JSON.stringify,parsePayload:(t,e,s)=>({[e]:s||""}),parseLoadPayload:(t,e)=>{},request:_c,reloadInterval:typeof window<"u"?!1:3600*1e3,customHeaders:{},queryStringParams:{},crossDomain:!1,withCredentials:!1,overrideMimeType:!1,requestOptions:{mode:"cors",credentials:"same-origin",cache:"default"}});var en=class{constructor(t,e={},s={}){this.services=t,this.options=e,this.allOptions=s,this.type="backend",this.init(t,e,s)}init(t,e={},s={}){if(this.services=t,this.options={...xc(),...this.options||{},...e},this.allOptions=s,this.services&&this.options.reloadInterval){const i=setInterval(()=>this.reload(),this.options.reloadInterval);typeof i=="object"&&typeof i.unref=="function"&&i.unref()}}readMulti(t,e,s){this._readAny(t,t,e,e,s)}read(t,e,s){this._readAny([t],t,[e],e,s)}_readAny(t,e,s,i,r){let o=this.options.loadPath;typeof this.options.loadPath=="function"&&(o=this.options.loadPath(t,s)),o=fc(o),o.then(a=>{if(!a)return r(null,{});const n=Jo(a,{lng:t.join("+"),ns:s.join("+")});if(n==null){const l=t.map(ni).join(", "),c=s.map(ni).join(", ");return r(new Error("i18next-http-backend: unsafe lng/ns value — refusing to build request URL for languages=["+l+"] namespaces=["+c+"]"),!1)}this.loadUrl(n,r,e,i)})}loadUrl(t,e,s,i){const r=typeof s=="string"?[s]:s,o=typeof i=="string"?[i]:i,a=this.options.parseLoadPayload(r,o),n=ni(pc(t));this.options.request(this.options,t,a,(l,c)=>{if(c&&(c.status>=500&&c.status<600||!c.status))return e("failed loading "+n+"; status code: "+c.status,!0);if(c&&c.status>=400&&c.status<500)return e("failed loading "+n+"; status code: "+c.status,!1);if(!c&&l&&l.message){const p=l.message.toLowerCase();if(["failed","fetch","network","load"].find(g=>p.indexOf(g)>-1))return e("failed loading "+n+": "+ni(l.message),!0)}if(l)return e(l,!1);let h,u;try{typeof c.data=="string"?h=this.options.parse(c.data,s,i):h=c.data}catch{u="failed parsing "+n+" to json"}if(u)return e(u,!1);e(null,h)})}create(t,e,s,i,r){if(!this.options.addPath)return;typeof t=="string"&&(t=[t]);const o=this.options.parsePayload(e,s,i);let a=0;const n=[],l=[];t.forEach(c=>{let h=this.options.addPath;typeof this.options.addPath=="function"&&(h=this.options.addPath(c,e));const u=Jo(h,{lng:c,ns:e});if(u==null){a+=1,r&&a===t.length&&r(n,l);return}this.options.request(this.options,u,o,(p,g)=>{a+=1,n.push(p),l.push(g),a===t.length&&typeof r=="function"&&r(n,l)})})}reload(){const{backendConnector:t,languageUtils:e,logger:s}=this.services,i=t.language;if(i&&i.toLowerCase()==="cimode")return;const r=[],o=a=>{e.toResolveHierarchy(a).forEach(n=>{r.indexOf(n)<0&&r.push(n)})};o(i),this.allOptions.preload&&this.allOptions.preload.forEach(a=>o(a)),r.forEach(a=>{this.allOptions.ns.forEach(n=>{t.read(a,n,"read",null,null,(l,c)=>{l&&s.warn(`loading namespace ${n} for language ${a} failed`,l),!l&&c&&s.log(`loaded namespace ${n} for language ${a}`,c),t.loaded(`${a}|${n}`,l,c)})})})}};en.type="backend";const yc="https://i18n-fastly.ultrafast.io";function wc(t){const e=t.cdnUrl??yc;let s=null;const i=new Set,r=()=>{for(const h of i)h()},o=h=>(i.add(h),()=>i.delete(h));async function a(h="en"){return s?(s.language!==h&&(await s.changeLanguage(h),r()),{i18n:s,isNew:!1}):(s=Te.createInstance(),await s.use(en).init({lng:h,fallbackLng:"en",ns:[t.namespace],defaultNS:t.namespace,saveMissing:!0,missingKeyNoValueFallbackToKey:!1,interpolation:{escapeValue:!1},backend:{addPath:"",loadPath:`${e}/api/export/grid/f2/${t.gridUuid}?langs={{lng}}&separator=+&response_format=i18next_multi`,parse(u,p){var b;const g=JSON.parse(u),v=Array.isArray(p)?p[0]:p;return v&&((b=g[v])!=null&&b.__without_namespace)?g[v].__without_namespace:g}}}),s.on("languageChanged",r),s.on("loaded",r),r(),{i18n:s,isNew:!0})}const n=()=>s,l=(h,u,p)=>!s||!s.isInitialized?$i(h,u,p):typeof u=="string"?s.t(h,u,p??{}):s.t(h,u??{});class c{constructor(u){this._unsubscribe=null,this._host=u,u.addController(this)}hostConnected(){this._unsubscribe=o(()=>this._host.requestUpdate())}hostDisconnected(){var u;(u=this._unsubscribe)==null||u.call(this),this._unsubscribe=null}}return{initI18n:a,getInstance:n,onChange:o,t:l,fallbackT:$i,I18nController:c}}function $c(t){const{lsKey:e,namespace:s,gridUuid:i,prodUrl:r,logPrefix:o}=t,a=typeof localStorage<"u"&&localStorage.getItem(e)==="true",n={};let l=null;const c=2e3;a&&console.log(`%c${o} TranslationMissingKeysHelper enabled`,"font-weight:600;");const h=()=>{console.group(`${o} Missing translation keys`),console.log("%cMissing keys:","font-weight:600;font-size:200%;"),console.table({...n}),console.log("%ccURL (check carefully data before send):","font-weight:600;font-size:150%;"),console.log(`
curl '${r}/api/import/request-translations' \\
  --data-raw '{"grid_uuid":"${i}","translations_requests":${JSON.stringify(Object.entries(n).map(([u,{value:p,ns:g}])=>({key:g&&u.startsWith(`${g}:`)?u.slice(g.length+1):u,lang:"en",default:p}))).replaceAll("'","'\\''")}}'
    `),console.groupEnd()};return{handleMissingKey(u,p="",g=s){a&&(n[`${g}:${u}`]={value:p,ns:g},l&&clearTimeout(l),l=setTimeout(h,c))}}}const tn="a656ff82-0270-46dc-8de8-c734318d841d",kc="https://i18n-fastly.ultrafast.io",Sc="https://neo.wordplex.io",sn="asset-picker",Cc=wc({gridUuid:tn,namespace:sn,cdnUrl:kc}),Ac=Cc.initI18n,Ec=$c({lsKey:"apTranslationsMissingKeysEnabled",namespace:sn,gridUuid:tn,prodUrl:Sc,logPrefix:"[asset-picker]"});class Fc{constructor(e,s){this.host=e,this.store=s,e.addController(this)}get state(){return this.store.getState()}setState(e){this.store.setState(e)}hostConnected(){this.unsubscribe=this.store.subscribe(()=>{this.host.requestUpdate()})}hostDisconnected(){var e;(e=this.unsubscribe)==null||e.call(this)}}function Tc(t){return"extension"in t&&!("path"in t)}const Oc=400;class Lc{constructor(e,s,i,r){this.onLimitReached=i,this.permissions=r,this.lastClickedIndex=-1,this._epoch=0,this._marqueeSkipped=new Set,this._marqueeTimer=null,this._marqueePending=0,this._marqueeCovers=()=>!1,this._progressDone=0,this._progressTotal=0,this._progressTimer=null,this._progressRun=0,this._tracks=new Set,this.host=e,this.store=s,e.addController(this)}hostConnected(){}hostDisconnected(){this._clearMarqueeNotice(),this._progressTimer&&clearTimeout(this._progressTimer),this._progressTimer=null}get _gate(){var e;return((e=this.permissions)==null?void 0:e.getGate())??null}_partition(e){const s=this._gate;if(!s)return{ready:e,pending:[],blocked:[]};const i=[],r=[],o=[];for(const a of e){const n=s.getState(a.uuid);n==="allowed"?i.push(a):n==="blocked"?o.push(a):r.push(a)}return{ready:i,pending:r,blocked:o}}_replaceIfUnchanged(e,s){const i=this.store.getState();i.selectedAssets!==e.selectedAssets||i.selectedFolders!==e.selectedFolders||this._commit({selectedAssets:new Map([[s.uuid,s]]),selectedFolders:new Map})}_commit(e,s=!0){this.store.setState(s&&this._gate?{...e,permissionBlocked:!1}:e)}_syncChecking(){var o;this._progressTimer&&clearTimeout(this._progressTimer),this._progressTimer=null;const e=((o=this._gate)==null?void 0:o.attemptCount)??0;e||(this._progressDone=0,this._progressTotal=0);const s=this.store.getState(),{done:i,total:r}=s.permissionProgress;(s.permissionChecking!==e||i!==this._progressDone||r!==this._progressTotal)&&this.store.setState({permissionChecking:e,permissionProgress:{done:this._progressDone,total:this._progressTotal}})}_scheduleProgress(){this._progressTimer??(this._progressTimer=setTimeout(()=>this._syncChecking(),100))}async _trackChecks(e,s){const i=this._progressRun;let r;const o=new Promise(l=>r=()=>l(null)),a={gate:e,assets:s,cancelled:!1,abort:r};this._tracks.add(a),s.forEach(l=>e.startAttempt(l.uuid)),this._progressTotal+=s.length,this._syncChecking();const n=await Promise.race([Promise.all(s.map(l=>e.check(l.uuid,"high").then(c=>(i===this._progressRun&&(this._progressDone++,this._scheduleProgress()),c)))),o]);return!n||a.cancelled?null:(this._tracks.delete(a),s.forEach(l=>e.endAttempt(l.uuid)),this._syncChecking(),n)}cancelChecks(){this._epoch++,this._progressRun++,this._clearMarqueeNotice();const e=[...this._tracks];this._tracks.clear();for(const s of e)s.cancelled=!0,s.assets.forEach(i=>s.gate.endAttempt(i.uuid)),s.gate.cancel(s.assets.map(i=>i.uuid)),s.abort();this._progressDone=0,this._progressTotal=0,this._syncChecking()}_deferGated(e,s,i,r){const o=this._gate;if(!o||!e.length){this._reportRejected(s.map(n=>[n,"blocked"]),i);return}const a=this._epoch;this._trackChecks(o,e).then(n=>{if(!n||a!==this._epoch||o!==this._gate)return;const l=e.filter((h,u)=>n[u]==="allowed");l.length&&r(l);const c=s.map(h=>[h,"blocked"]);e.forEach((h,u)=>{n[u]!=="allowed"&&c.push([h,n[u]])}),this._reportRejected(c,i)})}_reportRejected(e,s){var i,r;if(e.length)if(this.store.setState({permissionBlocked:!0}),s){const[o,a]=e[0];(i=this.permissions)==null||i.onBlocked(o,a==="blocked"?"blocked":"error")}else(r=this.permissions)==null||r.onSkipped(e.length)}_gateRest(e,s,i,r){this._deferGated(e,s,i,o=>this._addAssets(o,r))}_addAssets(e,s){var c,h,u,p;const i=this.store.getState(),r=(c=i.config)==null?void 0:c.maxSelections;if(!(((h=i.config)==null?void 0:h.multiSelect)??!0)){this._commit({selectedAssets:new Map([[e[0].uuid,e[0]]]),selectedFolders:new Map});return}const a=this._folderSelectionEnabled?i.selectedFolders.size:0;let n=new Map(i.selectedAssets),l=!1;for(const g of e)if(!(n.has(g.uuid)||i.disabledAssetIds.has(g.uuid))){if(r&&n.size+a>=r){l=!0;break}n.set(g.uuid,g)}if(n.size===i.selectedAssets.size){l&&r&&((u=this.onLimitReached)==null||u.call(this,r));return}if(s){const g=new Map(s.assets.map((_,D)=>[_.uuid,D])),v=[...n],b=_=>g.has(_)&&!s.fixed.has(_),x=v.filter(([_])=>b(_)).sort(([_],[D])=>g.get(_)-g.get(D));let k=0;n=new Map(v.map(_=>b(_[0])?x[k++]:_))}this._commit({selectedAssets:n}),l&&r&&((p=this.onLimitReached)==null||p.call(this,r))}async ensureAllowed(e){const s=this._gate;if(!s)return!0;let i=s.getState(e.uuid);if(i!=="allowed"&&i!=="blocked"){const r=await this._trackChecks(s,[e]);if(!r||s!==this._gate)return!1;[i]=r}return i==="allowed"?!0:(this._reportRejected([[e,i]],!0),!1)}async filterAllowed(e){var n;const s=this._gate;if(!s)return e;const i=[...new Map(e.map(l=>[l.uuid,l])).values()],r=await this._trackChecks(s,i);if(!r||s!==this._gate)return null;const o=new Set(i.filter((l,c)=>r[c]==="allowed").map(l=>l.uuid)),a=i.length-o.size;return a&&((n=this.permissions)==null||n.onSkipped(a)),e.filter(l=>o.has(l.uuid))}gateMarquee(e,s){const i=this._gate;if(!i)return e;this._marqueeCovers=s;const{ready:r,pending:o,blocked:a}=this._partition(e);a.forEach(l=>this._marqueeSkipped.add(l.uuid));const n=o.filter(l=>!i.isAttempting(l.uuid));if(n.length){const l=this._epoch;this._marqueePending++,this._trackChecks(i,n).then(c=>{if(this._marqueePending--,c&&l===this._epoch&&i===this._gate){const h=n.filter(p=>this._marqueeCovers(p.uuid)),u=h.filter(p=>c[n.indexOf(p)]==="allowed");h.filter(p=>c[n.indexOf(p)]!=="allowed").forEach(p=>this._marqueeSkipped.add(p.uuid)),u.length&&this._addAssets(u)}this._scheduleMarqueeNotice()})}return r.length&&this.store.getState().permissionBlocked&&this.store.setState({permissionBlocked:!1}),this._scheduleMarqueeNotice(),r}_scheduleMarqueeNotice(){this._marqueeTimer&&clearTimeout(this._marqueeTimer),this._marqueeTimer=setTimeout(()=>{var s;if(this._marqueeTimer=null,this._marqueePending)return;const e=[...this._marqueeSkipped].filter(i=>this._marqueeCovers(i)).length;this._marqueeSkipped.clear(),e&&(this.store.setState({permissionBlocked:!0}),(s=this.permissions)==null||s.onSkipped(e))},Oc)}_clearMarqueeNotice(){this._marqueeTimer&&clearTimeout(this._marqueeTimer),this._marqueeTimer=null,this._marqueeSkipped.clear()}cancelPending(){this._epoch++,this._clearMarqueeNotice(),this._progressTimer&&clearTimeout(this._progressTimer),this._progressTimer=null,this._progressRun++;for(const s of this._tracks)s.cancelled=!0,s.abort();this._tracks.clear(),this._progressDone=0,this._progressTotal=0;const e=this.store.getState();(e.permissionChecking||e.permissionBlocked||e.permissionProgress.total)&&this.store.setState({permissionChecking:0,permissionBlocked:!1,permissionProgress:{done:0,total:0}})}get _folderSelectionEnabled(){var e;return((e=this.store.getState().config)==null?void 0:e.folderSelection)===!0}_getCombinedList(){const e=this.store.getState();return this._folderSelectionEnabled?[...e.folders,...e.assets]:e.assets}_wouldExceedMax(e){var r,o;const s=(r=this.store.getState().config)==null?void 0:r.maxSelections,i=!!s&&e>s;return i&&((o=this.onLimitReached)==null||o.call(this,s)),i}_isLockedOut(e){const s=this.store.getState(),i=s.config,r=i==null?void 0:i.maxSelections;return(i==null?void 0:i.maxSelectionsBehavior)!=="lock"||!r||s.selectedAssets.has(e)?!1:s.selectedAssets.size+(this._folderSelectionEnabled?s.selectedFolders.size:0)>=r}_selectRange(e,s){const i=this.store.getState(),r=this._folderSelectionEnabled,o=this._getCombinedList(),a=new Map(i.selectedAssets),n=new Map(i.selectedFolders),l=[];for(let g=e;g<=s;g++){const v=o[g];v&&(Tc(v)?i.disabledAssetIds.has(v.uuid)||l.push(v):r&&!i.disabledFolderIds.has(v.uuid)&&n.set(v.uuid,v))}const c=new Set(i.selectedAssets.keys()),{ready:h,pending:u,blocked:p}=this._partition(l.filter(g=>!a.has(g.uuid)));h.forEach(g=>a.set(g.uuid,g)),!this._wouldExceedMax(a.size+(r?n.size:0))&&(this._commit(r?{selectedAssets:a,selectedFolders:n}:{selectedAssets:a},h.length>0),this._gateRest(u,p,!1,{assets:l,fixed:c}))}handleSelect(e,s,i){var c,h,u,p;const r=this.store.getState();if(r.disabledAssetIds.has(e.uuid))return;if(this._isLockedOut(e.uuid)){(h=this.onLimitReached)==null||h.call(this,((c=r.config)==null?void 0:c.maxSelections)??0);return}const o=new Map(r.selectedAssets),a=((u=r.config)==null?void 0:u.multiSelect)??!0,n=a&&i.shiftKey&&this.lastClickedIndex>=0,l=a&&!n&&(i.metaKey||i.ctrlKey);if(n)this._selectRange(Math.min(this.lastClickedIndex,s),Math.max(this.lastClickedIndex,s));else if(l)if(o.has(e.uuid))o.delete(e.uuid),this.store.setState({selectedAssets:o});else{const{ready:g,pending:v,blocked:b}=this._partition([e]);if(g.length){o.set(e.uuid,e);const x=o.size+(this._folderSelectionEnabled?r.selectedFolders.size:0);if(this._wouldExceedMax(x))return;this._commit({selectedAssets:o})}else(p=this._gate)!=null&&p.isAttempting(e.uuid)||this._gateRest(v,b,!0)}else{this._epoch++;const{ready:g,pending:v,blocked:b}=this._partition([e]);g.length?this._commit({selectedAssets:new Map([[e.uuid,e]]),selectedFolders:new Map}):this._deferGated(v,b,!0,([x])=>this._replaceIfUnchanged(r,x))}this.lastClickedIndex=s}selectAsset(e,s,i){var u,p;const r=this.store.getState();if(r.disabledAssetIds.has(e.uuid))return!1;if(r.selectedAssets.has(e.uuid))return!0;const o=((u=r.config)==null?void 0:u.multiSelect)??!0,{ready:a,pending:n,blocked:l}=this._partition([e]);if(!a.length)return s!==void 0&&(this.lastClickedIndex=s),o||this._epoch++,(p=this._gate)!=null&&p.isAttempting(e.uuid)||this._deferGated(n,l,!0,([g])=>{o?this._addAssets([g]):this._replaceIfUnchanged(r,g),this.store.getState().selectedAssets.has(e.uuid)&&(i==null||i())}),!1;if(!o){this._epoch++;const g=new Map([[e.uuid,e]]);return this._commit({selectedAssets:g,selectedFolders:new Map}),s!==void 0&&(this.lastClickedIndex=s),!0}const c=new Map(r.selectedAssets);c.set(e.uuid,e);const h=c.size+(this._folderSelectionEnabled?r.selectedFolders.size:0);return this._wouldExceedMax(h)?!1:(this._commit({selectedAssets:c}),s!==void 0&&(this.lastClickedIndex=s),!0)}handleFolderSelect(e,s,i){var n;if(!this._folderSelectionEnabled)return;const r=this.store.getState();if(r.disabledFolderIds.has(e.uuid))return;const o=new Map(r.selectedFolders);if(!(((n=r.config)==null?void 0:n.multiSelect)??!0)){this._epoch++,o.clear(),o.set(e.uuid,e),this.store.setState({selectedFolders:o,selectedAssets:new Map}),this.lastClickedIndex=s;return}if(i.shiftKey&&this.lastClickedIndex>=0)this._selectRange(Math.min(this.lastClickedIndex,s),Math.max(this.lastClickedIndex,s));else if(i.metaKey||i.ctrlKey){o.has(e.uuid)?o.delete(e.uuid):o.set(e.uuid,e);const l=o.size+r.selectedAssets.size;if(this._wouldExceedMax(l))return;this.store.setState({selectedFolders:o})}else this._epoch++,o.clear(),o.set(e.uuid,e),this.store.setState({selectedFolders:o,selectedAssets:new Map});this.lastClickedIndex=s}isSelected(e){return this.store.getState().selectedAssets.has(e)}isFolderSelected(e){return this.store.getState().selectedFolders.has(e)}resetRange(){this.lastClickedIndex=-1}selectAll(e){var u;const s=this.store.getState(),i=(u=s.config)==null?void 0:u.maxSelections,r=this._folderSelectionEnabled?s.selectedFolders.size:0,o=e.filter(p=>!s.disabledAssetIds.has(p.uuid));this._epoch++;const{ready:a,pending:n,blocked:l}=this._partition(o),c=new Map,h=i?Math.max(0,Math.min(a.length,i-r)):a.length;for(let p=0;p<h;p++)c.set(a[p].uuid,a[p]);return this._commit({selectedAssets:c},c.size>0),this.lastClickedIndex=-1,this._gateRest(n,l,!1,{assets:o,fixed:new Set}),c.size}selectAllFolders(e){var n;if(!this._folderSelectionEnabled)return;const s=this.store.getState(),i=(n=s.config)==null?void 0:n.maxSelections,r=e.filter(l=>!s.disabledFolderIds.has(l.uuid)),o=new Map,a=i?Math.max(0,Math.min(r.length,i-s.selectedAssets.size)):r.length;for(let l=0;l<a;l++)o.set(r[l].uuid,r[l]);this.store.setState({selectedFolders:o})}clearSelection(){this._epoch++,this.store.setState({selectedAssets:new Map,selectedFolders:new Map,...this.store.getState().permissionBlocked?{permissionBlocked:!1}:{}}),this.lastClickedIndex=-1}getSelectedAssets(){return Array.from(this.store.getState().selectedAssets.values())}getSelectedFolders(){return Array.from(this.store.getState().selectedFolders.values())}}const Pc="https://api.filerobot.com",Mc=3e4,Ic=2,Dc=400;function Rc(t){return t===404||t===408||t===429||t>=500}const zc=t=>new Promise(e=>setTimeout(e,t));function rn(t,e){return`${(e||Pc).replace(/\/+$/,"")}/${t}`}async function Nc(t,e,s,i={}){const r=`${rn(t,s)}/key/${encodeURIComponent(e)}`,o=i.retries??Ic,a=i.retryDelayMs??Dc;let n=new Error("SASS key exchange failed");for(let l=0;l<=o;l++){l>0&&await zc(a*l);const c=new AbortController,h=setTimeout(()=>c.abort(),Mc);try{const u=await fetch(r,{signal:c.signal,cache:"no-store"});if(clearTimeout(h),!u.ok){if(n=new Error(`SASS key exchange failed (HTTP ${u.status})`),Rc(u.status)&&l<o)continue;throw n}const p=await u.json();if(p.status==="error")throw new Error(`SASS key exchange failed: ${p.msg||"Unknown error"}`);return p.key}catch(u){if(clearTimeout(h),u instanceof DOMException&&u.name==="AbortError")throw new Error("SASS key exchange timed out");if(u instanceof TypeError&&l<o){n=u;continue}throw u}}throw n}function ta(t,e){const s={};switch(t.mode){case"security-template":if(!e)throw new Error("[dam-core] Cannot build auth headers for security-template mode: SASS key exchange has not been performed. Call resolveAuth() first, or use sass-key mode.");s["X-Filerobot-Key"]=e;break;case"sass-key":s["X-Filerobot-Key"]=t.sassKey;break}return t.airboxPuid&&(s["X-Filerobot-Airbox-Puid"]=t.airboxPuid),s}function Uc(t){return t.mode==="securityTemplate"||t.mode==="sassKey"}function jc(t){return Uc(t)?t.mode==="securityTemplate"?{mode:"security-template",container:t.projectToken,securityTemplateId:t.securityTemplateKey,airboxPuid:t.airboxPuid}:{mode:"sass-key",container:t.projectToken,sassKey:t.sassKey,airboxPuid:t.airboxPuid}:t}async function sa(t,e){const s=jc(t),i=rn(s.container,e);if(s.mode==="security-template"){const r=await Nc(s.container,s.securityTemplateId,e);return{apiBase:i,headers:ta(s,r),sassKey:r}}return{apiBase:i,headers:ta(s)}}const Bc=3e4;class Nr extends Error{constructor(e,s,i){super(e),this.status=s,this.code=i,this.name="DamApiError"}}class Ur{constructor(e,s,i){this.baseUrl=`${e.apiBase}/v5`,this.headers=e.headers,this.auth=s,this.apiDomain=i}static async create(e,s){const i=await sa(e,s);return new Ur(i,e,s)}get(e,s){return this.send(this.buildUrl(e,s),{method:"GET"})}post(e,s){return this.sendJson("POST",e,s)}put(e,s){return this.sendJson("PUT",e,s)}delete(e,s){return this.sendJson("DELETE",e,s)}query(e,s,i){return this.send(this.buildUrl(e,s),{method:"QUERY",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)})}buildUrl(e,s){const i=new URL(`${this.baseUrl}${e}`);if(s)for(const[r,o]of Object.entries(s))o!=null&&i.searchParams.set(r,Array.isArray(o)?o.join(","):String(o));return i}absoluteUrl(e){return`${this.baseUrl}${e}`}get authKey(){return this.headers["X-Filerobot-Key"]}sendJson(e,s,i){return this.send(new URL(`${this.baseUrl}${s}`),{method:e,headers:{"Content-Type":"application/json"},body:i===void 0?void 0:JSON.stringify(i)})}async send(e,s,i=!1){var a;const r=new AbortController,o=setTimeout(()=>r.abort(),Bc);try{const n=await fetch(e.toString(),{...s,headers:{...this.headers,...s.headers},signal:r.signal});if(clearTimeout(o),n.status===401&&!i&&((a=this.auth)==null?void 0:a.mode)==="security-template"){const h=await sa(this.auth,this.apiDomain);return this.headers=h.headers,this.send(e,s,!0)}if(!n.ok){let h=`API error: ${n.status} ${n.statusText}`,u;try{const p=await n.json();p!=null&&p.msg&&(h=`API error: ${n.status} - ${p.msg}`),typeof(p==null?void 0:p.code)=="string"&&(u=p.code)}catch{}throw new Nr(h,n.status,u)}if(n.status===204)return;const l=await n.text();if(!l)return;const c=JSON.parse(l);if((c==null?void 0:c.status)==="error")throw new Error(`API error: ${c.msg||"Unknown error"}`);return c}catch(n){throw clearTimeout(o),n instanceof DOMException&&n.name==="AbortError"?new Error("API request timed out"):n}}}function on(t){const e=t.path??t.name,s=e.replace(/\/[^/]*$/,"")||"/";return{uuid:t.uuid,name:t.name.split("/").pop()||t.name,path:e,parentPath:s,createdAt:t.created_at,modifiedAt:t.modified_at}}async function ia(t,e={}){const s=e.sortBy??"name",i=e.sortDirection??"asc";return((await t.get("/folders",{folder:e.folderPath??"/",recursive:e.recursive??0,limit:e.limit??1e3,offset:e.offset??0,q:e.q,sort:`${s}:${i}`})).folders??[]).map(on)}async function an(t,e,s){const i=s.replace(/\/+$/,""),r=i?`${i}/${e}`:`/${e}`,o=await t.post("/folders",{name:r});if(o.status!=="success"||!o.folder)throw new Error(o.msg||"Failed to create folder");return on(o.folder)}const Vc={name:t=>t.name,mimeType:t=>t.type,bytes:t=>{var e;return(e=t.size)==null?void 0:e.bytes},createdAt:t=>t.created_at,modifiedAt:t=>t.modified_at};function Kc(t,e){let s=null;const i=r=>{for(const[o,a]of r){const[n,l]=JSON.parse(o),c=h=>e(h.folder,n,l).then(h.resolve,h.reject);if(a.length===1){c(a[0]);continue}t(a.map(h=>h.folder),n,l).then(h=>{a.every(p=>{var g;return(((g=h.get(p.folder))==null?void 0:g.length)??1/0)<=l})?a.forEach(p=>p.resolve(h.get(p.folder))):a.forEach(c)},()=>a.forEach(c))}};return(r,o,a)=>new Promise((n,l)=>{if(!s){const u=new Map;s=u,queueMicrotask(()=>{s=null,i(u)})}const c=JSON.stringify([o,a]),h=s.get(c)??[];h.push({folder:r,resolve:n,reject:l}),s.set(c,h)})}const qc=t=>{var s;const e=(s=t.folder)==null?void 0:s.name;return typeof e=="string"?e:void 0};function Hc(t,e,s=qc){const i=new Map(e.map(o=>[o,[]])),r=e.map(o=>({folder:o,prefix:o.replace(/\/+$/,"")}));for(const o of t){const a=s(o);if(!a)return null;const n=r.find(({prefix:l})=>a===l||a.startsWith(`${l}/`));if(!n)return null;i.get(n.folder).push(o)}return i}let Gc;const Yc=()=>Gc??(Gc=new Intl.Collator("en",{sensitivity:"base",ignorePunctuation:!0})),$t=t=>t&&Date.parse(t)||0,ra={name:t=>(e,s)=>Yc().compare(t.name(e)??"",t.name(s)??""),size:t=>(e,s)=>(t.bytes(e)??0)-(t.bytes(s)??0),type:t=>(e,s)=>(t.mimeType(e)??"").localeCompare(t.mimeType(s)??""),modified_at:t=>(e,s)=>$t(t.modifiedAt(e))-$t(t.modifiedAt(s)),updated_at:t=>(e,s)=>$t(t.modifiedAt(e))-$t(t.modifiedAt(s)),created_at:t=>(e,s)=>$t(t.createdAt(e))-$t(t.createdAt(s)),uploaded:t=>(e,s)=>$t(t.createdAt(e))-$t(t.createdAt(s)),relevance:null,title:null,color:null,files_count_recursive:null,files_size_recursive:null};function oa(t,e,s){const i=Object.hasOwn(ra,t)?ra[t]:null;if(!i)return()=>0;const r=i(s);return e==="asc"?r:(o,a)=>r(a,o)}function Qc(t,e,s){return s?oa(t,e,s):oa(t,e,Vc)}class Wc{constructor(e,s,i){this.folder=e,this.fetchPage=s,this.pageSize=i,this.items=[],this.exhausted=!1,this.nextOffset=0,this.pending=null}loadMore(){return this.exhausted?Promise.resolve():(this.pending||(this.pending=(async()=>{const e=await this.fetchPage(this.folder,this.nextOffset,this.pageSize);this.nextOffset+=this.pageSize,e.length<this.pageSize&&(this.exhausted=!0),this.items.push(...e)})().finally(()=>{this.pending=null})),this.pending)}}class Xc{constructor(e=30){this.maxEntries=e,this.listings=new Map}get(e,s,i,r){const o=JSON.stringify([e,s,r]);let a=this.listings.get(o);for(a?this.listings.delete(o):a=new Wc(e,i,r),this.listings.set(o,a);this.listings.size>this.maxEntries;)this.listings.delete(this.listings.keys().next().value);return a}get size(){return this.listings.size}clear(){this.listings.clear()}}class Jc{constructor(e,s){this.compare=s,this.seen=new Set,this.queue=Promise.resolve(),this.cursors=e.map(i=>({listing:i,pos:0,taken:0}))}get hasMore(){return this.cursors.some(e=>e.pos<e.listing.items.length||!e.listing.exhausted)}next(e){const s=this.queue.then(()=>this.take(e));return this.queue=s.catch(()=>{}),s}async take(e){const s=[];for(;s.length<e;){try{await this.loadDrainedFolders()}catch(o){if(s.length>0)return s;throw o}let i=null;for(const o of this.cursors){if(o.pos>=o.listing.items.length)continue;if(!i){i=o;continue}const a=this.compare(o.listing.items[o.pos],i.listing.items[i.pos]);(a<0||a===0&&o.taken<i.taken)&&(i=o)}if(!i)break;const r=i.listing.items[i.pos++];i.taken++,!this.seen.has(r.uuid)&&(this.seen.add(r.uuid),s.push(r))}return s}async loadDrainedFolders(){const e=this.cursors.filter(s=>s.pos>=s.listing.items.length&&!s.listing.exhausted);e.length!==0&&await Promise.all(e.map(s=>s.listing.loadMore()))}}const mt="filerobot.com",Fi=`assets.${mt}`,nn=`preview.${mt}`,$="https://scaleflex.cloudimg.io/v7/assets/file-types/v3/",Zc=["vh","ci_url_encoded","secret_key","ci_seal","force_download"],ln=[...Zc,"tl_px","br_px","r","flip","force_format","q"],ed=["aspect_ratio","gravity"],td=["w","h","width","height","func","org_if_sml"];let aa=!1;const sd=/(^|\.)(filerobot\.com|filerobot\.io|cloudimg\.io)$/i;function id(t,e){return t==="r"&&Number(e)%90!==0}function cn(t){if(!t.p)return null;const e={size:[],serveOriginal:[],framing:[],unverified:[]};for(const[s,i]of Object.entries(t))s==="p"||ln.includes(s)&&!id(s,i)||(s==="download"||s==="func"&&i==="proxy"?e.serveOriginal.push(s):td.includes(s)?e.size.push(s):ed.includes(s)?e.framing.push(s):e.unverified.push(s));return Object.values(e).some(s=>s.length)?e:null}const na={size:"the preset owns the size (the CDN ignores a width and stretches with a height); drop the size",serveOriginal:"the CDN drops the preset and serves the original",framing:"it frames differently there; put it on a layer above the preset",unverified:"not verified with a preset, the result depends on the preset's definition"};function dn(t){return Object.keys(na).filter(e=>t[e].length).map(e=>`${t[e].join(", ")} next to the preset (p=): ${na[e]}`).join("; ")}function rd(t,e){if(aa||!sd.test(e))return;const s=cn(Object.fromEntries(t));s&&(aa=!0,console.warn(`[dam-core] setUrlParams(): ${dn(s)}. Only ${ln.join(", ")} may sit next to a preset. Repair the URL with fixCdnParamsUrl(url, ctx). (Shown once.)`))}function ye(t,e){if(!t)return t??"";let s;try{s=new URL(t)}catch{return t}if(s.protocol!=="https:"&&s.protocol!=="http:")return t;let i=!1;for(const[r,o]of Object.entries(e)){if(o==null||o===!1){s.searchParams.has(r)&&(s.searchParams.delete(r),i=!0);continue}const a=o===!0?"1":String(o),n=s.searchParams.getAll(r);(n.length!==1||n[0]!==a)&&(s.searchParams.set(r,a),i=!0)}return i?(rd(s.searchParams,s.hostname),od(s.toString())):t}function od(t){return t.replace(/([?&])%24/g,"$1$")}function Zt(t){return t.startsWith("data:")||t.startsWith("blob:")}const Ti=/^(https?):\/\/([^/?#]+)([^?#]*)(\?[^#]*)?(#.*)?$/i,la=/^[\w-]+$/,ad=/^\/v7(?=\/)/i,nd=new Set(["api","www","assets","preview"]),ld=/^(?!scaleflex\.)[\w-]+\.(?:filerobot\.io|cloudimg\.io)$/i,cd=/(^|\.)(filerobot\.com|filerobot\.io|cloudimg\.io)$/i,ca=/^\/https?%3A/i,hn=t=>t.replace(ad,"");function pn(t){try{return decodeURIComponent(t)}catch{return t}}function dd(t,e){return!!e&&t.toLowerCase()===e.toLowerCase()}function bs(t,e={}){const s=Ti.exec(t.trim());if(!s)return null;const i=s[2].toLowerCase(),r=s[3]??"",o=s[4]??"",a=s[5]??"",n=h=>{const u=r.length>1?pn(r.slice(1)):"",p=u?bs(u,e):null;return{kind:h,host:i,token:(p==null?void 0:p.token)??null,path:r,search:o,hash:a,inner:u,innerMatch:p}};if(i===Fi){if(ca.test(r))return n("assets-wrapped");const[,h,u]=/^\/([^/]+)(\/.+)$/.exec(r)??[];return!h||!la.test(h)?null:{kind:"assets",host:i,token:h,path:u,search:o,hash:a}}if(i===nn)return n("preview");let l=null,c=null;if(i.endsWith(`.${mt}`)){const h=i.slice(0,-(mt.length+1));if(!la.test(h)||nd.has(h))return null;l="token",c=h}else dd(i,e.containerCdn)?(l="cname",c=e.containerToken??null):e.containerToken&&ld.test(i)&&i.split(".")[0]===e.containerToken.toLowerCase()&&(l="legacy",c=e.containerToken);return l?ca.test(r)?n(l):{kind:l,host:i,token:c,path:r,search:o,hash:a}:null}function hd(t){return cd.test(t)}function pd(t){var e;return((e=/^(?:https?:\/\/)?([^/?#]+)/i.exec((t==null?void 0:t.trim())??""))==null?void 0:e[1])??null}const ud=/^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:\.[a-z0-9]+)?$/i,fd=/^(1f[A-Za-z0-9]{16,23})(?:_([A-Za-z0-9]+))?$/;function jr(t,e){if(!t||Zt(t))return null;const s=bs(t,e);if(!s)return null;if(s.inner!==void 0)return s.inner?jr(s.inner,e):null;const i=pn(hn(s.path))||"/",r=i.split("/").filter(Boolean),{token:o}=s,a=r.length>=2?fd.exec(r[0]):null;if(a)return{kind:"permalink",token:o,permalinkId:a[1],...a[2]?{permalinkSuffix:a[2]}:{},filename:r.slice(1).join("/")};for(let n=r.length-1;n>=0;n--){const l=ud.exec(r[n]);if(l)return{kind:"uuid",token:o,uuid:l[1].toLowerCase(),path:i}}return{kind:"path",token:o,path:i}}function gd(t,e){var i;if(!t)return!1;if(Zt(t))return!!(e!=null&&e.allowInline);const s=bs(t,e);return s?e!=null&&e.containerToken?((i=s.token)==null?void 0:i.toLowerCase())===e.containerToken.toLowerCase():!0:!1}function Xe(t,e){if(!t)return"";if(Zt(t))return t;const s=bs(t,e);if(!s)return t;const i=`${s.search}${s.hash}`,r=e.containerToken?`https://${e.containerToken}.${mt}`:null;switch(s.kind){case"assets":return`https://${s.token}.${mt}${hn(s.path)}${i}`;case"assets-wrapped":case"legacy":case"cname":return r?`${r}${s.path}${i}`:t;default:return t}}function un(t,e,s={}){return!t||!e?t??"":gd(t,s)?ye(t,{secret_key:e}):t}function Oi(t,e){const{containerToken:s,containerCdn:i}=e;if(!t||!s||!i)return t??"";const r=`https://${s}.${mt}`;return t.startsWith(`${r}/`)?`https://${i}${t.slice(r.length)}`:t}let da=!1;function md(t,e,s){s||da||!t.startsWith(`https://${Fi}/`)||(da=!0,console.warn(`[dam-core] ${e}() returned an ${Fi} URL. These URLs are internal (Hub only) and must never be used on public surfaces (Portals, widgets, asset picker). Use formatToCdnUrl() / getFilePresentation() instead, or pass { internal: true } from an internal surface. (Shown once.)`))}function fn(t,e={},s={}){if(!t||Zt(t)||!Ti.test(t))return t??"";const r=`https://${s.forceAssetsHost?Fi:e.containerCdn||(e.containerToken?`${e.containerToken}.${mt}`:nn)}/${encodeURIComponent(t)}?ci_url_encoded=1`;return md(r,"wrapUrl",s.internal),r}function yr(t,e={}){if(!t||Zt(t))return null;const s=bs(t,e);if(!(s!=null&&s.inner)||!/^https?:\/\//i.test(s.inner))return null;const i=new URLSearchParams(s.search);return i.get("ci_url_encoded")!=="1"?null:(i.delete("ci_url_encoded"),{url:s.inner,cdnParams:Object.fromEntries(i)})}function gn(t,e){const s=[];let i=t;for(let r=yr(i,e);r;r=yr(i,e))s.unshift(r.cdnParams),i=r.url;return{base:i,wrappers:s}}function Br(t,e={}){if(!t||Zt(t))return[];const{base:s,wrappers:i}=gn(t,e);let r;try{r=new URL(s).searchParams}catch{return[]}return[Object.fromEntries(r),...i]}function Vr(t,e,s={},i={}){const{maxLayers:r,strict:o,...a}=i,n=vd(t,e,s,a);if(!n)return t??"";const l=$d(n.cdnLayers,_d(r));if(!l.length)return n.url;if(o)return console.error(`[dam-core] setCdnParams(): ${l.map(c=>c.message).join("; ")}. The URL was left unchanged (strict).`),t;for(const c of l)xd(`setCdnParams:${c.kind}`,`[dam-core] setCdnParams(): ${c.message}. The URL was built as asked. (Shown once.)`);return n.url}function vd(t,e,s,i){if(!t||Zt(t))return null;const r=gn(t,s),o=Ti.exec(r.base);if(!o)return null;const{clearExisting:a,...n}=i,l=!bs(r.base,s),c=a&&!l?`${o[1]}://${o[2]}${o[3]??""}${o[5]??""}`:r.base,h=a?[]:r.wrappers,u=[],p=Math.max(h.length,e.length-1);for(let b=0;b<p;b++){const x=kd(h[b]??{},e[b+1]??{});(Object.keys(x).length||b===0&&l)&&u.push(x)}let g=ye(c,e[0]??{});const v=Ti.test(g)?Object.fromEntries(new URL(g).searchParams):{};for(const b of u)g=ye(fn(g,s,n),b);return{url:g,cdnLayers:l?u:[v,...u]}}const bd=2;function _d(t){return Number.isFinite(t)?Math.max(1,Math.floor(t)):bd}const ha=new Set;function xd(t,e){ha.has(t)||(ha.add(t),console.warn(e))}function yd(t){const e=[];return t.forEach((s,i)=>{i>0&&"vh"in s&&e.push({kind:"vh",layer:i,key:"vh"}),i>0&&s.func==="proxy"&&e.push({kind:"serve-original",layer:i,key:"func"}),i>0&&"download"in s&&e.push({kind:"serve-original",layer:i,key:"download"}),i<t.length-1&&"force_download"in s&&e.push({kind:"force_download",layer:i,key:"force_download"})}),e}const wd={vh:"vh= on a wrapper layer (the file version belongs on the inner layer only)","serve-original":"func=proxy / download= on a wrapper layer (the CDN answers 404 there)",force_download:"force_download= on an inner layer (it only works on the outermost layer)"};function $d(t,e){const s=[];t.length>e&&s.push({kind:"layers",message:`${t.length} layers, more than maxLayers (${e}): the CDN renders up to 3 reliably and 4+ mostly fail with a 404`}),t.forEach((i,r)=>{const o=cn(i);o&&s.push({kind:"preset",message:`layer ${r}: ${dn(o)}`})});for(const i of new Set(yd(t).map(r=>r.kind)))s.push({kind:i,message:wd[i]});return s}function kd(t,e){const s={};for(const[i,r]of Object.entries(t))r!=null&&r!==!1&&(s[i]=String(r));for(const[i,r]of Object.entries(e))r==null||r===!1?delete s[i]:s[i]=r===!0?"1":String(r);return s}function Kr(t){var s;const e=typeof t=="string"?t:(s=t==null?void 0:t.in_cdn)==null?void 0:s.actual;return typeof e=="string"&&e.startsWith("public")}const At=[];function Sd(t){const e={...t};return At.push(e),()=>{const s=At.indexOf(e);s>=0&&At.splice(s,1)}}function Cd(t){return(typeof t=="function"?t():t)||null}function Ad(t){return/^https?:\/\/[^/?#]+\/\.internal\//i.test(t)}function mn(t){const e=/^https?:\/\/([^/?#]+)/i.exec(t);return e?e[1].toLowerCase():null}function vn(t,e){for(let i=At.length-1;i>=0;i--){const r=At[i];if(t===`${r.containerToken.toLowerCase()}.${mt}`)return{registration:r,containerCdn:r.containerCdn??null};if(r.containerCdn&&t===r.containerCdn.toLowerCase())return{registration:r,containerCdn:r.containerCdn}}const s=new Set(At.map(i=>i.containerToken));return e&&t===e.toLowerCase()&&s.size===1?{registration:At[At.length-1],containerCdn:e}:null}function bn(t,e={}){if(!t||e.isPublic||Ad(t))return t??"";const s=mn(t);if(!s)return t;const i=vn(s,e.containerCdn);return i?un(t,Cd(i.registration.secretKey),{containerCdn:i.containerCdn}):t}function wr(t,e={}){if(!t)return t??"";const s=mn(t);if(!s)return t;const i=vn(s,e.containerCdn);return i?Xe(t,{containerToken:i.registration.containerToken,containerCdn:i.containerCdn}):t}function Ed(){let t=0,e=!0,s=null,i=null;const r=()=>{i==null||i(),i=e&&s?Sd(s):null};return{start:()=>(s=null,r(),++t),set(o,a){o===t&&(s=a,r())},connect(){e=!0,r()},disconnect(){e=!1,r()}}}async function Fd(t){return(await t.get("/labels")).labels??[]}function Td(t){return Array.isArray(t)?t.map(e=>typeof e=="string"?{name:e}:e&&typeof e.name=="string"?{name:e.name,desc:e.desc}:null).filter(e=>e!==null):[]}async function pa(t){var i,r,o;const e=await t.get("/settings"),s=(e==null?void 0:e.presets)??((i=e==null?void 0:e.cloudimg)==null?void 0:i.presets)??((o=(r=e==null?void 0:e.settings)==null?void 0:r.cloudimg)==null?void 0:o.presets)??void 0;return Td(s)}const Od=["cdn_permalink"],_n={created_at:"created_at",modified_at:"modified_at",name:"name",size:"size",type:"type"};function xn(t){let e=t.fields??Od;t.permalinksEnabled||(e=e.filter(a=>a!=="cdn_permalink"));const s={offset:t.offset??0,limit:t.limit??100,format:"json,regvar:api,select:internal",preview:2301,recursive:t.recursive??1};e.length>0&&(s.fields=e);const i=t.sort_by??"created_at",r=t.sort_direction??"desc";s.sort=`${_n[i]||i}:${r}`,t.folder&&(s.folder=t.folder);const o=[];return t.search&&!t.with_ai&&o.push(t.search),t.q&&o.push(t.q),o.length>0&&(s.q=o.join(" ")),t.with_ai&&(s.with_ai=!0,t.ai_query&&(s.ai_query=t.ai_query),t.ai_lang&&(s.ai_lang=t.ai_lang)),t.collection_uuid&&(s.collection_uuid=t.collection_uuid),t.f64&&(s.f64=t.f64),s}function kt(t,e){return t.get("/files",xn(e))}function Ld(t,e){const{foldersUuids:s,...i}=e;return t.query("/files",xn(i),{folders_uuids:s})}function li(t,e){const s={recursive:e.recursive??1};e.folder&&(s.folder=e.folder);const i=[];return e.search&&!e.with_ai&&i.push(e.search),e.q&&i.push(e.q),i.length>0&&(s.q=i.join(" ")),e.with_ai&&(s.with_ai=!0,e.ai_query&&(s.ai_query=e.ai_query),e.ai_lang&&(s.ai_lang=e.ai_lang)),e.collection_uuid&&(s.collection_uuid=e.collection_uuid),e.f64&&(s.f64=e.f64),t.get("/files/stats",s)}function Pd(t,e){return t.query("/folders/stats",e.q?{q:e.q}:void 0,{folders_uuids:e.foldersUuids})}function Md(t,e){const s={};return e.folder&&e.folder!=="/"&&(s.folder=e.folder),e.q&&(s.q=e.q),t.get("/folders/stats",s)}function ir(t,e={}){const s={recursive:e.recursive??0,folder:e.folderPath??"/",limit:e.limit??1e3,offset:e.offset??0};e.q&&(s.q=e.q);const i=e.sort_by??"created_at",r=e.sort_direction??"asc";return s.sort=`${_n[i]||i}:${r}`,t.get("/folders",s)}async function ua(t,e){return e.length===0?{}:(await t.post("/folders/previews",{folders:e})).folders||{}}const Id={excellent:90,good:75,fair:60},Dd={webp:"awebp,webp",gif:"agif,gif"};function Hi(t,{preset:e=!1}={}){const s={},i=!e&&!!(t.width||t.height);return i&&t.width&&(s.w=t.width),i&&t.height&&(s.h=t.height),t.quality!=null&&t.format!=="png"&&(s.q=t.quality),t.format&&(s.force_format=Dd[t.format]??t.format),t.fit&&i&&(s.func=t.fit),t.noUpscale&&i&&(s.org_if_sml=1),t.downloadAs&&(s.force_download=Rd(t.downloadAs,t.format)),Object.keys(s).length&&(s.download=null),s}function Rd(t,e){if(!e)return t;const s=e==="jpeg"?"jpg":e;return`${t.replace(/\.[^./\\]+$/,"")||t}.${s}`}function zd(t,e,s={}){const i=Br(t,s),r=Hi(e,{preset:i.some(a=>a.p)});if(i.length<2||!Object.keys(r).length)return ye(t,r);const o=i.map(()=>({}));return o[o.length-1]=r,Vr(t,o,s)}const Nd='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path d="M24 4 42 14v20L24 44 6 34V14z" fill="#eef2ff" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/><path d="M24 4 42 14 24 24 6 14z" fill="#c7d2fe" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/><path d="M24 24v20M24 24 6 14M24 24 42 14" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/></svg>',ht=`data:image/svg+xml,${encodeURIComponent(Nd)}`,gi={_default:$+"GENERIC.svg?vh=9a518a",png:$+"PNG.svg?vh=96cd9a",jpg:$+"JPG.svg?vh=06e819",jpg2:$+"JPG2.svg?vh=f0eb7f",jpeg:$+"JPEG.svg?vh=6a65e9",gif:$+"GIF.svg?vh=c3c2c3",bmp:$+"BMP.svg?vh=d2243a",webp:$+"WEBP.svg?vh=fedd74",svg:$+"SVG.svg?vh=a15e46",tiff:$+"TIFF.svg?vh=1f30c3",tif:$+"TIF.svg?vh=b383c9",heic:$+"HEIC.svg?vh=84adfe",avif:$+"AVIF.svg?vh=536b30",ico:$+"ICO.svg?vh=79063d",psd:$+"PSD.svg?vh=be6140",psb:$+"PSB.svg?vh=678646",ai:$+"AI.svg?vh=84b254",dwg:$+"DWG.svg?vh=971fb3",mp4:$+"MP4.svg?vh=42f175",webm:$+"WEBM.svg?vh=26a84a",avi:$+"AVI.svg?vh=d22ba8",mpeg:$+"MPEG.svg?vh=ba93bb",ogv:$+"OGV.svg?vh=74d453","3gp":$+"3GP.svg?vh=f0d388","3g2":$+"3G2.svg?vh=04c652",swf:$+"SWF.svg?vh=3955e2",fla:$+"FLA.svg?vh=daf585",m3u8:$+"M3U8.svg?vh=7d5e62",mp3:$+"MP3.svg?vh=66bbef",wav:$+"WAV.svg?vh=d7a7d5",aac:$+"AAC.svg?vh=07f3f9",oga:$+"OGA.svg?vh=a5c622",opus:$+"OPUS.svg?vh=9548b1",weba:$+"WEBA.svg?vh=4dcf70",mid:$+"MID.svg?vh=3f0e29",midi:$+"MIDI.svg?vh=9fedec",cda:$+"CDA.svg?vh=85b83b",pdf:$+"PDF.svg?vh=18c5f7",doc:$+"DOC.svg?vh=d1b47c",docx:$+"DOCX.svg?vh=1eb6b0",txt:$+"TXT.svg?vh=307979",rtf:$+"RTF.svg?vh=978c5f",xls:$+"XLS.svg?vh=13b5f7",xlsx:$+"XLSX.svg?vh=79d64a",ppt:$+"PPT.svg?vh=4ee29b",pptx:$+"PPTX.svg?vh=8b1568",pps:$+"PPT.svg?vh=4ee29b",csv:$+"CSV.svg?vh=4add78",tsv:$+"TSV.svg?vh=800a87",ssv:$+"SSV.svg?vh=f930c4",psv:$+"PSV.svg?vh=de269f",odt:$+"ODT.svg?vh=940781",ods:$+"ODS.svg?vh=9fbe9a",odp:$+"ODP.svg?vh=bf892d",dbf:$+"DBF.svg?vh=457bd4",vsd:$+"VSD.svg?vh=8a9ccb",abw:$+"ABW.svg?vh=313dc7",epub:$+"EPUB.svg?vh=15263d",azw:$+"AZW.svg?vh=a018b1",ics:$+"ICS.svg?vh=909f63",ogx:$+"OGX.svg?vh=f694d2",zip:$+"ZIP.svg?vh=84f98b",rar:$+"RAR.svg?vh=1d6423","7z":$+"7Z.svg?vh=e007e5",tar:$+"TAR.svg?vh=603aed",gz:$+"GZ.svg?vh=de13f7",bz:$+"BZ.svg?vh=0374ff",bz2:$+"BZ2.svg?vh=e14294",arc:$+"ARC.svg?vh=942fad",jar:$+"JAR.svg?vh=149796",mpkg:$+"MPKG.svg?vh=dea655",ttf:$+"TTF.svg?vh=d2e2c1",otf:$+"OTF.svg?vh=c904fd",woff:$+"WOFF.svg?vh=4b8177",woff2:$+"WOFF2.svg?vh=b532d3",eot:$+"EOT.svg?vh=a54980",js:$+"JS.svg?vh=524691",mjs:$+"MJS.svg?vh=d57921",ts:$+"TS.svg?vh=9af3ae",css:$+"CSS.svg?vh=287863",html:$+"HTML.svg?vh=fa7a87",htm:$+"HTM.svg?vh=21323d",xhtml:$+"XHTML.svg?vh=e6d6a9",xul:$+"XUL.svg?vh=6c9c71",json:$+"JSON.svg?vh=104c9e",jsonld:$+"JSONLD.svg?vh=f30c0f",xml:$+"XML.svg?vh=7f7194",php:$+"PHP.svg?vh=503e36",sh:$+"SH.svg?vh=3b820e",csh:$+"CSH.svg?vh=08c0cc",exe:$+"EXE.svg?vh=ccca53",iso:$+"ISO.svg?vh=064b8f",bin:$+"BIN.svg?vh=1e9618",glb:ht,gltf:ht,obj:ht,fbx:ht,stl:ht,usdz:ht,ply:ht,"3ds":ht,dae:ht};function Jg(){return gi._default}const Ud={"image/svg+xml":"svg","image/vnd.adobe.photoshop":"psd","video/quicktime":"mp4","video/x-msvideo":"avi","audio/mpeg":"mp3","audio/x-wav":"wav","audio/wave":"wav","audio/ogg":"oga","video/ogg":"ogv","application/msword":"doc","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx","application/vnd.ms-excel":"xls","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":"xlsx","application/vnd.ms-powerpoint":"ppt","application/vnd.openxmlformats-officedocument.presentationml.presentation":"pptx","application/vnd.oasis.opendocument.text":"odt","application/vnd.oasis.opendocument.spreadsheet":"ods","application/vnd.oasis.opendocument.presentation":"odp","application/epub+zip":"epub","application/x-zip-compressed":"zip","application/x-7z-compressed":"7z","application/x-rar-compressed":"rar","application/vnd.rar":"rar","application/gzip":"gz","application/x-tar":"tar","application/ld+json":"jsonld","application/xhtml+xml":"xhtml","text/plain":"txt","text/javascript":"js","application/javascript":"js","text/calendar":"ics","font/sfnt":"ttf"};function jd(t){const e=(t??"").split(";")[0].trim().toLowerCase();return e.includes("/")?Ud[e]??e.split("/")[1]:""}function Ge(t,e){const s=((t==null?void 0:t.split(".").pop())||"").toLowerCase();return gi[s]||gi[jd(e)]||gi._default}function Bd(t){return t?ye(t,{w:600,force_format:"webp,jpeg",doc_page:1,bypass_process_proxy:1,func:null}):""}const Vd=8e8,Kd=new Set("dng cr2 cr3 crw nef nrw arw sr2 srf orf raw rw2 raf pef srw x3f erf mrw 3fr dcr kdc".split(" ")),qd=new Set("x-adobe-dng x-canon-cr2 x-canon-cr3 x-canon-crw x-nikon-nef x-nikon-nrw x-sony-arw x-sony-sr2 x-sony-srf x-olympus-orf x-panasonic-raw x-panasonic-rw2 x-fuji-raf x-pentax-pef x-samsung-srw x-sigma-x3f x-epson-erf x-minolta-mrw x-hasselblad-3fr x-kodak-dcr x-kodak-kdc".split(" ").map(t=>`image/${t}`)),Hd=new Set("jpg jpeg png gif webp svg avif bmp tif tiff heic heif ico psd".split(" ")),Gd=new Set("mp4 webm mov m4v avi mkv ogv".split(" ")),Yd="fdt",Qd="text/xml+sfxtemplate";function yn(t){const e=(t.mime??"").toLowerCase(),s=(t.name.split(".").pop()??"").toLowerCase();return e===Qd||s===Yd}function Wd(t){const e=(t.mime??"").toLowerCase(),s=(t.name.split(".").pop()??"").toLowerCase(),i=!e.includes("/");return qd.has(e)||Kd.has(s)?"raw":yn(t)?"image":e.includes("pdf")||i&&s==="pdf"?"pdf":i&&Hd.has(s)?"image":i&&Gd.has(s)?"video":e.startsWith("image")?"image":e.startsWith("video")?"video":"other"}const Ut=(...t)=>t.find(e=>!!e)??"",Xd=new Set(["w","h","q","dpr","func","gravity","force_format"]);function Jd(t,e){if(!t||!e)return t;const s=e.replace(/^\?/,"").split("&").filter(i=>{if(!i)return!1;const r=i.split("=")[0];let o=r;try{o=decodeURIComponent(r)}catch{}return!Xd.has(o)});return s.length?`${t}${t.includes("?")?"&":"?"}${s.join("&")}`:t}function wn(t,e,s={}){const{thumbnailWidth:i=240,thumbnailFunc:r="bound"}=s,o=t.isPublic?null:s.secretKey,a=Ut(t.cdnPermalinkUrl,t.cdnUrl),n=a?un(Xe(a,e),o,e):"",l=yn(t)?Jd(n,t.templateQuery):n,c=t.thumbnailUrl??"",h=t.previewUrl??"",u=t.videoThumbnailUrl??"";let p,g;switch(Wd(t)){case"raw":{const b=l?ye(l,{w:i,func:r}):"";p=g=Ut(h,c,b);break}case"image":{const b=l?ye(l,{w:i,func:r}):"";p=Ut(c,h,b),g=Ut(l,h,c);break}case"video":p=g=Ut(u,c,h);break;case"pdf":{const b=l?ye(Bd(l),{w:i}):"";p=g=Ut(c,h,b);break}default:p=g=Ut(c,h)}const v=(t.size??0)>Vd;return{imageUrl:g,thumbnailUrl:p,originalUrl:l,downloadUrl:(v||!l)&&t.publicUrl?t.publicUrl:l,iconUrl:Ge(t.name,t.mime)}}function Zd(t){const e=t.url;return typeof e=="object"&&e!==null}function $n(t){var s,i,r,o,a,n;if(!Zd(t))return{name:t.name,mime:t.fileType||t.type,size:t.size,isPublic:t.isPublic,cdnUrl:t.cdnUrl,thumbnailUrl:t.thumbnailUrl};const e=t.info??{};return{name:t.name,mime:t.mime||t.type,size:(s=t.size)==null?void 0:s.bytes,isPublic:t.visibility===void 0?void 0:Kr(t.visibility),cdnUrl:(i=t.url)==null?void 0:i.cdn,cdnPermalinkUrl:(r=t.url)==null?void 0:r.cdn_permalink,publicUrl:(o=t.url)==null?void 0:o.public,thumbnailUrl:e.thumbnail||e.image_thumbnail||((a=t.data)==null?void 0:a.thumbnail),previewUrl:e.preview,videoThumbnailUrl:e.video_thumbnail,templateQuery:(n=e.custom)==null?void 0:n.template_query}}function eh(t,e){let s;const i=((...r)=>{clearTimeout(s),s=setTimeout(()=>t(...r),e)});return i.cancel=()=>clearTimeout(s),i}const $r="folders";function rr(t){return t instanceof Nr&&t.code==="DIR_NOT_FOUND"}function ie(t){const e=(t??"").trim();return!e||e==="/"?"/":(e.startsWith("/")?e:`/${e}`).replace(/\/+$/,"")||"/"}function Li(t,e){return t==="/"?e!=="/":e.startsWith(`${t}/`)}function kn(t){const e=[...new Set(t.map(ie))];return e.filter(s=>!e.some(i=>i!==s&&Li(i,s)))}const th=new Set([void 0,"",":","="]);function Ds(t,e){const s=ie(t);return e.some(i=>i===s||Li(i,s))}function kr(t,e){return t.flatMap(s=>e.some(i=>i===s||Li(i,s))?[s]:e.filter(i=>Li(s,i)))}function sh(t,e="/"){const s=(t??[]).filter(i=>typeof i=="string"&&i.trim());return s.length===0?null:kn(kr(s.map(ie),[ie(e)]))}function Sr(t,e="/",s=null){var o;const i=((o=t==null?void 0:t.values)==null?void 0:o.filter(a=>typeof a=="string"&&a.trim()))??[];if(i.length===0)return s?s.length>0?s:null:[];if(!th.has(t==null?void 0:t.operator))return null;let r=kr(i.map(ie),[ie(e)]);return s&&(r=kr(r,s)),r.length===0?null:kn(r)}function ih(t,e,s){var r;if(!((r=t==null?void 0:t.values)!=null&&r.some(o=>typeof o=="string"&&o.trim())))return t;const i=Sr(t,e,s);return i?{...t,values:i}:t}function rh(t,e){return e[$r]??t[$r]}function mi(t){const e=ie(t);return e==="/"?"/":e.slice(e.lastIndexOf("/")+1)}class Cr extends Error{constructor(){super("Batch permission route unavailable"),this.name="BatchUnavailableError"}}const oh=150;class ah{constructor(e){this.getOptions=e,this._states=new Map,this._pending=new Map,this._high=[],this._low=[],this._activeSingles=0,this._activeBatches=0,this._flushTimer=null,this._noBatch=!1,this._generation=0,this._listeners=new Map,this._allListeners=new Set,this._attempts=new Map,this._observer=null,this._observed=new Map,this._dwellTimers=new Map}getState(e){return this._states.get(e)??"unknown"}tooltip(e){return this.getOptions().tooltip(e)}check(e,s){const i=this.getState(e);if(i==="allowed"||i==="blocked"||i==="error"&&s==="low")return Promise.resolve(i);const r=this._pending.get(e);if(r){if(s==="high"){const n=this._low.indexOf(e);n>=0&&(this._low.splice(n,1),this._high.push(e))}return r.promise}let o;const a=new Promise(n=>o=n);return this._pending.set(e,{promise:a,resolve:o}),(s==="high"?this._high:this._low).push(e),this._setState(e,"checking"),this._scheduleFlush(),a}dropLow(e){this._dropQueued(e,this._low)}cancel(e){for(const s of e)this._dropQueued(s,this._high),this._dropQueued(s,this._low)}_dropQueued(e,s){const i=s.indexOf(e);if(i<0)return;s.splice(i,1);const r=this._pending.get(e);this._pending.delete(e),this._states.delete(e),this._notify(e),r==null||r.resolve("unknown")}startAttempt(e){const s=this._attempts.get(e)??0;this._attempts.set(e,s+1),s===0&&this._notify(e)}endAttempt(e){const s=this._attempts.get(e);if(s){if(s>1){this._attempts.set(e,s-1);return}this._attempts.delete(e),this._notify(e)}}isAttempting(e){return this._attempts.has(e)}get attemptCount(){return this._attempts.size}subscribe(e,s){let i=this._listeners.get(e);return i||this._listeners.set(e,i=new Set),i.add(s),()=>{i.delete(s),i.size||this._listeners.delete(e)}}subscribeAll(e){return this._allListeners.add(e),()=>this._allListeners.delete(e)}observe(e,s){this._observed.get(e)!==s&&(this.unobserve(e),!(typeof IntersectionObserver>"u")&&(this._observer??(this._observer=new IntersectionObserver(i=>this._onIntersect(i))),this._observed.set(e,s),this._observer.observe(e)))}unobserve(e){var i;const s=this._observed.get(e);s!==void 0&&(this._observed.delete(e),(i=this._observer)==null||i.unobserve(e),this._clearDwell(e),this.dropLow(s))}_onIntersect(e){for(const s of e){const i=s.target,r=this._observed.get(i);if(r!==void 0)if(s.isIntersecting){if(this._dwellTimers.has(i))continue;this._dwellTimers.set(i,setTimeout(()=>{this._dwellTimers.delete(i),this.check(r,"low")},oh))}else this._clearDwell(i),this.dropLow(r)}}_clearDwell(e){const s=this._dwellTimers.get(e);s!==void 0&&(clearTimeout(s),this._dwellTimers.delete(e))}reset(){this._generation++;const e=[...this._pending.values()];this._states.clear(),this._pending.clear(),this._high=[],this._low=[],this._noBatch=!1,this._flushTimer&&clearTimeout(this._flushTimer),this._flushTimer=null,this._attempts.clear();for(const s of this._dwellTimers.values())clearTimeout(s);if(this._dwellTimers.clear(),this._observer){this._observer.disconnect();for(const s of this._observed.keys())this._observer.observe(s)}for(const s of this._listeners.values())s.forEach(i=>i());this._allListeners.forEach(s=>s()),e.forEach(s=>s.resolve("unknown"))}destroy(){var e;this.reset(),this._flushTimer&&clearTimeout(this._flushTimer),this._flushTimer=null,(e=this._observer)==null||e.disconnect(),this._observer=null,this._observed.clear(),this._listeners.clear(),this._allListeners.clear()}_scheduleFlush(){const e=this.getOptions().windowMs??0;if(e<=0){this._pump();return}this._flushTimer??(this._flushTimer=setTimeout(()=>{this._flushTimer=null,this._pump()},e))}_pump(){var i;const e=this.getOptions(),s=!!e.resolveBatch&&!this._noBatch&&(((i=e.canBatch)==null?void 0:i.call(e))??!0);for(;this._high.length||this._low.length;){const r=this._high.length+this._low.length;if(s&&r>=2){if(this._activeBatches>=Math.max(1,e.batchConcurrency??1))return;this._run(this._take(Math.max(1,e.batchSize)),!0)}else{if(this._activeSingles>=Math.max(1,e.concurrency))return;this._run(this._take(1),!1)}}}_take(e){const s=[];for(;s.length<e&&this._high.length;)s.push({uuid:this._high.shift(),high:!0});for(;s.length<e&&this._low.length;)s.push({uuid:this._low.shift(),high:!1});return s}async _run(e,s){const i=this._generation,{resolve:r,resolveBatch:o,required:a}=this.getOptions(),n=e.map(h=>h.uuid);s?this._activeBatches++:this._activeSingles++;let l=null,c=!1;try{l=await(s&&o?o:r)(n)}catch(h){c=s&&h instanceof Cr,l=null}if(s?this._activeBatches--:this._activeSingles--,i!==this._generation){this._pump();return}if(c){this._noBatch=!0,this._high.unshift(...e.filter(h=>h.high).map(h=>h.uuid)),this._low.unshift(...e.filter(h=>!h.high).map(h=>h.uuid)),this._pump();return}for(const h of n){const u=l==null?void 0:l[h],p=Array.isArray(u)?a.every(v=>u.includes(v))?"allowed":"blocked":"error",g=this._pending.get(h);this._pending.delete(h),this._setState(h,p),g==null||g.resolve(p)}this._pump()}_setState(e,s){this._states.get(e)!==s&&(this._states.set(e,s),this._notify(e))}_notify(e){var s;(s=this._listeners.get(e))==null||s.forEach(i=>i()),this._allListeners.forEach(i=>i())}}const Ar=100,nh=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,or=new Set;function lh(t){let e=null;const s=async r=>{const o=await t(),a={};return o&&await Promise.all(r.filter(fa).map(async n=>{try{const l=await o.get(`/file/${encodeURIComponent(n)}/permissions`),c=ga(l==null?void 0:l.permissions);c&&(a[n]=c)}catch{}})),a};return{resolve:s,resolveBatch:async r=>{const o=await t();if(!o)return{};if(e=o.absoluteUrl(""),or.has(e))throw new Cr;const a=[...new Set(r.filter(fa))].slice(0,Ar);if(!a.length)return{};if(a.length===1)return s(a);let n;try{n=await o.query("/files/permissions",void 0,{files_uuids:a})}catch(h){throw h instanceof Nr&&(h.status===404||h.status===405)?(or.add(e),new Cr):h}const l=n==null?void 0:n.permissions,c={};if(l&&typeof l=="object"&&!Array.isArray(l))for(const h of a){const u=ga(l[h]);u&&(c[h]=u)}return c},canBatch:()=>!(e&&or.has(e))}}function fa(t){return nh.test(t)}function ga(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"):null}class Sn{constructor(e,s){this.host=e,this.read=s,this._gate=null,this._uuid="",e.addController(this)}hostConnected(){this._sync()}hostUpdate(){this._sync()}hostDisconnected(){this._detach()}get state(){return this._gate?this._gate.getState(this._uuid):null}get isDisabled(){const e=this.state;return e==="blocked"||e==="error"}get isChecking(){var e;return!!((e=this._gate)!=null&&e.isAttempting(this._uuid))}get tooltip(){const e=this.state;return this._gate&&(e==="blocked"||e==="error")?this._gate.tooltip(e):""}_sync(){const{gate:e,uuid:s=""}=this.read();e===this._gate&&s===this._uuid||(this._detach(),!(!e||!s)&&(this._gate=e,this._uuid=s,this._unsubscribe=e.subscribe(s,()=>this.host.requestUpdate()),e.observe(this.host,s)))}_detach(){var e,s;(e=this._unsubscribe)==null||e.call(this),this._unsubscribe=void 0,(s=this._gate)==null||s.unobserve(this.host),this._gate=null,this._uuid=""}}const ma=5,as=40,va=15;class qr{constructor(e,s){this.host=e,this.options=s,this.isActive=!1,this.rect={x:0,y:0,width:0,height:0},this.startX=0,this.startY=0,this.startClientX=0,this.startClientY=0,this.preMarquee=new Set,this.dragging=!1,this.scrollRAF=null,this.lastMouseEvent=null,this.cardRects=[],this.appliedSelection=null,this.handleMouseDown=i=>this.onMouseDown(i),this.handleMouseMove=i=>this.onMouseMove(i),this.handleMouseUp=()=>this.onMouseUp(),this.preventSelect=i=>i.preventDefault(),e.addController(this)}hostConnected(){}hostDisconnected(){this.detach()}attach(e){this.container!==e&&(this.detach(),this.container=e,e.addEventListener("mousedown",this.handleMouseDown))}detach(){var e,s;(e=this.container)==null||e.removeEventListener("mousedown",this.handleMouseDown),document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("selectstart",this.preventSelect),this.stopAutoScroll(),(s=this.container)==null||s.classList.remove("marqueeing"),this.container=void 0,this.lastMouseEvent=null,this.cardRects=[],this.appliedSelection=null}isInteractiveTarget(e){return this.options.isInteractiveTarget?this.options.isInteractiveTarget(e):e.composedPath().some(s=>s instanceof HTMLElement?s instanceof HTMLButtonElement||s instanceof HTMLInputElement||s instanceof HTMLAnchorElement?!0:s.hasAttribute("data-uuid")||s.tagName==="TR"||s.tagName==="TABLE":!1)}onMouseDown(e){if(e.button!==0||!this.container||this.isInteractiveTarget(e))return;const s=this.container.getBoundingClientRect();this.startX=e.clientX-s.left+this.container.scrollLeft,this.startY=e.clientY-s.top+this.container.scrollTop,this.startClientX=e.clientX,this.startClientY=e.clientY,this.preMarquee=new Set(this.options.getSelection(e)),this.dragging=!1,this.isActive=!1,document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("mouseup",this.handleMouseUp)}onMouseMove(e){var s;if(this.container){if(!this.dragging){const i=Math.abs(e.clientX-this.startClientX),r=Math.abs(e.clientY-this.startClientY);if(i<ma&&r<ma)return;this.dragging=!0,this.isActive=!0,this.container.classList.add("marqueeing"),document.addEventListener("selectstart",this.preventSelect),(s=window.getSelection())==null||s.removeAllRanges(),this.cacheCards()}this.lastMouseEvent=e,this.updateRect(e),this.maybeAutoScroll(e)}}updateRect(e){if(!this.container)return;const s=this.container.getBoundingClientRect(),i=e.clientX-s.left+this.container.scrollLeft,r=e.clientY-s.top+this.container.scrollTop;let o=Math.min(this.startX,i),a=Math.min(this.startY,r),n=Math.abs(i-this.startX),l=Math.abs(r-this.startY);o<0&&(n+=o,o=0),a<0&&(l+=a,a=0),o+n>this.container.scrollWidth&&(n=this.container.scrollWidth-o),a+l>this.container.scrollHeight&&(l=this.container.scrollHeight-a),this.rect={x:o,y:a,width:n,height:l},this.applyBoxStyle(),this.selectIntersecting()}maybeAutoScroll(e){if(!this.container||this.container.scrollHeight<=this.container.clientHeight){this.stopAutoScroll();return}const s=this.container.getBoundingClientRect(),i=e.clientY-s.top<as||s.bottom-e.clientY<as;i&&this.scrollRAF==null?this.scrollRAF=requestAnimationFrame(()=>this.autoScrollTick()):i||this.stopAutoScroll()}autoScrollTick(){if(this.scrollRAF=null,!this.container||!this.dragging||!this.lastMouseEvent||this.container.scrollHeight<=this.container.clientHeight)return;const e=this.container.getBoundingClientRect(),s=this.lastMouseEvent,i=s.clientY-e.top,r=e.bottom-s.clientY;let o=0;i<as?o=-va*(1-i/as):r<as&&(o=va*(1-r/as)),o!==0&&(this.container.scrollTop+=o,this.updateRect(s),this.scrollRAF=requestAnimationFrame(()=>this.autoScrollTick()))}stopAutoScroll(){this.scrollRAF!=null&&(cancelAnimationFrame(this.scrollRAF),this.scrollRAF=null)}onMouseUp(){var e;document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("selectstart",this.preventSelect),this.stopAutoScroll(),this.lastMouseEvent=null,this.dragging&&(this.dragging=!1,this.isActive=!1,this.rect={x:0,y:0,width:0,height:0},this.cardRects=[],this.appliedSelection=null,(e=this.container)==null||e.classList.remove("marqueeing"),this.host.requestUpdate())}cacheCards(){if(!this.container)return;const e=this.container.getBoundingClientRect(),s=this.container.scrollLeft,i=this.container.scrollTop;this.cardRects=[];for(const{uuid:r,el:o}of this.options.queryCards(this.container)){if(!r)continue;const a=o.getBoundingClientRect();this.cardRects.push({uuid:r,x:a.left-e.left+s,y:a.top-e.top+i,w:a.width,h:a.height})}}applyBoxStyle(){var s;const e=(s=this.container)==null?void 0:s.querySelector(".marquee-box");if(!e){this.host.requestUpdate();return}e.style.left=`${this.rect.x}px`,e.style.top=`${this.rect.y}px`,e.style.width=`${this.rect.width}px`,e.style.height=`${this.rect.height}px`}static sameSet(e,s){if(!s||e.size!==s.size)return!1;for(const i of e)if(!s.has(i))return!1;return!0}selectIntersecting(){const e=new Set(this.preMarquee),{x:s,y:i,width:r,height:o}=this.rect;for(const a of this.cardRects)s<a.x+a.w&&s+r>a.x&&i<a.y+a.h&&i+o>a.y&&e.add(a.uuid);qr.sameSet(e,this.appliedSelection)||(this.appliedSelection=e,this.options.setSelection(e))}}class ch{constructor(e,s){this.onLoadMore=s,e.addController(this)}hostConnected(){}hostDisconnected(){this.disconnect()}observe(e,s,i="200px"){this.disconnect(),this.sentinel=e,this.observer=new IntersectionObserver(r=>{var o;(o=r[0])!=null&&o.isIntersecting&&this.onLoadMore()},{root:s??null,rootMargin:i}),this.observer.observe(e)}disconnect(){this.observer&&this.sentinel&&(this.observer.unobserve(this.sentinel),this.observer.disconnect()),this.observer=void 0,this.sentinel=void 0}}async function dh(t){return t.get("/collections")}async function hh(t,e){return t.get(`/collections/${e}/folders`)}function Cn(t){return t.filter(e=>!!e.name).map(e=>({...e,children:Cn(e.children??[])})).filter(e=>{var s;return!((((s=e.children)==null?void 0:s.length)??0)<1&&!e.filters)})}async function ph(t){return((await t.get("/tags")).tags||[]).map(i=>({...i,label:i.names.en||Object.values(i.names)[0]||""})).filter(i=>i.label).sort((i,r)=>i.label.localeCompare(r.label))}async function uh(t){return await t.get("/public/settings")}const fh=3e4;async function gh(t,e){const s=`${e}/key/${t.securityTemplateKey}`,i=new AbortController,r=setTimeout(()=>i.abort(),fh);try{const o=await fetch(s,{headers:{"X-Filerobot-Key":t.securityTemplateKey},signal:i.signal});if(clearTimeout(r),!o.ok){let n=`API error: ${o.status} ${o.statusText}`;try{const l=await o.json();l.msg&&(n=`API error: ${o.status} - ${l.msg}`)}catch{}throw new Error(n)}const a=await o.json();if(a.status==="error")throw new Error(`API error: ${a.msg||"Unknown error"}`);return{key:a.key,permissions:a.permissions??[],listScope:a.list_scope??[],uploadScope:a.upload_scope??[]}}catch(o){throw clearTimeout(r),o instanceof DOMException&&o.name==="AbortError"?new Error("API request timed out"):o}}function mh(t,e){return t?t.includes(e):!1}function An(t){const e=t.trim().replace(/\/?\*+$/,"").replace(/\/+$/,"");return e?e.startsWith("/")?e:`/${e}`:"/"}function vh(t){const e=t.replace(/\/+$/,"");return e?e.startsWith("/")?e:`/${e}`:"/"}function En(t,e){const s=vh(t);return e.some(i=>{const r=An(i);return r==="/"||s===r||s.startsWith(`${r}/`)})}function bh(t,e){if(!(e!=null&&e.length)||En(t,e))return t;const s=An(e[0]);return s==="/"?"/":`${s}/`}const _h={FOLDER_CREATE:"DIR_CREATE"};function xh(t){var r,o;const e=(r=t.info)==null?void 0:r.playlists;if(!(e!=null&&e.length))return null;const s=(o=e[0])==null?void 0:o.playlists;return s!=null&&s.length&&s[0]||null}function St(t){return(t.type??"").startsWith("image")}function ar(t){var e,s;return((e=t.info)==null?void 0:e.img_w)??((s=t.info)==null?void 0:s.video_w)??0}function nr(t){var e,s;return((e=t.info)==null?void 0:e.img_h)??((s=t.info)==null?void 0:s.video_h)??0}const yh=Id,wh=[{label:"WEBP",value:"webp"},{label:"JPEG",value:"jpeg"},{label:"PNG",value:"png"},{label:"GIF",value:"gif"}],$h=[{label:"Excellent",value:"excellent"},{label:"Good",value:"good"},{label:"Fair",value:"fair"}],kh=[{label:"Original",value:"original"},{label:"Full HD",value:"full_hd",width:1920},{label:"Large",value:"large",width:1200},{label:"Medium",value:"medium",width:600},{label:"Small",value:"small",width:300}],Sh=new Set(["jpg","jpeg","png","gif","webp","svg","bmp","ico","tiff","tif","avif","heic","heif","psd","eps"]),Ch=new Set([...Sh,"pdf","psd","eps","ai","ttf","otf","woff","woff2","eot"]);function Gt(t){if(!t)return"other";const e={image:"image",video:"video",audio:"audio",application:"document",font:"font",text:"document"};return e[t]?e[t]:t.startsWith("image/")?"image":t.startsWith("video/")?"video":t.startsWith("audio/")?"audio":t.startsWith("application/pdf")||t.startsWith("text/")||t.startsWith("application/msword")||t.startsWith("application/vnd.")?"document":t.startsWith("application/zip")||t.startsWith("application/x-rar")||t.startsWith("application/x-7z")||t.startsWith("application/gzip")?"archive":t.startsWith("font/")?"font":"other"}function Fn(t){const e=(t==null?void 0:t.toLowerCase().replace(".",""))||"";return Ch.has(e)}function Hr(t){if(!t)return"";const e=t.split("/");return e.length>1?e[1]:e[0]}const Ah=new Set(["png","svg","webp","gif","avif"]);function Gr(t){const e=(t==null?void 0:t.toLowerCase().replace(".",""))||"";return Ah.has(e)}const Eh=new Set(["svg","svg+xml","png","pdf"]);function Tn(t){return Eh.has(Hr(t).toLowerCase())}const Fh=/(^|\.)(cloudimg\.io|filerobot\.com)$/i;function Yr(t){try{const{host:e,hostname:s}=new URL(t);return Fh.test(s)?null:e}catch{return null}}const Th=["free","square","6:1","5:1","4:1","3:1","16:6","21:9","2:1","16:9","3:2","7:5","4:3","5:4","9:16","3:4","2:3","4:5","1:2"],Oh="free",Lh={x:0,y:0,width:1,height:1};function Ph(t,e){const s=t&&e?Yr(t):null;return s?Xe(t,{containerToken:e,containerCdn:s}):t}function Mh(t,e,s){const i=s?Yr(e):null;return i?Oi(t,{containerToken:s,containerCdn:i}):t}const On=.001,ns=(t,e)=>Math.abs(t-e)<On;function ba(t){const e=t.cropRect;return ns(e.x,0)&&ns(e.y,0)&&ns(e.width,1)&&ns(e.height,1)&&t.quarterTurns%4===0&&ns(t.rotation,0)&&!t.flipH&&!t.flipV&&ns(t.scale,1)}function Ih(t){return/\bgif\b/.test(String(t.force_format??""))}function Dh(){console.warn("[asset-picker] GIF output of a free-tilt crop needs 3 layers: the GIF was put next to the crop, where the CDN may render the uncropped canvas.")}function Er(t){return Math.abs(t.rotation%90)>On}function Ln(t,e,s={}){var n;if(!Ih(e))return ye(t,e);const i=Yr(t);if(yr(t,{...s,containerCdn:s.containerCdn??i}))return Dh(),ye(t,e);const r=ye(Xe(t,s),{force_format:"jpeg",q:null}),o=s.containerToken??((n=jr(r,s))==null?void 0:n.token)??null,a=o?{containerToken:o}:{containerCdn:s.containerCdn};return!a.containerToken&&!a.containerCdn?ye(t,e):Oi(ye(fn(r,a),e),s)}function Rh(t){let e;try{e=new URL(t).searchParams}catch{return null}const s=c=>{var h;return(h=e.get(c))==null?void 0:h.split(",").map(Number)},i=s("tl_px"),r=s("br_px");if(!i||!r||i.length!==2||r.length!==2||[...i,...r].some(Number.isNaN))return null;const o=Math.round(r[0]-i[0]),a=Math.round(r[1]-i[1]);return o<=0||a<=0?null:!(e.get("ci_url_encoded")==="1")&&Math.round(Math.abs(Number(e.get("r")??0)))%180===90?{width:a,height:o}:{width:o,height:a}}async function zh(t,e){try{const{resolveServerCrop:s}=await B(async()=>{const{resolveServerCrop:l}=await import("./index-BJgryV_l.js").then(c=>c.i);return{resolveServerCrop:l}},__vite__mapDeps([0,1])),i=t,r=s(i.state,i.imageWidth,i.imageHeight,i.containerWidth,i.containerHeight,i.variant,i.serverFraming??"auto"),o=Math.round(r.cropPx.width),a=Math.round(r.cropPx.height);return!r.tilted&&Math.round(Math.abs(r.rotateCCW))%180===90?{width:a,height:o}:{width:o,height:a}}catch{const s=e==null?void 0:e();return s?Rh(s):null}}let Pi=null;function Nh(t){Pi=t??null}function Uh(t,e){if(!t||!Pi)return t;try{return Pi(t,e)||t}catch(s){return console.warn("[asset-picker] transformRemoteThumbnail threw:",s),t}}function Qe(t,e){return t&&(Pi?Uh(wr(t),e):bn(wr(t),{isPublic:e.asset?Kr(e.asset.visibility):void 0}))}function lr(t,e){return t&&bn(wr(t),{isPublic:Kr(e.visibility)})}function Qr(t,e){return wn($n(t),{},{thumbnailWidth:e})}function Pn(t,e,s={}){return ye(Xe(t,s),{p:e})}function Mn(t,e){var i;const s=((i=t.url)==null?void 0:i.cdn)??"";return s?Pn(s,e):null}function jh(t,e){const s=$n(t),i=s.thumbnailUrl||s.previewUrl||"";return i?Pn(i,e):Mn(t,e)}function Mi(t,e){if(e&&e!=="original"){const s=jh(t,e);if(s)return Qe(s,{source:"asset",asset:t})}return Qe(Qr(t).thumbnailUrl,{source:"asset",asset:t})}function In(t){return Qe(Qr(t).thumbnailUrl,{source:"video",asset:t})}function Wr(t){return Qe(Qr(t,200).thumbnailUrl,{source:"pdf",asset:t})}function Dn(t,e){const s=t.file_uri_cdn;if(!s)return"";const i=window.devicePixelRatio||1;let r;if(Gt(t.file_type)==="video")r=ye(Xe(s,{}),{w:e,dpr:i,force_format:"webp,jpeg"});else{const o=wn({name:"",mime:t.file_type,cdnUrl:s},{},{thumbnailWidth:Number(e)||void 0}).thumbnailUrl;r=o?ye(o,{dpr:i}):""}return Qe(r,{source:"folder"})}function Bh(t,e={}){return{format:t.format,quality:t.quality?yh[t.quality]:void 0,width:t.width||void 0,height:t.height||void 0,fit:e.isMultiSelect?"bound":e.isAspectLocked===!1?"cover":void 0,noUpscale:!!e.isMultiSelect||!e.exactSize}}function Vh(t,e,s,i={}){if(!t)return"";const r=ye(Xe(t,s),{download:null}),o=Rn(r,s),a=Br(r,o);if(!a.length)return r;const n=a.map(()=>({}));n[n.length-1]={p:e};const l=Vr(r,n,o);if(!a.some(u=>Object.keys(u).some(p=>p!=="vh")))return zd(l,i,o);const h=Hi(i,{preset:!0});return Ln(l,h,o)}function _a(t,e,s){if(!t||!e)return;const i=Rn(t,s),[r={},...o]=Br(t,i),a=Object.fromEntries(Object.entries(r).filter(([n])=>n!=="vh"));return Vr(e,[a,...o],i)}function xa(t,e,s){return t?ye(Xe(t,e),{download:null,...Hi(s)}):""}function Rn(t,e){var s;return{containerToken:e.containerToken??((s=jr(t,e))==null?void 0:s.token)??null,containerCdn:e.containerCdn??null}}const w={TYPE:"type",MIME_TYPE:"mimetype",METADATA:"metadata",DATE:"date",APPROVAL:"approval",SIZE:"size",LICENSE_EXPIRY:"asset_expiration",TAGS:"tags",FOLDERS:$r,IMAGE:"image",LABELS:"labels",PRODUCT_REF:"product_ref",RESOLUTION:"resolution",PRODUCTS:"products",FACES:"faces",ORIENTATION:"orientation",COLOR:"color"},O={STATUS:"approval_status",APPROVER:"task_approver",REQUESTOR:"task_requester",DUE_DATE:"task_duedate"},S={IS:":",RANGE:"..",IS_NOT:":-",IS_EXACT:":=",CONTAINS_IN_TEXT:"~~~",GREATER_THAN:">",LESS_THAN:"<",GREATER_THAN_OR_EQUAL:">=",LESS_THAN_OR_EQUAL:"<="},Kh={AND:"AND"},C={NUMERIC:"numeric",SELECT_ONE:"select-one",MULTI_SELECT:"multi-select",TEXT_AREA:"textarea",TEXT:"text",SUPERTAGS:"tags",ULTRATAGS:"ultratags",DATE:"date",BOOLEAN:"boolean",ATTACHMENTS_ASSETS:"attachments-assets",ATTACHMENT_URI:"attachment-uri",GEO_POINT:"geopoint",DECIMAL2:"decimal2",INTEGER_LIST:"integer-list"},Gi={[C.DATE]:"date_",[C.BOOLEAN]:"bool_",[C.NUMERIC]:"num_",[C.DECIMAL2]:"dec_",[C.ATTACHMENTS_ASSETS]:"attach_",[C.ATTACHMENT_URI]:"uri_",[C.SELECT_ONE]:"one_",[C.MULTI_SELECT]:"multi_",[C.SUPERTAGS]:"tags_",[C.ULTRATAGS]:"utags_",[C.TEXT]:"text_",[C.TEXT_AREA]:"area_",[C.GEO_POINT]:"geo_",[C.INTEGER_LIST]:"intlist_"};Object.fromEntries(Object.entries(Gi).map(([t,e])=>[e,t]));const qh=Object.values(Gi);function ps(t){for(const e of qh)if(t.startsWith(e))return t.slice(e.length);return t}const We={PRESET:"preset",AFTER:"after",BEFORE:"before",BETWEEN:"between",SPECIFIC:"specific"},ya={EMPTY:"empty",NOT_EMPTY:"non-empty"},wa="FTYPE_LANGUAGES",Re="empty",ze="non-empty",jt="specific",cr=10,As=10,Be=10,Es=10,zn="filters:pinned:",Nn="metadata:pinned:",$a=[w.DATE,w.TYPE,w.SIZE],Un=S.IS,vi="20",bi="1",Hh=0,Gh=[{key:w.DATE,labelKey:"filterDate",label:"Date",icon:"calendar",type:"date"},{key:w.TYPE,labelKey:"filterFormat",label:"Format",icon:"file-type",type:"string"},{key:w.SIZE,labelKey:"filterSize",label:"Size",icon:"scaling",type:"string"},{key:w.LICENSE_EXPIRY,labelKey:"filterLicenseExpiry",label:"License expiry",icon:"history",type:"date"},{key:w.TAGS,labelKey:"filterTags",label:"Tags",icon:"hash",type:"string"},{key:w.LABELS,labelKey:"filterLabels",label:"Labels",icon:"tag",type:"string"},{key:w.FOLDERS,labelKey:"filterFolders",label:"Folders",icon:"folder",type:"string"},{key:w.PRODUCT_REF,labelKey:"filterProducts",label:"Products",icon:"box",type:"string"},{key:w.IMAGE,labelKey:"filterImage",label:"Image",icon:"image",type:"string"},{key:w.COLOR,labelKey:"filterColor",label:"Color",icon:"swatch-book",type:"string"}],Yh={key:w.METADATA,labelKey:"filterMetadata",label:"Metadata",icon:"file-text",type:"string"},Qh={key:w.APPROVAL,labelKey:"filterApproval",label:"Approval",icon:"badge-check",type:"string"},ft=[{key:O.STATUS,labelKey:"filterApprovalStatus",label:"Approval status",icon:"square-check",type:"string"},{key:O.APPROVER,labelKey:"filterApprovalApprover",label:"Approver",icon:"file-check-2",type:"string"},{key:O.REQUESTOR,labelKey:"filterApprovalRequester",label:"Requester",icon:"user-star",type:"string"},{key:O.DUE_DATE,labelKey:"filterApprovalDueDate",label:"Due date",icon:"calendar-check-2",type:"date"}],js=[Yh,...Gh,Qh],Xr=new Set(Object.values(O)),jn=new Set([...js.map(t=>t.key),...Xr]),Bn=new Set([...Object.values(w),...Xr]),Wh=new Set([...Bn].filter(t=>!jn.has(t))),Xh={[w.FOLDERS]:["assets"]};function Ii(t,e,s=!1){if(s&&t===w.FOLDERS&&e==="folders")return!0;const i=Xh[t];return!i||i.includes(e)}function _i(t,e){if(!e)return!0;const s=Xr.has(t)?w.APPROVAL:t;return e.includes(s)}const Vt={[w.TYPE]:"Format",[w.DATE]:"Date",[w.SIZE]:"Size",[w.LICENSE_EXPIRY]:"License expiry",[w.TAGS]:"Tags",[w.LABELS]:"Labels",[w.FOLDERS]:"Folders",[w.PRODUCT_REF]:"Products",[w.IMAGE]:"Image",[w.COLOR]:"Color",[w.METADATA]:"Metadata",[w.APPROVAL]:"Approval",[w.MIME_TYPE]:"MIME type",[w.RESOLUTION]:"Resolution",[w.PRODUCTS]:"Products",[w.FACES]:"Faces",[w.ORIENTATION]:"Orientation",...Object.fromEntries(ft.map(t=>[t.key,t.label]))},cs={...Object.fromEntries(js.map(t=>[t.key,t.labelKey])),...Object.fromEntries(ft.map(t=>[t.key,t.labelKey])),[w.MIME_TYPE]:"filterMimeType",[w.RESOLUTION]:"filterResolution",[w.PRODUCTS]:"filterProductsBuiltin",[w.FACES]:"filterFaces",[w.ORIENTATION]:"filterOrientation"},De={IMAGE:"image",VIDEO:"video",AUDIO:"audio",DOCUMENT:"document",ARCHIVE:"archive",DESIGN_TEMPLATE:"template_fdt",OTHER:"other",FONTS:"font"},Di=[{value:De.IMAGE,labelKey:"assetTypeImage",label:"Image",icon:"image"},{value:De.VIDEO,labelKey:"assetTypeVideo",label:"Video",icon:"clapperboard"},{value:De.AUDIO,labelKey:"assetTypeAudio",label:"Audio",icon:"music"},{value:De.DOCUMENT,labelKey:"assetTypeDocument",label:"Document",icon:"document"},{value:De.ARCHIVE,labelKey:"assetTypeArchive",label:"Archive",icon:"archive"},{value:De.DESIGN_TEMPLATE,labelKey:"assetTypeDesignTemplate",label:"Design template",icon:"layout-template"},{value:De.FONTS,labelKey:"assetTypeFonts",label:"Fonts",icon:"text"},{value:De.OTHER,labelKey:"assetTypeOther",label:"Other",icon:"layout-grid"}],Jh={[De.IMAGE]:["jpg","jpeg","png","gif","webp","svg","bmp","ico","tiff","tif","avif","heic","heif","psd","eps"],[De.VIDEO]:["mp4","webm","ogg","mov","avi","mkv","flv","wmv","m4v"],[De.AUDIO]:["mp3","wav","ogg","flac","aac","wma","m4a","opus"],[De.DOCUMENT]:["pdf","doc","docx","xls","xlsx","ppt","pptx","txt","csv","rtf","odt","ods","odp","html"],[De.ARCHIVE]:["zip","rar","7z","tar","gz","bz2","xz"],[De.FONTS]:["ttf","otf","woff","woff2","eot"]},dr={RESOLUTION:0,ORIENTATION:1,FACES:2},Zh=[{value:"small",label:"Small",labelKey:"resolutionSmall"},{value:"medium",label:"Medium",labelKey:"resolutionMedium"},{value:"large",label:"Large",labelKey:"resolutionLarge"}],ep=[{value:"portrait",label:"Portrait",labelKey:"orientationPortrait"},{value:"landscape",label:"Landscape",labelKey:"orientationLandscape"},{value:"square",label:"Square",labelKey:"orientationSquare"},{value:"panorama",label:"Panorama",labelKey:"orientationPanorama"}],tp=[{value:"none",label:"None",labelKey:"facesNone"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3..",label:"3+"}],Vn=[{value:"created",label:"Created at",labelKey:"createdAt"},{value:"updated",label:"Updated at",labelKey:"updatedAt"}],Kn=[{value:"today",label:"Today",labelKey:"today"},{value:"before",label:"Before date",labelKey:"beforeDate"},{value:"last_week",label:"Last week",labelKey:"lastWeek"},{value:"after",label:"After date",labelKey:"afterDate"},{value:"last_month",label:"Last month",labelKey:"lastMonth"},{value:"between",label:"Between dates",labelKey:"betweenDates"},{value:"last_year",label:"Last year",labelKey:"lastYear"}],qn=[{value:"today",label:"Today",labelKey:"today"},{value:"before",label:"Before date",labelKey:"beforeDate"},{value:"within_week",label:"Within week",labelKey:"withinWeek"},{value:"after",label:"After date",labelKey:"afterDate"},{value:"within_month",label:"Within month",labelKey:"withinMonth"},{value:"between",label:"Between dates",labelKey:"betweenDates"},{value:"within_year",label:"Within year",labelKey:"withinYear"},{value:"specific",label:"Specific date",labelKey:"specificDate"}],Ri=[{value:"today",label:"Today",labelKey:"today"},{value:"before",label:"Before date",labelKey:"beforeDate"},{value:"within_week",label:"Within week",labelKey:"withinWeek"},{value:"after",label:"After date",labelKey:"afterDate"},{value:"within_month",label:"Within month",labelKey:"withinMonth"},{value:"between",label:"Between dates",labelKey:"betweenDates"},{value:"within_year",label:"Within year",labelKey:"withinYear"},{value:"specific",label:"Specific date",labelKey:"specificDate"}],sp=["#ffffff","#99a1af","#000000","#894b00","#e7000b","#ff8904","#fdc700","#9ae600","#008236","#00bcff","#1447e6","#7f22fe","#e60076"],ip=[{label:"None (Exact)",value:"0",labelKey:"colorDiffNone"},{label:"Small",value:"1",labelKey:"colorDiffSmall"},{label:"Medium",value:"2",labelKey:"colorDiffMedium"},{label:"Large",value:"4",labelKey:"colorDiffLarge"}],hr=[{label:"Is",value:S.IS,labelKey:"operatorIs"},{label:"Contains",value:S.CONTAINS_IN_TEXT,labelKey:"operatorContains"}],pt=[{label:"Is",value:S.IS,labelKey:"operatorIs"},{label:"Is not",value:S.IS_NOT,labelKey:"operatorIsNot"}],ci=pt,pr=[{label:"Is",value:S.IS_EXACT,labelKey:"operatorIs"},{label:"Contains",value:S.IS,labelKey:"operatorContains"},{label:"Does not contain",value:S.IS_NOT,labelKey:"operatorDoesNotContain"}],ur=[{label:"Is",value:S.IS,labelKey:"operatorIs"},{label:"Greater than",value:S.GREATER_THAN_OR_EQUAL,labelKey:"operatorGreaterThan"},{label:"Is not",value:S.IS_NOT,labelKey:"operatorIsNot"},{label:"Less than",value:S.LESS_THAN_OR_EQUAL,labelKey:"operatorLessThan"},{label:"Between",value:S.RANGE,labelKey:"operatorBetween"}],ka=[{label:"Is",value:S.IS,labelKey:"operatorIs"},{label:"Is not",value:S.IS_NOT,labelKey:"operatorIsNot"}],ds=S.IS,rp=[{value:"APPROVED",label:"Approved",labelKey:"approved",icon:"circle-check-big",iconColor:"var(--sfx-success, oklch(0.637 0.17 151.295))"},{value:"PENDING",label:"Pending",labelKey:"pending",icon:"clock",iconColor:"var(--sfx-warning, oklch(0.734 0.157 69.419))"},{value:"REJECTED",label:"Rejected",labelKey:"rejected",icon:"x-circle",iconColor:"var(--sfx-destructive, oklch(0.577 0.215 27.325))"},{value:"CANCELLED",label:"Cancelled",labelKey:"cancelled",icon:"ban",iconColor:"var(--sfx-muted-foreground, oklch(0.685 0.033 249.82))"}],zi=[{label:"Empty",value:Re,labelKey:"empty"},{label:"Not empty",value:ze,labelKey:"notEmpty"}],op=[...zi,{label:"Specific",value:jt,labelKey:"specific"}],ap=[{label:"Empty",value:Re,labelKey:"empty"},{label:"Not empty",value:ze,labelKey:"notEmpty"},{label:"True",value:"true",labelKey:"boolTrue"},{label:"False",value:"false",labelKey:"boolFalse"}],xi={[C.DATE]:"calendar",[C.BOOLEAN]:"toggle-left",[C.NUMERIC]:"file-digit",[C.DECIMAL2]:"decimals-arrow-right",[C.ATTACHMENTS_ASSETS]:"paperclip",[C.ATTACHMENT_URI]:"link-2",[C.SELECT_ONE]:"circle-dot",[C.MULTI_SELECT]:"square-check",[C.SUPERTAGS]:"hash",[C.ULTRATAGS]:"hash",[C.TEXT]:"text-initial",[C.TEXT_AREA]:"text-align-justify",[C.GEO_POINT]:"locate",[C.INTEGER_LIST]:"list-ordered"},Hn={[C.TEXT]:"text",[C.TEXT_AREA]:"text",[C.NUMERIC]:"number",[C.DECIMAL2]:"number",[C.BOOLEAN]:"boolean",[C.SELECT_ONE]:"select-one",[C.MULTI_SELECT]:"multi-select",[C.SUPERTAGS]:"tags",[C.ULTRATAGS]:"ultratags",[C.DATE]:"date",[C.GEO_POINT]:"geo",[C.ATTACHMENTS_ASSETS]:"attachment",[C.ATTACHMENT_URI]:"attachment",[C.INTEGER_LIST]:"attachment"};function di(t){return Object.prototype.hasOwnProperty.call(Hn,t)}async function np(t){var i;return(((i=(await t.get("/filters",{filter_by:"filetype",format:"list",limit:200})).filters)==null?void 0:i.file_types)??[]).map(r=>({name:r.name,value:r.value,count:r.count,category:r.category??r.value.split("_")[0],label:lp(r.name)}))}function lp(t){const e=t.indexOf("›");return(e!==-1?t.slice(e+1).trim():t).toUpperCase()}async function Zg(t){return(await Gn(t)).fields}async function Gn(t){var g;const e=await t.get("/settings"),s=e.settings??e,i=(s==null?void 0:s.metadata)??e.metadata,o=((i==null?void 0:i.model)??[])[Hh],a=i==null?void 0:i.store,l=((a==null?void 0:a.regional_variants_groups)??[]).map(v=>({uuid:v.uuid,label:v.label??v.name??"",type:v.type,variants:(v.variants??[]).map(b=>({api_value:b.api_value??b.value??"",internal_unique_value:b.internal_unique_value??b.api_value??"",label:b.label??b.name??""}))})).filter(v=>v.variants.length>1),c={};for(const v of l)c[v.uuid]=((g=v.variants[0])==null?void 0:g.api_value)??"";const h=!!((s==null?void 0:s._cdn_permalink_enabled)??e._cdn_permalink_enabled);if(!o)return{fields:[],regionalVariantGroups:l,regionalFilters:c,cdnPermalinkEnabled:h};const u=o.groups??[],p=[];for(const v of u){const b=v.name||"";for(const x of v.fields??[]){const k=x.type??C.TEXT,_=x.possible_values,D=_==null?void 0:_.map(A=>({api_value:A.api_value??A.value??"",internal_unique_value:A.internal_unique_value??A.api_value??"",label:A.label??A.name??A.api_value??""}));p.push({key:x.key??x.ckey,label:x.title??x.label??x.key??"",type:k,slug:x.slug,ckey:x.ckey,possible_values:D,group:b,regionalVariantsGroupUuid:x.regional_variants_group_uuid})}}return{fields:p,regionalVariantGroups:l,regionalFilters:c,cdnPermalinkEnabled:h}}function ut(t){return t.toLocaleDateString("en-CA")}function Ni(t){if(!t)return"";if(/^\d{4}-\d{2}-\d{2}$/.test(t))return t;const e=new Date(t);return Number.isNaN(e.getTime())?t:ut(e)}function hi(){return ut(new Date)}function us(t){const e=new Date;switch(t){case"today":return{from:hi(),to:null};case"last_week":{const s=new Date(e);return s.setDate(s.getDate()-7),{from:ut(s),to:null}}case"within_week":{const s=new Date(e);return s.setDate(s.getDate()+7),{from:hi(),to:ut(s)}}case"last_month":{const s=new Date(e);return s.setDate(s.getDate()-30),{from:ut(s),to:null}}case"within_month":{const s=new Date(e);return s.setDate(s.getDate()+30),{from:hi(),to:ut(s)}}case"last_year":{const s=new Date(e);return s.setDate(s.getDate()-365),{from:ut(s),to:null}}case"within_year":{const s=new Date(e);return s.setDate(s.getDate()+365),{from:hi(),to:ut(s)}}default:return null}}function Sa(t,e){return e?e.type==="date"?cp(e):e.type==="string"?dp(e):!0:!1}function cp(t){return!(!t.kind&&!t.preset||t.kind==="preset"&&!t.preset||t.kind==="between"&&!t.from&&!t.to||t.kind==="after"&&!t.from||t.kind==="before"&&!t.to||t.kind==="specific"&&!t.from||t.from&&t.to&&new Date(t.from)>new Date(t.to))}function dp(t){return!t.values||!Array.isArray(t.values)||t.values.filter(Boolean).length===0?!1:t.operator===S.RANGE&&hp(t)?!!t.values[0]&&!!t.values[1]:!0}function hp(t){return t.metadataType===C.NUMERIC||t.metadataType===C.DECIMAL2}function pp(t,e={}){const s=[];for(const[i,r]of Object.entries(t)){if(!r||i===w.FOLDERS||!Sa(i,r))continue;const o=fp(i,r);s.push(...o)}for(const[i,r]of Object.entries(e)){if(!r||!Sa(i,r))continue;const o=yp(i,r);s.push(...o)}return up(s)}function up(t){const e=[],s=[],i=[];for(const r of t)r.startsWith("type:")||r.startsWith("type=")?e.push(r):r.startsWith("mimetype:")||r.startsWith("mimetype=")?s.push(r):i.push(r);if(e.length>0&&s.length>0){const r=[...e,...s].join(" , ");i.push(r)}else i.push(...e,...s);return i}function fp(t,e){if(e.type==="date")return Yn(t,e);if(t===w.IMAGE)return xp(e);const s=e,{operator:i=Un,values:r=[],logic:o}=s;if(r.length===0)return[];switch(t){case w.SIZE:return gp(t,r,"..");case w.FACES:return mp(t,i,r);case w.TAGS:return Kt(t,i,Ca(r),",",o);case w.LABELS:return Kt(t,i,Ca(r),",",o);case w.COLOR:return vp(i,r,o);case w.TYPE:return bp(r,i);case w.MIME_TYPE:return _p(t,r,i);case w.PRODUCT_REF:return Kt(t,"=%",r,",",o);default:return Kt(t,i,r,",",o)}}function Yn(t,e){const s=e.field||"created";if(e.kind===We.PRESET&&e.preset){if(e.preset===ya.EMPTY)return[`${s}:"empty"`];if(e.preset===ya.NOT_EMPTY)return[`${s}:"non-empty"`];const i=us(e.preset);return i?i.to===null?[`${s}>"${i.from}"`]:[`${s}:"${i.from}..${i.to}"`]:[]}if(e.kind===We.AFTER&&e.from)return[`${s}>"${e.from}"`];if(e.kind===We.BEFORE&&e.to)return[`${s}<"${e.to}"`];if(e.kind===We.BETWEEN){if(e.from&&e.to)return[`${s}:"${e.from}..${e.to}"`];if(e.from&&!e.to)return[`${s}>"${e.from}"`];if(!e.from&&e.to)return[`${s}<"${e.to}"`]}return e.kind===We.SPECIFIC&&e.from?[`${s}:"${e.from}"`]:[]}function gp(t,e,s){return e.length===0?[]:[`${t}:"${e.join(s)}"`]}function mp(t,e,s){return s.length===0?[]:[`${t}${e}"${s.join(",")}"`]}function Kt(t,e,s,i,r){if(s.length===0)return[];if(r===Kh.AND)return s.map(a=>`${t}${e}"${a}"`);const o=s.map(a=>`"${a}"`).join(i);return[`${t}${e}${o}`]}function vp(t,e,s){const i=[],r=Kt("color_search",t,e,",",s);return i.push(...r),i.push('color_operator:"AND"'),i}function bp(t,e){if(t.length===0)return[];const s=new Set,i=[];for(const o of t){const a=Jh[o];if(a)for(const n of a){const l=`${o}_${n}`;s.has(l)||(s.add(l),i.push(l))}else s.has(o)||(s.add(o),i.push(o))}const r=i.map(o=>`"${o}"`).join(",");return[`type${e}${r}`]}function _p(t,e,s,i){if(e.length===0)return[];const r=e.map(o=>`"${o}"`).join(",");return[`${t}${s}${r}`]}function xp(t){const e=[];if(typeof t=="object"&&t!==null&&!Array.isArray(t)){const a=t,n=a.resolution,l=a.orientation,c=a.faces;return n!=null&&n.length&&e.push(`resolution:"${n.join(",")}"`),l!=null&&l.length&&e.push(`orientation:"${l.join(",")}"`),c!=null&&c.length&&e.push(`faces:"${c.join(",")}"`),e}const s=t,i=s[dr.RESOLUTION],r=s[dr.ORIENTATION],o=s[dr.FACES];return i&&e.push(`resolution:"${i}"`),r&&e.push(`orientation:"${r}"`),o&&e.push(`faces:"${o}"`),e}function yp(t,e){const s=ps(t),i=$p(t);if(e.type==="date")return wp(s,e,i);const r=e,{operator:o=Un,values:a=[],logic:n,metadataType:l}=r;if(a.length===0)return[];if(a.length===1&&(a[0]===Re||a[0]===ze)){const h=l===C.GEO_POINT?S.IS+"~":S.IS;return[`${s}${h}"${a[0]}"`]}if(l===C.DATE){const h=r.metaDatePreset?us(r.metaDatePreset):null;if(h)return h.to?[`"${s}:${h.from}..${h.to}"`]:[`"${s}:${h.from}"`];const u=a.map(Ni);if(o===S.RANGE&&u.length===2)return[`"${s}:${u[0]}..${u[1]}"`];if(u.length===1){const p=o===S.LESS_THAN||o===S.GREATER_THAN?o:S.IS;return[`"${s}${p}${u[0]}"`]}}const c=l===C.NUMERIC||l===C.DECIMAL2;if(c&&o===S.RANGE)return[`${s}${S.IS}"${a.join('","')}"`];if(c&&(o===S.GREATER_THAN_OR_EQUAL||o===S.LESS_THAN_OR_EQUAL)){const h=o===S.GREATER_THAN_OR_EQUAL?a[0]:a[1]??a[0];return h?[`${s}${o}"${h}"`]:[]}if(l===C.GEO_POINT){const h=a.map(u=>{const p=u.indexOf("..");if(p===-1)return`(${u})`;const g=u.slice(0,p),v=u.slice(p);return`(${g})${v}`});return Kt(s,o+"~",h,",",n)}return Kt(s,o,a,",",n)}function wp(t,e,s){const i=Yn(t,e);return!s||i.length===0?i:i.map(r=>{const o=r.search(/[^a-zA-Z0-9_]/);if(o===-1)return`"${r}"`;const a=r.slice(0,o),l=r.slice(o).replace(/"/g,"");return`"${a}${l}"`})}function $p(t){return t.startsWith("date_")}function Ca(t){return t.map(e=>e.replace(/#/g,""))}const kp=new Set([w.DATE,w.LICENSE_EXPIRY,O.DUE_DATE]),Sp={[w.DATE]:"created",[w.LICENSE_EXPIRY]:w.LICENSE_EXPIRY,[O.DUE_DATE]:O.DUE_DATE};function Fr(t){if(!t)return{};const e={};for(const[s,i]of Object.entries(t))i&&(e[s]=Cp(s,i));return e}function Cp(t,e){return e.type==="string"||e.type==="date"?e:kp.has(t)?{type:"date",field:e.field??Sp[t]??"created",kind:e.kind??null,preset:e.preset??null,from:e.from??null,to:e.to??null}:{type:"string",values:e.values,...e.operator!==void 0&&{operator:e.operator},...e.logic!==void 0&&{logic:e.logic}}}function Ap(t){const e=localStorage.getItem(zn+t),s=localStorage.getItem(Nn+t);let i;try{i=e?JSON.parse(e):[...$a]}catch{i=[...$a]}let r;try{r=s?JSON.parse(s):[]}catch{r=[]}return{pinnedFilters:i,pinnedMetadata:r}}function Ep(t,e){localStorage.setItem(zn+t,JSON.stringify(e))}function Fp(t,e){localStorage.setItem(Nn+t,JSON.stringify(e))}const Qn="sort-by",Wn="sort-order";function Aa(t,e){try{localStorage.setItem(Qn,t),localStorage.setItem(Wn,e)}catch{}}function Tp(){try{const t=localStorage.getItem(Qn),e=localStorage.getItem(Wn);return{sortBy:t,sortDirection:e}}catch{return{sortBy:null,sortDirection:null}}}function Ui(t,e,s){return t==="title"?s("metadataTitleLabel","Title"):t==="description"?s("metadataDescriptionLabel","Description"):e}function Op(t,e){let s=!1;const i=t.map(r=>{const o=Ui(r.key,r.label,e);return o===r.label?r:(s=!0,{...r,label:o})});return s?i:t}function Lp(t,e){if(!e)return t;let s=!1;const i=t.map(r=>{var c,h;const o=r.ckey?(c=e.fields[r.ckey])==null?void 0:c.name:void 0;let a=!1;const n=(h=r.possible_values)==null?void 0:h.map(u=>{const p=e.options[u.internal_unique_value];return!p||p===u.label?u:(a=!0,{...u,label:p})}),l=!!o&&o!==r.label;return!l&&!a?r:(s=!0,{...r,label:l&&o?o:r.label,possible_values:a?n:r.possible_values})});return s?i:t}async function Pp(t,e){const s={lang:e,format:"object"},[i,r]=await Promise.all([t.get("/meta/model/fields/i18n",s),t.get("/meta/model/fields/options/i18n",s)]);return{fields:i.fields??{},options:r.options??{}}}function Jr(t){if(t===0)return"0 B";const e=["B","KB","MB","GB","TB"],s=1024,i=Math.floor(Math.log(t)/Math.log(s));return`${(t/Math.pow(s,i)).toFixed(i===0?0:1)} ${e[i]}`}function it(t){const e=t==null?void 0:t.trim().replace(/_/g,"-");if(!e)return"en";try{return Intl.DateTimeFormat.supportedLocalesOf(e).length?e:"en"}catch{return"en"}}const Ea={year:"numeric",month:"short",day:"numeric"},Mp={short:{},medium:Ea,mediumTime:{...Ea,hour:"2-digit",minute:"2-digit"}},Fa=new Map;function Xn(t,e){const s=`${t??""}|${e}`;let i=Fa.get(s);return i||(i=new Intl.DateTimeFormat(it(t),Mp[e]),Fa.set(s,i)),i}function Jn(t){const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);if(e){const[i,r,o]=[+e[1],+e[2]-1,+e[3]],a=new Date(i,r,o);return a.getFullYear()===i&&a.getMonth()===r&&a.getDate()===o?a:null}const s=new Date(t);return isNaN(s.getTime())?null:s}function Zn(t,e){if(!t)return"";const s=Jn(t);return s?Xn(e,"short").format(s):t}function Bs(t,e){if(!t)return"—";const s=Jn(t);return s?Xn(e,"medium").format(s):"—"}function el(t,e){return!t||!e?"":`${t} x ${e}`}function Zr(t){return((t==null?void 0:t.split(":")[0])??"").toUpperCase()}function eo(t){const e=new Map;for(const s of t)e.set(s.key,s),s.ckey&&e.set(s.ckey,s),s.slug&&e.set(s.slug,s);return e}function Tr(t,e){var i;if(!((i=e.possible_values)!=null&&i.length)||!t.startsWith("@"))return t;const s=e.possible_values.find(r=>r.internal_unique_value===t||r.api_value===t);return(s==null?void 0:s.label)??t}function tl(t,e,s){var i;if(t==null||t==="")return t;if(e.regionalVariantsGroupUuid&&typeof t=="object"&&t!==null&&!Array.isArray(t)){const r=s[e.regionalVariantsGroupUuid];if(!r)return t;const o=t[r];return o==null||o===""?t:tl(o,{...e,regionalVariantsGroupUuid:void 0},s)}if((i=e.possible_values)!=null&&i.length){const r=o=>typeof o!="string"?o:Tr(o,e)||o;return Array.isArray(t)?t.map(r):r(t)}return t}function Ip(t,e){var s,i,r;return t[e]??((i=(s=t.info)==null?void 0:s.metadata)==null?void 0:i[e])??((r=t.meta)==null?void 0:r[e])}function sl(t,e){if(!t||typeof t!="object")return[];let s=[];if(Array.isArray(t))s=t;else{const o=new Map(Object.entries(t).filter(([,h])=>Array.isArray(h)).map(([h,u])=>[h.toLowerCase(),u])),a=e==null?void 0:e.toLowerCase(),n=a==null?void 0:a.split("-")[0],l=n?[...o.keys()].find(h=>h.startsWith(`${n}-`)):void 0,c=[a,n,l,"en"].find(h=>h&&o.has(h));s=(c?o.get(c):o.values().next().value)??[]}const i=new Set,r=[];for(const o of s){const a=typeof o=="string"?{sid:o}:o,n=(a==null?void 0:a.sid)||(a==null?void 0:a.slug)||"",l=(a==null?void 0:a.label)||(a==null?void 0:a.slug)||(a==null?void 0:a.sid)||"";!l||i.has(n||l)||(i.add(n||l),r.push({label:l,sid:n}))}return r}function to(t,e,s,i){var r;if(t==null||t==="")return"";if(e.regionalVariantsGroupUuid&&typeof t=="object"&&t!==null&&!Array.isArray(t)){const o=s[e.regionalVariantsGroupUuid];if(!o)return"";const a=t[o];return a==null||a===""?"":to(a,{...e,regionalVariantsGroupUuid:void 0},s,i)}if(e.type===C.DATE&&typeof t=="string")return Zn(t,i);if(e.type===C.ULTRATAGS)return sl(t,i).map(o=>o.label).join(", ");if((r=e.possible_values)!=null&&r.length)return Array.isArray(t)?t.map(o=>Tr(String(o),e)).filter(Boolean).join(", "):Tr(String(t),e);if(Array.isArray(t))return t.join(", ");if(typeof t=="object"){const o=JSON.stringify(t);return o==="{}"||o==="[]"?"":o}return String(t)}const Or=5,Dp=new Set(["title","description"]);function Rp(t){if(t==null)return{keys:[],dropped:[],invalid:!1};if(!Array.isArray(t))return{keys:[],dropped:[],invalid:!0};const e=t.some(i=>typeof i!="string"),s=[...new Set(t.filter(i=>typeof i=="string").map(i=>i.trim()).filter(Boolean))];return{keys:s.slice(0,Or),dropped:s.slice(Or),invalid:e}}function Ta(t){return t.charAt(0).toUpperCase()+t.slice(1).replace(/_/g," ")}function zp(t,e,s){if(!t.length)return[];const i=eo(e);return t.map(r=>{const o=i.get(r);return o?o.label?o:{...o,label:Ta(o.key)}:{key:r,label:Ui(r,Ta(r),s),type:"text",unmodeled:!0}})}function Np(t,e){var r;if(!e.unmodeled){const o=t[e.key];if(o!=null)return o}const s=[(r=t.info)==null?void 0:r.metadata,t.meta],i=[e.key,e.ckey,e.slug].filter(o=>!!o);for(const o of i)for(const a of s){const n=a==null?void 0:a[o];if(n!=null)return n}}function Up(t,e){return t.length===e.length&&t.every((s,i)=>s===e[i]||JSON.stringify(s)===JSON.stringify(e[i]))}function jp(t=console.warn){let e,s,i,r=[];const o=new Set,a=(n,...l)=>{o.has(n)||(o.add(n),t(...l))};return(n,l,c)=>{const h=JSON.stringify(n??null);if(h===e&&l===s&&c===i)return r;const u=Rp(n);u.invalid&&a(`invalid:${h}`,"[asset-picker] thumbnailMetadata expects an array of metadata field keys (strings); got:",n),u.dropped.length&&a(`cap:${h}`,`[asset-picker] thumbnailMetadata supports at most ${Or} fields; ignoring:`,u.dropped);const p=zp(u.keys,l,c);if(l.length){const g=p.filter(v=>v.unmodeled&&!Dp.has(v.key)).map(v=>v.key);if(g.length){const v=l.map(b=>b.key).join("|");a(`unknown:${h}:${v}`,'[asset-picker] thumbnailMetadata keys not found in the metadata model (shown as "—" unless the asset carries them):',g)}}return e=h,s=l,i=c,Up(p,r)||(r=p),r}}const il="ap-last-folder",rl="ap-last-view",ol="ap-last-tab";function _s(t,e){return e?`${t}:${e}`:t}function Oa(t,e){try{localStorage.setItem(_s(il,e),t)}catch{}}function Bp(t){try{return localStorage.getItem(_s(il,t))}catch{return null}}function Vp(t,e){try{localStorage.setItem(_s(rl,e),t)}catch{}}function Kp(t){try{return localStorage.getItem(_s(rl,t))}catch{return null}}function qp(t,e){try{localStorage.setItem(_s(ol,e),t)}catch{}}function Hp(t){try{const e=localStorage.getItem(_s(ol,t));return e==="assets"||e==="folders"||e==="labels"||e==="collections"?e:null}catch{return null}}function Gp(t){const e=t.replace("#",""),s=e.length===3?e[0]+e[0]+e[1]+e[1]+e[2]+e[2]:e,i=parseInt(s.slice(0,2),16)/255,r=parseInt(s.slice(2,4),16)/255,o=parseInt(s.slice(4,6),16)/255;return[i,r,o]}function fr(t){return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Yp(t,e,s){const i=fr(t),r=fr(e),o=fr(s),a=.4122214708*i+.5363325363*r+.0514459929*o,n=.2119034982*i+.6806995451*r+.1073969566*o,l=.0883024619*i+.2817188376*r+.6299787005*o,c=Math.cbrt(a),h=Math.cbrt(n),u=Math.cbrt(l),p=.2104542553*c+.793617785*h-.0040720468*u,g=1.9779984951*c-2.428592205*h+.4505937099*u,v=.0259040371*c+.7827717662*h-.808675766*u,b=Math.sqrt(g*g+v*v);let x=Math.atan2(v,g)*(180/Math.PI);return x<0&&(x+=360),[p,b,x]}function Qp(t){return t>.7}function Wp(t,e){const s=["--sfx-primary","--sfx-primary-foreground","--sfx-primary-10","--sfx-primary-20","--sfx-accent","--sfx-accent-foreground","--sfx-ring","--sfx-selection-bg"];if(!e){for(const p of s)t.style.removeProperty(p);return}const[i,r,o]=Gp(e),[a,n,l]=Yp(i,r,o),c=`${a.toFixed(3)} ${n.toFixed(3)} ${l.toFixed(1)}`,h=`oklch(${c})`,u=Qp(a)?"#000":"#fff";t.style.setProperty("--sfx-primary",h),t.style.setProperty("--sfx-primary-foreground",u),t.style.setProperty("--sfx-primary-10",`oklch(${c} / 0.1)`),t.style.setProperty("--sfx-primary-20",`oklch(${c} / 0.2)`),t.style.setProperty("--sfx-accent",`oklch(${c} / 0.07)`),t.style.setProperty("--sfx-accent-foreground",h),t.style.setProperty("--sfx-ring",`oklch(${c} / 0.7)`),t.style.setProperty("--sfx-selection-bg",`oklch(${c} / 0.08)`)}const so=[{value:"name",labelKey:"sortName",label:"Name"},{value:"created_at",labelKey:"sortUploaded",label:"Uploaded"},{value:"modified_at",labelKey:"sortModified",label:"Modified"},{value:"size",labelKey:"sortSize",label:"Size"},{value:"type",labelKey:"sortFormat",label:"Format"}],Xp=[{value:"relevance",labelKey:"sortRelevance",label:"Relevance"},...so],Jp=[{value:"name",labelKey:"sortName",label:"Name"},{value:"created_at",labelKey:"sortUploaded",label:"Uploaded"},{value:"modified_at",labelKey:"sortModified",label:"Modified"},{value:"files_count_recursive",labelKey:"sortAssetsCount",label:"Assets count"},{value:"files_size_recursive",labelKey:"sortAssetsSize",label:"Assets size"}],Zp=[{value:"name",labelKey:"sortName",label:"Name"}],eu=[{value:"name",labelKey:"sortName",label:"Name"},{value:"created_at",labelKey:"sortUploaded",label:"Uploaded"},{value:"updated_at",labelKey:"sortModified",label:"Modified"}],tu=[{value:"name",labelKey:"sortName",label:"Name"}],ei=E`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`,su=E`
  button:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
    outline-offset: 2px;
  }
`,al=E`
  @media (hover: none) and (pointer: coarse) {
    input,
    textarea,
    select {
      font-size: 16px !important;
    }
  }
`;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const iu={ATTRIBUTE:1,CHILD:2,ELEMENT:6},ru=t=>(...e)=>({_$litDirective$:t,values:e});class ou{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,s,i){this._$Ct=e,this._$AM=s,this._$Ci=i}_$AS(e,s){return this.update(e,s)}update(e,s){return this.render(...s)}}const gr=t=>t.includes("-")?t:t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`);class au extends ou{constructor(e){if(super(e),this._appliedProps=new Set,e.type!==iu.ELEMENT)throw new Error("cspStyle must be used as an element directive: <el ${cspStyle({...})}>")}render(e){return gt}update(e,[s]){if(s===this._lastStyles)return gt;this._lastStyles=s;const{style:i}=e.element,r=s??{};for(const o of this._appliedProps)(!(o in r)||r[o]==null||r[o]==="")&&(i.removeProperty(gr(o)),this._appliedProps.delete(o));for(const[o,a]of Object.entries(r))a!=null&&a!==""?(i.setProperty(gr(o),a),this._appliedProps.add(o)):this._appliedProps.has(o)&&(i.removeProperty(gr(o)),this._appliedProps.delete(o));return gt}}const N=ru(au);function nl(t,e){customElements.get(t)||customElements.define(t,e)}const P=t=>e=>(nl(t,e),e);var nu=Object.defineProperty,lu=Object.getOwnPropertyDescriptor,io=(t,e,s,i)=>{for(var r=i>1?void 0:i?lu(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&nu(e,s,r),r};let Vs=class extends T{constructor(){super(...arguments),this.open=!1}updated(t){var e;super.updated(t),t.has("open")&&(this.open?this.dialog&&!this.dialog.open&&this.dialog.showModal():(e=this.dialog)!=null&&e.open&&this._animateClose())}_animateClose(){const t=this.dialog;if(t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.close();return}t.classList.add("closing"),t.addEventListener("animationend",()=>{t.classList.remove("closing"),t.close()},{once:!0})}}_handleBackdropClick(t){t.target===this.dialog&&this.dispatchEvent(new CustomEvent("ap-cancel",{detail:{reason:"backdrop"},bubbles:!0,composed:!0}))}_handleCancel(t){t.preventDefault(),this.dispatchEvent(new CustomEvent("ap-cancel",{detail:{reason:"escape"},bubbles:!0,composed:!0}))}render(){return d`
      <dialog @click=${this._handleBackdropClick} @cancel=${this._handleCancel}>
        <div class="modal-body">
          <div class="modal-header">
            <slot name="header"></slot>
          </div>
          <div class="modal-content">
            <slot></slot>
          </div>
          <div class="modal-footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </dialog>
    `}};Vs.styles=E`
    :host {
      display: contents;
    }
    dialog:not([open]) {
      display: none;
    }
    dialog {
      position: fixed;
      inset: 0;
      width: 100%;
      max-width: var(--sfx-modal-max-width, 1200px);
      height: var(--sfx-modal-height, 85vh);
      max-height: var(--sfx-modal-max-height, 85vh);
      margin: auto;
      padding: 0;
      border: none;
      border-radius: var(--sfx-modal-radius, 12px);
      box-shadow: var(--sfx-modal-shadow, 0 25px 50px -12px rgb(0 0 0 / 0.25));
      background: var(--sfx-background, oklch(1 0 0));
      overflow: hidden;
      display: flex;
      flex-direction: column;
      font-family: var(--sfx-font-family, system-ui, -apple-system, sans-serif);
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    dialog[open] {
      animation: ap-modal-in 200ms ease-out;
    }
    dialog.closing {
      animation: ap-modal-out 150ms ease-in forwards;
    }
    dialog::backdrop {
      background: var(--sfx-modal-backdrop, rgba(0, 0, 0, 0.5));
      animation: ap-backdrop-in 200ms ease-out;
    }
    @keyframes ap-modal-in {
      from {
        opacity: 0;
        transform: scale(0.95);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
    @keyframes ap-modal-out {
      from {
        opacity: 1;
        transform: scale(1);
      }
      to {
        opacity: 0;
        transform: scale(0.95);
      }
    }
    @keyframes ap-backdrop-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    .modal-body {
      display: flex;
      flex-direction: column;
      height: 100%;
      max-height: var(--sfx-modal-max-height, 85vh);
      overflow: hidden;
    }
    .modal-header {
      flex-shrink: 0;
    }
    .modal-content {
      flex: 1;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
    }
    .modal-footer {
      flex-shrink: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      dialog[open],
      dialog::backdrop,
      dialog.closing {
        animation: none;
      }
    }
  `;io([f({type:Boolean})],Vs.prototype,"open",2);io([et("dialog")],Vs.prototype,"dialog",2);Vs=io([P("ap-modal")],Vs);const Ke=E`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`;var cu=Object.defineProperty,du=Object.getOwnPropertyDescriptor,ti=(t,e,s,i)=>{for(var r=i>1?void 0:i?du(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&cu(e,s,r),r};let Qt=class extends T{constructor(){super(...arguments),this.groups=[],this.selectedFilters={},this.t=(t,e)=>typeof e=="string"?e:t,this._open=!1,this._handleOutsideClick=t=>{this._open&&!t.composedPath().includes(this)&&(this._open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._handleOutsideClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._handleOutsideClick)}_selectVariant(t,e){this.dispatchEvent(new CustomEvent("regional-change",{detail:{groupUuid:t,value:e},bubbles:!0,composed:!0}))}render(){const t=this.groups.length>0;return d`
      <button
        class="trigger ${this._open?"active":""}"
        @click=${()=>this._open=!this._open}
        aria-label=${this.t("regionalFiltersDropdownLabel","Regional settings")}
        title=${this.t("regionalFiltersDropdownLabel","Regional settings")}
      >
        <sfx-icon name="globe" .size=${18}></sfx-icon>
      </button>
      <div class="popover ${this._open?"open":""}">
        ${t?m:d`
              <div class="empty-msg">
                ${this.t("noRegionalSettings","No regional settings configured")}
              </div>
            `}
        ${this.groups.map(e=>d`
            <div class="group">
              <div class="group-label">${e.label}</div>
              ${e.variants.map(s=>{const i=this.selectedFilters[e.uuid]===s.api_value;return d`
                  <button
                    class="variant-option"
                    ?data-selected=${i}
                    @click=${()=>this._selectVariant(e.uuid,s.api_value)}
                  >
                    <span class="variant-label">${s.label}</span>
                    <span class="check-mark"
                      >${i?d`<sfx-icon name="check" .size=${14}></sfx-icon>`:""}</span
                    >
                  </button>
                `})}
            </div>
          `)}
      </div>
    `}};Qt.styles=E`
    :host {
      position: relative;
      display: inline-block;
    }
    .trigger {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: 1px solid transparent;
      border-radius: var(--sfx-radius-sm, 6px);
      background: none;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      cursor: pointer;
    }
    .trigger:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .trigger.active {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .popover {
      display: none;
      position: absolute;
      top: calc(100% + 4px);
      right: 0;
      z-index: 50;
      min-width: 220px;
      max-height: 320px;
      overflow-y: auto;
      background: var(--sfx-card, oklch(1 0 0));
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius, 8px);
      box-shadow: 0 4px 12px rgb(0 0 0 / 0.12);
      padding: 0;
    }
    .popover.open {
      display: block;
    }
    .group {
      padding: 4px 0;
    }
    .group + .group {
      border-top: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
    }
    .group-label {
      padding: 6px 12px 8px;
      font-size: 0.875rem;
      font-weight: 400;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
    }
    .variant-option {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      padding: 6px 16px 6px 24px;
      border: none;
      background: none;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      border-radius: 0;
    }
    .variant-label {
      flex: 1;
    }
    .variant-option:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .variant-option[data-selected] {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.08));
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      font-weight: 400;
    }
    .check-mark {
      width: 16px;
      flex-shrink: 0;
    }
    .empty-msg {
      padding: 12px;
      font-size: 0.8125rem;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
  `;ti([f({type:Array})],Qt.prototype,"groups",2);ti([f({type:Object})],Qt.prototype,"selectedFilters",2);ti([f({attribute:!1})],Qt.prototype,"t",2);ti([y()],Qt.prototype,"_open",2);Qt=ti([P("ap-regional-settings")],Qt);var hu=Object.defineProperty,pu=Object.getOwnPropertyDescriptor,Pe=(t,e,s,i)=>{for(var r=i>1?void 0:i?pu(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&hu(e,s,r),r};const uu=[{value:"assets",labelKey:"tabAssets",labelDefault:"Assets",icon:"gallery-vertical-end"},{value:"folders",labelKey:"tabFolders",labelDefault:"Folders",icon:"folder-open"},{value:"labels",labelKey:"tabLabels",labelDefault:"Labels",icon:"tag"},{value:"collections",labelKey:"tabCollections",labelDefault:"Collections",icon:"layout-grid"}];let Se=class extends T{constructor(){super(...arguments),this.activeTab="assets",this.tabs=["assets","folders"],this.isInsideLabel=!1,this.isInsideCollection=!1,this.isInsideCollectionLeaf=!1,this.viewMode="grid",this.searchQuery="",this.regionalGroups=[],this.regionalFilters={},this.hideClose=!1,this.enableAISearch=!1,this.isAISearchActive=!1,this.t=(t,e)=>typeof e=="string"?e:t,this._localSearch="",this._debouncedSearch=eh(t=>{(t.length===0||t.length>=3)&&this.dispatchEvent(new CustomEvent("search-change",{detail:{value:t},bubbles:!0,composed:!0}))},300)}disconnectedCallback(){super.disconnectedCallback(),this._debouncedSearch.cancel()}willUpdate(t){t.has("searchQuery")&&(this._localSearch=this.searchQuery)}_handleInput(t){const e=t.target.value;this._localSearch=e,this._debouncedSearch(e)}_clearSearch(){this._localSearch="",this._debouncedSearch.cancel(),this.dispatchEvent(new CustomEvent("search-change",{detail:{value:""},bubbles:!0,composed:!0}))}_toggleView(){const t=this.viewMode==="grid"?"list":"grid";this.dispatchEvent(new CustomEvent("view-change",{detail:{mode:t},bubbles:!0,composed:!0}))}_handleTabChange(t){this.dispatchEvent(new CustomEvent("tab-change",{detail:{tab:t.detail.value},bubbles:!0,composed:!0}))}_handleRegionalChange(t){this.dispatchEvent(new CustomEvent("regional-change",{detail:t.detail,bubbles:!0,composed:!0}))}_toggleAISearch(){this.dispatchEvent(new CustomEvent("ai-search-toggle",{detail:{active:!this.isAISearchActive},bubbles:!0,composed:!0}))}_handleClose(){this.dispatchEvent(new CustomEvent("ap-close",{bubbles:!0,composed:!0}))}render(){const{t}=this,e=uu.filter(s=>this.tabs.includes(s.value)).map(s=>({...s,label:t(s.labelKey,s.labelDefault)}));return d`
      <div class="header-row">
        ${e.length>1?d`<sfx-dropdown
              .value=${this.activeTab}
              .options=${e}
              @sfx-change=${this._handleTabChange}
            ></sfx-dropdown>`:m}
        <div class="search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${16}></sfx-icon>
          <input
            type="text"
            placeholder=${this.isAISearchActive?this.activeTab==="folders"?t("aiSearchFoldersPlaceholder","AI search folders and assets"):t("aiSearchAssetsPlaceholder","AI search assets"):this.activeTab==="labels"&&!this.isInsideLabel?t("searchLabelsPlaceholder","Search labels"):this.activeTab==="collections"&&!this.isInsideCollection?t("searchCollectionsPlaceholder","Search collections"):this.activeTab==="collections"&&this.isInsideCollection&&!this.isInsideCollectionLeaf?t("searchCollectionFoldersPlaceholder","Search collection folders"):this.activeTab==="folders"?t("searchFoldersPlaceholder","Search folders and assets"):t("searchAssetsPlaceholder","Search assets")}
            .value=${this.searchQuery}
            @input=${this._handleInput}
          />
          <div class="search-actions">
            ${this._localSearch?d`
                  <button
                    class="clear-btn"
                    @click=${this._clearSearch}
                    aria-label=${t("clearSearch","Clear search")}
                  >
                    <sfx-icon name="close" .size=${14}></sfx-icon>
                  </button>
                `:""}
            ${this.enableAISearch?d`
                  <button
                    class="ai-toggle ${this.isAISearchActive?"active":""}"
                    @click=${this._toggleAISearch}
                    aria-label=${this.isAISearchActive?t("disableAISearch","Disable AI search"):t("enableAISearch","Enable AI search")}
                    title=${this.isAISearchActive?t("aiSearchOn","AI search on"):t("aiSearchOff","AI search off")}
                  >
                    <sfx-icon name="sparkles" .size=${12}></sfx-icon>
                    <span>AI</span>
                  </button>
                `:""}
          </div>
        </div>
        <div class="actions">
          <ap-regional-settings
            .groups=${this.regionalGroups}
            .selectedFilters=${this.regionalFilters}
            .t=${t}
            @regional-change=${this._handleRegionalChange}
          ></ap-regional-settings>
          <button
            class="icon-btn"
            @click=${this._toggleView}
            aria-label=${this.viewMode==="grid"?t("switchToListView","Switch to list view"):t("switchToGridView","Switch to grid view")}
            title=${this.viewMode==="grid"?t("listView","List view"):t("gridView","Grid view")}
          >
            <sfx-icon
              name=${this.viewMode==="grid"?"list":"layout-grid"}
              .size=${18}
            ></sfx-icon>
          </button>
          ${this.hideClose?m:d`
                <div class="divider"></div>
                <button
                  class="icon-btn icon-btn--muted"
                  @click=${this._handleClose}
                  aria-label=${t("close","Close")}
                >
                  <sfx-icon name="close" .size=${18}></sfx-icon>
                </button>
              `}
        </div>
      </div>
    `}};Se.styles=[Ke,E`
      :host {
        display: block;
        padding: 16px 20px;
        border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      }
      .header-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .search-wrapper {
        flex: 1;
        min-width: 0;
        max-width: 548px;
        position: relative;
      }
      .search-icon {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        pointer-events: none;
      }
      input {
        width: 100%;
        height: 36px;
        box-sizing: border-box;
        padding: 0 34px 0 38px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-background, oklch(1 0 0));
        outline: none;
      }
      input:hover {
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      input:focus {
        border-color: var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
        box-shadow: 0 0 0 2px var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
      }
      input:focus-visible {
        outline: none; /* already has focus ring via border-color + box-shadow */
      }
      input::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        font-weight: 400;
      }
      :host([ai-search]) input {
        padding-right: 90px;
      }
      .search-actions {
        position: absolute;
        right: 6px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        gap: 2px;
      }
      .clear-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        border: none;
        border-radius: var(--sfx-radius-sm, 6px);
        background: none;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        cursor: pointer;
        padding: 0;
      }
      .clear-btn:hover {
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .ai-toggle {
        display: flex;
        align-items: center;
        gap: 4px;
        height: 26px;
        padding: 0 8px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        background: none;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        font-size: 12px;
        font-weight: 500;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        cursor: pointer;
        white-space: nowrap;
      }
      .ai-toggle:hover {
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      .ai-toggle.active {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: white;
        border-color: transparent;
      }
      .ai-toggle.active:hover {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: white;
        border-color: transparent;
        opacity: 0.9;
      }
      .icon-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border: 1px solid transparent;
        border-radius: var(--sfx-radius-sm, 6px);
        background: none;
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        cursor: pointer;
      }
      .icon-btn:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .icon-btn:focus-visible {
        outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
        outline-offset: -2px;
      }
      .tab-label {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        padding: 0 4px;
        white-space: nowrap;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-left: auto;
      }
      .divider {
        width: 1px;
        height: 24px;
        background: var(--sfx-border, oklch(92.86% 0.009 247.92));
      }
      .icon-btn--muted {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
    `];Pe([f()],Se.prototype,"activeTab",2);Pe([f({type:Array})],Se.prototype,"tabs",2);Pe([f({type:Boolean})],Se.prototype,"isInsideLabel",2);Pe([f({type:Boolean})],Se.prototype,"isInsideCollection",2);Pe([f({type:Boolean})],Se.prototype,"isInsideCollectionLeaf",2);Pe([f()],Se.prototype,"viewMode",2);Pe([f()],Se.prototype,"searchQuery",2);Pe([f({type:Array})],Se.prototype,"regionalGroups",2);Pe([f({type:Object})],Se.prototype,"regionalFilters",2);Pe([f({type:Boolean})],Se.prototype,"hideClose",2);Pe([f({type:Boolean,reflect:!0,attribute:"ai-search"})],Se.prototype,"enableAISearch",2);Pe([f({type:Boolean})],Se.prototype,"isAISearchActive",2);Pe([f({attribute:!1})],Se.prototype,"t",2);Pe([y()],Se.prototype,"_localSearch",2);Se=Pe([P("ap-header")],Se);var fu=Object.defineProperty,gu=Object.getOwnPropertyDescriptor,ro=(t,e,s,i)=>{for(var r=i>1?void 0:i?gu(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&fu(e,s,r),r};let Ks=class extends T{constructor(){super(...arguments),this.title="",this.open=!1}render(){return this.open?d`
      <div class="popover">
        ${this.title?d`<div class="title">${this.title}</div>`:""}
        <slot></slot>
      </div>
    `:d``}};Ks.styles=E`
    :host {
      display: block;
    }
    .popover {
      position: absolute;
      top: calc(100% + 4px);
      left: 20px;
      z-index: 50;
      width: 320px;
      max-height: 400px;
      overflow-y: auto;
      overscroll-behavior: contain;
      background: var(--sfx-card, oklch(1 0 0));
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius, 8px);
      box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.1);
      padding: 12px;
    }
    .title {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 600;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      margin-bottom: 12px;
    }
  `;ro([f()],Ks.prototype,"title",2);ro([f({type:Boolean})],Ks.prototype,"open",2);Ks=ro([P("ap-filter-popover")],Ks);var mu=Object.defineProperty,vu=Object.getOwnPropertyDescriptor,xs=(t,e,s,i)=>{for(var r=i>1?void 0:i?vu(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&mu(e,s,r),r};function La(t){var i;const e=new Map;for(const r of t){const o=r.category||r.value.split("_")[0];if(!e.has(o)){const n=Di.find(l=>l.value===o);e.set(o,{key:o,labelKey:(n==null?void 0:n.labelKey)||o,label:(n==null?void 0:n.label)||o.charAt(0).toUpperCase()+o.slice(1),icon:(n==null?void 0:n.icon)||"file",extensions:[],totalCount:0})}const a=e.get(o);a.extensions.push({value:r.value,label:r.label||((i=r.value.split("_").pop())==null?void 0:i.toUpperCase())||r.value,count:r.count}),a.totalCount+=r.count}const s=Di.map(r=>r.value);return[...e.values()].sort((r,o)=>{const a=s.indexOf(r.key),n=s.indexOf(o.key);return(a===-1?999:a)-(n===-1?999:n)})}let Ot=class extends T{constructor(){super(...arguments),this.selected=[],this.fileTypes=[],this.t=(t,e)=>typeof e=="string"?e:t,this._search="",this._expanded=new Set}_extValues(t){return t.extensions.map(e=>e.value)}_isGroupFullySelected(t){if(this.selected.includes(t.key))return!0;const e=this._extValues(t);return e.length>0&&e.every(s=>this.selected.includes(s))}_isGroupPartial(t){if(this.selected.includes(t.key))return!1;const e=this._extValues(t),s=e.filter(i=>this.selected.includes(i)).length;return s>0&&s<e.length}_isExtSelected(t,e){return this.selected.includes(e)||this.selected.includes(t)}_toggleGroup(t){const e=this._extValues(t),s=this._isGroupFullySelected(t);let i;if(s){const r=new Set([t.key,...e]);i=this.selected.filter(o=>!r.has(o))}else{const r=new Set(e);i=this.selected.filter(o=>!r.has(o)),i.push(t.key)}this._emit(i)}_toggleExt(t,e){const s=this._extValues(e);let i=[...this.selected];i.includes(e.key)&&(i=i.filter(r=>r!==e.key),i.push(...s)),i.includes(t)?i=i.filter(r=>r!==t):(i.push(t),s.every(r=>i.includes(r))&&(i=i.filter(r=>!s.includes(r)),i.push(e.key))),this._emit(i)}_clearAll(){this._emit([])}_emit(t){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:w.TYPE,values:t,operator:S.IS},bubbles:!0,composed:!0}))}_toggleExpand(t){const e=new Set(this._expanded);e.has(t)?e.delete(t):e.add(t),this._expanded=e}_filteredGroups(t){const e=this._search.toLowerCase().trim();return e?t.map(s=>{if(s.label.toLowerCase().includes(e)||s.key.toLowerCase().includes(e))return s;const r=s.extensions.filter(o=>o.label.toLowerCase().includes(e)||o.value.toLowerCase().includes(e));return r.length===0?null:{...s,extensions:r}}).filter(s=>s!==null):t}_toggleCategory(t){const e=this.selected.includes(t)?this.selected.filter(s=>s!==t):[...this.selected,t];this._emit(e)}updated(t){if(t.has("fileTypes")&&this.fileTypes.length>0){const e=La(this.fileTypes),s=new Set(this._expanded);for(const i of e)(this._isGroupFullySelected(i)||this._isGroupPartial(i))&&s.add(i.key);this._expanded=s}}render(){if(this.fileTypes.length===0)return this._renderFallback();const t=La(this.fileTypes),e=this._filteredGroups(t),s=this.selected.length>0;return d`
      <input
        class="search-input"
        type="text"
        .placeholder=${this.t("searchFormatsPlaceholder","Search formats...")}
        .value=${this._search}
        @input=${i=>{this._search=i.target.value}}
      />
      <div class="header-row">
        <span class="section-label">${this.t("formats","Formats")}</span>
        ${s?d`<button class="clear-btn" @click=${this._clearAll}>
              ${this.t("clearAll","Clear all")}
            </button>`:m}
      </div>
      <div class="groups">
        ${e.length===0&&this._search.trim()?d`<div class="no-results">${this.t("noFormatsFound","No formats found")}</div>`:e.map(i=>this._renderGroup(i))}
      </div>
    `}_renderGroup(t){const e=this._expanded.has(t.key)||this._search.trim().length>0,s=this._isGroupFullySelected(t),i=this._isGroupPartial(t);return d`
      <div
        class="group-header ${s||i?"selected":""}"
        @click=${()=>this._toggleExpand(t.key)}
      >
        <svg
          class="group-chevron ${e?"expanded":""}"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
        <sfx-icon name=${t.icon} size="16"></sfx-icon>
        <span class="group-label">${this.t(t.labelKey,t.label)}</span>
        <sfx-checkbox
          ?checked=${s}
          ?indeterminate=${i}
          @click=${r=>r.stopPropagation()}
          @sfx-toggle=${()=>this._toggleGroup(t)}
        ></sfx-checkbox>
      </div>
      ${e?d`
            <div class="extensions">
              ${t.extensions.map(r=>d`
                  <div class="ext-row" @click=${()=>this._toggleExt(r.value,t)}>
                    <sfx-checkbox
                      ?checked=${this._isExtSelected(r.value,t.key)}
                      @click=${o=>o.stopPropagation()}
                      @sfx-toggle=${()=>this._toggleExt(r.value,t)}
                    ></sfx-checkbox>
                    <span class="ext-label">${r.label}</span>
                  </div>
                `)}
            </div>
          `:m}
    `}_renderFallback(){return d`
      <div class="options">
        <span class="section-label">${this.t("formats","Formats")}</span>
        ${Di.map(t=>d`
            <div
              class="option ${this.selected.includes(t.value)?"selected":""}"
              @click=${()=>this._toggleCategory(t.value)}
            >
              <sfx-checkbox ?checked=${this.selected.includes(t.value)}></sfx-checkbox>
              <sfx-icon name=${t.icon} size="16"></sfx-icon>
              <span class="option-label">${t.label}</span>
            </div>
          `)}
      </div>
    `}};Ot.styles=E`
    :host {
      display: block;
    }

    .header-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
    }

    .section-label {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      cursor: default;
    }

    .clear-btn {
      background: none;
      border: none;
      font-size: 0.75rem;
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      cursor: pointer;
      padding: 2px 4px;
      border-radius: var(--sfx-radius-sm, 6px);
    }
    .clear-btn:hover {
      text-decoration: underline;
    }

    .search-input {
      width: 100%;
      box-sizing: border-box;
      padding: 6px 10px;
      margin-bottom: 8px;
      border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
      border-radius: var(--sfx-radius-sm, 6px);
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      background: var(--sfx-background, oklch(1 0 0));
      outline: none;
    }
    .search-input:focus {
      border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .search-input::placeholder {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }

    .groups {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .group-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border-radius: var(--sfx-radius-sm, 6px);
      cursor: pointer;
      transition: background 150ms;
      user-select: none;
    }
    .group-header:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }

    .group-chevron {
      flex-shrink: 0;
      width: 14px;
      height: 14px;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      transition: transform 150ms;
    }
    .group-chevron.expanded {
      transform: rotate(90deg);
    }

    sfx-icon {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      flex-shrink: 0;
    }
    .group-header.selected sfx-icon {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }

    .group-label {
      flex: 1;
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }

    .extensions {
      display: flex;
      flex-direction: column;
      gap: 1px;
      padding-left: 22px;
    }

    .ext-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 4px 8px;
      border-radius: var(--sfx-radius-sm, 6px);
      cursor: pointer;
      transition: background 150ms;
    }
    .ext-row:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }

    .ext-label {
      flex: 1;
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }

    /* Fallback flat list (no API data) */
    .options {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .option {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 8px;
      border-radius: var(--sfx-radius-sm, 6px);
      cursor: pointer;
      transition: background 150ms;
    }
    .option:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .option-label {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .option.selected sfx-icon {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }

    .no-results {
      padding: 12px;
      text-align: center;
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
  `;xs([f({type:Array})],Ot.prototype,"selected",2);xs([f({type:Array})],Ot.prototype,"fileTypes",2);xs([f({attribute:!1})],Ot.prototype,"t",2);xs([y()],Ot.prototype,"_search",2);xs([y()],Ot.prototype,"_expanded",2);Ot=xs([P("ap-filter-type")],Ot);const ct=E`
  :host {
    display: block;
  }

  .filter-content {
    position: relative;
    padding: 0;
  }

  /* ── Clear all button ── */
  .clear-btn {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 1;
    padding: 0;
    border: none;
    background: none;
    font-size: var(--sfx-font-size-sm, 0.875rem);
    font-family: inherit;
    color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    cursor: pointer;
    opacity: 0.9;
  }
  .clear-btn:hover:not(:disabled) {
    opacity: 1;
    text-decoration: underline;
  }
  .clear-btn:disabled {
    opacity: 0.4;
    cursor: default;
  }

  /* ── Section label ── */
  .section-label {
    display: block;
    font-size: var(--sfx-font-size-sm, 0.875rem);
    font-weight: 400;
    color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
    margin-bottom: 8px;
    cursor: default;
  }

  /* ── Section header (label + clear-btn row) ── */
  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }
  .section-header .section-label {
    margin-bottom: 0;
  }
  .section-header .clear-btn {
    position: static;
  }

  /* ── Section spacing ── */
  .filter-section {
    position: relative;
    margin-bottom: 20px;
  }
  .filter-section:last-child {
    margin-bottom: 0;
  }

  /* ── Separator ── */
  .separator {
    height: 1px;
    background: var(--sfx-border, oklch(92.86% 0.009 247.92));
    margin: 16px 0;
  }

  /* ── Info alert ── */
  .info-alert {
    display: flex;
    gap: 8px;
    padding: 10px 12px;
    background: oklch(0.97 0.01 245);
    border: 1px solid oklch(0.92 0.015 245);
    border-radius: var(--sfx-radius-sm, 6px);
    font-size: 0.8125rem;
    color: var(--sfx-info-foreground, oklch(0.391 0.091 241.289));
    line-height: 1.4;
    margin-top: 16px;
  }
  .info-alert sfx-icon {
    flex-shrink: 0;
    margin-top: 1px;
    color: var(--sfx-info, oklch(0.632 0.161 245.564));
  }

  /* ── Text/Number inputs ── */
  .filter-input {
    box-sizing: border-box;
    width: 100%;
    height: 36px;
    padding: 0 10px;
    border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
    border-radius: var(--sfx-radius-sm, 6px);
    font-size: var(--sfx-font-size-sm, 0.875rem);
    font-family: inherit;
    color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    background: var(--sfx-background, oklch(1 0 0));
    outline: none;
    transition: border-color 150ms;
  }
  .filter-input:focus {
    border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
  }
  .filter-input:disabled {
    opacity: 0.5;
    cursor: default;
  }
  .filter-input::placeholder {
    color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    font-weight: 400;
  }

  textarea.filter-input {
    min-height: 60px;
    resize: vertical;
  }

  /* ── Input label ── */
  .input-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 400;
    color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
    margin-bottom: 4px;
  }
  .input-label[aria-disabled='true'] {
    opacity: 0.5;
  }

  /* ── Grid layouts ── */
  .grid-2 {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 12px;
  }
  .grid-3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
  }

  /* ── Removable chip ── */
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
    border-radius: 9999px;
    font-size: 0.8125rem;
    color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    background: var(--sfx-background, oklch(1 0 0));
    max-width: 200px;
  }
  .chip-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .chip-remove {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border: none;
    background: none;
    color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    cursor: pointer;
    padding: 0;
    flex-shrink: 0;
  }
  .chip-remove:hover {
    color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
  }
  .chips-wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  /* ── Error text ── */
  .error-text {
    font-size: 0.8125rem;
    color: var(--sfx-destructive, oklch(0.577 0.215 27.325));
    margin-top: 4px;
  }

  /* ── Search input (flush with popover edges, like tags) ── */
  .search-wrapper {
    position: sticky;
    top: -10px;
    z-index: 2;
    background: var(--sfx-card, oklch(1 0 0));
    margin: -10px -8px 10px;
  }
  .search-wrapper .search-icon {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    pointer-events: none;
  }
  .search-input {
    width: 100%;
    padding: 8px 32px 8px 32px;
    border: none;
    border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
    border-radius: 0;
    font-size: var(--sfx-font-size-sm, 0.875rem);
    font-family: inherit;
    color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    background: transparent;
    outline: none;
  }
  .search-input::placeholder {
    color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    font-weight: 400;
  }
  .search-clear {
    position: absolute;
    right: 6px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border: none;
    background: none;
    color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    cursor: pointer;
    padding: 0;
  }
  .search-clear:hover {
    color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
  }

  /* ── Options list (checkbox-based) ── */
  .options-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .options-list.short {
    max-height: none;
    overflow-y: visible;
  }
  .no-results {
    padding: 12px;
    text-align: center;
    font-size: var(--sfx-font-size-sm, 0.875rem);
    color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
  }
`;var bu=Object.defineProperty,_u=Object.getOwnPropertyDescriptor,yt=(t,e,s,i)=>{for(var r=i>1?void 0:i?_u(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&bu(e,s,r),r};let Je=class extends T{constructor(){super(...arguments),this.filterKey=w.DATE,this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this.field="created",this.kind=null,this.preset="",this.from="",this.to=""}get _isLicenseExpiry(){return this.filterKey===w.LICENSE_EXPIRY}get _rangeOptions(){return(this._isLicenseExpiry?qn:Kn).map(e=>({...e,label:this.t(e.labelKey,e.label)}))}get _fieldOptions(){return Vn.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}get _todayStr(){return ut(new Date)}get _hasFilter(){return!!(this.kind||this.preset||this.from||this.to)}_kindFromValue(t){return["before","after","between","specific"].includes(t)?t:"preset"}_selectField(t){this.field=t,this._dispatchChange()}_selectPreset(t){if(!t){this._clearAll();return}const e=this._kindFromValue(t);if(this.kind=e,this.preset=t,["before","after","between","specific"].includes(t)){this.from="",this.to="",this.requestUpdate();return}const s=us(t);s&&(this.from=s.from,this.to=s.to??""),this._dispatchChange()}_clearAll(){this.field="created",this.kind=null,this.preset="",this.from="",this.to="",this._dispatchChange()}_dispatchChange(){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:this.filterKey,values:{field:this.field,kind:this.kind,preset:this.preset,from:this.from,to:this.to}},bubbles:!0,composed:!0}))}_handleDateInput(t,e){const s=e.target.value,i=s?new Date(s+"T00:00:00").toISOString():"";if(t==="from"?this.from=i:this.to=i,this.preset==="specific"&&t==="from"&&i){const r=new Date(s+"T23:59:59");this.to=r.toISOString()}this.preset==="after"&&t==="from"&&i&&(this.to=new Date().toISOString()),this.preset==="before"&&t==="to"&&i&&(this.from=new Date(0).toISOString()),this._dispatchChange()}_renderDateTypeSection(){return this._isLicenseExpiry?m:d`
      <div class="filter-section">
        <span class="section-label">${this.t("dateType","Date type")}</span>
        <sfx-radio-group
          .options=${this._fieldOptions}
          .value=${this.field}
          @sfx-change=${t=>this._selectField(t.detail.value)}
        ></sfx-radio-group>
      </div>
    `}_renderRangeSection(){return d`
      <div class="filter-section">
        <span class="section-label">${this.t("dateRange","Range")}</span>
        <sfx-radio-group
          clearable
          columns="2"
          .options=${this._rangeOptions}
          .value=${this.preset}
          @sfx-change=${t=>this._selectPreset(t.detail.value)}
        ></sfx-radio-group>
      </div>
    `}_renderDateInputs(){const t=this.preset;if(!["before","after","between","specific"].includes(t))return m;const e=this.from?Ni(this.from):"",s=this.to?Ni(this.to):"",i=this._todayStr;return t==="specific"?d`
        <div class="filter-section date-inputs">
          <div>
            <span class="input-label">${this.t("date","Date")}</span>
            <sfx-date-input
              .locale=${it(this.locale)}
              max=${i}
              .value=${e}
              @change=${r=>this._handleDateInput("from",r)}
            ></sfx-date-input>
          </div>
        </div>
      `:t==="before"?d`
        <div class="filter-section date-inputs">
          <div>
            <span class="input-label">${this.t("endDate","End date")}</span>
            <sfx-date-input
              .locale=${it(this.locale)}
              max=${i}
              .value=${s}
              @change=${r=>this._handleDateInput("to",r)}
            ></sfx-date-input>
          </div>
        </div>
      `:t==="after"?d`
        <div class="filter-section date-inputs">
          <div>
            <span class="input-label">${this.t("startDate","Start date")}</span>
            <sfx-date-input
              .locale=${it(this.locale)}
              max=${i}
              .value=${e}
              @change=${r=>this._handleDateInput("from",r)}
            ></sfx-date-input>
          </div>
        </div>
      `:d`
      <div class="filter-section date-inputs">
        <div class="grid-2">
          <div>
            <span class="input-label">${this.t("startDate","Start date")}</span>
            <sfx-date-input
              .locale=${it(this.locale)}
              max=${s||i}
              .value=${e}
              @change=${r=>this._handleDateInput("from",r)}
            ></sfx-date-input>
          </div>
          <div>
            <span class="input-label">${this.t("endDate","End date")}</span>
            <sfx-date-input
              .locale=${it(this.locale)}
              min=${e}
              max=${i}
              .value=${s}
              @change=${r=>this._handleDateInput("to",r)}
            ></sfx-date-input>
          </div>
        </div>
      </div>
    `}render(){return d`
      <div class="filter-content">
        <button class="clear-btn" ?disabled=${!this._hasFilter} @click=${()=>this._clearAll()}>
          ${this.t("clearAll","Clear all")}
        </button>
        ${this._renderDateTypeSection()} ${this._renderRangeSection()} ${this._renderDateInputs()}
      </div>
    `}};Je.styles=[ct,E`
      .date-inputs {
        margin-top: 4px;
      }
    `];yt([f()],Je.prototype,"filterKey",2);yt([f({attribute:!1})],Je.prototype,"t",2);yt([f()],Je.prototype,"locale",2);yt([f()],Je.prototype,"field",2);yt([f()],Je.prototype,"kind",2);yt([f()],Je.prototype,"preset",2);yt([f()],Je.prototype,"from",2);yt([f()],Je.prototype,"to",2);Je=yt([P("ap-filter-date")],Je);var xu=Object.defineProperty,yu=Object.getOwnPropertyDescriptor,es=(t,e,s,i)=>{for(var r=i>1?void 0:i?yu(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&xu(e,s,r),r};let vt=class extends T{constructor(){super(...arguments),this.tags=[],this.selected=[],this.filterKey=w.TAGS,this.t=(t,e)=>typeof e=="string"?e:t,this._search=""}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{var t;return(t=this._searchInput)==null?void 0:t.focus()})}get _suggestedTags(){return this.tags.filter(t=>t.primary)}get _otherTags(){return this.tags.filter(t=>!t.primary)}get _atLimit(){return this.selected.length>=cr}get _isSearching(){return this._search.trim().length>0}_toggle(t){const e=this.selected.includes(t);if(!e&&this._atLimit)return;const s=e?this.selected.filter(i=>i!==t):[...this.selected,t];this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:this.filterKey,values:s,operator:S.IS},bubbles:!0,composed:!0}))}_remove(t){const e=this.selected.filter(s=>s!==t);this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:this.filterKey,values:e,operator:S.IS},bubbles:!0,composed:!0}))}_clearAll(){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:this.filterKey,values:[],operator:S.IS},bubbles:!0,composed:!0}))}_onSearchInput(t){this._search=t.target.value}_clearSearch(){this._search=""}_getTagBySid(t){return this.tags.find(e=>e.sid===t)}_renderTagItem(t){const e=this.selected.includes(t.sid),s=!e&&this._atLimit;return d`
      <div
        class="tag-item ${s?"disabled":""}"
        title=${s?`You can select up to ${cr} tags`:m}
        @click=${()=>!s&&this._toggle(t.sid)}
      >
        <sfx-checkbox ?checked=${e}></sfx-checkbox>
        <span class="tag-name">${t.label}</span>
      </div>
    `}render(){const t=this._search.toLowerCase().trim();return d`
      <div class="filter-content">
        <div class="filter-header">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="tag-search"
            type="text"
            .placeholder=${this.t("searchTagsPlaceholder","Search tags")}
            .value=${this._search}
            @input=${this._onSearchInput}
          />
          ${this._search?d`
                <button class="search-clear" @click=${this._clearSearch}>
                  <sfx-icon name="close" .size=${12}></sfx-icon>
                </button>
              `:m}
        </div>

        <!-- Selected chips (when not searching) -->
        ${!this._isSearching&&this.selected.length>0?d`
              <div class="filter-section">
                <div class="section-header">
                  <span class="section-label">Selected</span>
                  <button class="clear-btn" @click=${this._clearAll}>Clear all</button>
                </div>
                <div class="chips-wrap">
                  ${this.selected.map(e=>{const s=this._getTagBySid(e);return s?d`
                      <div class="chip">
                        <span class="chip-label">${s.label}</span>
                        <button class="chip-remove" @click=${()=>this._remove(e)}>
                          <sfx-icon name="close" .size=${10}></sfx-icon>
                        </button>
                      </div>
                    `:m})}
                </div>
              </div>
            `:m}
        ${this._isSearching?this._renderSearchResults(t):this._renderSections()}

        <!-- Limit warning -->
        ${this._atLimit?d`
              <div class="info-alert">
                <sfx-icon name="info" .size=${14}></sfx-icon>
                <span>You can select up to ${cr} tags.</span>
              </div>
            `:m}
      </div>
    `}_renderSearchResults(t){const e=r=>r.toLowerCase().includes(t),s=this._suggestedTags.filter(r=>e(r.label)).slice(0,50),i=this._otherTags.filter(r=>e(r.label)).slice(0,50);return s.length===0&&i.length===0?d`<div class="no-results">${this.t("noTagsFound","No tags found")}</div>`:d`
      ${s.length>0?d`
            <div class="filter-section">
              <div class="section-header">
                <span class="section-label">${this.t("suggestedTags","Suggested tags")}</span>
                <button
                  class="clear-btn"
                  ?disabled=${this.selected.length===0}
                  @click=${this._clearAll}
                >
                  ${this.t("clearAll","Clear all")}
                </button>
              </div>
              <div class="options-list short">
                ${s.map(r=>this._renderTagItem(r))}
              </div>
            </div>
          `:m}
      ${i.length>0?d`
            <div class="filter-section">
              <div class="section-header">
                ${s.length===0?d`<span class="section-label">${this.t("allTags","All tags")}</span>
                      <button
                        class="clear-btn"
                        ?disabled=${this.selected.length===0}
                        @click=${this._clearAll}
                      >
                        ${this.t("clearAll","Clear all")}
                      </button>`:d`<span class="section-label">${this.t("allTags","All tags")}</span>`}
              </div>
              <div class="options-list">
                ${i.map(r=>this._renderTagItem(r))}
              </div>
            </div>
          `:m}
    `}_renderSections(){if(this.tags.length===0)return d`<div class="no-results">${this.t("noTagsAvailable","No tags available")}</div>`;const t=this._suggestedTags.filter(e=>!this.selected.includes(e.sid));return d`
      <div class="filter-section">
        ${t.length>0?d`<span class="section-label">${this.t("suggestedTags","Suggested tags")}</span>`:m}
        ${t.length>0?d`
              <div class="options-list short">
                ${t.map(e=>this._renderTagItem(e))}
              </div>
            `:m}
      </div>

      ${t.length>0?d`<div class="separator"></div>`:m}

      <div class="hint-message">
        ${this.t("findMoreTagsBySearch","Find more tags by using search")}
      </div>
    `}};vt.styles=[Ke,ct,E`
      .tag-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 8px;
        border-radius: var(--sfx-radius-sm, 6px);
        cursor: pointer;
        transition: background 150ms;
      }

      .tag-item:hover:not(.disabled) {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }

      .tag-item.disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .tag-item.disabled:hover {
        background: none;
      }

      .tag-name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .hint-message {
        font-size: 0.8125rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        padding: 8px 0;
      }

      /* Sticky search within popover scroll */
      .filter-header {
        position: sticky;
        top: -10px;
        z-index: 1;
        background: var(--sfx-card, oklch(1 0 0));
        margin: -10px -8px 10px;
      }

      .filter-header .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        pointer-events: none;
      }

      .tag-search {
        width: 100%;
        padding: 8px 32px 8px 32px;
        border: none;
        border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: transparent;
        outline: none;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
      }

      .tag-search::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        font-weight: 400;
      }

      .search-clear {
        top: 50%;
        transform: translateY(-50%);
        right: 8px;
      }

      .options-list {
        max-height: none;
        overflow-y: visible;
      }
    `];es([f({type:Array})],vt.prototype,"tags",2);es([f({type:Array})],vt.prototype,"selected",2);es([f()],vt.prototype,"filterKey",2);es([f({attribute:!1})],vt.prototype,"t",2);es([et(".tag-search")],vt.prototype,"_searchInput",2);es([y()],vt.prototype,"_search",2);vt=es([P("ap-filter-tags")],vt);var wu=Object.defineProperty,$u=Object.getOwnPropertyDescriptor,ys=(t,e,s,i)=>{for(var r=i>1?void 0:i?$u(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&wu(e,s,r),r};let Lt=class extends T{constructor(){super(...arguments),this.labels=[],this.selected=[],this.t=(t,e)=>typeof e=="string"?e:t,this._search=""}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{var t;return(t=this._searchInput)==null?void 0:t.focus()})}get _atLimit(){return this.selected.length>=As}get _isSearching(){return this._search.trim().length>0}_toggle(t){const e=this.selected.includes(t);if(!e&&this._atLimit)return;const s=e?this.selected.filter(i=>i!==t):[...this.selected,t];this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:w.LABELS,values:s,operator:S.IS},bubbles:!0,composed:!0}))}_remove(t){const e=this.selected.filter(s=>s!==t);this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:w.LABELS,values:e,operator:S.IS},bubbles:!0,composed:!0}))}_clearAll(){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:w.LABELS,values:[],operator:S.IS},bubbles:!0,composed:!0}))}_onSearchInput(t){this._search=t.target.value}_clearSearch(){this._search=""}_getLabelBySid(t){return this.labels.find(e=>e.sid===t)}_renderLabelItem(t){const e=this.selected.includes(t.sid),s=!e&&this._atLimit;return d`
      <div
        class="label-item ${s?"disabled":""}"
        title=${s?this.t("labelsLimitTitle",`You can select up to ${As} labels`,{count:As}):m}
        @click=${()=>!s&&this._toggle(t.sid)}
      >
        <sfx-checkbox ?checked=${e}></sfx-checkbox>
        <span class="label-icon" ${N({color:t.color||"#94a3b8"})}>
          <sfx-icon name="tag" .size=${16}></sfx-icon>
        </span>
        <span class="label-name">${t.name}</span>
        <span class="count">${t.assets_count??0}</span>
      </div>
    `}render(){const t=this._search.toLowerCase().trim(),e=this.labels.filter(s=>s.name.toLowerCase().includes(t));return d`
      <div class="filter-content">
        <!-- Search input -->
        <div class="search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="search-input"
            type="text"
            .placeholder=${this.t("searchLabelsPlaceholder","Search labels")}
            .value=${this._search}
            @input=${this._onSearchInput}
          />
          ${this._search?d`
                <button class="search-clear" @click=${this._clearSearch}>
                  <sfx-icon name="close" .size=${12}></sfx-icon>
                </button>
              `:m}
        </div>

        <!-- Selected chips (when not searching) -->
        ${!this._isSearching&&this.selected.length>0?d`
              <div class="filter-section">
                <div class="section-header">
                  <span class="section-label">${this.t("selected","Selected")}</span>
                  <button class="clear-btn" @click=${this._clearAll}>
                    ${this.t("clearAll","Clear all")}
                  </button>
                </div>
                <div class="chips-wrap">
                  ${this.selected.map(s=>{const i=this._getLabelBySid(s);return i?d`
                      <div class="chip">
                        <span class="chip-icon" ${N({color:i.color||"#94a3b8"})}>
                          <sfx-icon name="tag" .size=${12}></sfx-icon>
                        </span>
                        <span class="chip-label">${i.name}</span>
                        <button class="chip-remove" @click=${()=>this._remove(s)}>
                          <sfx-icon name="close" .size=${10}></sfx-icon>
                        </button>
                      </div>
                    `:m})}
                </div>
              </div>
            `:m}

        <!-- Labels list -->
        <div class="filter-section">
          <div class="section-header">
            <span class="section-label">${this.t("allLabels","All labels")}</span>
            <button
              class="clear-btn"
              ?disabled=${this.selected.length===0}
              @click=${this._clearAll}
            >
              ${this.t("clearAll","Clear all")}
            </button>
          </div>
          <div class="options-list">
            ${e.length===0?d`<div class="no-results">${this.t("noLabelsFound","No labels found")}</div>`:e.map(s=>this._renderLabelItem(s))}
          </div>
        </div>

        <!-- Limit warning -->
        ${this._atLimit?d`
              <div class="info-alert">
                <sfx-icon name="info" .size=${14}></sfx-icon>
                <span
                  >${this.t("labelsLimitAlert",`You can select up to ${As} labels.`,{count:As})}</span
                >
              </div>
            `:m}
      </div>
    `}};Lt.styles=[ct,E`
      .label-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 8px;
        border-radius: var(--sfx-radius-sm, 6px);
        cursor: pointer;
        transition: background 150ms;
      }

      .label-item:hover:not(.disabled) {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }

      .label-item.disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .label-item.disabled:hover {
        background: none;
      }

      .label-icon {
        flex-shrink: 0;
        line-height: 0;
      }

      .label-name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .count {
        font-size: 0.75rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        flex-shrink: 0;
      }

      .chip-icon {
        flex-shrink: 0;
        line-height: 0;
      }
    `];ys([f({type:Array})],Lt.prototype,"labels",2);ys([f({type:Array})],Lt.prototype,"selected",2);ys([f({attribute:!1})],Lt.prototype,"t",2);ys([et(".search-input")],Lt.prototype,"_searchInput",2);ys([y()],Lt.prototype,"_search",2);Lt=ys([P("ap-filter-labels")],Lt);function ku(t){return{async listChildren(e,{offset:s,limit:i}){const r=await ia(t,{folderPath:e,offset:s,limit:i});return{folders:r,hasMore:r.length===i}},async search(e,{rootPath:s,limit:i}){return ia(t,{folderPath:s,q:e,recursive:1,limit:i})},async create(e,s){return an(t,e,s)},async checkPermissions(e,s){const i=await t.get(`/folder/${encodeURIComponent(e)}/permissions`),r=i==null?void 0:i.permissions;return Array.isArray(r)?s.every(o=>r.includes(o)):!1}}}const Su=200,Cu=10,Au=500,Pa={query:"",status:"idle",results:[],truncated:!1};function Eu(t,e="/"){const s=e.replace(/\/+$/,"")||"/";if(t===s)return[s];const i=s==="/"?"/":`${s}/`;if(!t.startsWith(i))return[s];const r=t.slice(i.length).split("/").filter(Boolean),o=[s];let a=s==="/"?"":s;for(const n of r)a=`${a}/${n}`,o.push(a);return o}function mr(t){return[...t].sort((e,s)=>e.name.localeCompare(s.name))}class Fu{constructor(e){var s;this.state={children:{},nodeStatus:{},expanded:new Set,search:Pa},this.listeners=new Set,this.loadSeq=new Map,this.searchSeq=0,this.revealSeq=0,this.source=e.source,this.rootPath=((s=e.rootPath)==null?void 0:s.replace(/\/+$/,""))||"/",this.pageSize=e.pageSize??Su,this.maxAutoPages=e.maxAutoPages??Cu,this.searchLimit=e.searchLimit??Au}getState(){return this.state}async setSource(e){var s;if(e!==this.source){this.source=e,(s=this.searchAbort)==null||s.abort(),this.searchAbort=void 0,this.searchSeq+=1;for(const i of this.loadSeq.keys())this.nextSeq(i);await this.loadChildren(this.rootPath,{force:!0})}}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}set(e){this.state={...this.state,...e};for(const s of this.listeners)s(this.state)}setStatus(e,s){this.set({nodeStatus:{...this.state.nodeStatus,[e]:s}})}errorAfter(e,s=this.state.search){return Object.values(e).some(r=>r==="error")||s.status==="error"?this.state.error:void 0}nextSeq(e){const s=(this.loadSeq.get(e)??0)+1;return this.loadSeq.set(e,s),s}async loadChildren(e,s={}){const i=this.state.nodeStatus[e];if(!s.force&&(i==="loading"||i==="loaded"||i==="partial"))return;const r=this.nextSeq(e);this.setStatus(e,"loading");try{const{folders:o,exhausted:a}=await this.fetchPages(e,0);if(r!==this.loadSeq.get(e))return;const n={...this.state.nodeStatus,[e]:a?"loaded":"partial"};this.set({children:{...this.state.children,[e]:mr(o)},nodeStatus:n,error:this.errorAfter(n)})}catch(o){if(r!==this.loadSeq.get(e))return;this.set({nodeStatus:{...this.state.nodeStatus,[e]:"error"},error:vr(o)})}}async loadMore(e){if(this.state.nodeStatus[e]!=="partial")return;const s=this.nextSeq(e),i=this.state.children[e]??[];this.setStatus(e,"loading");try{const{folders:r,exhausted:o}=await this.fetchPages(e,i.length);if(s!==this.loadSeq.get(e))return;const a={...this.state.nodeStatus,[e]:o?"loaded":"partial"};this.set({children:{...this.state.children,[e]:mr([...i,...r])},nodeStatus:a,error:this.errorAfter(a)})}catch(r){if(s!==this.loadSeq.get(e))return;this.set({nodeStatus:{...this.state.nodeStatus,[e]:"partial"},error:vr(r)})}}async fetchPages(e,s){const i=[];let r=s;for(let o=0;o<this.maxAutoPages;o+=1){const a=await this.source.listChildren(e,{offset:r,limit:this.pageSize});if(i.push(...a.folders),r+=a.folders.length,!a.hasMore)return{folders:i,exhausted:!0}}return{folders:i,exhausted:!1}}collapseAll(){this.state.expanded.size&&this.set({expanded:new Set})}async toggle(e){const s=new Set(this.state.expanded);if(s.has(e)){s.delete(e),this.set({expanded:s});return}s.add(e),this.set({expanded:s}),await this.loadChildren(e)}async reveal(e){const s=this.revealSeq+=1,i=Eu(e,this.rootPath),r=i.slice(0,-1);if(await Promise.all(i.map(a=>this.loadChildren(a))),s!==this.revealSeq)return;const o=new Set(this.state.expanded);for(const a of r)o.add(a);this.set({expanded:o})}clearSearch(){var e;(e=this.searchAbort)==null||e.abort(),this.searchAbort=void 0,this.searchSeq+=1,this.set({search:Pa})}async runSearch(e){var o;const s=e.trim();if(!s){this.clearSearch();return}if(!this.source.search)return;(o=this.searchAbort)==null||o.abort();const i=new AbortController;this.searchAbort=i;const r=this.searchSeq+=1;this.set({search:{...this.state.search,query:s,status:"loading"}});try{const a=await this.source.search(s,{rootPath:this.rootPath,limit:this.searchLimit,signal:i.signal});if(r!==this.searchSeq)return;const n={query:s,status:"done",results:a,truncated:a.length===this.searchLimit};this.set({search:n,error:this.errorAfter(this.state.nodeStatus,n)})}catch(a){if(r!==this.searchSeq)return;this.set({search:{query:s,status:"error",results:[],truncated:!1},error:vr(a)})}}async createFolder(e,s){if(!this.source.create)throw new Error("This folder source does not support creation");const i=await this.source.create(e,s),r=s.replace(/\/+$/,"")||"/",o=i??{uuid:"",name:e,path:r==="/"?`/${e}`:`${r}/${e}`,parentPath:r},a=this.state.children[r]??[],n=new Set(this.state.expanded);return n.add(r),this.set({children:{...this.state.children,[r]:mr([...a,o])},nodeStatus:{...this.state.nodeStatus,[r]:this.state.nodeStatus[r]==="partial"?"partial":"loaded"},expanded:n}),this.loadChildren(r,{force:!0}),o}async refresh(e){const s=e??Object.keys(this.state.children);await Promise.all(s.map(i=>this.loadChildren(i,{force:!0})))}}function vr(t){return t instanceof Error?t.message:String(t)}var Tu=Object.defineProperty,Ou=Object.getOwnPropertyDescriptor,wt=(t,e,s,i)=>{for(var r=i>1?void 0:i?Ou(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Tu(e,s,r),r};const Lu=300;let Ze=class extends T{constructor(){super(...arguments),this.rootPath="/",this.selected=[],this.options=null,this.missing=[],this.t=$i,this._search="",this._tree=null,this._unsubscribe=null,this._searchTimer=null,this._selectedKeysCache=null}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{var t;return(t=this._searchInput)==null?void 0:t.focus()})}disconnectedCallback(){super.disconnectedCallback(),this._searchTimer&&clearTimeout(this._searchTimer),this._dropTree()}willUpdate(t){if(this.options){this._tree&&this._dropTree();return}(t.has("apiClient")||t.has("rootPath")||t.has("options")||!this._tree&&this.apiClient)&&this._buildTree()}_buildTree(){if(this._dropTree(),!this.apiClient)return;const t=new Fu({source:ku(this.apiClient),rootPath:this._root});this._tree=t,this._unsubscribe=t.subscribe(()=>this.requestUpdate()),t.loadChildren(this._root),this._search.trim()&&t.runSearch(this._search)}_dropTree(){var t;(t=this._unsubscribe)==null||t.call(this),this._unsubscribe=null,this._tree=null}get _root(){return ie(this.rootPath||"/")}get _atLimit(){return this.selected.length>=Be}get _selectedKeys(){var t;return((t=this._selectedKeysCache)==null?void 0:t.source)!==this.selected&&(this._selectedKeysCache={source:this.selected,keys:this.selected.map(ie)}),this._selectedKeysCache.keys}_isSelected(t){return this._selectedKeys.includes(ie(t))}_impliedBy(t){if(!this._isSelected(t))return this._selectedKeys.find(e=>Ds(t,[e]))}_selectionWith(t){const e=this._selectedKeys;return[...this.selected.filter((i,r)=>!Ds(e[r],[t])&&!Ds(t,[e[r]])),t]}_toggleExpand(t,e){var s;e.stopPropagation(),(s=this._tree)==null||s.toggle(t)}_emit(t,e){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:w.FOLDERS,values:t,operator:S.IS,folderUuids:e},bubbles:!0,composed:!0}))}_toggle(t,e){const s=ie(t);if(this._isSelected(s)){this._emit(this.selected.filter(r=>ie(r)!==s));return}const i=this._selectionWith(s);i.length<=Be&&this._emit(i,e?{[s]:e}:void 0)}_onSearchInput(t){var s;if(this._search=t.target.value,this._searchTimer&&clearTimeout(this._searchTimer),this.options)return;if(!this._search.trim()){(s=this._tree)==null||s.clearSearch();return}const e=this._search;this._searchTimer=setTimeout(()=>{var i;return void((i=this._tree)==null?void 0:i.runSearch(e))},Lu)}_clearSearch(){var t;this._searchTimer&&clearTimeout(this._searchTimer),this._search="",(t=this._tree)==null||t.clearSearch()}_indent(t){return N({paddingLeft:`${8+t*16}px`})}_renderRow(t,e,s=!1){var v;const i=(v=this._tree)==null?void 0:v.getState(),r=ie(t.path),o=this._isSelected(r),a=this._impliedBy(r),n=a!==void 0,l=!o&&this._isMissing(r),c=l||!o&&this._selectionWith(r).length>Be,h=!!(i!=null&&i.expanded.has(r)),u=i==null?void 0:i.children[r],p=!s&&(u===void 0||u.length>0),g=["folder-row",o&&e>0&&"selected",c&&"disabled",n&&"implied"].filter(Boolean).join(" ");return d`
      <div
        class=${g}
        aria-disabled=${c?"true":m}
        ${this._indent(e)}
        title=${l?this.t("folderNotFoundTitle","This folder no longer exists"):c?this.t("foldersLimitTitle",`You can select up to ${Be} folders`,{count:Be}):n?this.t("folderIncludedTitle","Included with {{name}}",{name:mi(a)}):r}
        @click=${()=>!c&&this._toggle(r,t.uuid||void 0)}
      >
        <sfx-checkbox ?checked=${o||n}></sfx-checkbox>
        ${p?d`<button
              class="expand-btn"
              aria-label=${h?this.t("collapse","Collapse"):this.t("expand","Expand")}
              @click=${b=>this._toggleExpand(r,b)}
            >
              <sfx-icon
                name=${h?"chevron-down":"chevron-right"}
                .size=${14}
              ></sfx-icon>
            </button>`:this.options?m:d`<span class="expand-placeholder"></span>`}
        <span class="folder-icon"><sfx-icon name="folder" .size=${16}></sfx-icon></span>
        <span class="folder-name">${t.name}</span>
        ${s?d`<span class="folder-path">${r}</span>`:m}
      </div>
      ${!s&&h?this._renderLevel(r,e+1):m}
    `}_renderLevel(t,e){var o;const s=(o=this._tree)==null?void 0:o.getState(),i=(s==null?void 0:s.nodeStatus[t])??"idle",r=s==null?void 0:s.children[t];return i==="error"&&!r?d`<div class="loading-row" ${this._indent(e)}>
        ${this.t("foldersLoadError","Couldn't load folders.")}
        <button
          class="clear-btn"
          @click=${()=>{var a;return void((a=this._tree)==null?void 0:a.loadChildren(t,{force:!0}))}}
        >
          ${this.t("retry","Retry")}
        </button>
      </div>`:r?d`
      ${r.map(a=>this._renderRow(a,e))}
      ${i==="partial"?d`<div class="loading-row" ${this._indent(e)}>
            <button class="clear-btn" @click=${()=>{var a;return void((a=this._tree)==null?void 0:a.loadMore(t))}}>
              ${this.t("loadMoreFolders","Load more folders")}
            </button>
          </div>`:i==="loading"?d`<div class="loading-row" ${this._indent(e)}>
              ${this.t("loading","Loading...")}
            </div>`:m}
    `:d`<div class="loading-row" ${this._indent(e)}>
        ${this.t("loading","Loading...")}
      </div>`}_renderOptions(t){const e=this._search.trim().toLowerCase(),s=e?t.filter(i=>i.toLowerCase().includes(e)):t;return s.length===0?d`<div class="no-results">${this.t("noFoldersFound","No folders found")}</div>`:s.map(i=>this._renderRow({path:i,name:mi(i)},0,!0))}_isMissing(t){return!!this.options&&this.missing.includes(ie(t))}_renderList(){var s;if(this.options)return this._renderOptions(this.options);const t=(s=this._tree)==null?void 0:s.getState();if(this._search.trim()){const i=t==null?void 0:t.search;return!i||i.status==="loading"||i.status==="idle"?d`<div class="loading-row">${this.t("loading","Loading...")}</div>`:i.status==="error"?d`<div class="no-results">
          ${this.t("foldersLoadError","Couldn't load folders.")}
        </div>`:i.results.length===0?d`<div class="no-results">${this.t("noFoldersFound","No folders found")}</div>`:i.results.map(r=>this._renderRow(r,0,!0))}const e=t==null?void 0:t.children[this._root];return e&&e.length===0&&(t==null?void 0:t.nodeStatus[this._root])==="loaded"?d`<div class="no-results">${this.t("noFoldersFound","No folders found")}</div>`:this._renderLevel(this._root,0)}render(){return d`
      <div class="filter-content">
        <div class="search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="search-input"
            type="text"
            .placeholder=${this.t("searchFolderFilterPlaceholder","Search folders")}
            .value=${this._search}
            @input=${this._onSearchInput}
          />
          ${this._search?d`<button class="search-clear" @click=${this._clearSearch}>
                <sfx-icon name="close" .size=${12}></sfx-icon>
              </button>`:m}
        </div>

        ${!this._search.trim()&&this.selected.length>0?d`
              <div class="filter-section">
                <div class="section-header">
                  <span class="section-label">${this.t("selected","Selected")}</span>
                  <button class="clear-btn" @click=${()=>this._emit([])}>
                    ${this.t("clearAll","Clear all")}
                  </button>
                </div>
                <div class="chips-wrap">
                  ${this.selected.map(t=>d`
                      <div class="chip" title=${t}>
                        <span class="chip-label">${mi(t)}</span>
                        <button class="chip-remove" @click=${()=>this._toggle(t)}>
                          <sfx-icon name="close" .size=${10}></sfx-icon>
                        </button>
                      </div>
                    `)}
                </div>
              </div>
            `:m}

        <div class="filter-section">
          <div class="section-header">
            <span class="section-label"
              >${this.options?this.t("availableFolders","Available folders"):this.t("allFolders","All folders")}</span
            >
          </div>
          <div class="options-list">${this._renderList()}</div>
        </div>

        ${this._atLimit?d`
              <div class="info-alert">
                <sfx-icon name="info" .size=${14}></sfx-icon>
                <span
                  >${this.t("foldersLimitAlert",`You can select up to ${Be} folders.`,{count:Be})}</span
                >
              </div>
            `:m}
      </div>
    `}};Ze.styles=[ct,E`
      .folder-row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 5px 8px;
        border-radius: var(--sfx-radius-sm, 6px);
        cursor: pointer;
        transition: background 150ms;
      }

      .folder-row:hover:not(.disabled) {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }

      .folder-row.disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .folder-row.selected {
        background: var(--sfx-selection-bg, oklch(0.578 0.198 268.129 / 0.08));
      }

      .folder-row.implied {
        opacity: 0.5;
      }

      .expand-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        padding: 0;
        border: none;
        background: none;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        cursor: pointer;
        flex-shrink: 0;
      }

      .expand-placeholder {
        width: 18px;
        flex-shrink: 0;
      }

      .folder-icon {
        flex-shrink: 0;
        line-height: 0;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }

      .folder-name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .folder-path {
        font-size: 0.75rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 45%;
      }

      .loading-row {
        padding: 6px 8px;
        font-size: 0.75rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
    `];wt([f({attribute:!1})],Ze.prototype,"apiClient",2);wt([f()],Ze.prototype,"rootPath",2);wt([f({type:Array})],Ze.prototype,"selected",2);wt([f({type:Array})],Ze.prototype,"options",2);wt([f({type:Array})],Ze.prototype,"missing",2);wt([f({attribute:!1})],Ze.prototype,"t",2);wt([et(".search-input")],Ze.prototype,"_searchInput",2);wt([y()],Ze.prototype,"_search",2);Ze=wt([P("ap-filter-folders")],Ze);var Pu=Object.defineProperty,Mu=Object.getOwnPropertyDescriptor,ts=(t,e,s,i)=>{for(var r=i>1?void 0:i?Mu(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Pu(e,s,r),r};const br=3,Lr=/^#[0-9A-Fa-f]{6}$/;function Iu(t){const e=t.trim().split(/\s+/);return e.length<1||!Lr.test(e[0])?null:{hex:e[0],tolerance:e[1]||bi,coverage:e[3]||vi}}let bt=class extends T{constructor(){super(...arguments),this.values=[],this.t=(t,e)=>typeof e=="string"?e:t,this._colors=[],this._advanced=!1,this._showPalette=!1,this._initialized=!1}get _hasSelection(){return this._colors.length>0}get _selectedHexes(){return new Set(this._colors.map(t=>t.hex))}willUpdate(t){if(t.has("values")){const e=[];for(const s of this.values){const i=Iu(s);i&&e.push(i)}(!this._initialized||this.values.length===0&&this._colors.length>0)&&(this._colors=e,e.length>0&&(this._advanced=e.some(s=>s.tolerance!==bi||s.coverage!==vi)),this._initialized=!0)}}_selectColor(t){if(!Lr.test(t))return;const e=this._colors.findIndex(s=>s.hex.toLowerCase()===t.toLowerCase());if(e>=0){this._removeColor(e);return}this._colors.length>=br||(this._colors=[...this._colors,{hex:t,tolerance:bi,coverage:vi}],this._showPalette=!1,this._dispatchChange())}_removeColor(t){this._colors=this._colors.filter((e,s)=>s!==t),this._dispatchChange()}_clearAll(){this._colors=[],this._showPalette=!1,this._dispatchChange()}_toggleAdvanced(){this._advanced=!this._advanced,this._colors.length>0&&this._dispatchChange()}_handleHexInput(t,e){let i=e.target.value.trim();if(i.startsWith("#")||(i="#"+i),!Lr.test(i)||this._colors.some((a,n)=>n!==t&&a.hex.toLowerCase()===i.toLowerCase()))return;const o=[...this._colors];o[t]={...o[t],hex:i},this._colors=o,this._dispatchChange()}_handleToleranceChange(t,e){const s=[...this._colors];s[t]={...s[t],tolerance:e.detail.value},this._colors=s,this._dispatchChange()}_handleCoverageInput(t,e){const s=e.target.value,i=parseInt(s,10);if(!isNaN(i)&&i>=1&&i<=100){const r=[...this._colors];r[t]={...r[t],coverage:String(i)},this._colors=r,this._dispatchChange()}}_showAddPalette(){this._showPalette=!0}_dispatchChange(){if(this._colors.length===0){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:"color",values:"",operator:":"},bubbles:!0,composed:!0}));return}const t=this._colors.map(e=>{const s=this._advanced?e.tolerance:bi,i=this._advanced?e.coverage:vi;return`${e.hex} ${s} ${s} ${i}`});this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:"color",values:t,operator:":"},bubbles:!0,composed:!0}))}_renderPalette(){const t=this._selectedHexes,e=this._colors.length>=br;return d`
      <div class="palette">
        ${sp.map(s=>{const i=t.has(s),r=e&&!i;return d`
            <button
              class="swatch ${i?"selected":""} ${r?"disabled":""}"
              ${N({background:s,...s==="#ffffff"?{border:"1px solid #e4e4e7"}:{}})}
              @click=${()=>!r&&this._selectColor(s)}
              title=${s}
              ?disabled=${r}
            ></button>
          `})}
      </div>
    `}_renderColorEntry(t,e){return this._advanced?d`
      <div class="color-row advanced">
        <div class="adv-field">
          <span class="adv-field-label">${this.t("colorLabel","Color")}</span>
          <div class="color-row">
            <div class="color-swatch-small" ${N({background:t.hex})}></div>
            <input
              class="color-hex-input"
              type="text"
              .value=${t.hex}
              maxlength="7"
              @change=${s=>this._handleHexInput(e,s)}
            />
          </div>
        </div>
        <div class="adv-field">
          <span class="adv-field-label">${this.t("difference","Difference")}</span>
          <sfx-dropdown
            .value=${t.tolerance}
            .options=${ip.map(s=>({...s,label:this.t(s.labelKey,s.label)}))}
            @sfx-change=${s=>this._handleToleranceChange(e,s)}
          ></sfx-dropdown>
        </div>
        <div class="adv-field">
          <span class="adv-field-label">${this.t("coverage","Coverage")}</span>
          <div class="coverage-wrap">
            <span class="coverage-unit">%</span>
            <input
              type="number"
              class="coverage-input"
              min="1"
              max="100"
              .value=${t.coverage}
              @change=${s=>this._handleCoverageInput(e,s)}
            />
          </div>
        </div>
        <button
          class="remove-btn"
          title=${this.t("removeColor","Remove color")}
          @click=${()=>this._removeColor(e)}
        >
          <sfx-icon name="close" .size=${14}></sfx-icon>
        </button>
      </div>
    `:d`
        <div class="color-row">
          <div class="color-swatch-small" ${N({background:t.hex})}></div>
          <input
            class="color-hex-input"
            type="text"
            .value=${t.hex}
            maxlength="7"
            @change=${s=>this._handleHexInput(e,s)}
          />
          <button
            class="remove-btn"
            title=${this.t("removeColor","Remove color")}
            @click=${()=>this._removeColor(e)}
          >
            <sfx-icon name="close" .size=${14}></sfx-icon>
          </button>
        </div>
      `}render(){const t=this._colors.length===0||this._showPalette,e=this._colors.length<br&&!this._showPalette;return d`
      <div class="filter-content">
        <button class="clear-btn" ?disabled=${!this._hasSelection} @click=${this._clearAll}>
          ${this.t("clearAll","Clear all")}
        </button>

        <span class="section-label">${this.t("colorLabel","Color")}</span>

        <div class="advanced-row">
          <label class="advanced-toggle" @click=${this._toggleAdvanced}>
            <span class="toggle-track ${this._advanced?"on":""}">
              <span class="toggle-thumb"></span>
            </span>
            ${this.t("advanced","Advanced")}
          </label>
        </div>

        <div class="filter-section">${t?this._renderPalette():m}</div>

        ${this._colors.length>0?d`
              <div class="filter-section">
                <div class="selected-colors">
                  ${this._colors.map((s,i)=>this._renderColorEntry(s,i))}
                </div>
              </div>
            `:m}
        ${e?d`
              <div class="filter-section">
                <button class="add-color-btn" @click=${this._showAddPalette}>
                  <sfx-icon name="plus" .size=${14}></sfx-icon>
                  ${this.t("addColor","Add color")}
                </button>
              </div>
            `:m}

        <div class="info-alert">
          <sfx-icon name="info" .size=${14}></sfx-icon>
          <span
            >${this.t("requiresImageProcessing","Requires image processing to be enabled.")}</span
          >
        </div>
      </div>
    `}};bt.styles=[Ke,ct,E`
      /* ── Palette ── */
      .palette {
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        gap: 12px;
        justify-items: center;
      }

      .swatch {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid transparent;
        cursor: pointer;
        transition: transform 100ms;
        padding: 0;
      }

      .swatch:hover {
        transform: scale(1.15);
      }

      .swatch.selected {
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        box-shadow: 0 0 0 2px var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
      }

      .swatch.disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .swatch.disabled:hover {
        transform: none;
      }

      /* ── Advanced toggle (own row, pill-style) ── */
      .advanced-row {
        display: flex;
        align-items: center;
        margin-bottom: 14px;
      }

      .advanced-toggle {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        cursor: pointer;
        user-select: none;
      }

      .toggle-track {
        position: relative;
        width: 32px;
        height: 18px;
        border-radius: 9px;
        background: var(--sfx-border, oklch(92.86% 0.009 247.92));
        transition: background 150ms;
        flex-shrink: 0;
      }

      .toggle-track.on {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }

      .toggle-thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #fff;
        transition: transform 150ms;
        box-shadow: 0 1px 2px rgb(0 0 0 / 0.15);
      }

      .toggle-track.on .toggle-thumb {
        transform: translateX(14px);
      }

      /* ── Selected colors list ── */
      .selected-colors {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      /* ── Color entry row (both modes) ── */
      .color-row {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .color-swatch-small {
        width: 36px;
        height: 36px;
        border-radius: var(--sfx-radius-sm, 6px);
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        flex-shrink: 0;
      }

      .color-hex-input {
        height: 36px;
        padding: 0 8px;
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        background: var(--sfx-background, oklch(1 0 0));
        min-width: 0;
      }

      .color-hex-input:focus {
        outline: none;
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }

      /* Normal mode: hex input takes remaining space */
      .color-row:not(.advanced) .color-hex-input {
        flex: 1;
      }

      .remove-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border: none;
        background: none;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        cursor: pointer;
        padding: 0;
        flex-shrink: 0;
        border-radius: 4px;
      }

      .remove-btn:hover {
        color: var(--sfx-destructive, oklch(0.577 0.215 27.325));
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }

      /* ── Advanced layout: full-width grid ── */
      .color-row.advanced {
        display: grid;
        grid-template-columns: 1.4fr 1fr 1fr auto;
        align-items: end;
        gap: 8px;
      }

      .color-row.advanced .remove-btn {
        align-self: end;
        margin-bottom: 8px;
      }

      .adv-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
      }

      .adv-field sfx-dropdown {
        display: block;
        width: 100%;
      }

      .adv-field-label {
        font-size: 0.6875rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        line-height: 1;
      }

      .coverage-wrap {
        display: flex;
        align-items: center;
        height: 36px;
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius-sm, 6px);
        background: var(--sfx-background, oklch(1 0 0));
        overflow: hidden;
      }

      .coverage-wrap:focus-within {
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }

      .coverage-unit {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        padding-left: 8px;
        flex-shrink: 0;
        line-height: 36px;
      }

      .coverage-input {
        flex: 1;
        min-width: 0;
        height: 100%;
        padding: 0 6px 0 2px;
        border: none;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        background: transparent;
        outline: none;
      }

      .coverage-input::-webkit-inner-spin-button,
      .coverage-input::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }

      .coverage-input {
        -moz-appearance: textfield;
      }

      /* ── Add color button ── */
      .add-color-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 0;
        border: none;
        background: none;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: inherit;
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        cursor: pointer;
        transition: opacity 150ms;
      }

      .add-color-btn:hover {
        opacity: 0.8;
      }
    `];ts([f({type:Array})],bt.prototype,"values",2);ts([f({attribute:!1})],bt.prototype,"t",2);ts([y()],bt.prototype,"_colors",2);ts([y()],bt.prototype,"_advanced",2);ts([y()],bt.prototype,"_showPalette",2);ts([y()],bt.prototype,"_initialized",2);bt=ts([P("ap-filter-color")],bt);var Du=Object.defineProperty,Ru=Object.getOwnPropertyDescriptor,It=(t,e,s,i)=>{for(var r=i>1?void 0:i?Ru(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Du(e,s,r),r};const zu={KB:1/1e3,MB:1,GB:1e3},Nu=[{value:"MB",label:"MB"},{value:"GB",label:"GB"}];let ot=class extends T{constructor(){super(...arguments),this.min=0,this.max=0,this.t=(t,e)=>typeof e=="string"?e:t,this._minVal="",this._maxVal="",this._unit="MB",this._initialized=!1}willUpdate(t){!this._initialized&&(t.has("min")||t.has("max"))&&(this._initialized=!0,this.min>0&&(this._minVal=String(this.min)),this.max>0&&(this._maxVal=String(this.max)))}get _hasFilter(){return this._minVal!==""||this._maxVal!==""}_clearAll(){this._minVal="",this._maxVal="",this._emitChange()}_setUnit(t){this._unit=t.detail.value,this._emitChange()}_emitChange(){const t=zu[this._unit],e=this._minVal!==""?parseFloat((parseFloat(this._minVal)*t).toFixed(2)).toString():null,s=this._maxVal!==""?parseFloat((parseFloat(this._maxVal)*t).toFixed(2)).toString():null;let i;if(e!==null&&s!==null)i=`${e}..${s}`;else if(e!==null)i=`${e}..`;else if(s!==null)i=`..${s}`;else{this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:w.SIZE,values:[],operator:S.RANGE},bubbles:!0,composed:!0}));return}this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:w.SIZE,values:[i],operator:S.RANGE},bubbles:!0,composed:!0}))}_onMinInput(t){this._minVal=t.target.value,this._emitChange()}_onMaxInput(t){this._maxVal=t.target.value,this._emitChange()}render(){return d`
      <div class="filter-content">
        <span class="section-label">${this.t("sizeLabel","Size")}</span>
        <button class="clear-btn" ?disabled=${!this._hasFilter} @click=${this._clearAll}>
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="size-grid">
          <div>
            <span class="input-label">${this.t("sizeFrom","From")}</span>
            <input
              class="filter-input"
              type="number"
              placeholder="0"
              min="0"
              step="0.1"
              .value=${this._minVal}
              @change=${this._onMinInput}
            />
          </div>
          <div>
            <span class="input-label">${this.t("sizeTo","To")}</span>
            <input
              class="filter-input"
              type="number"
              placeholder=${this.t("any","Any")}
              min="0"
              step="0.1"
              .value=${this._maxVal}
              @change=${this._onMaxInput}
            />
          </div>
          <div>
            <span class="input-label">${this.t("sizeUnit","Unit")}</span>
            <sfx-dropdown
              .options=${Nu}
              .value=${this._unit}
              @sfx-change=${this._setUnit}
            ></sfx-dropdown>
          </div>
        </div>
      </div>
    `}};ot.styles=[ct,E`
      /* Hide number input spinners */
      .filter-input[type='number']::-webkit-inner-spin-button,
      .filter-input[type='number']::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      .filter-input[type='number'] {
        -moz-appearance: textfield;
      }
      .size-grid {
        display: grid;
        grid-template-columns: 1fr 1fr auto;
        gap: 12px;
      }
      .size-grid sfx-dropdown {
        display: block;
        width: 100%;
      }
    `];It([f({type:Number})],ot.prototype,"min",2);It([f({type:Number})],ot.prototype,"max",2);It([f({attribute:!1})],ot.prototype,"t",2);It([y()],ot.prototype,"_minVal",2);It([y()],ot.prototype,"_maxVal",2);It([y()],ot.prototype,"_unit",2);It([y()],ot.prototype,"_initialized",2);ot=It([P("ap-filter-size")],ot);var Uu=Object.defineProperty,ju=Object.getOwnPropertyDescriptor,si=(t,e,s,i)=>{for(var r=i>1?void 0:i?ju(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Uu(e,s,r),r};const Bu=Et`
  <svg width="20" height="20" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.66666 1.9987C2.29847 1.9987 1.99999 2.29717 1.99999 2.66536L1.99999 13.332C1.99999 13.7002 2.29847 13.9987 2.66666 13.9987L9.33332 13.9987C9.70151 13.9987 9.99999 13.7002 9.99999 13.332L9.99999 2.66536C9.99999 2.29717 9.70151 1.9987 9.33332 1.9987L2.66666 1.9987ZM9.33332 0.665364C10.4379 0.665364 11.3333 1.56079 11.3333 2.66536L11.3333 13.332C11.3333 14.4366 10.4379 15.332 9.33332 15.332L2.66666 15.332C1.56209 15.332 0.666656 14.4366 0.666656 13.332L0.666656 2.66536C0.666656 1.56079 1.56209 0.665364 2.66666 0.665364L9.33332 0.665364Z" fill="#9747FF"/>
    <path d="M5.33332 4.65885C5.33332 4.29066 5.6318 3.99219 5.99999 3.99219C6.36818 3.99219 6.66666 4.29066 6.66666 4.65885L6.66666 4.66536C6.66666 5.03355 6.36818 5.33203 5.99999 5.33203C5.6318 5.33203 5.33332 5.03355 5.33332 4.66536L5.33332 4.65885Z" fill="#9747FF"/>
    <path d="M5.33332 11.3255C5.33332 10.9573 5.6318 10.6589 5.99999 10.6589C6.36818 10.6589 6.66666 10.9573 6.66666 11.3255L6.66666 11.332C6.66666 11.7002 6.36818 11.9987 5.99999 11.9987C5.6318 11.9987 5.33332 11.7002 5.33332 11.332L5.33332 11.3255Z" fill="#9747FF"/>
  </svg>
`,Vu=Et`
  <svg width="20" height="20" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2.66797C14 2.29978 13.7015 2.0013 13.3333 2.0013H2.66666C2.29847 2.0013 1.99999 2.29978 1.99999 2.66797V9.33463C1.99999 9.70282 2.29847 10.0013 2.66666 10.0013H13.3333C13.7015 10.0013 14 9.70282 14 9.33463V2.66797ZM15.3333 9.33463C15.3333 10.4392 14.4379 11.3346 13.3333 11.3346H2.66666C1.56209 11.3346 0.666656 10.4392 0.666656 9.33463V2.66797C0.666656 1.5634 1.56209 0.667969 2.66666 0.667969H13.3333C14.4379 0.667969 15.3333 1.5634 15.3333 2.66797V9.33463Z" fill="#65A30D"/>
    <path d="M11.3398 5.33464C11.708 5.33464 12.0065 5.63311 12.0065 6.0013C12.0065 6.36949 11.708 6.66797 11.3398 6.66797H11.3333C10.9651 6.66797 10.6667 6.36949 10.6667 6.0013C10.6667 5.63311 10.9651 5.33464 11.3333 5.33464H11.3398Z" fill="#65A30D"/>
    <path d="M4.67317 5.33464C5.04136 5.33464 5.33983 5.63311 5.33983 6.0013C5.33983 6.36949 5.04136 6.66797 4.67317 6.66797H4.66666C4.29847 6.66797 3.99999 6.36949 3.99999 6.0013C3.99999 5.63311 4.29847 5.33464 4.66666 5.33464H4.67317Z" fill="#65A30D"/>
  </svg>
`,Ku=Et`
  <svg width="20" height="20" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.3333 2.33203C12.3333 1.96384 12.0349 1.66536 11.6667 1.66536H2.33334C1.96515 1.66536 1.66668 1.96384 1.66668 2.33203V11.6654C1.66668 12.0336 1.96515 12.332 2.33334 12.332H11.6667C12.0349 12.332 12.3333 12.0336 12.3333 11.6654V2.33203ZM13.6667 11.6654C13.6667 12.7699 12.7712 13.6654 11.6667 13.6654H2.33334C1.22877 13.6654 0.333344 12.7699 0.333344 11.6654V2.33203C0.333344 1.22746 1.22877 0.332031 2.33334 0.332031H11.6667C12.7712 0.332031 13.6667 1.22746 13.6667 2.33203V11.6654Z" fill="#6366F1"/>
    <path d="M9.67319 3.66536C10.0414 3.66536 10.3399 3.96384 10.3399 4.33203C10.3399 4.70022 10.0414 4.9987 9.67319 4.9987H9.66668C9.29849 4.9987 9.00001 4.70022 9.00001 4.33203C9.00001 3.96384 9.29849 3.66536 9.66668 3.66536H9.67319Z" fill="#6366F1"/>
    <path d="M4.33985 3.66536C4.70804 3.66536 5.00652 3.96384 5.00652 4.33203C5.00652 4.70022 4.70804 4.9987 4.33985 4.9987H4.33334C3.96515 4.9987 3.66668 4.70022 3.66668 4.33203C3.66668 3.96384 3.96515 3.66536 4.33334 3.66536H4.33985Z" fill="#6366F1"/>
    <path d="M4.33985 8.9987C4.70804 8.9987 5.00652 9.29718 5.00652 9.66537C5.00652 10.0336 4.70804 10.332 4.33985 10.332H4.33334C3.96515 10.332 3.66668 10.0336 3.66668 9.66537C3.66668 9.29718 3.96515 8.9987 4.33334 8.9987H4.33985Z" fill="#6366F1"/>
    <path d="M9.67319 8.9987C10.0414 8.9987 10.3399 9.29718 10.3399 9.66537C10.3399 10.0336 10.0414 10.332 9.67319 10.332H9.66668C9.29849 10.332 9.00001 10.0336 9.00001 9.66537C9.00001 9.29718 9.29849 8.9987 9.66668 8.9987H9.67319Z" fill="#6366F1"/>
  </svg>
`,qu=Et`
  <svg width="20" height="20" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2.33203C14 1.96384 13.7015 1.66536 13.3333 1.66536H2.66666C2.29847 1.66536 1.99999 1.96384 1.99999 2.33203V5.66536C1.99999 6.03355 2.29847 6.33203 2.66666 6.33203H13.3333C13.7015 6.33203 14 6.03355 14 5.66536V2.33203ZM15.3333 5.66536C15.3333 6.76993 14.4379 7.66536 13.3333 7.66536H2.66666C1.56209 7.66536 0.666656 6.76993 0.666656 5.66536V2.33203C0.666656 1.22746 1.56209 0.332031 2.66666 0.332031H13.3333C14.4379 0.332031 15.3333 1.22746 15.3333 2.33203V5.66536Z" fill="#4BA3AD"/>
    <path d="M11.3398 3.33203C11.708 3.33203 12.0065 3.63051 12.0065 3.9987C12.0065 4.36689 11.708 4.66536 11.3398 4.66536H11.3333C10.9651 4.66536 10.6667 4.36689 10.6667 3.9987C10.6667 3.63051 10.9651 3.33203 11.3333 3.33203H11.3398Z" fill="#4BA3AD"/>
    <path d="M4.67317 3.33203C5.04136 3.33203 5.33983 3.63051 5.33983 3.9987C5.33983 4.36689 5.04136 4.66536 4.67317 4.66536H4.66666C4.29847 4.66536 3.99999 4.36689 3.99999 3.9987C3.99999 3.63051 4.29847 3.33203 4.66666 3.33203H4.67317Z" fill="#4BA3AD"/>
  </svg>
`,Hu={portrait:Bu,landscape:Vu,square:Ku,panorama:qu};let Wt=class extends T{constructor(){super(...arguments),this.selectedResolution=[],this.selectedOrientation=[],this.selectedFaces=[],this.t=(t,e)=>typeof e=="string"?e:t}get _hasSelection(){return this.selectedResolution.length>0||this.selectedOrientation.length>0||this.selectedFaces.length>0}_toggle(t,e){return t.includes(e)?t.filter(s=>s!==e):[...t,e]}_toggleResolution(t){this.selectedResolution=this._toggle(this.selectedResolution,t),this._dispatchChange()}_toggleOrientation(t){this.selectedOrientation=this._toggle(this.selectedOrientation,t),this._dispatchChange()}_toggleFaces(t){this.selectedFaces=this._toggle(this.selectedFaces,t),this._dispatchChange()}_clearAll(){this.selectedResolution=[],this.selectedOrientation=[],this.selectedFaces=[],this._dispatchChange()}_dispatchChange(){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:"image",values:{resolution:this.selectedResolution,orientation:this.selectedOrientation,faces:this.selectedFaces}},bubbles:!0,composed:!0}))}render(){return d`
      <div class="filter-content">
        <button class="clear-btn" ?disabled=${!this._hasSelection} @click=${this._clearAll}>
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="filter-section">
          <span class="section-label">${this.t("imageResolution","Resolution")}</span>
          <div class="options-horizontal">
            ${Zh.map(t=>d`
                <sfx-checkbox
                  ?checked=${this.selectedResolution.includes(t.value)}
                  @sfx-toggle=${()=>{this._toggleResolution(t.value)}}
                  >${this.t(t.labelKey,t.label)}</sfx-checkbox
                >
              `)}
          </div>
        </div>

        <div class="filter-section">
          <span class="section-label">${this.t("imageOrientation","Orientation")}</span>
          <div class="options-vertical">
            ${ep.map(t=>d`
                <sfx-checkbox
                  ?checked=${this.selectedOrientation.includes(t.value)}
                  @sfx-toggle=${()=>{this._toggleOrientation(t.value)}}
                  ><span class="orientation-label"
                    >${Hu[t.value]}${this.t(t.labelKey,t.label)}</span
                  ></sfx-checkbox
                >
              `)}
          </div>
        </div>

        <div class="filter-section">
          <span class="section-label">${this.t("imageFaces","Faces")}</span>
          <div class="options-horizontal">
            ${tp.map(t=>d`
                <sfx-checkbox
                  ?checked=${this.selectedFaces.includes(t.value)}
                  @sfx-toggle=${()=>{this._toggleFaces(t.value)}}
                  >${t.labelKey?this.t(t.labelKey,t.label):t.label}</sfx-checkbox
                >
              `)}
          </div>
        </div>

        <div class="info-alert">
          <sfx-icon name="info" .size=${14}></sfx-icon>
          <span
            >${this.t("imageProcessingNotice","Some images might not have been processed, so they won't be displayed.")}</span
          >
        </div>
      </div>
    `}};Wt.styles=[ct,E`
      .options-horizontal {
        display: flex;
        gap: 28px;
      }
      .options-vertical {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .options-vertical sfx-checkbox {
        --sfx-checkbox-gap: 12px;
      }
      .orientation-label {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .orientation-label svg {
        flex-shrink: 0;
      }
    `];si([f({type:Array})],Wt.prototype,"selectedResolution",2);si([f({type:Array})],Wt.prototype,"selectedOrientation",2);si([f({type:Array})],Wt.prototype,"selectedFaces",2);si([f({attribute:!1})],Wt.prototype,"t",2);Wt=si([P("ap-filter-image")],Wt);const Gu="/meta/ultratags",Yu="regvar:api",Qu=50;async function Wu(t,{meta:e,q:s,limit:i=Qu}){const r=s==null?void 0:s.trim();return(await t.get(Gu,{meta:e,q:r?r.toLowerCase():void 0,sort:r?void 0:"slug",limit:i,format:Yu})).items??[]}function Pr(t,e,s="en"){const{i18n:i}=t;if(i){for(const o of Ju(e,s)){const a=i[o]??i[`~${o.toUpperCase()}`];if(a)return a}const r=Object.values(i).find(Boolean);if(r)return r}return t.slug}const ll=new Map,cl=(t,e)=>`${t}::${e}`;function Xu(t,e){for(const s of t){const i=s.sid||s.slug;i&&ll.set(cl(e,i),Pr(s,e))}}function dl(t,e){return ll.get(cl(e,t))}function Ju(t,e){const s=[];for(const i of[t,e]){if(!i)continue;s.push(i);const r=i.split("-")[0];r&&r!==i&&s.push(r)}return s}var Zu=Object.defineProperty,ef=Object.getOwnPropertyDescriptor,Z=(t,e,s,i)=>{for(var r=i>1?void 0:i?ef(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Zu(e,s,r),r};function j(t){return`${Gi[t.type]||""}${t.key}`}const pi=["before","after","between","specific"];let Q=class extends T{constructor(){super(...arguments),this.fields=[],this.appliedFilters={},this.visibleFields=[],this.mode="full",this.activeFieldKey="",this.pinnedFields=[],this.appliedMetadata={},this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this._showFieldSelection=!1,this._fieldSearch="",this._collapsedFields=new Set,this._tagInputs={},this._tagSuggestions={},this._tagLoading={},this._datePresets={},this._dateFroms={},this._dateTos={},this._specificModeFields=new Set,this._selectSearches={},this._textDrafts={},this._textDebounceTimers={},this._specificModeSeeded=new Set,this._pendingOperators={},this._utagQueries={},this._utagEntries={},this._utagLoading={},this._utagLabels={},this._utagLoaded=new Set,this._utagRequestSeq={},this._tagDebounceTimers={},this._fieldsByPrefixedKeyCache=null}get _tTextOperatorOptions(){return hr.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}get _tNumberOperatorOptions(){return ur.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}get _tSingleSelectOperatorOptions(){return pt.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}get _tUltratagsOperatorOptions(){return ci.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}get _tMultiSelectOperatorOptions(){return pr.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}get _tBooleanOptions(){return ap.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}get _tEmptyOptions(){return zi.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}get _tEmptyAndSpecificOptions(){return op.map(t=>({...t,label:this.t(t.labelKey,t.label)}))}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>this._focusSearch())}disconnectedCallback(){super.disconnectedCallback();for(const t of Object.values(this._tagDebounceTimers))clearTimeout(t);for(const t of Object.values(this._textDebounceTimers))clearTimeout(t)}updated(){for(const t of this._visibleUltratagsFields())this._ensureUltratagsLoaded(t);this._seedSpecificModeForTextFields()}_seedSpecificModeForTextFields(){if(this._showFieldSelection)return;const t=this.mode==="field"?[this.activeFieldKey]:this.visibleFields;let e=null;for(const s of t){if(this._specificModeSeeded.has(s))continue;const i=this._getField(s);i&&(this._specificModeSeeded.add(s),this._getUIType(i)==="text"&&(this._isSpecialValue(this._getApplied(s).values)||this._specificModeFields.has(s)||(e??(e=new Set(this._specificModeFields))).add(s)))}e&&(this._specificModeFields=e)}_focusSearch(){const t=this.renderRoot.querySelector(".field-search, .search-input");t==null||t.focus()}_getField(t){var e;return((e=this._fieldsByPrefixedKeyCache)==null?void 0:e.fields)!==this.fields&&(this._fieldsByPrefixedKeyCache={fields:this.fields,map:new Map(this.fields.map(s=>[j(s),s]))}),this._fieldsByPrefixedKeyCache.map.get(t)}get _atFieldLimit(){return this.visibleFields.filter(t=>{const e=this._getField(t);return e&&di(e.type)}).length>=Es}get _selectableFields(){return this.fields.filter(t=>di(t.type))}_getUIType(t){return Hn[t.type]}_getApplied(t){return this.appliedMetadata[t]||this.appliedFilters[t]||{}}_getOperator(t,e){return this._getApplied(t).operator||this._pendingOperators[t]||e}_hasOperator(t){return!!(this._getApplied(t).operator||this._pendingOperators[t])}_clearPendingOperator(t){if(!(t in this._pendingOperators))return;const{[t]:e,...s}=this._pendingOperators;this._pendingOperators=s}_isSpecialValue(t){return!t||t.length!==1?!1:t[0]===Re||t[0]===ze}_getContentMode(t){var s,i;const e=this._getApplied(t);return((s=e.values)==null?void 0:s[0])===Re?Re:((i=e.values)==null?void 0:i[0])===ze?ze:this._specificModeFields.has(t)||e.values&&e.values.length>0?jt:""}_emitFilterChange(t,e,s,i){const r=j(t);this.dispatchEvent(new CustomEvent("metadata-filter-change",{detail:{fieldKey:r,operator:e,values:s,metadataType:t.type,metaDatePreset:i},bubbles:!0,composed:!0}))}_emitFieldToggle(t,e){const s=j(t);this.dispatchEvent(new CustomEvent("metadata-field-toggle",{detail:{fieldKey:s,visible:e},bubbles:!0,composed:!0}))}_emitFieldSelect(t){const e=j(t);!this.visibleFields.includes(e)&&this._atFieldLimit||(this.visibleFields.includes(e)||this._emitFieldToggle(t,!0),this.dispatchEvent(new CustomEvent("metadata-field-select",{detail:{fieldKey:e},bubbles:!0,composed:!0})))}_emitPin(t,e){this.dispatchEvent(new CustomEvent("metadata-pin",{detail:{fieldKey:t,pinned:e},bubbles:!0,composed:!0}))}_openFieldSelection(){this._showFieldSelection=!0,this._fieldSearch=""}_closeFieldSelection(){this._showFieldSelection=!1,this._fieldSearch=""}_addField(t){if(this._atFieldLimit)return;const e=j(t);this.visibleFields.includes(e)||this._emitFieldToggle(t,!0)}_removeField(t){const e=j(t);this._emitFieldToggle(t,!1),this._clearPendingOperator(e),this._specificModeSeeded.delete(e),this._cancelTextDebounce(e),this._emitFilterChange(t,void 0,[])}_cancelTextDebounce(t){if(this._textDebounceTimers[t]&&(clearTimeout(this._textDebounceTimers[t]),delete this._textDebounceTimers[t]),t in this._textDrafts){const{[t]:e,...s}=this._textDrafts;this._textDrafts=s}}_toggleCollapse(t){const e=new Set(this._collapsedFields);e.has(t)?e.delete(t):e.add(t),this._collapsedFields=e}_onOperatorChange(t,e){const s=j(t);let r=this._getApplied(s).values||[];if(this._getUIType(t)==="number"&&!this._isSpecialValue(r)){const[o="",a=""]=r;e===S.LESS_THAN_OR_EQUAL?r=a?["",a]:[]:e!==S.RANGE&&(r=o?[o]:[])}if(this._pendingOperators={...this._pendingOperators,[s]:e},this._getUIType(t)==="number"&&!this._isSpecialValue(r)&&!this._specificModeFields.has(s)){const o=new Set(this._specificModeFields);o.add(s),this._specificModeFields=o}this._emitFilterChange(t,e,r)}_onContentModeChange(t,e){const s=j(t);if(e===jt){const i=new Set(this._specificModeFields);i.add(s),this._specificModeFields=i;const r=this._getApplied(s);this._isSpecialValue(r.values)&&this._emitFilterChange(t,r.operator||this._pendingOperators[s],[])}else{if(this._specificModeFields.has(s)){const i=new Set(this._specificModeFields);i.delete(s),this._specificModeFields=i}if(this._cancelTextDebounce(s),e)this._onEmptyOption(t,e);else{const i=this._getApplied(s);this._emitFilterChange(t,i.operator||this._pendingOperators[s],[])}}}_clearFieldFilter(t){const e=j(t);if(this._specificModeFields.has(e)){const a=new Set(this._specificModeFields);a.delete(e),this._specificModeFields=a}this._dropDateDraft(e);const{[e]:s,...i}=this._selectSearches;this._selectSearches=i;const{[e]:r,...o}=this._tagInputs;this._tagInputs=o,this._cancelTextDebounce(e),t.type===C.ULTRATAGS&&this._utagQueries[e]&&this._onUltratagSearch(t,e,""),this._clearPendingOperator(e),this._emitFilterChange(t,void 0,[])}_onTextInput(t,e){const s=j(t),i=e.target.value,r=this._getApplied(s).values;if(this._textDrafts={...this._textDrafts,[s]:i},!this._specificModeFields.has(s)){const o=new Set(this._specificModeFields);o.add(s),this._specificModeFields=o}this._textDebounceTimers[s]&&clearTimeout(this._textDebounceTimers[s]),this._textDebounceTimers[s]=setTimeout(()=>{if(delete this._textDebounceTimers[s],this._getApplied(s).values!==r)return;const o=this._getOperator(s,hr[0].value);this._emitFilterChange(t,o,i?[i]:[])},300)}_onNumberInput(t,e,s){const i=e.target.value,r=j(t),o=this._getApplied(r),a=this._getOperator(r,ur[0].value),n=[...o.values||[]];s===0?n[0]=i:(n[1]=i,n[0]??(n[0]=""));const l=n.filter(c=>c!==""&&c!==void 0);if(l.length>0){const c=t.type===C.DECIMAL2;if(!l.every(u=>c?!isNaN(parseFloat(u)):/^-?\d+$/.test(u)))return}this._emitFilterChange(t,a,n)}_onBooleanSelect(t,e){var r;const s=this._getApplied(j(t)),i=(r=s.values)==null?void 0:r[0];!e||i===e?this._emitFilterChange(t,void 0,[]):this._emitFilterChange(t,s.operator,[e])}_onSelectOneToggle(t,e){const s=j(t),i=this._getApplied(s),r=this._getOperator(s,pt[0].value),o=i.values||[];o.length===1&&o[0]===e?this._emitFilterChange(t,r,[]):this._emitFilterChange(t,r,[e])}_onMultiSelectToggle(t,e){const s=j(t),i=this._getApplied(s),r=this._getOperator(s,pr[0].value),o=this._isSpecialValue(i.values)?[]:i.values||[],a=o.includes(e)?o.filter(n=>n!==e):[...o,e];this._emitFilterChange(t,r,a)}_onTagKeydown(t,e){const s=j(t);(e.key==="Enter"||e.key===",")&&(e.preventDefault(),this._commitTagInput(t,s))}_onTagInput(t,e,s){const i=s.target.value;if(i.includes(",")){const r=i.replace(/,/g,"").trim();r&&(this._tagInputs={...this._tagInputs,[e]:r},this._commitTagInput(t,e));return}this._tagInputs={...this._tagInputs,[e]:i},this._fetchTagSuggestions(t,e,i.trim())}_selectTagSuggestion(t,e){const s=j(t),i=this._getApplied(s),r=this._getOperator(s,pt[0].value),o=i.values||[];o.includes(e)||this._emitFilterChange(t,r,[...o,e]),this._tagInputs={...this._tagInputs,[s]:""},this._tagSuggestions={...this._tagSuggestions,[s]:[]}}_fetchTagSuggestions(t,e,s){if(this._tagDebounceTimers[e]&&clearTimeout(this._tagDebounceTimers[e]),!s||!this.apiClient){this._tagSuggestions={...this._tagSuggestions,[e]:[]},this._tagLoading={...this._tagLoading,[e]:!1};return}this._tagDebounceTimers[e]=setTimeout(async()=>{this._tagLoading={...this._tagLoading,[e]:!0};try{const i=`_${t.ckey||t.key}`,r=await this.apiClient.get("/metadata/autocomplete",{q:s,meta_key:i});(this._tagInputs[e]||"").trim()===s&&(this._tagSuggestions={...this._tagSuggestions,[e]:(r.tags||[]).map(o=>o.tag)})}catch{this._tagSuggestions={...this._tagSuggestions,[e]:[]}}finally{this._tagLoading={...this._tagLoading,[e]:!1}}},300)}_commitTagInput(t,e){const s=(this._tagInputs[e]||"").trim();if(!s)return;const i=this._getApplied(e),r=this._getOperator(e,pt[0].value),o=i.values||[];o.includes(s)||this._emitFilterChange(t,r,[...o,s]),this._tagInputs={...this._tagInputs,[e]:""},this._tagSuggestions={...this._tagSuggestions,[e]:[]}}_removeTag(t,e){const s=j(t),i=this._getApplied(s),r=this._getOperator(s,pt[0].value),o=i.values||[];this._emitFilterChange(t,r,o.filter(a=>a!==e))}_visibleUltratagsFields(){return this._showFieldSelection||this.mode==="selector"?[]:(this.mode==="field"?[this.activeFieldKey]:this.visibleFields).map(e=>this._getField(e)).filter(e=>!!e&&e.type===C.ULTRATAGS)}_cacheUltratagLabels(t){Xu(t,this.locale);const e={};for(const s of t){const i=s.sid||s.slug;i&&(e[i]=Pr(s,this.locale))}Object.keys(e).length!==0&&(this._utagLabels={...this._utagLabels,...e})}_ultratagLabel(t){return this._utagLabels[t]||dl(t,this.locale)||t}async _loadUltratags(t,e,s){if(!this.apiClient)return;const i=(this._utagRequestSeq[e]??0)+1;this._utagRequestSeq[e]=i;const r=()=>this._utagRequestSeq[e]===i;this._utagLoading={...this._utagLoading,[e]:!0};try{const o=await Wu(this.apiClient,{meta:t.key,q:s});if(!r())return;this._utagEntries={...this._utagEntries,[e]:o},this._cacheUltratagLabels(o)}catch{if(!r())return;this._utagEntries={...this._utagEntries,[e]:[]}}finally{r()&&(this._utagLoading={...this._utagLoading,[e]:!1})}}_ensureUltratagsLoaded(t){const e=j(t);this._utagLoaded.has(e)||!this.apiClient||(this._utagLoaded.add(e),this._loadUltratags(t,e,""))}_onUltratagSearch(t,e,s){this._utagQueries={...this._utagQueries,[e]:s},this._tagDebounceTimers[e]&&clearTimeout(this._tagDebounceTimers[e]),this._tagDebounceTimers[e]=setTimeout(()=>{this._loadUltratags(t,e,s.trim())},300)}_onUltratagToggle(t,e){const s=j(t),i=e.sid||e.slug;if(!i)return;const r=this._getApplied(s),o=this._getOperator(s,ci[0].value),a=this._isSpecialValue(r.values)?[]:r.values||[];this._cacheUltratagLabels([e]),this._emitFilterChange(t,o,a.includes(i)?a.filter(n=>n!==i):[...a,i])}_removeUltratag(t,e){const s=j(t),i=this._getApplied(s),r=this._getOperator(s,ci[0].value),o=i.values||[];this._emitFilterChange(t,r,o.filter(a=>a!==e))}_onDatePreset(t,e){const s=j(t);if(!e){this._clearFieldFilter(t);return}if(pi.includes(e)){const r=this._getDateState(s),o=e==="before"?"":r.from,a=e==="after"||e==="specific"?"":r.to;this._commitDate(t,e,o,a);return}if(this._dropDateDraft(s),e==="empty"||e==="non-empty"){this._emitFilterChange(t,void 0,[e]);return}const i=us(e);if(i){if(i.to===null){const r=e==="today"?S.IS:S.GREATER_THAN;this._emitFilterChange(t,r,[i.from],e);return}this._emitFilterChange(t,S.RANGE,[i.from,i.to],e)}}_onDateInput(t,e,s){const i=s.target.value||"",r=this._getDateState(j(t)),o=pi.includes(r.kind)?r.kind:"between",a=e==="from"?i:r.from,n=e==="to"?i:r.to;this._commitDate(t,o,a,n)}_getDateState(t){const e=this._getApplied(t),s=e.values||[];if(s.length){if(this._isSpecialValue(s))return{kind:s[0],from:"",to:""};if(e.metaDatePreset){const a=us(e.metaDatePreset);return{kind:e.metaDatePreset,from:(a==null?void 0:a.from)??"",to:(a==null?void 0:a.to)??""}}const[r="",o=""]=s.map(Ni);switch(e.operator){case S.LESS_THAN:return{kind:"before",from:"",to:r};case S.GREATER_THAN:return{kind:"after",from:r,to:""};case S.RANGE:return{kind:"between",from:r,to:o};default:return{kind:"specific",from:r,to:""}}}const i=this._datePresets[t]||"";return pi.includes(i)?{kind:i,from:this._dateFroms[t]||"",to:this._dateTos[t]||""}:{kind:"",from:"",to:""}}_commitDate(t,e,s,i){var a;const r=j(t);e==="between"&&s&&i&&s>i&&(i=s);const o=e==="before"&&i?[S.LESS_THAN,[i]]:e==="after"&&s?[S.GREATER_THAN,[s]]:e==="specific"&&s?[S.IS,[s]]:e==="between"&&s&&i?[S.RANGE,[s,i]]:null;if(o){this._dropDateDraft(r),this._emitFilterChange(t,...o);return}this._datePresets={...this._datePresets,[r]:e},this._dateFroms={...this._dateFroms,[r]:s},this._dateTos={...this._dateTos,[r]:i},(a=this._getApplied(r).values)!=null&&a.length&&this._emitFilterChange(t,void 0,[])}_dropDateDraft(t){const{[t]:e,...s}=this._datePresets;this._datePresets=s;const{[t]:i,...r}=this._dateFroms;this._dateFroms=r;const{[t]:o,...a}=this._dateTos;this._dateTos=a}_onGeoLocationInput(t,e){var u;const s=e.target.value.trim(),i=j(t),r=(u=this.shadowRoot)==null?void 0:u.querySelector(`[data-geo-radius="${i}"]`),o=(r==null?void 0:r.value)||"";if(!s){this._emitFilterChange(t,void 0,[]);return}const a=s.split(",").map(p=>p.trim());if(a.length!==2||a.some(p=>isNaN(Number(p))||p===""))return;const[n,l]=a,h=`${n},${l}..${o||"0"}`;this._emitFilterChange(t,S.IS,[h])}_onGeoRadiusInput(t,e){var l;const s=e.target.value,i=j(t),r=this._getApplied(i);if(!((l=r.values)!=null&&l[0]))return;const o=r.values[0],[a]=o.split("..");let n=a;s&&(n+=`..${s}`),this._emitFilterChange(t,S.IS,[n])}_onEmptyOption(t,e){var a;const s=j(t),i=this._getApplied(s),r=i.operator||this._pendingOperators[s],o=(a=i.values)==null?void 0:a[0];!e||o===e?this._emitFilterChange(t,r,[]):(this._clearPendingOperator(s),this._emitFilterChange(t,i.operator,[e]))}_getGroupedFields(t){const e=new Map;for(const s of t){const i=s.group||this.t("rootFields","Root fields");e.has(i)||e.set(i,[]),e.get(i).push(s)}return e}_renderFieldSelection(){const t=this._fieldSearch.toLowerCase(),e=this._selectableFields.filter(r=>r.label.toLowerCase().includes(t)),s=this._getGroupedFields(e),i=(r,o)=>o.length===0?m:d`
        <div class="field-group-label">${r}</div>
        ${o.map(a=>{const n=j(a),l=this.visibleFields.includes(n),c=!l&&this._atFieldLimit;return d`
            <div
              class="field-item ${l?"selected":""} ${c?"disabled":""}"
              @click=${()=>!c&&!l&&this._addField(a)}
            >
              ${l?d`<sfx-icon name="check" .size=${14}></sfx-icon>`:d`<sfx-icon
                    name=${xi[a.type]||"file-text"}
                    .size=${14}
                    ${N({color:"var(--sfx-muted-foreground, oklch(0.685 0.033 249.82))"})}
                  ></sfx-icon>`}
              <span>${a.label}</span>
            </div>
          `})}
      `;return d`
      <div class="field-selection">
        <div class="field-selection-header">
          <span class="field-selection-title"
            >${this.t("addMetadataField","Add metadata field")}</span
          >
          <button class="field-selection-close" @click=${this._closeFieldSelection}>
            <sfx-icon name="close" .size=${16}></sfx-icon>
          </button>
        </div>
        <div class="field-search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="field-search"
            type="text"
            .placeholder=${this.t("searchFieldsPlaceholder","Search fields")}
            .value=${this._fieldSearch}
            @input=${r=>{this._fieldSearch=r.target.value}}
          />
        </div>
        <div class="field-list">
          ${e.length===0?d`<div class="empty-msg">${this.t("noFieldsFound","No fields found")}</div>`:d`${[...s.entries()].map(([r,o])=>i(r,o))}`}
        </div>
      </div>
    `}_renderTextFilter(t){var h,u;const e=j(t),s=this._getApplied(e),i=this._isSpecialValue(s.values),r=this._textDrafts[e],o=r!==void 0?r:i?"":((h=s.values)==null?void 0:h[0])||"",a=this._getContentMode(e),n=a===Re||a===ze,l=this._getOperator(e,hr[0].value),c=t.type===C.TEXT_AREA;return d`
      <div class="filter-content">
        <button
          class="clear-btn"
          ?disabled=${!((u=s.values)!=null&&u.length)&&!this._hasOperator(e)}
          @click=${()=>this._clearFieldFilter(t)}
        >
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="filter-section">
          <span class="section-label">${this.t("operator","Operator")}</span>
          <sfx-radio-group
            direction="horizontal"
            .options=${this._tTextOperatorOptions}
            .value=${l}
            ?disabled=${n}
            @sfx-change=${p=>this._onOperatorChange(t,p.detail.value)}
          ></sfx-radio-group>
        </div>

        <div class="filter-section">
          <span class="section-label">${this.t("content","Content")}</span>
          <sfx-radio-group
            clearable
            .options=${this._tEmptyAndSpecificOptions}
            .value=${a}
            @sfx-change=${p=>this._onContentModeChange(t,p.detail.value)}
          ></sfx-radio-group>
        </div>

        ${a===jt?d`
              <div class="filter-section">
                <span class="section-label">${this.t("value","Value")}</span>
                ${c?d`
                      <textarea
                        class="filter-input"
                        .placeholder=${this.t("enterValue","Enter value")}
                        .value=${o}
                        @input=${p=>this._onTextInput(t,p)}
                      ></textarea>
                    `:d`
                      <input
                        class="filter-input"
                        type="text"
                        .placeholder=${this.t("enterValue","Enter value")}
                        .value=${o}
                        @input=${p=>this._onTextInput(t,p)}
                        @keydown=${p=>{p.key==="Enter"&&p.preventDefault()}}
                      />
                    `}
              </div>
            `:m}
      </div>
    `}_renderNumberFilter(t){var _,D,A;const e=j(t),s=this._getApplied(e),i=this._getOperator(e,ur[0].value),r=this._isSpecialValue(s.values),o=this._getContentMode(e),a=o===Re||o===ze,n=i===S.RANGE,l=i===S.GREATER_THAN_OR_EQUAL,c=i===S.LESS_THAN_OR_EQUAL,h=t.type===C.DECIMAL2,u=h?"0.01":"1",p=h?"0.00":"0",g=r?"":((_=s.values)==null?void 0:_[0])||"",v=r?"":((D=s.values)==null?void 0:D[1])||"",b=n||l||c,x=n||l||c?this.t("min","Min"):this.t("value","Value"),k=this.t("max","Max");return d`
      <div class="filter-content">
        <button
          class="clear-btn"
          ?disabled=${!((A=s.values)!=null&&A.length)&&!this._hasOperator(e)}
          @click=${()=>this._clearFieldFilter(t)}
        >
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="filter-section">
          <span class="section-label">${this.t("condition","Condition")}</span>
          <sfx-radio-group
            columns="2"
            .options=${this._tNumberOperatorOptions}
            .value=${i}
            ?disabled=${a}
            @sfx-change=${F=>this._onOperatorChange(t,F.detail.value)}
          ></sfx-radio-group>
        </div>

        <div class="filter-section">
          <span class="section-label">${this.t("content","Content")}</span>
          <sfx-radio-group
            clearable
            .options=${this._tEmptyAndSpecificOptions}
            .value=${o}
            @sfx-change=${F=>this._onContentModeChange(t,F.detail.value)}
          ></sfx-radio-group>
        </div>

        ${o===jt?d`
              <div class="filter-section">
                <div class="grid-2">
                  <div>
                    <span class="input-label" aria-disabled=${c?"true":m}
                      >${x}</span
                    >
                    <input
                      class="filter-input"
                      type="number"
                      step=${u}
                      placeholder=${p}
                      .value=${g}
                      ?disabled=${c}
                      @change=${F=>this._onNumberInput(t,F,0)}
                    />
                  </div>
                  ${b?d`
                        <div>
                          <span
                            class="input-label"
                            aria-disabled=${l?"true":m}
                            >${k}</span
                          >
                          <input
                            class="filter-input"
                            type="number"
                            step=${u}
                            placeholder=${p}
                            .value=${v}
                            ?disabled=${l}
                            @change=${F=>this._onNumberInput(t,F,1)}
                          />
                        </div>
                      `:m}
                </div>
              </div>
            `:m}
      </div>
    `}_renderBooleanFilter(t){var i,r;const e=this._getApplied(j(t)),s=((i=e.values)==null?void 0:i[0])||"";return d`
      <div class="filter-content">
        <button
          class="clear-btn"
          ?disabled=${!((r=e.values)!=null&&r.length)}
          @click=${()=>this._clearFieldFilter(t)}
        >
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="filter-section">
          <span class="section-label">${this.t("value","Value")}</span>
          <sfx-radio-group
            clearable
            .options=${this._tBooleanOptions}
            .value=${s}
            @sfx-change=${o=>this._onBooleanSelect(t,o.detail.value)}
          ></sfx-radio-group>
        </div>
      </div>
    `}_renderSelectOneFilter(t){const e=j(t),s=this._getApplied(e),i=this._isSpecialValue(s.values),r=i?[]:s.values||[],o=t.possible_values||[],a=this._getOperator(e,pt[0].value),n=(this._selectSearches[e]||"").toLowerCase(),l=n.length>0,c=r.length>0||i,h=n?o.filter(p=>p.label.toLowerCase().includes(n)):o,u=r.length>=Es;return d`
      <div class="filter-content">
        <!-- Search input -->
        <div class="search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="search-input"
            type="text"
            .placeholder=${this.t("searchOptionsPlaceholder","Search options")}
            .value=${this._selectSearches[e]||""}
            @input=${p=>{this._selectSearches={...this._selectSearches,[e]:p.target.value}}}
          />
          ${l?d`
                <button
                  class="search-clear"
                  @click=${()=>{this._selectSearches={...this._selectSearches,[e]:""}}}
                >
                  <sfx-icon name="close" .size=${12}></sfx-icon>
                </button>
              `:m}
        </div>

        ${l?d`
              <div class="section-header">
                <span class="section-label"></span>
                <button
                  class="clear-btn"
                  ?disabled=${!c&&!this._hasOperator(e)}
                  @click=${()=>this._clearFieldFilter(t)}
                >
                  ${this.t("clearAll","Clear all")}
                </button>
              </div>
            `:d`
              <!-- Operator -->
              <div class="filter-section">
                <div class="section-header">
                  <span class="section-label">${this.t("operator","Operator")}</span>
                  <button
                    class="clear-btn"
                    ?disabled=${!c&&!this._hasOperator(e)}
                    @click=${()=>this._clearFieldFilter(t)}
                  >
                    ${this.t("clearAll","Clear all")}
                  </button>
                </div>
                <sfx-radio-group
                  direction="horizontal"
                  .options=${this._tSingleSelectOperatorOptions}
                  .value=${a}
                  @sfx-change=${p=>this._onOperatorChange(t,p.detail.value)}
                ></sfx-radio-group>
              </div>

              <!-- Selected chips -->
              ${r.length>0?d`
                    <div class="filter-section">
                      <div class="section-header">
                        <span class="section-label">${this.t("selected","Selected")}</span>
                        <button class="clear-btn" @click=${()=>this._clearFieldFilter(t)}>
                          ${this.t("clearAll","Clear all")}
                        </button>
                      </div>
                      <div class="chips-wrap">
                        ${r.map(p=>{const g=o.find(v=>v.api_value===p);return d`
                            <div class="chip">
                              <span class="chip-label">${(g==null?void 0:g.label)||p}</span>
                              <button
                                class="chip-remove"
                                @click=${()=>this._onSelectOneToggle(t,p)}
                              >
                                <sfx-icon name="close" .size=${10}></sfx-icon>
                              </button>
                            </div>
                          `})}
                      </div>
                    </div>
                  `:m}
            `}

        <!-- Options list -->
        <div class="filter-section">
          <span class="section-label">${this.t("allOptions","All options")}</span>

          <!-- Empty/Not empty checkboxes -->
          <div class="options-list short">
            ${this._tEmptyOptions.map(p=>{var g;return d`
                <div class="option-item" @click=${()=>this._onEmptyOption(t,p.value)}>
                  <sfx-checkbox ?checked=${((g=s.values)==null?void 0:g[0])===p.value}></sfx-checkbox>
                  <span>${p.label}</span>
                </div>
              `})}
          </div>

          <div class="separator"></div>

          <!-- Regular options -->
          <div class="options-list">
            ${h.length===0?d`<div class="no-results">${this.t("noOptionsFound","No options found")}</div>`:h.map(p=>{const g=r.includes(p.api_value),v=!g&&u;return d`
                    <div
                      class="option-item ${v?"disabled":""}"
                      @click=${()=>!v&&this._onSelectOneToggle(t,p.api_value)}
                    >
                      <sfx-checkbox ?checked=${g}></sfx-checkbox>
                      <span>${p.label}</span>
                    </div>
                  `})}
          </div>
        </div>
      </div>
    `}_renderMultiSelectFilter(t){const e=j(t),s=this._getApplied(e),i=this._isSpecialValue(s.values),r=i?[]:s.values||[],o=t.possible_values||[],a=this._getOperator(e,pr[0].value),n=(this._selectSearches[e]||"").toLowerCase(),l=n.length>0,c=r.length>0||i,h=n?o.filter(p=>p.label.toLowerCase().includes(n)):o,u=r.length>=Es;return d`
      <div class="filter-content">
        <!-- Search input -->
        <div class="search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="search-input"
            type="text"
            .placeholder=${this.t("searchOptionsPlaceholder","Search options")}
            .value=${this._selectSearches[e]||""}
            @input=${p=>{this._selectSearches={...this._selectSearches,[e]:p.target.value}}}
          />
          ${l?d`
                <button
                  class="search-clear"
                  @click=${()=>{this._selectSearches={...this._selectSearches,[e]:""}}}
                >
                  <sfx-icon name="close" .size=${12}></sfx-icon>
                </button>
              `:m}
        </div>

        ${l?d`
              <div class="section-header">
                <span class="section-label"></span>
                <button
                  class="clear-btn"
                  ?disabled=${!c&&!this._hasOperator(e)}
                  @click=${()=>this._clearFieldFilter(t)}
                >
                  ${this.t("clearAll","Clear all")}
                </button>
              </div>
            `:d`
              <!-- Operator -->
              <div class="filter-section">
                <div class="section-header">
                  <span class="section-label">${this.t("operator","Operator")}</span>
                  <button
                    class="clear-btn"
                    ?disabled=${!c&&!this._hasOperator(e)}
                    @click=${()=>this._clearFieldFilter(t)}
                  >
                    ${this.t("clearAll","Clear all")}
                  </button>
                </div>
                <sfx-radio-group
                  direction="horizontal"
                  .options=${this._tMultiSelectOperatorOptions}
                  .value=${a}
                  @sfx-change=${p=>this._onOperatorChange(t,p.detail.value)}
                ></sfx-radio-group>
              </div>

              <!-- Selected chips -->
              ${r.length>0?d`
                    <div class="filter-section">
                      <div class="section-header">
                        <span class="section-label">${this.t("selected","Selected")}</span>
                        <button class="clear-btn" @click=${()=>this._clearFieldFilter(t)}>
                          ${this.t("clearAll","Clear all")}
                        </button>
                      </div>
                      <div class="chips-wrap">
                        ${r.map(p=>{const g=o.find(v=>v.api_value===p);return d`
                            <div class="chip">
                              <span class="chip-label">${(g==null?void 0:g.label)||p}</span>
                              <button
                                class="chip-remove"
                                @click=${()=>this._onMultiSelectToggle(t,p)}
                              >
                                <sfx-icon name="close" .size=${10}></sfx-icon>
                              </button>
                            </div>
                          `})}
                      </div>
                    </div>
                  `:m}
            `}

        <!-- Options list -->
        <div class="filter-section">
          <span class="section-label">${this.t("allOptions","All options")}</span>

          <!-- Empty/Not empty checkboxes -->
          <div class="options-list short">
            ${this._tEmptyOptions.map(p=>{var g;return d`
                <div class="option-item" @click=${()=>this._onEmptyOption(t,p.value)}>
                  <sfx-checkbox ?checked=${((g=s.values)==null?void 0:g[0])===p.value}></sfx-checkbox>
                  <span>${p.label}</span>
                </div>
              `})}
          </div>

          <div class="separator"></div>

          <!-- Regular options -->
          <div class="options-list">
            ${h.length===0?d`<div class="no-results">${this.t("noOptionsFound","No options found")}</div>`:h.map(p=>{const g=r.includes(p.api_value),v=!g&&u;return d`
                    <div
                      class="option-item ${v?"disabled":""}"
                      @click=${()=>!v&&this._onMultiSelectToggle(t,p.api_value)}
                    >
                      <sfx-checkbox ?checked=${g}></sfx-checkbox>
                      <span>${p.label}</span>
                    </div>
                  `})}
          </div>
        </div>
      </div>
    `}_renderTagsFilter(t){const e=j(t),s=this._getApplied(e),i=this._isSpecialValue(s.values),r=i?[]:s.values||[],o=this._tagInputs[e]||"",a=this._getOperator(e,pt[0].value),n=r.length>0||i,l=this._tagSuggestions[e]||[],c=this._tagLoading[e]||!1,h=o.trim().length>0,u=r.length>=Es;return d`
      <div class="filter-content">
        <!-- Search input -->
        <div class="search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="search-input"
            type="text"
            .placeholder=${this.t("searchTagsPlaceholder","Search tags")}
            .value=${o}
            @input=${p=>this._onTagInput(t,e,p)}
            @keydown=${p=>this._onTagKeydown(t,p)}
          />
          ${h?d`
                <button
                  class="search-clear"
                  @click=${()=>{this._tagInputs={...this._tagInputs,[e]:""},this._tagSuggestions={...this._tagSuggestions,[e]:[]}}}
                >
                  <sfx-icon name="close" .size=${12}></sfx-icon>
                </button>
              `:m}
        </div>

        ${h?d`
              <div class="section-header">
                <span class="section-label"></span>
                <button
                  class="clear-btn"
                  ?disabled=${!n&&!this._hasOperator(e)}
                  @click=${()=>this._clearFieldFilter(t)}
                >
                  ${this.t("clearAll","Clear all")}
                </button>
              </div>
            `:d`
              <!-- Operator -->
              <div class="filter-section">
                <div class="section-header">
                  <span class="section-label">${this.t("condition","Condition")}</span>
                  <button
                    class="clear-btn"
                    ?disabled=${!n&&!this._hasOperator(e)}
                    @click=${()=>this._clearFieldFilter(t)}
                  >
                    ${this.t("clearAll","Clear all")}
                  </button>
                </div>
                <sfx-radio-group
                  direction="horizontal"
                  .options=${this._tSingleSelectOperatorOptions}
                  .value=${a}
                  ?disabled=${i}
                  @sfx-change=${p=>this._onOperatorChange(t,p.detail.value)}
                ></sfx-radio-group>
              </div>

              <!-- Selected chips -->
              ${r.length>0?d`
                    <div class="filter-section">
                      <div class="section-header">
                        <span class="section-label">${this.t("selected","Selected")}</span>
                        <button class="clear-btn" @click=${()=>this._clearFieldFilter(t)}>
                          ${this.t("clearAll","Clear all")}
                        </button>
                      </div>
                      <div class="chips-wrap">
                        ${r.map(p=>d`
                            <div class="chip">
                              <span class="chip-label">${p}</span>
                              <button
                                class="chip-remove"
                                @click=${()=>this._removeTag(t,p)}
                              >
                                <sfx-icon name="close" .size=${10}></sfx-icon>
                              </button>
                            </div>
                          `)}
                      </div>
                    </div>
                  `:m}

              <!-- Empty/Not empty -->
              <div class="filter-section">
                <span class="section-label">${this.t("allOptions","All options")}</span>
                <div class="options-list short">
                  ${this._tEmptyOptions.map(p=>{var g;return d`
                      <div
                        class="option-item"
                        @click=${()=>this._onEmptyOption(t,p.value)}
                      >
                        <sfx-checkbox ?checked=${((g=s.values)==null?void 0:g[0])===p.value}></sfx-checkbox>
                        <span>${p.label}</span>
                      </div>
                    `})}
                </div>
              </div>
            `}

        <!-- Suggestions list -->
        ${h?d`
              <div class="filter-section">
                <div class="options-list">
                  ${c?d`<div class="option-item disabled">
                        <span>${this.t("loading","Loading...")}</span>
                      </div>`:l.length>0?l.map(p=>{const g=r.includes(p),v=!g&&u;return d`
                            <div
                              class="option-item ${v?"disabled":""}"
                              @click=${()=>!v&&(g?this._removeTag(t,p):this._selectTagSuggestion(t,p))}
                            >
                              <sfx-checkbox ?checked=${g}></sfx-checkbox>
                              <span>${p}</span>
                            </div>
                          `}):d`<div class="option-item disabled">
                          <span>${this.t("noResults","No results")}</span>
                        </div>`}
                </div>
              </div>
            `:m}
      </div>
    `}_renderUltratagsFilter(t){const e=j(t),s=this._getApplied(e),i=this._isSpecialValue(s.values),r=i?[]:s.values||[],o=this._getOperator(e,ci[0].value),a=this._utagQueries[e]||"",n=a.trim().length>0,l=this._utagEntries[e]||[],c=this._utagLoading[e]||!1,h=r.length>0||i,u=r.length>=Es;return d`
      <div class="filter-content">
        <!-- Search input -->
        <div class="search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="search-input"
            type="text"
            .placeholder=${this.t("searchTagsPlaceholder","Search tags")}
            .value=${a}
            @input=${p=>this._onUltratagSearch(t,e,p.target.value)}
          />
          ${n?d`
                <button
                  class="search-clear"
                  @click=${()=>this._onUltratagSearch(t,e,"")}
                >
                  <sfx-icon name="close" .size=${12}></sfx-icon>
                </button>
              `:m}
        </div>

        ${n?d`
              <div class="section-header">
                <span class="section-label"></span>
                <button
                  class="clear-btn"
                  ?disabled=${!h&&!this._hasOperator(e)}
                  @click=${()=>this._clearFieldFilter(t)}
                >
                  ${this.t("clearAll","Clear all")}
                </button>
              </div>
            `:d`
              <!-- Operator -->
              <div class="filter-section">
                <div class="section-header">
                  <span class="section-label">${this.t("condition","Condition")}</span>
                  <button
                    class="clear-btn"
                    ?disabled=${!h&&!this._hasOperator(e)}
                    @click=${()=>this._clearFieldFilter(t)}
                  >
                    ${this.t("clearAll","Clear all")}
                  </button>
                </div>
                <sfx-radio-group
                  direction="horizontal"
                  .options=${this._tUltratagsOperatorOptions}
                  .value=${o}
                  ?disabled=${i}
                  @sfx-change=${p=>this._onOperatorChange(t,p.detail.value)}
                ></sfx-radio-group>
              </div>

              <!-- Selected chips -->
              ${r.length>0?d`
                    <div class="filter-section">
                      <div class="section-header">
                        <span class="section-label">${this.t("selected","Selected")}</span>
                        <button class="clear-btn" @click=${()=>this._clearFieldFilter(t)}>
                          ${this.t("clearAll","Clear all")}
                        </button>
                      </div>
                      <div class="chips-wrap">
                        ${r.map(p=>d`
                            <div class="chip">
                              <span class="chip-label">${this._ultratagLabel(p)}</span>
                              <button
                                class="chip-remove"
                                @click=${()=>this._removeUltratag(t,p)}
                              >
                                <sfx-icon name="close" .size=${10}></sfx-icon>
                              </button>
                            </div>
                          `)}
                      </div>
                    </div>
                  `:m}
            `}

        <!-- Options list -->
        <div class="filter-section">
          <span class="section-label">${this.t("allOptions","All options")}</span>

          ${n?m:d`
                <!-- Empty/Not empty checkboxes -->
                <div class="options-list short">
                  ${this._tEmptyOptions.map(p=>{var g;return d`
                      <div
                        class="option-item"
                        @click=${()=>this._onEmptyOption(t,p.value)}
                      >
                        <sfx-checkbox ?checked=${((g=s.values)==null?void 0:g[0])===p.value}></sfx-checkbox>
                        <span>${p.label}</span>
                      </div>
                    `})}
                </div>

                <div class="separator"></div>
              `}

          <div class="options-list">
            ${c?d`<div class="option-item disabled">
                  <span>${this.t("loading","Loading...")}</span>
                </div>`:l.length===0?d`<div class="no-results">
                    ${this.t("noOptionsFound","No options found")}
                  </div>`:l.map(p=>{const g=p.sid||p.slug,v=r.includes(g),b=!v&&u;return d`
                      <div
                        class="option-item ${b?"disabled":""}"
                        @click=${()=>!b&&this._onUltratagToggle(t,p)}
                      >
                        <sfx-checkbox ?checked=${v}></sfx-checkbox>
                        <span>${Pr(p,this.locale)}</span>
                      </div>
                    `})}
          </div>
        </div>
      </div>
    `}_renderDateFilter(t){var v;const e=j(t),s=this._getApplied(e),{kind:i,from:r,to:o}=this._getDateState(e),a=[{value:"empty",label:"Empty"},{value:"non-empty",label:"Not empty"}],n=pi.includes(i),l=!!i&&!n,c=l||i==="before",h=l||i==="after"||i==="specific",u=i==="specific"?r:o,p=i==="between"?o:"",g=i==="between"?r:"";return d`
      <div class="filter-content">
        <button
          class="clear-btn"
          ?disabled=${!i&&!((v=s.values)!=null&&v.length)}
          @click=${()=>this._clearFieldFilter(t)}
        >
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="filter-section">
          <sfx-radio-group
            clearable
            columns="2"
            .options=${a}
            .value=${i==="empty"||i==="non-empty"?i:""}
            @sfx-change=${b=>this._onDatePreset(t,b.detail.value)}
          ></sfx-radio-group>

          <div class="separator"></div>

          <sfx-radio-group
            clearable
            columns="2"
            .options=${Ri.map(b=>({...b,label:this.t(b.labelKey,b.label)}))}
            .value=${i!=="empty"&&i!=="non-empty"?i:""}
            @sfx-change=${b=>this._onDatePreset(t,b.detail.value)}
          ></sfx-radio-group>
        </div>

        <div class="filter-section">
          <div class="grid-2">
            <div>
              <span class="input-label">${this.t("startDate","Start date")}</span>
              <sfx-date-input
                .locale=${it(this.locale)}
                .value=${r}
                max=${p}
                ?disabled=${c}
                placeholder=${c?"- - -":""}
                @change=${b=>this._onDateInput(t,"from",b)}
              ></sfx-date-input>
            </div>
            <div>
              <span class="input-label">${this.t("endDate","End date")}</span>
              <sfx-date-input
                .locale=${it(this.locale)}
                .value=${u}
                min=${g}
                ?disabled=${h}
                placeholder=${h?"- - -":""}
                @change=${b=>this._onDateInput(t,"to",b)}
              ></sfx-date-input>
            </div>
          </div>
        </div>
      </div>
    `}_renderGeoFilter(t){var h,u;const e=j(t),s=this._getApplied(e),i=this._isSpecialValue(s.values),r=this._getContentMode(e);let o="",a="";if(!i&&((h=s.values)!=null&&h[0])){const p=s.values[0],[g,v]=p.split("..");o=g||"",a=v||""}const n=o.length>0,l=o.split(",").map(p=>p.trim()),c=!n||l.length===2&&l.every(p=>!isNaN(Number(p))&&p!=="");return d`
      <div class="filter-content">
        <button
          class="clear-btn"
          ?disabled=${!((u=s.values)!=null&&u.length)}
          @click=${()=>this._clearFieldFilter(t)}
        >
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="filter-section">
          <span class="section-label">${this.t("content","Content")}</span>
          <sfx-radio-group
            clearable
            .options=${this._tEmptyAndSpecificOptions}
            .value=${r}
            @sfx-change=${p=>this._onContentModeChange(t,p.detail.value)}
          ></sfx-radio-group>
        </div>

        ${r===jt?d`
              <div class="filter-section">
                <div class="geo-row">
                  <div class="geo-location">
                    <span class="input-label">${this.t("location","Location")}</span>
                    <input
                      class="filter-input"
                      type="text"
                      .placeholder=${this.t("latLngPlaceholder","Latitude, longitude")}
                      .value=${o}
                      @change=${p=>this._onGeoLocationInput(t,p)}
                    />
                    ${n&&!c?d`<div class="error-text">
                          ${this.t("geoCoordinatesError",'Enter coordinates as "latitude, longitude"')}
                        </div>`:m}
                  </div>
                  <div class="geo-radius">
                    <span class="input-label">${this.t("maxRadius","Max radius")} (&deg;)</span>
                    <input
                      class="filter-input"
                      type="number"
                      placeholder="0"
                      data-geo-radius=${e}
                      .value=${a}
                      @change=${p=>this._onGeoRadiusInput(t,p)}
                    />
                  </div>
                </div>
              </div>
            `:m}
      </div>
    `}_renderAttachmentFilter(t){var i,r;const e=this._getApplied(j(t)),s=((i=e.values)==null?void 0:i[0])||"";return d`
      <div class="filter-content">
        <button
          class="clear-btn"
          ?disabled=${!((r=e.values)!=null&&r.length)}
          @click=${()=>this._clearFieldFilter(t)}
        >
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="filter-section">
          <sfx-radio-group
            clearable
            .options=${this._tEmptyOptions}
            .value=${s}
            @sfx-change=${o=>this._onEmptyOption(t,o.detail.value)}
          ></sfx-radio-group>
        </div>
      </div>
    `}_renderFaceMatcherFilter(t){const e=j(t),i=this._getApplied(e).values||[],r=this._getOperator(e,S.IS);return d`
      <div class="filter-content">
        <button
          class="clear-btn"
          ?disabled=${i.length===0&&!this._hasOperator(e)}
          @click=${()=>this._clearFieldFilter(t)}
        >
          ${this.t("clearAll","Clear all")}
        </button>

        <div class="filter-section">
          <span class="section-label">${this.t("condition","Condition")}</span>
          <sfx-radio-group
            direction="horizontal"
            .options=${pt}
            .value=${r}
            @sfx-change=${o=>this._onOperatorChange(t,o.detail.value)}
          ></sfx-radio-group>
          <input
            class="filter-input"
            type="text"
            .placeholder=${this.t("searchFacesPlaceholder","Search faces")}
            .value=${i.join(", ")}
            @change=${o=>{const n=o.target.value.split(",").map(l=>l.trim()).filter(Boolean);this._emitFilterChange(t,r,n)}}
          />
        </div>
      </div>
    `}_renderFieldControl(t){switch(this._getUIType(t)){case"text":return this._renderTextFilter(t);case"number":return this._renderNumberFilter(t);case"boolean":return this._renderBooleanFilter(t);case"select-one":return this._renderSelectOneFilter(t);case"multi-select":return this._renderMultiSelectFilter(t);case"tags":return this._renderTagsFilter(t);case"ultratags":return this._renderUltratagsFilter(t);case"date":return this._renderDateFilter(t);case"geo":return this._renderGeoFilter(t);case"attachment":return t.type===C.INTEGER_LIST&&t.slug==="face_matcher"?this._renderFaceMatcherFilter(t):this._renderAttachmentFilter(t);default:return m}}_renderFieldSection(t){const e=this._getField(t);if(!e||!di(e.type))return m;const s=this._collapsedFields.has(t);return d`
      <div class="field-section">
        <div class="field-header" @click=${()=>this._toggleCollapse(t)}>
          <div class="field-header-left">
            <sfx-icon
              class="chevron ${s?"":"expanded"}"
              name="chevron-right"
              .size=${14}
            ></sfx-icon>
            <sfx-icon
              name=${xi[e.type]||"file-text"}
              .size=${14}
              ${N({color:"var(--sfx-muted-foreground, oklch(0.685 0.033 249.82))"})}
            ></sfx-icon>
            <span>${e.label}</span>
          </div>
          <div class="field-header-actions">
            <button
              class="icon-btn remove"
              @click=${i=>{i.stopPropagation(),this._removeField(e)}}
              title=${this.t("removeField","Remove field")}
            >
              <sfx-icon name="close" .size=${14}></sfx-icon>
            </button>
          </div>
        </div>
        <div class="field-body ${s?"collapsed":""}">
          ${this._renderFieldControl(e)}
        </div>
      </div>
    `}_renderSelectorMode(){const t=this._fieldSearch.toLowerCase(),e=this._selectableFields.filter(r=>r.label.toLowerCase().includes(t)),s=this._getGroupedFields(e),i=(r,o)=>o.length===0?m:d`
        <div class="field-group-label">${r}</div>
        ${o.map(a=>{const n=j(a),l=this.visibleFields.includes(n),c=!!this.appliedMetadata[n]||!!this.appliedFilters[n],h=this.pinnedFields.includes(n),u=!l&&this._atFieldLimit;return d`
            <div
              class="field-item ${c?"has-filter":""} ${u?"disabled":""}"
              @click=${()=>!u&&this._emitFieldSelect(a)}
            >
              <sfx-icon
                name=${xi[a.type]||"file-text"}
                .size=${14}
                ${N({color:"var(--sfx-muted-foreground, oklch(0.685 0.033 249.82))"})}
              ></sfx-icon>
              <span class="field-item-label">${a.label}</span>
              <button
                class="field-item-pin ${h?"pinned":""}"
                @click=${p=>{p.stopPropagation(),this._emitPin(n,!h)}}
                title=${h?this.t("unpinField","Unpin field"):this.t("pinField","Pin field")}
              >
                <sfx-icon name="pin" .size=${12}></sfx-icon>
              </button>
              ${c?d`<sfx-icon name="check" .size=${14}></sfx-icon>`:m}
            </div>
          `})}
      `;return d`
      <div class="selector-wrap">
        <div class="field-search-wrapper">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="field-search"
            type="text"
            .placeholder=${this.t("searchFieldsPlaceholder","Search fields")}
            .value=${this._fieldSearch}
            @input=${r=>{this._fieldSearch=r.target.value}}
          />
        </div>
        <div class="field-list">
          ${e.length===0?d`<div class="empty-msg">${this.t("noFieldsFound","No fields found")}</div>`:d`${[...s.entries()].map(([r,o])=>i(r,o))}`}
        </div>
      </div>
    `}_renderFieldMode(){const t=this._getField(this.activeFieldKey);return!t||!di(t.type)?d`<div class="empty-msg">${this.t("fieldNotFound","Field not found")}</div>`:this._renderFieldControl(t)}render(){if(this.mode==="selector")return this._renderSelectorMode();if(this.mode==="field")return this._renderFieldMode();const t=this.visibleFields.length>0;return d`
      ${this._showFieldSelection||!t?this._renderFieldSelection():m}
      ${t?d`
            <div class="field-filters">
              ${this.visibleFields.map(e=>this._renderFieldSection(e))}
            </div>

            ${!this._showFieldSelection&&!this._atFieldLimit?d`
                  <button class="add-field-btn" @click=${this._openFieldSelection}>
                    <sfx-icon name="filter" .size=${14}></sfx-icon>
                    ${this.t("addField","Add field")}
                  </button>
                `:m}
          `:m}
    `}};Q.styles=[Ke,ct,E`
      /* ── Field selection panel ─────────────────────────────── */

      .add-field-btn {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border: 1px dashed var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius-sm, 6px);
        background: none;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        cursor: pointer;
        width: 100%;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        transition: all 150ms;
        margin-top: 8px;
      }

      .add-field-btn:hover {
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }

      .field-selection {
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius-sm, 6px);
        background: var(--sfx-background, oklch(1 0 0));
        margin-bottom: 12px;
      }

      .field-selection-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 12px;
        border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      }

      .field-selection-title {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }

      .field-selection-close {
        background: none;
        border: none;
        cursor: pointer;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        padding: 2px;
        display: flex;
        align-items: center;
      }

      .field-selection-close:hover {
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }

      .selector-wrap {
        margin: 0;
      }

      .field-search-wrapper {
        position: sticky;
        top: 0;
        z-index: 2;
      }

      .field-search-wrapper .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        pointer-events: none;
      }

      .field-search {
        width: 100%;
        height: 34px;
        padding: 0 20px 0 32px;
        box-sizing: border-box;
        border: none;
        border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-card, oklch(1 0 0));
        outline: none;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
      }

      .field-search::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        font-weight: 400;
      }

      .field-list {
        padding: 12px 0;
      }

      .field-group-label {
        padding: 6px 12px 4px;
        font-size: 0.875rem;
        font-weight: 400;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }

      .field-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 16px 6px 24px;
        cursor: pointer;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        transition: background 100ms;
      }

      .field-item:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }

      .field-item.disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .field-item.selected {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }

      .limit-note {
        padding: 8px 16px 8px 24px;
        font-size: 0.75rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        text-align: center;
      }

      .limit-note.at-limit {
        color: var(--sfx-destructive, oklch(0.577 0.215 27.325));
      }

      .empty-msg {
        padding: 16px 16px 16px 24px;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        text-align: center;
      }

      /* ── Per-field filter sections ─────────────────────────── */

      .field-filters {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .field-section {
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius-sm, 6px);
        overflow: hidden;
      }

      .field-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 12px;
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        cursor: pointer;
        user-select: none;
      }

      .field-header-left {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }

      .field-header-actions {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .icon-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        padding: 2px;
        display: flex;
        align-items: center;
        border-radius: 4px;
        transition: all 100ms;
      }

      .icon-btn:hover {
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-border, oklch(92.86% 0.009 247.92));
      }

      .icon-btn.remove:hover {
        color: var(--sfx-destructive, oklch(0.577 0.215 27.325));
      }

      .field-body {
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .field-body.collapsed {
        display: none;
      }

      /* ── Tags input ─────────────────────────────────────── */

      .tags-container {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 6px;
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius-sm, 6px);
        min-height: 36px;
        align-items: center;
      }

      .tag-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border-radius: 9999px;
        font-size: 0.8125rem;
        background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }

      .tag-chip-remove {
        background: none;
        border: none;
        cursor: pointer;
        color: inherit;
        padding: 0;
        display: flex;
        align-items: center;
        opacity: 0.7;
      }

      .tag-chip-remove:hover {
        opacity: 1;
      }

      .tag-input {
        border: none;
        outline: none;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        flex: 1;
        min-width: 80px;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: transparent;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
      }

      .tag-input::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }

      /* ── Geo inputs ─────────────────────────────────────── */

      .geo-row {
        display: flex;
        gap: 12px;
      }

      .geo-location {
        flex: 2;
      }

      .geo-radius {
        flex: 1;
      }

      /* ── Select option items ────────────────────────────── */

      .option-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 8px;
        border-radius: var(--sfx-radius-sm, 6px);
        cursor: pointer;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        transition: background 150ms;
      }

      .option-item:hover:not(.disabled) {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }

      .option-item.disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      /* ── Chevron ────────────────────────────────────────── */

      .chevron {
        transition: transform 150ms;
      }

      .chevron.expanded {
        transform: rotate(90deg);
      }

      /* ── Selector mode ─────────────────────────────────── */

      .field-item-label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .field-item-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        flex-shrink: 0;
      }

      .field-item-pin {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        border: none;
        background: none;
        cursor: pointer;
        padding: 0;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        border-radius: 4px;
        flex-shrink: 0;
        margin-left: auto;
        opacity: 0;
        transition: all 150ms;
      }

      .field-item:hover .field-item-pin,
      .field-item-pin.pinned {
        opacity: 1;
      }

      .field-item-pin:hover {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.08));
      }

      .field-item-pin.pinned {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }

      .field-item.has-filter {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
      }
    `];Z([f({type:Array})],Q.prototype,"fields",2);Z([f({type:Object})],Q.prototype,"appliedFilters",2);Z([f({type:Array})],Q.prototype,"visibleFields",2);Z([f()],Q.prototype,"mode",2);Z([f()],Q.prototype,"activeFieldKey",2);Z([f({type:Array})],Q.prototype,"pinnedFields",2);Z([f({type:Object})],Q.prototype,"appliedMetadata",2);Z([f({attribute:!1})],Q.prototype,"apiClient",2);Z([f({attribute:!1})],Q.prototype,"t",2);Z([f()],Q.prototype,"locale",2);Z([y()],Q.prototype,"_showFieldSelection",2);Z([y()],Q.prototype,"_fieldSearch",2);Z([y()],Q.prototype,"_collapsedFields",2);Z([y()],Q.prototype,"_tagInputs",2);Z([y()],Q.prototype,"_tagSuggestions",2);Z([y()],Q.prototype,"_tagLoading",2);Z([y()],Q.prototype,"_datePresets",2);Z([y()],Q.prototype,"_dateFroms",2);Z([y()],Q.prototype,"_dateTos",2);Z([y()],Q.prototype,"_specificModeFields",2);Z([y()],Q.prototype,"_selectSearches",2);Z([y()],Q.prototype,"_textDrafts",2);Z([y()],Q.prototype,"_pendingOperators",2);Z([y()],Q.prototype,"_utagQueries",2);Z([y()],Q.prototype,"_utagEntries",2);Z([y()],Q.prototype,"_utagLoading",2);Z([y()],Q.prototype,"_utagLabels",2);Q=Z([P("ap-filter-metadata")],Q);var tf=Object.defineProperty,sf=Object.getOwnPropertyDescriptor,le=(t,e,s,i)=>{for(var r=i>1?void 0:i?sf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&tf(e,s,r),r};let re=class extends T{constructor(){super(...arguments),this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this.mode="field",this.activeKey=O.STATUS,this.appliedKeys=[],this.pinnedKeys=[],this.forcedKeys=[],this.selectedStatus=[],this.statusOperator=ds,this.approverValues=[],this.approverOperator=ds,this.approverUsers=[],this.requesterValues=[],this.requesterOperator=ds,this.requesterUsers=[],this.dueDateKind=null,this.dueDatePreset="",this.dueDateFrom="",this.dueDateTo="",this._approverSearch="",this._requesterSearch="",this._pendingOperators={}}_operatorFor(t,e,s){return s.length>0?e:this._pendingOperators[t]||e}_setPendingOperator(t,e){this._pendingOperators={...this._pendingOperators,[t]:e}}_clearPendingOperator(t){const{[t]:e,...s}=this._pendingOperators;this._pendingOperators=s}get _statusHasOnlyEmptyValues(){return this.selectedStatus.length>0&&this.selectedStatus.every(t=>t===Re||t===ze)}get _dueDateNeedsInputs(){return["before","after","between","specific"].includes(this.dueDatePreset)}get _hasApproverUsers(){return this.approverUsers.length>0}get _hasRequesterUsers(){return this.requesterUsers.length>0}get _effectiveStatusOperator(){return this._operatorFor(O.STATUS,this.statusOperator,this.selectedStatus)}_toggleStatus(t){const e=this.selectedStatus.includes(t)?this.selectedStatus.filter(i=>i!==t):[...this.selectedStatus,t];if(e.length>0&&e.every(i=>i===Re||i===ze)){this._clearPendingOperator(O.STATUS),this._emitChange(O.STATUS,e,this.statusOperator);return}this._emitChange(O.STATUS,e,this._effectiveStatusOperator)}_handleStatusOperator(t){const e=t.detail.value;this._setPendingOperator(O.STATUS,e),this._emitChange(O.STATUS,this.selectedStatus,e)}_clearStatus(){this._clearPendingOperator(O.STATUS),this._emitChange(O.STATUS,[],this.statusOperator)}get _effectiveApproverOperator(){return this._operatorFor(O.APPROVER,this.approverOperator,this.approverValues)}_toggleApprover(t){const e=this.approverValues.includes(t)?this.approverValues.filter(s=>s!==t):[...this.approverValues,t];this._emitChange(O.APPROVER,e,this._effectiveApproverOperator)}_handleApproverOperator(t){const e=t.detail.value;this._setPendingOperator(O.APPROVER,e),this._emitChange(O.APPROVER,this.approverValues,e)}_clearApprover(){this._clearPendingOperator(O.APPROVER),this._emitChange(O.APPROVER,[],this.approverOperator)}_onApproverSearchInput(t){this._approverSearch=t.target.value}_clearApproverSearch(){this._approverSearch=""}get _effectiveRequesterOperator(){return this._operatorFor(O.REQUESTOR,this.requesterOperator,this.requesterValues)}_toggleRequester(t){const e=this.requesterValues.includes(t)?this.requesterValues.filter(s=>s!==t):[...this.requesterValues,t];this._emitChange(O.REQUESTOR,e,this._effectiveRequesterOperator)}_handleRequesterOperator(t){const e=t.detail.value;this._setPendingOperator(O.REQUESTOR,e),this._emitChange(O.REQUESTOR,this.requesterValues,e)}_clearRequester(){this._clearPendingOperator(O.REQUESTOR),this._emitChange(O.REQUESTOR,[],this.requesterOperator)}_onRequesterSearchInput(t){this._requesterSearch=t.target.value}_clearRequesterSearch(){this._requesterSearch=""}_kindFromDuedateValue(t){return t===We.BEFORE||t===We.AFTER||t===We.BETWEEN||t===We.SPECIFIC?t:We.PRESET}_handleDueDatePreset(t){const e=t.detail.value;if(!e||this.dueDatePreset===e){this._clearDueDate();return}const s=this._kindFromDuedateValue(e);let i="",r="";if(s===We.PRESET){const o=us(e);o&&(i=o.from,r=o.to??"")}this._emitDuedate({kind:s,preset:e,from:i,to:r})}_handleDueDateFrom(t){const e=t.target.value;this._emitDuedate({kind:this.dueDateKind,preset:this.dueDatePreset,from:e,to:this.dueDateTo})}_handleDueDateTo(t){const e=t.target.value;this._emitDuedate({kind:this.dueDateKind,preset:this.dueDatePreset,from:this.dueDateFrom,to:e})}_clearDueDate(){this._emitDuedate({kind:null,preset:"",from:"",to:""})}_emitDuedate(t){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:O.DUE_DATE,values:{field:O.DUE_DATE,kind:t.kind,preset:t.preset||null,from:t.from,to:t.to}},bubbles:!0,composed:!0}))}_emitChange(t,e,s){this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:t,values:e,operator:s},bubbles:!0,composed:!0}))}_filterUsers(t,e){const s=e.trim().toLowerCase();return s?t.filter(i=>{var r;return i.name.toLowerCase().includes(s)||(((r=i.email)==null?void 0:r.toLowerCase().includes(s))??!1)}):t}_getInitials(t){const e=t.name||t.email||"";if(!e)return"?";const s=e.split(/\s+/).filter(Boolean);return s.length===0?"?":s.length===1?s[0].slice(0,2).toUpperCase():(s[0][0]+s[s.length-1][0]).toUpperCase()}_renderStatusSection(){const e=this.selectedStatus.length>0||!!this._pendingOperators[O.STATUS];return d`
      <div class="filter-section">
        <button class="clear-btn" ?disabled=${!e} @click=${this._clearStatus}>
          ${this.t("clearAll","Clear all")}
        </button>

        <span class="section-label">${this.t("approvalStatus","Status")}</span>

        <!-- Condition -->
        <span class="section-label condition-label">${this.t("condition","Condition")}</span>
        <sfx-radio-group
          direction="horizontal"
          .options=${ka.map(s=>({...s,label:this.t(s.labelKey,s.label)}))}
          .value=${this._effectiveStatusOperator}
          ?disabled=${this._statusHasOnlyEmptyValues}
          @sfx-change=${this._handleStatusOperator}
        ></sfx-radio-group>

        <!-- Empty / Not empty checkboxes -->
        <div class="options-list short mt-12">
          ${zi.map(s=>d`
              <sfx-checkbox
                ?checked=${this.selectedStatus.includes(s.value)}
                @sfx-toggle=${()=>this._toggleStatus(s.value)}
                >${this.t(s.labelKey,s.label)}</sfx-checkbox
              >
            `)}
        </div>

        <div class="separator"></div>

        <!-- Status options -->
        <div class="options-list short">
          ${rp.map(s=>d`
              <sfx-checkbox
                ?checked=${this.selectedStatus.includes(s.value)}
                @sfx-toggle=${()=>this._toggleStatus(s.value)}
              >
                <span class="status-icon-label">
                  <sfx-icon
                    name=${s.icon}
                    .size=${16}
                    ${N({color:s.iconColor})}
                  ></sfx-icon>
                  ${this.t(s.labelKey,s.label)}
                </span>
              </sfx-checkbox>
            `)}
        </div>
      </div>
    `}_renderUserItem(t,e,s){return d`
      <div class="user-item" @click=${s}>
        <sfx-checkbox ?checked=${e}></sfx-checkbox>
        <span class="user-avatar">
          ${t.avatarUrl?d`<img src=${t.avatarUrl} alt="" />`:d`<span>${this._getInitials(t)}</span>`}
        </span>
        <span class="user-text">
          <span class="user-name">${t.name}</span>
          ${t.email?d`<span class="user-email">${t.email}</span>`:m}
        </span>
      </div>
    `}_renderUserSelectedChips(t,e,s){return e.length===0?m:d`
      <div class="chips-wrap">
        ${e.map(i=>{const r=t.find(o=>o.uuid===i);return r?d`
            <div class="chip">
              <span class="user-chip-avatar">
                ${r.avatarUrl?d`<img src=${r.avatarUrl} alt="" />`:d`<span>${this._getInitials(r)}</span>`}
              </span>
              <span class="chip-label">${r.name}</span>
              <button class="chip-remove" @click=${()=>s(i)}>
                <sfx-icon name="close" .size=${10}></sfx-icon>
              </button>
            </div>
          `:m})}
      </div>
    `}_renderUserPickerSection(t){const s=t.selectedValues.length>0||!!this._pendingOperators[t.filterKey],i=this._filterUsers(t.users,t.search);return d`
      <div class="filter-section">
        <button class="clear-btn" ?disabled=${!s} @click=${t.onClear}>
          ${this.t("clearAll","Clear all")}
        </button>

        <span class="section-label">${t.title}</span>

        <!-- Condition -->
        <span class="section-label condition-label">${this.t("condition","Condition")}</span>
        <sfx-radio-group
          direction="horizontal"
          .options=${ka.map(r=>({...r,label:this.t(r.labelKey,r.label)}))}
          .value=${t.operator}
          @sfx-change=${t.onOperatorChange}
        ></sfx-radio-group>

        ${this._renderUserSelectedChips(t.users,t.selectedValues,t.onToggle)}

        <div class="search-wrapper mt-12">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="search-input"
            type="text"
            .placeholder=${t.searchPlaceholder}
            .value=${t.search}
            @input=${t.onSearchInput}
          />
          ${t.search?d`
                <button class="search-clear" @click=${t.onSearchClear}>
                  <sfx-icon name="close" .size=${12}></sfx-icon>
                </button>
              `:m}
        </div>

        <div class="options-list users-list">
          ${i.length===0?d`<div class="no-results">${this.t("noUsersFound","No users found")}</div>`:i.map(r=>this._renderUserItem(r,t.selectedValues.includes(r.uuid),()=>t.onToggle(r.uuid)))}
        </div>
      </div>
    `}_renderApproverSection(){return this._renderUserPickerSection({title:this.t("approver","Approver"),searchPlaceholder:this.t("searchApproverPlaceholder","Search approvers"),users:this.approverUsers,selectedValues:this.approverValues,operator:this._effectiveApproverOperator,filterKey:O.APPROVER,search:this._approverSearch,onClear:()=>this._clearApprover(),onOperatorChange:t=>this._handleApproverOperator(t),onSearchInput:t=>this._onApproverSearchInput(t),onSearchClear:()=>this._clearApproverSearch(),onToggle:t=>this._toggleApprover(t)})}_renderRequesterSection(){return this._renderUserPickerSection({title:this.t("requester","Requester"),searchPlaceholder:this.t("searchRequesterPlaceholder","Search requesters"),users:this.requesterUsers,selectedValues:this.requesterValues,operator:this._effectiveRequesterOperator,filterKey:O.REQUESTOR,search:this._requesterSearch,onClear:()=>this._clearRequester(),onOperatorChange:t=>this._handleRequesterOperator(t),onSearchInput:t=>this._onRequesterSearchInput(t),onSearchClear:()=>this._clearRequesterSearch(),onToggle:t=>this._toggleRequester(t)})}_renderDueDateSection(){const t=!!this.dueDatePreset||!!this.dueDateFrom||!!this.dueDateTo;return d`
      <div class="filter-section">
        <button class="clear-btn" ?disabled=${!t} @click=${this._clearDueDate}>
          ${this.t("clearAll","Clear all")}
        </button>

        <span class="section-label">${this.t("dueDate","Due date")}</span>

        <!-- Empty / Not empty radio buttons -->
        <sfx-radio-group
          clearable
          .options=${zi.map(e=>({...e,label:this.t(e.labelKey,e.label)}))}
          .value=${this.dueDatePreset===Re||this.dueDatePreset===ze?this.dueDatePreset:""}
          @sfx-change=${this._handleDueDatePreset}
        ></sfx-radio-group>

        <div class="separator"></div>

        <!-- Date range options -->
        <sfx-radio-group
          clearable
          columns="2"
          .options=${Ri.map(e=>({...e,label:this.t(e.labelKey,e.label)}))}
          .value=${this.dueDatePreset!==Re&&this.dueDatePreset!==ze?this.dueDatePreset:""}
          @sfx-change=${this._handleDueDatePreset}
        ></sfx-radio-group>

        <!-- Date inputs -->
        ${this._dueDateNeedsInputs?d`
              <div class="grid-2 mt-12">
                ${this.dueDatePreset!=="before"?d`
                      <div class="date-input-col">
                        <span class="input-label">${this.t("startDate","Start date")}</span>
                        <sfx-date-input
                          .locale=${it(this.locale)}
                          .value=${this.dueDateFrom}
                          @change=${this._handleDueDateFrom}
                        ></sfx-date-input>
                      </div>
                    `:m}
                ${this.dueDatePreset!=="after"&&this.dueDatePreset!=="specific"?d`
                      <div class="date-input-col">
                        <span class="input-label">${this.t("endDate","End date")}</span>
                        <sfx-date-input
                          .locale=${it(this.locale)}
                          .value=${this.dueDateTo}
                          @change=${this._handleDueDateTo}
                        ></sfx-date-input>
                      </div>
                    `:m}
              </div>
            `:m}
      </div>
    `}get _availableSubFilters(){return ft.filter(t=>this.forcedKeys.includes(t.key)?!1:t.key===O.APPROVER?this._hasApproverUsers:t.key===O.REQUESTOR?this._hasRequesterUsers:!0)}_emitSubFilterSelect(t){this.dispatchEvent(new CustomEvent("approval-filter-select",{detail:{key:t},bubbles:!0,composed:!0}))}_emitPin(t,e){this.dispatchEvent(new CustomEvent("filter-pin",{detail:{key:t,pinned:e},bubbles:!0,composed:!0}))}_renderSelector(){return d`
      <div class="selector-wrap">
        ${this._availableSubFilters.map(t=>{const e=this.appliedKeys.includes(t.key),s=this.pinnedKeys.includes(t.key);return d`
            <div
              class="sub-filter-item ${e?"has-filter":""}"
              @click=${()=>this._emitSubFilterSelect(t.key)}
            >
              <sfx-icon
                name=${t.icon}
                .size=${14}
                ${N({color:"var(--sfx-muted-foreground, oklch(0.685 0.033 249.82))"})}
              ></sfx-icon>
              <span class="sub-filter-label">${this.t(t.labelKey,t.label)}</span>
              <button
                class="sub-filter-pin ${s?"pinned":""}"
                title=${s?this.t("unpinFilter","Unpin filter"):this.t("pinFilter","Pin filter")}
                @click=${i=>{i.stopPropagation(),this._emitPin(t.key,!s)}}
              >
                <sfx-icon name="pin" .size=${12}></sfx-icon>
              </button>
              ${e?d`<sfx-icon name="check" .size=${14}></sfx-icon>`:m}
            </div>
          `})}
      </div>
    `}render(){if(this.mode==="selector")return this._renderSelector();switch(this.activeKey){case O.APPROVER:return d`<div class="filter-content">${this._renderApproverSection()}</div>`;case O.REQUESTOR:return d`<div class="filter-content">${this._renderRequesterSection()}</div>`;case O.DUE_DATE:return d`<div class="filter-content">${this._renderDueDateSection()}</div>`;default:return d`<div class="filter-content">${this._renderStatusSection()}</div>`}}};re.styles=[Ke,ct,E`
      .options-list.short {
        max-height: none;
      }
      .date-input-col {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .condition-label {
        font-weight: 500;
        margin-bottom: 8px;
      }
      .mt-12 {
        margin-top: 12px;
      }
      .status-icon-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .users-list {
        max-height: 220px;
        overflow-y: auto;
        overscroll-behavior: contain;
      }
      .user-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 8px;
        border-radius: var(--sfx-radius-sm, 6px);
        cursor: pointer;
        transition: background 150ms;
      }
      .user-item:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .user-avatar {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        flex-shrink: 0;
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        overflow: hidden;
        font-size: 0.75rem;
        font-weight: 500;
      }
      .user-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .user-text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        line-height: 1.2;
      }
      .user-name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .user-email {
        font-size: 0.75rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .user-chip-avatar {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        flex-shrink: 0;
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        overflow: hidden;
        font-size: 0.625rem;
        font-weight: 500;
      }
      .user-chip-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .selector-wrap {
        padding: 4px 0;
        min-width: 220px;
      }
      .sub-filter-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 16px;
        cursor: pointer;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        transition: background 100ms;
      }
      .sub-filter-item:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .sub-filter-label {
        flex: 1;
        white-space: nowrap;
      }
      .sub-filter-pin {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 2px;
        border: none;
        background: none;
        border-radius: var(--sfx-radius-sm, 6px);
        cursor: pointer;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        opacity: 0;
        transition:
          opacity 100ms,
          color 100ms;
      }
      .sub-filter-item:hover .sub-filter-pin,
      .sub-filter-pin.pinned {
        opacity: 1;
      }
      .sub-filter-pin.pinned {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .sub-filter-item.has-filter {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
    `];le([f({attribute:!1})],re.prototype,"t",2);le([f()],re.prototype,"locale",2);le([f()],re.prototype,"mode",2);le([f()],re.prototype,"activeKey",2);le([f({type:Array})],re.prototype,"appliedKeys",2);le([f({type:Array})],re.prototype,"pinnedKeys",2);le([f({type:Array})],re.prototype,"forcedKeys",2);le([f({type:Array})],re.prototype,"selectedStatus",2);le([f()],re.prototype,"statusOperator",2);le([f({type:Array})],re.prototype,"approverValues",2);le([f()],re.prototype,"approverOperator",2);le([f({type:Array})],re.prototype,"approverUsers",2);le([f({type:Array})],re.prototype,"requesterValues",2);le([f()],re.prototype,"requesterOperator",2);le([f({type:Array})],re.prototype,"requesterUsers",2);le([f()],re.prototype,"dueDateKind",2);le([f()],re.prototype,"dueDatePreset",2);le([f()],re.prototype,"dueDateFrom",2);le([f()],re.prototype,"dueDateTo",2);le([y()],re.prototype,"_approverSearch",2);le([y()],re.prototype,"_requesterSearch",2);le([y()],re.prototype,"_pendingOperators",2);re=le([P("ap-filter-approval")],re);var rf=Object.defineProperty,of=Object.getOwnPropertyDescriptor,tt=(t,e,s,i)=>{for(var r=i>1?void 0:i?of(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&rf(e,s,r),r};const af=300;function nf(t){return t.filter(e=>e.toLowerCase().includes("*")||!t.some(s=>s.toLowerCase().includes("*")&&e.toLowerCase().startsWith(s.slice(0,-1).toLowerCase())))}let Ve=class extends T{constructor(){super(...arguments),this.selected=[],this.t=(t,e)=>typeof e=="string"?e:t,this._search="",this._debouncedSearch="",this._products=[],this._isLoading=!1,this._showAddList=!1,this._addListText=""}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{var t;return(t=this._searchInput)==null?void 0:t.focus()})}disconnectedCallback(){super.disconnectedCallback(),this._debounceTimer&&clearTimeout(this._debounceTimer)}get _isSearching(){return this._debouncedSearch.length>0}_emit(t){const e=nf(t);this.dispatchEvent(new CustomEvent("filter-change",{detail:{key:w.PRODUCT_REF,values:e,operator:S.IS},bubbles:!0,composed:!0}))}_toggle(t){const s=this.selected.includes(t)?this.selected.filter(i=>i!==t):[...this.selected,t];this._emit(s)}_remove(t){this._emit(this.selected.filter(e=>e!==t))}_clearAll(){this._emit([]),this._search="",this._debouncedSearch="",this._products=[]}_onSearchInput(t){const e=t.target.value;this._search=e,this._debounceTimer&&clearTimeout(this._debounceTimer),this._debounceTimer=setTimeout(()=>{const s=e.trim().toLowerCase();this._debouncedSearch=s,s?this._fetchProducts(s):(this._products=[],this._isLoading=!1)},af)}_clearSearch(){this._search="",this._debouncedSearch="",this._products=[],this._isLoading=!1,this._debounceTimer&&clearTimeout(this._debounceTimer)}async _fetchProducts(t){if(this.apiClient){this._isLoading=!0;try{const e=await this.apiClient.get("/products",{q:`reference~^${t}`});this._debouncedSearch===t&&(this._products=e.products??[])}catch{this._debouncedSearch===t&&(this._products=[])}finally{this._debouncedSearch===t&&(this._isLoading=!1)}}}_openAddList(){this._showAddList=!0,this._addListText=""}_closeAddList(){this._showAddList=!1,this._addListText=""}_onAddListInput(t){this._addListText=t.target.value}_onAddListKeydown(t){t.key==="Enter"&&!t.shiftKey&&t.stopPropagation()}_submitAddList(){const t=this._addListText.split(`
`).map(e=>e.trim()).filter(e=>e!=="");if(t.length>0){const e=new Set(this.selected),s=[...this.selected,...t.filter(i=>!e.has(i))];this._emit(s)}this._closeAddList()}_renderProductItem(t){const e=this.selected.includes(t);return d`
      <div class="product-item" @click=${()=>this._toggle(t)}>
        <sfx-checkbox ?checked=${e}></sfx-checkbox>
        <span class="product-name">${t}</span>
      </div>
    `}render(){const t=this.selected.length===0;return d`
      <div class="filter-content">
        <div class="filter-header">
          <sfx-icon class="search-icon" name="search" .size=${14}></sfx-icon>
          <input
            class="product-search"
            type="text"
            .placeholder=${this.t("searchProductRefsPlaceholder","Search product references")}
            .value=${this._search}
            @input=${this._onSearchInput}
          />
          ${this._search?d`
                <button class="search-clear" @click=${this._clearSearch}>
                  <sfx-icon name="close" .size=${12}></sfx-icon>
                </button>
              `:m}
        </div>

        <!-- Clear all (when searching and has selection) -->
        ${this._isSearching&&!t?d`
              <div class="section-header">
                <span class="section-label"></span>
                <button class="clear-btn" @click=${this._clearAll}>
                  ${this.t("clearAll","Clear all")}
                </button>
              </div>
            `:m}

        <!-- Selected chips (when not searching) -->
        ${!this._isSearching&&this.selected.length>0?d`
              <div class="filter-section">
                <div class="section-header">
                  <span class="section-label">${this.t("selected","Selected")}</span>
                  <button class="clear-btn" @click=${this._clearAll}>
                    ${this.t("clearAll","Clear all")}
                  </button>
                </div>
                <div class="chips-wrap">
                  ${this.selected.map(e=>d`
                      <div class="chip">
                        <span class="chip-label">${e}</span>
                        <button class="chip-remove" @click=${()=>this._remove(e)}>
                          <sfx-icon name="close" .size=${10}></sfx-icon>
                        </button>
                      </div>
                    `)}
                </div>
              </div>
            `:m}

        <!-- Search results -->
        ${this._isSearching?d`
              <div class="filter-section">
                <span class="section-label"
                  >${this.t("productReferences","Product references")}</span
                >
                <div class="options-list">
                  <!-- Wildcard "Select all" option when multiple results -->
                  ${this._products.length>1?this._renderProductItem(`${this._search.trim()}*`):m}
                  ${this._products.map(({ref:e})=>this._renderProductItem(e))}
                </div>
              </div>
            `:m}

        <!-- Placeholder (when not searching) -->
        ${this._isSearching?m:d`
              <div class="placeholder">
                ${t?d`<sfx-icon
                      name="box"
                      .size=${40}
                      ${N({color:"var(--sfx-border, oklch(92.86% 0.009 247.92))","margin-bottom":"4px"})}
                    ></sfx-icon>`:m}
                <div class="placeholder-title">
                  ${this.t("findProductRef","Find product reference")}
                </div>
                <div class="placeholder-text">
                  ${this.t("productRefSearchHint","By using the search or pressing the button below to import the product references list.")}
                </div>
                <button class="add-list-btn" @click=${this._openAddList}>
                  <sfx-icon name="plus" .size=${14}></sfx-icon>
                  ${this.t("addList","Add list")}
                </button>
              </div>
            `}

        <!-- Loading skeleton -->
        ${this._isLoading?d`
              <div class="loading-skeleton">
                <div class="skeleton-item"></div>
                <div class="skeleton-item"></div>
                <div class="skeleton-item"></div>
              </div>
            `:m}

        <!-- No results -->
        ${this._isSearching&&!this._isLoading&&this._products.length===0?d`<div class="no-results">${this.t("noResultsFound","No results found")}</div>`:m}
      </div>

      <!-- Add List Dialog -->
      ${this._showAddList?d`
            <div
              class="dialog-overlay"
              @click=${e=>{e.target===e.currentTarget&&this._closeAddList()}}
            >
              <div class="dialog">
                <div class="dialog-header">
                  ${this.t("addProductRefsList","Add products references list")}
                </div>
                <div class="dialog-body">
                  <div class="info-alert" ${N({"margin-top":"0"})}>
                    <sfx-icon name="info" .size=${14}></sfx-icon>
                    <span
                      >${this.t("wildcardInfo",'Use "*" to select all references starting with your text.')}</span
                    >
                  </div>
                  <label
                    class="input-label"
                    ${N({"margin-bottom":"0","font-weight":"400",color:"var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89))"})}
                    >${this.t("productReferences","Product references")}</label
                  >
                  <textarea
                    class="dialog-textarea"
                    .placeholder=${this.t("productRefsTextareaPlaceholder","Enter product references separated by new lines")}
                    .value=${this._addListText}
                    @input=${this._onAddListInput}
                    @keydown=${this._onAddListKeydown}
                  ></textarea>
                </div>
                <div class="dialog-footer">
                  <button class="dialog-btn dialog-btn-cancel" @click=${this._closeAddList}>
                    ${this.t("cancel","Cancel")}
                  </button>
                  <button class="dialog-btn dialog-btn-primary" @click=${this._submitAddList}>
                    ${this.t("continue","Continue")}
                  </button>
                </div>
              </div>
            </div>
          `:m}
    `}};Ve.styles=[Ke,ct,E`
      .product-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 8px;
        border-radius: var(--sfx-radius-sm, 6px);
        cursor: pointer;
        transition: background 150ms;
      }

      .product-item:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }

      .product-name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* Sticky search within popover scroll */
      .filter-header {
        position: sticky;
        top: -10px;
        z-index: 2;
        background: var(--sfx-card, oklch(1 0 0));
        margin: -10px -8px 10px;
      }

      .filter-header .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        pointer-events: none;
      }

      .product-search {
        width: 100%;
        padding: 8px 32px 8px 32px;
        border: none;
        border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: transparent;
        outline: none;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
      }

      .product-search::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        font-weight: 400;
      }

      .search-clear {
        top: 50%;
        transform: translateY(-50%);
        right: 8px;
      }

      .options-list {
        max-height: none;
        overflow-y: visible;
      }

      .placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 16px 8px 20px;
        gap: 4px;
      }

      .placeholder-title {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }

      .placeholder-text {
        font-size: 0.8125rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }

      .add-list-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        padding: 6px 14px;
        border: none;
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: inherit;
        background: none;
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        cursor: pointer;
        transition: background 150ms;
      }

      .add-list-btn:hover {
        background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.08));
      }

      /* Add list dialog overlay */
      .dialog-overlay {
        position: fixed;
        inset: 0;
        z-index: 1360;
        background: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .dialog {
        background: var(--sfx-card, oklch(1 0 0));
        border-radius: var(--sfx-radius, 8px);
        box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.1);
        width: 420px;
        max-width: 90vw;
        padding: 0;
      }

      .dialog-header {
        padding: 16px 20px;
        font-size: 1rem;
        font-weight: 600;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        text-align: center;
      }

      .dialog-body {
        padding: 16px 20px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .dialog-body .info-alert {
        margin-bottom: 14px;
      }

      .dialog-textarea {
        width: 100%;
        min-height: 150px;
        max-height: 300px;
        padding: 8px 10px;
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: inherit;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-background, oklch(1 0 0));
        resize: vertical;
        outline: none;
      }

      .dialog-textarea:focus {
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }

      .dialog-textarea::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }

      .dialog-footer {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding: 12px 20px;
        border-top: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      }

      .dialog-btn {
        padding: 8px 16px;
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: inherit;
        cursor: pointer;
        transition: background 150ms;
      }

      .dialog-btn-cancel {
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        background: var(--sfx-background, oklch(1 0 0));
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }

      .dialog-btn-cancel:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }

      .dialog-btn-primary {
        border: none;
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: var(--sfx-primary-foreground, oklch(1 0 0));
      }

      .dialog-btn-primary:hover {
        opacity: 0.9;
      }

      .loading-skeleton {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 8px 0;
      }

      .skeleton-item {
        height: 32px;
        border-radius: var(--sfx-radius-sm, 6px);
        background: linear-gradient(
          90deg,
          var(--sfx-muted, oklch(0.974 0.006 239.819)) 25%,
          #e8e8ea 50%,
          var(--sfx-muted, oklch(0.974 0.006 239.819)) 75%
        );
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
      }

      @keyframes shimmer {
        0% {
          background-position: 200% 0;
        }
        100% {
          background-position: -200% 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .skeleton-item {
          animation: none;
        }
      }

      .wildcard-tooltip {
        font-size: 0.75rem;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        margin-left: 4px;
      }
    `];tt([f({type:Array})],Ve.prototype,"selected",2);tt([f({attribute:!1})],Ve.prototype,"apiClient",2);tt([f({attribute:!1})],Ve.prototype,"t",2);tt([et(".product-search")],Ve.prototype,"_searchInput",2);tt([y()],Ve.prototype,"_search",2);tt([y()],Ve.prototype,"_debouncedSearch",2);tt([y()],Ve.prototype,"_products",2);tt([y()],Ve.prototype,"_isLoading",2);tt([y()],Ve.prototype,"_showAddList",2);tt([y()],Ve.prototype,"_addListText",2);Ve=tt([P("ap-filter-product-ref")],Ve);var lf=Object.defineProperty,cf=Object.getOwnPropertyDescriptor,R=(t,e,s,i)=>{for(var r=i>1?void 0:i?cf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&lf(e,s,r),r};let I=class extends T{constructor(){super(...arguments),this.totalCount=0,this.totalIsLowerBound=!1,this.totalFolderCount=0,this.isLoading=!1,this.showUpload=!1,this.showCreateFolder=!1,this.showFilters=!0,this.countLabel="",this.sortBy="created_at",this.sortDirection="desc",this.sortOptions=so,this.showVariants=!1,this.variantOptions=[],this.defaultVariantName="original",this.filters={metadata:{pinned:[],visible:[],applied:{}},pinned:[],applied:{}},this.labels=[],this.tags=[],this.fileTypes=[],this.metadataFields=[],this.pinnedFilters=[],this.forcedFilterKeys=[],this.enabledFilterKeys=null,this.enabledMetadataFields=null,this.metadataCategoryEnabled=!0,this.approverUsers=[],this.requesterUsers=[],this.rootFolderPath="/",this.folderFilterOptions=null,this.missingFolders=[],this.activeTab="assets",this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this._showDropdown=!1,this._showMetadataSelector=!1,this._showApprovalSelector=!1,this._openFilter=null,this._openMetadataField=null,this._externalTrigger=!1,this._externalLeft=null,this._externalTop=null,this._outsideClickHandler=t=>{const e=t.composedPath();if(this._externalTrigger&&e.some(o=>{var a;return o instanceof HTMLElement&&o.classList.contains("chip")&&((a=o.closest)==null?void 0:a.call(o,"ap-filters-bar"))}))return;const s=this._openFilter&&e.some(r=>r instanceof HTMLElement?r.classList.contains("popover-anchor")||r.classList.contains("popover-panel"):!1),i=(this._showDropdown||this._showMetadataSelector||this._showApprovalSelector)&&e.some(r=>r instanceof HTMLElement&&(r.classList.contains("dropdown-menu")||r.classList.contains("filter-dropdown")||r.classList.contains("submenu-overlay")));s||i||(this._openFilter&&(this._openFilter=null,this._openMetadataField=null,this._externalTrigger=!1,this._externalLeft=null,this._externalTop=null),(this._showDropdown||this._showMetadataSelector||this._showApprovalSelector)&&(this._showDropdown=!1,this._showMetadataSelector=!1,this._showApprovalSelector=!1))}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this._outsideClickHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this._outsideClickHandler)}updated(t){(t.has("_openFilter")||t.has("_externalTrigger")||t.has("_openMetadataField"))&&this.dispatchEvent(new CustomEvent("filter-panel-change",{detail:{key:this._externalTrigger?this._openFilter:null,metadataFieldKey:this._externalTrigger?this._openMetadataField:null},bubbles:!0,composed:!0})),this._clampExternalPanel()}_clampExternalPanel(){if(!this._externalTrigger||this._externalLeft==null)return;const t=this.renderRoot.querySelector(".popover-panel");if(!t)return;const e=t.closest(".popover-anchor"),s=e?e.offsetWidth:this.offsetWidth,i=t.offsetWidth,r=this._externalLeft+i;t.style.left=r>s-8?`${Math.max(8,s-i-8)}px`:`${this._externalLeft}px`}repositionExternalPanel(t,e){!this._externalTrigger||!this._openFilter||(this._externalLeft=t,this._externalTop=e,this._clampExternalPanel())}_closeAllDropdowns(){var t;this._showDropdown=!1,this._showMetadataSelector=!1,this._showApprovalSelector=!1,this._openFilter=null,this._openMetadataField=null,this._externalTrigger=!1,this._externalLeft=null,this._externalTop=null,(t=this._sortDropdown)==null||t.close()}_handleUploadClick(){this.dispatchEvent(new CustomEvent("upload-click",{bubbles:!0,composed:!0}))}_handleCreateFolderClick(){this.dispatchEvent(new CustomEvent("create-folder-click",{bubbles:!0,composed:!0}))}_toggleDropdown(){const t=this._showDropdown;this._closeAllDropdowns(),this._showDropdown=!t}_toggleMetadataSelector(){this._showApprovalSelector=!1,this._showMetadataSelector=!this._showMetadataSelector}_toggleApprovalSelector(){this._showMetadataSelector=!1,this._showApprovalSelector=!this._showApprovalSelector}_handleApprovalFilterSelect(t){t.stopPropagation();const e=t.detail.key;if(this._showApprovalSelector=!1,this._showDropdown=!1,!(e in this.filters.applied)){this.dispatchEvent(new CustomEvent("filter-pending",{detail:{key:e},bubbles:!0,composed:!0}));return}this._openFilter=e,this._openMetadataField=null,this._clearExternalAnchor()}_clearExternalAnchor(){this._externalTrigger=!1,this._externalLeft=null,this._externalTop=null}closeFilterPanel(){this._openFilter=null,this._openMetadataField=null,this._externalTrigger=!1,this._externalLeft=null,this._externalTop=null}openFilterPanel(t,e=!1,s,i){if(e&&this._externalTrigger&&this._openFilter===t&&!this._openMetadataField){this.closeFilterPanel();return}const r=t==="approval"&&this._isApprovalActive();if(!e&&!r&&(!this._isFilterActive(t)||!this._isApprovalSubKey(t))){this._showDropdown=!1,this._showMetadataSelector=!1,this.dispatchEvent(new CustomEvent("filter-pending",{detail:{key:t},bubbles:!0,composed:!0}));return}this._showDropdown=!1,this._showMetadataSelector=!1,this._openFilter=t,this._openMetadataField=null,this._externalTrigger=e,this._externalLeft=s??null,this._externalTop=i??null}_handleSortOpen(){this._showDropdown=!1,this._showMetadataSelector=!1,this._showApprovalSelector=!1,this._openFilter=null,this._openMetadataField=null,this._externalTrigger=!1,this._externalLeft=null,this._externalTop=null}_handleSort(t){this.dispatchEvent(new CustomEvent("sort-change",{detail:t.detail,bubbles:!0,composed:!0}))}_handleVariantDefaultChange(t){this.dispatchEvent(new CustomEvent("variant-default-change",{detail:{name:t.detail.value},bubbles:!0,composed:!0}))}_toggleSortDirection(){const t=this.sortDirection==="asc"?"desc":"asc";this.dispatchEvent(new CustomEvent("sort-direction-change",{detail:{value:t},bubbles:!0,composed:!0}))}_isFilterActive(t){return t in this.filters.applied&&this.filters.applied[t]!==void 0}_isApprovalSubKey(t){return!!t&&ft.some(e=>e.key===t)}_isApprovalActive(){const t=this.filters.applied;return O.STATUS in t||O.APPROVER in t||O.REQUESTOR in t||O.DUE_DATE in t}_handleFilterChange(t){t.stopPropagation();const{key:e,values:s,operator:i,folderUuids:r}=t.detail;this.dispatchEvent(new CustomEvent("filter-update",{detail:{key:e,values:s,operator:i,folderUuids:r},bubbles:!0,composed:!0}))}_handleMetadataFilterChange(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("metadata-filter-change",{detail:t.detail,bubbles:!0,composed:!0}))}_handleMetadataFieldToggle(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("metadata-field-toggle",{detail:t.detail,bubbles:!0,composed:!0}))}_handleMetadataFieldSelect(t){t.stopPropagation(),this._openMetadataField=t.detail.fieldKey}_handleMetadataSelectorFieldSelect(t){var s;t.stopPropagation();const e=t.detail.fieldKey;if(this._showMetadataSelector=!1,this._showDropdown=!1,!(e in(((s=this.filters.metadata)==null?void 0:s.applied)||{}))){this.dispatchEvent(new CustomEvent("filter-pending",{detail:{metadataFieldKey:e},bubbles:!0,composed:!0}));return}this._openFilter="metadata",this._openMetadataField=e,this._clearExternalAnchor()}_handleMetadataPin(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("metadata-pin",{detail:t.detail,bubbles:!0,composed:!0}))}openMetadataFieldPanel(t,e=!1,s,i){if(e&&this._externalTrigger&&this._openMetadataField===t){this.closeFilterPanel();return}this._showDropdown=!1,this._showMetadataSelector=!1,this._openFilter="metadata",this._openMetadataField=t,this._externalTrigger=e,this._externalLeft=s??null,this._externalTop=i??null}_getMetadataFieldLabel(t){for(const e of this.metadataFields)if(`${Gi[e.type]||""}${e.key}`===t)return e.label;return t}get _visibleAppliedMetadataCount(){if(!this.metadataCategoryEnabled)return 0;const t=this.enabledMetadataFields;return t?Object.keys(this.filters.metadata.applied).filter(e=>t.includes(ps(e))).length:Object.keys(this.filters.metadata.applied).length}_togglePin(t,e){e.stopPropagation();const s=this.pinnedFilters.includes(t);this.dispatchEvent(new CustomEvent("filter-pin",{detail:{key:t,pinned:!s},bubbles:!0,composed:!0}))}_getFilterIcon(t){const e=js.find(s=>s.key===t)??ft.find(s=>s.key===t);return(e==null?void 0:e.icon)||"filter"}_renderFilterContent(t){var i;const{t:e}=this,s=this.filters.applied;switch(t){case"type":{const r=s.type;return d`<ap-filter-type
          .selected=${(r==null?void 0:r.values)||[]}
          .fileTypes=${this.fileTypes}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-type>`}case"tags":{const r=s.tags;return d`<ap-filter-tags
          .tags=${this.tags}
          .selected=${(r==null?void 0:r.values)||[]}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-tags>`}case"labels":{const r=s.labels;return d`<ap-filter-labels
          .labels=${this.labels}
          .selected=${(r==null?void 0:r.values)||[]}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-labels>`}case"folders":{const r=s.folders;return d`<ap-filter-folders
          .apiClient=${this.apiClient}
          .rootPath=${this.rootFolderPath}
          .options=${this.folderFilterOptions}
          .missing=${this.missingFolders}
          .selected=${(r==null?void 0:r.values)||[]}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-folders>`}case"color":{const r=s.color;return d`<ap-filter-color
          .values=${(r==null?void 0:r.values)||[]}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-color>`}case"date":{const r=s.date;return d`<ap-filter-date
          .filterKey=${"date"}
          .field=${(r==null?void 0:r.field)||"created"}
          .kind=${(r==null?void 0:r.kind)||null}
          .from=${(r==null?void 0:r.from)||""}
          .to=${(r==null?void 0:r.to)||""}
          .preset=${(r==null?void 0:r.preset)||""}
          .locale=${this.locale}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-date>`}case"asset_expiration":{const r=s.asset_expiration;return d`<ap-filter-date
          .filterKey=${"asset_expiration"}
          .field=${"asset_expiration"}
          .kind=${(r==null?void 0:r.kind)||null}
          .from=${(r==null?void 0:r.from)||""}
          .to=${(r==null?void 0:r.to)||""}
          .preset=${(r==null?void 0:r.preset)||""}
          .locale=${this.locale}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-date>`}case"size":{const r=s.size,o=((i=r==null?void 0:r.values)==null?void 0:i[0])||"",[a,n]=o.split(".."),l=a?parseFloat(a)/1e6:0,c=n?parseFloat(n)/1e6:0;return d`<ap-filter-size
          .min=${l}
          .max=${c}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-size>`}case"image":{const r=s.image,o=r&&"resolution"in r?r:null;return d`<ap-filter-image
          .selectedResolution=${(o==null?void 0:o.resolution)||[]}
          .selectedOrientation=${(o==null?void 0:o.orientation)||[]}
          .selectedFaces=${(o==null?void 0:o.faces)||[]}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-image>`}case w.APPROVAL:return this._renderApprovalSelector();case O.STATUS:case O.APPROVER:case O.REQUESTOR:case O.DUE_DATE:{const r=s[O.STATUS],o=s[O.APPROVER],a=s[O.REQUESTOR],n=s[O.DUE_DATE];return d`<ap-filter-approval
          mode="field"
          .activeKey=${t}
          .selectedStatus=${(r==null?void 0:r.values)||[]}
          .statusOperator=${(r==null?void 0:r.operator)||ds}
          .approverValues=${(o==null?void 0:o.values)||[]}
          .approverOperator=${(o==null?void 0:o.operator)||ds}
          .approverUsers=${this.approverUsers}
          .requesterValues=${(a==null?void 0:a.values)||[]}
          .requesterOperator=${(a==null?void 0:a.operator)||ds}
          .requesterUsers=${this.requesterUsers}
          .dueDateKind=${(n==null?void 0:n.kind)??null}
          .dueDatePreset=${(n==null?void 0:n.preset)||""}
          .dueDateFrom=${(n==null?void 0:n.from)||""}
          .dueDateTo=${(n==null?void 0:n.to)||""}
          .locale=${this.locale}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-approval>`}case"metadata":return this._openMetadataField?d`<ap-filter-metadata
            mode="field"
            .activeFieldKey=${this._openMetadataField}
            .fields=${this.metadataFields}
            .appliedMetadata=${this.filters.metadata.applied}
            .visibleFields=${this.filters.metadata.visible}
            .pinnedFields=${this.filters.metadata.pinned}
            .apiClient=${this.apiClient}
            .locale=${this.locale}
            .t=${e}
            @metadata-filter-change=${this._handleMetadataFilterChange}
            @metadata-field-toggle=${this._handleMetadataFieldToggle}
          ></ap-filter-metadata>`:d`<ap-filter-metadata
          mode="selector"
          .fields=${this.metadataFields}
          .appliedMetadata=${this.filters.metadata.applied}
          .visibleFields=${this.filters.metadata.visible}
          .pinnedFields=${this.filters.metadata.pinned}
          .apiClient=${this.apiClient}
          .locale=${this.locale}
          .t=${e}
          @metadata-filter-change=${this._handleMetadataFilterChange}
          @metadata-field-toggle=${this._handleMetadataFieldToggle}
          @metadata-field-select=${this._handleMetadataFieldSelect}
          @metadata-pin=${this._handleMetadataPin}
        ></ap-filter-metadata>`;case"product_ref":{const r=s.product_ref;return d`<ap-filter-product-ref
          .selected=${(r==null?void 0:r.values)||[]}
          .apiClient=${this.apiClient}
          .t=${e}
          @filter-change=${this._handleFilterChange}
        ></ap-filter-product-ref>`}default:return m}}_renderFilterButton(t){const{t:e}=this,s=t.key==="metadata",i=t.key==="approval",r=s?this._visibleAppliedMetadataCount>0:i?this._isApprovalActive():this._isFilterActive(t.key),o=this.pinnedFilters.includes(t.key),a=s||i,n=d`
      <button
        class="filter-btn ${r?"active":""} ${o?"pinned":""}"
        @click=${()=>{s?this._toggleMetadataSelector():i?this._toggleApprovalSelector():this.openFilterPanel(t.key)}}
      >
        <span class="filter-btn-icon">
          <sfx-icon name=${t.icon} .size=${18}></sfx-icon>
        </span>
        <span class="filter-btn-label"> ${e(t.labelKey,t.label)} </span>
        ${a?d`<span class="submenu-chevron"
              ><sfx-icon name="chevron-right" .size=${14}></sfx-icon
            ></span>`:d`
              <span
                class="pin-btn ${o?"pinned":""}"
                title=${o?e("unpinFilter","Unpin filter"):e("pinFilter","Pin filter")}
                @click=${l=>this._togglePin(t.key,l)}
              >
                <sfx-icon name="pin" .size=${14}></sfx-icon>
              </span>
            `}
      </button>
    `;return a?d`
      <div class="filter-btn-wrapper">
        ${n}
        ${s&&this._showMetadataSelector?d`
              <div class="submenu-overlay">
                <ap-filter-metadata
                  mode="selector"
                  .fields=${this.metadataFields}
                  .appliedMetadata=${this.filters.metadata.applied}
                  .visibleFields=${this.filters.metadata.visible}
                  .pinnedFields=${this.filters.metadata.pinned}
                  .t=${this.t}
                  @metadata-field-select=${this._handleMetadataSelectorFieldSelect}
                  @metadata-field-toggle=${this._handleMetadataFieldToggle}
                  @metadata-pin=${this._handleMetadataPin}
                ></ap-filter-metadata>
              </div>
            `:m}
        ${i&&this._showApprovalSelector?d` <div class="submenu-overlay">${this._renderApprovalSelector()}</div> `:m}
      </div>
    `:n}_renderApprovalSelector(){return d`<ap-filter-approval
      mode="selector"
      .forcedKeys=${ft.map(t=>t.key).filter(t=>this.forcedFilterKeys.includes(t))}
      .appliedKeys=${ft.map(t=>t.key).filter(t=>t in this.filters.applied)}
      .pinnedKeys=${this.pinnedFilters.filter(t=>ft.some(e=>e.key===t))}
      .approverUsers=${this.approverUsers}
      .requesterUsers=${this.requesterUsers}
      .t=${this.t}
      @approval-filter-select=${this._handleApprovalFilterSelect}
    ></ap-filter-approval>`}render(){const{t}=this,e=Object.keys(this.filters.applied).filter(i=>Ii(i,this.activeTab,!!this.folderFilterOptions)).length+this._visibleAppliedMetadataCount,s=js.filter(i=>!this.forcedFilterKeys.includes(i.key)&&Ii(i.key,this.activeTab,!!this.folderFilterOptions)&&(!this.enabledFilterKeys||this.enabledFilterKeys.includes(i.key)));return d`
      <div class="toolbar-row">
        ${this.isLoading?d`<span class="count-skeleton"></span>`:d`<span class="count"
              >${this.countLabel||[this.totalFolderCount>0?t("folderCount",{count:this.totalFolderCount,defaultValue_one:"{{count}} folder",defaultValue_other:"{{count}} folders"}):"",this.totalCount>0||this.totalFolderCount===0?this.totalIsLowerBound?t("assetCountAtLeast",{count:this.totalCount,defaultValue_one:"{{count}}+ asset",defaultValue_other:"{{count}}+ assets"}):t("assetCount",{count:this.totalCount,defaultValue_one:"{{count}} asset",defaultValue_other:"{{count}} assets"}):""].filter(Boolean).join(", ")}</span
            >`}
        <span class="spacer"></span>
        <div class="controls">
          ${this.showFilters&&s.length>0?d`
                <div class="filter-dropdown">
                  <button
                    class="add-btn ${this._showDropdown?"open":""}"
                    @click=${this._toggleDropdown}
                  >
                    <sfx-icon name="filter" .size=${16}></sfx-icon>
                    ${t("filters","Filters")}
                    ${e>0?d`<span class="filter-count">${e}</span>`:d`<sfx-icon name="chevron-down" .size=${16}></sfx-icon>`}
                  </button>
                  ${this._showDropdown?d`
                        <div class="dropdown-menu">
                          ${s.map(i=>this._renderFilterButton(i))}
                        </div>
                      `:m}
                </div>
              `:m}
          <sfx-dropdown
            variant="borderless"
            .label=${t("sort","Sort")}
            .value=${this.sortBy}
            .options=${this.sortOptions.map(i=>({...i,label:t(i.labelKey,i.label)}))}
            @sfx-change=${this._handleSort}
            @dropdown-open=${this._handleSortOpen}
          ></sfx-dropdown>
          ${this.showVariants?d`
                <sfx-dropdown
                  variant="borderless"
                  .label=${t("insertAs","Insert as")}
                  .value=${this.defaultVariantName}
                  .options=${this.variantOptions}
                  @sfx-change=${this._handleVariantDefaultChange}
                  @dropdown-open=${this._handleSortOpen}
                ></sfx-dropdown>
              `:m}
          <button
            class="icon-btn"
            @click=${this._toggleSortDirection}
            aria-label=${this.sortDirection==="asc"?t("sortAscending","Sort ascending"):t("sortDescending","Sort descending")}
            title=${this.sortDirection==="asc"?t("ascending","Ascending"):t("descending","Descending")}
          >
            <sfx-icon
              name=${this.sortDirection==="asc"?"sort-asc":"sort-desc"}
              .size=${18}
            ></sfx-icon>
          </button>
          ${this.showCreateFolder?d`
                <button class="new-folder-btn" @click=${this._handleCreateFolderClick}>
                  <sfx-icon name="folder-plus" .size=${16}></sfx-icon>
                  New folder
                </button>
              `:m}
          ${this.showUpload?d`
                <button class="upload-btn" @click=${this._handleUploadClick}>
                  <sfx-icon name="upload" .size=${16}></sfx-icon>
                  ${t("upload","Upload")}
                </button>
              `:m}
        </div>
      </div>
      ${this._openFilter?d`
            <div
              class="popover-anchor ${this._externalTrigger?"external":""}"
              ${N(this._externalTrigger&&this._externalTop!=null?{top:`${this._externalTop+4}px`}:null)}
            >
              ${this._externalTrigger?m:d`
                    <div class="anchor-tab">
                      ${this._openFilter==="metadata"&&this._openMetadataField?d`
                            <button
                              class="anchor-back"
                              @click=${i=>{i.stopPropagation(),this._openMetadataField=null}}
                              title=${t("backToFields","Back to fields")}
                            >
                              <sfx-icon name="chevron-left" .size=${14}></sfx-icon>
                            </button>
                            ${this._getMetadataFieldLabel(this._openMetadataField)}
                          `:this._isApprovalSubKey(this._openFilter)?d`
                              <button
                                class="anchor-back"
                                @click=${i=>{i.stopPropagation(),this._openFilter=w.APPROVAL}}
                                title=${t("backToApproval","Back to approval filters")}
                              >
                                <sfx-icon name="chevron-left" .size=${14}></sfx-icon>
                              </button>
                              <sfx-icon
                                name=${this._getFilterIcon(this._openFilter)}
                                .size=${16}
                              ></sfx-icon>
                              ${t(cs[this._openFilter]??this._openFilter,Vt[this._openFilter]||this._openFilter)}
                            `:d`
                              <sfx-icon
                                name=${this._getFilterIcon(this._openFilter)}
                                .size=${16}
                              ></sfx-icon>
                              ${t(cs[this._openFilter]??this._openFilter,Vt[this._openFilter]||this._openFilter)}
                            `}
                      <button
                        class="anchor-close"
                        @click=${()=>{this._openFilter=null,this._openMetadataField=null,this._externalTrigger=!1,this._externalLeft=null,this._externalTop=null}}
                        title="Close"
                      >
                        <sfx-icon name="close" .size=${14}></sfx-icon>
                      </button>
                    </div>
                  `}
              <div
                class="popover-panel"
                ${N(this._externalTrigger&&this._externalLeft!=null?{left:`${this._externalLeft}px`}:null)}
              >
                ${this._renderFilterContent(this._openFilter)}
              </div>
            </div>
          `:m}
    `}};I.styles=E`
    :host {
      display: block;
      padding: 8px 20px 6px;
    }
    .toolbar-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .count {
      font-size: 0.8125rem;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      white-space: nowrap;
    }
    .count-skeleton {
      display: inline-block;
      width: 80px;
      height: 14px;
      border-radius: 4px;
      background: linear-gradient(
        90deg,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 25%,
        #e8e8ea 50%,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 75%
      );
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    @keyframes shimmer {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .count-skeleton {
        animation: none;
      }
    }
    .spacer {
      flex: 1;
    }
    .controls {
      display: flex;
      align-items: center;
      gap: 0;
      min-width: 0;
    }

    /* Filter dropdown trigger */
    .filter-dropdown {
      position: relative;
      display: inline-block;
    }
    .add-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 36px;
      padding: 0 14px;
      border: none;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 500;
      background: none;
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      cursor: pointer;
      white-space: nowrap;
      transition: background 150ms;
    }
    .add-btn:hover {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.08));
    }
    .add-btn sfx-icon {
      transition: transform 200ms;
    }
    .add-btn.open sfx-icon:last-child {
      transform: rotate(180deg);
    }
    .add-btn .filter-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      border-radius: 9px;
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      color: var(--sfx-primary-foreground, oklch(1 0 0));
      font-size: 0.6875rem;
      font-weight: 600;
      line-height: 1;
    }
    .dropdown-menu {
      position: absolute;
      top: calc(100% + 4px);
      right: 0;
      z-index: 50;
      min-width: 480px;
      background: var(--sfx-card, oklch(1 0 0));
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius, 8px);
      box-shadow:
        0 10px 25px -5px rgb(0 0 0 / 0.1),
        0 4px 6px -4px rgb(0 0 0 / 0.1);
      padding: 16px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      overscroll-behavior: contain;
    }
    .filter-btn-wrapper {
      position: relative;
      display: flex;
    }
    .filter-btn-wrapper .filter-btn {
      flex: 1;
    }
    .submenu-overlay {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      z-index: 60;
      width: 280px;
      max-height: 400px;
      overflow-y: auto;
      background: var(--sfx-card, oklch(1 0 0));
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius, 8px);
      box-shadow:
        0 10px 25px -5px rgb(0 0 0 / 0.1),
        0 4px 6px -4px rgb(0 0 0 / 0.1);
    }

    /* Filter button in dropdown */
    .filter-btn {
      display: flex;
      align-items: center;
      text-align: left;
      gap: 8px;
      padding: 8px 12px;
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius, 8px);
      background: var(--sfx-background, oklch(1 0 0));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      font-size: 0.9375rem;
      cursor: pointer;
      transition: all 150ms;
      min-height: 40px;
      box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
    }
    .filter-btn:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .filter-btn.active {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.08));
      border-color: var(--sfx-primary-20, oklch(0.578 0.198 268.129 / 0.2));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .filter-btn.active:hover {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.12));
    }
    .filter-btn.pinned {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.08));
      border-color: var(--sfx-primary-20, oklch(0.578 0.198 268.129 / 0.2));
    }
    .filter-btn.pinned:hover {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.12));
    }
    .filter-btn-icon {
      display: flex;
      align-items: center;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      flex-shrink: 0;
    }
    .filter-btn.active .filter-btn-icon,
    .filter-btn.pinned .filter-btn-icon {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .filter-btn-label {
      display: flex;
      align-items: center;
      gap: 4px;
      flex: 1;
      min-width: 0;
    }
    .filter-btn-label sfx-icon {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .pin-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border: none;
      background: none;
      cursor: pointer;
      padding: 0;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      border-radius: 4px;
      flex-shrink: 0;
      margin-left: auto;
      transition: all 150ms;
      opacity: 0;
    }
    .filter-btn:hover .pin-btn,
    .pin-btn.pinned {
      opacity: 1;
    }
    .pin-btn:hover {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.08));
    }
    .pin-btn.pinned {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .submenu-chevron {
      display: flex;
      align-items: center;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      margin-left: auto;
    }

    .divider {
      width: 1px;
      height: 24px;
      background: var(--sfx-border, oklch(92.86% 0.009 247.92));
    }
    .icon-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: 1px solid transparent;
      border-radius: var(--sfx-radius-sm, 6px);
      background: none;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      cursor: pointer;
    }
    .icon-btn:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .icon-btn:focus-visible {
      outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
      outline-offset: -2px;
    }
    .upload-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-left: 4px;
      padding: 6px 14px;
      border: none;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 500;
      background: var(--sfx-primary, oklch(0.65 0.19 258));
      color: var(--sfx-primary-foreground, #fff);
      cursor: pointer;
      white-space: nowrap;
      transition: opacity 150ms;
    }
    .upload-btn:hover {
      opacity: 0.9;
    }
    .upload-btn:focus-visible {
      outline: 2px solid var(--sfx-ring, oklch(0.65 0.19 258));
      outline-offset: 2px;
    }

    .new-folder-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-left: 4px;
      padding: 6px 14px;
      border: 1px solid var(--sfx-primary, oklch(0.578 0.198 268.129));
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 500;
      background: var(--sfx-background, oklch(1 0 0));
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      cursor: pointer;
      white-space: nowrap;
      transition: background 150ms;
    }
    .new-folder-btn:hover {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.08));
    }
    .new-folder-btn:focus-visible {
      outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
      outline-offset: 2px;
    }

    /* Popover anchor row */
    .popover-anchor {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      display: flex;
      align-items: flex-start;
      padding: 0 20px;
      z-index: 50;
    }
    .anchor-tab {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-bottom: 1px solid var(--sfx-card, oklch(1 0 0));
      border-radius: 8px 8px 0 0;
      background: var(--sfx-card, oklch(1 0 0));
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      position: relative;
      z-index: 51;
      margin-bottom: -1px;
    }
    .anchor-close {
      display: flex;
      align-items: center;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      transition: color 150ms;
    }
    .anchor-close:hover {
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .anchor-back {
      display: flex;
      align-items: center;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      transition: color 150ms;
    }
    .anchor-back:hover {
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .popover-panel {
      position: absolute;
      top: 100%;
      left: 20px;
      z-index: 50;
      width: 360px;
      max-height: 400px;
      overflow-x: hidden;
      overflow-y: auto;
      overscroll-behavior: contain;
      background: var(--sfx-card, oklch(1 0 0));
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: 0 8px 8px 8px;
      box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.1);
      padding: 12px;
    }
    .popover-anchor.external {
      padding: 0;
      top: 0;
    }
    .popover-anchor.external .popover-panel {
      border-radius: 8px;
      top: 0;
    }
  `;R([f({type:Number})],I.prototype,"totalCount",2);R([f({type:Boolean})],I.prototype,"totalIsLowerBound",2);R([f({type:Number})],I.prototype,"totalFolderCount",2);R([f({type:Boolean})],I.prototype,"isLoading",2);R([f({type:Boolean})],I.prototype,"showUpload",2);R([f({type:Boolean})],I.prototype,"showCreateFolder",2);R([f({type:Boolean})],I.prototype,"showFilters",2);R([f()],I.prototype,"countLabel",2);R([f()],I.prototype,"sortBy",2);R([f()],I.prototype,"sortDirection",2);R([f({type:Array})],I.prototype,"sortOptions",2);R([f({type:Boolean})],I.prototype,"showVariants",2);R([f({type:Array})],I.prototype,"variantOptions",2);R([f()],I.prototype,"defaultVariantName",2);R([f({type:Object})],I.prototype,"filters",2);R([f({type:Array})],I.prototype,"labels",2);R([f({type:Array})],I.prototype,"tags",2);R([f({type:Array})],I.prototype,"fileTypes",2);R([f({type:Array})],I.prototype,"metadataFields",2);R([f({type:Array})],I.prototype,"pinnedFilters",2);R([f({type:Array})],I.prototype,"forcedFilterKeys",2);R([f({type:Array})],I.prototype,"enabledFilterKeys",2);R([f({type:Array})],I.prototype,"enabledMetadataFields",2);R([f({type:Boolean})],I.prototype,"metadataCategoryEnabled",2);R([f({type:Array})],I.prototype,"approverUsers",2);R([f({type:Array})],I.prototype,"requesterUsers",2);R([f({attribute:!1})],I.prototype,"apiClient",2);R([f()],I.prototype,"rootFolderPath",2);R([f({type:Array})],I.prototype,"folderFilterOptions",2);R([f({type:Array})],I.prototype,"missingFolders",2);R([f()],I.prototype,"activeTab",2);R([f({attribute:!1})],I.prototype,"t",2);R([f()],I.prototype,"locale",2);R([et("sfx-dropdown")],I.prototype,"_sortDropdown",2);R([y()],I.prototype,"_showDropdown",2);R([y()],I.prototype,"_showMetadataSelector",2);R([y()],I.prototype,"_showApprovalSelector",2);R([y()],I.prototype,"_openFilter",2);R([y()],I.prototype,"_openMetadataField",2);R([y()],I.prototype,"_externalTrigger",2);R([y()],I.prototype,"_externalLeft",2);R([y()],I.prototype,"_externalTop",2);I=R([P("ap-content-toolbar")],I);var df=Object.defineProperty,hf=Object.getOwnPropertyDescriptor,me=(t,e,s,i)=>{for(var r=i>1?void 0:i?hf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&df(e,s,r),r};let ne=class extends T{constructor(){super(...arguments),this.appliedFilters={},this.appliedMetadata={},this.forcedFilters={},this.enabledFilters=null,this.enabledMetadataFields=null,this.metadataFields=[],this.pinnedFilters=[],this.pinnedMetadataFields=[],this.tags=[],this.labels=[],this.approverUsers=[],this.requesterUsers=[],this.activeTab="assets",this.folderOptions=!1,this.activeFilter=null,this.activeMetadataField=null,this.pendingFilter=null,this.pendingMetadataField=null,this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en"}_formatDate(t){return Zn(t,this.locale)}_mapTypeLabel(t){var i;const e=(i=Di.find(r=>r.value===t))==null?void 0:i.label;if(e)return e;const s=t.indexOf("_");return s!==-1?t.slice(s+1).toUpperCase():t}_parseFiniteNumber(t){if(!t||!t.trim())return null;const e=Number(t);return Number.isFinite(e)?e:null}_getSizeSummary(t){if(t.values.length===0)return"";const e=t.values[0],[s,i]=e.split(".."),r=this._parseFiniteNumber(s),o=this._parseFiniteNumber(i),a=n=>n>=1e3?`${(n/1e3).toFixed(n%1e3===0?0:1)} GB`:`${n} MB`;return r!==null&&o!==null?`${a(r)} – ${a(o)}`:r!==null?`> ${a(r)}`:o!==null?`< ${a(o)}`:e}_isNumericSizeSummary(t){if(t.values.length===0)return!1;const[e,s]=t.values[0].split("..");return this._parseFiniteNumber(e)!==null||this._parseFiniteNumber(s)!==null}_getFilterSummary(t,e){if(t.type==="string"){const s=t;if(s.values.length===0)return"";if(e===w.SIZE)return this._getSizeSummary(s);if(e===w.COLOR){const o=s.values.map(a=>a.split(" ")[0]).filter(Boolean);return o.length===0?"":o.length===1?o[0]:`${o[0]} +${o.length-1}`}const i=o=>o===Re?this.t("empty","Empty"):o===ze?this.t("notEmpty","Not empty"):null;if(s.metadataType===C.DATE){const o=i(s.values[0]);if(o)return o;if(s.metaDatePreset){const a=Ri.find(n=>n.value===s.metaDatePreset);if(a)return this.t(a.labelKey,a.label)}if(s.values.length===2){const[a,n]=s.values;return`${this._formatDate(a)} – ${this._formatDate(n)}`}return s.values.length===1?s.operator===S.LESS_THAN?`< ${this._formatDate(s.values[0])}`:s.operator===S.GREATER_THAN?`> ${this._formatDate(s.values[0])}`:this._formatDate(s.values[0]):s.values.map(a=>this._formatDate(a)).join(", ")}if(s.metadataType===C.NUMERIC||s.metadataType===C.DECIMAL2){const o=i(s.values[0]);if(o)return o;const[a,n]=s.values;if(s.operator===S.RANGE)return a&&n?`${a} – ${n}`:"";if(s.operator===S.GREATER_THAN_OR_EQUAL)return a?`≥ ${a}`:"";if(s.operator===S.LESS_THAN_OR_EQUAL){const l=n??a;return l?`≤ ${l}`:""}return a||""}if(s.metadataType===C.ULTRATAGS){const o=a=>i(a)??dl(a,this.locale)??a;return s.values.length===1?o(s.values[0]):`${o(s.values[0])} +${s.values.length-1}`}const r=e===w.TYPE?o=>i(o)??this._mapTypeLabel(o):e===w.TAGS?o=>{var a;return i(o)??(((a=this.tags.find(n=>n.sid===o))==null?void 0:a.label)||o)}:e===w.LABELS?o=>{var a;return i(o)??(((a=this.labels.find(n=>n.sid===o))==null?void 0:a.name)||o)}:e===w.FOLDERS?o=>mi(o):e===O.APPROVER?o=>{var a;return i(o)??(((a=this.approverUsers.find(n=>n.uuid===o))==null?void 0:a.name)||o)}:e===O.REQUESTOR?o=>{var a;return i(o)??(((a=this.requesterUsers.find(n=>n.uuid===o))==null?void 0:a.name)||o)}:o=>i(o)??o;return s.values.length===1?r(s.values[0]):`${r(s.values[0])} +${s.values.length-1}`}if(t.type==="date")return e===O.DUE_DATE?this._getDuedateSummary(t):this._getDateSummary(t);if(typeof t=="object"&&"resolution"in t){const s=t,i=[...s.resolution,...s.orientation,...s.faces];return i.length===0?"":i.length===1?i[0]:`${i[0]} +${i.length-1}`}return""}_getDuedateSummary(t){const e=t.preset||"";if(e===Re)return this.t("empty","Empty");if(e===ze)return this.t("notEmpty","Not empty");if(t.kind==="preset"){const s=Ri.find(i=>i.value===e);return s?this.t(s.labelKey,s.label):e}if(t.kind==="between"){if(t.from&&t.to)return`${this._formatDate(t.from)} – ${this._formatDate(t.to)}`;if(t.from)return`> ${this._formatDate(t.from)}`;if(t.to)return`< ${this._formatDate(t.to)}`}return t.kind==="after"&&t.from?`> ${this._formatDate(t.from)}`:t.kind==="before"&&t.to?`< ${this._formatDate(t.to)}`:t.kind==="specific"&&t.from?this._formatDate(t.from):""}_getDateSummary(t){const e=Vn.find(n=>n.value===t.field),s=e?this.t(e.labelKey,e.label):"",i=[...Kn,...qn],r=t.preset?i.find(n=>n.value===t.preset):null,o=r?this.t(r.labelKey,r.label):t.preset||"";let a="";switch(t.kind){case"preset":a=o;break;case"before":a=t.to?`< ${this._formatDate(t.to)}`:o;break;case"after":a=t.from?`> ${this._formatDate(t.from)}`:o;break;case"between":t.from&&t.to?a=`${this._formatDate(t.from)} – ${this._formatDate(t.to)}`:t.from?a=`> ${this._formatDate(t.from)}`:t.to&&(a=`< ${this._formatDate(t.to)}`);break;case"specific":a=t.from?this._formatDate(t.from):"";break;default:a=o}return a?s?`${s}: ${a}`:a:""}_getFilterIcon(t){const e=js.find(s=>s.key===t)??ft.find(s=>s.key===t);return(e==null?void 0:e.icon)||"filter"}_findMetadataField(t){return this.metadataFields.find(e=>e.key===t)}_getMetadataLabel(t,e=!1){var i,r;if(e)return((i=this._findMetadataField(t))==null?void 0:i.label)||t;const s=ps(t);return((r=this._findMetadataField(s))==null?void 0:r.label)||s}_getMetadataIcon(t){const e=ps(t),s=this._findMetadataField(e);return s&&xi[s.type]||"file-text"}_removeFilter(t){this.dispatchEvent(new CustomEvent("filter-remove",{detail:{key:t},bubbles:!0,composed:!0}))}_removeMetadataFilter(t){this.dispatchEvent(new CustomEvent("metadata-filter-remove",{detail:{fieldKey:t},bubbles:!0,composed:!0}))}_clearAll(){this.dispatchEvent(new CustomEvent("filters-clear-all",{bubbles:!0,composed:!0}))}getActiveChip(){const t=this.activeMetadataField?`.chip[data-metadata-key="${CSS.escape(this.activeMetadataField)}"]`:this.activeFilter?`.chip[data-filter-key="${CSS.escape(this.activeFilter)}"]`:null;return t?this.renderRoot.querySelector(t):null}_openFilter(t,e){const i=e.currentTarget.getBoundingClientRect();this.dispatchEvent(new CustomEvent("filter-open",{detail:{key:t,chipRect:{left:i.left,right:i.right,bottom:i.bottom,width:i.width}},bubbles:!0,composed:!0}))}_openMetadataFilter(t,e){const i=e.currentTarget.getBoundingClientRect();this.dispatchEvent(new CustomEvent("metadata-filter-open",{detail:{fieldKey:t,chipRect:{left:i.left,right:i.right,bottom:i.bottom,width:i.width}},bubbles:!0,composed:!0}))}_isForcedKeyMetadata(t,e){return!Bn.has(t)||e.has(t)}_isForcedChipVisible(t,e){return Wh.has(t)?!0:this._isForcedKeyMetadata(t,e)?_i(w.METADATA,this.enabledFilters)?!this.enabledMetadataFields||this.enabledMetadataFields.includes(t):!1:_i(t,this.enabledFilters)}_renderForcedChip(t,e,s){const{t:i}=this,r=this._isForcedKeyMetadata(t,s),o=this._getFilterSummary(e,r?void 0:t),a=!r&&e.type==="date",n=t===w.SIZE&&e.type==="string"&&this._isNumericSizeSummary(e),l=r?void 0:Vt[t],c=l?i(cs[t]??t,l):this._getMetadataLabel(t,!0);return d`
      <span class="chip forced">
        ${!r&&(a||t===w.TYPE||n)&&o?d`<span class="chip-label">${o}</span>`:d`
              <span class="chip-label">${c}</span>
              ${o?d`<span class="chip-summary">${o}</span>`:m}
            `}
        <span class="chip-lock">
          <sfx-icon name="lock" .size=${12}></sfx-icon>
        </span>
      </span>
    `}_renderFilterChip(t,e){const{t:s}=this;if(!e)return d`
        <span
          class="chip pinned-empty ${t===this.activeFilter?"active":""}"
          data-filter-key=${t}
          @click=${o=>this._openFilter(t,o)}
        >
          <span class="chip-icon"
            ><sfx-icon name=${this._getFilterIcon(t)} .size=${16}></sfx-icon
          ></span>
          <span class="chip-label"
            >${s(cs[t]??t,Vt[t]||t)}</span
          >
          <span class="chip-chevron"><sfx-icon name="chevron-down" .size=${14}></sfx-icon></span>
        </span>
      `;const i=this._getFilterSummary(e,t),r=t===w.DATE||t===w.TYPE||t===w.SIZE;return d`
      <span
        class="chip ${t===this.activeFilter?"active":""}"
        data-filter-key=${t}
        @click=${o=>this._openFilter(t,o)}
      >
        ${r&&i?d` <span class="chip-icon"
                ><sfx-icon name=${this._getFilterIcon(t)} .size=${16}></sfx-icon
              ></span>
              <span class="chip-label">${i}</span>`:d`
              <span class="chip-label"
                >${s(cs[t]??t,Vt[t]||t)}</span
              >
              ${i?d`<span class="chip-summary">${i}</span>`:m}
            `}
        <button
          class="chip-remove"
          @click=${o=>{o.stopPropagation(),this._removeFilter(t)}}
          title=${s("removeFilter","Remove filter")}
        >
          <sfx-icon name="close" .size=${12}></sfx-icon>
        </button>
      </span>
    `}_renderMetadataChip(t,e){if(!e){const o=this._getMetadataLabel(t),a=this._getMetadataIcon(t);return d`
        <span
          class="chip pinned-empty ${t===this.activeMetadataField?"active":""}"
          data-metadata-key=${t}
          @click=${n=>this._openMetadataFilter(t,n)}
        >
          <span class="chip-icon"><sfx-icon name=${a} .size=${16}></sfx-icon></span>
          <span class="chip-label">${o}</span>
          <span class="chip-chevron"><sfx-icon name="chevron-down" .size=${14}></sfx-icon></span>
        </span>
      `}const s=this._getFilterSummary(e),i=this._getMetadataLabel(t),r=this._getMetadataIcon(t);return d`
      <span
        class="chip ${t===this.activeMetadataField?"active":""}"
        data-metadata-key=${t}
        @click=${o=>this._openMetadataFilter(t,o)}
      >
        <span class="chip-icon"><sfx-icon name=${r} .size=${16}></sfx-icon></span>
        <span class="chip-label">${i}</span>
        ${s?d`<span class="chip-summary">${s}</span>`:m}
        <button
          class="chip-remove"
          @click=${o=>{o.stopPropagation(),this._removeMetadataFilter(t)}}
          title=${this.t("removeFilter","Remove filter")}
        >
          <sfx-icon name="close" .size=${12}></sfx-icon>
        </button>
      </span>
    `}render(){const t=Fr(this.forcedFilters),e=new Set(Object.keys(t)),i=_i(w.METADATA,this.enabledFilters)?new Set(this.metadataFields.filter(_=>!this.enabledMetadataFields||this.enabledMetadataFields.includes(_.key)).map(_=>_.key)):new Set,r=_=>Ii(_,this.activeTab,this.folderOptions),o=[...e].filter(_=>this._isForcedChipVisible(_,i)),a=Object.keys(this.appliedFilters).filter(_=>!e.has(_)&&r(_)),n=Object.keys(this.appliedMetadata),l=new Set(this.pinnedFilters),c=new Set(this.pinnedMetadataFields),h=this.pinnedFilters.filter(_=>!e.has(_)&&r(_)),u=a.filter(_=>!l.has(_)),p=n.filter(_=>!c.has(_)),g=this.pendingFilter&&!l.has(this.pendingFilter)&&!(this.pendingFilter in this.appliedFilters),v=this.pendingMetadataField&&!c.has(this.pendingMetadataField)&&!(this.pendingMetadataField in this.appliedMetadata),b=this.activeMetadataField&&this.activeMetadataField!==this.pendingMetadataField&&!c.has(this.activeMetadataField)&&!(this.activeMetadataField in this.appliedMetadata),x=a.length+n.length>0;return o.length+h.length+this.pinnedMetadataFields.length+u.length+p.length+(g?1:0)+(v?1:0)+(b?1:0)===0?m:d`
      <div class="chips-row">
        <div class="chips">
          ${o.map(_=>this._renderForcedChip(_,t[_],i))}
          ${h.map(_=>this._renderFilterChip(_,this.appliedFilters[_]))}
          ${this.pinnedMetadataFields.map(_=>this._renderMetadataChip(_,this.appliedMetadata[_]))}
          ${u.map(_=>this._renderFilterChip(_,this.appliedFilters[_]))}
          ${g?d`
                <span
                  class="chip pinned-empty active pending"
                  data-filter-key=${this.pendingFilter}
                  @click=${_=>this._openFilter(this.pendingFilter,_)}
                >
                  <span class="chip-icon"
                    ><sfx-icon
                      name=${this._getFilterIcon(this.pendingFilter)}
                      .size=${16}
                    ></sfx-icon
                  ></span>
                  <span class="chip-label"
                    >${this.t(cs[this.pendingFilter]??this.pendingFilter,Vt[this.pendingFilter]||this.pendingFilter)}</span
                  >
                  <span class="chip-chevron"
                    ><sfx-icon name="chevron-down" .size=${14}></sfx-icon
                  ></span>
                </span>
              `:m}
          ${p.map(_=>this._renderMetadataChip(_,this.appliedMetadata[_]))}
          ${v?d`
                <span
                  class="chip pinned-empty active pending"
                  data-metadata-key=${this.pendingMetadataField}
                  @click=${_=>this._openMetadataFilter(this.pendingMetadataField,_)}
                >
                  <span class="chip-icon"
                    ><sfx-icon
                      name=${this._getMetadataIcon(this.pendingMetadataField)}
                      .size=${16}
                    ></sfx-icon
                  ></span>
                  <span class="chip-label"
                    >${this._getMetadataLabel(this.pendingMetadataField)}</span
                  >
                  <span class="chip-chevron"
                    ><sfx-icon name="chevron-down" .size=${14}></sfx-icon
                  ></span>
                </span>
              `:m}
          ${b?this._renderMetadataChip(this.activeMetadataField,void 0):m}
          ${x?d`<button class="clear-all" @click=${this._clearAll}>
                ${this.t("clearFilters","Clear filters")}
              </button>`:m}
        </div>
      </div>
    `}};ne.styles=E`
    :host {
      display: block;
    }
    :host([hidden]) {
      display: none;
    }
    .chips-row {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 0 20px 16px;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      min-width: 0;
      flex: 1;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 32px;
      padding: 0 12px;
      border: 1px solid var(--sfx-primary-20, oklch(0.578 0.198 268.129 / 0.2));
      border-radius: 6px;
      font-size: 0.8125rem;
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      cursor: pointer;
      white-space: nowrap;
      min-width: 0;
      transition: all 150ms;
    }
    .chip:hover {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.15));
    }
    .chip.active {
      background: var(--sfx-primary-20, oklch(0.578 0.198 268.129 / 0.2));
    }
    .chip-label {
      font-weight: 500;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .chip-summary {
      opacity: 0.8;
      max-width: 120px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .chip-remove {
      display: flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: none;
      cursor: pointer;
      padding: 2px;
      color: inherit;
      opacity: 0.7;
      transition: opacity 150ms;
      border-radius: 4px;
      margin-left: 4px;
    }
    .chip-remove:hover {
      opacity: 1;
    }
    .clear-all {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 34px;
      padding: 0 10px;
      border: none;
      border-radius: 6px;
      font-size: 0.8125rem;
      background: none;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      cursor: pointer;
      white-space: nowrap;
      transition: all 150ms;
    }
    .clear-all:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .chip.forced {
      cursor: default;
      opacity: 0.85;
    }
    .chip.forced:hover {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
    }
    .chip-lock {
      display: flex;
      align-items: center;
      color: inherit;
      opacity: 0.6;
      margin-left: 4px;
    }
    .chip.pinned-empty {
      height: 32px;
      padding: 0 12px;
      gap: 6px;
      border-style: solid;
      border-radius: 6px;
      background: transparent;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      border-color: var(--sfx-input, oklch(0.871 0.016 241.798));
      font-weight: 400;
    }
    .chip .chip-icon {
      display: flex;
      align-items: center;
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .chip.pinned-empty .chip-icon {
      display: flex;
      align-items: center;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .chip.pinned-empty:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      border-color: var(--sfx-input, oklch(0.871 0.016 241.798));
    }
    .chip.pinned-empty:hover .chip-icon {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .chip.pinned-empty.active {
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      border-color: var(--sfx-primary-20, oklch(0.578 0.198 268.129 / 0.2));
    }
    .chip.pinned-empty.active .chip-icon {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .chip-chevron {
      display: flex;
      align-items: center;
      opacity: 0.6;
    }
  `;me([f({type:Object})],ne.prototype,"appliedFilters",2);me([f({type:Object})],ne.prototype,"appliedMetadata",2);me([f({type:Object})],ne.prototype,"forcedFilters",2);me([f({type:Array})],ne.prototype,"enabledFilters",2);me([f({type:Array})],ne.prototype,"enabledMetadataFields",2);me([f({type:Array})],ne.prototype,"metadataFields",2);me([f({type:Array})],ne.prototype,"pinnedFilters",2);me([f({type:Array})],ne.prototype,"pinnedMetadataFields",2);me([f({type:Array})],ne.prototype,"tags",2);me([f({type:Array})],ne.prototype,"labels",2);me([f({type:Array})],ne.prototype,"approverUsers",2);me([f({type:Array})],ne.prototype,"requesterUsers",2);me([f()],ne.prototype,"activeTab",2);me([f({type:Boolean})],ne.prototype,"folderOptions",2);me([f()],ne.prototype,"activeFilter",2);me([f()],ne.prototype,"activeMetadataField",2);me([f()],ne.prototype,"pendingFilter",2);me([f()],ne.prototype,"pendingMetadataField",2);me([f({attribute:!1})],ne.prototype,"t",2);me([f()],ne.prototype,"locale",2);ne=me([P("ap-filters-bar")],ne);var pf=Object.defineProperty,uf=Object.getOwnPropertyDescriptor,ce=(t,e,s,i)=>{for(var r=i>1?void 0:i?uf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&pf(e,s,r),r};const ff=6;let oe=class extends T{constructor(){super(...arguments),this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this.assets=[],this.folders=[],this.folderPreviews={},this.selectedIds=[],this.selectedFolderIds=[],this.disabledAssetIds=[],this.permissionGate=null,this.limitLocked=!1,this.limitTooltip="",this.disabledFolderIds=[],this.isLoading=!1,this.multiSelect=!0,this.folderSelectable=!1,this.gridSize="normal",this.showVariants=!1,this.variantOptions=[],this.defaultVariantName="original",this.variantOverrides={},this.thumbnailMetadataFields=[],this.regionalFilters={},this._prevCount=0}willUpdate(t){if(t.has("assets")){const e=t.get("assets");e&&this.assets.length>e.length?this._prevCount=e.length:this._prevCount=0}}render(){const t=this.gridSize==="large"?"280px":"220px";return d`
      <div
        class="grid"
        role="list"
        aria-label="Assets"
        ${N({"--sfx-grid-min-col":String(t)})}
      >
        ${this.folders.map((e,s)=>d`
            <ap-folder-card
              .folder=${e}
              .previews=${this.folderPreviews[e.uuid]||[]}
              .selectable=${this.folderSelectable}
              .multiSelect=${this.multiSelect}
              ?selected=${this.selectedFolderIds.includes(e.uuid)}
              ?disabled=${this.disabledFolderIds.includes(e.uuid)}
              .index=${s}
              data-folder-uuid=${e.uuid}
              @folder-open=${i=>{i.stopPropagation(),this.dispatchEvent(new CustomEvent("folder-open",{detail:i.detail,bubbles:!0,composed:!0}))}}
              @folder-select=${i=>{i.stopPropagation(),this.dispatchEvent(new CustomEvent("folder-select",{detail:i.detail,bubbles:!0,composed:!0}))}}
            ></ap-folder-card>
          `)}
        ${this.assets.map((e,s)=>{const i=s>=this._prevCount?Math.min(s-this._prevCount,20):Math.min(s,20);return d`
            <ap-asset-card
              .asset=${e}
              .t=${this.t}
              .locale=${this.locale}
              .index=${this.folderSelectable?this.folders.length+s:s}
              ?selected=${this.selectedIds.includes(e.uuid)}
              ?disabled=${this.disabledAssetIds.includes(e.uuid)}
              .permissionGate=${this.permissionGate}
              ?limit-locked=${this.limitLocked&&!this.selectedIds.includes(e.uuid)}
              title=${this.limitLocked&&!this.selectedIds.includes(e.uuid)?this.limitTooltip:m}
              .multiSelect=${this.multiSelect}
              .showVariants=${this.showVariants}
              .variantOptions=${this.variantOptions}
              .selectedVariantName=${this.variantOverrides[e.uuid]??this.defaultVariantName}
              .thumbnailMetadataFields=${this.thumbnailMetadataFields}
              .regionalFilters=${this.regionalFilters}
              ${N({"--sfx-stagger-index":String(i)})}
              data-asset-uuid=${e.uuid}
              @asset-select=${r=>this.dispatchEvent(new CustomEvent("asset-select",{detail:r.detail,bubbles:!0,composed:!0}))}
              @asset-preview=${r=>this.dispatchEvent(new CustomEvent("asset-preview",{detail:r.detail,bubbles:!0,composed:!0}))}
              @asset-quick-select=${r=>this.dispatchEvent(new CustomEvent("asset-quick-select",{detail:r.detail,bubbles:!0,composed:!0}))}
              @asset-variant-change=${r=>this.dispatchEvent(new CustomEvent("asset-variant-change",{detail:r.detail,bubbles:!0,composed:!0}))}
            ></ap-asset-card>
          `})}
        ${this.isLoading?Array.from({length:ff},()=>d`<div class="ghost-card">
                  <div class="ghost-thumb"></div>
                  <div class="ghost-info">
                    <div class="ghost-line ghost-name"></div>
                    <div class="ghost-line ghost-meta"></div>
                    ${this.thumbnailMetadataFields.length?d`<div class="ghost-thumb-meta">
                          ${this.thumbnailMetadataFields.map(()=>d`<div class="ghost-thumb-meta-row">
                                <div class="ghost-line"></div>
                              </div>`)}
                        </div>`:m}
                  </div>
                </div>`):m}
      </div>
    `}};oe.styles=E`
    :host {
      display: block;
      padding: 0 20px 16px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(var(--sfx-grid-min-col, 220px), 1fr));
      gap: 24px;
    }
    .ghost-card {
      border-radius: var(--sfx-radius, 8px);
      overflow: hidden;
    }
    .ghost-thumb {
      aspect-ratio: 6/4;
      background: linear-gradient(
        90deg,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 25%,
        #e8e8ea 50%,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 75%
      );
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    .ghost-info {
      padding: 10px 12px;
    }
    .ghost-line {
      border-radius: 4px;
      background: linear-gradient(
        90deg,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 25%,
        #e8e8ea 50%,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 75%
      );
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    .ghost-name {
      height: 14px;
      width: 70%;
    }
    .ghost-meta {
      height: 12px;
      width: 50%;
      margin-top: 6px;
    }
    /* Space for the \`thumbnailMetadata\` lines — same box as the card's .thumb-meta (6px margin,
       18px rows, 2px gap) — so they don't add to the jump when a placeholder is replaced. */
    .ghost-thumb-meta {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-top: 6px;
    }
    .ghost-thumb-meta-row {
      display: flex;
      align-items: center;
      height: 18px;
    }
    .ghost-thumb-meta-row .ghost-line {
      height: 12px;
      width: 60%;
    }
    @keyframes shimmer {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .ghost-thumb,
      .ghost-line {
        animation: none;
      }
    }
  `;ce([f({attribute:!1})],oe.prototype,"t",2);ce([f()],oe.prototype,"locale",2);ce([f({type:Array})],oe.prototype,"assets",2);ce([f({type:Array})],oe.prototype,"folders",2);ce([f({type:Object})],oe.prototype,"folderPreviews",2);ce([f({type:Array})],oe.prototype,"selectedIds",2);ce([f({type:Array})],oe.prototype,"selectedFolderIds",2);ce([f({type:Array})],oe.prototype,"disabledAssetIds",2);ce([f({attribute:!1})],oe.prototype,"permissionGate",2);ce([f({type:Boolean})],oe.prototype,"limitLocked",2);ce([f({type:String})],oe.prototype,"limitTooltip",2);ce([f({type:Array})],oe.prototype,"disabledFolderIds",2);ce([f({type:Boolean})],oe.prototype,"isLoading",2);ce([f({type:Boolean})],oe.prototype,"multiSelect",2);ce([f({type:Boolean})],oe.prototype,"folderSelectable",2);ce([f({type:String})],oe.prototype,"gridSize",2);ce([f({type:Boolean})],oe.prototype,"showVariants",2);ce([f({type:Array})],oe.prototype,"variantOptions",2);ce([f({type:String})],oe.prototype,"defaultVariantName",2);ce([f({type:Object})],oe.prototype,"variantOverrides",2);ce([f({type:Array})],oe.prototype,"thumbnailMetadataFields",2);ce([f({type:Object})],oe.prototype,"regionalFilters",2);oe=ce([P("ap-grid-view")],oe);var gf=Object.defineProperty,mf=Object.getOwnPropertyDescriptor,de=(t,e,s,i)=>{for(var r=i>1?void 0:i?mf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&gf(e,s,r),r};const vf=5;let ae=class extends T{constructor(){super(...arguments),this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this.assets=[],this.folders=[],this.selectedIds=[],this.selectedFolderIds=[],this.disabledAssetIds=[],this.permissionGate=null,this.limitLocked=!1,this.limitTooltip="",this.disabledFolderIds=[],this.isLoading=!1,this.multiSelect=!0,this.folderSelectable=!1,this.totalCount=0,this.isSelectingAll=!1,this.folderPreviews={},this.showVariants=!1,this.variantOptions=[],this.defaultVariantName="original",this.variantOverrides={},this._compactLevel=0}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{var i;const e=((i=t[0])==null?void 0:i.contentRect.width)??0,s=e<550?2:e<680?1:0;s!==this._compactLevel&&(this._compactLevel=s)}),this._resizeObserver.observe(this)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._resizeObserver)==null||t.disconnect()}_getGridColumns(t){const e=[];t&&e.push("32px"),e.push("48px"),e.push("minmax(120px, 1fr)"),e.push("72px"),this._compactLevel<2&&e.push("100px"),this._compactLevel<1&&e.push("120px");const s=this.showVariants&&this.variantOptions.length>1;return e.push(s?"96px":"64px"),e.join(" ")}get _allVisibleSelected(){if(this.assets.length===0&&this.folders.length===0||this.selectedIds.length===0&&this.selectedFolderIds.length===0)return!1;const t=new Set(this.selectedIds),e=this.assets.length===0||this.assets.every(r=>t.has(r.uuid));if(!this.folderSelectable)return e&&this.assets.length>0;const s=new Set(this.selectedFolderIds),i=this.folders.length===0||this.folders.every(r=>s.has(r.uuid));return e&&i}_handleHeaderCheckboxClick(){if(this.isSelectingAll)return;const t=this.folderSelectable?this.totalCount+this.folders.length:this.totalCount,e=this.folderSelectable?this.selectedIds.length+this.selectedFolderIds.length:this.selectedIds.length;this._allVisibleSelected&&e>=t?this.dispatchEvent(new CustomEvent("selection-clear",{bubbles:!0,composed:!0})):this.dispatchEvent(new CustomEvent("select-all",{detail:{scope:"all"},bubbles:!0,composed:!0}))}render(){const t=this.folderSelectable?this.totalCount+this.folders.length:this.totalCount,e=this.folderSelectable?this.selectedIds.length+this.selectedFolderIds.length:this.selectedIds.length,s=this._allVisibleSelected&&e>=t;return d`
      <div
        class="list-header"
        ${N({"grid-template-columns":this._getGridColumns(this.multiSelect)})}
        role="row"
        aria-label="Column headers"
      >
        ${this.multiSelect?d`<span class="header-checkbox" @click=${this._handleHeaderCheckboxClick}>
              <div
                class="header-check-box ${s?"checked":e>0?"indeterminate":""}"
              >
                <svg
                  class="header-check-icon check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                <svg
                  class="header-check-icon dash"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M5 12h14"></path>
                </svg>
              </div>
            </span>`:m}
        <span></span>
        <span>${this.t("name","Name")}</span>
        <span>${this.t("type","Type")}</span>
        ${this._compactLevel<2?d`<span>${this.t("size","Size")}</span>`:m}
        ${this._compactLevel<1?d`<span>${this.t("date","Date")}</span>`:m}
        <span></span>
      </div>
      <div class="list-body" role="list" aria-label="Assets">
        ${this.folders.map((i,r)=>d`
            <ap-folder-row
              .folder=${i}
              .previews=${this.folderPreviews[i.uuid]||[]}
              .selectable=${this.folderSelectable}
              .multiSelect=${this.multiSelect}
              .compactLevel=${this._compactLevel}
              .locale=${this.locale}
              ?selected=${this.selectedFolderIds.includes(i.uuid)}
              ?disabled=${this.disabledFolderIds.includes(i.uuid)}
              .index=${r}
              data-folder-uuid=${i.uuid}
              @folder-open=${o=>{o.stopPropagation(),this.dispatchEvent(new CustomEvent("folder-open",{detail:o.detail,bubbles:!0,composed:!0}))}}
              @folder-select=${o=>{o.stopPropagation(),this.dispatchEvent(new CustomEvent("folder-select",{detail:o.detail,bubbles:!0,composed:!0}))}}
            ></ap-folder-row>
          `)}
        ${this.assets.map((i,r)=>d`
            <ap-asset-row
              .asset=${i}
              .t=${this.t}
              .locale=${this.locale}
              .index=${this.folderSelectable?this.folders.length+r:r}
              ?selected=${this.selectedIds.includes(i.uuid)}
              ?disabled=${this.disabledAssetIds.includes(i.uuid)}
              .permissionGate=${this.permissionGate}
              ?limit-locked=${this.limitLocked&&!this.selectedIds.includes(i.uuid)}
              title=${this.limitLocked&&!this.selectedIds.includes(i.uuid)?this.limitTooltip:m}
              .multiSelect=${this.multiSelect}
              .compactLevel=${this._compactLevel}
              .showVariants=${this.showVariants}
              .variantOptions=${this.variantOptions}
              .selectedVariantName=${this.variantOverrides[i.uuid]??this.defaultVariantName}
              data-asset-uuid=${i.uuid}
              @asset-select=${o=>this.dispatchEvent(new CustomEvent("asset-select",{detail:o.detail,bubbles:!0,composed:!0}))}
              @asset-preview=${o=>this.dispatchEvent(new CustomEvent("asset-preview",{detail:o.detail,bubbles:!0,composed:!0}))}
              @asset-quick-select=${o=>this.dispatchEvent(new CustomEvent("asset-quick-select",{detail:o.detail,bubbles:!0,composed:!0}))}
              @asset-variant-change=${o=>this.dispatchEvent(new CustomEvent("asset-variant-change",{detail:o.detail,bubbles:!0,composed:!0}))}
            ></ap-asset-row>
          `)}
        ${this.isLoading?Array.from({length:vf},(i,r)=>{const o=["70%","55%","80%","45%","65%"];return d`
                <div
                  class="ghost-row"
                  ${N({"grid-template-columns":this._getGridColumns(this.multiSelect)})}
                >
                  ${this.multiSelect?d`<div class="ghost-el ghost-check"></div>`:m}
                  <div class="ghost-el ghost-thumb"></div>
                  <div class="ghost-el ghost-name" ${N({width:o[r]})}></div>
                  <div class="ghost-el ghost-type"></div>
                  ${this._compactLevel<2?d`<div class="ghost-el ghost-size"></div>`:m}
                  ${this._compactLevel<1?d`<div class="ghost-el ghost-date"></div>`:m}
                  <div></div>
                </div>
              `}):m}
      </div>
    `}};ae.styles=E`
    :host {
      display: block;
      padding: 0 20px 16px;
    }
    .list-header {
      display: grid;
      gap: 12px;
      padding: 8px 12px;
      font-size: 14px;
      font-weight: 400;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
    }
    .list-header span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .header-checkbox {
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .header-check-box {
      box-sizing: border-box;
      width: 22px;
      height: 22px;
      border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 150ms;
      background: var(--sfx-background, oklch(1 0 0));
    }
    .header-check-box.checked,
    .header-check-box.indeterminate {
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .header-check-icon {
      display: none;
      color: var(--sfx-primary-foreground, oklch(1 0 0));
    }
    .header-check-box.checked .header-check-icon.check {
      display: block;
    }
    .header-check-box.indeterminate .header-check-icon.dash {
      display: block;
    }
    .list-body {
      display: flex;
      flex-direction: column;
    }
    .ghost-row {
      display: grid;
      gap: 12px;
      padding: 8px 12px;
      align-items: center;
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
    }
    .ghost-el {
      background: linear-gradient(
        90deg,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 25%,
        #e8e8ea 50%,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 75%
      );
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 4px;
    }
    .ghost-check {
      width: 22px;
      height: 22px;
    }
    .ghost-thumb {
      width: 40px;
      height: 40px;
    }
    .ghost-name {
      height: 14px;
      border-radius: 4px;
    }
    .ghost-type {
      height: 12px;
      width: 40px;
    }
    .ghost-size {
      height: 12px;
      width: 48px;
    }
    .ghost-date {
      height: 12px;
      width: 72px;
    }
    @keyframes shimmer {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .ghost-el {
        animation: none;
      }
    }
  `;de([f({attribute:!1})],ae.prototype,"t",2);de([f()],ae.prototype,"locale",2);de([f({type:Array})],ae.prototype,"assets",2);de([f({type:Array})],ae.prototype,"folders",2);de([f({type:Array})],ae.prototype,"selectedIds",2);de([f({type:Array})],ae.prototype,"selectedFolderIds",2);de([f({type:Array})],ae.prototype,"disabledAssetIds",2);de([f({attribute:!1})],ae.prototype,"permissionGate",2);de([f({type:Boolean})],ae.prototype,"limitLocked",2);de([f({type:String})],ae.prototype,"limitTooltip",2);de([f({type:Array})],ae.prototype,"disabledFolderIds",2);de([f({type:Boolean})],ae.prototype,"isLoading",2);de([f({type:Boolean})],ae.prototype,"multiSelect",2);de([f({type:Boolean})],ae.prototype,"folderSelectable",2);de([f({type:Number})],ae.prototype,"totalCount",2);de([f({type:Boolean})],ae.prototype,"isSelectingAll",2);de([f({type:Object})],ae.prototype,"folderPreviews",2);de([f({type:Boolean})],ae.prototype,"showVariants",2);de([f({type:Array})],ae.prototype,"variantOptions",2);de([f({type:String})],ae.prototype,"defaultVariantName",2);de([f({type:Object})],ae.prototype,"variantOverrides",2);de([y()],ae.prototype,"_compactLevel",2);ae=de([P("ap-list-view")],ae);function Mr(t,e,s=33,i=240){const r=Math.min(e*s+8,i),o=window.innerHeight-t.bottom,a=t.top;return o>=r||o>=a?"below":"above"}function hl(t,e,s){return i=>{if(!t())return;const r=i.composedPath(),o=e();(!o||!r.includes(o))&&s()}}var bf=Object.defineProperty,_f=Object.getOwnPropertyDescriptor,Ee=(t,e,s,i)=>{for(var r=i>1?void 0:i?_f(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&bf(e,s,r),r};let we=class extends T{constructor(){super(...arguments),this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this.index=0,this.selected=!1,this.disabled=!1,this.permissionGate=null,this._permission=new Sn(this,()=>{var t;return{gate:this.permissionGate,uuid:(t=this.asset)==null?void 0:t.uuid}}),this.multiSelect=!0,this.showVariants=!1,this.variantOptions=[],this.selectedVariantName="original",this.thumbnailMetadataFields=[],this.regionalFilters={},this._variantMenuOpen=!1,this._variantMenuPos="above",this._variantMenuFocusIndex=-1,this._outsideClickHandler=hl(()=>this._variantMenuOpen,()=>{var t;return(t=this.shadowRoot)==null?void 0:t.querySelector(".variant-trigger-wrap")},()=>this._setVariantMenuOpen(!1))}_setVariantMenuOpen(t){this._variantMenuOpen=t,this.style.zIndex=t?"30":"",t||(this._variantMenuFocusIndex=-1)}_focusVariantMenuItem(){var e;const t=(e=this.shadowRoot)==null?void 0:e.querySelectorAll(".variant-menu-item");t&&this._variantMenuFocusIndex>=0&&this._variantMenuFocusIndex<t.length&&t[this._variantMenuFocusIndex].focus()}_handleTriggerKeydown(t){if((t.key==="ArrowDown"||t.key==="ArrowUp"||t.key==="Enter"||t.key===" ")&&!this._variantMenuOpen){t.preventDefault();const e=t.currentTarget.getBoundingClientRect();this._variantMenuPos=Mr(e,this.variantOptions.length),this._variantMenuFocusIndex=t.key==="ArrowUp"?this.variantOptions.length-1:Math.max(0,this.variantOptions.findIndex(s=>s.value===this.selectedVariantName)),this._setVariantMenuOpen(!0),this.updateComplete.then(()=>this._focusVariantMenuItem())}}_handleMenuKeydown(t){var e,s;switch(t.key){case"ArrowDown":t.preventDefault(),this._variantMenuFocusIndex=(this._variantMenuFocusIndex+1)%this.variantOptions.length,this._focusVariantMenuItem();break;case"ArrowUp":t.preventDefault(),this._variantMenuFocusIndex=(this._variantMenuFocusIndex-1+this.variantOptions.length)%this.variantOptions.length,this._focusVariantMenuItem();break;case"Enter":case" ":{t.preventDefault();const i=this.variantOptions[this._variantMenuFocusIndex];i&&this._selectVariant(t,i.value);break}case"Escape":t.preventDefault(),t.stopPropagation(),this._setVariantMenuOpen(!1),(s=(e=this.shadowRoot)==null?void 0:e.querySelector(".variant-trigger"))==null||s.focus();break;case"Tab":this._setVariantMenuOpen(!1);break}}updated(t){super.updated(t),this.toggleAttribute("permission-blocked",this._permission.isDisabled),this.toggleAttribute("permission-checking",this._permission.isChecking)}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this._outsideClickHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this._outsideClickHandler)}_handleSelect(t){if(t.stopPropagation(),t.composedPath().some(i=>i instanceof HTMLElement&&(i.classList.contains("check")||i.classList.contains("check-box")))){this.dispatchEvent(new CustomEvent("asset-select",{detail:{asset:this.asset,index:this.index,event:new MouseEvent("click",{ctrlKey:!0,metaKey:!0,shiftKey:t.shiftKey})},bubbles:!0}));return}this.dispatchEvent(new CustomEvent("asset-select",{detail:{asset:this.asset,index:this.index,event:t},bubbles:!0}))}_handlePreview(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("asset-preview",{detail:{asset:this.asset},bubbles:!0}))}_formatDuration(t){const e=Math.floor(t/3600),s=Math.floor(t%3600/60),i=Math.floor(t%60),r=o=>String(o).padStart(2,"0");return e>0?`${e}:${r(s)}:${r(i)}`:`${r(s)}:${r(i)}`}_handleQuickSelect(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("asset-quick-select",{detail:{asset:this.asset},bubbles:!0}))}_toggleVariantMenu(t){if(t.stopPropagation(),!this._variantMenuOpen){const e=t.currentTarget.getBoundingClientRect();this._variantMenuPos=Mr(e,this.variantOptions.length)}this._setVariantMenuOpen(!this._variantMenuOpen)}_selectVariant(t,e){var s,i;t.stopPropagation(),this._setVariantMenuOpen(!1),(i=(s=this.shadowRoot)==null?void 0:s.querySelector(".variant-trigger"))==null||i.focus(),this.dispatchEvent(new CustomEvent("asset-variant-change",{detail:{uuid:this.asset.uuid,name:e,asset:this.asset,index:this.index},bubbles:!0}))}_renderThumbnailMetadata(t){return this.thumbnailMetadataFields.length?d`
      <dl class="thumb-meta">
        ${this.thumbnailMetadataFields.map(e=>{const s=to(Np(t,e),e,this.regionalFilters,this.locale).trim();return d`
            <div class="thumb-meta-row">
              <dt title=${e.label}>${e.label}:</dt>
              ${s?d`<dd title=${s}>${s}</dd>`:d`<dd>
                    <span aria-hidden="true">—</span
                    ><span class="sr-only">${this.t("noValue","No value")}</span>
                  </dd>`}
            </div>
          `})}
      </dl>
    `:m}render(){var g,v,b,x,k,_,D;const t=this.asset;if(!t)return d``;const e=Gt(t.type),s=e==="video",i=e==="image",r=((g=t.extension)==null?void 0:g.toLowerCase())==="pdf",o=!!((v=t.info)!=null&&v.thumbnail||(b=t.info)!=null&&b.image_thumbnail||(x=t.info)!=null&&x.preview),a=Fn(t.extension||"")||o;let n="";s?n=In(t):r?n=Wr(t):a&&(n=Mi(t,i?this.selectedVariantName:void 0));const l=this.showVariants&&this.variantOptions.length>1&&i,c=Ge(t.extension||""),h=Gr(t.extension||""),u=this._permission.tooltip,p=d`
      <div
        class="card"
        aria-disabled=${u?"true":m}
        aria-describedby=${u?"permission-tip":m}
        aria-busy=${this._permission.isChecking?"true":m}
        @click=${this._handleSelect}
      >
        ${u?d`<span id="permission-tip" class="sr-only">${u}</span>`:m}
        <div class="thumbnail ${h&&n?"chess":""}">
          ${this._permission.isChecking?d`<div class="permission-checking">
                <sfx-spinner .size=${24}></sfx-spinner>
              </div>`:m}
          ${n?d`<img
                src=${n}
                alt=${t.name}
                loading="lazy"
                class="thumb-img ${h?"transparent-asset":""}"
                @error=${A=>{const F=A.target,L=Ge();F.src!==c&&F.src!==L?(F.src=c,F.classList.add("icon-fallback")):F.src!==L&&(F.src=L)}}
              />`:d`<img
                src=${c}
                alt=${t.name}
                class="thumb-img icon-fallback"
                @error=${A=>{const F=A.target,L=Ge();F.src!==L&&(F.src=L)}}
              />`}
          ${s&&(((k=t.info)==null?void 0:k.video_duration)??((_=t.info)==null?void 0:_.duration))!=null?d`<span class="duration"
                >${this._formatDuration(t.info.video_duration??t.info.duration)}</span
              >`:m}
          <div class="overlay">
            <button
              class="overlay-btn"
              @click=${this._handlePreview}
              aria-label=${this.t("preview","Preview")}
            >
              <sfx-icon name="preview" .size=${16}></sfx-icon>
              ${this.t("preview","Preview")}
            </button>
            <button
              class="overlay-btn select-btn"
              @click=${this._handleQuickSelect}
              aria-label=${this.t("select","Select")}
            >
              <sfx-icon name="select" .size=${16}></sfx-icon>
              ${this.t("select","Select")}
            </button>
          </div>
          ${this.multiSelect?d`
                <div class="check">
                  <div class="check-box">
                    <svg
                      class="check-icon"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5"></path>
                    </svg>
                  </div>
                </div>
              `:m}
        </div>
        <div class="info">
          <div class="name" title=${t.name}>${t.name}</div>
          <div
            class="info-secondary ${l?"has-variants":""} ${this._variantMenuOpen?"menu-open":""}"
          >
            <div class="meta">
              ${Zr(t.extension)}${(()=>{var z,te,W,H;const A=((z=t.info)==null?void 0:z.img_w)||((te=t.info)==null?void 0:te.video_w),F=((W=t.info)==null?void 0:W.img_h)||((H=t.info)==null?void 0:H.video_h),L=el(A,F);return L?` · ${L}`:""})()}
              · ${Jr(((D=t.size)==null?void 0:D.bytes)||0)}
            </div>
            ${l?(()=>{var F;const A=((F=this.variantOptions.find(L=>L.value===this.selectedVariantName))==null?void 0:F.label)??this.selectedVariantName;return d`
                    <div
                      class="variant-control ${this._variantMenuOpen?"force-visible":""}"
                      @click=${L=>L.stopPropagation()}
                    >
                      <span class="variant-control-label">${this.t("insertAs","Insert as")}:</span>
                      <div class="variant-trigger-wrap">
                        <button
                          class="variant-trigger"
                          @click=${this._toggleVariantMenu}
                          @keydown=${this._handleTriggerKeydown}
                          title=${A}
                          aria-label=${this.t("insertAs","Insert as")}
                          aria-haspopup="listbox"
                          aria-expanded=${this._variantMenuOpen}
                        >
                          <span class="variant-trigger-label">${A}</span>
                          <sfx-icon name="chevron-down" .size=${12}></sfx-icon>
                        </button>
                        ${this._variantMenuOpen?d`
                              <div
                                class="variant-menu ${this._variantMenuPos}"
                                role="listbox"
                                @keydown=${this._handleMenuKeydown}
                              >
                                ${this.variantOptions.map((L,z)=>d`
                                    <button
                                      class="variant-menu-item ${L.value===this.selectedVariantName?"active":""} ${z===this._variantMenuFocusIndex?"focused":""}"
                                      role="option"
                                      aria-selected=${L.value===this.selectedVariantName}
                                      @click=${te=>this._selectVariant(te,L.value)}
                                      @mouseenter=${()=>{this._variantMenuFocusIndex=z}}
                                    >
                                      <svg
                                        class="tick"
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="3"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                      >
                                        <path d="M20 6 9 17l-5-5"></path>
                                      </svg>
                                      <span>${L.label}</span>
                                    </button>
                                  `)}
                              </div>
                            `:m}
                      </div>
                    </div>
                  `})():m}
          </div>
          ${this._renderThumbnailMetadata(t)}
        </div>
      </div>
    `;return this.permissionGate?d`<sfx-tooltip class="permission-tooltip" floating multiline .text=${u}
          >${p}</sfx-tooltip
        >`:p}};we.styles=E`
    :host {
      display: block;
      animation: ap-card-in 300ms ease-out both;
      animation-delay: calc(var(--sfx-stagger-index, 0) * 50ms);
    }
    @keyframes ap-card-in {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .card {
      position: relative;
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius, 8px);
      cursor: pointer;
      user-select: none;
      -webkit-user-drag: none;
      transition:
        box-shadow 150ms,
        border-color 150ms;
      background: var(--sfx-card, oklch(1 0 0));
    }
    .card:focus-visible {
      outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
      outline-offset: 2px;
    }
    .card:hover {
      box-shadow: 0 4px 12px rgb(0 0 0 / 0.08);
    }
    :host([selected]) .card {
      border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      box-shadow: 0 0 0 2px var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
    }
    :host([limit-locked]) {
      opacity: 0.4;
      cursor: not-allowed;
      /* the entry animation ends at opacity 1 and would override the muted look */
      animation: none;
    }
    /* muted at the cap: Preview stays, but there is nothing to select */
    :host([limit-locked]) .select-btn {
      display: none;
    }
    /* \`assetPermissions\`: blocked / failed check — the disabled look, but hover still shows the
       tooltip and a click still reaches the picker (it shows the tooltip or retries the check) */
    :host([permission-blocked]) {
      opacity: 0.4;
      cursor: not-allowed;
      animation: none;
    }
    :host([permission-blocked]) .select-btn {
      display: none;
    }
    :host([permission-blocked]) .check-box {
      background: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .permission-checking {
      position: absolute;
      inset: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      background: oklch(1 0 0 / 0.6);
      pointer-events: none;
    }
    sfx-tooltip.permission-tooltip {
      display: block;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
    :host([disabled]) {
      opacity: 0.4;
      cursor: not-allowed;
      pointer-events: none;
      animation: none;
    }
    :host([disabled]) .overlay-btn {
      pointer-events: none;
    }
    :host([disabled]) .check-box {
      background: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    :host([disabled]) .check-icon {
      display: block;
    }
    .thumbnail {
      aspect-ratio: 6/4;
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      overflow: hidden;
      border-radius: var(--sfx-radius, 8px) var(--sfx-radius, 8px) 0 0;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      -webkit-user-drag: none;
    }
    .thumb-img.transparent-asset {
      padding: 12px;
    }
    .thumb-img.icon-fallback {
      width: auto;
      height: auto;
      max-width: 100px;
      max-height: 100%;
      padding: 16px;
      object-fit: scale-down;
    }
    .overlay {
      position: absolute;
      inset: 0;
      z-index: 1;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 150ms;
    }
    .card:hover .overlay {
      opacity: 1;
    }
    .overlay-btn {
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 10px 20px;
      min-width: 120px;
      border: none;
      border-radius: var(--sfx-radius, 8px);
      background: var(--sfx-card, rgba(255, 255, 255, 0.9));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      border: 1px solid var(--sfx-border, transparent);
      cursor: pointer;
      transition: transform 100ms;
      font-size: 0.875rem;
      font-weight: 500;
      font-family: var(--sfx-font-family, system-ui, sans-serif);
    }
    .overlay-btn:hover {
      transform: scale(1.05);
    }
    .overlay-btn.select-btn {
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      color: var(--sfx-primary-foreground, oklch(1 0 0));
    }
    .info {
      padding: 10px 12px 12px;
      border-radius: 0 0 var(--sfx-radius, 8px) var(--sfx-radius, 8px);
      background: var(--sfx-card, oklch(1 0 0));
    }
    .name {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    /* The file meta (size/dimensions) and the variant control occupy the SAME slot,
       stacked and cross-faded — showing the variant picker only when it's relevant
       (hover / selected) without ever changing the card's height. */
    .info-secondary {
      position: relative;
      /* The .meta inside is absolutely positioned, so this slot needs an explicit height
         in both states. 18px is the meta line box on its own — the height the row had
         before variants existed, so cards without a switcher keep their original size. */
      height: 18px;
      margin-top: 4px;
    }
    /* Taller only when a variant trigger chip shares the slot, so it fits (padding +
       border) without clipping; the meta text centers within the same box. */
    .info-secondary.has-variants {
      height: 28px;
    }
    .meta {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      font-size: 0.75rem;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: opacity 100ms;
    }
    .card:hover .info-secondary.has-variants .meta,
    .card:focus-within .info-secondary.has-variants .meta,
    /* Mirrors the control's own force-visible state: with the menu open on an unhovered
       card the control stays up, so the meta underneath must stay down — the trigger has a
       transparent background and the size/dimensions text would read through it. */
    .info-secondary.has-variants.menu-open .meta,
    :host([selected]) .info-secondary.has-variants .meta {
      opacity: 0;
      visibility: hidden;
    }
    /* \`thumbnailMetadata\` lines. Every card renders all configured lines (an empty value shows
       a dash), so a card's height never depends on which of those fields the asset has filled. */
    .thumb-meta {
      margin: 6px 0 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .thumb-meta-row {
      display: flex;
      gap: 4px;
      min-width: 0;
      font-size: 0.75rem;
      line-height: 18px;
    }
    .thumb-meta-row dt {
      flex-shrink: 0;
      max-width: 50%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .thumb-meta-row dd {
      flex: 1;
      min-width: 0;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
    .check {
      position: absolute;
      top: 8px;
      left: 8px;
      z-index: 10;
      cursor: pointer;
    }
    .check-box {
      width: 22px;
      height: 22px;
      border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 150ms;
      background: var(--sfx-background, oklch(1 0 0));
    }
    .check:hover .check-box {
      border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
    }
    :host([selected]) .check-box {
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .check-icon {
      display: none;
      color: var(--sfx-primary-foreground, oklch(1 0 0));
    }
    :host([selected]) .check-icon {
      display: block;
    }
    .thumbnail.chess {
      background-image: conic-gradient(
        var(--sfx-chess-a, #f0f0f0) 25%,
        var(--sfx-chess-b, #fff) 25% 50%,
        var(--sfx-chess-a, #f0f0f0) 50% 75%,
        var(--sfx-chess-b, #fff) 75%
      );
      background-size: 16px 16px;
    }
    .type-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .duration {
      position: absolute;
      bottom: 8px;
      right: 12px;
      z-index: 1;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.7);
      color: #fff;
      font-size: 0.6875rem;
      font-weight: 500;
      line-height: 1.2;
      font-variant-numeric: tabular-nums;
    }
    .variant-control {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      opacity: 0;
      visibility: hidden;
      transition: opacity 100ms;
    }
    .card:hover .variant-control,
    /* Keyboard users never hover: revealing on focus-within is what puts the trigger in the
       tab order at all (visibility:hidden is unfocusable), so the arrow/Enter/Escape handling
       below is reachable. The card's overlay buttons only fade with opacity, so they stay
       focusable and are what brings focus into the card in the first place. */
    .card:focus-within .variant-control,
    .variant-control.force-visible,
    :host([selected]) .variant-control {
      opacity: 1;
      visibility: visible;
    }
    .variant-control-label {
      flex-shrink: 0;
      font-size: 0.75rem;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .variant-trigger-wrap {
      position: relative;
      flex: 1;
      min-width: 0;
    }
    .variant-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 5px;
      width: 100%;
      padding: 5px 8px;
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius-sm, 6px);
      background: none;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      font-size: 0.75rem;
      font-weight: 500;
      font-family: var(--sfx-font-family, system-ui, sans-serif);
      cursor: pointer;
    }
    .variant-trigger:hover {
      border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
    }
    .variant-trigger:focus-visible {
      outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
      outline-offset: 1px;
    }
    .variant-trigger-label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .variant-trigger sfx-icon {
      flex-shrink: 0;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .variant-menu {
      position: absolute;
      z-index: 20;
      left: 0;
      right: 0;
      max-height: 240px;
      overflow-y: auto;
      overflow-x: hidden;
      background: var(--sfx-card, oklch(1 0 0));
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius, 8px);
      box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.15);
      padding: 4px;
    }
    .variant-menu.above {
      bottom: calc(100% + 6px);
    }
    .variant-menu.below {
      top: calc(100% + 6px);
    }
    .variant-menu-item {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      padding: 7px 8px;
      border: none;
      border-radius: var(--sfx-radius-sm, 6px);
      background: none;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      font-size: 0.8125rem;
      font-family: var(--sfx-font-family, system-ui, sans-serif);
      text-align: left;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
    }
    .variant-menu-item span {
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
    .variant-menu-item:hover,
    .variant-menu-item.focused {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .variant-menu-item:focus-visible {
      outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
      outline-offset: -2px;
    }
    .variant-menu-item.active {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      font-weight: 600;
    }
    .variant-menu-item .tick {
      width: 14px;
      flex-shrink: 0;
      visibility: hidden;
    }
    .variant-menu-item.active .tick {
      visibility: visible;
    }
    @media (prefers-reduced-motion: reduce) {
      :host {
        animation: none;
      }
      .overlay {
        transition: none;
      }
    }
  `;Ee([f({attribute:!1})],we.prototype,"t",2);Ee([f()],we.prototype,"locale",2);Ee([f({type:Object})],we.prototype,"asset",2);Ee([f({type:Number})],we.prototype,"index",2);Ee([f({type:Boolean,reflect:!0})],we.prototype,"selected",2);Ee([f({type:Boolean,reflect:!0})],we.prototype,"disabled",2);Ee([f({attribute:!1})],we.prototype,"permissionGate",2);Ee([f({type:Boolean})],we.prototype,"multiSelect",2);Ee([f({type:Boolean})],we.prototype,"showVariants",2);Ee([f({type:Array})],we.prototype,"variantOptions",2);Ee([f({type:String})],we.prototype,"selectedVariantName",2);Ee([f({type:Array})],we.prototype,"thumbnailMetadataFields",2);Ee([f({type:Object})],we.prototype,"regionalFilters",2);Ee([y()],we.prototype,"_variantMenuOpen",2);Ee([y()],we.prototype,"_variantMenuPos",2);Ee([y()],we.prototype,"_variantMenuFocusIndex",2);we=Ee([P("ap-asset-card")],we);var xf=Object.defineProperty,yf=Object.getOwnPropertyDescriptor,Oe=(t,e,s,i)=>{for(var r=i>1?void 0:i?yf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&xf(e,s,r),r};let $e=class extends T{constructor(){super(...arguments),this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this.index=0,this.selected=!1,this.disabled=!1,this.permissionGate=null,this._permission=new Sn(this,()=>{var t;return{gate:this.permissionGate,uuid:(t=this.asset)==null?void 0:t.uuid}}),this.multiSelect=!0,this.compactLevel=0,this.showVariants=!1,this.variantOptions=[],this.selectedVariantName="original",this._variantMenuOpen=!1,this._variantMenuPos="above",this._variantMenuFocusIndex=-1,this._outsideClickHandler=hl(()=>this._variantMenuOpen,()=>{var t;return(t=this.shadowRoot)==null?void 0:t.querySelector(".variant-control-wrap")},()=>this._setVariantMenuOpen(!1))}_setVariantMenuOpen(t){this._variantMenuOpen=t,this.style.zIndex=t?"30":"",t||(this._variantMenuFocusIndex=-1)}_focusVariantMenuItem(){var e;const t=(e=this.shadowRoot)==null?void 0:e.querySelectorAll(".variant-menu-item");t&&this._variantMenuFocusIndex>=0&&this._variantMenuFocusIndex<t.length&&t[this._variantMenuFocusIndex].focus()}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this._outsideClickHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this._outsideClickHandler)}_toggleVariantMenu(t){if(t.stopPropagation(),!this._variantMenuOpen){const e=t.currentTarget.getBoundingClientRect();this._variantMenuPos=Mr(e,this.variantOptions.length),this._variantMenuFocusIndex=Math.max(0,this.variantOptions.findIndex(s=>s.value===this.selectedVariantName))}this._setVariantMenuOpen(!this._variantMenuOpen)}_handleVariantTriggerKeydown(t){!this._variantMenuOpen&&(t.key==="ArrowDown"||t.key==="ArrowUp"||t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this._toggleVariantMenu(t),this.updateComplete.then(()=>this._focusVariantMenuItem()))}_handleVariantMenuKeydown(t){var e,s;switch(t.key){case"ArrowDown":t.preventDefault(),this._variantMenuFocusIndex=(this._variantMenuFocusIndex+1)%this.variantOptions.length,this._focusVariantMenuItem();break;case"ArrowUp":t.preventDefault(),this._variantMenuFocusIndex=(this._variantMenuFocusIndex-1+this.variantOptions.length)%this.variantOptions.length,this._focusVariantMenuItem();break;case"Enter":case" ":{t.preventDefault();const i=this.variantOptions[this._variantMenuFocusIndex];i&&this._selectVariant(t,i.value);break}case"Escape":t.preventDefault(),t.stopPropagation(),this._setVariantMenuOpen(!1),(s=(e=this.shadowRoot)==null?void 0:e.querySelector(".variant-btn"))==null||s.focus();break;case"Tab":this._setVariantMenuOpen(!1);break}}_selectVariant(t,e){var s,i;t.stopPropagation(),this._setVariantMenuOpen(!1),(i=(s=this.shadowRoot)==null?void 0:s.querySelector(".variant-btn"))==null||i.focus(),this.dispatchEvent(new CustomEvent("asset-variant-change",{detail:{uuid:this.asset.uuid,name:e,asset:this.asset,index:this.index},bubbles:!0}))}get _isImageAsset(){var t;return Gt(((t=this.asset)==null?void 0:t.type)??"")==="image"}_getGridColumns(){const t=[];this.multiSelect&&t.push("32px"),t.push("48px"),t.push("minmax(120px, 1fr)"),t.push("72px"),this.compactLevel<2&&t.push("100px"),this.compactLevel<1&&t.push("120px");const e=this.showVariants&&this.variantOptions.length>1;return t.push(e?"96px":"64px"),t.join(" ")}_handleSelect(t){if(t.composedPath().some(i=>i instanceof HTMLElement&&(i.classList.contains("check")||i.classList.contains("check-box")))){this.dispatchEvent(new CustomEvent("asset-select",{detail:{asset:this.asset,index:this.index,event:new MouseEvent("click",{ctrlKey:!0,metaKey:!0,shiftKey:t.shiftKey})},bubbles:!0}));return}this.dispatchEvent(new CustomEvent("asset-select",{detail:{asset:this.asset,index:this.index,event:t},bubbles:!0}))}_handlePreview(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("asset-preview",{detail:{asset:this.asset},bubbles:!0}))}_handleQuickSelect(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("asset-quick-select",{detail:{asset:this.asset},bubbles:!0}))}updated(t){super.updated(t),this.toggleAttribute("permission-blocked",this._permission.isDisabled),this.toggleAttribute("permission-checking",this._permission.isChecking)}render(){var u,p,g,v,b;const t=this.asset;if(!t)return d``;const s=Gt(t.type)==="video",i=((u=t.extension)==null?void 0:u.toLowerCase())==="pdf",r=!!((p=t.info)!=null&&p.thumbnail||(g=t.info)!=null&&g.image_thumbnail||(v=t.info)!=null&&v.preview),o=Fn(t.extension||"")||r;let a="";s?a=In(t):i?a=Wr(t):o&&(a=Mi(t,this._isImageAsset?this.selectedVariantName:void 0));const n=Ge(t.extension||""),l=Gr(t.extension||""),c=this._permission.tooltip,h=d`
      <div
        class="row"
        ${N({"grid-template-columns":this._getGridColumns()})}
        aria-disabled=${c?"true":m}
        aria-describedby=${c?"permission-tip":m}
        aria-busy=${this._permission.isChecking?"true":m}
        @click=${this._handleSelect}
      >
        ${c?d`<span id="permission-tip" class="sr-only">${c}</span>`:m}
        ${this.multiSelect?d`
              <div class="check">
                <div class="check-box">
                  <svg
                    class="check-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                </div>
              </div>
            `:m}
        <div class="thumb ${l&&a?"chess":""}">
          ${this._permission.isChecking?d`<div class="permission-checking">
                <sfx-spinner .size=${16}></sfx-spinner>
              </div>`:m}
          ${a?d`<img
                src=${a}
                alt=${t.name}
                class="${l?"transparent-asset":""}"
                loading="lazy"
                @error=${x=>{const k=x.target,_=Ge();k.src!==n&&k.src!==_?(k.src=n,k.classList.add("icon-fallback")):k.src!==_&&(k.src=_)}}
              />`:d`<img
                src=${n}
                alt=${t.name}
                class="icon-fallback"
                @error=${x=>{const k=x.target,_=Ge();k.src!==_&&(k.src=_)}}
              />`}
        </div>
        <div class="name" title=${t.name}>${t.name}</div>
        <div class="type">${Zr(t.extension)}</div>
        ${this.compactLevel<2?d`<div class="desc">${Jr(((b=t.size)==null?void 0:b.bytes)||0)}</div>`:m}
        ${this.compactLevel<1?d`<div class="date">${Bs(t.created_at||"",this.locale)}</div>`:m}
        <div class="actions ${this._variantMenuOpen?"force-visible":""}">
          <button
            class="icon-btn select-btn"
            @click=${this._handleQuickSelect}
            aria-label=${this.t("select","Select")}
            title=${this.t("select","Select")}
          >
            <sfx-icon name="select" .size=${16}></sfx-icon>
          </button>
          <button
            class="icon-btn"
            @click=${this._handlePreview}
            aria-label=${this.t("preview","Preview")}
            title=${this.t("preview","Preview")}
          >
            <sfx-icon name="preview" .size=${16}></sfx-icon>
          </button>
          ${this.showVariants&&this.variantOptions.length>1&&this._isImageAsset?(()=>{var k;const x=((k=this.variantOptions.find(_=>_.value===this.selectedVariantName))==null?void 0:k.label)??this.selectedVariantName;return d`
                  <div class="variant-control-wrap">
                    <button
                      class="icon-btn variant-btn"
                      @click=${this._toggleVariantMenu}
                      @keydown=${this._handleVariantTriggerKeydown}
                      aria-label=${`${this.t("insertAs","Insert as")}: ${x}`}
                      title=${`${this.t("insertAs","Insert as")}: ${x}`}
                      aria-haspopup="listbox"
                      aria-expanded=${this._variantMenuOpen}
                    >
                      <sfx-icon name="component" .size=${16}></sfx-icon>
                    </button>
                    ${this._variantMenuOpen?d`
                          <div
                            class="variant-menu ${this._variantMenuPos}"
                            role="listbox"
                            @keydown=${this._handleVariantMenuKeydown}
                            @click=${_=>_.stopPropagation()}
                          >
                            ${this.variantOptions.map((_,D)=>d`
                                <button
                                  class="variant-menu-item ${_.value===this.selectedVariantName?"active":""} ${D===this._variantMenuFocusIndex?"focused":""}"
                                  role="option"
                                  aria-selected=${_.value===this.selectedVariantName}
                                  @click=${A=>this._selectVariant(A,_.value)}
                                  @mouseenter=${()=>{this._variantMenuFocusIndex=D}}
                                >
                                  <svg
                                    class="tick"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="3"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  >
                                    <path d="M20 6 9 17l-5-5"></path>
                                  </svg>
                                  <span>${_.label}</span>
                                </button>
                              `)}
                          </div>
                        `:m}
                  </div>
                `})():m}
        </div>
      </div>
    `;return this.permissionGate?d`<sfx-tooltip class="permission-tooltip" floating multiline .text=${c}
          >${h}</sfx-tooltip
        >`:h}};$e.styles=E`
    :host {
      display: block;
    }
    .row {
      display: grid;
      gap: 12px;
      padding: 8px 12px;
      align-items: center;
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      cursor: pointer;
      user-select: none;
      -webkit-user-drag: none;
      transition: background 100ms;
    }
    .row:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    :host([selected]) .row {
      background: var(--sfx-selection-bg, oklch(0.578 0.198 268.129 / 0.08));
    }
    :host([limit-locked]) {
      opacity: 0.4;
      cursor: not-allowed;
    }
    /* \`assetPermissions\`: blocked / failed check — the disabled look, but hover still shows the
       tooltip and a click still reaches the picker (it shows the tooltip or retries the check) */
    :host([permission-blocked]) {
      opacity: 0.4;
      cursor: not-allowed;
    }
    :host([permission-blocked]) .select-btn {
      visibility: hidden;
    }
    :host([permission-blocked]) .check-box {
      background: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .permission-checking {
      position: absolute;
      inset: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      background: oklch(1 0 0 / 0.6);
      pointer-events: none;
    }
    sfx-tooltip.permission-tooltip {
      display: block;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
    :host([disabled]) {
      opacity: 0.4;
      cursor: not-allowed;
      pointer-events: none;
    }
    :host([disabled]) .check-box {
      background: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    :host([disabled]) .check-icon {
      display: block;
    }
    .thumb {
      position: relative;
      width: 40px;
      height: 40px;
      border-radius: 4px;
      overflow: hidden;
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      -webkit-user-drag: none;
    }
    .thumb img.transparent-asset {
      padding: 4px;
    }
    .thumb img.icon-fallback {
      object-fit: scale-down;
      padding: 4px;
    }
    .name {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .type {
      font-size: 0.8125rem;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .desc,
    .date {
      font-size: 0.8125rem;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .actions {
      display: flex;
      gap: 4px;
      opacity: 0;
      transition: opacity 100ms;
    }
    .row:hover .actions,
    .actions.force-visible,
    :host([selected]) .actions {
      opacity: 1;
    }
    .icon-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border: none;
      border-radius: 4px;
      background: none;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      cursor: pointer;
    }
    .icon-btn:hover {
      background: var(--sfx-background, oklch(1 0 0));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .icon-btn.select-btn {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .variant-control-wrap {
      position: relative;
    }
    .icon-btn.variant-btn[aria-expanded='true'] {
      background: var(--sfx-background, oklch(1 0 0));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .variant-menu {
      position: absolute;
      z-index: 20;
      right: 0;
      min-width: 200px;
      max-width: 260px;
      max-height: 240px;
      overflow-y: auto;
      overflow-x: hidden;
      background: var(--sfx-card, oklch(1 0 0));
      border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-radius: var(--sfx-radius, 8px);
      box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.15);
      padding: 4px;
    }
    .variant-menu.above {
      bottom: calc(100% + 6px);
    }
    .variant-menu.below {
      top: calc(100% + 6px);
    }
    .variant-menu-item {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      padding: 7px 8px;
      border: none;
      border-radius: var(--sfx-radius-sm, 6px);
      background: none;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      font-size: 0.8125rem;
      font-family: var(--sfx-font-family, system-ui, sans-serif);
      text-align: left;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
    }
    .variant-menu-item span {
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
    .variant-menu-item:hover,
    .variant-menu-item.focused {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .variant-menu-item:focus-visible {
      outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
      outline-offset: -2px;
    }
    .variant-menu-item.active {
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      font-weight: 600;
    }
    .variant-menu-item .tick {
      width: 14px;
      flex-shrink: 0;
      visibility: hidden;
    }
    .variant-menu-item.active .tick {
      visibility: visible;
    }
    .thumb.chess {
      background-image: conic-gradient(
        var(--sfx-chess-a, #f0f0f0) 25%,
        var(--sfx-chess-b, #fff) 25% 50%,
        var(--sfx-chess-a, #f0f0f0) 50% 75%,
        var(--sfx-chess-b, #fff) 75%
      );
      background-size: 12px 12px;
    }
    .check {
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .check-box {
      box-sizing: border-box;
      width: 22px;
      height: 22px;
      border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 150ms;
      background: var(--sfx-background, oklch(1 0 0));
    }
    .check:hover .check-box {
      border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
    }
    :host([selected]) .check-box {
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .check-icon {
      display: none;
      color: var(--sfx-primary-foreground, oklch(1 0 0));
    }
    :host([selected]) .check-icon {
      display: block;
    }
  `;Oe([f({attribute:!1})],$e.prototype,"t",2);Oe([f()],$e.prototype,"locale",2);Oe([f({type:Object})],$e.prototype,"asset",2);Oe([f({type:Number})],$e.prototype,"index",2);Oe([f({type:Boolean,reflect:!0})],$e.prototype,"selected",2);Oe([f({type:Boolean,reflect:!0})],$e.prototype,"disabled",2);Oe([f({attribute:!1})],$e.prototype,"permissionGate",2);Oe([f({type:Boolean})],$e.prototype,"multiSelect",2);Oe([f({type:Number})],$e.prototype,"compactLevel",2);Oe([f({type:Boolean})],$e.prototype,"showVariants",2);Oe([f({type:Array})],$e.prototype,"variantOptions",2);Oe([f({type:String})],$e.prototype,"selectedVariantName",2);Oe([y()],$e.prototype,"_variantMenuOpen",2);Oe([y()],$e.prototype,"_variantMenuPos",2);Oe([y()],$e.prototype,"_variantMenuFocusIndex",2);$e=Oe([P("ap-asset-row")],$e);var wf=Object.defineProperty,$f=Object.getOwnPropertyDescriptor,Dt=(t,e,s,i)=>{for(var r=i>1?void 0:i?$f(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&wf(e,s,r),r};let at=class extends T{constructor(){super(...arguments),this.previews=[],this.selected=!1,this.disabled=!1,this.selectable=!1,this.multiSelect=!0,this.index=0}_handleClick(t){if(!this.selectable){this._handleOpen();return}if(t.composedPath().some(i=>i instanceof HTMLElement&&(i.classList.contains("check")||i.classList.contains("check-box")))){t.stopPropagation(),this.dispatchEvent(new CustomEvent("folder-select",{detail:{folder:this.folder,index:this.index,event:new MouseEvent("click",{ctrlKey:!0,metaKey:!0,shiftKey:t.shiftKey})},bubbles:!0,composed:!0}));return}this._handleOpen()}_handleOpen(){this.dispatchEvent(new CustomEvent("folder-open",{detail:{folder:this.folder},bubbles:!0,composed:!0}))}_getPreviewUrl(t){return Dn(t,"200")}_renderPreviewImg(t){const e=Tn(t.file_type),s=this._getPreviewUrl(t),i=Ge(Hr(t.file_type)),r=Ge();return d`<div class="preview-slot ${e?"icon-bg":""}">
      <img
        class="preview-img ${e?"icon-mode":""}"
        src="${s||i}"
        alt=""
        loading="lazy"
        @error=${o=>{const a=o.target,n=a.parentElement;a.src!==i&&a.src!==r?(a.src=i,a.classList.add("icon-mode"),n==null||n.classList.add("icon-bg")):a.src!==r&&(a.src=r,a.classList.add("icon-mode"),n==null||n.classList.add("icon-bg"))}}
        @load=${o=>{const a=o.target,n=a.parentElement;a.src.includes("assets/file-types")&&(a.classList.add("icon-mode"),n==null||n.classList.add("icon-bg"))}}
      />
    </div>`}_renderPreviews(){if(this.previews.length===0)return d`<div class="empty-preview"><sfx-icon name="inbox" .size=${64}></sfx-icon></div>`;const t=this.previews.slice(0,3);return t.length===1?d`<div class="preview-left">${this._renderPreviewImg(t[0])}</div>`:d`
      <div class="preview-grid">
        <div class="preview-left">${this._renderPreviewImg(t[0])}</div>
        <div class="preview-right">
          <div class="preview-right-item">${this._renderPreviewImg(t[1])}</div>
          ${t[2]?d`<div class="preview-right-item">${this._renderPreviewImg(t[2])}</div>`:m}
        </div>
      </div>
    `}render(){var r,o;const t=this.folder;if(!t)return d``;const e=((r=t.count)==null?void 0:r.files_direct)??0,i=(((o=t.count)==null?void 0:o.files_recursive)??0)-e;return d`
      <div class="card" @click=${this._handleClick}>
        <!-- Folder shape background -->
        <svg class="folder-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M 3,0 L 30,0 L 43.5,0 Q 45,0 46.5,3 L 51,12 L 97,12 Q 100,12 100,15 L 100,97 Q 100,100 97,100 L 3,100 Q 0,100 0,97 L 0,3 Q 0,0 3,0 Z"
            rx="3"
            ry="3"
          />
        </svg>
        ${this.selectable&&this.multiSelect?d`
              <div class="check">
                <div class="check-box">
                  <svg
                    class="check-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                </div>
              </div>
            `:m}
        <div class="card-content">
          <div class="preview-container">
            <div class="preview-overlay"></div>
            ${this._renderPreviews()}
          </div>
          <div class="info">
            <div class="name" title=${t.name}>${t.name}</div>
            <div class="counts">
              <span>${e} asset${e!==1?"s":""}</span>
              ${i>0?d`<span>${i} sub-asset${i!==1?"s":""}</span>`:m}
            </div>
          </div>
        </div>
      </div>
    `}};at.styles=[Ke,E`
      :host {
        display: block;
      }
      .card {
        position: relative;
        cursor: pointer;
        transition: filter 150ms;
      }
      :host([selected]) .card {
        filter: drop-shadow(2px 0 0 var(--sfx-primary, oklch(0.578 0.198 268.129)))
          drop-shadow(-2px 0 0 var(--sfx-primary, oklch(0.578 0.198 268.129)))
          drop-shadow(0 2px 0 var(--sfx-primary, oklch(0.578 0.198 268.129)))
          drop-shadow(0 -2px 0 var(--sfx-primary, oklch(0.578 0.198 268.129)));
      }
      /* Folder shape SVG fills card */
      .folder-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .folder-svg path {
        fill: var(--sfx-folder-bg, #e3e8ed);
      }
      .preview-overlay {
        position: absolute;
        inset: 0;
        z-index: 2;
        background: rgba(0, 0, 0, 0.4);
        border-radius: 4px;
        opacity: 0;
        transition: opacity 150ms;
        pointer-events: none;
      }
      .card:hover {
        filter: drop-shadow(0 4px 12px rgb(0 0 0 / 0.08));
      }
      :host([selected]) .card:hover {
        filter: drop-shadow(2px 0 0 var(--sfx-primary, oklch(0.578 0.198 268.129)))
          drop-shadow(-2px 0 0 var(--sfx-primary, oklch(0.578 0.198 268.129)))
          drop-shadow(0 2px 0 var(--sfx-primary, oklch(0.578 0.198 268.129)))
          drop-shadow(0 -2px 0 var(--sfx-primary, oklch(0.578 0.198 268.129)))
          drop-shadow(0 4px 12px rgb(0 0 0 / 0.08));
      }
      :host([disabled]) {
        opacity: 0.4;
        cursor: not-allowed;
        pointer-events: none;
      }
      :host([disabled]) .check-box {
        background: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      :host([disabled]) .check-icon {
        display: block;
      }
      .card:hover .preview-overlay {
        opacity: 1;
      }
      .card-content {
        position: relative;
        z-index: 1;
        padding: 12% 3.5% 12px;
        display: flex;
        flex-direction: column;
      }
      .preview-container {
        position: relative;
        aspect-ratio: 16/9;
        display: flex;
        overflow: hidden;
        border-radius: 4px;
      }
      .preview-grid {
        display: flex;
        width: 100%;
        height: 100%;
        gap: 6px;
      }
      .preview-left {
        flex: 1;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
        border-radius: 4px;
      }
      .preview-right {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .preview-right-item {
        flex: 1;
        min-height: 0;
        overflow: hidden;
        border-radius: 4px;
      }
      .preview-left > .preview-slot,
      .preview-right-item > .preview-slot {
        width: 100%;
        height: 100%;
        overflow: hidden;
        border-radius: 4px;
      }
      .preview-slot {
        display: flex;
        position: relative;
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .preview-slot.icon-bg {
        background: var(--sfx-card, oklch(1 0 0));
      }
      .preview-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
      }
      .preview-img.icon-mode {
        object-fit: contain;
        padding: 8px;
      }
      .empty-preview {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        border-radius: 4px;
        color: var(--sfx-input, oklch(0.871 0.016 241.798));
      }
      .info {
        flex-shrink: 0;
        padding-top: 8px;
      }
      .name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 400;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .counts {
        display: flex;
        justify-content: space-between;
        font-size: 0.75rem;
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        margin-top: 6px;
      }
      .check {
        position: absolute;
        top: 8px;
        left: 8px;
        z-index: 3;
        cursor: pointer;
      }
      .check-box {
        width: 22px;
        height: 22px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 150ms;
        background: var(--sfx-background, oklch(1 0 0));
      }
      .check:hover .check-box {
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      :host([selected]) .check-box {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .check-icon {
        display: none;
        color: var(--sfx-primary-foreground, oklch(1 0 0));
      }
      :host([selected]) .check-icon {
        display: block;
      }
    `];Dt([f({type:Object})],at.prototype,"folder",2);Dt([f({type:Array})],at.prototype,"previews",2);Dt([f({type:Boolean,reflect:!0})],at.prototype,"selected",2);Dt([f({type:Boolean,reflect:!0})],at.prototype,"disabled",2);Dt([f({type:Boolean})],at.prototype,"selectable",2);Dt([f({type:Boolean})],at.prototype,"multiSelect",2);Dt([f({type:Number})],at.prototype,"index",2);at=Dt([P("ap-folder-card")],at);var kf=Object.defineProperty,Sf=Object.getOwnPropertyDescriptor,dt=(t,e,s,i)=>{for(var r=i>1?void 0:i?Sf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&kf(e,s,r),r};let Ye=class extends T{constructor(){super(...arguments),this.previews=[],this.selected=!1,this.disabled=!1,this.selectable=!1,this.locale="en",this.multiSelect=!0,this.index=0,this.compactLevel=0}_getGridColumns(){const t=[];return this.multiSelect&&t.push("32px"),t.push("48px"),t.push("minmax(120px, 1fr)"),t.push("72px"),this.compactLevel<2&&t.push("100px"),this.compactLevel<1&&t.push("120px"),t.push("64px"),t.join(" ")}_renderPreviewImg(t){const e=Tn(t.file_type),s=Dn(t,"80"),i=Ge(Hr(t.file_type)),r=Ge();return d`<div class="preview-slot ${e?"icon-bg":""}">
      <img
        class="preview-img ${e?"icon-mode":""}"
        src="${s||i}"
        alt=""
        loading="lazy"
        @error=${o=>{const a=o.target,n=a.parentElement;a.src!==i&&a.src!==r?(a.src=i,a.classList.add("icon-mode"),n==null||n.classList.add("icon-bg")):a.src!==r&&(a.src=r,a.classList.add("icon-mode"),n==null||n.classList.add("icon-bg"))}}
      />
    </div>`}_renderThumb(){const t=d`
      <svg class="folder-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          d="M 3,0 L 30,0 L 43.5,0 Q 45,0 46.5,3 L 51,12 L 97,12 Q 100,12 100,15 L 100,97 Q 100,100 97,100 L 3,100 Q 0,100 0,97 L 0,3 Q 0,0 3,0 Z"
        />
      </svg>
    `,e=this.previews.slice(0,2);return d`
      ${t}
      <div class="preview-area">
        ${e.length>0?e.map(s=>this._renderPreviewImg(s)):d`<div class="empty-preview">
              <sfx-icon name="inbox" .size=${14}></sfx-icon>
            </div>`}
      </div>
    `}_handleClick(t){if(!this.selectable){this._handleOpen();return}if(t.composedPath().some(i=>i instanceof HTMLElement&&(i.classList.contains("check")||i.classList.contains("check-box")))){t.stopPropagation(),this.dispatchEvent(new CustomEvent("folder-select",{detail:{folder:this.folder,index:this.index,event:new MouseEvent("click",{ctrlKey:!0,metaKey:!0,shiftKey:t.shiftKey})},bubbles:!0,composed:!0}));return}this._handleOpen()}_handleOpen(){this.dispatchEvent(new CustomEvent("folder-open",{detail:{folder:this.folder},bubbles:!0,composed:!0}))}render(){var e,s;const t=this.folder;return t?d`
      <div
        class="row"
        ${N({"grid-template-columns":this._getGridColumns()})}
        @click=${this._handleClick}
      >
        ${this.multiSelect?this.selectable?d` <div class="check">
                <div class="check-box">
                  <svg
                    class="check-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                </div>
              </div>`:d`<div></div>`:m}
        <div class="thumb">${this._renderThumb()}</div>
        <div class="name">${t.name}</div>
        <div class="meta">Folder</div>
        ${this.compactLevel<2?d`<div class="meta">
              ${((e=t.count)==null?void 0:e.files_recursive)??((s=t.count)==null?void 0:s.files_direct)??0} items
            </div>`:m}
        ${this.compactLevel<1?d`<div class="meta">
              ${Bs(t.modified_at||t.updated_at||"",this.locale)}
            </div>`:m}
        <div></div>
      </div>
    `:d``}};Ye.styles=E`
    :host {
      display: block;
    }
    .row {
      display: grid;
      gap: 12px;
      padding: 8px 12px;
      align-items: center;
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      cursor: pointer;
      transition: background 100ms;
    }
    .row:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    :host([selected]) .row {
      background: var(--sfx-selection-bg, oklch(0.578 0.198 268.129 / 0.08));
    }
    :host([disabled]) {
      opacity: 0.4;
      cursor: not-allowed;
      pointer-events: none;
    }
    :host([disabled]) .check-box {
      background: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    :host([disabled]) .check-icon {
      display: block;
    }
    .thumb {
      width: 40px;
      height: 36px;
      position: relative;
      flex-shrink: 0;
    }
    .folder-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .preview-area {
      position: absolute;
      top: 30%;
      left: 4%;
      right: 4%;
      bottom: 8%;
      overflow: hidden;
      border-radius: 1.5px;
      display: flex;
      gap: 1px;
    }
    .preview-slot {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .preview-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .preview-img.icon-mode {
      object-fit: contain;
      padding: 2px;
    }
    .empty-preview {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      color: var(--sfx-input, oklch(0.871 0.016 241.798));
    }
    .folder-svg path {
      fill: var(--sfx-folder-bg, #e3e8ed);
    }
    .preview-slot.icon-bg {
      background: var(--sfx-card, oklch(1 0 0));
    }
    .name {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .meta {
      font-size: 0.8125rem;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .check {
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .check-box {
      width: 22px;
      height: 22px;
      border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 150ms;
      background: var(--sfx-background, oklch(1 0 0));
    }
    .check:hover .check-box {
      border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
    }
    :host([selected]) .check-box {
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .check-icon {
      display: none;
      color: var(--sfx-primary-foreground, oklch(1 0 0));
    }
    :host([selected]) .check-icon {
      display: block;
    }
  `;dt([f({type:Object})],Ye.prototype,"folder",2);dt([f({type:Array})],Ye.prototype,"previews",2);dt([f({type:Boolean,reflect:!0})],Ye.prototype,"selected",2);dt([f({type:Boolean,reflect:!0})],Ye.prototype,"disabled",2);dt([f({type:Boolean})],Ye.prototype,"selectable",2);dt([f()],Ye.prototype,"locale",2);dt([f({type:Boolean})],Ye.prototype,"multiSelect",2);dt([f({type:Number})],Ye.prototype,"index",2);dt([f({type:Number})],Ye.prototype,"compactLevel",2);Ye=dt([P("ap-folder-row")],Ye);var Cf=Object.defineProperty,Af=Object.getOwnPropertyDescriptor,oo=(t,e,s,i)=>{for(var r=i>1?void 0:i?Af(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Cf(e,s,r),r};let qs=class extends T{constructor(){super(...arguments),this.index=0}_handleClick(){this.dispatchEvent(new CustomEvent("label-open",{detail:{label:this.label},bubbles:!0,composed:!0}))}render(){const t=this.label;if(!t)return d``;const e=t.assets_count??0,s=t.color||"#94a3b8";return d`
      <div class="card" @click=${this._handleClick}>
        <div
          class="icon-wrapper"
          ${N({background:`color-mix(in srgb, ${s} 10%, transparent)`})}
        >
          <sfx-icon name="tag" .size=${18} ${N({color:s})}></sfx-icon>
        </div>
        <div class="info">
          <div class="name" title=${t.name}>${t.name}</div>
          <div class="count">${e} asset${e!==1?"s":""}</div>
        </div>
      </div>
    `}};qs.styles=[Ke,E`
      :host {
        display: block;
      }
      .card {
        position: relative;
        cursor: pointer;
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        padding: 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        transition:
          box-shadow 150ms,
          border-color 150ms,
          background 150ms;
        background: var(--sfx-card, oklch(1 0 0));
        overflow: hidden;
      }
      .card:hover {
        box-shadow: 0 4px 12px rgb(0 0 0 / 0.08);
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      .icon-wrapper {
        width: 36px;
        height: 36px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .info {
        min-width: 0;
        flex: 1;
      }
      .name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .count {
        font-size: 0.75rem;
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        margin-top: 2px;
      }
    `];oo([f({type:Object})],qs.prototype,"label",2);oo([f({type:Number})],qs.prototype,"index",2);qs=oo([P("ap-label-card")],qs);var Ef=Object.defineProperty,Ff=Object.getOwnPropertyDescriptor,ao=(t,e,s,i)=>{for(var r=i>1?void 0:i?Ff(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Ef(e,s,r),r};let Hs=class extends T{constructor(){super(...arguments),this.index=0}_handleClick(){this.dispatchEvent(new CustomEvent("label-open",{detail:{label:this.label},bubbles:!0,composed:!0}))}render(){const t=this.label;if(!t)return d``;const e=t.assets_count??0,s=t.color||"#94a3b8";return d`
      <div class="row" @click=${this._handleClick}>
        <div
          class="icon-wrapper"
          ${N({background:`color-mix(in srgb, ${s} 10%, transparent)`})}
        >
          <sfx-icon name="tag" .size=${16} ${N({color:s})}></sfx-icon>
        </div>
        <div class="name" title=${t.name}>${t.name}</div>
        <div class="count">${e} asset${e!==1?"s":""}</div>
      </div>
    `}};Hs.styles=E`
    :host {
      display: block;
    }
    .row {
      display: grid;
      grid-template-columns: 40px minmax(120px, 1fr) 100px;
      gap: 12px;
      padding: 8px 12px;
      align-items: center;
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      cursor: pointer;
      transition: background 100ms;
    }
    .row:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .icon-wrapper {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      justify-self: center;
    }
    .name {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .count {
      font-size: 0.8125rem;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      white-space: nowrap;
      text-align: right;
    }
  `;ao([f({type:Object})],Hs.prototype,"label",2);ao([f({type:Number})],Hs.prototype,"index",2);Hs=ao([P("ap-label-row")],Hs);var Tf=Object.defineProperty,Of=Object.getOwnPropertyDescriptor,no=(t,e,s,i)=>{for(var r=i>1?void 0:i?Of(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Tf(e,s,r),r};let Gs=class extends T{constructor(){super(...arguments),this.index=0}connectedCallback(){super.connectedCallback(),this.style.setProperty("--sfx-stagger-index",String(this.index))}updated(t){t.has("index")&&this.style.setProperty("--sfx-stagger-index",String(this.index))}_handleClick(){this.dispatchEvent(new CustomEvent("collection-open",{detail:{collection:this.collection},bubbles:!0,composed:!0}))}render(){const t=this.collection;return t?d`
      <div class="card" @click=${this._handleClick}>
        <div class="icon-wrapper">
          <sfx-icon name="layout-grid" .size=${22}></sfx-icon>
        </div>
        <div class="info">
          <div class="name" title=${t.title}>${t.title}</div>
        </div>
        <div class="chevron">
          <sfx-icon name="chevron-right" .size=${16}></sfx-icon>
        </div>
      </div>
    `:d``}};Gs.styles=[Ke,E`
      @keyframes ap-card-in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      :host {
        display: block;
        animation: ap-card-in 300ms ease-out both;
        animation-delay: calc(var(--sfx-stagger-index, 0) * 50ms);
      }
      .card {
        position: relative;
        cursor: pointer;
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        padding: 16px;
        display: flex;
        align-items: center;
        gap: 14px;
        transition:
          box-shadow 150ms,
          border-color 150ms;
        background: var(--sfx-card, oklch(1 0 0));
      }
      .card:hover {
        box-shadow: 0 4px 12px rgb(0 0 0 / 0.08);
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      .card:hover .chevron {
        opacity: 1;
      }
      .icon-wrapper {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: linear-gradient(
          135deg,
          var(--sfx-primary-20, oklch(0.578 0.198 268.129 / 0.2)),
          var(--sfx-accent, oklch(0.578 0.198 268.129 / 0.07))
        );
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .info {
        min-width: 0;
        flex: 1;
      }
      .name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .chevron {
        flex-shrink: 0;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        opacity: 0.5;
        transition: opacity 150ms;
      }
    `];no([f({type:Object})],Gs.prototype,"collection",2);no([f({type:Number})],Gs.prototype,"index",2);Gs=no([P("ap-collection-card")],Gs);var Lf=Object.defineProperty,Pf=Object.getOwnPropertyDescriptor,Yi=(t,e,s,i)=>{for(var r=i>1?void 0:i?Pf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Lf(e,s,r),r};let fs=class extends T{constructor(){super(...arguments),this.index=0,this.locale="en"}_formatDate(t){return t?Bs(t,this.locale):""}_handleClick(){this.dispatchEvent(new CustomEvent("collection-open",{detail:{collection:this.collection},bubbles:!0,composed:!0}))}render(){const t=this.collection;return t?d`
      <div class="row" @click=${this._handleClick}>
        <div class="icon-wrapper">
          <sfx-icon name="layout-grid" .size=${16}></sfx-icon>
        </div>
        <div class="name" title=${t.title}>${t.title}</div>
        <div class="date">${this._formatDate(t.updated_at)}</div>
        <div class="chevron">
          <sfx-icon name="chevron-right" .size=${16}></sfx-icon>
        </div>
      </div>
    `:d``}};fs.styles=E`
    :host {
      display: block;
    }
    .row {
      display: grid;
      grid-template-columns: 40px minmax(120px, 1fr) 100px 24px;
      gap: 12px;
      padding: 10px 12px;
      align-items: center;
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      cursor: pointer;
      transition: background 100ms;
    }
    .row:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .row:hover .chevron {
      opacity: 1;
    }
    .icon-wrapper {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: linear-gradient(
        135deg,
        var(--sfx-primary-20, oklch(0.578 0.198 268.129 / 0.2)),
        var(--sfx-accent, oklch(0.578 0.198 268.129 / 0.07))
      );
      display: flex;
      align-items: center;
      justify-content: center;
      justify-self: center;
      color: var(--sfx-primary, oklch(0.578 0.198 268.129));
    }
    .name {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .date {
      font-size: 0.75rem;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      white-space: nowrap;
      text-align: right;
    }
    .chevron {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      justify-self: end;
      opacity: 0.5;
      transition: opacity 150ms;
    }
  `;Yi([f({type:Object})],fs.prototype,"collection",2);Yi([f({type:Number})],fs.prototype,"index",2);Yi([f()],fs.prototype,"locale",2);fs=Yi([P("ap-collection-row")],fs);var Mf=Object.defineProperty,If=Object.getOwnPropertyDescriptor,lo=(t,e,s,i)=>{for(var r=i>1?void 0:i?If(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Mf(e,s,r),r};let Ys=class extends T{constructor(){super(...arguments),this.index=0}connectedCallback(){super.connectedCallback(),this.style.setProperty("--sfx-stagger-index",String(this.index))}updated(t){t.has("index")&&this.style.setProperty("--sfx-stagger-index",String(this.index))}_handleClick(){this.dispatchEvent(new CustomEvent("collection-folder-open",{detail:{folder:this.folder},bubbles:!0,composed:!0}))}render(){const t=this.folder;return t?d`
      <div class="card" @click=${this._handleClick}>
        <div class="icon-wrapper">
          <sfx-icon name="folder" .size=${22}></sfx-icon>
        </div>
        <div class="info">
          <div class="name" title=${t.name}>${t.name}</div>
        </div>
        <div class="chevron">
          <sfx-icon name="chevron-right" .size=${16}></sfx-icon>
        </div>
      </div>
    `:d``}};Ys.styles=[Ke,E`
      @keyframes ap-card-in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      :host {
        display: block;
        animation: ap-card-in 300ms ease-out both;
        animation-delay: calc(var(--sfx-stagger-index, 0) * 50ms);
      }
      .card {
        position: relative;
        cursor: pointer;
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        padding: 16px;
        display: flex;
        align-items: center;
        gap: 14px;
        transition:
          box-shadow 150ms,
          border-color 150ms;
        background: var(--sfx-card, oklch(1 0 0));
      }
      .card:hover {
        box-shadow: 0 4px 12px rgb(0 0 0 / 0.08);
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      .card:hover .chevron {
        opacity: 1;
      }
      .icon-wrapper {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      }
      .info {
        min-width: 0;
        flex: 1;
      }
      .name {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .chevron {
        flex-shrink: 0;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        opacity: 0.5;
        transition: opacity 150ms;
      }
    `];lo([f({type:Object})],Ys.prototype,"folder",2);lo([f({type:Number})],Ys.prototype,"index",2);Ys=lo([P("ap-collection-folder-card")],Ys);var Df=Object.defineProperty,Rf=Object.getOwnPropertyDescriptor,co=(t,e,s,i)=>{for(var r=i>1?void 0:i?Rf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Df(e,s,r),r};let Qs=class extends T{constructor(){super(...arguments),this.index=0}_handleClick(){this.dispatchEvent(new CustomEvent("collection-folder-open",{detail:{folder:this.folder},bubbles:!0,composed:!0}))}render(){const t=this.folder;return t?d`
      <div class="row" @click=${this._handleClick}>
        <div class="icon-wrapper">
          <sfx-icon name="folder" .size=${16}></sfx-icon>
        </div>
        <div class="name" title=${t.name}>${t.name}</div>
        <div class="chevron">
          <sfx-icon name="chevron-right" .size=${16}></sfx-icon>
        </div>
      </div>
    `:d``}};Qs.styles=E`
    :host {
      display: block;
    }
    .row {
      display: grid;
      grid-template-columns: 40px minmax(120px, 1fr) 24px;
      gap: 12px;
      padding: 10px 12px;
      align-items: center;
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      cursor: pointer;
      transition: background 100ms;
    }
    .row:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .row:hover .chevron {
      opacity: 1;
    }
    .icon-wrapper {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      display: flex;
      align-items: center;
      justify-content: center;
      justify-self: center;
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
    }
    .name {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .chevron {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      justify-self: end;
      opacity: 0.5;
      transition: opacity 150ms;
    }
  `;co([f({type:Object})],Qs.prototype,"folder",2);co([f({type:Number})],Qs.prototype,"index",2);Qs=co([P("ap-collection-folder-row")],Qs);var zf=Object.defineProperty,Nf=Object.getOwnPropertyDescriptor,ws=(t,e,s,i)=>{for(var r=i>1?void 0:i?Nf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&zf(e,s,r),r};let Pt=class extends T{constructor(){super(...arguments),this.t=(t,e)=>typeof e=="string"?e:t,this.variant="grid",this.gridSize="normal",this.multiSelect=!0,this.folderCount=0}render(){if(this.variant==="grid"){const a=this.gridSize==="large"?"280px":"220px";return d`
        <div class="grid-skeleton" ${N({"--sfx-grid-min-col":String(a)})}>
          ${Array.from({length:18},()=>d`<div class="card-skel">
                <div class="skeleton card-skel-thumb"></div>
                <div class="card-skel-info">
                  <div class="skeleton card-skel-name"></div>
                  <div class="skeleton card-skel-meta"></div>
                </div>
              </div>`)}
        </div>
      `}const t=[];this.multiSelect&&t.push("32px"),t.push("48px","minmax(120px, 1fr)","72px","100px","120px","36px");const e=t.join(" "),s=d`
      <div class="row-skel" ${N({"grid-template-columns":e})}>
        ${this.multiSelect?d`<div class="row-skel-check-wrap"><div class="skeleton row-skel-check"></div></div>`:""}
        <div class="row-skel-folder-thumb">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M 3,0 L 30,0 L 43.5,0 Q 45,0 46.5,3 L 51,12 L 97,12 Q 100,12 100,15 L 100,97 Q 100,100 97,100 L 3,100 Q 0,100 0,97 L 0,3 Q 0,0 3,0 Z"
            />
          </svg>
        </div>
        <div class="skeleton row-skel-name row-skel-folder-name"></div>
        <div class="skeleton row-skel-type"></div>
        <div class="skeleton row-skel-size"></div>
        <div class="skeleton row-skel-date"></div>
        <div></div>
      </div>
    `,i=a=>d`
      <div class="row-skel" ${N({"grid-template-columns":e})}>
        ${this.multiSelect?d`<div class="row-skel-check-wrap"><div class="skeleton row-skel-check"></div></div>`:""}
        <div class="skeleton row-skel-thumb"></div>
        <div class="skeleton row-skel-name" ${N({width:a})}></div>
        <div class="skeleton row-skel-type"></div>
        <div class="skeleton row-skel-size"></div>
        <div class="skeleton row-skel-date"></div>
        <div></div>
      </div>
    `,r=["70%","55%","80%","45%","65%","50%","75%","60%","85%","40%","72%","58%"],o=12-this.folderCount;return d`
      <div class="list-header" ${N({"grid-template-columns":e})}>
        ${this.multiSelect?d`<div class="header-check-wrap"><div class="header-check-box"></div></div>`:""}
        <span></span>
        <span>${this.t("name","Name")}</span>
        <span>${this.t("type","Type")}</span>
        <span>${this.t("size","Size")}</span>
        <span>${this.t("date","Date")}</span>
        <span></span>
      </div>
      ${Array.from({length:this.folderCount},()=>s)}
      ${Array.from({length:o},(a,n)=>i(r[n%r.length]))}
    `}};Pt.styles=E`
    :host {
      display: block;
      padding: 0 20px 16px;
    }
    .skeleton {
      background: linear-gradient(
        90deg,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 25%,
        #e8e8ea 50%,
        var(--sfx-muted, oklch(0.974 0.006 239.819)) 75%
      );
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: var(--sfx-radius, 8px);
    }
    @keyframes shimmer {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }
    .grid-skeleton {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(var(--sfx-grid-min-col, 220px), 1fr));
      gap: 24px;
    }
    .card-skel {
      border-radius: var(--sfx-radius, 8px);
      overflow: hidden;
    }
    .card-skel-thumb {
      aspect-ratio: 6/4;
    }
    .card-skel-info {
      padding: 10px 12px;
    }
    .card-skel-name {
      height: 14px;
      width: 70%;
      border-radius: 4px;
    }
    .card-skel-meta {
      height: 12px;
      width: 50%;
      border-radius: 4px;
      margin-top: 6px;
    }
    .row-skel {
      display: grid;
      gap: 12px;
      padding: 8px 12px;
      align-items: center;
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
    }
    .row-skel-check-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .row-skel-check {
      width: 22px;
      height: 22px;
      border-radius: 4px;
    }
    .row-skel-thumb {
      width: 40px;
      height: 40px;
      border-radius: 4px;
    }
    .row-skel-name {
      height: 14px;
      width: 70%;
      border-radius: 4px;
    }
    .row-skel-folder-name {
      width: 55%;
    }
    .row-skel-type {
      height: 12px;
      width: 40px;
      border-radius: 4px;
    }
    .row-skel-size {
      height: 12px;
      width: 48px;
      border-radius: 4px;
    }
    .row-skel-date {
      height: 12px;
      width: 72px;
      border-radius: 4px;
    }
    .row-skel-folder-thumb {
      width: 40px;
      height: 36px;
      position: relative;
    }
    .row-skel-folder-thumb svg {
      width: 100%;
      height: 100%;
    }
    .row-skel-folder-thumb svg path {
      fill: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .list-header {
      display: grid;
      gap: 12px;
      padding: 8px 12px;
      font-size: 14px;
      font-weight: 400;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
    }
    .list-header span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .header-check-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .header-check-box {
      box-sizing: border-box;
      width: 22px;
      height: 22px;
      border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
      border-radius: 4px;
      background: var(--sfx-background, oklch(1 0 0));
    }
    @media (prefers-reduced-motion: reduce) {
      .skeleton {
        animation: none;
      }
    }
  `;ws([f({attribute:!1})],Pt.prototype,"t",2);ws([f({reflect:!0})],Pt.prototype,"variant",2);ws([f({type:String})],Pt.prototype,"gridSize",2);ws([f({type:Boolean})],Pt.prototype,"multiSelect",2);ws([f({type:Number})],Pt.prototype,"folderCount",2);Pt=ws([P("ap-skeleton")],Pt);var Uf=Object.defineProperty,jf=Object.getOwnPropertyDescriptor,be=(t,e,s,i)=>{for(var r=i>1?void 0:i?jf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Uf(e,s,r),r};let ue=class extends T{constructor(){super(...arguments),this.asset=null,this.assets=[],this.selectedIds=[],this.containerToken="",this.showMetadata=!0,this.metadataFields=[],this.labels=[],this.regionalFilters={},this.multiSelect=!0,this.selectedVariantName="original",this.t=(t,e)=>typeof e=="string"?e:t,this.locale="en",this.metadataLanguage="",this._isFullscreen=!1,this._fsImageLoaded=!1,this._previewLoading=!1,this._openSections=new Set(["file-info","metadata"]),this._hls=null}connectedCallback(){super.connectedCallback(),this._onFullscreenChange=this._onFullscreenChange.bind(this),this._onKeyDown=this._onKeyDown.bind(this),document.addEventListener("fullscreenchange",this._onFullscreenChange),document.addEventListener("keydown",this._onKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("fullscreenchange",this._onFullscreenChange),document.removeEventListener("keydown",this._onKeyDown),this._destroyHls()}_onKeyDown(t){if(t.key!=="ArrowLeft"&&t.key!=="ArrowRight")return;const e=t.composedPath()[0];if(!e)return;const s=e.tagName;s==="INPUT"||s==="TEXTAREA"||s==="SELECT"||e.getAttribute("role")==="radio"||e.getAttribute("role")==="listbox"||e.isContentEditable||(t.preventDefault(),t.key==="ArrowLeft"?this._prev():this._next())}_destroyHls(){this._hls&&(this._hls.destroy(),this._hls=null)}updated(t){if(super.updated(t),t.has("asset")&&(this._destroyHls(),this._previewLoading=!0,this.asset)){const e=Gt(this.asset.type);e==="video"&&this._setupHls(this.asset),e!=="image"&&e!=="video"&&(this._previewLoading=!1)}}async _setupHls(t){var r,o;const e=xh(t),s=e?lr(e,t):null;if(!s||(await this.updateComplete,((r=this.asset)==null?void 0:r.uuid)!==t.uuid))return;const i=this._videoEl;if(i){if(i.canPlayType("application/vnd.apple.mpegurl")){i.src=s;return}try{const{default:a}=await B(async()=>{const{default:l}=await import("./hls.light-CLqSdhbI.js");return{default:l}},[]);if(!a.isSupported()||((o=this.asset)==null?void 0:o.uuid)!==t.uuid||!this.isConnected)return;const n=new a;this._hls=n,n.loadSource(s),n.attachMedia(i),n.on(a.Events.ERROR,(l,c)=>{var h;c.fatal&&(this._destroyHls(),i.src=((h=t.url)==null?void 0:h.cdn)||"")})}catch{}}}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this._isFullscreen&&(this._fsImageLoaded=!1)}_close(){this.dispatchEvent(new CustomEvent("preview-close",{bubbles:!0,composed:!0}))}_exitFullscreen(){var t;(t=document.exitFullscreen)==null||t.call(document)}_fullscreen(){var e,s,i,r,o,a;if(((s=(e=this.asset)==null?void 0:e.extension)==null?void 0:s.toLowerCase())==="pdf"&&((r=(i=this.asset)==null?void 0:i.url)!=null&&r.cdn)){window.open(this.asset.url.cdn,"_blank","noopener");return}this._fsImageLoaded=!1,(a=(o=this.previewArea)==null?void 0:o.requestFullscreen)==null||a.call(o)}_select(){if(!this.asset)return;if(!this.multiSelect){this.dispatchEvent(new CustomEvent("asset-quick-select",{detail:{asset:this.asset},bubbles:!0,composed:!0}));return}const t=this._getCurrentIndex();this.dispatchEvent(new CustomEvent("asset-select",{detail:{asset:this.asset,index:t,event:new MouseEvent("click",{ctrlKey:!0,metaKey:!0})},bubbles:!0,composed:!0}))}_getCurrentIndex(){return!this.asset||this.assets.length===0?-1:this.assets.findIndex(t=>t.uuid===this.asset.uuid)}_navigateTo(t){this._fsImageLoaded=!1,this.dispatchEvent(new CustomEvent("preview-navigate",{detail:{asset:t},bubbles:!0,composed:!0}))}_supportsFullscreen(t){const e=Gt(t.type);return e==="image"||e==="video"||e==="audio"}_findNavTarget(t,e){const s=e===1?this.assets.length:-1;for(let i=t+e;i!==s;i+=e)if(!this._isFullscreen||this._supportsFullscreen(this.assets[i]))return i;return-1}_prev(){const t=this._getCurrentIndex();if(t<=0)return;const e=this._findNavTarget(t,-1);e>=0&&this._navigateTo(this.assets[e])}_next(){const t=this._getCurrentIndex();if(t<0||t>=this.assets.length-1)return;const e=this._findNavTarget(t,1);e>=0&&this._navigateTo(this.assets[e])}_getFullscreenImageUrl(t){var r,o;const e=(r=t.url)==null?void 0:r.cdn;if(!e)return Mi(t,this.selectedVariantName)||"";const s={source:"asset",asset:t};if(((o=t.extension)==null?void 0:o.toLowerCase())==="svg")return Qe(e,s);if(this.selectedVariantName&&this.selectedVariantName!=="original"){const a=Mn(t,this.selectedVariantName);if(a)return Qe(a,s)}const i=Xe(e,{containerToken:this.containerToken||null});return Qe(ye(i,{w:window.screen.width,dpr:window.devicePixelRatio||1,org_if_sml:1}),s)}_getBlurDimensions(t){var a,n;const e=(a=t.info)==null?void 0:a.img_w,s=(n=t.info)==null?void 0:n.img_h;if(!e||!s)return{width:"100vw",height:"100vh"};const i=window.innerWidth,r=window.innerHeight,o=Math.min(i/e,r/s,1);return{width:`${Math.round(e*o)}px`,height:`${Math.round(s*o)}px`}}_onFsImageLoad(){this._fsImageLoaded=!0}_getTagEntries(t){if(!t)return[];if(Array.isArray(t))return this._parseTagArray(t);const e=Object.values(t);if(e.length>0&&Array.isArray(e[0])){const s=e.flat(),i=new Set;return s.filter(r=>!r.label||i.has(r.sid)?!1:(i.add(r.sid),!0))}return e.map(s=>({label:s.label,sid:s.sid})).filter(s=>s.label)}_parseTagArray(t){return t.map(e=>{if(typeof e=="string")return{label:e,sid:e};const s=e;return{label:s.label||Object.values(s.names||{})[0]||"",sid:s.sid||""}}).filter(e=>e.label)}_applyTagFilter(t){this.dispatchEvent(new CustomEvent("filter-update",{detail:{key:w.TAGS,values:[t],operator:S.IS},bubbles:!0,composed:!0}))}_applyLabelFilter(t){this.dispatchEvent(new CustomEvent("filter-update",{detail:{key:w.LABELS,values:[t],operator:S.IS},bubbles:!0,composed:!0}))}_toggleSection(t){const e=new Set(this._openSections);e.has(t)?e.delete(t):e.add(t),this._openSections=e}_renderFileInfoSection(t){const e=this._getFileInfoRows(t);if(e.length===0)return m;const s=this._openSections.has("file-info");return d`
      <div class="accordion">
        <button
          class="accordion-trigger"
          aria-expanded=${s?"true":"false"}
          @click=${()=>this._toggleSection("file-info")}
        >
          <span>${this.t("fileInfo","File info")}</span>
          <svg
            class="accordion-chevron"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M6 9l6 6 6-6"></path>
          </svg>
        </button>
        <div class="accordion-content ${s?"open":""}">
          ${e.map(i=>d`
              <div class="meta-row">
                <span class="meta-label" title=${i.label}>${i.label}</span>
                <span class="meta-value" title=${i.value}>${i.value}</span>
              </div>
            `)}
          ${this._renderTagsRow(t)} ${this._renderLabelsRow(t)}
        </div>
      </div>
    `}_renderAccordion(t,e,s){if(s.length===0)return m;const i=this._openSections.has(t);return d`
      <div class="accordion">
        <button
          class="accordion-trigger"
          aria-expanded=${i?"true":"false"}
          @click=${()=>this._toggleSection(t)}
        >
          <span>${e}</span>
          <svg
            class="accordion-chevron"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M6 9l6 6 6-6"></path>
          </svg>
        </button>
        <div class="accordion-content ${i?"open":""}">
          ${s.map(r=>d`
              <div class="meta-row">
                <span class="meta-label" title=${r.label}>${r.label}</span>
                ${r.tags?d`<div class="tags-list">
                      ${r.tags.map(o=>d`<sfx-badge>${o.label}</sfx-badge>`)}
                    </div>`:d`<span class="meta-value" title=${r.value}>${r.value}</span>`}
              </div>
            `)}
        </div>
      </div>
    `}_getFileInfoRows(t){var s,i,r,o,a,n;const e=[];return e.push({label:this.t("fileName","File name"),value:t.name}),t.extension&&e.push({label:this.t("fileType","Type"),value:Zr(t.extension)}),(s=t.size)!=null&&s.bytes&&e.push({label:this.t("fileSize","Size"),value:Jr(t.size.bytes)}),(i=t.info)!=null&&i.img_w&&e.push({label:this.t("dimensions","Dimensions"),value:el(t.info.img_w,t.info.img_h)}),(r=t.info)!=null&&r.video_w&&e.push({label:this.t("videoResolution","Video resolution"),value:`${t.info.video_w} x ${t.info.video_h}`}),(((o=t.info)==null?void 0:o.video_duration)??((a=t.info)==null?void 0:a.duration))!=null&&e.push({label:this.t("duration","Duration"),value:`${Math.round(t.info.video_duration??t.info.duration)}s`}),(n=t.info)!=null&&n.color_space&&e.push({label:this.t("colorSpace","Color space"),value:t.info.color_space}),t.created_at&&e.push({label:this.t("created","Created"),value:Bs(t.created_at,this.locale)}),t.modified_at&&e.push({label:this.t("modified","Modified"),value:Bs(t.modified_at,this.locale)}),e}_buildFieldMap(){return eo(this.metadataFields)}_resolveFieldValue(t,e){return to(t,e,this.regionalFilters,this.locale)}_getFieldRow(t,e){const s=this._resolveFieldValue(t,e);if(!s)return null;const i={label:e.label,value:s,wrap:s.length>50};return e.type===C.ULTRATAGS&&(i.tags=sl(t,this.metadataLanguage||this.locale)),i}_getAllMetadataRows(t){var o;const e=[],s=this._buildFieldMap(),i=new Set;if(this.metadataFields.length>0)for(const a of this.metadataFields){const n=this._getFieldRow(Ip(t,a.key),a);n&&(i.add(a.key),a.slug&&i.add(a.slug),e.push(n))}if(t.meta)for(const[a,n]of Object.entries(t.meta)){if(i.has(a)||n==null||n==="")continue;const l=s.get(a);if(l){const c=this._getFieldRow(n,l);if(!c)continue;i.add(a),e.push(c)}else{const c=typeof n=="object"?JSON.stringify(n):String(n);if(!c||c==="{}"||c==="[]")continue;i.add(a);const h=Ui(a,a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g," "),this.t),u=c.length>50;e.push({label:h,value:c,wrap:u})}}const r=(o=t.info)==null?void 0:o.metadata;if(r&&typeof r=="object")for(const[a,n]of Object.entries(r)){if(i.has(a)||n==null||n==="")continue;const l=s.get(a);if(l){const c=this._getFieldRow(n,l);if(!c)continue;i.add(a),e.push(c)}else{const c=typeof n=="object"?JSON.stringify(n):String(n);if(!c||c==="{}"||c==="[]")continue;i.add(a);const h=Ui(a,a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g," "),this.t),u=c.length>50;e.push({label:h,value:c,wrap:u})}}return e}_getAssetLabels(t){return!t.labels||t.labels.length===0?[]:t.labels.map(e=>this.labels.find(s=>s.sid===e||s.uuid===e)).filter(e=>!!e)}_renderLabelsRow(t){const e=this._getAssetLabels(t);return e.length===0?m:d`
      <div class="meta-row meta-row--col">
        <span class="meta-label">${this.t("labels","Labels")}</span>
        <div class="tags-list">
          ${e.map(s=>d`
              <sfx-badge
                class="tag-link"
                ${N({"--sfx-muted":`${s.color||"#94a3b8"}22`,"--sfx-muted-foreground":s.color||"#94a3b8"})}
                @click=${()=>this._applyLabelFilter(s.sid||s.uuid)}
              >
                <span class="label-content">
                  <sfx-icon
                    name="tag"
                    .size=${12}
                    ${N({color:s.color||"#94a3b8"})}
                  ></sfx-icon>
                  ${s.name}
                </span>
              </sfx-badge>
            `)}
        </div>
      </div>
    `}_renderTagsRow(t){const e=this._getTagEntries(t.tags);return e.length===0?m:d`
      <div class="meta-row">
        <span class="meta-label">${this.t("tags","Tags")}</span>
        <div class="tags-list">
          ${e.map(s=>d`
              <sfx-badge class="tag-link" @click=${()=>this._applyTagFilter(s.sid)}
                >${s.label}</sfx-badge
              >
            `)}
        </div>
      </div>
    `}render(){var A,F,L,z,te,W,H,X;const t=this.asset;if(!t)return m;const e=Gt(t.type),s=e==="image",i=e==="video",r=e==="audio",o=((A=t.extension)==null?void 0:A.toLowerCase())==="pdf",a=Ge(t.extension||""),n=Gr(t.extension||""),l=((F=t.extension)==null?void 0:F.toLowerCase())==="svg",c=Mi(t,this.selectedVariantName),h=s?l?Qe(((L=t.url)==null?void 0:L.cdn)||"",{source:"asset",asset:t}):c||Qe(Xe(((z=t.url)==null?void 0:z.cdn)||"",{containerToken:this.containerToken||null}),{source:"asset",asset:t}):"",u=s?this._getFullscreenImageUrl(t):"",p=s&&!l?this._getBlurDimensions(t):null,g=i?lr(((te=t.url)==null?void 0:te.cdn)||"",t):"",v=i?Qe(Xe(((W=t.info)==null?void 0:W.video_thumbnail)||((H=t.info)==null?void 0:H.preview)||"",{}),{source:"video",asset:t}):"",b=o&&!s?Wr(t):"",x=this._getCurrentIndex(),k=x>0&&this._findNavTarget(x,-1)>=0,_=x>=0&&this._findNavTarget(x,1)>=0,D=this.assets.length>1;return d`
      <div class="panel">
        <div class="panel-header">
          <span class="panel-title" title=${t.name}>${t.name}</span>
          <div class="header-actions">
            <button
              class="icon-btn"
              @click=${this._fullscreen}
              ?disabled=${!s&&!i&&!r&&!o}
              aria-label=${this.t("fullscreen","Fullscreen")}
              title=${this.t("fullscreen","Fullscreen")}
            >
              <sfx-icon name="fullscreen" .size=${16}></sfx-icon>
            </button>
            <button
              class="icon-btn ${this.asset&&this.selectedIds.includes(this.asset.uuid)?"selected":""}"
              @click=${this._select}
              aria-label=${this.t("select","Select")}
              title=${this.t("selectAsset","Select the asset")}
            >
              <sfx-icon name="select" .size=${16}></sfx-icon>
            </button>
            <div class="header-divider"></div>
            <button class="icon-btn" @click=${this._close} aria-label="Close">
              <sfx-icon name="close" .size=${16}></sfx-icon>
            </button>
          </div>
        </div>

        <div class="preview-area ${s&&n?"chess":""}">
          ${D?d`
                <button
                  class="nav-btn prev"
                  @click=${this._prev}
                  ?disabled=${!k}
                  aria-label=${this.t("previous","Previous")}
                >
                  <sfx-icon name="chevron-left" .size=${16}></sfx-icon>
                </button>
                <button
                  class="nav-btn next"
                  @click=${this._next}
                  ?disabled=${!_}
                  aria-label=${this.t("next","Next")}
                >
                  <sfx-icon name="chevron-right" .size=${16}></sfx-icon>
                </button>
              `:m}
          ${this._isFullscreen?d`
                <button
                  class="fs-close-btn"
                  @click=${this._exitFullscreen}
                  aria-label=${this.t("exitFullscreen","Exit fullscreen")}
                >
                  <sfx-icon name="close" .size=${16}></sfx-icon>
                </button>
              `:m}
          ${this._previewLoading?d`<div class="preview-loading"><div class="spinner"></div></div>`:m}
          ${s?d`
                <img
                  src=${h}
                  alt=${t.name}
                  @load=${K=>{K.target.classList.remove("icon-fallback"),this._previewLoading=!1}}
                  @error=${K=>{const G=K.target;this._previewLoading=!1,G.src!==a&&(G.src=a,G.classList.add("icon-fallback"))}}
                />
                <div class="fs-wrapper">
                  ${l?m:d`
                        <img
                          class="fs-blur ${this._fsImageLoaded?"hidden":""}"
                          src=${h}
                          alt=""
                          ${N({width:p.width,height:p.height})}
                        />
                      `}
                  <img
                    class="fs-full ${l||this._fsImageLoaded?"loaded":""}"
                    src=${this._isFullscreen?u:""}
                    alt=${t.name}
                    ${N(l?{width:"100vw",height:"100vh"}:null)}
                    @load=${this._onFsImageLoad}
                  />
                </div>
              `:m}
          ${i?d`<video
                src=${g}
                poster=${v||m}
                controls
                controlsList="nofullscreen"
                @loadeddata=${()=>{this._previewLoading=!1}}
                @error=${()=>{this._previewLoading=!1}}
              ></video>`:m}
          ${r?d`<audio src=${lr(((X=t.url)==null?void 0:X.cdn)||"",t)} controls></audio>`:m}
          ${o&&!s?d`
                <img
                  src=${b||a}
                  alt=${t.name}
                  class=${b?"":"icon-fallback"}
                  @error=${K=>{const G=K.target;G.src!==a&&(G.src=a,G.classList.add("icon-fallback"))}}
                />
              `:m}
          ${!s&&!i&&!r&&!o?d`<img src=${a} alt=${t.name} class="icon-fallback" />`:m}
        </div>

        ${this._renderFileInfoSection(t)}
        ${this.showMetadata?d`
              ${this._renderAccordion("metadata",this.t("metadata","Metadata"),this._getAllMetadataRows(t))}
            `:m}
      </div>
    `}};ue.styles=E`
    :host {
      display: block;
    }
    .panel {
      width: 420px;
      min-width: 420px;
      max-width: 100%;
      height: 100%;
      background: var(--sfx-background, oklch(1 0 0));
      border-left: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      display: flex;
      flex-direction: column;
      animation: ap-panel-in 300ms ease-out;
      overflow-y: auto;
      user-select: none;
    }
    @keyframes ap-panel-in {
      from {
        transform: translateX(100%);
      }
      to {
        transform: translateX(0);
      }
    }
    .panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      height: 50px;
      min-height: 50px;
      padding: 0 16px;
    }
    .panel-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      user-select: none;
    }
    .header-actions {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .header-divider {
      width: 1px;
      height: 16px;
      background: var(--sfx-border, oklch(92.86% 0.009 247.92));
      margin: 0 2px;
    }
    .icon-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: var(--sfx-radius-sm, 6px);
      background: none;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      cursor: pointer;
    }
    .icon-btn:hover:not(:disabled) {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .icon-btn:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .icon-btn.selected {
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      color: #fff;
    }
    .icon-btn.selected:hover {
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      color: #fff;
      opacity: 0.9;
    }
    .preview-area {
      position: relative;
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      min-height: 300px;
      height: 300px;
      flex-shrink: 0;
      overflow: hidden;
    }
    .preview-loading {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      z-index: 3;
    }
    .preview-loading .spinner {
      width: 24px;
      height: 24px;
      border: 2.5px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      border-top-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      border-radius: 50%;
      animation: ap-spin 0.6s linear infinite;
    }
    @keyframes ap-spin {
      to {
        transform: rotate(360deg);
      }
    }
    .preview-area img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      border-radius: var(--sfx-radius-sm, 6px);
      -webkit-user-drag: none;
      pointer-events: none;
    }
    .preview-area.chess {
      background-image: conic-gradient(
        var(--sfx-chess-a, #f0f0f0) 25%,
        var(--sfx-chess-b, #fff) 25% 50%,
        var(--sfx-chess-a, #f0f0f0) 50% 75%,
        var(--sfx-chess-b, #fff) 75%
      );
      background-size: 16px 16px;
    }
    .preview-area img.icon-fallback {
      object-fit: scale-down;
      padding: 16px;
      max-width: 100px;
    }
    .preview-area video {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
    /* Fullscreen styles */
    .preview-area:fullscreen {
      background: #000;
      padding: 0;
    }
    .preview-area:fullscreen .fs-wrapper {
      position: relative;
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .preview-area:fullscreen .fs-wrapper .fs-blur {
      position: absolute;
      inset: 0;
      margin: auto;
      object-fit: contain;
      filter: blur(8px);
      overflow: hidden;
      clip-path: inset(0);
      transition: opacity 0.3s ease;
    }
    .preview-area:fullscreen .fs-wrapper .fs-blur.hidden {
      opacity: 0;
      pointer-events: none;
    }
    .preview-area:fullscreen .fs-wrapper .fs-full {
      position: relative;
      z-index: 1;
      max-width: 100vw;
      max-height: 100vh;
      object-fit: contain;
      border-radius: 0;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .preview-area:fullscreen .fs-wrapper .fs-full.loaded {
      opacity: 1;
    }
    /* Hide panel img in fullscreen, show fs-wrapper instead */
    .preview-area:fullscreen > img {
      display: none;
    }
    .fs-wrapper {
      display: none;
    }
    .preview-area:fullscreen .fs-wrapper {
      display: flex;
    }
    .preview-area:fullscreen img {
      max-height: 100vh;
      max-width: 100vw;
      border-radius: 0;
    }
    .preview-area:fullscreen video {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .preview-area:fullscreen .nav-btn {
      background: rgba(0, 0, 0, 0.5);
      color: #fff;
      width: 40px;
      height: 40px;
    }
    .preview-area:fullscreen .nav-btn:hover:not(:disabled) {
      background: rgba(0, 0, 0, 0.7);
    }
    .fs-close-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      top: 16px;
      right: 16px;
      width: 40px;
      height: 40px;
      border: none;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.5);
      color: #fff;
      cursor: pointer;
      z-index: 3;
    }
    .fs-close-btn:hover {
      background: rgba(0, 0, 0, 0.7);
    }
    .nav-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: var(--sfx-background, oklch(1 0 0));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
      z-index: 2;
    }
    .nav-btn:hover:not(:disabled) {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .nav-btn:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .nav-btn.prev {
      left: 8px;
    }
    .nav-btn.next {
      right: 8px;
    }
    .tags-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .meta-row--col {
      flex-direction: column;
      gap: 6px;
    }
    .label-content {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .tag-link {
      cursor: pointer;
      transition: opacity 150ms;
    }
    .tag-link:hover {
      opacity: 0.75;
    }
    /* Accordion styles */
    .accordion-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 12px 16px;
      border: none;
      background: none;
      cursor: pointer;
      font-family: inherit;
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      text-align: left;
    }
    .accordion-trigger:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .accordion-chevron {
      transition: transform 200ms;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    .accordion-trigger[aria-expanded='true'] .accordion-chevron {
      transform: rotate(180deg);
    }
    .accordion-content {
      display: none;
      padding: 0 16px 12px;
    }
    .accordion-content.open {
      display: block;
    }
    .meta-row {
      display: flex;
      gap: 12px;
      padding: 6px 0;
    }
    .meta-label {
      font-size: 0.8125rem;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      flex-shrink: 0;
      width: 100px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .meta-value {
      font-size: 0.8125rem;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      min-width: 0;
      user-select: text;
      word-break: break-word;
    }
    @media (prefers-reduced-motion: reduce) {
      .panel {
        animation: none;
      }
      .accordion-chevron {
        transition: none;
      }
    }
  `;be([f({type:Object})],ue.prototype,"asset",2);be([f({type:Array})],ue.prototype,"assets",2);be([f({type:Array})],ue.prototype,"selectedIds",2);be([f()],ue.prototype,"containerToken",2);be([f({type:Boolean})],ue.prototype,"showMetadata",2);be([f({type:Array})],ue.prototype,"metadataFields",2);be([f({type:Array})],ue.prototype,"labels",2);be([f({type:Object})],ue.prototype,"regionalFilters",2);be([f({type:Boolean})],ue.prototype,"multiSelect",2);be([f({type:String})],ue.prototype,"selectedVariantName",2);be([f({attribute:!1})],ue.prototype,"t",2);be([f()],ue.prototype,"locale",2);be([f()],ue.prototype,"metadataLanguage",2);be([et(".preview-area")],ue.prototype,"previewArea",2);be([et("video")],ue.prototype,"_videoEl",2);be([y()],ue.prototype,"_isFullscreen",2);be([y()],ue.prototype,"_fsImageLoaded",2);be([y()],ue.prototype,"_previewLoading",2);be([y()],ue.prototype,"_openSections",2);ue=be([P("ap-preview-panel")],ue);var Bf=Object.defineProperty,Vf=Object.getOwnPropertyDescriptor,ho=(t,e,s,i)=>{for(var r=i>1?void 0:i?Vf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Bf(e,s,r),r};const Kf={sparkles:[{tag:"path",attrs:{d:"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"}},{tag:"path",attrs:{d:"M5 3v4"}},{tag:"path",attrs:{d:"M19 17v4"}},{tag:"path",attrs:{d:"M3 5h4"}},{tag:"path",attrs:{d:"M17 19h4"}}],search:[{tag:"circle",attrs:{cx:"11",cy:"11",r:"8"}},{tag:"path",attrs:{d:"m21 21-4.3-4.3"}}],check:"M20 6 9 17l-5-5","check-check":[{tag:"path",attrs:{d:"M18 6 7 17l-5-5"}},{tag:"path",attrs:{d:"m22 10-7.5 7.5L13 16"}}],close:[{tag:"path",attrs:{d:"M18 6 6 18"}},{tag:"path",attrs:{d:"m6 6 12 12"}}],"chevron-left":"m15 18-6-6 6-6","chevron-right":"m9 18 6-6-6-6","chevron-down":"m6 9 6 6 6-6",download:[{tag:"path",attrs:{d:"M12 15V3"}},{tag:"path",attrs:{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}},{tag:"path",attrs:{d:"m7 10 5 5 5-5"}}],upload:[{tag:"path",attrs:{d:"M12 3v12"}},{tag:"path",attrs:{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}},{tag:"path",attrs:{d:"m17 8-5-5-5 5"}}],fullscreen:[{tag:"path",attrs:{d:"M8 3H5a2 2 0 0 0-2 2v3"}},{tag:"path",attrs:{d:"M21 8V5a2 2 0 0 0-2-2h-3"}},{tag:"path",attrs:{d:"M3 16v3a2 2 0 0 0 2 2h3"}},{tag:"path",attrs:{d:"M16 21h3a2 2 0 0 0 2-2v-3"}}],trash:[{tag:"path",attrs:{d:"M10 11v6"}},{tag:"path",attrs:{d:"M14 11v6"}},{tag:"path",attrs:{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}},{tag:"path",attrs:{d:"M3 6h18"}},{tag:"path",attrs:{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}}],more:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"1"}},{tag:"circle",attrs:{cx:"19",cy:"12",r:"1"}},{tag:"circle",attrs:{cx:"5",cy:"12",r:"1"}}],grid:[{tag:"rect",attrs:{x:"3",y:"3",width:"18",height:"18",rx:"2"}},{tag:"path",attrs:{d:"M12 3v18"}},{tag:"path",attrs:{d:"M3 12h18"}}],list:[{tag:"path",attrs:{d:"M3 5h.01"}},{tag:"path",attrs:{d:"M3 12h.01"}},{tag:"path",attrs:{d:"M3 19h.01"}},{tag:"path",attrs:{d:"M8 5h13"}},{tag:"path",attrs:{d:"M8 12h13"}},{tag:"path",attrs:{d:"M8 19h13"}}],preview:[{tag:"path",attrs:{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"3"}}],select:[{tag:"path",attrs:{d:"M5 12h14"}},{tag:"path",attrs:{d:"M12 5v14"}}],"gallery-vertical-end":[{tag:"path",attrs:{d:"M7 2h10"}},{tag:"path",attrs:{d:"M5 6h14"}},{tag:"rect",attrs:{width:"18",height:"12",x:"3",y:"10",rx:"2"}}],filter:[{tag:"path",attrs:{d:"M2 5h20"}},{tag:"path",attrs:{d:"M6 12h12"}},{tag:"path",attrs:{d:"M9 19h6"}}],sort:[{tag:"path",attrs:{d:"m21 16-4 4-4-4"}},{tag:"path",attrs:{d:"M17 20V4"}},{tag:"path",attrs:{d:"m3 8 4-4 4 4"}},{tag:"path",attrs:{d:"M7 4v16"}}],"sort-asc":[{tag:"path",attrs:{d:"m3 8 4-4 4 4"}},{tag:"path",attrs:{d:"M7 4v16"}},{tag:"path",attrs:{d:"M11 12h4"}},{tag:"path",attrs:{d:"M11 16h7"}},{tag:"path",attrs:{d:"M11 20h10"}}],"sort-desc":[{tag:"path",attrs:{d:"m3 16 4 4 4-4"}},{tag:"path",attrs:{d:"M7 20V4"}},{tag:"path",attrs:{d:"M11 4h4"}},{tag:"path",attrs:{d:"M11 8h7"}},{tag:"path",attrs:{d:"M11 12h10"}}],image:[{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}},{tag:"circle",attrs:{cx:"9",cy:"9",r:"2"}},{tag:"path",attrs:{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}}],video:[{tag:"path",attrs:{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}},{tag:"rect",attrs:{x:"2",y:"6",width:"14",height:"12",rx:"2"}}],audio:[{tag:"path",attrs:{d:"M9 18V5l12-2v13"}},{tag:"circle",attrs:{cx:"6",cy:"18",r:"3"}},{tag:"circle",attrs:{cx:"18",cy:"16",r:"3"}}],music:[{tag:"path",attrs:{d:"M9 18V5l12-2v13"}},{tag:"circle",attrs:{cx:"6",cy:"18",r:"3"}},{tag:"circle",attrs:{cx:"18",cy:"16",r:"3"}}],document:[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 9H8"}},{tag:"path",attrs:{d:"M16 13H8"}},{tag:"path",attrs:{d:"M16 17H8"}}],"file-text":[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 9H8"}},{tag:"path",attrs:{d:"M16 13H8"}},{tag:"path",attrs:{d:"M16 17H8"}}],file:[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}}],archive:[{tag:"rect",attrs:{width:"20",height:"5",x:"2",y:"3",rx:"1"}},{tag:"path",attrs:{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}},{tag:"path",attrs:{d:"M10 12h4"}}],font:[{tag:"path",attrs:{d:"M12 4v16"}},{tag:"path",attrs:{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}},{tag:"path",attrs:{d:"M9 20h6"}}],text:[{tag:"path",attrs:{d:"M12 4v16"}},{tag:"path",attrs:{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}},{tag:"path",attrs:{d:"M9 20h6"}}],clapperboard:[{tag:"path",attrs:{d:"m12.296 3.464 3.02 3.956"}},{tag:"path",attrs:{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"}},{tag:"path",attrs:{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}},{tag:"path",attrs:{d:"m6.18 5.276 3.1 3.899"}}],folder:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z","folder-open":"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2","folder-plus":[{tag:"path",attrs:{d:"M12 10v6"}},{tag:"path",attrs:{d:"M9 13h6"}},{tag:"path",attrs:{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}}],inbox:[{tag:"path",attrs:{d:"M22 12L16 12L14 15L10 15L8 12L2 12"}},{tag:"path",attrs:{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}}],tags:[{tag:"path",attrs:{d:"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"}},{tag:"path",attrs:{d:"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"}},{tag:"circle",attrs:{cx:"10.5",cy:"6.5",r:".5",fill:"currentColor"}}],tag:[{tag:"path",attrs:{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}},{tag:"circle",attrs:{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}}],hash:[{tag:"path",attrs:{d:"M4 9h16"}},{tag:"path",attrs:{d:"M4 15h16"}},{tag:"path",attrs:{d:"M10 3 8 21"}},{tag:"path",attrs:{d:"M14 3 16 21"}}],calendar:[{tag:"path",attrs:{d:"M8 2v4"}},{tag:"path",attrs:{d:"M16 2v4"}},{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"4",rx:"2"}},{tag:"path",attrs:{d:"M3 10h18"}}],"file-type":[{tag:"path",attrs:{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}},{tag:"path",attrs:{d:"M14 2v4a2 2 0 0 0 2 2h4"}},{tag:"path",attrs:{d:"M2 13v-1h6v1"}},{tag:"path",attrs:{d:"M5 12v6"}},{tag:"path",attrs:{d:"M4 18h2"}}],scaling:[{tag:"path",attrs:{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}},{tag:"path",attrs:{d:"M14 15H9v-5"}},{tag:"path",attrs:{d:"M20 9V4h-5"}},{tag:"path",attrs:{d:"M20 4l-6 6"}}],history:[{tag:"path",attrs:{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}},{tag:"path",attrs:{d:"M3 3v5h5"}},{tag:"path",attrs:{d:"M12 7v5l4 2"}}],"swatch-book":[{tag:"path",attrs:{d:"M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"}},{tag:"path",attrs:{d:"M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"}},{tag:"path",attrs:{d:"M7 17h.01"}},{tag:"path",attrs:{d:"m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"}}],"badge-check":[{tag:"path",attrs:{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}},{tag:"path",attrs:{d:"m9 12 2 2 4-4"}}],"file-check-2":[{tag:"path",attrs:{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}},{tag:"path",attrs:{d:"M14 2v4a2 2 0 0 0 2 2h4"}},{tag:"path",attrs:{d:"m3 15 2 2 4-4"}}],"user-star":[{tag:"path",attrs:{d:"M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}},{tag:"path",attrs:{d:"M8 15H7a4 4 0 0 0-4 4v2"}},{tag:"circle",attrs:{cx:"10",cy:"7",r:"4"}}],"calendar-check-2":[{tag:"path",attrs:{d:"M8 2v4"}},{tag:"path",attrs:{d:"M16 2v4"}},{tag:"path",attrs:{d:"M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"}},{tag:"path",attrs:{d:"M3 10h18"}},{tag:"path",attrs:{d:"m16 20 2 2 4-4"}}],box:[{tag:"path",attrs:{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}},{tag:"path",attrs:{d:"m3.3 7 8.7 5 8.7-5"}},{tag:"path",attrs:{d:"M12 22V12"}}],"layout-grid":[{tag:"rect",attrs:{width:"7",height:"7",x:"3",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"14",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"14",y:"14",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"3",y:"14",rx:"1"}}],"layout-template":[{tag:"rect",attrs:{width:"18",height:"7",x:"3",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"9",height:"7",x:"3",y:"14",rx:"1"}},{tag:"rect",attrs:{width:"5",height:"7",x:"16",y:"14",rx:"1"}}],pin:[{tag:"path",attrs:{d:"M12 17v5"}},{tag:"path",attrs:{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 2-2H6a2 2 0 0 0 2 2 1 1 0 0 1 1 1z"}}],"pin-off":[{tag:"path",attrs:{d:"M12 17v5"}},{tag:"path",attrs:{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 2-2H6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v2.34"}},{tag:"path",attrs:{d:"M2 2l20 20"}},{tag:"path",attrs:{d:"M9 12a2 2 0 0 1-1.11 1.79l-1.78.9"}},{tag:"path",attrs:{d:"M17 17H5"}}],lock:[{tag:"rect",attrs:{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}},{tag:"path",attrs:{d:"M7 11V7a5 5 0 0 1 10 0v4"}}],globe:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}},{tag:"path",attrs:{d:"M2 12h20"}}],"circle-check-big":[{tag:"path",attrs:{d:"M21.801 10A10 10 0 1 1 17 3.335"}},{tag:"path",attrs:{d:"m9 11 3 3L22 4"}}],"x-circle":[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"m15 9-6 6"}},{tag:"path",attrs:{d:"m9 9 6 6"}}],ban:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"m4.9 4.9 14.2 14.2"}}],clock:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"M12 6v6l4 2"}}],"toggle-left":[{tag:"rect",attrs:{width:"20",height:"14",x:"2",y:"5",rx:"7"}},{tag:"circle",attrs:{cx:"9",cy:"12",r:"3"}}],"file-digit":[{tag:"path",attrs:{d:"M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 16h2v6"}},{tag:"path",attrs:{d:"M10 22h4"}},{tag:"rect",attrs:{width:"4",height:"6",x:"2",y:"16",rx:"2"}}],"decimals-arrow-right":[{tag:"path",attrs:{d:"M10 18h10"}},{tag:"path",attrs:{d:"m17 21 3-3-3-3"}},{tag:"path",attrs:{d:"M3 11h.01"}},{tag:"rect",attrs:{width:"5",height:"8",x:"15",y:"3",rx:"2.5"}},{tag:"rect",attrs:{width:"5",height:"8",x:"6",y:"3",rx:"2.5"}}],"text-initial":[{tag:"path",attrs:{d:"M15 5h6"}},{tag:"path",attrs:{d:"M15 12h6"}},{tag:"path",attrs:{d:"M3 19h18"}},{tag:"path",attrs:{d:"m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12"}},{tag:"path",attrs:{d:"M3.92 10h6.16"}}],"text-align-justify":[{tag:"path",attrs:{d:"M3 5h18"}},{tag:"path",attrs:{d:"M3 12h18"}},{tag:"path",attrs:{d:"M3 19h18"}}],paperclip:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551","link-2":[{tag:"path",attrs:{d:"M9 17H7A5 5 0 0 1 7 7h2"}},{tag:"path",attrs:{d:"M15 7h2a5 5 0 1 1 0 10h-2"}},{tag:"path",attrs:{d:"M8 12h8"}}],"circle-dot":[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"1"}}],"square-check":[{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"3",rx:"2"}},{tag:"path",attrs:{d:"m9 12 2 2 4-4"}}],locate:[{tag:"path",attrs:{d:"M2 12h3"}},{tag:"path",attrs:{d:"M19 12h3"}},{tag:"path",attrs:{d:"M12 2v3"}},{tag:"path",attrs:{d:"M12 19v3"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"7"}}],"list-ordered":[{tag:"path",attrs:{d:"M11 5h10"}},{tag:"path",attrs:{d:"M11 12h10"}},{tag:"path",attrs:{d:"M11 19h10"}},{tag:"path",attrs:{d:"M4 4h1v5"}},{tag:"path",attrs:{d:"M4 9h2"}},{tag:"path",attrs:{d:"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"}}],plus:[{tag:"path",attrs:{d:"M5 12h14"}},{tag:"path",attrs:{d:"M12 5v14"}}],component:[{tag:"path",attrs:{d:"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}}],link:[{tag:"path",attrs:{d:"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"}},{tag:"path",attrs:{d:"M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"}}],move:[{tag:"path",attrs:{d:"M5 9 2 12l3 3"}},{tag:"path",attrs:{d:"M9 5l3-3 3 3"}},{tag:"path",attrs:{d:"M15 19l-3 3-3-3"}},{tag:"path",attrs:{d:"M19 9l3 3-3 3"}},{tag:"path",attrs:{d:"M2 12h20"}},{tag:"path",attrs:{d:"M12 2v20"}}],pencil:[{tag:"path",attrs:{d:"M12 20h9"}},{tag:"path",attrs:{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"}}],unlock:[{tag:"rect",attrs:{x:"5",y:"11",width:"14",height:"10",rx:"2"}},{tag:"path",attrs:{d:"M8 11V7a4 4 0 0 1 7.5-2"}}],star:[{tag:"path",attrs:{d:"m12 17.3-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z"}}],"star-filled":[{tag:"path",attrs:{d:"m12 17.3-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z",fill:"currentColor"}}],dot:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"5",fill:"currentColor"}}]};let Ws=class extends T{constructor(){super(...arguments),this.name="",this.size=20}render(){const t=Kf[this.name];if(!t)return m;const e=typeof t=="string"?Et`<path d=${t}></path>`:t.map(s=>{const{tag:i,attrs:r}=s;return i==="circle"?Et`<circle cx=${r.cx} cy=${r.cy} r=${r.r} fill=${r.fill??"none"}></circle>`:i==="rect"?Et`<rect width=${r.width} height=${r.height} x=${r.x} y=${r.y} rx=${r.rx??"0"} ry=${r.ry??"0"}></rect>`:Et`<path d=${r.d} fill=${r.fill??"none"}></path>`});return d`
      <svg
        ${N({"--icon-size":`${this.size}px`})}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        ${e}
      </svg>
    `}};Ws.styles=[E`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      svg {
        width: var(--icon-size, 20px);
        height: var(--icon-size, 20px);
      }
    `];ho([f()],Ws.prototype,"name",2);ho([f({type:Number})],Ws.prototype,"size",2);Ws=ho([P("sfx-icon")],Ws);var qf=Object.defineProperty,Hf=Object.getOwnPropertyDescriptor,pl=(t,e,s,i)=>{for(var r=i>1?void 0:i?Hf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&qf(e,s,r),r};let ji=class extends T{constructor(){super(...arguments),this.size=24}render(){return d`<div
      class="spinner"
      ${N({width:`${this.size}px`,height:`${this.size}px`})}
    ></div>`}};ji.styles=[E`
      :host {
        display: inline-flex;
      }
      .spinner {
        border: 2px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-top-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `];pl([f({type:Number})],ji.prototype,"size",2);ji=pl([P("sfx-spinner")],ji);var Gf=Object.defineProperty,Yf=Object.getOwnPropertyDescriptor,ul=(t,e,s,i)=>{for(var r=i>1?void 0:i?Yf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Gf(e,s,r),r};let Bi=class extends T{constructor(){super(...arguments),this.variant="default"}render(){return d`<span class="badge"><slot></slot></span>`}};Bi.styles=[E`
      :host {
        display: inline-flex;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        height: 24px;
        padding: 0 8px;
        font-size: 0.75rem;
        font-weight: 500;
        border-radius: 9999px;
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      }
      :host([variant='primary']) .badge {
        background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
    `];ul([f({reflect:!0})],Bi.prototype,"variant",2);Bi=ul([P("sfx-badge")],Bi);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qf=t=>t??m;var Wf=Object.defineProperty,ii=(t,e,s,i)=>{for(var r=void 0,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=a(e,s,r)||r);return r&&Wf(e,s,r),r};const Ma=6,Fs=4,Xf=()=>typeof HTMLElement<"u"&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover"),vo=class vo extends T{constructor(){super(...arguments),this.text="",this.placement="top",this.multiline=!1,this.floating=!1,this._open=!1,this._scrollRoots=[],this._hovered=!1,this._focused=!1,this._onEnter=()=>{this._hovered=!0,this.show()},this._onMouseLeave=()=>{this._hovered=!1,this._focused||this.hide()},this._onFocusOut=e=>{e.relatedTarget instanceof Node&&this.contains(e.relatedTarget)||(this._focused=!1,this._hovered||this.hide())},this._onScroll=()=>this.hide(),this._onFocusIn=e=>{const s=e.target;let i=!0;try{i=!!(s!=null&&s.matches(":focus-visible"))}catch{}i&&(this._focused=!0,this.show())},this._onKeyDown=e=>{e.key!=="Escape"||!this._open||(e.preventDefault(),e.stopPropagation(),this.hide())}}get _usePopover(){return this.floating&&Xf()}connectedCallback(){super.connectedCallback(),this.addEventListener("mouseenter",this._onEnter),this.addEventListener("mouseleave",this._onMouseLeave),this.addEventListener("focusin",this._onFocusIn),this.addEventListener("focusout",this._onFocusOut),this.addEventListener("keydown",this._onKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this._onEnter),this.removeEventListener("mouseleave",this._onMouseLeave),this.removeEventListener("focusin",this._onFocusIn),this.removeEventListener("focusout",this._onFocusOut),this.removeEventListener("keydown",this._onKeyDown),this.hide()}show(){const e=this._tip;!this._usePopover||!e||!this.text||(this._open||(e.showPopover(),this._open=!0,this._listenForScroll(!0)),this._position(e))}hide(){var e;if(this._open){this._open=!1,this._listenForScroll(!1);try{(e=this._tip)==null||e.hidePopover()}catch{}}}get open(){return this._open}updated(e){super.updated(e),!(!e.has("text")||!this._open)&&(this.text?this._tip&&this._position(this._tip):this.hide())}_listenForScroll(e){e&&(this._scrollRoots=this._enclosingRoots());const s={capture:!0,passive:!0},i=[...this._scrollRoots.map(r=>[r,"scroll"]),[window,"scroll"],[window,"wheel"],[window,"touchmove"]];for(const[r,o]of i)e?r.addEventListener(o,this._onScroll,s):r.removeEventListener(o,this._onScroll,s);e||(this._scrollRoots=[])}_enclosingRoots(){const e=[];let s=this.getRootNode();for(;s instanceof ShadowRoot;)e.push(s),s=s.host.getRootNode();return s instanceof Document&&e.push(s),e}_position(e){const s=this.getBoundingClientRect(),i=e.getBoundingClientRect(),r=window.innerWidth||document.documentElement.clientWidth,o=window.innerHeight||document.documentElement.clientHeight,a=s.top-Ma-i.height,n=s.bottom+Ma,l=a>=Fs,c=n+i.height<=o-Fs,h=this.placement==="bottom"?c||!l?n:a:l||!c?a:n,u=s.left+s.width/2-i.width/2,p=Math.max(Fs,Math.min(u,r-i.width-Fs));e.style.top=`${Math.max(Fs,h)}px`,e.style.left=`${p}px`}render(){const e=this._usePopover,s=["tip",this.placement==="bottom"?"bottom":"",e?"popover":""].filter(Boolean).join(" ");return d`
      <slot></slot>
      <div class=${s} role="tooltip" popover=${Qf(e?"manual":void 0)}>
        ${this.text}
      </div>
    `}};vo.styles=[E`
      :host {
        position: relative;
        display: inline-flex;
      }
      .tip {
        display: none;
        position: absolute;
        bottom: calc(100% + 6px);
        left: 50%;
        transform: translateX(-50%);
        white-space: nowrap;
        /* Theming hooks — defaults are the original dark tip. Set them on the host (or an
           ancestor) to restyle, e.g. dam-metadata's light field-hint tooltip. */
        padding: var(--sfx-tooltip-padding, 4px 8px);
        font-size: var(--sfx-tooltip-font-size, 0.75rem);
        font-weight: 400;
        background: var(--sfx-tooltip-bg, var(--sfx-foreground, oklch(0.37 0.022 248.413)));
        color: var(--sfx-tooltip-fg, var(--sfx-background, oklch(1 0 0)));
        border-radius: var(--sfx-tooltip-radius, 4px);
        box-shadow: var(--sfx-tooltip-shadow, none);
        pointer-events: none;
        z-index: 100;
      }
      .tip.bottom {
        bottom: auto;
        top: calc(100% + 6px);
      }
      :host(:hover) .tip:not(.popover) {
        display: block;
      }
      :host([multiline]) .tip {
        white-space: normal;
        width: max-content;
        max-width: var(--sfx-tooltip-max-width, 280px);
        text-align: start;
        line-height: var(--sfx-tooltip-line-height, 1.4);
        overflow-wrap: anywhere;
      }
      /* Top-layer tip: neutralise the UA popover styles; coordinates are set from JS. */
      .tip.popover {
        position: fixed;
        inset: auto;
        margin: 0;
        border: 0;
        transform: none;
        overflow: visible;
      }
      .tip.popover:popover-open {
        display: block;
      }
    `];let Mt=vo;ii([f()],Mt.prototype,"text");ii([f()],Mt.prototype,"placement");ii([f({type:Boolean,reflect:!0})],Mt.prototype,"multiline");ii([f({type:Boolean,reflect:!0})],Mt.prototype,"floating");ii([et(".tip")],Mt.prototype,"_tip");var Jf=Object.getOwnPropertyDescriptor,Zf=(t,e,s,i)=>{for(var r=i>1?void 0:i?Jf(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=a(r)||r);return r};let Ia=class extends Mt{};Ia=Zf([P("sfx-tooltip")],Ia);var eg=Object.defineProperty,po=(t,e,s,i)=>{for(var r=void 0,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=a(e,s,r)||r);return r&&eg(e,s,r),r};const bo=class bo extends T{constructor(){super(...arguments),this.t=$i,this.duration=6e3,this._toasts=[],this._nextId=0}show(e,s="error"){const i=++this._nextId;this._toasts=[...this._toasts,{id:i,message:e,type:s,leaving:!1}],setTimeout(()=>this._dismiss(i),this.duration)}_dismiss(e){const s=this._toasts.findIndex(r=>r.id===e);if(s===-1)return;const i=[...this._toasts];i[s]={...i[s],leaving:!0},this._toasts=i,setTimeout(()=>{this._toasts=this._toasts.filter(r=>r.id!==e)},200)}_iconForType(e){return e==="error"?d`<svg
        class="toast-icon"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      >
        <circle cx="8" cy="8" r="6.5" />
        <line x1="8" y1="5" x2="8" y2="8.5" />
        <circle cx="8" cy="11" r="0.5" fill="currentColor" stroke="none" />
      </svg>`:e==="warning"?d`<svg
        class="toast-icon"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M8 1.5l6.5 12H1.5z" />
        <line x1="8" y1="6.5" x2="8" y2="9.5" />
        <circle cx="8" cy="11.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>`:d`<svg
      class="toast-icon"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
    >
      <circle cx="8" cy="8" r="6.5" />
      <line x1="8" y1="7" x2="8" y2="11" />
      <circle cx="8" cy="5" r="0.5" fill="currentColor" stroke="none" />
    </svg>`}render(){return this._toasts.length===0?d``:d`
      <div class="toast-stack">
        ${this._toasts.map(e=>d`
            <div class="toast toast--${e.type} ${e.leaving?"leaving":""}" role="alert">
              ${this._iconForType(e.type)}
              <span class="toast-msg">${e.message}</span>
              <button
                class="toast-close"
                @click=${()=>this._dismiss(e.id)}
                aria-label=${this.t("dismiss","Dismiss")}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                >
                  <line x1="4" y1="4" x2="12" y2="12" />
                  <line x1="12" y1="4" x2="4" y2="12" />
                </svg>
              </button>
            </div>
          `)}
      </div>
    `}};bo.styles=E`
    :host {
      display: block;
      position: absolute;
      bottom: 12px;
      right: 12px;
      z-index: 1050;
      pointer-events: none;
      font-family: var(--sfx-up-font, inherit);
    }

    .toast-stack {
      display: flex;
      flex-direction: column-reverse;
      gap: 6px;
      align-items: flex-end;
    }

    .toast {
      pointer-events: auto;
      display: flex;
      align-items: flex-start;
      gap: 8px;
      max-width: 360px;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      line-height: 1.4;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      animation: toast-in 0.25s ease forwards;
      word-break: break-word;
    }
    .toast.leaving {
      animation: toast-out 0.2s ease forwards;
    }

    .toast--error {
      background: #fef2f2;
      color: #991b1b;
      border: 1px solid #fecaca;
    }
    .toast--warning {
      background: #fffbeb;
      color: #92400e;
      border: 1px solid #fde68a;
    }
    .toast--info {
      background: #eff6ff;
      color: #1e40af;
      border: 1px solid #bfdbfe;
    }

    .toast-icon {
      flex-shrink: 0;
      width: 16px;
      height: 16px;
      margin-top: 1px;
    }

    .toast-msg {
      flex: 1;
      min-width: 0;
    }

    .toast-close {
      flex-shrink: 0;
      width: 18px;
      height: 18px;
      border: none;
      background: none;
      cursor: pointer;
      padding: 0;
      color: inherit;
      opacity: 0.5;
      transition: opacity 0.12s;
    }
    .toast-close:hover {
      opacity: 1;
    }

    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateY(8px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    @keyframes toast-out {
      from {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      to {
        opacity: 0;
        transform: translateY(8px) scale(0.96);
      }
    }
  `;let gs=bo;po([f({attribute:!1})],gs.prototype,"t");po([f({type:Number})],gs.prototype,"duration");po([y()],gs.prototype,"_toasts");nl("sfx-toast",gs);var tg=Object.defineProperty,sg=Object.getOwnPropertyDescriptor,uo=(t,e,s,i)=>{for(var r=i>1?void 0:i?sg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&tg(e,s,r),r};let Xs=class extends T{constructor(){super(...arguments),this.open=!1,this.align="start",this._handleOutsideClick=t=>{this.open&&!t.composedPath().includes(this)&&(this.open=!1)},this._handleKeyDown=t=>{t.key==="Escape"&&this.open&&(this.open=!1)}}render(){return d`
      <slot name="trigger" @click=${()=>this.open=!this.open}></slot>
      <div class="content ${this.align==="end"?"end":""} ${this.open?"open":""}">
        <slot></slot>
      </div>
    `}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._handleOutsideClick),document.addEventListener("keydown",this._handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._handleOutsideClick),document.removeEventListener("keydown",this._handleKeyDown)}};Xs.styles=[E`
      :host {
        position: relative;
        display: inline-block;
      }
      .content {
        display: none;
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        z-index: 50;
        min-width: 200px;
        background: var(--sfx-card, oklch(1 0 0));
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        padding: 8px;
      }
      .content.end {
        left: auto;
        right: 0;
      }
      .content.open {
        display: block;
      }
    `];uo([y()],Xs.prototype,"open",2);uo([f()],Xs.prototype,"align",2);Xs=uo([P("sfx-popover")],Xs);var ig=Object.defineProperty,rg=Object.getOwnPropertyDescriptor,Qi=(t,e,s,i)=>{for(var r=i>1?void 0:i?rg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&ig(e,s,r),r};let ms=class extends T{constructor(){super(...arguments),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this._hasLabel=!1,this._handleHostClick=()=>{this.dispatchEvent(new CustomEvent("sfx-toggle",{detail:{checked:!this.checked},bubbles:!0,composed:!0}))}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this._handleHostClick)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this._handleHostClick)}_onSlotChange(t){const e=t.target;this._hasLabel=e.assignedNodes({flatten:!0}).length>0,this.requestUpdate()}render(){return d`
      <div class="box">
        <svg
          class="check"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M20 6 9 17l-5-5"></path>
        </svg>
        <svg
          class="dash"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 12h14"></path>
        </svg>
      </div>
      <span class="label" ?hidden=${!this._hasLabel}
        ><slot @slotchange=${this._onSlotChange}></slot
      ></span>
    `}};ms.styles=[E`
      :host {
        display: inline-flex;
        align-items: center;
        cursor: pointer;
      }
      .box {
        width: 16px;
        height: 16px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 150ms;
        background: var(--sfx-background, oklch(1 0 0));
      }
      :host(:hover) .box {
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      :host([checked]) .box {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .check {
        display: none;
        color: var(--sfx-primary-foreground, oklch(1 0 0));
      }
      :host([checked]) .check {
        display: block;
      }
      :host([indeterminate]) .box {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .dash {
        display: none;
        color: var(--sfx-primary-foreground, oklch(1 0 0));
      }
      :host([indeterminate]:not([checked])) .dash {
        display: block;
      }
      :host([indeterminate]:not([checked])) .check {
        display: none;
      }
      :host([disabled]) {
        opacity: 0.5;
        pointer-events: none;
      }
      .label {
        margin-left: var(--sfx-checkbox-gap, 8px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        display: inline-flex;
        align-items: center;
      }
      .label[hidden] {
        display: none;
      }
    `];Qi([f({type:Boolean,reflect:!0})],ms.prototype,"checked",2);Qi([f({type:Boolean,reflect:!0})],ms.prototype,"indeterminate",2);Qi([f({type:Boolean,reflect:!0})],ms.prototype,"disabled",2);ms=Qi([P("sfx-checkbox")],ms);var og=Object.defineProperty,ag=Object.getOwnPropertyDescriptor,ss=(t,e,s,i)=>{for(var r=i>1?void 0:i?ag(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&og(e,s,r),r};let _t=class extends T{constructor(){super(...arguments),this.value="",this.options=[],this.disabled=!1,this.clearable=!1,this.direction="vertical",this._onKeydown=t=>{const e=this.options.filter(r=>!this.disabled&&!r.disabled);if(e.length===0)return;const s=e.findIndex(r=>r.value===this.value);let i=null;switch(t.key){case"ArrowDown":case"ArrowRight":t.preventDefault(),i=s<0?0:(s+1)%e.length;break;case"ArrowUp":case"ArrowLeft":t.preventDefault(),i=s<0?e.length-1:(s-1+e.length)%e.length;break;case" ":case"Enter":t.preventDefault(),s>=0?this._select(e[s]):e.length>0&&this._select(e[0]);return;default:return}i!==null&&this._select(e[i])}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","radiogroup"),this.hasAttribute("tabindex")||this.setAttribute("tabindex","0"),this.addEventListener("keydown",this._onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._onKeydown)}render(){return d`
      ${this.options.map(t=>d`
          <div
            class="option"
            role="radio"
            aria-checked=${t.value===this.value}
            aria-disabled=${this.disabled||t.disabled?"true":m}
            @click=${()=>this._select(t)}
          >
            <div class="radio"><div class="dot"></div></div>
            ${t.icon?d`<sfx-icon name=${t.icon} .size=${16}></sfx-icon>`:m}
            <span class="label">${t.label}</span>
          </div>
        `)}
    `}_select(t){if(this.disabled||t.disabled)return;const e=this.clearable&&t.value===this.value?"":t.value;this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:e},bubbles:!0,composed:!0}))}};_t.styles=[ei,E`
      :host {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      :host([direction='horizontal']) {
        flex-direction: row;
        gap: 16px;
      }
      :host([columns='2']) {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .option {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        padding: 2px 0;
      }
      .option[aria-disabled='true'] {
        opacity: 0.5;
        cursor: default;
        pointer-events: none;
      }
      .radio {
        width: 18px;
        height: 18px;
        min-width: 18px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: border-color 150ms;
        background: var(--sfx-background, oklch(1 0 0));
      }
      .radio .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: transparent;
        transition: background 150ms;
      }
      .option:hover .radio {
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      .option[aria-checked='true'] .radio {
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .option[aria-checked='true'] .radio .dot {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .label {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: inherit;
        user-select: none;
      }
    `];ss([f()],_t.prototype,"value",2);ss([f({type:Array})],_t.prototype,"options",2);ss([f({type:Boolean})],_t.prototype,"disabled",2);ss([f({type:Boolean})],_t.prototype,"clearable",2);ss([f({reflect:!0})],_t.prototype,"direction",2);ss([f({reflect:!0})],_t.prototype,"columns",2);_t=ss([P("sfx-radio-group")],_t);var ng=Object.defineProperty,lg=Object.getOwnPropertyDescriptor,Me=(t,e,s,i)=>{for(var r=i>1?void 0:i?lg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&ng(e,s,r),r};let Ce=class extends T{constructor(){super(...arguments),this.value="",this.label="",this.variant="default",this.clearable=!1,this.options=[],this._open=!1,this._focusedIndex=-1,this._menuPosition="below",this._menuAlign="align-left",this._menuTop=0,this._menuBottom=0,this._menuLeft=0,this._menuRight=0,this._menuWidth=0,this._handleOutsideClick=t=>{t.composedPath().includes(this)||(this._open=!1,document.removeEventListener("click",this._handleOutsideClick))}}close(){this._open=!1}render(){const t=this.options.find(s=>s.value===this.value),e="sfx-dropdown-menu";return d`
      <button
        class="trigger"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded=${this._open}
        aria-controls=${e}
        @click=${this._toggle}
        @keydown=${this._handleTriggerKeydown}
      >
        ${t!=null&&t.icon?d`<sfx-icon name=${t.icon} .size=${16}></sfx-icon>`:m}
        ${this.label?d`<span class="label">${this.label}${t?": ":""}</span>`:m}${t?t.label:""}
        ${this.clearable&&t?d`<span class="clear-trigger" @click=${this._clear}
              ><sfx-icon name="close" .size=${12}></sfx-icon
            ></span>`:d`<sfx-icon name="chevron-down" .size=${14}></sfx-icon>`}
      </button>
      ${this._open?d`
            <div
              id=${e}
              class="menu ${this._menuPosition} ${this._menuAlign}"
              ${N({[this._menuPosition==="below"?"top":"bottom"]:`${this._menuPosition==="below"?this._menuTop:this._menuBottom}px`,[this._menuAlign==="align-left"?"left":"right"]:`${this._menuAlign==="align-left"?this._menuLeft:this._menuRight}px`,...this._menuWidth?{"min-width":`${this._menuWidth}px`}:{}})}
              role="listbox"
              @keydown=${this._handleMenuKeydown}
            >
              ${this.options.map((s,i)=>d`
                  <button
                    class="option ${i===this._focusedIndex?"focused":""}"
                    role="option"
                    aria-selected=${s.value===this.value}
                    @click=${()=>this._select(s.value)}
                    @mouseenter=${()=>{this._focusedIndex=i}}
                  >
                    <span class="option-label">
                      ${s.icon?d`<sfx-icon name=${s.icon} .size=${16}></sfx-icon>`:m}
                      ${s.label}
                    </span>
                    ${s.value===this.value?d`<sfx-icon name="check" .size=${14}></sfx-icon>`:m}
                  </button>
                `)}
            </div>
          `:m}
    `}_toggle(){this._open=!this._open,this._open?(this._focusedIndex=this.options.findIndex(t=>t.value===this.value),this._updateMenuPosition(),this.dispatchEvent(new CustomEvent("dropdown-open",{bubbles:!0,composed:!0})),document.addEventListener("click",this._handleOutsideClick),this.updateComplete.then(()=>this._focusCurrentOption())):document.removeEventListener("click",this._handleOutsideClick)}_clear(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:""},bubbles:!0,composed:!0}))}_select(t){this._open=!1,document.removeEventListener("click",this._handleOutsideClick),this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:t},bubbles:!0,composed:!0}))}_updateMenuPosition(){const t=this.getBoundingClientRect();this._menuWidth=t.width;const e=window.innerHeight-t.bottom,s=t.top,i=Math.min(this.options.length*36+8,300);this._menuPosition=e<i&&s>e?"above":"below",this._menuPosition==="below"?this._menuTop=t.bottom+4:this._menuBottom=window.innerHeight-t.top+4;const r=window.innerWidth-t.left;this._menuAlign=r<200?"align-right":"align-left",this._menuAlign==="align-left"?this._menuLeft=t.left:this._menuRight=window.innerWidth-t.right}_handleTriggerKeydown(t){t.key==="ArrowDown"||t.key==="ArrowUp"||t.key==="Enter"||t.key===" "?(t.preventDefault(),this._open||(this._open=!0,this._focusedIndex=t.key==="ArrowUp"?this.options.length-1:Math.max(0,this.options.findIndex(e=>e.value===this.value)),this._updateMenuPosition(),this.dispatchEvent(new CustomEvent("dropdown-open",{bubbles:!0,composed:!0})),document.addEventListener("click",this._handleOutsideClick),this.updateComplete.then(()=>this._focusCurrentOption()))):t.key==="Escape"&&this._open&&(t.preventDefault(),t.stopPropagation(),this._open=!1,document.removeEventListener("click",this._handleOutsideClick))}_handleMenuKeydown(t){var e,s,i,r;switch(t.key){case"ArrowDown":t.preventDefault(),this._focusedIndex=(this._focusedIndex+1)%this.options.length,this._focusCurrentOption();break;case"ArrowUp":t.preventDefault(),this._focusedIndex=(this._focusedIndex-1+this.options.length)%this.options.length,this._focusCurrentOption();break;case"Enter":case" ":t.preventDefault(),this._focusedIndex>=0&&this._focusedIndex<this.options.length&&(this._select(this.options[this._focusedIndex].value),(s=(e=this.shadowRoot)==null?void 0:e.querySelector(".trigger"))==null||s.focus());break;case"Escape":t.preventDefault(),t.stopPropagation(),this._open=!1,document.removeEventListener("click",this._handleOutsideClick),(r=(i=this.shadowRoot)==null?void 0:i.querySelector(".trigger"))==null||r.focus();break;case"Tab":this._open=!1,document.removeEventListener("click",this._handleOutsideClick);break;case"Home":t.preventDefault(),this._focusedIndex=0,this._focusCurrentOption();break;case"End":t.preventDefault(),this._focusedIndex=this.options.length-1,this._focusCurrentOption();break}}_focusCurrentOption(){var e;const t=(e=this.shadowRoot)==null?void 0:e.querySelectorAll(".option");t&&this._focusedIndex>=0&&this._focusedIndex<t.length&&t[this._focusedIndex].focus()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._handleOutsideClick)}};Ce.styles=[ei,E`
      :host {
        position: relative;
        display: inline-block;
      }
      .trigger {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        height: 36px;
        padding: 0 12px;
        box-sizing: border-box;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        background: var(--sfx-background, oklch(1 0 0));
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: inherit;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        cursor: pointer;
        white-space: nowrap;
      }
      .trigger:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      :host([variant='borderless']) .trigger {
        border-color: transparent;
        background: none;
      }
      :host([variant='borderless']) .trigger:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .menu {
        position: fixed;
        z-index: 50;
        min-width: 160px;
        background: var(--sfx-card, oklch(1 0 0));
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        padding: 4px;
      }
      .menu.below {
        bottom: auto;
      }
      .menu.above {
        top: auto;
      }
      .menu.align-left {
        right: auto;
      }
      .menu.align-right {
        left: auto;
      }
      .option {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 6px 12px;
        justify-content: space-between;
        border: none;
        background: none;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: inherit;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        text-align: left;
        cursor: pointer;
        border-radius: 4px;
      }
      .option:hover,
      .option.focused {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .option-label {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .option[aria-selected='true'] {
        background: var(--sfx-selection-bg, oklch(0.578 0.198 268.129 / 0.08));
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .option[aria-selected='true'] > sfx-icon {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .trigger .label {
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      }
      .clear-trigger {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        margin: 0 -4px 0 auto;
        border: none;
        background: none;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        cursor: pointer;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .clear-trigger:hover {
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .clear-trigger sfx-icon {
        color: inherit;
      }
      .trigger sfx-icon {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        margin-left: auto;
      }
      .option sfx-icon {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .option[aria-selected='true'] sfx-icon {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
    `];Me([f()],Ce.prototype,"value",2);Me([f()],Ce.prototype,"label",2);Me([f({reflect:!0})],Ce.prototype,"variant",2);Me([f({type:Boolean})],Ce.prototype,"clearable",2);Me([f({type:Array})],Ce.prototype,"options",2);Me([y()],Ce.prototype,"_open",2);Me([y()],Ce.prototype,"_focusedIndex",2);Me([y()],Ce.prototype,"_menuPosition",2);Me([y()],Ce.prototype,"_menuAlign",2);Me([y()],Ce.prototype,"_menuTop",2);Me([y()],Ce.prototype,"_menuBottom",2);Me([y()],Ce.prototype,"_menuLeft",2);Me([y()],Ce.prototype,"_menuRight",2);Me([y()],Ce.prototype,"_menuWidth",2);Ce=Me([P("sfx-dropdown")],Ce);var cg=Object.defineProperty,dg=Object.getOwnPropertyDescriptor,ri=(t,e,s,i)=>{for(var r=i>1?void 0:i?dg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&cg(e,s,r),r};let Xt=class extends T{constructor(){super(...arguments),this.heading="File info",this.rows=[],this.collapsible=!1,this.open=!0}toggle(){this.collapsible&&(this.open=!this.open)}renderHead(){const t=d`<span>${this.heading}</span><span class="spacer"></span>`;return this.collapsible?d`<button
      class="head"
      type="button"
      aria-expanded=${this.open?"true":"false"}
      @click=${()=>this.toggle()}
    >
      ${t}
      <svg class="chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="m6 9 6 6 6-6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>`:d`<div class="head">${t}</div>`}render(){return d`
      ${this.renderHead()}
      ${this.open?d`<dl>
            ${this.rows.map(t=>d`<dt>${t.label}</dt>
                  <dd title=${t.title??t.value}>${t.value}</dd>`)}
          </dl>`:m}
    `}};Xt.styles=E`
    :host {
      display: block;
      font-family: var(--sfx-font-family, system-ui, -apple-system, sans-serif);
    }
    .head {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      margin: 0;
      padding: 0;
      background: none;
      border: none;
      font: inherit;
      font-weight: 600;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      text-align: left;
    }
    button.head {
      cursor: pointer;
    }
    .head .spacer {
      flex: 1;
    }
    .chevron {
      width: 16px;
      height: 16px;
      flex: 0 0 auto;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      transition: transform 0.15s ease;
    }
    :host([open]) .chevron {
      transform: rotate(180deg);
    }
    dl {
      display: grid;
      grid-template-columns: 92px 1fr;
      gap: 9px 10px;
      margin: 12px 0 0;
      font-size: 13px;
    }
    dt {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    dd {
      margin: 0;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `;ri([f()],Xt.prototype,"heading",2);ri([f({attribute:!1})],Xt.prototype,"rows",2);ri([f({type:Boolean})],Xt.prototype,"collapsible",2);ri([f({type:Boolean,reflect:!0})],Xt.prototype,"open",2);Xt=ri([P("sfx-asset-info")],Xt);var hg=Object.defineProperty,pg=Object.getOwnPropertyDescriptor,fo=(t,e,s,i)=>{for(var r=i>1?void 0:i?pg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&hg(e,s,r),r};let Js=class extends T{constructor(){super(...arguments),this.items=[],this.rootLabel="Root"}_navigate(t){this.dispatchEvent(new CustomEvent("breadcrumb-navigate",{detail:{uuid:t},bubbles:!0,composed:!0}))}render(){return this.items.length===0?d``:d`
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <button @click=${()=>this._navigate("")}>${this.rootLabel}</button>
        ${this.items.map((t,e)=>d`
            <sfx-icon name="chevron-right" .size=${14}></sfx-icon>
            ${e<this.items.length-1?d`<button @click=${()=>this._navigate(t.uuid)}>${t.name}</button>`:d`<span class="current">${t.name}</span>`}
          `)}
      </nav>
    `}};Js.styles=E`
    :host {
      display: block;
      padding: 4px 20px 12px;
    }
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: var(--sfx-font-size-sm, 0.875rem);
    }
    button {
      border: none;
      background: none;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      cursor: pointer;
      padding: 4px 6px;
      border-radius: 4px;
      font-family: var(--sfx-font-family, system-ui, sans-serif);
      font-size: var(--sfx-font-size-sm, 0.875rem);
    }
    button:first-child {
      margin-left: -6px;
    }
    button:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .current {
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      font-weight: 500;
      padding: 4px 6px;
    }
    sfx-icon {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
  `;fo([f({type:Array})],Js.prototype,"items",2);fo([f()],Js.prototype,"rootLabel",2);Js=fo([P("sfx-breadcrumb")],Js);var ug=Object.defineProperty,fg=Object.getOwnPropertyDescriptor,qe=(t,e,s,i)=>{for(var r=i>1?void 0:i?fg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&ug(e,s,r),r};let ge=class extends T{constructor(){super(...arguments),this.kind="confirm",this.heading="",this.message="",this.value="",this.placeholder="",this.confirmLabel="Confirm",this.cancelLabel="Cancel",this.danger=!1,this.loading=!1,this.confirmDisabled=!1,this.error=null,this._handleDocKeyDown=t=>{t.key==="Escape"&&ge._stack[ge._stack.length-1]===this&&(t.preventDefault(),this._cancel())}}connectedCallback(){super.connectedCallback(),ge._stack.push(this),document.addEventListener("keydown",this._handleDocKeyDown),requestAnimationFrame(()=>{var t,e;(t=this._input)==null||t.focus(),(e=this._input)==null||e.select()})}disconnectedCallback(){document.removeEventListener("keydown",this._handleDocKeyDown),ge._stack=ge._stack.filter(t=>t!==this),super.disconnectedCallback()}get inputValue(){var t;return(((t=this._input)==null?void 0:t.value)??this.value).trim()}_onInput(t){this.dispatchEvent(new CustomEvent("sfx-dialog-input",{detail:{value:t.target.value},bubbles:!0,composed:!0}))}_confirm(){this.loading||this.confirmDisabled||this.dispatchEvent(new CustomEvent("sfx-dialog-confirm",{detail:{value:this.kind==="prompt"?this.inputValue:""},bubbles:!0,composed:!0}))}_cancel(){this.dispatchEvent(new CustomEvent("sfx-dialog-cancel",{bubbles:!0,composed:!0}))}_onBackdrop(t){t.target===t.currentTarget&&this._cancel()}_onInputKeyDown(t){t.key==="Enter"&&(t.preventDefault(),this._confirm())}render(){return d`
      <div class="backdrop" @click=${this._onBackdrop}>
        <div class="dialog" role="dialog" aria-modal="true" aria-label=${this.heading}>
          ${this.heading?d`<div class="title">${this.heading}</div>`:m}
          ${this.message&&this.kind==="confirm"?d`<div class="message">${this.message}</div>`:m}
          <slot></slot>
          ${this.kind==="prompt"?d`<input
                type="text"
                placeholder=${this.placeholder}
                .value=${this.value}
                ?disabled=${this.loading}
                @input=${this._onInput}
                @keydown=${this._onInputKeyDown}
                aria-label=${this.heading||this.placeholder}
                aria-invalid=${this.error?"true":"false"}
              />`:m}
          ${this.error?d`<div class="error" role="alert">${this.error}</div>`:m}
          <div class="actions">
            <button class="btn" @click=${this._cancel}>${this.cancelLabel}</button>
            <button
              class="btn ${this.danger?"btn-danger":"btn-primary"}"
              @click=${this._confirm}
              ?disabled=${this.loading||this.confirmDisabled}
            >
              ${this.loading?d`<span class="loading-content"
                    ><sfx-spinner .size=${14}></sfx-spinner> ${this.confirmLabel}</span
                  >`:this.confirmLabel}
            </button>
          </div>
        </div>
      </div>
    `}};ge.styles=[ei,al,E`
      :host {
        display: block;
      }
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: var(--sfx-dialog-z-index, 100);
        background: oklch(0 0 0 / 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        animation: sfx-dlg-backdrop-in 150ms ease-out;
      }
      .dialog {
        background: var(--sfx-background, oklch(1 0 0));
        border-radius: var(--sfx-radius-lg, 12px);
        padding: 24px 28px 20px;
        max-width: var(--sfx-dialog-max-width, 440px);
        width: 90%;
        box-shadow: 0 16px 48px oklch(0 0 0 / 0.16);
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        animation: sfx-dlg-dialog-in 180ms ease-out;
      }
      @keyframes sfx-dlg-backdrop-in {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @keyframes sfx-dlg-dialog-in {
        from {
          opacity: 0;
          transform: scale(0.96);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .backdrop,
        .dialog {
          animation: none;
        }
      }
      .title {
        font-size: 1rem;
        font-weight: 600;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        margin-bottom: 6px;
      }
      .message {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        margin-bottom: 16px;
        line-height: 1.5;
      }
      ::slotted(*) {
        margin-bottom: 16px;
      }
      input {
        width: 100%;
        box-sizing: border-box;
        height: 36px;
        padding: 0 12px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-background, oklch(1 0 0));
        outline: none;
      }
      input:hover {
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      input:focus {
        border-color: var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
        box-shadow: 0 0 0 2px var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
      }
      .error {
        font-size: 0.8125rem;
        color: var(--sfx-destructive, oklch(0.577 0.245 27.325));
        margin: 6px 0 0;
        line-height: 1.25rem;
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        margin-top: 16px;
      }
      .btn {
        padding: 8px 20px;
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        cursor: pointer;
        transition: background 100ms;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        background: var(--sfx-background, oklch(1 0 0));
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .btn:not(.btn-primary):not(.btn-danger):hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .btn-primary {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: var(--sfx-primary-foreground, oklch(1 0 0));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .btn-danger {
        background: var(--sfx-destructive, oklch(0.577 0.245 27.325));
        color: var(--sfx-destructive-foreground, oklch(1 0 0));
        border-color: var(--sfx-destructive, oklch(0.577 0.245 27.325));
      }
      .btn-primary:hover,
      .btn-danger:hover {
        opacity: 0.9;
      }
      .btn:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .loading-content {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    `];ge._stack=[];qe([f()],ge.prototype,"kind",2);qe([f()],ge.prototype,"heading",2);qe([f()],ge.prototype,"message",2);qe([f()],ge.prototype,"value",2);qe([f()],ge.prototype,"placeholder",2);qe([f()],ge.prototype,"confirmLabel",2);qe([f()],ge.prototype,"cancelLabel",2);qe([f({type:Boolean})],ge.prototype,"danger",2);qe([f({type:Boolean})],ge.prototype,"loading",2);qe([f({type:Boolean})],ge.prototype,"confirmDisabled",2);qe([f()],ge.prototype,"error",2);qe([et("input")],ge.prototype,"_input",2);ge=qe([P("sfx-dialog")],ge);var gg=Object.defineProperty,mg=Object.getOwnPropertyDescriptor,is=(t,e,s,i)=>{for(var r=i>1?void 0:i?mg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&gg(e,s,r),r};function Ts(t){const e=new Date(t);return e.setHours(0,0,0,0),e}function Da(t,e){return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()}let xt=class extends T{constructor(){super(...arguments),this.value=null,this.minDate=null,this.maxDate=null,this.locale="",this._viewYear=0,this._viewMonth=0,this._viewInitialized=!1}willUpdate(){if(!this._viewInitialized){this._viewInitialized=!0;const t=this.value??new Date;this._viewYear=t.getFullYear(),this._viewMonth=t.getMonth()}}get _locale(){return this.locale||document.documentElement.lang||"en"}get _monthOptions(){const t=new Intl.DateTimeFormat(this._locale,{month:"long"});return Array.from({length:12},(e,s)=>({value:String(s),label:t.format(new Date(2e3,s,1))}))}get _yearOptions(){var s,i;const t=((s=this.minDate)==null?void 0:s.getFullYear())??this._viewYear-10,e=((i=this.maxDate)==null?void 0:i.getFullYear())??this._viewYear+10;return Array.from({length:e-t+1},(r,o)=>{const a=t+o;return{value:String(a),label:String(a)}})}get _weekdayLabels(){const t=new Intl.DateTimeFormat(this._locale,{weekday:"short"});return Array.from({length:7},(e,s)=>{const i=t.format(new Date(2e3,0,3+s)).slice(0,2);return i.charAt(0).toUpperCase()+i.slice(1)})}get _days(){const e=(new Date(this._viewYear,this._viewMonth,1).getDay()+6)%7,s=new Date(this._viewYear,this._viewMonth,1-e);return Array.from({length:42},(i,r)=>{const o=new Date(s.getFullYear(),s.getMonth(),s.getDate()+r);return{date:o,outside:o.getMonth()!==this._viewMonth}})}_isDisabled(t){return!!(this.minDate&&Ts(t)<Ts(this.minDate)||this.maxDate&&Ts(t)>Ts(this.maxDate))}_prevMonth(){this._viewMonth===0?(this._viewMonth=11,this._viewYear-=1):this._viewMonth-=1}_nextMonth(){this._viewMonth===11?(this._viewMonth=0,this._viewYear+=1):this._viewMonth+=1}_selectDay(t){this._isDisabled(t)||this.dispatchEvent(new CustomEvent("sfx-select",{detail:{date:t},bubbles:!0,composed:!0}))}render(){const t=Ts(new Date);return d`
      <div class="header">
        <button class="nav-btn" aria-label="Previous month" @click=${()=>this._prevMonth()}>
          <sfx-icon name="chevron-left" .size=${16}></sfx-icon>
        </button>
        <sfx-dropdown
          class="month-select"
          variant="borderless"
          .options=${this._monthOptions}
          .value=${String(this._viewMonth)}
          @sfx-change=${e=>{this._viewMonth=Number(e.detail.value)}}
        ></sfx-dropdown>
        <sfx-dropdown
          class="year-select"
          variant="borderless"
          .options=${this._yearOptions}
          .value=${String(this._viewYear)}
          @sfx-change=${e=>{this._viewYear=Number(e.detail.value)}}
        ></sfx-dropdown>
        <button class="nav-btn" aria-label="Next month" @click=${()=>this._nextMonth()}>
          <sfx-icon name="chevron-right" .size=${16}></sfx-icon>
        </button>
      </div>
      <div class="weekdays">
        ${this._weekdayLabels.map(e=>d`<span class="weekday">${e}</span>`)}
      </div>
      <div class="days">
        ${this._days.map(({date:e,outside:s})=>{const i=this._isDisabled(e),r=Da(e,t),o=this.value?Da(e,this.value):!1,a=["day",s&&"outside",r&&"today",o&&"selected"].filter(Boolean).join(" ");return d`
            <button class=${a} ?disabled=${i} @click=${()=>this._selectDay(e)}>
              ${e.getDate()}
            </button>
          `})}
      </div>
    `}};xt.styles=[ei,su,E`
      :host {
        display: block;
        width: 264px;
        font-family: inherit;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 2px;
        margin-bottom: 8px;
      }
      .nav-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        flex-shrink: 0;
        border: none;
        border-radius: var(--sfx-radius-sm, 6px);
        background: none;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        cursor: pointer;
      }
      .nav-btn:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .month-select,
      .year-select {
        flex: 1;
        min-width: 0;
      }
      .weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        margin-bottom: 4px;
      }
      .weekday {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 28px;
        font-size: 0.75rem;
        font-weight: 500;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .days {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 2px;
      }
      .day {
        display: flex;
        align-items: center;
        justify-content: center;
        aspect-ratio: 1;
        border: none;
        border-radius: 9999px;
        background: none;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: inherit;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        cursor: pointer;
      }
      .day:hover:not(:disabled) {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .day.outside {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .day.today {
        background: var(--sfx-selection-bg, oklch(0.578 0.198 268.129 / 0.08));
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        font-weight: 500;
      }
      .day.selected,
      .day.selected.today {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: var(--sfx-primary-foreground, oklch(1 0 0));
        font-weight: 500;
      }
      .day:disabled {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        opacity: 0.4;
        cursor: default;
      }
    `];is([f({attribute:!1})],xt.prototype,"value",2);is([f({attribute:!1})],xt.prototype,"minDate",2);is([f({attribute:!1})],xt.prototype,"maxDate",2);is([f()],xt.prototype,"locale",2);is([y()],xt.prototype,"_viewYear",2);is([y()],xt.prototype,"_viewMonth",2);xt=is([P("sfx-calendar")],xt);var vg=Object.defineProperty,bg=Object.getOwnPropertyDescriptor,Ne=(t,e,s,i)=>{for(var r=i>1?void 0:i?bg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&vg(e,s,r),r};function Os(t){if(!t)return null;const[e,s,i]=t.split("-").map(Number);return!e||!s||!i?null:new Date(e,s-1,i)}function Ra(t){const e=t.getFullYear(),s=String(t.getMonth()+1).padStart(2,"0"),i=String(t.getDate()).padStart(2,"0");return`${e}-${s}-${i}`}function _g(t){return new Intl.DateTimeFormat(t,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(2e3,0,1)).map(e=>e.type).filter(e=>e==="month"||e==="day"||e==="year")}function za(t){return new Intl.DateTimeFormat(t,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(2e3,0,1)).map(e=>{switch(e.type){case"month":return"MM";case"day":return"DD";case"year":return"YYYY";default:return e.value}}).join("")}function xg(t,e){const s=t.split(/[^0-9]+/).filter(Boolean);if(s.length!==3)return null;const i=_g(e),r={};for(const[c,h]of i.entries()){const u=s[c];if(h==="year"?u.length!==4:u.length>2)return null;r[h]=Number(u)}const{month:o,day:a,year:n}=r;if(!o||!a||!n||o<1||o>12||a<1||a>31)return null;const l=new Date(n,o-1,a);return l.getFullYear()!==n||l.getMonth()!==o-1||l.getDate()!==a?null:l}let Fe=class extends T{constructor(){super(...arguments),this.value="",this.min="",this.max="",this.placeholder="",this.disabled=!1,this.locale="",this._draft="",this._error="",this._open=!1,this._popoverTop=0,this._popoverBottom=0,this._popoverLeft=0,this._popoverPosition="below",this._openCalendar=()=>{this.disabled||this._open||(this._open=!0,this._updatePopoverPosition(),document.addEventListener("click",this._handleOutsideClick),document.addEventListener("keydown",this._handleKeyDown))},this._toggleCalendar=()=>{this.disabled||(this._open?(this._open=!1,this._cleanupListeners()):this._openCalendar())},this._handleOutsideClick=t=>{this._open&&!t.composedPath().includes(this)&&(this._open=!1,this._cleanupListeners())},this._handleKeyDown=t=>{t.key==="Escape"&&this._open&&(t.preventDefault(),t.stopPropagation(),this._open=!1,this._cleanupListeners())}}get _effectiveLocale(){return this.locale||document.documentElement.lang||"en"}get _selectedDate(){return Os(this.value)}get _displayText(){const t=this._selectedDate;return t?new Intl.DateTimeFormat(this._effectiveLocale).format(t):""}willUpdate(t){var e,s;t.has("value")&&((s=(e=this.shadowRoot)==null?void 0:e.activeElement)==null?void 0:s.tagName)!=="INPUT"&&(this._draft=this._displayText,this._error="")}render(){const t=this._selectedDate;return d`
      <div
        class="field ${this._open?"open":""} ${this.disabled?"disabled":""} ${this._error?"error":""}"
      >
        <input
          type="text"
          .value=${this._draft}
          placeholder=${this.placeholder||za(this._effectiveLocale)}
          ?disabled=${this.disabled}
          @input=${this._handleInput}
        />
        <button
          class="icon-btn"
          type="button"
          aria-label="Open calendar"
          ?disabled=${this.disabled}
          @click=${this._toggleCalendar}
        >
          <sfx-icon name="calendar" .size=${16}></sfx-icon>
        </button>
      </div>
      ${this._error?d`<div class="error-text">${this._error}</div>`:m}
      ${this._open?d`
            <div
              class="popover"
              ${N({[this._popoverPosition==="below"?"top":"bottom"]:`${this._popoverPosition==="below"?this._popoverTop:this._popoverBottom}px`,left:`${this._popoverLeft}px`})}
            >
              <sfx-calendar
                .value=${t}
                .minDate=${Os(this.min)}
                .maxDate=${Os(this.max)}
                .locale=${this.locale}
                @sfx-select=${this._handleSelect}
              ></sfx-calendar>
            </div>
          `:m}
    `}_handleInput(t){this._draft=t.target.value,this._validateAndCommit(this._draft)}_validateAndCommit(t){if(!t){this._error="",this._commit("");return}const e=xg(t,this._effectiveLocale),s=Os(this.min),i=Os(this.max),r=!!e&&(!!s&&e<s||!!i&&e>i);if(!e||r){this._error=`Invalid date. Use ${za(this._effectiveLocale)}`;return}this._error="",this._commit(Ra(e))}_commit(t){t!==this.value&&(this.value=t,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}_handleSelect(t){this._open=!1,this._cleanupListeners(),this._error="",this._commit(Ra(t.detail.date))}_updatePopoverPosition(){const t=this.getBoundingClientRect(),e=340,s=window.innerHeight-t.bottom,i=t.top;this._popoverPosition=s<e&&i>s?"above":"below",this._popoverPosition==="below"?this._popoverTop=t.bottom+4:this._popoverBottom=window.innerHeight-t.top+4,this._popoverLeft=Math.min(t.left,window.innerWidth-284)}_cleanupListeners(){document.removeEventListener("click",this._handleOutsideClick),document.removeEventListener("keydown",this._handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this._cleanupListeners()}};Fe.styles=[ei,al,E`
      :host {
        position: relative;
        display: inline-block;
        width: 100%;
        min-width: 0;
      }
      .field {
        display: flex;
        align-items: center;
        width: 100%;
        height: 36px;
        padding: 0 10px;
        box-sizing: border-box;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        background: var(--sfx-background, oklch(1 0 0));
      }
      .field:hover:not(.disabled) {
        border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .field.disabled {
        opacity: 0.5;
      }
      .field.open,
      .field:focus-within {
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .field.error {
        border-color: var(--sfx-destructive, oklch(0.577 0.215 27.325));
      }
      input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        background: none;
        padding: 0;
        margin: 0;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: inherit;
        font-size: var(--sfx-font-size-sm, 0.875rem);
      }
      input:disabled {
        cursor: default;
      }
      input::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .icon-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-left: 8px;
        padding: 0;
        border: none;
        background: none;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        cursor: pointer;
      }
      .icon-btn:disabled {
        cursor: default;
      }
      .error-text {
        font-size: 0.8125rem;
        color: var(--sfx-destructive, oklch(0.577 0.215 27.325));
        margin-top: 4px;
      }
      .popover {
        position: fixed;
        z-index: 50;
        background: var(--sfx-card, oklch(1 0 0));
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        padding: 10px;
      }
    `];Ne([f()],Fe.prototype,"value",2);Ne([f()],Fe.prototype,"min",2);Ne([f()],Fe.prototype,"max",2);Ne([f()],Fe.prototype,"placeholder",2);Ne([f({type:Boolean})],Fe.prototype,"disabled",2);Ne([f()],Fe.prototype,"locale",2);Ne([y()],Fe.prototype,"_draft",2);Ne([y()],Fe.prototype,"_error",2);Ne([y()],Fe.prototype,"_open",2);Ne([y()],Fe.prototype,"_popoverTop",2);Ne([y()],Fe.prototype,"_popoverBottom",2);Ne([y()],Fe.prototype,"_popoverLeft",2);Ne([y()],Fe.prototype,"_popoverPosition",2);Fe=Ne([P("sfx-date-input")],Fe);var yg=Object.defineProperty,wg=Object.getOwnPropertyDescriptor,Ie=(t,e,s,i)=>{for(var r=i>1?void 0:i?wg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&yg(e,s,r),r};let Ae=class extends T{constructor(){super(...arguments),this.selectedAssets=[],this.selectedFolders=[],this.totalCount=0,this.totalIsLowerBound=!1,this.totalFolderCount=0,this.isSelectingAll=!1,this.multiSelect=!0,this.showTransform=!1,this.permissionChecking=!1,this.permissionProgress={done:0,total:0},this.permissionBlocked=!1,this.permissionTooltip="",this.t=(t,e)=>typeof e=="string"?e:t}get _totalSelected(){return this.selectedAssets.length+this.selectedFolders.length}_formatCount(){const{t}=this,e=this.selectedAssets.length,s=this.selectedFolders.length;if(s===0)return t("assetsSelected",{count:e,defaultValue_one:"{{count}} asset selected",defaultValue_other:"{{count}} assets selected"});if(e===0)return t("foldersSelected",{count:s,defaultValue_one:"{{count}} folder selected",defaultValue_other:"{{count}} folders selected"});const i=t("foldersCount",{count:s,defaultValue_one:"{{count}} folder",defaultValue_other:"{{count}} folders"}),r=t("assetsCount",{count:e,defaultValue_one:"{{count}} asset",defaultValue_other:"{{count}} assets"});return t("foldersAndAssetsSelected","{{folders}} and {{assets}} selected",{folders:i,assets:r})}get _blockedByPermissions(){return this.permissionBlocked&&!this.permissionChecking&&this._totalSelected===0}get _confirmDisabled(){return this.permissionChecking||this._totalSelected===0}_confirm(){this._confirmDisabled||this.dispatchEvent(new CustomEvent("selection-confirm",{detail:{assets:this.selectedAssets,folders:this.selectedFolders},bubbles:!0,composed:!0}))}_transform(){this._confirmDisabled||this.dispatchEvent(new CustomEvent("selection-transform",{detail:{assets:this.selectedAssets,folders:this.selectedFolders},bubbles:!0,composed:!0}))}_cancelChecks(){this.dispatchEvent(new CustomEvent("permission-cancel",{bubbles:!0,composed:!0}))}_clear(){this.dispatchEvent(new CustomEvent("selection-clear",{bubbles:!0,composed:!0}))}_canSelectMore(){if(this.maxSelections&&this._totalSelected>=this.maxSelections)return!1;const t=this._selectScope;return t==="assets"?this.totalIsLowerBound||this.selectedAssets.length<this.totalCount:t==="folders"?this.selectedFolders.length<this.totalFolderCount:this.totalIsLowerBound||this._totalSelected<this.totalCount+this.totalFolderCount}get _scopeTotal(){const t=this._selectScope;return t==="assets"?this.totalCount:t==="folders"?this.totalFolderCount:this.totalCount+this.totalFolderCount}get _selectScope(){const t=this.selectedAssets.length>0,e=this.selectedFolders.length>0;return t&&!e?"assets":e&&!t?"folders":"all"}_selectAll(){this.dispatchEvent(new CustomEvent("select-all",{detail:{scope:this._selectScope},bubbles:!0,composed:!0}))}_checkingLabel(){const{done:t,total:e}=this.permissionProgress;return e<=1?this.t("checkingPermissions","Checking permissions…"):this.t("checkingPermissionsProgress","Checking permissions… {{done}} / {{total}}",{done:Math.min(t,e),total:e})}_renderConfirm(){const t=this.t("confirm","Confirm");if(!this._blockedByPermissions)return d`<button class="btn-confirm" @click=${this._confirm}>${t}</button>`;const e=this.permissionTooltip;return d`
      <span class="confirm-wrap" title=${e}>
        <button class="btn-confirm has-info" disabled aria-describedby="confirm-tip">
          ${t}
          <!-- Lucide "info" — dam-ui's sfx-icon has no info glyph. -->
          <svg
            class="info-icon"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 16v-4"></path>
            <path d="M12 8h.01"></path>
          </svg>
        </button>
        <span id="confirm-tip" class="sr-only">${e}</span>
      </span>
    `}render(){return this._totalSelected===0&&!this.permissionChecking&&!this._blockedByPermissions?m:this.permissionChecking?d`
        <div class="bar">
          <span class="count">${this._formatCount()}</span>
          <div class="spacer"></div>
          <span class="permission-status" role="status">
            <sfx-spinner .size=${14}></sfx-spinner>${this._checkingLabel()}
          </span>
          <button class="btn-confirm" @click=${this._cancelChecks}>
            ${this.t("cancel","Cancel")}
          </button>
        </div>
      `:d`
      <div class="bar">
        <span class="count">${this._formatCount()}</span>
        ${this.multiSelect&&this._totalSelected>0?d`
              <span class="divider"></span>
              <span class="select-label">${this.t("selectColon","Select:")}</span>
              ${this._canSelectMore()?d`<button
                    class="bar-btn"
                    ?disabled=${this.isSelectingAll}
                    @click=${this._selectAll}
                  >
                    <sfx-icon name="check-check" .size=${14}></sfx-icon>${this.isSelectingAll?this.t("selecting","Selecting..."):this.maxSelections&&this.maxSelections<this._scopeTotal?this.t("selectFirst",`First ${this.maxSelections}`,{count:this.maxSelections}):this._selectScope==="assets"?this.t("selectAllAssets","Select all assets"):this._selectScope==="folders"?this.t("selectAllFolders","Select all folders"):this.t("selectAll","Select all")}
                  </button>`:m}
              <button class="bar-btn" @click=${this._clear}>
                <sfx-icon name="close" .size=${14}></sfx-icon>${this.t("deselectAll","Deselect all")}
              </button>
              ${this.maxSelections&&this._totalSelected>=this.maxSelections?d`<span class="limit-notice"
                    >${this.t("maxSelectionsAllowed",`Max ${this.maxSelections} allowed`,{count:this.maxSelections})}</span
                  >`:m}
            `:m}
        <div class="spacer"></div>
        ${this.showTransform?d`
              <button
                class="btn-confirm btn-transform"
                ?disabled=${this._confirmDisabled}
                @click=${this._transform}
              >
                ${this.t("transform","Transform")}
              </button>
            `:m}
        ${this._renderConfirm()}
      </div>
    `}};Ae.styles=E`
    :host {
      display: block;
      padding: 0 8px 8px;
    }
    .bar {
      display: flex;
      align-items: center;
      padding: 12px 20px;
      background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      border-radius: var(--sfx-radius-lg, 12px);
      animation: ap-bar-in 250ms ease-out;
    }
    @keyframes ap-bar-in {
      from {
        transform: translateY(100%);
      }
      to {
        transform: translateY(0);
      }
    }
    .count {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--sfx-primary-foreground, oklch(1 0 0));
      white-space: nowrap;
    }
    .divider {
      width: 1px;
      height: 20px;
      background: oklch(1 0 0 / 0.3);
      margin: 0 16px;
      flex-shrink: 0;
    }
    .select-label {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: oklch(1 0 0 / 0.7);
      white-space: nowrap;
    }
    .bar-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 32px;
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: var(--sfx-primary-foreground, oklch(1 0 0));
      background: none;
      border: none;
      cursor: pointer;
      padding: 0 14px;
      margin-left: 8px;
      font-weight: 500;
      font-family: var(--sfx-font-family, system-ui, sans-serif);
      white-space: nowrap;
      border-radius: var(--sfx-radius-sm, 6px);
      transition: background 100ms;
    }
    .bar-btn:hover {
      background: oklch(1 0 0 / 0.1);
    }
    .bar-btn:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .limit-notice {
      font-size: var(--sfx-font-size-xs, 0.75rem);
      color: oklch(1 0 0 / 0.7);
      margin-left: 8px;
      white-space: nowrap;
    }
    .spacer {
      flex: 1;
    }
    .btn-confirm {
      padding: 8px 24px;
      border: 1.5px solid var(--sfx-primary-foreground, oklch(1 0 0));
      border-radius: var(--sfx-radius-sm, 6px);
      font-size: var(--sfx-font-size-sm, 0.875rem);
      font-weight: 500;
      cursor: pointer;
      transition: background 100ms;
      font-family: var(--sfx-font-family, system-ui, sans-serif);
      background: transparent;
      color: var(--sfx-primary-foreground, oklch(1 0 0));
    }
    .btn-confirm:hover {
      background: oklch(1 0 0 / 0.1);
    }
    .btn-transform {
      margin-right: 8px;
      border-color: oklch(1 0 0 / 0.5);
    }
    .btn-confirm:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .btn-confirm:disabled:hover {
      background: transparent;
    }
    /* A disabled button emits no pointer events — this wrapper hosts its tooltip. */
    .confirm-wrap {
      display: inline-flex;
    }
    .btn-confirm.has-info {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .permission-status {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-right: 12px;
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: oklch(1 0 0 / 0.85);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      /* sfx-spinner draws with these — the defaults vanish on the primary-coloured bar */
      --sfx-primary: oklch(1 0 0);
      --sfx-border: oklch(1 0 0 / 0.3);
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
    @media (prefers-reduced-motion: reduce) {
      .bar {
        animation: none;
      }
    }
  `;Ie([f({type:Array})],Ae.prototype,"selectedAssets",2);Ie([f({type:Array})],Ae.prototype,"selectedFolders",2);Ie([f({type:Number})],Ae.prototype,"totalCount",2);Ie([f({type:Boolean})],Ae.prototype,"totalIsLowerBound",2);Ie([f({type:Number})],Ae.prototype,"totalFolderCount",2);Ie([f({type:Boolean})],Ae.prototype,"isSelectingAll",2);Ie([f({type:Boolean})],Ae.prototype,"multiSelect",2);Ie([f({type:Number})],Ae.prototype,"maxSelections",2);Ie([f({type:Boolean})],Ae.prototype,"showTransform",2);Ie([f({type:Boolean})],Ae.prototype,"permissionChecking",2);Ie([f({attribute:!1})],Ae.prototype,"permissionProgress",2);Ie([f({type:Boolean})],Ae.prototype,"permissionBlocked",2);Ie([f({type:String})],Ae.prototype,"permissionTooltip",2);Ie([f({attribute:!1})],Ae.prototype,"t",2);Ae=Ie([P("ap-selection-bar")],Ae);var $g=Object.defineProperty,kg=Object.getOwnPropertyDescriptor,go=(t,e,s,i)=>{for(var r=i>1?void 0:i?kg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&$g(e,s,r),r};let Zs=class extends T{constructor(){super(...arguments),this.active=!1,this.rect={x:0,y:0,width:0,height:0}}render(){return!this.active||this.rect.width<5||this.rect.height<5?m:d`
      <div
        class="marquee"
        ${N({left:`${this.rect.x}px`,top:`${this.rect.y}px`,width:`${this.rect.width}px`,height:`${this.rect.height}px`})}
      ></div>
    `}};Zs.styles=E`
    :host {
      display: block;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      min-height: 100%;
      pointer-events: none;
      z-index: 10;
    }
    .marquee {
      position: absolute;
      border: 2px solid var(--sfx-primary, oklch(0.578 0.198 268.129));
      background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
      border-radius: 2px;
    }
  `;go([f({type:Boolean})],Zs.prototype,"active",2);go([f({type:Object})],Zs.prototype,"rect",2);Zs=go([P("ap-marquee-overlay")],Zs);var Sg=Object.defineProperty,Cg=Object.getOwnPropertyDescriptor,oi=(t,e,s,i)=>{for(var r=i>1?void 0:i?Cg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Sg(e,s,r),r};let Jt=class extends T{constructor(){super(...arguments),this.folders=[],this.loading=!1,this.t=(t,e)=>typeof e=="string"?e:t,this._mode="recursive"}_handleConfirm(){this.dispatchEvent(new CustomEvent("folder-resolve-confirm",{detail:{mode:this._mode},bubbles:!0,composed:!0}))}_handleCancel(){this.dispatchEvent(new CustomEvent("folder-resolve-cancel",{bubbles:!0,composed:!0}))}_handleModeChange(t){this._mode=t.detail.value}render(){const t=this.folders.length;return d`
      <div
        class="backdrop"
        @click=${e=>{e.target===e.currentTarget&&this._handleCancel()}}
      >
        <div class="dialog">
          <div class="title">${this.t("addFolderContents","Add folder contents")}</div>
          <div class="description">
            ${this.t("folderResolveDescription","You selected {{count}} folder(s). How would you like to add the assets?",{count:t})}
          </div>
          <div class="options">
            <sfx-radio-group
              .value=${this._mode}
              .options=${[{value:"direct",label:this.t("directAssetsOnly","Direct assets only")},{value:"recursive",label:this.t("allAssetsIncludingSubfolders","All assets (including subfolders)")}]}
              @sfx-change=${this._handleModeChange}
            ></sfx-radio-group>
          </div>
          <div class="actions">
            <button class="btn" @click=${this._handleCancel} ?disabled=${this.loading}>
              ${this.t("cancel","Cancel")}
            </button>
            <button class="btn btn-primary" @click=${this._handleConfirm} ?disabled=${this.loading}>
              ${this.loading?d`<span class="loading-content"
                    ><sfx-spinner .size=${14}></sfx-spinner> ${this.t("loading","Loading...")}</span
                  >`:this.t("addAssets","Add assets")}
            </button>
          </div>
        </div>
      </div>
    `}};Jt.styles=[Ke,E`
      :host {
        display: block;
      }
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 100;
        background: oklch(0 0 0 / 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dialog {
        background: var(--sfx-background, oklch(1 0 0));
        border-radius: var(--sfx-radius-lg, 12px);
        padding: 28px 32px;
        max-width: 440px;
        width: 90%;
        box-shadow: 0 16px 48px oklch(0 0 0 / 0.16);
      }
      .title {
        font-size: 1rem;
        font-weight: 600;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        margin-bottom: 8px;
      }
      .description {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        margin-bottom: 20px;
        line-height: 1.5;
      }
      .options {
        margin-bottom: 24px;
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
      }
      .btn {
        padding: 8px 20px;
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        cursor: pointer;
        transition: background 100ms;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        background: var(--sfx-background, oklch(1 0 0));
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .btn:not(.btn-primary):hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .btn-primary {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: var(--sfx-primary-foreground, oklch(1 0 0));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .btn-primary:hover {
        opacity: 0.9;
      }
      .btn:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .btn-primary .loading-content {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    `];oi([f({type:Array})],Jt.prototype,"folders",2);oi([f({type:Boolean})],Jt.prototype,"loading",2);oi([f({attribute:!1})],Jt.prototype,"t",2);oi([y()],Jt.prototype,"_mode",2);Jt=oi([P("ap-folder-resolve-dialog")],Jt);var Ag=Object.defineProperty,Eg=Object.getOwnPropertyDescriptor,Rt=(t,e,s,i)=>{for(var r=i>1?void 0:i?Eg(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Ag(e,s,r),r};const Fg=120;let nt=class extends T{constructor(){super(...arguments),this.asset=null,this.cropConfig=void 0,this.containerToken="",this.t=(t,e)=>typeof e=="string"?e:t,this._loadError=null,this._loaded=!1,this._ready=!1,this._changeTimer=null}disconnectedCallback(){super.disconnectedCallback(),this._clearTimer()}async getResult(){var r,o;const t=this._cropEl;if(!t||!this._ready)return null;let e=t.toCropDescriptor();if(ba(e.state))return null;if(Er(e.state))try{await t.calibrateCloudimage(),e=t.toCropDescriptor()}catch{}const s=t.toCloudimageURL();if(!s)throw new Error("The crop URL could not be built.");const i=Mh(s,((o=(r=this.asset)==null?void 0:r.url)==null?void 0:o.cdn)||"",this.containerToken);return{descriptor:e,url:{cdn:i}}}previewUrl(){const t=this._cropEl;if(!t||!this._ready)return null;try{return t.toCloudimageURL()||null}catch{return null}}_clearTimer(){this._changeTimer&&(clearTimeout(this._changeTimer),this._changeTimer=null)}_handleReady(){this._ready=!0}_handleImageLoad(){this._ready=!0,this._loaded=!0,this._loadError=null}_handleError(t){var e,s;this._loaded=!0,this._loadError=((s=(e=t.detail)==null?void 0:e.error)==null?void 0:s.message)||this.t("cropLoadFailed","Failed to load the image for cropping.")}_handleEditorChange(){this._clearTimer(),this._changeTimer=setTimeout(()=>{this._changeTimer=null,this._emitChange()},Fg)}_emitChange(){const t=this._cropEl;if(!t||!this._ready)return;let e=null;try{e=t.toCropDescriptor()}catch{return}const s=ba(e.state);this.dispatchEvent(new CustomEvent("crop-change",{detail:s?null:e,bubbles:!0,composed:!0}))}render(){var e,s,i,r;const t=this.asset;return t?d`
      <div class="stage ${this._loaded?"":"loading"}">
        ${this._loadError?d`<div class="error" role="alert">${this._loadError}</div>`:m}
        <cloudimage-crop
          src=${Ph(((e=t.url)==null?void 0:e.cdn)||"",this.containerToken)}
          variant=${((s=this.cropConfig)==null?void 0:s.variant)??"classic"}
          crop-shape=${((i=this.cropConfig)==null?void 0:i.cropShape)??Oh}
          .availableShapes=${((r=this.cropConfig)==null?void 0:r.availableShapes)??Th}
          .initialCrop=${Lh}
          .showDoneButton=${!1}
          dim-toolbar-on-drag
          output-mode="cloudimage"
          @cloudimage-crop-ready=${this._handleReady}
          @cloudimage-crop-image-load=${this._handleImageLoad}
          @cloudimage-crop-change=${this._handleEditorChange}
          @cloudimage-crop-crop-change=${this._handleEditorChange}
          @cloudimage-crop-error=${this._handleError}
        ></cloudimage-crop>
      </div>
    `:m}};nt.styles=[Ke,E`
      :host {
        display: flex;
        flex-direction: column;
        min-width: 0;
        min-height: 0;
        /* Minimum gap kept between the photo and the edges of the grey stage. */
        --ap-crop-stage-padding: 16px;
      }
      /*
       * <cloudimage-crop> (classic) sizes itself to fit the photo inside its parent's content
       * width and its own max-height, so .stage needs a definite width (not fit-content, which
       * would feed the child's size back into the parent) and centers the result. It fills the
       * height the host gives it, so the grey area spans the whole editor column.
       */
      .stage {
        position: relative;
        width: 100%;
        flex: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 240px;
        padding: var(--ap-crop-stage-padding);
        border-radius: var(--sfx-radius-md, 8px);
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      /*
       * The host sets --ap-crop-max-height to the px space it has (a percentage wouldn't do — the
       * element reads its computed max-height back as a px budget). The stage padding comes off
       * it here; the width side needs nothing, the element already subtracts its parent's padding.
       */
      cloudimage-crop {
        display: block;
        max-height: calc(
          var(--ap-crop-max-height, min(560px, 62vh)) - 2 * var(--ap-crop-stage-padding)
        );
        min-height: 120px;
      }
      /*
       * Until the photo decodes, <cloudimage-crop> has no inline size of its own and its loading
       * overlay would spill out of a 120px-tall box over the dialog footer. Reserve a realistic
       * editor area for that window only — once loaded, the element's own fit-to-photo px size
       * must win (a short, wide photo is legitimately less tall than this).
       */
      .stage.loading cloudimage-crop {
        width: 100%;
        height: calc(var(--ap-crop-max-height, min(420px, 50vh)) - 2 * var(--ap-crop-stage-padding));
      }
      .error {
        position: absolute;
        inset: 0;
        z-index: 4;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        text-align: center;
        color: #fff;
        border-radius: inherit;
        background: oklch(0 0 0 / 0.65);
        font-size: var(--sfx-font-size-sm, 0.875rem);
      }
    `];Rt([f({type:Object})],nt.prototype,"asset",2);Rt([f({type:Object})],nt.prototype,"cropConfig",2);Rt([f()],nt.prototype,"containerToken",2);Rt([f({attribute:!1})],nt.prototype,"t",2);Rt([et("cloudimage-crop")],nt.prototype,"_cropEl",2);Rt([y()],nt.prototype,"_loadError",2);Rt([y()],nt.prototype,"_loaded",2);nt=Rt([P("ap-crop-panel")],nt);var Tg=Object.defineProperty,Og=Object.getOwnPropertyDescriptor,_e=(t,e,s,i)=>{for(var r=i>1?void 0:i?Og(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Tg(e,s,r),r};const Lg=["webp","jpeg","png","gif"];function Pg(t){const e=(t??"").toLowerCase();return Lg.includes(e)?e:"jpeg"}let fe=class extends T{constructor(){super(...arguments),this.assets=[],this.isMultiSelect=!1,this.cropEnabled=!1,this.cropConfig=void 0,this.containerToken="",this.variantUuids=[],this.t=(t,e)=>typeof e=="string"?e:t,this._format="jpeg",this._quality="excellent",this._lockAspect=!0,this._activePreset="original",this._cropDims=null,this._cropDescriptor=null,this._applying=!1,this._applyError=null,this._cropDimsSeq=0,this._pointerDownOnBackdrop=!1,this._defaultFormat="jpeg"}get _firstImage(){return this.assets.find(t=>St(t))}get _ratio(){if(this._cropDims){const{width:i,height:r}=this._cropDims;return i&&r?i/r:1.5}const t=this._firstImage;if(!t)return 1.5;const e=ar(t),s=nr(t);return e&&s?e/s:1.5}get _sizeAvailability(){const t=this.assets.filter(s=>St(s)),e=t.filter(s=>this.variantUuids.includes(s.uuid)).length;return e?e===t.length?"off":"mixed":"on"}get _gifUnavailable(){return!!this._cropDescriptor&&Er(this._cropDescriptor.state)}get _nonGifFormat(){return this._defaultFormat==="gif"?"jpeg":this._defaultFormat}get _showCropSection(){return this.cropEnabled&&!this.isMultiSelect&&!!this._firstImage}get _isDirty(){return this._format!==this._defaultFormat||this._quality!=="excellent"||this._width!==this._defaultWidth||this._height!==this._defaultHeight||this._cropDescriptor!==null}willUpdate(t){t.has("assets")&&this._initDefaults()}_initDefaults(){const t=this._firstImage;if(this._defaultFormat=Pg(t==null?void 0:t.extension),this._format=this._defaultFormat,this._quality="excellent",this._lockAspect=!0,this._activePreset="original",this._cropDims=null,this._cropDescriptor=null,this._applying=!1,this._applyError=null,this._cropDimsSeq++,this.isMultiSelect)this._defaultWidth=void 0,this._defaultHeight=void 0;else if(t){const e=ar(t),s=nr(t);this._defaultWidth=e||void 0,this._defaultHeight=s||void 0}else this._defaultWidth=void 0,this._defaultHeight=void 0;this._width=this._defaultWidth,this._height=this._defaultHeight}_handleFormatChange(t){this._format=t.detail.value}_handleQualityChange(t){this._quality=t.detail.value}_handleWidthInput(t){const e=t.target.value,s=parseInt(e,10),i=e===""||isNaN(s)||s<=0?void 0:s;this._width=i,this._activePreset="",this._lockAspect&&i&&(this._height=Math.round(i/this._ratio))}_handleHeightInput(t){const e=t.target.value,s=parseInt(e,10),i=e===""||isNaN(s)||s<=0?void 0:s;this._height=i,this._activePreset="",this._lockAspect&&i&&(this._width=Math.round(i*this._ratio))}_handleMaxSizeInput(t){const e=t.target.value,s=parseInt(e,10),i=e===""||isNaN(s)||s<=0?void 0:s;this._width=i,this._height=i,this._activePreset=""}_toggleLock(){this._lockAspect=!this._lockAspect}_handlePreset(t){this._activePreset=t.value,t.value==="original"?(this._width=this._defaultWidth,this._height=this._defaultHeight):t.width&&(this._width=t.width,this._height=Math.round(t.width/this._ratio))}async _handleApply(){if(this._applying)return;const t=this._sizeAvailability!=="off",e={format:this._format,quality:this._format!=="png"?this._quality:void 0,width:t?this._width:void 0,height:t?this._height:void 0};let s=null;if(this._showCropSection){this._applying=!0,this._applyError=null;let i=!1;try{const r=this.renderRoot.querySelector("ap-crop-panel");s=await(r==null?void 0:r.getResult())??null}catch{i=!0}finally{this._applying=!1}if(!this.isConnected)return;if(i){this._applyError=this.t("cropApplyFailed","The crop could not be applied. Please try again.");return}if(s&&Er(s.descriptor.state)&&e.format==="gif"){this._cropDescriptor=s.descriptor,this._format=this._nonGifFormat,this._applyError=this.t("gifTiltedCropUnavailable","GIF isn’t available for a tilted crop. Pick another format and apply again.");return}}this.dispatchEvent(new CustomEvent("transform-confirm",{detail:{params:e,isAspectLocked:this._lockAspect,crop:s},bubbles:!0,composed:!0}))}_handleSkip(){this._applying||this.dispatchEvent(new CustomEvent("transform-skip",{bubbles:!0,composed:!0}))}_handleCropChange(t){this._cropDescriptor=t.detail,this._applyError=null,this._gifUnavailable&&this._format==="gif"&&(this._format=this._nonGifFormat);const e=t.detail?this.renderRoot.querySelector("ap-crop-panel"):null;this._rebaseSizeOnCrop(t.detail,()=>e==null?void 0:e.previewUrl())}async _rebaseSizeOnCrop(t,e){const s=++this._cropDimsSeq,i=t?await zh(t,e):null;if(s!==this._cropDimsSeq)return;this._cropDims=i;const r=this._firstImage,o=i??{width:r&&ar(r)||void 0,height:r&&nr(r)||void 0};this._defaultWidth=o.width,this._defaultHeight=o.height,this._activePreset==="original"?(this._width=o.width,this._height=o.height):this._lockAspect&&this._width&&(this._height=Math.round(this._width/this._ratio))}_handleClose(){this.dispatchEvent(new CustomEvent("transform-cancel",{bubbles:!0,composed:!0}))}_handleBackdropPointerDown(t){this._pointerDownOnBackdrop=t.target===t.currentTarget}_handleBackdropClick(t){const e=this._pointerDownOnBackdrop;this._pointerDownOnBackdrop=!1,t.target===t.currentTarget&&e&&this._handleClose()}_renderFormat(){return d`
      <div class="section">
        <span class="section-label">${this.t("format","Format")}</span>
        <sfx-radio-group
          direction="horizontal"
          .value=${this._format}
          .options=${wh.map(t=>t.value==="gif"&&this._gifUnavailable?{...t,disabled:!0}:t)}
          @sfx-change=${this._handleFormatChange}
        ></sfx-radio-group>
      </div>
    `}_renderQuality(){return this._format==="png"?m:d`
      <div class="section">
        <span class="section-label">${this.t("quality","Quality")}</span>
        <sfx-dropdown
          .value=${this._quality}
          .options=${$h}
          @sfx-change=${this._handleQualityChange}
        ></sfx-dropdown>
      </div>
    `}_renderSize(){const t=this._sizeAvailability,e=t==="off";return d`
      <div class="section">
        <span class="section-label">${this.t("size","Size")}</span>
        ${e?d`<span class="crop-size-hint">
              ${this.t("sizeFromVariant","The variant’s preset sets the size.")}
            </span>`:t==="mixed"?d`<span class="crop-size-hint">
                ${this.t("sizeSkipsVariants","Doesn’t apply to assets with a variant.")}
              </span>`:m}
        ${this._cropDims?d`
              <span class="crop-size-hint">
                ${this.t("sizeFromCrop","Based on cropped area")} — ${this._cropDims.width} ×
                ${this._cropDims.height} px
              </span>
            `:m}
        ${this.isMultiSelect?d`
              <div class="input-group half-width">
                <span class="input-label">${this.t("maxSize","Max Size")}</span>
                <div class="input-wrapper">
                  <input
                    type="number"
                    min="1"
                    ?disabled=${e}
                    .value=${this._width!=null?String(this._width):""}
                    placeholder=${this.t("original","Original")}
                    @input=${this._handleMaxSizeInput}
                  />
                  <span class="input-suffix">px</span>
                </div>
              </div>
            `:d`
              <div class="dimensions-row">
                <div class="input-group">
                  <span class="input-label">${this.t("width","Width")}</span>
                  <div class="input-wrapper">
                    <input
                      type="number"
                      min="1"
                      ?disabled=${e}
                      .value=${this._width!=null?String(this._width):""}
                      @input=${this._handleWidthInput}
                    />
                    <span class="input-suffix">px</span>
                  </div>
                </div>
                <button
                  class="lock-btn ${this._lockAspect?"locked":""}"
                  ?disabled=${e}
                  @click=${this._toggleLock}
                  title=${this._lockAspect?this.t("unlockAspectRatio","Unlock aspect ratio"):this.t("lockAspectRatio","Lock aspect ratio")}
                >
                  <sfx-icon name=${this._lockAspect?"lock":"link-2"} .size=${16}></sfx-icon>
                </button>
                <div class="input-group">
                  <span class="input-label">${this.t("height","Height")}</span>
                  <div class="input-wrapper">
                    <input
                      type="number"
                      min="1"
                      ?disabled=${e}
                      .value=${this._height!=null?String(this._height):""}
                      @input=${this._handleHeightInput}
                    />
                    <span class="input-suffix">px</span>
                  </div>
                </div>
              </div>
            `}
        <div class="presets-row">
          ${kh.map(s=>d`
              <button
                class="preset-btn ${this._activePreset===s.value?"active":""}"
                ?disabled=${e}
                @click=${()=>this._handlePreset(s)}
              >
                ${s.label}
              </button>
            `)}
        </div>
      </div>
    `}_renderBody(){return this._showCropSection?d`
        <div class="split-body">
          <ap-crop-panel
            .asset=${this._firstImage}
            .cropConfig=${this.cropConfig}
            .containerToken=${this.containerToken}
            .t=${this.t}
            @crop-change=${this._handleCropChange}
          ></ap-crop-panel>
          <div class="settings">
            ${this._renderFormat()} ${this._renderQuality()} ${this._renderSize()}
          </div>
        </div>
      `:d`${this._renderFormat()} ${this._renderQuality()} ${this._renderSize()}`}render(){return d`
      <div
        class="backdrop ${this._showCropSection?"cover":""}"
        @pointerdown=${this._handleBackdropPointerDown}
        @click=${this._handleBackdropClick}
      >
        <div class="dialog ${this._showCropSection?"split":""}">
          <div class="header">
            <div class="title">${this.t("exportOptions","Export Options")}</div>
            <button class="close-btn" @click=${this._handleClose} title=${this.t("close","Close")}>
              <sfx-icon name="close" .size=${16}></sfx-icon>
            </button>
          </div>

          ${this._renderBody()}

          <div class="actions">
            ${this._applyError?d`<span class="apply-error" role="alert">${this._applyError}</span>`:m}
            <button class="btn" @click=${this._handleSkip} ?disabled=${this._applying}>
              ${this.exportOriginalLabel??this.t("exportOriginal","Export Original")}
            </button>
            <button
              class="btn btn-primary ${this._applying?"applying":""}"
              @click=${this._handleApply}
              ?disabled=${!this._isDirty||this._applying}
              aria-busy=${this._applying?"true":"false"}
            >
              ${this._applying?d`<span class="loading-content"
                    ><sfx-spinner .size=${14}></sfx-spinner> ${this.t("applying","Applying...")}</span
                  >`:this.applyExportLabel??this.t("applyAndExport","Apply & Export")}
            </button>
          </div>
        </div>
      </div>
    `}};fe.styles=[Ke,E`
      :host {
        display: block;
      }
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 100;
        background: oklch(0 0 0 / 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dialog {
        background: var(--sfx-background, oklch(1 0 0));
        border-radius: var(--sfx-radius-lg, 12px);
        padding: 28px 32px;
        max-width: 520px;
        width: 90%;
        box-shadow: 0 16px 48px oklch(0 0 0 / 0.16);
      }
      /*
       * With crop: editor on the left, export settings on the right. The dialog takes the picker
       * modal's own size, radius and (centered) position — the same --sfx-modal-* tokens ap-modal
       * uses — so it covers the picker exactly instead of floating over it, and the picker's
       * backdrop is the only dimming needed.
       */
      .backdrop.cover {
        background: transparent;
      }
      .dialog.split {
        width: 100%;
        max-width: var(--sfx-modal-max-width, 1200px);
        height: var(--sfx-modal-height, 85vh);
        max-height: var(--sfx-modal-max-height, 85vh);
        border-radius: var(--sfx-modal-radius, 12px);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        /*
         * The editor's height budget: the dialog height minus its padding, header and actions
         * (the fixed chrome around .split-body). <cloudimage-crop> only honours a px max-height —
         * a percentage reads back as "100%" — and calc() over absolute lengths computes to px.
         */
        --ap-crop-max-height: calc(
          min(var(--sfx-modal-height, 85vh), var(--sfx-modal-max-height, 85vh)) - 203px
        );
      }
      .split-body {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 300px;
        grid-template-rows: minmax(0, 1fr);
        gap: 28px;
      }
      .split-body .settings {
        min-height: 0;
        overflow-y: auto;
      }
      .split-body .settings .section:last-child {
        margin-bottom: 0;
      }
      @media (max-width: 760px) {
        .dialog.split {
          overflow-y: auto;
          --ap-crop-max-height: 50vh;
        }
        .split-body {
          flex: none;
          grid-template-columns: minmax(0, 1fr);
          grid-template-rows: auto;
          gap: 20px;
        }
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 16px;
        margin-bottom: 20px;
        margin-left: -32px;
        margin-right: -32px;
        padding-left: 32px;
        padding-right: 32px;
        border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      }
      .title {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 600;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .close-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border: none;
        background: none;
        cursor: pointer;
        border-radius: var(--sfx-radius-sm, 6px);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        transition:
          color 100ms,
          background 100ms;
      }
      .close-btn:hover {
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .section {
        margin-bottom: 16px;
      }
      .section-label {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        margin-bottom: 8px;
        display: block;
      }
      .dimensions-row {
        display: flex;
        align-items: flex-end;
        gap: 8px;
      }
      .input-group {
        flex: 1;
        min-width: 0;
      }
      .input-group.half-width {
        flex: none;
        width: 50%;
      }
      .input-label {
        font-size: var(--sfx-font-size-xs, 0.75rem);
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        margin-bottom: 4px;
        display: block;
      }
      .input-wrapper {
        display: flex;
        align-items: center;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        overflow: hidden;
        background: var(--sfx-background, oklch(1 0 0));
      }
      .input-wrapper input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        padding: 8px 12px;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: inherit;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: transparent;
        -moz-appearance: textfield;
      }
      .input-wrapper input::-webkit-inner-spin-button,
      .input-wrapper input::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      .input-wrapper input::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .input-suffix {
        padding: 0 10px;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        user-select: none;
      }
      .lock-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 36px;
        border: none;
        background: none;
        cursor: pointer;
        border-radius: var(--sfx-radius-sm, 6px);
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        flex-shrink: 0;
        transition: color 100ms;
      }
      .lock-btn:hover {
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .lock-btn.locked {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .presets-row {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-top: 10px;
        flex-wrap: wrap;
      }
      .preset-btn {
        padding: 4px 10px;
        border: none;
        background: none;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: inherit;
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        cursor: pointer;
        border-radius: var(--sfx-radius-sm, 6px);
        transition:
          color 100ms,
          background 100ms;
      }
      .preset-btn:hover {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .preset-btn.active {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        font-weight: 600;
      }
      .input-wrapper:has(input:disabled),
      .lock-btn:disabled,
      .preset-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        margin-top: 24px;
        margin-left: -32px;
        margin-right: -32px;
        padding: 20px 32px 0;
        border-top: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      }
      .btn {
        padding: 8px 20px;
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-weight: 500;
        cursor: pointer;
        transition:
          background 100ms,
          opacity 100ms;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        background: var(--sfx-background, oklch(1 0 0));
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .btn:not(.btn-primary):hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .btn-primary {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: var(--sfx-primary-foreground, oklch(1 0 0));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .btn-primary:hover {
        opacity: 0.9;
      }
      .btn:disabled {
        opacity: 0.5;
        cursor: default;
      }
      /* Busy, not unavailable: keep the button readable while the crop is being built. */
      .btn-primary.applying:disabled {
        opacity: 0.85;
        cursor: progress;
      }
      .btn-primary .loading-content {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      /* The spinner's default arc is --sfx-primary, the button's own fill — recolour it. */
      .btn-primary sfx-spinner {
        --sfx-primary: var(--sfx-primary-foreground, oklch(1 0 0));
        --sfx-border: oklch(1 0 0 / 0.35);
      }
      sfx-dropdown {
        display: block;
        width: 100%;
      }
      .apply-error {
        flex: 1;
        align-self: center;
        font-size: var(--sfx-font-size-xs, 0.75rem);
        color: var(--sfx-destructive, oklch(0.577 0.245 27.325));
      }
      .crop-size-hint {
        display: block;
        font-size: var(--sfx-font-size-xs, 0.75rem);
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        margin: -4px 0 8px;
      }
    `];_e([f({type:Array})],fe.prototype,"assets",2);_e([f({type:Boolean})],fe.prototype,"isMultiSelect",2);_e([f({type:Boolean})],fe.prototype,"cropEnabled",2);_e([f({type:Object})],fe.prototype,"cropConfig",2);_e([f()],fe.prototype,"containerToken",2);_e([f({attribute:!1})],fe.prototype,"variantUuids",2);_e([f({attribute:!1})],fe.prototype,"t",2);_e([f({attribute:!1})],fe.prototype,"exportOriginalLabel",2);_e([f({attribute:!1})],fe.prototype,"applyExportLabel",2);_e([y()],fe.prototype,"_format",2);_e([y()],fe.prototype,"_quality",2);_e([y()],fe.prototype,"_width",2);_e([y()],fe.prototype,"_height",2);_e([y()],fe.prototype,"_lockAspect",2);_e([y()],fe.prototype,"_activePreset",2);_e([y()],fe.prototype,"_cropDims",2);_e([y()],fe.prototype,"_cropDescriptor",2);_e([y()],fe.prototype,"_applying",2);_e([y()],fe.prototype,"_applyError",2);fe=_e([P("ap-transformation-dialog")],fe);var Mg=Object.defineProperty,Ig=Object.getOwnPropertyDescriptor,zt=(t,e,s,i)=>{for(var r=i>1?void 0:i?Ig(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Mg(e,s,r),r};const Dg=/[/\\\x00-\x1f]/;let lt=class extends T{constructor(){super(...arguments),this.t=(t,e)=>typeof e=="string"?e:t,this.currentFolderPath="/",this.loading=!1,this.error=null,this._name="",this._localError=null,this._apiErrorDismissed=!1}updated(t){t.has("error")&&this.error&&(this._apiErrorDismissed=!1)}_onInput(t){this._name=t.detail.value,this._localError&&(this._localError=null),this.error&&!this._apiErrorDismissed&&(this._apiErrorDismissed=!0)}_validateName(t){return Dg.test(t)?this.t("folderNameInvalidChars",`Folder name can't contain "/" or "\\".`):t==="."||t===".."?this.t("folderNameReserved",`Folder name can't be "." or "..".`):null}_onConfirm(t){if(this.loading)return;const e=t.detail.value.trim();if(!e)return;const s=this._validateName(e);if(s){this._localError=s;return}this.dispatchEvent(new CustomEvent("create-folder-confirm",{detail:{name:e},bubbles:!0,composed:!0}))}_onCancel(){this.dispatchEvent(new CustomEvent("create-folder-cancel",{bubbles:!0,composed:!0}))}render(){const t=this._localError??(this._apiErrorDismissed?null:this.error);return d`
      <sfx-dialog
        kind="prompt"
        heading=${this.t("createFolder","Create folder")}
        placeholder=${this.t("folderName","Folder name")}
        confirmLabel=${this.t("create","Create")}
        .loading=${this.loading}
        .error=${t}
        .confirmDisabled=${this._name.trim().length===0}
        @sfx-dialog-input=${this._onInput}
        @sfx-dialog-confirm=${this._onConfirm}
        @sfx-dialog-cancel=${this._onCancel}
      >
        <div class="description">${this.t("inFolder","In")} <code>${this.currentFolderPath||"/"}</code></div>
      </sfx-dialog>
    `}};lt.styles=E`
    :host {
      display: block;
    }
    .description {
      font-size: var(--sfx-font-size-sm, 0.875rem);
      color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      line-height: 1.5;
      word-break: break-all;
      overflow-wrap: anywhere;
    }
    .description code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.8125rem;
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      padding: 1px 6px;
      border-radius: 4px;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
  `;zt([f({attribute:!1})],lt.prototype,"t",2);zt([f()],lt.prototype,"currentFolderPath",2);zt([f({type:Boolean})],lt.prototype,"loading",2);zt([f()],lt.prototype,"error",2);zt([y()],lt.prototype,"_name",2);zt([y()],lt.prototype,"_localError",2);zt([y()],lt.prototype,"_apiErrorDismissed",2);lt=zt([P("ap-create-folder-dialog")],lt);var Rg=Object.defineProperty,He=(t,e,s,i)=>{for(var r=void 0,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=a(e,s,r)||r);return r&&Rg(e,s,r),r};const fl=20;function zg(t,e,s){var a;const i=(a=e==null?void 0:e.stats)==null?void 0:a.folders;if(!i||t.length===0||t.length>fl)return t;const r=new Map(i.map(n=>[ie(n.path),n.count])),o=ie(s);return t.map(n=>{const l=ie(n.path),c=l.slice(0,l.lastIndexOf("/"))===(o==="/"?"":o),h=r.get(l)??(c?0:void 0);return h===void 0?n:{...n,count:{...n.count,files_direct:h,files_recursive:h}}})}function ui(t){var i,r,o,a;const e=(r=(i=t.stats)==null?void 0:i.stats)==null?void 0:r.approx_files_count;if(typeof e=="number"&&e>=0)return{count:e,exact:!0};const s=(a=(o=t.stats)==null?void 0:o.info)==null?void 0:a.total_files_count;return typeof s=="number"&&s>=0?{count:s,exact:!0}:typeof t.levelDirectCount=="number"&&t.levelDirectCount>=0?{count:t.levelDirectCount,exact:!0}:!t.filtered&&typeof t.folderCount=="number"?{count:t.folderCount,exact:!0}:{count:t.loaded,exact:!1}}var Tt;const Ue=(Tt=class extends T{constructor(){super(),this._permissionGate=null,this._permissionRequiredKey="",this._folderResolveRun=0,this._displaySigning=Ed(),this._containerCdn=null,this._listScope=[],this._uploadScope=[],this._initFailed=!1,this._variantsFetched=!1,this._variantsFetching=!1,this._variantsFetchAttempts=0,this._loadId=0,this._loadMoreId=0,this._selectAllId=0,this._loadDataTimer=null,this._pendingFilter=null,this._pendingMetadataField=null,this._normalizedForcedFilters={},this._folderFeed=null,this._folderTotalKnown=!1,this._folderFeedTask=null,this._folderListings=new Xc,this._folderCounts=new Map,this._warnedFolderLimit=!1,this._warnedFolderOptionsLimit=!1,this._folderUuidByPath=new Map,this._folderUuidLookups=new Map,this._folderUuidGeneration=0,this._folderBaseByPath=new Map,this._missingFolders=new Set,this._missingFolderList=[],this._folderOptionsMemo=null,this._localizedFieldsCache=null,this._fieldTranslations=null,this._fieldTranslationsRequestId=0,this._fieldTranslationsCache=new Map,this._lazyImportPromises=new Map,this._uploaderEl=null,this._dragCounter=0,this._isDragOver=!1,this._isUploaderOpen=!1,this._folderResolveOpen=!1,this._transformOpen=!1,this._createFolderOpen=!1,this._isCreatingFolder=!1,this._createFolderError=null,this._transformAssets=[],this._transformFolders=[],this._transformAfterResolve=!1,this._cropReady=!1,this._variantPresets=[],this._defaultVariantName="original",this._variantOverrides={},this._resolveThumbnailMetadata=jp(),this._onDragEnter=e=>{var s;!((s=this.config)!=null&&s.uploader)||!this._hasFileTransfer(e)||(e.preventDefault(),this._uploaderAvailable&&(this._dragCounter++,this._dragCounter===1&&(this._isDragOver=!0)))},this._onDragOver=e=>{var s;!((s=this.config)!=null&&s.uploader)||!this._hasFileTransfer(e)||(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=this._uploaderAvailable?"copy":"none"))},this._onDragLeave=e=>{var s;!((s=this.config)!=null&&s.uploader)||!this._hasFileTransfer(e)||(e.preventDefault(),this._dragCounter--,this._dragCounter<=0&&(this._dragCounter=0,this._isDragOver=!1))},this._onDrop=e=>{var i,r;if(!((i=this.config)!=null&&i.uploader)||!this._hasFileTransfer(e)||(e.preventDefault(),this._dragCounter=0,this._isDragOver=!1,!this._uploaderAvailable))return;const s=Array.from(((r=e.dataTransfer)==null?void 0:r.files)??[]);s.length>0&&this._openUploader(s)},this._cancelCreateFolderRequested=!1,this.store=Ul(),this.storeCtrl=new Fc(this,this.store),this.selectionCtrl=new Lc(this,this.store,e=>this._notifyMaxSelection(e),{getGate:()=>this._permissionGate,onBlocked:(e,s)=>this._notifyPermissionBlocked(s),onSkipped:e=>this._notifyPermissionSkipped(e)}),this.infiniteScrollCtrl=new ch(this,()=>this._loadMore()),this.marqueeCtrl=new qr(this,{queryCards:e=>{const s=[],i=(o,a,n)=>o.querySelectorAll(`[${a}]`).forEach(l=>{const c=l.dataset[n];c&&s.push({uuid:c,el:l})});let r=!1;for(const o of Array.from(e.children))o.shadowRoot&&(i(o.shadowRoot,"data-asset-uuid","assetUuid"),i(o.shadowRoot,"data-folder-uuid","folderUuid"),r=!0);return(!r||s.length===0)&&(i(e,"data-asset-uuid","assetUuid"),i(e,"data-folder-uuid","folderUuid")),s},getSelection:()=>{const e=this.store.getState();return[...e.selectedAssets.keys(),...e.selectedFolders.keys()]},setSelection:e=>{var h,u;const s=this.store.getState(),i=((h=s.config)==null?void 0:h.folderSelection)===!0,r=new Map,o=new Map,a=[];for(const p of e){const g=s.selectedAssets.get(p);if(g){r.set(p,g);continue}const v=s.selectedFolders.get(p);if(i&&v){o.set(p,v);continue}if(!s.disabledAssetIds.has(p)){const b=s.assets.find(x=>x.uuid===p);if(b){a.push(b);continue}}if(i&&!s.disabledFolderIds.has(p)){const b=s.folders.find(x=>x.uuid===p);b&&o.set(p,b)}}for(const p of this.selectionCtrl.gateMarquee(a,g=>e.has(g)))r.set(p.uuid,p);const n=(u=s.config)==null?void 0:u.maxSelections,l=r.size+(i?o.size:0),c=n&&l>n?new Map(Array.from(r.entries()).slice(0,Math.max(0,n-o.size))):r;this.store.setState({selectedAssets:c,...i?{selectedFolders:o}:{}})},isInteractiveTarget:e=>{var s;return(((s=this.store.getState().config)==null?void 0:s.multiSelect)??!0)===!1?!0:e.composedPath().some(i=>{if(!(i instanceof HTMLElement))return!1;if(i instanceof HTMLButtonElement||i instanceof HTMLInputElement||i instanceof HTMLDialogElement)return!0;const r=i.tagName.toLowerCase();return r.startsWith("ap-asset-")||r.startsWith("ap-folder-")||r.endsWith("-dialog")?!0:i.classList.contains("check")||i.classList.contains("check-box")})}})}_toKeySet(e){return Array.isArray(e)?new Set(e):null}_isFilterEnabled(e){var s;return!jn.has(e)||e in this._normalizedForcedFilters?!0:_i(e,((s=this.config)==null?void 0:s.enabledFilters)??null)}get _visiblePinnedFilters(){const{filters:e}=this.store.getState();return e.pinned.filter(s=>this._isFilterEnabled(s))}get _enabledMetadataFieldKeys(){var e;return this._toKeySet((e=this.config)==null?void 0:e.enabledMetadataFields)}get _visiblePinnedMetadata(){const{filters:e}=this.store.getState();if(!this._isFilterEnabled(w.METADATA))return[];const s=this._enabledMetadataFieldKeys;return s?e.metadata.pinned.filter(i=>s.has(ps(i))):e.metadata.pinned}get _visibleAppliedMetadata(){const{filters:e}=this.store.getState();if(!this._isFilterEnabled(w.METADATA))return{};const s=this._enabledMetadataFieldKeys;return s?Object.fromEntries(Object.entries(e.metadata.applied).filter(([i])=>s.has(ps(i)))):e.metadata.applied}get _activeMetadataLanguage(){var r;const{regionalVariantGroups:e,regionalFilters:s}=this.store.getState(),i=e.find(o=>o.type===wa);return i&&s[i.uuid]||((r=this.config)==null?void 0:r.locale)||"en"}_loadFieldTranslations(){const{regionalVariantGroups:e}=this.store.getState(),s=this.apiClient;if(!s||!e.some(a=>a.type===wa))return;const i=this._activeMetadataLanguage;if(i===this._fieldTranslationsLang)return;this._fieldTranslationsLang=i;const r=++this._fieldTranslationsRequestId,o=this._fieldTranslationsCache.get(i);if(o){this._fieldTranslations=o;return}Pp(s,i).then(a=>{this._fieldTranslationsCache.set(i,a),r===this._fieldTranslationsRequestId&&(this._fieldTranslations=a)}).catch(()=>{r===this._fieldTranslationsRequestId&&(this._fieldTranslations=null,this._fieldTranslationsLang=void 0)})}_localizeMetadataFields(e,s){const i=this._fieldTranslations,r=this._localizedFieldsCache;if(r&&r.fields===e&&r.t===s&&r.translations===i)return r.result;const o=Op(Lp(e,i),s);return this._localizedFieldsCache={fields:e,t:s,translations:i,result:o},o}_getFilterMetadataFields(e){if(!this._isFilterEnabled(w.METADATA))return[];const s=this._enabledMetadataFieldKeys;return s?e.filter(i=>s.has(i.key)):e}get _thumbnailMetadataFields(){var i;const{metadataFields:e,t:s}=this.store.getState();return this._resolveThumbnailMetadata((i=this.config)==null?void 0:i.thumbnailMetadata,this._localizeMetadataFields(e,s),s)}get _variantOptions(){const e=this.store.getState().t;return(!this._variantOptionsCache||this._variantOptionsCachePresets!==this._variantPresets||this._variantOptionsCacheT!==e)&&(this._variantOptionsCache=[{value:"original",label:e("original","Original")},...this._variantPresets.map(s=>({value:s.name,label:s.name}))],this._variantOptionsCachePresets=this._variantPresets,this._variantOptionsCacheT=e),this._variantOptionsCache}_handleVariantDefaultChange(e){this._defaultVariantName=e.detail.name}_handleAssetVariantChange(e){const{uuid:s,name:i,asset:r,index:o}=e.detail,a=()=>{this._variantOverrides={...this._variantOverrides,[s]:i}};this.selectionCtrl.selectAsset(r,o,a)&&a()}_outputUrlContext(){var e;return{containerToken:((e=this.config)==null?void 0:e.auth.projectToken)??null,containerCdn:this._containerCdn}}_variantName(e){var i;if(!((i=this.config)!=null&&i.variants)||!St(e))return null;const s=this._variantOverrides[e.uuid]??this._defaultVariantName;return s&&s!=="original"?s:null}_applyVariantSelection(e){return e.map(s=>{var l,c,h,u;const i=this._variantName(s);if(!i)return s;const r=((l=s.crop)==null?void 0:l.url.cdn)??((c=s.url)==null?void 0:c.cdn)??"";if(!r)return s;const o=this._outputUrlContext(),a=Oi(Vh(r,i,o,(h=s.transformation)==null?void 0:h.options),o),n=_a(a,(u=s.url)==null?void 0:u.cdn_permalink,o);return{...s,selectedVariant:{name:i,url:a,...n?{cdn_permalink:n}:{}}}})}get _isInline(){var e;return((e=this.config)==null?void 0:e.displayMode)==="inline"}connectedCallback(){super.connectedCallback(),this._displaySigning.connect()}disconnectedCallback(){var e;super.disconnectedCallback(),this._displaySigning.disconnect(),this._uploaderEl&&(this._uploaderEl.remove(),this._uploaderEl=null),this._lazyImportPromises.clear(),(e=this._filtersWrapperObserver)==null||e.disconnect(),this._lastFiltersWrapper=void 0,this._dragCounter=0,this._isDragOver=!1,this._isUploaderOpen=!1}updated(e){super.updated(e),e.has("config")&&this.config&&this._initConfig(this.config);const s=this.renderRoot.querySelector("#sentinel");if(s&&s!==this._lastSentinel){this._lastSentinel=s;const o=this.renderRoot.querySelector(".main-content");this.infiniteScrollCtrl.observe(s,o)}const i=this.renderRoot.querySelector(".main-content");i&&i!==this._lastMarqueeContainer&&(this._lastMarqueeContainer=i,this.marqueeCtrl.attach(i));const r=this.renderRoot.querySelector(".toolbar-filters-wrapper");r!==(this._lastFiltersWrapper??null)&&typeof ResizeObserver<"u"&&(this._filtersWrapperObserver??(this._filtersWrapperObserver=new ResizeObserver(()=>this._repositionFilterPanel())),this._filtersWrapperObserver.disconnect(),this._lastFiltersWrapper=r??void 0,r&&this._filtersWrapperObserver.observe(r))}_repositionFilterPanel(){const e=this.renderRoot.querySelector(".toolbar-filters-wrapper"),s=this.renderRoot.querySelector("ap-filters-bar"),i=this.renderRoot.querySelector("ap-content-toolbar"),r=s==null?void 0:s.getActiveChip();if(!e||!i||!r)return;const o=r.getBoundingClientRect(),a=e.getBoundingClientRect();i.repositionExternalPanel(o.left-a.left,o.bottom-a.top)}_computeAuthKey(e){return JSON.stringify({auth:e.auth,apiBase:e.apiBase})}_initConfig(e){const s={folderSelection:!0,...e};this._applyConfig(s);const i=this._computeAuthKey(s);!this._initPromise||i!==this._lastAuthKey||this._initFailed?(i!==this._lastAuthKey&&(this._variantPresets=[],this._variantsFetched=!1,this._variantsFetchAttempts=0,this._defaultVariantName="original",this._variantOverrides={},this._clearFolderCaches({includeUuids:!0}),this._resetPermissionGate()),this._lastAuthKey=i,this._initFailed=!1,this._initPromise=this._fetchBootstrapData(s).catch(()=>{this._initFailed=!0})):s.variants&&!this._variantsFetched&&!this._variantsFetching&&this._variantsFetchAttempts<Tt.VARIANTS_FETCH_MAX_ATTEMPTS&&this._initPromise.then(()=>this._fetchVariantPresets(s)),this._initI18n(s.locale),this.toggleAttribute("inline",s.displayMode==="inline"),s.displayMode==="inline"&&!this.store.getState().isOpen&&this.open()}_applyConfig(e){const s=Tp(),i=s.sortBy??e.defaultSortBy??"created_at",r=s.sortDirection??e.defaultSortDirection??"desc";this.store.setState({config:e,projectToken:e.auth.projectToken,viewMode:e.rememberLastView&&Kp(e.auth.projectToken)||e.defaultViewMode||"grid",sortBy:i,sortDirection:r,disabledAssetIds:new Set(e.disabledAssetIds??[]),disabledFolderIds:new Set(e.disabledFolderIds??[])}),this._syncPermissionGate(e),Nh(e.transformRemoteThumbnail),this._normalizedForcedFilters=Fr(e.forcedFilters)}_syncPermissionGate(e){const s=e.assetPermissions;if(!s){this._permissionGate&&(this._permissionGate.destroy(),this._permissionGate=null,this._permissionRequiredKey="",this.selectionCtrl.cancelPending());return}const i=JSON.stringify(s.required??[]);if(this._permissionGate)i!==this._permissionRequiredKey&&this._resetPermissionGate();else{const r=lh(async()=>(await this._initPromise,this.apiClient)),o=(a,n,l)=>Math.min(l,Math.max(1,Math.floor(a??n)));this._permissionGate=new ah(()=>{var l;const a=((l=this.config)==null?void 0:l.assetPermissions)??s,n=a.resolvePermissions;return{required:a.required??[],...n?{resolve:n,resolveBatch:n}:r,batchSize:o(a.batchSize,Ar,Ar),batchConcurrency:o(a.batchConcurrency,1,2),concurrency:o(a.concurrency,4,1/0),windowMs:Math.max(0,a.batchWindowMs??50),tooltip:c=>this._permissionTooltip(c)}})}this._permissionRequiredKey=i}_resetPermissionGate(){this._permissionGate&&(this._permissionGate.reset(),this.selectionCtrl.cancelPending())}_permissionTooltip(e){var r;const s=(r=this.config)==null?void 0:r.assetPermissions,i=this.store.getState().t;return e==="error"?(s==null?void 0:s.errorTooltip)??i("assetPermissionCheckFailed","Couldn't check permissions for this file."):(s==null?void 0:s.tooltip)??i("assetPermissionDenied","You don't have the necessary permissions to edit this file. Please speak to your admin.")}_showToast(e){var s;(s=this.renderRoot.querySelector("sfx-toast"))==null||s.show(e,"warning")}_notifyPermissionBlocked(e){this._showToast(this._permissionTooltip(e))}_notifyPermissionSkipped(e){var i,r;const s=(r=(i=this.config)==null?void 0:i.assetPermissions)==null?void 0:r.skippedNotice;this._showToast(s?s(e):this.store.getState().t("assetPermissionSkipped",{count:e,defaultValue_one:"{{count}} asset skipped: you don't have permission to edit it",defaultValue_other:"{{count}} assets skipped: you don't have permission to edit them"}))}async _initI18n(e){try{const{i18n:s,isNew:i}=await Ac(e||"en");i&&s.on("missingKey",(o,a,n,l,c,h)=>{const u=n.match(/_(?:zero|one|two|few|many|other)$/),p=u&&(h!=null&&h[`defaultValue${u[0]}`])?String(h[`defaultValue${u[0]}`]):l;Ec.handleMissingKey(n,p,a)});const r=(o,a,n)=>typeof a=="string"?s.t(o,a,n??{}):s.t(o,a??{});this.store.setState({t:r})}catch{}}async _fetchVariantPresets(e){if(!(!this.apiClient||!e.variants||this._initFailed||this._variantsFetching||this._variantsFetched)){this._variantsFetching=!0,this._variantsFetchAttempts++;try{this._variantPresets=await pa(this.apiClient),this._variantsFetched=!0}catch(s){this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:s,context:"variantPresets"},bubbles:!0,composed:!0}))}finally{this._variantsFetching=!1}}}async _fetchBootstrapData(e){var a,n,l,c;const s=e.apiBase||`https://api.filerobot.com/${e.auth.projectToken}/v5`,i=this._displaySigning.start();this._containerCdn=null;let r;if(this._listScope=[],this._uploadScope=[],e.auth.mode==="securityTemplate"){const{key:h,permissions:u,listScope:p,uploadScope:g}=await gh(e.auth,s);r=h,this._listScope=p,this._uploadScope=g,this.store.setState({sassKey:h,permissions:u})}else r=e.auth.sassKey;this.apiClient=new Ur({apiBase:s.replace(/\/v5$/,""),headers:{"X-Filerobot-Key":r}});const o={containerToken:e.auth.projectToken,secretKey:e.auth.mode==="sassKey"?r:null};this._displaySigning.set(i,o);try{const[h,u,p,g,v,b,x]=await Promise.allSettled([Gn(this.apiClient),uh(this.apiClient),Fd(this.apiClient),ph(this.apiClient),np(this.apiClient),dh(this.apiClient),e.variants?pa(this.apiClient):Promise.resolve([])]),k={};if(h.status==="fulfilled"){const{fields:L,regionalVariantGroups:z,regionalFilters:te,cdnPermalinkEnabled:W}=h.value;k.metadataFields=L,k.regionalVariantGroups=z,k.regionalFilters=te,k.cdnPermalinkEnabled=W}if(u.status==="fulfilled"){const L=(n=(a=u.value.settings)==null?void 0:a.project_branding)==null?void 0:n.brandColor;L&&(k.brandColor=L);const z=pd((c=(l=u.value.settings)==null?void 0:l.hostnames)==null?void 0:c.cdn);z&&(this._displaySigning.set(i,{...o,containerCdn:z}),hd(z)||(this._containerCdn=z))}p.status==="fulfilled"&&(k.labels=p.value||[]),g.status==="fulfilled"&&(k.tags=g.value),b.status==="fulfilled"&&(k.collections=b.value.collections||[]),v.status==="fulfilled"&&(k.fileTypes=v.value),x.status==="fulfilled"?e.variants&&(this._variantPresets=x.value,this._variantsFetched=!0):e.variants&&this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:x.reason,context:"variantPresets"},bubbles:!0,composed:!0}));const{pinnedFilters:_,pinnedMetadata:D}=Ap(e.auth.projectToken??null),A=this.store.getState().filters;k.filters={...A,pinned:_,metadata:{...A.metadata,pinned:D,visible:[...D]}},this.store.setState(k),this._fieldTranslationsCache.clear(),this._fieldTranslationsLang=void 0,this._fieldTranslations=null,this._loadFieldTranslations();const F=e.brandColor||k.brandColor||this.store.getState().brandColor;F&&(k.brandColor||this.store.setState({brandColor:F}),Wp(this,F))}catch(h){throw this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:h,context:"init"},bubbles:!0,composed:!0})),h}}_ensureCustomElementImport(e,s){if(customElements.get(e))return Promise.resolve();const i=this._lazyImportPromises.get(e);if(i)return i;const r=s().then(()=>{},o=>{throw this._lazyImportPromises.delete(e),o});return this._lazyImportPromises.set(e,r),r}_ensureUploaderImport(){return this._ensureCustomElementImport("sfx-uploader",()=>B(()=>import("./define-D9WA1jkt.js").then(e=>e.bd),__vite__mapDeps([2,3,4,1])))}_ensureCropImport(){return this._ensureCustomElementImport("cloudimage-crop",()=>B(()=>import("./define-IHAGB16g.js"),__vite__mapDeps([5,0,1,4])))}_maybeLoadCropModule(e){var s;!((s=this.config)!=null&&s.crop)||this._cropReady||e.filter(St).length===1&&this._ensureCropImport().then(()=>{this._cropReady=!0}).catch(i=>{this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:i instanceof Error?i:new Error(String(i)),context:"crop-load"},bubbles:!0,composed:!0}))})}_buildUploaderConfig(){const e=this.config,s=e.uploader,i=this.store.getState();let r;return e.auth.mode==="securityTemplate"?r={mode:"security-template",container:e.auth.projectToken,securityTemplateId:e.auth.securityTemplateKey}:r={mode:"sass-key",container:e.auth.projectToken,sassKey:e.auth.sassKey},{auth:r,targetFolder:i.currentFolderPath||"/",mode:"inline",restrictions:s.restrictions,concurrency:s.concurrency,autoProceed:s.autoProceed,showFillMetadata:s.showFillMetadata,connectors:s.connectors,sourcesLayout:s.sourcesLayout,header:s.header??"back",clearOnClose:s.clearOnClose,clearOnComplete:s.clearOnComplete,closeOnComplete:s.closeOnComplete,rejectedFileAutoRemoveDelay:s.rejectedFileAutoRemoveDelay,lastUploadReview:s.lastUploadReview,showLocateButton:s.showLocateButton,showCopyCdnButton:s.showCopyCdnButton,getLocateUrl:s.getLocateUrl,minimizeOnUpload:s.minimizeOnUpload,metadataConfig:s.metadataConfig,similarityCheck:s.similarityCheck,tusConfig:s.tusConfig,locale:s.locale??e.locale,transformRemoteThumbnail:e.transformRemoteThumbnail}}async _openUploader(e){if(!this._uploaderAvailable||this._isUploaderOpen)return;try{await this._ensureUploaderImport()}catch(i){this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:i instanceof Error?i:new Error(String(i)),context:"uploader-load"},bubbles:!0,composed:!0}));return}this._uploaderEl=document.createElement("sfx-uploader");const s=this._uploaderEl;s.addEventListener("sfx-all-complete",()=>{this._clearFolderCaches(),this.store.getState().isOpen&&this._loadData()}),s.addEventListener("sfx-complete-action",()=>{this._closeUploader()}),s.addEventListener("sfx-cancel",()=>{this._closeUploader()}),this._isUploaderOpen=!0,await this.updateComplete,s.config=this._buildUploaderConfig(),await s.updateComplete,e!=null&&e.length&&s.addFiles(e)}_closeUploader(){this._isUploaderOpen=!1,this._uploaderEl&&(this._uploaderEl.remove(),this._uploaderEl=null)}get _uploaderAvailable(){var e;return!((e=this.config)!=null&&e.uploader)||this.config.hideUpload||this._isOutsideFolderOptions(this.store.getState().currentFolderPath)?!1:this._uploadScope.length?En(this.store.getState().currentFolderPath||"/",this._uploadScope):!0}get _canCreateFolder(){var s,i;const e=this.store.getState();return((s=this.config)==null?void 0:s.folderCreation)===!0&&e.activeTab==="folders"&&(((i=this.config.auth)==null?void 0:i.mode)==="sassKey"||mh(e.permissions,_h.FOLDER_CREATE))&&!this._isOutsideFolderOptions(e.currentFolderPath)}_notifyMaxSelection(e){const s=this.store.getState().t,i=this.renderRoot.querySelector("sfx-toast");i==null||i.show(s("maxSelectionReached","Max selection is {{max}}",{max:e}),"warning")}get _limitLockTooltip(){var e;return((e=this.config)==null?void 0:e.maxSelectionsTooltip)??this.store.getState().t("maxAttachmentsReached","You have already selected the maximum number of attachments.")}_isSelectionLocked(e){var i,r;const s=(i=this.config)==null?void 0:i.maxSelections;return((r=this.config)==null?void 0:r.maxSelectionsBehavior)==="lock"&&!!s&&e>=s}_handleUploadClick(){this._openUploader()}_hasFileTransfer(e){var s,i;return!!((i=(s=e.dataTransfer)==null?void 0:s.types)!=null&&i.includes("Files"))}async open(){var c,h,u,p,g,v,b,x;const e=this.store.getState(),s=new Set(Object.keys(this._normalizedForcedFilters)),i={},r=Fr((c=this.config)==null?void 0:c.defaultFilters);for(const[k,_]of Object.entries(r))!s.has(k)&&this._isFilterEnabled(k)&&(i[k]=_);const o=this._folderFilterOptions;o&&i[w.FOLDERS]&&(i[w.FOLDERS]=ih(i[w.FOLDERS],((h=this.config)==null?void 0:h.rootFolderPath)||"/",o));const a=((u=this.config)==null?void 0:u.tabs)??["assets","folders"],n=(p=this.config)!=null&&p.rememberLastTab?Hp(this.config.auth.projectToken):null,l=(n&&a.includes(n)?n:null)??((g=this.config)!=null&&g.defaultTab&&a.includes(this.config.defaultTab)?this.config.defaultTab:null)??((v=this.config)!=null&&v.initialFolderPath&&a.includes("folders")?"folders":null)??a[0]??"assets";this.store.setState({isOpen:!0,activeTab:l,searchQuery:"",isAISearchActive:!!((b=this.config)!=null&&b.enableAISearch&&((x=this.config)!=null&&x.defaultAISearch)),filters:{metadata:{pinned:e.filters.metadata.pinned,visible:[...e.filters.metadata.pinned],applied:{}},pinned:e.filters.pinned,applied:i},offset:0,assets:[],folders:[],currentFolder:null,currentFolderPath:this._resolveInitialFolderPath(l),activeLabelUuid:null,activeCollectionUuid:null,activeCollectionFolders:[],activeCollectionFolder:null,isLoadingCollectionFolders:!1,breadcrumb:[],selectedAssets:new Map,selectedFolders:new Map,isResolvingFolders:!1,folderPreviews:{},isPreviewOpen:!1,previewAsset:null,isLoading:!0,isSelectingAll:!1}),this.store.setState({breadcrumb:this._buildBreadcrumbFromPath(this._resolveInitialFolderPath(l),this._rootPath())}),this._dragCounter=0,this._isDragOver=!1,this.dispatchEvent(new CustomEvent("ap-open",{detail:{timestamp:Date.now()},bubbles:!0,composed:!0})),await this.updateComplete,!this._initPromise&&this.config&&this._initConfig(this.config),!(this._initPromise&&(await this._initPromise,this._initFailed))&&(this._seedFolderFromListScope(),this._clearFolderCaches({includeUuids:!0}),this._loadData())}close(){this.store.setState({isOpen:!1}),this._dragCounter=0,this._isDragOver=!1,this._isUploaderOpen=!1,this._folderResolveOpen=!1,this._transformOpen=!1,this._transformAssets=[],this._transformFolders=[],this._transformAfterResolve=!1,this._defaultVariantName="original",this._variantOverrides={},this._selectAllId++,this._resetPermissionGate()}_scrollToTop(){var e;(e=this.renderRoot.querySelector(".main-content"))==null||e.scrollTo({top:0})}async _loadData(){var i,r,o,a,n,l,c,h,u,p,g,v,b,x,k,_,D,A,F,L,z,te;if(!this.apiClient)return;const e=++this._loadId,s=this.store.getState();this._scrollToTop(),this._selectAllId++,this.store.setState({isLoading:!0,isSelectingAll:!1,totalIsLowerBound:!1}),this._folderFeed=null,this._folderFeedTask=null;try{const W=s.activeTab;if(this._forcedFolderScopeBlocks(W)){this._showNoAssets();return}if(W==="assets"){const H=this._getAssetsFolderScope();if(H===null){this._showNoAssets();return}if(H.length>0){await this._loadFolderScopedAssets(H,e);return}const X=s.currentFolderPath||"/",K=this._assetsQueryParams(),G=kt(this.apiClient,{...K,folder:X,offset:0,limit:s.limit}),U=li(this.apiClient,{folder:X,q:K.q,search:K.search,recursive:1,with_ai:K.with_ai,ai_query:K.ai_query,ai_lang:K.ai_lang}).catch(()=>null),[q,ee]=await Promise.all([G,U]);if(e!==this._loadId)return;const J=((i=q.files)==null?void 0:i.length)??0,V=J>=s.limit,se=ui({stats:ee,folderCount:((r=q.info)==null?void 0:r.total_files_count)??((a=(o=q.base)==null?void 0:o.count)==null?void 0:a.files_recursive),loaded:J,filtered:!!(K.q||K.search)});this.store.setState({assets:q.files||[],folders:[],totalCount:se.count,totalIsLowerBound:!se.exact&&V,totalFolderCount:0,offset:0,hasMore:V,isLoading:!1})}else if(W==="folders"){const H=this._folderTabFolders;if(H&&this._isOutsideFolderOptions(s.currentFolderPath)){await this._loadFolderOptionsLevel(H,e);return}const X=this._buildSearchNotation(),K=s.currentFolderPath||"/",G=this.apiClient,U=ir(G,{folderPath:s.currentFolderPath,q:s.searchQuery||void 0,recursive:s.searchQuery?1:0,sort_by:s.sortBy,sort_direction:s.sortDirection}),[q,ee,J,V]=await Promise.all([U,kt(this.apiClient,{fields:(n=this.config)==null?void 0:n.apiFields,permalinksEnabled:this.store.getState().cdnPermalinkEnabled,folder:K,offset:0,limit:s.limit,sort_by:s.sortBy,sort_direction:s.sortDirection,search:s.searchQuery||void 0,q:X||void 0,recursive:0,...s.isAISearchActive&&s.searchQuery&&{with_ai:!0,ai_query:s.searchQuery,ai_lang:((l=s.config)==null?void 0:l.locale)??"en"}}),li(this.apiClient,{folder:K,q:X||void 0,search:s.searchQuery||void 0,recursive:0,...s.isAISearchActive&&s.searchQuery&&{with_ai:!0,ai_query:s.searchQuery,ai_lang:((c=s.config)==null?void 0:c.locale)??"en"}}).catch(()=>null),U.then(st=>{var Y,xe;return s.searchQuery||(((Y=st.folders)==null?void 0:Y.length)??0)===0||(((xe=st.folders)==null?void 0:xe.length)??0)>fl?null:Md(G,{folder:K,q:X||void 0})}).catch(()=>null)]);if(e!==this._loadId)return;const se=zg(q.folders||[],V,K);let ve={};if(se.length>0)try{ve=await ua(this.apiClient,se.map(st=>st.uuid))}catch{}if(e!==this._loadId)return;const ke=((h=ee.files)==null?void 0:h.length)??0,je=ke>=s.limit,Le=ui({stats:J,levelDirectCount:(p=(u=V==null?void 0:V.stats)==null?void 0:u.direct)==null?void 0:p.count,folderCount:((g=ee.info)==null?void 0:g.total_files_count)??((b=(v=ee.base)==null?void 0:v.count)==null?void 0:b.files_direct),loaded:ke,filtered:!!(X||s.searchQuery)});this.store.setState({assets:ee.files||[],folders:se,folderPreviews:ve,totalCount:Le.count,totalIsLowerBound:!Le.exact&&je,totalFolderCount:q.total??se.length,offset:0,hasMore:je,isLoading:!1})}else if(W==="labels"){if(!s.activeLabelUuid){this.store.setState({assets:[],folders:[],totalCount:s.labels.length,totalFolderCount:0,offset:0,hasMore:!1,isLoading:!1});return}const H=s.labels.find(je=>je.uuid===s.activeLabelUuid);if(!H){this.store.setState({isLoading:!1});return}const X=H.sid.replace("#",""),K=this._buildSearchNotation(),G=`labels:${X}${K?" "+K:""}`,U=s.isAISearchActive&&!!s.searchQuery,q=kt(this.apiClient,{fields:(x=this.config)==null?void 0:x.apiFields,permalinksEnabled:this.store.getState().cdnPermalinkEnabled,folder:"/",offset:0,limit:s.limit,sort_by:s.sortBy,sort_direction:s.sortDirection,search:s.searchQuery||void 0,q:G,recursive:1,...U&&{with_ai:!0,ai_query:s.searchQuery,ai_lang:((k=s.config)==null?void 0:k.locale)??"en"}}),ee=li(this.apiClient,{folder:"/",q:G,search:s.searchQuery||void 0,recursive:1,...U&&{with_ai:!0,ai_query:s.searchQuery,ai_lang:((_=s.config)==null?void 0:_.locale)??"en"}}).catch(()=>null),[J,V]=await Promise.all([q,ee]);if(e!==this._loadId)return;const se=((D=J.files)==null?void 0:D.length)??0,ve=se>=s.limit,ke=ui({stats:V,loaded:se,filtered:!0});this.store.setState({assets:J.files||[],folders:[],totalCount:ke.count,totalIsLowerBound:!ke.exact&&ve,totalFolderCount:0,offset:0,hasMore:ve,isLoading:!1})}else if(W==="collections"){if(!s.activeCollectionUuid){this.store.setState({assets:[],folders:[],totalCount:0,totalFolderCount:0,offset:0,hasMore:!1,isLoading:!1});return}const H=s.activeCollectionFolder;if(!(H&&!((A=H.children)!=null&&A.length))){this.store.setState({assets:[],folders:[],totalCount:0,totalFolderCount:0,offset:0,hasMore:!1,isLoading:!1});return}const K=s.activeCollectionUuid,G=H.filters||void 0,U=this._buildSearchNotation(),q=s.isAISearchActive&&!!s.searchQuery,ee=kt(this.apiClient,{fields:(F=this.config)==null?void 0:F.apiFields,permalinksEnabled:this.store.getState().cdnPermalinkEnabled,offset:0,limit:s.limit,sort_by:s.sortBy,sort_direction:s.sortDirection,search:s.searchQuery||void 0,q:U||void 0,recursive:1,collection_uuid:K,f64:G,...q&&{with_ai:!0,ai_query:s.searchQuery,ai_lang:((L=s.config)==null?void 0:L.locale)??"en"}}),J=li(this.apiClient,{q:U||void 0,search:s.searchQuery||void 0,recursive:1,collection_uuid:K,f64:G,...q&&{with_ai:!0,ai_query:s.searchQuery,ai_lang:((z=s.config)==null?void 0:z.locale)??"en"}}).catch(()=>null),[V,se]=await Promise.all([ee,J]);if(e!==this._loadId)return;const ve=((te=V.files)==null?void 0:te.length)??0,ke=ve>=s.limit,je=ui({stats:se,loaded:ve,filtered:!0});this.store.setState({assets:V.files||[],folders:[],totalCount:je.count,totalIsLowerBound:!je.exact&&ke,totalFolderCount:0,offset:0,hasMore:ke,isLoading:!1})}}catch(W){if(e!==this._loadId)return;this._folderFeed?(this._folderFeed=null,this.store.setState({isLoading:!1,hasMore:!1})):this.store.setState({isLoading:!1}),this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:W,context:"loadData"},bubbles:!0,composed:!0}))}}get _selectableTotal(){const e=this.store.getState();return e.totalIsLowerBound?e.totalCount+1:e.totalCount}_resolvedFolderOptions(){var o,a;const e=(o=this.config)==null?void 0:o.folderFilterOptions,s=((a=this.config)==null?void 0:a.rootFolderPath)||"/",i=this._folderOptionsMemo;if(i&&i.source===e&&i.root===s)return i;let r=sh(e,s);return r&&r.length>Be&&(this._warnedFolderOptionsLimit||(this._warnedFolderOptionsLimit=!0,console.warn(`[asset-picker] folderFilterOptions lists ${r.length} folders; only the first ${Be} are offered.`)),r=r.slice(0,Be)),this._folderOptionsMemo={source:e,root:s,options:r},this._folderOptionsMemo}get _folderFilterOptions(){return this._resolvedFolderOptions().options}get _missingFolderPaths(){return this._missingFolderList.length!==this._missingFolders.size&&(this._missingFolderList=[...this._missingFolders]),this._missingFolderList}get _folderTabFolders(){const e=this._folderFilterOptions;if(!e)return null;const s=i=>e.findIndex(r=>Ds(i,[r]));return[...this._getAssetsFolderScope()??[]].sort((i,r)=>s(i)-s(r))}_isOutsideFolderOptions(e){const s=this._folderTabFolders;return!!s&&!Ds(e||"/",s)}async _loadFolderOptionsLevel(e,s){const i=this.apiClient,r=this.store.getState(),o=r.searchQuery.trim();let a;if(o){const c=this._folderUuidGeneration;let h=0;const u=await Promise.all(e.map(async g=>{if(this._missingFolders.has(g))return null;try{return await ir(i,{folderPath:g,q:o,recursive:1,sort_by:r.sortBy,sort_direction:r.sortDirection})}catch(v){return rr(v)?c===this._folderUuidGeneration&&this._missingFolders.add(g):h++,null}}));if(s!==this._loadId)return;if(e.length>0&&h===e.length)throw new Error("Could not search the folders");const p=c===this._folderUuidGeneration;a=u.flatMap((g,v)=>{const b=g==null?void 0:g.base;if(!(b!=null&&b.uuid)||ie(b.path)!==e[v])return[];p&&this._folderUuidByPath.set(e[v],b.uuid);const x=b,k=g.folders??[];return x.name.toLowerCase().includes(o.toLowerCase())?[x,...k]:k})}else{const c=await Promise.all(e.map(h=>this._resolveFolderBase(h)));if(s!==this._loadId)return;if(e.length>0&&c.every(h=>!h)&&!e.some(h=>this._missingFolders.has(h)))throw new Error("Could not load the folders");if(a=c.filter(h=>!!h),a=await this._withFilteredCounts(a),s!==this._loadId)return}let n={};if(a.length>0)try{n=await ua(i,a.map(c=>c.uuid))}catch{}if(s!==this._loadId)return;const l=this._rootPath();this.store.setState({assets:[],folders:a,folderPreviews:n,totalCount:0,totalIsLowerBound:!1,totalFolderCount:a.length,offset:0,hasMore:!1,isLoading:!1,...r.currentFolderPath!==l||r.breadcrumb.length>0?{currentFolder:null,currentFolderPath:l,breadcrumb:[]}:{}})}async _withFilteredCounts(e){const s=this._buildSearchNotation()||void 0;if(!s||e.length===0)return e;let i;try{i=await this._folderStatsCounts(e.map(r=>r.uuid),s)}catch{return e}return e.map(r=>{const o=i.get(r.uuid);return o===void 0?r:{...r,count:{...r.count,files_direct:o,files_recursive:o}}})}_getAssetsFolderScope(){var i;const{filters:e}=this.store.getState(),s=Sr(rh(this._normalizedForcedFilters,e.applied),((i=this.config)==null?void 0:i.rootFolderPath)||"/",this._folderFilterOptions);return s&&s.length>Be?(this._warnedFolderLimit||(this._warnedFolderLimit=!0,console.warn(`[asset-picker] The folders filter lists ${s.length} folders; only the first ${Be} are searched.`)),s.slice(0,Be)):s}_forcedFolderScopeBlocks(e){if(e==="assets"||e==="folders"&&this._folderFilterOptions)return!1;const s=Sr(this._normalizedForcedFilters[w.FOLDERS],"/");return s===null||s.length>0}_assetsQueryParams(){var r,o;const e=this.store.getState(),s=this._buildSearchNotation(),i=e.isAISearchActive&&!!e.searchQuery;return{fields:(r=this.config)==null?void 0:r.apiFields,permalinksEnabled:e.cdnPermalinkEnabled,sort_by:e.sortBy,sort_direction:e.sortDirection,search:e.searchQuery||void 0,q:s||void 0,recursive:1,with_ai:i||void 0,ai_query:i?e.searchQuery:void 0,ai_lang:i?((o=e.config)==null?void 0:o.locale)??"en":void 0}}_folderPageFetcher(e){const s=this.apiClient;return Kc(async(o,a,n)=>{const l=await Promise.all(o.map(g=>this._resolveFolderUuid(g))),c=new Map,h=[];if(o.forEach((g,v)=>{if(l[v])h.push(g);else if(this._missingFolders.has(ie(g)))c.set(g,[]);else throw new Error("folder uuid unknown")}),h.length===0)return c;const u=await Ld(s,{...e,offset:a,limit:n,foldersUuids:h.map(g=>l[o.indexOf(g)])}),p=Hc(u.files||[],h);if(!p)throw new Error("multi-folder page has a file outside the requested folders");for(const[g,v]of p)c.set(g,v);return c},async(o,a,n)=>{try{return(await kt(s,{...e,folder:o,offset:a,limit:n})).files||[]}catch(l){if(!rr(l))throw l;return this._missingFolders.add(ie(o)),[]}})}_clearFolderCaches({includeUuids:e=!1}={}){this._folderListings.clear(),this._folderCounts.clear(),this._folderBaseByPath.clear(),e&&(this._folderUuidByPath.clear(),this._folderUuidLookups.clear(),this._missingFolders.clear(),this._missingFolderList=[],this._folderUuidGeneration++)}async _loadFolderScopedAssets(e,s){const i=this.store.getState(),r=this._assetsQueryParams(),o=this._folderPageFetcher(r),a=JSON.stringify(r),n=e.map(p=>this._folderListings.get(p,a,o,i.limit)),l=new Jc(n,Qc(i.sortBy,i.sortDirection));this._folderFeed=l,this._folderTotalKnown=!1;const c=Promise.all([l.next(i.limit),this._countFolderScope(e).catch(()=>null)]);this._folderFeedTask=c;const[h,u]=await c;s===this._loadId&&(this._folderTotalKnown=u!==null,this.store.setState({assets:h,folders:[],totalCount:u??h.length,totalIsLowerBound:u===null&&l.hasMore,totalFolderCount:0,offset:0,hasMore:l.hasMore,isLoading:!1}))}_folderTotalPatch(e,s){return this._folderTotalKnown?{}:{totalCount:s,totalIsLowerBound:e.hasMore}}_showNoAssets(){this.store.setState({assets:[],folders:[],totalCount:0,totalIsLowerBound:!1,totalFolderCount:0,offset:0,hasMore:!1,isLoading:!1})}async _countFolderScope(e){const s=this.store.getState();if(!this.apiClient||s.searchQuery&&s.isAISearchActive)return null;const i=await Promise.all(e.map(l=>this._resolveFolderUuid(l))),r=[];for(let l=0;l<e.length;l++){const c=i[l];if(c)r.push(c);else if(!this._missingFolders.has(ie(e[l])))return null}const o=[s.searchQuery,this._buildSearchNotation()].filter(Boolean).join(" ")||void 0,a=await this._folderStatsCounts(r,o);let n=0;for(const l of r){const c=a.get(l);if(c===void 0)return null;n+=c}return n}async _folderStatsCounts(e,s){var a;const i=n=>JSON.stringify([s??"",n]),r=e.filter(n=>!this._folderCounts.has(i(n)));if(r.length>0){const n=await Pd(this.apiClient,{foldersUuids:r,q:s});for(const l of((a=n.stats)==null?void 0:a.folders)??[])l.uuid&&r.includes(l.uuid)&&l.count>=0&&this._folderCounts.set(i(l.uuid),l.count)}const o=new Map;for(const n of e){const l=this._folderCounts.get(i(n));l!==void 0&&o.set(n,l)}return o}_resolveFolderUuid(e){const s=ie(e),i=this._folderUuidByPath.get(s);return i?Promise.resolve(i):this._missingFolders.has(s)?Promise.resolve(null):this._lookupFolder(s)}async _checkFolderOptions(){const e=this._folderFilterOptions;if(!(e!=null&&e.length)||!this.apiClient)return;const s=this._missingFolders.size;await Promise.all(e.map(i=>this._resolveFolderUuid(i))),this._missingFolders.size!==s&&this.requestUpdate()}async _resolveFolderBase(e){const s=ie(e),i=this._folderBaseByPath.get(s);return i||(this._missingFolders.has(s)?null:(await this._lookupFolder(s),this._folderBaseByPath.get(s)??null))}_lookupFolder(e){const s=this._folderUuidLookups.get(e);if(s)return s;const i=this.apiClient,r=this._folderUuidGeneration,o=(async()=>{try{const n=(await ir(i,{folderPath:e,limit:1})).base;return!(n!=null&&n.uuid)||ie(n.path)!==e?null:(r===this._folderUuidGeneration&&(this._folderUuidByPath.set(e,n.uuid),this._folderBaseByPath.set(e,n)),n.uuid)}catch(a){return rr(a)&&r===this._folderUuidGeneration&&this._missingFolders.add(e),null}finally{r===this._folderUuidGeneration&&this._folderUuidLookups.delete(e)}})();return this._folderUuidLookups.set(e,o),o}async _loadMore(){var r,o,a;const e=this.store.getState();if(e.isLoading||!e.hasMore||!this.apiClient)return;if(e.activeTab==="assets"&&this._folderFeed){const n=this._folderFeed,l=++this._loadMoreId;this.store.setState({isLoading:!0});try{const c=n.next(e.limit);this._folderFeedTask=c;const h=await c;if(l!==this._loadMoreId||n!==this._folderFeed)return;const u=[...this.store.getState().assets,...h];this.store.setState({assets:u,offset:e.offset+e.limit,hasMore:n.hasMore,isLoading:!1,...this._folderTotalPatch(n,u.length)})}catch(c){if(l!==this._loadMoreId||n!==this._folderFeed)return;this.store.setState({isLoading:!1}),this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:c,context:"loadMore"},bubbles:!0,composed:!0}))}return}if(e.activeTab==="labels"&&!e.activeLabelUuid||e.activeTab==="collections"&&!(e.activeCollectionFolder&&!((r=e.activeCollectionFolder.children)!=null&&r.length)))return;const s=++this._loadMoreId,i=e.offset+e.limit;this.store.setState({isLoading:!0});try{const n=this._buildSearchNotation();let l=n||void 0,c=e.currentFolderPath||"/",h=e.activeTab==="folders"?0:1;if(e.activeTab==="labels"&&e.activeLabelUuid){const _=e.labels.find(D=>D.uuid===e.activeLabelUuid);_&&(l=`labels:${_.sid.replace("#","")}${n?" "+n:""}`),c="/",h=1}let u,p;e.activeTab==="collections"&&e.activeCollectionFolder&&(u=e.activeCollectionUuid||void 0,p=e.activeCollectionFolder.filters||void 0,c="",h=1);const g=await kt(this.apiClient,{fields:(o=this.config)==null?void 0:o.apiFields,permalinksEnabled:this.store.getState().cdnPermalinkEnabled,...c?{folder:c}:{},offset:i,limit:e.limit,sort_by:e.sortBy,sort_direction:e.sortDirection,search:e.searchQuery||void 0,q:l,recursive:h,...u&&{collection_uuid:u},...p&&{f64:p},...e.isAISearchActive&&e.searchQuery&&{with_ai:!0,ai_query:e.searchQuery,ai_lang:((a=e.config)==null?void 0:a.locale)??"en"}});if(s!==this._loadMoreId)return;const v=this.store.getState().assets,b=g.files||[],x=b.length>=e.limit,k=[...v,...b];this.store.setState({assets:k,offset:i,hasMore:x,isLoading:!1,...e.totalIsLowerBound&&{totalCount:k.length,totalIsLowerBound:x}})}catch{if(s!==this._loadMoreId)return;this.store.setState({isLoading:!1})}}_debouncedLoadData(e=120){this._loadDataTimer&&clearTimeout(this._loadDataTimer),this._loadDataTimer=setTimeout(()=>{this._loadDataTimer=null,this._loadData()},e)}_handleCancel(e){var s,i;this.close(),(i=(s=this.config)==null?void 0:s.onCancel)==null||i.call(s),this.dispatchEvent(new CustomEvent("ap-cancel",{detail:{reason:e},bubbles:!0,composed:!0}))}_handleSearchChange(e){var r;const s=this.store.getState();if(s.activeTab==="labels"&&!s.activeLabelUuid){this.store.setState({searchQuery:e.detail.value});return}if(s.activeTab==="collections"&&!(s.activeCollectionFolder&&!((r=s.activeCollectionFolder.children)!=null&&r.length))){this.store.setState({searchQuery:e.detail.value});return}const i={searchQuery:e.detail.value,offset:0,assets:[],folders:[],isLoading:!0};s.isAISearchActive&&e.detail.value&&(i.sortBy="relevance"),this.store.setState(i),this.selectionCtrl.resetRange(),this._debouncedLoadData()}_handleAISearchToggle(e){var o;const s=e.detail.active,i=this.store.getState(),r={isAISearchActive:s};i.searchQuery&&(s?r.sortBy="relevance":i.sortBy==="relevance"&&(r.sortBy=((o=this.config)==null?void 0:o.defaultSortBy)??"created_at"),r.offset=0,r.assets=[],r.folders=[],r.isLoading=!0),this.store.setState(r),i.searchQuery&&this._debouncedLoadData()}_handleViewChange(e){var i;const s=e.detail.mode;this.store.setState({viewMode:s}),(i=this.config)!=null&&i.rememberLastView&&Vp(s,this.config.auth.projectToken),this._scrollToTop()}_handleRegionalChange(e){const{groupUuid:s,value:i}=e.detail,r=this.store.getState().regionalFilters;this.store.setState({regionalFilters:{...r,[s]:i}}),this._loadFieldTranslations()}_handleSortChange(e){const s=e.detail.value,i=this.store.getState();this.store.setState({sortBy:s,offset:0,assets:[],folders:[]}),Aa(s,i.sortDirection),this.selectionCtrl.resetRange(),this._loadData()}_handleSortDirectionChange(e){const s=e.detail.value,i=this.store.getState();this.store.setState({sortDirection:s,offset:0,assets:[],folders:[]}),Aa(i.sortBy,s),this.selectionCtrl.resetRange(),this._loadData()}_handleTabChange(e){var i;const s=e.detail.tab;(i=this.config)!=null&&i.rememberLastTab&&qp(s,this.config.auth.projectToken),this._selectAllId++,this.store.setState({activeTab:s,activeLabelUuid:null,activeCollectionUuid:null,activeCollectionFolders:[],activeCollectionFolder:null,isLoadingCollectionFolders:!1,currentFolder:null,currentFolderPath:this._rootPath(),breadcrumb:[],offset:0,assets:[],folders:[]}),this.selectionCtrl.resetRange(),this._loadData()}_handleAssetSelect(e){this.selectionCtrl.handleSelect(e.detail.asset,e.detail.index,e.detail.event)}_handleFolderSelect(e){this.selectionCtrl.handleFolderSelect(e.detail.folder,e.detail.index,e.detail.event)}_handleAssetPreview(e){this.store.setState({previewAsset:e.detail.asset,isPreviewOpen:!0})}get _transformationsConfig(){var s;const e=(s=this.config)==null?void 0:s.transformations;return typeof e=="object"?e:void 0}_handleQuickSelect(e){var o,a;const s=e.detail.asset;if(this.store.getState().disabledAssetIds.has(s.uuid))return;const{selectedAssets:i,selectedFolders:r}=this.store.getState();if(!i.has(s.uuid)&&this._isSelectionLocked(i.size+(((o=this.config)==null?void 0:o.folderSelection)===!1?0:r.size))){this._notifyMaxSelection(((a=this.config)==null?void 0:a.maxSelections)??0);return}if(this._permissionGate&&this._permissionGate.getState(s.uuid)!=="allowed"){this.selectionCtrl.ensureAllowed(s).then(n=>n&&this._quickSelect(s));return}this._quickSelect(s)}_quickSelect(e){var s,i;if(((s=this.config)!=null&&s.transformations||(i=this.config)!=null&&i.crop)&&St(e)){this._transformAssets=[e],this._transformFolders=[],this._transformOpen=!0,this._maybeLoadCropModule(this._transformAssets);return}this._emitSelect([e])}_emitSelect(e,s){var o,a,n;const i=this._permissionGate;i&&(e=e.filter(l=>i.getState(l.uuid)==="allowed")),e=this._applyVariantSelection(e),(o=this.config)!=null&&o.humanReadableMetadata&&(e=this._applyHumanReadableMetadata(e));const r={assets:e};s!=null&&s.length&&(r.folders=s),(n=(a=this.config)==null?void 0:a.onSelect)==null||n.call(a,e,s!=null&&s.length?s:void 0),this.dispatchEvent(new CustomEvent("ap-select",{detail:r,bubbles:!0,composed:!0})),this._isInline||this.close()}_applyHumanReadableMetadata(e){const{metadataFields:s,regionalFilters:i}=this.store.getState();if(!s.length)return e;const r=eo(s),o=a=>{if(!a||typeof a!="object")return null;let n=!1;const l={...a};for(const[c,h]of Object.entries(a)){const u=r.get(c);if(!u)continue;const p=tl(h,u,i);p!==h&&(l[c]=p,n=!0)}return{resolved:l,changed:n}};return e.map(a=>{var v;const n=a,l=b=>typeof b=="string"||Array.isArray(b)&&b.every(x=>typeof x=="string"),c=Object.keys(n).filter(b=>r.has(b)&&l(n[b])),h=c.length?o(Object.fromEntries(c.map(b=>[b,n[b]]))):null,u=o((v=a.info)==null?void 0:v.metadata),p=o(a.meta);if(!(h!=null&&h.changed)&&!(u!=null&&u.changed)&&!(p!=null&&p.changed))return a;const g={...a};return h!=null&&h.changed&&Object.assign(g,h.resolved),u!=null&&u.changed&&(g.info={...a.info,metadata:u.resolved}),p!=null&&p.changed&&(g.meta=p.resolved),g})}_handleFolderOpen(e){var o;const s=e.detail.folder,i=this.store.getState(),r=s.path||`${i.currentFolderPath}${s.name}/`;(o=this.config)!=null&&o.rememberLastFolder&&Oa(r,this.config.auth.projectToken),this._selectAllId++,this.store.setState({currentFolder:s.uuid,currentFolderPath:r,breadcrumb:[...i.breadcrumb,{uuid:s.uuid,name:s.name,path:r}],searchQuery:"",offset:0,assets:[],folders:[]}),this.selectionCtrl.resetRange(),this._loadData()}_handleBreadcrumbNavigate(e){var n;const s=e.detail.uuid,i=this.store.getState();if(i.activeTab==="labels"){this._selectAllId++,this.store.setState({activeLabelUuid:null,breadcrumb:[],searchQuery:"",offset:0,assets:[],folders:[]}),this.selectionCtrl.resetRange(),this._loadData();return}if(i.activeTab==="collections"){if(this._selectAllId++,!s){this.store.setState({activeCollectionUuid:null,activeCollectionFolder:null,activeCollectionFolders:[],breadcrumb:[],searchQuery:"",offset:0,assets:[],folders:[],isLoading:!1}),this.selectionCtrl.resetRange();return}if(s===i.activeCollectionUuid){this.store.setState({activeCollectionFolder:null,breadcrumb:[i.breadcrumb[0]],searchQuery:"",offset:0,assets:[],folders:[],isLoading:!1}),this.selectionCtrl.resetRange();return}const l=this._findCollectionFolder(i.activeCollectionFolders,s);if(l){const c=i.breadcrumb.findIndex(u=>u.uuid===s),h=i.breadcrumb.slice(0,c+1);this.store.setState({activeCollectionFolder:l,breadcrumb:h,searchQuery:"",offset:0,assets:[],folders:[]}),this.selectionCtrl.resetRange(),this._loadData()}return}const r=s?i.breadcrumb.findIndex(l=>l.uuid===s):-1,o=s?i.breadcrumb.slice(0,r+1):[],a=o.length>0?o[o.length-1].path:this._rootPath();(n=this.config)!=null&&n.rememberLastFolder&&Oa(a,this.config.auth.projectToken),this._selectAllId++,this.store.setState({currentFolder:s||null,currentFolderPath:a,breadcrumb:o,offset:0,assets:[],folders:[]}),this.selectionCtrl.resetRange(),this._loadData()}_handleLabelOpen(e){const s=e.detail.label;this._selectAllId++,this.store.setState({activeLabelUuid:s.uuid,breadcrumb:[{uuid:s.uuid,name:s.name,path:""}],searchQuery:"",offset:0,assets:[],folders:[]}),this.selectionCtrl.resetRange(),this._loadData()}async _handleCollectionOpen(e){const s=e.detail.collection;if(this.apiClient){this._selectAllId++,this.store.setState({activeCollectionUuid:s.uuid,activeCollectionFolder:null,activeCollectionFolders:[],isLoadingCollectionFolders:!0,breadcrumb:[{uuid:s.uuid,name:s.title,path:""}],searchQuery:"",offset:0,assets:[],folders:[],isLoading:!0}),this.selectionCtrl.resetRange();try{const i=await hh(this.apiClient,s.uuid),r=Cn(i.folders||[]);this.store.setState({activeCollectionFolders:r,isLoadingCollectionFolders:!1,isLoading:!1})}catch(i){this.store.setState({isLoadingCollectionFolders:!1,isLoading:!1}),this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:i,context:"loadCollectionFolders"},bubbles:!0,composed:!0}))}}}_handleCollectionFolderOpen(e){var n;const s=e.detail.folder,i=this.store.getState(),r=s.path.split(" -> ").filter(Boolean),o=[{uuid:i.activeCollectionUuid,name:((n=i.breadcrumb[0])==null?void 0:n.name)||"Collection",path:""}];let a="";for(const l of r)a=a?`${a} -> ${l}`:l,o.push({uuid:a,name:l,path:a});this._selectAllId++,this.store.setState({activeCollectionFolder:s,breadcrumb:o,searchQuery:"",offset:0,assets:[],folders:[]}),this.selectionCtrl.resetRange(),this._loadData()}_findCollectionFolder(e,s){for(const i of e){if(i.path===s)return i;if(i.children){const r=this._findCollectionFolder(i.children,s);if(r)return r}}return null}_getVisibleCollectionFolders(){const e=this.store.getState();return e.activeCollectionUuid?e.activeCollectionFolder?e.activeCollectionFolder.children??[]:e.activeCollectionFolders:[]}_resolveInitialFolderPath(e){var s,i;return e==="folders"&&((s=this.config)==null?void 0:s.rememberLastFolder)&&Bp(this.config.auth.projectToken)||((i=this.config)==null?void 0:i.initialFolderPath)||this._rootPath()}_rootPath(){var e;return((e=this.config)==null?void 0:e.rootFolderPath)||bh("/",this._listScope)}_seedFolderFromListScope(){if(this.store.getState().currentFolderPath!=="/"||!this._listScope.length)return;const s=this._rootPath();s!=="/"&&this.store.setState({currentFolderPath:s,breadcrumb:this._buildBreadcrumbFromPath(s,s)})}_buildBreadcrumbFromPath(e,s){if(!e||e===s||e==="/")return[];const r=(e.startsWith(s)?e.slice(s.length):e.replace(/^\//,"")).split("/").filter(Boolean),o=[];let a=s.endsWith("/")?s:s+"/";for(const n of r)a+=n+"/",!this._isOutsideFolderOptions(a)&&o.push({uuid:a,name:n,path:a});return o}_handlePreviewClose(){this.store.setState({isPreviewOpen:!1,previewAsset:null})}_handlePreviewNavigate(e){this.store.setState({previewAsset:e.detail.asset})}_recheckBeforeConfirm(e,s){const i=this._permissionGate;return!i||e.assets.every(r=>i.getState(r.uuid)==="allowed")?!1:(this.selectionCtrl.filterAllowed(e.assets).then(r=>{var o;if(r){if(r.length!==e.assets.length){const a=new Set(r.map(l=>l.uuid)),n=new Map(this.store.getState().selectedAssets);e.assets.forEach(l=>a.has(l.uuid)||n.delete(l.uuid)),this.store.setState({selectedAssets:n,...r.length?{}:{permissionBlocked:!0}})}(r.length||(o=e.folders)!=null&&o.length)&&s({...e,assets:r})}}),!0)}_handleSelectionConfirm(e){var r,o;if(this.store.getState().permissionChecking||this._recheckBeforeConfirm(e.detail,a=>this._handleSelectionConfirm(new CustomEvent(e.type,{detail:a}))))return;const s=e.detail.assets,i=e.detail.folders||[];if(i.length>0&&((r=this.config)==null?void 0:r.folderSelection)!==!1&&((o=this.config)==null?void 0:o.folderSelectionMode)==="assets"){this._folderResolveOpen=!0;return}this._emitSelect(s,i.length?i:void 0)}_handleSelectionTransform(e){var o,a;if(this.store.getState().permissionChecking||this._recheckBeforeConfirm(e.detail,n=>this._handleSelectionTransform(new CustomEvent(e.type,{detail:n}))))return;const s=e.detail.assets,i=e.detail.folders||[];if(i.length>0&&((o=this.config)==null?void 0:o.folderSelection)!==!1&&((a=this.config)==null?void 0:a.folderSelectionMode)==="assets"){this._transformAfterResolve=!0,this._folderResolveOpen=!0;return}if(s.filter(St).length===0){this._emitSelect(s,i.length?i:void 0);return}this._transformAssets=s,this._transformFolders=i,this._transformOpen=!0,this._maybeLoadCropModule(this._transformAssets)}async _handleFolderResolveConfirm(e){var a;const s=e.detail.mode,i=this.selectionCtrl.getSelectedFolders(),r=this.selectionCtrl.getSelectedAssets(),o=++this._folderResolveRun;this.store.setState({isResolvingFolders:!0});try{const n=await Promise.all(i.map(v=>{var b;return kt(this.apiClient,{fields:(b=this.config)==null?void 0:b.apiFields,permalinksEnabled:this.store.getState().cdnPermalinkEnabled,folder:v.path,recursive:s==="recursive"?1:0,limit:1e4})}));if(o!==this._folderResolveRun)return;const l=[];for(const v of n)l.push(...v.files);const c=await this.selectionCtrl.filterAllowed(l.filter(v=>!r.some(b=>b.uuid===v.uuid)));if(o!==this._folderResolveRun)return;if(!c){this._folderResolveOpen=!1,this._transformAfterResolve=!1,this.store.setState({isResolvingFolders:!1});return}const h=[...r],u=new Set(h.map(v=>v.uuid));for(const v of c)u.has(v.uuid)||(h.push(v),u.add(v.uuid));const p=(a=this.config)==null?void 0:a.maxSelections,g=p?h.slice(0,p):h;if(this._folderResolveOpen=!1,this.store.setState({isResolvingFolders:!1}),this._transformAfterResolve){this._transformAfterResolve=!1,this._transformAssets=g,this._transformFolders=[],this._transformOpen=!0,this._maybeLoadCropModule(this._transformAssets);return}this._emitSelect(g)}catch(n){if(o!==this._folderResolveRun)return;this.store.setState({isResolvingFolders:!1}),this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:n,context:"folderResolve"},bubbles:!0,composed:!0}))}}_handleFolderResolveCancel(){this.store.getState().isResolvingFolders&&(this._folderResolveRun++,this.selectionCtrl.cancelChecks(),this.store.setState({isResolvingFolders:!1})),this._folderResolveOpen=!1,this._transformAfterResolve=!1}_handleTransformConfirm(e){const s=e.detail.params,i=e.detail.isAspectLocked??!0,r=e.detail.crop??null,o=this._transformAssets,a=this._transformFolders,l={isMultiSelect:o.length>1,isAspectLocked:i,exactSize:!!r},c=Bh(s,l),h=o.map(u=>{var k,_,D;if(!St(u))return u;const p=r?r.url.cdn:(k=u.url)==null?void 0:k.cdn,g=r||(_=u.url)==null?void 0:_.permalink,v=this._outputUrlContext(),b={cdn:p?r?Ln(p,Hi(c),v):Oi(xa(p,v,c),v):""},x=_a(b.cdn,(D=u.url)==null?void 0:D.cdn_permalink,v);return x&&(b.cdn_permalink=x),g&&(b.permalink_cdn=xa(g,v,c)),{...u,transformation:{params:s,url:b,options:c},...r?{crop:r}:{}}});this._transformOpen=!1,this._transformAssets=[],this._transformFolders=[],this._emitSelect(h,a.length?a:void 0)}_handleTransformSkip(){const e=this._transformAssets,s=this._transformFolders;this._transformOpen=!1,this._transformAssets=[],this._transformFolders=[],this._emitSelect(e,s.length?s:void 0)}_handleTransformCancel(){this._transformOpen=!1,this._transformAssets=[],this._transformFolders=[]}_openCreateFolderDialog(){this._createFolderError=null,this._createFolderOpen=!0}_handleCreateFolderCancel(){this._isCreatingFolder&&(this._cancelCreateFolderRequested=!0),this._createFolderOpen=!1,this._createFolderError=null}async _handleCreateFolderConfirm(e){const s=e.detail.name;if(!s||this._isCreatingFolder||!this.apiClient)return;const i=this.store.getState().currentFolderPath||"/";this._isCreatingFolder=!0,this._cancelCreateFolderRequested=!1,this._createFolderError=null;try{const r=await an(this.apiClient,s,i);this._missingFolders.delete(ie(r.path))&&(this._missingFolderList=[...this._missingFolders]),this._cancelCreateFolderRequested||(this._createFolderOpen=!1),this._loadData()}catch(r){this._cancelCreateFolderRequested||(this._createFolderError=this._mapCreateFolderError(r))}finally{this._isCreatingFolder=!1,this._cancelCreateFolderRequested=!1}}_mapCreateFolderError(e){const s=(e==null?void 0:e.message)??"";if(/timed out/i.test(s))return"Request timed out. Please try again.";const i=s.match(/^API error: (\d+)/);if(i)switch(Number(i[1])){case 400:return"Invalid folder name.";case 401:return"Authentication failed. Please reload the page.";case 403:return"You do not have permission to create a folder here.";case 409:return"A folder with this name already exists.";default:return"Failed to create folder. Please try again."}return s||"Failed to create folder. Please try again."}async _handleSelectAll(e){var c,h,u,p;const s=this.store.getState();if(s.isSelectingAll||!this.apiClient||this._loadDataTimer||!(((c=s.config)==null?void 0:c.multiSelect)??!0))return;const r=((h=e==null?void 0:e.detail)==null?void 0:h.scope)??"all",o=r!=="assets"&&((u=this.config)==null?void 0:u.folderSelection)!==!1&&s.folders.length>0;if(!(r!=="folders")){o&&this.selectionCtrl.selectAllFolders(s.folders);return}const n=s.activeTab==="assets"?this._folderFeed:null;if(n?!n.hasMore:!s.totalIsLowerBound&&s.assets.length>=s.totalCount){o&&this.selectionCtrl.selectAllFolders(s.folders),this.selectionCtrl.selectAll(s.assets);return}const l=++this._selectAllId;this.store.setState({isSelectingAll:!0});try{if(n){await((p=this._folderFeedTask)==null?void 0:p.catch(()=>{}));const U=[];try{for(;n.hasMore;){if(l!==this._selectAllId||n!==this._folderFeed)return;U.push(...await n.next(s.limit*4))}}catch(ee){if(l===this._selectAllId&&n===this._folderFeed&&U.length){const J=[...this.store.getState().assets,...U];this.store.setState({assets:J,offset:Math.max(0,J.length-s.limit),hasMore:n.hasMore,...this._folderTotalPatch(n,J.length)})}throw ee}if(l!==this._selectAllId||n!==this._folderFeed)return;const q=[...this.store.getState().assets,...U];this.store.setState({assets:q,offset:Math.max(0,q.length-s.limit),hasMore:!1,isSelectingAll:!1,...this._folderTotalPatch(n,q.length)}),o&&this.selectionCtrl.selectAllFolders(s.folders),this.selectionCtrl.selectAll(q);return}const g=this._buildSearchNotation();let v=s.currentFolderPath||"/";const b=s.limit,x=s.assets,k=s.totalCount;let _=s.activeTab==="folders"?0:1,D=g||void 0;if(s.activeTab==="labels"&&s.activeLabelUuid){const U=s.labels.find(q=>q.uuid===s.activeLabelUuid);U&&(D=`labels:${U.sid.replace("#","")}${g?" "+g:""}`),v="/",_=1}let A,F;s.activeTab==="collections"&&s.activeCollectionFolder&&(A=s.activeCollectionUuid||void 0,F=s.activeCollectionFolder.filters||void 0,v="",_=1);const L=s.totalIsLowerBound,z=4,te=[];let W=x.length,H=!1;for(;!H&&(L||W<k);){if(l!==this._selectAllId)return;const U=[];for(;U.length<z&&(L||W<k);)U.push(W),W+=b;const q=await Promise.all(U.map(ee=>{var J,V;return kt(this.apiClient,{fields:(J=this.config)==null?void 0:J.apiFields,permalinksEnabled:this.store.getState().cdnPermalinkEnabled,...v?{folder:v}:{},offset:ee,limit:b,sort_by:s.sortBy,sort_direction:s.sortDirection,search:s.searchQuery||void 0,q:D,recursive:_,...A&&{collection_uuid:A},...F&&{f64:F},...s.isAISearchActive&&s.searchQuery&&{with_ai:!0,ai_query:s.searchQuery,ai_lang:((V=s.config)==null?void 0:V.locale)??"en"}})}));if(l!==this._selectAllId)return;for(const ee of q){const J=ee.files??[];te.push(...J),L&&J.length<b&&(H=!0)}}if(l!==this._selectAllId)return;const X=new Set(x.map(U=>U.uuid)),K=te.filter(U=>X.has(U.uuid)?!1:(X.add(U.uuid),!0)),G=[...x,...K];this.store.setState({assets:G,offset:Math.max(0,G.length-b),hasMore:!1,isSelectingAll:!1,...L&&{totalCount:G.length,totalIsLowerBound:!1}}),o&&this.selectionCtrl.selectAllFolders(s.folders),this.selectionCtrl.selectAll(G)}catch(g){if(l!==this._selectAllId)return;this.store.setState({isSelectingAll:!1}),this.dispatchEvent(new CustomEvent("ap-error",{detail:{error:g,context:"selectAll"},bubbles:!0,composed:!0}))}}_handleSelectionClear(){this.selectionCtrl.clearSelection()}_handleSelectionDeselect(e){const s=new Map(this.store.getState().selectedAssets);s.delete(e.detail.uuid),this.store.setState({selectedAssets:s})}_isDateFilterKey(e){return e===w.DATE||e===w.LICENSE_EXPIRY||e===O.DUE_DATE}_handleFilterUpdate(e){const{key:s,values:i,operator:r,folderUuids:o}=e.detail,a=this.store.getState();if(o&&typeof o=="object")for(const[c,h]of Object.entries(o))h&&this._folderUuidByPath.set(ie(c),h);const n={...a.filters};let l=i===""||i===null||i===void 0||Array.isArray(i)&&i.length===0||typeof i=="object"&&!Array.isArray(i)&&Object.values(i).every(c=>c==null||c===""||Array.isArray(c)&&c.length===0);if(!l&&this._isDateFilterKey(s)&&typeof i=="object"&&!Array.isArray(i)){const{kind:c,preset:h,from:u,to:p}=i;l=!c&&!h&&!u&&!p}if(l){const c={...n.applied};delete c[s],n.applied=c}else{const c={...n.applied};this._isDateFilterKey(s)&&typeof i=="object"&&!Array.isArray(i)?c[s]={type:"date",field:i.field||"created",kind:i.kind||null,preset:i.preset||null,from:i.from||null,to:i.to||null}:s===w.IMAGE&&typeof i=="object"&&!Array.isArray(i)?c[s]=i:c[s]={type:"string",values:Array.isArray(i)?i:[i],operator:r||":"},n.applied=c}if(this.store.setState({filters:n,offset:0,assets:[],folders:[],isLoading:!0}),this.selectionCtrl.resetRange(),this._debouncedLoadData(s===w.FOLDERS?300:void 0),this._pendingFilter===s){this._pendingFilter=null;const c=this.renderRoot.querySelector("ap-filters-bar");c&&(c.pendingFilter=null)}}_handleFilterOpen(e){const s=e.detail.key;s===w.FOLDERS&&this._checkFolderOptions();const i=e.detail.chipRect,r=this.renderRoot.querySelector("ap-content-toolbar");let o,a;if(i){const n=this.renderRoot.querySelector(".toolbar-filters-wrapper");if(n){const l=n.getBoundingClientRect();o=i.left-l.left,a=i.bottom-l.top}}r==null||r.openFilterPanel(s,!0,o,a)}_handleMetadataFilterOpen(e){const{fieldKey:s,chipRect:i}=e.detail,r=this.renderRoot.querySelector("ap-content-toolbar");let o,a;if(i){const n=this.renderRoot.querySelector(".toolbar-filters-wrapper");if(n){const l=n.getBoundingClientRect();o=i.left-l.left,a=i.bottom-l.top}}r==null||r.openMetadataFieldPanel(s,!0,o,a)}_handleFilterPanelChange(e){const s=this.renderRoot.querySelector("ap-filters-bar");s&&(s.activeFilter=e.detail.key,s.activeMetadataField=e.detail.metadataFieldKey||null),!e.detail.key&&!e.detail.metadataFieldKey&&(this._pendingFilter||this._pendingMetadataField)&&(this._pendingFilter=null,this._pendingMetadataField=null,s&&(s.pendingFilter=null,s.pendingMetadataField=null))}async _handleFilterPending(e){var p,g,v;const{key:s,metadataFieldKey:i}=e.detail;s===w.FOLDERS&&this._checkFolderOptions();const r=this.renderRoot.querySelector("ap-filters-bar"),o=this.renderRoot.querySelector("ap-content-toolbar");if(!r||!o)return;i?(this._pendingMetadataField=i,r.pendingMetadataField=i):s&&!(s in this.store.getState().filters.applied)&&(this._pendingFilter=s,r.pendingFilter=s),await r.updateComplete;let a=r.renderRoot.querySelector(".chip.pending");if(!a&&s&&!i&&(a=r.renderRoot.querySelector(`.chip[data-filter-key="${s}"]`)),!a){const b=r.renderRoot.querySelectorAll(".chip.pinned-empty"),x=i?(p=r._getMetadataLabel)==null?void 0:p.call(r,i):void 0;for(const k of b){const _=(v=(g=k.querySelector(".chip-label"))==null?void 0:g.textContent)==null?void 0:v.trim();if(i&&_===x){a=k;break}if(s&&_===(Vt[s]||s)){a=k;break}}}if(!a)return;const n=a.getBoundingClientRect(),l=this.renderRoot.querySelector(".toolbar-filters-wrapper"),c=l==null?void 0:l.getBoundingClientRect(),h=c?n.left-c.left:n.left,u=c?n.bottom-c.top:void 0;i?o.openMetadataFieldPanel(i,!0,h,u):s&&o.openFilterPanel(s,!0,h,u)}_handleFilterRemove(e){var a;const s=e.detail.key;if(s in(((a=this.config)==null?void 0:a.forcedFilters)??{}))return;const r={...this.store.getState().filters},o={...r.applied};delete o[s],r.applied=o,this.store.setState({filters:r,offset:0,assets:[],folders:[],isLoading:!0}),this.selectionCtrl.resetRange(),this._debouncedLoadData()}_handleMetadataFilterChange(e){const{fieldKey:s,operator:i,values:r,metadataType:o,metaDatePreset:a}=e.detail,l={...this.store.getState().filters},c={...l.metadata},h={...c.applied};if(!r||Array.isArray(r)&&r.length===0?(delete h[s],c.applied=h,c.pinned.includes(s)||(c.visible=c.visible.filter(p=>p!==s))):(h[s]={type:"string",values:Array.isArray(r)?r:[r],operator:i||":",metadataType:o,...a?{metaDatePreset:a}:{}},c.applied=h,c.visible.includes(s)||(c.visible=[...c.visible,s])),l.metadata=c,this.store.setState({filters:l,offset:0,assets:[],folders:[],isLoading:!0}),this.selectionCtrl.resetRange(),this._debouncedLoadData(),this._pendingMetadataField===s){this._pendingMetadataField=null;const p=this.renderRoot.querySelector("ap-filters-bar");p&&(p.pendingMetadataField=null)}}_handleMetadataFieldToggle(e){const{fieldKey:s,visible:i}=e.detail,o={...this.store.getState().filters},a={...o.metadata};i?a.visible.includes(s)||(a.visible=[...a.visible,s]):a.visible=a.visible.filter(n=>n!==s),o.metadata=a,this.store.setState({filters:o})}_handleMetadataFilterRemove(e){var l;const{fieldKey:s}=e.detail,i=this.renderRoot.querySelector("ap-filters-bar");(i==null?void 0:i.activeMetadataField)===s&&((l=this.renderRoot.querySelector("ap-content-toolbar"))==null||l.closeFilterPanel());const o={...this.store.getState().filters},a={...o.metadata},n={...a.applied};delete n[s],a.applied=n,a.pinned.includes(s)||(a.visible=a.visible.filter(c=>c!==s)),o.metadata=a,this.store.setState({filters:o,offset:0,assets:[],folders:[],isLoading:!0}),this.selectionCtrl.resetRange(),this._debouncedLoadData()}_handleFilterPin(e){var n,l;const{key:s,pinned:i}=e.detail,o={...this.store.getState().filters};i?o.pinned.includes(s)||(o.pinned=[...o.pinned,s]):o.pinned=o.pinned.filter(c=>c!==s),this.store.setState({filters:o});const a=((l=(n=this.store.getState().config)==null?void 0:n.auth)==null?void 0:l.projectToken)??null;Ep(a,o.pinned)}_handleMetadataPin(e){var l,c;const{fieldKey:s,pinned:i}=e.detail,o={...this.store.getState().filters},a={...o.metadata};i?a.pinned.includes(s)||(a.pinned=[...a.pinned,s]):(a.pinned=a.pinned.filter(h=>h!==s),s in a.applied||(a.visible=a.visible.filter(h=>h!==s))),o.metadata=a,this.store.setState({filters:o});const n=((c=(l=this.store.getState().config)==null?void 0:l.auth)==null?void 0:c.projectToken)??null;Fp(n,a.pinned)}_handleFiltersClearAll(){const e=this.store.getState(),s=Object.fromEntries(Object.entries(e.filters.applied).filter(([r])=>!Ii(r,e.activeTab,!!this._folderFilterOptions)));this.store.setState({filters:{...e.filters,applied:s,metadata:{...e.filters.metadata,applied:{},visible:[...e.filters.metadata.pinned]}},offset:0,assets:[],folders:[],isLoading:!0});const i=this.renderRoot.querySelector("ap-filters-bar");i&&(i.activeFilter=null),this.selectionCtrl.resetRange(),this._debouncedLoadData()}_handleFiltersSet(e){var l;const{applied:s,metadata:i}=e.detail,o={...this.store.getState().filters},a=new Set(Object.keys(((l=this.config)==null?void 0:l.forcedFilters)??{})),n={...s};for(const c of a)delete n[c];if(o.applied=n,i){const c={...o.metadata};c.applied=i.applied;const h=Object.keys(i.applied);c.visible=[...new Set([...c.pinned,...h])],o.metadata=c}this.store.setState({filters:o,offset:0,assets:[],folders:[],isLoading:!0}),this.selectionCtrl.resetRange(),this._debouncedLoadData()}_getSortOptions(){var s;const e=this.storeCtrl.state;if(e.activeTab==="labels"&&!e.activeLabelUuid)return Zp;if(e.activeTab==="collections"){if(!e.activeCollectionUuid)return eu;if(!(e.activeCollectionFolder&&!((s=e.activeCollectionFolder.children)!=null&&s.length)))return tu}return e.searchQuery?Xp:e.activeTab==="folders"?Jp:so}_buildSearchNotation(){const e=this.store.getState(),s={...this._normalizedForcedFilters,...e.filters.applied};return pp(s,this._visibleAppliedMetadata).join(" ")}render(){var _,D,A,F,L,z,te,W,H,X,K,G,U,q,ee,J,V,se,ve,ke,je,Le,st,Y,xe,he,pe,$s,_o,xo,yo,wo,$o,ko,So,Co,Ao,Eo;const e=this.storeCtrl.state,s=e.t,i=Array.from(e.selectedAssets.keys()),r=Array.from(e.selectedFolders.keys()),o=((_=this.config)==null?void 0:_.disabledAssetIds)??[],a=((D=this.config)==null?void 0:D.disabledFolderIds)??[],n=this.selectionCtrl.getSelectedAssets(),l=this.selectionCtrl.getSelectedFolders(),c=((A=this.config)==null?void 0:A.folderSelection)!==!1,h=this._localizeMetadataFields(e.metadataFields,s),u=this._getFilterMetadataFields(h),p=d`
      <ap-header
        .activeTab=${e.activeTab}
        .tabs=${((F=this.config)==null?void 0:F.tabs)??["assets","folders"]}
        .isInsideLabel=${e.activeTab==="labels"&&!!e.activeLabelUuid}
        .isInsideCollection=${e.activeTab==="collections"&&!!e.activeCollectionUuid}
        .isInsideCollectionLeaf=${e.activeTab==="collections"&&!!e.activeCollectionFolder&&!((L=e.activeCollectionFolder.children)!=null&&L.length)}
        .viewMode=${e.viewMode}
        .searchQuery=${e.searchQuery}
        .enableAISearch=${!!((z=this.config)!=null&&z.enableAISearch)}
        .isAISearchActive=${e.isAISearchActive}
        .regionalGroups=${e.regionalVariantGroups}
        .regionalFilters=${e.regionalFilters}
        .hideClose=${this._isInline}
        .t=${s}
        @tab-change=${this._handleTabChange}
        @search-change=${this._handleSearchChange}
        @ai-search-toggle=${this._handleAISearchToggle}
        @view-change=${this._handleViewChange}
        @regional-change=${this._handleRegionalChange}
        @ap-close=${()=>this._handleCancel("close-button")}
      ></ap-header>
    `,g=this._uploaderAvailable,v=this._canCreateFolder,b=d`
      <div
        class="content-area"
        @dragenter=${this._onDragEnter}
        @dragover=${this._onDragOver}
        @dragleave=${this._onDragLeave}
        @drop=${this._onDrop}
      >
        <sfx-toast .t=${s}></sfx-toast>
        ${this._isDragOver?d`
              <div class="drop-zone-overlay">
                <div class="drop-zone-label">
                  <sfx-icon name="upload" .size=${32}></sfx-icon>
                  ${s("dropFilesToUpload","Drop files to upload")}
                </div>
              </div>
            `:m}
        <div class="main-content">
          <div class="toolbar-filters-wrapper${(te=this.config)!=null&&te.stickyFilters?" sticky":""}">
            <ap-content-toolbar
              .isLoading=${e.isLoading}
              .totalCount=${e.totalCount}
              .totalFolderCount=${e.totalFolderCount}
              .showUpload=${g}
              .showCreateFolder=${v}
              .showFilters=${!(e.activeTab==="labels"&&!e.activeLabelUuid)&&!(e.activeTab==="collections"&&!(e.activeCollectionFolder&&!((W=e.activeCollectionFolder.children)!=null&&W.length)))}
              .countLabel=${e.activeTab==="labels"&&!e.activeLabelUuid?s("labelCount",{count:e.labels.length,defaultValue_one:"{{count}} label",defaultValue_other:"{{count}} labels"}):e.activeTab==="collections"&&!e.activeCollectionUuid?s("collectionCount",{count:e.collections.length,defaultValue_one:"{{count}} collection",defaultValue_other:"{{count}} collections"}):e.activeTab==="collections"&&e.activeCollectionUuid&&!(e.activeCollectionFolder&&!((H=e.activeCollectionFolder.children)!=null&&H.length))?s("folderCount",{count:this._getVisibleCollectionFolders().length,defaultValue_one:"{{count}} folder",defaultValue_other:"{{count}} folders"}):""}
              .sortBy=${e.sortBy}
              .sortDirection=${e.sortDirection}
              .sortOptions=${this._getSortOptions()}
              .showVariants=${!!((X=this.config)!=null&&X.variants)&&this._variantOptions.length>1}
              .variantOptions=${this._variantOptions}
              .defaultVariantName=${this._defaultVariantName}
              .filters=${e.filters}
              .labels=${e.labels}
              .tags=${e.tags}
              .fileTypes=${e.fileTypes}
              .metadataFields=${u}
              .pinnedFilters=${this._visiblePinnedFilters}
              .apiClient=${this.apiClient}
              .rootFolderPath=${((K=this.config)==null?void 0:K.rootFolderPath)||"/"}
              .folderFilterOptions=${this._folderFilterOptions}
              .missingFolders=${this._missingFolderPaths}
              .activeTab=${e.activeTab}
              .totalIsLowerBound=${e.totalIsLowerBound}
              .locale=${((G=this.config)==null?void 0:G.locale)??"en"}
              .forcedFilterKeys=${Object.keys(this._normalizedForcedFilters)}
              .enabledFilterKeys=${((U=this.config)==null?void 0:U.enabledFilters)??null}
              .enabledMetadataFields=${((q=this.config)==null?void 0:q.enabledMetadataFields)??null}
              .metadataCategoryEnabled=${this._isFilterEnabled(w.METADATA)}
              .approverUsers=${((ee=this.config)==null?void 0:ee.approverUsers)??[]}
              .requesterUsers=${((J=this.config)==null?void 0:J.requesterUsers)??[]}
              .t=${s}
              @sort-change=${this._handleSortChange}
              @sort-direction-change=${this._handleSortDirectionChange}
              @filter-update=${this._handleFilterUpdate}
              @filter-pin=${this._handleFilterPin}
              @metadata-filter-change=${this._handleMetadataFilterChange}
              @metadata-field-toggle=${this._handleMetadataFieldToggle}
              @metadata-pin=${this._handleMetadataPin}
              @filter-panel-change=${this._handleFilterPanelChange}
              @filter-pending=${this._handleFilterPending}
              @upload-click=${this._handleUploadClick}
              @create-folder-click=${this._openCreateFolderDialog}
              @variant-default-change=${this._handleVariantDefaultChange}
            ></ap-content-toolbar>

            ${e.activeTab==="labels"&&!e.activeLabelUuid||e.activeTab==="collections"&&!(e.activeCollectionFolder&&!((V=e.activeCollectionFolder.children)!=null&&V.length))?m:d`
                  <ap-filters-bar
                    .appliedFilters=${e.filters.applied}
                    .appliedMetadata=${this._visibleAppliedMetadata}
                    .metadataFields=${h}
                    .tags=${e.tags}
                    .labels=${e.labels}
                    .approverUsers=${((se=this.config)==null?void 0:se.approverUsers)??[]}
                    .requesterUsers=${((ve=this.config)==null?void 0:ve.requesterUsers)??[]}
                    .pinnedFilters=${this._visiblePinnedFilters}
                    .pinnedMetadataFields=${this._visiblePinnedMetadata}
                    .forcedFilters=${((ke=this.config)==null?void 0:ke.forcedFilters)??{}}
                    .enabledFilters=${((je=this.config)==null?void 0:je.enabledFilters)??null}
                    .enabledMetadataFields=${((Le=this.config)==null?void 0:Le.enabledMetadataFields)??null}
                    .activeTab=${e.activeTab}
                    .folderOptions=${!!this._folderFilterOptions}
                    .locale=${((st=this.config)==null?void 0:st.locale)??"en"}
                    .t=${s}
                    @filter-remove=${this._handleFilterRemove}
                    @filter-open=${this._handleFilterOpen}
                    @metadata-filter-open=${this._handleMetadataFilterOpen}
                    @metadata-filter-remove=${this._handleMetadataFilterRemove}
                    @metadata-pin=${this._handleMetadataPin}
                    @filters-clear-all=${this._handleFiltersClearAll}
                    @filters-set=${this._handleFiltersSet}
                  ></ap-filters-bar>
                `}
            ${e.breadcrumb.length>0?d`<sfx-breadcrumb
                  .items=${e.breadcrumb}
                  .rootLabel=${e.activeTab==="labels"?s("tabLabels","Labels"):e.activeTab==="collections"?s("tabCollections","Collections"):s("rootFolder","Root")}
                  @breadcrumb-navigate=${this._handleBreadcrumbNavigate}
                ></sfx-breadcrumb>`:m}
          </div>

          ${e.isLoading&&e.assets.length===0&&e.folders.length===0&&!(e.activeTab==="labels"&&!e.activeLabelUuid)&&!(e.activeTab==="collections"&&!(e.activeCollectionFolder&&!((Y=e.activeCollectionFolder.children)!=null&&Y.length)))?d`<ap-skeleton
                .variant=${e.viewMode}
                .gridSize=${((xe=this.config)==null?void 0:xe.gridSize)??"normal"}
                .multiSelect=${((he=this.config)==null?void 0:he.multiSelect)!==!1}
                .folderCount=${2}
                .t=${s}
              ></ap-skeleton>`:this._renderContent(e,i,r,c,o,a)}

          <ap-marquee-overlay
            .active=${this.marqueeCtrl.isActive}
            .rect=${this.marqueeCtrl.rect}
          ></ap-marquee-overlay>
          ${this._folderResolveOpen?d`
                <ap-folder-resolve-dialog
                  .folders=${l}
                  .loading=${e.isResolvingFolders}
                  .t=${s}
                  @folder-resolve-confirm=${this._handleFolderResolveConfirm}
                  @folder-resolve-cancel=${this._handleFolderResolveCancel}
                ></ap-folder-resolve-dialog>
              `:m}
          ${this._transformOpen?d`
                <ap-transformation-dialog
                  .assets=${this._transformAssets}
                  .isMultiSelect=${this._transformAssets.length>1}
                  .cropEnabled=${this._cropReady}
                  .cropConfig=${typeof((pe=this.config)==null?void 0:pe.crop)=="object"?this.config.crop:void 0}
                  .containerToken=${e.projectToken}
                  .variantUuids=${this._transformAssets.filter(ks=>this._variantName(ks)).map(ks=>ks.uuid)}
                  .t=${s}
                  .exportOriginalLabel=${($s=this._transformationsConfig)==null?void 0:$s.exportOriginalLabel}
                  .applyExportLabel=${(_o=this._transformationsConfig)==null?void 0:_o.applyExportLabel}
                  @transform-confirm=${this._handleTransformConfirm}
                  @transform-skip=${this._handleTransformSkip}
                  @transform-cancel=${this._handleTransformCancel}
                ></ap-transformation-dialog>
              `:m}
          ${this._createFolderOpen?d`
                <ap-create-folder-dialog
                  .t=${e.t}
                  .currentFolderPath=${e.currentFolderPath}
                  .loading=${this._isCreatingFolder}
                  .error=${this._createFolderError}
                  @create-folder-confirm=${this._handleCreateFolderConfirm}
                  @create-folder-cancel=${this._handleCreateFolderCancel}
                ></ap-create-folder-dialog>
              `:m}
        </div>

        ${e.isPreviewOpen&&e.previewAsset?d`<ap-preview-panel
              .asset=${e.previewAsset}
              .assets=${e.assets}
              .selectedIds=${i}
              .containerToken=${e.projectToken}
              .showMetadata=${((xo=this.config)==null?void 0:xo.showMetadata)!==!1}
              .metadataFields=${h}
              .labels=${e.labels}
              .regionalFilters=${e.regionalFilters}
              .multiSelect=${((yo=this.config)==null?void 0:yo.multiSelect)??!0}
              .selectedVariantName=${this._variantOverrides[e.previewAsset.uuid]??this._defaultVariantName}
              .t=${s}
              .locale=${((wo=this.config)==null?void 0:wo.locale)??"en"}
              .metadataLanguage=${this._activeMetadataLanguage}
              @preview-close=${this._handlePreviewClose}
              @preview-navigate=${this._handlePreviewNavigate}
              @asset-select=${this._handleAssetSelect}
              @asset-quick-select=${this._handleQuickSelect}
              @filter-update=${this._handleFilterUpdate}
            ></ap-preview-panel>`:m}
      </div>
    `,x=d`
      <ap-selection-bar
        .selectedAssets=${n}
        .selectedFolders=${l}
        .totalCount=${e.totalCount}
        .totalIsLowerBound=${e.totalIsLowerBound}
        .totalFolderCount=${e.totalFolderCount}
        .isSelectingAll=${e.isSelectingAll}
        .multiSelect=${(($o=this.config)==null?void 0:$o.multiSelect)??!0}
        .maxSelections=${(ko=this.config)==null?void 0:ko.maxSelections}
        .showTransform=${(!!((So=this.config)!=null&&So.transformations)||!!((Co=this.config)!=null&&Co.crop)&&n.length===1)&&n.some(St)}
        .permissionChecking=${!!this._permissionGate&&e.permissionChecking>0}
        .permissionProgress=${e.permissionProgress}
        .permissionBlocked=${!!this._permissionGate&&e.permissionBlocked}
        .permissionTooltip=${this._permissionGate?((Eo=(Ao=this.config)==null?void 0:Ao.assetPermissions)==null?void 0:Eo.selectButtonTooltip)??this._permissionTooltip("blocked"):""}
        .t=${s}
        @selection-confirm=${this._handleSelectionConfirm}
        @permission-cancel=${()=>this.selectionCtrl.cancelChecks()}
        @selection-transform=${this._handleSelectionTransform}
        @selection-clear=${this._handleSelectionClear}
        @selection-deselect=${this._handleSelectionDeselect}
        @select-all=${this._handleSelectAll}
      ></ap-selection-bar>
    `,k=this._isUploaderOpen?d`
          <div class="uploader-overlay">
            <div class="uploader-body">${this._uploaderEl}</div>
          </div>
        `:m;return this._isInline?e.isOpen?d`
        <div class="ap-inline">
          ${this._isUploaderOpen?k:d`
                <div class="inline-header">${p}</div>
                <div class="inline-content">${b}</div>
                <div class="inline-footer">${x}</div>
              `}
        </div>
      `:m:d`
      <ap-modal
        ?open=${e.isOpen}
        @ap-cancel=${ks=>this._handleCancel(ks.detail.reason)}
      >
        ${this._isUploaderOpen?k:d`
              <div slot="header">${p}</div>
              ${b}
              <div slot="footer">${x}</div>
            `}
      </ap-modal>
    `}_renderContent(e,s,i=[],r=!1,o=[],a=[]){var h,u,p,g,v,b,x,k,_,D,A,F,L,z,te,W,H,X,K,G,U,q,ee,J,V,se,ve,ke,je;const n=e.t,l=this._isSelectionLocked(s.length+(r?i.length:0)),c=this._limitLockTooltip;if(e.activeTab==="assets")return!e.isLoading&&e.assets.length===0?d`
          <div class="empty-state">
            <sfx-icon name="search" .size=${48}></sfx-icon>
            <div class="empty-title">${n("noAssetsFound","No assets found")}</div>
            <div class="empty-desc">
              ${n("noAssetsFoundDesc","Try adjusting your search or filters")}
            </div>
          </div>
        `:e.viewMode==="grid"?d`
          <ap-grid-view
            .assets=${e.assets}
            .folders=${[]}
            .t=${n}
            .locale=${((h=this.config)==null?void 0:h.locale)??"en"}
            .selectedIds=${s}
            .selectedFolderIds=${i}
            .disabledAssetIds=${o}
            .permissionGate=${this._permissionGate}
            .limitLocked=${l}
            .limitTooltip=${c}
            .disabledFolderIds=${a}
            .isLoading=${e.isLoading}
            .multiSelect=${((u=this.config)==null?void 0:u.multiSelect)??!0}
            .folderSelectable=${r}
            .gridSize=${((p=this.config)==null?void 0:p.gridSize)??"normal"}
            .showVariants=${!!((g=this.config)!=null&&g.variants)}
            .variantOptions=${this._variantOptions}
            .defaultVariantName=${this._defaultVariantName}
            .variantOverrides=${this._variantOverrides}
            .thumbnailMetadataFields=${this._thumbnailMetadataFields}
            .regionalFilters=${e.regionalFilters}
            @asset-variant-change=${this._handleAssetVariantChange}
            @asset-select=${this._handleAssetSelect}
            @asset-preview=${this._handleAssetPreview}
            @asset-quick-select=${this._handleQuickSelect}
            @folder-select=${this._handleFolderSelect}
          ></ap-grid-view>
          <div id="sentinel"></div>
        `:d`
        <ap-list-view
          .assets=${e.assets}
          .folders=${[]}
          .t=${n}
          .locale=${((v=this.config)==null?void 0:v.locale)??"en"}
          .selectedIds=${s}
          .selectedFolderIds=${i}
          .disabledAssetIds=${o}
          .permissionGate=${this._permissionGate}
          .limitLocked=${l}
          .limitTooltip=${c}
          .disabledFolderIds=${a}
          .isLoading=${e.isLoading}
          .multiSelect=${((b=this.config)==null?void 0:b.multiSelect)??!0}
          .folderSelectable=${r}
          .totalCount=${this._selectableTotal}
          .isSelectingAll=${e.isSelectingAll}
          .showVariants=${!!((x=this.config)!=null&&x.variants)}
          .variantOptions=${this._variantOptions}
          .defaultVariantName=${this._defaultVariantName}
          .variantOverrides=${this._variantOverrides}
          @asset-variant-change=${this._handleAssetVariantChange}
          @asset-select=${this._handleAssetSelect}
          @asset-preview=${this._handleAssetPreview}
          @asset-quick-select=${this._handleQuickSelect}
          @folder-select=${this._handleFolderSelect}
          @select-all=${this._handleSelectAll}
          @selection-clear=${this._handleSelectionClear}
        ></ap-list-view>
        <div id="sentinel"></div>
      `;if(e.activeTab==="folders")return!e.isLoading&&e.folders.length===0&&e.assets.length===0?d`
          <div class="empty-state">
            <sfx-icon name="folder" .size=${48}></sfx-icon>
            <div class="empty-title">${n("emptyFolder","This folder is empty")}</div>
            <div class="empty-desc">${n("emptyFolderDesc","No folders or files found here")}</div>
          </div>
        `:e.viewMode==="grid"?d`
          <ap-grid-view
            .assets=${e.assets}
            .folders=${e.folders}
            .folderPreviews=${e.folderPreviews}
            .t=${n}
            .locale=${((k=this.config)==null?void 0:k.locale)??"en"}
            .selectedIds=${s}
            .selectedFolderIds=${i}
            .disabledAssetIds=${o}
            .permissionGate=${this._permissionGate}
            .limitLocked=${l}
            .limitTooltip=${c}
            .disabledFolderIds=${a}
            .isLoading=${e.isLoading}
            .multiSelect=${((_=this.config)==null?void 0:_.multiSelect)??!0}
            .folderSelectable=${r}
            .gridSize=${((D=this.config)==null?void 0:D.gridSize)??"normal"}
            .showVariants=${!!((A=this.config)!=null&&A.variants)}
            .variantOptions=${this._variantOptions}
            .defaultVariantName=${this._defaultVariantName}
            .variantOverrides=${this._variantOverrides}
            .thumbnailMetadataFields=${this._thumbnailMetadataFields}
            .regionalFilters=${e.regionalFilters}
            @asset-variant-change=${this._handleAssetVariantChange}
            @asset-select=${this._handleAssetSelect}
            @asset-preview=${this._handleAssetPreview}
            @asset-quick-select=${this._handleQuickSelect}
            @folder-open=${this._handleFolderOpen}
            @folder-select=${this._handleFolderSelect}
          ></ap-grid-view>
          <div id="sentinel"></div>
        `:d`
        <ap-list-view
          .assets=${e.assets}
          .folders=${e.folders}
          .folderPreviews=${e.folderPreviews}
          .t=${n}
          .locale=${((F=this.config)==null?void 0:F.locale)??"en"}
          .selectedIds=${s}
          .selectedFolderIds=${i}
          .disabledAssetIds=${o}
          .permissionGate=${this._permissionGate}
          .limitLocked=${l}
          .limitTooltip=${c}
          .disabledFolderIds=${a}
          .isLoading=${e.isLoading}
          .multiSelect=${((L=this.config)==null?void 0:L.multiSelect)??!0}
          .folderSelectable=${r}
          .totalCount=${this._selectableTotal}
          .isSelectingAll=${e.isSelectingAll}
          .showVariants=${!!((z=this.config)!=null&&z.variants)}
          .variantOptions=${this._variantOptions}
          .defaultVariantName=${this._defaultVariantName}
          .variantOverrides=${this._variantOverrides}
          @asset-variant-change=${this._handleAssetVariantChange}
          @asset-select=${this._handleAssetSelect}
          @asset-preview=${this._handleAssetPreview}
          @asset-quick-select=${this._handleQuickSelect}
          @folder-open=${this._handleFolderOpen}
          @folder-select=${this._handleFolderSelect}
          @select-all=${this._handleSelectAll}
          @selection-clear=${this._handleSelectionClear}
        ></ap-list-view>
        <div id="sentinel"></div>
      `;if(e.activeTab==="labels"){if(!e.activeLabelUuid){let Le=e.labels;if(e.searchQuery){const Y=e.searchQuery.toLowerCase();Le=e.labels.filter(xe=>xe.name.toLowerCase().includes(Y))}const st=e.sortDirection==="asc"?1:-1;return Le=[...Le].sort((Y,xe)=>st*Y.name.localeCompare(xe.name)),Le.length===0?d`
            <div class="empty-state">
              <sfx-icon name="tag" .size=${48}></sfx-icon>
              <div class="empty-title">
                ${e.searchQuery?n("noLabelsMatchSearch","No labels match your search"):n("noLabelsFound","No labels found")}
              </div>
              <div class="empty-desc">
                ${e.searchQuery?n("tryDifferentSearch","Try a different search term"):n("labelsWillAppear","Labels will appear here once created")}
              </div>
            </div>
          `:e.viewMode==="grid"?d`
            <div class="labels-grid">
              ${Le.map((Y,xe)=>d`
                  <ap-label-card
                    .label=${Y}
                    .index=${xe}
                    @label-open=${this._handleLabelOpen}
                  ></ap-label-card>
                `)}
            </div>
          `:d`
          <div class="labels-list">
            ${Le.map((Y,xe)=>d`
                <ap-label-row
                  .label=${Y}
                  .index=${xe}
                  @label-open=${this._handleLabelOpen}
                ></ap-label-row>
              `)}
          </div>
        `}return!e.isLoading&&e.assets.length===0?d`
          <div class="empty-state">
            <sfx-icon name="tag" .size=${48}></sfx-icon>
            <div class="empty-title">${n("noAssetsInLabel","No assets in this label")}</div>
            <div class="empty-desc">
              ${n("noAssetsInLabelDesc","Assets added to this label will appear here")}
            </div>
          </div>
        `:e.viewMode==="grid"?d`
          <ap-grid-view
            .assets=${e.assets}
            .folders=${[]}
            .t=${n}
            .locale=${((te=this.config)==null?void 0:te.locale)??"en"}
            .selectedIds=${s}
            .selectedFolderIds=${i}
            .disabledAssetIds=${o}
            .permissionGate=${this._permissionGate}
            .limitLocked=${l}
            .limitTooltip=${c}
            .disabledFolderIds=${a}
            .isLoading=${e.isLoading}
            .multiSelect=${((W=this.config)==null?void 0:W.multiSelect)??!0}
            .folderSelectable=${!1}
            .gridSize=${((H=this.config)==null?void 0:H.gridSize)??"normal"}
            .showVariants=${!!((X=this.config)!=null&&X.variants)}
            .variantOptions=${this._variantOptions}
            .defaultVariantName=${this._defaultVariantName}
            .variantOverrides=${this._variantOverrides}
            .thumbnailMetadataFields=${this._thumbnailMetadataFields}
            .regionalFilters=${e.regionalFilters}
            @asset-variant-change=${this._handleAssetVariantChange}
            @asset-select=${this._handleAssetSelect}
            @asset-preview=${this._handleAssetPreview}
            @asset-quick-select=${this._handleQuickSelect}
          ></ap-grid-view>
          <div id="sentinel"></div>
        `:d`
        <ap-list-view
          .assets=${e.assets}
          .folders=${[]}
          .t=${n}
          .locale=${((K=this.config)==null?void 0:K.locale)??"en"}
          .selectedIds=${s}
          .selectedFolderIds=${i}
          .disabledAssetIds=${o}
          .permissionGate=${this._permissionGate}
          .limitLocked=${l}
          .limitTooltip=${c}
          .disabledFolderIds=${a}
          .isLoading=${e.isLoading}
          .multiSelect=${((G=this.config)==null?void 0:G.multiSelect)??!0}
          .folderSelectable=${!1}
          .totalCount=${this._selectableTotal}
          .isSelectingAll=${e.isSelectingAll}
          .showVariants=${!!((U=this.config)!=null&&U.variants)}
          .variantOptions=${this._variantOptions}
          .defaultVariantName=${this._defaultVariantName}
          .variantOverrides=${this._variantOverrides}
          @asset-variant-change=${this._handleAssetVariantChange}
          @asset-select=${this._handleAssetSelect}
          @asset-preview=${this._handleAssetPreview}
          @asset-quick-select=${this._handleQuickSelect}
          @select-all=${this._handleSelectAll}
          @selection-clear=${this._handleSelectionClear}
        ></ap-list-view>
        <div id="sentinel"></div>
      `}if(e.activeTab==="collections"){if(!e.activeCollectionUuid){let Y=e.collections;if(e.searchQuery){const he=e.searchQuery.toLowerCase();Y=e.collections.filter(pe=>pe.title.toLowerCase().includes(he))}const xe=e.sortDirection==="asc"?1:-1;return e.sortBy==="created_at"?Y=[...Y].sort((he,pe)=>xe*(new Date(he.created_at).getTime()-new Date(pe.created_at).getTime())):e.sortBy==="updated_at"?Y=[...Y].sort((he,pe)=>xe*(new Date(he.updated_at).getTime()-new Date(pe.updated_at).getTime())):Y=[...Y].sort((he,pe)=>xe*he.title.localeCompare(pe.title)),Y.length===0?d`
            <div class="empty-state">
              <sfx-icon name="layout-grid" .size=${48}></sfx-icon>
              <div class="empty-title">
                ${e.searchQuery?n("noCollectionsMatchSearch","No collections match your search"):n("noCollectionsFound","No collections found")}
              </div>
              <div class="empty-desc">
                ${e.searchQuery?n("tryDifferentSearch","Try a different search term"):n("collectionsWillAppear","Collections will appear here once created")}
              </div>
            </div>
          `:e.viewMode==="grid"?d`
            <div class="collections-grid">
              ${Y.map((he,pe)=>d`
                  <ap-collection-card
                    .collection=${he}
                    .index=${pe}
                    @collection-open=${this._handleCollectionOpen}
                  ></ap-collection-card>
                `)}
            </div>
          `:d`
          <div class="collections-list">
            ${Y.map((he,pe)=>{var $s;return d`
                <ap-collection-row
                  .collection=${he}
                  .index=${pe}
                  .locale=${(($s=this.config)==null?void 0:$s.locale)??"en"}
                  @collection-open=${this._handleCollectionOpen}
                ></ap-collection-row>
              `})}
          </div>
        `}if(e.isLoadingCollectionFolders)return d`<div class="loading-center"><sfx-spinner></sfx-spinner></div>`;const Le=this._getVisibleCollectionFolders();if(!e.activeCollectionFolder||(((q=e.activeCollectionFolder.children)==null?void 0:q.length)??0)>0){let Y=Le;if(e.searchQuery){const he=e.searchQuery.toLowerCase();Y=Le.filter(pe=>pe.name.toLowerCase().includes(he))}const xe=e.sortDirection==="asc"?1:-1;return Y=[...Y].sort((he,pe)=>xe*he.name.localeCompare(pe.name)),Y.length===0?d`
            <div class="empty-state">
              <sfx-icon name="folder" .size=${48}></sfx-icon>
              <div class="empty-title">
                ${e.searchQuery?n("noFoldersMatchSearch","No folders match your search"):n("noFoldersInCollection","No folders in this collection")}
              </div>
              <div class="empty-desc">
                ${e.searchQuery?n("tryDifferentSearch","Try a different search term"):n("collectionFoldersWillAppear","Collection folders will appear here")}
              </div>
            </div>
          `:e.viewMode==="grid"?d`
            <div class="collection-folders-grid">
              ${Y.map((he,pe)=>d`
                  <ap-collection-folder-card
                    .folder=${he}
                    .index=${pe}
                    @collection-folder-open=${this._handleCollectionFolderOpen}
                  ></ap-collection-folder-card>
                `)}
            </div>
          `:d`
          <div class="collection-folders-list">
            ${Y.map((he,pe)=>d`
                <ap-collection-folder-row
                  .folder=${he}
                  .index=${pe}
                  @collection-folder-open=${this._handleCollectionFolderOpen}
                ></ap-collection-folder-row>
              `)}
          </div>
        `}return!e.isLoading&&e.assets.length===0?d`
          <div class="empty-state">
            <sfx-icon name="folder" .size=${48}></sfx-icon>
            <div class="empty-title">
              ${n("noAssetsInCollectionFolder","No assets in this collection folder")}
            </div>
            <div class="empty-desc">
              ${n("noAssetsInCollectionFolderDesc","Assets matching this collection's criteria will appear here")}
            </div>
          </div>
        `:e.viewMode==="grid"?d`
          <ap-grid-view
            .assets=${e.assets}
            .folders=${[]}
            .t=${n}
            .locale=${((ee=this.config)==null?void 0:ee.locale)??"en"}
            .selectedIds=${s}
            .selectedFolderIds=${i}
            .disabledAssetIds=${o}
            .permissionGate=${this._permissionGate}
            .limitLocked=${l}
            .limitTooltip=${c}
            .disabledFolderIds=${a}
            .isLoading=${e.isLoading}
            .multiSelect=${((J=this.config)==null?void 0:J.multiSelect)??!0}
            .folderSelectable=${!1}
            .gridSize=${((V=this.config)==null?void 0:V.gridSize)??"normal"}
            .showVariants=${!!((se=this.config)!=null&&se.variants)}
            .variantOptions=${this._variantOptions}
            .defaultVariantName=${this._defaultVariantName}
            .variantOverrides=${this._variantOverrides}
            .thumbnailMetadataFields=${this._thumbnailMetadataFields}
            .regionalFilters=${e.regionalFilters}
            @asset-variant-change=${this._handleAssetVariantChange}
            @asset-select=${this._handleAssetSelect}
            @asset-preview=${this._handleAssetPreview}
            @asset-quick-select=${this._handleQuickSelect}
          ></ap-grid-view>
          <div id="sentinel"></div>
        `:d`
        <ap-list-view
          .assets=${e.assets}
          .folders=${[]}
          .t=${n}
          .locale=${((ve=this.config)==null?void 0:ve.locale)??"en"}
          .selectedIds=${s}
          .selectedFolderIds=${i}
          .disabledAssetIds=${o}
          .permissionGate=${this._permissionGate}
          .limitLocked=${l}
          .limitTooltip=${c}
          .disabledFolderIds=${a}
          .isLoading=${e.isLoading}
          .multiSelect=${((ke=this.config)==null?void 0:ke.multiSelect)??!0}
          .folderSelectable=${!1}
          .totalCount=${this._selectableTotal}
          .isSelectingAll=${e.isSelectingAll}
          .showVariants=${!!((je=this.config)!=null&&je.variants)}
          .variantOptions=${this._variantOptions}
          .defaultVariantName=${this._defaultVariantName}
          .variantOverrides=${this._variantOverrides}
          @asset-variant-change=${this._handleAssetVariantChange}
          @asset-select=${this._handleAssetSelect}
          @asset-preview=${this._handleAssetPreview}
          @asset-quick-select=${this._handleQuickSelect}
          @select-all=${this._handleSelectAll}
          @selection-clear=${this._handleSelectionClear}
        ></ap-list-view>
        <div id="sentinel"></div>
      `}return m}},Tt.styles=[E`
      :host {
        display: contents;
        font-family: var(--sfx-font-family, system-ui, -apple-system, sans-serif);
      }
      :host([inline]) {
        display: block;
        overflow: hidden;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        height: var(--sfx-inline-height, 600px);
      }
      .content-area {
        position: relative;
        flex: 1;
        display: flex;
        overflow: hidden;
        min-height: 0;
      }
      .main-content {
        position: relative;
        flex: 1;
        min-width: 0;
        overflow-y: auto;
      }
      .toolbar-filters-wrapper {
        position: relative;
        z-index: 10;
      }
      .toolbar-filters-wrapper.sticky {
        position: sticky;
        top: 0;
        z-index: 20;
        background: var(--sfx-background, oklch(1 0 0));
      }
      .empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 64px 20px;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        text-align: center;
      }
      .empty-state sfx-icon {
        margin-bottom: 16px;
        opacity: 0.5;
      }
      .empty-title {
        font-size: var(--sfx-font-size-base, 1rem);
        font-weight: 500;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        margin-bottom: 4px;
      }
      .empty-desc {
        font-size: var(--sfx-font-size-sm, 0.875rem);
      }
      .labels-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 16px;
        padding: 0 20px 16px;
      }
      .labels-list {
        padding: 0 20px 16px;
      }
      .collections-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 12px;
        padding: 0 20px 16px;
      }
      .collections-list {
        padding: 0 20px 16px;
      }
      .collection-folders-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 12px;
        padding: 0 20px 16px;
      }
      .collection-folders-list {
        padding: 0 20px 16px;
      }
      .loading-center {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 64px 20px;
      }
      .ap-inline {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        background: var(--sfx-background, oklch(1 0 0));
        font-family: var(--sfx-font-family, system-ui, -apple-system, sans-serif);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .ap-inline .inline-header {
        flex-shrink: 0;
      }
      .ap-inline .inline-content {
        flex: 1;
        overflow: hidden;
        position: relative;
        display: flex;
        flex-direction: column;
      }
      .ap-inline .inline-footer {
        flex-shrink: 0;
      }

      /* Upload drop zone overlay */
      .drop-zone-overlay {
        position: absolute;
        inset: 0;
        z-index: 100;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--sfx-primary-10, oklch(0.65 0.19 258 / 0.08));
        border: 2px dashed var(--sfx-primary, oklch(0.65 0.19 258));
        border-radius: var(--sfx-radius, 8px);
        pointer-events: none;
        animation: drop-zone-in 150ms ease-out;
      }
      .drop-zone-overlay .drop-zone-label {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        color: var(--sfx-primary, oklch(0.65 0.19 258));
        font-size: 1rem;
        font-weight: 500;
      }
      @keyframes drop-zone-in {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .drop-zone-overlay {
          animation: none;
        }
      }

      /* Uploader overlay panel — fills the entire modal/inline container */
      .uploader-overlay {
        position: relative;
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        background: var(--sfx-background, oklch(1 0 0));
        animation: uploader-slide-in 250ms ease-out;
      }
      @keyframes uploader-slide-in {
        from {
          transform: translateX(100%);
        }
        to {
          transform: translateX(0);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .uploader-overlay {
          animation: none;
        }
      }
      .uploader-body {
        flex: 1;
        overflow: hidden;
        min-height: 0;
      }
      .uploader-body sfx-uploader {
        display: block;
        width: 100%;
        height: 100%;
        /* The modal/inline container owns the height. Without this the
           uploader's 660px min-height overflows short viewports (e.g. an
           iframe) and its bottom actions row is clipped. */
        --sfx-up-min-height: 0;
        --sfx-up-max-height: none;
      }
    `],Tt.VARIANTS_FETCH_MAX_ATTEMPTS=3,Tt);He([y()],Ue.prototype,"_fieldTranslations");He([y()],Ue.prototype,"_isDragOver");He([y()],Ue.prototype,"_isUploaderOpen");He([y()],Ue.prototype,"_folderResolveOpen");He([y()],Ue.prototype,"_transformOpen");He([y()],Ue.prototype,"_createFolderOpen");He([y()],Ue.prototype,"_isCreatingFolder");He([y()],Ue.prototype,"_createFolderError");He([y()],Ue.prototype,"_cropReady");He([y()],Ue.prototype,"_variantPresets");He([y()],Ue.prototype,"_defaultVariantName");He([y()],Ue.prototype,"_variantOverrides");He([f({type:Object})],Ue.prototype,"config");let Ng=Ue;typeof customElements<"u"&&!customElements.get("sfx-asset-picker")&&customElements.define("sfx-asset-picker",Ng);const Ug=[{pattern:"/",load:()=>B(()=>import("./landing-B3NLoQx8.js"),__vite__mapDeps([6,7])).then(t=>t.default)},{pattern:"/docs/getting-started",load:()=>B(()=>import("./getting-started-Ch2NjLo6.js"),__vite__mapDeps([8,9])).then(t=>t.default)},{pattern:"/docs/configuration",load:()=>B(()=>import("./configuration-DeJHflpX.js"),__vite__mapDeps([10,9])).then(t=>t.default)},{pattern:"/docs/api",load:()=>B(()=>import("./api-Dl3UszFN.js"),__vite__mapDeps([11,9])).then(t=>t.default)},{pattern:"/docs/theming",load:()=>B(()=>import("./theming-hrqYM8pb.js"),__vite__mapDeps([12,9])).then(t=>t.default)},{pattern:"/docs/filters",load:()=>B(()=>import("./filters-Df1TuQYX.js"),__vite__mapDeps([13,9])).then(t=>t.default)},{pattern:"/docs/types",load:()=>B(()=>import("./types-DPNAgA2W.js"),__vite__mapDeps([14,9])).then(t=>t.default)},{pattern:"/examples/basic",load:()=>B(()=>import("./basic-Cj38Q7tD.js"),__vite__mapDeps([15,7])).then(t=>t.default)},{pattern:"/examples/single-select",load:()=>B(()=>import("./single-select-D1zj5y5L.js"),__vite__mapDeps([16,7])).then(t=>t.default)},{pattern:"/examples/multi-select",load:()=>B(()=>import("./multi-select-KauqA_5B.js"),__vite__mapDeps([17,7])).then(t=>t.default)},{pattern:"/examples/disabled-assets",load:()=>B(()=>import("./disabled-assets-DWyMBTcS.js"),__vite__mapDeps([18,7])).then(t=>t.default)},{pattern:"/examples/theming",load:()=>B(()=>import("./theming-BDcagV8P.js"),__vite__mapDeps([19,7])).then(t=>t.default)},{pattern:"/examples/custom-theming",load:()=>B(()=>import("./custom-theming-WGDAB7l9.js"),__vite__mapDeps([20,7])).then(t=>t.default)},{pattern:"/examples/default-filters",load:()=>B(()=>import("./default-filters-BsVG0nYE.js"),__vite__mapDeps([21,7])).then(t=>t.default)},{pattern:"/examples/forced-filters",load:()=>B(()=>import("./forced-filters-BDrQphVv.js"),__vite__mapDeps([22,7])).then(t=>t.default)},{pattern:"/examples/enabled-filters",load:()=>B(()=>import("./enabled-filters-DD7XaFyV.js"),__vite__mapDeps([23,7])).then(t=>t.default)},{pattern:"/examples/enabled-metadata-fields",load:()=>B(()=>import("./enabled-metadata-fields-BNbVoe6y.js"),__vite__mapDeps([24,7])).then(t=>t.default)},{pattern:"/examples/thumbnail-metadata",load:()=>B(()=>import("./thumbnail-metadata-B1FvdDd4.js"),__vite__mapDeps([25,7])).then(t=>t.default)},{pattern:"/examples/approval-users",load:()=>B(()=>import("./approval-users-C2lUoqfm.js"),__vite__mapDeps([26,7])).then(t=>t.default)},{pattern:"/examples/human-readable-metadata",load:()=>B(()=>import("./human-readable-metadata-MgkM0OsW.js"),__vite__mapDeps([27,7])).then(t=>t.default)},{pattern:"/examples/hidden-tabs",load:()=>B(()=>import("./hidden-tabs-DouVkxOy.js"),__vite__mapDeps([28,7])).then(t=>t.default)},{pattern:"/examples/root-folder",load:()=>B(()=>import("./root-folder-CuSozvrW.js"),__vite__mapDeps([29,7])).then(t=>t.default)},{pattern:"/examples/folder-filter-options",load:()=>B(()=>import("./folder-filter-options-BrFSZY_e.js"),__vite__mapDeps([30,3,7])).then(t=>t.default)},{pattern:"/examples/events",load:()=>B(()=>import("./events-DwygJiAV.js"),__vite__mapDeps([31,7])).then(t=>t.default)},{pattern:"/examples/react-wrapper",load:()=>B(()=>import("./react-wrapper-BXYjOtmk.js"),__vite__mapDeps([32,7])).then(t=>t.default)},{pattern:"/examples/inline",load:()=>B(()=>import("./inline-ggn8OEfn.js"),__vite__mapDeps([33,7])).then(t=>t.default)},{pattern:"/examples/sticky-filters",load:()=>B(()=>import("./sticky-filters-CtFnvBHq.js"),__vite__mapDeps([34,7])).then(t=>t.default)},{pattern:"/examples/grid-size",load:()=>B(()=>import("./grid-size-0tLZr5qE.js"),__vite__mapDeps([35,7])).then(t=>t.default)},{pattern:"/examples/preferences",load:()=>B(()=>import("./preferences-Cosrs106.js"),__vite__mapDeps([36,7])).then(t=>t.default)},{pattern:"/examples/uploader",load:()=>B(()=>import("./uploader-C6cpSOzR.js"),__vite__mapDeps([37,7])).then(t=>t.default)},{pattern:"/examples/folder-selection",load:()=>B(()=>import("./folder-selection-jdhFPjvH.js"),__vite__mapDeps([38,7])).then(t=>t.default)},{pattern:"/examples/ai-search",load:()=>B(()=>import("./ai-search-7HKa_O8b.js"),__vite__mapDeps([39,7])).then(t=>t.default)},{pattern:"/examples/transformations",load:()=>B(()=>import("./transformations-CBEyk6Te.js"),__vite__mapDeps([40,7])).then(t=>t.default)},{pattern:"/examples/variants",load:()=>B(()=>import("./variants-CFlKGiKr.js"),__vite__mapDeps([41,7])).then(t=>t.default)},{pattern:"/examples/language-switcher",load:()=>B(()=>import("./language-switcher-C80hhn52.js"),__vite__mapDeps([42,7])).then(t=>t.default)}];let Ls=null,Na=0;function jg(t){const e=document.getElementById("content"),s=document.getElementById("sidebar"),i=document.getElementById("sidebar-docs"),r=document.getElementById("sidebar-examples"),o=document.querySelectorAll(".topbar-nav-link");async function a(){const n=location.hash.slice(1)||"/",l=++Na;Ls!=null&&Ls.destroy&&Ls.destroy(),t.close();const c=Ug.find(x=>x.pattern===n);if(!c){location.hash="#/";return}const h=n.startsWith("/docs/"),u=n.startsWith("/examples/"),p=h||u,g=n==="/";s.classList.toggle("hidden",!p),document.body.classList.toggle("has-sidebar",p),document.body.classList.toggle("is-home",g),i.classList.toggle("hidden",!h),r.classList.toggle("hidden",!u),s.querySelectorAll(".sidebar-link").forEach(x=>{x.classList.toggle("active",x.getAttribute("data-route")===n)});const v=h?"docs":u?"examples":"home";o.forEach(x=>{x.classList.toggle("active",x.getAttribute("data-section")===v)}),s.classList.remove("mobile-open"),window.scrollTo(0,0);const b=await c.load();l===Na&&(Ls=b,e.innerHTML=b.render(),b.init&&b.init(t))}window.addEventListener("hashchange",a),a()}const mo="ap-demo-auth",Vi={projectToken:"fbmjmuoeb",securityTemplateKey:"SECU_47D57B3106A841F7A1FEA951846CC5F3"};function Bg(){try{const t=localStorage.getItem(mo);if(t)return{...Vi,...JSON.parse(t)}}catch{}return{...Vi}}function Vg(t){localStorage.setItem(mo,JSON.stringify(t))}function Kg(){const t=window.__apDemoFlags;return t&&typeof t=="object"?t:{}}function em(t={}){const{projectToken:e,securityTemplateKey:s}=Bg();return{auth:{mode:"securityTemplate",securityTemplateKey:s,projectToken:e},...t,...Kg()}}function qg(){const t=document.getElementById("auth-btn"),e=document.getElementById("auth-popover"),s=document.getElementById("auth-project-token"),i=document.getElementById("auth-sec-key"),r=document.getElementById("auth-save");try{const o=localStorage.getItem(mo);if(o){const a=JSON.parse(o);s.value=a.projectToken??"",i.value=a.securityTemplateKey??""}}catch{}t.addEventListener("click",o=>{o.stopPropagation(),e.classList.toggle("hidden")}),r.addEventListener("click",()=>{Vg({projectToken:s.value.trim()||Vi.projectToken,securityTemplateKey:i.value.trim()||Vi.securityTemplateKey}),window.location.reload()}),document.addEventListener("click",o=>{!e.contains(o.target)&&!t.contains(o.target)&&e.classList.add("hidden")})}qg();console.info(`%c[asset-picker demo]%c Override picker config from the console:
  window.__apDemoFlags = { folderCreation: true }
Then re-open the picker. Flags merge over the example's own overrides.`,"color: #5b6cff; font-weight: 600;","color: inherit;");const Hg=document.getElementById("sidebar-toggle"),gl=document.getElementById("sidebar");Hg.addEventListener("click",()=>{gl.classList.toggle("mobile-open")});document.getElementById("content").addEventListener("click",()=>{gl.classList.remove("mobile-open")});const Gg=document.getElementById("picker");jg(Gg);export{m as A,$c as B,Et as C,Ur as D,gt as E,w as F,nl as G,Il as H,jn as M,Mt as S,B as _,Or as a,em as b,Zg as c,ru as d,gh as e,E as f,Bg as g,et as h,ou as i,d as j,T as k,$i as l,al as m,f as n,N as o,Wg as p,Jg as q,y as r,Ge as s,iu as t,wc as u,bl as v,Fu as w,ku as x,jc as y,ie as z};
