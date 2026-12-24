(()=>{var K1=Object.create;var Cg=Object.defineProperty;var j1=Object.getOwnPropertyDescriptor;var Q1=Object.getOwnPropertyNames;var eM=Object.getPrototypeOf,tM=Object.prototype.hasOwnProperty;var es=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var nM=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Q1(e))!tM.call(t,r)&&r!==n&&Cg(t,r,{get:()=>e[r],enumerable:!(i=j1(e,r))||i.enumerable});return t};var qs=(t,e,n)=>(n=t!=null?K1(eM(t)):{},nM(e||!t||!t.__esModule?Cg(n,"default",{value:t,enumerable:!0}):n,t));var zg=es(tt=>{"use strict";/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aa=Symbol.for("react.element"),iM=Symbol.for("react.portal"),rM=Symbol.for("react.fragment"),sM=Symbol.for("react.strict_mode"),oM=Symbol.for("react.profiler"),aM=Symbol.for("react.provider"),lM=Symbol.for("react.context"),cM=Symbol.for("react.forward_ref"),uM=Symbol.for("react.suspense"),hM=Symbol.for("react.memo"),fM=Symbol.for("react.lazy"),Rg=Symbol.iterator;function dM(t){return t===null||typeof t!="object"?null:(t=Rg&&t[Rg]||t["@@iterator"],typeof t=="function"?t:null)}var Lg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Dg=Object.assign,Ng={};function Ys(t,e,n){this.props=t,this.context=e,this.refs=Ng,this.updater=n||Lg}Ys.prototype.isReactComponent={};Ys.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ys.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Ug(){}Ug.prototype=Ys.prototype;function Lf(t,e,n){this.props=t,this.context=e,this.refs=Ng,this.updater=n||Lg}var Df=Lf.prototype=new Ug;Df.constructor=Lf;Dg(Df,Ys.prototype);Df.isPureReactComponent=!0;var Pg=Array.isArray,Fg=Object.prototype.hasOwnProperty,Nf={current:null},Og={key:!0,ref:!0,__self:!0,__source:!0};function kg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Fg.call(e,i)&&!Og.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:aa,type:t,key:s,ref:o,props:r,_owner:Nf.current}}function pM(t,e){return{$$typeof:aa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Uf(t){return typeof t=="object"&&t!==null&&t.$$typeof===aa}function mM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Ig=/\/+/g;function If(t,e){return typeof t=="object"&&t!==null&&t.key!=null?mM(""+t.key):e.toString(36)}function ec(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case aa:case iM:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+If(o,0):i,Pg(r)?(n="",t!=null&&(n=t.replace(Ig,"$&/")+"/"),ec(r,e,n,"",function(c){return c})):r!=null&&(Uf(r)&&(r=pM(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Ig,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Pg(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+If(s,a);o+=ec(s,e,n,l,r)}else if(l=dM(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+If(s,a++),o+=ec(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ql(t,e,n){if(t==null)return t;var i=[],r=0;return ec(t,i,"","",function(s){return e.call(n,s,r++)}),i}function gM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var mn={current:null},tc={transition:null},yM={ReactCurrentDispatcher:mn,ReactCurrentBatchConfig:tc,ReactCurrentOwner:Nf};function Bg(){throw Error("act(...) is not supported in production builds of React.")}tt.Children={map:Ql,forEach:function(t,e,n){Ql(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ql(t,function(){e++}),e},toArray:function(t){return Ql(t,function(e){return e})||[]},only:function(t){if(!Uf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};tt.Component=Ys;tt.Fragment=rM;tt.Profiler=oM;tt.PureComponent=Lf;tt.StrictMode=sM;tt.Suspense=uM;tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yM;tt.act=Bg;tt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Dg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Nf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Fg.call(e,l)&&!Og.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:aa,type:t.type,key:r,ref:s,props:i,_owner:o}};tt.createContext=function(t){return t={$$typeof:lM,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:aM,_context:t},t.Consumer=t};tt.createElement=kg;tt.createFactory=function(t){var e=kg.bind(null,t);return e.type=t,e};tt.createRef=function(){return{current:null}};tt.forwardRef=function(t){return{$$typeof:cM,render:t}};tt.isValidElement=Uf;tt.lazy=function(t){return{$$typeof:fM,_payload:{_status:-1,_result:t},_init:gM}};tt.memo=function(t,e){return{$$typeof:hM,type:t,compare:e===void 0?null:e}};tt.startTransition=function(t){var e=tc.transition;tc.transition={};try{t()}finally{tc.transition=e}};tt.unstable_act=Bg;tt.useCallback=function(t,e){return mn.current.useCallback(t,e)};tt.useContext=function(t){return mn.current.useContext(t)};tt.useDebugValue=function(){};tt.useDeferredValue=function(t){return mn.current.useDeferredValue(t)};tt.useEffect=function(t,e){return mn.current.useEffect(t,e)};tt.useId=function(){return mn.current.useId()};tt.useImperativeHandle=function(t,e,n){return mn.current.useImperativeHandle(t,e,n)};tt.useInsertionEffect=function(t,e){return mn.current.useInsertionEffect(t,e)};tt.useLayoutEffect=function(t,e){return mn.current.useLayoutEffect(t,e)};tt.useMemo=function(t,e){return mn.current.useMemo(t,e)};tt.useReducer=function(t,e,n){return mn.current.useReducer(t,e,n)};tt.useRef=function(t){return mn.current.useRef(t)};tt.useState=function(t){return mn.current.useState(t)};tt.useSyncExternalStore=function(t,e,n){return mn.current.useSyncExternalStore(t,e,n)};tt.useTransition=function(){return mn.current.useTransition()};tt.version="18.3.1"});var $s=es((E2,Vg)=>{"use strict";Vg.exports=zg()});var Kg=es(gt=>{"use strict";/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Bf(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<nc(r,e))t[i]=e,t[n]=r,n=i;else break e}}function hi(t){return t.length===0?null:t[0]}function rc(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var o=2*(i+1)-1,a=t[o],l=o+1,c=t[l];if(0>nc(a,n))l<r&&0>nc(c,a)?(t[i]=c,t[l]=n,i=l):(t[i]=a,t[o]=n,i=o);else if(l<r&&0>nc(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function nc(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(Hg=performance,gt.unstable_now=function(){return Hg.now()}):(Ff=Date,Gg=Ff.now(),gt.unstable_now=function(){return Ff.now()-Gg});var Hg,Ff,Gg,Ci=[],pr=[],vM=1,$n=null,nn=3,sc=!1,ts=!1,ca=!1,qg=typeof setTimeout=="function"?setTimeout:null,Yg=typeof clearTimeout=="function"?clearTimeout:null,Wg=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function zf(t){for(var e=hi(pr);e!==null;){if(e.callback===null)rc(pr);else if(e.startTime<=t)rc(pr),e.sortIndex=e.expirationTime,Bf(Ci,e);else break;e=hi(pr)}}function Vf(t){if(ca=!1,zf(t),!ts)if(hi(Ci)!==null)ts=!0,Gf(Hf);else{var e=hi(pr);e!==null&&Wf(Vf,e.startTime-t)}}function Hf(t,e){ts=!1,ca&&(ca=!1,Yg(ua),ua=-1),sc=!0;var n=nn;try{for(zf(e),$n=hi(Ci);$n!==null&&(!($n.expirationTime>e)||t&&!Jg());){var i=$n.callback;if(typeof i=="function"){$n.callback=null,nn=$n.priorityLevel;var r=i($n.expirationTime<=e);e=gt.unstable_now(),typeof r=="function"?$n.callback=r:$n===hi(Ci)&&rc(Ci),zf(e)}else rc(Ci);$n=hi(Ci)}if($n!==null)var s=!0;else{var o=hi(pr);o!==null&&Wf(Vf,o.startTime-e),s=!1}return s}finally{$n=null,nn=n,sc=!1}}var oc=!1,ic=null,ua=-1,$g=5,Zg=-1;function Jg(){return!(gt.unstable_now()-Zg<$g)}function Of(){if(ic!==null){var t=gt.unstable_now();Zg=t;var e=!0;try{e=ic(!0,t)}finally{e?la():(oc=!1,ic=null)}}else oc=!1}var la;typeof Wg=="function"?la=function(){Wg(Of)}:typeof MessageChannel<"u"?(kf=new MessageChannel,Xg=kf.port2,kf.port1.onmessage=Of,la=function(){Xg.postMessage(null)}):la=function(){qg(Of,0)};var kf,Xg;function Gf(t){ic=t,oc||(oc=!0,la())}function Wf(t,e){ua=qg(function(){t(gt.unstable_now())},e)}gt.unstable_IdlePriority=5;gt.unstable_ImmediatePriority=1;gt.unstable_LowPriority=4;gt.unstable_NormalPriority=3;gt.unstable_Profiling=null;gt.unstable_UserBlockingPriority=2;gt.unstable_cancelCallback=function(t){t.callback=null};gt.unstable_continueExecution=function(){ts||sc||(ts=!0,Gf(Hf))};gt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$g=0<t?Math.floor(1e3/t):5};gt.unstable_getCurrentPriorityLevel=function(){return nn};gt.unstable_getFirstCallbackNode=function(){return hi(Ci)};gt.unstable_next=function(t){switch(nn){case 1:case 2:case 3:var e=3;break;default:e=nn}var n=nn;nn=e;try{return t()}finally{nn=n}};gt.unstable_pauseExecution=function(){};gt.unstable_requestPaint=function(){};gt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=nn;nn=t;try{return e()}finally{nn=n}};gt.unstable_scheduleCallback=function(t,e,n){var i=gt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:vM++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,Bf(pr,t),hi(Ci)===null&&t===hi(pr)&&(ca?(Yg(ua),ua=-1):ca=!0,Wf(Vf,n-i))):(t.sortIndex=r,Bf(Ci,t),ts||sc||(ts=!0,Gf(Hf))),t};gt.unstable_shouldYield=Jg;gt.unstable_wrapCallback=function(t){var e=nn;return function(){var n=nn;nn=e;try{return t.apply(this,arguments)}finally{nn=n}}}});var Qg=es((b2,jg)=>{"use strict";jg.exports=Kg()});var ix=es(zn=>{"use strict";/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xM=$s(),kn=Qg();function ae(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var oy=new Set,La={};function ps(t,e){go(t,e),go(t+"Capture",e)}function go(t,e){for(La[t]=e,t=0;t<e.length;t++)oy.add(e[t])}var Yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),dd=Object.prototype.hasOwnProperty,_M=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,e0={},t0={};function MM(t){return dd.call(t0,t)?!0:dd.call(e0,t)?!1:_M.test(t)?t0[t]=!0:(e0[t]=!0,!1)}function SM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function wM(t,e,n,i){if(e===null||typeof e>"u"||SM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function vn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Jt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Jt[t]=new vn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Jt[e]=new vn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Jt[t]=new vn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Jt[t]=new vn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Jt[t]=new vn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Jt[t]=new vn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Jt[t]=new vn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Jt[t]=new vn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Jt[t]=new vn(t,5,!1,t.toLowerCase(),null,!1,!1)});var sp=/[\-:]([a-z])/g;function op(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(sp,op);Jt[e]=new vn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(sp,op);Jt[e]=new vn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(sp,op);Jt[e]=new vn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Jt[t]=new vn(t,1,!1,t.toLowerCase(),null,!1,!1)});Jt.xlinkHref=new vn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Jt[t]=new vn(t,1,!1,t.toLowerCase(),null,!0,!0)});function ap(t,e,n,i){var r=Jt.hasOwnProperty(e)?Jt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(wM(e,n,r,i)&&(n=null),i||r===null?MM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Ki=xM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ac=Symbol.for("react.element"),Ks=Symbol.for("react.portal"),js=Symbol.for("react.fragment"),lp=Symbol.for("react.strict_mode"),pd=Symbol.for("react.profiler"),ay=Symbol.for("react.provider"),ly=Symbol.for("react.context"),cp=Symbol.for("react.forward_ref"),md=Symbol.for("react.suspense"),gd=Symbol.for("react.suspense_list"),up=Symbol.for("react.memo"),gr=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var cy=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var n0=Symbol.iterator;function ha(t){return t===null||typeof t!="object"?null:(t=n0&&t[n0]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Object.assign,Xf;function xa(t){if(Xf===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Xf=e&&e[1]||""}return`
`+Xf+t}var qf=!1;function Yf(t,e){if(!t||qf)return"";qf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{qf=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?xa(t):""}function EM(t){switch(t.tag){case 5:return xa(t.type);case 16:return xa("Lazy");case 13:return xa("Suspense");case 19:return xa("SuspenseList");case 0:case 2:case 15:return t=Yf(t.type,!1),t;case 11:return t=Yf(t.type.render,!1),t;case 1:return t=Yf(t.type,!0),t;default:return""}}function yd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case js:return"Fragment";case Ks:return"Portal";case pd:return"Profiler";case lp:return"StrictMode";case md:return"Suspense";case gd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ly:return(t.displayName||"Context")+".Consumer";case ay:return(t._context.displayName||"Context")+".Provider";case cp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case up:return e=t.displayName||null,e!==null?e:yd(t.type)||"Memo";case gr:e=t._payload,t=t._init;try{return yd(t(e))}catch{}}return null}function TM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return yd(e);case 8:return e===lp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Pr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function uy(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function bM(t){var e=uy(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function lc(t){t._valueTracker||(t._valueTracker=bM(t))}function hy(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=uy(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Fc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vd(t,e){var n=e.checked;return Rt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function i0(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Pr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function fy(t,e){e=e.checked,e!=null&&ap(t,"checked",e,!1)}function xd(t,e){fy(t,e);var n=Pr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?_d(t,e.type,n):e.hasOwnProperty("defaultValue")&&_d(t,e.type,Pr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function r0(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function _d(t,e,n){(e!=="number"||Fc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var _a=Array.isArray;function co(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Pr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Md(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ae(91));return Rt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function s0(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ae(92));if(_a(n)){if(1<n.length)throw Error(ae(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Pr(n)}}function dy(t,e){var n=Pr(e.value),i=Pr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function o0(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function py(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Sd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?py(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var cc,my=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(cc=cc||document.createElement("div"),cc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=cc.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Da(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var wa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},AM=["Webkit","ms","Moz","O"];Object.keys(wa).forEach(function(t){AM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),wa[e]=wa[t]})});function gy(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||wa.hasOwnProperty(t)&&wa[t]?(""+e).trim():e+"px"}function yy(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=gy(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var CM=Rt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wd(t,e){if(e){if(CM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ae(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ae(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ae(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ae(62))}}function Ed(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Td=null;function hp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var bd=null,uo=null,ho=null;function a0(t){if(t=Ka(t)){if(typeof bd!="function")throw Error(ae(280));var e=t.stateNode;e&&(e=uu(e),bd(t.stateNode,t.type,e))}}function vy(t){uo?ho?ho.push(t):ho=[t]:uo=t}function xy(){if(uo){var t=uo,e=ho;if(ho=uo=null,a0(t),e)for(t=0;t<e.length;t++)a0(e[t])}}function _y(t,e){return t(e)}function My(){}var $f=!1;function Sy(t,e,n){if($f)return t(e,n);$f=!0;try{return _y(t,e,n)}finally{$f=!1,(uo!==null||ho!==null)&&(My(),xy())}}function Na(t,e){var n=t.stateNode;if(n===null)return null;var i=uu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ae(231,e,typeof n));return n}var Ad=!1;if(Yi)try{Zs={},Object.defineProperty(Zs,"passive",{get:function(){Ad=!0}}),window.addEventListener("test",Zs,Zs),window.removeEventListener("test",Zs,Zs)}catch{Ad=!1}var Zs;function RM(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var Ea=!1,Oc=null,kc=!1,Cd=null,PM={onError:function(t){Ea=!0,Oc=t}};function IM(t,e,n,i,r,s,o,a,l){Ea=!1,Oc=null,RM.apply(PM,arguments)}function LM(t,e,n,i,r,s,o,a,l){if(IM.apply(this,arguments),Ea){if(Ea){var c=Oc;Ea=!1,Oc=null}else throw Error(ae(198));kc||(kc=!0,Cd=c)}}function ms(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function wy(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function l0(t){if(ms(t)!==t)throw Error(ae(188))}function DM(t){var e=t.alternate;if(!e){if(e=ms(t),e===null)throw Error(ae(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return l0(r),t;if(s===i)return l0(r),e;s=s.sibling}throw Error(ae(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ae(189))}}if(n.alternate!==i)throw Error(ae(190))}if(n.tag!==3)throw Error(ae(188));return n.stateNode.current===n?t:e}function Ey(t){return t=DM(t),t!==null?Ty(t):null}function Ty(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Ty(t);if(e!==null)return e;t=t.sibling}return null}var by=kn.unstable_scheduleCallback,c0=kn.unstable_cancelCallback,NM=kn.unstable_shouldYield,UM=kn.unstable_requestPaint,Dt=kn.unstable_now,FM=kn.unstable_getCurrentPriorityLevel,fp=kn.unstable_ImmediatePriority,Ay=kn.unstable_UserBlockingPriority,Bc=kn.unstable_NormalPriority,OM=kn.unstable_LowPriority,Cy=kn.unstable_IdlePriority,ou=null,Li=null;function kM(t){if(Li&&typeof Li.onCommitFiberRoot=="function")try{Li.onCommitFiberRoot(ou,t,void 0,(t.current.flags&128)===128)}catch{}}var gi=Math.clz32?Math.clz32:VM,BM=Math.log,zM=Math.LN2;function VM(t){return t>>>=0,t===0?32:31-(BM(t)/zM|0)|0}var uc=64,hc=4194304;function Ma(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function zc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Ma(a):(s&=o,s!==0&&(i=Ma(s)))}else o=n&~r,o!==0?i=Ma(o):s!==0&&(i=Ma(s));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-gi(e),r=1<<n,i|=t[n],e&=~r;return i}function HM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function GM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-gi(s),a=1<<o,l=r[o];l===-1?((a&n)===0||(a&i)!==0)&&(r[o]=HM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Rd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ry(){var t=uc;return uc<<=1,(uc&4194240)===0&&(uc=64),t}function Zf(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Za(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-gi(e),t[e]=n}function WM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-gi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function dp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-gi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ft=0;function Py(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Iy,pp,Ly,Dy,Ny,Pd=!1,fc=[],Sr=null,wr=null,Er=null,Ua=new Map,Fa=new Map,vr=[],XM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function u0(t,e){switch(t){case"focusin":case"focusout":Sr=null;break;case"dragenter":case"dragleave":wr=null;break;case"mouseover":case"mouseout":Er=null;break;case"pointerover":case"pointerout":Ua.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fa.delete(e.pointerId)}}function fa(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ka(e),e!==null&&pp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function qM(t,e,n,i,r){switch(e){case"focusin":return Sr=fa(Sr,t,e,n,i,r),!0;case"dragenter":return wr=fa(wr,t,e,n,i,r),!0;case"mouseover":return Er=fa(Er,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ua.set(s,fa(Ua.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Fa.set(s,fa(Fa.get(s)||null,t,e,n,i,r)),!0}return!1}function Uy(t){var e=rs(t.target);if(e!==null){var n=ms(e);if(n!==null){if(e=n.tag,e===13){if(e=wy(n),e!==null){t.blockedOn=e,Ny(t.priority,function(){Ly(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function bc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Id(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Td=i,n.target.dispatchEvent(i),Td=null}else return e=Ka(n),e!==null&&pp(e),t.blockedOn=n,!1;e.shift()}return!0}function h0(t,e,n){bc(t)&&n.delete(e)}function YM(){Pd=!1,Sr!==null&&bc(Sr)&&(Sr=null),wr!==null&&bc(wr)&&(wr=null),Er!==null&&bc(Er)&&(Er=null),Ua.forEach(h0),Fa.forEach(h0)}function da(t,e){t.blockedOn===e&&(t.blockedOn=null,Pd||(Pd=!0,kn.unstable_scheduleCallback(kn.unstable_NormalPriority,YM)))}function Oa(t){function e(r){return da(r,t)}if(0<fc.length){da(fc[0],t);for(var n=1;n<fc.length;n++){var i=fc[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Sr!==null&&da(Sr,t),wr!==null&&da(wr,t),Er!==null&&da(Er,t),Ua.forEach(e),Fa.forEach(e),n=0;n<vr.length;n++)i=vr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<vr.length&&(n=vr[0],n.blockedOn===null);)Uy(n),n.blockedOn===null&&vr.shift()}var fo=Ki.ReactCurrentBatchConfig,Vc=!0;function $M(t,e,n,i){var r=ft,s=fo.transition;fo.transition=null;try{ft=1,mp(t,e,n,i)}finally{ft=r,fo.transition=s}}function ZM(t,e,n,i){var r=ft,s=fo.transition;fo.transition=null;try{ft=4,mp(t,e,n,i)}finally{ft=r,fo.transition=s}}function mp(t,e,n,i){if(Vc){var r=Id(t,e,n,i);if(r===null)nd(t,e,i,Hc,n),u0(t,i);else if(qM(r,t,e,n,i))i.stopPropagation();else if(u0(t,i),e&4&&-1<XM.indexOf(t)){for(;r!==null;){var s=Ka(r);if(s!==null&&Iy(s),s=Id(t,e,n,i),s===null&&nd(t,e,i,Hc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else nd(t,e,i,null,n)}}var Hc=null;function Id(t,e,n,i){if(Hc=null,t=hp(i),t=rs(t),t!==null)if(e=ms(t),e===null)t=null;else if(n=e.tag,n===13){if(t=wy(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Hc=t,null}function Fy(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(FM()){case fp:return 1;case Ay:return 4;case Bc:case OM:return 16;case Cy:return 536870912;default:return 16}default:return 16}}var _r=null,gp=null,Ac=null;function Oy(){if(Ac)return Ac;var t,e=gp,n=e.length,i,r="value"in _r?_r.value:_r.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Ac=r.slice(t,1<i?1-i:void 0)}function Cc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function dc(){return!0}function f0(){return!1}function Bn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?dc:f0,this.isPropagationStopped=f0,this}return Rt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=dc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=dc)},persist:function(){},isPersistent:dc}),e}var wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yp=Bn(wo),Ja=Rt({},wo,{view:0,detail:0}),JM=Bn(Ja),Jf,Kf,pa,au=Rt({},Ja,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==pa&&(pa&&t.type==="mousemove"?(Jf=t.screenX-pa.screenX,Kf=t.screenY-pa.screenY):Kf=Jf=0,pa=t),Jf)},movementY:function(t){return"movementY"in t?t.movementY:Kf}}),d0=Bn(au),KM=Rt({},au,{dataTransfer:0}),jM=Bn(KM),QM=Rt({},Ja,{relatedTarget:0}),jf=Bn(QM),eS=Rt({},wo,{animationName:0,elapsedTime:0,pseudoElement:0}),tS=Bn(eS),nS=Rt({},wo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),iS=Bn(nS),rS=Rt({},wo,{data:0}),p0=Bn(rS),sS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},aS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=aS[t])?!!e[t]:!1}function vp(){return lS}var cS=Rt({},Ja,{key:function(t){if(t.key){var e=sS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Cc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?oS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vp,charCode:function(t){return t.type==="keypress"?Cc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Cc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),uS=Bn(cS),hS=Rt({},au,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),m0=Bn(hS),fS=Rt({},Ja,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vp}),dS=Bn(fS),pS=Rt({},wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),mS=Bn(pS),gS=Rt({},au,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),yS=Bn(gS),vS=[9,13,27,32],xp=Yi&&"CompositionEvent"in window,Ta=null;Yi&&"documentMode"in document&&(Ta=document.documentMode);var xS=Yi&&"TextEvent"in window&&!Ta,ky=Yi&&(!xp||Ta&&8<Ta&&11>=Ta),g0=" ",y0=!1;function By(t,e){switch(t){case"keyup":return vS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zy(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Qs=!1;function _S(t,e){switch(t){case"compositionend":return zy(e);case"keypress":return e.which!==32?null:(y0=!0,g0);case"textInput":return t=e.data,t===g0&&y0?null:t;default:return null}}function MS(t,e){if(Qs)return t==="compositionend"||!xp&&By(t,e)?(t=Oy(),Ac=gp=_r=null,Qs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ky&&e.locale!=="ko"?null:e.data;default:return null}}var SS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function v0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!SS[t.type]:e==="textarea"}function Vy(t,e,n,i){vy(i),e=Gc(e,"onChange"),0<e.length&&(n=new yp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ba=null,ka=null;function wS(t){jy(t,0)}function lu(t){var e=no(t);if(hy(e))return t}function ES(t,e){if(t==="change")return e}var Hy=!1;Yi&&(Yi?(mc="oninput"in document,mc||(Qf=document.createElement("div"),Qf.setAttribute("oninput","return;"),mc=typeof Qf.oninput=="function"),pc=mc):pc=!1,Hy=pc&&(!document.documentMode||9<document.documentMode));var pc,mc,Qf;function x0(){ba&&(ba.detachEvent("onpropertychange",Gy),ka=ba=null)}function Gy(t){if(t.propertyName==="value"&&lu(ka)){var e=[];Vy(e,ka,t,hp(t)),Sy(wS,e)}}function TS(t,e,n){t==="focusin"?(x0(),ba=e,ka=n,ba.attachEvent("onpropertychange",Gy)):t==="focusout"&&x0()}function bS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return lu(ka)}function AS(t,e){if(t==="click")return lu(e)}function CS(t,e){if(t==="input"||t==="change")return lu(e)}function RS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var vi=typeof Object.is=="function"?Object.is:RS;function Ba(t,e){if(vi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!dd.call(e,r)||!vi(t[r],e[r]))return!1}return!0}function _0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function M0(t,e){var n=_0(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=_0(n)}}function Wy(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Wy(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Xy(){for(var t=window,e=Fc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Fc(t.document)}return e}function _p(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function PS(t){var e=Xy(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Wy(n.ownerDocument.documentElement,n)){if(i!==null&&_p(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=M0(n,s);var o=M0(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var IS=Yi&&"documentMode"in document&&11>=document.documentMode,eo=null,Ld=null,Aa=null,Dd=!1;function S0(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Dd||eo==null||eo!==Fc(i)||(i=eo,"selectionStart"in i&&_p(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Aa&&Ba(Aa,i)||(Aa=i,i=Gc(Ld,"onSelect"),0<i.length&&(e=new yp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=eo)))}function gc(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var to={animationend:gc("Animation","AnimationEnd"),animationiteration:gc("Animation","AnimationIteration"),animationstart:gc("Animation","AnimationStart"),transitionend:gc("Transition","TransitionEnd")},ed={},qy={};Yi&&(qy=document.createElement("div").style,"AnimationEvent"in window||(delete to.animationend.animation,delete to.animationiteration.animation,delete to.animationstart.animation),"TransitionEvent"in window||delete to.transitionend.transition);function cu(t){if(ed[t])return ed[t];if(!to[t])return t;var e=to[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in qy)return ed[t]=e[n];return t}var Yy=cu("animationend"),$y=cu("animationiteration"),Zy=cu("animationstart"),Jy=cu("transitionend"),Ky=new Map,w0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Lr(t,e){Ky.set(t,e),ps(e,[t])}for(yc=0;yc<w0.length;yc++)vc=w0[yc],E0=vc.toLowerCase(),T0=vc[0].toUpperCase()+vc.slice(1),Lr(E0,"on"+T0);var vc,E0,T0,yc;Lr(Yy,"onAnimationEnd");Lr($y,"onAnimationIteration");Lr(Zy,"onAnimationStart");Lr("dblclick","onDoubleClick");Lr("focusin","onFocus");Lr("focusout","onBlur");Lr(Jy,"onTransitionEnd");go("onMouseEnter",["mouseout","mouseover"]);go("onMouseLeave",["mouseout","mouseover"]);go("onPointerEnter",["pointerout","pointerover"]);go("onPointerLeave",["pointerout","pointerover"]);ps("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ps("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ps("onBeforeInput",["compositionend","keypress","textInput","paste"]);ps("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ps("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ps("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),LS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sa));function b0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,LM(i,e,void 0,t),t.currentTarget=null}function jy(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;b0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;b0(r,a,c),s=l}}}if(kc)throw t=Cd,kc=!1,Cd=null,t}function vt(t,e){var n=e[kd];n===void 0&&(n=e[kd]=new Set);var i=t+"__bubble";n.has(i)||(Qy(e,t,2,!1),n.add(i))}function td(t,e,n){var i=0;e&&(i|=4),Qy(n,t,i,e)}var xc="_reactListening"+Math.random().toString(36).slice(2);function za(t){if(!t[xc]){t[xc]=!0,oy.forEach(function(n){n!=="selectionchange"&&(LS.has(n)||td(n,!1,t),td(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[xc]||(e[xc]=!0,td("selectionchange",!1,e))}}function Qy(t,e,n,i){switch(Fy(e)){case 1:var r=$M;break;case 4:r=ZM;break;default:r=mp}n=r.bind(null,e,n,t),r=void 0,!Ad||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function nd(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=rs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Sy(function(){var c=s,u=hp(n),d=[];e:{var f=Ky.get(t);if(f!==void 0){var m=yp,g=t;switch(t){case"keypress":if(Cc(n)===0)break e;case"keydown":case"keyup":m=uS;break;case"focusin":g="focus",m=jf;break;case"focusout":g="blur",m=jf;break;case"beforeblur":case"afterblur":m=jf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=d0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=jM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=dS;break;case Yy:case $y:case Zy:m=tS;break;case Jy:m=mS;break;case"scroll":m=JM;break;case"wheel":m=yS;break;case"copy":case"cut":case"paste":m=iS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=m0}var x=(e&4)!==0,p=!x&&t==="scroll",h=x?f!==null?f+"Capture":null:f;x=[];for(var y=c,v;y!==null;){v=y;var _=v.stateNode;if(v.tag===5&&_!==null&&(v=_,h!==null&&(_=Na(y,h),_!=null&&x.push(Va(y,_,v)))),p)break;y=y.return}0<x.length&&(f=new m(f,g,null,n,u),d.push({event:f,listeners:x}))}}if((e&7)===0){e:{if(f=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",f&&n!==Td&&(g=n.relatedTarget||n.fromElement)&&(rs(g)||g[$i]))break e;if((m||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,m?(g=n.relatedTarget||n.toElement,m=c,g=g?rs(g):null,g!==null&&(p=ms(g),g!==p||g.tag!==5&&g.tag!==6)&&(g=null)):(m=null,g=c),m!==g)){if(x=d0,_="onMouseLeave",h="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(x=m0,_="onPointerLeave",h="onPointerEnter",y="pointer"),p=m==null?f:no(m),v=g==null?f:no(g),f=new x(_,y+"leave",m,n,u),f.target=p,f.relatedTarget=v,_=null,rs(u)===c&&(x=new x(h,y+"enter",g,n,u),x.target=v,x.relatedTarget=p,_=x),p=_,m&&g)t:{for(x=m,h=g,y=0,v=x;v;v=Js(v))y++;for(v=0,_=h;_;_=Js(_))v++;for(;0<y-v;)x=Js(x),y--;for(;0<v-y;)h=Js(h),v--;for(;y--;){if(x===h||h!==null&&x===h.alternate)break t;x=Js(x),h=Js(h)}x=null}else x=null;m!==null&&A0(d,f,m,x,!1),g!==null&&p!==null&&A0(d,p,g,x,!0)}}e:{if(f=c?no(c):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var T=ES;else if(v0(f))if(Hy)T=CS;else{T=bS;var b=TS}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(T=AS);if(T&&(T=T(t,c))){Vy(d,T,n,u);break e}b&&b(t,f,c),t==="focusout"&&(b=f._wrapperState)&&b.controlled&&f.type==="number"&&_d(f,"number",f.value)}switch(b=c?no(c):window,t){case"focusin":(v0(b)||b.contentEditable==="true")&&(eo=b,Ld=c,Aa=null);break;case"focusout":Aa=Ld=eo=null;break;case"mousedown":Dd=!0;break;case"contextmenu":case"mouseup":case"dragend":Dd=!1,S0(d,n,u);break;case"selectionchange":if(IS)break;case"keydown":case"keyup":S0(d,n,u)}var A;if(xp)e:{switch(t){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else Qs?By(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(ky&&n.locale!=="ko"&&(Qs||R!=="onCompositionStart"?R==="onCompositionEnd"&&Qs&&(A=Oy()):(_r=u,gp="value"in _r?_r.value:_r.textContent,Qs=!0)),b=Gc(c,R),0<b.length&&(R=new p0(R,t,null,n,u),d.push({event:R,listeners:b}),A?R.data=A:(A=zy(n),A!==null&&(R.data=A)))),(A=xS?_S(t,n):MS(t,n))&&(c=Gc(c,"onBeforeInput"),0<c.length&&(u=new p0("onBeforeInput","beforeinput",null,n,u),d.push({event:u,listeners:c}),u.data=A))}jy(d,e)})}function Va(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Gc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Na(t,n),s!=null&&i.unshift(Va(t,s,r)),s=Na(t,e),s!=null&&i.push(Va(t,s,r))),t=t.return}return i}function Js(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function A0(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Na(n,s),l!=null&&o.unshift(Va(n,l,a))):r||(l=Na(n,s),l!=null&&o.push(Va(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var DS=/\r\n?/g,NS=/\u0000|\uFFFD/g;function C0(t){return(typeof t=="string"?t:""+t).replace(DS,`
`).replace(NS,"")}function _c(t,e,n){if(e=C0(e),C0(t)!==e&&n)throw Error(ae(425))}function Wc(){}var Nd=null,Ud=null;function Fd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Od=typeof setTimeout=="function"?setTimeout:void 0,US=typeof clearTimeout=="function"?clearTimeout:void 0,R0=typeof Promise=="function"?Promise:void 0,FS=typeof queueMicrotask=="function"?queueMicrotask:typeof R0<"u"?function(t){return R0.resolve(null).then(t).catch(OS)}:Od;function OS(t){setTimeout(function(){throw t})}function id(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Oa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Oa(e)}function Tr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function P0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Eo=Math.random().toString(36).slice(2),Ii="__reactFiber$"+Eo,Ha="__reactProps$"+Eo,$i="__reactContainer$"+Eo,kd="__reactEvents$"+Eo,kS="__reactListeners$"+Eo,BS="__reactHandles$"+Eo;function rs(t){var e=t[Ii];if(e)return e;for(var n=t.parentNode;n;){if(e=n[$i]||n[Ii]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=P0(t);t!==null;){if(n=t[Ii])return n;t=P0(t)}return e}t=n,n=t.parentNode}return null}function Ka(t){return t=t[Ii]||t[$i],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function no(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ae(33))}function uu(t){return t[Ha]||null}var Bd=[],io=-1;function Dr(t){return{current:t}}function xt(t){0>io||(t.current=Bd[io],Bd[io]=null,io--)}function yt(t,e){io++,Bd[io]=t.current,t.current=e}var Ir={},an=Dr(Ir),Tn=Dr(!1),cs=Ir;function yo(t,e){var n=t.type.contextTypes;if(!n)return Ir;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function bn(t){return t=t.childContextTypes,t!=null}function Xc(){xt(Tn),xt(an)}function I0(t,e,n){if(an.current!==Ir)throw Error(ae(168));yt(an,e),yt(Tn,n)}function ev(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ae(108,TM(t)||"Unknown",r));return Rt({},n,i)}function qc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ir,cs=an.current,yt(an,t),yt(Tn,Tn.current),!0}function L0(t,e,n){var i=t.stateNode;if(!i)throw Error(ae(169));n?(t=ev(t,e,cs),i.__reactInternalMemoizedMergedChildContext=t,xt(Tn),xt(an),yt(an,t)):xt(Tn),yt(Tn,n)}var Gi=null,hu=!1,rd=!1;function tv(t){Gi===null?Gi=[t]:Gi.push(t)}function zS(t){hu=!0,tv(t)}function Nr(){if(!rd&&Gi!==null){rd=!0;var t=0,e=ft;try{var n=Gi;for(ft=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Gi=null,hu=!1}catch(r){throw Gi!==null&&(Gi=Gi.slice(t+1)),by(fp,Nr),r}finally{ft=e,rd=!1}}return null}var ro=[],so=0,Yc=null,$c=0,Zn=[],Jn=0,us=null,Wi=1,Xi="";function ns(t,e){ro[so++]=$c,ro[so++]=Yc,Yc=t,$c=e}function nv(t,e,n){Zn[Jn++]=Wi,Zn[Jn++]=Xi,Zn[Jn++]=us,us=t;var i=Wi;t=Xi;var r=32-gi(i)-1;i&=~(1<<r),n+=1;var s=32-gi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Wi=1<<32-gi(e)+r|n<<r|i,Xi=s+t}else Wi=1<<s|n<<r|i,Xi=t}function Mp(t){t.return!==null&&(ns(t,1),nv(t,1,0))}function Sp(t){for(;t===Yc;)Yc=ro[--so],ro[so]=null,$c=ro[--so],ro[so]=null;for(;t===us;)us=Zn[--Jn],Zn[Jn]=null,Xi=Zn[--Jn],Zn[Jn]=null,Wi=Zn[--Jn],Zn[Jn]=null}var On=null,Fn=null,Tt=!1,mi=null;function iv(t,e){var n=Kn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function D0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,On=t,Fn=Tr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,On=t,Fn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=us!==null?{id:Wi,overflow:Xi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Kn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,On=t,Fn=null,!0):!1;default:return!1}}function zd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Vd(t){if(Tt){var e=Fn;if(e){var n=e;if(!D0(t,e)){if(zd(t))throw Error(ae(418));e=Tr(n.nextSibling);var i=On;e&&D0(t,e)?iv(i,n):(t.flags=t.flags&-4097|2,Tt=!1,On=t)}}else{if(zd(t))throw Error(ae(418));t.flags=t.flags&-4097|2,Tt=!1,On=t}}}function N0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function Mc(t){if(t!==On)return!1;if(!Tt)return N0(t),Tt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Fd(t.type,t.memoizedProps)),e&&(e=Fn)){if(zd(t))throw rv(),Error(ae(418));for(;e;)iv(t,e),e=Tr(e.nextSibling)}if(N0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Fn=Tr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Fn=null}}else Fn=On?Tr(t.stateNode.nextSibling):null;return!0}function rv(){for(var t=Fn;t;)t=Tr(t.nextSibling)}function vo(){Fn=On=null,Tt=!1}function wp(t){mi===null?mi=[t]:mi.push(t)}var VS=Ki.ReactCurrentBatchConfig;function ma(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ae(309));var i=n.stateNode}if(!i)throw Error(ae(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ae(284));if(!n._owner)throw Error(ae(290,t))}return t}function Sc(t,e){throw t=Object.prototype.toString.call(e),Error(ae(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function U0(t){var e=t._init;return e(t._payload)}function sv(t){function e(h,y){if(t){var v=h.deletions;v===null?(h.deletions=[y],h.flags|=16):v.push(y)}}function n(h,y){if(!t)return null;for(;y!==null;)e(h,y),y=y.sibling;return null}function i(h,y){for(h=new Map;y!==null;)y.key!==null?h.set(y.key,y):h.set(y.index,y),y=y.sibling;return h}function r(h,y){return h=Rr(h,y),h.index=0,h.sibling=null,h}function s(h,y,v){return h.index=v,t?(v=h.alternate,v!==null?(v=v.index,v<y?(h.flags|=2,y):v):(h.flags|=2,y)):(h.flags|=1048576,y)}function o(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,y,v,_){return y===null||y.tag!==6?(y=hd(v,h.mode,_),y.return=h,y):(y=r(y,v),y.return=h,y)}function l(h,y,v,_){var T=v.type;return T===js?u(h,y,v.props.children,_,v.key):y!==null&&(y.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===gr&&U0(T)===y.type)?(_=r(y,v.props),_.ref=ma(h,y,v),_.return=h,_):(_=Uc(v.type,v.key,v.props,null,h.mode,_),_.ref=ma(h,y,v),_.return=h,_)}function c(h,y,v,_){return y===null||y.tag!==4||y.stateNode.containerInfo!==v.containerInfo||y.stateNode.implementation!==v.implementation?(y=fd(v,h.mode,_),y.return=h,y):(y=r(y,v.children||[]),y.return=h,y)}function u(h,y,v,_,T){return y===null||y.tag!==7?(y=ls(v,h.mode,_,T),y.return=h,y):(y=r(y,v),y.return=h,y)}function d(h,y,v){if(typeof y=="string"&&y!==""||typeof y=="number")return y=hd(""+y,h.mode,v),y.return=h,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ac:return v=Uc(y.type,y.key,y.props,null,h.mode,v),v.ref=ma(h,null,y),v.return=h,v;case Ks:return y=fd(y,h.mode,v),y.return=h,y;case gr:var _=y._init;return d(h,_(y._payload),v)}if(_a(y)||ha(y))return y=ls(y,h.mode,v,null),y.return=h,y;Sc(h,y)}return null}function f(h,y,v,_){var T=y!==null?y.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return T!==null?null:a(h,y,""+v,_);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ac:return v.key===T?l(h,y,v,_):null;case Ks:return v.key===T?c(h,y,v,_):null;case gr:return T=v._init,f(h,y,T(v._payload),_)}if(_a(v)||ha(v))return T!==null?null:u(h,y,v,_,null);Sc(h,v)}return null}function m(h,y,v,_,T){if(typeof _=="string"&&_!==""||typeof _=="number")return h=h.get(v)||null,a(y,h,""+_,T);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ac:return h=h.get(_.key===null?v:_.key)||null,l(y,h,_,T);case Ks:return h=h.get(_.key===null?v:_.key)||null,c(y,h,_,T);case gr:var b=_._init;return m(h,y,v,b(_._payload),T)}if(_a(_)||ha(_))return h=h.get(v)||null,u(y,h,_,T,null);Sc(y,_)}return null}function g(h,y,v,_){for(var T=null,b=null,A=y,R=y=0,w=null;A!==null&&R<v.length;R++){A.index>R?(w=A,A=null):w=A.sibling;var M=f(h,A,v[R],_);if(M===null){A===null&&(A=w);break}t&&A&&M.alternate===null&&e(h,A),y=s(M,y,R),b===null?T=M:b.sibling=M,b=M,A=w}if(R===v.length)return n(h,A),Tt&&ns(h,R),T;if(A===null){for(;R<v.length;R++)A=d(h,v[R],_),A!==null&&(y=s(A,y,R),b===null?T=A:b.sibling=A,b=A);return Tt&&ns(h,R),T}for(A=i(h,A);R<v.length;R++)w=m(A,h,R,v[R],_),w!==null&&(t&&w.alternate!==null&&A.delete(w.key===null?R:w.key),y=s(w,y,R),b===null?T=w:b.sibling=w,b=w);return t&&A.forEach(function(C){return e(h,C)}),Tt&&ns(h,R),T}function x(h,y,v,_){var T=ha(v);if(typeof T!="function")throw Error(ae(150));if(v=T.call(v),v==null)throw Error(ae(151));for(var b=T=null,A=y,R=y=0,w=null,M=v.next();A!==null&&!M.done;R++,M=v.next()){A.index>R?(w=A,A=null):w=A.sibling;var C=f(h,A,M.value,_);if(C===null){A===null&&(A=w);break}t&&A&&C.alternate===null&&e(h,A),y=s(C,y,R),b===null?T=C:b.sibling=C,b=C,A=w}if(M.done)return n(h,A),Tt&&ns(h,R),T;if(A===null){for(;!M.done;R++,M=v.next())M=d(h,M.value,_),M!==null&&(y=s(M,y,R),b===null?T=M:b.sibling=M,b=M);return Tt&&ns(h,R),T}for(A=i(h,A);!M.done;R++,M=v.next())M=m(A,h,R,M.value,_),M!==null&&(t&&M.alternate!==null&&A.delete(M.key===null?R:M.key),y=s(M,y,R),b===null?T=M:b.sibling=M,b=M);return t&&A.forEach(function(L){return e(h,L)}),Tt&&ns(h,R),T}function p(h,y,v,_){if(typeof v=="object"&&v!==null&&v.type===js&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ac:e:{for(var T=v.key,b=y;b!==null;){if(b.key===T){if(T=v.type,T===js){if(b.tag===7){n(h,b.sibling),y=r(b,v.props.children),y.return=h,h=y;break e}}else if(b.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===gr&&U0(T)===b.type){n(h,b.sibling),y=r(b,v.props),y.ref=ma(h,b,v),y.return=h,h=y;break e}n(h,b);break}else e(h,b);b=b.sibling}v.type===js?(y=ls(v.props.children,h.mode,_,v.key),y.return=h,h=y):(_=Uc(v.type,v.key,v.props,null,h.mode,_),_.ref=ma(h,y,v),_.return=h,h=_)}return o(h);case Ks:e:{for(b=v.key;y!==null;){if(y.key===b)if(y.tag===4&&y.stateNode.containerInfo===v.containerInfo&&y.stateNode.implementation===v.implementation){n(h,y.sibling),y=r(y,v.children||[]),y.return=h,h=y;break e}else{n(h,y);break}else e(h,y);y=y.sibling}y=fd(v,h.mode,_),y.return=h,h=y}return o(h);case gr:return b=v._init,p(h,y,b(v._payload),_)}if(_a(v))return g(h,y,v,_);if(ha(v))return x(h,y,v,_);Sc(h,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,y!==null&&y.tag===6?(n(h,y.sibling),y=r(y,v),y.return=h,h=y):(n(h,y),y=hd(v,h.mode,_),y.return=h,h=y),o(h)):n(h,y)}return p}var xo=sv(!0),ov=sv(!1),Zc=Dr(null),Jc=null,oo=null,Ep=null;function Tp(){Ep=oo=Jc=null}function bp(t){var e=Zc.current;xt(Zc),t._currentValue=e}function Hd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function po(t,e){Jc=t,Ep=oo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(En=!0),t.firstContext=null)}function Qn(t){var e=t._currentValue;if(Ep!==t)if(t={context:t,memoizedValue:e,next:null},oo===null){if(Jc===null)throw Error(ae(308));oo=t,Jc.dependencies={lanes:0,firstContext:t}}else oo=oo.next=t;return e}var ss=null;function Ap(t){ss===null?ss=[t]:ss.push(t)}function av(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Ap(e)):(n.next=r.next,r.next=n),e.interleaved=n,Zi(t,i)}function Zi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var yr=!1;function Cp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function qi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function br(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(rt&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Zi(t,n)}return r=i.interleaved,r===null?(e.next=e,Ap(i)):(e.next=r.next,r.next=e),i.interleaved=e,Zi(t,n)}function Rc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,dp(t,n)}}function F0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Kc(t,e,n,i){var r=t.updateQueue;yr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,m=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=t,x=a;switch(f=e,m=n,x.tag){case 1:if(g=x.payload,typeof g=="function"){d=g.call(m,d,f);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,f=typeof g=="function"?g.call(m,d,f):g,f==null)break e;d=Rt({},d,f);break e;case 2:yr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else m={eventTime:m,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=m,l=d):u=u.next=m,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);fs|=o,t.lanes=o,t.memoizedState=d}}function O0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ae(191,r));r.call(i)}}}var ja={},Di=Dr(ja),Ga=Dr(ja),Wa=Dr(ja);function os(t){if(t===ja)throw Error(ae(174));return t}function Rp(t,e){switch(yt(Wa,e),yt(Ga,t),yt(Di,ja),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Sd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Sd(e,t)}xt(Di),yt(Di,e)}function _o(){xt(Di),xt(Ga),xt(Wa)}function cv(t){os(Wa.current);var e=os(Di.current),n=Sd(e,t.type);e!==n&&(yt(Ga,t),yt(Di,n))}function Pp(t){Ga.current===t&&(xt(Di),xt(Ga))}var At=Dr(0);function jc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sd=[];function Ip(){for(var t=0;t<sd.length;t++)sd[t]._workInProgressVersionPrimary=null;sd.length=0}var Pc=Ki.ReactCurrentDispatcher,od=Ki.ReactCurrentBatchConfig,hs=0,Ct=null,kt=null,Gt=null,Qc=!1,Ca=!1,Xa=0,HS=0;function rn(){throw Error(ae(321))}function Lp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!vi(t[n],e[n]))return!1;return!0}function Dp(t,e,n,i,r,s){if(hs=s,Ct=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Pc.current=t===null||t.memoizedState===null?qS:YS,t=n(i,r),Ca){s=0;do{if(Ca=!1,Xa=0,25<=s)throw Error(ae(301));s+=1,Gt=kt=null,e.updateQueue=null,Pc.current=$S,t=n(i,r)}while(Ca)}if(Pc.current=eu,e=kt!==null&&kt.next!==null,hs=0,Gt=kt=Ct=null,Qc=!1,e)throw Error(ae(300));return t}function Np(){var t=Xa!==0;return Xa=0,t}function Pi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Ct.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function ei(){if(kt===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=kt.next;var e=Gt===null?Ct.memoizedState:Gt.next;if(e!==null)Gt=e,kt=t;else{if(t===null)throw Error(ae(310));kt=t,t={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},Gt===null?Ct.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function qa(t,e){return typeof e=="function"?e(t):e}function ad(t){var e=ei(),n=e.queue;if(n===null)throw Error(ae(311));n.lastRenderedReducer=t;var i=kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((hs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var d={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Ct.lanes|=u,fs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,vi(i,e.memoizedState)||(En=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ct.lanes|=s,fs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function ld(t){var e=ei(),n=e.queue;if(n===null)throw Error(ae(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);vi(s,e.memoizedState)||(En=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function uv(){}function hv(t,e){var n=Ct,i=ei(),r=e(),s=!vi(i.memoizedState,r);if(s&&(i.memoizedState=r,En=!0),i=i.queue,Up(pv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Gt!==null&&Gt.memoizedState.tag&1){if(n.flags|=2048,Ya(9,dv.bind(null,n,i,r,e),void 0,null),Wt===null)throw Error(ae(349));(hs&30)!==0||fv(n,e,r)}return r}function fv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function dv(t,e,n,i){e.value=n,e.getSnapshot=i,mv(e)&&gv(t)}function pv(t,e,n){return n(function(){mv(e)&&gv(t)})}function mv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!vi(t,n)}catch{return!0}}function gv(t){var e=Zi(t,1);e!==null&&yi(e,t,1,-1)}function k0(t){var e=Pi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:qa,lastRenderedState:t},e.queue=t,t=t.dispatch=XS.bind(null,Ct,t),[e.memoizedState,t]}function Ya(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function yv(){return ei().memoizedState}function Ic(t,e,n,i){var r=Pi();Ct.flags|=t,r.memoizedState=Ya(1|e,n,void 0,i===void 0?null:i)}function fu(t,e,n,i){var r=ei();i=i===void 0?null:i;var s=void 0;if(kt!==null){var o=kt.memoizedState;if(s=o.destroy,i!==null&&Lp(i,o.deps)){r.memoizedState=Ya(e,n,s,i);return}}Ct.flags|=t,r.memoizedState=Ya(1|e,n,s,i)}function B0(t,e){return Ic(8390656,8,t,e)}function Up(t,e){return fu(2048,8,t,e)}function vv(t,e){return fu(4,2,t,e)}function xv(t,e){return fu(4,4,t,e)}function _v(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Mv(t,e,n){return n=n!=null?n.concat([t]):null,fu(4,4,_v.bind(null,e,t),n)}function Fp(){}function Sv(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Lp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function wv(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Lp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Ev(t,e,n){return(hs&21)===0?(t.baseState&&(t.baseState=!1,En=!0),t.memoizedState=n):(vi(n,e)||(n=Ry(),Ct.lanes|=n,fs|=n,t.baseState=!0),e)}function GS(t,e){var n=ft;ft=n!==0&&4>n?n:4,t(!0);var i=od.transition;od.transition={};try{t(!1),e()}finally{ft=n,od.transition=i}}function Tv(){return ei().memoizedState}function WS(t,e,n){var i=Cr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},bv(t))Av(e,n);else if(n=av(t,e,n,i),n!==null){var r=yn();yi(n,t,i,r),Cv(n,e,i)}}function XS(t,e,n){var i=Cr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(bv(t))Av(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,vi(a,o)){var l=e.interleaved;l===null?(r.next=r,Ap(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=av(t,e,r,i),n!==null&&(r=yn(),yi(n,t,i,r),Cv(n,e,i))}}function bv(t){var e=t.alternate;return t===Ct||e!==null&&e===Ct}function Av(t,e){Ca=Qc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Cv(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,dp(t,n)}}var eu={readContext:Qn,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useInsertionEffect:rn,useLayoutEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useMutableSource:rn,useSyncExternalStore:rn,useId:rn,unstable_isNewReconciler:!1},qS={readContext:Qn,useCallback:function(t,e){return Pi().memoizedState=[t,e===void 0?null:e],t},useContext:Qn,useEffect:B0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ic(4194308,4,_v.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ic(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ic(4,2,t,e)},useMemo:function(t,e){var n=Pi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Pi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=WS.bind(null,Ct,t),[i.memoizedState,t]},useRef:function(t){var e=Pi();return t={current:t},e.memoizedState=t},useState:k0,useDebugValue:Fp,useDeferredValue:function(t){return Pi().memoizedState=t},useTransition:function(){var t=k0(!1),e=t[0];return t=GS.bind(null,t[1]),Pi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ct,r=Pi();if(Tt){if(n===void 0)throw Error(ae(407));n=n()}else{if(n=e(),Wt===null)throw Error(ae(349));(hs&30)!==0||fv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,B0(pv.bind(null,i,s,t),[t]),i.flags|=2048,Ya(9,dv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Pi(),e=Wt.identifierPrefix;if(Tt){var n=Xi,i=Wi;n=(i&~(1<<32-gi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Xa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=HS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},YS={readContext:Qn,useCallback:Sv,useContext:Qn,useEffect:Up,useImperativeHandle:Mv,useInsertionEffect:vv,useLayoutEffect:xv,useMemo:wv,useReducer:ad,useRef:yv,useState:function(){return ad(qa)},useDebugValue:Fp,useDeferredValue:function(t){var e=ei();return Ev(e,kt.memoizedState,t)},useTransition:function(){var t=ad(qa)[0],e=ei().memoizedState;return[t,e]},useMutableSource:uv,useSyncExternalStore:hv,useId:Tv,unstable_isNewReconciler:!1},$S={readContext:Qn,useCallback:Sv,useContext:Qn,useEffect:Up,useImperativeHandle:Mv,useInsertionEffect:vv,useLayoutEffect:xv,useMemo:wv,useReducer:ld,useRef:yv,useState:function(){return ld(qa)},useDebugValue:Fp,useDeferredValue:function(t){var e=ei();return kt===null?e.memoizedState=t:Ev(e,kt.memoizedState,t)},useTransition:function(){var t=ld(qa)[0],e=ei().memoizedState;return[t,e]},useMutableSource:uv,useSyncExternalStore:hv,useId:Tv,unstable_isNewReconciler:!1};function di(t,e){if(t&&t.defaultProps){e=Rt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Gd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Rt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var du={isMounted:function(t){return(t=t._reactInternals)?ms(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=yn(),r=Cr(t),s=qi(i,r);s.payload=e,n!=null&&(s.callback=n),e=br(t,s,r),e!==null&&(yi(e,t,r,i),Rc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=yn(),r=Cr(t),s=qi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=br(t,s,r),e!==null&&(yi(e,t,r,i),Rc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=yn(),i=Cr(t),r=qi(n,i);r.tag=2,e!=null&&(r.callback=e),e=br(t,r,i),e!==null&&(yi(e,t,i,n),Rc(e,t,i))}};function z0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ba(n,i)||!Ba(r,s):!0}function Rv(t,e,n){var i=!1,r=Ir,s=e.contextType;return typeof s=="object"&&s!==null?s=Qn(s):(r=bn(e)?cs:an.current,i=e.contextTypes,s=(i=i!=null)?yo(t,r):Ir),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=du,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function V0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&du.enqueueReplaceState(e,e.state,null)}function Wd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Cp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Qn(s):(s=bn(e)?cs:an.current,r.context=yo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Gd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&du.enqueueReplaceState(r,r.state,null),Kc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Mo(t,e){try{var n="",i=e;do n+=EM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function cd(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Xd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var ZS=typeof WeakMap=="function"?WeakMap:Map;function Pv(t,e,n){n=qi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){nu||(nu=!0,tp=i),Xd(t,e)},n}function Iv(t,e,n){n=qi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Xd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Xd(t,e),typeof i!="function"&&(Ar===null?Ar=new Set([this]):Ar.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function H0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new ZS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=cw.bind(null,t,e,n),e.then(t,t))}function G0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function W0(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=qi(-1,1),e.tag=2,br(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var JS=Ki.ReactCurrentOwner,En=!1;function gn(t,e,n,i){e.child=t===null?ov(e,null,n,i):xo(e,t.child,n,i)}function X0(t,e,n,i,r){n=n.render;var s=e.ref;return po(e,r),i=Dp(t,e,n,i,s,r),n=Np(),t!==null&&!En?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(Tt&&n&&Mp(e),e.flags|=1,gn(t,e,i,r),e.child)}function q0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Wp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Lv(t,e,s,i,r)):(t=Uc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,(t.lanes&r)===0){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ba,n(o,i)&&t.ref===e.ref)return Ji(t,e,r)}return e.flags|=1,t=Rr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Lv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ba(s,i)&&t.ref===e.ref)if(En=!1,e.pendingProps=i=s,(t.lanes&r)!==0)(t.flags&131072)!==0&&(En=!0);else return e.lanes=t.lanes,Ji(t,e,r)}return qd(t,e,n,i,r)}function Dv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},yt(lo,Un),Un|=n;else{if((n&1073741824)===0)return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,yt(lo,Un),Un|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,yt(lo,Un),Un|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,yt(lo,Un),Un|=i;return gn(t,e,r,n),e.child}function Nv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function qd(t,e,n,i,r){var s=bn(n)?cs:an.current;return s=yo(e,s),po(e,r),n=Dp(t,e,n,i,s,r),i=Np(),t!==null&&!En?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(Tt&&i&&Mp(e),e.flags|=1,gn(t,e,n,r),e.child)}function Y0(t,e,n,i,r){if(bn(n)){var s=!0;qc(e)}else s=!1;if(po(e,r),e.stateNode===null)Lc(t,e),Rv(e,n,i),Wd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Qn(c):(c=bn(n)?cs:an.current,c=yo(e,c));var u=n.getDerivedStateFromProps,d=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&V0(e,o,i,c),yr=!1;var f=e.memoizedState;o.state=f,Kc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Tn.current||yr?(typeof u=="function"&&(Gd(e,n,u,i),l=e.memoizedState),(a=yr||z0(e,n,a,i,f,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,lv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:di(e.type,a),o.props=c,d=e.pendingProps,f=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Qn(l):(l=bn(n)?cs:an.current,l=yo(e,l));var m=n.getDerivedStateFromProps;(u=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==l)&&V0(e,o,i,l),yr=!1,f=e.memoizedState,o.state=f,Kc(e,i,o,r);var g=e.memoizedState;a!==d||f!==g||Tn.current||yr?(typeof m=="function"&&(Gd(e,n,m,i),g=e.memoizedState),(c=yr||z0(e,n,c,i,f,g,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return Yd(t,e,n,i,s,r)}function Yd(t,e,n,i,r,s){Nv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&L0(e,n,!1),Ji(t,e,s);i=e.stateNode,JS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=xo(e,t.child,null,s),e.child=xo(e,null,a,s)):gn(t,e,a,s),e.memoizedState=i.state,r&&L0(e,n,!0),e.child}function Uv(t){var e=t.stateNode;e.pendingContext?I0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&I0(t,e.context,!1),Rp(t,e.containerInfo)}function $0(t,e,n,i,r){return vo(),wp(r),e.flags|=256,gn(t,e,n,i),e.child}var $d={dehydrated:null,treeContext:null,retryLane:0};function Zd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Fv(t,e,n){var i=e.pendingProps,r=At.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),yt(At,r&1),t===null)return Vd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},(i&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=o):s=gu(o,i,0,null),t=ls(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Zd(n),e.memoizedState=$d,t):Op(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return KS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return(o&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Rr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Rr(a,s):(s=ls(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Zd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=$d,i}return s=t.child,t=s.sibling,i=Rr(s,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Op(t,e){return e=gu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function wc(t,e,n,i){return i!==null&&wp(i),xo(e,t.child,null,n),t=Op(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function KS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=cd(Error(ae(422))),wc(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=gu({mode:"visible",children:i.children},r,0,null),s=ls(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,(e.mode&1)!==0&&xo(e,t.child,null,o),e.child.memoizedState=Zd(o),e.memoizedState=$d,s);if((e.mode&1)===0)return wc(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ae(419)),i=cd(s,i,void 0),wc(t,e,o,i)}if(a=(o&t.childLanes)!==0,En||a){if(i=Wt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|o))!==0?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Zi(t,r),yi(i,t,r,-1))}return Gp(),i=cd(Error(ae(421))),wc(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=uw.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Fn=Tr(r.nextSibling),On=e,Tt=!0,mi=null,t!==null&&(Zn[Jn++]=Wi,Zn[Jn++]=Xi,Zn[Jn++]=us,Wi=t.id,Xi=t.overflow,us=e),e=Op(e,i.children),e.flags|=4096,e)}function Z0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Hd(t.return,e,n)}function ud(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Ov(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(gn(t,e,i.children,n),i=At.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Z0(t,n,e);else if(t.tag===19)Z0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(yt(At,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&jc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ud(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&jc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ud(e,!0,n,null,s);break;case"together":ud(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Lc(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ji(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),fs|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(ae(153));if(e.child!==null){for(t=e.child,n=Rr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Rr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function jS(t,e,n){switch(e.tag){case 3:Uv(e),vo();break;case 5:cv(e);break;case 1:bn(e.type)&&qc(e);break;case 4:Rp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;yt(Zc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(yt(At,At.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?Fv(t,e,n):(yt(At,At.current&1),t=Ji(t,e,n),t!==null?t.sibling:null);yt(At,At.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return Ov(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),yt(At,At.current),i)break;return null;case 22:case 23:return e.lanes=0,Dv(t,e,n)}return Ji(t,e,n)}var kv,Jd,Bv,zv;kv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Jd=function(){};Bv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,os(Di.current);var s=null;switch(n){case"input":r=vd(t,r),i=vd(t,i),s=[];break;case"select":r=Rt({},r,{value:void 0}),i=Rt({},i,{value:void 0}),s=[];break;case"textarea":r=Md(t,r),i=Md(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Wc)}wd(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(La.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r?.[c],i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(La.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&vt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};zv=function(t,e,n,i){n!==i&&(e.flags|=4)};function ga(t,e){if(!Tt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function sn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function QS(t,e,n){var i=e.pendingProps;switch(Sp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(e),null;case 1:return bn(e.type)&&Xc(),sn(e),null;case 3:return i=e.stateNode,_o(),xt(Tn),xt(an),Ip(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Mc(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,mi!==null&&(rp(mi),mi=null))),Jd(t,e),sn(e),null;case 5:Pp(e);var r=os(Wa.current);if(n=e.type,t!==null&&e.stateNode!=null)Bv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ae(166));return sn(e),null}if(t=os(Di.current),Mc(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ii]=e,i[Ha]=s,t=(e.mode&1)!==0,n){case"dialog":vt("cancel",i),vt("close",i);break;case"iframe":case"object":case"embed":vt("load",i);break;case"video":case"audio":for(r=0;r<Sa.length;r++)vt(Sa[r],i);break;case"source":vt("error",i);break;case"img":case"image":case"link":vt("error",i),vt("load",i);break;case"details":vt("toggle",i);break;case"input":i0(i,s),vt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},vt("invalid",i);break;case"textarea":s0(i,s),vt("invalid",i)}wd(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&_c(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&_c(i.textContent,a,t),r=["children",""+a]):La.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&vt("scroll",i)}switch(n){case"input":lc(i),r0(i,s,!0);break;case"textarea":lc(i),o0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Wc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=py(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ii]=e,t[Ha]=i,kv(t,e,!1,!1),e.stateNode=t;e:{switch(o=Ed(n,i),n){case"dialog":vt("cancel",t),vt("close",t),r=i;break;case"iframe":case"object":case"embed":vt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Sa.length;r++)vt(Sa[r],t);r=i;break;case"source":vt("error",t),r=i;break;case"img":case"image":case"link":vt("error",t),vt("load",t),r=i;break;case"details":vt("toggle",t),r=i;break;case"input":i0(t,i),r=vd(t,i),vt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Rt({},i,{value:void 0}),vt("invalid",t);break;case"textarea":s0(t,i),r=Md(t,i),vt("invalid",t);break;default:r=i}wd(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?yy(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&my(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Da(t,l):typeof l=="number"&&Da(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(La.hasOwnProperty(s)?l!=null&&s==="onScroll"&&vt("scroll",t):l!=null&&ap(t,s,l,o))}switch(n){case"input":lc(t),r0(t,i,!1);break;case"textarea":lc(t),o0(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Pr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?co(t,!!i.multiple,s,!1):i.defaultValue!=null&&co(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Wc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return sn(e),null;case 6:if(t&&e.stateNode!=null)zv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ae(166));if(n=os(Wa.current),os(Di.current),Mc(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ii]=e,(s=i.nodeValue!==n)&&(t=On,t!==null))switch(t.tag){case 3:_c(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&_c(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ii]=e,e.stateNode=i}return sn(e),null;case 13:if(xt(At),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Tt&&Fn!==null&&(e.mode&1)!==0&&(e.flags&128)===0)rv(),vo(),e.flags|=98560,s=!1;else if(s=Mc(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ae(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ae(317));s[Ii]=e}else vo(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;sn(e),s=!1}else mi!==null&&(rp(mi),mi=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(At.current&1)!==0?Bt===0&&(Bt=3):Gp())),e.updateQueue!==null&&(e.flags|=4),sn(e),null);case 4:return _o(),Jd(t,e),t===null&&za(e.stateNode.containerInfo),sn(e),null;case 10:return bp(e.type._context),sn(e),null;case 17:return bn(e.type)&&Xc(),sn(e),null;case 19:if(xt(At),s=e.memoizedState,s===null)return sn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ga(s,!1);else{if(Bt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(o=jc(t),o!==null){for(e.flags|=128,ga(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return yt(At,At.current&1|2),e.child}t=t.sibling}s.tail!==null&&Dt()>So&&(e.flags|=128,i=!0,ga(s,!1),e.lanes=4194304)}else{if(!i)if(t=jc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ga(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Tt)return sn(e),null}else 2*Dt()-s.renderingStartTime>So&&n!==1073741824&&(e.flags|=128,i=!0,ga(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Dt(),e.sibling=null,n=At.current,yt(At,i?n&1|2:n&1),e):(sn(e),null);case 22:case 23:return Hp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(Un&1073741824)!==0&&(sn(e),e.subtreeFlags&6&&(e.flags|=8192)):sn(e),null;case 24:return null;case 25:return null}throw Error(ae(156,e.tag))}function ew(t,e){switch(Sp(e),e.tag){case 1:return bn(e.type)&&Xc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return _o(),xt(Tn),xt(an),Ip(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return Pp(e),null;case 13:if(xt(At),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ae(340));vo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return xt(At),null;case 4:return _o(),null;case 10:return bp(e.type._context),null;case 22:case 23:return Hp(),null;case 24:return null;default:return null}}var Ec=!1,on=!1,tw=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function ao(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){It(t,e,i)}else n.current=null}function Kd(t,e,n){try{n()}catch(i){It(t,e,i)}}var J0=!1;function nw(t,e){if(Nd=Vc,t=Xy(),_p(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,d=t,f=null;t:for(;;){for(var m;d!==n||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(m=d.firstChild)!==null;)f=d,d=m;for(;;){if(d===t)break t;if(f===n&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(m=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ud={focusedElem:t,selectionRange:n},Vc=!1,Ce=e;Ce!==null;)if(e=Ce,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ce=t;else for(;Ce!==null;){e=Ce;try{var g=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,p=g.memoizedState,h=e.stateNode,y=h.getSnapshotBeforeUpdate(e.elementType===e.type?x:di(e.type,x),p);h.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var v=e.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ae(163))}}catch(_){It(e,e.return,_)}if(t=e.sibling,t!==null){t.return=e.return,Ce=t;break}Ce=e.return}return g=J0,J0=!1,g}function Ra(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Kd(e,n,s)}r=r.next}while(r!==i)}}function pu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function jd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Vv(t){var e=t.alternate;e!==null&&(t.alternate=null,Vv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ii],delete e[Ha],delete e[kd],delete e[kS],delete e[BS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Hv(t){return t.tag===5||t.tag===3||t.tag===4}function K0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Hv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Qd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Wc));else if(i!==4&&(t=t.child,t!==null))for(Qd(t,e,n),t=t.sibling;t!==null;)Qd(t,e,n),t=t.sibling}function ep(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(ep(t,e,n),t=t.sibling;t!==null;)ep(t,e,n),t=t.sibling}var $t=null,pi=!1;function mr(t,e,n){for(n=n.child;n!==null;)Gv(t,e,n),n=n.sibling}function Gv(t,e,n){if(Li&&typeof Li.onCommitFiberUnmount=="function")try{Li.onCommitFiberUnmount(ou,n)}catch{}switch(n.tag){case 5:on||ao(n,e);case 6:var i=$t,r=pi;$t=null,mr(t,e,n),$t=i,pi=r,$t!==null&&(pi?(t=$t,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):$t.removeChild(n.stateNode));break;case 18:$t!==null&&(pi?(t=$t,n=n.stateNode,t.nodeType===8?id(t.parentNode,n):t.nodeType===1&&id(t,n),Oa(t)):id($t,n.stateNode));break;case 4:i=$t,r=pi,$t=n.stateNode.containerInfo,pi=!0,mr(t,e,n),$t=i,pi=r;break;case 0:case 11:case 14:case 15:if(!on&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&((s&2)!==0||(s&4)!==0)&&Kd(n,e,o),r=r.next}while(r!==i)}mr(t,e,n);break;case 1:if(!on&&(ao(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){It(n,e,a)}mr(t,e,n);break;case 21:mr(t,e,n);break;case 22:n.mode&1?(on=(i=on)||n.memoizedState!==null,mr(t,e,n),on=i):mr(t,e,n);break;default:mr(t,e,n)}}function j0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new tw),e.forEach(function(i){var r=hw.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function fi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:$t=a.stateNode,pi=!1;break e;case 3:$t=a.stateNode.containerInfo,pi=!0;break e;case 4:$t=a.stateNode.containerInfo,pi=!0;break e}a=a.return}if($t===null)throw Error(ae(160));Gv(s,o,r),$t=null,pi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){It(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Wv(e,t),e=e.sibling}function Wv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(fi(e,t),Ri(t),i&4){try{Ra(3,t,t.return),pu(3,t)}catch(x){It(t,t.return,x)}try{Ra(5,t,t.return)}catch(x){It(t,t.return,x)}}break;case 1:fi(e,t),Ri(t),i&512&&n!==null&&ao(n,n.return);break;case 5:if(fi(e,t),Ri(t),i&512&&n!==null&&ao(n,n.return),t.flags&32){var r=t.stateNode;try{Da(r,"")}catch(x){It(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&fy(r,s),Ed(a,o);var c=Ed(a,s);for(o=0;o<l.length;o+=2){var u=l[o],d=l[o+1];u==="style"?yy(r,d):u==="dangerouslySetInnerHTML"?my(r,d):u==="children"?Da(r,d):ap(r,u,d,c)}switch(a){case"input":xd(r,s);break;case"textarea":dy(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?co(r,!!s.multiple,m,!1):f!==!!s.multiple&&(s.defaultValue!=null?co(r,!!s.multiple,s.defaultValue,!0):co(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ha]=s}catch(x){It(t,t.return,x)}}break;case 6:if(fi(e,t),Ri(t),i&4){if(t.stateNode===null)throw Error(ae(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){It(t,t.return,x)}}break;case 3:if(fi(e,t),Ri(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Oa(e.containerInfo)}catch(x){It(t,t.return,x)}break;case 4:fi(e,t),Ri(t);break;case 13:fi(e,t),Ri(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(zp=Dt())),i&4&&j0(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(on=(c=on)||u,fi(e,t),on=c):fi(e,t),Ri(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&(t.mode&1)!==0)for(Ce=t,u=t.child;u!==null;){for(d=Ce=u;Ce!==null;){switch(f=Ce,m=f.child,f.tag){case 0:case 11:case 14:case 15:Ra(4,f,f.return);break;case 1:ao(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){It(i,n,x)}}break;case 5:ao(f,f.return);break;case 22:if(f.memoizedState!==null){ey(d);continue}}m!==null?(m.return=f,Ce=m):ey(d)}u=u.sibling}e:for(u=null,d=t;;){if(d.tag===5){if(u===null){u=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=gy("display",o))}catch(x){It(t,t.return,x)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(x){It(t,t.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:fi(e,t),Ri(t),i&4&&j0(t);break;case 21:break;default:fi(e,t),Ri(t)}}function Ri(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Hv(n)){var i=n;break e}n=n.return}throw Error(ae(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Da(r,""),i.flags&=-33);var s=K0(t);ep(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=K0(t);Qd(t,a,o);break;default:throw Error(ae(161))}}catch(l){It(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function iw(t,e,n){Ce=t,Xv(t,e,n)}function Xv(t,e,n){for(var i=(t.mode&1)!==0;Ce!==null;){var r=Ce,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ec;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||on;a=Ec;var c=on;if(Ec=o,(on=l)&&!c)for(Ce=r;Ce!==null;)o=Ce,l=o.child,o.tag===22&&o.memoizedState!==null?ty(r):l!==null?(l.return=o,Ce=l):ty(r);for(;s!==null;)Ce=s,Xv(s,e,n),s=s.sibling;Ce=r,Ec=a,on=c}Q0(t,e,n)}else(r.subtreeFlags&8772)!==0&&s!==null?(s.return=r,Ce=s):Q0(t,e,n)}}function Q0(t){for(;Ce!==null;){var e=Ce;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:on||pu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!on)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:di(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&O0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}O0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&Oa(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ae(163))}on||e.flags&512&&jd(e)}catch(f){It(e,e.return,f)}}if(e===t){Ce=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function ey(t){for(;Ce!==null;){var e=Ce;if(e===t){Ce=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function ty(t){for(;Ce!==null;){var e=Ce;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{pu(4,e)}catch(l){It(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){It(e,r,l)}}var s=e.return;try{jd(e)}catch(l){It(e,s,l)}break;case 5:var o=e.return;try{jd(e)}catch(l){It(e,o,l)}}}catch(l){It(e,e.return,l)}if(e===t){Ce=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ce=a;break}Ce=e.return}}var rw=Math.ceil,tu=Ki.ReactCurrentDispatcher,kp=Ki.ReactCurrentOwner,jn=Ki.ReactCurrentBatchConfig,rt=0,Wt=null,Ft=null,Zt=0,Un=0,lo=Dr(0),Bt=0,$a=null,fs=0,mu=0,Bp=0,Pa=null,wn=null,zp=0,So=1/0,Hi=null,nu=!1,tp=null,Ar=null,Tc=!1,Mr=null,iu=0,Ia=0,np=null,Dc=-1,Nc=0;function yn(){return(rt&6)!==0?Dt():Dc!==-1?Dc:Dc=Dt()}function Cr(t){return(t.mode&1)===0?1:(rt&2)!==0&&Zt!==0?Zt&-Zt:VS.transition!==null?(Nc===0&&(Nc=Ry()),Nc):(t=ft,t!==0||(t=window.event,t=t===void 0?16:Fy(t.type)),t)}function yi(t,e,n,i){if(50<Ia)throw Ia=0,np=null,Error(ae(185));Za(t,n,i),((rt&2)===0||t!==Wt)&&(t===Wt&&((rt&2)===0&&(mu|=n),Bt===4&&xr(t,Zt)),An(t,i),n===1&&rt===0&&(e.mode&1)===0&&(So=Dt()+500,hu&&Nr()))}function An(t,e){var n=t.callbackNode;GM(t,e);var i=zc(t,t===Wt?Zt:0);if(i===0)n!==null&&c0(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&c0(n),e===1)t.tag===0?zS(ny.bind(null,t)):tv(ny.bind(null,t)),FS(function(){(rt&6)===0&&Nr()}),n=null;else{switch(Py(i)){case 1:n=fp;break;case 4:n=Ay;break;case 16:n=Bc;break;case 536870912:n=Cy;break;default:n=Bc}n=Qv(n,qv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function qv(t,e){if(Dc=-1,Nc=0,(rt&6)!==0)throw Error(ae(327));var n=t.callbackNode;if(mo()&&t.callbackNode!==n)return null;var i=zc(t,t===Wt?Zt:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=ru(t,i);else{e=i;var r=rt;rt|=2;var s=$v();(Wt!==t||Zt!==e)&&(Hi=null,So=Dt()+500,as(t,e));do try{aw();break}catch(a){Yv(t,a)}while(!0);Tp(),tu.current=s,rt=r,Ft!==null?e=0:(Wt=null,Zt=0,e=Bt)}if(e!==0){if(e===2&&(r=Rd(t),r!==0&&(i=r,e=ip(t,r))),e===1)throw n=$a,as(t,0),xr(t,i),An(t,Dt()),n;if(e===6)xr(t,i);else{if(r=t.current.alternate,(i&30)===0&&!sw(r)&&(e=ru(t,i),e===2&&(s=Rd(t),s!==0&&(i=s,e=ip(t,s))),e===1))throw n=$a,as(t,0),xr(t,i),An(t,Dt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ae(345));case 2:is(t,wn,Hi);break;case 3:if(xr(t,i),(i&130023424)===i&&(e=zp+500-Dt(),10<e)){if(zc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){yn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Od(is.bind(null,t,wn,Hi),e);break}is(t,wn,Hi);break;case 4:if(xr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-gi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Dt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*rw(i/1960))-i,10<i){t.timeoutHandle=Od(is.bind(null,t,wn,Hi),i);break}is(t,wn,Hi);break;case 5:is(t,wn,Hi);break;default:throw Error(ae(329))}}}return An(t,Dt()),t.callbackNode===n?qv.bind(null,t):null}function ip(t,e){var n=Pa;return t.current.memoizedState.isDehydrated&&(as(t,e).flags|=256),t=ru(t,e),t!==2&&(e=wn,wn=n,e!==null&&rp(e)),t}function rp(t){wn===null?wn=t:wn.push.apply(wn,t)}function sw(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!vi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function xr(t,e){for(e&=~Bp,e&=~mu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-gi(e),i=1<<n;t[n]=-1,e&=~i}}function ny(t){if((rt&6)!==0)throw Error(ae(327));mo();var e=zc(t,0);if((e&1)===0)return An(t,Dt()),null;var n=ru(t,e);if(t.tag!==0&&n===2){var i=Rd(t);i!==0&&(e=i,n=ip(t,i))}if(n===1)throw n=$a,as(t,0),xr(t,e),An(t,Dt()),n;if(n===6)throw Error(ae(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,is(t,wn,Hi),An(t,Dt()),null}function Vp(t,e){var n=rt;rt|=1;try{return t(e)}finally{rt=n,rt===0&&(So=Dt()+500,hu&&Nr())}}function ds(t){Mr!==null&&Mr.tag===0&&(rt&6)===0&&mo();var e=rt;rt|=1;var n=jn.transition,i=ft;try{if(jn.transition=null,ft=1,t)return t()}finally{ft=i,jn.transition=n,rt=e,(rt&6)===0&&Nr()}}function Hp(){Un=lo.current,xt(lo)}function as(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,US(n)),Ft!==null)for(n=Ft.return;n!==null;){var i=n;switch(Sp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Xc();break;case 3:_o(),xt(Tn),xt(an),Ip();break;case 5:Pp(i);break;case 4:_o();break;case 13:xt(At);break;case 19:xt(At);break;case 10:bp(i.type._context);break;case 22:case 23:Hp()}n=n.return}if(Wt=t,Ft=t=Rr(t.current,null),Zt=Un=e,Bt=0,$a=null,Bp=mu=fs=0,wn=Pa=null,ss!==null){for(e=0;e<ss.length;e++)if(n=ss[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ss=null}return t}function Yv(t,e){do{var n=Ft;try{if(Tp(),Pc.current=eu,Qc){for(var i=Ct.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Qc=!1}if(hs=0,Gt=kt=Ct=null,Ca=!1,Xa=0,kp.current=null,n===null||n.return===null){Bt=1,$a=e,Ft=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Zt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,d=u.tag;if((u.mode&1)===0&&(d===0||d===11||d===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var m=G0(o);if(m!==null){m.flags&=-257,W0(m,o,a,s,e),m.mode&1&&H0(s,c,e),e=m,l=c;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if((e&1)===0){H0(s,c,e),Gp();break e}l=Error(ae(426))}}else if(Tt&&a.mode&1){var p=G0(o);if(p!==null){(p.flags&65536)===0&&(p.flags|=256),W0(p,o,a,s,e),wp(Mo(l,a));break e}}s=l=Mo(l,a),Bt!==4&&(Bt=2),Pa===null?Pa=[s]:Pa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=Pv(s,l,e);F0(s,h);break e;case 1:a=l;var y=s.type,v=s.stateNode;if((s.flags&128)===0&&(typeof y.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Ar===null||!Ar.has(v)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=Iv(s,a,e);F0(s,_);break e}}s=s.return}while(s!==null)}Jv(n)}catch(T){e=T,Ft===n&&n!==null&&(Ft=n=n.return);continue}break}while(!0)}function $v(){var t=tu.current;return tu.current=eu,t===null?eu:t}function Gp(){(Bt===0||Bt===3||Bt===2)&&(Bt=4),Wt===null||(fs&268435455)===0&&(mu&268435455)===0||xr(Wt,Zt)}function ru(t,e){var n=rt;rt|=2;var i=$v();(Wt!==t||Zt!==e)&&(Hi=null,as(t,e));do try{ow();break}catch(r){Yv(t,r)}while(!0);if(Tp(),rt=n,tu.current=i,Ft!==null)throw Error(ae(261));return Wt=null,Zt=0,Bt}function ow(){for(;Ft!==null;)Zv(Ft)}function aw(){for(;Ft!==null&&!NM();)Zv(Ft)}function Zv(t){var e=jv(t.alternate,t,Un);t.memoizedProps=t.pendingProps,e===null?Jv(t):Ft=e,kp.current=null}function Jv(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=QS(n,e,Un),n!==null){Ft=n;return}}else{if(n=ew(n,e),n!==null){n.flags&=32767,Ft=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Bt=6,Ft=null;return}}if(e=e.sibling,e!==null){Ft=e;return}Ft=e=t}while(e!==null);Bt===0&&(Bt=5)}function is(t,e,n){var i=ft,r=jn.transition;try{jn.transition=null,ft=1,lw(t,e,n,i)}finally{jn.transition=r,ft=i}return null}function lw(t,e,n,i){do mo();while(Mr!==null);if((rt&6)!==0)throw Error(ae(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ae(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(WM(t,s),t===Wt&&(Ft=Wt=null,Zt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Tc||(Tc=!0,Qv(Bc,function(){return mo(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=jn.transition,jn.transition=null;var o=ft;ft=1;var a=rt;rt|=4,kp.current=null,nw(t,n),Wv(n,t),PS(Ud),Vc=!!Nd,Ud=Nd=null,t.current=n,iw(n,t,r),UM(),rt=a,ft=o,jn.transition=s}else t.current=n;if(Tc&&(Tc=!1,Mr=t,iu=r),s=t.pendingLanes,s===0&&(Ar=null),kM(n.stateNode,i),An(t,Dt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(nu)throw nu=!1,t=tp,tp=null,t;return(iu&1)!==0&&t.tag!==0&&mo(),s=t.pendingLanes,(s&1)!==0?t===np?Ia++:(Ia=0,np=t):Ia=0,Nr(),null}function mo(){if(Mr!==null){var t=Py(iu),e=jn.transition,n=ft;try{if(jn.transition=null,ft=16>t?16:t,Mr===null)var i=!1;else{if(t=Mr,Mr=null,iu=0,(rt&6)!==0)throw Error(ae(331));var r=rt;for(rt|=4,Ce=t.current;Ce!==null;){var s=Ce,o=s.child;if((Ce.flags&16)!==0){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ce=c;Ce!==null;){var u=Ce;switch(u.tag){case 0:case 11:case 15:Ra(8,u,s)}var d=u.child;if(d!==null)d.return=u,Ce=d;else for(;Ce!==null;){u=Ce;var f=u.sibling,m=u.return;if(Vv(u),u===c){Ce=null;break}if(f!==null){f.return=m,Ce=f;break}Ce=m}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var p=x.sibling;x.sibling=null,x=p}while(x!==null)}}Ce=s}}if((s.subtreeFlags&2064)!==0&&o!==null)o.return=s,Ce=o;else e:for(;Ce!==null;){if(s=Ce,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:Ra(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ce=h;break e}Ce=s.return}}var y=t.current;for(Ce=y;Ce!==null;){o=Ce;var v=o.child;if((o.subtreeFlags&2064)!==0&&v!==null)v.return=o,Ce=v;else e:for(o=y;Ce!==null;){if(a=Ce,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:pu(9,a)}}catch(T){It(a,a.return,T)}if(a===o){Ce=null;break e}var _=a.sibling;if(_!==null){_.return=a.return,Ce=_;break e}Ce=a.return}}if(rt=r,Nr(),Li&&typeof Li.onPostCommitFiberRoot=="function")try{Li.onPostCommitFiberRoot(ou,t)}catch{}i=!0}return i}finally{ft=n,jn.transition=e}}return!1}function iy(t,e,n){e=Mo(n,e),e=Pv(t,e,1),t=br(t,e,1),e=yn(),t!==null&&(Za(t,1,e),An(t,e))}function It(t,e,n){if(t.tag===3)iy(t,t,n);else for(;e!==null;){if(e.tag===3){iy(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ar===null||!Ar.has(i))){t=Mo(n,t),t=Iv(e,t,1),e=br(e,t,1),t=yn(),e!==null&&(Za(e,1,t),An(e,t));break}}e=e.return}}function cw(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=yn(),t.pingedLanes|=t.suspendedLanes&n,Wt===t&&(Zt&n)===n&&(Bt===4||Bt===3&&(Zt&130023424)===Zt&&500>Dt()-zp?as(t,0):Bp|=n),An(t,e)}function Kv(t,e){e===0&&((t.mode&1)===0?e=1:(e=hc,hc<<=1,(hc&130023424)===0&&(hc=4194304)));var n=yn();t=Zi(t,e),t!==null&&(Za(t,e,n),An(t,n))}function uw(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Kv(t,n)}function hw(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ae(314))}i!==null&&i.delete(e),Kv(t,n)}var jv;jv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Tn.current)En=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return En=!1,jS(t,e,n);En=(t.flags&131072)!==0}else En=!1,Tt&&(e.flags&1048576)!==0&&nv(e,$c,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Lc(t,e),t=e.pendingProps;var r=yo(e,an.current);po(e,n),r=Dp(null,e,i,t,r,n);var s=Np();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,bn(i)?(s=!0,qc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Cp(e),r.updater=du,e.stateNode=r,r._reactInternals=e,Wd(e,i,t,n),e=Yd(null,e,i,!0,s,n)):(e.tag=0,Tt&&s&&Mp(e),gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Lc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=dw(i),t=di(i,t),r){case 0:e=qd(null,e,i,t,n);break e;case 1:e=Y0(null,e,i,t,n);break e;case 11:e=X0(null,e,i,t,n);break e;case 14:e=q0(null,e,i,di(i.type,t),n);break e}throw Error(ae(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:di(i,r),qd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:di(i,r),Y0(t,e,i,r,n);case 3:e:{if(Uv(e),t===null)throw Error(ae(387));i=e.pendingProps,s=e.memoizedState,r=s.element,lv(t,e),Kc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Mo(Error(ae(423)),e),e=$0(t,e,i,n,r);break e}else if(i!==r){r=Mo(Error(ae(424)),e),e=$0(t,e,i,n,r);break e}else for(Fn=Tr(e.stateNode.containerInfo.firstChild),On=e,Tt=!0,mi=null,n=ov(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(vo(),i===r){e=Ji(t,e,n);break e}gn(t,e,i,n)}e=e.child}return e;case 5:return cv(e),t===null&&Vd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Fd(i,r)?o=null:s!==null&&Fd(i,s)&&(e.flags|=32),Nv(t,e),gn(t,e,o,n),e.child;case 6:return t===null&&Vd(e),null;case 13:return Fv(t,e,n);case 4:return Rp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=xo(e,null,i,n):gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:di(i,r),X0(t,e,i,r,n);case 7:return gn(t,e,e.pendingProps,n),e.child;case 8:return gn(t,e,e.pendingProps.children,n),e.child;case 12:return gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,yt(Zc,i._currentValue),i._currentValue=o,s!==null)if(vi(s.value,o)){if(s.children===r.children&&!Tn.current){e=Ji(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=qi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Hd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ae(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Hd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,po(e,n),r=Qn(r),i=i(r),e.flags|=1,gn(t,e,i,n),e.child;case 14:return i=e.type,r=di(i,e.pendingProps),r=di(i.type,r),q0(t,e,i,r,n);case 15:return Lv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:di(i,r),Lc(t,e),e.tag=1,bn(i)?(t=!0,qc(e)):t=!1,po(e,n),Rv(e,i,r),Wd(e,i,r,n),Yd(null,e,i,!0,t,n);case 19:return Ov(t,e,n);case 22:return Dv(t,e,n)}throw Error(ae(156,e.tag))};function Qv(t,e){return by(t,e)}function fw(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,e,n,i){return new fw(t,e,n,i)}function Wp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function dw(t){if(typeof t=="function")return Wp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===cp)return 11;if(t===up)return 14}return 2}function Rr(t,e){var n=t.alternate;return n===null?(n=Kn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Uc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Wp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case js:return ls(n.children,r,s,e);case lp:o=8,r|=8;break;case pd:return t=Kn(12,n,e,r|2),t.elementType=pd,t.lanes=s,t;case md:return t=Kn(13,n,e,r),t.elementType=md,t.lanes=s,t;case gd:return t=Kn(19,n,e,r),t.elementType=gd,t.lanes=s,t;case cy:return gu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ay:o=10;break e;case ly:o=9;break e;case cp:o=11;break e;case up:o=14;break e;case gr:o=16,i=null;break e}throw Error(ae(130,t==null?t:typeof t,""))}return e=Kn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ls(t,e,n,i){return t=Kn(7,t,i,e),t.lanes=n,t}function gu(t,e,n,i){return t=Kn(22,t,i,e),t.elementType=cy,t.lanes=n,t.stateNode={isHidden:!1},t}function hd(t,e,n){return t=Kn(6,t,null,e),t.lanes=n,t}function fd(t,e,n){return e=Kn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function pw(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zf(0),this.expirationTimes=Zf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zf(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Xp(t,e,n,i,r,s,o,a,l){return t=new pw(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Kn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cp(s),t}function mw(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ks,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function ex(t){if(!t)return Ir;t=t._reactInternals;e:{if(ms(t)!==t||t.tag!==1)throw Error(ae(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(bn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ae(171))}if(t.tag===1){var n=t.type;if(bn(n))return ev(t,n,e)}return e}function tx(t,e,n,i,r,s,o,a,l){return t=Xp(n,i,!0,t,r,s,o,a,l),t.context=ex(null),n=t.current,i=yn(),r=Cr(n),s=qi(i,r),s.callback=e??null,br(n,s,r),t.current.lanes=r,Za(t,r,i),An(t,i),t}function yu(t,e,n,i){var r=e.current,s=yn(),o=Cr(r);return n=ex(n),e.context===null?e.context=n:e.pendingContext=n,e=qi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=br(r,e,o),t!==null&&(yi(t,r,o,s),Rc(t,r,o)),o}function su(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function ry(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function qp(t,e){ry(t,e),(t=t.alternate)&&ry(t,e)}function gw(){return null}var nx=typeof reportError=="function"?reportError:function(t){console.error(t)};function Yp(t){this._internalRoot=t}vu.prototype.render=Yp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ae(409));yu(t,e,null,null)};vu.prototype.unmount=Yp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ds(function(){yu(null,t,null,null)}),e[$i]=null}};function vu(t){this._internalRoot=t}vu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Dy();t={blockedOn:null,target:t,priority:e};for(var n=0;n<vr.length&&e!==0&&e<vr[n].priority;n++);vr.splice(n,0,t),n===0&&Uy(t)}};function $p(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function xu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function sy(){}function yw(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=su(o);s.call(c)}}var o=tx(e,i,t,0,null,!1,!1,"",sy);return t._reactRootContainer=o,t[$i]=o.current,za(t.nodeType===8?t.parentNode:t),ds(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=su(l);a.call(c)}}var l=Xp(t,0,!1,null,null,!1,!1,"",sy);return t._reactRootContainer=l,t[$i]=l.current,za(t.nodeType===8?t.parentNode:t),ds(function(){yu(e,l,n,i)}),l}function _u(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=su(o);a.call(l)}}yu(e,o,t,r)}else o=yw(n,e,t,r,i);return su(o)}Iy=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ma(e.pendingLanes);n!==0&&(dp(e,n|1),An(e,Dt()),(rt&6)===0&&(So=Dt()+500,Nr()))}break;case 13:ds(function(){var i=Zi(t,1);if(i!==null){var r=yn();yi(i,t,1,r)}}),qp(t,1)}};pp=function(t){if(t.tag===13){var e=Zi(t,134217728);if(e!==null){var n=yn();yi(e,t,134217728,n)}qp(t,134217728)}};Ly=function(t){if(t.tag===13){var e=Cr(t),n=Zi(t,e);if(n!==null){var i=yn();yi(n,t,e,i)}qp(t,e)}};Dy=function(){return ft};Ny=function(t,e){var n=ft;try{return ft=t,e()}finally{ft=n}};bd=function(t,e,n){switch(e){case"input":if(xd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=uu(i);if(!r)throw Error(ae(90));hy(i),xd(i,r)}}}break;case"textarea":dy(t,n);break;case"select":e=n.value,e!=null&&co(t,!!n.multiple,e,!1)}};_y=Vp;My=ds;var vw={usingClientEntryPoint:!1,Events:[Ka,no,uu,vy,xy,Vp]},ya={findFiberByHostInstance:rs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},xw={bundleType:ya.bundleType,version:ya.version,rendererPackageName:ya.rendererPackageName,rendererConfig:ya.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ki.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Ey(t),t===null?null:t.stateNode},findFiberByHostInstance:ya.findFiberByHostInstance||gw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(va=__REACT_DEVTOOLS_GLOBAL_HOOK__,!va.isDisabled&&va.supportsFiber))try{ou=va.inject(xw),Li=va}catch{}var va;zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vw;zn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$p(e))throw Error(ae(200));return mw(t,e,null,n)};zn.createRoot=function(t,e){if(!$p(t))throw Error(ae(299));var n=!1,i="",r=nx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Xp(t,1,!1,null,null,n,!1,i,r),t[$i]=e.current,za(t.nodeType===8?t.parentNode:t),new Yp(e)};zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ae(188)):(t=Object.keys(t).join(","),Error(ae(268,t)));return t=Ey(e),t=t===null?null:t.stateNode,t};zn.flushSync=function(t){return ds(t)};zn.hydrate=function(t,e,n){if(!xu(e))throw Error(ae(200));return _u(null,t,e,!0,n)};zn.hydrateRoot=function(t,e,n){if(!$p(t))throw Error(ae(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=nx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=tx(e,null,t,1,n??null,r,!1,s,o),t[$i]=e.current,za(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new vu(e)};zn.render=function(t,e,n){if(!xu(e))throw Error(ae(200));return _u(null,t,e,!1,n)};zn.unmountComponentAtNode=function(t){if(!xu(t))throw Error(ae(40));return t._reactRootContainer?(ds(function(){_u(null,null,t,!1,function(){t._reactRootContainer=null,t[$i]=null})}),!0):!1};zn.unstable_batchedUpdates=Vp;zn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!xu(n))throw Error(ae(200));if(t==null||t._reactInternals===void 0)throw Error(ae(38));return _u(t,e,n,!1,i)};zn.version="18.3.1-next-f1338f8080-20240426"});var Zp=es((C2,sx)=>{"use strict";function rx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rx)}catch(t){console.error(t)}}rx(),sx.exports=ix()});var ax=es(Jp=>{"use strict";var ox=Zp();Jp.createRoot=ox.createRoot,Jp.hydrateRoot=ox.hydrateRoot;var R2});var ue=qs($s()),q1=qs(Zp()),Y1=qs(ax());/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Dx=0,Pm=1,Nx=2;var Im=1,Ux=2,ki=3,rr=0,_n=1,jt=2,ur=0,Ss=1,Pl=2,Lm=3,Dm=4,_h=5,Gr=100,Fx=101,Ox=102,kx=103,Bx=104,zx=200,qo=201,Vx=202,Hx=203,Wu=204,zo=205,Gx=206,Wx=207,Xx=208,qx=209,Yx=210,$x=211,Zx=212,Jx=213,Kx=214,Mh=0,Sh=1,wh=2,ws=3,Eh=4,Th=5,bh=6,Ah=7,Ch=0,jx=1,Qx=2,hr=0,e_=1,t_=2,n_=3,i_=4,r_=5,s_=6,o_=7;var Nm=300,Is=301,Ls=302,Rh=303,Ph=304,Il=306,Xu=1e3,Hr=1001,qu=1002,Rn=1003,a_=1004;var Ll=1005;var Si=1006,Ih=1007;var $r=1008;var Bi=1009,Um=1010,Fm=1011,Yo=1012,Lh=1013,Zr=1014,Ti=1015,$o=1016,Dh=1017,Nh=1018,Ds=1020,Om=35902,km=1021,Bm=1022,ri=1023,zm=1024,Vm=1025,Ms=1026,Es=1027,Uh=1028,Fh=1029,Hm=1030,Oh=1031;var kh=1033,Dl=33776,Nl=33777,Ul=33778,Fl=33779,Bh=35840,zh=35841,Vh=35842,Hh=35843,Gh=36196,Wh=37492,Xh=37496,qh=37808,Yh=37809,$h=37810,Zh=37811,Jh=37812,Kh=37813,jh=37814,Qh=37815,ef=37816,tf=37817,nf=37818,rf=37819,sf=37820,of=37821,Ol=36492,af=36494,lf=36495,Gm=36283,cf=36284,uf=36285,hf=36286;var cl=2300,Yu=2301,Gu=2302,Mm=2400,Sm=2401,wm=2402;var l_=3200,c_=3201;var Wm=0,u_=1,fr="",Gn="srgb",Ts="srgb-linear",ul="linear",dt="srgb";var _s=7680;var Em=519,h_=512,f_=513,d_=514,Xm=515,p_=516,m_=517,g_=518,y_=519,Tm=35044;var qm="300 es",Ui=2e3,hl=2001,sr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lx=1234567,sl=Math.PI/180,Vo=180/Math.PI;function Zo(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[t&255]+ln[t>>8&255]+ln[t>>16&255]+ln[t>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[n&63|128]+ln[n>>8&255]+"-"+ln[n>>16&255]+ln[n>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Qe(t,e,n){return Math.max(e,Math.min(n,t))}function Ym(t,e){return(t%e+e)%e}function _w(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function Mw(t,e,n){return t!==e?(n-t)/(e-t):0}function ol(t,e,n){return(1-n)*t+n*e}function Sw(t,e,n,i){return ol(t,e,1-Math.exp(-n*i))}function ww(t,e=1){return e-Math.abs(Ym(t,e*2)-e)}function Ew(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Tw(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function bw(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Aw(t,e){return t+Math.random()*(e-t)}function Cw(t){return t*(.5-Math.random())}function Rw(t){t!==void 0&&(lx=t);let e=lx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pw(t){return t*sl}function Iw(t){return t*Vo}function Lw(t){return(t&t-1)===0&&t!==0}function Dw(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Nw(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Uw(t,e,n,i,r){let s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),m=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":t.set(a*u,l*d,l*f,a*c);break;case"YZY":t.set(l*f,a*u,l*d,a*c);break;case"ZXZ":t.set(l*d,l*f,a*u,a*c);break;case"XZX":t.set(a*u,l*g,l*m,a*c);break;case"YXY":t.set(l*m,a*u,l*g,a*c);break;case"ZYZ":t.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ko(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function xn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var bi={DEG2RAD:sl,RAD2DEG:Vo,generateUUID:Zo,clamp:Qe,euclideanModulo:Ym,mapLinear:_w,inverseLerp:Mw,lerp:ol,damp:Sw,pingpong:ww,smoothstep:Ew,smootherstep:Tw,randInt:bw,randFloat:Aw,randFloatSpread:Cw,seededRandom:Rw,degToRad:Pw,radToDeg:Iw,isPowerOfTwo:Lw,ceilPowerOfTwo:Dw,floorPowerOfTwo:Nw,setQuaternionFromProperEuler:Uw,normalize:xn,denormalize:ko},Oe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class t{constructor(e,n,i,r,s,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],m=i[5],g=i[8],x=r[0],p=r[3],h=r[6],y=r[1],v=r[4],_=r[7],T=r[2],b=r[5],A=r[8];return s[0]=o*x+a*y+l*T,s[3]=o*p+a*v+l*b,s[6]=o*h+a*_+l*A,s[1]=c*x+u*y+d*T,s[4]=c*p+u*v+d*b,s[7]=c*h+u*_+d*A,s[2]=f*x+m*y+g*T,s[5]=f*p+m*v+g*b,s[8]=f*h+m*_+g*A,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,m=c*s-o*l,g=n*d+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=m*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Kp.makeScale(e,n)),this}rotate(e){return this.premultiply(Kp.makeRotation(-e)),this}translate(e,n){return this.premultiply(Kp.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kp=new Ye;function $m(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function fl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function v_(){let t=fl("canvas");return t.style.display="block",t}var cx={};function Ns(t){t in cx||(cx[t]=!0,console.warn(t))}function x_(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function __(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function M_(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ux=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hx=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fw(){let t={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=Bo(r.r),r.g=Bo(r.g),r.b=Bo(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fr?ul:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ts]:{primaries:e,whitePoint:i,transfer:ul,toXYZ:ux,fromXYZ:hx,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:ux,fromXYZ:hx,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),t}var st=Fw();function ir(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Bo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var To,$u=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{To===void 0&&(To=fl("canvas")),To.width=e.width,To.height=e.height;let i=To.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=To}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=fl("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ir(n[i]/255)*255):n[i]=ir(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ow=0,dl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ow++}),this.uuid=Zo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(jp(r[o].image)):s.push(jp(r[o]))}else s=jp(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function jp(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?$u.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kw=0,Pn=class t extends sr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Hr,r=Hr,s=Si,o=$r,a=ri,l=Bi,c=t.DEFAULT_ANISOTROPY,u=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kw++}),this.uuid=Zo(),this.name="",this.source=new dl(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xu:e.x=e.x-Math.floor(e.x);break;case Hr:e.x=e.x<0?0:1;break;case qu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xu:e.y=e.y-Math.floor(e.y);break;case Hr:e.y=e.y<0?0:1;break;case qu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Nm;Pn.DEFAULT_ANISOTROPY=1;var Mt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],g=l[9],x=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,_=(m+1)/2,T=(h+1)/2,b=(u+f)/4,A=(d+x)/4,R=(g+p)/4;return v>_&&v>T?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=b/i,s=A/i):_>T?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=b/r,s=R/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=R/s),this.set(i,r,s,n),this}let y=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this.w=Qe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this.w=Qe(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zu=class extends sr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Mt(0,0,e,n),this.scissorTest=!1,this.viewport=new Mt(0,0,e,n);let r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Pn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new dl(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends Zu{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},pl=class extends Pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ju=class extends Pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d;return}if(a===1){e[n+0]=f,e[n+1]=m,e[n+2]=g,e[n+3]=x;return}if(d!==x||l!==f||c!==m||u!==g){let p=1-a,h=l*f+c*m+u*g+d*x,y=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){let T=Math.sqrt(v),b=Math.atan2(T,h*y);p=Math.sin(p*b)/T,a=Math.sin(a*b)/T}let _=a*y;if(l=l*p+f*_,c=c*p+m*_,u=u*p+g*_,d=d*p+x*_,p===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],m=s[o+2],g=s[o+3];return e[n]=a*g+u*d+l*m-c*f,e[n+1]=l*g+u*f+c*d-a*m,e[n+2]=c*g+u*m+a*f-l*d,e[n+3]=u*g-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"YZX":this._x=f*u*d+c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d-f*m*g;break;case"XZY":this._x=f*u*d-c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],d=n[10],f=i+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-n)*u)/c,f=Math.sin(n*u)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(fx.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(fx.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),d=2*(s*i-o*n);return this.x=n+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qp.copy(this).projectOnVector(e),this.sub(Qp)}reflect(e){return this.sub(Qp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qp=new O,fx=new wi,Oi=class{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(xi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(xi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=xi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(s,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mu.copy(i.boundingBox)),Mu.applyMatrix4(e.matrixWorld),this.union(Mu)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),Su.subVectors(this.max,Qa),bo.subVectors(e.a,Qa),Ao.subVectors(e.b,Qa),Co.subVectors(e.c,Qa),Ur.subVectors(Ao,bo),Fr.subVectors(Co,Ao),gs.subVectors(bo,Co);let n=[0,-Ur.z,Ur.y,0,-Fr.z,Fr.y,0,-gs.z,gs.y,Ur.z,0,-Ur.x,Fr.z,0,-Fr.x,gs.z,0,-gs.x,-Ur.y,Ur.x,0,-Fr.y,Fr.x,0,-gs.y,gs.x,0];return!em(n,bo,Ao,Co,Su)||(n=[1,0,0,0,1,0,0,0,1],!em(n,bo,Ao,Co,Su))?!1:(wu.crossVectors(Ur,Fr),n=[wu.x,wu.y,wu.z],em(n,bo,Ao,Co,Su))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ji=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,Mu=new Oi,bo=new O,Ao=new O,Co=new O,Ur=new O,Fr=new O,gs=new O,Qa=new O,Su=new O,wu=new O,ys=new O;function em(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){ys.fromArray(t,s);let a=r.x*Math.abs(ys.x)+r.y*Math.abs(ys.y)+r.z*Math.abs(ys.z),l=e.dot(ys),c=n.dot(ys),u=i.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bw=new Oi,el=new O,tm=new O,or=class{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Bw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;el.subVectors(e,this.center);let n=el.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(el,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(el.copy(e.center).add(tm)),this.expandByPoint(el.copy(e.center).sub(tm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qi=new O,nm=new O,Eu=new O,Or=new O,im=new O,Tu=new O,rm=new O,ml=class{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Qi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,n),Qi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){nm.copy(e).add(n).multiplyScalar(.5),Eu.copy(n).sub(e).normalize(),Or.copy(this.origin).sub(nm);let s=e.distanceTo(n)*.5,o=-this.direction.dot(Eu),a=Or.dot(this.direction),l=-Or.dot(Eu),c=Or.lengthSq(),u=Math.abs(1-o*o),d,f,m,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let x=1/u;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(nm).addScaledVector(Eu,f),m}intersectSphere(e,n){Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,n,i,r,s){im.subVectors(n,e),Tu.subVectors(i,e),rm.crossVectors(im,Tu);let o=this.direction.dot(rm),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Or.subVectors(this.origin,e);let l=a*this.direction.dot(Tu.crossVectors(Or,Tu));if(l<0)return null;let c=a*this.direction.dot(im.cross(Or));if(c<0||l+c>o)return null;let u=-a*Or.dot(rm);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class t{constructor(e,n,i,r,s,o,a,l,c,u,d,f,m,g,x,p){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,d,f,m,g,x,p)}set(e,n,i,r,s,o,a,l,c,u,d,f,m,g,x,p){let h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=g,h[11]=x,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Ro.setFromMatrixColumn(e,0).length(),s=1/Ro.setFromMatrixColumn(e,1).length(),o=1/Ro.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,m=o*d,g=a*u,x=a*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=m+g*c,n[5]=f-x*c,n[9]=-a*l,n[2]=x-f*c,n[6]=g+m*c,n[10]=o*l}else if(e.order==="YXZ"){let f=l*u,m=l*d,g=c*u,x=c*d;n[0]=f+x*a,n[4]=g*a-m,n[8]=o*c,n[1]=o*d,n[5]=o*u,n[9]=-a,n[2]=m*a-g,n[6]=x+f*a,n[10]=o*l}else if(e.order==="ZXY"){let f=l*u,m=l*d,g=c*u,x=c*d;n[0]=f-x*a,n[4]=-o*d,n[8]=g+m*a,n[1]=m+g*a,n[5]=o*u,n[9]=x-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let f=o*u,m=o*d,g=a*u,x=a*d;n[0]=l*u,n[4]=g*c-m,n[8]=f*c+x,n[1]=l*d,n[5]=x*c+f,n[9]=m*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,g=a*l,x=a*c;n[0]=l*u,n[4]=x-f*d,n[8]=g*d+m,n[1]=d,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=m*d+g,n[10]=f-x*d}else if(e.order==="XZY"){let f=o*l,m=o*c,g=a*l,x=a*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=f*d+x,n[5]=o*u,n[9]=m*d-g,n[2]=g*d-m,n[6]=a*u,n[10]=x*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zw,e,Vw)}lookAt(e,n,i){let r=this.elements;return Vn.subVectors(e,n),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),kr.crossVectors(i,Vn),kr.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),kr.crossVectors(i,Vn)),kr.normalize(),bu.crossVectors(Vn,kr),r[0]=kr.x,r[4]=bu.x,r[8]=Vn.x,r[1]=kr.y,r[5]=bu.y,r[9]=Vn.y,r[2]=kr.z,r[6]=bu.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],h=i[14],y=i[3],v=i[7],_=i[11],T=i[15],b=r[0],A=r[4],R=r[8],w=r[12],M=r[1],C=r[5],L=r[9],N=r[13],U=r[2],I=r[6],z=r[10],Y=r[14],H=r[3],te=r[7],J=r[11],de=r[15];return s[0]=o*b+a*M+l*U+c*H,s[4]=o*A+a*C+l*I+c*te,s[8]=o*R+a*L+l*z+c*J,s[12]=o*w+a*N+l*Y+c*de,s[1]=u*b+d*M+f*U+m*H,s[5]=u*A+d*C+f*I+m*te,s[9]=u*R+d*L+f*z+m*J,s[13]=u*w+d*N+f*Y+m*de,s[2]=g*b+x*M+p*U+h*H,s[6]=g*A+x*C+p*I+h*te,s[10]=g*R+x*L+p*z+h*J,s[14]=g*w+x*N+p*Y+h*de,s[3]=y*b+v*M+_*U+T*H,s[7]=y*A+v*C+_*I+T*te,s[11]=y*R+v*L+_*z+T*J,s[15]=y*w+v*N+_*Y+T*de,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],x=e[7],p=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*m-i*l*m)+x*(+n*l*m-n*c*f+s*o*f-r*o*m+r*c*u-s*l*u)+p*(+n*c*d-n*a*m-s*o*d+i*o*m+s*a*u-i*c*u)+h*(-r*a*u-n*l*d+n*a*f+r*o*d-i*o*f+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],x=e[13],p=e[14],h=e[15],y=d*p*c-x*f*c+x*l*m-a*p*m-d*l*h+a*f*h,v=g*f*c-u*p*c-g*l*m+o*p*m+u*l*h-o*f*h,_=u*x*c-g*d*c+g*a*m-o*x*m-u*a*h+o*d*h,T=g*d*l-u*x*l-g*a*f+o*x*f+u*a*p-o*d*p,b=n*y+i*v+r*_+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=y*A,e[1]=(x*f*s-d*p*s-x*r*m+i*p*m+d*r*h-i*f*h)*A,e[2]=(a*p*s-x*l*s+x*r*c-i*p*c-a*r*h+i*l*h)*A,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*m-i*l*m)*A,e[4]=v*A,e[5]=(u*p*s-g*f*s+g*r*m-n*p*m-u*r*h+n*f*h)*A,e[6]=(g*l*s-o*p*s-g*r*c+n*p*c+o*r*h-n*l*h)*A,e[7]=(o*f*s-u*l*s+u*r*c-n*f*c-o*r*m+n*l*m)*A,e[8]=_*A,e[9]=(g*d*s-u*x*s-g*i*m+n*x*m+u*i*h-n*d*h)*A,e[10]=(o*x*s-g*a*s+g*i*c-n*x*c-o*i*h+n*a*h)*A,e[11]=(u*a*s-o*d*s-u*i*c+n*d*c+o*i*m-n*a*m)*A,e[12]=T*A,e[13]=(u*x*r-g*d*r+g*i*f-n*x*f-u*i*p+n*d*p)*A,e[14]=(g*a*r-o*x*r-g*i*l+n*x*l+o*i*p-n*a*p)*A,e[15]=(o*d*r-u*a*r+u*i*l-n*d*l-o*i*f+n*a*f)*A,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,d=a+a,f=s*c,m=s*u,g=s*d,x=o*u,p=o*d,h=a*d,y=l*c,v=l*u,_=l*d,T=i.x,b=i.y,A=i.z;return r[0]=(1-(x+h))*T,r[1]=(m+_)*T,r[2]=(g-v)*T,r[3]=0,r[4]=(m-_)*b,r[5]=(1-(f+h))*b,r[6]=(p+y)*b,r[7]=0,r[8]=(g+v)*A,r[9]=(p-y)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=Ro.set(r[0],r[1],r[2]).length(),o=Ro.set(r[4],r[5],r[6]).length(),a=Ro.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_i.copy(this);let c=1/s,u=1/o,d=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,n.setFromRotationMatrix(_i),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Ui){let l=this.elements,c=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),m,g;if(a===Ui)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===hl)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ui){let l=this.elements,c=1/(n-e),u=1/(i-r),d=1/(o-s),f=(n+e)*c,m=(i+r)*u,g,x;if(a===Ui)g=(o+s)*d,x=-2*d;else if(a===hl)g=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Ro=new O,_i=new et,zw=new O(0,0,0),Vw=new O(1,1,1),kr=new O,bu=new O,Vn=new O,dx=new et,px=new wi,Ei=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return dx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dx,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return px.setFromEuler(this),this.setFromQuaternion(px,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var gl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hw=0,mx=new O,Po=new wi,er=new et,Au=new O,tl=new O,Gw=new O,Ww=new wi,gx=new O(1,0,0),yx=new O(0,1,0),vx=new O(0,0,1),xx={type:"added"},Xw={type:"removed"},Io={type:"childadded",child:null},sm={type:"childremoved",child:null},Kt=class t extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hw++}),this.uuid=Zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new O,n=new Ei,i=new wi,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new et},normalMatrix:{value:new Ye}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Po.setFromAxisAngle(e,n),this.quaternion.multiply(Po),this}rotateOnWorldAxis(e,n){return Po.setFromAxisAngle(e,n),this.quaternion.premultiply(Po),this}rotateX(e){return this.rotateOnAxis(gx,e)}rotateY(e){return this.rotateOnAxis(yx,e)}rotateZ(e){return this.rotateOnAxis(vx,e)}translateOnAxis(e,n){return mx.copy(e).applyQuaternion(this.quaternion),this.position.add(mx.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(gx,e)}translateY(e){return this.translateOnAxis(yx,e)}translateZ(e){return this.translateOnAxis(vx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Au.copy(e):Au.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(tl,Au,this.up):er.lookAt(Au,tl,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),Po.setFromRotationMatrix(er),this.quaternion.premultiply(Po.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xx),Io.child=e,this.dispatchEvent(Io),Io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Xw),sm.child=e,this.dispatchEvent(sm),sm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xx),Io.child=e,this.dispatchEvent(Io),Io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,e,Gw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,Ww,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Kt.DEFAULT_UP=new O(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new O,tr=new O,om=new O,nr=new O,Lo=new O,Do=new O,_x=new O,am=new O,lm=new O,cm=new O,um=new Mt,hm=new Mt,fm=new Mt,Vr=class t{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Mi.subVectors(e,n),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Mi.subVectors(r,n),tr.subVectors(i,n),om.subVectors(e,n);let o=Mi.dot(Mi),a=Mi.dot(tr),l=Mi.dot(om),c=tr.dot(tr),u=tr.dot(om),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,m=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-m-g,g,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nr.x),l.addScaledVector(o,nr.y),l.addScaledVector(a,nr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return um.setScalar(0),hm.setScalar(0),fm.setScalar(0),um.fromBufferAttribute(e,n),hm.fromBufferAttribute(e,i),fm.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(um,s.x),o.addScaledVector(hm,s.y),o.addScaledVector(fm,s.z),o}static isFrontFacing(e,n,i,r){return Mi.subVectors(i,n),tr.subVectors(e,n),Mi.cross(tr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Mi.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,o,a;Lo.subVectors(r,i),Do.subVectors(s,i),am.subVectors(e,i);let l=Lo.dot(am),c=Do.dot(am);if(l<=0&&c<=0)return n.copy(i);lm.subVectors(e,r);let u=Lo.dot(lm),d=Do.dot(lm);if(u>=0&&d<=u)return n.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(Lo,o);cm.subVectors(e,s);let m=Lo.dot(cm),g=Do.dot(cm);if(g>=0&&m<=g)return n.copy(s);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(Do,a);let p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return _x.subVectors(s,r),a=(d-u)/(d-u+(m-g)),n.copy(r).addScaledVector(_x,a);let h=1/(p+x+f);return o=x*h,a=f*h,n.copy(i).addScaledVector(Lo,o).addScaledVector(Do,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},S_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},Cu={h:0,s:0,l:0};function dm(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ge=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=st.workingColorSpace){return this.r=e,this.g=n,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=st.workingColorSpace){if(e=Ym(e,1),n=Qe(n,0,1),i=Qe(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=dm(o,s,e+1/3),this.g=dm(o,s,e),this.b=dm(o,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,n=Gn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Gn){let i=S_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Bo(e.r),this.g=Bo(e.g),this.b=Bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return st.fromWorkingColorSpace(cn.copy(this),e),Math.round(Qe(cn.r*255,0,255))*65536+Math.round(Qe(cn.g*255,0,255))*256+Math.round(Qe(cn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=st.workingColorSpace){st.fromWorkingColorSpace(cn.copy(this),n);let i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=st.workingColorSpace){return st.fromWorkingColorSpace(cn.copy(this),n),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Gn){st.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,i=cn.g,r=cn.b;return e!==Gn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Br),this.setHSL(Br.h+e,Br.s+n,Br.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Br),e.getHSL(Cu);let i=ol(Br.h,Cu.h,n),r=ol(Br.s,Cu.s,n),s=ol(Br.l,Cu.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ge;Ge.NAMES=S_;var qw=0,ar=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qw++}),this.uuid=Zo(),this.name="",this.type="Material",this.blending=Ss,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=zo,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(i.blending=this.blending),this.side!==rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wu&&(i.blendSrc=this.blendSrc),this.blendDst!==zo&&(i.blendDst=this.blendDst),this.blendEquation!==Gr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Em&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wn=class extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new O,Ru=new Oe,un=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Tm,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ru.fromBufferAttribute(this,n),Ru.applyMatrix3(e),this.setXY(n,Ru.x,Ru.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix3(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix4(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyNormalMatrix(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.transformDirection(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ko(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=xn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ko(n,this.array)),n}setX(e,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ko(n,this.array)),n}setY(e,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ko(n,this.array)),n}setZ(e,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ko(n,this.array)),n}setW(e,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=xn(n,this.array),i=xn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=xn(n,this.array),i=xn(i,this.array),r=xn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=xn(n,this.array),i=xn(i,this.array),r=xn(r,this.array),s=xn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tm&&(e.usage=this.usage),e}};var yl=class extends un{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var vl=class extends un{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Ze=class extends un{constructor(e,n,i){super(new Float32Array(e),n,i)}},Yw=0,ti=new et,pm=new Kt,No=new O,Hn=new Oi,nl=new Oi,Xt=new O,St=class t extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yw++}),this.uuid=Zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($m(e)?vl:yl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,n,i){return ti.makeTranslation(e,n,i),this.applyMatrix4(ti),this}scale(e,n,i){return ti.makeScale(e,n,i),this.applyMatrix4(ti),this}lookAt(e){return pm.lookAt(e),pm.updateMatrix(),this.applyMatrix4(pm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];nl.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Hn.min,nl.min),Hn.expandByPoint(Xt),Xt.addVectors(Hn.max,nl.max),Hn.expandByPoint(Xt)):(Hn.expandByPoint(nl.min),Hn.expandByPoint(nl.max))}Hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xt.fromBufferAttribute(a,c),l&&(No.fromBufferAttribute(e,c),Xt.add(No)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new O,l[R]=new O;let c=new O,u=new O,d=new O,f=new Oe,m=new Oe,g=new Oe,x=new O,p=new O;function h(R,w,M){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,M),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),u.sub(c),d.sub(c),m.sub(f),g.sub(f);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(C),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(x),a[w].add(x),a[M].add(x),l[R].add(p),l[w].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,w=y.length;R<w;++R){let M=y[R],C=M.start,L=M.count;for(let N=C,U=C+L;N<U;N+=3)h(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new O,_=new O,T=new O,b=new O;function A(R){T.fromBufferAttribute(r,R),b.copy(T);let w=a[R];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),_.crossVectors(b,w);let C=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,w=y.length;R<w;++R){let M=y[R],C=M.start,L=M.count;for(let N=C,U=C+L;N<U;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,d=new O;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,p),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=n.count;f<m;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Xt.fromBufferAttribute(e,n),Xt.normalize(),e.setXYZ(n,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let h=0;h<u;h++)f[g++]=c[m++]}return new un(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],m=e(f,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mx=new et,vs=new ml,Pu=new or,Sx=new O,Iu=new O,Lu=new O,Du=new O,mm=new O,Nu=new O,wx=new O,Uu=new O,bt=class extends Kt{constructor(e=new St,n=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Nu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(mm.fromBufferAttribute(d,e),o?Nu.addScaledVector(mm,u):Nu.addScaledVector(mm.sub(n),u))}n.add(Nu)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pu.copy(i.boundingSphere),Pu.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(Pu.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Pu,Sx)===null||vs.origin.distanceToSquared(Sx)>(e.far-e.near)**2))&&(Mx.copy(s).invert(),vs.copy(e.ray).applyMatrix4(Mx),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,vs)))}_computeIntersections(e,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],h=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,T=v;_<T;_+=3){let b=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);r=Fu(this,h,e,i,c,u,d,b,A,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,h=x;p<h;p+=3){let y=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);r=Fu(this,o,e,i,c,u,d,y,v,_),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],h=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,T=v;_<T;_+=3){let b=_,A=_+1,R=_+2;r=Fu(this,h,e,i,c,u,d,b,A,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,h=x;p<h;p+=3){let y=p,v=p+1,_=p+2;r=Fu(this,o,e,i,c,u,d,y,v,_),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}};function $w(t,e,n,i,r,s,o,a){let l;if(e.side===_n?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===rr,a),l===null)return null;Uu.copy(a),Uu.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Uu);return c<n.near||c>n.far?null:{distance:c,point:Uu.clone(),object:t}}function Fu(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Iu),t.getVertexPosition(l,Lu),t.getVertexPosition(c,Du);let u=$w(t,e,n,i,Iu,Lu,Du,wx);if(u){let d=new O;Vr.getBarycoord(wx,Iu,Lu,Du,d),r&&(u.uv=Vr.getInterpolatedAttribute(r,a,l,c,d,new Oe)),s&&(u.uv1=Vr.getInterpolatedAttribute(s,a,l,c,d,new Oe)),o&&(u.normal=Vr.getInterpolatedAttribute(o,a,l,c,d,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Vr.getNormal(Iu,Lu,Du,f.normal),u.face=f,u.barycoord=d}return u}var Wr=class t extends St{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,m=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(d,2));function g(x,p,h,y,v,_,T,b,A,R,w){let M=_/A,C=T/R,L=_/2,N=T/2,U=b/2,I=A+1,z=R+1,Y=0,H=0,te=new O;for(let J=0;J<z;J++){let de=J*C-N;for(let we=0;we<I;we++){let oe=we*M-L;te[x]=oe*y,te[p]=de*v,te[h]=U,c.push(te.x,te.y,te.z),te[x]=0,te[p]=0,te[h]=b>0?1:-1,u.push(te.x,te.y,te.z),d.push(we/A),d.push(1-J/R),Y+=1}}for(let J=0;J<R;J++)for(let de=0;de<A;de++){let we=f+de+I*J,oe=f+de+I*(J+1),B=f+(de+1)+I*(J+1),K=f+(de+1)+I*J;l.push(we,oe,K),l.push(oe,B,K),H+=6}a.addGroup(m,H,w),m+=H,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Us(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function fn(t){let e={};for(let n=0;n<t.length;n++){let i=Us(t[n]);for(let r in i)e[r]=i[r]}return e}function Zw(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Zm(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var w_={clone:Us,merge:fn},Jw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jw,this.fragmentShader=Kw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=Zw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},xl=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Ui}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zr=new O,Ex=new Oe,Tx=new Oe,Cn=class extends xl{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,n){return this.getViewBounds(e,Ex,Tx),n.subVectors(Tx,Ex)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(sl*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Uo=-90,Fo=1,Ku=class extends Kt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cn(Uo,Fo,e,n);r.layers=this.layers,this.add(r);let s=new Cn(Uo,Fo,e,n);s.layers=this.layers,this.add(s);let o=new Cn(Uo,Fo,e,n);o.layers=this.layers,this.add(o);let a=new Cn(Uo,Fo,e,n);a.layers=this.layers,this.add(a);let l=new Cn(Uo,Fo,e,n);l.layers=this.layers,this.add(l);let c=new Cn(Uo,Fo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_l=class extends Pn{constructor(e,n,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],n=n!==void 0?n:Is,super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ju=class extends Fi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _l(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Si}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Wr(5,5,5),s=new zt({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ur});s.uniforms.tEquirect.value=n;let o=new bt(r,s),a=n.minFilter;return n.minFilter===$r&&(n.minFilter=Si),new Ku(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}};var Ml=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Qu=class extends Pn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=Rn,u=Rn,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ho=class extends un{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oo=new et,bx=new et,Ou=[],Ax=new Oi,jw=new et,il=new bt,rl=new or,lr=class extends bt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jw)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Oo),Ax.copy(e.boundingBox).applyMatrix4(Oo),this.boundingBox.union(Ax)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Oo),rl.copy(e.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(rl)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(il.geometry=this.geometry,il.material=this.material,il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(i),e.ray.intersectsSphere(rl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Oo),bx.multiplyMatrices(i,Oo),il.matrixWorld=bx,il.raycast(e,Ou);for(let o=0,a=Ou.length;o<a;o++){let l=Ou[o];l.instanceId=s,l.object=this,n.push(l)}Ou.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qu(new Float32Array(r*this.count),r,this.count,Uh,Ti));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},gm=new O,Qw=new O,eE=new Ye,Ni=class{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=gm.subVectors(i,n).cross(Qw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(gm),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||eE.getNormalMatrix(e),r=this.coplanarPoint(gm).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new or,ku=new O,Go=class{constructor(e=new Ni,n=new Ni,i=new Ni,r=new Ni,s=new Ni,o=new Ni){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ui){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],x=r[10],p=r[11],h=r[12],y=r[13],v=r[14],_=r[15];if(i[0].setComponents(l-s,f-c,p-m,_-h).normalize(),i[1].setComponents(l+s,f+c,p+m,_+h).normalize(),i[2].setComponents(l+o,f+u,p+g,_+y).normalize(),i[3].setComponents(l-o,f-u,p-g,_-y).normalize(),i[4].setComponents(l-a,f-d,p-x,_-v).normalize(),n===Ui)i[5].setComponents(l+a,f+d,p+x,_+v).normalize();else if(n===hl)i[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){return xs.center.set(0,0,0),xs.radius=.7071067811865476,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(ku.x=r.normal.x>0?e.max.x:e.min.x,ku.y=r.normal.y>0?e.max.y:e.min.y,ku.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ku)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eh=class extends ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cx=new et,bm=new ml,Bu=new or,zu=new O,bs=class extends Kt{constructor(e=new St,n=new eh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bu.copy(i.boundingSphere),Bu.applyMatrix4(r),Bu.radius+=s,e.ray.intersectsSphere(Bu)===!1)return;Cx.copy(r).invert(),bm.copy(e.ray).applyMatrix4(Cx);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=f,x=m;g<x;g++){let p=c.getX(g);zu.fromBufferAttribute(d,p),Rx(zu,p,l,r,e,n,this)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=f,x=m;g<x;g++)zu.fromBufferAttribute(d,g),Rx(zu,g,l,r,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Rx(t,e,n,i,r,s,o){let a=bm.distanceSqToPoint(t);if(a<n){let l=new O;bm.closestPointToPoint(t,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hn=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Sl=class extends Pn{constructor(e,n,i,r,s,o,a,l,c,u=Ms){if(u!==Ms&&u!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ms&&(i=Zr),i===void 0&&u===Es&&(i=Ds),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),r=0,s=i.length,o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new Oe:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new O,r=[],s=[],o=[],a=new O,l=new et;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qe(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(n===!0){let m=Math.acos(Qe(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wl=class extends ni{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new Oe){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},th=class extends wl{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jm(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,m*=u,r(o,a,f,m)},calc:function(s){let o=s*s,a=o*s;return t+e*s+n*o+i*a}}}var Vu=new O,ym=new Jm,vm=new Jm,xm=new Jm,Xr=class extends ni{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new O){let i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Vu.subVectors(r[0],r[1]).add(r[0]),c=Vu);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Vu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ym.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,x,p),vm.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,x,p),xm.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(ym.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),vm.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),xm.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(ym.calc(l),vm.calc(l),xm.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Px(t,e,n,i,r){let s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function tE(t,e){let n=1-t;return n*n*e}function nE(t,e){return 2*(1-t)*t*e}function iE(t,e){return t*t*e}function al(t,e,n,i){return tE(t,e)+nE(t,n)+iE(t,i)}function rE(t,e){let n=1-t;return n*n*n*e}function sE(t,e){let n=1-t;return 3*n*n*t*e}function oE(t,e){return 3*(1-t)*t*t*e}function aE(t,e){return t*t*t*e}function ll(t,e,n,i,r){return rE(t,e)+sE(t,n)+oE(t,i)+aE(t,r)}var nh=class extends ni{constructor(e=new Oe,n=new Oe,i=new Oe,r=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Oe){let i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ll(e,r.x,s.x,o.x,a.x),ll(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ih=class extends ni{constructor(e=new O,n=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new O){let i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ll(e,r.x,s.x,o.x,a.x),ll(e,r.y,s.y,o.y,a.y),ll(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rh=class extends ni{constructor(e=new Oe,n=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Oe){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Oe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sh=class extends ni{constructor(e=new O,n=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new O){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new O){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends ni{constructor(e=new Oe,n=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Oe){let i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(al(e,r.x,s.x,o.x),al(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends ni{constructor(e=new O,n=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new O){let i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(al(e,r.x,s.x,o.x),al(e,r.y,s.y,o.y),al(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ah=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Oe){let i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Px(a,l.x,c.x,u.x,d.x),Px(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new Oe().fromArray(r))}return this}},lE=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:Xr,CubicBezierCurve:nh,CubicBezierCurve3:ih,EllipseCurve:wl,LineCurve:rh,LineCurve3:sh,QuadraticBezierCurve:oh,QuadraticBezierCurve3:El,SplineCurve:ah});var Wo=class t extends St{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],l=[],c=new O,u=new Oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=n;d++,f+=3){let m=i+d/n*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},As=class t extends St{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],m=[],g=0,x=[],p=i/2,h=0;y(),o===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(m,2));function y(){let _=new O,T=new O,b=0,A=(n-e)/i;for(let R=0;R<=s;R++){let w=[],M=R/s,C=M*(n-e)+e;for(let L=0;L<=r;L++){let N=L/r,U=N*l+a,I=Math.sin(U),z=Math.cos(U);T.x=C*I,T.y=-M*i+p,T.z=C*z,d.push(T.x,T.y,T.z),_.set(I,A,z).normalize(),f.push(_.x,_.y,_.z),m.push(N,1-M),w.push(g++)}x.push(w)}for(let R=0;R<r;R++)for(let w=0;w<s;w++){let M=x[w][R],C=x[w+1][R],L=x[w+1][R+1],N=x[w][R+1];(e>0||w!==0)&&(u.push(M,C,N),b+=3),(n>0||w!==s-1)&&(u.push(C,L,N),b+=3)}c.addGroup(h,b,0),h+=b}function v(_){let T=g,b=new Oe,A=new O,R=0,w=_===!0?e:n,M=_===!0?1:-1;for(let L=1;L<=r;L++)d.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),g++;let C=g;for(let L=0;L<=r;L++){let U=L/r*l+a,I=Math.cos(U),z=Math.sin(U);A.x=w*z,A.y=p*M,A.z=w*I,d.push(A.x,A.y,A.z),f.push(0,M,0),b.x=I*.5+.5,b.y=z*.5*M+.5,m.push(b.x,b.y),g++}for(let L=0;L<r;L++){let N=T+L,U=C+L;_===!0?u.push(U,U+1,N):u.push(U+1,U,N),R+=3}c.addGroup(h,R,_===!0?1:2),h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cr=class t extends St{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=n/l,m=[],g=[],x=[],p=[];for(let h=0;h<u;h++){let y=h*f-o;for(let v=0;v<c;v++){let _=v*d-s;g.push(_,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<a;y++){let v=y+c*h,_=y+c*(h+1),T=y+1+c*(h+1),b=y+1+c*h;m.push(v,_,b),m.push(_,T,b)}this.setIndex(m),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cs=class t extends St{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new O,f=new O,m=[],g=[],x=[],p=[];for(let h=0;h<=i;h++){let y=[],v=h/i,_=0;h===0&&o===0?_=.5/n:h===i&&l===Math.PI&&(_=-.5/n);for(let T=0;T<=n;T++){let b=T/n;d.x=-e*Math.cos(r+b*s)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(r+b*s)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(b+_,1-v),y.push(c++)}u.push(y)}for(let h=0;h<i;h++)for(let y=0;y<n;y++){let v=u[h][y+1],_=u[h][y],T=u[h+1][y],b=u[h+1][y+1];(h!==0||o>0)&&m.push(v,_,b),(h!==i-1||l<Math.PI)&&m.push(_,T,b)}this.setIndex(m),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tl=class t extends St{constructor(e=new El(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Oe,u=new O,d=[],f=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(m,2));function x(){for(let v=0;v<n;v++)p(v);p(s===!1?n:0),y(),h()}function p(v){u=e.getPointAt(v/n,u);let _=o.normals[v],T=o.binormals[v];for(let b=0;b<=r;b++){let A=b/r*Math.PI*2,R=Math.sin(A),w=-Math.cos(A);l.x=w*_.x+R*T.x,l.y=w*_.y+R*T.y,l.z=w*_.z+R*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let v=1;v<=n;v++)for(let _=1;_<=r;_++){let T=(r+1)*(v-1)+(_-1),b=(r+1)*v+(_-1),A=(r+1)*v+_,R=(r+1)*(v-1)+_;g.push(T,b,R),g.push(b,A,R)}}function y(){for(let v=0;v<=n;v++)for(let _=0;_<=r;_++)c.x=v/n,c.y=_/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new lE[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bl=class extends ar{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wm,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lh=class extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ch=class extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hu(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function cE(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Rs=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],e<r)break t}o=n.length;break n}if(!(e>=s)){let a=n[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uh=class extends Rs{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mm,endingEnd:Mm}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sm:s=e,a=2*n-i;break;case wm:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sm:o=e,l=2*i-n;break;case wm:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-n)/(r-n),x=g*g,p=x*g,h=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let T=0;T!==a;++T)s[T]=h*o[u+T]+y*o[c+T]+v*o[l+T]+_*o[d+T];return s}},hh=class extends Rs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-n)/(r-n),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},fh=class extends Rs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hu(n,this.TimeBufferType),this.values=Hu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Hu(e.times,Array),values:Hu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case cl:n=this.InterpolantFactoryMethodDiscrete;break;case Yu:n=this.InterpolantFactoryMethodLinear;break;case Gu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cl;case this.InterpolantFactoryMethodLinear:return Yu;case this.InterpolantFactoryMethodSmooth:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&cE(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gu,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,m=d+i;for(let g=0;g!==i;++g){let x=n[d+g];if(x!==n[f+g]||x!==n[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let m=0;m!==i;++m)n[f+m]=n[d+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Yu;var qr=class extends ii{constructor(e,n,i){super(e,n,i)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=cl;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends ii{};dh.prototype.ValueTypeName="color";var ph=class extends ii{};ph.prototype.ValueTypeName="number";var mh=class extends Rs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=e*a;for(let u=c+a;c!==u;c+=4)wi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Al=class extends ii{InterpolantFactoryMethodLinear(e){return new mh(this.times,this.values,this.getValueSize(),e)}};Al.prototype.ValueTypeName="quaternion";Al.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends ii{constructor(e,n,i){super(e,n,i)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=cl;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends ii{};gh.prototype.ValueTypeName="vector";var yh=class{constructor(e,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},E_=new yh,vh=class{constructor(e){this.manager=e!==void 0?e:E_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cl=class extends Kt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Rl=class extends Cl{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},_m=new et,Ix=new O,Lx=new O,Am=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;Ix.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ix),Lx.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Lx),n.updateMatrixWorld(),_m.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_m),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_m)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ps=class extends xl{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Cm=class extends Am{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends Cl{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Cm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xh=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Km="\\[\\]\\.:\\/",uE=new RegExp("["+Km+"]","g"),jm="[^"+Km+"]",hE="[^"+Km.replace("\\.","")+"]",fE=/((?:WC+[\/:])*)/.source.replace("WC",jm),dE=/(WCOD+)?/.source.replace("WCOD",hE),pE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jm),mE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jm),gE=new RegExp("^"+fE+dE+pE+mE+"$"),yE=["material","materials","bones","map"],Rm=class{constructor(e,n,i){let r=i||_t.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},_t=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uE,"")}static parseTrackName(e){let n=gE.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);yE.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Rm;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I2=new Float32Array(1);function Qm(t,e,n,i){let r=vE(i);switch(n){case km:return t*e;case zm:return t*e;case Vm:return t*e*2;case Uh:return t*e/r.components*r.byteLength;case Fh:return t*e/r.components*r.byteLength;case Hm:return t*e*2/r.components*r.byteLength;case Oh:return t*e*2/r.components*r.byteLength;case Bm:return t*e*3/r.components*r.byteLength;case ri:return t*e*4/r.components*r.byteLength;case kh:return t*e*4/r.components*r.byteLength;case Dl:case Nl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zh:case Hh:return Math.max(t,16)*Math.max(e,8)/4;case Bh:case Vh:return Math.max(t,8)*Math.max(e,8)/2;case Gh:case Wh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Xh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case $h:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case jh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ef:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case tf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case nf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case rf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case sf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case of:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ol:case af:case lf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Gm:case cf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case uf:case hf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function vE(t){switch(t){case Bi:case Um:return{byteLength:1,components:1};case Yo:case Fm:case $o:return{byteLength:2,components:1};case Dh:case Nh:return{byteLength:2,components:4};case Zr:case Lh:case Ti:return{byteLength:4,components:1};case Om:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function TE(t){let e=new WeakMap;function n(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(t.bindBuffer(c,a),d.length===0)t.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){let g=d[f],x=d[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){let x=d[m];t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var bE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,AE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,CE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,RE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,DE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,UE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,BE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,VE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,HE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,XE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,YE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$E=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ZE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,JE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,KE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nT="gl_FragColor = linearToOutputTexel( gl_FragColor );",iT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,oT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,aT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,vT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_T=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ST=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ET=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,TT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,AT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,DT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,UT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,HT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,WT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,XT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$T=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ZT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ob=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,lb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ub=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,db=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_b=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Eb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Db=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ob=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$b=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,iA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:bE,alphahash_pars_fragment:AE,alphamap_fragment:CE,alphamap_pars_fragment:RE,alphatest_fragment:PE,alphatest_pars_fragment:IE,aomap_fragment:LE,aomap_pars_fragment:DE,batching_pars_vertex:NE,batching_vertex:UE,begin_vertex:FE,beginnormal_vertex:OE,bsdfs:kE,iridescence_fragment:BE,bumpmap_pars_fragment:zE,clipping_planes_fragment:VE,clipping_planes_pars_fragment:HE,clipping_planes_pars_vertex:GE,clipping_planes_vertex:WE,color_fragment:XE,color_pars_fragment:qE,color_pars_vertex:YE,color_vertex:$E,common:ZE,cube_uv_reflection_fragment:JE,defaultnormal_vertex:KE,displacementmap_pars_vertex:jE,displacementmap_vertex:QE,emissivemap_fragment:eT,emissivemap_pars_fragment:tT,colorspace_fragment:nT,colorspace_pars_fragment:iT,envmap_fragment:rT,envmap_common_pars_fragment:sT,envmap_pars_fragment:oT,envmap_pars_vertex:aT,envmap_physical_pars_fragment:vT,envmap_vertex:lT,fog_vertex:cT,fog_pars_vertex:uT,fog_fragment:hT,fog_pars_fragment:fT,gradientmap_pars_fragment:dT,lightmap_pars_fragment:pT,lights_lambert_fragment:mT,lights_lambert_pars_fragment:gT,lights_pars_begin:yT,lights_toon_fragment:xT,lights_toon_pars_fragment:_T,lights_phong_fragment:MT,lights_phong_pars_fragment:ST,lights_physical_fragment:wT,lights_physical_pars_fragment:ET,lights_fragment_begin:TT,lights_fragment_maps:bT,lights_fragment_end:AT,logdepthbuf_fragment:CT,logdepthbuf_pars_fragment:RT,logdepthbuf_pars_vertex:PT,logdepthbuf_vertex:IT,map_fragment:LT,map_pars_fragment:DT,map_particle_fragment:NT,map_particle_pars_fragment:UT,metalnessmap_fragment:FT,metalnessmap_pars_fragment:OT,morphinstance_vertex:kT,morphcolor_vertex:BT,morphnormal_vertex:zT,morphtarget_pars_vertex:VT,morphtarget_vertex:HT,normal_fragment_begin:GT,normal_fragment_maps:WT,normal_pars_fragment:XT,normal_pars_vertex:qT,normal_vertex:YT,normalmap_pars_fragment:$T,clearcoat_normal_fragment_begin:ZT,clearcoat_normal_fragment_maps:JT,clearcoat_pars_fragment:KT,iridescence_pars_fragment:jT,opaque_fragment:QT,packing:eb,premultiplied_alpha_fragment:tb,project_vertex:nb,dithering_fragment:ib,dithering_pars_fragment:rb,roughnessmap_fragment:sb,roughnessmap_pars_fragment:ob,shadowmap_pars_fragment:ab,shadowmap_pars_vertex:lb,shadowmap_vertex:cb,shadowmask_pars_fragment:ub,skinbase_vertex:hb,skinning_pars_vertex:fb,skinning_vertex:db,skinnormal_vertex:pb,specularmap_fragment:mb,specularmap_pars_fragment:gb,tonemapping_fragment:yb,tonemapping_pars_fragment:vb,transmission_fragment:xb,transmission_pars_fragment:_b,uv_pars_fragment:Mb,uv_pars_vertex:Sb,uv_vertex:wb,worldpos_vertex:Eb,background_vert:Tb,background_frag:bb,backgroundCube_vert:Ab,backgroundCube_frag:Cb,cube_vert:Rb,cube_frag:Pb,depth_vert:Ib,depth_frag:Lb,distanceRGBA_vert:Db,distanceRGBA_frag:Nb,equirect_vert:Ub,equirect_frag:Fb,linedashed_vert:Ob,linedashed_frag:kb,meshbasic_vert:Bb,meshbasic_frag:zb,meshlambert_vert:Vb,meshlambert_frag:Hb,meshmatcap_vert:Gb,meshmatcap_frag:Wb,meshnormal_vert:Xb,meshnormal_frag:qb,meshphong_vert:Yb,meshphong_frag:$b,meshphysical_vert:Zb,meshphysical_frag:Jb,meshtoon_vert:Kb,meshtoon_frag:jb,points_vert:Qb,points_frag:eA,shadow_vert:tA,shadow_frag:nA,sprite_vert:iA,sprite_frag:rA},ve={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},zi={basic:{uniforms:fn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:fn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:fn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:fn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:fn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:fn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:fn([ve.points,ve.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:fn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:fn([ve.common,ve.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:fn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:fn([ve.sprite,ve.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:fn([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:fn([ve.lights,ve.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};zi.physical={uniforms:fn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var ff={r:0,b:0,g:0},Fs=new Ei,sA=new et;function oA(t,e,n,i,r,s,o){let a=new Ge(0),l=s===!0?0:1,c,u,d=null,f=0,m=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?n:e).get(_)),_}function x(v){let _=!1,T=g(v);T===null?h(a,l):T&&T.isColor&&(h(T,1),_=!0);let b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function p(v,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Il)?(u===void 0&&(u=new bt(new Wr(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Us(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Fs.copy(_.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sA.makeRotationFromEuler(Fs)),u.material.toneMapped=st.getTransfer(T.colorSpace)!==dt,(d!==T||f!==T.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,m=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new bt(new cr(2,2),new zt({name:"BackgroundMaterial",uniforms:Us(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=st.getTransfer(T.colorSpace)!==dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||m!==t.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,m=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function h(v,_){v.getRGB(ff,Zm(t)),i.buffers.color.setClear(ff.r,ff.g,ff.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,h(a,l)},render:x,addToRenderList:p,dispose:y}}function aA(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(M,C,L,N,U){let I=!1,z=d(N,L,C);s!==z&&(s=z,c(s.object)),I=m(M,N,L,U),I&&g(M,N,L,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,_(M,C,L,N),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function c(M){return t.bindVertexArray(M)}function u(M){return t.deleteVertexArray(M)}function d(M,C,L){let N=L.wireframe===!0,U=i[M.id];U===void 0&&(U={},i[M.id]=U);let I=U[C.id];I===void 0&&(I={},U[C.id]=I);let z=I[N];return z===void 0&&(z=f(l()),I[N]=z),z}function f(M){let C=[],L=[],N=[];for(let U=0;U<n;U++)C[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function m(M,C,L,N){let U=s.attributes,I=C.attributes,z=0,Y=L.getAttributes();for(let H in Y)if(Y[H].location>=0){let J=U[H],de=I[H];if(de===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;z++}return s.attributesNum!==z||s.index!==N}function g(M,C,L,N){let U={},I=C.attributes,z=0,Y=L.getAttributes();for(let H in Y)if(Y[H].location>=0){let J=I[H];J===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let de={};de.attribute=J,J&&J.data&&(de.data=J.data),U[H]=de,z++}s.attributes=U,s.attributesNum=z,s.index=N}function x(){let M=s.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function p(M){h(M,0)}function h(M,C){let L=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;L[M]=1,N[M]===0&&(t.enableVertexAttribArray(M),N[M]=1),U[M]!==C&&(t.vertexAttribDivisor(M,C),U[M]=C)}function y(){let M=s.newAttributes,C=s.enabledAttributes;for(let L=0,N=C.length;L<N;L++)C[L]!==M[L]&&(t.disableVertexAttribArray(L),C[L]=0)}function v(M,C,L,N,U,I,z){z===!0?t.vertexAttribIPointer(M,C,L,U,I):t.vertexAttribPointer(M,C,L,N,U,I)}function _(M,C,L,N){x();let U=N.attributes,I=L.getAttributes(),z=C.defaultAttributeValues;for(let Y in I){let H=I[Y];if(H.location>=0){let te=U[Y];if(te===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){let J=te.normalized,de=te.itemSize,we=e.get(te);if(we===void 0)continue;let oe=we.buffer,B=we.type,K=we.bytesPerElement,re=B===t.INT||B===t.UNSIGNED_INT||te.gpuType===Lh;if(te.isInterleavedBufferAttribute){let se=te.data,ye=se.stride,me=te.offset;if(se.isInstancedInterleavedBuffer){for(let Re=0;Re<H.locationSize;Re++)h(H.location+Re,se.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Re=0;Re<H.locationSize;Re++)p(H.location+Re);t.bindBuffer(t.ARRAY_BUFFER,oe);for(let Re=0;Re<H.locationSize;Re++)v(H.location+Re,de/H.locationSize,B,J,ye*K,(me+de/H.locationSize*Re)*K,re)}else{if(te.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)h(H.location+se,te.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let se=0;se<H.locationSize;se++)p(H.location+se);t.bindBuffer(t.ARRAY_BUFFER,oe);for(let se=0;se<H.locationSize;se++)v(H.location+se,de/H.locationSize,B,J,de*K,de/H.locationSize*se*K,re)}}else if(z!==void 0){let J=z[Y];if(J!==void 0)switch(J.length){case 2:t.vertexAttrib2fv(H.location,J);break;case 3:t.vertexAttrib3fv(H.location,J);break;case 4:t.vertexAttrib4fv(H.location,J);break;default:t.vertexAttrib1fv(H.location,J)}}}}y()}function T(){R();for(let M in i){let C=i[M];for(let L in C){let N=C[L];for(let U in N)u(N[U].object),delete N[U];delete C[L]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let L in C){let N=C[L];for(let U in N)u(N[U].object),delete N[U];delete C[L]}delete i[M.id]}function A(M){for(let C in i){let L=i[C];if(L[M.id]===void 0)continue;let N=L[M.id];for(let U in N)u(N[U].object),delete N[U];delete L[M.id]}}function R(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function lA(t,e,n){let i;function r(c){i=c}function s(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,d){d!==0&&(t.drawArraysInstanced(i,c,u,d),n.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];n.update(m,i,1)}function l(c,u,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*f[x];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function cA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==ri&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===$o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Bi&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ti&&!R)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:b}}function uA(t){let e=this,n=null,i=0,r=!1,s=!1,o=new Ni,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||r;return r=f,i=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,h=t.get(d);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let y=s?0:i,v=y*4,_=h.clippingState||null;l.value=_,_=u(g,f,v,m);for(let T=0;T!==v;++T)_[T]=n[T];h.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let h=m+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let v=0,_=m;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function hA(t){let e=new WeakMap;function n(o,a){return a===Rh?o.mapping=Is:a===Ph&&(o.mapping=Ls),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rh||a===Ph)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ju(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ko=4,T_=[.125,.215,.35,.446,.526,.582],Bs=20,eg=new Ps,b_=new Ge,tg=null,ng=0,ig=0,rg=!1,ks=(1+Math.sqrt(5))/2,Jo=1/ks,A_=[new O(-ks,Jo,0),new O(ks,Jo,0),new O(-Jo,0,ks),new O(Jo,0,ks),new O(0,ks,-Jo),new O(0,ks,Jo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],mf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){tg=this._renderer.getRenderTarget(),ng=this._renderer.getActiveCubeFace(),ig=this._renderer.getActiveMipmapLevel(),rg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tg,ng,ig),this._renderer.xr.enabled=rg,e.scissorTest=!1,df(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tg=this._renderer.getRenderTarget(),ng=this._renderer.getActiveCubeFace(),ig=this._renderer.getActiveMipmapLevel(),rg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:$o,format:ri,colorSpace:Ts,depthBuffer:!1},r=C_(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=C_(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fA(s)),this._blurMaterial=dA(s,e,n)}return r}_compileMaterial(e){let n=new bt(this._lodPlanes[0],e);this._renderer.compile(n,eg)}_sceneToCubeUV(e,n,i,r){let a=new Cn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(b_),u.toneMapping=hr,u.autoClear=!1;let m=new Wn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new bt(new Wr,m),x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(b_),x=!0);for(let h=0;h<6;h++){let y=h%3;y===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):y===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));let v=this._cubeSize;df(r,y*v,h>2?v:0,v,v),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Is||e.mapping===Ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=P_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=R_());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;df(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,eg)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=A_[(r-s-1)%A_.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new bt(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Bs-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Bs;p>Bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Bs}`);let h=[],y=0;for(let A=0;A<Bs;++A){let R=A/x,w=Math.exp(-R*R/2);h.push(w),A===0?y+=w:A<p&&(y+=2*w)}for(let A=0;A<h.length;A++)h[A]=h[A]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[r],T=3*_*(r>v-Ko?r-v+Ko:0),b=4*(this._cubeSize-_);df(n,T,b,3*_,2*_),l.setRenderTarget(n),l.render(d,eg)}};function fA(t){let e=[],n=[],i=[],r=t,s=t-Ko+1+T_.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Ko?l=T_[o-t+Ko-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,x=3,p=2,h=1,y=new Float32Array(x*g*m),v=new Float32Array(p*g*m),_=new Float32Array(h*g*m);for(let b=0;b<m;b++){let A=b%3*2/3-1,R=b>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(w,x*g*b),v.set(f,p*g*b);let M=[b,b,b,b,b,b];_.set(M,h*g*b)}let T=new St;T.setAttribute("position",new un(y,x)),T.setAttribute("uv",new un(v,p)),T.setAttribute("faceIndex",new un(_,h)),e.push(T),r>Ko&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function C_(t,e,n){let i=new Fi(t,e,n);return i.texture.mapping=Il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function df(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function dA(t,e,n){let i=new Float32Array(Bs),r=new O(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:pg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function R_(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function P_(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function pg(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pA(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Rh||l===Ph,u=l===Is||l===Ls;if(c||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new mf(t)),d=c?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(n===null&&(n=new mf(t)),d=c?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function mA(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ns("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function gA(t,e,n,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let m in f)e.update(f[m],t.ARRAY_BUFFER)}function c(d){let f=[],m=d.index,g=d.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let v=0,_=y.length;v<_;v+=3){let T=y[v+0],b=y[v+1],A=y[v+2];f.push(T,b,b,A,A,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let T=v+0,b=v+1,A=v+2;f.push(T,b,b,A,A,T)}}else return;let p=new($m(f)?vl:yl)(f,1);p.version=x;let h=s.get(d);h&&e.remove(h),s.set(d,p)}function u(d){let f=s.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function yA(t,e,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,m){t.drawElements(i,m,s,f*o),n.update(m,i,1)}function c(f,m,g){g!==0&&(t.drawElementsInstanced(i,m,s,f*o,g),n.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];n.update(p,i,1)}function d(f,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/o,m[h],x[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,x,0,g);let h=0;for(let y=0;y<g;y++)h+=m[y]*x[y];n.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function vA(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function xA(t,e,n){let i=new WeakMap,r=new Mt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*T*4*d),A=new pl(b,_,T,d);A.type=Ti,A.needsUpdate=!0;let R=v*4;for(let M=0;M<d;M++){let C=p[M],L=h[M],N=y[M],U=_*T*4*M;for(let I=0;I<C.count;I++){let z=I*R;m===!0&&(r.fromBufferAttribute(C,I),b[U+z+0]=r.x,b[U+z+1]=r.y,b[U+z+2]=r.z,b[U+z+3]=0),g===!0&&(r.fromBufferAttribute(L,I),b[U+z+4]=r.x,b[U+z+5]=r.y,b[U+z+6]=r.z,b[U+z+7]=0),x===!0&&(r.fromBufferAttribute(N,I),b[U+z+8]=r.x,b[U+z+9]=r.y,b[U+z+10]=r.z,b[U+z+11]=N.itemSize===4?r.w:1)}}f={count:d,texture:A,size:new Oe(_,T)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function _A(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var Z_=new Pn,I_=new Sl(1,1),J_=new pl,K_=new Ju,j_=new _l,L_=[],D_=[],N_=new Float32Array(16),U_=new Float32Array(9),F_=new Float32Array(4);function Qo(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=L_[r];if(s===void 0&&(s=new Float32Array(r),L_[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Vt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ht(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function yf(t,e){let n=D_[e];n===void 0&&(n=new Int32Array(e),D_[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function MA(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function SA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2fv(this.addr,e),Ht(n,e)}}function wA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Vt(n,e))return;t.uniform3fv(this.addr,e),Ht(n,e)}}function EA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4fv(this.addr,e),Ht(n,e)}}function TA(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ht(n,e)}else{if(Vt(n,i))return;F_.set(i),t.uniformMatrix2fv(this.addr,!1,F_),Ht(n,i)}}function bA(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ht(n,e)}else{if(Vt(n,i))return;U_.set(i),t.uniformMatrix3fv(this.addr,!1,U_),Ht(n,i)}}function AA(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ht(n,e)}else{if(Vt(n,i))return;N_.set(i),t.uniformMatrix4fv(this.addr,!1,N_),Ht(n,i)}}function CA(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function RA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2iv(this.addr,e),Ht(n,e)}}function PA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3iv(this.addr,e),Ht(n,e)}}function IA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4iv(this.addr,e),Ht(n,e)}}function LA(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function DA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2uiv(this.addr,e),Ht(n,e)}}function NA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3uiv(this.addr,e),Ht(n,e)}}function UA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4uiv(this.addr,e),Ht(n,e)}}function FA(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(I_.compareFunction=Xm,s=I_):s=Z_,n.setTexture2D(e||s,r)}function OA(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||K_,r)}function kA(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||j_,r)}function BA(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||J_,r)}function zA(t){switch(t){case 5126:return MA;case 35664:return SA;case 35665:return wA;case 35666:return EA;case 35674:return TA;case 35675:return bA;case 35676:return AA;case 5124:case 35670:return CA;case 35667:case 35671:return RA;case 35668:case 35672:return PA;case 35669:case 35673:return IA;case 5125:return LA;case 36294:return DA;case 36295:return NA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return FA;case 35679:case 36299:case 36307:return OA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return BA}}function VA(t,e){t.uniform1fv(this.addr,e)}function HA(t,e){let n=Qo(e,this.size,2);t.uniform2fv(this.addr,n)}function GA(t,e){let n=Qo(e,this.size,3);t.uniform3fv(this.addr,n)}function WA(t,e){let n=Qo(e,this.size,4);t.uniform4fv(this.addr,n)}function XA(t,e){let n=Qo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function qA(t,e){let n=Qo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function YA(t,e){let n=Qo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function $A(t,e){t.uniform1iv(this.addr,e)}function ZA(t,e){t.uniform2iv(this.addr,e)}function JA(t,e){t.uniform3iv(this.addr,e)}function KA(t,e){t.uniform4iv(this.addr,e)}function jA(t,e){t.uniform1uiv(this.addr,e)}function QA(t,e){t.uniform2uiv(this.addr,e)}function eC(t,e){t.uniform3uiv(this.addr,e)}function tC(t,e){t.uniform4uiv(this.addr,e)}function nC(t,e,n){let i=this.cache,r=e.length,s=yf(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||Z_,s[o])}function iC(t,e,n){let i=this.cache,r=e.length,s=yf(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||K_,s[o])}function rC(t,e,n){let i=this.cache,r=e.length,s=yf(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||j_,s[o])}function sC(t,e,n){let i=this.cache,r=e.length,s=yf(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||J_,s[o])}function oC(t){switch(t){case 5126:return VA;case 35664:return HA;case 35665:return GA;case 35666:return WA;case 35674:return XA;case 35675:return qA;case 35676:return YA;case 5124:case 35670:return $A;case 35667:case 35671:return ZA;case 35668:case 35672:return JA;case 35669:case 35673:return KA;case 5125:return jA;case 36294:return QA;case 36295:return eC;case 36296:return tC;case 35678:case 36198:case 36298:case 36306:case 35682:return nC;case 35679:case 36299:case 36307:return iC;case 35680:case 36300:case 36308:case 36293:return rC;case 36289:case 36303:case 36311:case 36292:return sC}}var og=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=zA(n.type)}},ag=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=oC(n.type)}},lg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,n[a.id],i)}}},sg=/(\w+)(\])?(\[|\.)?/g;function O_(t,e){t.seq.push(e),t.map[e.id]=e}function aC(t,e,n){let i=t.name,r=i.length;for(sg.lastIndex=0;;){let s=sg.exec(i),o=sg.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){O_(n,c===void 0?new og(a,t,e):new ag(a,t,e));break}else{let d=n.map[a];d===void 0&&(d=new lg(a),O_(n,d)),n=d}}}var jo=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);aC(s,o,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in n&&i.push(o)}return i}};function k_(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var lC=37297,cC=0;function uC(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var B_=new Ye;function hC(t){st._getMatrix(B_,st.workingColorSpace,t);let e=`mat3( ${B_.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(t)){case ul:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function z_(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+uC(t.getShaderSource(e),o)}else return r}function fC(t,e){let n=hC(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function dC(t,e){let n;switch(e){case e_:n="Linear";break;case t_:n="Reinhard";break;case n_:n="Cineon";break;case i_:n="ACESFilmic";break;case s_:n="AgX";break;case o_:n="Neutral";break;case r_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var pf=new O;function pC(){st.getLuminanceCoefficients(pf);let t=pf.x.toFixed(4),e=pf.y.toFixed(4),n=pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mC(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kl).join(`
`)}function gC(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function yC(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),o=s.name,a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function kl(t){return t!==""}function V_(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function H_(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vC=/^[ \t]*#include +<([\w\d./]+)>/gm;function cg(t){return t.replace(vC,_C)}var xC=new Map;function _C(t,e){let n=Je[e];if(n===void 0){let i=xC.get(e);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return cg(n)}var MC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G_(t){return t.replace(MC,SC)}function SC(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function W_(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wC(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Im?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Ux?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function EC(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Is:case Ls:e="ENVMAP_TYPE_CUBE";break;case Il:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TC(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function bC(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Ch:e="ENVMAP_BLENDING_MULTIPLY";break;case jx:e="ENVMAP_BLENDING_MIX";break;case Qx:e="ENVMAP_BLENDING_ADD";break}return e}function AC(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function CC(t,e,n,i){let r=t.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=wC(n),c=EC(n),u=TC(n),d=bC(n),f=AC(n),m=mC(n),g=gC(s),x=r.createProgram(),p,h,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(kl).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(kl).join(`
`),h.length>0&&(h+=`
`)):(p=[W_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kl).join(`
`),h=[W_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hr?"#define TONE_MAPPING":"",n.toneMapping!==hr?Je.tonemapping_pars_fragment:"",n.toneMapping!==hr?dC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,fC("linearToOutputTexel",n.outputColorSpace),pC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(kl).join(`
`)),o=cg(o),o=V_(o,n),o=H_(o,n),a=cg(a),a=V_(a,n),a=H_(a,n),o=G_(o),a=G_(a),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",n.glslVersion===qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=y+p+o,_=y+h+a,T=k_(r,r.VERTEX_SHADER,v),b=k_(r,r.FRAGMENT_SHADER,_);r.attachShader(x,T),r.attachShader(x,b),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(C){if(t.debug.checkShaderErrors){let L=r.getProgramInfoLog(x).trim(),N=r.getShaderInfoLog(T).trim(),U=r.getShaderInfoLog(b).trim(),I=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(I=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,T,b);else{let Y=z_(r,T,"vertex"),H=z_(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+Y+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||U==="")&&(z=!1);z&&(C.diagnostics={runnable:I,programLog:L,vertexShader:{log:N,prefix:p},fragmentShader:{log:U,prefix:h}})}r.deleteShader(T),r.deleteShader(b),R=new jo(r,x),w=yC(r,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,lC)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cC++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var RC=0,ug=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new hg(e),n.set(e,i)),i}},hg=class{constructor(e){this.id=RC++,this.code=e,this.usedTimes=0}};function PC(t,e,n,i,r,s,o){let a=new gl,l=new ug,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,M,C,L,N){let U=L.fog,I=N.geometry,z=w.isMeshStandardMaterial?L.environment:null,Y=(w.isMeshStandardMaterial?n:e).get(w.envMap||z),H=Y&&Y.mapping===Il?Y.image.height:null,te=g[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,de=J!==void 0?J.length:0,we=0;I.morphAttributes.position!==void 0&&(we=1),I.morphAttributes.normal!==void 0&&(we=2),I.morphAttributes.color!==void 0&&(we=3);let oe,B,K,re;if(te){let ct=zi[te];oe=ct.vertexShader,B=ct.fragmentShader}else oe=w.vertexShader,B=w.fragmentShader,l.update(w),K=l.getVertexShaderID(w),re=l.getFragmentShaderID(w);let se=t.getRenderTarget(),ye=t.state.buffers.depth.getReversed(),me=N.isInstancedMesh===!0,Re=N.isBatchedMesh===!0,_e=!!w.map,De=!!w.matcap,lt=!!Y,F=!!w.aoMap,Ke=!!w.lightMap,We=!!w.bumpMap,ke=!!w.normalMap,Ie=!!w.displacementMap,ot=!!w.emissiveMap,Pe=!!w.metalnessMap,P=!!w.roughnessMap,E=w.anisotropy>0,q=w.clearcoat>0,Z=w.dispersion>0,X=w.iridescence>0,$=w.sheen>0,le=w.transmission>0,ne=E&&!!w.anisotropyMap,pe=q&&!!w.clearcoatMap,$e=q&&!!w.clearcoatNormalMap,he=q&&!!w.clearcoatRoughnessMap,be=X&&!!w.iridescenceMap,Ue=X&&!!w.iridescenceThicknessMap,ze=$&&!!w.sheenColorMap,Ee=$&&!!w.sheenRoughnessMap,je=!!w.specularMap,Xe=!!w.specularColorMap,pt=!!w.specularIntensityMap,V=le&&!!w.transmissionMap,xe=le&&!!w.thicknessMap,j=!!w.gradientMap,ie=!!w.alphaMap,Me=w.alphaTest>0,ge=!!w.alphaHash,He=!!w.extensions,mt=hr;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(mt=t.toneMapping);let Lt={shaderID:te,shaderType:w.type,shaderName:w.name,vertexShader:oe,fragmentShader:B,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:re,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Re,batchingColor:Re&&N._colorsTexture!==null,instancing:me,instancingColor:me&&N.instanceColor!==null,instancingMorph:me&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?t.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ts,alphaToCoverage:!!w.alphaToCoverage,map:_e,matcap:De,envMap:lt,envMapMode:lt&&Y.mapping,envMapCubeUVHeight:H,aoMap:F,lightMap:Ke,bumpMap:We,normalMap:ke,displacementMap:f&&Ie,emissiveMap:ot,normalMapObjectSpace:ke&&w.normalMapType===u_,normalMapTangentSpace:ke&&w.normalMapType===Wm,metalnessMap:Pe,roughnessMap:P,anisotropy:E,anisotropyMap:ne,clearcoat:q,clearcoatMap:pe,clearcoatNormalMap:$e,clearcoatRoughnessMap:he,dispersion:Z,iridescence:X,iridescenceMap:be,iridescenceThicknessMap:Ue,sheen:$,sheenColorMap:ze,sheenRoughnessMap:Ee,specularMap:je,specularColorMap:Xe,specularIntensityMap:pt,transmission:le,transmissionMap:V,thicknessMap:xe,gradientMap:j,opaque:w.transparent===!1&&w.blending===Ss&&w.alphaToCoverage===!1,alphaMap:ie,alphaTest:Me,alphaHash:ge,combine:w.combine,mapUv:_e&&x(w.map.channel),aoMapUv:F&&x(w.aoMap.channel),lightMapUv:Ke&&x(w.lightMap.channel),bumpMapUv:We&&x(w.bumpMap.channel),normalMapUv:ke&&x(w.normalMap.channel),displacementMapUv:Ie&&x(w.displacementMap.channel),emissiveMapUv:ot&&x(w.emissiveMap.channel),metalnessMapUv:Pe&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:ne&&x(w.anisotropyMap.channel),clearcoatMapUv:pe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:$e&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(w.sheenRoughnessMap.channel),specularMapUv:je&&x(w.specularMap.channel),specularColorMapUv:Xe&&x(w.specularColorMap.channel),specularIntensityMapUv:pt&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:xe&&x(w.thicknessMap.channel),alphaMapUv:ie&&x(w.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ke||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(_e||ie),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:we,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:mt,decodeVideoTexture:_e&&w.map.isVideoTexture===!0&&st.getTransfer(w.map.colorSpace)===dt,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&st.getTransfer(w.emissiveMap.colorSpace)===dt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===jt,flipSided:w.side===_n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:He&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&w.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function h(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(M,w),v(M,w),M.push(t.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=g[w.type],C;if(M){let L=zi[M];C=w_.clone(L.uniforms)}else C=w.uniforms;return C}function T(w,M){let C;for(let L=0,N=u.length;L<N;L++){let U=u[L];if(U.cacheKey===M){C=U,++C.usedTimes;break}}return C===void 0&&(C=new CC(t,M,w,s),u.push(C)),C}function b(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:R}}function IC(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function LC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function X_(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function q_(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d,f,m,g,x,p){let h=t[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},t[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=x,h.group=p),e++,h}function a(d,f,m,g,x,p){let h=o(d,f,m,g,x,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):n.push(h)}function l(d,f,m,g,x,p){let h=o(d,f,m,g,x,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):n.unshift(h)}function c(d,f){n.length>1&&n.sort(d||LC),i.length>1&&i.sort(f||X_),r.length>1&&r.sort(f||X_)}function u(){for(let d=e,f=t.length;d<f;d++){let m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function DC(){let t=new WeakMap;function e(i,r){let s=t.get(i),o;return s===void 0?(o=new q_,t.set(i,[o])):r>=s.length?(o=new q_,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function NC(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new O,color:new Ge};break;case"SpotLight":n={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function UC(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var FC=0;function OC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function kC(t){let e=new NC,n=UC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,s=new et,o=new et;function a(c){let u=0,d=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,g=0,x=0,p=0,h=0,y=0,v=0,_=0,T=0,b=0,A=0;c.sort(OC);for(let w=0,M=c.length;w<M;w++){let C=c[w],L=C.color,N=C.intensity,U=C.distance,I=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*N,d+=L.g*N,f+=L.b*N;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],N);A++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,H=n.get(C);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=C.shadow.matrix,y++}i.directional[m]=z,m++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(L).multiplyScalar(N),z.distance=U,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[x]=z;let Y=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,Y.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[x]=Y.matrix,C.castShadow){let H=n.get(C);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=I,_++}x++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(L).multiplyScalar(N),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=z,p++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let Y=C.shadow,H=n.get(C);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=z,g++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(N),z.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[h]=z,h++}}p>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==h||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=h,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=A,i.version=FC++)}function l(c,u){let d=0,f=0,m=0,g=0,x=0,p=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){let v=c[h];if(v.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),d++}else if(v.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Y_(t){let e=new kC(t),n=[],i=[];function r(u){c.camera=u,n.length=0,i.length=0}function s(u){n.push(u)}function o(u){i.push(u)}function a(){e.setup(n)}function l(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function BC(t){let e=new WeakMap;function n(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Y_(t),e.set(r,[a])):s>=o.length?(a=new Y_(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}var zC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function HC(t,e,n){let i=new Go,r=new Oe,s=new Oe,o=new Mt,a=new lh({depthPacking:c_}),l=new ch,c={},u=n.maxTextureSize,d={[rr]:_n,[_n]:rr,[jt]:jt},f=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:zC,fragmentShader:VC}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Im;let h=this.type;this.render=function(b,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let w=t.getRenderTarget(),M=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),L=t.state;L.setBlending(ur),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=h!==ki&&this.type===ki,U=h===ki&&this.type!==ki;for(let I=0,z=b.length;I<z;I++){let Y=b[I],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let te=H.getFrameExtents();if(r.multiply(te),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,H.mapSize.y=s.y)),H.map===null||N===!0||U===!0){let de=this.type!==ki?{minFilter:Rn,magFilter:Rn}:{};H.map!==null&&H.map.dispose(),H.map=new Fi(r.x,r.y,de),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();let J=H.getViewportCount();for(let de=0;de<J;de++){let we=H.getViewport(de);o.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),L.viewport(o),H.updateMatrices(Y,de),i=H.getFrustum(),_(A,R,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===ki&&y(H,R),H.needsUpdate=!1}h=this.type,p.needsUpdate=!1,t.setRenderTarget(w,M,C)};function y(b,A){let R=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Fi(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(A,null,R,f,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(A,null,R,m,x,null)}function v(b,A,R,w){let M=null,C=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?l:a,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=M.uuid,N=A.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let I=U[N];I===void 0&&(I=M.clone(),U[N]=I,A.addEventListener("dispose",T)),M=I}if(M.visible=A.visible,M.wireframe=A.wireframe,w===ki?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=t.properties.get(M);L.light=R}return M}function _(b,A,R,w,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ki)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let N=e.update(b),U=b.material;if(Array.isArray(U)){let I=N.groups;for(let z=0,Y=I.length;z<Y;z++){let H=I[z],te=U[H.materialIndex];if(te&&te.visible){let J=v(b,te,w,M);b.onBeforeShadow(t,b,A,R,N,J,H),t.renderBufferDirect(R,null,N,J,b,H),b.onAfterShadow(t,b,A,R,N,J,H)}}}else if(U.visible){let I=v(b,U,w,M);b.onBeforeShadow(t,b,A,R,N,I,null),t.renderBufferDirect(R,null,N,I,b,null),b.onAfterShadow(t,b,A,R,N,I,null)}}let L=b.children;for(let N=0,U=L.length;N<U;N++)_(L[N],A,R,w,M)}function T(b){b.target.removeEventListener("dispose",T);for(let R in c){let w=c[R],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var GC={[Mh]:Sh,[wh]:bh,[Eh]:Ah,[ws]:Th,[Sh]:Mh,[bh]:wh,[Ah]:Eh,[Th]:ws};function WC(t,e){function n(){let V=!1,xe=new Mt,j=null,ie=new Mt(0,0,0,0);return{setMask:function(Me){j!==Me&&!V&&(t.colorMask(Me,Me,Me,Me),j=Me)},setLocked:function(Me){V=Me},setClear:function(Me,ge,He,mt,Lt){Lt===!0&&(Me*=mt,ge*=mt,He*=mt),xe.set(Me,ge,He,mt),ie.equals(xe)===!1&&(t.clearColor(Me,ge,He,mt),ie.copy(xe))},reset:function(){V=!1,j=null,ie.set(-1,0,0,0)}}}function i(){let V=!1,xe=!1,j=null,ie=null,Me=null;return{setReversed:function(ge){if(xe!==ge){let He=e.get("EXT_clip_control");xe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let mt=Me;Me=null,this.setClear(mt)}xe=ge},getReversed:function(){return xe},setTest:function(ge){ge?se(t.DEPTH_TEST):ye(t.DEPTH_TEST)},setMask:function(ge){j!==ge&&!V&&(t.depthMask(ge),j=ge)},setFunc:function(ge){if(xe&&(ge=GC[ge]),ie!==ge){switch(ge){case Mh:t.depthFunc(t.NEVER);break;case Sh:t.depthFunc(t.ALWAYS);break;case wh:t.depthFunc(t.LESS);break;case ws:t.depthFunc(t.LEQUAL);break;case Eh:t.depthFunc(t.EQUAL);break;case Th:t.depthFunc(t.GEQUAL);break;case bh:t.depthFunc(t.GREATER);break;case Ah:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ie=ge}},setLocked:function(ge){V=ge},setClear:function(ge){Me!==ge&&(xe&&(ge=1-ge),t.clearDepth(ge),Me=ge)},reset:function(){V=!1,j=null,ie=null,Me=null,xe=!1}}}function r(){let V=!1,xe=null,j=null,ie=null,Me=null,ge=null,He=null,mt=null,Lt=null;return{setTest:function(ct){V||(ct?se(t.STENCIL_TEST):ye(t.STENCIL_TEST))},setMask:function(ct){xe!==ct&&!V&&(t.stencilMask(ct),xe=ct)},setFunc:function(ct,en,Ln){(j!==ct||ie!==en||Me!==Ln)&&(t.stencilFunc(ct,en,Ln),j=ct,ie=en,Me=Ln)},setOp:function(ct,en,Ln){(ge!==ct||He!==en||mt!==Ln)&&(t.stencilOp(ct,en,Ln),ge=ct,He=en,mt=Ln)},setLocked:function(ct){V=ct},setClear:function(ct){Lt!==ct&&(t.clearStencil(ct),Lt=ct)},reset:function(){V=!1,xe=null,j=null,ie=null,Me=null,ge=null,He=null,mt=null,Lt=null}}}let s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,m=[],g=null,x=!1,p=null,h=null,y=null,v=null,_=null,T=null,b=null,A=new Ge(0,0,0),R=0,w=!1,M=null,C=null,L=null,N=null,U=null,I=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Y>=2);let te=null,J={},de=t.getParameter(t.SCISSOR_BOX),we=t.getParameter(t.VIEWPORT),oe=new Mt().fromArray(de),B=new Mt().fromArray(we);function K(V,xe,j,ie){let Me=new Uint8Array(4),ge=t.createTexture();t.bindTexture(V,ge),t.texParameteri(V,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(V,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let He=0;He<j;He++)V===t.TEXTURE_3D||V===t.TEXTURE_2D_ARRAY?t.texImage3D(xe,0,t.RGBA,1,1,ie,0,t.RGBA,t.UNSIGNED_BYTE,Me):t.texImage2D(xe+He,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Me);return ge}let re={};re[t.TEXTURE_2D]=K(t.TEXTURE_2D,t.TEXTURE_2D,1),re[t.TEXTURE_CUBE_MAP]=K(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[t.TEXTURE_2D_ARRAY]=K(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),re[t.TEXTURE_3D]=K(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(t.DEPTH_TEST),o.setFunc(ws),We(!1),ke(Pm),se(t.CULL_FACE),F(ur);function se(V){u[V]!==!0&&(t.enable(V),u[V]=!0)}function ye(V){u[V]!==!1&&(t.disable(V),u[V]=!1)}function me(V,xe){return d[V]!==xe?(t.bindFramebuffer(V,xe),d[V]=xe,V===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=xe),V===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=xe),!0):!1}function Re(V,xe){let j=m,ie=!1;if(V){j=f.get(xe),j===void 0&&(j=[],f.set(xe,j));let Me=V.textures;if(j.length!==Me.length||j[0]!==t.COLOR_ATTACHMENT0){for(let ge=0,He=Me.length;ge<He;ge++)j[ge]=t.COLOR_ATTACHMENT0+ge;j.length=Me.length,ie=!0}}else j[0]!==t.BACK&&(j[0]=t.BACK,ie=!0);ie&&t.drawBuffers(j)}function _e(V){return g!==V?(t.useProgram(V),g=V,!0):!1}let De={[Gr]:t.FUNC_ADD,[Fx]:t.FUNC_SUBTRACT,[Ox]:t.FUNC_REVERSE_SUBTRACT};De[kx]=t.MIN,De[Bx]=t.MAX;let lt={[zx]:t.ZERO,[qo]:t.ONE,[Vx]:t.SRC_COLOR,[Wu]:t.SRC_ALPHA,[Yx]:t.SRC_ALPHA_SATURATE,[Xx]:t.DST_COLOR,[Gx]:t.DST_ALPHA,[Hx]:t.ONE_MINUS_SRC_COLOR,[zo]:t.ONE_MINUS_SRC_ALPHA,[qx]:t.ONE_MINUS_DST_COLOR,[Wx]:t.ONE_MINUS_DST_ALPHA,[$x]:t.CONSTANT_COLOR,[Zx]:t.ONE_MINUS_CONSTANT_COLOR,[Jx]:t.CONSTANT_ALPHA,[Kx]:t.ONE_MINUS_CONSTANT_ALPHA};function F(V,xe,j,ie,Me,ge,He,mt,Lt,ct){if(V===ur){x===!0&&(ye(t.BLEND),x=!1);return}if(x===!1&&(se(t.BLEND),x=!0),V!==_h){if(V!==p||ct!==w){if((h!==Gr||_!==Gr)&&(t.blendEquation(t.FUNC_ADD),h=Gr,_=Gr),ct)switch(V){case Ss:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Pl:t.blendFunc(t.ONE,t.ONE);break;case Lm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Dm:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ss:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Pl:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Lm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Dm:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,v=null,T=null,b=null,A.set(0,0,0),R=0,p=V,w=ct}return}Me=Me||xe,ge=ge||j,He=He||ie,(xe!==h||Me!==_)&&(t.blendEquationSeparate(De[xe],De[Me]),h=xe,_=Me),(j!==y||ie!==v||ge!==T||He!==b)&&(t.blendFuncSeparate(lt[j],lt[ie],lt[ge],lt[He]),y=j,v=ie,T=ge,b=He),(mt.equals(A)===!1||Lt!==R)&&(t.blendColor(mt.r,mt.g,mt.b,Lt),A.copy(mt),R=Lt),p=V,w=!1}function Ke(V,xe){V.side===jt?ye(t.CULL_FACE):se(t.CULL_FACE);let j=V.side===_n;xe&&(j=!j),We(j),V.blending===Ss&&V.transparent===!1?F(ur):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let ie=V.stencilWrite;a.setTest(ie),ie&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ot(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?se(t.SAMPLE_ALPHA_TO_COVERAGE):ye(t.SAMPLE_ALPHA_TO_COVERAGE)}function We(V){M!==V&&(V?t.frontFace(t.CW):t.frontFace(t.CCW),M=V)}function ke(V){V!==Dx?(se(t.CULL_FACE),V!==C&&(V===Pm?t.cullFace(t.BACK):V===Nx?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ye(t.CULL_FACE),C=V}function Ie(V){V!==L&&(z&&t.lineWidth(V),L=V)}function ot(V,xe,j){V?(se(t.POLYGON_OFFSET_FILL),(N!==xe||U!==j)&&(t.polygonOffset(xe,j),N=xe,U=j)):ye(t.POLYGON_OFFSET_FILL)}function Pe(V){V?se(t.SCISSOR_TEST):ye(t.SCISSOR_TEST)}function P(V){V===void 0&&(V=t.TEXTURE0+I-1),te!==V&&(t.activeTexture(V),te=V)}function E(V,xe,j){j===void 0&&(te===null?j=t.TEXTURE0+I-1:j=te);let ie=J[j];ie===void 0&&(ie={type:void 0,texture:void 0},J[j]=ie),(ie.type!==V||ie.texture!==xe)&&(te!==j&&(t.activeTexture(j),te=j),t.bindTexture(V,xe||re[V]),ie.type=V,ie.texture=xe)}function q(){let V=J[te];V!==void 0&&V.type!==void 0&&(t.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Z(){try{t.compressedTexImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{t.compressedTexImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{t.texSubImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{t.texSubImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $e(){try{t.texStorage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{t.texStorage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{t.texImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{t.texImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(V){oe.equals(V)===!1&&(t.scissor(V.x,V.y,V.z,V.w),oe.copy(V))}function Ee(V){B.equals(V)===!1&&(t.viewport(V.x,V.y,V.z,V.w),B.copy(V))}function je(V,xe){let j=c.get(xe);j===void 0&&(j=new WeakMap,c.set(xe,j));let ie=j.get(V);ie===void 0&&(ie=t.getUniformBlockIndex(xe,V.name),j.set(V,ie))}function Xe(V,xe){let ie=c.get(xe).get(V);l.get(xe)!==ie&&(t.uniformBlockBinding(xe,ie,V.__bindingPointIndex),l.set(xe,ie))}function pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},te=null,J={},d={},f=new WeakMap,m=[],g=null,x=!1,p=null,h=null,y=null,v=null,_=null,T=null,b=null,A=new Ge(0,0,0),R=0,w=!1,M=null,C=null,L=null,N=null,U=null,oe.set(0,0,t.canvas.width,t.canvas.height),B.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:ye,bindFramebuffer:me,drawBuffers:Re,useProgram:_e,setBlending:F,setMaterial:Ke,setFlipSided:We,setCullFace:ke,setLineWidth:Ie,setPolygonOffset:ot,setScissorTest:Pe,activeTexture:P,bindTexture:E,unbindTexture:q,compressedTexImage2D:Z,compressedTexImage3D:X,texImage2D:be,texImage3D:Ue,updateUBOMapping:je,uniformBlockBinding:Xe,texStorage2D:$e,texStorage3D:he,texSubImage2D:$,texSubImage3D:le,compressedTexSubImage2D:ne,compressedTexSubImage3D:pe,scissor:ze,viewport:Ee,reset:pt}}function XC(t,e,n,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):fl("canvas")}function x(P,E,q){let Z=1,X=Pe(P);if((X.width>q||X.height>q)&&(Z=q/Math.max(X.width,X.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(Z*X.width),le=Math.floor(Z*X.height);d===void 0&&(d=g($,le));let ne=E?g($,le):d;return ne.width=$,ne.height=le,ne.getContext("2d").drawImage(P,0,0,$,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+$+"x"+le+")."),ne}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),P;return P}function p(P){return P.generateMipmaps}function h(P){t.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function v(P,E,q,Z,X=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=E;if(E===t.RED&&(q===t.FLOAT&&($=t.R32F),q===t.HALF_FLOAT&&($=t.R16F),q===t.UNSIGNED_BYTE&&($=t.R8)),E===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&($=t.R8UI),q===t.UNSIGNED_SHORT&&($=t.R16UI),q===t.UNSIGNED_INT&&($=t.R32UI),q===t.BYTE&&($=t.R8I),q===t.SHORT&&($=t.R16I),q===t.INT&&($=t.R32I)),E===t.RG&&(q===t.FLOAT&&($=t.RG32F),q===t.HALF_FLOAT&&($=t.RG16F),q===t.UNSIGNED_BYTE&&($=t.RG8)),E===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&($=t.RG8UI),q===t.UNSIGNED_SHORT&&($=t.RG16UI),q===t.UNSIGNED_INT&&($=t.RG32UI),q===t.BYTE&&($=t.RG8I),q===t.SHORT&&($=t.RG16I),q===t.INT&&($=t.RG32I)),E===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&($=t.RGB8UI),q===t.UNSIGNED_SHORT&&($=t.RGB16UI),q===t.UNSIGNED_INT&&($=t.RGB32UI),q===t.BYTE&&($=t.RGB8I),q===t.SHORT&&($=t.RGB16I),q===t.INT&&($=t.RGB32I)),E===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&($=t.RGBA8UI),q===t.UNSIGNED_SHORT&&($=t.RGBA16UI),q===t.UNSIGNED_INT&&($=t.RGBA32UI),q===t.BYTE&&($=t.RGBA8I),q===t.SHORT&&($=t.RGBA16I),q===t.INT&&($=t.RGBA32I)),E===t.RGB&&q===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),E===t.RGBA){let le=X?ul:st.getTransfer(Z);q===t.FLOAT&&($=t.RGBA32F),q===t.HALF_FLOAT&&($=t.RGBA16F),q===t.UNSIGNED_BYTE&&($=le===dt?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(P,E){let q;return P?E===null||E===Zr||E===Ds?q=t.DEPTH24_STENCIL8:E===Ti?q=t.DEPTH32F_STENCIL8:E===Yo&&(q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zr||E===Ds?q=t.DEPTH_COMPONENT24:E===Ti?q=t.DEPTH_COMPONENT32F:E===Yo&&(q=t.DEPTH_COMPONENT16),q}function T(P,E){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rn&&P.minFilter!==Si?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){let E=P.target;E.removeEventListener("dispose",b),R(E),E.isVideoTexture&&u.delete(E)}function A(P){let E=P.target;E.removeEventListener("dispose",A),M(E)}function R(P){let E=i.get(P);if(E.__webglInit===void 0)return;let q=P.source,Z=f.get(q);if(Z){let X=Z[E.__cacheKey];X.usedTimes--,X.usedTimes===0&&w(P),Object.keys(Z).length===0&&f.delete(q)}i.remove(P)}function w(P){let E=i.get(P);t.deleteTexture(E.__webglTexture);let q=P.source,Z=f.get(q);delete Z[E.__cacheKey],o.memory.textures--}function M(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let X=0;X<E.__webglFramebuffer[Z].length;X++)t.deleteFramebuffer(E.__webglFramebuffer[Z][X]);else t.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)t.deleteFramebuffer(E.__webglFramebuffer[Z]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=P.textures;for(let Z=0,X=q.length;Z<X;Z++){let $=i.get(q[Z]);$.__webglTexture&&(t.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(q[Z])}i.remove(P)}let C=0;function L(){C=0}function N(){let P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function U(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function I(P,E){let q=i.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){let Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(q,P,E);return}}n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+E)}function z(P,E){let q=i.get(P);if(P.version>0&&q.__version!==P.version){B(q,P,E);return}n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+E)}function Y(P,E){let q=i.get(P);if(P.version>0&&q.__version!==P.version){B(q,P,E);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+E)}function H(P,E){let q=i.get(P);if(P.version>0&&q.__version!==P.version){K(q,P,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+E)}let te={[Xu]:t.REPEAT,[Hr]:t.CLAMP_TO_EDGE,[qu]:t.MIRRORED_REPEAT},J={[Rn]:t.NEAREST,[a_]:t.NEAREST_MIPMAP_NEAREST,[Ll]:t.NEAREST_MIPMAP_LINEAR,[Si]:t.LINEAR,[Ih]:t.LINEAR_MIPMAP_NEAREST,[$r]:t.LINEAR_MIPMAP_LINEAR},de={[h_]:t.NEVER,[y_]:t.ALWAYS,[f_]:t.LESS,[Xm]:t.LEQUAL,[d_]:t.EQUAL,[g_]:t.GEQUAL,[p_]:t.GREATER,[m_]:t.NOTEQUAL};function we(P,E){if(E.type===Ti&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Si||E.magFilter===Ih||E.magFilter===Ll||E.magFilter===$r||E.minFilter===Si||E.minFilter===Ih||E.minFilter===Ll||E.minFilter===$r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,te[E.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,te[E.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,te[E.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,J[E.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,de[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rn||E.minFilter!==Ll&&E.minFilter!==$r||E.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function oe(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));let Z=E.source,X=f.get(Z);X===void 0&&(X={},f.set(Z,X));let $=U(E);if($!==P.__cacheKey){X[$]===void 0&&(X[$]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,q=!0),X[$].usedTimes++;let le=X[P.__cacheKey];le!==void 0&&(X[P.__cacheKey].usedTimes--,le.usedTimes===0&&w(E)),P.__cacheKey=$,P.__webglTexture=X[$].texture}return q}function B(P,E,q){let Z=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=t.TEXTURE_3D);let X=oe(P,E),$=E.source;n.bindTexture(Z,P.__webglTexture,t.TEXTURE0+q);let le=i.get($);if($.version!==le.__version||X===!0){n.activeTexture(t.TEXTURE0+q);let ne=st.getPrimaries(st.workingColorSpace),pe=E.colorSpace===fr?null:st.getPrimaries(E.colorSpace),$e=E.colorSpace===fr||ne===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let he=x(E.image,!1,r.maxTextureSize);he=ot(E,he);let be=s.convert(E.format,E.colorSpace),Ue=s.convert(E.type),ze=v(E.internalFormat,be,Ue,E.colorSpace,E.isVideoTexture);we(Z,E);let Ee,je=E.mipmaps,Xe=E.isVideoTexture!==!0,pt=le.__version===void 0||X===!0,V=$.dataReady,xe=T(E,he);if(E.isDepthTexture)ze=_(E.format===Es,E.type),pt&&(Xe?n.texStorage2D(t.TEXTURE_2D,1,ze,he.width,he.height):n.texImage2D(t.TEXTURE_2D,0,ze,he.width,he.height,0,be,Ue,null));else if(E.isDataTexture)if(je.length>0){Xe&&pt&&n.texStorage2D(t.TEXTURE_2D,xe,ze,je[0].width,je[0].height);for(let j=0,ie=je.length;j<ie;j++)Ee=je[j],Xe?V&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,Ee.width,Ee.height,be,Ue,Ee.data):n.texImage2D(t.TEXTURE_2D,j,ze,Ee.width,Ee.height,0,be,Ue,Ee.data);E.generateMipmaps=!1}else Xe?(pt&&n.texStorage2D(t.TEXTURE_2D,xe,ze,he.width,he.height),V&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,he.width,he.height,be,Ue,he.data)):n.texImage2D(t.TEXTURE_2D,0,ze,he.width,he.height,0,be,Ue,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xe&&pt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,xe,ze,je[0].width,je[0].height,he.depth);for(let j=0,ie=je.length;j<ie;j++)if(Ee=je[j],E.format!==ri)if(be!==null)if(Xe){if(V)if(E.layerUpdates.size>0){let Me=Qm(Ee.width,Ee.height,E.format,E.type);for(let ge of E.layerUpdates){let He=Ee.data.subarray(ge*Me/Ee.data.BYTES_PER_ELEMENT,(ge+1)*Me/Ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,ge,Ee.width,Ee.height,1,be,He)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,Ee.width,Ee.height,he.depth,be,Ee.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,j,ze,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?V&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,Ee.width,Ee.height,he.depth,be,Ue,Ee.data):n.texImage3D(t.TEXTURE_2D_ARRAY,j,ze,Ee.width,Ee.height,he.depth,0,be,Ue,Ee.data)}else{Xe&&pt&&n.texStorage2D(t.TEXTURE_2D,xe,ze,je[0].width,je[0].height);for(let j=0,ie=je.length;j<ie;j++)Ee=je[j],E.format!==ri?be!==null?Xe?V&&n.compressedTexSubImage2D(t.TEXTURE_2D,j,0,0,Ee.width,Ee.height,be,Ee.data):n.compressedTexImage2D(t.TEXTURE_2D,j,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?V&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,Ee.width,Ee.height,be,Ue,Ee.data):n.texImage2D(t.TEXTURE_2D,j,ze,Ee.width,Ee.height,0,be,Ue,Ee.data)}else if(E.isDataArrayTexture)if(Xe){if(pt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,xe,ze,he.width,he.height,he.depth),V)if(E.layerUpdates.size>0){let j=Qm(he.width,he.height,E.format,E.type);for(let ie of E.layerUpdates){let Me=he.data.subarray(ie*j/he.data.BYTES_PER_ELEMENT,(ie+1)*j/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,be,Ue,Me)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,be,Ue,he.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ze,he.width,he.height,he.depth,0,be,Ue,he.data);else if(E.isData3DTexture)Xe?(pt&&n.texStorage3D(t.TEXTURE_3D,xe,ze,he.width,he.height,he.depth),V&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,be,Ue,he.data)):n.texImage3D(t.TEXTURE_3D,0,ze,he.width,he.height,he.depth,0,be,Ue,he.data);else if(E.isFramebufferTexture){if(pt)if(Xe)n.texStorage2D(t.TEXTURE_2D,xe,ze,he.width,he.height);else{let j=he.width,ie=he.height;for(let Me=0;Me<xe;Me++)n.texImage2D(t.TEXTURE_2D,Me,ze,j,ie,0,be,Ue,null),j>>=1,ie>>=1}}else if(je.length>0){if(Xe&&pt){let j=Pe(je[0]);n.texStorage2D(t.TEXTURE_2D,xe,ze,j.width,j.height)}for(let j=0,ie=je.length;j<ie;j++)Ee=je[j],Xe?V&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,be,Ue,Ee):n.texImage2D(t.TEXTURE_2D,j,ze,be,Ue,Ee);E.generateMipmaps=!1}else if(Xe){if(pt){let j=Pe(he);n.texStorage2D(t.TEXTURE_2D,xe,ze,j.width,j.height)}V&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,be,Ue,he)}else n.texImage2D(t.TEXTURE_2D,0,ze,be,Ue,he);p(E)&&h(Z),le.__version=$.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function K(P,E,q){if(E.image.length!==6)return;let Z=oe(P,E),X=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+q);let $=i.get(X);if(X.version!==$.__version||Z===!0){n.activeTexture(t.TEXTURE0+q);let le=st.getPrimaries(st.workingColorSpace),ne=E.colorSpace===fr?null:st.getPrimaries(E.colorSpace),pe=E.colorSpace===fr||le===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let $e=E.isCompressedTexture||E.image[0].isCompressedTexture,he=E.image[0]&&E.image[0].isDataTexture,be=[];for(let ie=0;ie<6;ie++)!$e&&!he?be[ie]=x(E.image[ie],!0,r.maxCubemapSize):be[ie]=he?E.image[ie].image:E.image[ie],be[ie]=ot(E,be[ie]);let Ue=be[0],ze=s.convert(E.format,E.colorSpace),Ee=s.convert(E.type),je=v(E.internalFormat,ze,Ee,E.colorSpace),Xe=E.isVideoTexture!==!0,pt=$.__version===void 0||Z===!0,V=X.dataReady,xe=T(E,Ue);we(t.TEXTURE_CUBE_MAP,E);let j;if($e){Xe&&pt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,xe,je,Ue.width,Ue.height);for(let ie=0;ie<6;ie++){j=be[ie].mipmaps;for(let Me=0;Me<j.length;Me++){let ge=j[Me];E.format!==ri?ze!==null?Xe?V&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me,0,0,ge.width,ge.height,ze,ge.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me,je,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me,0,0,ge.width,ge.height,ze,Ee,ge.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me,je,ge.width,ge.height,0,ze,Ee,ge.data)}}}else{if(j=E.mipmaps,Xe&&pt){j.length>0&&xe++;let ie=Pe(be[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,xe,je,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){Xe?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,be[ie].width,be[ie].height,ze,Ee,be[ie].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,je,be[ie].width,be[ie].height,0,ze,Ee,be[ie].data);for(let Me=0;Me<j.length;Me++){let He=j[Me].image[ie].image;Xe?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me+1,0,0,He.width,He.height,ze,Ee,He.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me+1,je,He.width,He.height,0,ze,Ee,He.data)}}else{Xe?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ze,Ee,be[ie]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,je,ze,Ee,be[ie]);for(let Me=0;Me<j.length;Me++){let ge=j[Me];Xe?V&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me+1,0,0,ze,Ee,ge.image[ie]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me+1,je,ze,Ee,ge.image[ie])}}}p(E)&&h(t.TEXTURE_CUBE_MAP),$.__version=X.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function re(P,E,q,Z,X,$){let le=s.convert(q.format,q.colorSpace),ne=s.convert(q.type),pe=v(q.internalFormat,le,ne,q.colorSpace),$e=i.get(E),he=i.get(q);if(he.__renderTarget=E,!$e.__hasExternalTextures){let be=Math.max(1,E.width>>$),Ue=Math.max(1,E.height>>$);X===t.TEXTURE_3D||X===t.TEXTURE_2D_ARRAY?n.texImage3D(X,$,pe,be,Ue,E.depth,0,le,ne,null):n.texImage2D(X,$,pe,be,Ue,0,le,ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),ke(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Z,X,he.__webglTexture,0,We(E)):(X===t.TEXTURE_2D||X>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Z,X,he.__webglTexture,$),n.bindFramebuffer(t.FRAMEBUFFER,null)}function se(P,E,q){if(t.bindRenderbuffer(t.RENDERBUFFER,P),E.depthBuffer){let Z=E.depthTexture,X=Z&&Z.isDepthTexture?Z.type:null,$=_(E.stencilBuffer,X),le=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=We(E);ke(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ne,$,E.width,E.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,$,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,$,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,P)}else{let Z=E.textures;for(let X=0;X<Z.length;X++){let $=Z[X],le=s.convert($.format,$.colorSpace),ne=s.convert($.type),pe=v($.internalFormat,le,ne,$.colorSpace),$e=We(E);q&&ke(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,$e,pe,E.width,E.height):ke(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$e,pe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,pe,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ye(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);let X=Z.__webglTexture,$=We(E);if(E.depthTexture.format===Ms)ke(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,X,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,X,0);else if(E.depthTexture.format===Es)ke(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,X,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function me(P){let E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let X=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",X)};Z.addEventListener("dispose",X),E.__depthDisposeCallback=X}E.__boundDepthTexture=Z}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ye(E.__webglFramebuffer,P)}else if(q){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=t.createRenderbuffer(),se(E.__webglDepthbuffer[Z],P,!1);else{let X=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[Z];t.bindRenderbuffer(t.RENDERBUFFER,$),t.framebufferRenderbuffer(t.FRAMEBUFFER,X,t.RENDERBUFFER,$)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),se(E.__webglDepthbuffer,P,!1);else{let Z=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,Z,t.RENDERBUFFER,X)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Re(P,E,q){let Z=i.get(P);E!==void 0&&re(Z.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&me(P)}function _e(P){let E=P.texture,q=i.get(P),Z=i.get(E);P.addEventListener("dispose",A);let X=P.textures,$=P.isWebGLCubeRenderTarget===!0,le=X.length>1;if(le||(Z.__webglTexture===void 0&&(Z.__webglTexture=t.createTexture()),Z.__version=E.version,o.memory.textures++),$){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let pe=0;pe<E.mipmaps.length;pe++)q.__webglFramebuffer[ne][pe]=t.createFramebuffer()}else q.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<E.mipmaps.length;ne++)q.__webglFramebuffer[ne]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(le)for(let ne=0,pe=X.length;ne<pe;ne++){let $e=i.get(X[ne]);$e.__webglTexture===void 0&&($e.__webglTexture=t.createTexture(),o.memory.textures++)}if(P.samples>0&&ke(P)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<X.length;ne++){let pe=X[ne];q.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let $e=s.convert(pe.format,pe.colorSpace),he=s.convert(pe.type),be=v(pe.internalFormat,$e,he,pe.colorSpace,P.isXRRenderTarget===!0),Ue=We(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ue,be,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),se(q.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if($){n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture),we(t.TEXTURE_CUBE_MAP,E);for(let ne=0;ne<6;ne++)if(E.mipmaps&&E.mipmaps.length>0)for(let pe=0;pe<E.mipmaps.length;pe++)re(q.__webglFramebuffer[ne][pe],P,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe);else re(q.__webglFramebuffer[ne],P,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);p(E)&&h(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(le){for(let ne=0,pe=X.length;ne<pe;ne++){let $e=X[ne],he=i.get($e);n.bindTexture(t.TEXTURE_2D,he.__webglTexture),we(t.TEXTURE_2D,$e),re(q.__webglFramebuffer,P,$e,t.COLOR_ATTACHMENT0+ne,t.TEXTURE_2D,0),p($e)&&h(t.TEXTURE_2D)}n.unbindTexture()}else{let ne=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,Z.__webglTexture),we(ne,E),E.mipmaps&&E.mipmaps.length>0)for(let pe=0;pe<E.mipmaps.length;pe++)re(q.__webglFramebuffer[pe],P,E,t.COLOR_ATTACHMENT0,ne,pe);else re(q.__webglFramebuffer,P,E,t.COLOR_ATTACHMENT0,ne,0);p(E)&&h(ne),n.unbindTexture()}P.depthBuffer&&me(P)}function De(P){let E=P.textures;for(let q=0,Z=E.length;q<Z;q++){let X=E[q];if(p(X)){let $=y(P),le=i.get(X).__webglTexture;n.bindTexture($,le),h($),n.unbindTexture()}}}let lt=[],F=[];function Ke(P){if(P.samples>0){if(ke(P)===!1){let E=P.textures,q=P.width,Z=P.height,X=t.COLOR_BUFFER_BIT,$=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=i.get(P),ne=E.length>1;if(ne)for(let pe=0;pe<E.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let pe=0;pe<E.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(X|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(X|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,le.__webglColorRenderbuffer[pe]);let $e=i.get(E[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$e,0)}t.blitFramebuffer(0,0,q,Z,0,0,q,Z,X,t.NEAREST),l===!0&&(lt.length=0,F.length=0,lt.push(t.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(lt.push($),F.push($),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,F)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,lt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let pe=0;pe<E.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,le.__webglColorRenderbuffer[pe]);let $e=i.get(E[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,$e,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function We(P){return Math.min(r.maxSamples,P.samples)}function ke(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function ot(P,E){let q=P.colorSpace,Z=P.format,X=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ts&&q!==fr&&(st.getTransfer(q)===dt?(Z!==ri||X!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=Re,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ke}function qC(t,e){function n(i,r=fr){let s,o=st.getTransfer(r);if(i===Bi)return t.UNSIGNED_BYTE;if(i===Dh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Nh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Om)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Um)return t.BYTE;if(i===Fm)return t.SHORT;if(i===Yo)return t.UNSIGNED_SHORT;if(i===Lh)return t.INT;if(i===Zr)return t.UNSIGNED_INT;if(i===Ti)return t.FLOAT;if(i===$o)return t.HALF_FLOAT;if(i===km)return t.ALPHA;if(i===Bm)return t.RGB;if(i===ri)return t.RGBA;if(i===zm)return t.LUMINANCE;if(i===Vm)return t.LUMINANCE_ALPHA;if(i===Ms)return t.DEPTH_COMPONENT;if(i===Es)return t.DEPTH_STENCIL;if(i===Uh)return t.RED;if(i===Fh)return t.RED_INTEGER;if(i===Hm)return t.RG;if(i===Oh)return t.RG_INTEGER;if(i===kh)return t.RGBA_INTEGER;if(i===Dl||i===Nl||i===Ul||i===Fl)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Dl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Dl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ul)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bh||i===zh||i===Vh||i===Hh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Bh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gh||i===Wh||i===Xh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gh||i===Wh)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qh||i===Yh||i===$h||i===Zh||i===Jh||i===Kh||i===jh||i===Qh||i===ef||i===tf||i===nf||i===rf||i===sf||i===of)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$h)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ef)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===of)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===af||i===lf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ol)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===af)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gm||i===cf||i===uf||i===hf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ol)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var YC={type:"move"},Bl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=n.getJointPose(x,i),h=this._getHandJoint(c,x);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(YC)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},$C=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let r=new Pn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new zt({vertexShader:$C,fragmentShader:ZC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new bt(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dg=class extends sr{constructor(e,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,g=null,x=new fg,p=n.getContextAttributes(),h=null,y=null,v=[],_=[],T=new Oe,b=null,A=new Cn;A.viewport=new Mt;let R=new Cn;R.viewport=new Mt;let w=[A,R],M=new xh,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let K=v[B];return K===void 0&&(K=new Bl,v[B]=K),K.getTargetRaySpace()},this.getControllerGrip=function(B){let K=v[B];return K===void 0&&(K=new Bl,v[B]=K),K.getGripSpace()},this.getHand=function(B){let K=v[B];return K===void 0&&(K=new Bl,v[B]=K),K.getHandSpace()};function N(B){let K=_.indexOf(B.inputSource);if(K===-1)return;let re=v[K];re!==void 0&&(re.update(B.inputSource,B.frame,c||o),re.dispatchEvent({type:B.type,data:B.inputSource}))}function U(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",I);for(let B=0;B<v.length;B++){let K=_[B];K!==null&&(_[B]=null,v[B].disconnect(K))}C=null,L=null,x.reset(),e.setRenderTarget(h),m=null,f=null,d=null,r=null,y=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",U),r.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,K),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Fi(m.framebufferWidth,m.framebufferHeight,{format:ri,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,re=null,se=null;p.depth&&(se=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,K=p.stencil?Es:Ms,re=p.stencil?Ds:Zr);let ye={colorFormat:n.RGBA8,depthFormat:se,scaleFactor:s};d=new XRWebGLBinding(r,n),f=d.createProjectionLayer(ye),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Fi(f.textureWidth,f.textureHeight,{format:ri,type:Bi,depthTexture:new Sl(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function I(B){for(let K=0;K<B.removed.length;K++){let re=B.removed[K],se=_.indexOf(re);se>=0&&(_[se]=null,v[se].disconnect(re))}for(let K=0;K<B.added.length;K++){let re=B.added[K],se=_.indexOf(re);if(se===-1){for(let me=0;me<v.length;me++)if(me>=_.length){_.push(re),se=me;break}else if(_[me]===null){_[me]=re,se=me;break}if(se===-1)break}let ye=v[se];ye&&ye.connect(re)}}let z=new O,Y=new O;function H(B,K,re){z.setFromMatrixPosition(K.matrixWorld),Y.setFromMatrixPosition(re.matrixWorld);let se=z.distanceTo(Y),ye=K.projectionMatrix.elements,me=re.projectionMatrix.elements,Re=ye[14]/(ye[10]-1),_e=ye[14]/(ye[10]+1),De=(ye[9]+1)/ye[5],lt=(ye[9]-1)/ye[5],F=(ye[8]-1)/ye[0],Ke=(me[8]+1)/me[0],We=Re*F,ke=Re*Ke,Ie=se/(-F+Ke),ot=Ie*-F;if(K.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ot),B.translateZ(Ie),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ye[10]===-1)B.projectionMatrix.copy(K.projectionMatrix),B.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Pe=Re+Ie,P=_e+Ie,E=We-ot,q=ke+(se-ot),Z=De*_e/P*Pe,X=lt*_e/P*Pe;B.projectionMatrix.makePerspective(E,q,Z,X,Pe,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function te(B,K){K===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(K.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let K=B.near,re=B.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(re=x.depthFar)),M.near=R.near=A.near=K,M.far=R.far=A.far=re,(C!==M.near||L!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,L=M.far),A.layers.mask=B.layers.mask|2,R.layers.mask=B.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;let se=B.parent,ye=M.cameras;te(M,se);for(let me=0;me<ye.length;me++)te(ye[me],se);ye.length===2?H(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),J(B,M,se)};function J(B,K,re){re===null?B.matrix.copy(K.matrixWorld):(B.matrix.copy(re.matrixWorld),B.matrix.invert(),B.matrix.multiply(K.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(K.projectionMatrix),B.projectionMatrixInverse.copy(K.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Vo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let de=null;function we(B,K){if(u=K.getViewerPose(c||o),g=K,u!==null){let re=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let se=!1;re.length!==M.cameras.length&&(M.cameras.length=0,se=!0);for(let me=0;me<re.length;me++){let Re=re[me],_e=null;if(m!==null)_e=m.getViewport(Re);else{let lt=d.getViewSubImage(f,Re);_e=lt.viewport,me===0&&(e.setRenderTargetTextures(y,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(y))}let De=w[me];De===void 0&&(De=new Cn,De.layers.enable(me),De.viewport=new Mt,w[me]=De),De.matrix.fromArray(Re.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Re.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(_e.x,_e.y,_e.width,_e.height),me===0&&(M.matrix.copy(De.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),se===!0&&M.cameras.push(De)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let me=d.getDepthInformation(re[0]);me&&me.isValid&&me.texture&&x.init(e,me,r.renderState)}}for(let re=0;re<v.length;re++){let se=_[re],ye=v[re];se!==null&&ye!==void 0&&ye.update(se,K,c||o)}de&&de(B,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let oe=new $_;oe.setAnimationLoop(we),this.setAnimationLoop=function(B){de=B},this.dispose=function(){}}},Os=new Ei,JC=new et;function KC(t,e){function n(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Zm(t)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,y,v,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),d(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,_)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),x(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,y,v):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,n(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,n(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,n(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===_n&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,n(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===_n&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,n(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,n(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let y=e.get(h),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,Os.copy(_),Os.x*=-1,Os.y*=-1,Os.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),p.envMapRotation.value.setFromMatrix4(JC.makeRotationFromEuler(Os)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,n(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,y,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=v*.5,h.map&&(p.map.value=h.map,n(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,n(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,n(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,n(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===_n&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){let y=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jC(t,e,n,i){let r={},s={},o=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=r[y.id];_===void 0&&(g(y),_=u(y),r[y.id]=_,y.addEventListener("dispose",p));let T=v.program;i.updateUBOMapping(y,T);let b=e.render.frame;s[y.id]!==b&&(f(y),s[y.id]=b)}function u(y){let v=d();y.__bindingPointIndex=v;let _=t.createBuffer(),T=y.__size,b=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,T,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=r[y.id],_=y.uniforms,T=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let b=0,A=_.length;b<A;b++){let R=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,M=R.length;w<M;w++){let C=R[w];if(m(C,b,w,T)===!0){let L=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],U=0;for(let I=0;I<N.length;I++){let z=N[I],Y=x(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,t.bufferSubData(t.UNIFORM_BUFFER,L+U,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,L,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(y,v,_,T){let b=y.value,A=v+"_"+_;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{let R=T[A];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[A]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(y){let v=y.uniforms,_=0,T=16;for(let A=0,R=v.length;A<R;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,C=w.length;M<C;M++){let L=w[M],N=Array.isArray(L.value)?L.value:[L.value];for(let U=0,I=N.length;U<I;U++){let z=N[U],Y=x(z),H=_%T,te=H%Y.boundary,J=H+te;_+=te,J!==0&&T-J<Y.storage&&(_+=T-J),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=Y.storage}}}let b=_%T;return b>0&&(_+=T-b),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),t.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function h(){for(let y in r)t.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var gf=class{constructor(e={}){let{canvas:n=v_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,h=null,y=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=hr,this.toneMappingExposure=1;let _=this,T=!1,b=0,A=0,R=null,w=-1,M=null,C=new Mt,L=new Mt,N=null,U=new Ge(0),I=0,z=n.width,Y=n.height,H=1,te=null,J=null,de=new Mt(0,0,z,Y),we=new Mt(0,0,z,Y),oe=!1,B=new Go,K=!1,re=!1,se=new et,ye=new et,me=new O,Re=new Mt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function lt(){return R===null?H:1}let F=i;function Ke(S,D){return n.getContext(S,D)}try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"171"}`),n.addEventListener("webglcontextlost",ie,!1),n.addEventListener("webglcontextrestored",Me,!1),n.addEventListener("webglcontextcreationerror",ge,!1),F===null){let D="webgl2";if(F=Ke(D,S),F===null)throw Ke(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let We,ke,Ie,ot,Pe,P,E,q,Z,X,$,le,ne,pe,$e,he,be,Ue,ze,Ee,je,Xe,pt,V;function xe(){We=new mA(F),We.init(),Xe=new qC(F,We),ke=new cA(F,We,e,Xe),Ie=new WC(F,We),ke.reverseDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),ot=new vA(F),Pe=new IC,P=new XC(F,We,Ie,Pe,ke,Xe,ot),E=new hA(_),q=new pA(_),Z=new TE(F),pt=new aA(F,Z),X=new gA(F,Z,ot,pt),$=new _A(F,X,Z,ot),ze=new xA(F,ke,P),he=new uA(Pe),le=new PC(_,E,q,We,ke,pt,he),ne=new KC(_,Pe),pe=new DC,$e=new BC(We),Ue=new oA(_,E,q,Ie,$,m,l),be=new HC(_,$,ke),V=new jC(F,ot,ke,Ie),Ee=new lA(F,We,ot),je=new yA(F,We,ot),ot.programs=le.programs,_.capabilities=ke,_.extensions=We,_.properties=Pe,_.renderLists=pe,_.shadowMap=be,_.state=Ie,_.info=ot}xe();let j=new dg(_,F);this.xr=j,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=We.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=We.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(z,Y,!1))},this.getSize=function(S){return S.set(z,Y)},this.setSize=function(S,D,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,Y=D,n.width=Math.floor(S*H),n.height=Math.floor(D*H),G===!0&&(n.style.width=S+"px",n.style.height=D+"px"),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(z*H,Y*H).floor()},this.setDrawingBufferSize=function(S,D,G){z=S,Y=D,H=G,n.width=Math.floor(S*G),n.height=Math.floor(D*G),this.setViewport(0,0,S,D)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(de)},this.setViewport=function(S,D,G,W){S.isVector4?de.set(S.x,S.y,S.z,S.w):de.set(S,D,G,W),Ie.viewport(C.copy(de).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(we)},this.setScissor=function(S,D,G,W){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,D,G,W),Ie.scissor(L.copy(we).multiplyScalar(H).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(S){Ie.setScissorTest(oe=S)},this.setOpaqueSort=function(S){te=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(S=!0,D=!0,G=!0){let W=0;if(S){let k=!1;if(R!==null){let ee=R.texture.format;k=ee===kh||ee===Oh||ee===Fh}if(k){let ee=R.texture.type,fe=ee===Bi||ee===Zr||ee===Yo||ee===Ds||ee===Dh||ee===Nh,Se=Ue.getClearColor(),Ae=Ue.getClearAlpha(),Be=Se.r,Ve=Se.g,Ne=Se.b;fe?(g[0]=Be,g[1]=Ve,g[2]=Ne,g[3]=Ae,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Be,x[1]=Ve,x[2]=Ne,x[3]=Ae,F.clearBufferiv(F.COLOR,0,x))}else W|=F.COLOR_BUFFER_BIT}D&&(W|=F.DEPTH_BUFFER_BIT),G&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",Me,!1),n.removeEventListener("webglcontextcreationerror",ge,!1),Ue.dispose(),pe.dispose(),$e.dispose(),Pe.dispose(),E.dispose(),q.dispose(),$.dispose(),pt.dispose(),V.dispose(),le.dispose(),j.dispose(),j.removeEventListener("sessionstart",ra),j.removeEventListener("sessionend",tn),ci.stop()};function ie(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=ot.autoReset,D=be.enabled,G=be.autoUpdate,W=be.needsUpdate,k=be.type;xe(),ot.autoReset=S,be.enabled=D,be.autoUpdate=G,be.needsUpdate=W,be.type=k}function ge(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function He(S){let D=S.target;D.removeEventListener("dispose",He),mt(D)}function mt(S){Lt(S),Pe.remove(S)}function Lt(S){let D=Pe.get(S).programs;D!==void 0&&(D.forEach(function(G){le.releaseProgram(G)}),S.isShaderMaterial&&le.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,G,W,k,ee){D===null&&(D=_e);let fe=k.isMesh&&k.matrixWorld.determinant()<0,Se=Q(S,D,G,W,k);Ie.setMaterial(W,fe);let Ae=G.index,Be=1;if(W.wireframe===!0){if(Ae=X.getWireframeAttribute(G),Ae===void 0)return;Be=2}let Ve=G.drawRange,Ne=G.attributes.position,it=Ve.start*Be,ut=(Ve.start+Ve.count)*Be;ee!==null&&(it=Math.max(it,ee.start*Be),ut=Math.min(ut,(ee.start+ee.count)*Be)),Ae!==null?(it=Math.max(it,0),ut=Math.min(ut,Ae.count)):Ne!=null&&(it=Math.max(it,0),ut=Math.min(ut,Ne.count));let Ut=ut-it;if(Ut<0||Ut===1/0)return;pt.setup(k,W,Se,G,Ae);let Pt,at=Ee;if(Ae!==null&&(Pt=Z.get(Ae),at=je,at.setIndex(Pt)),k.isMesh)W.wireframe===!0?(Ie.setLineWidth(W.wireframeLinewidth*lt()),at.setMode(F.LINES)):at.setMode(F.TRIANGLES);else if(k.isLine){let Fe=W.linewidth;Fe===void 0&&(Fe=1),Ie.setLineWidth(Fe*lt()),k.isLineSegments?at.setMode(F.LINES):k.isLineLoop?at.setMode(F.LINE_LOOP):at.setMode(F.LINE_STRIP)}else k.isPoints?at.setMode(F.POINTS):k.isSprite&&at.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)at.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))at.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Fe=k._multiDrawStarts,Yt=k._multiDrawCounts,ht=k._multiDrawCount,ui=Ae?Z.get(Ae).bytesPerElement:1,Xs=Pe.get(W).currentProgram.getUniforms();for(let Nn=0;Nn<ht;Nn++)Xs.setValue(F,"_gl_DrawID",Nn),at.render(Fe[Nn]/ui,Yt[Nn])}else if(k.isInstancedMesh)at.renderInstances(it,Ut,k.count);else if(G.isInstancedBufferGeometry){let Fe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Yt=Math.min(G.instanceCount,Fe);at.renderInstances(it,Ut,Yt)}else at.render(it,Ut)};function ct(S,D,G){S.transparent===!0&&S.side===jt&&S.forceSinglePass===!1?(S.side=_n,S.needsUpdate=!0,jr(S,D,G),S.side=rr,S.needsUpdate=!0,jr(S,D,G),S.side=jt):jr(S,D,G)}this.compile=function(S,D,G=null){G===null&&(G=S),h=$e.get(G),h.init(D),v.push(h),G.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),S!==G&&S.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),h.setupLights();let W=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ee=k.material;if(ee)if(Array.isArray(ee))for(let fe=0;fe<ee.length;fe++){let Se=ee[fe];ct(Se,G,k),W.add(Se)}else ct(ee,G,k),W.add(ee)}),v.pop(),h=null,W},this.compileAsync=function(S,D,G=null){let W=this.compile(S,D,G);return new Promise(k=>{function ee(){if(W.forEach(function(fe){Pe.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){k(S);return}setTimeout(ee,10)}We.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let en=null;function Ln(S){en&&en(S)}function ra(){ci.stop()}function tn(){ci.start()}let ci=new $_;ci.setAnimationLoop(Ln),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(S){en=S,j.setAnimationLoop(S),S===null?ci.stop():ci.start()},j.addEventListener("sessionstart",ra),j.addEventListener("sessionend",tn),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(D),D=j.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,D,R),h=$e.get(S,v.length),h.init(D),v.push(h),ye.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),B.setFromProjectionMatrix(ye),re=this.localClippingEnabled,K=he.init(this.clippingPlanes,re),p=pe.get(S,y.length),p.init(),y.push(p),j.enabled===!0&&j.isPresenting===!0){let ee=_.xr.getDepthSensingMesh();ee!==null&&Vi(ee,D,-1/0,_.sortObjects)}Vi(S,D,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(te,J),De=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,De&&Ue.addToRenderList(p,S),this.info.render.frame++,K===!0&&he.beginShadows();let G=h.state.shadowsArray;be.render(G,S,D),K===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=p.opaque,k=p.transmissive;if(h.setupLights(),D.isArrayCamera){let ee=D.cameras;if(k.length>0)for(let fe=0,Se=ee.length;fe<Se;fe++){let Ae=ee[fe];Kl(W,k,S,Ae)}De&&Ue.render(S);for(let fe=0,Se=ee.length;fe<Se;fe++){let Ae=ee[fe];Jl(p,S,Ae,Ae.viewport)}}else k.length>0&&Kl(W,k,S,D),De&&Ue.render(S),Jl(p,S,D);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(_,S,D),pt.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(h=v[v.length-1],K===!0&&he.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Vi(S,D,G,W){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)h.pushLight(S),S.castShadow&&h.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||B.intersectsSprite(S)){W&&Re.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);let fe=$.update(S),Se=S.material;Se.visible&&p.push(S,fe,Se,G,Re.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||B.intersectsObject(S))){let fe=$.update(S),Se=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Re.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Re.copy(fe.boundingSphere.center)),Re.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(Se)){let Ae=fe.groups;for(let Be=0,Ve=Ae.length;Be<Ve;Be++){let Ne=Ae[Be],it=Se[Ne.materialIndex];it&&it.visible&&p.push(S,fe,it,G,Re.z,Ne)}}else Se.visible&&p.push(S,fe,Se,G,Re.z,null)}}let ee=S.children;for(let fe=0,Se=ee.length;fe<Se;fe++)Vi(ee[fe],D,G,W)}function Jl(S,D,G,W){let k=S.opaque,ee=S.transmissive,fe=S.transparent;h.setupLightsView(G),K===!0&&he.setGlobalState(_.clippingPlanes,G),W&&Ie.viewport(C.copy(W)),k.length>0&&Ws(k,D,G),ee.length>0&&Ws(ee,D,G),fe.length>0&&Ws(fe,D,G),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Kl(S,D,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[W.id]===void 0&&(h.state.transmissionRenderTarget[W.id]=new Fi(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?$o:Bi,minFilter:$r,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ee=h.state.transmissionRenderTarget[W.id],fe=W.viewport||C;ee.setSize(fe.z,fe.w);let Se=_.getRenderTarget();_.setRenderTarget(ee),_.getClearColor(U),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear(),De&&Ue.render(G);let Ae=_.toneMapping;_.toneMapping=hr;let Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),h.setupLightsView(W),K===!0&&he.setGlobalState(_.clippingPlanes,W),Ws(S,G,W),P.updateMultisampleRenderTarget(ee),P.updateRenderTargetMipmap(ee),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ne=0,it=D.length;Ne<it;Ne++){let ut=D[Ne],Ut=ut.object,Pt=ut.geometry,at=ut.material,Fe=ut.group;if(at.side===jt&&Ut.layers.test(W.layers)){let Yt=at.side;at.side=_n,at.needsUpdate=!0,jl(Ut,G,W,Pt,at,Fe),at.side=Yt,at.needsUpdate=!0,Ve=!0}}Ve===!0&&(P.updateMultisampleRenderTarget(ee),P.updateRenderTargetMipmap(ee))}_.setRenderTarget(Se),_.setClearColor(U,I),Be!==void 0&&(W.viewport=Be),_.toneMapping=Ae}function Ws(S,D,G){let W=D.isScene===!0?D.overrideMaterial:null;for(let k=0,ee=S.length;k<ee;k++){let fe=S[k],Se=fe.object,Ae=fe.geometry,Be=W===null?fe.material:W,Ve=fe.group;Se.layers.test(G.layers)&&jl(Se,D,G,Ae,Be,Ve)}}function jl(S,D,G,W,k,ee){S.onBeforeRender(_,D,G,W,k,ee),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,D,G,W,S,ee),k.transparent===!0&&k.side===jt&&k.forceSinglePass===!1?(k.side=_n,k.needsUpdate=!0,_.renderBufferDirect(G,D,W,k,S,ee),k.side=rr,k.needsUpdate=!0,_.renderBufferDirect(G,D,W,k,S,ee),k.side=jt):_.renderBufferDirect(G,D,W,k,S,ee),S.onAfterRender(_,D,G,W,k,ee)}function jr(S,D,G){D.isScene!==!0&&(D=_e);let W=Pe.get(S),k=h.state.lights,ee=h.state.shadowsArray,fe=k.state.version,Se=le.getParameters(S,k.state,ee,D,G),Ae=le.getProgramCacheKey(Se),Be=W.programs;W.environment=S.isMeshStandardMaterial?D.environment:null,W.fog=D.fog,W.envMap=(S.isMeshStandardMaterial?q:E).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Be===void 0&&(S.addEventListener("dispose",He),Be=new Map,W.programs=Be);let Ve=Be.get(Ae);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===fe)return sa(S,Se),Ve}else Se.uniforms=le.getUniforms(S),S.onBeforeCompile(Se,_),Ve=le.acquireProgram(Se,Ae),Be.set(Ae,Ve),W.uniforms=Se.uniforms;let Ne=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=he.uniform),sa(S,Se),W.needsLights=Te(S),W.lightsStateVersion=fe,W.needsLights&&(Ne.ambientLightColor.value=k.state.ambient,Ne.lightProbe.value=k.state.probe,Ne.directionalLights.value=k.state.directional,Ne.directionalLightShadows.value=k.state.directionalShadow,Ne.spotLights.value=k.state.spot,Ne.spotLightShadows.value=k.state.spotShadow,Ne.rectAreaLights.value=k.state.rectArea,Ne.ltc_1.value=k.state.rectAreaLTC1,Ne.ltc_2.value=k.state.rectAreaLTC2,Ne.pointLights.value=k.state.point,Ne.pointLightShadows.value=k.state.pointShadow,Ne.hemisphereLights.value=k.state.hemi,Ne.directionalShadowMap.value=k.state.directionalShadowMap,Ne.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ne.spotShadowMap.value=k.state.spotShadowMap,Ne.spotLightMatrix.value=k.state.spotLightMatrix,Ne.spotLightMap.value=k.state.spotLightMap,Ne.pointShadowMap.value=k.state.pointShadowMap,Ne.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ve,W.uniformsList=null,Ve}function Dn(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=jo.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function sa(S,D){let G=Pe.get(S);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Q(S,D,G,W,k){D.isScene!==!0&&(D=_e),P.resetTextureUnits();let ee=D.fog,fe=W.isMeshStandardMaterial?D.environment:null,Se=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ts,Ae=(W.isMeshStandardMaterial?q:E).get(W.envMap||fe),Be=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!G.morphAttributes.position,it=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,Ut=hr;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ut=_.toneMapping);let Pt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=Pt!==void 0?Pt.length:0,Fe=Pe.get(W),Yt=h.state.lights;if(K===!0&&(re===!0||S!==M)){let pn=S===M&&W.id===w;he.setState(W,S,pn)}let ht=!1;W.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Yt.state.version||Fe.outputColorSpace!==Se||k.isBatchedMesh&&Fe.batching===!1||!k.isBatchedMesh&&Fe.batching===!0||k.isBatchedMesh&&Fe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Fe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Fe.instancing===!1||!k.isInstancedMesh&&Fe.instancing===!0||k.isSkinnedMesh&&Fe.skinning===!1||!k.isSkinnedMesh&&Fe.skinning===!0||k.isInstancedMesh&&Fe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Fe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Fe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Fe.instancingMorph===!1&&k.morphTexture!==null||Fe.envMap!==Ae||W.fog===!0&&Fe.fog!==ee||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==he.numPlanes||Fe.numIntersection!==he.numIntersection)||Fe.vertexAlphas!==Be||Fe.vertexTangents!==Ve||Fe.morphTargets!==Ne||Fe.morphNormals!==it||Fe.morphColors!==ut||Fe.toneMapping!==Ut||Fe.morphTargetsCount!==at)&&(ht=!0):(ht=!0,Fe.__version=W.version);let ui=Fe.currentProgram;ht===!0&&(ui=jr(W,D,k));let Xs=!1,Nn=!1,oa=!1,Et=ui.getUniforms(),qn=Fe.uniforms;if(Ie.useProgram(ui.program)&&(Xs=!0,Nn=!0,oa=!0),W.id!==w&&(w=W.id,Nn=!0),Xs||M!==S){Ie.buffers.depth.getReversed()?(se.copy(S.projectionMatrix),__(se),M_(se),Et.setValue(F,"projectionMatrix",se)):Et.setValue(F,"projectionMatrix",S.projectionMatrix),Et.setValue(F,"viewMatrix",S.matrixWorldInverse);let Sn=Et.map.cameraPosition;Sn!==void 0&&Sn.setValue(F,me.setFromMatrixPosition(S.matrixWorld)),ke.logarithmicDepthBuffer&&Et.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Et.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Nn=!0,oa=!0)}if(k.isSkinnedMesh){Et.setOptional(F,k,"bindMatrix"),Et.setOptional(F,k,"bindMatrixInverse");let pn=k.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Et.setValue(F,"boneTexture",pn.boneTexture,P))}k.isBatchedMesh&&(Et.setOptional(F,k,"batchingTexture"),Et.setValue(F,"batchingTexture",k._matricesTexture,P),Et.setOptional(F,k,"batchingIdTexture"),Et.setValue(F,"batchingIdTexture",k._indirectTexture,P),Et.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&Et.setValue(F,"batchingColorTexture",k._colorsTexture,P));let Yn=G.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ze.update(k,G,ui),(Nn||Fe.receiveShadow!==k.receiveShadow)&&(Fe.receiveShadow=k.receiveShadow,Et.setValue(F,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(qn.envMap.value=Ae,qn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&D.environment!==null&&(qn.envMapIntensity.value=D.environmentIntensity),Nn&&(Et.setValue(F,"toneMappingExposure",_.toneMappingExposure),Fe.needsLights&&ce(qn,oa),ee&&W.fog===!0&&ne.refreshFogUniforms(qn,ee),ne.refreshMaterialUniforms(qn,W,H,Y,h.state.transmissionRenderTarget[S.id]),jo.upload(F,Dn(Fe),qn,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(jo.upload(F,Dn(Fe),qn,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Et.setValue(F,"center",k.center),Et.setValue(F,"modelViewMatrix",k.modelViewMatrix),Et.setValue(F,"normalMatrix",k.normalMatrix),Et.setValue(F,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let pn=W.uniformsGroups;for(let Sn=0,Pf=pn.length;Sn<Pf;Sn++){let Qr=pn[Sn];V.update(Qr,ui),V.bind(Qr,ui)}}return ui}function ce(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Te(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,D,G){Pe.get(S.texture).__webglTexture=D,Pe.get(S.depthTexture).__webglTexture=G;let W=Pe.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,D){let G=Pe.get(S);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,G=0){R=S,b=D,A=G;let W=!0,k=null,ee=!1,fe=!1;if(S){let Ae=Pe.get(S);if(Ae.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(S);else if(Ae.__hasExternalTextures)P.rebindTextures(S,Pe.get(S.texture).__webglTexture,Pe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ne=S.depthTexture;if(Ae.__boundDepthTexture!==Ne){if(Ne!==null&&Pe.has(Ne)&&(S.width!==Ne.image.width||S.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(S)}}let Be=S.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(fe=!0);let Ve=Pe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[D])?k=Ve[D][G]:k=Ve[D],ee=!0):S.samples>0&&P.useMultisampledRTT(S)===!1?k=Pe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?k=Ve[G]:k=Ve,C.copy(S.viewport),L.copy(S.scissor),N=S.scissorTest}else C.copy(de).multiplyScalar(H).floor(),L.copy(we).multiplyScalar(H).floor(),N=oe;if(Ie.bindFramebuffer(F.FRAMEBUFFER,k)&&W&&Ie.drawBuffers(S,k),Ie.viewport(C),Ie.scissor(L),Ie.setScissorTest(N),ee){let Ae=Pe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ae.__webglTexture,G)}else if(fe){let Ae=Pe.get(S.texture),Be=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,G||0,Be)}w=-1},this.readRenderTargetPixels=function(S,D,G,W,k,ee,fe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){Ie.bindFramebuffer(F.FRAMEBUFFER,Se);try{let Ae=S.texture,Be=Ae.format,Ve=Ae.type;if(!ke.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-W&&G>=0&&G<=S.height-k&&F.readPixels(D,G,W,k,Xe.convert(Be),Xe.convert(Ve),ee)}finally{let Ae=R!==null?Pe.get(R).__webglFramebuffer:null;Ie.bindFramebuffer(F.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(S,D,G,W,k,ee,fe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){let Ae=S.texture,Be=Ae.format,Ve=Ae.type;if(!ke.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=S.width-W&&G>=0&&G<=S.height-k){Ie.bindFramebuffer(F.FRAMEBUFFER,Se);let Ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.bufferData(F.PIXEL_PACK_BUFFER,ee.byteLength,F.STREAM_READ),F.readPixels(D,G,W,k,Xe.convert(Be),Xe.convert(Ve),0);let it=R!==null?Pe.get(R).__webglFramebuffer:null;Ie.bindFramebuffer(F.FRAMEBUFFER,it);let ut=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await x_(F,ut,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ee),F.deleteBuffer(Ne),F.deleteSync(ut),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,D=null,G=0){S.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-G),k=Math.floor(S.image.width*W),ee=Math.floor(S.image.height*W),fe=D!==null?D.x:0,Se=D!==null?D.y:0;P.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,fe,Se,k,ee),Ie.unbindTexture()};let qe=F.createFramebuffer(),Le=F.createFramebuffer();this.copyTextureToTexture=function(S,D,G=null,W=null,k=0,ee=null){S.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],D=arguments[2],ee=arguments[3]||0,G=null),ee===null&&(k!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=k,k=0):ee=0);let fe,Se,Ae,Be,Ve,Ne,it,ut,Ut,Pt=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(G!==null)fe=G.max.x-G.min.x,Se=G.max.y-G.min.y,Ae=G.isBox3?G.max.z-G.min.z:1,Be=G.min.x,Ve=G.min.y,Ne=G.isBox3?G.min.z:0;else{let Yn=Math.pow(2,-k);fe=Math.floor(Pt.width*Yn),Se=Math.floor(Pt.height*Yn),S.isDataArrayTexture?Ae=Pt.depth:S.isData3DTexture?Ae=Math.floor(Pt.depth*Yn):Ae=1,Be=0,Ve=0,Ne=0}W!==null?(it=W.x,ut=W.y,Ut=W.z):(it=0,ut=0,Ut=0);let at=Xe.convert(D.format),Fe=Xe.convert(D.type),Yt;D.isData3DTexture?(P.setTexture3D(D,0),Yt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(P.setTexture2DArray(D,0),Yt=F.TEXTURE_2D_ARRAY):(P.setTexture2D(D,0),Yt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let ht=F.getParameter(F.UNPACK_ROW_LENGTH),ui=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Xs=F.getParameter(F.UNPACK_SKIP_PIXELS),Nn=F.getParameter(F.UNPACK_SKIP_ROWS),oa=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Pt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ne);let Et=S.isDataArrayTexture||S.isData3DTexture,qn=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let Yn=Pe.get(S),pn=Pe.get(D),Sn=Pe.get(Yn.__renderTarget),Pf=Pe.get(pn.__renderTarget);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pf.__webglFramebuffer);for(let Qr=0;Qr<Ae;Qr++)Et&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(S).__webglTexture,k,Ne+Qr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(D).__webglTexture,ee,Ut+Qr)),F.blitFramebuffer(Be,Ve,fe,Se,it,ut,fe,Se,F.DEPTH_BUFFER_BIT,F.NEAREST);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Pe.has(S)){let Yn=Pe.get(S),pn=Pe.get(D);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,qe),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,Le);for(let Sn=0;Sn<Ae;Sn++)Et?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yn.__webglTexture,k,Ne+Sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yn.__webglTexture,k),qn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,ee,Ut+Sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,ee),k!==0?F.blitFramebuffer(Be,Ve,fe,Se,it,ut,fe,Se,F.COLOR_BUFFER_BIT,F.NEAREST):qn?F.copyTexSubImage3D(Yt,ee,it,ut,Ut+Sn,Be,Ve,fe,Se):F.copyTexSubImage2D(Yt,ee,it,ut,Be,Ve,fe,Se);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else qn?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Yt,ee,it,ut,Ut,fe,Se,Ae,at,Fe,Pt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Yt,ee,it,ut,Ut,fe,Se,Ae,at,Pt.data):F.texSubImage3D(Yt,ee,it,ut,Ut,fe,Se,Ae,at,Fe,Pt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ee,it,ut,fe,Se,at,Fe,Pt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ee,it,ut,Pt.width,Pt.height,at,Pt.data):F.texSubImage2D(F.TEXTURE_2D,ee,it,ut,fe,Se,at,Fe,Pt);F.pixelStorei(F.UNPACK_ROW_LENGTH,ht),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ui),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Xs),F.pixelStorei(F.UNPACK_SKIP_ROWS,Nn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,oa),ee===0&&D.generateMipmaps&&F.generateMipmap(Yt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(S,D,G=null,W=null,k=0){return S.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,S=arguments[2],D=arguments[3],k=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,D,G,W,k)},this.initRenderTarget=function(S){Pe.get(S).__webglFramebuffer===void 0&&P.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?P.setTextureCube(S,0):S.isData3DTexture?P.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?P.setTexture2DArray(S,0):P.setTexture2D(S,0),Ie.unbindTexture()},this.resetState=function(){b=0,A=0,R=null,Ie.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),n.unpackColorSpace=st._getUnpackColorSpace()}};var zl=new O;function si(t,e,n,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;zl.copy(e),zl[i]=0,zl.normalize();let c=.5*o/(o+a),u=1-zl.angleTo(t)/l;return Math.sign(zl[n])===1?u*c:a/(o+a)+c+c*(1-u)}var vf=class extends Wr{constructor(e=1,n=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,n/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new O,l=new O,c=new O(e,n,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,g=new O,x=.5/r;for(let p=0,h=0;p<u.length;p+=3,h+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:g.set(1,0,0),f[h+0]=si(g,l,"z","y",s,i),f[h+1]=1-si(g,l,"y","z",s,n);break;case 1:g.set(-1,0,0),f[h+0]=1-si(g,l,"z","y",s,i),f[h+1]=1-si(g,l,"y","z",s,n);break;case 2:g.set(0,1,0),f[h+0]=1-si(g,l,"x","z",s,e),f[h+1]=si(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),f[h+0]=1-si(g,l,"x","z",s,e),f[h+1]=1-si(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),f[h+0]=1-si(g,l,"x","y",s,e),f[h+1]=1-si(g,l,"y","x",s,n);break;case 5:g.set(0,0,-1),f[h+0]=si(g,l,"x","y",s,e),f[h+1]=1-si(g,l,"y","x",s,n);break}}};function Vl(t,e=!1){let n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new St,c=0;for(let u=0;u<t.length;++u){let d=t[u],f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(e){let m;if(n)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(n){let u=0,d=[];for(let f=0;f<t.length;++f){let m=t[f].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+u);u+=t[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=Q_(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let m=[];for(let x=0;x<o[u].length;++x)m.push(o[u][x][f]);let g=Q_(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Q_(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){let u=t[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*n}let o=new e(s),a=new un(o,n,i),l=0;for(let c=0;c<t.length;++c){let u=t[c];if(u.isInterleavedBufferAttribute){let d=l/n;for(let f=0,m=u.count;f<m;f++)for(let g=0;g<n;g++){let x=u.getComponent(f,g);a.setComponent(f+d,g,x)}}else o.set(u.array,l);l+=u.count*n}return r!==void 0&&(a.gpuType=r),a}var mg=(t,e,n)=>new O(t,e,n);function xf(t,e,n,i=0,r=0,s=0){let o=new bt(e,n);return o.position.set(i,r,s),t.add(o),o}function QC(t,e){let n=new hn,i=[];function r(a,l,c,u){let d=new Xr(a.map(([m,g,x])=>mg(m*c,g,x))),f;for(let m=0;m<=18;m++){let g=m/18,x=d.getPoint(g),p=d.getTangent(g),h=u?mg(.8,-.4*c,.2):mg(-p.y,p.x,.68);h.normalize().multiplyScalar(l*(.6+.5*Math.sin(Math.PI*g)));let y=[x.clone().sub(h),x.clone().add(h)];if(m)for(let v of[f[0],f[1],y[0],y[0],f[1],y[1]])i.push(...v.toArray());f=y}}for(let a of[-1,1])r([[0,0,0],[.17,.23,-.032],[.36,.27,.005],[.42,.15,.025],[.32,.06,.05],[0,0,0]],.057,a,!1),r([[0,0,0],[.13,.027,.09],[.24,-.095,.24],[.31,-.27,.28]],.082,a,!0);let s=new St;s.setAttribute("position",new Ze(i,3)),s.computeVertexNormals();let o=new Cs(.09,10,7).scale(1.13,.93,1).translate(0,.01,.056).toNonIndexed();return o.deleteAttribute("uv"),xf(n,Vl([s,o]),t),s.dispose(),o.dispose(),n.scale.setScalar(e),n}var ea=[[-1.77,1.92,1.04,.83,-.32,12783915],[1.71,2.01,.99,.97,.32,92251],[-.16,2.34,.9,.77,.13,15717537],[-1.05,2.91,.73,.56,.35,1537650],[.94,2.87,1.04,.65,-.22,15147319]];function*e1(t,e){let{material:n,gold:i,berry:r}=e,s=n(16768673,28,16763761),o=[];for(let[a,[l,c,u,d,f,m]]of ea.entries()){let v=function(R,w,M,C,L,N){return xf(R,new vf(w,M,C,1,.022),L,0,N,0)},_=function(R,w,M,C,L){v(R,w,M,C,h,L),v(R,.17*u,M+.009,C+.011,g,L),v(R,w+.011,M+.014,.16*u,g,L)},g=[i,i,r,s,i][a],x=new hn,p=new hn;x.position.set(l,0,c),x.rotation.y=f,t.add(x);let h=n(m,24,7681838),y=u*.9;_(x,u,d*.83,y,d*.415),v(x,u+.009,.05,y+.01,n(6561577),d*.8),x.add(p),p.position.y=d*.836,_(p,u*1.065,d*.242,y*1.065,0);let T=QC(g,u*.93);T.position.y=d*.15,T.rotation.y=.19,p.add(T);let b=[];for(let R of[-1,1])for(let w=0;w<3;w++)for(let M=0;M<2;M++){let C=R*(.19+M*.165+.052*(w%2))*u;b.push(new Wo(u*(w===1?.021:.015),7).translate(C,(.17+w*.23)*d,y*.5+.002))}xf(x,Vl(b),g);for(let R of b)R.dispose();let A=new Wn({color:1972795,transparent:!0,opacity:.27,depthWrite:!1});xf(x,new Wo(u*.83,28).rotateX(-Math.PI/2),A,0,-.006,.05),o.push({group:x,lid:p,h:d,w:u,z:c,x:l,opened:-10}),yield}return o}var wt=qs($s());var Xn=["#e00b2c","#ff4f9f","#ff7a14","#f5b01e","#ffe02e","#12a84c","#0cc3c9","#74d4ff","#1652e0","#8a32e2","#c6d0dc","#fffafa"],gg=["Red","Pink","Orange","Gold","Yellow","Green","Teal","Sky","Blue","Purple","Silver","White"],Vs=118,yg=t=>2.46*Math.pow(1-t,1.02),ta=t=>yg(Math.max(0,Math.min(.999,(t-.55)/5.73)))+.05,t1=(t,e,n)=>t.pos.distanceToSquared(e)<(n+t.size+.007)**2;function e2(){let t=[],e=2*Math.PI,n=427,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let r=0;t.length<Vs+140&&r<12e3;r++){let s=i()*e,o=t.length>=Vs,a=o?.72+i()*5.13:.98+i()*4.65,l=ta(a)+(o?.16:.022+i()*.084),c=new O(l*Math.sin(s),a,l*Math.cos(s)),u=o?.17:.163+i()*.03;if(t.some(m=>t1(m,c,u)))continue;let d=a>3.74?[0,0,0,0,1,3,4,0,0,6,9,3,0,8]:[0,0,0,1,1,2,3,4,4,6,0,7,9,10,8,5],f=d[Math.floor(i()*d.length)];i(),t.push({pos:c,size:u,color:f})}for(let r of t.slice(Vs)){let s=Math.min(1,Math.max(0,(1.15-r.pos.y)/.3)),o=Math.hypot(r.pos.x,r.pos.z);for(let a=.17*s;a>.01;a-=.01){let l=(o-a)/o,c=new O(r.pos.x*l,r.pos.y,r.pos.z*l);if(!t.some(u=>u!==r&&t1(u,c,r.size))){r.pos=c;break}}}return t}var Qt=e2(),Mn={w:.8,h:1.08,x:.14,y:-.98,z:1.4,tilt:.24};function t2(t){let e=new lr(new cr(Mn.w,Mn.h),new Wn({color:"#f2f4f6",side:jt}),Qt.length);return e.frustumCulled=!1,t.add(e),e}var n2=new et().makeRotationZ(Mn.tilt).setPosition(Mn.x,Mn.y,Mn.z);function n1(t,e){let n=new zt({vertexShader:`varying vec3 N,C;
    void main(){
      C=instanceColor;N=normalize(normalMatrix*mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec3 N,C;
    float glint(vec3 n,vec3 sun,float focus){return pow(max(0.,dot(n,normalize(sun))),focus);}
    void main(){
      vec3 n=normalize(N);
      float rim=pow(1.-clamp(n.z,0.,1.),3.);
      float l=max(0.,dot(n,normalize(vec3(-.45,.6,.68))));
      // Lit from within as much as from outside, so the colour stays pure all the
      // way across. Only the highlights are white.
      vec3 color=C*(.36+.84*l*l+.16*max(0.,-n.y-.2)-.16*rim);
      color+=mix(C,vec3(.7,.85,1.),.4)*rim*max(0.,n.y+.3)*.42;
      color+=vec3(1.)*(glint(n,vec3(-.36,.5,.8),150.)*1.1+glint(n,vec3(-.34,.5,.8),22.)*.13+
             glint(n,vec3(.5,.38,.78),130.)*.5);
      gl_FragColor=vec4(min(color,1.),1.);
      #include <colorspace_fragment>
    }`}),i=new lr(new Cs(1,22,16),n,Qt.length),r=new lr(new As(.235,.285,.37,10),e,Qt.length);for(let x of[i,r])x.frustumCulled=!1,t.add(x);let s=new et,o=new et,a=new et().makeTranslation(0,1.11,0),l=new O,c=[],u=new et,d=null,f=[];function m(x){for(let[p,{pos:h,size:y}]of c.entries()){x?x(s,p):s.identity().setPosition(h),s.scale(l.setScalar(y)),i.setMatrixAt(p,s),r.setMatrixAt(p,o.multiplyMatrices(s,a));let v=f.indexOf(p);v>=0&&d.setMatrixAt(v,s.multiply(u.makeRotationY(Math.atan2(h.x,h.z))).multiply(n2))}d&&(d.count=f.length,d.instanceMatrix.needsUpdate=!0);for(let p of[i,r])p.count=c.length,p.instanceMatrix.needsUpdate=!0}function g(x,p=[]){c.length=0,f=[],Qt.forEach((h,y)=>{y>=Vs&&!x.has(y)||(p.includes(y)&&f.push(c.length),i.setColorAt(c.length,new Ge(Xn[x.get(y)??h.color])),c.push(h))}),i.instanceColor.needsUpdate=!0,f.length&&(d??(d=t2(t))),m()}return g(new Map),{slots:c,position:m,decorate:g}}function i1({type:t}){return wt.default.createElement("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},wt.default.createElement("path",{d:{burst:"M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3",ornament:"M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 6V3h4v3M8 13q.4-2 2-3"}[t]}))}function vg({stage:t,hung:e,left:n,loading:i,full:r,children:s}){let o=i||n===0,[a,l]=(0,wt.useState)(!1),c=(0,wt.useRef)(),u=(0,wt.useRef)(),d=(0,wt.useRef)();(0,wt.useEffect)(()=>{let p=h=>{(h.key==="Escape"||!h.key&&(!d.current.contains(h.target)||h.target.closest(".messages")))&&l(!1)};return window.addEventListener("keydown",p),document.addEventListener("pointerdown",p,!0),()=>{window.removeEventListener("keydown",p),document.removeEventListener("pointerdown",p,!0)}},[]);function f(p,h,y){let v=t.current.place(p,h,y);if(v===null){h===void 0&&r?.();return}l(!1),e?.(v,p)}function m(p,h){p.button!==0||c.current||(p.currentTarget.setPointerCapture(p.pointerId),c.current={id:p.pointerId,x:p.clientX,y:p.clientY,color:h})}function g(p){let h=c.current;if(h?.id!==p.pointerId||(Math.hypot(p.clientX-h.x,p.clientY-h.y)>5&&(h.moved=!0),!h.moved))return;let y=u.current;y.style.setProperty("--ink",Xn[h.color]),y.style.transform="translate("+p.clientX+"px,"+p.clientY+"px)",y.hidden=!1}function x(p){let h=c.current;h?.id===p.pointerId&&(c.current=null,u.current.hidden=!0,p.type==="pointerup"&&(h.moved?f(h.color,p.clientX,p.clientY):f(h.color)))}return wt.default.createElement("div",{className:"decor",ref:d},wt.default.createElement("button",{className:"open-tray","aria-label":"Decorate","aria-expanded":a,onClick:()=>l(!a)},wt.default.createElement(i1,{type:"ornament"}),"Decorate"),wt.default.createElement("nav",{"aria-label":"Decorate the tree",className:"palette"+(a?" expanded":"")},wt.default.createElement("span",{className:"tip"},i?"Loading the tree\u2026":n===0?"All your baubles are up":"Drag a bauble to the tree"),Xn.map((p,h)=>wt.default.createElement("button",{key:p,"aria-label":gg[h]+" bauble",title:gg[h]+" bauble",disabled:o,onPointerDown:y=>m(y,h),onPointerMove:g,onPointerUp:x,onPointerCancel:x,onLostPointerCapture:x,onClick:y=>{y.detail===0&&f(h)},style:{"--ink":p}},wt.default.createElement("i",{className:"orb"}))),n!==void 0&&wt.default.createElement("small",{"aria-live":"polite"},n," left")),wt.default.createElement("i",{className:"ghost orb",ref:u,hidden:!0}),wt.default.createElement("button",{className:"scatter","aria-label":"Explode tree",title:"Explode tree",onClick:()=>{l(!1),t.current.scatter()}},wt.default.createElement(i1,{type:"burst"}),wt.default.createElement("span",null,"Explode")),wt.default.createElement("small",{className:"credit"},"Made by ",wt.default.createElement("span",null,"Thinnd")),s)}var Wl=5.6,Hl=9.6,Gl=bi.smoothstep;function r1(t,e,n,i){let r=Math.random,s=Math.atan2(t,n)+(r()-.5)*3.9,o=5.6+r()*16,a=(e-2.6)*.82+r()*9.7-1.3,l=Math.sqrt(a*a+2*Hl*(e-i)),c=(a+l)/Hl,u=l*(.12+r()*.16),d=c+2*u/Hl;return{x:t,y:e,z:n,dx:Math.sin(s)*o,dz:Math.cos(s)*o,speed:a,floor:i,rebound:u,hit:c,stop:d,delay:r()*.22,axis:new O().randomDirection(),spin:3+r()*8}}var s1=new wi,o1=new O,l1=new O;function a1(t,e,n,i,r){let s=1-Gl(n,4.08+e.delay,5.37+e.delay),o=Math.min(n,e.stop),a=o-e.hit,l=a<0?e.y+o*(e.speed-.5*Hl*o):e.floor+a*(e.rebound-.5*Hl*a),c=s*(1-Math.exp(-.87*(Math.min(n,e.hit)+Math.max(0,a)*.57))),u=e.x+e.dx*c,d=e.z+e.dz*c,f=c*(e.dz*r-e.dx*i),m=10/Math.max(1.45,10-f),g=m*(1-Gl(f,8.1,9.1));return o1.set(u*m,3.35+(e.y+(l-e.y)*s-3.35)*m,d*m),s1.setFromAxisAngle(e.axis,e.spin*o*s),t.compose(o1,s1,l1.setScalar(g))}function c1(t,e,n,i,r){let s=t.instanceMatrix.array.slice(),o=new et,a=new et,l,c,u;function d(){u=!1,l=Array.from({length:t.count},(m,g)=>{let x=g*16+12;return r1(s[x],s[x+1],s[x+2],.03+Math.random()*.16)}),c=e.slots.map(({pos:m,size:g})=>r1(m.x,m.y,m.z,g)),i.visible=r.visible=!1}function f(m,g){if(m>=Wl){t.instanceMatrix.array.set(s),t.instanceMatrix.needsUpdate=!0,e.position(),n.spread.value=0,i.visible=r.visible=!0,l=c=null;return}if(u&&m<4.08)return;u=m>=3.9;let x=Math.sin(g),p=Math.cos(g),h=1+.43*Gl(m,.06,.52)*(1-Gl(m,1.2,2.65));for(let y=0;y<l.length;y++)o.fromArray(s,y*16).setPosition(0,0,0),a1(a,l[y],m,x,p),a.scale(l1.setScalar(h)),t.setMatrixAt(y,a.multiply(o));t.instanceMatrix.needsUpdate=!0,e.position((y,v)=>a1(y,c[v],m,x,p)),n.spread.value=(1-Math.exp(-2.6*m))*(1-Gl(m,4.21,5.52)),i.visible=m>5.34,r.visible=m>5.51}return{start:d,update:f}}function i2(t){let e=[],n=[];function i(l,c,u,d){e.push(...l,...c,...u);for(let f of d)n.push(f*.58,f,f*.42)}let r=[0,0,0],s=[0,.17,1];for(let l of[-1,1]){let c=[l*.16,-.02,.52];i(r,c,s,[.04,.26,.72]),i(r,[l*.04,.12,.43],s,[.07,.32,.49])}let o=t?7:10;for(let l=0;l<o;l++)for(let c of[-1,1]){let u=(l+(c+1)*.21)/o,d=1-.6*u*u,f=.17*u*u,m=[0,f,u],g=.31*d*(.91+.13*Math.cos(l*13.8+c)),x=.14*Math.sin(l*2.39+c)*d,p=[c*g,f+x,u+.27*d],h=.84+.26*Math.cos(l*1.7);i(m,p,[c*.012,f+.009,u+.095*d],[.07,h,.22]),l%2===0&&i(m,[c*g*.64,f+.19*d,u+.26*d],[0,f,u+.071],[.1,h*.82,.28])}let a=new St;return a.setAttribute("position",new Ze(e,3)),a.setAttribute("color",new Ze(n,3)),a}function*u1(t,e,n){let i=553,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=b=>(r()-.5)*b,o=Math.PI*2,a=new Wn({side:jt,vertexColors:!0}),l=new lr(i2(e),a,6800),c=new et,u=new O,d=new O,f=new O,m=new Ge,g=new O(0,1,0),x=["#1c7a29","#146621","#14531f","#10551c","#26892f","#18732c"].map(b=>new Ge(b)),p=0;function h(b,A,R,w){u.subVectors(A,b);let M=u.length();u.normalize(),d.crossVectors(g,u).normalize().applyAxisAngle(u,s(1.7)),f.crossVectors(u,d),c.makeBasis(d,f,u).scale(new O(R,R,M)).setPosition(b),l.setMatrixAt(p,c),m.copy(x[Math.floor(r()*x.length)]).multiplyScalar(w*(.66+.6*r())),l.setColorAt(p++,m)}let y=[],v=[],_=17;for(let b=0;b<_;b++){let A=b/_,R=Math.floor(24-15*A),w=r()*o;for(let M=0;M<R;M++){let te=function(oe){let B=L.clone().multiplyScalar(oe*U).addScaledVector(N,Y*oe*oe);return B.y=I+z*(1-oe)**1.55+(.075+H)*oe**5,B},C=w+(M+s(.45))*o/R,L=new O(Math.sin(C),0,Math.cos(C)),N=new O(Math.cos(C),0,-Math.sin(C)),U=yg(A)*(.911+r()*.134),I=.55+5.73*A+s(.31)*(1-.57*A),z=.67-.46*A+s(.25),Y=s(.38)*(1-.6*A),H=s(.24);for(let oe of[-1,1])for(let B of[te(.01),te(.56).addScaledVector(N,oe*(.42-.27*A)),te(.99)])y.push(B.x,B.y,B.z),v.push(.001,.008,.003);let J=(e?5:7)-Math.floor(A*2);for(let oe=0;oe<J;oe++){let B=.3+.66*oe/J,K=te(B),re=(.57-.29*A)*(1.12-.43*B);for(let se of[-1,1]){let ye=te(Math.min(1,B+.17)).addScaledVector(N,se*re*(.6+.32*r()));ye.y+=s(.2);let me=(.13+.7*B*B)*(.75+.4*r());if(h(K,ye,re,me),B>.64){let Re=ye.clone().lerp(K,.22).addScaledVector(L,re*.51);Re.y+=re*(.17+.55*r()),h(K.clone().lerp(ye,.26),Re,re*.71,me*1.27)}}}let de=te(1).addScaledVector(L,.106+.08*(1-A));h(te(.77),de,.4-.19*A,.79);let we=de.clone().addScaledVector(N,s(.22));we.y+=.13+r()*.12,h(te(.84),we,.31-.13*A,.87),M%4===3&&(yield)}yield}l.count=p,t.add(l);let T=new St;return T.setAttribute("position",new Ze(y,3)),T.setAttribute("color",new Ze(v,3)),n.add(new bt(T,a)),l}var h1=2*Math.PI,{smoothstep:xg,lerp:f1}=bi,_f=4.6,d1=11;function*p1(t,e,n,i){let r=2412,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=[],a=4.64;for(let h=0;h<=318;h++){let y=h/300,v=y*h1*a-1.79,_=1-xg(y,0,.055),T=Math.max(0,(y-1)/.06),b=f1(.43+Math.min(1,y)*5.74,.07,_)+T*.2,A=f1(ta(b)+.14,.05,T)-_*1.1;o.push(new O(Math.sin(v)*A,b,Math.cos(v)*A))}let l=new Xr(o),c={value:0},u={value:0},d={value:1};for(let[h,y,v]of[[.066,.071,2460921],[.036,.18,3377646],[.018,.54,4627951],[.008,.55,9687551]]){let _=new zt({uniforms:{head:c,power:u,grown:d,ink:{value:new Ge(v)},opacity:{value:y}},transparent:!0,depthWrite:!1,blending:Pl,vertexShader:`varying float along;
      void main(){along=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float head,power,grown,opacity;uniform vec3 ink;varying float along;
      void main(){
        if(along>grown)discard;
        float behind=head-along;
        float heat=power*(behind>0.?exp(-behind*17.):exp(behind*190.));
        // White only right at the spark, then a bright blue that settles.
        vec3 hot=mix(vec3(.16,.55,1.),vec3(.75,.93,1.),heat*heat*heat);
        gl_FragColor=vec4(mix(ink,hot,min(1.,heat*1.4)),min(1.,opacity*(1.+heat*2.6)));
        #include <colorspace_fragment>
      }`});t.add(new bt(new Tl(l,370,h,6,!1),_)),yield}let f=[0,3,0],m=[-1,1,0];for(let h=0;h<210;h++){let y=s(),v=l.getPointAt(y);f.push(v.x+(s()-.5)*.2,v.y+(s()-.5)*.16,v.z+(s()-.5)*.2),m.push(y,.16+s()**2*.5,s()*h1)}let g=new St;g.setAttribute("position",new Ze(f,3)),g.setAttribute("grain",new Ze(m,3));let x=new bs(g,new zt({uniforms:{head:c,power:u,px:e,tip:n},...i,vertexShader:`attribute vec3 grain;uniform float head,power,px;uniform vec4 tip;varying float bright,lead;
    void main(){
      vec3 p=position;
      lead=step(grain.x,-.5);
      float age=(head-grain.x)*11.;
      float falling=step(0.,age)*(1.-smoothstep(.35,1.,age));
      p.y-=age*age*.34;
      bright=power*mix(falling*(.62+.38*sin(age*21.+grain.z)),1.,lead);
      if(lead>.5)p=tip.xyz;
      gl_PointSize=bright>.004?px*mix(grain.y*(1.-.4*age),1.35*(.55+.45*power),lead):0.;
      gl_Position=bright>.004?projectionMatrix*modelViewMatrix*vec4(p,1.):vec4(0.,0.,9.,1.);
    }`,fragmentShader:`varying float bright,lead;
    void main(){
      vec2 uv=abs(gl_PointCoord-.5)*2.;
      float d=length(uv);
      float rays=exp(-min(uv.x,uv.y)*34.-d*4.2);
      vec3 c=vec3(.33,.66,1.)*exp(-d*d*6.)*mix(.2,.5,lead)+vec3(.72,.91,1.)*exp(-d*9.)*1.5+vec3(.97,1.,1.)*rays*1.3;
      c*=1.-smoothstep(.8,1.,d);
      gl_FragColor=vec4(c*bright,clamp(c.b*bright*.5,0.,1.));
    }`}));x.frustumCulled=!1,t.add(x),yield;let p=!1;return function(y){let v=y!==null&&y<_f,_=y===null?-1:v?y/_f:((y-_f)%d1-d1)/_f+1,T=_>0?1-(1-_)**1.45:0;d.value=v?T:1,c.value=T,u.value=_>0?(v?1:.5)*xg(_,0,.05)*(1-xg(_,.95,1)):0,u.value&&l.getPointAt(T,n.value),n.value.w=u.value;let b=p&&!v&&y!==null;return p=v,b}}var Xl=2*Math.PI,Mg=(t,e,n)=>new O(t,e,n),m1=(t,e,n)=>Mg(Math.sin(t)*e,n,Math.cos(t)*e),_g=t=>new Ge(t);function*g1(t,e){let n=new hn;t.add(n);let i=812,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=new Map;function o(L,N=28,U=6183248){let I=[L,N,U].join("/");return s.has(I)||s.set(I,new bl({color:L,shininess:N,specular:U,side:jt})),s.get(I)}let a=o(16758322,45,16777151),l=o(14354733,38,16748136),c=new Map;function u(L,N,U,I){I&&L.applyQuaternion(I),L.translate(U.x,U.y,U.z),c.has(N)||c.set(N,[]),c.get(N).push(L.index?L.toNonIndexed():L),L.index&&L.dispose()}let d=new hn,f=new hn;n.add(d,f);let m=yield*u1(n,e,d);u(new As(.065,.19,6.32,12),o(4728374),Mg(0,3.16,0));let g=[],x=n1(n,a);yield;for(let L=0;L<(e?680:790);L++){let N=.4+r()*5.58,U=ta(N)*(.78+r()*.27)+(L%4===0?.12+r()*.34:0);g.push([m1(r()*Xl,U,N),.42+r()*.72,r()*Xl])}let p=g.length;for(let L=0;L<236;L++){let N=.39+r()*5.72,U=ta(N)+.12+Math.pow(r(),1.42)*1.04;g.push([m1(r()*Xl,U,N),.34+r()*.75,r()*Xl])}let h=new St;h.setAttribute("position",new Ze(g.flatMap(([L])=>L.toArray()),3)),h.setAttribute("glow",new Ze(g.flatMap(([,L,N])=>[L,N]),2)),h.setAttribute("orbit",new Ze(g.map((L,N)=>N>=p?1:0),1)),h.setAttribute("drift",new Ze(g.flatMap(()=>{let L=r()*Xl,N=3.6+r()*9.8;return[Math.sin(L)*N,(r()-.5)*7.2,Math.cos(L)*N]}),3));let y={litAge:{value:10},litHeight:{value:0},spread:{value:0},px:{value:90},time:{value:0},flash:{value:0},tip:{value:new Mt}},v={transparent:!0,blending:_h,depthWrite:!1,blendSrc:qo,blendDst:qo,blendSrcAlpha:qo,blendDstAlpha:zo},_=yield*p1(f,y.px,y.tip,v),T=new zt({uniforms:y,...v,vertexShader:`attribute vec2 glow;attribute float orbit;
    attribute vec3 drift;uniform float px,time,flash,spread,litHeight,litAge;uniform vec4 tip;varying float bright,flare,warmth;
    void main(){
      bright=(.68+.32*sin(glow.y+time*2.15))*(1.-orbit*.15);
      flare=pow(max(0.,sin(glow.y*6.+time*1.3)),28.)+flash;
      // A wave of light runs from the new bauble in both directions.
      float wave=1.-smoothstep(0.,1.45,abs(abs(position.y-litHeight)-litAge*7.5));
      warmth=.75*wave+.25*(1.-smoothstep(0.,1.,litAge));
      // Bulbs wake as the light on the spiral passes them.
      flare+=tip.w*1.5*(1.-smoothstep(.15,.95,distance(position,tip.xyz)));
      flare+=warmth*1.08;
      bright+=warmth*.41;
      gl_PointSize=px*glow.x*(.43+.23*flare);
      vec3 p=position;
      float angle=time*.11*orbit;
      p.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xz;
      p.y+=orbit*.095*sin(time*.95+glow.y);
      vec3 delta=mat3(modelViewMatrix)*drift*spread;
      float zoom=10./max(3.,10.-delta.z);
      vec4 view=modelViewMatrix*vec4(p,1.);
      view.xy=(view.xy+delta.xy)*zoom;
      view.z+=delta.z;
      gl_PointSize*=mix(1.,1.49*zoom,spread);
      bright*=1.+.14*spread;
      view.y+=spread*.19*sin(time*1.7+glow.y);
      gl_Position=projectionMatrix*view;
    }`,fragmentShader:`varying float bright,flare,warmth;
    void main(){
      vec2 uv=abs(gl_PointCoord-.5)*2.;
      float d=length(uv);
      float rays=exp(-min(uv.x,uv.y)*40.-d*4.5)*(.77+flare);
      vec3 c=vec3(.54,.78,1.)*exp(-d*d*6.)*.19+vec3(.78,.93,1.)*exp(-d*10.)*1.22;
      c+=vec3(.97,1.,1.)*(rays+1.45*(1.-smoothstep(.052,.198,uv.x+uv.y)));
      c*=mix(vec3(1.),vec3(1.7,.91,.44),warmth);
      gl_FragColor=vec4(c*bright,clamp(c.b*.51,0.,1.));
    }`});n.add(new bs(h,T)),yield;let b=new hn;b.position.y=6.62,t.add(b);let A=[],R=[];for(let L=0;L<10;L++){let N=U=>Mg(.535*(U%2?.485:1)*Math.sin(U*Math.PI/5),.535*(U%2?.485:1)*Math.cos(U*Math.PI/5),0);for(let U of[-1,1])A.push(0,0,U*.206,...N(L).toArray(),...N(L+1).toArray()),R.push(..._g("#fffece").toArray(),..._g(L%2?"#ff9b27":"#fff4a8").toArray(),..._g(L%2?"#ffcb41":"#ffe988").toArray())}let w=new St;w.setAttribute("position",new Ze(A,3)),w.setAttribute("color",new Ze(R,3)),b.add(new bt(w,new Wn({vertexColors:!0,side:jt})));let M=new bt(new cr(3.55,3.55),new zt({...v,vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
      float r=length(v);
      float streak=pow(abs(cos(5.*atan(v.y,v.x))),28.)*.4;
      float power=exp(-r*9.)*(1.3+streak)*(1.-smoothstep(.19,.28,r));
      gl_FragColor=vec4(vec3(1.,.56,.13)*power,power*.3);
    }`}));M.position.z=-.12,b.add(M);for(let[L,N]of c){d.add(new bt(Vl(N),L));for(let U of N)U.dispose()}yield;let C=c1(m,x,y,d,f);return{tree:n,star:b,uniforms:y,gold:a,berry:l,material:o,decorations:x,burst:C,wind:_}}function*y1(t,e,n,i,r,s){t.width=e*i,t.height=n*i;let o=t.getContext("2d");o.setTransform(i,0,0,i,0,0);let a=21772;function l(){return a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296}let c=Math.PI*2;function u(h,y){for(let[v,_]of y)h.addColorStop(v,_);return h}function d(h,y,v,_){o.fillStyle=_,o.beginPath(),o.arc(h,y,v,0,c),o.fill()}let f=u(o.createLinearGradient(0,0,0,n),[[0,"#030616"],[.23,"#0a1429"],[.43,"#0b172c"],[.63,"#090e1e"],[1,"#030718"]]);o.fillStyle=f,o.fillRect(0,0,e,n),o.save(),o.globalCompositeOperation="lighter";let m=document.createElement("canvas");m.width=Math.ceil(e/3),m.height=Math.ceil(n/5);let g=m.getContext("2d");for(let h=0;h<2;h++){let y=h?"57,166,191":"34,214,138";for(let v=0;v<m.width;v++){let _=v/m.width,T=(.28+.049*Math.sin(6*_-2)+.034*Math.cos(12*_+1)+.012*Math.sin(30*_)+.014*Math.cos(21*_)-h*.066)*m.height,b=(.16+.1*l())*m.height,A=(.099+.065*Math.sin(_*19)+.039*Math.cos(_*48)+.08*l())*(h?.48:1),R=u(g.createLinearGradient(0,T-b,0,T+b*.28),[[0,"rgba("+y+",0)"],[.55,"rgba("+y+","+A*.47+")"],[.76,"rgba("+y+","+A+")"],[1,"rgba("+y+",0)"]]);g.fillStyle=R,g.fillRect(v,0,1,m.height),v%64===63&&(yield)}}o.filter="blur("+Math.max(3,s*.104)*i+"px)",o.drawImage(m,0,0,e,n*.64),o.restore(),yield;for(let h=0;h<Math.floor(e*n/1900);h++){let y=l()*e,v=l()*n*.425,_=.23+l()**5*1.04;d(y,v,_,"rgba(221,238,255,"+(.35+.6*l())+")")}yield;for(let h=0;h<3;h++){let y=n*(.357+h*.035),v=Math.max(5,s*(.32-h*.056));o.beginPath(),o.moveTo(-2,n);for(let _=-v;_<e+v;_+=v){let T=y+Math.sin(_/e*10+h)*n*.014+Math.sin(_/e*19+h*2)*n*.012,b=T-v*(.32+l()*.81);o.lineTo(_,T),o.lineTo(_+v*.5,b),o.lineTo(_+v,T)}o.lineTo(e+2,n),o.closePath(),o.fillStyle=u(o.createLinearGradient(0,y,0,n),[[0,["#091125","#040816","#030610"][h]],[1,"#0c1226"]]),o.fill()}yield;function x(h,y,v,_,T){o.save(),o.translate(h,y),o.scale(v,_),d(0,0,1,u(o.createRadialGradient(0,0,0,0,0,1),T)),o.restore()}let p=Math.max(6.7*s,e*.632);x(e/2,r+s*1.38,p,s*3.86,[[0,"#e1eaf8"],[.5,"#c0ccde"],[.7,"#acb9cc"],[.83,"#869bbcc9"],[.94,"#50678b36"],[1,"#31436100"]]),x(e/2,r+.12*s,3.55*s,.56*s,[[0,"#15274bce"],[.67,"#23365960"],[1,"#1e2d4900"]]);for(let h=0;h<1400;h++){let y=l()*2-1,v=l()*2-1;y*y+v*v<.59&&d(e/2+p*y,r+s*(1.38+4.05*v),l()*.94,"#ffffff60")}}var Hs=Math.PI*2,ql=[250,310,400],oi=720,Mf=3.35,v1=15,Jr=11,qt=Math.atan(.1),Sf=-.07,wf=.3,x1=[[2,.6,.07],[3,2,.05],[5,4,.034],[11,1,.012]],r2=t=>v1*(1+x1.reduce((e,[n,i,r])=>e+r*Math.sin(n*t+i),0)),Ai=t=>t.toFixed(4),_1=`
uniform vec2 size,centre,tilt;uniform float focal,pan;
vec2 onto(vec3 v){
  float depth=v.z*tilt.x-v.y*tilt.y;
  return depth<.05?vec2(9.):(centre+focal*vec2(v.x,v.y*tilt.x+v.z*tilt.y)/depth)/size*2.-1.;
}`,s2=[`#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0.,1.);}`,`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D land,lights,drifts;uniform vec3 orb,shade;uniform float breath;
${_1}
out vec4 ink;
const float TAU=6.2831853;
float ridge(int row,int n,float u){
  float x=u*float(2*n);int i=int(x);
  return mix(texelFetch(land,ivec2(i%(2*n),row),0).r,texelFetch(land,ivec2((i+1)%(2*n),row),0).r,fract(x));
}
vec3 curtain(int row,float u,float el){
  float x=u*${Ai(oi)};int i=int(x);
  vec3 c=mix(texelFetch(lights,ivec2(i%${oi},row),0).rgb,texelFetch(lights,ivec2((i+1)%${oi},row),0).rgb,fract(x));
  float p=(el-c.x)/c.y;
  return vec3(c.z*smoothstep(-.3,.08,p)*pow(clamp(1.-p,0.,1.),2.1));
}
vec4 stops(float t,vec4 a,vec4 b,vec4 c,vec4 d,vec4 e,vec4 at){
  vec4 col=mix(a,b,clamp(t/at.x,0.,1.));
  col=mix(col,c,clamp((t-at.x)/(at.y-at.x),0.,1.));
  col=mix(col,d,clamp((t-at.y)/(at.z-at.y),0.,1.));
  return mix(col,e,clamp((t-at.z)/(at.w-at.z),0.,1.));
}
void main(){
  vec2 q=(gl_FragCoord.xy-centre)/focal;
  vec3 ray=vec3(q.x,q.y*tilt.x-tilt.y,tilt.x+q.y*tilt.y);
  float az=atan(ray.x,ray.z)+pan,u=fract(az/TAU),el=ray.y/length(ray.xz),px=1./focal;
  vec3 col=mix(vec3(.043,.09,.173),vec3(.039,.078,.161),clamp(el/.2,0.,1.));
  col=mix(col,vec3(.012,.024,.086),smoothstep(.17,.44,el));
  col+=vec3(.133,.839,.541)*curtain(0,u,el)+vec3(.224,.651,.749)*curtain(1,u,el);

  // Measured on the screen, so the moon stays round near the edge of a wide one.
  float r=length((gl_FragCoord.xy-orb.xy)/(focal*.2045));
  // The light around it swells with each breath. The moon itself holds still.
  float around=smoothstep(.133,.17,r);
  r=min(r,.16)+max(0.,r-.16)/(.86+.35*breath);
  vec4 lit=stops(r,vec4(.953,.965,1.,1.),vec4(.965,.975,1.,1.),vec4(.937,.953,1.,.52),vec4(.788,.831,.922,.3),vec4(.729,.788,.894,0.),vec4(.133,.16,.4,1.));
  col=mix(col,lit.rgb,min(1.,lit.a*mix(1.,.7+.75*breath,around))*orb.z);

  float a=ridge(0,${ql[0]},u),b=ridge(1,${ql[1]},u),c=ridge(2,${ql[2]},u);
  const vec3 valley=vec3(.047,.071,.149);
  col=mix(col,mix(vec3(.035,.067,.145),valley,clamp((a-el)*1.7,0.,1.)),smoothstep(-px,px,a-el));
  col=mix(col,mix(vec3(.016,.031,.086),valley,clamp((b-el)*1.7,0.,1.)),smoothstep(-px,px,b-el));
  col=mix(col,mix(vec3(.012,.024,.063),valley,clamp((c-el)*1.7,0.,1.)),smoothstep(-px,px,c-el));

  if(ray.y<0.){
    // Where this line of sight meets the snow, seen from the tree.
    float k=(${Ai(Mf)}+${Ai(Jr)}*tilt.y)/-ray.y;
    vec2 g=vec2(ray.x*k,ray.z*k-${Ai(Jr)}*tilt.x);
    float turn=atan(g.x,g.y)+pan,d=length(g);
    float rim=${Ai(v1)}*(1.+${x1.map(([t,e,n])=>`${Ai(n)}*sin(${Ai(t)}*turn+${Ai(e)})`).join("+")});
    vec4 snow=stops(d/rim,vec4(.882,.918,.973,1.),vec4(.675,.725,.8,1.),vec4(.525,.608,.737,.8),vec4(.314,.404,.545,.22),vec4(.192,.263,.38,0.),vec4(.47,.69,.88,1.));
    vec2 w=d*vec2(sin(turn),cos(turn));
    float wave=texture(drifts,w*.021).r*.65+texture(drifts,w*.057+.3).r*.35-.5;
    col=mix(col,snow.rgb*(1.+wave*.19*smoothstep(1.5,6.,d)),snow.a);
    // The fir and the presents rest on the snow. They are drawn without
    // perspective, so their shadow is too.
    float s=length((gl_FragCoord.xy-vec2(centre.x,shade.x))/shade.yz);
    vec4 dark=mix(vec4(.082,.153,.294,.81),vec4(.137,.212,.349,.376),clamp(s/.67,0.,1.));
    dark=mix(dark,vec4(.118,.176,.286,0.),clamp((s-.67)/.33,0.,1.));
    col=mix(col,dark.rgb,dark.a);
  }
  // A trace of noise keeps the dark gradients from showing bands.
  float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  ink=vec4(col+(grain-.5)/255.,1.);
}`],o2=[`#version 300 es
precision highp float;
in vec4 place;in vec2 look;uniform vec3 moon;uniform float ratio;
${_1}
out vec4 tone;
void main(){
  float s=sin(pan),c=cos(pan);
  vec3 v=vec3(place.x*c-place.z*s,place.y,place.z*c+place.x*s);
  if(place.w>.5)v+=vec3(0.,-${Ai(Mf)}-${Ai(Jr)}*tilt.y,${Ai(Jr)}*tilt.x);
  float wide=2.*look.x*ratio,shown=max(wide,1.5);
  tone=vec4(place.w>.5?vec3(1.):vec3(.867,.933,1.),look.y*wide*wide/(shown*shown));
  if(place.w<.5&&distance(normalize(place.xyz),moon)<.05)tone.a=0.;
  gl_PointSize=shown;gl_Position=vec4(onto(v),0.,1.);
}`,`#version 300 es
precision mediump float;in vec4 tone;out vec4 ink;
void main(){
  float d=length(gl_PointCoord-.5)*2.;
  ink=vec4(tone.rgb,tone.a*(1.-smoothstep(.6,1.,d)));
}`];function*a2(){let t=21772,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=new Float32Array(1024*3);ql.forEach((l,c)=>{for(let u=0;u<l;u++)for(let d=0;d<2;d++){let f=(u+d/2)/l*Hs;n[c*1024+2*u+d]=[.083,.051,.02][c]+.013*Math.sin(9*f+c)+.01*Math.sin(17*f+2*c)+.012*Math.sin(3*f+1.3*c+.6)+(d?Hs/l*(.32+.81*e()):0)}});let i=l=>Math.max(...ql.map((c,u)=>n[u*1024+2*Math.floor((l/Hs%1+1)%1*c)+1]));yield;let r=new Float32Array(oi*2*4);for(let l=0;l<2;l++){let c=Array.from({length:oi},e);for(let u=0;u<oi;u++){let d=u/oi*Hs,f=.5*c[u]+.25*(c[(u+1)%oi]+c[(u+oi-1)%oi]);r.set([.262+.037*Math.sin(3*d+.4)+.034*Math.sin(5*d+4.2)+.02*Math.sin(13*d+1)+.008*Math.cos(29*d)+l*.045,.13+.075*f,Math.max(.02,.115+.05*Math.sin(4*d+.9)+.04*Math.sin(19*d)+.022*Math.cos(47*d)+.13*(f-.4))*(l?.6:1.2),1],(l*oi+u)*4)}}yield;let s=[],o=[];for(;o.length<2*4300;){let l=e()*Hs,c=e()*.8,u=c/Math.sqrt(1-c*c),d=.23+e()**5*1.04,f=.35+.6*e();u<i(l)+.012||(s.push(Math.sin(l),u,Math.cos(l),0),o.push(d,f))}let a=o.length/2;yield;for(let l=0;l<1500;l++){let c=e()*Hs,u=Math.sqrt(e())*.6*r2(c);s.push(Math.sin(c)*u,0,Math.cos(c)*u,1),o.push(.15+e()*.8,.38)}return{land:n,lights:r,stars:a,place:new Float32Array(s),look:new Float32Array(o),drifts:Uint8Array.from({length:4096},()=>e()*256)}}function*M1(t,e){let n=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!n)return null;let i=yield*a2();function*r(){let a=[s2,o2].map(g=>{let x=n.createProgram();for(let[p,h]of g.entries()){let y=n.createShader(p?n.FRAGMENT_SHADER:n.VERTEX_SHADER);n.shaderSource(y,h),n.compileShader(y),n.attachShader(x,y)}return n.bindAttribLocation(x,0,"place"),n.bindAttribLocation(x,1,"look"),n.linkProgram(x),x}),l=e&&n.getExtension("KHR_parallel_shader_compile"),c=performance.now();for(;l&&performance.now()-c<3e3&&!a.every(g=>n.getProgramParameter(g,l.COMPLETION_STATUS_KHR));)yield;let u=a.map(g=>{if(!n.getProgramParameter(g,n.LINK_STATUS))throw Error([g,...n.getAttachedShaders(g)].map((p,h)=>h?n.getShaderInfoLog(p):n.getProgramInfoLog(p)).join(" "));let x={};for(let p=n.getProgramParameter(g,n.ACTIVE_UNIFORMS);p--;){let{name:h}=n.getActiveUniform(g,p);x[h]=n.getUniformLocation(g,h)}return{program:g,at:x}});function d(g,x,p,h,y,v,_){n.activeTexture(n.TEXTURE0+g),n.bindTexture(n.TEXTURE_2D,n.createTexture()),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.texImage2D(n.TEXTURE_2D,0,h,x,p,0,y,v,_);let T=v===n.UNSIGNED_BYTE;n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,T?n.LINEAR_MIPMAP_LINEAR:n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,T?n.LINEAR:n.NEAREST),T&&n.generateMipmap(n.TEXTURE_2D)}d(0,1024,3,n.R32F,n.RED,n.FLOAT,i.land),d(1,oi,2,n.RGBA32F,n.RGBA,n.FLOAT,i.lights),d(2,64,64,n.R8,n.RED,n.UNSIGNED_BYTE,i.drifts);let f=n.createVertexArray(),m=n.createVertexArray();n.bindVertexArray(m);for(let[g,x]of[i.place,i.look].entries())n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,x,n.STATIC_DRAW),n.enableVertexAttribArray(g),n.vertexAttribPointer(g,g?2:4,n.FLOAT,!1,0,0);return n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),{parts:u,empty:f,points:m}}let s=yield*r(),o="";return{canvas:t,get lost(){return n.isContextLost()},revive(){e=!1;let a=r(),l;do l=a.next();while(!l.done);s=l.value,o=""},draw({width:a,height:l,pad:c,dpr:u,scale:d,ground:f},{pan:m,tilt:g,standing:x,moon:p,glow:h,breath:y=.4},v=1){if(n.isContextLost())return;let _=u*v,T=Math.round((a+2*c)*_),b=Math.round((l+2*c)*_),A=m%Hs,R=[T,b,d,f,A,g,x,p.x,p.y,h,y].join();if(R===o)return;o=R,(t.width!==T||t.height!==b)&&(t.width=T,t.height=b),n.viewport(0,0,T,b);let w=Jr*d,M=f-Mf*d,[C,L]=[p.x/w,p.y/w],N=Math.cos(qt),U=Math.sin(qt),I=[C,L*N-U,N+L*U],z=Math.hypot(...I),Y=Math.cos(g),H=Math.sin(g),te=I[0]*Math.cos(A)-I[2]*Math.sin(A),J=I[2]*Math.cos(A)+I[0]*Math.sin(A),de=J*Y-I[1]*H,we=[T/2,b-(M+c)*_],oe=f-Mf*d*(1-Math.cos(x))-.3*d*Math.sin(x);for(let[B,{program:K,at:re}]of s.parts.entries())if(n.useProgram(K),n.uniform2f(re.size,T,b),n.uniform2f(re.tilt,Y,H),n.uniform2f(re.centre,...we),n.uniform1f(re.focal,w*_),n.uniform1f(re.pan,A),B)n.uniform1f(re.ratio,_),n.uniform3f(re.moon,I[0]/z,I[1]/z,I[2]/z),n.bindVertexArray(s.points),n.enable(n.BLEND),n.drawArrays(n.POINTS,0,Math.min(i.stars,Math.round(5*w*w/800))),n.drawArrays(n.POINTS,i.stars,i.look.length/2-i.stars);else{let se=w*_/Math.max(.05,de);n.uniform3f(re.orb,we[0]+se*te,we[1]+se*(I[1]*Y+J*H),de>.05?h:0),n.uniform1f(re.breath,y),n.uniform1i(re.land,0),n.uniform1i(re.lights,1),n.uniform1i(re.drifts,2),n.uniform3f(re.shade,b-(oe+c)*_,3.55*d*_,5.6*Math.sin(x)*d*_),n.bindVertexArray(s.empty),n.disable(n.BLEND),n.drawArrays(n.TRIANGLES,0,3)}},stale(){o=""},*settle(){let a=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);n.flush();let l=performance.now();for(;a&&performance.now()-l<3e3&&n.getSyncParameter(a,n.SYNC_STATUS)===n.UNSIGNALED;)yield;n.deleteSync(a)},release(){n.getExtension("WEBGL_lose_context")?.loseContext()}}}function Ef(t){let e;do e=t.next();while(!e.done);return e.value}var l2=()=>new Promise(t=>{let e=setTimeout(t,120);requestAnimationFrame(()=>{clearTimeout(e),setTimeout(t)})});async function Yl(t,e){for(;;){await l2();let n=performance.now(),i=e()?40:5;do{let r=t.next();if(r.done)return r.value}while(performance.now()-n<i)}}var bf=Math.PI*2,Kr=(t,e,n)=>{let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)},ai=(t,e,n)=>t+(e-t)*n,S1=.25,Sg={frames:16,row:4,tall:3.3,x:.464,y:.627,beat:.66},w1={frames:12,row:4,tall:3.05,x:.507,y:.736,beat:1.5};function T1(t,e){let n=document.createElement("canvas");n.width=n.height=t;let i=n.getContext("2d");return i.translate(t/2,t/2),e(i,t/2),n}function Tf(t){return T1(128,(e,n)=>{let i=e.createRadialGradient(0,0,0,0,0,n);for(let[r,s]of t)i.addColorStop(r,s);e.fillStyle=i,e.fillRect(-n,-n,2*n,2*n)})}function E1(t,e){return T1(48,(n,i)=>{let r=n.createRadialGradient(0,0,0,0,0,i*.6);r.addColorStop(0,e),r.addColorStop(1,"#0000"),n.fillStyle=r,n.fillRect(-i,-i,2*i,2*i),n.fillStyle=t,n.beginPath();for(let s=0;s<8;s++){let o=s*bf/8,a=i*(s%2?.09:.96);n.lineTo(Math.cos(o)*a,Math.sin(o)*a)}n.fill()})}function c2(){let n=document.createElement("canvas");n.width=128,n.height=64;let i=n.getContext("2d"),r=i.createImageData(128,64),s=Array.from({length:4096},()=>Math.random());function o(a,l,c,u){let d=Math.floor(a),f=Math.floor(l),m=Kr(0,1,a-d),g=Kr(0,1,l-f),x=(p,h)=>s[h%u*c+p%c+c*7&4095];return ai(ai(x(d,f),x(d+1,f),m),ai(x(d,f+1),x(d+1,f+1),m),g)}for(let a=0;a<64;a++)for(let l=0;l<128;l++){let c=0;for(let u=0,d=.54;u<4;u++,d*=.52){let f=4<<u,m=5<<u;c+=d*o(l/128*f,a/64*m,f,m)}r.data[(a*128+l)*4+3]=255*Kr(.42,.78,c)}return i.putImageData(r,0,0),n}function b1(t,e){let n=[t,e],i=t.getContext("2d"),r=e.getContext("2d"),s=r,o,a,l,c,u=1,d=2,f=0,m,g=null,x=[],p=[],h=[];function y(){return a??(a=Promise.all(["reindeer","santa"].map(U=>{let I=new Image;return I.src="assets/"+U+".webp",I.decode().then(()=>I)})).then(U=>{o=U,v()}))}function v(){let U=document.createElement("canvas");U.width=192,U.height=128,l={sky:Tf([[0,"#ffdf9cc4"],[.06,"#ffcb869a"],[.14,"#ff9d7d68"],[.27,"#dc78ab4a"],[.46,"#7c70da38"],[.7,"#4f80e01e"],[1,"#4f8fd800"]]),mist:Tf([[0,"#ffd993"],[.16,"#ffb77fc8"],[.4,"#ff86a884"],[.7,"#8f86ff42"],[1,"#7fa4ff00"]]),warm:Tf([[0,"#fff3cfc4"],[.2,"#ffd98a7a"],[.5,"#ffb04d2b"],[1,"#ff9a3c00"]]),nose:Tf([[0,"#fff"],[.09,"#ff8f7d"],[.2,"#ff2a1fd0"],[.45,"#ff1a1440"],[1,"#ff000000"]]),gold:E1("#fff6d5","#ffcf6be6"),ice:E1("#fff","#a8dcffd9"),cloud:c2(),lit:U}}function _(){let{width:U,scale:I,ground:z,safeTop:Y,h:H}=c,te=Math.min(U/2,6.6*I),J=z-6.61*I,de=Math.max(Y+H*.186,z-7.15*I),we=[[-te-1.1*I,z-4.15*I,.5],[-te*.56,z-4.85*I,.82],[0,J+.42*I,1],[te*.5,de+.06*I,.86],[te*.93,Math.max(de-.85*I,Y+.7*I),.4]],oe=[],B=0;for(let me=0;me<we.length-1;me++)for(let Re=0;Re<40;Re++){let _e=Re/40,De=[-1,0,1,2].map(Ke=>we[Math.min(we.length-1,Math.max(0,me+Ke))]),lt=[0,1,2].map(Ke=>.5*(2*De[1][Ke]+(De[2][Ke]-De[0][Ke])*_e+(2*De[0][Ke]-5*De[1][Ke]+4*De[2][Ke]-De[3][Ke])*_e*_e+(3*De[1][Ke]-De[0][Ke]-3*De[2][Ke]+De[3][Ke])*_e**3)),F=oe.at(-1);F&&(B+=Math.hypot(lt[0]-F[0],lt[1]-F[1])/lt[2]),oe.push([...lt,B])}let K=I*.3,re=U>720?4:2,se=[];for(let me=0;me<re;me++){let Re=3.55+me*2.45;se.push({ahead:Re+.34,rise:.36,phase:me*.23+.13,far:!0},{ahead:Re,rise:0,phase:me*.23})}se.push({ahead:3.55+re*2.45+.1,rise:.12,phase:.07,nose:!0});let ye=se.at(-1).ahead*K;m={points:oe,total:B,unit:K,team:se,length:ye,time:Math.min(11,Math.max(8.6,(B+ye)/(6.4*K)))}}function T(U){let{points:I,total:z}=m,Y=Math.min(z,Math.max(0,U)),H=0,te=I.length-1;for(;te-H>1;){let ye=H+te>>1;I[ye][3]<=Y?H=ye:te=ye}let J=I[H],de=I[te],we=(Y-J[3])/(de[3]-J[3]||1),oe=de[0]-J[0],B=de[1]-J[1],K=Math.hypot(oe,B)||1,re=ai(J[2],de[2],we),se=(U-Y)*re;return{x:ai(J[0],de[0],we)+oe/K*se,y:ai(J[1],de[1],we)+B/K*se,size:re,tilt:Math.atan2(B,oe)}}let b=U=>g.still?1:Kr(0,.13*m.total,U)*(1-Kr(.63*m.total,.99*m.total,U));function A(){let U=Math.ceil(c.ground-1.4*c.scale);u=Math.min(c.dpr,d,Math.sqrt(22e5/(c.width*U)));for(let[I,z,Y]of[[t,c.height,S1],[e,U,u]])I.width=Math.ceil(c.width*Y),I.height=Math.ceil(z*Y),I.style.width=I.width/Y+"px",I.style.height=I.height/Y+"px",I.style.display="block"}function R(){A(),_(),p=[];let{width:U,scale:I,ground:z,safeTop:Y}=c,H=Math.min(U/2,7*I),te=z-4.4*I;for(let J=0;J<190;J++)p.push({x:(Math.random()*2-1)*H,y:ai(Y+8,te,Math.random()),r:ai(3,11,Math.random()**3),phase:Math.random()*bf,ink:Math.random()<.4?"gold":"ice",lit:0})}function w(U,I,z,Y,H){H<=.004||(s.globalAlpha=H,s.drawImage(U,I-Y,z-Y,2*Y,2*Y))}function M(U,I,z,Y,H){if(H<=.004)return;let te=U.width/I.row,J=Math.floor((Y%1+1)%1*I.frames),de=m.unit*z.size,we=I.tall*de;s.save(),s.translate(z.x,z.y),s.rotate(z.tilt),s.globalAlpha=H,s.drawImage(U,J%I.row*te,Math.floor(J/I.row)*te,te,te,-I.x*we,-I.y*we,we,we),s.restore()}function C(U,I,z,Y){if(x.length>340)return;let H=Math.random()*bf,te=Math.sqrt(Math.random())*z,J=m.unit;x.push({x:U+Math.cos(H)*te,y:I+Math.sin(H)*te,vx:(Math.random()-.5)*J*.8-Y,vy:(Math.random()-.35)*J*.7,r:ai(.05,.24,Math.random()**2.4)*J,age:0,life:ai(.9,2.7,Math.random()),phase:Math.random()*bf,ink:Math.random()<.17?"ice":"gold"})}function L(U,I){let{width:z,height:Y,scale:H,ground:te}=c,{unit:J,team:de,length:we,total:oe}=m,{t:B,still:K}=g,re=K?oe*.47-we:ai(-we,oe,B/m.time);for(let[X,$]of[[i,S1],[r,u]])X.setTransform($,0,0,$,0,0),X.clearRect(0,0,z,Y),X.translate(z/2+I.x,I.y);let se=(X,$=1)=>K?0:Math.sin(B*2.3+X)*.1*$*J,ye=de.map(X=>{let $=re+X.ahead*J,le=T($);return le.y+=(se(-X.ahead*.5)-X.rise*J)*le.size,{...X,at:le,alpha:b($)}}),me=T(re),Re=b(re);me.y+=se(0)*me.size,K||(me.tilt+=Math.sin(B*1.7)*.025);let _e=T(re+we*.36);_e.y-=.35*J*_e.size;let De=K?1:Kr(0,1.7,B)*(1-Kr(m.time*.86,m.time+1,B));K||(g.light={x:(_e.x+I.x)/H,y:(te-_e.y-I.y)/H,power:De*_e.size/(1+(I.x/(6*H))**2)}),s=i;let lt=H*7.4*ai(.75,1,_e.size);w(l.sky,_e.x,_e.y,lt,De);let F=l.lit,Ke=F.getContext("2d"),We=H*4.6,ke=We*2/F.width;Ke.setTransform(1,0,0,1,0,0),Ke.globalCompositeOperation="copy",Ke.drawImage(l.mist,0,0,F.width,F.height),Ke.globalCompositeOperation="destination-in";let Ie=(_e.x+(K?0:B*3))/ke;Ke.setTransform(2,0,0,2,-Ie,-_e.y/ke),Ke.fillStyle=l.pattern??(l.pattern=Ke.createPattern(l.cloud,"repeat")),Ke.fillRect(Ie/2,_e.y/ke/2,F.width/2,F.height/2),s.globalCompositeOperation="lighter",s.globalAlpha=.5*De,s.drawImage(F,_e.x-We,_e.y-We*2/3,We*2,We*4/3),s.globalCompositeOperation="source-over",s.save(),s.translate(_e.x,te+H*.75),s.scale(1,.24),w(l.warm,0,0,H*3.4,.34*De*_e.size),s.restore(),s=r,s.globalCompositeOperation="lighter";for(let X of p){let $=1-Kr(H*.9,H*3.8,Math.hypot(X.x-_e.x,X.y-_e.y));X.lit=Math.max($*De,X.lit*Math.exp(-U*.55)),w(l[X.ink],X.x,X.y,X.r*(.7+.5*X.lit),X.lit*(K?.9:.68+.32*Math.sin(B*5+X.phase)))}if(!K){h.push({x:me.x-Math.cos(me.tilt)*1.1*J*me.size,y:me.y+.4*J*me.size,size:me.size,alpha:Re,age:0});for(let X of h)X.age+=U;for(;h[0]?.age>1.7;)h.shift()}s.lineCap="round";for(let X=1;X<h.length;X++){let $=h[X-1],le=h[X],ne=1-le.age/1.7;for(let pe of[-.05,.13])s.globalAlpha=.34*ne*ne*le.alpha,s.strokeStyle=pe<0?"#ffe2a0":"#ffb75a",s.lineWidth=Math.max(.6,.17*J*le.size*ne),s.beginPath(),s.moveTo($.x,$.y+pe*J*$.size),s.lineTo(le.x,le.y+pe*J*le.size),s.stroke()}s.globalCompositeOperation="source-over",w(l.warm,me.x+.2*J*me.size,me.y-.4*J*me.size,J*4.6*me.size,.62*Re);for(let X of ye)X.far||w(l.warm,X.at.x,X.at.y-.2*J*X.at.size,J*2.9*X.at.size,.3*X.alpha);let ot=(X,$,le)=>{let ne=J*X.size,pe=Math.cos(X.tilt),$e=Math.sin(X.tilt);return[X.x+($*pe-le*$e)*ne,X.y+($*$e+le*pe)*ne]};function Pe(X){let $=ot(me,.72,-.86),le=Re;s.strokeStyle="#ffd98f";for(let ne of X){let pe=ot(ne.at,.2,-.3);s.globalAlpha=.8*Math.min(le,ne.alpha),s.lineWidth=Math.max(.7,.055*J*ne.at.size),s.beginPath(),s.moveTo(...$),s.quadraticCurveTo(($[0]+pe[0])/2,($[1]+pe[1])/2+.16*J*ne.at.size,...pe),s.stroke(),$=pe,le=ne.alpha}}let P=X=>K?.2+X.phase:B/Sg.beat+X.phase;Pe(ye.filter(X=>X.far||X.nose));for(let X of ye)X.far&&M(o[0],Sg,X.at,P(X),X.alpha);for(let X of ye)X.far||M(o[0],Sg,X.at,P(X),X.alpha);Pe(ye.filter(X=>!X.far)),M(o[1],w1,me,K?.1:B/w1.beat,Re),s.globalCompositeOperation="lighter";let E=ye.at(-1),q=ot(E.at,1.33,-.72),Z=K?1:.9+.1*Math.sin(B*9);if(w(l.nose,...q,J*1.25*E.at.size*Z,E.alpha),!K){let X=le=>Math.floor(le*U+Math.random()),$=J*me.size;if(Re>.05)for(let le=X(46);le--;)C(me.x-1.1*$,me.y+.3*$,.4*$,.6*J);for(let le of[...ye,{at:me,alpha:Re}]){let ne=B>m.time*.5&&le.alpha<.97&&le.alpha>.03;for(let pe=X(ne?le.ahead?15:60:2.4*le.alpha);pe--;)C(le.at.x,le.at.y-.1*J,(le.ahead?1.1:1.6)*J*le.at.size,0)}for(let le=x.length;le--;){let ne=x[le];if(ne.age+=U,ne.age>ne.life){x.splice(le,1);continue}ne.vx*=1-.6*U,ne.vy+=J*.34*U,ne.x+=ne.vx*U,ne.y+=ne.vy*U;let pe=ne.age/ne.life;w(l[ne.ink],ne.x,ne.y,ne.r*(1.35-pe*.6),(1-pe)*(.62+.38*Math.sin(ne.age*11+ne.phase)))}}return s.globalAlpha=1,s.globalCompositeOperation="source-over",_e.x+I.x}function N(){g=null,x=[],h=[],p=[];for(let U of n)U.width=U.height=0,U.style.display="none"}return{load:y,get flying(){return!!g},get light(){return g?.light},async launch(U,I){let z=g={t:0,still:I},Y=new Promise((H,te)=>setTimeout(te,6e3));try{await Promise.race([y(),Y])}catch{o||(a=null),g===z&&(g=null);return}if(g===z)return c=U(),z.ready=!0,R(),I&&(L(0,{x:0,y:0}),n.map(te=>te.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.7},{opacity:0}],{duration:7e3,easing:"ease-in-out"}))[0].finished.then(()=>{g===z&&N()},()=>{})),{time:m.time,still:I}},resize(U){g?.ready&&(c=U,R(),x=[],h=[],g.still&&L(0,{x:0,y:0}))},draw(U,I){if(!g?.ready||g.still)return!1;if(g.t+=U,f=Math.max(0,f+(U>.045?1:-1)),f>14&&u>1&&(f=0,d=Math.max(1,u*.7),A()),g.t>m.time+2.6)return N(),!1;let z=L(U,I),Y=!g.met&&g.x<0&&z>=0;return g.x=z,g.met||(g.met=Y),Y},stop(){g?.ready&&N()},destroy(){g=null}}}var In=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),na=t=>1-(1-In(t))**3,wg=t=>t<.5?4*t**3:1-4*(1-t)**3,Af=bi.lerp,$l=bi.euclideanModulo,dr=Math.PI*2,Nt=20;function C1(t){let e=t.clientWidth,n=t.clientHeight,i=getComputedStyle(t),r=parseFloat(i.paddingTop)||0,s=parseFloat(i.paddingBottom)||0,o=Math.min(devicePixelRatio||1,2.25,Math.sqrt(335e4/(e*n))),a=e/n<.79,l=n-r-s,c=Math.min(e/5.76,l*(a?.099:.096)),u=r+l*(a?.56:.55)+c*3.35;return{width:e,height:n,dpr:o,safeTop:r,safeBottom:s,h:l,scale:c,ground:u}}function*u2(t,{width:e,height:n,dpr:i,ground:r,scale:s}){let o=[e,n,i,r,s].join();t.dataset.sky!==o&&(yield*y1(t,e+2*Nt,n+2*Nt,i,r+Nt,s),t.dataset.sky=o)}var Eg=t=>qt+(t-qt)*.5;function R1(t,e){let n=Eg(e),i=Math.hypot(3,30);t.position.set(0,3.35+i*Math.sin(n),i*Math.cos(n)),t.lookAt(0,3.35,0)}function*P1(t){let e=t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!e)return null;yield;let n=new gf({canvas:t,context:e,alpha:!0,antialias:!0});try{n.setClearColor(0,0);let i=new Ml,r=new Ps(-1,1,1,-1,.1,80);i.add(new Rl(16772571,12040703,1.54));let s=new Xo(16772540,2.1);s.position.set(-5,9,6);let o=new Xo(16760420,1.6);o.position.set(6,4,-3),i.add(s,o);let a=yield*g1(i,Math.min(innerWidth,innerHeight)<600);a.tree.position.z=-.72;let l=yield*e1(i,a);return{renderer:n,scene:i,camera:r,fir:a,boxes:l,rim:o}}catch(i){throw n.dispose(),i}}function I1(t,e,{width:n,height:i,dpr:r,scale:s,ground:o},a,l=qt){let c=a?n+2*Nt:Math.min(n,s*7.7),u=a?i+2*Nt:Math.min(i,s*8.6),d=Math.min(r,Math.sqrt(161e4/(c*u))),f=o-3.35*s,m=a?-Nt:f-u/2;if(t.style.cssText="width:"+c+"px;height:"+u+"px;left:"+(n-c)/2+"px;top:"+m+"px",e){let{renderer:g,camera:x,fir:p}=e,h=Math.round(c*d),y=Math.round(u*d);(t.width!==h||t.height!==y)&&g.setSize(h,y,!1),x.left=-c/s/2,x.right=-x.left,x.top=(f-m)/s,x.bottom=x.top-u/s,R1(x,l),x.updateProjectionMatrix(),p.uniforms.px.value=s*d}else t.style.display="none";return d}function*h2({renderer:t,scene:e,camera:n}){let i=[];e.traverse(r=>{(r.isMesh||r.isPoints)&&i.push(r)});for(let r of i)r.visible=!1;for(let r of i)r.visible=!0,t.render(e,n),r.visible=!1,yield;for(let r of i)r.visible=!0}function*L1(t,e){t.id="horizon";try{return yield*M1(t,e)}catch(n){return console.warn("Using the painted sky",n),null}}function D1({width:t,h:e,safeTop:n,scale:i,ground:r}){return{x:Math.min(t*.317,i*2.83),y:r-3.35*i-Math.max(n+e*.186,r-7.15*i)}}var f2=t=>(t=t%5.2/5.2,.5-.5*Math.cos(Math.PI*(t<.42?t/.42:(1-t)/.58))),d2=t=>({pan:0,tilt:qt,standing:qt,moon:D1(t),glow:1});async function N1(t){let e=document.createElement("div");e.style.cssText="position:fixed;left:0;top:0;width:100%;height:100dvh;box-sizing:border-box;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)",document.body.append(e);let n=C1(e);e.remove();let i=document.createElement("canvas");i.id="fir";let r=await Yl(L1(document.createElement("canvas"),!0),t);r&&(r.draw({...n,pad:Nt},d2(n)),await Yl(r.settle(),t));let s=await Yl(P1(i),t);return s&&(I1(i,s,n),await s.renderer.compileAsync(s.scene,s.camera),await Yl(h2(s),t)),{canvas:i,horizon:r,world:s}}function A1({width:t,safeTop:e,h:n}){let i=n<430&&t>n*1.2,r=In(Math.min(t*.16,n*.085),i?n*.17:26,72);return{beside:i,r,x:t*.5-(i?165:0),y:e+(i?n*.5:Math.max(r*1.35+12,n*(t/n<.79?.2:.27)))}}function U1(t,e,n,i){let r=t.querySelector("#village"),s=t.querySelector("#fir"),o=null,a=t.querySelector("#flakes");(n?.world?.renderer.getContext().isContextLost()||n?.horizon?.lost)&&(n=null),n&&(s.replaceWith(n.canvas),s=n.canvas,n.horizon&&t.querySelector("#horizon").replaceWith(n.horizon.canvas)),o=n?n.horizon:Ef(L1(t.querySelector("#horizon")));let l=t.querySelector("h1"),c=t.querySelector(".turn"),u=c.textContent,d=b1(t.querySelector("#glow"),t.querySelector("#sleigh")),f=a.getContext("2d"),m=t.querySelector(".star-btn"),g=Array.from(t.querySelectorAll(".present")),x=matchMedia("(prefers-reduced-motion: reduce)"),p={yaw:0,pan:0,tilt:qt,velocity:0,lift:0,quiet:x.matches,lastDrag:-1.6,stroll:0,watch:1,hit:-10,grab:null,home:null},h,y,v,_,T,b,A=[],R,w=0,M=0,C,L,N,U,I,z,Y,H=1,te=!0,J,de,we,oe,B,K,re={strain:0,fine:1.6},se=[],ye=Array.from({length:580},()=>({x:Math.random(),y:Math.random(),size:Math.random()**3,phase:Math.random()*dr})),me=t.querySelector(".scatter"),Re=[],_e=null,De=-10,lt=0,F,Ke=e?1.3:.6,We="fir-colours-v1-"+(e?"bubu":"public"),ke=new Map,Ie=ke,ot=new Set,Pe=!1,P=!1;try{let Q=JSON.parse(localStorage.getItem(We));if(Array.isArray(Q))for(let ce of Q){if(!Array.isArray(ce))continue;let[Te,qe]=ce;Number.isInteger(Te)&&Qt[Te]&&Number.isInteger(qe)&&Xn[qe]&&ke.set(Te,qe)}}catch{}let E=new O,q=new O(0,1,0),Z=null;function X(Q,ce){let{pos:Te,size:qe}=Qt[Q];return E.set(0,0,0),ce&&E.copy(Mn).multiplyScalar(qe).applyAxisAngle(q,y?Math.atan2(Te.x,Te.z):0),E.add(Te),y&&E.applyMatrix4(T.tree.matrixWorld),E.z<(y?T.tree.position.z:0)-.01?null:{sx:N*.5+E.x*I,sy:$(E.y,E.z-(y?0:.72))}}function $(Q,ce){let Te=Eg(y?p.tilt:qt);return z-(3.35+(Q-3.35)*Math.cos(Te)-ce*Math.sin(Te))*I}function le(Q,ce){let Te=null,qe=1/0;function Le(S,D,G,W){let k=X(S,D);if(!k)return;let ee=Math.hypot(k.sx-Q,k.sy-ce);ee<Math.max(G,Qt[S].size*I*W)&&ee<qe&&(qe=ee,Te=S)}for(let S of Re)Le(S,!0,10,.75);if(Te!==null)return Te;for(let S of Qt.keys())(S<Vs||ke.has(S))&&Le(S,!1,17,1.2);return Te}function ne(){if(_e!==null){P=!0;return}P=!1,T?.decorations.decorate(ke,Re.filter(Q=>!Z?.open||Q!==Z.slot))}function pe(Q,ce,Te){if(_e!==null||Z)return null;let qe=ce===void 0,Le=null,S=1/0;for(let k of Qt.keys()){let ee=ot.has(k)?null:X(k);if(!ee)continue;let{sx:fe,sy:Se}=ee,Ae=qe?Math.random():Math.hypot(fe-ce,Se-Te)/I;if(!qe&&Ae>.86)continue;let Be=k<Vs||ke.has(k),Ve=Ae+(Be?qe?2:.21:0)+(ke.has(k)&&qe?2:0);Ve<S&&(S=Ve,Le={slot:k,sx:fe,sy:Se})}if(!Le)return null;let{slot:D,sx:G,sy:W}=Le;if(ke.set(D,Q),!Pe)try{localStorage.setItem(We,JSON.stringify([...ke]))}catch{}return ne(),p.lastDrag=w,p.velocity=0,De=w,lt=Qt[D].pos.y,ge(G,W,26),(!y||p.quiet)&&(F?.cancel(),F=(y?s:t.querySelector("#fallback")).animate([{filter:"brightness(1.19) drop-shadow(0 0 10px #ffd58866)"},{filter:"none"}],{duration:p.quiet?450:950,easing:"ease-out"})),tn(),D}function $e(){t.classList.add("still"),s.style.display="none",y=null,_e!==null&&(T.burst.update(Wl,p.yaw),be()),c.textContent="Tap the star"}function he(){h&&(y=h.renderer,t.classList.remove("still"),c.textContent=u,Ee(),tn())}function be(){_e=null,t.classList.remove("impact"),me.disabled=!1,Ee(),P&&ne()}function Ue(){try{if(h=n?n.world:Ef(P1(s)),!h)return $e();({renderer:y,scene:v,camera:_,fir:T,boxes:A,rim:b}=h),ne()}catch(Q){console.warn("Using the still winter scene",Q),y?.dispose(),$e()}}function ze(Q){t.classList.toggle("flat",Q),Q&&Ef(u2(r,C))}function Ee(){H=I1(s,y&&{renderer:y,camera:_,fir:T},C,_e!==null||Z!==null,p.tilt)}function je(){let Q=y?p.tilt:qt;B!==Q&&(B=Q,y&&R1(_,Q),K=$(6.62,0),m.style.top=K+"px",g.forEach((ce,Te)=>{let[,qe,,Le]=ea[Te];ce.style.top=$(Le*.57,qe)+"px"}))}function Xe(Q){let ce=Le=>$l(-Le+Math.PI,dr)-Math.PI,Te=ce(p.pan),qe=Q?ce(p.yaw):Te;p.velocity=p.lift=0,p.lastDrag=w,p.quiet?(p.pan+=Te,p.yaw+=qe,p.tilt=qt,p.home=null):Math.abs(Te)+Math.abs(qe)+Math.abs(p.tilt-qt)>.01&&(p.home={k:0,pan:Te,yaw:qe,tilt:qt-p.tilt,time:In(.7+.4*Math.abs(Te),.9,1.7)}),tn()}function pt(Q){let ce=p.home;if(ce){let D=wg(ce.k);ce.k=In(ce.k+Q/ce.time);let G=wg(ce.k)-D;p.pan+=ce.pan*G,p.yaw+=ce.yaw*G,p.tilt+=ce.tilt*G,p.lastDrag=w,ce.k===1&&(p.home=null);return}let Te=p.velocity*Q;p.yaw+=Te,p.pan+=Te,p.tilt=In(p.tilt+p.lift*Q,Sf,wf);let qe=D=>Math.abs(D)<.006?0:D*Math.exp(-Q*3.5);p.velocity=qe(p.velocity),p.lift=qe(p.lift);let Le=w-p.lastDrag>3;p.stroll=Le?Math.min(1,p.stroll+Q/1.4):0,p.watch=In(p.watch+(d.flying?-Q:Q)/1.4);let S=.084*na(p.stroll)*Q;p.yaw+=S,p.pan+=S*na(p.watch)}function V(){let Q=$l(p.pan+Math.PI,dr)-Math.PI;return!y||!o?{x:0,y:0}:{x:Math.abs(Q)>1.2?-Math.sign(Q)*1e5:-Jr*I*Math.tan(Q),y:-Jr*I*(Math.tan(p.tilt)-Math.tan(qt))}}function xe(Q){if(!o||t.classList.contains("flat"))return;let ce=y?p.pan:0,Te=y?p.tilt:qt,{x:qe,y:Le}=V(),S=N*.5+we.x+qe,D=z-3.35*I-we.y+Le,G=Math.min(...oe.map(([k,ee])=>Math.hypot(Math.max(0,Math.abs(S-N*.5)-k),Math.max(0,D-ee)))),W=.16+.84*bi.smoothstep(G/I,0,.34);Q&&w>1.5&&(re.strain=Math.max(0,re.strain+(Q>.04?1:-1))),re.strain>12&&(re.strain=0,re.fine=Math.max(.7,re.fine*.75)),o.draw({...C,pad:Nt},{pan:ce,tilt:Te,standing:Eg(Te),moon:we,glow:W,breath:p.quiet?.4:f2(w)},p.quiet?1:Math.min(1,re.fine/Y))}function j(){let Q=A1(C);return t.classList.toggle("beside",Q.beside),t.style.setProperty("--bauble-x",Q.x+"px"),t.style.setProperty("--bauble-y",Q.y+"px"),t.style.setProperty("--bauble-r",Q.r+"px"),Q}function ie(Q){let ce=p.quiet||!y?1:Q/(Z.open?1.05:.8);if(Z.k=In(Z.k+(Z.open?ce:-ce)),!Z.open&&Z.k===0)return p.tilt=Z.tilt,Z=null,Ee(),1;if(!y)return 1;let Te=wg(Z.k),{pos:qe,size:Le}=Qt[Z.slot];Z.open&&(p.yaw=Z.from+Z.turn*Te),p.tilt=Af(Z.tilt,qt,Te),je(),_.updateMatrixWorld(),T.tree.rotation.y=p.yaw,T.tree.updateMatrixWorld(),E.copy(qe).applyMatrix4(T.tree.matrixWorld).applyMatrix4(_.matrixWorldInverse);let S=A1(C),D=z-3.35*I,G=(S.r/(Le*I))**Te,W=I*G,k=bi.lerp(N*.5+I*E.x,S.x,Te),ee=bi.lerp(D-I*E.y,S.y,Te);return _.left=E.x-(k+Nt)/W,_.right=_.left+J/W,_.top=E.y+(ee+Nt)/W,_.bottom=_.top-de/W,_.updateProjectionMatrix(),G}function Me(){if(!t.clientWidth||!t.clientHeight)return;let Q=C1(t),ce=Object.values(Q).join();if(ce===L)return;C=Q,L=ce,{width:N,height:U,dpr:Y,scale:I,ground:z}=C;let{safeTop:Te,h:qe}=C,Le=G=>G+"px";t.style.setProperty("--floor",Le(z)),we=D1(C),t.style.setProperty("--moon-height",Le(z-3.35*I-we.y)),t.style.setProperty("--moon-side",Le(we.x));let S=parseFloat(getComputedStyle(l).fontSize),D=l.getBoundingClientRect().top-t.getBoundingClientRect().top+1.16*S;oe=[[2.95*S,D],[1.25*I,D+l.nextElementSibling.offsetHeight]],t.style.setProperty("--s",Le(I)),m.style.width=m.style.height=Le(Math.max(44,I*1.1)),g.forEach((G,W)=>{let[k,,ee,fe]=ea[W];G.style.left=Le(N*.5+I*k),G.style.width=Le(Math.max(39,ee*I)),G.style.height=Le(Math.max(44,fe*I*1.26))}),J=N+2*Nt,de=U+2*Nt;for(let G of[r,a,o?.canvas])G&&(G.style.inset=-Nt+"px",G.style.width=J+"px",G.style.height=de+"px");ze(!o||o.lost),a.width=J*Y,a.height=de*Y,f.setTransform(Y,0,0,Y,Nt*Y,Nt*Y),d.resize(C),B=null,Ee(),je(),j(),te=!0,p.grab||Ln(0)}function ge(Q,ce,Te=34){if(!p.quiet){for(let qe=0;qe<Te;qe++){let Le=Math.random()*dr,S=I*(.48+Math.random()*1.92);se.push({x:Q,y:ce,vx:Math.cos(Le)*S,vy:Math.sin(Le)*S-I*.45,life:Math.random()*.73+.47,age:0,r:Math.random()*1.65+.65})}se.length>240&&se.splice(0,se.length-240)}}let He=document.createElement("canvas");He.width=He.height=48;let mt=He.getContext("2d"),Lt=mt.createRadialGradient(24,24,0,24,24,24);Lt.addColorStop(0,"#fff"),Lt.addColorStop(.31,"#eef5ffd9"),Lt.addColorStop(1,"#e3efff00"),mt.fillStyle=Lt,mt.fillRect(0,0,48,48);function ct(Q){if(f.clearRect(-Nt,-Nt,J,de),_e!==null&&_e<.46){let Le=N*.5,S=z-3.35*I,D=f.createRadialGradient(Le,S,0,Le,S,I*(6+_e*7));D.addColorStop(0,"#e1faff"),D.addColorStop(.58,"#89dfff80"),D.addColorStop(1,"#73bcff00"),f.globalAlpha=.72*(1-_e/.46)**2,f.fillStyle=D,f.fillRect(-Nt,-Nt,J,de),f.globalAlpha=1}if(!y)for(let[Le,S]of ke){let{pos:D,size:G}=Qt[Le];if(D.z<0)continue;let W=N*.5+D.x*I,k=z-(3.35+(D.y-3.35-.1*(D.z-.72))/Math.sqrt(1.01))*I,ee=G*I,fe=f.createRadialGradient(W-.35*ee,k-.45*ee,0,W,k,ee);fe.addColorStop(0,"white"),fe.addColorStop(.21,Xn[S]),fe.addColorStop(.78,Xn[S]),fe.addColorStop(1,"#243047"),f.fillStyle=fe,f.beginPath(),f.arc(W,k,ee,0,dr),f.fill(),f.fillStyle="#f6c55b",f.fillRect(W-.24*ee,k-1.23*ee,.48*ee,.26*ee)}if(!y)for(let Le of Re){let S=X(Le);if(!S)continue;let D=Qt[Le].size*I;f.save(),f.translate(S.sx+Mn.x*D,S.sy-Mn.y*D),f.rotate(-Mn.tilt),f.fillStyle="#f2f4f6",f.fillRect(-.5*Mn.w*D,-.5*Mn.h*D,Mn.w*D,Mn.h*D),f.restore()}f.fillStyle="#fffcf3";let ce=Math.min(580,Math.round(N*U/2300+83)),Te=y?p.pan*I:0,qe=y?(p.tilt-qt)*I:0;for(let Le=0;Le<ce;Le++){let S=ye[Le],D=S.size,G=D>.18?1+2.6*D:-1.2-2.4*S.phase/dr,W=$l(J*S.x+Math.sin(w*.37+S.phase)*18+w*5+Te*G,J+15)-Nt,k=$l(de*S.y+w*(11+D*23)+qe*G,de+12)-6-Nt;if(f.globalAlpha=(.41+D*.48)*(.87+Math.sin(S.phase+w)*.13),D>.18){let ee=1.8+D*D*6.8;f.drawImage(He,W-ee,k-ee,ee*2,ee*2)}else f.beginPath(),f.arc(W,k,.63+D*3,0,dr),f.fill()}f.globalAlpha=1;for(let Le=se.length-1;Le>=0;Le--){let S=se[Le];if(S.age+=Q,S.age>=S.life){se.splice(Le,1);continue}let D=S.age/S.life;S.x+=Q*S.vx,S.y+=Q*S.vy,S.vy+=Q*I*2.7,f.save(),f.translate(S.x,S.y),f.rotate(S.age*2),f.globalAlpha=(1-D)**.75,f.fillStyle="#fff4bc",f.shadowColor="#ffad3d",f.shadowBlur=8,f.beginPath();for(let G=0;G<8;G++){let W=G*dr/8,k=(G%2?.46:2.55)*S.r*(1-D*.5);f.lineTo(Math.cos(W)*k,Math.sin(W)*k)}f.fill(),f.restore()}}let en=0;function Ln(Q){let ce=p.quiet?0:w,Te=Z?ie(Q):1;if(!p.grab&&!p.quiet&&_e===null&&!Z?pt(Q):p.stroll=0,je(),xe(Q),d.draw(Q,V())&&(p.hit=w,ge(N*.5,K,46)),y){!p.quiet&&!p.grab&&(en=Math.max(0,en+(Q>.051?1:-1))),en>30&&H>1.1&&(en=0,H=Math.max(1,H*.8),y.setSize(s.clientWidth*H,s.clientHeight*H,!1)),_e!==null&&(Ke=w+.25),T.wind(p.quiet?null:w-Ke)&&(p.hit=w,Z||ge(N*.5,K,60));let qe=p.quiet?0:Math.exp(-5*(w-p.hit));T.tree.rotation.y=p.yaw,T.star.rotation.y=.27*Math.sin(.94*ce),T.star.rotation.z=.049*Math.sin(1.37*ce);let Le=e&&!p.quiet?na((ce-.05)/1.15):1,S=3.35+.31+Math.sqrt(1.01)*((z-U/2)/I-3.35);T.star.position.y=S+(6.62-S)*Le,T.star.position.z=3.1*(1-Le);let D=e&&!p.quiet?na((ce-.05)/1.32):1;T.tree.scale.setScalar(Math.max(.001,D)),T.tree.position.y=(1-D)*1.6,T.uniforms.px.value=I*H*D*Te**.5,T.star.scale.setScalar((.19+.81*Le)*(1+.022*Math.sin(2*ce)+.32*qe)),T.uniforms.time.value=ce,T.uniforms.flash.value=qe*3;let{x:G,y:W,power:k}=d.light??{x:0,y:0,power:0};b.position.set(Af(6,G*1.3,k),Af(4,W-3,k),Af(-3,-1.6,k)),b.intensity=1.6+2.9*k,T.uniforms.litHeight.value=lt,T.uniforms.litAge.value=p.quiet?10:w-De;for(let ee of A){let fe=e&&!p.quiet?na((ce-.71-Math.abs(ee.x)*.094)/.48):1,Se=Z?.blocked.includes(ee)?na(Z.k/.6):0;ee.group.scale.setScalar(Math.max(.001,fe*(1-Se)));let Ae=w-ee.opened,Be=p.quiet?0:Math.sin(In(Ae/.69)*Math.PI);ee.lid.position.y=ee.h*.836+Be*.51,ee.lid.rotation.z=Be*.29}_e!==null&&(T.burst.update(_e,p.yaw),_e>=Wl&&be()),y.render(v,_)}ct(Q),te=!1}function ra(Q){if(document.hidden)return;let ce=M?(Q-M)*.001:0;if(!M||ce>=.016||te){let Te=Math.min(.19,ce);M=Q,w+=Te,_e!==null&&(_e=p.quiet?Wl:_e+ce),(!p.quiet||te)&&Ln(Te)}p.quiet||(R=requestAnimationFrame(ra))}function tn(){te=!0,p.quiet&&Ln(0)}function ci(){cancelAnimationFrame(R),M=0,p.quiet=x.matches,document.hidden||(o?.stale(),te=!0,R=requestAnimationFrame(ra))}let Vi=!1;function Jl(Q){Vi&&Q.preventDefault(),Vi=!1}function Kl(Q){Vi=!1,!(_e!==null||Z||Q.button!==0||p.grab||Q.target.closest("button,dialog,aside,nav,form,footer"))&&(p.grab={x:Q.clientX,y:Q.clientY,ox:Q.clientX,oy:Q.clientY,id:Q.pointerId,time:Q.timeStamp,moved:!1},p.velocity=p.lift=0,p.home=null,t.setPointerCapture(Q.pointerId))}function Ws(Q){let ce=p.grab;if(!ce||ce.id!==Q.pointerId)return;let Te=(Q.clientX-ce.x)/(I*2.15),qe=(Q.clientY-ce.y)/(I*5),Le=1e3/Math.max(14,Q.timeStamp-ce.time);Math.hypot(Q.clientX-ce.ox,Q.clientY-ce.oy)>5&&(ce.moved=!0),p.yaw+=Te,p.pan+=Te,p.tilt=In(p.tilt+(o?qe:0),Sf,wf),p.velocity=In(Te*Le,-2.6,2.6),p.lift=o?In(qe*Le,-.8,.8):0,p.lastDrag=w,ce.x=Q.clientX,ce.y=Q.clientY,ce.time=Q.timeStamp,tn()}function jl(Q){let ce=p.grab;if(!(!ce||ce.id!==Q.pointerId)){if(!ce.moved&&Q.type==="pointerup"){let Te=i?le(Q.clientX,Q.clientY):null;Vi=Te!==null&&i(Te),Vi||ge(Q.clientX,Q.clientY)}Q.timeStamp-ce.time>100&&(p.velocity=p.lift=0),p.grab=null,p.lastDrag=w}}let jr=[];function Dn(Q,ce,Te){Q.addEventListener(ce,Te),jr.push(()=>Q.removeEventListener(ce,Te))}Ue(),Dn(s,"webglcontextlost",()=>{$e(),tn()}),Dn(s,"webglcontextrestored",he),o&&(Dn(o.canvas,"webglcontextlost",Q=>{Q.preventDefault(),ze(!0),tn()}),Dn(o.canvas,"webglcontextrestored",()=>{try{o.revive(),ze(!1)}catch{}tn()})),Dn(t,"pointerdown",Kl),Dn(t,"pointermove",Ws);for(let Q of["pointerup","pointercancel","lostpointercapture"])Dn(t,Q,jl);Dn(t,"touchend",Jl),Dn(document,"visibilitychange",ci),Dn(x,"change",()=>{d.stop(),ci()});let sa=new ResizeObserver(Me);return sa.observe(t),Me(),ci(),{place:pe,show(Q,ce){Re=Q,ce&&(Pe=!0,ke=new Map([...Ie,...ce.map(Te=>[Te.slot,Te.color])]),ot=new Set(ce.map(Te=>Te.slot))),ne(),tn()},focus(Q){if(_e!==null||Z)return null;let{pos:ce,size:Te,color:qe}=Qt[Q],Le=p.yaw,S=$l(-Math.atan2(ce.x,ce.z)-Le+Math.PI,dr)-Math.PI,D=y?T.tree.position.z+Math.hypot(ce.x,ce.z):0,G=ce.y-.1*D-1.3*Te,W=A.filter(({x:k,z:ee,w:fe,h:Se})=>Math.abs(k)<.65*fe+1.3*Te&&G<Se+.28*fe-.1*ee);return Z={slot:Q,from:Le,turn:S,blocked:W,tilt:p.tilt,k:0,open:!0},p.velocity=p.lift=0,p.home=null,p.grab=null,t.classList.add("close-up"),ne(),Ee(),tn(),ke.get(Q)??qe},leave(){Z?.open&&(Z.open=!1,p.lastDrag=w,t.classList.remove("close-up"),ne(),tn())},scatter(){p.quiet||!y||_e!==null||Z||(p.velocity=p.lift=0,p.home=null,_e=0,me.disabled=!0,T.burst.start(),Ee(),t.classList.add("impact"),tn())},star(){return d.load().catch(()=>{}),p.hit=w,ge(N*.5,K,88),p.quiet&&m.animate([{background:"#fff0b69c"},{background:"transparent"}],{duration:280}),d.flying},santa(){return d.launch(()=>C,p.quiet).then(Q=>(Q&&!Z&&!p.grab&&_e===null&&Xe(),tn(),Q))},gift(Q){A[Q]&&(A[Q].opened=w);let ce=g[Q].getBoundingClientRect();ge(ce.x+ce.width/2,ce.y,42)},turn(Q,ce){_e!==null||Z||(p.home=null,p.lastDrag=w,p.quiet?(p.yaw+=Q*.32,p.pan+=Q*.32,p.tilt=In(p.tilt+(o?ce*.08:0),Sf,wf)):(p.velocity=In(p.velocity+Q*1.12,-2.6,2.6),p.lift=o?In(p.lift+ce*.28,-.8,.8):0),tn())},reset(){_e===null&&!Z&&Xe(!0)},destroy(){F?.cancel(),d.destroy(),cancelAnimationFrame(R),sa.disconnect(),jr.forEach(Q=>Q()),v?.traverse(Q=>{Q.geometry?.dispose(),Q.material?.dispose()}),y?.dispose(),o?.release()}}}function F1(t){let e={ctx:null,master:null,taps:null,bells:null,sky:null,on:!1,paused:!1,step:0,nextT:0,timer:null},n=.22,i=M=>440*Math.pow(2,(M-69)/12),r=[[64,2],[64,2],[64,2],[64,2],[64,2],[64,2],[64,2],[67,1],[60,1],[62,2],[64,4],[65,2],[65,2],[65,2],[65,2],[65,2],[64,2],[64,2],[64,2],[64,2],[62,2],[62,2],[62,2],[62,2],[60,2],[60,2],[62,1],[64,1],[67,4],[62,2],[62,2],[62,2],[62,2],[62,2],[60,2],[60,2],[62,1],[64,1],[65,4],[64,2],[64,2]],s=[];for(let[M,C]of r)for(let L=0;L<C;L++)s.push(M);let o=[48,48,55,48,53,55,48,55];function a(M,C,L,N,U=e.master){let I=e.ctx,z=I.createGain();z.gain.setValueAtTime(0,C),z.gain.linearRampToValueAtTime(N,C+.008),z.gain.exponentialRampToValueAtTime(8e-4,C+L);let Y=I.createOscillator();Y.type="sine",Y.frequency.value=M;let H=I.createOscillator();H.type="sine",H.frequency.value=M*3.01;let te=I.createGain();te.gain.value=.22,Y.connect(z),H.connect(te),te.connect(z),z.connect(U),Y.start(C),H.start(C),Y.stop(C+L+.1),H.stop(C+L+.1)}function l(){let M=e.ctx;if(!(!e.on||M.state!=="running"))for(;e.nextT<M.currentTime+.4;){let C=s[e.step%s.length];C>0&&a(i(C),e.nextT,1.6,.4),e.step%8===0&&a(i(o[e.step/8%o.length|0]),e.nextT,2.2,.26),e.nextT+=n,e.step++}}function c(){if(e.ctx)return!0;let M=window.AudioContext||window.webkitAudioContext;if(!M)return!1;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let C=e.ctx=new M;e.master=C.createGain(),e.master.gain.value=.38,e.master.connect(C.destination);let L=C.createDynamicsCompressor(),N=C.createDelay(1),U=C.createGain(),I=C.createBiquadFilter();return e.taps=C.createGain(),e.bells=C.createGain(),e.taps.gain.value=.29,L.threshold.value=-14,L.ratio.value=12,N.delayTime.value=.21,U.gain.value=.3,I.type="lowpass",I.frequency.value=3600,e.bells.connect(e.taps).connect(L).connect(C.destination),e.bells.connect(N).connect(I).connect(U).connect(e.taps),U.connect(N),!0}function u(){c()&&(e.on=!e.on,e.paused=!e.on,e.on?(e.ctx.resume(),e.timer||(e.nextT=e.ctx.currentTime+.1,e.timer=setInterval(l,90))):(e.sky?.disconnect(),e.ctx.suspend()),t(e.on))}let d={},f=window.OfflineAudioContext||window.webkitOfflineAudioContext,m=new Set,g=(...M)=>M.forEach(C=>{!f||m.has(C)||(m.add(C),fetch(`assets/sounds/${C}.mp3`).then(L=>L.ok?L.arrayBuffer():Promise.reject()).then(L=>new f(1,1,44100).decodeAudioData(L)).then(L=>{d[C]=L}).catch(()=>{}))});g("paper","tine","bell","shimmer","cascade");function x(){return e.paused||!c()?0:(e.ctx.state!=="running"&&e.ctx.resume().catch(()=>{}),e.ctx.currentTime+.01)}function p(M,C,L,N=e.taps,U=1,I=0,z){if(!d[M])return;let Y=e.ctx.createBufferSource(),H=e.ctx.createGain();Y.buffer=d[M],Y.playbackRate.value=U,H.gain.value=L,Y.connect(H).connect(N),Y.start(C,I,z)}let h={tine:83,bell:99};function y(M,C,L,N){d[M]?p(M,L,N,e.bells,2**((C-h[M])/12)):a(i(C),L,1.4,N,e.bells)}let v=[[79,84,88],[81,86,91],[84,88,93],[86,91,96],[88,93,98]];function _(M){let C=x();C&&(p("paper",C,.8),v[M].forEach((L,N)=>y("tine",L,C+.3+N*.09,.42)))}let T=[[84,88,91,96],[88,91,96,100],[91,96,100,103],[96,100,103,108]];function b(M){g("jingle","hohoho","whoosh");let C=x();C&&(T[M-1].forEach((L,N)=>y(N===3?"bell":"tine",L,C+N*.055,N===3?.3:.34)),M===3?p("cascade",C+.24,.75):p("shimmer",C+.12,.42,e.taps,M===2?1.12:1))}let A=[1,.42,.72,.42,.95,.6,.72,.5];function R({time:M,still:C}){let L=x();if(!L)return;let N=e.ctx,U=L+M,I=e.sky=N.createGain(),z=N.createBiquadFilter(),Y=N.createStereoPanner?.();Y?(I.connect(Y).connect(e.taps),Y.pan.setValueAtTime(C?0:-.75,L),Y.pan.linearRampToValueAtTime(C?0:.65,U)):I.connect(e.taps),z.type="lowpass",z.frequency.setValueAtTime(3200,L),z.frequency.exponentialRampToValueAtTime(14e3,L+M*.5),z.frequency.exponentialRampToValueAtTime(2600,U),z.connect(I),p("whoosh",L+M*.5-2.2,.32,I),p("hohoho",L+M*.4,2.1,I),p("cascade",L+M*.84,.5),e.master.gain.setTargetAtTime(.15,L+M*.38,.3),e.master.gain.setTargetAtTime(.38,L+M*.4+4.2,.5),e.on&&(L=e.nextT+Math.ceil((L-e.nextT)/n)*n);for(let H=0;L<U;H++,L+=n){let te=Math.sin(Math.PI*Math.min(1,.1+.9*(1-(U-L)/M)));p("jingle",L,.68*A[H%8]*te**1.3,z,.97+.02*(H%4),H*2%3*.5,.45)}}let w=()=>{!e.ctx||e.paused||(document.hidden?e.ctx.suspend():e.ctx.resume().catch(()=>{}))};return document.addEventListener("visibilitychange",w),{toggleAudio:u,gift:_,star:b,santa:R,destroy(){document.removeEventListener("visibilitychange",w),clearInterval(e.timer),e.ctx?.close()}}}var p2=10,O1=140,m2=(location.hostname.endsWith(".github.io")?"https://christmas-gift-from-thinnd.vercel.app":"")+"/api/notes",g2={taken:"Someone just hung a bauble there. Try another branch.",limit:"You\u2019ve already hung all 10 of your baubles.",owner:"Only the person who hung that bauble can change it.",slow:"That\u2019s a lot of baubles! Try again in a few minutes.",gone:"That bauble has been taken down."},Cf=(t,e)=>{try{return JSON.parse(localStorage.getItem(t))??e}catch{return e}},Rf=(t,e)=>{try{localStorage.setItem(t,JSON.stringify(e))}catch{}};function k1(t,e){let n=[],i="loading",r=0,s=0,o=!1,a=Promise.resolve(),l=Cf("fir-written",0),c=Cf("fir-me",null);if(/^[0-9a-f]{32}$/.test(c)||(c=Array.from(crypto.getRandomValues(new Uint8Array(16)),_=>_.toString(16).padStart(2,"0")).join(""),Rf("fir-me",c)),location.hash.startsWith("#owner=")){try{Rf("fir-owner",decodeURIComponent(location.hash.slice(7)))}catch{}history.replaceState(null,"",location.pathname+location.search)}let u=Cf("fir-owner",void 0)||void 0,d=Cf("fir-mine",[]),f=new Set(Array.isArray(d)?d:[]);function m(){if(o)return;let _=n.map(T=>({...T,mine:f.has(T.id)}));t({status:i,keeper:!!u,items:_,left:p2-_.filter(T=>T.mine).length})}function g(_){n=_.filter(T=>Qt[T.slot]&&Xn[T.color]&&typeof T.text=="string"),i="online"}async function x(_,T){let b=await fetch(m2+_,{...T,signal:AbortSignal.timeout(9e3)}),A=await b.json();if(!b.ok)throw Object.assign(new Error(A.error),{reason:A.error});return A}async function p(){if(r||o)return;let _=s;try{let{items:T}=await x(Date.now()-l<9e4?"?fresh":"");if(s!==_)return;g(T)}catch{i==="loading"&&(i="offline")}m()}function h(_,T){return r++,s++,m(),a=a.then(async()=>{try{let b=_();if(!b)return;let{id:A,items:R}=await x("",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...b,me:c,phrase:u})});return l=Date.now(),Rf("fir-written",l),b.action==="hang"&&(f.add(A),Rf("fir-mine",[...f].filter(w=>!w.startsWith("new-")))),r===1&&g(R),A}catch(b){T(),e(g2[b.reason]||"That didn\u2019t save. Check your connection and try again."),r===1&&setTimeout(p)}}).then(b=>(r--,m(),b)),a}let y=setInterval(()=>{!document.hidden&&!document.querySelector("dialog[open]")&&p()},3e4),v=()=>{document.hidden||p()};return document.addEventListener("visibilitychange",v),m(),p(),{hang(_,T,b=""){let A={id:"new-"+_,slot:_,color:T,text:b};f.add(A.id),n=[...n,A],h(()=>({action:"hang",slot:_,color:T,text:b}),()=>{A.id=null,n=n.filter(R=>R!==A)}).then(R=>{f.delete("new-"+_),R&&(A.id=R),m()})},write(_,T){let b=n.find(R=>R.slot===_),A=b?.text;b&&(b.text=T,h(()=>b.id&&{action:"write",id:b.id,text:T},()=>{b.text=A}))},remove(_){let T=n.find(b=>b.slot===_);T&&(n=n.filter(b=>b!==T),h(()=>T.id&&{action:"remove",id:T.id},()=>{n=[...n,T]}))},close(){o=!0,clearInterval(y),document.removeEventListener("visibilitychange",v)}}}var nt=qs($s());function B1({text:t,color:e,wish:n,write:i,close:r,remove:s}){let o=(0,nt.useRef)(),a=(0,nt.useRef)();(0,nt.useLayoutEffect)(()=>{let c=o.current;return c.showModal(),i&&!t&&matchMedia("(hover:hover)").matches?a.current.focus({preventScroll:!0}):c.focus({preventScroll:!0}),()=>c.close()},[]),(0,nt.useEffect)(()=>{let c=window.visualViewport,u=o.current;if(!i||!c)return;let d=()=>{if(u.style.marginTop="",c.scale>1.05)return;let{top:f,bottom:m}=u.getBoundingClientRect(),g=m+8-c.offsetTop-c.height,x=f-8-c.offsetTop;g>0&&x>0&&(u.style.marginTop=-Math.min(g,x)+"px")};for(let f of["resize","scroll"])c.addEventListener(f,d);return()=>{for(let f of["resize","scroll"])c.removeEventListener(f,d);scrollTo(0,0)}},[]);let l=()=>r(i?a.current.value.trim():t);return nt.default.createElement("dialog",{className:"note",ref:o,tabIndex:-1,"aria-label":"Bauble message",style:{"--ink":Xn[e]},onCancel:c=>{c.preventDefault(),l()},onClick:c=>{if(c.target!==o.current)return;l();let{clientX:u,clientY:d}=c;setTimeout(()=>document.elementFromPoint(u,d)?.closest(".messages li button")?.click())}},nt.default.createElement("i",{className:"orb","aria-hidden":"true"}),nt.default.createElement("form",{onSubmit:c=>{c.preventDefault(),l()}},i?nt.default.createElement("textarea",{ref:a,"aria-label":"Your message","aria-describedby":"note-readers",defaultValue:t,maxLength:O1,rows:4,placeholder:"Write your message"}):nt.default.createElement("p",{className:"words",dir:"auto"},t),nt.default.createElement("div",null,i&&nt.default.createElement("p",{id:"note-readers"},"Everyone can read this."),n&&nt.default.createElement("p",{id:"note-readers"},"A little wish from this card"),s&&nt.default.createElement("button",{type:"button",className:"take-down",onClick:s},"Take down")),nt.default.createElement("button",{className:"done"},"Done")))}var ia=matchMedia("(min-width:930px) and (min-height:610px) and (min-aspect-ratio:5/4)");function z1({board:t,read:e}){let[n,i]=(0,nt.useState)(ia.matches),r=(0,nt.useRef)(),s=t.items.filter(o=>o.text).reverse();return(0,nt.useEffect)(()=>{let o=()=>i(ia.matches),a=l=>{ia.matches||document.querySelector("dialog[open]")||(l.key==="Escape"||!l.key&&!r.current.contains(l.target))&&i(!1)};return ia.addEventListener("change",o),window.addEventListener("keydown",a),document.addEventListener("pointerdown",a,!0),()=>{ia.removeEventListener("change",o),window.removeEventListener("keydown",a),document.removeEventListener("pointerdown",a,!0)}},[]),nt.default.createElement("aside",{className:"messages"+(n?" expanded":""),ref:r,"aria-label":"Christmas messages"},nt.default.createElement("button",{className:"messages-toggle","aria-label":"Christmas messages, "+s.length,"aria-expanded":n,onClick:()=>i(!n)},nt.default.createElement("svg",{className:"bubble",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinejoin:"round",strokeLinecap:"round","aria-hidden":"true"},nt.default.createElement("path",{d:"M4 4h16v12H9l-5 4zM8 8.5h8M8 12h5"})),nt.default.createElement("span",null,"Christmas messages"),s.length>0&&nt.default.createElement("b",{"aria-hidden":"true"},s.length),nt.default.createElement("svg",{className:"fold",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},nt.default.createElement("path",{d:"M6 9l6 6 6-6"}))),n&&(s.length>0?nt.default.createElement("ul",{tabIndex:-1},s.map(o=>nt.default.createElement("li",{key:o.id},nt.default.createElement("button",{dir:"auto",style:{"--ink":Xn[o.color]},onClick:()=>{ia.matches||i(!1),e(o.slot)}},o.text)))):nt.default.createElement("p",null,{loading:"Loading messages\u2026",online:"No messages yet. Hang a bauble and leave the first one, or tap a white tag for a wish.",offline:"The messages can\u2019t be reached right now. You can still decorate."}[t.status])))}var dn=qs($s()),Tg=2;async function V1(){let t=new URLSearchParams(location.hash.slice(1)).get("gift");if(!t||!window.crypto?.subtle)return null;try{let e=Uint8Array.from(atob(t.replace(/-/g,"+").replace(/_/g,"/")),l=>l.charCodeAt(0)),[n,i]=await Promise.all([crypto.subtle.importKey("raw",e,"AES-GCM",!1,["decrypt"]),fetch("assets/gift.bin").then(l=>l.ok?l.arrayBuffer():Promise.reject(new Error(l.status)))]),r=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},n,i.slice(12)),s=4+new DataView(r).getUint32(0),o=JSON.parse(new TextDecoder().decode(r.slice(4,s))),a=new Image;return a.src=URL.createObjectURL(new Blob([r.slice(s)],{type:"image/webp"})),await a.decode().catch(()=>{}),{...o,photo:a}}catch(e){return console.warn("The gift stays closed",e),null}}function H1({gift:t,close:e}){let n=(0,dn.useRef)(),i=(0,dn.useRef)();return(0,dn.useLayoutEffect)(()=>{let r=n.current;return r.showModal(),i.current.focus({preventScroll:!0}),()=>r.close()},[]),dn.default.createElement("dialog",{ref:n,className:"gift-note","aria-labelledby":"gift-title",onCancel:e,onClick:r=>{r.target===n.current&&e()}},dn.default.createElement("button",{className:"shut","aria-label":"Close the note",onClick:e},dn.default.createElement("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round","aria-hidden":"true"},dn.default.createElement("path",{d:"M5 5L19 19M19 5L5 19"}))),dn.default.createElement("div",{className:"sheet",ref:i,tabIndex:0},dn.default.createElement("div",{className:"photo"},dn.default.createElement("img",{src:t.photo.src,decoding:"sync",width:"1200",height:"900",alt:t.alt,draggable:"false"})),dn.default.createElement("div",null,dn.default.createElement("h2",{id:"gift-title"},t.title),t.lines.map((r,s)=>dn.default.createElement("p",{key:s},r)))))}var G1=[[101,"Merry Christmas to whoever finds this one first."],[95,"May your cocoa be hot and your phone fully charged."],[87,"You got through the whole year. That deserves cake."],[60,"Hope someone hugs you a little too long today."],[77,"Save room for dessert. Then save room for more dessert."],[55,"May your socks match, or at least be warm."],[41,"If you\u2019re missing someone today, this one\u2019s for you."],[114,"Call someone you love. They\u2019ve been hoping you would."],[85,"May your Wi-Fi be strong and your relatives be kind."],[17,"One wish, no rules. Make it a good one."],[5,"Good things are on their way to you."],[27,"Santa checked. You\u2019re on the nice list."],[82,"Wear the silly jumper. Take the photo."],[104,"May your playlist have no skips this Christmas."],[94,"Naps count as a Christmas tradition."],[8,"You\u2019re somebody\u2019s favourite part of today."],[14,"Here\u2019s to friends who feel like family."],[4,"Peace, love and extra crispy potatoes."],[42,"May next year be softer with you."],[56,"Leave the lights up till February. Nobody\u2019s checking."],[49,"It\u2019s never too late for one more mince pie."],[51,"Snow or no snow, it\u2019s still magic."],[62,"Be kind to yourself today. That\u2019s a present too."],[6,"Look up. That star\u2019s for you."],[61,"Someone smiled because of you this year."],[3,"May your batteries be included."],[73,"Eat the good chocolates first."],[13,"Turn the big light off. Turn the tree lights on."],[32,"You don\u2019t have to be merry all day. A little is plenty."],[37,"Here\u2019s to old films and new pyjamas."],[20,"May the kettle always be on."],[90,"Hug the dog. Or the cat, if it lets you."],[46,"Text the group chat. They miss you."],[58,"Take the long way home and look at the lights."],[115,"To everyone working today: thank you."],[18,"The best present is being here."],[69,"May your cracker jokes be truly terrible."],[66,"A deep breath, a warm drink, a quiet minute."],[109,"Next year is lucky to have you."],[91,"Sing the wrong words loudly."]].map(([t,e])=>({slot:t,text:e}));function bg(t){let e=t.filter(n=>n.text).length;return G1.slice(0,Math.max(0,G1.length-e)).filter(n=>!t.some(i=>i.slot===n.slot))}var Zl=document.currentScript?.hasAttribute("data-story")?document.currentScript:null,$1=new URLSearchParams(Zl?.dataset.story||location.search),li=$1.get("from")==="dudu",Gs=($1.get("to")||"").replace(/[\p{C}<>]/gu,"").trim().slice(0,22),W1=li?null:V1(),y2=["If I could wrap up a hug, you\u2019d be opening it right now.","Save me a dance, even if it\u2019s just in the kitchen.","My favourite part of Christmas is getting to share it with you.","Here\u2019s to the little things we\u2019ll still be laughing about next Christmas.","I\u2019d pick you again, in every winter.","I hung the brightest star up there for you. Tap it three times and make a wish.","You get the last marshmallow. That\u2019s how you know I love you.","If the world turned into a snow globe tonight, I\u2019d want to be inside it with you.","One Christmas kiss for each snowflake. We might be here a while.","I hope we\u2019re still untangling Christmas lights together when we\u2019re eighty.","I saved you the warm side of the blanket. Come closer.","My wish for next Christmas? Waking up beside you."],v2=["May you always have a warm place to come home to.","Here\u2019s to long dinners and one more story before everyone goes home.","I hope the new year brings you a reason to smile every day.","May there always be someone to save you the last slice.","A little Christmas magic to keep in your pocket all year.","May the lights stay on long after the last present is opened.","Tap the big star three times. Make a wish before the last shooting star fades.","I hope someone saves you the very best piece of Christmas cake.","Wishing you a slow Christmas morning and a very full stocking.","May the people you miss feel a little closer this Christmas.","Here\u2019s to one more walk under the Christmas lights.","May the new year bring good news to your doorstep."];function x2(t){t.remaining.length||(t.remaining=(li?y2:v2).slice());let e=t.remaining.filter(i=>i!==t.last),n=e[Math.floor(Math.random()*e.length)];return t.remaining.splice(t.remaining.indexOf(n),1),t.last=n,n}function _2({message:t,close:e}){let n=(0,ue.useRef)();return(0,ue.useLayoutEffect)(()=>{let i=n.current;return i.showModal(),()=>i.close()},[]),ue.default.createElement("dialog",{ref:n,"aria-labelledby":"dear",onCancel:e,onClick:i=>{i.target===n.current&&e()}},ue.default.createElement("article",null,ue.default.createElement("button",{className:"close","aria-label":"Close wish",onClick:e},"\xD7"),ue.default.createElement("span",{className:"seal","aria-hidden":"true"},"\u2665"),ue.default.createElement("h2",{id:"dear"},Gs?"Dear "+Gs+",":"A Christmas wish"),ue.default.createElement("p",null,t),ue.default.createElement("div",{className:"signed"},li?"With love, Dudu":"Merry Christmas")))}var Ag={start:[li?"Psst, Bubu\u2026 I hid some magic in here.":"Psst\u2026 this tree is hiding secrets.","Start with the star."],wish:[li?"Make a wish, Bubu\u2026":"Make a wish\u2026","\u2026then tap once more."],santa:["You found Santa!",li?"There are wishes in the gifts too.":"There are wishes in the gifts and white tags too."]};function M2(){let t=(0,ue.useRef)({remaining:[]}),e=(0,ue.useRef)(0),[n,i]=(0,ue.useState)(0),r=(0,ue.useRef)(),s=(0,ue.useRef)(),o=(0,ue.useRef)(),a=(0,ue.useRef)(),[l,c]=(0,ue.useState)(!1),[u,d]=(0,ue.useState)(null),[f,m]=(0,ue.useState)({status:"loading",items:[],left:0}),[g,x]=(0,ue.useState)(null),[p,h]=(0,ue.useState)(""),[y,v]=(0,ue.useState)(""),_=(0,ue.useRef)(),T=(0,ue.useRef)(f),b=(0,ue.useRef)(),A=(0,ue.useRef)(),R=(0,ue.useRef)(),[w,M]=(0,ue.useState)(null);T.current=f;let C=!li&&f.status==="online";function L(oe){clearTimeout(A.current),h(oe),A.current=setTimeout(()=>h(""),4200)}function N(oe,B){clearTimeout(R.current),v(""),R.current=setTimeout(()=>{if(document.hidden||document.querySelector("dialog[open]"))return N(oe,1500);let K=re=>{v(oe[re]||""),oe[re]&&(R.current=setTimeout(()=>K(re+1),4e3))};K(0)},B)}function U(oe,B=7){clearTimeout(b.current),clearTimeout(a.current);let K=s.current.focus(oe);K!==null?x({slot:oe,color:K,wish:I(oe)}):B&&(b.current=setTimeout(()=>U(oe,B-1),150))}let I=oe=>bg(T.current.items).find(B=>B.slot===oe)?.text;function z(oe){let{status:B,items:K,left:re,keeper:se}=T.current,ye=K.find(me=>me.slot===oe);return!I(oe)&&(B!=="online"||!(ye?ye.text||ye.mine||se:re>0))?!1:(U(oe),!0)}function Y(oe){let{slot:B,color:K,wish:re}=g,se=f.items.find(ye=>ye.slot===B);!se&&oe&&!re?_.current.hang(B,K,oe):se?.mine&&oe!==se.text&&_.current.write(B,oe),x(null),s.current.leave()}function H(){_.current.remove(g.slot),x(null),s.current.leave()}function te(oe,B){C&&(_.current.hang(oe,B),clearTimeout(b.current),b.current=setTimeout(()=>U(oe),520))}let J=g&&f.items.find(oe=>oe.slot===g.slot);(0,ue.useLayoutEffect)(()=>{Zl&&r.current.focus({preventScroll:!0}),document.title=Gs?"Merry Christmas, "+Gs:"Merry Christmas 2026",s.current=U1(r.current,li,Z1,li?void 0:z),li||(_.current=k1(m,L)),o.current=F1(c);let oe=B=>{if(document.querySelector("dialog[open]")||B.ctrlKey||B.metaKey||B.altKey)return;let K={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[B.key];K&&!B.target.closest(".messages ul")&&(B.preventDefault(),s.current.turn(...K)),B.key.toLowerCase()==="r"&&s.current.reset()};return window.addEventListener("keydown",oe),N(Ag.start,3500),W1?.then(M),()=>{clearTimeout(a.current),clearTimeout(R.current),clearTimeout(b.current),clearTimeout(A.current),_.current?.close(),s.current.destroy(),o.current.destroy(),window.removeEventListener("keydown",oe)}},[]),(0,ue.useLayoutEffect)(()=>{if(li)return;let oe=[...f.items.filter(B=>B.text),...bg(f.items)].map(B=>B.slot);s.current.show(oe,C?f.items:void 0)},[f]);function de(){if(s.current.star()){o.current.star(1);return}o.current.star(++e.current),e.current===3&&(i(oe=>oe+1),N(Ag.wish,600)),e.current===4&&(e.current=0,clearTimeout(R.current),v(""),s.current.santa().then(oe=>{if(!oe)return i(B=>B+1);o.current.santa(oe),N(Ag.santa,(oe.still?7:oe.time+1)*1e3)}))}let we=oe=>{clearTimeout(a.current),clearTimeout(b.current),s.current.gift(oe),o.current.gift(oe),a.current=setTimeout(async()=>d(oe===Tg&&await W1||x2(t.current)),matchMedia("(prefers-reduced-motion: reduce)").matches?0:345)};return ue.default.createElement("main",{ref:r,tabIndex:-1,"aria-labelledby":"greeting"},ue.default.createElement("div",{className:"scenery","aria-hidden":"true"},ue.default.createElement("canvas",{id:"village"}),ue.default.createElement("canvas",{id:"horizon"}),ue.default.createElement("div",{id:"moon"}),n>0&&ue.default.createElement("div",{className:"shower",key:n},ue.default.createElement("i",null),ue.default.createElement("i",null),ue.default.createElement("i",null),ue.default.createElement("i",null),ue.default.createElement("i",null),ue.default.createElement("i",null),ue.default.createElement("i",null)),ue.default.createElement("canvas",{id:"glow"}),ue.default.createElement("canvas",{id:"sleigh"}),ue.default.createElement("div",{id:"fallback"}),ue.default.createElement("canvas",{id:"fir"}),ue.default.createElement("canvas",{id:"flakes"})),ue.default.createElement("header",null,ue.default.createElement("h1",{id:"greeting"},"Merry Christmas"),ue.default.createElement("div",{className:"under"+(y?" whispering":"")},ue.default.createElement("div",{className:"year"+(Gs?" named":"")},ue.default.createElement("i",null),Gs?"For "+Gs:"2026",ue.default.createElement("i",null)),ue.default.createElement("p",{className:"hint",role:"status"},y&&ue.default.createElement("span",{key:y},y)))),ue.default.createElement("button",{className:"music","aria-label":l?"Pause music":"Play music",title:l?"Pause music":"Play music","aria-pressed":l,onClick:()=>o.current.toggleAudio()},ue.default.createElement("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},l?ue.default.createElement("path",{d:"M9 5v14M15 5v14",strokeWidth:"3"}):ue.default.createElement(ue.default.Fragment,null,ue.default.createElement("path",{d:"M9 17V6L20 3v12M9 10l11-3"}),ue.default.createElement("ellipse",{cx:"6",cy:"17.5",rx:"3",ry:"2.5"}),ue.default.createElement("ellipse",{cx:"17",cy:"15.5",rx:"3",ry:"2.5"})))),ue.default.createElement("button",{className:"star-btn","aria-label":"Light up the star","aria-description":"Tap three times for shooting stars, then once more for a surprise",onClick:de}),ea.map((oe,B)=>ue.default.createElement("button",{key:B,className:"present","aria-label":"Unwrap present "+(B+1),onClick:()=>we(B)},B===Tg&&w&&ue.default.createElement("span",{className:"open-me","aria-hidden":"true"},"open me"))),li?ue.default.createElement(vg,{stage:s}):ue.default.createElement(vg,{stage:s,hung:te,loading:f.status==="loading",left:C?f.left:void 0,full:()=>L("No free branches on this side. Turn the tree and try again.")},ue.default.createElement(z1,{board:f,read:U}),ue.default.createElement("div",{className:"toast",role:"status"},p)),ue.default.createElement("footer",null,ue.default.createElement("svg",{viewBox:"0 0 32 19",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},ue.default.createElement("path",{d:"M5 6C-4 9 2 14 15 14S34 9 27 6M11 10l5 4-5 4M22 4C18 3 14 3 10 4"})),ue.default.createElement("span",{className:"turn"},"Drag to look around"),ue.default.createElement("b",{"aria-hidden":"true"},"\u2726"),ue.default.createElement("span",null,"Tap a present"),C&&ue.default.createElement(ue.default.Fragment,null,ue.default.createElement("b",{"aria-hidden":"true"},"\u2726"),ue.default.createElement("span",null,"Tap a bauble to read or leave a message"))),typeof u=="string"&&ue.default.createElement(_2,{message:u,close:()=>d(null)}),u?.photo&&ue.default.createElement(H1,{gift:u,close:()=>{d(null),M(null)}}),g&&ue.default.createElement(B1,{key:g.slot,text:g.wish||J?.text||"",color:g.color,wish:!!g.wish,write:!g.wish&&(!J||J.mine),close:Y,remove:J&&(J.mine||f.keeper)?H:void 0}))}var Z1=null,J1=!1;function X1(){J1=!0;let t=(0,Y1.createRoot)(document.getElementById("root"));(0,q1.flushSync)(()=>t.render(ue.default.createElement(M2,null)))}Zl?(Zl.showTree=X1,Zl.prepareTree=async t=>{let e=await N1(t);J1?e.world?.renderer.forceContextLoss():Z1=e}):X1();})();
