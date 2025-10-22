(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const o of l.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(s){if(s.ep)return;s.ep=!0;const l=n(s);fetch(s.href,l)}})();function hc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var na={exports:{}},rs={},ra={exports:{}},w={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kn=Symbol.for("react.element"),vc=Symbol.for("react.portal"),yc=Symbol.for("react.fragment"),Nc=Symbol.for("react.strict_mode"),Rc=Symbol.for("react.profiler"),Sc=Symbol.for("react.provider"),Cc=Symbol.for("react.context"),Tc=Symbol.for("react.forward_ref"),xc=Symbol.for("react.suspense"),Oc=Symbol.for("react.memo"),Ac=Symbol.for("react.lazy"),Ho=Symbol.iterator;function Lc(e){return e===null||typeof e!="object"?null:(e=Ho&&e[Ho]||e["@@iterator"],typeof e=="function"?e:null)}var sa={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},la=Object.assign,oa={};function on(e,t,n){this.props=e,this.context=t,this.refs=oa,this.updater=n||sa}on.prototype.isReactComponent={};on.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};on.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ia(){}ia.prototype=on.prototype;function zl(e,t,n){this.props=e,this.context=t,this.refs=oa,this.updater=n||sa}var ql=zl.prototype=new ia;ql.constructor=zl;la(ql,on.prototype);ql.isPureReactComponent=!0;var Fo=Array.isArray,aa=Object.prototype.hasOwnProperty,Bl={current:null},ua={key:!0,ref:!0,__self:!0,__source:!0};function ca(e,t,n){var r,s={},l=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(l=""+t.key),t)aa.call(t,r)&&!ua.hasOwnProperty(r)&&(s[r]=t[r]);var i=arguments.length-2;if(i===1)s.children=n;else if(1<i){for(var a=Array(i),d=0;d<i;d++)a[d]=arguments[d+2];s.children=a}if(e&&e.defaultProps)for(r in i=e.defaultProps,i)s[r]===void 0&&(s[r]=i[r]);return{$$typeof:Kn,type:e,key:l,ref:o,props:s,_owner:Bl.current}}function wc(e,t){return{$$typeof:Kn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Vl(e){return typeof e=="object"&&e!==null&&e.$$typeof===Kn}function Ic(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Wo=/\/+/g;function Rs(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Ic(""+e.key):t.toString(36)}function Nr(e,t,n,r,s){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Kn:case vc:o=!0}}if(o)return o=e,s=s(o),e=r===""?"."+Rs(o,0):r,Fo(s)?(n="",e!=null&&(n=e.replace(Wo,"$&/")+"/"),Nr(s,t,n,"",function(d){return d})):s!=null&&(Vl(s)&&(s=wc(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(Wo,"$&/")+"/")+e)),t.push(s)),1;if(o=0,r=r===""?".":r+":",Fo(e))for(var i=0;i<e.length;i++){l=e[i];var a=r+Rs(l,i);o+=Nr(l,t,n,a,s)}else if(a=Lc(e),typeof a=="function")for(e=a.call(e),i=0;!(l=e.next()).done;)l=l.value,a=r+Rs(l,i++),o+=Nr(l,t,n,a,s);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function sr(e,t,n){if(e==null)return e;var r=[],s=0;return Nr(e,r,"","",function(l){return t.call(n,l,s++)}),r}function Dc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue={current:null},Rr={transition:null},kc={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:Rr,ReactCurrentOwner:Bl};function da(){throw Error("act(...) is not supported in production builds of React.")}w.Children={map:sr,forEach:function(e,t,n){sr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return sr(e,function(){t++}),t},toArray:function(e){return sr(e,function(t){return t})||[]},only:function(e){if(!Vl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};w.Component=on;w.Fragment=yc;w.Profiler=Rc;w.PureComponent=zl;w.StrictMode=Nc;w.Suspense=xc;w.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kc;w.act=da;w.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=la({},e.props),s=e.key,l=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,o=Bl.current),t.key!==void 0&&(s=""+t.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(a in t)aa.call(t,a)&&!ua.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&i!==void 0?i[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){i=Array(a);for(var d=0;d<a;d++)i[d]=arguments[d+2];r.children=i}return{$$typeof:Kn,type:e.type,key:s,ref:l,props:r,_owner:o}};w.createContext=function(e){return e={$$typeof:Cc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Sc,_context:e},e.Consumer=e};w.createElement=ca;w.createFactory=function(e){var t=ca.bind(null,e);return t.type=e,t};w.createRef=function(){return{current:null}};w.forwardRef=function(e){return{$$typeof:Tc,render:e}};w.isValidElement=Vl;w.lazy=function(e){return{$$typeof:Ac,_payload:{_status:-1,_result:e},_init:Dc}};w.memo=function(e,t){return{$$typeof:Oc,type:e,compare:t===void 0?null:t}};w.startTransition=function(e){var t=Rr.transition;Rr.transition={};try{e()}finally{Rr.transition=t}};w.unstable_act=da;w.useCallback=function(e,t){return ue.current.useCallback(e,t)};w.useContext=function(e){return ue.current.useContext(e)};w.useDebugValue=function(){};w.useDeferredValue=function(e){return ue.current.useDeferredValue(e)};w.useEffect=function(e,t){return ue.current.useEffect(e,t)};w.useId=function(){return ue.current.useId()};w.useImperativeHandle=function(e,t,n){return ue.current.useImperativeHandle(e,t,n)};w.useInsertionEffect=function(e,t){return ue.current.useInsertionEffect(e,t)};w.useLayoutEffect=function(e,t){return ue.current.useLayoutEffect(e,t)};w.useMemo=function(e,t){return ue.current.useMemo(e,t)};w.useReducer=function(e,t,n){return ue.current.useReducer(e,t,n)};w.useRef=function(e){return ue.current.useRef(e)};w.useState=function(e){return ue.current.useState(e)};w.useSyncExternalStore=function(e,t,n){return ue.current.useSyncExternalStore(e,t,n)};w.useTransition=function(){return ue.current.useTransition()};w.version="18.3.1";ra.exports=w;var ie=ra.exports;const jc=hc(ie);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pc=ie,Mc=Symbol.for("react.element"),Uc=Symbol.for("react.fragment"),Hc=Object.prototype.hasOwnProperty,Fc=Pc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Wc={key:!0,ref:!0,__self:!0,__source:!0};function pa(e,t,n){var r,s={},l=null,o=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Hc.call(t,r)&&!Wc.hasOwnProperty(r)&&(s[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)s[r]===void 0&&(s[r]=t[r]);return{$$typeof:Mc,type:e,key:l,ref:o,props:s,_owner:Fc.current}}rs.Fragment=Uc;rs.jsx=pa;rs.jsxs=pa;na.exports=rs;var u=na.exports,$s={},ma={exports:{}},ye={},fa={exports:{}},_a={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(C,A){var L=C.length;C.push(A);e:for(;0<L;){var V=L-1>>>1,Q=C[V];if(0<s(Q,A))C[V]=A,C[L]=Q,L=V;else break e}}function n(C){return C.length===0?null:C[0]}function r(C){if(C.length===0)return null;var A=C[0],L=C.pop();if(L!==A){C[0]=L;e:for(var V=0,Q=C.length,nr=Q>>>1;V<nr;){var gt=2*(V+1)-1,Ns=C[gt],ht=gt+1,rr=C[ht];if(0>s(Ns,L))ht<Q&&0>s(rr,Ns)?(C[V]=rr,C[ht]=L,V=ht):(C[V]=Ns,C[gt]=L,V=gt);else if(ht<Q&&0>s(rr,L))C[V]=rr,C[ht]=L,V=ht;else break e}}return A}function s(C,A){var L=C.sortIndex-A.sortIndex;return L!==0?L:C.id-A.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var o=Date,i=o.now();e.unstable_now=function(){return o.now()-i}}var a=[],d=[],E=1,_=null,f=3,g=!1,y=!1,N=!1,U=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(C){for(var A=n(d);A!==null;){if(A.callback===null)r(d);else if(A.startTime<=C)r(d),A.sortIndex=A.expirationTime,t(a,A);else break;A=n(d)}}function h(C){if(N=!1,m(C),!y)if(n(a)!==null)y=!0,vs(S);else{var A=n(d);A!==null&&ys(h,A.startTime-C)}}function S(C,A){y=!1,N&&(N=!1,p(O),O=-1),g=!0;var L=f;try{for(m(A),_=n(a);_!==null&&(!(_.expirationTime>A)||C&&!Ae());){var V=_.callback;if(typeof V=="function"){_.callback=null,f=_.priorityLevel;var Q=V(_.expirationTime<=A);A=e.unstable_now(),typeof Q=="function"?_.callback=Q:_===n(a)&&r(a),m(A)}else r(a);_=n(a)}if(_!==null)var nr=!0;else{var gt=n(d);gt!==null&&ys(h,gt.startTime-A),nr=!1}return nr}finally{_=null,f=L,g=!1}}var T=!1,x=null,O=-1,B=5,I=-1;function Ae(){return!(e.unstable_now()-I<B)}function cn(){if(x!==null){var C=e.unstable_now();I=C;var A=!0;try{A=x(!0,C)}finally{A?dn():(T=!1,x=null)}}else T=!1}var dn;if(typeof c=="function")dn=function(){c(cn)};else if(typeof MessageChannel<"u"){var Uo=new MessageChannel,gc=Uo.port2;Uo.port1.onmessage=cn,dn=function(){gc.postMessage(null)}}else dn=function(){U(cn,0)};function vs(C){x=C,T||(T=!0,dn())}function ys(C,A){O=U(function(){C(e.unstable_now())},A)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(C){C.callback=null},e.unstable_continueExecution=function(){y||g||(y=!0,vs(S))},e.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<C?Math.floor(1e3/C):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(a)},e.unstable_next=function(C){switch(f){case 1:case 2:case 3:var A=3;break;default:A=f}var L=f;f=A;try{return C()}finally{f=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(C,A){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var L=f;f=C;try{return A()}finally{f=L}},e.unstable_scheduleCallback=function(C,A,L){var V=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?V+L:V):L=V,C){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=L+Q,C={id:E++,callback:A,priorityLevel:C,startTime:L,expirationTime:Q,sortIndex:-1},L>V?(C.sortIndex=L,t(d,C),n(a)===null&&C===n(d)&&(N?(p(O),O=-1):N=!0,ys(h,L-V))):(C.sortIndex=Q,t(a,C),y||g||(y=!0,vs(S))),C},e.unstable_shouldYield=Ae,e.unstable_wrapCallback=function(C){var A=f;return function(){var L=f;f=A;try{return C.apply(this,arguments)}finally{f=L}}}})(_a);fa.exports=_a;var zc=fa.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qc=ie,ve=zc;function v(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ea=new Set,kn={};function Dt(e,t){Zt(e,t),Zt(e+"Capture",t)}function Zt(e,t){for(kn[e]=t,e=0;e<t.length;e++)Ea.add(t[e])}var Ye=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qs=Object.prototype.hasOwnProperty,Bc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,zo={},qo={};function Vc(e){return Qs.call(qo,e)?!0:Qs.call(zo,e)?!1:Bc.test(e)?qo[e]=!0:(zo[e]=!0,!1)}function Gc(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Yc(e,t,n,r){if(t===null||typeof t>"u"||Gc(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ce(e,t,n,r,s,l,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=o}var te={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){te[e]=new ce(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];te[t]=new ce(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){te[e]=new ce(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){te[e]=new ce(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){te[e]=new ce(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){te[e]=new ce(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){te[e]=new ce(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){te[e]=new ce(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){te[e]=new ce(e,5,!1,e.toLowerCase(),null,!1,!1)});var Gl=/[\-:]([a-z])/g;function Yl(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Gl,Yl);te[t]=new ce(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Gl,Yl);te[t]=new ce(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Gl,Yl);te[t]=new ce(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){te[e]=new ce(e,1,!1,e.toLowerCase(),null,!1,!1)});te.xlinkHref=new ce("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){te[e]=new ce(e,1,!1,e.toLowerCase(),null,!0,!0)});function bl(e,t,n,r){var s=te.hasOwnProperty(t)?te[t]:null;(s!==null?s.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Yc(t,n,s,r)&&(n=null),r||s===null?Vc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):s.mustUseProperty?e[s.propertyName]=n===null?s.type===3?!1:"":n:(t=s.attributeName,r=s.attributeNamespace,n===null?e.removeAttribute(t):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Xe=qc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,lr=Symbol.for("react.element"),Pt=Symbol.for("react.portal"),Mt=Symbol.for("react.fragment"),$l=Symbol.for("react.strict_mode"),Xs=Symbol.for("react.profiler"),ga=Symbol.for("react.provider"),ha=Symbol.for("react.context"),Ql=Symbol.for("react.forward_ref"),Ks=Symbol.for("react.suspense"),Js=Symbol.for("react.suspense_list"),Xl=Symbol.for("react.memo"),Je=Symbol.for("react.lazy"),va=Symbol.for("react.offscreen"),Bo=Symbol.iterator;function pn(e){return e===null||typeof e!="object"?null:(e=Bo&&e[Bo]||e["@@iterator"],typeof e=="function"?e:null)}var z=Object.assign,Ss;function yn(e){if(Ss===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ss=t&&t[1]||""}return`
`+Ss+e}var Cs=!1;function Ts(e,t){if(!e||Cs)return"";Cs=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var r=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){r=d}e.call(t.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),l=r.stack.split(`
`),o=s.length-1,i=l.length-1;1<=o&&0<=i&&s[o]!==l[i];)i--;for(;1<=o&&0<=i;o--,i--)if(s[o]!==l[i]){if(o!==1||i!==1)do if(o--,i--,0>i||s[o]!==l[i]){var a=`
`+s[o].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=o&&0<=i);break}}}finally{Cs=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?yn(e):""}function bc(e){switch(e.tag){case 5:return yn(e.type);case 16:return yn("Lazy");case 13:return yn("Suspense");case 19:return yn("SuspenseList");case 0:case 2:case 15:return e=Ts(e.type,!1),e;case 11:return e=Ts(e.type.render,!1),e;case 1:return e=Ts(e.type,!0),e;default:return""}}function Zs(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Mt:return"Fragment";case Pt:return"Portal";case Xs:return"Profiler";case $l:return"StrictMode";case Ks:return"Suspense";case Js:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ha:return(e.displayName||"Context")+".Consumer";case ga:return(e._context.displayName||"Context")+".Provider";case Ql:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Xl:return t=e.displayName||null,t!==null?t:Zs(e.type)||"Memo";case Je:t=e._payload,e=e._init;try{return Zs(e(t))}catch{}}return null}function $c(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Zs(t);case 8:return t===$l?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function pt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ya(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qc(e){var t=ya(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,l.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function or(e){e._valueTracker||(e._valueTracker=Qc(e))}function Na(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ya(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function kr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function el(e,t){var n=t.checked;return z({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Vo(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=pt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ra(e,t){t=t.checked,t!=null&&bl(e,"checked",t,!1)}function tl(e,t){Ra(e,t);var n=pt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?nl(e,t.type,n):t.hasOwnProperty("defaultValue")&&nl(e,t.type,pt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Go(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function nl(e,t,n){(t!=="number"||kr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Nn=Array.isArray;function bt(e,t,n,r){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&r&&(e[n].defaultSelected=!0)}else{for(n=""+pt(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,r&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function rl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(v(91));return z({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Yo(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(v(92));if(Nn(n)){if(1<n.length)throw Error(v(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:pt(n)}}function Sa(e,t){var n=pt(t.value),r=pt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function bo(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ca(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function sl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ca(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ir,Ta=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,s){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,s)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ir=ir||document.createElement("div"),ir.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ir.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function jn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Cn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xc=["Webkit","ms","Moz","O"];Object.keys(Cn).forEach(function(e){Xc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Cn[t]=Cn[e]})});function xa(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Cn.hasOwnProperty(e)&&Cn[e]?(""+t).trim():t+"px"}function Oa(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=xa(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,s):e[n]=s}}var Kc=z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ll(e,t){if(t){if(Kc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(v(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(v(61))}if(t.style!=null&&typeof t.style!="object")throw Error(v(62))}}function ol(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var il=null;function Kl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var al=null,$t=null,Qt=null;function $o(e){if(e=er(e)){if(typeof al!="function")throw Error(v(280));var t=e.stateNode;t&&(t=as(t),al(e.stateNode,e.type,t))}}function Aa(e){$t?Qt?Qt.push(e):Qt=[e]:$t=e}function La(){if($t){var e=$t,t=Qt;if(Qt=$t=null,$o(e),t)for(e=0;e<t.length;e++)$o(t[e])}}function wa(e,t){return e(t)}function Ia(){}var xs=!1;function Da(e,t,n){if(xs)return e(t,n);xs=!0;try{return wa(e,t,n)}finally{xs=!1,($t!==null||Qt!==null)&&(Ia(),La())}}function Pn(e,t){var n=e.stateNode;if(n===null)return null;var r=as(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(v(231,t,typeof n));return n}var ul=!1;if(Ye)try{var mn={};Object.defineProperty(mn,"passive",{get:function(){ul=!0}}),window.addEventListener("test",mn,mn),window.removeEventListener("test",mn,mn)}catch{ul=!1}function Jc(e,t,n,r,s,l,o,i,a){var d=Array.prototype.slice.call(arguments,3);try{t.apply(n,d)}catch(E){this.onError(E)}}var Tn=!1,jr=null,Pr=!1,cl=null,Zc={onError:function(e){Tn=!0,jr=e}};function ed(e,t,n,r,s,l,o,i,a){Tn=!1,jr=null,Jc.apply(Zc,arguments)}function td(e,t,n,r,s,l,o,i,a){if(ed.apply(this,arguments),Tn){if(Tn){var d=jr;Tn=!1,jr=null}else throw Error(v(198));Pr||(Pr=!0,cl=d)}}function kt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ka(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Qo(e){if(kt(e)!==e)throw Error(v(188))}function nd(e){var t=e.alternate;if(!t){if(t=kt(e),t===null)throw Error(v(188));return t!==e?null:e}for(var n=e,r=t;;){var s=n.return;if(s===null)break;var l=s.alternate;if(l===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===l.child){for(l=s.child;l;){if(l===n)return Qo(s),e;if(l===r)return Qo(s),t;l=l.sibling}throw Error(v(188))}if(n.return!==r.return)n=s,r=l;else{for(var o=!1,i=s.child;i;){if(i===n){o=!0,n=s,r=l;break}if(i===r){o=!0,r=s,n=l;break}i=i.sibling}if(!o){for(i=l.child;i;){if(i===n){o=!0,n=l,r=s;break}if(i===r){o=!0,r=l,n=s;break}i=i.sibling}if(!o)throw Error(v(189))}}if(n.alternate!==r)throw Error(v(190))}if(n.tag!==3)throw Error(v(188));return n.stateNode.current===n?e:t}function ja(e){return e=nd(e),e!==null?Pa(e):null}function Pa(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Pa(e);if(t!==null)return t;e=e.sibling}return null}var Ma=ve.unstable_scheduleCallback,Xo=ve.unstable_cancelCallback,rd=ve.unstable_shouldYield,sd=ve.unstable_requestPaint,G=ve.unstable_now,ld=ve.unstable_getCurrentPriorityLevel,Jl=ve.unstable_ImmediatePriority,Ua=ve.unstable_UserBlockingPriority,Mr=ve.unstable_NormalPriority,od=ve.unstable_LowPriority,Ha=ve.unstable_IdlePriority,ss=null,Fe=null;function id(e){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(ss,e,void 0,(e.current.flags&128)===128)}catch{}}var ke=Math.clz32?Math.clz32:cd,ad=Math.log,ud=Math.LN2;function cd(e){return e>>>=0,e===0?32:31-(ad(e)/ud|0)|0}var ar=64,ur=4194304;function Rn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ur(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,s=e.suspendedLanes,l=e.pingedLanes,o=n&268435455;if(o!==0){var i=o&~s;i!==0?r=Rn(i):(l&=o,l!==0&&(r=Rn(l)))}else o=n&~s,o!==0?r=Rn(o):l!==0&&(r=Rn(l));if(r===0)return 0;if(t!==0&&t!==r&&!(t&s)&&(s=r&-r,l=t&-t,s>=l||s===16&&(l&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ke(t),s=1<<n,r|=e[n],t&=~s;return r}function dd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,s=e.expirationTimes,l=e.pendingLanes;0<l;){var o=31-ke(l),i=1<<o,a=s[o];a===-1?(!(i&n)||i&r)&&(s[o]=dd(i,t)):a<=t&&(e.expiredLanes|=i),l&=~i}}function dl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Fa(){var e=ar;return ar<<=1,!(ar&4194240)&&(ar=64),e}function Os(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Jn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ke(t),e[t]=n}function md(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var s=31-ke(n),l=1<<s;t[s]=0,r[s]=-1,e[s]=-1,n&=~l}}function Zl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ke(n),s=1<<r;s&t|e[r]&t&&(e[r]|=t),n&=~s}}var k=0;function Wa(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var za,eo,qa,Ba,Va,pl=!1,cr=[],st=null,lt=null,ot=null,Mn=new Map,Un=new Map,et=[],fd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ko(e,t){switch(e){case"focusin":case"focusout":st=null;break;case"dragenter":case"dragleave":lt=null;break;case"mouseover":case"mouseout":ot=null;break;case"pointerover":case"pointerout":Mn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Un.delete(t.pointerId)}}function fn(e,t,n,r,s,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[s]},t!==null&&(t=er(t),t!==null&&eo(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function _d(e,t,n,r,s){switch(t){case"focusin":return st=fn(st,e,t,n,r,s),!0;case"dragenter":return lt=fn(lt,e,t,n,r,s),!0;case"mouseover":return ot=fn(ot,e,t,n,r,s),!0;case"pointerover":var l=s.pointerId;return Mn.set(l,fn(Mn.get(l)||null,e,t,n,r,s)),!0;case"gotpointercapture":return l=s.pointerId,Un.set(l,fn(Un.get(l)||null,e,t,n,r,s)),!0}return!1}function Ga(e){var t=Nt(e.target);if(t!==null){var n=kt(t);if(n!==null){if(t=n.tag,t===13){if(t=ka(n),t!==null){e.blockedOn=t,Va(e.priority,function(){qa(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Sr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ml(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);il=r,n.target.dispatchEvent(r),il=null}else return t=er(n),t!==null&&eo(t),e.blockedOn=n,!1;t.shift()}return!0}function Jo(e,t,n){Sr(e)&&n.delete(t)}function Ed(){pl=!1,st!==null&&Sr(st)&&(st=null),lt!==null&&Sr(lt)&&(lt=null),ot!==null&&Sr(ot)&&(ot=null),Mn.forEach(Jo),Un.forEach(Jo)}function _n(e,t){e.blockedOn===t&&(e.blockedOn=null,pl||(pl=!0,ve.unstable_scheduleCallback(ve.unstable_NormalPriority,Ed)))}function Hn(e){function t(s){return _n(s,e)}if(0<cr.length){_n(cr[0],e);for(var n=1;n<cr.length;n++){var r=cr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(st!==null&&_n(st,e),lt!==null&&_n(lt,e),ot!==null&&_n(ot,e),Mn.forEach(t),Un.forEach(t),n=0;n<et.length;n++)r=et[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<et.length&&(n=et[0],n.blockedOn===null);)Ga(n),n.blockedOn===null&&et.shift()}var Xt=Xe.ReactCurrentBatchConfig,Hr=!0;function gd(e,t,n,r){var s=k,l=Xt.transition;Xt.transition=null;try{k=1,to(e,t,n,r)}finally{k=s,Xt.transition=l}}function hd(e,t,n,r){var s=k,l=Xt.transition;Xt.transition=null;try{k=4,to(e,t,n,r)}finally{k=s,Xt.transition=l}}function to(e,t,n,r){if(Hr){var s=ml(e,t,n,r);if(s===null)Us(e,t,r,Fr,n),Ko(e,r);else if(_d(s,e,t,n,r))r.stopPropagation();else if(Ko(e,r),t&4&&-1<fd.indexOf(e)){for(;s!==null;){var l=er(s);if(l!==null&&za(l),l=ml(e,t,n,r),l===null&&Us(e,t,r,Fr,n),l===s)break;s=l}s!==null&&r.stopPropagation()}else Us(e,t,r,null,n)}}var Fr=null;function ml(e,t,n,r){if(Fr=null,e=Kl(r),e=Nt(e),e!==null)if(t=kt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ka(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Fr=e,null}function Ya(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ld()){case Jl:return 1;case Ua:return 4;case Mr:case od:return 16;case Ha:return 536870912;default:return 16}default:return 16}}var nt=null,no=null,Cr=null;function ba(){if(Cr)return Cr;var e,t=no,n=t.length,r,s="value"in nt?nt.value:nt.textContent,l=s.length;for(e=0;e<n&&t[e]===s[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===s[l-r];r++);return Cr=s.slice(e,1<r?1-r:void 0)}function Tr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function dr(){return!0}function Zo(){return!1}function Ne(e){function t(n,r,s,l,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(n=e[i],this[i]=n?n(l):l[i]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?dr:Zo,this.isPropagationStopped=Zo,this}return z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=dr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=dr)},persist:function(){},isPersistent:dr}),t}var an={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ro=Ne(an),Zn=z({},an,{view:0,detail:0}),vd=Ne(Zn),As,Ls,En,ls=z({},Zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:so,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==En&&(En&&e.type==="mousemove"?(As=e.screenX-En.screenX,Ls=e.screenY-En.screenY):Ls=As=0,En=e),As)},movementY:function(e){return"movementY"in e?e.movementY:Ls}}),ei=Ne(ls),yd=z({},ls,{dataTransfer:0}),Nd=Ne(yd),Rd=z({},Zn,{relatedTarget:0}),ws=Ne(Rd),Sd=z({},an,{animationName:0,elapsedTime:0,pseudoElement:0}),Cd=Ne(Sd),Td=z({},an,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),xd=Ne(Td),Od=z({},an,{data:0}),ti=Ne(Od),Ad={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ld={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Id(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=wd[e])?!!t[e]:!1}function so(){return Id}var Dd=z({},Zn,{key:function(e){if(e.key){var t=Ad[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Tr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ld[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:so,charCode:function(e){return e.type==="keypress"?Tr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Tr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kd=Ne(Dd),jd=z({},ls,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ni=Ne(jd),Pd=z({},Zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:so}),Md=Ne(Pd),Ud=z({},an,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hd=Ne(Ud),Fd=z({},ls,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Wd=Ne(Fd),zd=[9,13,27,32],lo=Ye&&"CompositionEvent"in window,xn=null;Ye&&"documentMode"in document&&(xn=document.documentMode);var qd=Ye&&"TextEvent"in window&&!xn,$a=Ye&&(!lo||xn&&8<xn&&11>=xn),ri=" ",si=!1;function Qa(e,t){switch(e){case"keyup":return zd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ut=!1;function Bd(e,t){switch(e){case"compositionend":return Xa(t);case"keypress":return t.which!==32?null:(si=!0,ri);case"textInput":return e=t.data,e===ri&&si?null:e;default:return null}}function Vd(e,t){if(Ut)return e==="compositionend"||!lo&&Qa(e,t)?(e=ba(),Cr=no=nt=null,Ut=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $a&&t.locale!=="ko"?null:t.data;default:return null}}var Gd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function li(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Gd[e.type]:t==="textarea"}function Ka(e,t,n,r){Aa(r),t=Wr(t,"onChange"),0<t.length&&(n=new ro("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var On=null,Fn=null;function Yd(e){au(e,0)}function os(e){var t=Wt(e);if(Na(t))return e}function bd(e,t){if(e==="change")return t}var Ja=!1;if(Ye){var Is;if(Ye){var Ds="oninput"in document;if(!Ds){var oi=document.createElement("div");oi.setAttribute("oninput","return;"),Ds=typeof oi.oninput=="function"}Is=Ds}else Is=!1;Ja=Is&&(!document.documentMode||9<document.documentMode)}function ii(){On&&(On.detachEvent("onpropertychange",Za),Fn=On=null)}function Za(e){if(e.propertyName==="value"&&os(Fn)){var t=[];Ka(t,Fn,e,Kl(e)),Da(Yd,t)}}function $d(e,t,n){e==="focusin"?(ii(),On=t,Fn=n,On.attachEvent("onpropertychange",Za)):e==="focusout"&&ii()}function Qd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return os(Fn)}function Xd(e,t){if(e==="click")return os(t)}function Kd(e,t){if(e==="input"||e==="change")return os(t)}function Jd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Pe=typeof Object.is=="function"?Object.is:Jd;function Wn(e,t){if(Pe(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!Qs.call(t,s)||!Pe(e[s],t[s]))return!1}return!0}function ai(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ui(e,t){var n=ai(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ai(n)}}function eu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?eu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function tu(){for(var e=window,t=kr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=kr(e.document)}return t}function oo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Zd(e){var t=tu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&eu(n.ownerDocument.documentElement,n)){if(r!==null&&oo(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var s=n.textContent.length,l=Math.min(r.start,s);r=r.end===void 0?l:Math.min(r.end,s),!e.extend&&l>r&&(s=r,r=l,l=s),s=ui(n,l);var o=ui(n,r);s&&o&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(s.node,s.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ep=Ye&&"documentMode"in document&&11>=document.documentMode,Ht=null,fl=null,An=null,_l=!1;function ci(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_l||Ht==null||Ht!==kr(r)||(r=Ht,"selectionStart"in r&&oo(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),An&&Wn(An,r)||(An=r,r=Wr(fl,"onSelect"),0<r.length&&(t=new ro("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Ht)))}function pr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ft={animationend:pr("Animation","AnimationEnd"),animationiteration:pr("Animation","AnimationIteration"),animationstart:pr("Animation","AnimationStart"),transitionend:pr("Transition","TransitionEnd")},ks={},nu={};Ye&&(nu=document.createElement("div").style,"AnimationEvent"in window||(delete Ft.animationend.animation,delete Ft.animationiteration.animation,delete Ft.animationstart.animation),"TransitionEvent"in window||delete Ft.transitionend.transition);function is(e){if(ks[e])return ks[e];if(!Ft[e])return e;var t=Ft[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in nu)return ks[e]=t[n];return e}var ru=is("animationend"),su=is("animationiteration"),lu=is("animationstart"),ou=is("transitionend"),iu=new Map,di="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ft(e,t){iu.set(e,t),Dt(t,[e])}for(var js=0;js<di.length;js++){var Ps=di[js],tp=Ps.toLowerCase(),np=Ps[0].toUpperCase()+Ps.slice(1);ft(tp,"on"+np)}ft(ru,"onAnimationEnd");ft(su,"onAnimationIteration");ft(lu,"onAnimationStart");ft("dblclick","onDoubleClick");ft("focusin","onFocus");ft("focusout","onBlur");ft(ou,"onTransitionEnd");Zt("onMouseEnter",["mouseout","mouseover"]);Zt("onMouseLeave",["mouseout","mouseover"]);Zt("onPointerEnter",["pointerout","pointerover"]);Zt("onPointerLeave",["pointerout","pointerover"]);Dt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Dt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Dt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Dt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Dt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Dt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sn));function pi(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,td(r,t,void 0,e),e.currentTarget=null}function au(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],s=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var o=r.length-1;0<=o;o--){var i=r[o],a=i.instance,d=i.currentTarget;if(i=i.listener,a!==l&&s.isPropagationStopped())break e;pi(s,i,d),l=a}else for(o=0;o<r.length;o++){if(i=r[o],a=i.instance,d=i.currentTarget,i=i.listener,a!==l&&s.isPropagationStopped())break e;pi(s,i,d),l=a}}}if(Pr)throw e=cl,Pr=!1,cl=null,e}function P(e,t){var n=t[yl];n===void 0&&(n=t[yl]=new Set);var r=e+"__bubble";n.has(r)||(uu(t,e,2,!1),n.add(r))}function Ms(e,t,n){var r=0;t&&(r|=4),uu(n,e,r,t)}var mr="_reactListening"+Math.random().toString(36).slice(2);function zn(e){if(!e[mr]){e[mr]=!0,Ea.forEach(function(n){n!=="selectionchange"&&(rp.has(n)||Ms(n,!1,e),Ms(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[mr]||(t[mr]=!0,Ms("selectionchange",!1,t))}}function uu(e,t,n,r){switch(Ya(t)){case 1:var s=gd;break;case 4:s=hd;break;default:s=to}n=s.bind(null,t,n,e),s=void 0,!ul||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),r?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Us(e,t,n,r,s){var l=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var i=r.stateNode.containerInfo;if(i===s||i.nodeType===8&&i.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var a=o.tag;if((a===3||a===4)&&(a=o.stateNode.containerInfo,a===s||a.nodeType===8&&a.parentNode===s))return;o=o.return}for(;i!==null;){if(o=Nt(i),o===null)return;if(a=o.tag,a===5||a===6){r=l=o;continue e}i=i.parentNode}}r=r.return}Da(function(){var d=l,E=Kl(n),_=[];e:{var f=iu.get(e);if(f!==void 0){var g=ro,y=e;switch(e){case"keypress":if(Tr(n)===0)break e;case"keydown":case"keyup":g=kd;break;case"focusin":y="focus",g=ws;break;case"focusout":y="blur",g=ws;break;case"beforeblur":case"afterblur":g=ws;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=ei;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Nd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Md;break;case ru:case su:case lu:g=Cd;break;case ou:g=Hd;break;case"scroll":g=vd;break;case"wheel":g=Wd;break;case"copy":case"cut":case"paste":g=xd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=ni}var N=(t&4)!==0,U=!N&&e==="scroll",p=N?f!==null?f+"Capture":null:f;N=[];for(var c=d,m;c!==null;){m=c;var h=m.stateNode;if(m.tag===5&&h!==null&&(m=h,p!==null&&(h=Pn(c,p),h!=null&&N.push(qn(c,h,m)))),U)break;c=c.return}0<N.length&&(f=new g(f,y,null,n,E),_.push({event:f,listeners:N}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",f&&n!==il&&(y=n.relatedTarget||n.fromElement)&&(Nt(y)||y[be]))break e;if((g||f)&&(f=E.window===E?E:(f=E.ownerDocument)?f.defaultView||f.parentWindow:window,g?(y=n.relatedTarget||n.toElement,g=d,y=y?Nt(y):null,y!==null&&(U=kt(y),y!==U||y.tag!==5&&y.tag!==6)&&(y=null)):(g=null,y=d),g!==y)){if(N=ei,h="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(N=ni,h="onPointerLeave",p="onPointerEnter",c="pointer"),U=g==null?f:Wt(g),m=y==null?f:Wt(y),f=new N(h,c+"leave",g,n,E),f.target=U,f.relatedTarget=m,h=null,Nt(E)===d&&(N=new N(p,c+"enter",y,n,E),N.target=m,N.relatedTarget=U,h=N),U=h,g&&y)t:{for(N=g,p=y,c=0,m=N;m;m=jt(m))c++;for(m=0,h=p;h;h=jt(h))m++;for(;0<c-m;)N=jt(N),c--;for(;0<m-c;)p=jt(p),m--;for(;c--;){if(N===p||p!==null&&N===p.alternate)break t;N=jt(N),p=jt(p)}N=null}else N=null;g!==null&&mi(_,f,g,N,!1),y!==null&&U!==null&&mi(_,U,y,N,!0)}}e:{if(f=d?Wt(d):window,g=f.nodeName&&f.nodeName.toLowerCase(),g==="select"||g==="input"&&f.type==="file")var S=bd;else if(li(f))if(Ja)S=Kd;else{S=Qd;var T=$d}else(g=f.nodeName)&&g.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(S=Xd);if(S&&(S=S(e,d))){Ka(_,S,n,E);break e}T&&T(e,f,d),e==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&nl(f,"number",f.value)}switch(T=d?Wt(d):window,e){case"focusin":(li(T)||T.contentEditable==="true")&&(Ht=T,fl=d,An=null);break;case"focusout":An=fl=Ht=null;break;case"mousedown":_l=!0;break;case"contextmenu":case"mouseup":case"dragend":_l=!1,ci(_,n,E);break;case"selectionchange":if(ep)break;case"keydown":case"keyup":ci(_,n,E)}var x;if(lo)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Ut?Qa(e,n)&&(O="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(O="onCompositionStart");O&&($a&&n.locale!=="ko"&&(Ut||O!=="onCompositionStart"?O==="onCompositionEnd"&&Ut&&(x=ba()):(nt=E,no="value"in nt?nt.value:nt.textContent,Ut=!0)),T=Wr(d,O),0<T.length&&(O=new ti(O,e,null,n,E),_.push({event:O,listeners:T}),x?O.data=x:(x=Xa(n),x!==null&&(O.data=x)))),(x=qd?Bd(e,n):Vd(e,n))&&(d=Wr(d,"onBeforeInput"),0<d.length&&(E=new ti("onBeforeInput","beforeinput",null,n,E),_.push({event:E,listeners:d}),E.data=x))}au(_,t)})}function qn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Wr(e,t){for(var n=t+"Capture",r=[];e!==null;){var s=e,l=s.stateNode;s.tag===5&&l!==null&&(s=l,l=Pn(e,n),l!=null&&r.unshift(qn(e,l,s)),l=Pn(e,t),l!=null&&r.push(qn(e,l,s))),e=e.return}return r}function jt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function mi(e,t,n,r,s){for(var l=t._reactName,o=[];n!==null&&n!==r;){var i=n,a=i.alternate,d=i.stateNode;if(a!==null&&a===r)break;i.tag===5&&d!==null&&(i=d,s?(a=Pn(n,l),a!=null&&o.unshift(qn(n,a,i))):s||(a=Pn(n,l),a!=null&&o.push(qn(n,a,i)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var sp=/\r\n?/g,lp=/\u0000|\uFFFD/g;function fi(e){return(typeof e=="string"?e:""+e).replace(sp,`
`).replace(lp,"")}function fr(e,t,n){if(t=fi(t),fi(e)!==t&&n)throw Error(v(425))}function zr(){}var El=null,gl=null;function hl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var vl=typeof setTimeout=="function"?setTimeout:void 0,op=typeof clearTimeout=="function"?clearTimeout:void 0,_i=typeof Promise=="function"?Promise:void 0,ip=typeof queueMicrotask=="function"?queueMicrotask:typeof _i<"u"?function(e){return _i.resolve(null).then(e).catch(ap)}:vl;function ap(e){setTimeout(function(){throw e})}function Hs(e,t){var n=t,r=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){e.removeChild(s),Hn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Hn(t)}function it(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ei(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var un=Math.random().toString(36).slice(2),He="__reactFiber$"+un,Bn="__reactProps$"+un,be="__reactContainer$"+un,yl="__reactEvents$"+un,up="__reactListeners$"+un,cp="__reactHandles$"+un;function Nt(e){var t=e[He];if(t)return t;for(var n=e.parentNode;n;){if(t=n[be]||n[He]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ei(e);e!==null;){if(n=e[He])return n;e=Ei(e)}return t}e=n,n=e.parentNode}return null}function er(e){return e=e[He]||e[be],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Wt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function as(e){return e[Bn]||null}var Nl=[],zt=-1;function _t(e){return{current:e}}function M(e){0>zt||(e.current=Nl[zt],Nl[zt]=null,zt--)}function j(e,t){zt++,Nl[zt]=e.current,e.current=t}var mt={},le=_t(mt),me=_t(!1),xt=mt;function en(e,t){var n=e.type.contextTypes;if(!n)return mt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var s={},l;for(l in n)s[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=s),s}function fe(e){return e=e.childContextTypes,e!=null}function qr(){M(me),M(le)}function gi(e,t,n){if(le.current!==mt)throw Error(v(168));j(le,t),j(me,n)}function cu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in t))throw Error(v(108,$c(e)||"Unknown",s));return z({},n,r)}function Br(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||mt,xt=le.current,j(le,e),j(me,me.current),!0}function hi(e,t,n){var r=e.stateNode;if(!r)throw Error(v(169));n?(e=cu(e,t,xt),r.__reactInternalMemoizedMergedChildContext=e,M(me),M(le),j(le,e)):M(me),j(me,n)}var qe=null,us=!1,Fs=!1;function du(e){qe===null?qe=[e]:qe.push(e)}function dp(e){us=!0,du(e)}function Et(){if(!Fs&&qe!==null){Fs=!0;var e=0,t=k;try{var n=qe;for(k=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}qe=null,us=!1}catch(s){throw qe!==null&&(qe=qe.slice(e+1)),Ma(Jl,Et),s}finally{k=t,Fs=!1}}return null}var qt=[],Bt=0,Vr=null,Gr=0,Re=[],Se=0,Ot=null,Be=1,Ve="";function vt(e,t){qt[Bt++]=Gr,qt[Bt++]=Vr,Vr=e,Gr=t}function pu(e,t,n){Re[Se++]=Be,Re[Se++]=Ve,Re[Se++]=Ot,Ot=e;var r=Be;e=Ve;var s=32-ke(r)-1;r&=~(1<<s),n+=1;var l=32-ke(t)+s;if(30<l){var o=s-s%5;l=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Be=1<<32-ke(t)+s|n<<s|r,Ve=l+e}else Be=1<<l|n<<s|r,Ve=e}function io(e){e.return!==null&&(vt(e,1),pu(e,1,0))}function ao(e){for(;e===Vr;)Vr=qt[--Bt],qt[Bt]=null,Gr=qt[--Bt],qt[Bt]=null;for(;e===Ot;)Ot=Re[--Se],Re[Se]=null,Ve=Re[--Se],Re[Se]=null,Be=Re[--Se],Re[Se]=null}var he=null,ge=null,H=!1,De=null;function mu(e,t){var n=Ce(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function vi(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,he=e,ge=it(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,he=e,ge=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Ot!==null?{id:Be,overflow:Ve}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ce(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,he=e,ge=null,!0):!1;default:return!1}}function Rl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Sl(e){if(H){var t=ge;if(t){var n=t;if(!vi(e,t)){if(Rl(e))throw Error(v(418));t=it(n.nextSibling);var r=he;t&&vi(e,t)?mu(r,n):(e.flags=e.flags&-4097|2,H=!1,he=e)}}else{if(Rl(e))throw Error(v(418));e.flags=e.flags&-4097|2,H=!1,he=e}}}function yi(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;he=e}function _r(e){if(e!==he)return!1;if(!H)return yi(e),H=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!hl(e.type,e.memoizedProps)),t&&(t=ge)){if(Rl(e))throw fu(),Error(v(418));for(;t;)mu(e,t),t=it(t.nextSibling)}if(yi(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ge=it(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ge=null}}else ge=he?it(e.stateNode.nextSibling):null;return!0}function fu(){for(var e=ge;e;)e=it(e.nextSibling)}function tn(){ge=he=null,H=!1}function uo(e){De===null?De=[e]:De.push(e)}var pp=Xe.ReactCurrentBatchConfig;function gn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(v(309));var r=n.stateNode}if(!r)throw Error(v(147,e));var s=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(o){var i=s.refs;o===null?delete i[l]:i[l]=o},t._stringRef=l,t)}if(typeof e!="string")throw Error(v(284));if(!n._owner)throw Error(v(290,e))}return e}function Er(e,t){throw e=Object.prototype.toString.call(t),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ni(e){var t=e._init;return t(e._payload)}function _u(e){function t(p,c){if(e){var m=p.deletions;m===null?(p.deletions=[c],p.flags|=16):m.push(c)}}function n(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function r(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function s(p,c){return p=dt(p,c),p.index=0,p.sibling=null,p}function l(p,c,m){return p.index=m,e?(m=p.alternate,m!==null?(m=m.index,m<c?(p.flags|=2,c):m):(p.flags|=2,c)):(p.flags|=1048576,c)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function i(p,c,m,h){return c===null||c.tag!==6?(c=Ys(m,p.mode,h),c.return=p,c):(c=s(c,m),c.return=p,c)}function a(p,c,m,h){var S=m.type;return S===Mt?E(p,c,m.props.children,h,m.key):c!==null&&(c.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Je&&Ni(S)===c.type)?(h=s(c,m.props),h.ref=gn(p,c,m),h.return=p,h):(h=Dr(m.type,m.key,m.props,null,p.mode,h),h.ref=gn(p,c,m),h.return=p,h)}function d(p,c,m,h){return c===null||c.tag!==4||c.stateNode.containerInfo!==m.containerInfo||c.stateNode.implementation!==m.implementation?(c=bs(m,p.mode,h),c.return=p,c):(c=s(c,m.children||[]),c.return=p,c)}function E(p,c,m,h,S){return c===null||c.tag!==7?(c=Tt(m,p.mode,h,S),c.return=p,c):(c=s(c,m),c.return=p,c)}function _(p,c,m){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Ys(""+c,p.mode,m),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case lr:return m=Dr(c.type,c.key,c.props,null,p.mode,m),m.ref=gn(p,null,c),m.return=p,m;case Pt:return c=bs(c,p.mode,m),c.return=p,c;case Je:var h=c._init;return _(p,h(c._payload),m)}if(Nn(c)||pn(c))return c=Tt(c,p.mode,m,null),c.return=p,c;Er(p,c)}return null}function f(p,c,m,h){var S=c!==null?c.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return S!==null?null:i(p,c,""+m,h);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case lr:return m.key===S?a(p,c,m,h):null;case Pt:return m.key===S?d(p,c,m,h):null;case Je:return S=m._init,f(p,c,S(m._payload),h)}if(Nn(m)||pn(m))return S!==null?null:E(p,c,m,h,null);Er(p,m)}return null}function g(p,c,m,h,S){if(typeof h=="string"&&h!==""||typeof h=="number")return p=p.get(m)||null,i(c,p,""+h,S);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case lr:return p=p.get(h.key===null?m:h.key)||null,a(c,p,h,S);case Pt:return p=p.get(h.key===null?m:h.key)||null,d(c,p,h,S);case Je:var T=h._init;return g(p,c,m,T(h._payload),S)}if(Nn(h)||pn(h))return p=p.get(m)||null,E(c,p,h,S,null);Er(c,h)}return null}function y(p,c,m,h){for(var S=null,T=null,x=c,O=c=0,B=null;x!==null&&O<m.length;O++){x.index>O?(B=x,x=null):B=x.sibling;var I=f(p,x,m[O],h);if(I===null){x===null&&(x=B);break}e&&x&&I.alternate===null&&t(p,x),c=l(I,c,O),T===null?S=I:T.sibling=I,T=I,x=B}if(O===m.length)return n(p,x),H&&vt(p,O),S;if(x===null){for(;O<m.length;O++)x=_(p,m[O],h),x!==null&&(c=l(x,c,O),T===null?S=x:T.sibling=x,T=x);return H&&vt(p,O),S}for(x=r(p,x);O<m.length;O++)B=g(x,p,O,m[O],h),B!==null&&(e&&B.alternate!==null&&x.delete(B.key===null?O:B.key),c=l(B,c,O),T===null?S=B:T.sibling=B,T=B);return e&&x.forEach(function(Ae){return t(p,Ae)}),H&&vt(p,O),S}function N(p,c,m,h){var S=pn(m);if(typeof S!="function")throw Error(v(150));if(m=S.call(m),m==null)throw Error(v(151));for(var T=S=null,x=c,O=c=0,B=null,I=m.next();x!==null&&!I.done;O++,I=m.next()){x.index>O?(B=x,x=null):B=x.sibling;var Ae=f(p,x,I.value,h);if(Ae===null){x===null&&(x=B);break}e&&x&&Ae.alternate===null&&t(p,x),c=l(Ae,c,O),T===null?S=Ae:T.sibling=Ae,T=Ae,x=B}if(I.done)return n(p,x),H&&vt(p,O),S;if(x===null){for(;!I.done;O++,I=m.next())I=_(p,I.value,h),I!==null&&(c=l(I,c,O),T===null?S=I:T.sibling=I,T=I);return H&&vt(p,O),S}for(x=r(p,x);!I.done;O++,I=m.next())I=g(x,p,O,I.value,h),I!==null&&(e&&I.alternate!==null&&x.delete(I.key===null?O:I.key),c=l(I,c,O),T===null?S=I:T.sibling=I,T=I);return e&&x.forEach(function(cn){return t(p,cn)}),H&&vt(p,O),S}function U(p,c,m,h){if(typeof m=="object"&&m!==null&&m.type===Mt&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case lr:e:{for(var S=m.key,T=c;T!==null;){if(T.key===S){if(S=m.type,S===Mt){if(T.tag===7){n(p,T.sibling),c=s(T,m.props.children),c.return=p,p=c;break e}}else if(T.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Je&&Ni(S)===T.type){n(p,T.sibling),c=s(T,m.props),c.ref=gn(p,T,m),c.return=p,p=c;break e}n(p,T);break}else t(p,T);T=T.sibling}m.type===Mt?(c=Tt(m.props.children,p.mode,h,m.key),c.return=p,p=c):(h=Dr(m.type,m.key,m.props,null,p.mode,h),h.ref=gn(p,c,m),h.return=p,p=h)}return o(p);case Pt:e:{for(T=m.key;c!==null;){if(c.key===T)if(c.tag===4&&c.stateNode.containerInfo===m.containerInfo&&c.stateNode.implementation===m.implementation){n(p,c.sibling),c=s(c,m.children||[]),c.return=p,p=c;break e}else{n(p,c);break}else t(p,c);c=c.sibling}c=bs(m,p.mode,h),c.return=p,p=c}return o(p);case Je:return T=m._init,U(p,c,T(m._payload),h)}if(Nn(m))return y(p,c,m,h);if(pn(m))return N(p,c,m,h);Er(p,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,c!==null&&c.tag===6?(n(p,c.sibling),c=s(c,m),c.return=p,p=c):(n(p,c),c=Ys(m,p.mode,h),c.return=p,p=c),o(p)):n(p,c)}return U}var nn=_u(!0),Eu=_u(!1),Yr=_t(null),br=null,Vt=null,co=null;function po(){co=Vt=br=null}function mo(e){var t=Yr.current;M(Yr),e._currentValue=t}function Cl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Kt(e,t){br=e,co=Vt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(pe=!0),e.firstContext=null)}function xe(e){var t=e._currentValue;if(co!==e)if(e={context:e,memoizedValue:t,next:null},Vt===null){if(br===null)throw Error(v(308));Vt=e,br.dependencies={lanes:0,firstContext:e}}else Vt=Vt.next=e;return t}var Rt=null;function fo(e){Rt===null?Rt=[e]:Rt.push(e)}function gu(e,t,n,r){var s=t.interleaved;return s===null?(n.next=n,fo(t)):(n.next=s.next,s.next=n),t.interleaved=n,$e(e,r)}function $e(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ze=!1;function _o(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ge(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function at(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,D&2){var s=r.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),r.pending=t,$e(e,n)}return s=r.interleaved,s===null?(t.next=t,fo(r)):(t.next=s.next,s.next=t),r.interleaved=t,$e(e,n)}function xr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Zl(e,n)}}function Ri(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?s=l=o:l=l.next=o,n=n.next}while(n!==null);l===null?s=l=t:l=l.next=t}else s=l=t;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function $r(e,t,n,r){var s=e.updateQueue;Ze=!1;var l=s.firstBaseUpdate,o=s.lastBaseUpdate,i=s.shared.pending;if(i!==null){s.shared.pending=null;var a=i,d=a.next;a.next=null,o===null?l=d:o.next=d,o=a;var E=e.alternate;E!==null&&(E=E.updateQueue,i=E.lastBaseUpdate,i!==o&&(i===null?E.firstBaseUpdate=d:i.next=d,E.lastBaseUpdate=a))}if(l!==null){var _=s.baseState;o=0,E=d=a=null,i=l;do{var f=i.lane,g=i.eventTime;if((r&f)===f){E!==null&&(E=E.next={eventTime:g,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var y=e,N=i;switch(f=t,g=n,N.tag){case 1:if(y=N.payload,typeof y=="function"){_=y.call(g,_,f);break e}_=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=N.payload,f=typeof y=="function"?y.call(g,_,f):y,f==null)break e;_=z({},_,f);break e;case 2:Ze=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,f=s.effects,f===null?s.effects=[i]:f.push(i))}else g={eventTime:g,lane:f,tag:i.tag,payload:i.payload,callback:i.callback,next:null},E===null?(d=E=g,a=_):E=E.next=g,o|=f;if(i=i.next,i===null){if(i=s.shared.pending,i===null)break;f=i,i=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);if(E===null&&(a=_),s.baseState=a,s.firstBaseUpdate=d,s.lastBaseUpdate=E,t=s.shared.interleaved,t!==null){s=t;do o|=s.lane,s=s.next;while(s!==t)}else l===null&&(s.shared.lanes=0);Lt|=o,e.lanes=o,e.memoizedState=_}}function Si(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(v(191,s));s.call(r)}}}var tr={},We=_t(tr),Vn=_t(tr),Gn=_t(tr);function St(e){if(e===tr)throw Error(v(174));return e}function Eo(e,t){switch(j(Gn,t),j(Vn,e),j(We,tr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:sl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=sl(t,e)}M(We),j(We,t)}function rn(){M(We),M(Vn),M(Gn)}function vu(e){St(Gn.current);var t=St(We.current),n=sl(t,e.type);t!==n&&(j(Vn,e),j(We,n))}function go(e){Vn.current===e&&(M(We),M(Vn))}var F=_t(0);function Qr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ws=[];function ho(){for(var e=0;e<Ws.length;e++)Ws[e]._workInProgressVersionPrimary=null;Ws.length=0}var Or=Xe.ReactCurrentDispatcher,zs=Xe.ReactCurrentBatchConfig,At=0,W=null,b=null,X=null,Xr=!1,Ln=!1,Yn=0,mp=0;function ne(){throw Error(v(321))}function vo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Pe(e[n],t[n]))return!1;return!0}function yo(e,t,n,r,s,l){if(At=l,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Or.current=e===null||e.memoizedState===null?gp:hp,e=n(r,s),Ln){l=0;do{if(Ln=!1,Yn=0,25<=l)throw Error(v(301));l+=1,X=b=null,t.updateQueue=null,Or.current=vp,e=n(r,s)}while(Ln)}if(Or.current=Kr,t=b!==null&&b.next!==null,At=0,X=b=W=null,Xr=!1,t)throw Error(v(300));return e}function No(){var e=Yn!==0;return Yn=0,e}function Ue(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return X===null?W.memoizedState=X=e:X=X.next=e,X}function Oe(){if(b===null){var e=W.alternate;e=e!==null?e.memoizedState:null}else e=b.next;var t=X===null?W.memoizedState:X.next;if(t!==null)X=t,b=e;else{if(e===null)throw Error(v(310));b=e,e={memoizedState:b.memoizedState,baseState:b.baseState,baseQueue:b.baseQueue,queue:b.queue,next:null},X===null?W.memoizedState=X=e:X=X.next=e}return X}function bn(e,t){return typeof t=="function"?t(e):t}function qs(e){var t=Oe(),n=t.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=e;var r=b,s=r.baseQueue,l=n.pending;if(l!==null){if(s!==null){var o=s.next;s.next=l.next,l.next=o}r.baseQueue=s=l,n.pending=null}if(s!==null){l=s.next,r=r.baseState;var i=o=null,a=null,d=l;do{var E=d.lane;if((At&E)===E)a!==null&&(a=a.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var _={lane:E,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};a===null?(i=a=_,o=r):a=a.next=_,W.lanes|=E,Lt|=E}d=d.next}while(d!==null&&d!==l);a===null?o=r:a.next=i,Pe(r,t.memoizedState)||(pe=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){s=e;do l=s.lane,W.lanes|=l,Lt|=l,s=s.next;while(s!==e)}else s===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Bs(e){var t=Oe(),n=t.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=e;var r=n.dispatch,s=n.pending,l=t.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do l=e(l,o.action),o=o.next;while(o!==s);Pe(l,t.memoizedState)||(pe=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function yu(){}function Nu(e,t){var n=W,r=Oe(),s=t(),l=!Pe(r.memoizedState,s);if(l&&(r.memoizedState=s,pe=!0),r=r.queue,Ro(Cu.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||X!==null&&X.memoizedState.tag&1){if(n.flags|=2048,$n(9,Su.bind(null,n,r,s,t),void 0,null),K===null)throw Error(v(349));At&30||Ru(n,t,s)}return s}function Ru(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=W.updateQueue,t===null?(t={lastEffect:null,stores:null},W.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Su(e,t,n,r){t.value=n,t.getSnapshot=r,Tu(t)&&xu(e)}function Cu(e,t,n){return n(function(){Tu(t)&&xu(e)})}function Tu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Pe(e,n)}catch{return!0}}function xu(e){var t=$e(e,1);t!==null&&je(t,e,1,-1)}function Ci(e){var t=Ue();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:bn,lastRenderedState:e},t.queue=e,e=e.dispatch=Ep.bind(null,W,e),[t.memoizedState,e]}function $n(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=W.updateQueue,t===null?(t={lastEffect:null,stores:null},W.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ou(){return Oe().memoizedState}function Ar(e,t,n,r){var s=Ue();W.flags|=e,s.memoizedState=$n(1|t,n,void 0,r===void 0?null:r)}function cs(e,t,n,r){var s=Oe();r=r===void 0?null:r;var l=void 0;if(b!==null){var o=b.memoizedState;if(l=o.destroy,r!==null&&vo(r,o.deps)){s.memoizedState=$n(t,n,l,r);return}}W.flags|=e,s.memoizedState=$n(1|t,n,l,r)}function Ti(e,t){return Ar(8390656,8,e,t)}function Ro(e,t){return cs(2048,8,e,t)}function Au(e,t){return cs(4,2,e,t)}function Lu(e,t){return cs(4,4,e,t)}function wu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Iu(e,t,n){return n=n!=null?n.concat([e]):null,cs(4,4,wu.bind(null,t,e),n)}function So(){}function Du(e,t){var n=Oe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&vo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ku(e,t){var n=Oe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&vo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function ju(e,t,n){return At&21?(Pe(n,t)||(n=Fa(),W.lanes|=n,Lt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,pe=!0),e.memoizedState=n)}function fp(e,t){var n=k;k=n!==0&&4>n?n:4,e(!0);var r=zs.transition;zs.transition={};try{e(!1),t()}finally{k=n,zs.transition=r}}function Pu(){return Oe().memoizedState}function _p(e,t,n){var r=ct(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Mu(e))Uu(t,n);else if(n=gu(e,t,n,r),n!==null){var s=ae();je(n,e,r,s),Hu(n,t,r)}}function Ep(e,t,n){var r=ct(e),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Mu(e))Uu(t,s);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var o=t.lastRenderedState,i=l(o,n);if(s.hasEagerState=!0,s.eagerState=i,Pe(i,o)){var a=t.interleaved;a===null?(s.next=s,fo(t)):(s.next=a.next,a.next=s),t.interleaved=s;return}}catch{}finally{}n=gu(e,t,s,r),n!==null&&(s=ae(),je(n,e,r,s),Hu(n,t,r))}}function Mu(e){var t=e.alternate;return e===W||t!==null&&t===W}function Uu(e,t){Ln=Xr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Hu(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Zl(e,n)}}var Kr={readContext:xe,useCallback:ne,useContext:ne,useEffect:ne,useImperativeHandle:ne,useInsertionEffect:ne,useLayoutEffect:ne,useMemo:ne,useReducer:ne,useRef:ne,useState:ne,useDebugValue:ne,useDeferredValue:ne,useTransition:ne,useMutableSource:ne,useSyncExternalStore:ne,useId:ne,unstable_isNewReconciler:!1},gp={readContext:xe,useCallback:function(e,t){return Ue().memoizedState=[e,t===void 0?null:t],e},useContext:xe,useEffect:Ti,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ar(4194308,4,wu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ar(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ar(4,2,e,t)},useMemo:function(e,t){var n=Ue();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ue();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=_p.bind(null,W,e),[r.memoizedState,e]},useRef:function(e){var t=Ue();return e={current:e},t.memoizedState=e},useState:Ci,useDebugValue:So,useDeferredValue:function(e){return Ue().memoizedState=e},useTransition:function(){var e=Ci(!1),t=e[0];return e=fp.bind(null,e[1]),Ue().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=W,s=Ue();if(H){if(n===void 0)throw Error(v(407));n=n()}else{if(n=t(),K===null)throw Error(v(349));At&30||Ru(r,t,n)}s.memoizedState=n;var l={value:n,getSnapshot:t};return s.queue=l,Ti(Cu.bind(null,r,l,e),[e]),r.flags|=2048,$n(9,Su.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=Ue(),t=K.identifierPrefix;if(H){var n=Ve,r=Be;n=(r&~(1<<32-ke(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Yn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=mp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},hp={readContext:xe,useCallback:Du,useContext:xe,useEffect:Ro,useImperativeHandle:Iu,useInsertionEffect:Au,useLayoutEffect:Lu,useMemo:ku,useReducer:qs,useRef:Ou,useState:function(){return qs(bn)},useDebugValue:So,useDeferredValue:function(e){var t=Oe();return ju(t,b.memoizedState,e)},useTransition:function(){var e=qs(bn)[0],t=Oe().memoizedState;return[e,t]},useMutableSource:yu,useSyncExternalStore:Nu,useId:Pu,unstable_isNewReconciler:!1},vp={readContext:xe,useCallback:Du,useContext:xe,useEffect:Ro,useImperativeHandle:Iu,useInsertionEffect:Au,useLayoutEffect:Lu,useMemo:ku,useReducer:Bs,useRef:Ou,useState:function(){return Bs(bn)},useDebugValue:So,useDeferredValue:function(e){var t=Oe();return b===null?t.memoizedState=e:ju(t,b.memoizedState,e)},useTransition:function(){var e=Bs(bn)[0],t=Oe().memoizedState;return[e,t]},useMutableSource:yu,useSyncExternalStore:Nu,useId:Pu,unstable_isNewReconciler:!1};function we(e,t){if(e&&e.defaultProps){t=z({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Tl(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:z({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ds={isMounted:function(e){return(e=e._reactInternals)?kt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ae(),s=ct(e),l=Ge(r,s);l.payload=t,n!=null&&(l.callback=n),t=at(e,l,s),t!==null&&(je(t,e,s,r),xr(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ae(),s=ct(e),l=Ge(r,s);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=at(e,l,s),t!==null&&(je(t,e,s,r),xr(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ae(),r=ct(e),s=Ge(n,r);s.tag=2,t!=null&&(s.callback=t),t=at(e,s,r),t!==null&&(je(t,e,r,n),xr(t,e,r))}};function xi(e,t,n,r,s,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,o):t.prototype&&t.prototype.isPureReactComponent?!Wn(n,r)||!Wn(s,l):!0}function Fu(e,t,n){var r=!1,s=mt,l=t.contextType;return typeof l=="object"&&l!==null?l=xe(l):(s=fe(t)?xt:le.current,r=t.contextTypes,l=(r=r!=null)?en(e,s):mt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ds,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=l),t}function Oi(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ds.enqueueReplaceState(t,t.state,null)}function xl(e,t,n,r){var s=e.stateNode;s.props=n,s.state=e.memoizedState,s.refs={},_o(e);var l=t.contextType;typeof l=="object"&&l!==null?s.context=xe(l):(l=fe(t)?xt:le.current,s.context=en(e,l)),s.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(Tl(e,t,l,n),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(t=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),t!==s.state&&ds.enqueueReplaceState(s,s.state,null),$r(e,n,s,r),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function sn(e,t){try{var n="",r=t;do n+=bc(r),r=r.return;while(r);var s=n}catch(l){s=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:s,digest:null}}function Vs(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ol(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var yp=typeof WeakMap=="function"?WeakMap:Map;function Wu(e,t,n){n=Ge(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Zr||(Zr=!0,Ul=r),Ol(e,t)},n}function zu(e,t,n){n=Ge(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var s=t.value;n.payload=function(){return r(s)},n.callback=function(){Ol(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){Ol(e,t),typeof r!="function"&&(ut===null?ut=new Set([this]):ut.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Ai(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new yp;var s=new Set;r.set(t,s)}else s=r.get(t),s===void 0&&(s=new Set,r.set(t,s));s.has(n)||(s.add(n),e=jp.bind(null,e,t,n),t.then(e,e))}function Li(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function wi(e,t,n,r,s){return e.mode&1?(e.flags|=65536,e.lanes=s,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ge(-1,1),t.tag=2,at(n,t,1))),n.lanes|=1),e)}var Np=Xe.ReactCurrentOwner,pe=!1;function oe(e,t,n,r){t.child=e===null?Eu(t,null,n,r):nn(t,e.child,n,r)}function Ii(e,t,n,r,s){n=n.render;var l=t.ref;return Kt(t,s),r=yo(e,t,n,r,l,s),n=No(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,Qe(e,t,s)):(H&&n&&io(t),t.flags|=1,oe(e,t,r,s),t.child)}function Di(e,t,n,r,s){if(e===null){var l=n.type;return typeof l=="function"&&!Io(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,qu(e,t,l,r,s)):(e=Dr(n.type,null,r,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&s)){var o=l.memoizedProps;if(n=n.compare,n=n!==null?n:Wn,n(o,r)&&e.ref===t.ref)return Qe(e,t,s)}return t.flags|=1,e=dt(l,r),e.ref=t.ref,e.return=t,t.child=e}function qu(e,t,n,r,s){if(e!==null){var l=e.memoizedProps;if(Wn(l,r)&&e.ref===t.ref)if(pe=!1,t.pendingProps=r=l,(e.lanes&s)!==0)e.flags&131072&&(pe=!0);else return t.lanes=e.lanes,Qe(e,t,s)}return Al(e,t,n,r,s)}function Bu(e,t,n){var r=t.pendingProps,s=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},j(Yt,Ee),Ee|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,j(Yt,Ee),Ee|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,j(Yt,Ee),Ee|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,j(Yt,Ee),Ee|=r;return oe(e,t,s,n),t.child}function Vu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Al(e,t,n,r,s){var l=fe(n)?xt:le.current;return l=en(t,l),Kt(t,s),n=yo(e,t,n,r,l,s),r=No(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,Qe(e,t,s)):(H&&r&&io(t),t.flags|=1,oe(e,t,n,s),t.child)}function ki(e,t,n,r,s){if(fe(n)){var l=!0;Br(t)}else l=!1;if(Kt(t,s),t.stateNode===null)Lr(e,t),Fu(t,n,r),xl(t,n,r,s),r=!0;else if(e===null){var o=t.stateNode,i=t.memoizedProps;o.props=i;var a=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=xe(d):(d=fe(n)?xt:le.current,d=en(t,d));var E=n.getDerivedStateFromProps,_=typeof E=="function"||typeof o.getSnapshotBeforeUpdate=="function";_||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==r||a!==d)&&Oi(t,o,r,d),Ze=!1;var f=t.memoizedState;o.state=f,$r(t,r,o,s),a=t.memoizedState,i!==r||f!==a||me.current||Ze?(typeof E=="function"&&(Tl(t,n,E,r),a=t.memoizedState),(i=Ze||xi(t,n,i,r,f,a,d))?(_||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),o.props=r,o.state=a,o.context=d,r=i):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,hu(e,t),i=t.memoizedProps,d=t.type===t.elementType?i:we(t.type,i),o.props=d,_=t.pendingProps,f=o.context,a=n.contextType,typeof a=="object"&&a!==null?a=xe(a):(a=fe(n)?xt:le.current,a=en(t,a));var g=n.getDerivedStateFromProps;(E=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==_||f!==a)&&Oi(t,o,r,a),Ze=!1,f=t.memoizedState,o.state=f,$r(t,r,o,s);var y=t.memoizedState;i!==_||f!==y||me.current||Ze?(typeof g=="function"&&(Tl(t,n,g,r),y=t.memoizedState),(d=Ze||xi(t,n,d,r,f,y,a)||!1)?(E||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,y,a),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,y,a)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=y),o.props=r,o.state=y,o.context=a,r=d):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return Ll(e,t,n,r,l,s)}function Ll(e,t,n,r,s,l){Vu(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return s&&hi(t,n,!1),Qe(e,t,l);r=t.stateNode,Np.current=t;var i=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=nn(t,e.child,null,l),t.child=nn(t,null,i,l)):oe(e,t,i,l),t.memoizedState=r.state,s&&hi(t,n,!0),t.child}function Gu(e){var t=e.stateNode;t.pendingContext?gi(e,t.pendingContext,t.pendingContext!==t.context):t.context&&gi(e,t.context,!1),Eo(e,t.containerInfo)}function ji(e,t,n,r,s){return tn(),uo(s),t.flags|=256,oe(e,t,n,r),t.child}var wl={dehydrated:null,treeContext:null,retryLane:0};function Il(e){return{baseLanes:e,cachePool:null,transitions:null}}function Yu(e,t,n){var r=t.pendingProps,s=F.current,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(s&2)!==0),i?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),j(F,s&1),e===null)return Sl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,l?(r=t.mode,l=t.child,o={mode:"hidden",children:o},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=o):l=fs(o,r,0,null),e=Tt(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Il(n),t.memoizedState=wl,e):Co(t,o));if(s=e.memoizedState,s!==null&&(i=s.dehydrated,i!==null))return Rp(e,t,o,r,i,s,n);if(l){l=r.fallback,o=t.mode,s=e.child,i=s.sibling;var a={mode:"hidden",children:r.children};return!(o&1)&&t.child!==s?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=dt(s,a),r.subtreeFlags=s.subtreeFlags&14680064),i!==null?l=dt(i,l):(l=Tt(l,o,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,o=e.child.memoizedState,o=o===null?Il(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},l.memoizedState=o,l.childLanes=e.childLanes&~n,t.memoizedState=wl,r}return l=e.child,e=l.sibling,r=dt(l,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Co(e,t){return t=fs({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function gr(e,t,n,r){return r!==null&&uo(r),nn(t,e.child,null,n),e=Co(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Rp(e,t,n,r,s,l,o){if(n)return t.flags&256?(t.flags&=-257,r=Vs(Error(v(422))),gr(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,s=t.mode,r=fs({mode:"visible",children:r.children},s,0,null),l=Tt(l,s,o,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,t.mode&1&&nn(t,e.child,null,o),t.child.memoizedState=Il(o),t.memoizedState=wl,l);if(!(t.mode&1))return gr(e,t,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var i=r.dgst;return r=i,l=Error(v(419)),r=Vs(l,r,void 0),gr(e,t,o,r)}if(i=(o&e.childLanes)!==0,pe||i){if(r=K,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==l.retryLane&&(l.retryLane=s,$e(e,s),je(r,e,s,-1))}return wo(),r=Vs(Error(v(421))),gr(e,t,o,r)}return s.data==="$?"?(t.flags|=128,t.child=e.child,t=Pp.bind(null,e),s._reactRetry=t,null):(e=l.treeContext,ge=it(s.nextSibling),he=t,H=!0,De=null,e!==null&&(Re[Se++]=Be,Re[Se++]=Ve,Re[Se++]=Ot,Be=e.id,Ve=e.overflow,Ot=t),t=Co(t,r.children),t.flags|=4096,t)}function Pi(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Cl(e.return,t,n)}function Gs(e,t,n,r,s){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=s)}function bu(e,t,n){var r=t.pendingProps,s=r.revealOrder,l=r.tail;if(oe(e,t,r.children,n),r=F.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Pi(e,n,t);else if(e.tag===19)Pi(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(j(F,r),!(t.mode&1))t.memoizedState=null;else switch(s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&Qr(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Gs(t,!1,s,n,l);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Qr(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Gs(t,!0,n,null,l);break;case"together":Gs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Lr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Qe(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Lt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(v(153));if(t.child!==null){for(e=t.child,n=dt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=dt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Sp(e,t,n){switch(t.tag){case 3:Gu(t),tn();break;case 5:vu(t);break;case 1:fe(t.type)&&Br(t);break;case 4:Eo(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,s=t.memoizedProps.value;j(Yr,r._currentValue),r._currentValue=s;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(j(F,F.current&1),t.flags|=128,null):n&t.child.childLanes?Yu(e,t,n):(j(F,F.current&1),e=Qe(e,t,n),e!==null?e.sibling:null);j(F,F.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return bu(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),j(F,F.current),r)break;return null;case 22:case 23:return t.lanes=0,Bu(e,t,n)}return Qe(e,t,n)}var $u,Dl,Qu,Xu;$u=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Dl=function(){};Qu=function(e,t,n,r){var s=e.memoizedProps;if(s!==r){e=t.stateNode,St(We.current);var l=null;switch(n){case"input":s=el(e,s),r=el(e,r),l=[];break;case"select":s=z({},s,{value:void 0}),r=z({},r,{value:void 0}),l=[];break;case"textarea":s=rl(e,s),r=rl(e,r),l=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=zr)}ll(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var i=s[d];for(o in i)i.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(kn.hasOwnProperty(d)?l||(l=[]):(l=l||[]).push(d,null));for(d in r){var a=r[d];if(i=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&a!==i&&(a!=null||i!=null))if(d==="style")if(i){for(o in i)!i.hasOwnProperty(o)||a&&a.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in a)a.hasOwnProperty(o)&&i[o]!==a[o]&&(n||(n={}),n[o]=a[o])}else n||(l||(l=[]),l.push(d,n)),n=a;else d==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,i=i?i.__html:void 0,a!=null&&i!==a&&(l=l||[]).push(d,a)):d==="children"?typeof a!="string"&&typeof a!="number"||(l=l||[]).push(d,""+a):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(kn.hasOwnProperty(d)?(a!=null&&d==="onScroll"&&P("scroll",e),l||i===a||(l=[])):(l=l||[]).push(d,a))}n&&(l=l||[]).push("style",n);var d=l;(t.updateQueue=d)&&(t.flags|=4)}};Xu=function(e,t,n,r){n!==r&&(t.flags|=4)};function hn(e,t){if(!H)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function re(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Cp(e,t,n){var r=t.pendingProps;switch(ao(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return re(t),null;case 1:return fe(t.type)&&qr(),re(t),null;case 3:return r=t.stateNode,rn(),M(me),M(le),ho(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(_r(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,De!==null&&(Wl(De),De=null))),Dl(e,t),re(t),null;case 5:go(t);var s=St(Gn.current);if(n=t.type,e!==null&&t.stateNode!=null)Qu(e,t,n,r,s),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(v(166));return re(t),null}if(e=St(We.current),_r(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[He]=t,r[Bn]=l,e=(t.mode&1)!==0,n){case"dialog":P("cancel",r),P("close",r);break;case"iframe":case"object":case"embed":P("load",r);break;case"video":case"audio":for(s=0;s<Sn.length;s++)P(Sn[s],r);break;case"source":P("error",r);break;case"img":case"image":case"link":P("error",r),P("load",r);break;case"details":P("toggle",r);break;case"input":Vo(r,l),P("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},P("invalid",r);break;case"textarea":Yo(r,l),P("invalid",r)}ll(n,l),s=null;for(var o in l)if(l.hasOwnProperty(o)){var i=l[o];o==="children"?typeof i=="string"?r.textContent!==i&&(l.suppressHydrationWarning!==!0&&fr(r.textContent,i,e),s=["children",i]):typeof i=="number"&&r.textContent!==""+i&&(l.suppressHydrationWarning!==!0&&fr(r.textContent,i,e),s=["children",""+i]):kn.hasOwnProperty(o)&&i!=null&&o==="onScroll"&&P("scroll",r)}switch(n){case"input":or(r),Go(r,l,!0);break;case"textarea":or(r),bo(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=zr)}r=s,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ca(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[He]=t,e[Bn]=r,$u(e,t,!1,!1),t.stateNode=e;e:{switch(o=ol(n,r),n){case"dialog":P("cancel",e),P("close",e),s=r;break;case"iframe":case"object":case"embed":P("load",e),s=r;break;case"video":case"audio":for(s=0;s<Sn.length;s++)P(Sn[s],e);s=r;break;case"source":P("error",e),s=r;break;case"img":case"image":case"link":P("error",e),P("load",e),s=r;break;case"details":P("toggle",e),s=r;break;case"input":Vo(e,r),s=el(e,r),P("invalid",e);break;case"option":s=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},s=z({},r,{value:void 0}),P("invalid",e);break;case"textarea":Yo(e,r),s=rl(e,r),P("invalid",e);break;default:s=r}ll(n,s),i=s;for(l in i)if(i.hasOwnProperty(l)){var a=i[l];l==="style"?Oa(e,a):l==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&Ta(e,a)):l==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&jn(e,a):typeof a=="number"&&jn(e,""+a):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(kn.hasOwnProperty(l)?a!=null&&l==="onScroll"&&P("scroll",e):a!=null&&bl(e,l,a,o))}switch(n){case"input":or(e),Go(e,r,!1);break;case"textarea":or(e),bo(e);break;case"option":r.value!=null&&e.setAttribute("value",""+pt(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?bt(e,!!r.multiple,l,!1):r.defaultValue!=null&&bt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=zr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return re(t),null;case 6:if(e&&t.stateNode!=null)Xu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(v(166));if(n=St(Gn.current),St(We.current),_r(t)){if(r=t.stateNode,n=t.memoizedProps,r[He]=t,(l=r.nodeValue!==n)&&(e=he,e!==null))switch(e.tag){case 3:fr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&fr(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[He]=t,t.stateNode=r}return re(t),null;case 13:if(M(F),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(H&&ge!==null&&t.mode&1&&!(t.flags&128))fu(),tn(),t.flags|=98560,l=!1;else if(l=_r(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(v(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(v(317));l[He]=t}else tn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;re(t),l=!1}else De!==null&&(Wl(De),De=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||F.current&1?$===0&&($=3):wo())),t.updateQueue!==null&&(t.flags|=4),re(t),null);case 4:return rn(),Dl(e,t),e===null&&zn(t.stateNode.containerInfo),re(t),null;case 10:return mo(t.type._context),re(t),null;case 17:return fe(t.type)&&qr(),re(t),null;case 19:if(M(F),l=t.memoizedState,l===null)return re(t),null;if(r=(t.flags&128)!==0,o=l.rendering,o===null)if(r)hn(l,!1);else{if($!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Qr(e),o!==null){for(t.flags|=128,hn(l,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,o=l.alternate,o===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=o.childLanes,l.lanes=o.lanes,l.child=o.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=o.memoizedProps,l.memoizedState=o.memoizedState,l.updateQueue=o.updateQueue,l.type=o.type,e=o.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return j(F,F.current&1|2),t.child}e=e.sibling}l.tail!==null&&G()>ln&&(t.flags|=128,r=!0,hn(l,!1),t.lanes=4194304)}else{if(!r)if(e=Qr(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),hn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!o.alternate&&!H)return re(t),null}else 2*G()-l.renderingStartTime>ln&&n!==1073741824&&(t.flags|=128,r=!0,hn(l,!1),t.lanes=4194304);l.isBackwards?(o.sibling=t.child,t.child=o):(n=l.last,n!==null?n.sibling=o:t.child=o,l.last=o)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=G(),t.sibling=null,n=F.current,j(F,r?n&1|2:n&1),t):(re(t),null);case 22:case 23:return Lo(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Ee&1073741824&&(re(t),t.subtreeFlags&6&&(t.flags|=8192)):re(t),null;case 24:return null;case 25:return null}throw Error(v(156,t.tag))}function Tp(e,t){switch(ao(t),t.tag){case 1:return fe(t.type)&&qr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return rn(),M(me),M(le),ho(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return go(t),null;case 13:if(M(F),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(v(340));tn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return M(F),null;case 4:return rn(),null;case 10:return mo(t.type._context),null;case 22:case 23:return Lo(),null;case 24:return null;default:return null}}var hr=!1,se=!1,xp=typeof WeakSet=="function"?WeakSet:Set,R=null;function Gt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){q(e,t,r)}else n.current=null}function kl(e,t,n){try{n()}catch(r){q(e,t,r)}}var Mi=!1;function Op(e,t){if(El=Hr,e=tu(),oo(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var o=0,i=-1,a=-1,d=0,E=0,_=e,f=null;t:for(;;){for(var g;_!==n||s!==0&&_.nodeType!==3||(i=o+s),_!==l||r!==0&&_.nodeType!==3||(a=o+r),_.nodeType===3&&(o+=_.nodeValue.length),(g=_.firstChild)!==null;)f=_,_=g;for(;;){if(_===e)break t;if(f===n&&++d===s&&(i=o),f===l&&++E===r&&(a=o),(g=_.nextSibling)!==null)break;_=f,f=_.parentNode}_=g}n=i===-1||a===-1?null:{start:i,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(gl={focusedElem:e,selectionRange:n},Hr=!1,R=t;R!==null;)if(t=R,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,R=e;else for(;R!==null;){t=R;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var N=y.memoizedProps,U=y.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?N:we(t.type,N),U);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(h){q(t,t.return,h)}if(e=t.sibling,e!==null){e.return=t.return,R=e;break}R=t.return}return y=Mi,Mi=!1,y}function wn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&e)===e){var l=s.destroy;s.destroy=void 0,l!==void 0&&kl(t,n,l)}s=s.next}while(s!==r)}}function ps(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function jl(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Ku(e){var t=e.alternate;t!==null&&(e.alternate=null,Ku(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[He],delete t[Bn],delete t[yl],delete t[up],delete t[cp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ju(e){return e.tag===5||e.tag===3||e.tag===4}function Ui(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ju(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Pl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=zr));else if(r!==4&&(e=e.child,e!==null))for(Pl(e,t,n),e=e.sibling;e!==null;)Pl(e,t,n),e=e.sibling}function Ml(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ml(e,t,n),e=e.sibling;e!==null;)Ml(e,t,n),e=e.sibling}var Z=null,Ie=!1;function Ke(e,t,n){for(n=n.child;n!==null;)Zu(e,t,n),n=n.sibling}function Zu(e,t,n){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(ss,n)}catch{}switch(n.tag){case 5:se||Gt(n,t);case 6:var r=Z,s=Ie;Z=null,Ke(e,t,n),Z=r,Ie=s,Z!==null&&(Ie?(e=Z,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Z.removeChild(n.stateNode));break;case 18:Z!==null&&(Ie?(e=Z,n=n.stateNode,e.nodeType===8?Hs(e.parentNode,n):e.nodeType===1&&Hs(e,n),Hn(e)):Hs(Z,n.stateNode));break;case 4:r=Z,s=Ie,Z=n.stateNode.containerInfo,Ie=!0,Ke(e,t,n),Z=r,Ie=s;break;case 0:case 11:case 14:case 15:if(!se&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var l=s,o=l.destroy;l=l.tag,o!==void 0&&(l&2||l&4)&&kl(n,t,o),s=s.next}while(s!==r)}Ke(e,t,n);break;case 1:if(!se&&(Gt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(i){q(n,t,i)}Ke(e,t,n);break;case 21:Ke(e,t,n);break;case 22:n.mode&1?(se=(r=se)||n.memoizedState!==null,Ke(e,t,n),se=r):Ke(e,t,n);break;default:Ke(e,t,n)}}function Hi(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new xp),t.forEach(function(r){var s=Mp.bind(null,e,r);n.has(r)||(n.add(r),r.then(s,s))})}}function Le(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var l=e,o=t,i=o;e:for(;i!==null;){switch(i.tag){case 5:Z=i.stateNode,Ie=!1;break e;case 3:Z=i.stateNode.containerInfo,Ie=!0;break e;case 4:Z=i.stateNode.containerInfo,Ie=!0;break e}i=i.return}if(Z===null)throw Error(v(160));Zu(l,o,s),Z=null,Ie=!1;var a=s.alternate;a!==null&&(a.return=null),s.return=null}catch(d){q(s,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ec(t,e),t=t.sibling}function ec(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Le(t,e),Me(e),r&4){try{wn(3,e,e.return),ps(3,e)}catch(N){q(e,e.return,N)}try{wn(5,e,e.return)}catch(N){q(e,e.return,N)}}break;case 1:Le(t,e),Me(e),r&512&&n!==null&&Gt(n,n.return);break;case 5:if(Le(t,e),Me(e),r&512&&n!==null&&Gt(n,n.return),e.flags&32){var s=e.stateNode;try{jn(s,"")}catch(N){q(e,e.return,N)}}if(r&4&&(s=e.stateNode,s!=null)){var l=e.memoizedProps,o=n!==null?n.memoizedProps:l,i=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{i==="input"&&l.type==="radio"&&l.name!=null&&Ra(s,l),ol(i,o);var d=ol(i,l);for(o=0;o<a.length;o+=2){var E=a[o],_=a[o+1];E==="style"?Oa(s,_):E==="dangerouslySetInnerHTML"?Ta(s,_):E==="children"?jn(s,_):bl(s,E,_,d)}switch(i){case"input":tl(s,l);break;case"textarea":Sa(s,l);break;case"select":var f=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!l.multiple;var g=l.value;g!=null?bt(s,!!l.multiple,g,!1):f!==!!l.multiple&&(l.defaultValue!=null?bt(s,!!l.multiple,l.defaultValue,!0):bt(s,!!l.multiple,l.multiple?[]:"",!1))}s[Bn]=l}catch(N){q(e,e.return,N)}}break;case 6:if(Le(t,e),Me(e),r&4){if(e.stateNode===null)throw Error(v(162));s=e.stateNode,l=e.memoizedProps;try{s.nodeValue=l}catch(N){q(e,e.return,N)}}break;case 3:if(Le(t,e),Me(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Hn(t.containerInfo)}catch(N){q(e,e.return,N)}break;case 4:Le(t,e),Me(e);break;case 13:Le(t,e),Me(e),s=e.child,s.flags&8192&&(l=s.memoizedState!==null,s.stateNode.isHidden=l,!l||s.alternate!==null&&s.alternate.memoizedState!==null||(Oo=G())),r&4&&Hi(e);break;case 22:if(E=n!==null&&n.memoizedState!==null,e.mode&1?(se=(d=se)||E,Le(t,e),se=d):Le(t,e),Me(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!E&&e.mode&1)for(R=e,E=e.child;E!==null;){for(_=R=E;R!==null;){switch(f=R,g=f.child,f.tag){case 0:case 11:case 14:case 15:wn(4,f,f.return);break;case 1:Gt(f,f.return);var y=f.stateNode;if(typeof y.componentWillUnmount=="function"){r=f,n=f.return;try{t=r,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(N){q(r,n,N)}}break;case 5:Gt(f,f.return);break;case 22:if(f.memoizedState!==null){Wi(_);continue}}g!==null?(g.return=f,R=g):Wi(_)}E=E.sibling}e:for(E=null,_=e;;){if(_.tag===5){if(E===null){E=_;try{s=_.stateNode,d?(l=s.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(i=_.stateNode,a=_.memoizedProps.style,o=a!=null&&a.hasOwnProperty("display")?a.display:null,i.style.display=xa("display",o))}catch(N){q(e,e.return,N)}}}else if(_.tag===6){if(E===null)try{_.stateNode.nodeValue=d?"":_.memoizedProps}catch(N){q(e,e.return,N)}}else if((_.tag!==22&&_.tag!==23||_.memoizedState===null||_===e)&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===e)break e;for(;_.sibling===null;){if(_.return===null||_.return===e)break e;E===_&&(E=null),_=_.return}E===_&&(E=null),_.sibling.return=_.return,_=_.sibling}}break;case 19:Le(t,e),Me(e),r&4&&Hi(e);break;case 21:break;default:Le(t,e),Me(e)}}function Me(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Ju(n)){var r=n;break e}n=n.return}throw Error(v(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(jn(s,""),r.flags&=-33);var l=Ui(e);Ml(e,l,s);break;case 3:case 4:var o=r.stateNode.containerInfo,i=Ui(e);Pl(e,i,o);break;default:throw Error(v(161))}}catch(a){q(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ap(e,t,n){R=e,tc(e)}function tc(e,t,n){for(var r=(e.mode&1)!==0;R!==null;){var s=R,l=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||hr;if(!o){var i=s.alternate,a=i!==null&&i.memoizedState!==null||se;i=hr;var d=se;if(hr=o,(se=a)&&!d)for(R=s;R!==null;)o=R,a=o.child,o.tag===22&&o.memoizedState!==null?zi(s):a!==null?(a.return=o,R=a):zi(s);for(;l!==null;)R=l,tc(l),l=l.sibling;R=s,hr=i,se=d}Fi(e)}else s.subtreeFlags&8772&&l!==null?(l.return=s,R=l):Fi(e)}}function Fi(e){for(;R!==null;){var t=R;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:se||ps(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!se)if(n===null)r.componentDidMount();else{var s=t.elementType===t.type?n.memoizedProps:we(t.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Si(t,l,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Si(t,o,n)}break;case 5:var i=t.stateNode;if(n===null&&t.flags&4){n=i;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var E=d.memoizedState;if(E!==null){var _=E.dehydrated;_!==null&&Hn(_)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}se||t.flags&512&&jl(t)}catch(f){q(t,t.return,f)}}if(t===e){R=null;break}if(n=t.sibling,n!==null){n.return=t.return,R=n;break}R=t.return}}function Wi(e){for(;R!==null;){var t=R;if(t===e){R=null;break}var n=t.sibling;if(n!==null){n.return=t.return,R=n;break}R=t.return}}function zi(e){for(;R!==null;){var t=R;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ps(4,t)}catch(a){q(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var s=t.return;try{r.componentDidMount()}catch(a){q(t,s,a)}}var l=t.return;try{jl(t)}catch(a){q(t,l,a)}break;case 5:var o=t.return;try{jl(t)}catch(a){q(t,o,a)}}}catch(a){q(t,t.return,a)}if(t===e){R=null;break}var i=t.sibling;if(i!==null){i.return=t.return,R=i;break}R=t.return}}var Lp=Math.ceil,Jr=Xe.ReactCurrentDispatcher,To=Xe.ReactCurrentOwner,Te=Xe.ReactCurrentBatchConfig,D=0,K=null,Y=null,ee=0,Ee=0,Yt=_t(0),$=0,Qn=null,Lt=0,ms=0,xo=0,In=null,de=null,Oo=0,ln=1/0,ze=null,Zr=!1,Ul=null,ut=null,vr=!1,rt=null,es=0,Dn=0,Hl=null,wr=-1,Ir=0;function ae(){return D&6?G():wr!==-1?wr:wr=G()}function ct(e){return e.mode&1?D&2&&ee!==0?ee&-ee:pp.transition!==null?(Ir===0&&(Ir=Fa()),Ir):(e=k,e!==0||(e=window.event,e=e===void 0?16:Ya(e.type)),e):1}function je(e,t,n,r){if(50<Dn)throw Dn=0,Hl=null,Error(v(185));Jn(e,n,r),(!(D&2)||e!==K)&&(e===K&&(!(D&2)&&(ms|=n),$===4&&tt(e,ee)),_e(e,r),n===1&&D===0&&!(t.mode&1)&&(ln=G()+500,us&&Et()))}function _e(e,t){var n=e.callbackNode;pd(e,t);var r=Ur(e,e===K?ee:0);if(r===0)n!==null&&Xo(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Xo(n),t===1)e.tag===0?dp(qi.bind(null,e)):du(qi.bind(null,e)),ip(function(){!(D&6)&&Et()}),n=null;else{switch(Wa(r)){case 1:n=Jl;break;case 4:n=Ua;break;case 16:n=Mr;break;case 536870912:n=Ha;break;default:n=Mr}n=uc(n,nc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function nc(e,t){if(wr=-1,Ir=0,D&6)throw Error(v(327));var n=e.callbackNode;if(Jt()&&e.callbackNode!==n)return null;var r=Ur(e,e===K?ee:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ts(e,r);else{t=r;var s=D;D|=2;var l=sc();(K!==e||ee!==t)&&(ze=null,ln=G()+500,Ct(e,t));do try{Dp();break}catch(i){rc(e,i)}while(!0);po(),Jr.current=l,D=s,Y!==null?t=0:(K=null,ee=0,t=$)}if(t!==0){if(t===2&&(s=dl(e),s!==0&&(r=s,t=Fl(e,s))),t===1)throw n=Qn,Ct(e,0),tt(e,r),_e(e,G()),n;if(t===6)tt(e,r);else{if(s=e.current.alternate,!(r&30)&&!wp(s)&&(t=ts(e,r),t===2&&(l=dl(e),l!==0&&(r=l,t=Fl(e,l))),t===1))throw n=Qn,Ct(e,0),tt(e,r),_e(e,G()),n;switch(e.finishedWork=s,e.finishedLanes=r,t){case 0:case 1:throw Error(v(345));case 2:yt(e,de,ze);break;case 3:if(tt(e,r),(r&130023424)===r&&(t=Oo+500-G(),10<t)){if(Ur(e,0)!==0)break;if(s=e.suspendedLanes,(s&r)!==r){ae(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=vl(yt.bind(null,e,de,ze),t);break}yt(e,de,ze);break;case 4:if(tt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,s=-1;0<r;){var o=31-ke(r);l=1<<o,o=t[o],o>s&&(s=o),r&=~l}if(r=s,r=G()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Lp(r/1960))-r,10<r){e.timeoutHandle=vl(yt.bind(null,e,de,ze),r);break}yt(e,de,ze);break;case 5:yt(e,de,ze);break;default:throw Error(v(329))}}}return _e(e,G()),e.callbackNode===n?nc.bind(null,e):null}function Fl(e,t){var n=In;return e.current.memoizedState.isDehydrated&&(Ct(e,t).flags|=256),e=ts(e,t),e!==2&&(t=de,de=n,t!==null&&Wl(t)),e}function Wl(e){de===null?de=e:de.push.apply(de,e)}function wp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],l=s.getSnapshot;s=s.value;try{if(!Pe(l(),s))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function tt(e,t){for(t&=~xo,t&=~ms,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ke(t),r=1<<n;e[n]=-1,t&=~r}}function qi(e){if(D&6)throw Error(v(327));Jt();var t=Ur(e,0);if(!(t&1))return _e(e,G()),null;var n=ts(e,t);if(e.tag!==0&&n===2){var r=dl(e);r!==0&&(t=r,n=Fl(e,r))}if(n===1)throw n=Qn,Ct(e,0),tt(e,t),_e(e,G()),n;if(n===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,yt(e,de,ze),_e(e,G()),null}function Ao(e,t){var n=D;D|=1;try{return e(t)}finally{D=n,D===0&&(ln=G()+500,us&&Et())}}function wt(e){rt!==null&&rt.tag===0&&!(D&6)&&Jt();var t=D;D|=1;var n=Te.transition,r=k;try{if(Te.transition=null,k=1,e)return e()}finally{k=r,Te.transition=n,D=t,!(D&6)&&Et()}}function Lo(){Ee=Yt.current,M(Yt)}function Ct(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,op(n)),Y!==null)for(n=Y.return;n!==null;){var r=n;switch(ao(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&qr();break;case 3:rn(),M(me),M(le),ho();break;case 5:go(r);break;case 4:rn();break;case 13:M(F);break;case 19:M(F);break;case 10:mo(r.type._context);break;case 22:case 23:Lo()}n=n.return}if(K=e,Y=e=dt(e.current,null),ee=Ee=t,$=0,Qn=null,xo=ms=Lt=0,de=In=null,Rt!==null){for(t=0;t<Rt.length;t++)if(n=Rt[t],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,l=n.pending;if(l!==null){var o=l.next;l.next=s,r.next=o}n.pending=r}Rt=null}return e}function rc(e,t){do{var n=Y;try{if(po(),Or.current=Kr,Xr){for(var r=W.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Xr=!1}if(At=0,X=b=W=null,Ln=!1,Yn=0,To.current=null,n===null||n.return===null){$=1,Qn=t,Y=null;break}e:{var l=e,o=n.return,i=n,a=t;if(t=ee,i.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var d=a,E=i,_=E.tag;if(!(E.mode&1)&&(_===0||_===11||_===15)){var f=E.alternate;f?(E.updateQueue=f.updateQueue,E.memoizedState=f.memoizedState,E.lanes=f.lanes):(E.updateQueue=null,E.memoizedState=null)}var g=Li(o);if(g!==null){g.flags&=-257,wi(g,o,i,l,t),g.mode&1&&Ai(l,d,t),t=g,a=d;var y=t.updateQueue;if(y===null){var N=new Set;N.add(a),t.updateQueue=N}else y.add(a);break e}else{if(!(t&1)){Ai(l,d,t),wo();break e}a=Error(v(426))}}else if(H&&i.mode&1){var U=Li(o);if(U!==null){!(U.flags&65536)&&(U.flags|=256),wi(U,o,i,l,t),uo(sn(a,i));break e}}l=a=sn(a,i),$!==4&&($=2),In===null?In=[l]:In.push(l),l=o;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var p=Wu(l,a,t);Ri(l,p);break e;case 1:i=a;var c=l.type,m=l.stateNode;if(!(l.flags&128)&&(typeof c.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(ut===null||!ut.has(m)))){l.flags|=65536,t&=-t,l.lanes|=t;var h=zu(l,i,t);Ri(l,h);break e}}l=l.return}while(l!==null)}oc(n)}catch(S){t=S,Y===n&&n!==null&&(Y=n=n.return);continue}break}while(!0)}function sc(){var e=Jr.current;return Jr.current=Kr,e===null?Kr:e}function wo(){($===0||$===3||$===2)&&($=4),K===null||!(Lt&268435455)&&!(ms&268435455)||tt(K,ee)}function ts(e,t){var n=D;D|=2;var r=sc();(K!==e||ee!==t)&&(ze=null,Ct(e,t));do try{Ip();break}catch(s){rc(e,s)}while(!0);if(po(),D=n,Jr.current=r,Y!==null)throw Error(v(261));return K=null,ee=0,$}function Ip(){for(;Y!==null;)lc(Y)}function Dp(){for(;Y!==null&&!rd();)lc(Y)}function lc(e){var t=ac(e.alternate,e,Ee);e.memoizedProps=e.pendingProps,t===null?oc(e):Y=t,To.current=null}function oc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Tp(n,t),n!==null){n.flags&=32767,Y=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{$=6,Y=null;return}}else if(n=Cp(n,t,Ee),n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);$===0&&($=5)}function yt(e,t,n){var r=k,s=Te.transition;try{Te.transition=null,k=1,kp(e,t,n,r)}finally{Te.transition=s,k=r}return null}function kp(e,t,n,r){do Jt();while(rt!==null);if(D&6)throw Error(v(327));n=e.finishedWork;var s=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(md(e,l),e===K&&(Y=K=null,ee=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||vr||(vr=!0,uc(Mr,function(){return Jt(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=Te.transition,Te.transition=null;var o=k;k=1;var i=D;D|=4,To.current=null,Op(e,n),ec(n,e),Zd(gl),Hr=!!El,gl=El=null,e.current=n,Ap(n),sd(),D=i,k=o,Te.transition=l}else e.current=n;if(vr&&(vr=!1,rt=e,es=s),l=e.pendingLanes,l===0&&(ut=null),id(n.stateNode),_e(e,G()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)s=t[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Zr)throw Zr=!1,e=Ul,Ul=null,e;return es&1&&e.tag!==0&&Jt(),l=e.pendingLanes,l&1?e===Hl?Dn++:(Dn=0,Hl=e):Dn=0,Et(),null}function Jt(){if(rt!==null){var e=Wa(es),t=Te.transition,n=k;try{if(Te.transition=null,k=16>e?16:e,rt===null)var r=!1;else{if(e=rt,rt=null,es=0,D&6)throw Error(v(331));var s=D;for(D|=4,R=e.current;R!==null;){var l=R,o=l.child;if(R.flags&16){var i=l.deletions;if(i!==null){for(var a=0;a<i.length;a++){var d=i[a];for(R=d;R!==null;){var E=R;switch(E.tag){case 0:case 11:case 15:wn(8,E,l)}var _=E.child;if(_!==null)_.return=E,R=_;else for(;R!==null;){E=R;var f=E.sibling,g=E.return;if(Ku(E),E===d){R=null;break}if(f!==null){f.return=g,R=f;break}R=g}}}var y=l.alternate;if(y!==null){var N=y.child;if(N!==null){y.child=null;do{var U=N.sibling;N.sibling=null,N=U}while(N!==null)}}R=l}}if(l.subtreeFlags&2064&&o!==null)o.return=l,R=o;else e:for(;R!==null;){if(l=R,l.flags&2048)switch(l.tag){case 0:case 11:case 15:wn(9,l,l.return)}var p=l.sibling;if(p!==null){p.return=l.return,R=p;break e}R=l.return}}var c=e.current;for(R=c;R!==null;){o=R;var m=o.child;if(o.subtreeFlags&2064&&m!==null)m.return=o,R=m;else e:for(o=c;R!==null;){if(i=R,i.flags&2048)try{switch(i.tag){case 0:case 11:case 15:ps(9,i)}}catch(S){q(i,i.return,S)}if(i===o){R=null;break e}var h=i.sibling;if(h!==null){h.return=i.return,R=h;break e}R=i.return}}if(D=s,Et(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(ss,e)}catch{}r=!0}return r}finally{k=n,Te.transition=t}}return!1}function Bi(e,t,n){t=sn(n,t),t=Wu(e,t,1),e=at(e,t,1),t=ae(),e!==null&&(Jn(e,1,t),_e(e,t))}function q(e,t,n){if(e.tag===3)Bi(e,e,n);else for(;t!==null;){if(t.tag===3){Bi(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ut===null||!ut.has(r))){e=sn(n,e),e=zu(t,e,1),t=at(t,e,1),e=ae(),t!==null&&(Jn(t,1,e),_e(t,e));break}}t=t.return}}function jp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ae(),e.pingedLanes|=e.suspendedLanes&n,K===e&&(ee&n)===n&&($===4||$===3&&(ee&130023424)===ee&&500>G()-Oo?Ct(e,0):xo|=n),_e(e,t)}function ic(e,t){t===0&&(e.mode&1?(t=ur,ur<<=1,!(ur&130023424)&&(ur=4194304)):t=1);var n=ae();e=$e(e,t),e!==null&&(Jn(e,t,n),_e(e,n))}function Pp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ic(e,n)}function Mp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(v(314))}r!==null&&r.delete(t),ic(e,n)}var ac;ac=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||me.current)pe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return pe=!1,Sp(e,t,n);pe=!!(e.flags&131072)}else pe=!1,H&&t.flags&1048576&&pu(t,Gr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Lr(e,t),e=t.pendingProps;var s=en(t,le.current);Kt(t,n),s=yo(null,t,r,e,s,n);var l=No();return t.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,fe(r)?(l=!0,Br(t)):l=!1,t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,_o(t),s.updater=ds,t.stateNode=s,s._reactInternals=t,xl(t,r,e,n),t=Ll(null,t,r,!0,l,n)):(t.tag=0,H&&l&&io(t),oe(null,t,s,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Lr(e,t),e=t.pendingProps,s=r._init,r=s(r._payload),t.type=r,s=t.tag=Hp(r),e=we(r,e),s){case 0:t=Al(null,t,r,e,n);break e;case 1:t=ki(null,t,r,e,n);break e;case 11:t=Ii(null,t,r,e,n);break e;case 14:t=Di(null,t,r,we(r.type,e),n);break e}throw Error(v(306,r,""))}return t;case 0:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:we(r,s),Al(e,t,r,s,n);case 1:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:we(r,s),ki(e,t,r,s,n);case 3:e:{if(Gu(t),e===null)throw Error(v(387));r=t.pendingProps,l=t.memoizedState,s=l.element,hu(e,t),$r(t,r,null,n);var o=t.memoizedState;if(r=o.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){s=sn(Error(v(423)),t),t=ji(e,t,r,n,s);break e}else if(r!==s){s=sn(Error(v(424)),t),t=ji(e,t,r,n,s);break e}else for(ge=it(t.stateNode.containerInfo.firstChild),he=t,H=!0,De=null,n=Eu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(tn(),r===s){t=Qe(e,t,n);break e}oe(e,t,r,n)}t=t.child}return t;case 5:return vu(t),e===null&&Sl(t),r=t.type,s=t.pendingProps,l=e!==null?e.memoizedProps:null,o=s.children,hl(r,s)?o=null:l!==null&&hl(r,l)&&(t.flags|=32),Vu(e,t),oe(e,t,o,n),t.child;case 6:return e===null&&Sl(t),null;case 13:return Yu(e,t,n);case 4:return Eo(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=nn(t,null,r,n):oe(e,t,r,n),t.child;case 11:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:we(r,s),Ii(e,t,r,s,n);case 7:return oe(e,t,t.pendingProps,n),t.child;case 8:return oe(e,t,t.pendingProps.children,n),t.child;case 12:return oe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,s=t.pendingProps,l=t.memoizedProps,o=s.value,j(Yr,r._currentValue),r._currentValue=o,l!==null)if(Pe(l.value,o)){if(l.children===s.children&&!me.current){t=Qe(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){o=l.child;for(var a=i.firstContext;a!==null;){if(a.context===r){if(l.tag===1){a=Ge(-1,n&-n),a.tag=2;var d=l.updateQueue;if(d!==null){d=d.shared;var E=d.pending;E===null?a.next=a:(a.next=E.next,E.next=a),d.pending=a}}l.lanes|=n,a=l.alternate,a!==null&&(a.lanes|=n),Cl(l.return,n,t),i.lanes|=n;break}a=a.next}}else if(l.tag===10)o=l.type===t.type?null:l.child;else if(l.tag===18){if(o=l.return,o===null)throw Error(v(341));o.lanes|=n,i=o.alternate,i!==null&&(i.lanes|=n),Cl(o,n,t),o=l.sibling}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}oe(e,t,s.children,n),t=t.child}return t;case 9:return s=t.type,r=t.pendingProps.children,Kt(t,n),s=xe(s),r=r(s),t.flags|=1,oe(e,t,r,n),t.child;case 14:return r=t.type,s=we(r,t.pendingProps),s=we(r.type,s),Di(e,t,r,s,n);case 15:return qu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:we(r,s),Lr(e,t),t.tag=1,fe(r)?(e=!0,Br(t)):e=!1,Kt(t,n),Fu(t,r,s),xl(t,r,s,n),Ll(null,t,r,!0,e,n);case 19:return bu(e,t,n);case 22:return Bu(e,t,n)}throw Error(v(156,t.tag))};function uc(e,t){return Ma(e,t)}function Up(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ce(e,t,n,r){return new Up(e,t,n,r)}function Io(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hp(e){if(typeof e=="function")return Io(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ql)return 11;if(e===Xl)return 14}return 2}function dt(e,t){var n=e.alternate;return n===null?(n=Ce(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Dr(e,t,n,r,s,l){var o=2;if(r=e,typeof e=="function")Io(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Mt:return Tt(n.children,s,l,t);case $l:o=8,s|=8;break;case Xs:return e=Ce(12,n,t,s|2),e.elementType=Xs,e.lanes=l,e;case Ks:return e=Ce(13,n,t,s),e.elementType=Ks,e.lanes=l,e;case Js:return e=Ce(19,n,t,s),e.elementType=Js,e.lanes=l,e;case va:return fs(n,s,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ga:o=10;break e;case ha:o=9;break e;case Ql:o=11;break e;case Xl:o=14;break e;case Je:o=16,r=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return t=Ce(o,n,t,s),t.elementType=e,t.type=r,t.lanes=l,t}function Tt(e,t,n,r){return e=Ce(7,e,r,t),e.lanes=n,e}function fs(e,t,n,r){return e=Ce(22,e,r,t),e.elementType=va,e.lanes=n,e.stateNode={isHidden:!1},e}function Ys(e,t,n){return e=Ce(6,e,null,t),e.lanes=n,e}function bs(e,t,n){return t=Ce(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Fp(e,t,n,r,s){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Os(0),this.expirationTimes=Os(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Os(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Do(e,t,n,r,s,l,o,i,a){return e=new Fp(e,t,n,i,a),t===1?(t=1,l===!0&&(t|=8)):t=0,l=Ce(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},_o(l),e}function Wp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Pt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function cc(e){if(!e)return mt;e=e._reactInternals;e:{if(kt(e)!==e||e.tag!==1)throw Error(v(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(fe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(v(171))}if(e.tag===1){var n=e.type;if(fe(n))return cu(e,n,t)}return t}function dc(e,t,n,r,s,l,o,i,a){return e=Do(n,r,!0,e,s,l,o,i,a),e.context=cc(null),n=e.current,r=ae(),s=ct(n),l=Ge(r,s),l.callback=t??null,at(n,l,s),e.current.lanes=s,Jn(e,s,r),_e(e,r),e}function _s(e,t,n,r){var s=t.current,l=ae(),o=ct(s);return n=cc(n),t.context===null?t.context=n:t.pendingContext=n,t=Ge(l,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=at(s,t,o),e!==null&&(je(e,s,o,l),xr(e,s,o)),o}function ns(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Vi(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ko(e,t){Vi(e,t),(e=e.alternate)&&Vi(e,t)}function zp(){return null}var pc=typeof reportError=="function"?reportError:function(e){console.error(e)};function jo(e){this._internalRoot=e}Es.prototype.render=jo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(v(409));_s(e,t,null,null)};Es.prototype.unmount=jo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;wt(function(){_s(null,e,null,null)}),t[be]=null}};function Es(e){this._internalRoot=e}Es.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ba();e={blockedOn:null,target:e,priority:t};for(var n=0;n<et.length&&t!==0&&t<et[n].priority;n++);et.splice(n,0,e),n===0&&Ga(e)}};function Po(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function gs(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Gi(){}function qp(e,t,n,r,s){if(s){if(typeof r=="function"){var l=r;r=function(){var d=ns(o);l.call(d)}}var o=dc(t,r,e,0,null,!1,!1,"",Gi);return e._reactRootContainer=o,e[be]=o.current,zn(e.nodeType===8?e.parentNode:e),wt(),o}for(;s=e.lastChild;)e.removeChild(s);if(typeof r=="function"){var i=r;r=function(){var d=ns(a);i.call(d)}}var a=Do(e,0,!1,null,null,!1,!1,"",Gi);return e._reactRootContainer=a,e[be]=a.current,zn(e.nodeType===8?e.parentNode:e),wt(function(){_s(t,a,n,r)}),a}function hs(e,t,n,r,s){var l=n._reactRootContainer;if(l){var o=l;if(typeof s=="function"){var i=s;s=function(){var a=ns(o);i.call(a)}}_s(t,o,e,s)}else o=qp(n,t,e,s,r);return ns(o)}za=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Rn(t.pendingLanes);n!==0&&(Zl(t,n|1),_e(t,G()),!(D&6)&&(ln=G()+500,Et()))}break;case 13:wt(function(){var r=$e(e,1);if(r!==null){var s=ae();je(r,e,1,s)}}),ko(e,1)}};eo=function(e){if(e.tag===13){var t=$e(e,134217728);if(t!==null){var n=ae();je(t,e,134217728,n)}ko(e,134217728)}};qa=function(e){if(e.tag===13){var t=ct(e),n=$e(e,t);if(n!==null){var r=ae();je(n,e,t,r)}ko(e,t)}};Ba=function(){return k};Va=function(e,t){var n=k;try{return k=e,t()}finally{k=n}};al=function(e,t,n){switch(t){case"input":if(tl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var s=as(r);if(!s)throw Error(v(90));Na(r),tl(r,s)}}}break;case"textarea":Sa(e,n);break;case"select":t=n.value,t!=null&&bt(e,!!n.multiple,t,!1)}};wa=Ao;Ia=wt;var Bp={usingClientEntryPoint:!1,Events:[er,Wt,as,Aa,La,Ao]},vn={findFiberByHostInstance:Nt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vp={bundleType:vn.bundleType,version:vn.version,rendererPackageName:vn.rendererPackageName,rendererConfig:vn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ja(e),e===null?null:e.stateNode},findFiberByHostInstance:vn.findFiberByHostInstance||zp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yr.isDisabled&&yr.supportsFiber)try{ss=yr.inject(Vp),Fe=yr}catch{}}ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bp;ye.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Po(t))throw Error(v(200));return Wp(e,t,null,n)};ye.createRoot=function(e,t){if(!Po(e))throw Error(v(299));var n=!1,r="",s=pc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Do(e,1,!1,null,null,n,!1,r,s),e[be]=t.current,zn(e.nodeType===8?e.parentNode:e),new jo(t)};ye.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=ja(t),e=e===null?null:e.stateNode,e};ye.flushSync=function(e){return wt(e)};ye.hydrate=function(e,t,n){if(!gs(t))throw Error(v(200));return hs(null,e,t,!0,n)};ye.hydrateRoot=function(e,t,n){if(!Po(e))throw Error(v(405));var r=n!=null&&n.hydratedSources||null,s=!1,l="",o=pc;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=dc(t,null,e,1,n??null,s,!1,l,o),e[be]=t.current,zn(e),r)for(e=0;e<r.length;e++)n=r[e],s=n._getVersion,s=s(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,s]:t.mutableSourceEagerHydrationData.push(n,s);return new Es(t)};ye.render=function(e,t,n){if(!gs(t))throw Error(v(200));return hs(null,e,t,!1,n)};ye.unmountComponentAtNode=function(e){if(!gs(e))throw Error(v(40));return e._reactRootContainer?(wt(function(){hs(null,null,e,!1,function(){e._reactRootContainer=null,e[be]=null})}),!0):!1};ye.unstable_batchedUpdates=Ao;ye.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!gs(n))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return hs(e,t,n,!1,r)};ye.version="18.3.1-next-f1338f8080-20240426";function mc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mc)}catch(e){console.error(e)}}mc(),ma.exports=ye;var Gp=ma.exports,Yi=Gp;$s.createRoot=Yi.createRoot,$s.hydrateRoot=Yi.hydrateRoot;/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),bp=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,r)=>r?r.toUpperCase():n.toLowerCase()),bi=e=>{const t=bp(e);return t.charAt(0).toUpperCase()+t.slice(1)},fc=(...e)=>e.filter((t,n,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===n).join(" ").trim(),$p=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=ie.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:s="",children:l,iconNode:o,...i},a)=>ie.createElement("svg",{ref:a,...Qp,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:fc("lucide",s),...!l&&!$p(i)&&{"aria-hidden":"true"},...i},[...o.map(([d,E])=>ie.createElement(d,E)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=(e,t)=>{const n=ie.forwardRef(({className:r,...s},l)=>ie.createElement(Xp,{ref:l,iconNode:t,className:fc(`lucide-${Yp(bi(e))}`,`lucide-${e}`,r),...s}));return n.displayName=bi(e),n};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Jp=J("arrow-left",Kp);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],$i=J("book-open",Zp);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],tm=J("calendar",em);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],Mo=J("circle-check-big",nm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Qi=J("circle-question-mark",rm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],_c=J("clock",sm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Xn=J("database",lm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],im=J("eye-off",om);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],um=J("eye",am);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],dm=J("lightbulb",cm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pm=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],mm=J("map-pin",pm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],Xi=J("package",fm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _m=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Ec=J("play",_m);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],gm=J("shopping-cart",Em);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Ki=J("star",hm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vm=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],It=J("target",vm);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ym=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],Nm=J("trending-up",ym);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Ji=J("users",Rm),Zi=()=>{const e=[{name:"customers",icon:Ji,color:"bg-blue-100 border-blue-300",fields:[{name:"customer_id",type:"SERIAL PRIMARY KEY",description:"Identifiant unique du client"},{name:"first_name",type:"VARCHAR(50)",description:"Prénom du client"},{name:"last_name",type:"VARCHAR(50)",description:"Nom de famille du client"},{name:"email",type:"VARCHAR(100) UNIQUE",description:"Email unique du client"},{name:"phone",type:"VARCHAR(20)",description:"Numéro de téléphone"},{name:"birth_date",type:"DATE",description:"Date de naissance"},{name:"registration_date",type:"TIMESTAMP",description:"Date d'inscription"},{name:"city",type:"VARCHAR(50)",description:"Ville de résidence"},{name:"country",type:"VARCHAR(50)",description:"Pays de résidence"},{name:"customer_segment",type:"VARCHAR(20)",description:"Segment client (VIP, Premium, Standard)"}]},{name:"products",icon:Xi,color:"bg-green-100 border-green-300",fields:[{name:"product_id",type:"SERIAL PRIMARY KEY",description:"Identifiant unique du produit"},{name:"product_name",type:"VARCHAR(100)",description:"Nom du produit"},{name:"category",type:"VARCHAR(50)",description:"Catégorie du produit"},{name:"subcategory",type:"VARCHAR(50)",description:"Sous-catégorie du produit"},{name:"brand",type:"VARCHAR(50)",description:"Marque du produit"},{name:"unit_price",type:"DECIMAL(10,2)",description:"Prix unitaire"},{name:"cost_price",type:"DECIMAL(10,2)",description:"Prix de revient"},{name:"stock_quantity",type:"INTEGER",description:"Quantité en stock"},{name:"launch_date",type:"DATE",description:"Date de lancement du produit"},{name:"is_active",type:"BOOLEAN",description:"Produit actif ou non"}]},{name:"orders",icon:gm,color:"bg-purple-100 border-purple-300",fields:[{name:"order_id",type:"SERIAL PRIMARY KEY",description:"Identifiant unique de la commande"},{name:"customer_id",type:"INTEGER REFERENCES customers",description:"Référence vers le client"},{name:"order_date",type:"TIMESTAMP",description:"Date et heure de la commande"},{name:"ship_date",type:"DATE",description:"Date d'expédition"},{name:"delivery_date",type:"DATE",description:"Date de livraison"},{name:"order_status",type:"VARCHAR(20)",description:"Statut (pending, shipped, delivered, cancelled)"},{name:"shipping_cost",type:"DECIMAL(8,2)",description:"Coût de livraison"},{name:"total_amount",type:"DECIMAL(12,2)",description:"Montant total de la commande"},{name:"discount_amount",type:"DECIMAL(8,2)",description:"Montant de remise appliquée"},{name:"payment_method",type:"VARCHAR(20)",description:"Méthode de paiement"}]},{name:"order_items",icon:Xi,color:"bg-orange-100 border-orange-300",fields:[{name:"order_item_id",type:"SERIAL PRIMARY KEY",description:"Identifiant unique de la ligne"},{name:"order_id",type:"INTEGER REFERENCES orders",description:"Référence vers la commande"},{name:"product_id",type:"INTEGER REFERENCES products",description:"Référence vers le produit"},{name:"quantity",type:"INTEGER",description:"Quantité commandée"},{name:"unit_price",type:"DECIMAL(10,2)",description:"Prix unitaire au moment de la commande"},{name:"discount_percent",type:"DECIMAL(5,2)",description:"Pourcentage de remise sur ce produit"},{name:"line_total",type:"DECIMAL(12,2)",description:"Total de la ligne (calculé)"}]},{name:"sales_targets",icon:It,color:"bg-red-100 border-red-300",fields:[{name:"target_id",type:"SERIAL PRIMARY KEY",description:"Identifiant unique de l'objectif"},{name:"year",type:"INTEGER",description:"Année de l'objectif"},{name:"month",type:"INTEGER",description:"Mois de l'objectif"},{name:"category",type:"VARCHAR(50)",description:"Catégorie de produit ciblée"},{name:"target_amount",type:"DECIMAL(12,2)",description:"Objectif de chiffre d'affaires"},{name:"target_quantity",type:"INTEGER",description:"Objectif de quantité vendue"}]},{name:"customer_reviews",icon:Ji,color:"bg-yellow-100 border-yellow-300",fields:[{name:"review_id",type:"SERIAL PRIMARY KEY",description:"Identifiant unique de l'avis"},{name:"customer_id",type:"INTEGER REFERENCES customers",description:"Référence vers le client"},{name:"product_id",type:"INTEGER REFERENCES products",description:"Référence vers le produit"},{name:"order_id",type:"INTEGER REFERENCES orders",description:"Référence vers la commande"},{name:"rating",type:"INTEGER CHECK (rating BETWEEN 1 AND 5)",description:"Note de 1 à 5"},{name:"review_text",type:"TEXT",description:"Commentaire textuel"},{name:"review_date",type:"TIMESTAMP",description:"Date de l'avis"},{name:"is_verified",type:"BOOLEAN",description:"Avis vérifié ou non"}]}],t=[{from:"customers",to:"orders",description:"Un client peut avoir plusieurs commandes"},{from:"orders",to:"order_items",description:"Une commande contient plusieurs lignes"},{from:"products",to:"order_items",description:"Un produit peut être dans plusieurs commandes"},{from:"customers",to:"customer_reviews",description:"Un client peut laisser plusieurs avis"},{from:"products",to:"customer_reviews",description:"Un produit peut avoir plusieurs avis"},{from:"orders",to:"customer_reviews",description:"Un avis est lié à une commande spécifique"}];return u.jsxs("div",{className:"space-y-8",children:[u.jsxs("div",{className:"bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r-lg",children:[u.jsxs("div",{className:"flex items-center mb-3",children:[u.jsx(Xn,{className:"w-6 h-6 text-blue-600 mr-3"}),u.jsx("h2",{className:"text-xl font-semibold text-blue-800",children:"Schéma de la Base de Données E-Commerce"})]}),u.jsx("p",{className:"text-blue-700 mb-4",children:"Cette base de données simule un système e-commerce complet avec des clients, produits, commandes et avis. Elle contient des données réalistes pour pratiquer des requêtes SQL complexes."}),u.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm",children:[u.jsxs("div",{className:"bg-white p-3 rounded border",children:[u.jsx("strong",{children:"📊 Volume de données :"}),u.jsxs("ul",{className:"mt-1 space-y-1",children:[u.jsx("li",{children:"• 10,000+ clients"}),u.jsx("li",{children:"• 500+ produits"}),u.jsx("li",{children:"• 50,000+ commandes"}),u.jsx("li",{children:"• 150,000+ lignes de commande"})]})]}),u.jsxs("div",{className:"bg-white p-3 rounded border",children:[u.jsx("strong",{children:"🎯 Cas d'usage :"}),u.jsxs("ul",{className:"mt-1 space-y-1",children:[u.jsx("li",{children:"• Analyses de ventes"}),u.jsx("li",{children:"• Segmentation client"}),u.jsx("li",{children:"• Gestion des stocks"}),u.jsx("li",{children:"• Reporting avancé"})]})]}),u.jsxs("div",{className:"bg-white p-3 rounded border",children:[u.jsx("strong",{children:"⚡ Concepts couverts :"}),u.jsxs("ul",{className:"mt-1 space-y-1",children:[u.jsx("li",{children:"• CTE récursives"}),u.jsx("li",{children:"• Window functions"}),u.jsx("li",{children:"• Jointures complexes"}),u.jsx("li",{children:"• Optimisation"})]})]})]})]}),u.jsx("div",{className:"grid gap-6",children:e.map(n=>{const r=n.icon;return u.jsxs("div",{className:`border-2 rounded-lg p-6 ${n.color}`,children:[u.jsxs("div",{className:"flex items-center mb-4",children:[u.jsx(r,{className:"w-6 h-6 mr-3"}),u.jsx("h3",{className:"text-xl font-bold text-gray-800",children:n.name})]}),u.jsx("div",{className:"overflow-x-auto",children:u.jsxs("table",{className:"w-full text-sm",children:[u.jsx("thead",{children:u.jsxs("tr",{className:"border-b border-gray-300",children:[u.jsx("th",{className:"text-left py-2 font-semibold",children:"Colonne"}),u.jsx("th",{className:"text-left py-2 font-semibold",children:"Type"}),u.jsx("th",{className:"text-left py-2 font-semibold",children:"Description"})]})}),u.jsx("tbody",{children:n.fields.map((s,l)=>u.jsxs("tr",{className:"border-b border-gray-200",children:[u.jsx("td",{className:"py-2 font-mono text-blue-700",children:s.name}),u.jsx("td",{className:"py-2 font-mono text-green-700",children:s.type}),u.jsx("td",{className:"py-2 text-gray-700",children:s.description})]},l))})]})})]},n.name)})}),u.jsxs("div",{className:"bg-gray-50 border border-gray-200 rounded-lg p-6",children:[u.jsxs("h3",{className:"text-lg font-semibold text-gray-800 mb-4 flex items-center",children:[u.jsx(mm,{className:"w-5 h-5 mr-2"}),"Relations entre les Tables"]}),u.jsx("div",{className:"grid gap-3",children:t.map((n,r)=>u.jsxs("div",{className:"flex items-center p-3 bg-white rounded border",children:[u.jsx("span",{className:"font-mono text-blue-600",children:n.from}),u.jsx("span",{className:"mx-3 text-gray-400",children:"→"}),u.jsx("span",{className:"font-mono text-green-600",children:n.to}),u.jsx("span",{className:"ml-4 text-gray-600 text-sm",children:n.description})]},r))})]}),u.jsxs("div",{className:"bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg",children:[u.jsxs("div",{className:"flex items-center mb-2",children:[u.jsx(tm,{className:"w-5 h-5 text-yellow-600 mr-2"}),u.jsx("h3",{className:"text-lg font-semibold text-yellow-800",children:"Données Temporelles"})]}),u.jsx("p",{className:"text-yellow-700 text-sm",children:"Les données couvrent la période 2022-2024 avec des patterns saisonniers réalistes. Parfait pour pratiquer les analyses temporelles, les comparaisons d'une année sur l'autre, et les calculs de tendances."})]})]})},Sm=({exercises:e,completedExercises:t,onExerciseSelect:n})=>{const r=o=>{switch(o){case"intermediate":return"bg-blue-100 text-blue-800 border-blue-200";case"advanced":return"bg-orange-100 text-orange-800 border-orange-200";case"expert":return"bg-red-100 text-red-800 border-red-200";default:return"bg-gray-100 text-gray-800 border-gray-200"}},s=o=>{switch(o){case"intermediate":return u.jsx(It,{className:"w-4 h-4"});case"advanced":return u.jsx(Nm,{className:"w-4 h-4"});case"expert":return u.jsx(Ki,{className:"w-4 h-4"});default:return u.jsx(It,{className:"w-4 h-4"})}},l=e.reduce((o,i)=>(o[i.category]||(o[i.category]=[]),o[i.category].push(i),o),{});return u.jsxs("div",{className:"space-y-8",children:[u.jsxs("div",{className:"text-center",children:[u.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-4",children:"Exercices SQL - Du Niveau Intermédiaire à Expert"}),u.jsx("p",{className:"text-gray-600 max-w-2xl mx-auto",children:'Chaque exercice est conçu pour vous faire progresser étape par étape. Les solutions incluent des explications détaillées sur le "pourquoi", le "comment" et le "quand".'})]}),Object.entries(l).map(([o,i])=>u.jsxs("div",{className:"bg-white border border-gray-200 rounded-lg overflow-hidden",children:[u.jsxs("div",{className:"bg-gray-50 px-6 py-4 border-b border-gray-200",children:[u.jsx("h3",{className:"text-lg font-semibold text-gray-800",children:o}),u.jsxs("p",{className:"text-sm text-gray-600 mt-1",children:[i.length," exercice",i.length>1?"s":""," •",i.filter(a=>t.has(a.id)).length," complété",i.filter(a=>t.has(a.id)).length>1?"s":""]})]}),u.jsx("div",{className:"divide-y divide-gray-200",children:i.map(a=>{const d=t.has(a.id);return u.jsx("div",{className:"p-6 hover:bg-gray-50 transition-colors cursor-pointer",onClick:()=>n(a),children:u.jsxs("div",{className:"flex items-start justify-between",children:[u.jsxs("div",{className:"flex-1",children:[u.jsxs("div",{className:"flex items-center mb-2",children:[u.jsx("h4",{className:"text-lg font-semibold text-gray-800 mr-3",children:a.title}),d&&u.jsx(Mo,{className:"w-5 h-5 text-green-500"})]}),u.jsx("p",{className:"text-gray-600 mb-3 line-clamp-2",children:a.description}),u.jsxs("div",{className:"flex items-center space-x-4 text-sm",children:[u.jsxs("span",{className:`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${r(a.difficulty)}`,children:[s(a.difficulty),u.jsx("span",{className:"ml-1 capitalize",children:a.difficulty})]}),u.jsxs("div",{className:"flex items-center text-gray-500",children:[u.jsx(_c,{className:"w-4 h-4 mr-1"}),u.jsx("span",{children:a.difficulty==="intermediate"?"15-20 min":a.difficulty==="advanced"?"25-35 min":"40-60 min"})]}),u.jsxs("div",{className:"flex flex-wrap gap-1",children:[a.concepts.slice(0,3).map((E,_)=>u.jsx("span",{className:"inline-block px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded",children:E},_)),a.concepts.length>3&&u.jsxs("span",{className:"inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded",children:["+",a.concepts.length-3]})]})]})]}),u.jsx("div",{className:"ml-4 flex items-center",children:u.jsxs("button",{className:"flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors",children:[u.jsx(Ec,{className:"w-4 h-4 mr-2"}),d?"Revoir":"Commencer"]})})]})},a.id)})})]},o)),u.jsx("div",{className:"bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6",children:u.jsxs("div",{className:"text-center",children:[u.jsx(Ki,{className:"w-8 h-8 text-yellow-500 mx-auto mb-3"}),u.jsx("h3",{className:"text-lg font-semibold text-gray-800 mb-2",children:"Progression Recommandée"}),u.jsxs("p",{className:"text-gray-600 text-sm max-w-2xl mx-auto",children:["Commencez par les exercices ",u.jsx("strong",{children:"intermédiaires"})," pour consolider vos bases, puis progressez vers les niveaux ",u.jsx("strong",{children:"avancés"})," et ",u.jsx("strong",{children:"experts"}),". Chaque exercice construit sur les concepts des précédents."]})]})})]})},ea=({code:e})=>{const t=n=>{const r=["SELECT","FROM","WHERE","JOIN","INNER","LEFT","RIGHT","CROSS","ON","GROUP BY","ORDER BY","HAVING","WITH","AS","CASE","WHEN","THEN","ELSE","END","AND","OR","NOT","IN","EXISTS","BETWEEN","LIKE","IS","NULL","ISNULL","COALESCE","COUNT","SUM","AVG","MAX","MIN","DISTINCT","UNION","ALL","ANY","SOME","INSERT","UPDATE","DELETE","CREATE","ALTER","DROP","TABLE","INDEX","VIEW","ROW_NUMBER","RANK","DENSE_RANK","LAG","LEAD","FIRST_VALUE","LAST_VALUE","OVER","PARTITION BY","ROWS","RANGE","PRECEDING","FOLLOWING","CURRENT ROW","UNBOUNDED","PERCENT_RANK","NTILE","RECURSIVE","CTE","WINDOW","EXTRACT","DATE_TRUNC","INTERVAL","CAST","CONVERT","SUBSTRING","CONCAT","ROUND","FLOOR","CEIL","ABS","POWER","SQRT","MOD","IF","IFNULL","NULLIF","GREATEST","LEAST"];let s=n;return r.forEach(l=>{const o=new RegExp(`\\b${l}\\b`,"gi");s=s.replace(o,`<span class="sql-keyword">${l.toUpperCase()}</span>`)}),s=s.replace(/'([^']*)'/g,`<span class="sql-string">'$1'</span>`),s=s.replace(/\b(\d+\.?\d*)\b/g,'<span class="sql-number">$1</span>'),s=s.replace(/--([^\n]*)/g,'<span class="sql-comment">--$1</span>'),s=s.replace(/\/\*([^*]|\*(?!\/))*\*\//g,'<span class="sql-comment">$&</span>'),s};return u.jsx("div",{className:"relative",children:u.jsx("pre",{className:"code-block",children:u.jsx("code",{dangerouslySetInnerHTML:{__html:t(e)}})})})},Cm=({exercise:e,onComplete:t,onBack:n})=>{const[r,s]=ie.useState(!1),[l,o]=ie.useState(!1),[i,a]=ie.useState(!1),[d,E]=ie.useState(!1),_=()=>{t(e.id),s(!0),o(!0)},f=g=>{switch(g){case"intermediate":return"bg-blue-100 text-blue-800 border-blue-200";case"advanced":return"bg-orange-100 text-orange-800 border-orange-200";case"expert":return"bg-red-100 text-red-800 border-red-200";default:return"bg-gray-100 text-gray-800 border-gray-200"}};return u.jsxs("div",{className:"space-y-6",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsxs("button",{onClick:n,className:"flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors",children:[u.jsx(Jp,{className:"w-4 h-4 mr-2"}),"Retour aux exercices"]}),u.jsxs("div",{className:"flex items-center space-x-3",children:[u.jsxs("span",{className:`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${f(e.difficulty)}`,children:[u.jsx(It,{className:"w-4 h-4 mr-1"}),e.difficulty]}),u.jsxs("div",{className:"flex items-center text-gray-500 text-sm",children:[u.jsx(_c,{className:"w-4 h-4 mr-1"}),e.difficulty==="intermediate"?"15-20 min":e.difficulty==="advanced"?"25-35 min":"40-60 min"]})]})]}),u.jsxs("div",{className:"bg-white border border-gray-200 rounded-lg p-6",children:[u.jsx("h1",{className:"text-2xl font-bold text-gray-800 mb-3",children:e.title}),u.jsx("p",{className:"text-gray-600 mb-4",children:e.description}),u.jsx("div",{className:"flex flex-wrap gap-2 mb-4",children:e.concepts.map((g,y)=>u.jsx("span",{className:"inline-block px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full",children:g},y))}),u.jsxs("div",{className:"flex items-center text-sm text-gray-500",children:[u.jsx(Xn,{className:"w-4 h-4 mr-1"}),u.jsxs("span",{children:["Tables utilisées: ",e.tables.join(", ")]})]})]}),u.jsxs("div",{className:"bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg p-6",children:[u.jsxs("h2",{className:"text-lg font-semibold text-yellow-800 mb-3 flex items-center",children:[u.jsx(It,{className:"w-5 h-5 mr-2"}),"Énoncé du Problème"]}),u.jsx("div",{className:"text-yellow-700 whitespace-pre-line",children:e.problem})]}),u.jsxs("div",{className:"bg-green-50 border-l-4 border-green-400 rounded-r-lg p-6",children:[u.jsx("h2",{className:"text-lg font-semibold text-green-800 mb-3",children:"Résultat Attendu"}),u.jsx("div",{className:"text-green-700 whitespace-pre-line text-sm font-mono bg-white p-4 rounded border",children:e.expectedResult})]}),u.jsxs("div",{className:"flex items-center justify-center space-x-4",children:[e.hints&&u.jsxs("button",{onClick:()=>a(!i),className:"flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors",children:[u.jsx(Qi,{className:"w-4 h-4 mr-2"}),i?"Masquer les Indices":"Voir les Indices"]}),e.stepByStep&&u.jsxs("button",{onClick:()=>E(!d),className:"flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors",children:[u.jsx($i,{className:"w-4 h-4 mr-2"}),d?"Masquer le Guide":"Guide Étape par Étape"]}),u.jsxs("button",{onClick:()=>s(!r),className:"flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors",children:[r?u.jsx(im,{className:"w-4 h-4 mr-2"}):u.jsx(um,{className:"w-4 h-4 mr-2"}),r?"Masquer la Solution":"Voir la Solution"]}),u.jsxs("button",{onClick:_,className:"flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors",children:[u.jsx(Mo,{className:"w-4 h-4 mr-2"}),"Marquer comme Complété"]})]}),i&&e.hints&&u.jsxs("div",{className:"bg-yellow-50 border border-yellow-200 rounded-lg p-6",children:[u.jsxs("h2",{className:"text-lg font-semibold text-yellow-800 mb-4 flex items-center",children:[u.jsx(Qi,{className:"w-5 h-5 mr-2"}),"Indices pour vous aider"]}),u.jsx("ul",{className:"space-y-2",children:e.hints.map((g,y)=>u.jsxs("li",{className:"flex items-start",children:[u.jsx("span",{className:"inline-block w-6 h-6 bg-yellow-200 text-yellow-800 rounded-full text-sm font-semibold flex items-center justify-center mr-3 mt-0.5",children:y+1}),u.jsx("span",{className:"text-yellow-700",children:g})]},y))})]}),d&&e.stepByStep&&u.jsxs("div",{className:"bg-purple-50 border border-purple-200 rounded-lg p-6",children:[u.jsxs("h2",{className:"text-lg font-semibold text-purple-800 mb-4 flex items-center",children:[u.jsx($i,{className:"w-5 h-5 mr-2"}),"Guide Étape par Étape"]}),u.jsx("div",{className:"space-y-6",children:e.stepByStep.map((g,y)=>u.jsxs("div",{className:"border-l-4 border-purple-300 pl-4",children:[u.jsxs("h3",{className:"font-semibold text-purple-700 mb-2",children:["Étape ",g.step,": ",g.title]}),u.jsx("p",{className:"text-purple-600 text-sm mb-3",children:g.explanation}),u.jsx(ea,{code:g.code})]},y))})]}),r&&u.jsxs("div",{className:"bg-white border border-gray-200 rounded-lg p-6",children:[u.jsxs("h2",{className:"text-lg font-semibold text-gray-800 mb-4 flex items-center",children:[u.jsx(Xn,{className:"w-5 h-5 mr-2"}),"Solution SQL"]}),u.jsx(ea,{code:e.solution})]}),(r||l)&&u.jsxs("div",{className:"bg-indigo-50 border border-indigo-200 rounded-lg p-6",children:[u.jsxs("h2",{className:"text-lg font-semibold text-indigo-800 mb-4 flex items-center",children:[u.jsx(dm,{className:"w-5 h-5 mr-2"}),"Explication Détaillée"]}),u.jsxs("div",{className:"space-y-6",children:[u.jsxs("div",{children:[u.jsx("h3",{className:"font-semibold text-indigo-700 mb-2",children:"🤔 Pourquoi cette approche ?"}),u.jsx("p",{className:"text-indigo-600 text-sm leading-relaxed",children:e.explanation.why})]}),u.jsxs("div",{children:[u.jsx("h3",{className:"font-semibold text-indigo-700 mb-2",children:"⚙️ Comment ça fonctionne ?"}),u.jsx("p",{className:"text-indigo-600 text-sm leading-relaxed",children:e.explanation.how})]}),u.jsxs("div",{children:[u.jsx("h3",{className:"font-semibold text-indigo-700 mb-2",children:"⏰ Quand utiliser cette technique ?"}),u.jsx("p",{className:"text-indigo-600 text-sm leading-relaxed",children:e.explanation.when})]}),e.explanation.alternatives&&u.jsxs("div",{children:[u.jsx("h3",{className:"font-semibold text-indigo-700 mb-2",children:"🔄 Approches alternatives"}),u.jsx("p",{className:"text-indigo-600 text-sm leading-relaxed",children:e.explanation.alternatives})]}),e.explanation.performance&&u.jsxs("div",{children:[u.jsx("h3",{className:"font-semibold text-indigo-700 mb-2",children:"⚡ Considérations de performance"}),u.jsx("p",{className:"text-indigo-600 text-sm leading-relaxed",children:e.explanation.performance})]})]})]})]})},ta=[{id:1,title:"Analyse des Ventes par Trimestre avec CTE",difficulty:"intermediate",category:"CTE et Agrégations",description:"Calculer les ventes trimestrielles et comparer avec le trimestre précédent en utilisant des CTE.",problem:`Vous devez analyser les performances de vente par trimestre pour l'année 2023.

Créez un rapport qui montre :
- Le chiffre d'affaires par trimestre
- Le nombre de commandes par trimestre  
- L'évolution par rapport au trimestre précédent (en %)
- Le panier moyen par trimestre

Utilisez des CTE pour structurer votre requête et faciliter la lecture.`,expectedResult:`trimestre | ca_trimestre | nb_commandes | evolution_pct | panier_moyen
----------|-------------|--------------|---------------|-------------
2023-Q1   | 245,680.50  | 1,234        | NULL          | 199.18
2023-Q2   | 289,450.75  | 1,456        | 17.82         | 198.80
2023-Q3   | 312,890.25  | 1,589        | 8.09          | 196.92
2023-Q4   | 398,120.80  | 1,987        | 27.25         | 200.36`,solution:`-- Solution avec CTE pour l'analyse trimestrielle
WITH ventes_trimestrielles AS (
  -- CTE 1: Agrégation des ventes par trimestre
  SELECT 
    EXTRACT(YEAR FROM order_date) || '-Q' || EXTRACT(QUARTER FROM order_date) as trimestre,
    SUM(total_amount) as ca_trimestre,
    COUNT(*) as nb_commandes,
    AVG(total_amount) as panier_moyen
  FROM orders 
  WHERE EXTRACT(YEAR FROM order_date) = 2023
    AND order_status != 'cancelled'
  GROUP BY EXTRACT(YEAR FROM order_date), EXTRACT(QUARTER FROM order_date)
),
evolution_trimestrielle AS (
  -- CTE 2: Calcul de l'évolution par rapport au trimestre précédent
  SELECT 
    trimestre,
    ca_trimestre,
    nb_commandes,
    panier_moyen,
    LAG(ca_trimestre) OVER (ORDER BY trimestre) as ca_trimestre_precedent
  FROM ventes_trimestrielles
)
-- Requête finale avec calcul de l'évolution
SELECT 
  trimestre,
  ROUND(ca_trimestre, 2) as ca_trimestre,
  nb_commandes,
  CASE 
    WHEN ca_trimestre_precedent IS NULL THEN NULL
    ELSE ROUND(((ca_trimestre - ca_trimestre_precedent) / ca_trimestre_precedent * 100), 2)
  END as evolution_pct,
  ROUND(panier_moyen, 2) as panier_moyen
FROM evolution_trimestrielle
ORDER BY trimestre;`,explanation:{why:"Les CTE permettent de décomposer une analyse complexe en étapes logiques. Ici, on sépare l'agrégation des données de base du calcul de l'évolution, ce qui rend le code plus lisible et maintenable.",how:"La première CTE agrège les ventes par trimestre, la seconde utilise LAG() pour récupérer la valeur du trimestre précédent, et la requête finale calcule le pourcentage d'évolution. EXTRACT() permet d'extraire l'année et le trimestre des dates.",when:"Utilisez cette approche quand vous devez faire des comparaisons temporelles (mois/trimestre/année précédent) ou quand votre logique métier nécessite plusieurs étapes de calcul. Les CTE sont parfaites pour les rapports de performance et les analyses de tendances.",alternatives:"On pourrait utiliser une sous-requête ou une vue temporaire, mais les CTE offrent une meilleure lisibilité. Pour de très gros volumes, considérez l'utilisation d'une table de faits pré-agrégée.",performance:"Les CTE sont généralement optimisées par le moteur SQL. Pour améliorer les performances, ajoutez des index sur order_date et order_status. Si cette requête est exécutée fréquemment, considérez la création d'une vue matérialisée."},concepts:["CTE","LAG","EXTRACT","Agrégations","Comparaisons temporelles"],tables:["orders"],hints:["Commencez par une CTE simple pour agréger les données par trimestre","Utilisez EXTRACT(QUARTER FROM date) pour obtenir le trimestre","LAG() permet de récupérer la valeur de la ligne précédente","N'oubliez pas de filtrer les commandes annulées"],stepByStep:[{step:1,title:"Créer la première CTE pour l'agrégation",code:`WITH ventes_trimestrielles AS (
  SELECT 
    EXTRACT(YEAR FROM order_date) || '-Q' || EXTRACT(QUARTER FROM order_date) as trimestre,
    SUM(total_amount) as ca_trimestre,
    COUNT(*) as nb_commandes,
    AVG(total_amount) as panier_moyen
  FROM orders 
  WHERE EXTRACT(YEAR FROM order_date) = 2023
    AND order_status != 'cancelled'
  GROUP BY EXTRACT(YEAR FROM order_date), EXTRACT(QUARTER FROM order_date)
)`,explanation:"Cette première CTE agrège les données par trimestre. On utilise EXTRACT() pour extraire l'année et le trimestre, puis on calcule les métriques de base."},{step:2,title:"Ajouter LAG() pour les comparaisons",code:`evolution_trimestrielle AS (
  SELECT 
    trimestre,
    ca_trimestre,
    nb_commandes,
    panier_moyen,
    LAG(ca_trimestre) OVER (ORDER BY trimestre) as ca_trimestre_precedent
  FROM ventes_trimestrielles
)`,explanation:"LAG() récupère la valeur du trimestre précédent. L'ORDER BY est crucial pour définir l'ordre de comparaison."},{step:3,title:"Calculer l'évolution en pourcentage",code:`SELECT 
  trimestre,
  ROUND(ca_trimestre, 2) as ca_trimestre,
  nb_commandes,
  CASE 
    WHEN ca_trimestre_precedent IS NULL THEN NULL
    ELSE ROUND(((ca_trimestre - ca_trimestre_precedent) / ca_trimestre_precedent * 100), 2)
  END as evolution_pct,
  ROUND(panier_moyen, 2) as panier_moyen
FROM evolution_trimestrielle`,explanation:"Le CASE WHEN gère le premier trimestre qui n'a pas de précédent. La formule calcule le pourcentage d'évolution standard."}]},{id:2,title:"Ranking et Fonctions de Fenêtrage Avancées",difficulty:"intermediate",category:"Fonctions de Fenêtrage",description:"Maîtriser ROW_NUMBER(), RANK(), DENSE_RANK(), NTILE() et les comparaisons avec LAG/LEAD.",problem:`Créez un rapport complet sur les performances des produits avec :

1. Classement des produits par CA (ROW_NUMBER, RANK, DENSE_RANK)
2. Répartition en quartiles avec NTILE(4)
3. Comparaison avec le produit précédent/suivant (LAG/LEAD)
4. Calcul des écarts de performance
5. Identification des produits "stars" (top 10%) et "dogs" (bottom 10%)

Analysez les données de 2023 et affichez les 20 premiers produits.`,expectedResult:`product_name     | ca_total  | rang_row | rang_rank | rang_dense | quartile | ca_precedent | ca_suivant | ecart_pct | segment
-----------------|-----------|----------|-----------|------------|----------|--------------|------------|-----------|----------
iPhone 14 Pro    | 89,450.30 | 1        | 1         | 1          | 1        | NULL         | 76,230.80  | NULL      | Star
MacBook Air      | 76,230.80 | 2        | 2         | 2          | 1        | 89,450.30    | 65,890.45  | -14.78    | Star
Samsung Galaxy   | 65,890.45 | 3        | 3         | 3          | 1        | 76,230.80    | 58,920.15  | -13.56    | Star`,solution:`-- Analyse complète avec toutes les fonctions de fenêtrage
WITH ca_produits AS (
  -- Étape 1: Calculer le CA par produit
  SELECT 
    p.product_id,
    p.product_name,
    p.category,
    SUM(oi.line_total) as ca_total,
    COUNT(DISTINCT o.order_id) as nb_commandes
  FROM products p
  INNER JOIN order_items oi ON p.product_id = oi.product_id
  INNER JOIN orders o ON oi.order_id = o.order_id
  WHERE EXTRACT(YEAR FROM o.order_date) = 2023
    AND o.order_status != 'cancelled'
  GROUP BY p.product_id, p.product_name, p.category
),
analyse_complete AS (
  -- Étape 2: Appliquer toutes les fonctions de fenêtrage
  SELECT 
    product_name,
    category,
    ca_total,
    -- Différents types de classement
    ROW_NUMBER() OVER (ORDER BY ca_total DESC) as rang_row,
    RANK() OVER (ORDER BY ca_total DESC) as rang_rank,
    DENSE_RANK() OVER (ORDER BY ca_total DESC) as rang_dense,
    -- Répartition en quartiles
    NTILE(4) OVER (ORDER BY ca_total DESC) as quartile,
    -- Comparaisons avec produits adjacents
    LAG(ca_total, 1) OVER (ORDER BY ca_total DESC) as ca_precedent,
    LEAD(ca_total, 1) OVER (ORDER BY ca_total DESC) as ca_suivant,
    -- Percentiles pour segmentation
    PERCENT_RANK() OVER (ORDER BY ca_total DESC) as percentile_rang,
    -- Statistiques globales
    COUNT(*) OVER () as total_produits
  FROM ca_produits
),
segmentation AS (
  -- Étape 3: Calculer les écarts et segments
  SELECT 
    *,
    -- Calcul de l'écart avec le produit précédent
    CASE 
      WHEN ca_precedent IS NULL THEN NULL
      ELSE ROUND(((ca_total - ca_precedent) / ca_precedent * 100), 2)
    END as ecart_pct,
    -- Segmentation des produits
    CASE 
      WHEN percentile_rang <= 0.10 THEN 'Star'
      WHEN percentile_rang <= 0.25 THEN 'High Performer'
      WHEN percentile_rang <= 0.75 THEN 'Average'
      WHEN percentile_rang <= 0.90 THEN 'Low Performer'
      ELSE 'Dog'
    END as segment
  FROM analyse_complete
)
-- Résultat final
SELECT 
  product_name,
  ROUND(ca_total, 2) as ca_total,
  rang_row,
  rang_rank,
  rang_dense,
  quartile,
  ROUND(COALESCE(ca_precedent, 0), 2) as ca_precedent,
  ROUND(COALESCE(ca_suivant, 0), 2) as ca_suivant,
  ecart_pct,
  segment
FROM segmentation
WHERE rang_row <= 20
ORDER BY rang_row;`,explanation:{why:"Les fonctions de fenêtrage permettent de faire des analyses sophistiquées sans sous-requêtes complexes. Chaque fonction a un usage spécifique : ROW_NUMBER pour un rang unique, RANK avec égalités et trous, DENSE_RANK sans trous, NTILE pour la répartition en groupes égaux.",how:"On utilise OVER() avec ORDER BY pour définir l'ordre de classement. LAG/LEAD permettent d'accéder aux valeurs des lignes précédentes/suivantes. PERCENT_RANK calcule la position relative (0 à 1) pour la segmentation.",when:"Utilisez ces fonctions pour tous les classements, analyses de performance, segmentation, et comparaisons. ROW_NUMBER pour pagination, RANK pour podiums avec égalités, NTILE pour répartir en groupes égaux, LAG/LEAD pour analyses temporelles.",alternatives:"Les sous-requêtes corrélées peuvent faire la même chose mais sont beaucoup moins performantes. Les jointures auto-référentielles sont possibles mais complexes.",performance:"Les fonctions de fenêtrage sont optimisées par le moteur SQL. Créez des index sur les colonnes de tri (ca_total). Pour de très gros volumes, limitez avec WHERE avant la fenêtre."},concepts:["ROW_NUMBER","RANK","DENSE_RANK","NTILE","LAG","LEAD","PERCENT_RANK","Segmentation"],tables:["products","order_items","orders"],hints:["ROW_NUMBER() donne toujours un rang unique, même en cas d'égalité","RANK() peut avoir des ex-aequo avec des trous dans la numérotation","DENSE_RANK() a des ex-aequo mais sans trous","NTILE(4) répartit en 4 groupes égaux (quartiles)","LAG(colonne, 1) récupère la valeur de la ligne précédente"],stepByStep:[{step:1,title:"Calculer le CA par produit",code:`WITH ca_produits AS (
  SELECT 
    p.product_id,
    p.product_name,
    p.category,
    SUM(oi.line_total) as ca_total,
    COUNT(DISTINCT o.order_id) as nb_commandes
  FROM products p
  INNER JOIN order_items oi ON p.product_id = oi.product_id
  INNER JOIN orders o ON oi.order_id = o.order_id
  WHERE EXTRACT(YEAR FROM o.order_date) = 2023
    AND o.order_status != 'cancelled'
  GROUP BY p.product_id, p.product_name, p.category
)`,explanation:"Première étape : agréger les données pour obtenir le CA total par produit. On joint les 3 tables nécessaires et on filtre sur 2023."},{step:2,title:"Appliquer les fonctions de classement",code:`SELECT 
  product_name,
  ca_total,
  ROW_NUMBER() OVER (ORDER BY ca_total DESC) as rang_row,
  RANK() OVER (ORDER BY ca_total DESC) as rang_rank,
  DENSE_RANK() OVER (ORDER BY ca_total DESC) as rang_dense,
  NTILE(4) OVER (ORDER BY ca_total DESC) as quartile`,explanation:"Les 4 fonctions de classement principales. Toutes utilisent ORDER BY ca_total DESC pour classer du plus grand au plus petit CA."},{step:3,title:"Ajouter les comparaisons LAG/LEAD",code:`LAG(ca_total, 1) OVER (ORDER BY ca_total DESC) as ca_precedent,
LEAD(ca_total, 1) OVER (ORDER BY ca_total DESC) as ca_suivant,
PERCENT_RANK() OVER (ORDER BY ca_total DESC) as percentile_rang`,explanation:"LAG récupère la valeur précédente, LEAD la suivante. PERCENT_RANK donne la position relative (0 à 1) pour la segmentation."},{step:4,title:"Calculer les écarts et segments",code:`CASE 
  WHEN ca_precedent IS NULL THEN NULL
  ELSE ROUND(((ca_total - ca_precedent) / ca_precedent * 100), 2)
END as ecart_pct,
CASE 
  WHEN percentile_rang <= 0.10 THEN 'Star'
  WHEN percentile_rang <= 0.25 THEN 'High Performer'
  ELSE 'Average'
END as segment`,explanation:"Calcul de l'écart en pourcentage avec le produit précédent et segmentation basée sur les percentiles."}]},{id:3,title:"Analyse Temporelle Avancée et Séries Chronologiques",difficulty:"advanced",category:"Gestion Avancée du Temps",description:"Maîtriser les fonctions de date, générer des séries temporelles, calculer des moyennes mobiles et analyser la saisonnalité.",problem:`Créez une analyse temporelle complète des ventes avec :

1. Génération d'une série temporelle complète (tous les jours de 2023)
2. Calcul des moyennes mobiles sur 7, 30 et 90 jours
3. Comparaison avec la même période l'année précédente (N-1)
4. Détection des pics et creux de vente (écart > 50% de la moyenne)
5. Analyse de la saisonnalité (par jour de la semaine et mois)
6. Calcul des délais moyens de livraison par mois

Incluez les jours sans vente (CA = 0) dans l'analyse.`,expectedResult:`date_vente | ca_jour | moy_mobile_7j | moy_mobile_30j | ca_n_minus_1 | evolution_n1 | jour_semaine | est_pic | est_creux | delai_moyen
-----------|---------|---------------|----------------|--------------|--------------|--------------|---------|-----------|-------------
2023-01-01 | 0.00    | 1,250.30      | 1,180.45       | 0.00         | 0.00         | Dimanche     | false   | true      | NULL
2023-01-02 | 2,450.80| 1,340.20      | 1,195.60       | 2,180.30     | 12.40        | Lundi        | true    | false     | 3.2
2023-01-03 | 1,890.45| 1,380.15      | 1,210.30       | 1,750.20     | 8.01         | Mardi        | false   | false     | 3.1`,solution:`-- Analyse temporelle complète avec séries chronologiques
WITH 
-- Étape 1: Générer une série temporelle complète pour 2023
serie_temporelle AS (
  SELECT 
    generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    )::date as date_analyse,
    EXTRACT(dow FROM generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    )) as jour_semaine_num,
    TO_CHAR(generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    ), 'Day') as jour_semaine,
    EXTRACT(month FROM generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    )) as mois
),
-- Étape 2: Agréger les ventes par jour
ventes_quotidiennes AS (
  SELECT 
    DATE(order_date) as date_vente,
    SUM(total_amount) as ca_jour,
    COUNT(*) as nb_commandes,
    AVG(EXTRACT(days FROM (delivery_date - order_date))) as delai_moyen_livraison
  FROM orders
  WHERE order_date >= '2023-01-01' 
    AND order_date < '2024-01-01'
    AND order_status != 'cancelled'
  GROUP BY DATE(order_date)
),
-- Étape 3: Joindre série temporelle avec ventes (inclut jours sans vente)
donnees_completes AS (
  SELECT 
    st.date_analyse,
    st.jour_semaine,
    st.jour_semaine_num,
    st.mois,
    COALESCE(vq.ca_jour, 0) as ca_jour,
    COALESCE(vq.nb_commandes, 0) as nb_commandes,
    vq.delai_moyen_livraison
  FROM serie_temporelle st
  LEFT JOIN ventes_quotidiennes vq ON st.date_analyse = vq.date_vente
),
-- Étape 4: Calculer les moyennes mobiles
moyennes_mobiles AS (
  SELECT 
    *,
    -- Moyennes mobiles sur différentes périodes
    AVG(ca_jour) OVER (
      ORDER BY date_analyse 
      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) as moy_mobile_7j,
    AVG(ca_jour) OVER (
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    ) as moy_mobile_30j,
    AVG(ca_jour) OVER (
      ORDER BY date_analyse 
      ROWS BETWEEN 89 PRECEDING AND CURRENT ROW
    ) as moy_mobile_90j,
    -- Médiane mobile pour comparaison
    PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY ca_jour) OVER (
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    ) as mediane_mobile_30j
  FROM donnees_completes
),
-- Étape 5: Ajouter les données N-1 (année précédente)
avec_comparaison_n1 AS (
  SELECT 
    mm.*,
    -- Récupérer les données de l'année précédente (même jour)
    LAG(ca_jour, 365) OVER (ORDER BY date_analyse) as ca_n_minus_1,
    LAG(moy_mobile_30j, 365) OVER (ORDER BY date_analyse) as moy_mobile_30j_n1
  FROM moyennes_mobiles mm
),
-- Étape 6: Calculer les indicateurs d'anomalie et saisonnalité
analyse_finale AS (
  SELECT 
    *,
    -- Évolution par rapport à N-1
    CASE 
      WHEN ca_n_minus_1 IS NULL OR ca_n_minus_1 = 0 THEN NULL
      ELSE ROUND(((ca_jour - ca_n_minus_1) / ca_n_minus_1 * 100), 2)
    END as evolution_n1,
    -- Détection des pics et creux
    CASE 
      WHEN ca_jour > (moy_mobile_30j * 1.5) THEN true
      ELSE false
    END as est_pic,
    CASE 
      WHEN ca_jour < (moy_mobile_30j * 0.5) AND moy_mobile_30j > 0 THEN true
      ELSE false
    END as est_creux,
    -- Score de saisonnalité (écart à la moyenne du jour de la semaine)
    ca_jour - AVG(ca_jour) OVER (PARTITION BY jour_semaine_num) as ecart_saisonnier_jour,
    ca_jour - AVG(ca_jour) OVER (PARTITION BY mois) as ecart_saisonnier_mois
  FROM avec_comparaison_n1
)
-- Résultat final avec les 30 premiers jours
SELECT 
  date_analyse as date_vente,
  ROUND(ca_jour, 2) as ca_jour,
  ROUND(moy_mobile_7j, 2) as moy_mobile_7j,
  ROUND(moy_mobile_30j, 2) as moy_mobile_30j,
  ROUND(COALESCE(ca_n_minus_1, 0), 2) as ca_n_minus_1,
  COALESCE(evolution_n1, 0) as evolution_n1,
  TRIM(jour_semaine) as jour_semaine,
  est_pic,
  est_creux,
  ROUND(delai_moyen_livraison, 1) as delai_moyen
FROM analyse_finale
WHERE date_analyse <= '2023-01-30'  -- Limiter l'affichage
ORDER BY date_analyse;`,explanation:{why:"L'analyse temporelle avancée est cruciale en BI pour comprendre les tendances, la saisonnalité et détecter les anomalies. Les séries temporelles complètes évitent les biais dus aux jours manquants, et les moyennes mobiles lissent les variations pour révéler les tendances sous-jacentes.",how:"generate_series() crée une série temporelle complète. LEFT JOIN préserve tous les jours même sans vente. Les moyennes mobiles utilisent ROWS BETWEEN pour définir la fenêtre glissante. LAG avec un décalage de 365 jours permet la comparaison N-1.",when:"Utilisez cette approche pour l'analyse de performance temporelle, la détection d'anomalies, la prévision de tendances, l'analyse de saisonnalité, et le reporting exécutif. Essentiel pour les dashboards de vente et les KPI temporels.",alternatives:"On pourrait utiliser des tables de calendrier pré-construites, ou faire des requêtes séparées par période, mais c'est moins efficace. Les outils de BI peuvent aussi faire ces calculs, mais SQL offre plus de flexibilité.",performance:"generate_series() peut être coûteux sur de longues périodes. Créez des index sur order_date et utilisez des tables de faits pré-agrégées pour de gros volumes. Les moyennes mobiles sont calculées efficacement par les window functions."},concepts:["generate_series","Séries temporelles","Moyennes mobiles","LAG","PERCENTILE_CONT","Détection d'anomalies","Analyse saisonnière"],tables:["orders"],hints:["generate_series() crée une série de dates continues","LEFT JOIN préserve tous les jours même sans vente","ROWS BETWEEN définit la fenêtre pour les moyennes mobiles","LAG(colonne, 365) récupère la valeur d'il y a 365 jours","COALESCE remplace les NULL par 0 pour les jours sans vente"],stepByStep:[{step:1,title:"Générer la série temporelle complète",code:`WITH serie_temporelle AS (
  SELECT 
    generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    )::date as date_analyse,
    EXTRACT(dow FROM ...) as jour_semaine_num,
    TO_CHAR(..., 'Day') as jour_semaine
)`,explanation:"generate_series() crée tous les jours de 2023. On extrait aussi le jour de la semaine pour l'analyse saisonnière."},{step:2,title:"Agréger les ventes par jour",code:`ventes_quotidiennes AS (
  SELECT 
    DATE(order_date) as date_vente,
    SUM(total_amount) as ca_jour,
    COUNT(*) as nb_commandes,
    AVG(EXTRACT(days FROM (delivery_date - order_date))) as delai_moyen_livraison
  FROM orders
  WHERE order_date >= '2023-01-01' 
  GROUP BY DATE(order_date)
)`,explanation:"Agrégation classique par jour. On calcule aussi le délai moyen de livraison avec EXTRACT(days FROM interval)."},{step:3,title:"Joindre avec LEFT JOIN pour inclure tous les jours",code:`donnees_completes AS (
  SELECT 
    st.date_analyse,
    st.jour_semaine,
    COALESCE(vq.ca_jour, 0) as ca_jour,
    COALESCE(vq.nb_commandes, 0) as nb_commandes
  FROM serie_temporelle st
  LEFT JOIN ventes_quotidiennes vq ON st.date_analyse = vq.date_vente
)`,explanation:"LEFT JOIN préserve tous les jours. COALESCE remplace les NULL par 0 pour les jours sans vente."},{step:4,title:"Calculer les moyennes mobiles",code:`AVG(ca_jour) OVER (
  ORDER BY date_analyse 
  ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
) as moy_mobile_7j,
AVG(ca_jour) OVER (
  ORDER BY date_analyse 
  ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
) as moy_mobile_30j`,explanation:"ROWS BETWEEN définit la fenêtre glissante. 6 PRECEDING + CURRENT ROW = 7 jours au total."},{step:5,title:"Ajouter la comparaison N-1",code:"LAG(ca_jour, 365) OVER (ORDER BY date_analyse) as ca_n_minus_1",explanation:"LAG avec 365 jours de décalage récupère la valeur du même jour l'année précédente."}]},{id:4,title:"Agrégations Complexes : ROLLUP, CUBE et GROUPING SETS",difficulty:"advanced",category:"Agrégations Complexes",description:"Maîtriser les agrégations multi-dimensionnelles avec ROLLUP, CUBE, GROUPING SETS et les agrégations conditionnelles.",problem:`Créez un rapport de ventes multi-dimensionnel avec :

1. Analyse par région, catégorie et mois avec ROLLUP
2. Analyse croisée complète avec CUBE  
3. Agrégations personnalisées avec GROUPING SETS
4. Agrégations conditionnelles (ventes par segment client)
5. Calcul des pourcentages par rapport aux totaux
6. Identification des lignes de sous-totaux avec GROUPING()

Le rapport doit inclure :
- Ventes par région/catégorie/mois
- Sous-totaux par région et catégorie
- Grand total général
- Pourcentages de contribution`,expectedResult:`region | category    | mois | ca_total  | nb_commandes | pct_total | est_sous_total | niveau_agregation
-------|-------------|------|-----------|--------------|-----------|----------------|------------------
Nord   | Electronics | 1    | 45,230.80 | 234          | 2.1%      | false          | Détail
Nord   | Electronics | NULL | 156,890.45| 892          | 7.3%      | true           | Sous-total catégorie
Nord   | NULL        | NULL | 298,450.30| 1,567        | 13.9%     | true           | Sous-total région
NULL   | NULL        | NULL | 2,145,678 | 12,456       | 100.0%    | true           | Grand total`,solution:`-- Agrégations complexes avec ROLLUP, CUBE et GROUPING SETS
WITH donnees_base AS (
  -- Étape 1: Préparer les données de base avec segmentation client
  SELECT 
    CASE 
      WHEN c.city IN ('Paris', 'Lyon', 'Lille') THEN 'Nord'
      WHEN c.city IN ('Marseille', 'Nice', 'Toulouse') THEN 'Sud'
      WHEN c.city IN ('Strasbourg', 'Nancy', 'Metz') THEN 'Est'
      ELSE 'Ouest'
    END as region,
    p.category,
    EXTRACT(MONTH FROM o.order_date) as mois,
    c.customer_segment,
    o.total_amount,
    o.order_id,
    -- Calculs pour agrégations conditionnelles
    CASE WHEN c.customer_segment = 'VIP' THEN o.total_amount ELSE 0 END as ca_vip,
    CASE WHEN c.customer_segment = 'Premium' THEN o.total_amount ELSE 0 END as ca_premium,
    CASE WHEN c.customer_segment = 'Standard' THEN o.total_amount ELSE 0 END as ca_standard
  FROM orders o
  INNER JOIN customers c ON o.customer_id = c.customer_id
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  INNER JOIN products p ON oi.product_id = p.product_id
  WHERE EXTRACT(YEAR FROM o.order_date) = 2023
    AND o.order_status != 'cancelled'
),
-- Étape 2: Agrégations avec ROLLUP (hiérarchique)
agregations_rollup AS (
  SELECT 
    region,
    category,
    mois,
    SUM(total_amount) as ca_total,
    COUNT(DISTINCT order_id) as nb_commandes,
    AVG(total_amount) as panier_moyen,
    -- Agrégations conditionnelles par segment
    SUM(ca_vip) as ca_vip,
    SUM(ca_premium) as ca_premium,
    SUM(ca_standard) as ca_standard,
    -- Indicateurs de niveau d'agrégation
    GROUPING(region) as grouping_region,
    GROUPING(category) as grouping_category,
    GROUPING(mois) as grouping_mois,
    -- Niveau d'agrégation combiné
    GROUPING(region, category, mois) as niveau_grouping
  FROM donnees_base
  GROUP BY ROLLUP(region, category, mois)
),
-- Étape 3: Agrégations avec CUBE (toutes les combinaisons)
agregations_cube AS (
  SELECT 
    region,
    category,
    mois,
    SUM(total_amount) as ca_total,
    COUNT(DISTINCT order_id) as nb_commandes,
    GROUPING(region, category, mois) as niveau_grouping,
    'CUBE' as type_agregation
  FROM donnees_base
  GROUP BY CUBE(region, category, mois)
),
-- Étape 4: Agrégations personnalisées avec GROUPING SETS
agregations_custom AS (
  SELECT 
    region,
    category,
    mois,
    customer_segment,
    SUM(total_amount) as ca_total,
    COUNT(DISTINCT order_id) as nb_commandes,
    'GROUPING_SETS' as type_agregation
  FROM donnees_base
  GROUP BY GROUPING SETS (
    (region, category),           -- Par région et catégorie
    (region, customer_segment),   -- Par région et segment client
    (category, mois),            -- Par catégorie et mois
    (customer_segment),          -- Par segment client seulement
    ()                          -- Grand total
  )
),
-- Étape 5: Calcul des pourcentages et classification des lignes
resultats_avec_pourcentages AS (
  SELECT 
    region,
    category,
    mois,
    ca_total,
    nb_commandes,
    ROUND(panier_moyen, 2) as panier_moyen,
    ca_vip,
    ca_premium,
    ca_standard,
    grouping_region,
    grouping_category,
    grouping_mois,
    niveau_grouping,
    -- Calcul du pourcentage par rapport au grand total
    ROUND(
      ca_total * 100.0 / SUM(CASE WHEN niveau_grouping = 7 THEN ca_total END) OVER (), 
      2
    ) as pct_total,
    -- Classification du type de ligne
    CASE 
      WHEN niveau_grouping = 0 THEN 'Détail'
      WHEN niveau_grouping = 1 THEN 'Sous-total mois'
      WHEN niveau_grouping = 3 THEN 'Sous-total catégorie'
      WHEN niveau_grouping = 4 THEN 'Sous-total région'
      WHEN niveau_grouping = 7 THEN 'Grand total'
      ELSE 'Autre agrégation'
    END as niveau_agregation,
    -- Indicateur de sous-total
    CASE WHEN niveau_grouping > 0 THEN true ELSE false END as est_sous_total
  FROM agregations_rollup
)
-- Résultat final ordonné logiquement
SELECT 
  COALESCE(region, 'TOTAL') as region,
  COALESCE(category, 'TOTAL') as category,
  COALESCE(mois::text, 'TOTAL') as mois,
  ROUND(ca_total, 2) as ca_total,
  nb_commandes,
  pct_total || '%' as pct_total,
  est_sous_total,
  niveau_agregation,
  -- Détail des segments (seulement pour les lignes de détail)
  CASE 
    WHEN NOT est_sous_total THEN 
      'VIP: ' || ROUND(ca_vip, 0) || ' | Premium: ' || ROUND(ca_premium, 0) || ' | Standard: ' || ROUND(ca_standard, 0)
    ELSE NULL
  END as repartition_segments
FROM resultats_avec_pourcentages
WHERE ca_total > 1000  -- Filtrer les petites valeurs pour la lisibilité
ORDER BY 
  COALESCE(region, 'ZZZZ'),  -- Les totaux à la fin
  COALESCE(category, 'ZZZZ'),
  COALESCE(mois, 999),
  niveau_grouping
LIMIT 50;`,explanation:{why:"ROLLUP, CUBE et GROUPING SETS permettent de créer des rapports multi-dimensionnels sophistiqués en une seule requête. C'est essentiel pour les tableaux de bord exécutifs et les analyses OLAP. Ces fonctions évitent de faire plusieurs requêtes et garantissent la cohérence des totaux.",how:"ROLLUP crée une hiérarchie de sous-totaux (région → catégorie → mois). CUBE génère toutes les combinaisons possibles. GROUPING SETS permet de choisir exactement quelles agrégations faire. GROUPING() identifie les lignes agrégées.",when:"Utilisez ROLLUP pour des hiérarchies naturelles (géographie, temps, organisation). CUBE pour l'analyse exploratoire multi-dimensionnelle. GROUPING SETS pour des besoins spécifiques. Parfait pour les rapports financiers, tableaux de bord, et analyses de performance.",alternatives:"On pourrait faire plusieurs requêtes avec UNION ALL, mais c'est moins performant et plus complexe. Les outils OLAP font cela automatiquement, mais SQL offre plus de contrôle.",performance:"Ces opérations peuvent être coûteuses sur de gros volumes. Créez des index sur les colonnes de groupement. Considérez des tables de faits pré-agrégées ou des vues matérialisées pour les rapports fréquents."},concepts:["ROLLUP","CUBE","GROUPING SETS","GROUPING","Agrégations conditionnelles","OLAP","Rapports multi-dimensionnels"],tables:["orders","customers","order_items","products"],hints:["ROLLUP(A,B,C) crée les groupements (A,B,C), (A,B), (A), ()","CUBE(A,B,C) crée toutes les 8 combinaisons possibles","GROUPING(colonne) retourne 1 si la colonne est agrégée, 0 sinon","GROUPING SETS permet de spécifier exactement quels groupements faire","Utilisez COALESCE pour remplacer les NULL par 'TOTAL'"],stepByStep:[{step:1,title:"Préparer les données avec segmentation",code:`WITH donnees_base AS (
  SELECT 
    CASE 
      WHEN c.city IN ('Paris', 'Lyon', 'Lille') THEN 'Nord'
      WHEN c.city IN ('Marseille', 'Nice', 'Toulouse') THEN 'Sud'
      ELSE 'Ouest'
    END as region,
    p.category,
    EXTRACT(MONTH FROM o.order_date) as mois,
    c.customer_segment,
    o.total_amount,
    CASE WHEN c.customer_segment = 'VIP' THEN o.total_amount ELSE 0 END as ca_vip
  FROM orders o
  INNER JOIN customers c ON o.customer_id = c.customer_id
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  INNER JOIN products p ON oi.product_id = p.product_id
)`,explanation:"Préparation des données avec création des dimensions (région) et calculs conditionnels pour les segments."},{step:2,title:"Appliquer ROLLUP pour la hiérarchie",code:`SELECT 
  region,
  category,
  mois,
  SUM(total_amount) as ca_total,
  COUNT(DISTINCT order_id) as nb_commandes,
  GROUPING(region) as grouping_region,
  GROUPING(category) as grouping_category,
  GROUPING(mois) as grouping_mois
FROM donnees_base
GROUP BY ROLLUP(region, category, mois)`,explanation:"ROLLUP crée automatiquement tous les niveaux de sous-totaux. GROUPING() identifie quelles colonnes sont agrégées."},{step:3,title:"Utiliser GROUPING pour classifier les lignes",code:`CASE 
  WHEN GROUPING(region, category, mois) = 0 THEN 'Détail'
  WHEN GROUPING(region, category, mois) = 1 THEN 'Sous-total mois'
  WHEN GROUPING(region, category, mois) = 3 THEN 'Sous-total catégorie'
  WHEN GROUPING(region, category, mois) = 7 THEN 'Grand total'
END as niveau_agregation`,explanation:"GROUPING() avec plusieurs colonnes retourne un nombre binaire. 0 = détail, 7 = tout agrégé."},{step:4,title:"Calculer les pourcentages",code:`ROUND(
  ca_total * 100.0 / SUM(CASE WHEN niveau_grouping = 7 THEN ca_total END) OVER (), 
  2
) as pct_total`,explanation:"Calcul du pourcentage par rapport au grand total (niveau_grouping = 7). La window function récupère le total général."}]},{id:5,title:"CTE Récursives : Hiérarchies et Graphes Complexes",difficulty:"expert",category:"CTE Récursives Avancées",description:"Maîtriser les CTE récursives pour naviguer dans des hiérarchies complexes, calculer des chemins et analyser des graphes.",problem:`Créez un système d'analyse hiérarchique avancé pour une structure organisationnelle avec :

1. Navigation dans la hiérarchie (ascendante et descendante)
2. Calcul des niveaux hiérarchiques et des chemins complets
3. Agrégation des métriques par branche (CA, nombre d'employés)
4. Détection des cycles dans la hiérarchie
5. Calcul de la distance entre deux nœuds quelconques
6. Analyse des spans de contrôle (nombre de subordonnés directs/indirects)

Structure : Directeur → Managers → Team Leaders → Employés
Chaque niveau a des objectifs de vente et des performances réelles.`,expectedResult:`employe_nom    | niveau | chemin_complet           | nb_subordonnes | ca_branche | objectif_branche | performance | span_controle
---------------|--------|--------------------------|----------------|------------|------------------|-------------|---------------
Jean Directeur | 0      | Jean Directeur           | 45             | 2,450,000  | 2,200,000        | 111.4%      | 3 directs, 45 total
Marie Manager  | 1      | Jean Directeur > Marie   | 12             | 890,000    | 800,000          | 111.3%      | 4 directs, 12 total
Paul TeamLead  | 2      | Jean > Marie > Paul      | 3              | 245,000    | 220,000          | 111.4%      | 3 directs, 3 total`,solution:`-- CTE Récursives pour analyse hiérarchique complexe
WITH RECURSIVE
-- Étape 1: Structure hiérarchique avec données métier
hierarchie_employes AS (
  -- Cas de base : les racines (directeurs sans manager)
  SELECT 
    e.employee_id,
    e.employee_name,
    e.manager_id,
    e.position,
    e.sales_target,
    e.actual_sales,
    0 as niveau,
    e.employee_name as chemin_complet,
    ARRAY[e.employee_id] as chemin_ids,
    e.employee_id as racine_id
  FROM employees e
  WHERE e.manager_id IS NULL
  
  UNION ALL
  
  -- Cas récursif : les subordonnés
  SELECT 
    e.employee_id,
    e.employee_name,
    e.manager_id,
    e.position,
    e.sales_target,
    e.actual_sales,
    h.niveau + 1,
    h.chemin_complet || ' > ' || e.employee_name,
    h.chemin_ids || e.employee_id,
    h.racine_id
  FROM employees e
  INNER JOIN hierarchie_employes h ON e.manager_id = h.employee_id
  -- Protection contre les cycles
  WHERE NOT (e.employee_id = ANY(h.chemin_ids))
),
-- Étape 2: Calcul des métriques par branche (bottom-up)
metriques_branche AS (
  SELECT 
    h.employee_id,
    h.employee_name,
    h.niveau,
    h.chemin_complet,
    h.sales_target,
    h.actual_sales,
    -- Agrégation récursive des subordonnés
    (
      WITH RECURSIVE sous_arbre AS (
        SELECT employee_id, sales_target, actual_sales
        FROM hierarchie_employes 
        WHERE employee_id = h.employee_id
        
        UNION ALL
        
        SELECT he.employee_id, he.sales_target, he.actual_sales
        FROM hierarchie_employes he
        INNER JOIN sous_arbre sa ON he.manager_id = sa.employee_id
      )
      SELECT 
        COUNT(*) - 1 as nb_subordonnes,  -- -1 pour exclure l'employé lui-même
        SUM(sales_target) as objectif_branche,
        SUM(actual_sales) as ca_branche
      FROM sous_arbre
    ) as metriques_sous_arbre
  FROM hierarchie_employes h
),
-- Étape 3: Calcul des spans de contrôle
spans_controle AS (
  SELECT 
    h.employee_id,
    h.employee_name,
    -- Subordonnés directs
    COUNT(sub_direct.employee_id) as subordonnes_directs,
    -- Subordonnés indirects (via CTE récursive)
    (
      WITH RECURSIVE tous_subordonnes AS (
        SELECT employee_id, manager_id, 0 as distance
        FROM hierarchie_employes 
        WHERE manager_id = h.employee_id
        
        UNION ALL
        
        SELECT he.employee_id, he.manager_id, ts.distance + 1
        FROM hierarchie_employes he
        INNER JOIN tous_subordonnes ts ON he.manager_id = ts.employee_id
        WHERE ts.distance < 10  -- Limite de sécurité
      )
      SELECT COUNT(*) FROM tous_subordonnes
    ) as subordonnes_totaux
  FROM hierarchie_employes h
  LEFT JOIN hierarchie_employes sub_direct ON sub_direct.manager_id = h.employee_id
  GROUP BY h.employee_id, h.employee_name
),
-- Étape 4: Détection des cycles et validation
validation_hierarchie AS (
  SELECT 
    employee_id,
    employee_name,
    CASE 
      WHEN array_length(chemin_ids, 1) != niveau + 1 THEN 'Cycle détecté'
      WHEN niveau > 10 THEN 'Hiérarchie trop profonde'
      ELSE 'OK'
    END as statut_validation,
    chemin_ids
  FROM hierarchie_employes
),
-- Étape 5: Calcul des distances entre nœuds
distances_hierarchiques AS (
  SELECT 
    h1.employee_id as employe_1,
    h1.employee_name as nom_1,
    h2.employee_id as employe_2,
    h2.employee_name as nom_2,
    -- Distance hiérarchique (via ancêtre commun)
    CASE 
      WHEN h1.employee_id = h2.employee_id THEN 0
      WHEN h1.racine_id != h2.racine_id THEN NULL  -- Pas dans la même hiérarchie
      ELSE 
        -- Calcul de la distance via l'ancêtre commun le plus proche
        (h1.niveau - (
          SELECT MAX(niveau) 
          FROM hierarchie_employes h_common
          WHERE h_common.employee_id = ANY(h1.chemin_ids)
            AND h_common.employee_id = ANY(h2.chemin_ids)
        )) + 
        (h2.niveau - (
          SELECT MAX(niveau) 
          FROM hierarchie_employes h_common
          WHERE h_common.employee_id = ANY(h1.chemin_ids)
            AND h_common.employee_id = ANY(h2.chemin_ids)
        ))
    END as distance_hierarchique
  FROM hierarchie_employes h1
  CROSS JOIN hierarchie_employes h2
  WHERE h1.employee_id < h2.employee_id  -- Éviter les doublons
),
-- Étape 6: Résultat final avec toutes les métriques
resultat_final AS (
  SELECT 
    h.employee_name as employe_nom,
    h.niveau,
    h.chemin_complet,
    (mb.metriques_sous_arbre).nb_subordonnes,
    ROUND((mb.metriques_sous_arbre).ca_branche, 0) as ca_branche,
    ROUND((mb.metriques_sous_arbre).objectif_branche, 0) as objectif_branche,
    ROUND(
      CASE 
        WHEN (mb.metriques_sous_arbre).objectif_branche > 0 
        THEN ((mb.metriques_sous_arbre).ca_branche * 100.0 / (mb.metriques_sous_arbre).objectif_branche)
        ELSE 0 
      END, 1
    ) || '%' as performance,
    sc.subordonnes_directs || ' directs, ' || sc.subordonnes_totaux || ' total' as span_controle,
    v.statut_validation
  FROM hierarchie_employes h
  LEFT JOIN metriques_branche mb ON h.employee_id = mb.employee_id
  LEFT JOIN spans_controle sc ON h.employee_id = sc.employee_id
  LEFT JOIN validation_hierarchie v ON h.employee_id = v.employee_id
)
-- Affichage des résultats principaux
SELECT 
  employe_nom,
  niveau,
  CASE 
    WHEN LENGTH(chemin_complet) > 30 
    THEN LEFT(chemin_complet, 27) || '...'
    ELSE chemin_complet
  END as chemin_complet,
  nb_subordonnes,
  ca_branche,
  objectif_branche,
  performance,
  span_controle
FROM resultat_final
WHERE statut_validation = 'OK'
  AND niveau <= 3  -- Limiter aux 4 premiers niveaux
ORDER BY niveau, ca_branche DESC
LIMIT 20;`,explanation:{why:"Les CTE récursives sont essentielles pour naviguer dans des structures hiérarchiques complexes (organigrammes, catégories produits, territoires). Elles permettent de calculer des métriques agrégées par branche, de détecter les anomalies, et d'analyser les relations hiérarchiques en une seule requête.",how:"La CTE récursive commence par les racines (cas de base), puis navigue récursivement vers les feuilles. On utilise des ARRAY pour traquer les chemins et détecter les cycles. Les sous-requêtes récursives imbriquées calculent les métriques par branche. La protection anti-cycle utilise NOT (id = ANY(chemin_ids)).",when:"Utilisez cette approche pour les organigrammes, structures de coûts, catégories produits, territoires de vente, arbres de décision, et toute structure hiérarchique. Essentiel pour les rapports RH, analyses de performance par équipe, et dashboards managériaux.",alternatives:"On pourrait utiliser des requêtes itératives avec des tables temporaires, ou des procédures stockées, mais c'est plus complexe. Certains SGBD ont des extensions spécifiques (CONNECT BY en Oracle), mais les CTE récursives sont standard SQL.",performance:"Les CTE récursives peuvent être coûteuses sur de grandes hiérarchies. Limitez la profondeur avec une condition de sécurité. Créez des index sur manager_id et employee_id. Pour des hiérarchies très larges, considérez des modèles pré-calculés (nested sets, materialized path)."},concepts:["CTE récursives","Hiérarchies","Détection de cycles","Agrégations récursives","Chemins hiérarchiques","Spans de contrôle"],tables:["employees"],hints:["Le cas de base sélectionne les racines (manager_id IS NULL)","Le cas récursif joint avec la CTE elle-même","Utilisez ARRAY pour traquer les chemins et détecter les cycles","Limitez la profondeur pour éviter les boucles infinies","Les sous-requêtes récursives permettent les calculs par branche"],stepByStep:[{step:1,title:"Définir le cas de base (racines)",code:`hierarchie_employes AS (
  SELECT 
    e.employee_id,
    e.employee_name,
    e.manager_id,
    0 as niveau,
    e.employee_name as chemin_complet,
    ARRAY[e.employee_id] as chemin_ids
  FROM employees e
  WHERE e.manager_id IS NULL`,explanation:"Le cas de base sélectionne les employés sans manager (directeurs). On initialise le niveau à 0 et le chemin avec l'ID de l'employé."},{step:2,title:"Définir le cas récursif",code:`UNION ALL
  
  SELECT 
    e.employee_id,
    e.employee_name,
    e.manager_id,
    h.niveau + 1,
    h.chemin_complet || ' > ' || e.employee_name,
    h.chemin_ids || e.employee_id
  FROM employees e
  INNER JOIN hierarchie_employes h ON e.manager_id = h.employee_id
  WHERE NOT (e.employee_id = ANY(h.chemin_ids))`,explanation:"Le cas récursif joint les employés avec leurs managers déjà traités. La condition WHERE évite les cycles en vérifiant que l'ID n'est pas déjà dans le chemin."},{step:3,title:"Calculer les métriques par branche",code:`(
  WITH RECURSIVE sous_arbre AS (
    SELECT employee_id, sales_target, actual_sales
    FROM hierarchie_employes 
    WHERE employee_id = h.employee_id
    
    UNION ALL
    
    SELECT he.employee_id, he.sales_target, he.actual_sales
    FROM hierarchie_employes he
    INNER JOIN sous_arbre sa ON he.manager_id = sa.employee_id
  )
  SELECT COUNT(*) - 1, SUM(sales_target), SUM(actual_sales)
  FROM sous_arbre
) as metriques_sous_arbre`,explanation:"Une CTE récursive imbriquée calcule les métriques pour toute la branche sous un employé. COUNT(*) - 1 exclut l'employé lui-même du décompte des subordonnés."}]},{id:6,title:"Optimisation Avancée et Analyse de Performance",difficulty:"expert",category:"Optimisation et Performance",description:"Maîtriser l'optimisation de requêtes complexes, l'analyse de plans d'exécution, et les techniques avancées de performance.",problem:`Optimisez cette requête lente qui analyse les performances de vente :

REQUÊTE ORIGINALE (>30 secondes) :
\`\`\`sql
SELECT DISTINCT
    c.customer_name, c.email, c.city,
    (SELECT COUNT(*) FROM orders o2 WHERE o2.customer_id = c.customer_id) as total_orders,
    (SELECT SUM(total_amount) FROM orders o3 WHERE o3.customer_id = c.customer_id) as total_spent,
    (SELECT AVG(rating) FROM reviews r WHERE r.customer_id = c.customer_id) as avg_rating,
    p.product_name, p.category, oi.quantity, oi.unit_price,
    (SELECT COUNT(*) FROM orders o4 WHERE o4.customer_id = c.customer_id AND o4.order_date >= CURRENT_DATE - INTERVAL '90 days') as recent_orders
FROM customers c, orders o, order_items oi, products p, reviews r
WHERE c.customer_id = o.customer_id
  AND o.order_id = oi.order_id  
  AND oi.product_id = p.product_id
  AND r.customer_id = c.customer_id
  AND o.order_date >= '2023-01-01'
  AND r.rating >= 4
  AND p.category IN ('Electronics', 'Books', 'Clothing')
\`\`\`

Votre mission :
1. Réécrire la requête de manière optimisée
2. Éliminer les sous-requêtes corrélées
3. Proposer des index pour améliorer les performances
4. Analyser le plan d'exécution
5. Créer une version avec vues matérialisées
6. Mesurer l'amélioration de performance`,expectedResult:`La requête optimisée doit retourner les mêmes données en <2 secondes.

customer_name     | email              | total_orders | total_spent | avg_rating | product_name | category    | quantity
------------------|--------------------|--------------|--------------|-----------|--------------|--------------|---------
Alice Martin      | alice@email.com    | 15           | 2,450.80     | 4.2       | iPhone 14    | Electronics | 1
Alice Martin      | alice@email.com    | 15           | 2,450.80     | 4.2       | SQL Book     | Books       | 2
Bob Durand        | bob@email.com      | 8            | 1,230.50     | 4.5       | T-Shirt      | Clothing    | 3

Performance attendue :
- Temps d'exécution : <2 secondes (vs 30+ avant)
- Scans de table éliminés
- Index utilisés efficacement
- Plan d'exécution optimisé`,solution:`-- SOLUTION OPTIMISÉE : Élimination des sous-requêtes corrélées et optimisation complète

-- Étape 1: Créer les index nécessaires pour l'optimisation
/*
-- Index recommandés (à créer avant d'exécuter la requête)
CREATE INDEX CONCURRENTLY idx_orders_customer_date_status 
ON orders(customer_id, order_date, order_status);

CREATE INDEX CONCURRENTLY idx_order_items_order_product 
ON order_items(order_id, product_id);

CREATE INDEX CONCURRENTLY idx_products_category 
ON products(category) WHERE category IN ('Electronics', 'Books', 'Clothing');

CREATE INDEX CONCURRENTLY idx_reviews_customer_rating 
ON reviews(customer_id, rating) WHERE rating >= 4;

CREATE INDEX CONCURRENTLY idx_customers_id_name 
ON customers(customer_id, customer_name, email, city);

-- Index composite pour les commandes récentes
CREATE INDEX CONCURRENTLY idx_orders_customer_recent 
ON orders(customer_id, order_date) 
WHERE order_date >= CURRENT_DATE - INTERVAL '90 days';
*/

-- Étape 2: Version optimisée avec CTE et élimination des sous-requêtes corrélées
WITH 
-- CTE 1: Pré-filtrage des clients éligibles (avec avis >= 4)
clients_eligibles AS (
  SELECT DISTINCT customer_id
  FROM reviews
  WHERE rating >= 4
),
-- CTE 2: Statistiques clients (remplace les sous-requêtes corrélées)
stats_clients AS (
  SELECT 
    customer_id,
    COUNT(*) as total_orders,
    SUM(total_amount) as total_spent,
    -- Commandes récentes (90 derniers jours)
    COUNT(CASE 
      WHEN order_date >= CURRENT_DATE - INTERVAL '90 days' 
      THEN 1 
    END) as recent_orders
  FROM orders
  WHERE order_date >= '2023-01-01'
    AND order_status != 'cancelled'
  GROUP BY customer_id
),
-- CTE 3: Moyennes des avis par client
avis_clients AS (
  SELECT 
    customer_id,
    AVG(rating) as avg_rating,
    COUNT(*) as nb_avis
  FROM reviews
  WHERE rating >= 4
  GROUP BY customer_id
),
-- CTE 4: Données produits filtrées
produits_eligibles AS (
  SELECT 
    product_id,
    product_name,
    category
  FROM products
  WHERE category IN ('Electronics', 'Books', 'Clothing')
    AND is_active = true
)
-- Requête principale optimisée avec jointures explicites
SELECT 
  c.customer_name,
  c.email,
  c.city,
  sc.total_orders,
  ROUND(sc.total_spent, 2) as total_spent,
  ROUND(ac.avg_rating, 1) as avg_rating,
  sc.recent_orders,
  pe.product_name,
  pe.category,
  oi.quantity,
  ROUND(oi.unit_price, 2) as unit_price,
  -- Métriques additionnelles calculées efficacement
  ROUND(sc.total_spent / sc.total_orders, 2) as panier_moyen,
  CASE 
    WHEN sc.total_spent > 2000 THEN 'VIP'
    WHEN sc.total_spent > 1000 THEN 'Premium'
    ELSE 'Standard'
  END as segment_client
FROM clients_eligibles ce
INNER JOIN customers c ON ce.customer_id = c.customer_id
INNER JOIN stats_clients sc ON c.customer_id = sc.customer_id
INNER JOIN avis_clients ac ON c.customer_id = ac.customer_id
INNER JOIN orders o ON c.customer_id = o.customer_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN produits_eligibles pe ON oi.product_id = pe.product_id
WHERE o.order_date >= '2023-01-01'
  AND o.order_status != 'cancelled'
ORDER BY sc.total_spent DESC, c.customer_name, o.order_date DESC
LIMIT 1000;  -- Limite pour éviter des résultats trop volumineux

-- Étape 3: Version avec vue matérialisée pour performance maximale
/*
CREATE MATERIALIZED VIEW mv_customer_performance AS
WITH stats_clients AS (
  SELECT 
    customer_id,
    COUNT(*) as total_orders,
    SUM(total_amount) as total_spent,
    AVG(total_amount) as panier_moyen,
    MIN(order_date) as premiere_commande,
    MAX(order_date) as derniere_commande,
    COUNT(CASE 
      WHEN order_date >= CURRENT_DATE - INTERVAL '90 days' 
      THEN 1 
    END) as recent_orders
  FROM orders
  WHERE order_status != 'cancelled'
  GROUP BY customer_id
),
avis_clients AS (
  SELECT 
    customer_id,
    AVG(rating) as avg_rating,
    COUNT(*) as nb_avis
  FROM reviews
  GROUP BY customer_id
)
SELECT 
  c.customer_id,
  c.customer_name,
  c.email,
  c.city,
  c.customer_segment,
  sc.total_orders,
  sc.total_spent,
  sc.panier_moyen,
  sc.premiere_commande,
  sc.derniere_commande,
  sc.recent_orders,
  ac.avg_rating,
  ac.nb_avis,
  CASE 
    WHEN sc.total_spent > 2000 THEN 'VIP'
    WHEN sc.total_spent > 1000 THEN 'Premium'
    ELSE 'Standard'
  END as segment_calcule,
  CURRENT_TIMESTAMP as derniere_maj
FROM customers c
LEFT JOIN stats_clients sc ON c.customer_id = sc.customer_id
LEFT JOIN avis_clients ac ON c.customer_id = ac.customer_id;

-- Index sur la vue matérialisée
CREATE INDEX idx_mv_customer_performance_spent 
ON mv_customer_performance(total_spent DESC);

CREATE INDEX idx_mv_customer_performance_segment 
ON mv_customer_performance(segment_calcule, total_spent DESC);

-- Rafraîchissement automatique (à programmer)
-- REFRESH MATERIALIZED VIEW CONCURRENTLY mv_customer_performance;
*/

-- Étape 4: Requête finale utilisant la vue matérialisée
/*
SELECT 
  cp.customer_name,
  cp.email,
  cp.total_orders,
  cp.total_spent,
  cp.avg_rating,
  p.product_name,
  p.category,
  oi.quantity
FROM mv_customer_performance cp
INNER JOIN orders o ON cp.customer_id = o.customer_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN products p ON oi.product_id = p.product_id
WHERE cp.avg_rating >= 4
  AND p.category IN ('Electronics', 'Books', 'Clothing')
  AND o.order_date >= '2023-01-01'
ORDER BY cp.total_spent DESC
LIMIT 1000;
*/

-- Étape 5: Analyse de performance (à exécuter pour mesurer l'amélioration)
/*
-- Analyser le plan d'exécution
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) 
[votre requête optimisée];

-- Comparer les statistiques
SELECT 
  'Avant optimisation' as version,
  '30+ secondes' as temps_execution,
  'Nombreux scans séquentiels' as plan_execution
UNION ALL
SELECT 
  'Après optimisation',
  '<2 secondes',
  'Index scans, jointures efficaces';
*/`,explanation:{why:"L'optimisation de requêtes est cruciale pour les performances en production. Les sous-requêtes corrélées sont très coûteuses car elles s'exécutent pour chaque ligne. Les jointures implicites (virgules) sont moins optimisables que les jointures explicites. Les index appropriés transforment les scans séquentiels en lookups rapides.",how:"On remplace les sous-requêtes corrélées par des CTE pré-calculées, utilise des jointures explicites INNER JOIN, filtre tôt avec des CTE, et crée des index composites sur les colonnes de jointure et de filtrage. Les vues matérialisées pré-calculent les agrégations coûteuses.",when:"Appliquez ces techniques sur toutes les requêtes lentes (>5 secondes), les rapports fréquents, les dashboards temps réel, et les requêtes avec de nombreuses jointures ou agrégations. L'optimisation est essentielle pour la scalabilité.",alternatives:"On pourrait utiliser des tables de faits pré-agrégées, du partitionnement de tables, ou des solutions de cache (Redis). Les outils ETL peuvent aussi pré-calculer certaines métriques.",performance:"Cette optimisation devrait donner un gain de 15-20x. Les index sont cruciaux : ils transforment O(n) en O(log n). Les vues matérialisées donnent des performances constantes mais nécessitent une stratégie de rafraîchissement."},concepts:["Optimisation de requêtes","Élimination sous-requêtes corrélées","Index composites","Vues matérialisées","Plans d'exécution","CTE pour performance"],tables:["customers","orders","order_items","products","reviews"],hints:["Remplacez les sous-requêtes corrélées par des CTE ou des jointures","Utilisez des jointures explicites (INNER JOIN) au lieu de virgules","Filtrez tôt avec des CTE pour réduire les données traitées","Créez des index composites sur les colonnes de jointure","EXPLAIN ANALYZE montre le plan d'exécution réel"],stepByStep:[{step:1,title:"Identifier les problèmes de performance",code:`-- Problèmes identifiés dans la requête originale :
-- 1. Sous-requêtes corrélées (très coûteuses)
-- 2. Jointures implicites avec virgules
-- 3. DISTINCT sur un large résultat
-- 4. Pas de filtrage précoce
-- 5. Index manquants`,explanation:"Analyse des problèmes : les sous-requêtes corrélées s'exécutent pour chaque ligne, les jointures implicites sont moins optimisables, DISTINCT est coûteux sur de gros résultats."},{step:2,title:"Créer les index nécessaires",code:`CREATE INDEX CONCURRENTLY idx_orders_customer_date_status 
ON orders(customer_id, order_date, order_status);

CREATE INDEX CONCURRENTLY idx_reviews_customer_rating 
ON reviews(customer_id, rating) WHERE rating >= 4;`,explanation:"Index composites sur les colonnes de jointure et de filtrage. CONCURRENTLY évite le blocage en production."},{step:3,title:"Remplacer les sous-requêtes par des CTE",code:`WITH stats_clients AS (
  SELECT 
    customer_id,
    COUNT(*) as total_orders,
    SUM(total_amount) as total_spent
  FROM orders
  WHERE order_date >= '2023-01-01'
  GROUP BY customer_id
)`,explanation:"Les CTE pré-calculent les agrégations une seule fois au lieu de les répéter pour chaque ligne."},{step:4,title:"Utiliser des jointures explicites",code:`FROM clients_eligibles ce
INNER JOIN customers c ON ce.customer_id = c.customer_id
INNER JOIN stats_clients sc ON c.customer_id = sc.customer_id
INNER JOIN orders o ON c.customer_id = o.customer_id`,explanation:"Les jointures explicites INNER JOIN sont mieux optimisées par le moteur SQL et plus lisibles."},{step:5,title:"Analyser le plan d'exécution",code:`EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) 
[votre requête optimisée];

-- Rechercher dans le résultat :
-- - "Index Scan" au lieu de "Seq Scan"
-- - Temps d'exécution total
-- - Nombre de buffers lus`,explanation:"EXPLAIN ANALYZE montre le plan d'exécution réel avec les temps et coûts. C'est essentiel pour valider l'optimisation."}]},{id:7,title:"Analyse RFM et Segmentation Client Avancée",difficulty:"expert",category:"Analyses Métier Avancées",description:"Implémenter une analyse RFM complète (Récence, Fréquence, Montant) avec segmentation client sophistiquée et scoring prédictif.",problem:`Créez une analyse RFM complète pour segmenter vos clients avec :

1. Calcul des scores RFM (Récence, Fréquence, Montant) sur une échelle de 1 à 5
2. Segmentation client basée sur les scores RFM combinés
3. Analyse de la valeur vie client (CLV - Customer Lifetime Value)
4. Détection du churn (clients à risque de partir)
5. Recommandations d'actions marketing par segment
6. Évolution des segments dans le temps (analyse de cohortes RFM)

Critères RFM :
- Récence : Jours depuis la dernière commande
- Fréquence : Nombre de commandes sur 12 mois
- Montant : Chiffre d'affaires total sur 12 mois

Segments attendus : Champions, Loyal Customers, Potential Loyalists, New Customers, Promising, Need Attention, About to Sleep, At Risk, Cannot Lose Them, Hibernating, Lost`,expectedResult:`customer_name    | recence_jours | frequence | montant_total | score_r | score_f | score_m | segment_rfm        | clv_estime | risque_churn | action_recommandee
-----------------|---------------|-----------|---------------|---------|---------|---------|--------------------|-----------|--------------|-----------------------
Alice Martin     | 5             | 15        | 4,250.80      | 5       | 5       | 5       | Champions          | 8,500.00  | Faible       | Programme VIP
Bob Durand       | 45            | 8         | 2,180.30      | 4       | 4       | 4       | Loyal Customers    | 4,360.00  | Faible       | Cross-sell
Claire Moreau    | 120           | 3         | 890.50        | 2       | 2       | 3       | At Risk            | 1,200.00  | Élevé        | Campagne réactivation
David Petit      | 8             | 2         | 450.20        | 5       | 1       | 2       | New Customers      | 900.00    | Moyen        | Programme onboarding`,solution:`-- Analyse RFM complète avec segmentation client avancée
WITH 
-- Étape 1: Calcul des métriques RFM de base
metriques_rfm_base AS (
  SELECT 
    c.customer_id,
    c.first_name || ' ' || c.last_name as customer_name,
    c.email,
    c.registration_date,
    c.customer_segment,
    -- RÉCENCE : Jours depuis la dernière commande
    CURRENT_DATE - MAX(o.order_date)::date as recence_jours,
    -- FRÉQUENCE : Nombre de commandes sur 12 mois
    COUNT(DISTINCT o.order_id) as frequence,
    -- MONTANT : CA total sur 12 mois
    SUM(o.total_amount) as montant_total,
    -- Métriques additionnelles pour CLV
    AVG(o.total_amount) as panier_moyen,
    MIN(o.order_date) as premiere_commande,
    MAX(o.order_date) as derniere_commande,
    -- Période d'activité en jours
    MAX(o.order_date)::date - MIN(o.order_date)::date + 1 as duree_relation_jours
  FROM customers c
  INNER JOIN orders o ON c.customer_id = o.customer_id
  WHERE o.order_date >= CURRENT_DATE - INTERVAL '12 months'
    AND o.order_status != 'cancelled'
  GROUP BY c.customer_id, c.first_name, c.last_name, c.email, c.registration_date, c.customer_segment
),
-- Étape 2: Calcul des scores RFM (quintiles)
scores_rfm AS (
  SELECT 
    *,
    -- Score Récence (inversé : plus récent = meilleur score)
    CASE 
      WHEN recence_jours <= 7 THEN 5
      WHEN recence_jours <= 30 THEN 4
      WHEN recence_jours <= 90 THEN 3
      WHEN recence_jours <= 180 THEN 2
      ELSE 1
    END as score_r,
    -- Score Fréquence (quintiles)
    NTILE(5) OVER (ORDER BY frequence) as score_f,
    -- Score Montant (quintiles)
    NTILE(5) OVER (ORDER BY montant_total) as score_m,
    -- Percentiles pour analyse fine
    PERCENT_RANK() OVER (ORDER BY recence_jours DESC) as percentile_recence,
    PERCENT_RANK() OVER (ORDER BY frequence) as percentile_frequence,
    PERCENT_RANK() OVER (ORDER BY montant_total) as percentile_montant
  FROM metriques_rfm_base
),
-- Étape 3: Segmentation RFM avancée
segmentation_rfm AS (
  SELECT 
    *,
    -- Score RFM combiné
    (score_r * 100) + (score_f * 10) + score_m as score_rfm_combine,
    -- Segmentation basée sur les scores RFM
    CASE 
      WHEN score_r >= 4 AND score_f >= 4 AND score_m >= 4 THEN 'Champions'
      WHEN score_r >= 3 AND score_f >= 4 AND score_m >= 3 THEN 'Loyal Customers'
      WHEN score_r >= 4 AND score_f <= 2 AND score_m >= 3 THEN 'Potential Loyalists'
      WHEN score_r >= 4 AND score_f <= 2 AND score_m <= 2 THEN 'New Customers'
      WHEN score_r >= 3 AND score_f <= 3 AND score_m <= 3 THEN 'Promising'
      WHEN score_r <= 3 AND score_f >= 3 AND score_m >= 3 THEN 'Need Attention'
      WHEN score_r <= 2 AND score_f >= 2 AND score_m >= 2 THEN 'About to Sleep'
      WHEN score_r <= 2 AND score_f >= 3 AND score_m >= 4 THEN 'Cannot Lose Them'
      WHEN score_r <= 2 AND score_f <= 2 AND score_m >= 4 THEN 'At Risk'
      WHEN score_r <= 2 AND score_f <= 2 AND score_m <= 2 THEN 'Hibernating'
      WHEN score_r <= 1 AND score_f <= 1 THEN 'Lost'
      ELSE 'Other'
    END as segment_rfm
  FROM scores_rfm
),
-- Étape 4: Calcul de la Customer Lifetime Value (CLV)
calcul_clv AS (
  SELECT 
    *,
    -- CLV simple : Panier moyen × Fréquence annuelle × Durée de vie estimée
    CASE 
      WHEN duree_relation_jours > 0 THEN
        panier_moyen * 
        (frequence * 365.0 / GREATEST(duree_relation_jours, 30)) * 
        CASE segment_rfm
          WHEN 'Champions' THEN 3.0
          WHEN 'Loyal Customers' THEN 2.5
          WHEN 'Potential Loyalists' THEN 2.0
          WHEN 'New Customers' THEN 1.5
          WHEN 'Need Attention' THEN 1.0
          WHEN 'At Risk' THEN 0.5
          ELSE 1.0
        END
      ELSE panier_moyen * 2
    END as clv_estime,
    -- Score de risque de churn
    CASE 
      WHEN segment_rfm IN ('Lost', 'Hibernating') THEN 'Très élevé'
      WHEN segment_rfm IN ('At Risk', 'Cannot Lose Them') THEN 'Élevé'
      WHEN segment_rfm IN ('About to Sleep', 'Need Attention') THEN 'Moyen'
      WHEN segment_rfm IN ('Promising', 'New Customers') THEN 'Faible'
      ELSE 'Très faible'
    END as risque_churn
  FROM segmentation_rfm
),
-- Étape 5: Recommandations d'actions marketing
actions_marketing AS (
  SELECT 
    *,
    -- Actions recommandées par segment
    CASE segment_rfm
      WHEN 'Champions' THEN 'Programme VIP, Ambassadeurs, Produits premium'
      WHEN 'Loyal Customers' THEN 'Cross-sell, Up-sell, Programme fidélité'
      WHEN 'Potential Loyalists' THEN 'Offres personnalisées, Programme fidélité'
      WHEN 'New Customers' THEN 'Programme onboarding, Support proactif'
      WHEN 'Promising' THEN 'Offres spéciales, Recommandations produits'
      WHEN 'Need Attention' THEN 'Campagne réengagement, Enquête satisfaction'
      WHEN 'About to Sleep' THEN 'Offres limitées, Rappels personnalisés'
      WHEN 'Cannot Lose Them' THEN 'Support premium, Offres exclusives'
      WHEN 'At Risk' THEN 'Campagne réactivation, Remises importantes'
      WHEN 'Hibernating' THEN 'Campagne win-back, Enquête de départ'
      WHEN 'Lost' THEN 'Campagne reconquête, Offres exceptionnelles'
      ELSE 'Analyse individuelle'
    END as action_recommandee,
    -- Priorité d'action
    CASE segment_rfm
      WHEN 'Cannot Lose Them' THEN 1
      WHEN 'Champions' THEN 2
      WHEN 'At Risk' THEN 3
      WHEN 'Loyal Customers' THEN 4
      WHEN 'About to Sleep' THEN 5
      ELSE 6
    END as priorite_action
  FROM calcul_clv
),
-- Étape 6: Statistiques par segment
stats_segments AS (
  SELECT 
    segment_rfm,
    COUNT(*) as nb_clients,
    ROUND(AVG(montant_total), 2) as ca_moyen,
    ROUND(SUM(montant_total), 2) as ca_total_segment,
    ROUND(AVG(clv_estime), 2) as clv_moyenne,
    ROUND(AVG(recence_jours), 1) as recence_moyenne,
    ROUND(AVG(frequence), 1) as frequence_moyenne,
    -- Pourcentage du CA total
    ROUND(SUM(montant_total) * 100.0 / SUM(SUM(montant_total)) OVER (), 2) as pct_ca_total
  FROM actions_marketing
  GROUP BY segment_rfm
)
-- Résultat principal : Top clients par segment avec recommandations
SELECT 
  am.customer_name,
  am.recence_jours,
  am.frequence,
  ROUND(am.montant_total, 2) as montant_total,
  am.score_r,
  am.score_f,
  am.score_m,
  am.segment_rfm,
  ROUND(am.clv_estime, 2) as clv_estime,
  am.risque_churn,
  am.action_recommandee,
  am.priorite_action,
  -- Métriques additionnelles
  ROUND(am.panier_moyen, 2) as panier_moyen,
  am.duree_relation_jours,
  ROUND(am.percentile_montant * 100, 1) || '%' as percentile_ca
FROM actions_marketing am
WHERE am.montant_total > 100  -- Filtrer les très petits clients
ORDER BY 
  am.priorite_action,
  am.clv_estime DESC,
  am.montant_total DESC
LIMIT 50

UNION ALL

-- Statistiques par segment
SELECT 
  'SEGMENT: ' || ss.segment_rfm as customer_name,
  NULL as recence_jours,
  ss.nb_clients as frequence,
  ss.ca_total_segment as montant_total,
  NULL as score_r,
  NULL as score_f,
  NULL as score_m,
  ss.pct_ca_total || '% du CA total' as segment_rfm,
  ss.clv_moyenne as clv_estime,
  NULL as risque_churn,
  'Clients: ' || ss.nb_clients || ' | CA moyen: ' || ss.ca_moyen as action_recommandee,
  NULL as priorite_action,
  ss.ca_moyen as panier_moyen,
  NULL as duree_relation_jours,
  NULL as percentile_ca
FROM stats_segments ss
ORDER BY ss.ca_total_segment DESC;`,explanation:{why:"L'analyse RFM est la méthode de référence pour la segmentation client en marketing. Elle combine trois dimensions clés du comportement client : la récence (quand), la fréquence (combien souvent), et le montant (combien). Cette approche permet de personnaliser les actions marketing et d'optimiser le ROI des campagnes.",how:"On calcule d'abord les métriques RFM brutes, puis on les transforme en scores de 1 à 5 (quintiles). La segmentation combine ces scores selon des règles métier éprouvées. Le CLV est estimé en fonction du segment et de l'historique. Les actions sont personnalisées par segment.",when:"Utilisez l'analyse RFM pour la segmentation client, la personnalisation marketing, l'allocation des budgets publicitaires, la prévention du churn, et l'optimisation de la valeur client. Essentiel pour le CRM, l'email marketing, et la stratégie commerciale.",alternatives:"On pourrait utiliser des algorithmes de clustering (k-means), des modèles prédictifs (machine learning), ou des segmentations comportementales plus complexes. Mais RFM reste simple, interprétable et efficace.",performance:"Cette requête est complexe mais les CTE permettent une bonne optimisation. Créez des index sur customer_id, order_date, et total_amount. Pour des analyses fréquentes, considérez une table de faits RFM mise à jour quotidiennement."},concepts:["Analyse RFM","Segmentation client","Customer Lifetime Value","NTILE","PERCENT_RANK","Scoring client","Actions marketing"],tables:["customers","orders"],hints:["RFM = Récence (inversée), Fréquence, Montant","Utilisez NTILE(5) pour créer des quintiles","La récence est inversée : plus récent = meilleur score","Combinez les scores RFM pour créer des segments","Le CLV dépend du segment et de l'historique client"],stepByStep:[{step:1,title:"Calculer les métriques RFM de base",code:`SELECT 
  customer_id,
  -- RÉCENCE : Jours depuis la dernière commande
  CURRENT_DATE - MAX(order_date)::date as recence_jours,
  -- FRÉQUENCE : Nombre de commandes sur 12 mois
  COUNT(DISTINCT order_id) as frequence,
  -- MONTANT : CA total sur 12 mois
  SUM(total_amount) as montant_total
FROM orders
WHERE order_date >= CURRENT_DATE - INTERVAL '12 months'
GROUP BY customer_id`,explanation:"Calcul des trois métriques fondamentales de RFM sur une période de 12 mois glissants."},{step:2,title:"Transformer en scores de 1 à 5",code:`-- Score Récence (inversé : plus récent = meilleur)
CASE 
  WHEN recence_jours <= 7 THEN 5
  WHEN recence_jours <= 30 THEN 4
  WHEN recence_jours <= 90 THEN 3
  WHEN recence_jours <= 180 THEN 2
  ELSE 1
END as score_r,
-- Scores Fréquence et Montant (quintiles)
NTILE(5) OVER (ORDER BY frequence) as score_f,
NTILE(5) OVER (ORDER BY montant_total) as score_m`,explanation:"Transformation des métriques brutes en scores standardisés. La récence utilise des seuils métier, F et M utilisent des quintiles."},{step:3,title:"Créer la segmentation RFM",code:`CASE 
  WHEN score_r >= 4 AND score_f >= 4 AND score_m >= 4 THEN 'Champions'
  WHEN score_r >= 3 AND score_f >= 4 AND score_m >= 3 THEN 'Loyal Customers'
  WHEN score_r >= 4 AND score_f <= 2 AND score_m >= 3 THEN 'Potential Loyalists'
  WHEN score_r >= 4 AND score_f <= 2 AND score_m <= 2 THEN 'New Customers'
  WHEN score_r <= 2 AND score_f <= 2 AND score_m >= 4 THEN 'At Risk'
  ELSE 'Other'
END as segment_rfm`,explanation:"Combinaison des scores RFM selon des règles métier éprouvées pour créer 11 segments clients distincts."},{step:4,title:"Calculer la Customer Lifetime Value",code:`panier_moyen * 
(frequence * 365.0 / GREATEST(duree_relation_jours, 30)) * 
CASE segment_rfm
  WHEN 'Champions' THEN 3.0
  WHEN 'Loyal Customers' THEN 2.5
  WHEN 'At Risk' THEN 0.5
  ELSE 1.0
END as clv_estime`,explanation:"CLV = Panier moyen × Fréquence annualisée × Multiplicateur de segment. Le multiplicateur reflète la durée de vie attendue par segment."},{step:5,title:"Définir les actions marketing",code:`CASE segment_rfm
  WHEN 'Champions' THEN 'Programme VIP, Ambassadeurs'
  WHEN 'Loyal Customers' THEN 'Cross-sell, Up-sell'
  WHEN 'At Risk' THEN 'Campagne réactivation'
  WHEN 'Lost' THEN 'Campagne reconquête'
  ELSE 'Analyse individuelle'
END as action_recommandee`,explanation:"Actions marketing personnalisées par segment, basées sur les meilleures pratiques du marketing relationnel."}]},{id:8,title:"Détection d'Anomalies et Analyse Prédictive",difficulty:"expert",category:"Détection d'Anomalies",description:"Implémenter des algorithmes de détection d'anomalies statistiques pour identifier les comportements suspects et les opportunités.",problem:`Créez un système de détection d'anomalies multi-dimensionnel pour :

1. Détecter les ventes anormalement élevées ou basses (outliers statistiques)
2. Identifier les comportements clients suspects (fraude potentielle)
3. Repérer les produits avec des performances inhabituelles
4. Analyser les patterns temporels anormaux (pics/creux inattendus)
5. Calculer des scores d'anomalie avec différentes méthodes statistiques
6. Créer un système d'alertes automatiques avec niveaux de priorité

Méthodes à implémenter :
- Z-score (écart-type)
- IQR (Interquartile Range)
- Isolation Forest (approximation SQL)
- Détection de changements de tendance
- Analyse des résidus par rapport aux prévisions`,expectedResult:`date_analyse | entite_type | entite_nom        | valeur_observee | valeur_attendue | z_score | iqr_score | anomalie_type    | severite | score_global | alerte_niveau
-------------|-------------|-------------------|-----------------|-----------------|---------|-----------|------------------|----------|--------------|---------------
2023-12-15   | Vente       | Ventes quotidiennes| 45,230.80      | 12,450.30       | 4.2     | 3.8       | Pic exceptionnel | Élevée   | 8.5          | CRITIQUE
2023-12-10   | Client      | Alice Martin      | 8,950.00        | 450.20          | 3.9     | 3.2       | Achat suspect    | Élevée   | 7.8          | ALERTE
2023-12-08   | Produit     | iPhone 14         | 2.1             | 45.8            | -5.1    | -4.2      | Chute ventes     | Élevée   | 9.2          | CRITIQUE`,solution:`-- Système de détection d'anomalies multi-dimensionnel
WITH 
-- Étape 1: Données de base avec métriques temporelles
donnees_base AS (
  SELECT 
    DATE(o.order_date) as date_analyse,
    'Vente' as entite_type,
    'Ventes quotidiennes' as entite_nom,
    SUM(o.total_amount) as valeur_observee,
    COUNT(*) as nb_transactions,
    AVG(o.total_amount) as panier_moyen,
    EXTRACT(dow FROM o.order_date) as jour_semaine,
    EXTRACT(month FROM o.order_date) as mois
  FROM orders o
  WHERE o.order_date >= CURRENT_DATE - INTERVAL '6 months'
    AND o.order_status != 'cancelled'
  GROUP BY DATE(o.order_date), EXTRACT(dow FROM o.order_date), EXTRACT(month FROM o.order_date)
  
  UNION ALL
  
  -- Données clients (comportements suspects)
  SELECT 
    DATE(o.order_date) as date_analyse,
    'Client' as entite_type,
    c.first_name || ' ' || c.last_name as entite_nom,
    SUM(o.total_amount) as valeur_observee,
    COUNT(*) as nb_transactions,
    AVG(o.total_amount) as panier_moyen,
    EXTRACT(dow FROM o.order_date) as jour_semaine,
    EXTRACT(month FROM o.order_date) as mois
  FROM orders o
  INNER JOIN customers c ON o.customer_id = c.customer_id
  WHERE o.order_date >= CURRENT_DATE - INTERVAL '3 months'
    AND o.order_status != 'cancelled'
  GROUP BY DATE(o.order_date), c.customer_id, c.first_name, c.last_name, 
           EXTRACT(dow FROM o.order_date), EXTRACT(month FROM o.order_date)
  HAVING SUM(o.total_amount) > 100  -- Filtrer les très petites transactions
  
  UNION ALL
  
  -- Données produits (performances inhabituelles)
  SELECT 
    DATE(o.order_date) as date_analyse,
    'Produit' as entite_type,
    p.product_name as entite_nom,
    SUM(oi.quantity) as valeur_observee,
    COUNT(DISTINCT o.order_id) as nb_transactions,
    AVG(oi.line_total) as panier_moyen,
    EXTRACT(dow FROM o.order_date) as jour_semaine,
    EXTRACT(month FROM o.order_date) as mois
  FROM orders o
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  INNER JOIN products p ON oi.product_id = p.product_id
  WHERE o.order_date >= CURRENT_DATE - INTERVAL '3 months'
    AND o.order_status != 'cancelled'
  GROUP BY DATE(o.order_date), p.product_id, p.product_name,
           EXTRACT(dow FROM o.order_date), EXTRACT(month FROM o.order_date)
  HAVING SUM(oi.quantity) > 0
),
-- Étape 2: Calcul des statistiques de référence par type d'entité
statistiques_reference AS (
  SELECT 
    entite_type,
    entite_nom,
    -- Statistiques globales
    AVG(valeur_observee) as moyenne_globale,
    STDDEV(valeur_observee) as ecart_type_global,
    PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY valeur_observee) as q1_global,
    PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY valeur_observee) as mediane_globale,
    PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY valeur_observee) as q3_global,
    MIN(valeur_observee) as min_global,
    MAX(valeur_observee) as max_global,
    COUNT(*) as nb_observations,
    -- Statistiques saisonnières (par jour de la semaine)
    AVG(CASE WHEN jour_semaine = EXTRACT(dow FROM CURRENT_DATE) THEN valeur_observee END) as moyenne_jour_semaine,
    STDDEV(CASE WHEN jour_semaine = EXTRACT(dow FROM CURRENT_DATE) THEN valeur_observee END) as ecart_type_jour_semaine,
    -- Statistiques mensuelles
    AVG(CASE WHEN mois = EXTRACT(month FROM CURRENT_DATE) THEN valeur_observee END) as moyenne_mois,
    STDDEV(CASE WHEN mois = EXTRACT(month FROM CURRENT_DATE) THEN valeur_observee END) as ecart_type_mois
  FROM donnees_base
  GROUP BY entite_type, entite_nom
  HAVING COUNT(*) >= 10  -- Minimum d'observations pour des statistiques fiables
),
-- Étape 3: Calcul des valeurs attendues avec moyennes mobiles
valeurs_attendues AS (
  SELECT 
    db.*,
    -- Moyenne mobile sur 7 jours
    AVG(valeur_observee) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 6 PRECEDING AND 1 PRECEDING
    ) as moyenne_mobile_7j,
    -- Moyenne mobile sur 30 jours
    AVG(valeur_observee) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND 1 PRECEDING
    ) as moyenne_mobile_30j,
    -- Tendance (régression linéaire simple)
    REGR_SLOPE(valeur_observee, EXTRACT(epoch FROM date_analyse)) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    ) as tendance_30j,
    -- Valeur prédite basée sur la tendance
    AVG(valeur_observee) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND 1 PRECEDING
    ) + 
    REGR_SLOPE(valeur_observee, EXTRACT(epoch FROM date_analyse)) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    ) * 86400 as valeur_predite  -- 86400 = secondes par jour
  FROM donnees_base db
),
-- Étape 4: Calcul des scores d'anomalie
scores_anomalie AS (
  SELECT 
    va.*,
    sr.moyenne_globale,
    sr.ecart_type_global,
    sr.q1_global,
    sr.q3_global,
    sr.mediane_globale,
    -- Valeur attendue (meilleure estimation)
    COALESCE(
      NULLIF(va.moyenne_mobile_30j, 0),
      NULLIF(va.moyenne_mobile_7j, 0),
      sr.moyenne_globale
    ) as valeur_attendue,
    -- Z-Score (écart-type standardisé)
    CASE 
      WHEN sr.ecart_type_global > 0 THEN 
        ABS(va.valeur_observee - sr.moyenne_globale) / sr.ecart_type_global
      ELSE 0
    END as z_score,
    -- IQR Score (Interquartile Range)
    CASE 
      WHEN (sr.q3_global - sr.q1_global) > 0 THEN
        CASE 
          WHEN va.valeur_observee > sr.q3_global THEN 
            (va.valeur_observee - sr.q3_global) / (sr.q3_global - sr.q1_global)
          WHEN va.valeur_observee < sr.q1_global THEN 
            (sr.q1_global - va.valeur_observee) / (sr.q3_global - sr.q1_global)
          ELSE 0
        END
      ELSE 0
    END as iqr_score,
    -- Score de changement de tendance
    CASE 
      WHEN va.moyenne_mobile_7j > 0 AND va.moyenne_mobile_30j > 0 THEN
        ABS(va.moyenne_mobile_7j - va.moyenne_mobile_30j) / va.moyenne_mobile_30j
      ELSE 0
    END as score_changement_tendance,
    -- Score de résidu (écart à la prédiction)
    CASE 
      WHEN va.valeur_predite > 0 THEN
        ABS(va.valeur_observee - va.valeur_predite) / va.valeur_predite
      ELSE 0
    END as score_residu
  FROM valeurs_attendues va
  INNER JOIN statistiques_reference sr ON va.entite_type = sr.entite_type 
    AND va.entite_nom = sr.entite_nom
),
-- Étape 5: Classification des anomalies et calcul du score global
classification_anomalies AS (
  SELECT 
    *,
    -- Score global (combinaison pondérée)
    (z_score * 0.3 + iqr_score * 0.3 + score_changement_tendance * 0.2 + score_residu * 0.2) as score_global,
    -- Type d'anomalie
    CASE 
      WHEN valeur_observee > valeur_attendue * 2 AND z_score > 2 THEN 'Pic exceptionnel'
      WHEN valeur_observee < valeur_attendue * 0.5 AND z_score > 2 THEN 'Chute importante'
      WHEN score_changement_tendance > 1 THEN 'Changement de tendance'
      WHEN entite_type = 'Client' AND valeur_observee > moyenne_globale * 3 THEN 'Achat suspect'
      WHEN entite_type = 'Produit' AND valeur_observee < moyenne_globale * 0.1 THEN 'Chute ventes'
      WHEN z_score > 3 THEN 'Outlier statistique'
      WHEN iqr_score > 2 THEN 'Valeur atypique'
      ELSE 'Comportement normal'
    END as anomalie_type,
    -- Niveau de sévérité
    CASE 
      WHEN z_score > 3 OR iqr_score > 3 THEN 'Critique'
      WHEN z_score > 2 OR iqr_score > 2 THEN 'Élevée'
      WHEN z_score > 1.5 OR iqr_score > 1.5 THEN 'Modérée'
      ELSE 'Faible'
    END as severite
  FROM scores_anomalie
),
-- Étape 6: Système d'alertes avec priorités
systeme_alertes AS (
  SELECT 
    *,
    -- Niveau d'alerte
    CASE 
      WHEN score_global > 5 AND severite = 'Critique' THEN 'CRITIQUE'
      WHEN score_global > 3 AND severite IN ('Critique', 'Élevée') THEN 'ALERTE'
      WHEN score_global > 2 AND severite IN ('Critique', 'Élevée', 'Modérée') THEN 'ATTENTION'
      ELSE 'INFO'
    END as alerte_niveau,
    -- Priorité de traitement
    CASE 
      WHEN entite_type = 'Client' AND anomalie_type = 'Achat suspect' THEN 1
      WHEN anomalie_type = 'Pic exceptionnel' AND entite_type = 'Vente' THEN 2
      WHEN anomalie_type = 'Chute importante' THEN 3
      WHEN severite = 'Critique' THEN 4
      ELSE 5
    END as priorite_traitement,
    -- Message d'alerte
    CASE 
      WHEN anomalie_type = 'Achat suspect' THEN 'Possible fraude détectée'
      WHEN anomalie_type = 'Pic exceptionnel' THEN 'Performance exceptionnelle'
      WHEN anomalie_type = 'Chute importante' THEN 'Baisse significative détectée'
      WHEN anomalie_type = 'Changement de tendance' THEN 'Changement de comportement'
      ELSE 'Anomalie statistique détectée'
    END as message_alerte
  FROM classification_anomalies
  WHERE score_global > 1.5  -- Seuil minimum pour considérer une anomalie
)
-- Résultat final : Anomalies détectées avec scores et alertes
SELECT 
  date_analyse,
  entite_type,
  entite_nom,
  ROUND(valeur_observee, 2) as valeur_observee,
  ROUND(valeur_attendue, 2) as valeur_attendue,
  ROUND(z_score, 2) as z_score,
  ROUND(iqr_score, 2) as iqr_score,
  anomalie_type,
  severite,
  ROUND(score_global, 1) as score_global,
  alerte_niveau,
  priorite_traitement,
  message_alerte,
  -- Contexte additionnel
  ROUND((valeur_observee - valeur_attendue) / valeur_attendue * 100, 1) || '%' as ecart_pct,
  nb_transactions
FROM systeme_alertes
WHERE alerte_niveau IN ('CRITIQUE', 'ALERTE', 'ATTENTION')
  AND date_analyse >= CURRENT_DATE - INTERVAL '30 days'
ORDER BY 
  priorite_traitement,
  score_global DESC,
  date_analyse DESC
LIMIT 100;`,explanation:{why:"La détection d'anomalies est cruciale pour identifier les fraudes, les opportunités, les problèmes opérationnels et les changements de comportement. Elle permet une réaction rapide aux événements exceptionnels et améliore la prise de décision en temps réel.",how:"On combine plusieurs méthodes statistiques : Z-score pour les outliers, IQR pour les valeurs atypiques, moyennes mobiles pour les tendances, et régression pour les prédictions. Le score global pondère ces méthodes. Le système d'alertes classe par priorité et sévérité.",when:"Utilisez cette approche pour la détection de fraude, le monitoring de performance, l'analyse de qualité, la surveillance opérationnelle, et l'identification d'opportunités. Essentiel pour les systèmes de paiement, e-commerce, et analytics en temps réel.",alternatives:"On pourrait utiliser des algorithmes de machine learning (Isolation Forest, One-Class SVM), des modèles de séries temporelles (ARIMA), ou des solutions spécialisées. Mais SQL offre transparence et contrôle.",performance:"Cette requête est complexe mais les window functions sont optimisées. Créez des index sur date_analyse et les colonnes de partition. Pour du temps réel, considérez des tables pré-agrégées ou des solutions de streaming."},concepts:["Détection d'anomalies","Z-score","IQR","Moyennes mobiles","Régression linéaire","Système d'alertes","Scoring statistique"],tables:["orders","customers","order_items","products"],hints:["Z-score = (valeur - moyenne) / écart-type","IQR détecte les valeurs hors de Q1-1.5*IQR et Q3+1.5*IQR","Les moyennes mobiles lissent les variations temporelles","REGR_SLOPE calcule la pente de régression linéaire","Combinez plusieurs méthodes pour réduire les faux positifs"],stepByStep:[{step:1,title:"Préparer les données multi-dimensionnelles",code:`SELECT 
  DATE(order_date) as date_analyse,
  'Vente' as entite_type,
  'Ventes quotidiennes' as entite_nom,
  SUM(total_amount) as valeur_observee,
  COUNT(*) as nb_transactions
FROM orders
WHERE order_date >= CURRENT_DATE - INTERVAL '6 months'
GROUP BY DATE(order_date)`,explanation:"Agrégation des données par jour pour créer des séries temporelles. On peut analyser ventes, clients, produits avec la même structure."},{step:2,title:"Calculer les statistiques de référence",code:`SELECT 
  entite_type,
  entite_nom,
  AVG(valeur_observee) as moyenne_globale,
  STDDEV(valeur_observee) as ecart_type_global,
  PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY valeur_observee) as q1_global,
  PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY valeur_observee) as q3_global
FROM donnees_base
GROUP BY entite_type, entite_nom`,explanation:"Calcul des statistiques de base nécessaires pour les scores d'anomalie : moyenne, écart-type, quartiles."},{step:3,title:"Calculer les moyennes mobiles et tendances",code:`AVG(valeur_observee) OVER (
  PARTITION BY entite_type, entite_nom 
  ORDER BY date_analyse 
  ROWS BETWEEN 29 PRECEDING AND 1 PRECEDING
) as moyenne_mobile_30j,
REGR_SLOPE(valeur_observee, EXTRACT(epoch FROM date_analyse)) OVER (
  PARTITION BY entite_type, entite_nom 
  ORDER BY date_analyse 
  ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
) as tendance_30j`,explanation:"Moyennes mobiles pour lisser les variations. REGR_SLOPE calcule la tendance (pente de régression) sur 30 jours."},{step:4,title:"Calculer les scores d'anomalie",code:`-- Z-Score
ABS(valeur_observee - moyenne_globale) / ecart_type_global as z_score,
-- IQR Score
CASE 
  WHEN valeur_observee > q3_global THEN 
    (valeur_observee - q3_global) / (q3_global - q1_global)
  WHEN valeur_observee < q1_global THEN 
    (q1_global - valeur_observee) / (q3_global - q1_global)
  ELSE 0
END as iqr_score`,explanation:"Z-score mesure l'écart en nombre d'écarts-types. IQR score mesure l'écart par rapport aux quartiles."},{step:5,title:"Créer le système d'alertes",code:`CASE 
  WHEN score_global > 5 AND severite = 'Critique' THEN 'CRITIQUE'
  WHEN score_global > 3 AND severite IN ('Critique', 'Élevée') THEN 'ALERTE'
  WHEN score_global > 2 THEN 'ATTENTION'
  ELSE 'INFO'
END as alerte_niveau`,explanation:"Classification des anomalies par niveau d'alerte basé sur le score global et la sévérité statistique."}]}];function Tm(){const[e,t]=ie.useState("schema"),[n,r]=ie.useState(null),[s,l]=ie.useState(new Set),o=g=>{r(g),t("exercise-detail")},i=g=>{l(y=>new Set([...y,g]))},a=()=>{t("exercises"),r(null)},d=()=>{switch(e){case"schema":return u.jsx(Zi,{});case"exercises":return u.jsx(Sm,{exercises:ta,completedExercises:s,onExerciseSelect:o});case"exercise-detail":return n?u.jsx(Cm,{exercise:n,onComplete:i,onBack:a}):null;default:return u.jsx(Zi,{})}},E=g=>{switch(g){case"schema":return Xn;case"exercises":return It;case"exercise-detail":return Ec;default:return Xn}},_=g=>{switch(g){case"schema":return"Schéma de Base";case"exercises":return"Exercices";case"exercise-detail":return(n==null?void 0:n.title)||"Exercice";default:return"Schéma"}},f=n?["schema","exercises","exercise-detail"]:["schema","exercises"];return u.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-blue-50",children:u.jsxs("div",{className:"container mx-auto px-4 py-6",children:[u.jsxs("header",{className:"text-center mb-8",children:[u.jsxs("div",{className:"flex items-center justify-center mb-4",children:[u.jsx("div",{className:"bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg mr-4",children:u.jsx("span",{className:"text-2xl font-bold",children:"LK"})}),u.jsx("h1",{className:"text-4xl font-bold text-gray-800",children:"SQLSolution - Expert Training"})]}),u.jsx("p",{className:"text-lg text-gray-600 max-w-3xl mx-auto",children:"Maîtrisez SQL du niveau intermédiaire à expert avec des exercices pratiques avancés, des guides étape par étape, et un système d'aide intelligent pour apprendre en s'amusant."}),u.jsxs("div",{className:"mt-4 flex items-center justify-center space-x-6 text-sm text-gray-500",children:[u.jsxs("div",{className:"flex items-center",children:[u.jsx(Mo,{className:"w-4 h-4 mr-1 text-green-500"}),u.jsxs("span",{children:[s.size," exercices complétés"]})]}),u.jsxs("div",{className:"flex items-center",children:[u.jsx(It,{className:"w-4 h-4 mr-1 text-blue-500"}),u.jsxs("span",{children:[ta.length," exercices disponibles"]})]})]})]}),u.jsxs("div",{className:"bg-white rounded-xl shadow-lg overflow-hidden",children:[u.jsx("div",{className:"border-b border-gray-200",children:u.jsx("nav",{className:"flex overflow-x-auto",children:f.map(g=>{const y=E(g);return u.jsxs("button",{onClick:()=>t(g),className:`flex items-center px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${e===g?"border-b-2 border-blue-500 text-blue-600 bg-blue-50":"text-gray-500 hover:text-gray-700 hover:bg-gray-50"}`,children:[u.jsx(y,{className:"w-5 h-5 mr-2"}),_(g)]},g)})})}),u.jsx("div",{className:"p-6",children:d()})]}),u.jsx("footer",{className:"text-center mt-8 text-gray-500",children:u.jsxs("div",{className:"space-y-2",children:[u.jsxs("p",{children:["💡 ",u.jsx("strong",{children:"Conseil :"})," Utilisez les indices et le guide étape par étape pour progresser à votre rythme"]}),u.jsxs("p",{className:"text-xs",children:["🚀 ",u.jsx("strong",{children:"LK SQLSolution"})," - Votre partenaire pour maîtriser SQL comme un expert"]})]})})]})})}$s.createRoot(document.getElementById("root")).render(u.jsx(jc.StrictMode,{children:u.jsx(Tm,{})}));
