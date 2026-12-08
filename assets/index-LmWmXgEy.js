(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const na="170",$i={ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zc=0,Ta=1,Hc=2,Kl=1,Jl=2,On=3,ni=0,jt=1,xn=2,Qn=0,Zi=1,Aa=2,Ra=3,Ca=4,Vc=5,gi=100,Gc=101,Wc=102,Xc=103,qc=104,Yc=200,$c=201,Zc=202,jc=203,ho=204,fo=205,Kc=206,Jc=207,Qc=208,eu=209,tu=210,nu=211,iu=212,su=213,ru=214,po=0,mo=1,go=2,Qi=3,_o=4,xo=5,vo=6,Mo=7,Ql=0,ou=1,au=2,ei=0,lu=1,cu=2,uu=3,ec=4,hu=5,du=6,fu=7,tc=300,es=301,ts=302,yo=303,So=304,Sr=306,ws=1e3,xi=1001,bo=1002,sn=1003,pu=1004,Fs=1005,wn=1006,Ar=1007,vi=1008,Vn=1009,nc=1010,ic=1011,Ts=1012,ia=1013,Mi=1014,Tn=1015,Ds=1016,sa=1017,ra=1018,ns=1020,sc=35902,rc=1021,oc=1022,Mn=1023,ac=1024,lc=1025,ji=1026,is=1027,oa=1028,aa=1029,cc=1030,la=1031,ca=1033,dr=33776,fr=33777,pr=33778,mr=33779,Eo=35840,wo=35841,To=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Lo=37808,Do=37809,Io=37810,Uo=37811,No=37812,Fo=37813,Oo=37814,Bo=37815,ko=37816,zo=37817,Ho=37818,Vo=37819,Go=37820,Wo=37821,gr=36492,Xo=36494,qo=36495,uc=36283,Yo=36284,$o=36285,Zo=36286,mu=3200,gu=3201,hc=0,_u=1,kn="",Ot="srgb",os="srgb-linear",br="linear",mt="srgb",Ai=7680,Pa=519,xu=512,vu=513,Mu=514,dc=515,yu=516,Su=517,bu=518,Eu=519,La=35044,Da="300 es",zn=2e3,vr=2001;class bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ia=1234567;const Ms=Math.PI/180,As=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function ua(i,e){return(i%e+e)%e}function wu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tu(i,e,t){return i!==e?(t-i)/(e-i):0}function ys(i,e,t){return(1-t)*i+t*e}function Au(i,e,t,n){return ys(i,e,1-Math.exp(-t*n))}function Ru(i,e=1){return e-Math.abs(ua(i,e*2)-e)}function Cu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Du(i,e){return i+Math.random()*(e-i)}function Iu(i){return i*(.5-Math.random())}function Uu(i){i!==void 0&&(Ia=i);let e=Ia+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nu(i){return i*Ms}function Fu(i){return i*As}function Ou(i){return(i&i-1)===0&&i!==0}function Bu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zu(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bn={DEG2RAD:Ms,RAD2DEG:As,generateUUID:Ei,clamp:Pt,euclideanModulo:ua,mapLinear:wu,inverseLerp:Tu,lerp:ys,damp:Au,pingpong:Ru,smoothstep:Cu,smootherstep:Pu,randInt:Lu,randFloat:Du,randFloatSpread:Iu,seededRandom:Uu,degToRad:Nu,radToDeg:Fu,isPowerOfTwo:Ou,ceilPowerOfTwo:Bu,floorPowerOfTwo:ku,setQuaternionFromProperEuler:zu,normalize:Wt,denormalize:Wi};class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,n,s,r,o,a,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],d=s[6],y=s[1],M=s[4],x=s[7],L=s[2],T=s[5],A=s[8];return r[0]=o*_+a*y+l*L,r[3]=o*p+a*M+l*T,r[6]=o*d+a*x+l*A,r[1]=c*_+u*y+h*L,r[4]=c*p+u*M+h*T,r[7]=c*d+u*x+h*A,r[2]=f*_+m*y+g*L,r[5]=f*p+m*M+g*T,r[8]=f*d+m*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,m=c*r-o*l,g=t*h+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rr.makeScale(e,t)),this}rotate(e){return this.premultiply(Rr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new tt;function fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){const i=Mr("canvas");return i.style.display="block",i}const Ua={};function xs(i){i in Ua||(Ua[i]=!0,console.warn(i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Gu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const at={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?br:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Na=[.64,.33,.3,.6,.15,.06],Fa=[.2126,.7152,.0722],Oa=[.3127,.329],Ba=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ka=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[os]:{primaries:Na,whitePoint:Oa,transfer:br,toXYZ:Ba,fromXYZ:ka,luminanceCoefficients:Fa,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:Na,whitePoint:Oa,transfer:mt,toXYZ:Ba,fromXYZ:ka,luminanceCoefficients:Fa,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});let Ri;class Xu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=Mr("canvas")),Ri.width=e.width,Ri.height=e.height;const n=Ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qu=0;class pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cr(s[o].image)):r.push(Cr(s[o]))}else r=Cr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Cr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yu=0;class Gt extends bi{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=xi,s=xi,r=wn,o=vi,a=Mn,l=Vn,c=Gt.DEFAULT_ANISOTROPY,u=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Ei(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=tc;Gt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,x=(m+1)/2,L=(d+1)/2,T=(u+f)/4,A=(h+_)/4,P=(g+p)/4;return M>x&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=A/n):x>L?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=A/r,s=P/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $u extends bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Gt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new pc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends $u{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class mc extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zu extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==m||u!==g){let p=1-a;const d=l*f+c*m+u*g+h*_,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const L=Math.sqrt(M),T=Math.atan2(L,d*y);p=Math.sin(p*T)/L,a=Math.sin(a*T)/L}const x=a*y;if(l=l*p+f*x,c=c*p+m*x,u=u*p+g*x,h=h*p+_*x,p===1-a){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*m-c*f,e[t+1]=l*g+u*f+c*h-a*m,e[t+2]=c*g+u*m+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"YZX":this._x=f*u*h+c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h-f*m*g;break;case"XZY":this._x=f*u*h-c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(za.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(za.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pr.copy(this).projectOnVector(e),this.sub(Pr)}reflect(e){return this.sub(Pr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pr=new D,za=new ii;class wi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),Bs.subVectors(this.max,us),Ci.subVectors(e.a,us),Pi.subVectors(e.b,us),Li.subVectors(e.c,us),Xn.subVectors(Pi,Ci),qn.subVectors(Li,Pi),oi.subVectors(Ci,Li);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-oi.z,oi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,oi.z,0,-oi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-oi.y,oi.x,0];return!Lr(t,Ci,Pi,Li,Bs)||(t=[1,0,0,0,1,0,0,0,1],!Lr(t,Ci,Pi,Li,Bs))?!1:(ks.crossVectors(Xn,qn),t=[ks.x,ks.y,ks.z],Lr(t,Ci,Pi,Li,Bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pn=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,Os=new wi,Ci=new D,Pi=new D,Li=new D,Xn=new D,qn=new D,oi=new D,us=new D,Bs=new D,ks=new D,ai=new D;function Lr(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ai.fromArray(i,r);const a=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=e.dot(ai),c=t.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const ju=new wi,hs=new D,Dr=new D;class Is{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ju.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);const t=hs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(Dr)),this.expandByPoint(hs.copy(e.center).sub(Dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new D,Ir=new D,zs=new D,Yn=new D,Ur=new D,Hs=new D,Nr=new D;class ha{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ir.copy(e).add(t).multiplyScalar(.5),zs.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(Ir);const r=e.distanceTo(t)*.5,o=-this.direction.dot(zs),a=Yn.dot(this.direction),l=-Yn.dot(zs),c=Yn.lengthSq(),u=Math.abs(1-o*o);let h,f,m,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ir).addScaledVector(zs,f),m}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);const n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,s,r){Ur.subVectors(t,e),Hs.subVectors(n,e),Nr.crossVectors(Ur,Hs);let o=this.direction.dot(Nr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,e);const l=a*this.direction.dot(Hs.crossVectors(Yn,Hs));if(l<0)return null;const c=a*this.direction.dot(Ur.cross(Yn));if(c<0||l+c>o)return null;const u=-a*Yn.dot(Nr);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,n,s,r,o,a,l,c,u,h,f,m,g,_,p){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,m,g,_,p)}set(e,t,n,s,r,o,a,l,c,u,h,f,m,g,_,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),o=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,m=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+g,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ku,e,Ju)}lookAt(e,t,n){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),$n.crossVectors(n,Qt),$n.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),$n.crossVectors(n,Qt)),$n.normalize(),Vs.crossVectors(Qt,$n),s[0]=$n.x,s[4]=Vs.x,s[8]=Qt.x,s[1]=$n.y,s[5]=Vs.y,s[9]=Qt.y,s[2]=$n.z,s[6]=Vs.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],d=n[14],y=n[3],M=n[7],x=n[11],L=n[15],T=s[0],A=s[4],P=s[8],S=s[12],v=s[1],R=s[5],z=s[9],B=s[13],I=s[2],N=s[6],k=s[10],Y=s[14],H=s[3],j=s[7],ae=s[11],q=s[15];return r[0]=o*T+a*v+l*I+c*H,r[4]=o*A+a*R+l*N+c*j,r[8]=o*P+a*z+l*k+c*ae,r[12]=o*S+a*B+l*Y+c*q,r[1]=u*T+h*v+f*I+m*H,r[5]=u*A+h*R+f*N+m*j,r[9]=u*P+h*z+f*k+m*ae,r[13]=u*S+h*B+f*Y+m*q,r[2]=g*T+_*v+p*I+d*H,r[6]=g*A+_*R+p*N+d*j,r[10]=g*P+_*z+p*k+d*ae,r[14]=g*S+_*B+p*Y+d*q,r[3]=y*T+M*v+x*I+L*H,r[7]=y*A+M*R+x*N+L*j,r[11]=y*P+M*z+x*k+L*ae,r[15]=y*S+M*B+x*Y+L*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*m-n*l*m)+_*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*u-r*l*u)+p*(+t*c*h-t*a*m-r*o*h+n*o*m+r*a*u-n*c*u)+d*(-s*a*u-t*l*h+t*a*f+s*o*h-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],d=e[15],y=h*p*c-_*f*c+_*l*m-a*p*m-h*l*d+a*f*d,M=g*f*c-u*p*c-g*l*m+o*p*m+u*l*d-o*f*d,x=u*_*c-g*h*c+g*a*m-o*_*m-u*a*d+o*h*d,L=g*h*l-u*_*l-g*a*f+o*_*f+u*a*p-o*h*p,T=t*y+n*M+s*x+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=y*A,e[1]=(_*f*r-h*p*r-_*s*m+n*p*m+h*s*d-n*f*d)*A,e[2]=(a*p*r-_*l*r+_*s*c-n*p*c-a*s*d+n*l*d)*A,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*m-n*l*m)*A,e[4]=M*A,e[5]=(u*p*r-g*f*r+g*s*m-t*p*m-u*s*d+t*f*d)*A,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*d-t*l*d)*A,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*m+t*l*m)*A,e[8]=x*A,e[9]=(g*h*r-u*_*r-g*n*m+t*_*m+u*n*d-t*h*d)*A,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*d+t*a*d)*A,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*m-t*a*m)*A,e[12]=L*A,e[13]=(u*_*s-g*h*s+g*n*f-t*_*f-u*n*p+t*h*p)*A,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*p-t*a*p)*A,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,m=r*u,g=r*h,_=o*u,p=o*h,d=a*h,y=l*c,M=l*u,x=l*h,L=n.x,T=n.y,A=n.z;return s[0]=(1-(_+d))*L,s[1]=(m+x)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(m-x)*T,s[5]=(1-(f+d))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+M)*A,s[9]=(p-y)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);const c=1/r,u=1/o,h=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,t.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zn){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let m,g;if(a===zn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn){const l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*c,m=(n+s)*u;let g,_;if(a===zn)g=(o+r)*h,_=-2*h;else if(a===vr)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Di=new D,pn=new ft,Ku=new D(0,0,0),Ju=new D(1,1,1),$n=new D,Vs=new D,Qt=new D,Ha=new ft,Va=new ii;class An{constructor(e=0,t=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Va.setFromEuler(this),this.setFromQuaternion(Va,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class da{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qu=0;const Ga=new D,Ii=new ii,Dn=new ft,Gs=new D,ds=new D,eh=new D,th=new ii,Wa=new D(1,0,0),Xa=new D(0,1,0),qa=new D(0,0,1),Ya={type:"added"},nh={type:"removed"},Ui={type:"childadded",child:null},Fr={type:"childremoved",child:null};class Bt extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new D,t=new An,n=new ii,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new tt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(Wa,e)}rotateY(e){return this.rotateOnAxis(Xa,e)}rotateZ(e){return this.rotateOnAxis(qa,e)}translateOnAxis(e,t){return Ga.copy(e).applyQuaternion(this.quaternion),this.position.add(Ga.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wa,e)}translateY(e){return this.translateOnAxis(Xa,e)}translateZ(e){return this.translateOnAxis(qa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ds,Gs,this.up):Dn.lookAt(Gs,ds,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ya),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nh),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ya),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,eh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Bt.DEFAULT_UP=new D(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new D,In=new D,Or=new D,Un=new D,Ni=new D,Fi=new D,$a=new D,Br=new D,kr=new D,zr=new D,Hr=new _t,Vr=new _t,Gr=new _t;class vn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),In.subVectors(n,t),Or.subVectors(e,t);const o=mn.dot(mn),a=mn.dot(In),l=mn.dot(Or),c=In.dot(In),u=In.dot(Or),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,m=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hr.setScalar(0),Vr.setScalar(0),Gr.setScalar(0),Hr.fromBufferAttribute(e,t),Vr.fromBufferAttribute(e,n),Gr.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hr,r.x),o.addScaledVector(Vr,r.y),o.addScaledVector(Gr,r.z),o}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),In.subVectors(e,t),mn.cross(In).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),mn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return vn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ni.subVectors(s,n),Fi.subVectors(r,n),Br.subVectors(e,n);const l=Ni.dot(Br),c=Fi.dot(Br);if(l<=0&&c<=0)return t.copy(n);kr.subVectors(e,s);const u=Ni.dot(kr),h=Fi.dot(kr);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ni,o);zr.subVectors(e,r);const m=Ni.dot(zr),g=Fi.dot(zr);if(g>=0&&m<=g)return t.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Fi,a);const p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return $a.subVectors(r,s),a=(h-u)/(h-u+(m-g)),t.copy(s).addScaledVector($a,a);const d=1/(p+_+f);return o=_*d,a=f*d,t.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Wr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=ua(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wr(o,r,e+1/3),this.g=Wr(o,r,e),this.b=Wr(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return at.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Pt(Ht.r*255,0,255))*65536+Math.round(Pt(Ht.g*255,0,255))*256+Math.round(Pt(Ht.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Ot){at.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Ws);const n=ys(Zn.h,Ws.h,t),s=ys(Zn.s,Ws.s,t),r=ys(Zn.l,Ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new it;it.NAMES=gc;let ih=0;class Us extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Ei(),this.name="",this.blending=Zi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=fo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _c extends Us{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new D,Xs=new ce;class yn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=La,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==La&&(e.usage=this.usage),e}}class xc extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vc extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sh=0;const an=new ft,Xr=new Bt,Oi=new D,en=new wi,fs=new wi,Ft=new D;class rn extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fc(e)?vc:xc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Xr.lookAt(e),Xr.updateMatrix(),this.applyMatrix4(Xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(en.min,fs.min),en.expandByPoint(Ft),Ft.addVectors(en.max,fs.max),en.expandByPoint(Ft)):(en.expandByPoint(fs.min),en.expandByPoint(fs.max))}en.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ft.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(e,c),Ft.add(Oi)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;const c=new D,u=new D,h=new D,f=new ce,m=new ce,g=new ce,_=new D,p=new D;function d(P,S,v){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),u.sub(c),h.sub(c),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(R),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),a[P].add(_),a[S].add(_),a[v].add(_),l[P].add(p),l[S].add(p),l[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,S=y.length;P<S;++P){const v=y[P],R=v.start,z=v.count;for(let B=R,I=R+z;B<I;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const M=new D,x=new D,L=new D,T=new D;function A(P){L.fromBufferAttribute(s,P),T.copy(L);const S=a[P];M.copy(S),M.sub(L.multiplyScalar(L.dot(S))).normalize(),x.crossVectors(T,S);const R=x.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,S=y.length;P<S;++P){const v=y[P],R=v.start,z=v.count;for(let B=R,I=R+z;B<I;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let d=0;d<u;d++)f[g++]=c[m++]}return new yn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Za=new ft,li=new ha,qs=new Is,ja=new D,Ys=new D,$s=new D,Zs=new D,qr=new D,js=new D,Ka=new D,Ks=new D;class oe extends Bt{constructor(e=new rn,t=new _c){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(qr.fromBufferAttribute(h,e),o?js.addScaledVector(qr,u):js.addScaledVector(qr.sub(t),u))}t.add(js)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(qs.containsPoint(li.origin)===!1&&(li.intersectSphere(qs,ja)===null||li.origin.distanceToSquared(ja)>(e.far-e.near)**2))&&(Za.copy(r).invert(),li.copy(e.ray).applyMatrix4(Za),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=y,L=M;x<L;x+=3){const T=a.getX(x),A=a.getX(x+1),P=a.getX(x+2);s=Js(this,d,e,n,c,u,h,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const y=a.getX(p),M=a.getX(p+1),x=a.getX(p+2);s=Js(this,o,e,n,c,u,h,y,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=y,L=M;x<L;x+=3){const T=x,A=x+1,P=x+2;s=Js(this,d,e,n,c,u,h,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const y=p,M=p+1,x=p+2;s=Js(this,o,e,n,c,u,h,y,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function rh(i,e,t,n,s,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ni,a),l===null)return null;Ks.copy(a),Ks.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ks);return c<t.near||c>t.far?null:{distance:c,point:Ks.clone(),object:i}}function Js(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ys),i.getVertexPosition(l,$s),i.getVertexPosition(c,Zs);const u=rh(i,e,t,n,Ys,$s,Zs,Ka);if(u){const h=new D;vn.getBarycoord(Ka,Ys,$s,Zs,h),s&&(u.uv=vn.getInterpolatedAttribute(s,a,l,c,h,new ce)),r&&(u.uv1=vn.getInterpolatedAttribute(r,a,l,c,h,new ce)),o&&(u.normal=vn.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};vn.getNormal(Ys,$s,Zs,f.normal),u.face=f,u.barycoord=h}return u}class W extends rn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2));function g(_,p,d,y,M,x,L,T,A,P,S){const v=x/A,R=L/P,z=x/2,B=L/2,I=T/2,N=A+1,k=P+1;let Y=0,H=0;const j=new D;for(let ae=0;ae<k;ae++){const q=ae*R-B;for(let me=0;me<N;me++){const Be=me*v-z;j[_]=Be*y,j[p]=q*M,j[d]=I,c.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[d]=T>0?1:-1,u.push(j.x,j.y,j.z),h.push(me/A),h.push(1-ae/P),Y+=1}}for(let ae=0;ae<P;ae++)for(let q=0;q<A;q++){const me=f+q+N*ae,Be=f+q+N*(ae+1),Z=f+(q+1)+N*(ae+1),ie=f+(q+1)+N*ae;l.push(me,Be,ie),l.push(Be,Z,ie),H+=6}a.addGroup(m,H,S),m+=H,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new W(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){const e={};for(let t=0;t<i.length;t++){const n=ss(i[t]);for(const s in n)e[s]=n[s]}return e}function oh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const ah={clone:ss,merge:Xt};var lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ch=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Us{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lh,this.fragmentShader=ch,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yc extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new D,Ja=new ce,Qa=new ce;class nn extends yc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Ja,Qa),t.subVectors(Qa,Ja)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bi=-90,ki=1;class uh extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(Bi,ki,e,t);s.layers=this.layers,this.add(s);const r=new nn(Bi,ki,e,t);r.layers=this.layers,this.add(r);const o=new nn(Bi,ki,e,t);o.layers=this.layers,this.add(o);const a=new nn(Bi,ki,e,t);a.layers=this.layers,this.add(a);const l=new nn(Bi,ki,e,t);l.layers=this.layers,this.add(l);const c=new nn(Bi,ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sc extends Gt{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:es,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hh extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new W(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Qn});r.uniforms.tEquirect.value=t;const o=new oe(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=wn),new uh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Yr=new D,dh=new D,fh=new tt;class Jn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Yr.subVectors(n,t).cross(dh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Yr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fh.getNormalMatrix(e),s=this.coplanarPoint(Yr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new Is,Qs=new D;class fa{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],d=s[12],y=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,p-m,x-d).normalize(),n[1].setComponents(l+r,f+c,p+m,x+d).normalize(),n[2].setComponents(l+o,f+u,p+g,x+y).normalize(),n[3].setComponents(l-o,f-u,p-g,x-y).normalize(),n[4].setComponents(l-a,f-h,p-_,x-M).normalize(),t===zn)n[5].setComponents(l+a,f+h,p+_,x+M).normalize();else if(t===vr)n[5].setComponents(a,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Qs.x=s.normal.x>0?e.max.x:e.min.x,Qs.y=s.normal.y>0?e.max.y:e.min.y,Qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ph(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){const g=h[f],_=h[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){const _=h[m];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Zt extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,m=[],g=[],_=[],p=[];for(let d=0;d<u;d++){const y=d*f-o;for(let M=0;M<c;M++){const x=M*h-r;g.push(x,-y,0),_.push(0,0,1),p.push(M/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){const M=y+c*d,x=y+c*(d+1),L=y+1+c*(d+1),T=y+1+c*d;m.push(M,x,T),m.push(x,L,T)}this.setIndex(m),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.widthSegments,e.heightSegments)}}var mh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gh=`#ifdef USE_ALPHAHASH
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
#endif`,_h=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yh=`#ifdef USE_AOMAP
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
#endif`,Sh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bh=`#ifdef USE_BATCHING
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
#endif`,Eh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Th=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ah=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rh=`#ifdef USE_IRIDESCENCE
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
#endif`,Ch=`#ifdef USE_BUMPMAP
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
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Oh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bh=`#define PI 3.141592653589793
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
} // validated`,kh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zh=`vec3 transformedNormal = objectNormal;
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
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xh="gl_FragColor = linearToOutputTexel( gl_FragColor );",qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yh=`#ifdef USE_ENVMAP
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
#endif`,$h=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zh=`#ifdef USE_ENVMAP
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
#endif`,jh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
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
#endif`,Jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nd=`#ifdef USE_GRADIENTMAP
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
}`,id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,od=`uniform bool receiveShadow;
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
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dd=`PhysicalMaterial material;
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
#endif`,fd=`struct PhysicalMaterial {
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
}`,pd=`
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_d=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Od=`#ifdef USE_NORMALMAP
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
#endif`,Bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$d=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qd=`float getShadowMask() {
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
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,nf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gf=`uniform sampler2D t2D;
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`#include <common>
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
}`,Sf=`#if DEPTH_PACKING == 3200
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
}`,bf=`#define DISTANCE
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
}`,Ef=`#define DISTANCE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`uniform float scale;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Lf=`#define LAMBERT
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
}`,Df=`#define LAMBERT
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
}`,If=`#define MATCAP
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
}`,Uf=`#define MATCAP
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
}`,Nf=`#define NORMAL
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
}`,Ff=`#define NORMAL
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
}`,Of=`#define PHONG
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
}`,Bf=`#define PHONG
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
}`,kf=`#define STANDARD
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
}`,zf=`#define STANDARD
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
}`,Hf=`#define TOON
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
}`,Vf=`#define TOON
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
}`,Gf=`uniform float size;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Xf=`#include <common>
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
}`,qf=`uniform vec3 color;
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
}`,Yf=`uniform float rotation;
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
}`,$f=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:mh,alphahash_pars_fragment:gh,alphamap_fragment:_h,alphamap_pars_fragment:xh,alphatest_fragment:vh,alphatest_pars_fragment:Mh,aomap_fragment:yh,aomap_pars_fragment:Sh,batching_pars_vertex:bh,batching_vertex:Eh,begin_vertex:wh,beginnormal_vertex:Th,bsdfs:Ah,iridescence_fragment:Rh,bumpmap_pars_fragment:Ch,clipping_planes_fragment:Ph,clipping_planes_pars_fragment:Lh,clipping_planes_pars_vertex:Dh,clipping_planes_vertex:Ih,color_fragment:Uh,color_pars_fragment:Nh,color_pars_vertex:Fh,color_vertex:Oh,common:Bh,cube_uv_reflection_fragment:kh,defaultnormal_vertex:zh,displacementmap_pars_vertex:Hh,displacementmap_vertex:Vh,emissivemap_fragment:Gh,emissivemap_pars_fragment:Wh,colorspace_fragment:Xh,colorspace_pars_fragment:qh,envmap_fragment:Yh,envmap_common_pars_fragment:$h,envmap_pars_fragment:Zh,envmap_pars_vertex:jh,envmap_physical_pars_fragment:ad,envmap_vertex:Kh,fog_vertex:Jh,fog_pars_vertex:Qh,fog_fragment:ed,fog_pars_fragment:td,gradientmap_pars_fragment:nd,lightmap_pars_fragment:id,lights_lambert_fragment:sd,lights_lambert_pars_fragment:rd,lights_pars_begin:od,lights_toon_fragment:ld,lights_toon_pars_fragment:cd,lights_phong_fragment:ud,lights_phong_pars_fragment:hd,lights_physical_fragment:dd,lights_physical_pars_fragment:fd,lights_fragment_begin:pd,lights_fragment_maps:md,lights_fragment_end:gd,logdepthbuf_fragment:_d,logdepthbuf_pars_fragment:xd,logdepthbuf_pars_vertex:vd,logdepthbuf_vertex:Md,map_fragment:yd,map_pars_fragment:Sd,map_particle_fragment:bd,map_particle_pars_fragment:Ed,metalnessmap_fragment:wd,metalnessmap_pars_fragment:Td,morphinstance_vertex:Ad,morphcolor_vertex:Rd,morphnormal_vertex:Cd,morphtarget_pars_vertex:Pd,morphtarget_vertex:Ld,normal_fragment_begin:Dd,normal_fragment_maps:Id,normal_pars_fragment:Ud,normal_pars_vertex:Nd,normal_vertex:Fd,normalmap_pars_fragment:Od,clearcoat_normal_fragment_begin:Bd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Hd,opaque_fragment:Vd,packing:Gd,premultiplied_alpha_fragment:Wd,project_vertex:Xd,dithering_fragment:qd,dithering_pars_fragment:Yd,roughnessmap_fragment:$d,roughnessmap_pars_fragment:Zd,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:Kd,shadowmap_vertex:Jd,shadowmask_pars_fragment:Qd,skinbase_vertex:ef,skinning_pars_vertex:tf,skinning_vertex:nf,skinnormal_vertex:sf,specularmap_fragment:rf,specularmap_pars_fragment:of,tonemapping_fragment:af,tonemapping_pars_fragment:lf,transmission_fragment:cf,transmission_pars_fragment:uf,uv_pars_fragment:hf,uv_pars_vertex:df,uv_vertex:ff,worldpos_vertex:pf,background_vert:mf,background_frag:gf,backgroundCube_vert:_f,backgroundCube_frag:xf,cube_vert:vf,cube_frag:Mf,depth_vert:yf,depth_frag:Sf,distanceRGBA_vert:bf,distanceRGBA_frag:Ef,equirect_vert:wf,equirect_frag:Tf,linedashed_vert:Af,linedashed_frag:Rf,meshbasic_vert:Cf,meshbasic_frag:Pf,meshlambert_vert:Lf,meshlambert_frag:Df,meshmatcap_vert:If,meshmatcap_frag:Uf,meshnormal_vert:Nf,meshnormal_frag:Ff,meshphong_vert:Of,meshphong_frag:Bf,meshphysical_vert:kf,meshphysical_frag:zf,meshtoon_vert:Hf,meshtoon_frag:Vf,points_vert:Gf,points_frag:Wf,shadow_vert:Xf,shadow_frag:qf,sprite_vert:Yf,sprite_frag:$f},ye={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},En={basic:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new it(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Xt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Xt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new it(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Xt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Xt([ye.points,ye.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Xt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Xt([ye.common,ye.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Xt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Xt([ye.sprite,ye.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Xt([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Xt([ye.lights,ye.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};En.physical={uniforms:Xt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const er={r:0,b:0,g:0},ui=new An,Zf=new ft;function jf(i,e,t,n,s,r,o){const a=new it(0);let l=r===!0?0:1,c,u,h=null,f=0,m=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1;const x=g(y);x===null?d(a,l):x&&x.isColor&&(d(x,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,M){const x=g(M);x&&(x.isCubeTexture||x.mapping===Sr)?(u===void 0&&(u=new oe(new W(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ss(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ui.copy(M.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zf.makeRotationFromEuler(ui)),u.material.toneMapped=at.getTransfer(x.colorSpace)!==mt,(h!==x||f!==x.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new oe(new Zt(2,2),new si({name:"BackgroundMaterial",uniforms:ss(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=at.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,M){y.getRGB(er,Mc(i)),n.buffers.color.setClear(er.r,er.g,er.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:_,addToRenderList:p}}function Kf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(v,R,z,B,I){let N=!1;const k=h(B,z,R);r!==k&&(r=k,c(r.object)),N=m(v,B,z,I),N&&g(v,B,z,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(v,R,z,B),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,R,z){const B=z.wireframe===!0;let I=n[v.id];I===void 0&&(I={},n[v.id]=I);let N=I[R.id];N===void 0&&(N={},I[R.id]=N);let k=N[B];return k===void 0&&(k=f(l()),N[B]=k),k}function f(v){const R=[],z=[],B=[];for(let I=0;I<t;I++)R[I]=0,z[I]=0,B[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:B,object:v,attributes:{},index:null}}function m(v,R,z,B){const I=r.attributes,N=R.attributes;let k=0;const Y=z.getAttributes();for(const H in Y)if(Y[H].location>=0){const ae=I[H];let q=N[H];if(q===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(q=v.instanceColor)),ae===void 0||ae.attribute!==q||q&&ae.data!==q.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(v,R,z,B){const I={},N=R.attributes;let k=0;const Y=z.getAttributes();for(const H in Y)if(Y[H].location>=0){let ae=N[H];ae===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor));const q={};q.attribute=ae,ae&&ae.data&&(q.data=ae.data),I[H]=q,k++}r.attributes=I,r.attributesNum=k,r.index=B}function _(){const v=r.newAttributes;for(let R=0,z=v.length;R<z;R++)v[R]=0}function p(v){d(v,0)}function d(v,R){const z=r.newAttributes,B=r.enabledAttributes,I=r.attributeDivisors;z[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),I[v]!==R&&(i.vertexAttribDivisor(v,R),I[v]=R)}function y(){const v=r.newAttributes,R=r.enabledAttributes;for(let z=0,B=R.length;z<B;z++)R[z]!==v[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function M(v,R,z,B,I,N,k){k===!0?i.vertexAttribIPointer(v,R,z,I,N):i.vertexAttribPointer(v,R,z,B,I,N)}function x(v,R,z,B){_();const I=B.attributes,N=z.getAttributes(),k=R.defaultAttributeValues;for(const Y in N){const H=N[Y];if(H.location>=0){let j=I[Y];if(j===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){const ae=j.normalized,q=j.itemSize,me=e.get(j);if(me===void 0)continue;const Be=me.buffer,Z=me.type,ie=me.bytesPerElement,xe=Z===i.INT||Z===i.UNSIGNED_INT||j.gpuType===ia;if(j.isInterleavedBufferAttribute){const se=j.data,Ce=se.stride,ze=j.offset;if(se.isInstancedInterleavedBuffer){for(let Ie=0;Ie<H.locationSize;Ie++)d(H.location+Ie,se.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)p(H.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Ie=0;Ie<H.locationSize;Ie++)M(H.location+Ie,q/H.locationSize,Z,ae,Ce*ie,(ze+q/H.locationSize*Ie)*ie,xe)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)d(H.location+se,j.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<H.locationSize;se++)p(H.location+se);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let se=0;se<H.locationSize;se++)M(H.location+se,q/H.locationSize,Z,ae,q*ie,q/H.locationSize*se*ie,xe)}}else if(k!==void 0){const ae=k[Y];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(H.location,ae);break;case 3:i.vertexAttrib3fv(H.location,ae);break;case 4:i.vertexAttrib4fv(H.location,ae);break;default:i.vertexAttrib1fv(H.location,ae)}}}}y()}function L(){P();for(const v in n){const R=n[v];for(const z in R){const B=R[z];for(const I in B)u(B[I].object),delete B[I];delete R[z]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const R=n[v.id];for(const z in R){const B=R[z];for(const I in B)u(B[I].object),delete B[I];delete R[z]}delete n[v.id]}function A(v){for(const R in n){const z=n[R];if(z[v.id]===void 0)continue;const B=z[v.id];for(const I in B)u(B[I].object),delete B[I];delete z[v.id]}}function P(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Jf(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,n,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Tn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:L,maxSamples:T}}function ep(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Jn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||s;return s=f,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const y=r?0:n,M=y*4;let x=d.clippingState||null;l.value=x,x=u(g,f,M,m);for(let L=0;L!==M;++L)x[L]=t[L];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,m,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const d=m+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,x=m;M!==_;++M,x+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function tp(i){let e=new WeakMap;function t(o,a){return a===yo?o.mapping=es:a===So&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===yo||a===So)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new hh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Ec extends yc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qi=4,el=[.125,.215,.35,.446,.526,.582],_i=20,$r=new Ec,tl=new it;let Zr=null,jr=0,Kr=0,Jr=!1;const pi=(1+Math.sqrt(5))/2,zi=1/pi,nl=[new D(-pi,zi,0),new D(pi,zi,0),new D(-zi,0,pi),new D(zi,0,pi),new D(0,pi,-zi),new D(0,pi,zi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class il{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Zr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),Kr=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zr,jr,Kr),this._renderer.xr.enabled=Jr,e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),Kr=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Ds,format:Mn,colorSpace:os,depthBuffer:!1},s=sl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=np(r)),this._blurMaterial=ip(r,e,t)}return s}_compileMaterial(e){const t=new oe(this._lodPlanes[0],e);this._renderer.compile(t,$r)}_sceneToCubeUV(e,t,n,s){const a=new nn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(tl),u.toneMapping=ei,u.autoClear=!1;const m=new _c({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new oe(new W,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(tl),_=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):y===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const M=this._cubeSize;tr(s,y*M,d>2?M:0,M,M),u.setRenderTarget(s),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===es||e.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;tr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,$r)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nl[(s-r-1)%nl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new oe(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*_i-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):_i;p>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${_i}`);const d=[];let y=0;for(let A=0;A<_i;++A){const P=A/_,S=Math.exp(-P*P/2);d.push(S),A===0?y+=S:A<p&&(y+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[s],L=3*x*(s>M-qi?s-M+qi:0),T=4*(this._cubeSize-x);tr(t,L,T,3*x,2*x),l.setRenderTarget(t),l.render(h,$r)}}function np(i){const e=[],t=[],n=[];let s=i;const r=i-qi+1+el.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-qi?l=el[o-i+qi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,_=3,p=2,d=1,y=new Float32Array(_*g*m),M=new Float32Array(p*g*m),x=new Float32Array(d*g*m);for(let T=0;T<m;T++){const A=T%3*2/3-1,P=T>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(S,_*g*T),M.set(f,p*g*T);const v=[T,T,T,T,T,T];x.set(v,d*g*T)}const L=new rn;L.setAttribute("position",new yn(y,_)),L.setAttribute("uv",new yn(M,p)),L.setAttribute("faceIndex",new yn(x,d)),e.push(L),s>qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sl(i,e,t){const n=new yi(i,e,t);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ip(i,e,t){const n=new Float32Array(_i),s=new D(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pa(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function rl(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ol(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function pa(){return`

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
	`}function sp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===yo||l===So,u=l===es||l===ts;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new il(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new il(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function rp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function op(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const _=m[g];for(let p=0,d=_.length;p<d;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let M=0,x=y.length;M<x;M+=3){const L=y[M+0],T=y[M+1],A=y[M+2];f.push(L,T,T,A,A,L)}}else if(g!==void 0){const y=g.array;_=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const L=M+0,T=M+1,A=M+2;f.push(L,T,T,A,A,L)}}else return;const p=new(fc(f)?vc:xc)(f,1);p.version=_;const d=r.get(h);d&&e.remove(d),r.set(h,p)}function u(h){const f=r.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ap(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*o,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,n,1)}function h(f,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*_[y];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cp(i,e,t){const n=new WeakMap,s=new _t;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var m=v;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let L=a.attributes.position.count*x,T=1;L>e.maxTextureSize&&(T=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const A=new Float32Array(L*T*4*h),P=new mc(A,L,T,h);P.type=Tn,P.needsUpdate=!0;const S=x*4;for(let R=0;R<h;R++){const z=d[R],B=y[R],I=M[R],N=L*T*4*R;for(let k=0;k<z.count;k++){const Y=k*S;g===!0&&(s.fromBufferAttribute(z,k),A[N+Y+0]=s.x,A[N+Y+1]=s.y,A[N+Y+2]=s.z,A[N+Y+3]=0),_===!0&&(s.fromBufferAttribute(B,k),A[N+Y+4]=s.x,A[N+Y+5]=s.y,A[N+Y+6]=s.z,A[N+Y+7]=0),p===!0&&(s.fromBufferAttribute(I,k),A[N+Y+8]=s.x,A[N+Y+9]=s.y,A[N+Y+10]=s.z,A[N+Y+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new ce(L,T)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function up(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class wc extends Gt{constructor(e,t,n,s,r,o,a,l,c,u=ji){if(u!==ji&&u!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ji&&(n=Mi),n===void 0&&u===is&&(n=ns),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Tc=new Gt,al=new wc(1,1),Ac=new mc,Rc=new Zu,Cc=new Sc,ll=[],cl=[],ul=new Float32Array(16),hl=new Float32Array(9),dl=new Float32Array(4);function as(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ll[s];if(r===void 0&&(r=new Float32Array(s),ll[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Er(i,e){let t=cl[e];t===void 0&&(t=new Int32Array(e),cl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function mp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;dl.set(n),i.uniformMatrix2fv(this.addr,!1,dl),Dt(t,n)}}function gp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;hl.set(n),i.uniformMatrix3fv(this.addr,!1,hl),Dt(t,n)}}function _p(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;ul.set(n),i.uniformMatrix4fv(this.addr,!1,ul),Dt(t,n)}}function xp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Mp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Sp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function wp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Tp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(al.compareFunction=dc,r=al):r=Tc,t.setTexture2D(e||r,s)}function Ap(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rc,s)}function Rp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cc,s)}function Cp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ac,s)}function Pp(i){switch(i){case 5126:return hp;case 35664:return dp;case 35665:return fp;case 35666:return pp;case 35674:return mp;case 35675:return gp;case 35676:return _p;case 5124:case 35670:return xp;case 35667:case 35671:return vp;case 35668:case 35672:return Mp;case 35669:case 35673:return yp;case 5125:return Sp;case 36294:return bp;case 36295:return Ep;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return Cp}}function Lp(i,e){i.uniform1fv(this.addr,e)}function Dp(i,e){const t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function Ip(i,e){const t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function Up(i,e){const t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function Np(i,e){const t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fp(i,e){const t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Op(i,e){const t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bp(i,e){i.uniform1iv(this.addr,e)}function kp(i,e){i.uniform2iv(this.addr,e)}function zp(i,e){i.uniform3iv(this.addr,e)}function Hp(i,e){i.uniform4iv(this.addr,e)}function Vp(i,e){i.uniform1uiv(this.addr,e)}function Gp(i,e){i.uniform2uiv(this.addr,e)}function Wp(i,e){i.uniform3uiv(this.addr,e)}function Xp(i,e){i.uniform4uiv(this.addr,e)}function qp(i,e,t){const n=this.cache,s=e.length,r=Er(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tc,r[o])}function Yp(i,e,t){const n=this.cache,s=e.length,r=Er(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rc,r[o])}function $p(i,e,t){const n=this.cache,s=e.length,r=Er(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cc,r[o])}function Zp(i,e,t){const n=this.cache,s=e.length,r=Er(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ac,r[o])}function jp(i){switch(i){case 5126:return Lp;case 35664:return Dp;case 35665:return Ip;case 35666:return Up;case 35674:return Np;case 35675:return Fp;case 35676:return Op;case 5124:case 35670:return Bp;case 35667:case 35671:return kp;case 35668:case 35672:return zp;case 35669:case 35673:return Hp;case 5125:return Vp;case 36294:return Gp;case 36295:return Wp;case 36296:return Xp;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return Yp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Zp}}class Kp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pp(t.type)}}class Jp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jp(t.type)}}class Qp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Qr=/(\w+)(\])?(\[|\.)?/g;function fl(i,e){i.seq.push(e),i.map[e.id]=e}function em(i,e,t){const n=i.name,s=n.length;for(Qr.lastIndex=0;;){const r=Qr.exec(n),o=Qr.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fl(t,c===void 0?new Kp(a,i,e):new Jp(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Qp(a),fl(t,h)),t=h}}}class _r{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);em(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function pl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const tm=37297;let nm=0;function im(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ml=new tt;function sm(i){at._getMatrix(ml,at.workingColorSpace,i);const e=`mat3( ${ml.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+im(i.getShaderSource(e),o)}else return s}function rm(i,e){const t=sm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function om(i,e){let t;switch(e){case lu:t="Linear";break;case cu:t="Reinhard";break;case uu:t="Cineon";break;case ec:t="ACESFilmic";break;case du:t="AgX";break;case fu:t="Neutral";break;case hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nr=new D;function am(){at.getLuminanceCoefficients(nr);const i=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function cm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function um(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vs(i){return i!==""}function _l(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(hm,fm)}const dm=new Map;function fm(i,e){let t=nt[e];if(t===void 0){const n=dm.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jo(t)}const pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(i){return i.replace(pm,mm)}function mm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ml(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function _m(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case Sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:e="ENVMAP_MODE_REFRACTION";break}return e}function vm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case ou:e="ENVMAP_BLENDING_MIX";break;case au:e="ENVMAP_BLENDING_ADD";break}return e}function Mm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ym(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=gm(t),c=_m(t),u=xm(t),h=vm(t),f=Mm(t),m=lm(t),g=cm(r),_=s.createProgram();let p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),d.length>0&&(d+=`
`)):(p=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),d=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?nt.tonemapping_pars_fragment:"",t.toneMapping!==ei?om("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,rm("linearToOutputTexel",t.outputColorSpace),am(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),o=jo(o),o=_l(o,t),o=xl(o,t),a=jo(a),a=_l(a,t),a=xl(a,t),o=vl(o),a=vl(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Da?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Da?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=y+p+o,x=y+d+a,L=pl(s,s.VERTEX_SHADER,M),T=pl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,L),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(R){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(L).trim(),I=s.getShaderInfoLog(T).trim();let N=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,T);else{const Y=gl(s,L,"vertex"),H=gl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+Y+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||I==="")&&(k=!1);k&&(R.diagnostics={runnable:N,programLog:z,vertexShader:{log:B,prefix:p},fragmentShader:{log:I,prefix:d}})}s.deleteShader(L),s.deleteShader(T),P=new _r(s,_),S=um(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,tm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}let Sm=0;class bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Em(e),t.set(e,n)),n}}class Em{constructor(e){this.id=Sm++,this.code=e,this.usedTimes=0}}function wm(i,e,t,n,s,r,o){const a=new da,l=new bm,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,v,R,z,B){const I=z.fog,N=B.geometry,k=S.isMeshStandardMaterial?z.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),H=Y&&Y.mapping===Sr?Y.image.height:null,j=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ae=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=ae!==void 0?ae.length:0;let me=0;N.morphAttributes.position!==void 0&&(me=1),N.morphAttributes.normal!==void 0&&(me=2),N.morphAttributes.color!==void 0&&(me=3);let Be,Z,ie,xe;if(j){const lt=En[j];Be=lt.vertexShader,Z=lt.fragmentShader}else Be=S.vertexShader,Z=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),xe=l.getFragmentShaderID(S);const se=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),ze=B.isInstancedMesh===!0,Ie=B.isBatchedMesh===!0,je=!!S.map,K=!!S.matcap,re=!!Y,C=!!S.aoMap,Pe=!!S.lightMap,te=!!S.bumpMap,de=!!S.normalMap,he=!!S.displacementMap,Ve=!!S.emissiveMap,we=!!S.metalnessMap,E=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,J=S.dispersion>0,ee=S.iridescence>0,Q=S.sheen>0,Le=S.transmission>0,Me=b&&!!S.anisotropyMap,Se=V&&!!S.clearcoatMap,Je=V&&!!S.clearcoatNormalMap,le=V&&!!S.clearcoatRoughnessMap,Re=ee&&!!S.iridescenceMap,ke=ee&&!!S.iridescenceThicknessMap,qe=Q&&!!S.sheenColorMap,Ae=Q&&!!S.sheenRoughnessMap,rt=!!S.specularMap,Ye=!!S.specularColorMap,ot=!!S.specularIntensityMap,U=Le&&!!S.transmissionMap,ve=Le&&!!S.thicknessMap,$=!!S.gradientMap,ne=!!S.alphaMap,be=S.alphaTest>0,Ee=!!S.alphaHash,He=!!S.extensions;let St=ei;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(St=i.toneMapping);const It={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Be,fragmentShader:Z,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:xe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Ie,batchingColor:Ie&&B._colorsTexture!==null,instancing:ze,instancingColor:ze&&B.instanceColor!==null,instancingMorph:ze&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:os,alphaToCoverage:!!S.alphaToCoverage,map:je,matcap:K,envMap:re,envMapMode:re&&Y.mapping,envMapCubeUVHeight:H,aoMap:C,lightMap:Pe,bumpMap:te,normalMap:de,displacementMap:f&&he,emissiveMap:Ve,normalMapObjectSpace:de&&S.normalMapType===_u,normalMapTangentSpace:de&&S.normalMapType===hc,metalnessMap:we,roughnessMap:E,anisotropy:b,anisotropyMap:Me,clearcoat:V,clearcoatMap:Se,clearcoatNormalMap:Je,clearcoatRoughnessMap:le,dispersion:J,iridescence:ee,iridescenceMap:Re,iridescenceThicknessMap:ke,sheen:Q,sheenColorMap:qe,sheenRoughnessMap:Ae,specularMap:rt,specularColorMap:Ye,specularIntensityMap:ot,transmission:Le,transmissionMap:U,thicknessMap:ve,gradientMap:$,opaque:S.transparent===!1&&S.blending===Zi&&S.alphaToCoverage===!1,alphaMap:ne,alphaTest:be,alphaHash:Ee,combine:S.combine,mapUv:je&&_(S.map.channel),aoMapUv:C&&_(S.aoMap.channel),lightMapUv:Pe&&_(S.lightMap.channel),bumpMapUv:te&&_(S.bumpMap.channel),normalMapUv:de&&_(S.normalMap.channel),displacementMapUv:he&&_(S.displacementMap.channel),emissiveMapUv:Ve&&_(S.emissiveMap.channel),metalnessMapUv:we&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:Me&&_(S.anisotropyMap.channel),clearcoatMapUv:Se&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Je&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&_(S.sheenRoughnessMap.channel),specularMapUv:rt&&_(S.specularMap.channel),specularColorMapUv:Ye&&_(S.specularColorMap.channel),specularIntensityMapUv:ot&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:ve&&_(S.thicknessMap.channel),alphaMapUv:ne&&_(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(de||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(je||ne),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:je&&S.map.isVideoTexture===!0&&at.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:Ve&&S.emissiveMap.isVideoTexture===!0&&at.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===xn,flipSided:S.side===jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function d(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)v.push(R),v.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function y(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const v=g[S.type];let R;if(v){const z=En[v];R=ah.clone(z.uniforms)}else R=S.uniforms;return R}function L(S,v){let R;for(let z=0,B=u.length;z<B;z++){const I=u[z];if(I.cacheKey===v){R=I,++R.usedTimes;break}}return R===void 0&&(R=new ym(i,v,S,r),u.push(R)),R}function T(S){if(--S.usedTimes===0){const v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:P}}function Tm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Am(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,m,g,_,p){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=p),e++,d}function a(h,f,m,g,_,p){const d=o(h,f,m,g,_,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,f,m,g,_,p){const d=o(h,f,m,g,_,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||Am),n.length>1&&n.sort(f||yl),s.length>1&&s.sort(f||yl)}function u(){for(let h=e,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Rm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Sl,i.set(n,[o])):s>=r.length?(o=new Sl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new it};break;case"SpotLight":t={position:new D,direction:new D,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Pm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Lm=0;function Dm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Im(i){const e=new Cm,t=Pm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new ft,o=new ft;function a(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,y=0,M=0,x=0,L=0,T=0,A=0;c.sort(Dm);for(let S=0,v=c.length;S<v;S++){const R=c[S],z=R.color,B=R.intensity,I=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=z.r*B,h+=z.g*B,f+=z.b*B;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],B);A++}else if(R.isDirectionalLight){const k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Y=R.shadow,H=t.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=R.shadow.matrix,y++}n.directional[m]=k,m++}else if(R.isSpotLight){const k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(z).multiplyScalar(B),k.distance=I,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[_]=k;const Y=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,Y.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=Y.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=N,x++}_++}else if(R.isRectAreaLight){const k=e.get(R);k.color.copy(z).multiplyScalar(B),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=k,p++}else if(R.isPointLight){const k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const Y=R.shadow,H=t.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=k,g++}else if(R.isHemisphereLight){const k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(B),k.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[d]=k,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==L||P.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=L,P.numLightProbes=A,n.version=Lm++)}function l(c,u){let h=0,f=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const M=c[d];if(M.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(M.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function bl(i){const e=new Im(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Um(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new bl(i),e.set(s,[a])):r>=o.length?(a=new bl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Nm extends Us{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fm extends Us{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bm=`uniform sampler2D shadow_pass;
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
}`;function km(i,e,t){let n=new fa;const s=new ce,r=new ce,o=new _t,a=new Nm({depthPacking:gu}),l=new Fm,c={},u=t.maxTextureSize,h={[ni]:jt,[jt]:ni,[xn]:xn},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Om,fragmentShader:Bm}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new rn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new oe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let d=this.type;this.render=function(T,A,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Qn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=d!==On&&this.type===On,I=d===On&&this.type!==On;for(let N=0,k=T.length;N<k;N++){const Y=T[N],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const j=H.getFrameExtents();if(s.multiply(j),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||B===!0||I===!0){const q=this.type!==On?{minFilter:sn,magFilter:sn}:{};H.map!==null&&H.map.dispose(),H.map=new yi(s.x,s.y,q),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const ae=H.getViewportCount();for(let q=0;q<ae;q++){const me=H.getViewport(q);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),z.viewport(o),H.updateMatrices(Y,q),n=H.getFrustum(),x(A,P,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===On&&y(H,P),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(S,v,R)};function y(T,A){const P=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new yi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,m,_,null)}function M(T,A,P,S){let v=null;const R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)v=R;else if(v=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=v.uuid,B=A.uuid;let I=c[z];I===void 0&&(I={},c[z]=I);let N=I[B];N===void 0&&(N=v.clone(),I[B]=N,A.addEventListener("dispose",L)),v=N}if(v.visible=A.visible,v.wireframe=A.wireframe,S===On?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:h[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=i.properties.get(v);z.light=P}return v}function x(T,A,P,S,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===On)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const B=e.update(T),I=T.material;if(Array.isArray(I)){const N=B.groups;for(let k=0,Y=N.length;k<Y;k++){const H=N[k],j=I[H.materialIndex];if(j&&j.visible){const ae=M(T,j,S,v);T.onBeforeShadow(i,T,A,P,B,ae,H),i.renderBufferDirect(P,null,B,ae,T,H),T.onAfterShadow(i,T,A,P,B,ae,H)}}}else if(I.visible){const N=M(T,I,S,v);T.onBeforeShadow(i,T,A,P,B,N,null),i.renderBufferDirect(P,null,B,N,T,null),T.onAfterShadow(i,T,A,P,B,N,null)}}const z=T.children;for(let B=0,I=z.length;B<I;B++)x(z[B],A,P,S,v)}function L(T){T.target.removeEventListener("dispose",L);for(const P in c){const S=c[P],v=T.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const zm={[po]:mo,[go]:vo,[_o]:Mo,[Qi]:xo,[mo]:po,[vo]:go,[Mo]:_o,[xo]:Qi};function Hm(i,e){function t(){let U=!1;const ve=new _t;let $=null;const ne=new _t(0,0,0,0);return{setMask:function(be){$!==be&&!U&&(i.colorMask(be,be,be,be),$=be)},setLocked:function(be){U=be},setClear:function(be,Ee,He,St,It){It===!0&&(be*=St,Ee*=St,He*=St),ve.set(be,Ee,He,St),ne.equals(ve)===!1&&(i.clearColor(be,Ee,He,St),ne.copy(ve))},reset:function(){U=!1,$=null,ne.set(-1,0,0,0)}}}function n(){let U=!1,ve=!1,$=null,ne=null,be=null;return{setReversed:function(Ee){if(ve!==Ee){const He=e.get("EXT_clip_control");ve?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const St=be;be=null,this.setClear(St)}ve=Ee},getReversed:function(){return ve},setTest:function(Ee){Ee?se(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Ee){$!==Ee&&!U&&(i.depthMask(Ee),$=Ee)},setFunc:function(Ee){if(ve&&(Ee=zm[Ee]),ne!==Ee){switch(Ee){case po:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=Ee}},setLocked:function(Ee){U=Ee},setClear:function(Ee){be!==Ee&&(ve&&(Ee=1-Ee),i.clearDepth(Ee),be=Ee)},reset:function(){U=!1,$=null,ne=null,be=null,ve=!1}}}function s(){let U=!1,ve=null,$=null,ne=null,be=null,Ee=null,He=null,St=null,It=null;return{setTest:function(lt){U||(lt?se(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(lt){ve!==lt&&!U&&(i.stencilMask(lt),ve=lt)},setFunc:function(lt,Kt,hn){($!==lt||ne!==Kt||be!==hn)&&(i.stencilFunc(lt,Kt,hn),$=lt,ne=Kt,be=hn)},setOp:function(lt,Kt,hn){(Ee!==lt||He!==Kt||St!==hn)&&(i.stencilOp(lt,Kt,hn),Ee=lt,He=Kt,St=hn)},setLocked:function(lt){U=lt},setClear:function(lt){It!==lt&&(i.clearStencil(lt),It=lt)},reset:function(){U=!1,ve=null,$=null,ne=null,be=null,Ee=null,He=null,St=null,It=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,y=null,M=null,x=null,L=null,T=null,A=new it(0,0,0),P=0,S=!1,v=null,R=null,z=null,B=null,I=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Y=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Y>=2);let j=null,ae={};const q=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),Be=new _t().fromArray(q),Z=new _t().fromArray(me);function ie(U,ve,$,ne){const be=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(U,Ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<$;He++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ve+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Ee}const xe={};xe[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Qi),te(!1),de(Ta),se(i.CULL_FACE),C(Qn);function se(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ce(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ze(U,ve){return h[U]!==ve?(i.bindFramebuffer(U,ve),h[U]=ve,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Ie(U,ve){let $=m,ne=!1;if(U){$=f.get(ve),$===void 0&&($=[],f.set(ve,$));const be=U.textures;if($.length!==be.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,He=be.length;Ee<He;Ee++)$[Ee]=i.COLOR_ATTACHMENT0+Ee;$.length=be.length,ne=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ne=!0);ne&&i.drawBuffers($)}function je(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const K={[gi]:i.FUNC_ADD,[Gc]:i.FUNC_SUBTRACT,[Wc]:i.FUNC_REVERSE_SUBTRACT};K[Xc]=i.MIN,K[qc]=i.MAX;const re={[Yc]:i.ZERO,[$c]:i.ONE,[Zc]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[Qc]:i.DST_COLOR,[Kc]:i.DST_ALPHA,[jc]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Jc]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function C(U,ve,$,ne,be,Ee,He,St,It,lt){if(U===Qn){_===!0&&(Ce(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),U!==Vc){if(U!==p||lt!==S){if((d!==gi||x!==gi)&&(i.blendEquation(i.FUNC_ADD),d=gi,x=gi),lt)switch(U){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.ONE,i.ONE);break;case Ra:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ra:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,M=null,L=null,T=null,A.set(0,0,0),P=0,p=U,S=lt}return}be=be||ve,Ee=Ee||$,He=He||ne,(ve!==d||be!==x)&&(i.blendEquationSeparate(K[ve],K[be]),d=ve,x=be),($!==y||ne!==M||Ee!==L||He!==T)&&(i.blendFuncSeparate(re[$],re[ne],re[Ee],re[He]),y=$,M=ne,L=Ee,T=He),(St.equals(A)===!1||It!==P)&&(i.blendColor(St.r,St.g,St.b,It),A.copy(St),P=It),p=U,S=!1}function Pe(U,ve){U.side===xn?Ce(i.CULL_FACE):se(i.CULL_FACE);let $=U.side===jt;ve&&($=!$),te($),U.blending===Zi&&U.transparent===!1?C(Qn):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const ne=U.stencilWrite;a.setTest(ne),ne&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function de(U){U!==zc?(se(i.CULL_FACE),U!==R&&(U===Ta?i.cullFace(i.BACK):U===Hc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),R=U}function he(U){U!==z&&(k&&i.lineWidth(U),z=U)}function Ve(U,ve,$){U?(se(i.POLYGON_OFFSET_FILL),(B!==ve||I!==$)&&(i.polygonOffset(ve,$),B=ve,I=$)):Ce(i.POLYGON_OFFSET_FILL)}function we(U){U?se(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function E(U){U===void 0&&(U=i.TEXTURE0+N-1),j!==U&&(i.activeTexture(U),j=U)}function b(U,ve,$){$===void 0&&(j===null?$=i.TEXTURE0+N-1:$=j);let ne=ae[$];ne===void 0&&(ne={type:void 0,texture:void 0},ae[$]=ne),(ne.type!==U||ne.texture!==ve)&&(j!==$&&(i.activeTexture($),j=$),i.bindTexture(U,ve||xe[U]),ne.type=U,ne.texture=ve)}function V(){const U=ae[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(U){Be.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Be.copy(U))}function Ae(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function rt(U,ve){let $=c.get(ve);$===void 0&&($=new WeakMap,c.set(ve,$));let ne=$.get(U);ne===void 0&&(ne=i.getUniformBlockIndex(ve,U.name),$.set(U,ne))}function Ye(U,ve){const ne=c.get(ve).get(U);l.get(ve)!==ne&&(i.uniformBlockBinding(ve,ne,U.__bindingPointIndex),l.set(ve,ne))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,ae={},h={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,y=null,M=null,x=null,L=null,T=null,A=new it(0,0,0),P=0,S=!1,v=null,R=null,z=null,B=null,I=null,Be.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Ce,bindFramebuffer:ze,drawBuffers:Ie,useProgram:je,setBlending:C,setMaterial:Pe,setFlipSided:te,setCullFace:de,setLineWidth:he,setPolygonOffset:Ve,setScissorTest:we,activeTexture:E,bindTexture:b,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:Re,texImage3D:ke,updateUBOMapping:rt,uniformBlockBinding:Ye,texStorage2D:Je,texStorage3D:le,texSubImage2D:Q,texSubImage3D:Le,compressedTexSubImage2D:Me,compressedTexSubImage3D:Se,scissor:qe,viewport:Ae,reset:ot}}function El(i,e,t,n){const s=Vm(n);switch(t){case rc:return i*e;case ac:return i*e;case lc:return i*e*2;case oa:return i*e/s.components*s.byteLength;case aa:return i*e/s.components*s.byteLength;case cc:return i*e*2/s.components*s.byteLength;case la:return i*e*2/s.components*s.byteLength;case oc:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case ca:return i*e*4/s.components*s.byteLength;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case Ao:return Math.max(i,16)*Math.max(e,8)/4;case Eo:case To:return Math.max(i,8)*Math.max(e,8)/2;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gr:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vm(i){switch(i){case Vn:case nc:return{byteLength:1,components:1};case Ts:case ic:case Ds:return{byteLength:2,components:1};case sa:case ra:return{byteLength:2,components:4};case Mi:case ia:case Tn:return{byteLength:4,components:1};case sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Gm(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return m?new OffscreenCanvas(E,b):Mr("canvas")}function _(E,b,V){let J=1;const ee=we(E);if((ee.width>V||ee.height>V)&&(J=V/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Q=Math.floor(J*ee.width),Le=Math.floor(J*ee.height);h===void 0&&(h=g(Q,Le));const Me=b?g(Q,Le):h;return Me.width=Q,Me.height=Le,Me.getContext("2d").drawImage(E,0,0,Q,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Q+"x"+Le+")."),Me}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function p(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,V,J,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=b;if(b===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const Le=ee?br:at.getTransfer(J);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Le===mt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(E,b){let V;return E?b===null||b===Mi||b===ns?V=i.DEPTH24_STENCIL8:b===Tn?V=i.DEPTH32F_STENCIL8:b===Ts&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===ns?V=i.DEPTH_COMPONENT24:b===Tn?V=i.DEPTH_COMPONENT32F:b===Ts&&(V=i.DEPTH_COMPONENT16),V}function L(E,b){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==sn&&E.minFilter!==wn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){const b=E.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&u.delete(b)}function A(E){const b=E.target;b.removeEventListener("dispose",A),v(b)}function P(E){const b=n.get(E);if(b.__webglInit===void 0)return;const V=E.source,J=f.get(V);if(J){const ee=J[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(E),Object.keys(J).length===0&&f.delete(V)}n.remove(E)}function S(E){const b=n.get(E);i.deleteTexture(b.__webglTexture);const V=E.source,J=f.get(V);delete J[b.__cacheKey],o.memory.textures--}function v(E){const b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ee=0;ee<b.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=E.textures;for(let J=0,ee=V.length;J<ee;J++){const Q=n.get(V[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(E)}let R=0;function z(){R=0}function B(){const E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function I(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function N(E,b){const V=n.get(E);if(E.isVideoTexture&&he(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){const J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,E,b);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function k(E,b){const V=n.get(E);if(E.version>0&&V.__version!==E.version){Z(V,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function Y(E,b){const V=n.get(E);if(E.version>0&&V.__version!==E.version){Z(V,E,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function H(E,b){const V=n.get(E);if(E.version>0&&V.__version!==E.version){ie(V,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const j={[ws]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},ae={[sn]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Ar]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},q={[xu]:i.NEVER,[Eu]:i.ALWAYS,[vu]:i.LESS,[dc]:i.LEQUAL,[Mu]:i.EQUAL,[bu]:i.GEQUAL,[yu]:i.GREATER,[Su]:i.NOTEQUAL};function me(E,b){if(b.type===Tn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===wn||b.magFilter===Ar||b.magFilter===Fs||b.magFilter===vi||b.minFilter===wn||b.minFilter===Ar||b.minFilter===Fs||b.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,j[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,j[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,j[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ae[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ae[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==Fs&&b.minFilter!==vi||b.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Be(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",T));const J=b.source;let ee=f.get(J);ee===void 0&&(ee={},f.set(J,ee));const Q=I(b);if(Q!==E.__cacheKey){ee[Q]===void 0&&(ee[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ee[Q].usedTimes++;const Le=ee[E.__cacheKey];Le!==void 0&&(ee[E.__cacheKey].usedTimes--,Le.usedTimes===0&&S(b)),E.__cacheKey=Q,E.__webglTexture=ee[Q].texture}return V}function Z(E,b,V){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const ee=Be(E,b),Q=b.source;t.bindTexture(J,E.__webglTexture,i.TEXTURE0+V);const Le=n.get(Q);if(Q.version!==Le.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);const Me=at.getPrimaries(at.workingColorSpace),Se=b.colorSpace===kn?null:at.getPrimaries(b.colorSpace),Je=b.colorSpace===kn||Me===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let le=_(b.image,!1,s.maxTextureSize);le=Ve(b,le);const Re=r.convert(b.format,b.colorSpace),ke=r.convert(b.type);let qe=M(b.internalFormat,Re,ke,b.colorSpace,b.isVideoTexture);me(J,b);let Ae;const rt=b.mipmaps,Ye=b.isVideoTexture!==!0,ot=Le.__version===void 0||ee===!0,U=Q.dataReady,ve=L(b,le);if(b.isDepthTexture)qe=x(b.format===is,b.type),ot&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,qe,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,qe,le.width,le.height,0,Re,ke,null));else if(b.isDataTexture)if(rt.length>0){Ye&&ot&&t.texStorage2D(i.TEXTURE_2D,ve,qe,rt[0].width,rt[0].height);for(let $=0,ne=rt.length;$<ne;$++)Ae=rt[$],Ye?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Re,ke,Ae.data):t.texImage2D(i.TEXTURE_2D,$,qe,Ae.width,Ae.height,0,Re,ke,Ae.data);b.generateMipmaps=!1}else Ye?(ot&&t.texStorage2D(i.TEXTURE_2D,ve,qe,le.width,le.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Re,ke,le.data)):t.texImage2D(i.TEXTURE_2D,0,qe,le.width,le.height,0,Re,ke,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ye&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,qe,rt[0].width,rt[0].height,le.depth);for(let $=0,ne=rt.length;$<ne;$++)if(Ae=rt[$],b.format!==Mn)if(Re!==null)if(Ye){if(U)if(b.layerUpdates.size>0){const be=El(Ae.width,Ae.height,b.format,b.type);for(const Ee of b.layerUpdates){const He=Ae.data.subarray(Ee*be/Ae.data.BYTES_PER_ELEMENT,(Ee+1)*be/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Ee,Ae.width,Ae.height,1,Re,He)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,le.depth,Re,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,qe,Ae.width,Ae.height,le.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,le.depth,Re,ke,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,qe,Ae.width,Ae.height,le.depth,0,Re,ke,Ae.data)}else{Ye&&ot&&t.texStorage2D(i.TEXTURE_2D,ve,qe,rt[0].width,rt[0].height);for(let $=0,ne=rt.length;$<ne;$++)Ae=rt[$],b.format!==Mn?Re!==null?Ye?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Re,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,$,qe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Re,ke,Ae.data):t.texImage2D(i.TEXTURE_2D,$,qe,Ae.width,Ae.height,0,Re,ke,Ae.data)}else if(b.isDataArrayTexture)if(Ye){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,qe,le.width,le.height,le.depth),U)if(b.layerUpdates.size>0){const $=El(le.width,le.height,b.format,b.type);for(const ne of b.layerUpdates){const be=le.data.subarray(ne*$/le.data.BYTES_PER_ELEMENT,(ne+1)*$/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,Re,ke,be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Re,ke,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,le.width,le.height,le.depth,0,Re,ke,le.data);else if(b.isData3DTexture)Ye?(ot&&t.texStorage3D(i.TEXTURE_3D,ve,qe,le.width,le.height,le.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Re,ke,le.data)):t.texImage3D(i.TEXTURE_3D,0,qe,le.width,le.height,le.depth,0,Re,ke,le.data);else if(b.isFramebufferTexture){if(ot)if(Ye)t.texStorage2D(i.TEXTURE_2D,ve,qe,le.width,le.height);else{let $=le.width,ne=le.height;for(let be=0;be<ve;be++)t.texImage2D(i.TEXTURE_2D,be,qe,$,ne,0,Re,ke,null),$>>=1,ne>>=1}}else if(rt.length>0){if(Ye&&ot){const $=we(rt[0]);t.texStorage2D(i.TEXTURE_2D,ve,qe,$.width,$.height)}for(let $=0,ne=rt.length;$<ne;$++)Ae=rt[$],Ye?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Re,ke,Ae):t.texImage2D(i.TEXTURE_2D,$,qe,Re,ke,Ae);b.generateMipmaps=!1}else if(Ye){if(ot){const $=we(le);t.texStorage2D(i.TEXTURE_2D,ve,qe,$.width,$.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,ke,le)}else t.texImage2D(i.TEXTURE_2D,0,qe,Re,ke,le);p(b)&&d(J),Le.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ie(E,b,V){if(b.image.length!==6)return;const J=Be(E,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);const Q=n.get(ee);if(ee.version!==Q.__version||J===!0){t.activeTexture(i.TEXTURE0+V);const Le=at.getPrimaries(at.workingColorSpace),Me=b.colorSpace===kn?null:at.getPrimaries(b.colorSpace),Se=b.colorSpace===kn||Le===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Je=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,Re=[];for(let ne=0;ne<6;ne++)!Je&&!le?Re[ne]=_(b.image[ne],!0,s.maxCubemapSize):Re[ne]=le?b.image[ne].image:b.image[ne],Re[ne]=Ve(b,Re[ne]);const ke=Re[0],qe=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),rt=M(b.internalFormat,qe,Ae,b.colorSpace),Ye=b.isVideoTexture!==!0,ot=Q.__version===void 0||J===!0,U=ee.dataReady;let ve=L(b,ke);me(i.TEXTURE_CUBE_MAP,b);let $;if(Je){Ye&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,rt,ke.width,ke.height);for(let ne=0;ne<6;ne++){$=Re[ne].mipmaps;for(let be=0;be<$.length;be++){const Ee=$[be];b.format!==Mn?qe!==null?Ye?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,Ee.width,Ee.height,qe,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,rt,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,Ee.width,Ee.height,qe,Ae,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,rt,Ee.width,Ee.height,0,qe,Ae,Ee.data)}}}else{if($=b.mipmaps,Ye&&ot){$.length>0&&ve++;const ne=we(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,rt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Re[ne].width,Re[ne].height,qe,Ae,Re[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,rt,Re[ne].width,Re[ne].height,0,qe,Ae,Re[ne].data);for(let be=0;be<$.length;be++){const He=$[be].image[ne].image;Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,He.width,He.height,qe,Ae,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,rt,He.width,He.height,0,qe,Ae,He.data)}}else{Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,qe,Ae,Re[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,rt,qe,Ae,Re[ne]);for(let be=0;be<$.length;be++){const Ee=$[be];Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,qe,Ae,Ee.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,rt,qe,Ae,Ee.image[ne])}}}p(b)&&d(i.TEXTURE_CUBE_MAP),Q.__version=ee.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function xe(E,b,V,J,ee,Q){const Le=r.convert(V.format,V.colorSpace),Me=r.convert(V.type),Se=M(V.internalFormat,Le,Me,V.colorSpace),Je=n.get(b),le=n.get(V);if(le.__renderTarget=b,!Je.__hasExternalTextures){const Re=Math.max(1,b.width>>Q),ke=Math.max(1,b.height>>Q);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Q,Se,Re,ke,b.depth,0,Le,Me,null):t.texImage2D(ee,Q,Se,Re,ke,0,Le,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),de(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ee,le.__webglTexture,0,te(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ee,le.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(E,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){const J=b.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Q=x(b.stencilBuffer,ee),Le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=te(b);de(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,Q,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,E)}else{const J=b.textures;for(let ee=0;ee<J.length;ee++){const Q=J[ee],Le=r.convert(Q.format,Q.colorSpace),Me=r.convert(Q.type),Se=M(Q.internalFormat,Le,Me,Q.colorSpace),Je=te(b);V&&de(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Se,b.width,b.height):de(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,Se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);const ee=J.__webglTexture,Q=te(b);if(b.depthTexture.format===ji)de(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(b.depthTexture.format===is)de(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ze(E){const b=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=J}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ce(b.__webglFramebuffer,E)}else if(V){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),se(b.__webglDepthbuffer[J],E,!1);else{const ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),se(b.__webglDepthbuffer,E,!1);else{const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(E,b,V){const J=n.get(E);b!==void 0&&xe(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ze(E)}function je(E){const b=E.texture,V=n.get(E),J=n.get(b);E.addEventListener("dispose",A);const ee=E.textures,Q=E.isWebGLCubeRenderTarget===!0,Le=ee.length>1;if(Le||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[Me]=[];for(let Se=0;Se<b.mipmaps.length;Se++)V.__webglFramebuffer[Me][Se]=i.createFramebuffer()}else V.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Me=0;Me<b.mipmaps.length;Me++)V.__webglFramebuffer[Me]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Le)for(let Me=0,Se=ee.length;Me<Se;Me++){const Je=n.get(ee[Me]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&de(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Me=0;Me<ee.length;Me++){const Se=ee[Me];V.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Me]);const Je=r.convert(Se.format,Se.colorSpace),le=r.convert(Se.type),Re=M(Se.internalFormat,Je,le,Se.colorSpace,E.isXRRenderTarget===!0),ke=te(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Re,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,V.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),se(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),me(i.TEXTURE_CUBE_MAP,b);for(let Me=0;Me<6;Me++)if(b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)xe(V.__webglFramebuffer[Me][Se],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Se);else xe(V.__webglFramebuffer[Me],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);p(b)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let Me=0,Se=ee.length;Me<Se;Me++){const Je=ee[Me],le=n.get(Je);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),me(i.TEXTURE_2D,Je),xe(V.__webglFramebuffer,E,Je,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,0),p(Je)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Me=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,J.__webglTexture),me(Me,b),b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)xe(V.__webglFramebuffer[Se],E,b,i.COLOR_ATTACHMENT0,Me,Se);else xe(V.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,Me,0);p(b)&&d(Me),t.unbindTexture()}E.depthBuffer&&ze(E)}function K(E){const b=E.textures;for(let V=0,J=b.length;V<J;V++){const ee=b[V];if(p(ee)){const Q=y(E),Le=n.get(ee).__webglTexture;t.bindTexture(Q,Le),d(Q),t.unbindTexture()}}}const re=[],C=[];function Pe(E){if(E.samples>0){if(de(E)===!1){const b=E.textures,V=E.width,J=E.height;let ee=i.COLOR_BUFFER_BIT;const Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(E),Me=b.length>1;if(Me)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);const Je=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,ee,i.NEAREST),l===!0&&(re.length=0,C.length=0,re.push(i.COLOR_ATTACHMENT0+Se),E.depthBuffer&&E.resolveDepthBuffer===!1&&(re.push(Q),C.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);const Je=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function te(E){return Math.min(s.maxSamples,E.samples)}function de(E){const b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function he(E){const b=o.render.frame;u.get(E)!==b&&(u.set(E,b),E.update())}function Ve(E,b){const V=E.colorSpace,J=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==os&&V!==kn&&(at.getTransfer(V)===mt?(J!==Mn||ee!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function we(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=Ie,this.setupRenderTarget=je,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=de}function Wm(i,e){function t(n,s=kn){let r;const o=at.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===ia)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Ds)return i.HALF_FLOAT;if(n===rc)return i.ALPHA;if(n===oc)return i.RGB;if(n===Mn)return i.RGBA;if(n===ac)return i.LUMINANCE;if(n===lc)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===cc)return i.RG;if(n===la)return i.RG_INTEGER;if(n===ca)return i.RGBA_INTEGER;if(n===dr||n===fr||n===pr||n===mr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===wo||n===To||n===Ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Co||n===Po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===Co)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Po)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Do||n===Io||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Ho||n===Vo||n===Go||n===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===Xo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gr)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===Yo||n===$o||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Xm extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class st extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qm={type:"move"};class eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`;class Zm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Gt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new si({vertexShader:Ym,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jm extends bi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,g=null;const _=new Zm,p=t.getContextAttributes();let d=null,y=null;const M=[],x=[],L=new ce;let T=null;const A=new nn;A.viewport=new _t;const P=new nn;P.viewport=new _t;const S=[A,P],v=new Xm;let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=M[Z];return ie===void 0&&(ie=new eo,M[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=M[Z];return ie===void 0&&(ie=new eo,M[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=M[Z];return ie===void 0&&(ie=new eo,M[Z]=ie),ie.getHandSpace()};function B(Z){const ie=x.indexOf(Z.inputSource);if(ie===-1)return;const xe=M[ie];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,c||o),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function I(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",N);for(let Z=0;Z<M.length;Z++){const ie=x[Z];ie!==null&&(x[Z]=null,M[Z].disconnect(ie))}R=null,z=null,_.reset(),e.setRenderTarget(d),m=null,f=null,h=null,s=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",I),s.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){const ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new yi(m.framebufferWidth,m.framebufferHeight,{format:Mn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ie=null,xe=null,se=null;p.depth&&(se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?is:ji,xe=p.stencil?ns:Mi);const Ce={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new yi(f.textureWidth,f.textureHeight,{format:Mn,type:Vn,depthTexture:new wc(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(Z){for(let ie=0;ie<Z.removed.length;ie++){const xe=Z.removed[ie],se=x.indexOf(xe);se>=0&&(x[se]=null,M[se].disconnect(xe))}for(let ie=0;ie<Z.added.length;ie++){const xe=Z.added[ie];let se=x.indexOf(xe);if(se===-1){for(let ze=0;ze<M.length;ze++)if(ze>=x.length){x.push(xe),se=ze;break}else if(x[ze]===null){x[ze]=xe,se=ze;break}if(se===-1)break}const Ce=M[se];Ce&&Ce.connect(xe)}}const k=new D,Y=new D;function H(Z,ie,xe){k.setFromMatrixPosition(ie.matrixWorld),Y.setFromMatrixPosition(xe.matrixWorld);const se=k.distanceTo(Y),Ce=ie.projectionMatrix.elements,ze=xe.projectionMatrix.elements,Ie=Ce[14]/(Ce[10]-1),je=Ce[14]/(Ce[10]+1),K=(Ce[9]+1)/Ce[5],re=(Ce[9]-1)/Ce[5],C=(Ce[8]-1)/Ce[0],Pe=(ze[8]+1)/ze[0],te=Ie*C,de=Ie*Pe,he=se/(-C+Pe),Ve=he*-C;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ve),Z.translateZ(he),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ce[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const we=Ie+he,E=je+he,b=te-Ve,V=de+(se-Ve),J=K*je/E*we,ee=re*je/E*we;Z.projectionMatrix.makePerspective(b,V,J,ee,we,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ie=Z.near,xe=Z.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),v.near=P.near=A.near=ie,v.far=P.far=A.far=xe,(R!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,z=v.far),A.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,v.layers.mask=A.layers.mask|P.layers.mask;const se=Z.parent,Ce=v.cameras;j(v,se);for(let ze=0;ze<Ce.length;ze++)j(Ce[ze],se);Ce.length===2?H(v,A,P):v.projectionMatrix.copy(A.projectionMatrix),ae(Z,v,se)};function ae(Z,ie,xe){xe===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=As*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let q=null;function me(Z,ie){if(u=ie.getViewerPose(c||o),g=ie,u!==null){const xe=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let se=!1;xe.length!==v.cameras.length&&(v.cameras.length=0,se=!0);for(let ze=0;ze<xe.length;ze++){const Ie=xe[ze];let je=null;if(m!==null)je=m.getViewport(Ie);else{const re=h.getViewSubImage(f,Ie);je=re.viewport,ze===0&&(e.setRenderTargetTextures(y,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(y))}let K=S[ze];K===void 0&&(K=new nn,K.layers.enable(ze),K.viewport=new _t,S[ze]=K),K.matrix.fromArray(Ie.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ie.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(je.x,je.y,je.width,je.height),ze===0&&(v.matrix.copy(K.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),se===!0&&v.cameras.push(K)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const ze=h.getDepthInformation(xe[0]);ze&&ze.isValid&&ze.texture&&_.init(e,ze,s.renderState)}}for(let xe=0;xe<M.length;xe++){const se=x[xe],Ce=M[xe];se!==null&&Ce!==void 0&&Ce.update(se,ie,c||o)}q&&q(Z,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Be=new bc;Be.setAnimationLoop(me),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}}const hi=new An,Km=new ft;function Jm(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Mc(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,y,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===jt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===jt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const y=e.get(d),M=y.envMap,x=y.envMapRotation;M&&(p.envMap.value=M,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),p.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(hi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,y,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qm(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const x=M.program;n.uniformBlockBinding(y,x)}function c(y,M){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",p));const L=M.program;n.updateUBOMapping(y,L);const T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){const M=h();y.__bindingPointIndex=M;const x=i.createBuffer(),L=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=s[y.id],x=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,A=x.length;T<A;T++){const P=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,v=P.length;S<v;S++){const R=P[S];if(m(R,T,S,L)===!0){const z=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let I=0;for(let N=0;N<B.length;N++){const k=B[N],Y=_(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,z+I,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,I),I+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,M,x,L){const T=y.value,A=M+"_"+x;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const P=L[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return L[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){const M=y.uniforms;let x=0;const L=16;for(let A=0,P=M.length;A<P;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,R=S.length;v<R;v++){const z=S[v],B=Array.isArray(z.value)?z.value:[z.value];for(let I=0,N=B.length;I<N;I++){const k=B[I],Y=_(k),H=x%L,j=H%Y.boundary,ae=H+j;x+=j,ae!==0&&L-ae<Y.storage&&(x+=L-ae),z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=Y.storage}}}const T=x%L;return T>0&&(x+=L-T),y.__size=x,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){const M=y.target;M.removeEventListener("dispose",p);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class e0{constructor(e={}){const{canvas:t=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=ei,this.toneMappingExposure=1;const x=this;let L=!1,T=0,A=0,P=null,S=-1,v=null;const R=new _t,z=new _t;let B=null;const I=new it(0);let N=0,k=t.width,Y=t.height,H=1,j=null,ae=null;const q=new _t(0,0,k,Y),me=new _t(0,0,k,Y);let Be=!1;const Z=new fa;let ie=!1,xe=!1;const se=new ft,Ce=new ft,ze=new D,Ie=new _t,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function re(){return P===null?H:1}let C=n;function Pe(w,O){return t.getContext(w,O)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${na}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),C===null){const O="webgl2";if(C=Pe(O,w),C===null)throw Pe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,de,he,Ve,we,E,b,V,J,ee,Q,Le,Me,Se,Je,le,Re,ke,qe,Ae,rt,Ye,ot,U;function ve(){te=new rp(C),te.init(),Ye=new Wm(C,te),de=new Qf(C,te,e,Ye),he=new Hm(C,te),de.reverseDepthBuffer&&f&&he.buffers.depth.setReversed(!0),Ve=new lp(C),we=new Tm,E=new Gm(C,te,he,we,de,Ye,Ve),b=new tp(x),V=new sp(x),J=new ph(C),ot=new Kf(C,J),ee=new op(C,J,Ve,ot),Q=new up(C,ee,J,Ve),qe=new cp(C,de,E),le=new ep(we),Le=new wm(x,b,V,te,de,ot,le),Me=new Jm(x,we),Se=new Rm,Je=new Um(te),ke=new jf(x,b,V,he,Q,m,l),Re=new km(x,Q,de),U=new Qm(C,Ve,de,he),Ae=new Jf(C,te,Ve),rt=new ap(C,te,Ve),Ve.programs=Le.programs,x.capabilities=de,x.extensions=te,x.properties=we,x.renderLists=Se,x.shadowMap=Re,x.state=he,x.info=Ve}ve();const $=new jm(x,C);this.xr=$,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(k,Y,!1))},this.getSize=function(w){return w.set(k,Y)},this.setSize=function(w,O,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,Y=O,t.width=Math.floor(w*H),t.height=Math.floor(O*H),X===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(k*H,Y*H).floor()},this.setDrawingBufferSize=function(w,O,X){k=w,Y=O,H=X,t.width=Math.floor(w*X),t.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(q)},this.setViewport=function(w,O,X,G){w.isVector4?q.set(w.x,w.y,w.z,w.w):q.set(w,O,X,G),he.viewport(R.copy(q).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(me)},this.setScissor=function(w,O,X,G){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,O,X,G),he.scissor(z.copy(me).multiplyScalar(H).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(w){he.setScissorTest(Be=w)},this.setOpaqueSort=function(w){j=w},this.setTransparentSort=function(w){ae=w},this.getClearColor=function(w){return w.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(w=!0,O=!0,X=!0){let G=0;if(w){let F=!1;if(P!==null){const ue=P.texture.format;F=ue===ca||ue===la||ue===aa}if(F){const ue=P.texture.type,Te=ue===Vn||ue===Mi||ue===Ts||ue===ns||ue===sa||ue===ra,Ue=ke.getClearColor(),Ne=ke.getClearAlpha(),Ke=Ue.r,et=Ue.g,Fe=Ue.b;Te?(g[0]=Ke,g[1]=et,g[2]=Fe,g[3]=Ne,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ke,_[1]=et,_[2]=Fe,_[3]=Ne,C.clearBufferiv(C.COLOR,0,_))}else G|=C.COLOR_BUFFER_BIT}O&&(G|=C.DEPTH_BUFFER_BIT),X&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Se.dispose(),Je.dispose(),we.dispose(),b.dispose(),V.dispose(),Q.dispose(),ot.dispose(),U.dispose(),Le.dispose(),$.dispose(),$.removeEventListener("sessionstart",ge),$.removeEventListener("sessionend",fe),_e.stop()};function ne(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=Ve.autoReset,O=Re.enabled,X=Re.autoUpdate,G=Re.needsUpdate,F=Re.type;ve(),Ve.autoReset=w,Re.enabled=O,Re.autoUpdate=X,Re.needsUpdate=G,Re.type=F}function Ee(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){const O=w.target;O.removeEventListener("dispose",He),St(O)}function St(w){It(w),we.remove(w)}function It(w){const O=we.get(w).programs;O!==void 0&&(O.forEach(function(X){Le.releaseProgram(X)}),w.isShaderMaterial&&Le.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,G,F,ue){O===null&&(O=je);const Te=F.isMesh&&F.matrixWorld.determinant()<0,Ue=Nt(w,O,X,G,F);he.setMaterial(G,Te);let Ne=X.index,Ke=1;if(G.wireframe===!0){if(Ne=ee.getWireframeAttribute(X),Ne===void 0)return;Ke=2}const et=X.drawRange,Fe=X.attributes.position;let ut=et.start*Ke,vt=(et.start+et.count)*Ke;ue!==null&&(ut=Math.max(ut,ue.start*Ke),vt=Math.min(vt,(ue.start+ue.count)*Ke)),Ne!==null?(ut=Math.max(ut,0),vt=Math.min(vt,Ne.count)):Fe!=null&&(ut=Math.max(ut,0),vt=Math.min(vt,Fe.count));const Mt=vt-ut;if(Mt<0||Mt===1/0)return;ot.setup(F,G,Ue,X,Ne);let qt,ht=Ae;if(Ne!==null&&(qt=J.get(Ne),ht=rt,ht.setIndex(qt)),F.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*re()),ht.setMode(C.LINES)):ht.setMode(C.TRIANGLES);else if(F.isLine){let Oe=G.linewidth;Oe===void 0&&(Oe=1),he.setLineWidth(Oe*re()),F.isLineSegments?ht.setMode(C.LINES):F.isLineLoop?ht.setMode(C.LINE_LOOP):ht.setMode(C.LINE_STRIP)}else F.isPoints?ht.setMode(C.POINTS):F.isSprite&&ht.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ht.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ht.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Oe=F._multiDrawStarts,Cn=F._multiDrawCounts,dt=F._multiDrawCount,dn=Ne?J.get(Ne).bytesPerElement:1,Ti=we.get(G).currentProgram.getUniforms();for(let Jt=0;Jt<dt;Jt++)Ti.setValue(C,"_gl_DrawID",Jt),ht.render(Oe[Jt]/dn,Cn[Jt])}else if(F.isInstancedMesh)ht.renderInstances(ut,Mt,F.count);else if(X.isInstancedBufferGeometry){const Oe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Cn=Math.min(X.instanceCount,Oe);ht.renderInstances(ut,Mt,Cn)}else ht.render(ut,Mt)};function lt(w,O,X){w.transparent===!0&&w.side===xn&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,ct(w,O,X),w.side=ni,w.needsUpdate=!0,ct(w,O,X),w.side=xn):ct(w,O,X)}this.compile=function(w,O,X=null){X===null&&(X=w),d=Je.get(X),d.init(O),M.push(d),X.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),w!==X&&w.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const G=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ue=F.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){const Ue=ue[Te];lt(Ue,X,F),G.add(Ue)}else lt(ue,X,F),G.add(ue)}),M.pop(),d=null,G},this.compileAsync=function(w,O,X=null){const G=this.compile(w,O,X);return new Promise(F=>{function ue(){if(G.forEach(function(Te){we.get(Te).currentProgram.isReady()&&G.delete(Te)}),G.size===0){F(w);return}setTimeout(ue,10)}te.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Kt=null;function hn(w){Kt&&Kt(w)}function ge(){_e.stop()}function fe(){_e.start()}const _e=new bc;_e.setAnimationLoop(hn),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(w){Kt=w,$.setAnimationLoop(w),w===null?_e.stop():_e.start()},$.addEventListener("sessionstart",ge),$.addEventListener("sessionend",fe),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,O,P),d=Je.get(w,M.length),d.init(O),M.push(d),Ce.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(Ce),xe=this.localClippingEnabled,ie=le.init(this.clippingPlanes,xe),p=Se.get(w,y.length),p.init(),y.push(p),$.enabled===!0&&$.isPresenting===!0){const ue=x.xr.getDepthSensingMesh();ue!==null&&$e(ue,O,-1/0,x.sortObjects)}$e(w,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(j,ae),K=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,K&&ke.addToRenderList(p,w),this.info.render.frame++,ie===!0&&le.beginShadows();const X=d.state.shadowsArray;Re.render(X,w,O),ie===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=p.opaque,F=p.transmissive;if(d.setupLights(),O.isArrayCamera){const ue=O.cameras;if(F.length>0)for(let Te=0,Ue=ue.length;Te<Ue;Te++){const Ne=ue[Te];Ze(G,F,w,Ne)}K&&ke.render(w);for(let Te=0,Ue=ue.length;Te<Ue;Te++){const Ne=ue[Te];pt(p,w,Ne,Ne.viewport)}}else F.length>0&&Ze(G,F,w,O),K&&ke.render(w),pt(p,w,O);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,O),ot.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(d=M[M.length-1],ie===!0&&le.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function $e(w,O,X,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){G&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);const Te=Q.update(w),Ue=w.material;Ue.visible&&p.push(w,Te,Ue,X,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){const Te=Q.update(w),Ue=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ie.copy(Te.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ue)){const Ne=Te.groups;for(let Ke=0,et=Ne.length;Ke<et;Ke++){const Fe=Ne[Ke],ut=Ue[Fe.materialIndex];ut&&ut.visible&&p.push(w,Te,ut,X,Ie.z,Fe)}}else Ue.visible&&p.push(w,Te,Ue,X,Ie.z,null)}}const ue=w.children;for(let Te=0,Ue=ue.length;Te<Ue;Te++)$e(ue[Te],O,X,G)}function pt(w,O,X,G){const F=w.opaque,ue=w.transmissive,Te=w.transparent;d.setupLightsView(X),ie===!0&&le.setGlobalState(x.clippingPlanes,X),G&&he.viewport(R.copy(G)),F.length>0&&Qe(F,O,X),ue.length>0&&Qe(ue,O,X),Te.length>0&&Qe(Te,O,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ze(w,O,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new yi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ds:Vn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const ue=d.state.transmissionRenderTarget[G.id],Te=G.viewport||R;ue.setSize(Te.z,Te.w);const Ue=x.getRenderTarget();x.setRenderTarget(ue),x.getClearColor(I),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),K&&ke.render(X);const Ne=x.toneMapping;x.toneMapping=ei;const Ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),ie===!0&&le.setGlobalState(x.clippingPlanes,G),Qe(w,X,G),E.updateMultisampleRenderTarget(ue),E.updateRenderTargetMipmap(ue),te.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Fe=0,ut=O.length;Fe<ut;Fe++){const vt=O[Fe],Mt=vt.object,qt=vt.geometry,ht=vt.material,Oe=vt.group;if(ht.side===xn&&Mt.layers.test(G.layers)){const Cn=ht.side;ht.side=jt,ht.needsUpdate=!0,Ut(Mt,X,G,qt,ht,Oe),ht.side=Cn,ht.needsUpdate=!0,et=!0}}et===!0&&(E.updateMultisampleRenderTarget(ue),E.updateRenderTargetMipmap(ue))}x.setRenderTarget(Ue),x.setClearColor(I,N),Ke!==void 0&&(G.viewport=Ke),x.toneMapping=Ne}function Qe(w,O,X){const G=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ue=w.length;F<ue;F++){const Te=w[F],Ue=Te.object,Ne=Te.geometry,Ke=G===null?Te.material:G,et=Te.group;Ue.layers.test(X.layers)&&Ut(Ue,O,X,Ne,Ke,et)}}function Ut(w,O,X,G,F,ue){w.onBeforeRender(x,O,X,G,F,ue),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,O,X,G,w,ue),F.transparent===!0&&F.side===xn&&F.forceSinglePass===!1?(F.side=jt,F.needsUpdate=!0,x.renderBufferDirect(X,O,G,F,w,ue),F.side=ni,F.needsUpdate=!0,x.renderBufferDirect(X,O,G,F,w,ue),F.side=xn):x.renderBufferDirect(X,O,G,F,w,ue),w.onAfterRender(x,O,X,G,F,ue)}function ct(w,O,X){O.isScene!==!0&&(O=je);const G=we.get(w),F=d.state.lights,ue=d.state.shadowsArray,Te=F.state.version,Ue=Le.getParameters(w,F.state,ue,O,X),Ne=Le.getProgramCacheKey(Ue);let Ke=G.programs;G.environment=w.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(w.isMeshStandardMaterial?V:b).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",He),Ke=new Map,G.programs=Ke);let et=Ke.get(Ne);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Te)return xt(w,Ue),et}else Ue.uniforms=Le.getUniforms(w),w.onBeforeCompile(Ue,x),et=Le.acquireProgram(Ue,Ne),Ke.set(Ne,et),G.uniforms=Ue.uniforms;const Fe=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=le.uniform),xt(w,Ue),G.needsLights=ri(w),G.lightsStateVersion=Te,G.needsLights&&(Fe.ambientLightColor.value=F.state.ambient,Fe.lightProbe.value=F.state.probe,Fe.directionalLights.value=F.state.directional,Fe.directionalLightShadows.value=F.state.directionalShadow,Fe.spotLights.value=F.state.spot,Fe.spotLightShadows.value=F.state.spotShadow,Fe.rectAreaLights.value=F.state.rectArea,Fe.ltc_1.value=F.state.rectAreaLTC1,Fe.ltc_2.value=F.state.rectAreaLTC2,Fe.pointLights.value=F.state.point,Fe.pointLightShadows.value=F.state.pointShadow,Fe.hemisphereLights.value=F.state.hemi,Fe.directionalShadowMap.value=F.state.directionalShadowMap,Fe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Fe.spotShadowMap.value=F.state.spotShadowMap,Fe.spotLightMatrix.value=F.state.spotLightMatrix,Fe.spotLightMap.value=F.state.spotLightMap,Fe.pointShadowMap.value=F.state.pointShadowMap,Fe.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=et,G.uniformsList=null,et}function kt(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function xt(w,O){const X=we.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Nt(w,O,X,G,F){O.isScene!==!0&&(O=je),E.resetTextureUnits();const ue=O.fog,Te=G.isMeshStandardMaterial?O.environment:null,Ue=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:os,Ne=(G.isMeshStandardMaterial?V:b).get(G.envMap||Te),Ke=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Fe=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,vt=!!X.morphAttributes.color;let Mt=ei;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Mt=x.toneMapping);const qt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=qt!==void 0?qt.length:0,Oe=we.get(G),Cn=d.state.lights;if(ie===!0&&(xe===!0||w!==v)){const on=w===v&&G.id===S;le.setState(G,w,on)}let dt=!1;G.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Cn.state.version||Oe.outputColorSpace!==Ue||F.isBatchedMesh&&Oe.batching===!1||!F.isBatchedMesh&&Oe.batching===!0||F.isBatchedMesh&&Oe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Oe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Oe.instancing===!1||!F.isInstancedMesh&&Oe.instancing===!0||F.isSkinnedMesh&&Oe.skinning===!1||!F.isSkinnedMesh&&Oe.skinning===!0||F.isInstancedMesh&&Oe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Oe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Oe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Oe.instancingMorph===!1&&F.morphTexture!==null||Oe.envMap!==Ne||G.fog===!0&&Oe.fog!==ue||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==le.numPlanes||Oe.numIntersection!==le.numIntersection)||Oe.vertexAlphas!==Ke||Oe.vertexTangents!==et||Oe.morphTargets!==Fe||Oe.morphNormals!==ut||Oe.morphColors!==vt||Oe.toneMapping!==Mt||Oe.morphTargetsCount!==ht)&&(dt=!0):(dt=!0,Oe.__version=G.version);let dn=Oe.currentProgram;dt===!0&&(dn=ct(G,O,F));let Ti=!1,Jt=!1,ls=!1;const yt=dn.getUniforms(),Sn=Oe.uniforms;if(he.useProgram(dn.program)&&(Ti=!0,Jt=!0,ls=!0),G.id!==S&&(S=G.id,Jt=!0),Ti||v!==w){he.buffers.depth.getReversed()?(se.copy(w.projectionMatrix),Gu(se),Wu(se),yt.setValue(C,"projectionMatrix",se)):yt.setValue(C,"projectionMatrix",w.projectionMatrix),yt.setValue(C,"viewMatrix",w.matrixWorldInverse);const Gn=yt.map.cameraPosition;Gn!==void 0&&Gn.setValue(C,ze.setFromMatrixPosition(w.matrixWorld)),de.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&yt.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Jt=!0,ls=!0)}if(F.isSkinnedMesh){yt.setOptional(C,F,"bindMatrix"),yt.setOptional(C,F,"bindMatrixInverse");const on=F.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),yt.setValue(C,"boneTexture",on.boneTexture,E))}F.isBatchedMesh&&(yt.setOptional(C,F,"batchingTexture"),yt.setValue(C,"batchingTexture",F._matricesTexture,E),yt.setOptional(C,F,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",F._indirectTexture,E),yt.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",F._colorsTexture,E));const cs=X.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&qe.update(F,X,dn),(Jt||Oe.receiveShadow!==F.receiveShadow)&&(Oe.receiveShadow=F.receiveShadow,yt.setValue(C,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Sn.envMap.value=Ne,Sn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(Sn.envMapIntensity.value=O.environmentIntensity),Jt&&(yt.setValue(C,"toneMappingExposure",x.toneMappingExposure),Oe.needsLights&&Ns(Sn,ls),ue&&G.fog===!0&&Me.refreshFogUniforms(Sn,ue),Me.refreshMaterialUniforms(Sn,G,H,Y,d.state.transmissionRenderTarget[w.id]),_r.upload(C,kt(Oe),Sn,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_r.upload(C,kt(Oe),Sn,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&yt.setValue(C,"center",F.center),yt.setValue(C,"modelViewMatrix",F.modelViewMatrix),yt.setValue(C,"normalMatrix",F.normalMatrix),yt.setValue(C,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const on=G.uniformsGroups;for(let Gn=0,Wn=on.length;Gn<Wn;Gn++){const wa=on[Gn];U.update(wa,dn),U.bind(wa,dn)}}return dn}function Ns(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function ri(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,O,X){we.get(w.texture).__webglTexture=O,we.get(w.depthTexture).__webglTexture=X;const G=we.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=X===void 0,G.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const X=we.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){P=w,T=O,A=X;let G=!0,F=null,ue=!1,Te=!1;if(w){const Ne=we.get(w);if(Ne.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(Ne.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Ne.__hasExternalTextures)E.rebindTextures(w,we.get(w.texture).__webglTexture,we.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Fe=w.depthTexture;if(Ne.__boundDepthTexture!==Fe){if(Fe!==null&&we.has(Fe)&&(w.width!==Fe.image.width||w.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}const Ke=w.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Te=!0);const et=we.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(et[O])?F=et[O][X]:F=et[O],ue=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?F=we.get(w).__webglMultisampledFramebuffer:Array.isArray(et)?F=et[X]:F=et,R.copy(w.viewport),z.copy(w.scissor),B=w.scissorTest}else R.copy(q).multiplyScalar(H).floor(),z.copy(me).multiplyScalar(H).floor(),B=Be;if(he.bindFramebuffer(C.FRAMEBUFFER,F)&&G&&he.drawBuffers(w,F),he.viewport(R),he.scissor(z),he.setScissorTest(B),ue){const Ne=we.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ne.__webglTexture,X)}else if(Te){const Ne=we.get(w.texture),Ke=O||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ne.__webglTexture,X||0,Ke)}S=-1},this.readRenderTargetPixels=function(w,O,X,G,F,ue,Te){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ue=Ue[Te]),Ue){he.bindFramebuffer(C.FRAMEBUFFER,Ue);try{const Ne=w.texture,Ke=Ne.format,et=Ne.type;if(!de.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&X>=0&&X<=w.height-F&&C.readPixels(O,X,G,F,Ye.convert(Ke),Ye.convert(et),ue)}finally{const Ne=P!==null?we.get(P).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,G,F,ue,Te){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ue=Ue[Te]),Ue){const Ne=w.texture,Ke=Ne.format,et=Ne.type;if(!de.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-G&&X>=0&&X<=w.height-F){he.bindFramebuffer(C.FRAMEBUFFER,Ue);const Fe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Fe),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),C.readPixels(O,X,G,F,Ye.convert(Ke),Ye.convert(et),0);const ut=P!==null?we.get(P).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,ut);const vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Vu(C,vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Fe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(Fe),C.deleteSync(vt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,X=0){w.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const G=Math.pow(2,-X),F=Math.floor(w.image.width*G),ue=Math.floor(w.image.height*G),Te=O!==null?O.x:0,Ue=O!==null?O.y:0;E.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,Te,Ue,F,ue),he.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,G=null,F=0){w.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],O=arguments[2],F=arguments[3]||0,X=null);let ue,Te,Ue,Ne,Ke,et,Fe,ut,vt;const Mt=w.isCompressedTexture?w.mipmaps[F]:w.image;X!==null?(ue=X.max.x-X.min.x,Te=X.max.y-X.min.y,Ue=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,Ke=X.min.y,et=X.isBox3?X.min.z:0):(ue=Mt.width,Te=Mt.height,Ue=Mt.depth||1,Ne=0,Ke=0,et=0),G!==null?(Fe=G.x,ut=G.y,vt=G.z):(Fe=0,ut=0,vt=0);const qt=Ye.convert(O.format),ht=Ye.convert(O.type);let Oe;O.isData3DTexture?(E.setTexture3D(O,0),Oe=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Oe=C.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Oe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const Cn=C.getParameter(C.UNPACK_ROW_LENGTH),dt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),dn=C.getParameter(C.UNPACK_SKIP_PIXELS),Ti=C.getParameter(C.UNPACK_SKIP_ROWS),Jt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ne),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,et);const ls=w.isDataArrayTexture||w.isData3DTexture,yt=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Sn=we.get(w),cs=we.get(O),on=we.get(Sn.__renderTarget),Gn=we.get(cs.__renderTarget);he.bindFramebuffer(C.READ_FRAMEBUFFER,on.__webglFramebuffer),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<Ue;Wn++)ls&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.get(w).__webglTexture,F,et+Wn),w.isDepthTexture?(yt&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.get(O).__webglTexture,F,vt+Wn),C.blitFramebuffer(Ne,Ke,ue,Te,Fe,ut,ue,Te,C.DEPTH_BUFFER_BIT,C.NEAREST)):yt?C.copyTexSubImage3D(Oe,F,Fe,ut,vt+Wn,Ne,Ke,ue,Te):C.copyTexSubImage2D(Oe,F,Fe,ut,vt+Wn,Ne,Ke,ue,Te);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else yt?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Oe,F,Fe,ut,vt,ue,Te,Ue,qt,ht,Mt.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Oe,F,Fe,ut,vt,ue,Te,Ue,qt,Mt.data):C.texSubImage3D(Oe,F,Fe,ut,vt,ue,Te,Ue,qt,ht,Mt):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,F,Fe,ut,ue,Te,qt,ht,Mt.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,F,Fe,ut,Mt.width,Mt.height,qt,Mt.data):C.texSubImage2D(C.TEXTURE_2D,F,Fe,ut,ue,Te,qt,ht,Mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Cn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,dt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,dn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ti),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Jt),F===0&&O.generateMipmaps&&C.generateMipmap(Oe),he.unbindTexture()},this.copyTextureToTexture3D=function(w,O,X=null,G=null,F=0){return w.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,G=arguments[1]||null,w=arguments[2],O=arguments[3],F=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,X,G,F)},this.initRenderTarget=function(w){we.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),he.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,he.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class ma{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=n}clone(){return new ma(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class t0 extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class n0 extends Gt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=sn,u=sn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wl extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hi=new ft,Tl=new ft,ir=[],Al=new wi,i0=new ft,ps=new oe,ms=new Is;class s0 extends oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),Al.copy(e.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Al)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),ms.copy(e.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),e.ray.intersectsSphere(ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),Tl.multiplyMatrices(n,Hi),ps.matrixWorld=Tl,ps.raycast(e,ir);for(let o=0,a=ir.length;o<a;o++){const l=ir[o];l.instanceId=r,l.object=this,t.push(l)}ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new n0(new Float32Array(s*this.count),s,this.count,oa,Tn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Rs extends Gt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,m=(o-u)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],r=[],o=[],a=new D,l=new ft;for(let m=0;m<=e;m++){const g=m/e;s[m]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Pt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Pt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ga extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*h+this.aX,c=f*h+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class r0 extends ga{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _a(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,m*=u,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const sr=new D,to=new _a,no=new _a,io=new _a;class o0 extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(sr.subVectors(s[0],s[1]).add(s[0]),c=sr);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),to.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),no.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),io.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(to.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),no.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),io.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(to.calc(l),no.calc(l),io.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rl(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function a0(i,e){const t=1-i;return t*t*e}function l0(i,e){return 2*(1-i)*i*e}function c0(i,e){return i*i*e}function Ss(i,e,t,n){return a0(i,e)+l0(i,t)+c0(i,n)}function u0(i,e){const t=1-i;return t*t*t*e}function h0(i,e){const t=1-i;return 3*t*t*i*e}function d0(i,e){return 3*(1-i)*i*i*e}function f0(i,e){return i*i*i*e}function bs(i,e,t,n,s){return u0(i,e)+h0(i,t)+d0(i,n)+f0(i,s)}class Pc extends Rn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bs(e,s.x,r.x,o.x,a.x),bs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class p0 extends Rn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bs(e,s.x,r.x,o.x,a.x),bs(e,s.y,r.y,o.y,a.y),bs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lc extends Rn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class m0 extends Rn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dc extends Rn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ss(e,s.x,r.x,o.x),Ss(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class g0 extends Rn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ss(e,s.x,r.x,o.x),Ss(e,s.y,r.y,o.y),Ss(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ic extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Rl(a,l.x,c.x,u.x,h.x),Rl(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var Ko=Object.freeze({__proto__:null,ArcCurve:r0,CatmullRomCurve3:o0,CubicBezierCurve:Pc,CubicBezierCurve3:p0,EllipseCurve:ga,LineCurve:Lc,LineCurve3:m0,QuadraticBezierCurve:Dc,QuadraticBezierCurve3:g0,SplineCurve:Ic});class _0 extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ko[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ko[s.type]().fromJSON(s))}return this}}class Cl extends _0{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Lc(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Dc(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Pc(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ic(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new ga(e,t,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class un extends rn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],m=[];let g=0;const _=[],p=n/2;let d=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(m,2));function y(){const x=new D,L=new D;let T=0;const A=(t-e)/n;for(let P=0;P<=r;P++){const S=[],v=P/r,R=v*(t-e)+e;for(let z=0;z<=s;z++){const B=z/s,I=B*l+a,N=Math.sin(I),k=Math.cos(I);L.x=R*N,L.y=-v*n+p,L.z=R*k,h.push(L.x,L.y,L.z),x.set(N,A,k).normalize(),f.push(x.x,x.y,x.z),m.push(B,1-v),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){const v=_[S][P],R=_[S+1][P],z=_[S+1][P+1],B=_[S][P+1];(e>0||S!==0)&&(u.push(v,R,B),T+=3),(t>0||S!==r-1)&&(u.push(R,z,B),T+=3)}c.addGroup(d,T,0),d+=T}function M(x){const L=g,T=new ce,A=new D;let P=0;const S=x===!0?e:t,v=x===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,p*v,0),f.push(0,v,0),m.push(.5,.5),g++;const R=g;for(let z=0;z<=s;z++){const I=z/s*l+a,N=Math.cos(I),k=Math.sin(I);A.x=S*k,A.y=p*v,A.z=S*N,h.push(A.x,A.y,A.z),f.push(0,v,0),T.x=N*.5+.5,T.y=k*.5*v+.5,m.push(T.x,T.y),g++}for(let z=0;z<s;z++){const B=L+z,I=R+z;x===!0?u.push(I,I+1,B):u.push(I+1,I,B),P+=3}c.addGroup(d,P,x===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xa extends rn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new D,x=new D,L=new D;for(let T=0;T<t.length;T+=3)m(t[T+0],M),m(t[T+1],x),m(t[T+2],L),l(M,x,L,y)}function l(y,M,x,L){const T=L+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const S=y.clone().lerp(x,P/T),v=M.clone().lerp(x,P/T),R=T-P;for(let z=0;z<=R;z++)z===0&&P===T?A[P][z]=S:A[P][z]=S.clone().lerp(v,z/R)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){const v=Math.floor(S/2);S%2===0?(f(A[P][v+1]),f(A[P+1][v]),f(A[P][v])):(f(A[P][v+1]),f(A[P+1][v+1]),f(A[P+1][v]))}}function c(y){const M=new D;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(y),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function u(){const y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const x=p(y)/2/Math.PI+.5,L=d(y)/Math.PI+.5;o.push(x,1-L)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const M=o[y+0],x=o[y+2],L=o[y+4],T=Math.max(M,x,L),A=Math.min(M,x,L);T>.9&&A<.1&&(M<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,M){const x=y*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){const y=new D,M=new D,x=new D,L=new D,T=new ce,A=new ce,P=new ce;for(let S=0,v=0;S<r.length;S+=9,v+=6){y.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),T.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),L.copy(y).add(M).add(x).divideScalar(3);const R=p(L);_(T,v+0,y,R),_(A,v+2,M,R),_(P,v+4,x,R)}}function _(y,M,x,L){L<0&&y.x===1&&(o[M]=y.x-1),x.x===0&&x.z===0&&(o[M]=L/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.vertices,e.indices,e.radius,e.details)}}class wr extends xa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wr(e.radius,e.detail)}}class Ji extends Cl{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Cl().fromJSON(s))}return this}}const x0={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Uc(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,f,m;if(n&&(r=b0(i,e,r,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let g=t;g<s;g+=t)h=i[g],f=i[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return Cs(r,o,t,a,l,m,0),o}};function Uc(i,e,t,n,s){let r,o;if(s===U0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Pl(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Pl(r,i[r],i[r+1],o);return o&&Tr(o,o.next)&&(Ls(o),o=o.next),o}function Si(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Tr(t,t.next)||Et(t.prev,t,t.next)===0)){if(Ls(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&R0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?M0(i,n,s,r):v0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ls(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=y0(Si(i),e,t),Cs(i,e,t,n,s,r,2)):o===2&&S0(i,e,t,n,s,r):Cs(Si(i),e,t,n,s,r,1);break}}}function v0(i){const e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=m&&Yi(s,a,r,l,o,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function M0(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Et(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,_=a>l?a>c?a:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,d=Jo(m,g,e,t,n),y=Jo(_,p,e,t,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=d&&x&&x.z<=y;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Yi(a,u,l,h,c,f,M.x,M.y)&&Et(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Yi(a,u,l,h,c,f,x.x,x.y)&&Et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=d;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Yi(a,u,l,h,c,f,M.x,M.y)&&Et(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Yi(a,u,l,h,c,f,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function y0(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Tr(s,r)&&Nc(s,n,n.next,r)&&Ps(s,r)&&Ps(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ls(n),Ls(n.next),n=i=r),n=n.next}while(n!==i);return Si(n)}function S0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&L0(o,a)){let l=Fc(o,a);o=Si(o,o.next),l=Si(l,l.next),Cs(o,e,t,n,s,r,0),Cs(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function b0(i,e,t,n){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Uc(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(P0(c));for(s.sort(E0),r=0;r<s.length;r++)t=w0(s[r],t);return t}function E0(i,e){return i.x-e.x}function w0(i,e){const t=T0(i,e);if(!t)return e;const n=Fc(t,i);return Si(n,n.next),Si(t,t.next)}function T0(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Yi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Ps(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&A0(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function A0(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function R0(i,e,t,n){let s=i;do s.z===0&&(s.z=Jo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Jo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function P0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function L0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!D0(i,e)&&(Ps(i,e)&&Ps(e,i)&&I0(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||Tr(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Tr(i,e){return i.x===e.x&&i.y===e.y}function Nc(i,e,t,n){const s=or(Et(i,e,t)),r=or(Et(i,e,n)),o=or(Et(t,n,i)),a=or(Et(t,n,e));return!!(s!==r&&o!==a||s===0&&rr(i,t,e)||r===0&&rr(i,n,e)||o===0&&rr(t,i,n)||a===0&&rr(t,e,n))}function rr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function or(i){return i>0?1:i<0?-1:0}function D0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ps(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function I0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fc(i,e){const t=new Qo(i.i,i.x,i.y),n=new Qo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pl(i,e,t,n){const s=new Qo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ls(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qo(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function U0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ti{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ti.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Ll(e),Dl(n,e);let o=e.length;t.forEach(Ll);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Dl(n,t[l]);const a=x0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ll(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Es extends rn{constructor(e=new Ji([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:N0;let M,x=!1,L,T,A,P;d&&(M=d.getSpacedPoints(u),x=!0,f=!1,L=d.computeFrenetFrames(u,!1),T=new D,A=new D,P=new D),f||(p=0,m=0,g=0,_=0);const S=a.extractPoints(c);let v=S.shape;const R=S.holes;if(!ti.isClockWise(v)){v=v.reverse();for(let K=0,re=R.length;K<re;K++){const C=R[K];ti.isClockWise(C)&&(R[K]=C.reverse())}}const B=ti.triangulateShape(v,R),I=v;for(let K=0,re=R.length;K<re;K++){const C=R[K];v=v.concat(C)}function N(K,re,C){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(re,C)}const k=v.length,Y=B.length;function H(K,re,C){let Pe,te,de;const he=K.x-re.x,Ve=K.y-re.y,we=C.x-K.x,E=C.y-K.y,b=he*he+Ve*Ve,V=he*E-Ve*we;if(Math.abs(V)>Number.EPSILON){const J=Math.sqrt(b),ee=Math.sqrt(we*we+E*E),Q=re.x-Ve/J,Le=re.y+he/J,Me=C.x-E/ee,Se=C.y+we/ee,Je=((Me-Q)*E-(Se-Le)*we)/(he*E-Ve*we);Pe=Q+he*Je-K.x,te=Le+Ve*Je-K.y;const le=Pe*Pe+te*te;if(le<=2)return new ce(Pe,te);de=Math.sqrt(le/2)}else{let J=!1;he>Number.EPSILON?we>Number.EPSILON&&(J=!0):he<-Number.EPSILON?we<-Number.EPSILON&&(J=!0):Math.sign(Ve)===Math.sign(E)&&(J=!0),J?(Pe=-Ve,te=he,de=Math.sqrt(b)):(Pe=he,te=Ve,de=Math.sqrt(b/2))}return new ce(Pe/de,te/de)}const j=[];for(let K=0,re=I.length,C=re-1,Pe=K+1;K<re;K++,C++,Pe++)C===re&&(C=0),Pe===re&&(Pe=0),j[K]=H(I[K],I[C],I[Pe]);const ae=[];let q,me=j.concat();for(let K=0,re=R.length;K<re;K++){const C=R[K];q=[];for(let Pe=0,te=C.length,de=te-1,he=Pe+1;Pe<te;Pe++,de++,he++)de===te&&(de=0),he===te&&(he=0),q[Pe]=H(C[Pe],C[de],C[he]);ae.push(q),me=me.concat(q)}for(let K=0;K<p;K++){const re=K/p,C=m*Math.cos(re*Math.PI/2),Pe=g*Math.sin(re*Math.PI/2)+_;for(let te=0,de=I.length;te<de;te++){const he=N(I[te],j[te],Pe);se(he.x,he.y,-C)}for(let te=0,de=R.length;te<de;te++){const he=R[te];q=ae[te];for(let Ve=0,we=he.length;Ve<we;Ve++){const E=N(he[Ve],q[Ve],Pe);se(E.x,E.y,-C)}}}const Be=g+_;for(let K=0;K<k;K++){const re=f?N(v[K],me[K],Be):v[K];x?(A.copy(L.normals[0]).multiplyScalar(re.x),T.copy(L.binormals[0]).multiplyScalar(re.y),P.copy(M[0]).add(A).add(T),se(P.x,P.y,P.z)):se(re.x,re.y,0)}for(let K=1;K<=u;K++)for(let re=0;re<k;re++){const C=f?N(v[re],me[re],Be):v[re];x?(A.copy(L.normals[K]).multiplyScalar(C.x),T.copy(L.binormals[K]).multiplyScalar(C.y),P.copy(M[K]).add(A).add(T),se(P.x,P.y,P.z)):se(C.x,C.y,h/u*K)}for(let K=p-1;K>=0;K--){const re=K/p,C=m*Math.cos(re*Math.PI/2),Pe=g*Math.sin(re*Math.PI/2)+_;for(let te=0,de=I.length;te<de;te++){const he=N(I[te],j[te],Pe);se(he.x,he.y,h+C)}for(let te=0,de=R.length;te<de;te++){const he=R[te];q=ae[te];for(let Ve=0,we=he.length;Ve<we;Ve++){const E=N(he[Ve],q[Ve],Pe);x?se(E.x,E.y+M[u-1].y,M[u-1].x+C):se(E.x,E.y,h+C)}}}Z(),ie();function Z(){const K=s.length/3;if(f){let re=0,C=k*re;for(let Pe=0;Pe<Y;Pe++){const te=B[Pe];Ce(te[2]+C,te[1]+C,te[0]+C)}re=u+p*2,C=k*re;for(let Pe=0;Pe<Y;Pe++){const te=B[Pe];Ce(te[0]+C,te[1]+C,te[2]+C)}}else{for(let re=0;re<Y;re++){const C=B[re];Ce(C[2],C[1],C[0])}for(let re=0;re<Y;re++){const C=B[re];Ce(C[0]+k*u,C[1]+k*u,C[2]+k*u)}}n.addGroup(K,s.length/3-K,0)}function ie(){const K=s.length/3;let re=0;xe(I,re),re+=I.length;for(let C=0,Pe=R.length;C<Pe;C++){const te=R[C];xe(te,re),re+=te.length}n.addGroup(K,s.length/3-K,1)}function xe(K,re){let C=K.length;for(;--C>=0;){const Pe=C;let te=C-1;te<0&&(te=K.length-1);for(let de=0,he=u+p*2;de<he;de++){const Ve=k*de,we=k*(de+1),E=re+Pe+Ve,b=re+te+Ve,V=re+te+we,J=re+Pe+we;ze(E,b,V,J)}}}function se(K,re,C){l.push(K),l.push(re),l.push(C)}function Ce(K,re,C){Ie(K),Ie(re),Ie(C);const Pe=s.length/3,te=y.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);je(te[0]),je(te[1]),je(te[2])}function ze(K,re,C,Pe){Ie(K),Ie(re),Ie(Pe),Ie(re),Ie(C),Ie(Pe);const te=s.length/3,de=y.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);je(de[0]),je(de[1]),je(de[3]),je(de[1]),je(de[2]),je(de[3])}function Ie(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function je(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return F0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ko[s.type]().fromJSON(s)),new Es(n,e.options)}}const N0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-h),new ce(f,1-g),new ce(_,1-d)]:[new ce(a,1-l),new ce(u,1-h),new ce(m,1-g),new ce(p,1-d)]}};function F0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class va extends rn{constructor(e=new Ji([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(o,2));function c(u){const h=s.length/3,f=u.extractPoints(t);let m=f.shape;const g=f.holes;ti.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,d=g.length;p<d;p++){const y=g[p];ti.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=ti.triangulateShape(m,g);for(let p=0,d=g.length;p<d;p++){const y=g[p];m=m.concat(y)}for(let p=0,d=m.length;p<d;p++){const y=m[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,d=_.length;p<d;p++){const y=_[p],M=y[0]+h,x=y[1]+h,L=y[2]+h;n.push(M,x,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return O0(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new va(n,e.curveSegments)}}function O0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Ma extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new D,f=new D,m=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){const y=[],M=d/n;let x=0;d===0&&o===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let L=0;L<=t;L++){const T=L/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(T+x,1-M),y.push(c++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){const M=u[d][y+1],x=u[d][y],L=u[d+1][y],T=u[d+1][y+1];(d!==0||o>0)&&m.push(M,x,T),(d!==n-1||l<Math.PI)&&m.push(x,L,T)}this.setIndex(m),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ma(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ya extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new D,h=new D,f=new D;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(_),h.y=(e+t*Math.cos(p))*Math.sin(_),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,y=(s+1)*m+g;o.push(_,p,y),o.push(p,d,y)}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class De extends Us{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class B0 extends De{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Sa extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class k0 extends Sa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const so=new ft,Il=new D,Ul=new D;class Oc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Il.setFromMatrixPosition(e.matrixWorld),t.position.copy(Il),Ul.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ul),t.updateMatrixWorld(),so.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(so),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(so)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nl=new ft,gs=new D,ro=new D;class z0 extends Oc{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gs.setFromMatrixPosition(e.matrixWorld),n.position.copy(gs),ro.copy(n.position),ro.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ro),n.updateMatrixWorld(),s.makeTranslation(-gs.x,-gs.y,-gs.z),Nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl)}}class Fl extends Sa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new z0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class H0 extends Oc{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ol extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new H0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Bl=new ft;class V0{constructor(e,t,n=0,s=1/0){this.ray=new ha(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bl),this}intersectObject(e,t=!0,n=[]){return ea(e,this,n,t),n.sort(kl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ea(e[s],this,n,t);return n.sort(kl),n}}function kl(i,e){return i.distance-e.distance}function ea(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ea(r[o],e,t,!0)}}class zl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class G0 extends bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=na);const Ge={lengthX:55,xMin:-27.5,xMax:27.5,widthWestZ:25,zMinWest:-12.5,zMaxWest:12.5,widthEastZ:29.5,zMinEast:-14.75,zMaxEast:14.75,areaM2:1498.75,partyWallHeight:2.8,rue1:{label:"RUE 1 (Façade Principale)",sidewalkInnerZ:14.75,roadZMin:16.6,roadZMax:24.6,sidewalkOuterZ:26.2},rue2:{label:"RUE 2 (Accès Arrière / Bus)",sidewalkInnerZ:-14.75,roadZMin:-24.6,roadZMax:-16.6,sidewalkOuterZ:-26.2},halfWidthAtX(i){const e=Math.max(0,Math.min(1,(i-this.xMin)/this.lengthX));return(this.widthWestZ+e*(this.widthEastZ-this.widthWestZ))*.5}},cn={columnLinesX:[-25,-15,-5,5,15,25],columnLinesZ:[-10,-2,2,10],floorHeight:3.6,wallThickness:.15,extWallThickness:.12,truss:{xMin:-25,xMax:-5,yMin:6.2,yMax:7.2,zPositions:[-10,-2,2,10]}},rs=[{index:0,id:"REZ",label:"REZ (RDC)",yMin:0,yMax:3.6,floorY:0},{index:1,id:"R1",label:"R1 (1er Étage)",yMin:3.6,yMax:7.2,floorY:3.6},{index:2,id:"R2",label:"R2 (2e Étage)",yMin:7.2,yMax:10.8,floorY:7.2},{index:3,id:"R3",label:"R3 (3e Étage)",yMin:10.8,yMax:14.4,floorY:10.8}];function We(i,e,t=2,n=2.4,s=""){return{axis:"z",coord:i,min:e-t*.5,max:e+t*.5,height:n,label:s}}function ar(i,e,t=2,n=2.4,s=""){return{axis:"x",coord:i,min:e-t*.5,max:e+t*.5,height:n,label:s}}const yr=[{id:"salle-de-sport",name:"Salle de sport",label:"Salle de sport (20×20m)",floor:"REZ",wing:"west-full",xMin:-25,xMax:-5,zMin:-10,zMax:10,yMin:0,yMax:7.2,category:"gym",doors:[ar(-5,0,3,2.8,"Entrée Gymnase"),We(10,-15,2.2,2.5,"Issue Secours Sud")]},{id:"allee-rez",name:"Allée Centrale REZ",label:"Allée Centrale REZ",floor:"REZ",wing:"alley",xMin:-5,xMax:25,zMin:-2,zMax:2,yMin:0,yMax:3.6,category:"circulation",doors:[]},{id:"entree-admin",name:"Entrée Principale & Administration",label:"Entrée & Admin",floor:"REZ",wing:"front",xMin:-5,xMax:5,zMin:2,zMax:10,yMin:0,yMax:3.6,category:"admin",doors:[We(10,0,3.6,2.8,"Entrée Principale"),We(2,0,3.6,2.8,"Vers Allée Centrale")]},{id:"bibliotheque-reunion",name:"Bibliothèque & Salle de Réunion",label:"Bibliothèque / Réunion",floor:"REZ",wing:"rear",xMin:-5,xMax:5,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"library",doors:[We(-2,-2.5,2,2.4,"Bibliothèque"),We(-2,2.5,2,2.4,"Salle Polyvalente")]},{id:"parking-rez",name:"Parking Couvert",label:"PARKING (Couvert)",floor:"REZ",wing:"front",xMin:5,xMax:25,zMin:2,zMax:10,yMin:0,yMax:3.6,category:"parking",doors:[We(2,10,2.2,2.5,"Accès Piéton Parking"),We(10,10,8.8,3.2,"Baie Parking Ouest"),We(10,20,8.8,3.2,"Baie Parking Est")]},{id:"stair-a-rez",name:"Escalier A (Principal)",label:"Escalier A",floor:"REZ",wing:"rear",xMin:5,xMax:8.5,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"stair",doors:[We(-2,6.75,2.4,2.6,"Escalier A")]},{id:"toilettes-rez",name:"Toilettes RDC",label:"Toilettes RDC",floor:"REZ",wing:"rear",xMin:8.5,xMax:15,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"restroom",doors:[We(-2,11.75,2,2.4,"WC RDC")]},{id:"rear-lobby-rez",name:"Hall Accès Arrière (RUE 2)",label:"Accès RUE 2",floor:"REZ",wing:"rear",xMin:15,xMax:21.5,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"circulation",doors:[We(-2,18.25,2.4,2.6,"Allée REZ"),We(-10,18.25,2.6,2.6,"Sortie RUE 2")]},{id:"stair-b-rez",name:"Escalier B (Secondaire)",label:"Escalier B",floor:"REZ",wing:"rear",xMin:21.5,xMax:25,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"stair",doors:[We(-2,23.25,2.4,2.6,"Escalier B")]},{id:"gym-balcony-r1",name:"Mezzanine Gymnase",label:"Galerie Gymnase R1",floor:"R1",wing:"west-balcony",xMin:-7,xMax:-5,zMin:-4,zMax:4,yMin:3.6,yMax:7.2,category:"balcony",doors:[ar(-5,0,2.8,2.6,"Balcon Gymnase")]},{id:"allee-r1",name:"Allée Centrale R1",label:"Allée Centrale R1",floor:"R1",wing:"alley",xMin:-5,xMax:25,zMin:-2,zMax:2,yMin:3.6,yMax:7.2,category:"circulation",doors:[]},{id:"s3",name:"S3",label:"S3",floor:"R1",wing:"front",xMin:-5,xMax:5,zMin:2,zMax:10,yMin:3.6,yMax:7.2,category:"classroom",doors:[We(2,0,2,2.4,"S3")]},{id:"s2",name:"S2",label:"S2",floor:"R1",wing:"front",xMin:5,xMax:15,zMin:2,zMax:10,yMin:3.6,yMax:7.2,category:"classroom",doors:[We(2,10,2,2.4,"S2")]},{id:"s1",name:"Salle 1",label:"Salle 1",floor:"R1",wing:"front",xMin:15,xMax:25,zMin:2,zMax:10,yMin:3.6,yMax:7.2,category:"classroom",doors:[We(2,20,2,2.4,"Salle 1")]},{id:"salle-profs-r1",name:"Salle des Profs R1",label:"Salle des Profs",floor:"R1",wing:"rear",xMin:-5,xMax:1.5,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"staff",doors:[We(-2,-1.75,2,2.4,"Profs R1")]},{id:"toilettes-r1",name:"Toilettes R1",label:"Toilettes R1",floor:"R1",wing:"rear",xMin:1.5,xMax:5,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"restroom",doors:[We(-2,3.25,2,2.4,"WC R1")]},{id:"stair-a-r1",name:"Escalier A R1",label:"Escalier A",floor:"R1",wing:"rear",xMin:5,xMax:8.5,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"stair",doors:[We(-2,6.75,2.4,2.6,"Escalier A")]},{id:"s14",name:"S14",label:"S14",floor:"R1",wing:"rear",xMin:8.5,xMax:15,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"classroom",doors:[We(-2,11.75,2,2.4,"S14")]},{id:"s15",name:"S15",label:"S15",floor:"R1",wing:"rear",xMin:15,xMax:21.5,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"classroom",doors:[We(-2,18.25,2,2.4,"S15")]},{id:"stair-b-r1",name:"Escalier B R1",label:"Escalier B",floor:"R1",wing:"rear",xMin:21.5,xMax:25,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"stair",doors:[We(-2,23.25,2.4,2.6,"Escalier B")]},{id:"allee-r2",name:"Allée Centrale R2",label:"Allée Centrale R2",floor:"R2",wing:"alley",xMin:-25,xMax:25,zMin:-2,zMax:2,yMin:7.2,yMax:10.8,category:"circulation",doors:[]},{id:"s4",name:"S4",label:"S4",floor:"R2",wing:"front",xMin:-25,xMax:-15,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(2,-20,2,2.4,"S4")]},{id:"s5",name:"S5",label:"S5",floor:"R2",wing:"front",xMin:-15,xMax:-5,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(2,-10,2,2.4,"S5")]},{id:"s6",name:"S6",label:"S6",floor:"R2",wing:"front",xMin:-5,xMax:5,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(2,0,2,2.4,"S6")]},{id:"s7",name:"S7",label:"S7",floor:"R2",wing:"front",xMin:5,xMax:15,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(2,10,2,2.4,"S7")]},{id:"s8",name:"S8",label:"S8",floor:"R2",wing:"front",xMin:15,xMax:25,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(2,20,2,2.4,"S8")]},{id:"west-escape-r2",name:"Escalier Secours Ouest R2",label:"Issue Ouest",floor:"R2",wing:"rear",xMin:-25,xMax:-21.5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"stair",doors:[We(-2,-23.25,2.2,2.4,"Issue Ouest"),ar(-25,-6,2,2.4,"Sortie Ext.")]},{id:"s16",name:"S16",label:"S16",floor:"R2",wing:"rear",xMin:-21.5,xMax:-15,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(-2,-18.25,2,2.4,"S16")]},{id:"s17",name:"S17",label:"S17",floor:"R2",wing:"rear",xMin:-15,xMax:-5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(-2,-10,2,2.4,"S17")]},{id:"salle-profs-r2",name:"Salle des Profs / Info R2",label:"Profs / Info R2",floor:"R2",wing:"rear",xMin:-5,xMax:1.5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"staff",doors:[We(-2,-1.75,2,2.4,"Profs / Info")]},{id:"toilettes-r2",name:"Toilettes R2",label:"Toilettes R2",floor:"R2",wing:"rear",xMin:1.5,xMax:5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"restroom",doors:[We(-2,3.25,2,2.4,"WC R2")]},{id:"stair-a-r2",name:"Escalier A R2",label:"Escalier A",floor:"R2",wing:"rear",xMin:5,xMax:8.5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"stair",doors:[We(-2,6.75,2.4,2.6,"Escalier A")]},{id:"s18",name:"S18",label:"S18",floor:"R2",wing:"rear",xMin:8.5,xMax:15,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(-2,11.75,2,2.4,"S18")]},{id:"s19",name:"S19",label:"S19",floor:"R2",wing:"rear",xMin:15,xMax:21.5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"classroom",doors:[We(-2,18.25,2,2.4,"S19")]},{id:"stair-b-r2",name:"Escalier B R2",label:"Escalier B",floor:"R2",wing:"rear",xMin:21.5,xMax:25,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"stair",doors:[We(-2,23.25,2.4,2.6,"Escalier B")]},{id:"allee-r3",name:"Allée Centrale R3",label:"Allée Centrale R3",floor:"R3",wing:"alley",xMin:-25,xMax:25,zMin:-2,zMax:2,yMin:10.8,yMax:14.4,category:"circulation",doors:[]},{id:"s9",name:"S9",label:"S9",floor:"R3",wing:"front",xMin:-25,xMax:-15,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(2,-20,2,2.4,"S9")]},{id:"s10",name:"S10",label:"S10",floor:"R3",wing:"front",xMin:-15,xMax:-5,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(2,-10,2,2.4,"S10")]},{id:"s11",name:"S11",label:"S11",floor:"R3",wing:"front",xMin:-5,xMax:5,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(2,0,2,2.4,"S11")]},{id:"s12",name:"S12",label:"S12",floor:"R3",wing:"front",xMin:5,xMax:15,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(2,10,2,2.4,"S12")]},{id:"s13",name:"S13",label:"S13",floor:"R3",wing:"front",xMin:15,xMax:25,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(2,20,2,2.4,"S13")]},{id:"west-escape-r3",name:"Escalier Secours Ouest R3",label:"Issue Ouest",floor:"R3",wing:"rear",xMin:-25,xMax:-21.5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"stair",doors:[We(-2,-23.25,2.2,2.4,"Issue Ouest"),ar(-25,-6,2,2.4,"Sortie Ext.")]},{id:"s20",name:"S20",label:"S20",floor:"R3",wing:"rear",xMin:-21.5,xMax:-15,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(-2,-18.25,2,2.4,"S20")]},{id:"s21",name:"S21",label:"S21",floor:"R3",wing:"rear",xMin:-15,xMax:-5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(-2,-10,2,2.4,"S21")]},{id:"salle-profs-r3",name:"Salle des Profs / Labo R3",label:"Profs / Labo R3",floor:"R3",wing:"rear",xMin:-5,xMax:1.5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"staff",doors:[We(-2,-1.75,2,2.4,"Labo / Profs")]},{id:"toilettes-r3",name:"Toilettes R3",label:"Toilettes R3",floor:"R3",wing:"rear",xMin:1.5,xMax:5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"restroom",doors:[We(-2,3.25,2,2.4,"WC R3")]},{id:"stair-a-r3",name:"Escalier A R3",label:"Escalier A",floor:"R3",wing:"rear",xMin:5,xMax:8.5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"stair",doors:[We(-2,6.75,2.4,2.6,"Escalier A")]},{id:"s22",name:"S22",label:"S22",floor:"R3",wing:"rear",xMin:8.5,xMax:15,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(-2,11.75,2,2.4,"S22")]},{id:"s23",name:"S23",label:"S23",floor:"R3",wing:"rear",xMin:15,xMax:21.5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"classroom",doors:[We(-2,18.25,2,2.4,"S23")]},{id:"stair-b-r3",name:"Escalier B R3",label:"Escalier B",floor:"R3",wing:"rear",xMin:21.5,xMax:25,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"stair",doors:[We(-2,23.25,2.4,2.6,"Escalier B")]}],oo=[{id:"facade",label:"Façade RUE 1",description:"Vue frontale R+3 depuis RUE 1 (Gymnase, Entrée, Parking, S1–S13)",mode:"orbit",floorIndex:-1,pos:[0,11.5,44],target:[0,6.8,0]},{id:"site",label:"Site 1 500 m²",description:"Vue aérienne parcelle trapézoïdale, VOISIN, RUE 1 & RUE 2, Solaire PV",mode:"orbit",floorIndex:-1,pos:[24,54,34],target:[0,3.5,-1]},{id:"entrance",label:"Entrée Principale",description:"Parvis extérieur face au portique d’entrée RUE 1",mode:"walk",floorIndex:0,pos:[0,1.65,14.2],target:[0,1.65,0]},{id:"alley-rez",label:"Allée Centrale",description:"Couloir central REZ desservant Administration, Bibliothèque, Gymnase & Escaliers",mode:"walk",floorIndex:0,pos:[0,1.65,0],target:[12,1.65,0]},{id:"classroom-r1",label:"Classe S3 (R1)",description:"Intérieur salle de classe modulaire S3 au 1er étage",mode:"walk",floorIndex:1,pos:[-3.8,5.25,6],target:[4.2,5,6]},{id:"gym",label:"Salle de sport",description:"Gymnase double hauteur 20×20m sous poutres treillis Warren",mode:"walk",floorIndex:0,pos:[-8.5,1.65,0],target:[-21,2.8,0]},{id:"gym-balcony",label:"Balcon Gymnase",description:"Mezzanine vitrée R1 surplombant la Salle de sport",mode:"walk",floorIndex:1,pos:[-5.6,5.25,0],target:[-18,2.5,0]},{id:"parking",label:"Parking Couvert",description:"Baies acier ouvertes sous R1 côté RUE 1 (véhicules & bus scolaire)",mode:"walk",floorIndex:0,pos:[15,1.65,12.2],target:[15,1.5,5.5]}],_n={steelFrame:{name:"Ossature Acier Q355B Boulonnée (Poteaux & Poutres H)",chineseSpec:"Profilés laminés à chaud HN/HW en acier Q355B (GB/T 1591), apprêt époxy riche en zinc + finition polyuréthane gris anthracite, platines boulonnées haute résistance 10.9S.",dimensions:"Poteaux HW 300×300×10×15 mm · Poutres principales HN 450×200×9×14 mm · Entraxes 10,0 m × 8,0 m",thermalAcoustic:"Conductivité λ = 50 W/m·K · Protection feu intumescente R60/R90 · Résistance sismique & vent 140 km/h",usage:"Squelette porteur R+3 principal, portiques transversaux et noyaux d’escaliers A/B",unitCostHint:"~$1,350 – $1,550 / tonne FOB Chine (~840 000 FCFA/t)"},transferTruss:{name:"Poutres-Treillis Warren Grande Portée (20 m)",chineseSpec:"Fermes treillis soudées en atelier acier Q355B, membrures tubulaires/H boulonnées sur chantier par goussets pré-percés.",dimensions:"Portée libre 20,0 m · Hauteur structurale 1,00 m (Y = 6,20 à 7,20 m) · Charge reprise : planchers R2 + R3",thermalAcoustic:"Flèche limitée à L/400 sous charge scolaire · Désolidarisation élastomère anti-vibrations",usage:"Franchissement sans poteau au-dessus de la Salle de sport double hauteur (400 m²) pour porter les classes R2/R3",unitCostHint:"~$1,650 / tonne FOB (+15% usinage treillis)"},corrugatedDeck:{name:"Bac Acier Collaborant Galvanisé (Plancher Mixte)",chineseSpec:"Tôle profilée galvanisée Z275 type YX51-250-750 ou YX75-200-600 en acier S350GD, connecteurs goujons Nelson soudés.",dimensions:"Épaisseur acier 1,00 mm · Ondes H = 51–75 mm · Largeur utile 750 mm · Longueur sur mesure 8–10 m",thermalAcoustic:"Coffrage perdu + armature inférieure · Associé à 100 mm de béton coulé sur place : Rw ≥ 52 dB, REI 60",usage:"Sous-face des planchers R1, R2, R3 et platelage technique de toiture",unitCostHint:"~$18 – $24 / m² FOB (~12 500 FCFA/m²)"},sandwichWallExt:{name:"Panneau Sandwich Façade Isolant Laine de Roche (Extérieur)",chineseSpec:"Parement extérieur tôle PPGI PVDF 0,6 mm nervurée anti-UV Sahel, âme laine de roche haute densité 120 kg/m³, parement intérieur 0,5 mm.",dimensions:"Épaisseur totale 100 mm · Largeur modulaire 1 000 mm · Emboîtement mâle-femelle à rupture de pont thermique",thermalAcoustic:"Incombustible Euroclasse A1 · U = 0,38 W/m²·K (coupe la chaleur 45°C Mali) · Rw = 34 dB",usage:"Enveloppe extérieure RUE 1, RUE 2 et pignons mitoyens VOISIN",unitCostHint:"~$28 – $35 / m² FOB (~19 500 FCFA/m²)"},sandwichWallInt:{name:"Cloison Modulaire Acoustique Laine de Roche (Intérieur)",chineseSpec:"Panneau sandwich double face tôle prélaquée antibactérienne blanc cassé, âme laine de roche 100 kg/m³ + lisse d’étanchéité sol/plafond.",dimensions:"Épaisseur 75 mm · Hauteur libre 3,45 m · Largeur utile 1 150 mm",thermalAcoustic:"Classe feu A1 · Affaiblissement acoustique Rw = 38 dB entre salles de classe adjacentes",usage:"Cloisonnement Allée Centrale, salles S1–S23, Administration et Salles des Profs",unitCostHint:"~$22 – $27 / m² FOB (~15 000 FCFA/m²)"},sandwichRoof:{name:"Toiture Sandwich Joint Debout Haute Réflectance (Cool-Roof)",chineseSpec:"Système toiture 4 ondes à fixation cachée 360°, tôle Al-Zn AZ150 revêtement PVDF terre cuite claire / blanc solaire, âme PIR/Laine de roche.",dimensions:"Épaisseur 100 mm · Pente 3% vers noues latérales · Porte-à-faux 1,2 m",thermalAcoustic:"SRI > 75 (réduit température sous toiture de 8–10°C) · Étanchéité mousson EPDM intégrée",usage:"Couverture complète 1 000 m² supportant les châssis photovoltaïques",unitCostHint:"~$32 – $39 / m² FOB (~22 000 FCFA/m²)"},briseSoleil:{name:"Brise-Soleil Aluminium Anodisé Anti-Solaire",chineseSpec:"Lames elliptiques/rectangulaires extrudées alliage 6063-T5, thermolaquage bronze-ocre sablé résistant au vent de sable Harmattan.",dimensions:"Lames 200 × 45 mm · Pas vertical 280 mm · Montants porteurs fixés sur lisses acier",thermalAcoustic:"Réduit les apports solaires directs de 65% tout en conservant la ventilation et la lumière naturelle",usage:"Façades Sud/Nord RUE 1 et RUE 2 devant les baies vitrées des classes",unitCostHint:"~$45 – $60 / m² façade équipée FOB"},glassCurtain:{name:"Menuiserie Aluminium Rupture Pont Thermique + Double Vitrage Low-E",chineseSpec:"Châssis coulissants et oscillo-battants série 70 aluminium laqué gris anthracite, double vitrage trempé 6+12A+6 mm Low-E teinté solaire.",dimensions:"Modules fenêtres 2,40 × 1,50 m · Allège 1,00 m · Portes vitrées hall 2,40 × 2,60 m",thermalAcoustic:"Facteur solaire g = 0,38 · Ug = 1,8 W/m²·K · Sécurité verre trempé scolaire",usage:"Baies de classes, hall d’Entrée Principale, mezzanine Salle de sport et impostes",unitCostHint:"~$95 – $125 / m² FOB (~68 000 FCFA/m²)"},concreteSlab:{name:"Dalle Béton Armé Coulée sur Place (Fondation & Chape Mixte)",chineseSpec:"Béton dosé à 350 kg/m³ CEM II 42,5 (local Mali) sur treillis soudé ST25, coulé sur bac acier collaborant ou radier.",dimensions:"Dallage RDC 150 mm sur hérisson latérite · Table de compression étages 100 mm sur bac acier",thermalAcoustic:"Inertie thermique forte · Rw plancher mixte ≥ 52 dB · Tenue aux chocs et charges d’exploitation 4 kN/m²",usage:"Radier/longrines REZ et dalle collaborante des niveaux R1, R2, R3",unitCostHint:"~$42 – $55 / m² posé Mali (~29 000 FCFA/m²)"},terrazzoAlley:{name:"Carrelage Granito Terrazzo Sahélien (Circulations)",chineseSpec:"Dalles terrazzo pressées haute résistance aux granulats de basalte, quartz et latérite locale, finition antidérapante R10.",dimensions:"Format 600 × 600 × 18 mm · Pose collée sur chape",thermalAcoustic:"Haute résistance à l’abrasion (900+ élèves/jour) et au sable · Entretien facile",usage:"Allée Centrale (4 m de large sur 50 m), paliers, Administration et Bibliothèque",unitCostHint:"~$18 – $24 / m² posé Mali (~13 000 FCFA/m²)"},hardwoodGym:{name:"Parquet Sportif Érable sur Lambourdes Élastiques",chineseSpec:"Système sportif certifié EN 14904 : lames érable dur 22 mm verni mat antidérapant sur double lambourdage et plots amortissants.",dimensions:"Surface sportive 20 × 20 m (400 m²) · Traçage basketball réglementaire intégré",thermalAcoustic:"Absorption des chocs > 53% · Réduction bruits d’impact ΔLw = 21 dB",usage:"Sol de la Salle de sport double hauteur (Bays 1–2 REZ)",unitCostHint:"~$55 – $75 / m² fourni-posé (~40 000 FCFA/m²)"},asphaltRoad:{name:"Enrobé Bitumineux Voirie Urbaine (RUE 1 & RUE 2)",chineseSpec:"Béton bitumineux semi-grenu BBSG 0/14 sur couche de base grave-latérite compactée à 98% OPM.",dimensions:"Épaisseur enrobé 60 mm · Marquage thermoplastique blanc rétro-réfléchissant",thermalAcoustic:"Adapté au trafic bus scolaires et véhicules légers · Drainage latéral caniveaux",usage:"Voies d’accès périphériques RUE 1 (façade) et RUE 2 (arrière)",unitCostHint:"~$30 – $40 / m² voirie complète"},sidewalkTile:{name:"Pavés Autobloquants Latérite-Ciment (Trottoirs & Parvis)",chineseSpec:"Pavés béton vibré teintés ocre-sahel, posés sur lit de sable 40 mm avec bordures T2.",dimensions:"Format 200 × 100 × 60 mm · Résistance compression ≥ 35 MPa",thermalAcoustic:"Perméabilité partielle eaux de pluie · Réduit l’îlot de chaleur devant l’Entrée Principale",usage:"Parvis d’accueil RUE 1, trottoirs périphériques et dégagements RUE 2",unitCostHint:"~$14 – $19 / m² posé Mali (~10 000 FCFA/m²)"},neighborMasonry:{name:"Mur Mitoyen Agglos Ciment Enduit (Limites VOISIN)",chineseSpec:"Maçonnerie de parpaings creux 20×20×40 cm chaînée BA tous les 4 m, enduit ciment taloché teinte sable-latérite.",dimensions:"Hauteur 2,80 m · Semelle filante béton armé · Chaperon de protection pluie",thermalAcoustic:"Barrière pare-feu et acoustique en limite séparative des parcelles VOISIN Est/Ouest",usage:"Clôtures mitoyennes X = ±27,5 m et volumes contextuels voisins",unitCostHint:"~$38 – $48 / m² mur complet"},parkingConcrete:{name:"Dalle Béton Quartzée Antidérapante (Parking Couvert)",chineseSpec:"Béton armé fibré finition balayée + durcisseur quartz gris industriel, bandes de guidage jaunes et butées.",dimensions:"Zone couverte 20 × 8 m (160 m²) sous R1 · Épaisseur 180 mm",thermalAcoustic:"Résistance huiles et poinçonnement · Pente 1,5% vers caniveau extérieur",usage:"Parking couvert Bays 4–5 Façade REZ (véhicules direction & minibus)",unitCostHint:"~$35 – $45 / m² posé Mali"},solarPV:{name:"Centrale Solaire Photovoltaïque Monocristalline Hybride",chineseSpec:"Panneaux N-Type TOPCon 580 Wc bifaciaux + onduleurs hybrides triphasés et parc batteries LiFePO4 en local technique.",dimensions:"Modules 2 278 × 1 134 mm · ~140 panneaux (81 kWc installés sur toiture 1 000 m²)",thermalAcoustic:"Ombrage additionnel de la toiture (-3°C) · Autonomie face aux coupures réseau EDM",usage:"Production électrique diurne (climatisation/ventilation, éclairage LED, salle informatique)",unitCostHint:"~$0,85 – $1,15 / Wc clé-en-main avec stockage partiel"},woodDesk:{name:"Mobilier Scolaire Acier-Bois Tropicalisé",chineseSpec:"Piètement tube acier thermolaqué époxy, plateau contreplaqué marin stratifié hêtre haute densité chants ABS.",dimensions:"Tables-bancs biplaces 120 × 50 × 75 cm · Bibliothèques et bureaux professeurs assortis",thermalAcoustic:"Résistant à l’humidité saisonnière et aux termites · Empilable / modulaire",usage:"Équipement des 23 salles de classe, Bibliothèque, Administration et Salles des Profs",unitCostHint:"~$65 – $90 / ensemble élève importé en conteneur"},metalLocker:{name:"Casiers & Équipements Métalliques Émaillés",chineseSpec:"Tôle acier laminée à froid 0,8 mm pliée, peinture poudre époxy gris bleu/terracotta, ouïes d’aération.",dimensions:"Blocs 180 × 90 × 45 cm · Fixation murale affleurante en couloir",thermalAcoustic:"Incombustible · Hygiénique · Verrouillage par cadenas ou serrure scolaire",usage:"Casiers élèves en Allée Centrale, coffrets sécurité incendie et blocs sanitaires",unitCostHint:"~$180 – $240 / colonne de 6 casiers"},foliage:{name:"Végétation Sahélienne d’Ombrage (Neems & Manguiers)",chineseSpec:"Essences locales résistantes à la sécheresse (Azadirachta indica / Khaya senegalensis) en fosses plantées drainées.",dimensions:"Hauteur plantation 3,5–5,0 m · Houppier ombrageant parvis et trottoirs",thermalAcoustic:"Microclimat rafraîchissant (-2 à -4°C ressentis sur les façades RUE 1 / RUE 2) et brise-poussière",usage:"Alignement paysager des rues RUE 1, RUE 2 et cour d’entrée",unitCostHint:"~$45 – $90 / arbre planté avec protection"}},W0={steelFrame:{name:"Ossature Béton Armé Coulée sur Place (Poteaux & Poutres BA)",chineseSpec:"Béton dosé à 350 kg/m³ (ciment local CEM II 42,5) + acier Haute Adhérence FeE500 façonné sur chantier à Bamako, coffrage bois/métallique.",dimensions:"Poteaux BA 35×35 à 40×40 cm · Poutres principales 25×55 cm · Trame porteuse 5,0 m / 10,0 m",thermalAcoustic:"Forte inertie thermique sahélienne · Coupe-feu intrinsèque REI 120 · Zéro risque douanier",usage:"Structure porteuse R+3 des ailes salles de classe, administration, escaliers et parking",unitCostHint:"~150 000 – 180 000 FCFA / m³ coulé (~$250 – $300 / m³)"},transferTruss:{name:"Treillis Acier 20 m Importés (Seul Lot Préfab sur Gymnase)",chineseSpec:"4 fermes Warren Q355B éclissées (≤11,8 m) importées en ~5 conteneurs 40'HQ pour franchir les 20 m sans poteaux au-dessus du gymnase.",dimensions:"Portée libre 20,0 m · Hauteur 1,00 m (Y = 6,20 à 7,20 m) · Appuis sur poteaux BA renforcés",thermalAcoustic:"Évite les poutres précontraintes complexes à Bamako tout en économisant ~19 conteneurs vs tout-préfab",usage:"Franchissement de la Salle de sport (400 m²) en mode Hybride Mali — porte les étages R2 + R3",unitCostHint:"~$105 000 – $125 000 tout compris (FOB + fret + douane pour 5×40'HQ)"},corrugatedDeck:{name:"Plancher Dalle Hourdis Béton 16+4 cm (Entrevous Locaux)",chineseSpec:"Poutrelles préfabriquées Bamako + entrevous béton (hourdis 16 cm) + table de compression 4–5 cm sur treillis soudé.",dimensions:"Épaisseur totale 20–22 cm · Entraxe poutrelles 60 cm · Chape d’usure lissée",thermalAcoustic:"Très bonne isolation acoustique inter-étages (≥53 dB) · Inertie fraîcheur nocturne · Zéro effet tambour",usage:"Planchers des niveaux R1, R2, R3 au-dessus des classes et de l’Allée Centrale",unitCostHint:"~22 000 – 28 000 FCFA / m² posé (~$36 – $46 / m²)"},sandwichWallExt:{name:"Murs Agglos Creux 20 cm + Enduit Taloché Sahel (Façades)",chineseSpec:"Parpaings vibrés locaux 20×20×40 cm + potelets/chaînages BA + double enduit ciment-chaux et peinture acrylique anti-UV.",dimensions:"Épaisseur finie 24 cm · Résistance thermique massique élevée face aux pics de 42–45 °C",thermalAcoustic:"Déphasage thermique 8–10 h (garde les classes fraîches) · Coupe-feu REI 120 côté VOISIN",usage:"Façades extérieures RUE 1, RUE 2 et murs coupe-feu mitoyens VOISIN",unitCostHint:"~18 000 – 24 000 FCFA / m² fini (~$30 – $40 / m²)"},sandwichWallInt:{name:"Cloisons Agglos 15 cm + Enduit Lissé & Peinture Lavable",chineseSpec:"Parpaings locaux 15×20×40 cm montés au mortier dosé à 300 kg/m³, enduit lissé et 2 couches peinture satinée lessivable.",dimensions:"Épaisseur finie 18 cm · Hauteur sous plafond 3,40 m · Linteaux BA sur portes",thermalAcoustic:"Affaiblissement acoustique ~44 dB entre classes adjacentes · Résiste aux chocs scolaires pendant 40+ ans",usage:"Cloisonnement Allée Centrale, salles S1–S23, Administration et Sanitaires",unitCostHint:"~13 500 – 17 500 FCFA / m² fini (~$22 – $29 / m²)"},sandwichRoof:{name:"Toiture Terrasse Béton Étanchéité Bicouche + Cool-Roof",chineseSpec:"Dalle BA pentée + forme de pente + étanchéité bitumineuse autoprotégée + peinture élastomère réflective blanche/terre cuite.",dimensions:"Surface 1 000 m² · Acrotères 60 cm + gargouilles d’évacuation pluies d’hivernage",thermalAcoustic:"Résiste aux vents Harmattan et tornades d’hivernage · Supporte facilement l’ombrage solaire PV",usage:"Couverture durable R+3 et terrasse technique pour centrale solaire PV",unitCostHint:"~28 000 – 36 000 FCFA / m² complet (~$46 – $60 / m²)"},briseSoleil:{name:"Brise-Soleil Maçonnés / Lames Alu Assemblées à Bamako",chineseSpec:"Casquettes béton armé et lames pare-soleil aluminium anodisé fabriquées/posées par les ateliers métalliques de Bamako.",dimensions:"Débord 45–60 cm · Protection directe contre le soleil rasant Est/Ouest et zénithal",thermalAcoustic:"Réduit l’ensoleillement direct des vitrages de ~60 % sans importation lourde",usage:"Façades RUE 1 et RUE 2 devant les fenêtres des salles S1–S23",unitCostHint:"~25 000 – 35 000 FCFA / m² façade (~$41 – $58 / m²)"},glassCurtain:{name:"Menuiserie Aluminium Locale + Vitrage Teinté Solaire",chineseSpec:"Profilés alu posés par menuisiers de Bamako, vitrage sécurit/feuilleté teinté bronze ou vert anti-éblouissement.",dimensions:"Baies coulissantes 2,40 × 1,50 m avec grilles de sécurité ou impostes ventilées",thermalAcoustic:"Remplacement rapide en cas de bris de vitre (pièces disponibles à Bamako)",usage:"Fenêtres de classes, Entrée Principale et galerie vitrée sur Salle de sport",unitCostHint:"~45 000 – 65 000 FCFA / m² posé (~$75 – $108 / m²)"},concreteSlab:{name:"Fondations Semelles / Radier BA & Dallage RDC (Bamako)",chineseSpec:"Béton armé 350 kg/m³ sur hérisson latérite compacté, longrines de redressement et amorces poteaux R+3.",dimensions:"Dallage RDC 150 mm · Semelles dimensionnées selon étude géotechnique Bamako",thermalAcoustic:"Ancrage parasismique/vent et stabilité durable sur sol latéritique ou argileux",usage:"Infrastructure complète, parking couvert et massifs d’appui du gymnase",unitCostHint:"~145 000 – 175 000 FCFA / m³ BA (~$240 – $290 / m³)"},terrazzoAlley:_n.terrazzoAlley,hardwoodGym:_n.hardwoodGym,asphaltRoad:_n.asphaltRoad,sidewalkTile:_n.sidewalkTile,neighborMasonry:_n.neighborMasonry,parkingConcrete:_n.parkingConcrete,solarPV:_n.solarPV,woodDesk:{..._n.woodDesk,chineseSpec:"Fabrication menuiserie métallique & bois locale à Bamako (tube carré peint époxy + bois rouge/contreplaqué verni).",unitCostHint:"~32 000 – 45 000 FCFA / table-banc biplace (~$53 – $75)"},metalLocker:_n.metalLocker,foliage:_n.foliage};function wt(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Tt(i,{repeatX:e=1,repeatY:t=1,isColor:n=!0,anisotropy:s=8}={}){const r=new Rs(i);return r.wrapS=ws,r.wrapT=ws,r.repeat.set(e,t),r.colorSpace=n?Ot:kn,r.anisotropy=s,r.needsUpdate=!0,r}function ao({baseHex:i="#efe7da",shadowHex:e="#d8ccb9",highlightHex:t="#faf5ec",ribCount:n=16,microNoise:s=8}={}){const a=wt(512,512),l=a.getContext("2d"),c=wt(512,512),u=c.getContext("2d");l.fillStyle=i,l.fillRect(0,0,512,512),u.fillStyle="#808080",u.fillRect(0,0,512,512);const h=512/n;for(let g=0;g<n;g++){const _=g*h,p=l.createLinearGradient(_,0,_+h,0);p.addColorStop(0,e),p.addColorStop(.18,t),p.addColorStop(.55,i),p.addColorStop(.85,i),p.addColorStop(1,e),l.fillStyle=p,l.fillRect(_,0,h,512);const d=u.createLinearGradient(_,0,_+h,0);d.addColorStop(0,"#444444"),d.addColorStop(.2,"#e2e2e2"),d.addColorStop(.55,"#b8b8b8"),d.addColorStop(.85,"#b8b8b8"),d.addColorStop(1,"#444444"),u.fillStyle=d,u.fillRect(_,0,h,512)}l.strokeStyle="rgba(60, 52, 44, 0.25)",l.lineWidth=2,u.strokeStyle="#222222",u.lineWidth=3;for(const g of[0,512/2])l.beginPath(),l.moveTo(0,g+1),l.lineTo(512,g+1),l.stroke(),u.beginPath(),u.moveTo(0,g+1),u.lineTo(512,g+1),u.stroke();const f=l.getImageData(0,0,512,512),m=f.data;for(let g=0;g<m.length;g+=4){const _=Math.sin(g*12.9898)*43758.5453%1*s-s*.5;m[g]=Math.min(255,Math.max(0,m[g]+_)),m[g+1]=Math.min(255,Math.max(0,m[g+1]+_)),m[g+2]=Math.min(255,Math.max(0,m[g+2]+_))}return l.putImageData(f,0,0),{map:Tt(a,{repeatX:2,repeatY:1,isColor:!0}),bumpMap:Tt(c,{repeatX:2,repeatY:1,isColor:!1})}}function Hl({baseColor:i="#2b394a",accentColor:e="#3c4f66",boltColor:t="#9aa8b8"}={}){const r=wt(512,512),o=r.getContext("2d"),a=wt(512,512),l=a.getContext("2d");o.fillStyle=i,o.fillRect(0,0,512,512),l.fillStyle="#808080",l.fillRect(0,0,512,512);for(let c=0;c<180;c++){const u=c*29%512;o.fillStyle=c%2===0?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.035)",o.fillRect(0,u,512,2)}o.fillStyle=e,o.fillRect(0,0,18,512),o.fillRect(494,0,18,512);for(const c of[24,240]){o.fillStyle="rgba(20, 28, 38, 0.45)",o.fillRect(10,c,492,64),o.strokeStyle="rgba(180, 200, 220, 0.25)",o.lineWidth=2,o.strokeRect(10,c,492,64),l.fillStyle="#b4b4b4",l.fillRect(10,c,492,64);for(let u=38;u<482;u+=54)for(const h of[c+18,c+46])o.fillStyle="#182028",o.beginPath(),o.arc(u+1,h+1,7,0,Math.PI*2),o.fill(),o.fillStyle=t,o.beginPath(),o.arc(u,h,6,0,Math.PI*2),o.fill(),l.fillStyle="#ffffff",l.beginPath(),l.arc(u,h,6,0,Math.PI*2),l.fill()}return{map:Tt(r,{repeatX:1,repeatY:2,isColor:!0}),bumpMap:Tt(a,{repeatX:1,repeatY:2,isColor:!1})}}function X0(){const t=wt(512,512),n=t.getContext("2d"),s=wt(512,512),r=s.getContext("2d");n.fillStyle="#b7c0c9",n.fillRect(0,0,512,512);for(let l=0;l<420;l++){const c=l*73%512,u=l*137%512,h=6+l%14;n.fillStyle=l%3===0?"rgba(255,255,255,0.12)":"rgba(110,122,135,0.12)",n.fillRect(c,u,h,h)}const o=12,a=512/o;for(let l=0;l<o;l++){const c=l*a,u=n.createLinearGradient(c,0,c+a,0);u.addColorStop(0,"#78828d"),u.addColorStop(.25,"#dce3ea"),u.addColorStop(.6,"#b8c2cc"),u.addColorStop(.85,"#929da8"),u.addColorStop(1,"#6f7984"),n.fillStyle=u,n.fillRect(c,0,a,512);const h=r.createLinearGradient(c,0,c+a,0);h.addColorStop(0,"#2a2a2a"),h.addColorStop(.25,"#f0f0f0"),h.addColorStop(.65,"#dcdcdc"),h.addColorStop(1,"#2a2a2a"),r.fillStyle=h,r.fillRect(c,0,a,512)}return{map:Tt(t,{repeatX:6,repeatY:6,isColor:!0}),bumpMap:Tt(s,{repeatX:6,repeatY:6,isColor:!1})}}function q0(){const t=wt(1024,1024),n=t.getContext("2d"),s=wt(1024,1024),r=s.getContext("2d");n.fillStyle="#cfa062",n.fillRect(0,0,1024,1024),r.fillStyle="#999999",r.fillRect(0,0,1024,1024);const o=32,a=1024/o,l=["#d7a96b","#c99654","#dfba7f","#c18b49","#d2a160"];for(let f=0;f<o;f++){const m=f*a,g=f%3*140;for(let _=-g;_<1024;_+=256){const p=Math.abs(f*7+Math.floor(_/256)*3)%l.length;n.fillStyle=l[p],n.fillRect(_,m,256,a),n.strokeStyle="rgba(130, 75, 25, 0.14)",n.lineWidth=1;for(let d=4;d<a;d+=7)n.beginPath(),n.moveTo(_+2,m+d),n.lineTo(_+254,m+d+(f%2?1:-1)),n.stroke();n.strokeStyle="rgba(95, 55, 20, 0.45)",n.lineWidth=1.5,n.strokeRect(_,m,256,a),r.strokeStyle="#505050",r.lineWidth=2,r.strokeRect(_,m,256,a)}}const c=64;n.strokeStyle="#f8f5ef",n.lineWidth=10,n.strokeRect(c,c,1024-c*2,1024-c*2),n.beginPath(),n.moveTo(1024/2,c),n.lineTo(1024/2,1024-c),n.stroke(),n.fillStyle="rgba(217, 95, 34, 0.78)",n.beginPath(),n.arc(1024/2,1024/2,108,0,Math.PI*2),n.fill(),n.strokeStyle="#f8f5ef",n.lineWidth=8,n.stroke();const u=210,h=260;for(const f of[!0,!1]){const m=f?c:1024-c-u,g=1024/2-h/2;n.fillStyle="rgba(28, 78, 128, 0.82)",n.fillRect(m,g,u,h),n.strokeStyle="#f8f5ef",n.lineWidth=8,n.strokeRect(m,g,u,h);const _=f?m+u:m;n.beginPath(),n.arc(_,1024/2,95,0,Math.PI*2),n.stroke();const p=f?c+56:1024-c-56;n.beginPath(),n.arc(p,1024/2,300,f?-Math.PI*.43:Math.PI*.57,f?Math.PI*.43:Math.PI*1.43),n.stroke()}return{map:Tt(t,{repeatX:1,repeatY:1,isColor:!0}),bumpMap:Tt(s,{repeatX:1,repeatY:1,isColor:!1})}}function Y0(){const t=wt(512,512),n=t.getContext("2d");n.fillStyle="#e7dfd3",n.fillRect(0,0,512,512);const s=["#b85c38","#d4a359","#57534e","#cbbba6","#9a6b4c","#f5f0e6"];for(let r=0;r<1100;r++){const o=(r*197+r%13*31)%512,a=(r*313+r%17*23)%512,l=2+r%6,c=2+r*3%5;n.fillStyle=s[r%s.length],n.beginPath(),n.ellipse(o,a,l,c,r%6*.5,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(120, 108, 96, 0.42)",n.lineWidth=3;for(const r of[0,256])n.beginPath(),n.moveTo(r,0),n.lineTo(r,512),n.stroke(),n.beginPath(),n.moveTo(0,r),n.lineTo(512,r),n.stroke();return Tt(t,{repeatX:12,repeatY:4,isColor:!0})}function $0(){const t=wt(512,512),n=t.getContext("2d"),s=wt(512,512),r=s.getContext("2d");n.fillStyle="#2c3036",n.fillRect(0,0,512,512),r.fillStyle="#707070",r.fillRect(0,0,512,512);for(let o=0;o<6500;o++){const a=(o*151+o%29*17)%512,l=(o*263+o%23*19)%512,c=32+o%48;n.fillStyle=`rgb(${c},${c+2},${c+5})`,n.fillRect(a,l,2,2);const u=80+o%110;r.fillStyle=`rgb(${u},${u},${u})`,r.fillRect(a,l,2,2)}return{map:Tt(t,{repeatX:10,repeatY:4,isColor:!0}),bumpMap:Tt(s,{repeatX:10,repeatY:4,isColor:!1})}}function Z0(){const t=wt(512,512),n=t.getContext("2d");n.fillStyle="#cbb79f",n.fillRect(0,0,512,512);const s=4,r=8,o=512/s,a=512/r,l=["#d4c1aa","#c6b095","#cfb89e","#bfa78c"];for(let c=0;c<r;c++){const u=c%2*(o*.5);for(let h=-1;h<=s;h++){const f=h*o+u,m=c*a;n.fillStyle=l[(c*3+h+10)%l.length],n.fillRect(f+2,m+2,o-4,a-4)}}return Tt(t,{repeatX:14,repeatY:4,isColor:!0})}function j0(){const t=wt(512,512),n=t.getContext("2d");n.fillStyle="#b4bcc4",n.fillRect(0,0,512,512),n.fillStyle="#0d2244",n.fillRect(10,10,492,492);const s=6,r=10,o=484/s,a=484/r;for(let l=0;l<r;l++)for(let c=0;c<s;c++){const u=14+c*o,h=14+l*a,f=n.createLinearGradient(u,h,u+o,h+a);f.addColorStop(0,"#102d5c"),f.addColorStop(.5,"#163f7d"),f.addColorStop(1,"#0c244b"),n.fillStyle=f,n.fillRect(u+2,h+2,o-4,a-4),n.fillStyle="rgba(205, 220, 238, 0.55)",n.fillRect(u+o*.33,h+2,1.5,a-4),n.fillRect(u+o*.66,h+2,1.5,a-4)}return Tt(t,{repeatX:1,repeatY:1,isColor:!0})}function K0(){const t=wt(256,256),n=t.getContext("2d");n.fillStyle="#b97b45",n.fillRect(0,0,256,256);const s=8,r=256/s;for(let o=0;o<s;o++){const a=o*r,l=n.createLinearGradient(0,a,0,a+r);l.addColorStop(0,"#7c4d26"),l.addColorStop(.35,"#d6975e"),l.addColorStop(.75,"#b8763e"),l.addColorStop(1,"#5e3819"),n.fillStyle=l,n.fillRect(0,a,256,r)}return Tt(t,{repeatX:2,repeatY:2,isColor:!0})}function lr({baseHex:i="#9b9a95",joints:e=!0}={}){const s=wt(512,512),r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,512,512);for(let o=0;o<3200;o++){const a=o*181%512,l=o*271%512;r.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",r.fillRect(a,l,3,3)}return e&&(r.strokeStyle="rgba(50, 50, 48, 0.25)",r.lineWidth=2,r.strokeRect(1,1,510,510)),Tt(s,{repeatX:6,repeatY:4,isColor:!0})}function J0(){const t=wt(512,512),n=t.getContext("2d");n.fillStyle="#ccb699",n.fillRect(0,0,512,512);const s=12,r=6,o=512/s,a=512/r;for(let l=0;l<s;l++){const c=l%2*(a*.5);for(let u=-1;u<=r;u++)n.strokeStyle="rgba(130, 108, 86, 0.25)",n.lineWidth=2,n.strokeRect(u*a+c,l*o,a,o)}return Tt(t,{repeatX:5,repeatY:2,isColor:!0})}function Q0(){const t=wt(256,256),n=t.getContext("2d");n.fillStyle="#c58f52",n.fillRect(0,0,256,256),n.strokeStyle="rgba(120, 72, 28, 0.25)",n.lineWidth=1.5;for(let s=4;s<256;s+=6)n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(256*.33,s+2,256*.66,s-2,256,s),n.stroke();return Tt(t,{repeatX:1,repeatY:1,isColor:!0})}function Vl({baseHex:i="#ead8bf",jointHex:e="rgba(145, 118, 86, 0.22)"}={}){const s=wt(512,512),r=s.getContext("2d"),o=wt(512,512),a=o.getContext("2d");r.fillStyle=i,r.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let l=0;l<4200;l++){const c=l*197%512,u=l*313%512,h=l%2===0;r.fillStyle=h?"rgba(255,255,255,0.06)":"rgba(120,90,58,0.05)",r.fillRect(c,u,4,3),a.fillStyle=h?"#8d8d8d":"#737373",a.fillRect(c,u,4,3)}r.strokeStyle=e,r.lineWidth=2,a.strokeStyle="#4e4e4e",a.lineWidth=3;for(const l of[128,256,384])r.beginPath(),r.moveTo(0,l),r.lineTo(512,l),r.stroke(),a.beginPath(),a.moveTo(0,l),a.lineTo(512,l),a.stroke();return{map:Tt(s,{repeatX:4,repeatY:2,isColor:!0}),bumpMap:Tt(o,{repeatX:4,repeatY:2,isColor:!1})}}function eg(){const t=wt(512,512),n=t.getContext("2d"),s=wt(512,512),r=s.getContext("2d");n.fillStyle="#c4bfb5",n.fillRect(0,0,512,512),r.fillStyle="#808080",r.fillRect(0,0,512,512);const o=8,a=512/o;for(let l=0;l<o;l++){const c=l*a;n.fillStyle="#ada79d",n.fillRect(c,0,a*.16,512),r.fillStyle="#555555",r.fillRect(c,0,a*.16,512)}n.strokeStyle="rgba(70,66,60,0.22)",n.lineWidth=1.5;for(let l=0;l<512;l+=64)n.beginPath(),n.moveTo(0,l),n.lineTo(512,l),n.stroke();return{map:Tt(t,{repeatX:6,repeatY:4,isColor:!0}),bumpMap:Tt(s,{repeatX:6,repeatY:4,isColor:!1})}}function tg(){const t=wt(256,256),n=t.getContext("2d");n.fillStyle="#c97a40",n.fillRect(0,0,256,256);const s=10,r=256/s;for(let o=0;o<s;o++){const a=o*r;n.fillStyle=o%2===0?"#d88c52":"#b76a32",n.fillRect(0,a,256,r*.72),n.fillStyle="rgba(40, 22, 10, 0.25)",n.fillRect(0,a+r*.72,256,r*.28)}return Tt(t,{repeatX:2,repeatY:2,isColor:!0})}function Rt(i,e){return i.userData.prefabKey=e,i.userData.origOpacity=i.opacity,i.userData.origTransparent=i.transparent,i.userData.origDepthWrite=i.depthWrite,i.userData.origEmissive=i.emissive?i.emissive.getHex():0,i.userData.origEmissiveIntensity=i.emissiveIntensity??0,i}const ng=new Set(["sandwichWallExt","sandwichWallInt","sandwichRoof","concreteSlab"]),Gl={steelFrame:{color:3718648,intensity:.28},transferTruss:{color:16096779,intensity:.45},corrugatedDeck:{color:9741240,intensity:.16},briseSoleil:{color:14251782,intensity:.18}};function ba(i,e){if(i){i.isXRay=!!e;for(const[t,n]of Object.entries(i))if(!(!n||!n.isMaterial)){if(e){if(ng.has(t))n.transparent=!0,n.opacity=t==="sandwichRoof"?.14:.18,n.depthWrite=!1;else if(t==="glassCurtain")n.transparent=!0,n.opacity=.14,n.depthWrite=!1;else if(Gl[t]){const s=Gl[t];n.transparent=!1,n.opacity=1,n.depthWrite=!0,n.emissive&&(n.emissive.setHex(s.color),n.emissiveIntensity=s.intensity)}}else n.opacity=n.userData.origOpacity??1,n.transparent=n.userData.origTransparent??!1,n.depthWrite=n.userData.origDepthWrite??!0,n.emissive&&(n.emissive.setHex(n.userData.origEmissive??0),n.emissiveIntensity=n.userData.origEmissiveIntensity??0);n.needsUpdate=!0}}}function ta(i,e="mali"){if(!i)return;const t=e==="prefab"?"prefab":"mali";i.currentBuildSystem=t;for(const[,n]of Object.entries(i)){if(!n||!n.isMaterial||!n.userData?.variants)continue;const s=n.userData.variants[t];s&&(n.map=s.map??null,n.bumpMap=s.bumpMap??null,n.bumpScale=s.bumpScale??.02,n.metalness=s.metalness??.1,n.roughness=s.roughness??.6,s.color!==void 0&&n.color&&n.color.setHex(s.color),n.needsUpdate=!0)}i.isXRay&&ba(i,!0)}function ig(){const i=Hl({baseColor:"#2c3b4d",accentColor:"#3f546d",boltColor:"#b7c4d1"}),e=Hl({baseColor:"#1f364d",accentColor:"#d97706",boltColor:"#e2e8f0"}),t=X0(),n=ao({baseHex:"#f1e8da",shadowHex:"#d5c7b2",highlightHex:"#fcf8f2",ribCount:16}),s=ao({baseHex:"#f6f4ef",shadowHex:"#e3dfd6",highlightHex:"#ffffff",ribCount:20,microNoise:4}),r=ao({baseHex:"#c86a3f",shadowHex:"#9d4c27",highlightHex:"#dd8559",ribCount:12}),o=q0(),a=Y0(),l=$0(),c=Z0(),u=j0(),h=K0(),f=lr({baseHex:"#a3a19b",joints:!0}),m=lr({baseHex:"#7d8084",joints:!0}),g=J0(),_=Q0(),p=lr({baseHex:"#928f88",joints:!1}),d=Vl({baseHex:"#ead8be"}),y=Vl({baseHex:"#f6f2ea",jointHex:"rgba(180, 170, 155, 0.12)"}),M=eg(),x=lr({baseHex:"#d5cbbd",joints:!0}),L=tg(),T={steelFrame:Rt(new De({map:i.map,bumpMap:i.bumpMap,bumpScale:.025,metalness:.72,roughness:.36}),"steelFrame"),transferTruss:Rt(new De({map:e.map,bumpMap:e.bumpMap,bumpScale:.03,metalness:.78,roughness:.32}),"transferTruss"),corrugatedDeck:Rt(new De({map:t.map,bumpMap:t.bumpMap,bumpScale:.035,metalness:.84,roughness:.34,side:xn}),"corrugatedDeck"),sandwichWallExt:Rt(new De({map:n.map,bumpMap:n.bumpMap,bumpScale:.028,metalness:.18,roughness:.56}),"sandwichWallExt"),sandwichWallInt:Rt(new De({map:s.map,bumpMap:s.bumpMap,bumpScale:.014,metalness:.08,roughness:.68}),"sandwichWallInt"),sandwichRoof:Rt(new De({map:r.map,bumpMap:r.bumpMap,bumpScale:.035,metalness:.25,roughness:.48}),"sandwichRoof"),briseSoleil:Rt(new De({map:h,metalness:.65,roughness:.38}),"briseSoleil"),glassCurtain:Rt(new B0({color:10079208,metalness:.05,roughness:.08,transmission:.48,transparent:!0,opacity:.42,ior:1.5,reflectivity:.85,depthWrite:!1,side:xn}),"glassCurtain"),concreteSlab:Rt(new De({map:f,metalness:.04,roughness:.86}),"concreteSlab"),terrazzoAlley:Rt(new De({map:a,metalness:.06,roughness:.42}),"terrazzoAlley"),hardwoodGym:Rt(new De({map:o.map,bumpMap:o.bumpMap,bumpScale:.008,metalness:.05,roughness:.32}),"hardwoodGym"),asphaltRoad:Rt(new De({map:l.map,bumpMap:l.bumpMap,bumpScale:.02,metalness:.02,roughness:.92}),"asphaltRoad"),sidewalkTile:Rt(new De({map:c,metalness:.03,roughness:.84}),"sidewalkTile"),neighborMasonry:Rt(new De({map:g,metalness:.02,roughness:.9}),"neighborMasonry"),parkingConcrete:Rt(new De({map:m,metalness:.05,roughness:.82}),"parkingConcrete"),solarPV:Rt(new De({map:u,metalness:.55,roughness:.18}),"solarPV"),woodDesk:Rt(new De({map:_,metalness:.04,roughness:.52}),"woodDesk"),metalLocker:Rt(new De({color:4941188,metalness:.55,roughness:.42}),"metalLocker"),foliage:Rt(new De({color:3897917,metalness:.02,roughness:.82}),"foliage")};return T.steelFrame.userData.variants={prefab:{map:i.map,bumpMap:i.bumpMap,bumpScale:.025,metalness:.72,roughness:.36,color:16777215},mali:{map:p,bumpMap:null,bumpScale:.015,metalness:.04,roughness:.85,color:16777215}},T.corrugatedDeck.userData.variants={prefab:{map:t.map,bumpMap:t.bumpMap,bumpScale:.035,metalness:.84,roughness:.34,color:16777215},mali:{map:M.map,bumpMap:M.bumpMap,bumpScale:.022,metalness:.04,roughness:.86,color:16777215}},T.sandwichWallExt.userData.variants={prefab:{map:n.map,bumpMap:n.bumpMap,bumpScale:.028,metalness:.18,roughness:.56,color:16777215},mali:{map:d.map,bumpMap:d.bumpMap,bumpScale:.02,metalness:.02,roughness:.88,color:16777215}},T.sandwichWallInt.userData.variants={prefab:{map:s.map,bumpMap:s.bumpMap,bumpScale:.014,metalness:.08,roughness:.68,color:16777215},mali:{map:y.map,bumpMap:y.bumpMap,bumpScale:.01,metalness:.02,roughness:.86,color:16777215}},T.sandwichRoof.userData.variants={prefab:{map:r.map,bumpMap:r.bumpMap,bumpScale:.035,metalness:.25,roughness:.48,color:16777215},mali:{map:x,bumpMap:null,bumpScale:.015,metalness:.05,roughness:.82,color:16777215}},T.briseSoleil.userData.variants={prefab:{map:h,bumpMap:null,bumpScale:.01,metalness:.65,roughness:.38,color:16777215},mali:{map:L,bumpMap:null,bumpScale:.01,metalness:.12,roughness:.72,color:16777215}},Object.defineProperty(T,"setXRayMode",{value:A=>ba(T,A),enumerable:!1,configurable:!0}),Object.defineProperty(T,"setBuildSystem",{value:A=>ta(T,A),enumerable:!1,configurable:!0}),Object.defineProperty(T,"currentBuildSystem",{value:"prefab",enumerable:!1,writable:!0,configurable:!0}),Object.defineProperty(T,"isXRay",{value:!1,enumerable:!1,writable:!0,configurable:!0}),T}function di(i,e,t){if(i&&i[e])return i[e];const n=new De(t);return n.userData.prefabKey=e,n.userData.origOpacity=n.opacity,n.userData.origTransparent=n.transparent,n}function xr(i,e="",{bg:t="#16212e",border:n="#d97706",fg:s="#f8fafc",subFg:r="#fbbf24",width:o=1024,height:a=256,fontSize:l=54}={}){const c=document.createElement("canvas");c.width=o,c.height=a;const u=c.getContext("2d");u.fillStyle=t,u.fillRect(0,0,o,a),u.strokeStyle=n,u.lineWidth=10,u.strokeRect(8,8,o-16,a-16),u.fillStyle=s,u.font=`700 ${l}px Inter, system-ui, -apple-system, sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillText(i,o/2,e?a*.4:a*.5),e&&(u.fillStyle=r,u.font=`600 ${Math.round(l*.56)}px Inter, system-ui, -apple-system, sans-serif`,u.fillText(e,o/2,a*.74));const h=new Rs(c);return h.colorSpace=Ot,h.anisotropy=4,h}function Wl(i=1,e){const t=new Ji;t.moveTo(-1.3,-.14),t.lineTo(.45,-.14),t.lineTo(.45,-.42),t.lineTo(1.35,0),t.lineTo(.45,.42),t.lineTo(.45,.14),t.lineTo(-1.3,.14),t.closePath();const n=new va(t);n.rotateX(-Math.PI/2);const s=new oe(n,e);return i<0&&(s.rotation.y=Math.PI),s}function sg(i,e,t=1){const n=new st,s=new oe(new un(.14*t,.24*t,2.5*t,8),i);s.position.y=1.25*t,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const r=[[0,3,0,1.85,.95],[-.95,2.7,.55,1.25,.72],[1,2.75,-.45,1.3,.72],[.1,3.35,.2,1.15,.65]];for(const[o,a,l,c,u]of r){const h=new oe(new wr(c*t,1),e);h.position.set(o*t,a*t,l*t),h.scale.set(1.25,u,1.25),h.castShadow=!0,h.receiveShadow=!0,n.add(h)}return n}function Xl(i,e){const t=new st,n=new oe(new un(.06,.09,5.2,8),i);n.position.y=2.6,n.castShadow=!0,t.add(n);const s=new oe(new W(.07,.07,1.15),i);s.position.set(0,5.15,-.5),t.add(s);const r=new oe(new W(.32,.08,.55),i);r.position.set(0,5.12,-1),t.add(r);const o=new oe(new W(.24,.04,.42),e);o.position.set(0,5.07,-1),t.add(o);const a=new oe(new W(.55,.04,.7),new De({color:1981023,roughness:.25,metalness:.6}));return a.position.set(0,5.38,-.15),a.rotation.x=.28,t.add(a),t}function ql(i,e,t,n,s,r,o,a){const l=new st,c=(i+e)*.5,u=(t+n)*.5,h=Math.abs(e-i),f=Math.abs(n-t),m=6.4,g=new oe(new W(h,m,f),s);g.position.set(c,m*.5,u),g.castShadow=!0,g.receiveShadow=!0,l.add(g);const _=new oe(new W(h+.3,.5,f+.3),r);_.position.set(c,m+.25,u),_.castShadow=!0,l.add(_);for(let L=0;L<2;L++){const T=1.7+L*3;for(let A=-1;A<=1;A++){const P=new oe(new W(1.5,1.3,.15),o);P.position.set(c+A*(h*.28),T,n+.02),l.add(P)}}const p=new De({color:1920728,roughness:.45}),d=new oe(new un(.75,.75,1.5,14),p);d.position.set(c-h*.2,m+1.25,u),l.add(d);const y=xr(a,"PARCELLE MITOYENNE",{bg:"#27272a",border:"#f59e0b",fg:"#fef3c7",subFg:"#cbd5e1",width:768,height:192,fontSize:52}),M=new De({map:y,roughness:.6}),x=new oe(new Zt(5.6,1.4),M);return x.position.set(c,m+.55,u),x.rotation.x=-Math.PI/2,l.add(x),l}function rg(i={}){const e=new st;e.name="SiteEnvironment";const t=di(i,"asphaltRoad",{color:2830134,roughness:.88}),n=di(i,"sidewalkTile",{color:13351069,roughness:.82}),s=di(i,"neighborMasonry",{color:14264190,roughness:.88}),r=di(i,"foliage",{color:5078072,roughness:.82}),o=di(i,"steelFrame",{color:3031127,roughness:.42,metalness:.65}),a=di(i,"concreteSlab",{color:12104358,roughness:.85}),l=di(i,"glassCurtain",{color:8308963,roughness:.15,metalness:.25,transparent:!0,opacity:.55}),c=new De({color:12745806,roughness:.95}),u=new De({color:16317180,roughness:.55}),h=new De({color:9741240,roughness:.78}),f=new De({color:7029795,roughness:.92}),m=new De({color:16707722,emissive:16638023,emissiveIntensity:.6}),g=new De({color:1976635,roughness:.45,metalness:.7}),_=new oe(new Zt(210,150),c);_.rotation.x=-Math.PI/2,_.position.y=-.14,_.receiveShadow=!0,e.add(_);const p=new Ji;p.moveTo(Ge.xMin,Ge.zMinWest),p.lineTo(Ge.xMax,Ge.zMinEast),p.lineTo(Ge.xMax,Ge.zMaxEast),p.lineTo(Ge.xMin,Ge.zMaxWest),p.closePath();const d=new Es(p,{depth:.12,bevelEnabled:!1});d.rotateX(Math.PI/2);const y=new oe(d,n);y.position.y=-.015,y.receiveShadow=!0,e.add(y);const M=new Ji;M.moveTo(Ge.xMin,Ge.zMaxWest),M.lineTo(Ge.xMax,Ge.zMaxEast),M.lineTo(Ge.xMax,Ge.rue1.roadZMin),M.lineTo(Ge.xMin,Ge.rue1.roadZMin),M.closePath();const x=new Es(M,{depth:.09,bevelEnabled:!1});x.rotateX(Math.PI/2);const L=new oe(x,n);L.position.y=-.025,L.receiveShadow=!0,e.add(L);const T=new Ji;T.moveTo(Ge.xMin,Ge.zMinWest),T.lineTo(Ge.xMin,Ge.rue2.roadZMax),T.lineTo(Ge.xMax,Ge.rue2.roadZMax),T.lineTo(Ge.xMax,Ge.zMinEast),T.closePath();const A=new Es(T,{depth:.09,bevelEnabled:!1});A.rotateX(Math.PI/2);const P=new oe(A,n);P.position.y=-.025,P.receiveShadow=!0,e.add(P);const S=140,v=(q,me,Be,Z)=>{const ie=(q.roadZMin+q.roadZMax)*.5,xe=Math.abs(q.roadZMax-q.roadZMin),se=new oe(new W(S,.1,xe),t);se.position.set(0,-.09,ie),se.receiveShadow=!0,e.add(se);const Ce=q.roadZMin>0?q.roadZMin:q.roadZMax,ze=q.roadZMin>0?q.roadZMax:q.roadZMin,Ie=new oe(new W(S,.14,.22),h);Ie.position.set(0,-.04,Ce),e.add(Ie);const je=Math.abs(q.sidewalkOuterZ-ze),K=(ze+q.sidewalkOuterZ)*.5,re=new oe(new W(S,.12,je),n);re.position.set(0,-.04,K),re.receiveShadow=!0,e.add(re);for(let te=-60;te<=60;te+=5){const de=new oe(new Zt(2.6,.14),u);de.rotation.x=-Math.PI/2,de.position.set(te,-.032,ie),e.add(de)}for(const te of[q.roadZMin+.35,q.roadZMax-.35]){const de=new oe(new Zt(S,.12),u);de.rotation.x=-Math.PI/2,de.position.set(0,-.032,te),e.add(de)}for(let te=-40;te<=40;te+=16){const de=Wl(me,u);de.position.set(te,-.03,ie-xe*.24),e.add(de);const he=Wl(Be,u);he.position.set(te+6,-.03,ie+xe*.24),e.add(he)}const C=xr(Z,"",{bg:"#2b2f36",border:"#2b2f36",fg:"#f8fafc",width:1024,height:160,fontSize:64}),Pe=new De({map:C,roughness:.8});for(const te of[-20,20]){const de=new oe(new Zt(11,1.7),Pe);de.rotation.x=-Math.PI/2,ie<0&&(de.rotation.z=Math.PI),de.position.set(te,-.028,ie),e.add(de)}};v(Ge.rue1,1,-1,"RUE 1 — FAÇADE PRINCIPALE"),v(Ge.rue2,-1,1,"RUE 2 — ACCÈS ARRIÈRE");const R=(q,me)=>{const Be=(me.roadZMin+me.roadZMax)*.5,Z=Math.abs(me.roadZMax-me.roadZMin)-1;for(let ie=-1.8;ie<=1.8;ie+=.72){const xe=new oe(new Zt(.36,Z),u);xe.rotation.x=-Math.PI/2,xe.position.set(q+ie,-.031,Be),e.add(xe)}};R(0,Ge.rue1),R(18.25,Ge.rue2);const z=new oe(new W(16,.04,2),new De({color:4674921,roughness:.8}));z.position.set(-2,-.04,15.7),z.receiveShadow=!0,e.add(z);const B=(q,me,Be,Z)=>{const ie=Be-me,xe=(me+Be)*.5,se=new oe(new W(.32,Ge.partyWallHeight,ie),s);se.position.set(q,Ge.partyWallHeight*.5,xe),se.castShadow=!0,se.receiveShadow=!0,e.add(se);const Ce=new oe(new W(.42,.14,ie+.1),a);Ce.position.set(q,Ge.partyWallHeight+.07,xe),e.add(Ce);for(let je=me;je<=Be+.01;je+=ie/5){const K=new oe(new W(.46,Ge.partyWallHeight+.15,.42),a);K.position.set(q,(Ge.partyWallHeight+.15)*.5,je),K.castShadow=!0,e.add(K)}const ze=xr(Z,"MUR MITOYEN 2.8m",{bg:"#1e293b",border:"#f59e0b",fg:"#ffffff",width:512,height:160,fontSize:44}),Ie=new oe(new Zt(3.4,1.05),new De({map:ze,roughness:.5}));Ie.position.set(q+(q<0?.22:-.22),2.1,xe),Ie.rotation.y=q<0?Math.PI/2:-Math.PI/2,e.add(Ie)};B(Ge.xMin,Ge.zMinWest,Ge.zMaxWest,"VOISIN OUEST"),B(Ge.xMax,Ge.zMinEast,Ge.zMaxEast,"VOISIN EST"),e.add(ql(-43,-29.5,-10.5,10.5,s,a,l,"VOISIN OUEST")),e.add(ql(29.5,44,-12,11.5,s,a,l,"VOISIN EST"));const I=(q,me,Be,Z,ie=1.6)=>{const xe=me-q,se=Z-Be,Ce=Math.hypot(xe,se),ze=Math.atan2(se,xe),Ie=(q+me)*.5,je=(Be+Z)*.5,K=new st;K.position.set(Ie,0,je),K.rotation.y=-ze;const re=new oe(new W(Ce,.75,.22),s);re.position.y=.375,re.castShadow=!0,re.receiveShadow=!0,K.add(re);const C=new oe(new W(Ce,.06,.08),g);C.position.y=ie,K.add(C);const Pe=Math.max(2,Math.floor(Ce/.35));for(let te=0;te<=Pe;te++){const de=-Ce*.5+te/Pe*Ce,he=new oe(new W(.03,ie-.75,.03),g);he.position.set(de,.75+(ie-.75)*.5,0),K.add(he)}e.add(K)};I(-27.5,-4.5,Ge.halfWidthAtX(-27.5),Ge.halfWidthAtX(-4.5),1.65),I(24.8,27.5,Ge.halfWidthAtX(24.8),Ge.halfWidthAtX(27.5),1.65),I(-27.5,15.5,-Ge.halfWidthAtX(-27.5),-Ge.halfWidthAtX(15.5),2.1),I(21,27.5,-Ge.halfWidthAtX(21),-Ge.halfWidthAtX(27.5),2.1);const N=Ge.halfWidthAtX(0);for(const q of[-4.2,4.2]){const me=new oe(new W(.55,3.8,.55),o);me.position.set(q,1.9,N),me.castShadow=!0,e.add(me)}const k=new oe(new W(9,.95,.45),o);k.position.set(0,3.65,N),k.castShadow=!0,e.add(k);const Y=xr("ÉCOLE POLYVALENTE R+3 — MALI","CONSTRUCTION MODULAIRE ACIER • BAMAKO",{bg:"#0f172a",border:"#f59e0b",fg:"#ffffff",subFg:"#fbbf24",width:1280,height:220,fontSize:48}),H=new oe(new Zt(8.4,.85),new De({map:Y,roughness:.4}));H.position.set(0,3.65,N+.24),e.add(H);const j=H.clone();j.position.set(0,3.65,N-.24),j.rotation.y=Math.PI,e.add(j);for(const q of[-24,-10,4,18]){const me=Xl(g,m);me.position.set(q,0,Ge.rue1.roadZMin-.5),me.rotation.y=Math.PI,e.add(me);const Be=Xl(g,m);Be.position.set(q+4,0,Ge.rue2.roadZMax+.5),e.add(Be)}const ae=[[-21,13.6,.78],[-12.5,13.6,.78],[-20,-15.6,.92],[-6,-15.6,.9],[8,-15.6,.92],[-24,25.4,1],[14,25.4,1],[-16,-25.4,1],[18,-25.4,1],[-32,15.6,1.05],[32,15.6,1.05]];for(const[q,me,Be]of ae){const Z=sg(f,r,Be);Z.position.set(q,0,me),e.add(Z)}return{group:e}}function Nn(i,e,t){if(i&&i[e])return i[e];const n=new De(t);return n.userData.prefabKey=e,n.userData.origOpacity=n.opacity,n.userData.origTransparent=n.transparent,n}function cr(i,e,t=.28,n=!1){const s=new st,r=.024,o=.018,a=new oe(new W(o,i,t-r*2),e);a.position.y=i*.5,a.castShadow=!0,a.receiveShadow=!0,s.add(a);for(const c of[-1,1]){const u=new oe(new W(t,i,r),e);u.position.set(0,i*.5,c*(t*.5-r*.5)),u.castShadow=!0,u.receiveShadow=!0,s.add(u)}if(n){const c=new oe(new W(t+.18,.04,t+.18),e);c.position.y=.02,c.receiveShadow=!0,s.add(c);for(const u of[-1,1])for(const h of[-1,1]){const f=new oe(new un(.02,.02,.06,6),e);f.position.set(u*(t*.45+.04),.05,h*(t*.45+.04)),s.add(f)}}const l=new oe(new W(t+.06,.028,t+.06),e);return l.position.y=i-.014,s.add(l),s}function ln(i,e,t,n,s,r,o=.22,a=.28){const l=t-i,c=n-e,u=Math.hypot(l,c),h=new oe(new W(u,a,o),r);return h.position.set((i+t)*.5,s,(e+n)*.5),h.rotation.y=-Math.atan2(c,l),h.castShadow=!0,h.receiveShadow=!0,h}function og(i,e,t,n,s,r){const o=new st,a=e-i,l=.18,c=.28,u=(i+e)*.5,h=new oe(new W(a,l,c),r);h.position.set(u,n+l*.5,t),h.castShadow=!0,o.add(h);const f=new oe(new W(a,l,c),r);f.position.set(u,s-l*.5,t),f.castShadow=!0,o.add(f);const m=8,g=a/m,_=n+l*.5,p=s-l*.5,d=p-_;for(let y=0;y<=m;y++){const M=i+y*g;if(y===0||y===m||y===m/2||y%2===0){const L=new oe(new W(.16,d,.2),r);L.position.set(M,(_+p)*.5,t),L.castShadow=!0,o.add(L)}const x=new oe(new W(.32,.24,c+.04),r);if(x.position.set(M,y%2===0?_:p,t),o.add(x),y<m){const L=M,T=M+g,A=y%2===0?_:p,P=y%2===0?p:_,S=Math.hypot(g,P-A),v=new oe(new W(S,.13,.16),r);v.position.set((L+T)*.5,(A+P)*.5,t),v.rotation.z=Math.atan2(P-A,g),v.castShadow=!0,o.add(v)}}return o}function tn(i,e,t,n,s,r,o,a,l=null){const c=t-e,u=s-n,h=(e+t)*.5,f=(n+s)*.5;if(c<=.05||u<=.05)return;const m=new oe(new W(c,.05,u),o);m.position.set(h,r-.135,f),m.receiveShadow=!0,i.add(m);const g=new oe(new W(c,.11,u),a);if(g.position.set(h,r-.055,f),g.receiveShadow=!0,g.castShadow=!0,i.add(g),l){const _=new oe(new W(c,.012,u),l);_.position.set(h,r+.006,f),_.receiveShadow=!0,i.add(_)}}function Vi(i,e,t,n,s,r,o,a,l){const c=[],u=(s+r)*.5,h=(r-s)*.45,f=r-h*.5-.1,m=s+h*.5+.1,g=-3.2,_=-8,p=-9.85,d=o+1.8,y=o+3.6,M=(T,A,P,S,v)=>{const z=(P-A)/11,B=(v-S)/11,I=Math.abs(P-A),N=v-S,k=Math.hypot(I,N),Y=Math.atan2(N,I),H=P>A?1:-1;for(const j of[-h*.48,h*.48]){const ae=new oe(new W(.06,.22,k),a);ae.position.set(T+j,(S+v)*.5-.04,(A+P)*.5),ae.rotation.x=H>0?-Y:Y,ae.castShadow=!0,i.add(ae);const q=new oe(new W(.04,.05,k),a);q.position.set(T+j,(S+v)*.5+.92,(A+P)*.5),q.rotation.x=H>0?-Y:Y,i.add(q);for(const me of[.15,.5,.85]){const Be=new oe(new W(.04,.95,.04),a);Be.position.set(T+j,S+N*me+.47,A+(P-A)*me),i.add(Be)}}for(let j=0;j<11;j++){const ae=new oe(new W(h-.06,.05,Math.abs(z)*1.02),l);ae.position.set(T,S+(j+.5)*B,A+(j+.5)*z),ae.castShadow=!0,ae.receiveShadow=!0,i.add(ae)}};M(f,g,_,o,d),c.push({id:`${e}-f1`,floorFrom:t,floorTo:n,xMin:u,xMax:r-.05,zMin:_,zMax:g,yStart:o,yEnd:d,axis:"z",dir:-1});const x=new oe(new W(r-s-.1,.14,Math.abs(_-p)),l);x.position.set(u,d-.07,(_+p)*.5),x.receiveShadow=!0,i.add(x),c.push({id:`${e}-mid`,floorFrom:t,floorTo:n,xMin:s+.05,xMax:r-.05,zMin:p,zMax:_,yStart:d,yEnd:d,axis:"z",dir:0}),M(m,_,g,d,y),c.push({id:`${e}-f2`,floorFrom:t,floorTo:n,xMin:s+.05,xMax:u,zMin:_,zMax:g,yStart:d,yEnd:y,axis:"z",dir:1});const L=new oe(new W(.05,.9,1.8),a);return L.position.set(u,d+.45,-8.9),i.add(L),c}function ag(i={}){const e=new st;e.name="PrefabStructure";const t=Nn(i,"steelFrame",{color:2767692,roughness:.42,metalness:.72}),n=Nn(i,"transferTruss",{color:12131356,roughness:.38,metalness:.65}),s=Nn(i,"corrugatedDeck",{color:9147813,roughness:.48,metalness:.75}),r=Nn(i,"concreteSlab",{color:12367530,roughness:.88}),o=Nn(i,"terrazzoAlley",{color:15130579,roughness:.55}),a=Nn(i,"parkingConcrete",{color:7567746,roughness:.85}),l=Nn(i,"sandwichRoof",{color:14410474,roughness:.52,metalness:.28}),c=Nn(i,"solarPV",{color:1516884,roughness:.22,metalness:.75}),u=Nn(i,"glassCurtain",{color:8308963,roughness:.15,metalness:.25,transparent:!0,opacity:.5}),h={REZ:new st,R1:new st,R2:new st,R3:new st,ROOF:new st};for(const[I,N]of Object.entries(h))N.name=`Structure_${I}`,e.add(N);const f=[],m=new oe(new W(20,.24,20),r);m.position.set(-15,-.12,0),m.receiveShadow=!0,h.REZ.add(m);const g=new oe(new W(10,.24,8),r);g.position.set(0,-.12,6),g.receiveShadow=!0,h.REZ.add(g);const _=new oe(new W(10,.012,8),o);_.position.set(0,.006,6),_.receiveShadow=!0,h.REZ.add(_);const p=new oe(new W(20,.24,8),a);p.position.set(15,-.12,6),p.receiveShadow=!0,h.REZ.add(p);const d=new oe(new W(30,.24,4),r);d.position.set(10,-.12,0),d.receiveShadow=!0,h.REZ.add(d);const y=new oe(new W(30,.012,4),o);y.position.set(10,.006,0),y.receiveShadow=!0,h.REZ.add(y);const M=new oe(new W(30,.24,8),r);M.position.set(10,-.12,-6),M.receiveShadow=!0,h.REZ.add(M);const x=new oe(new W(30,.012,8),o);x.position.set(10,.006,-6),x.receiveShadow=!0,h.REZ.add(x);const L=(I,N)=>I===-15&&(N===-2||N===2);for(const I of rs){const N=h[I.id],k=cn.floorHeight,Y=I.index===0,H=I.index<=1;for(const q of cn.columnLinesX)for(const me of cn.columnLinesZ){if(H&&L(q,me))continue;const Be=cr(k,t,.28,Y);Be.position.set(q,I.floorY,me),N.add(Be)}for(const q of[8.5,21.5]){const me=cr(k,t,.18,Y);me.position.set(q,I.floorY,-2),N.add(me)}const j=I.yMax-.26;for(const q of cn.columnLinesZ)H&&(q===-2||q===2)?N.add(ln(-5,q,25,q,j,t)):N.add(ln(-25,q,25,q,j,t));for(const q of cn.columnLinesX)H&&q===-15||N.add(ln(q,-10,q,10,j,t));const ae=H?-5:-25;for(let q=ae+3.33;q<25;q+=3.33)Math.abs(q%10)<.4||(N.add(ln(q,-10,q,-2,j+.04,t,.12,.2)),N.add(ln(q,2,q,10,j+.04,t,.12,.2)))}const T=ln(-4.2,10,-4.2,13.2,3.42,t,.18,.22),A=ln(4.2,10,4.2,13.2,3.42,t,.18,.22),P=ln(-4.2,13.2,4.2,13.2,3.42,t,.22,.24),S=new oe(new W(8.6,.08,3.3),l);S.position.set(0,3.55,11.65),S.castShadow=!0,h.REZ.add(T,A,P,S);for(const I of[-4.2,4.2]){const N=cr(3.45,t,.2,!0);N.position.set(I,0,13),h.REZ.add(N)}for(const I of cn.truss.zPositions){const N=og(cn.truss.xMin,cn.truss.xMax,I,cn.truss.yMin,cn.truss.yMax,n);h.R1.add(N)}for(const I of[-20,-15,-10])h.R1.add(ln(I,-10,I,10,6.75,n,.16,.24));tn(h.R1,-5,25,2,10,3.6,s,r),tn(h.R1,-5,25,-2,2,3.6,s,r,o),tn(h.R1,-5,5,-10,-2,3.6,s,r),tn(h.R1,5,8.5,-3.2,-2,3.6,s,r,o),tn(h.R1,8.5,21.5,-10,-2,3.6,s,r),tn(h.R1,21.5,25,-3.2,-2,3.6,s,r,o),tn(h.R1,-7,-5,-4,4,3.6,s,r,o),h.R1.add(ln(-7,-4,-5,-4,3.4,t,.16,.22)),h.R1.add(ln(-7,4,-5,4,3.4,t,.16,.22)),h.R1.add(ln(-7,-4,-7,4,3.4,t,.18,.26));const v=1.1,R=(I,N,k,Y)=>{const H=Math.hypot(k-I,Y-N),j=Math.atan2(Y-N,k-I),ae=new oe(new W(H,v,.04),u);ae.position.set((I+k)*.5,3.6+v*.5,(N+Y)*.5),ae.rotation.y=-j,h.R1.add(ae);const q=new oe(new W(H,.05,.07),t);q.position.set((I+k)*.5,3.6+v,(N+Y)*.5),q.rotation.y=-j,h.R1.add(q)};R(-7,-4,-7,4),R(-7,-4,-5,-4),R(-7,4,-5,4);for(const[I,N]of[["R2",7.2],["R3",10.8]]){const k=h[I];tn(k,-25,25,2,10,N,s,r),tn(k,-25,25,-2,2,N,s,r,o),tn(k,-25,5,-10,-2,N,s,r),tn(k,5,8.5,-3.2,-2,N,s,r,o),tn(k,8.5,21.5,-10,-2,N,s,r),tn(k,21.5,25,-3.2,-2,N,s,r,o)}f.push(...Vi(h.REZ,"stair-a-rez","REZ","R1",5,8.5,0,t,s)),f.push(...Vi(h.R1,"stair-a-r1","R1","R2",5,8.5,3.6,t,s)),f.push(...Vi(h.R2,"stair-a-r2","R2","R3",5,8.5,7.2,t,s)),f.push(...Vi(h.REZ,"stair-b-rez","REZ","R1",21.5,25,0,t,s)),f.push(...Vi(h.R1,"stair-b-r1","R1","R2",21.5,25,3.6,t,s)),f.push(...Vi(h.R2,"stair-b-r2","R2","R3",21.5,25,7.2,t,s));for(const[I,N]of[["REZ",0],["R1",3.6],["R2",7.2]]){const k=h[I],Y=new oe(new W(1.5,.14,5.4),s);Y.position.set(-25.9,N+1.8,-6.5),Y.rotation.x=Math.atan2(3.6,5),Y.castShadow=!0,k.add(Y);const H=new oe(new W(1.7,.14,1.6),s);H.position.set(-25.9,N+3.6-.07,-3.5),k.add(H);const j=new oe(new W(.05,1,5.4),t);j.position.set(-26.65,N+2.3,-6.5),j.rotation.x=Math.atan2(3.6,5),k.add(j);for(const ae of[-26.65,-25.15])for(const q of[-9.2,-3]){const me=cr(3.6,t,.15,I==="REZ");me.position.set(ae,N,q),k.add(me)}}const z=new oe(new W(50.4,.24,20.4),l);z.position.set(0,14.52,0),z.castShadow=!0,z.receiveShadow=!0,h.ROOF.add(z);for(const I of[-10.05,10.05]){const N=new oe(new W(50.4,.65,.22),l);N.position.set(0,14.92,I),h.ROOF.add(N)}for(const I of[-25.05,25.05]){const N=new oe(new W(.22,.65,20.4),l);N.position.set(I,14.92,0),h.ROOF.add(N)}const B=[-7.2,-2.8,2.4,7];for(const I of B){const N=new oe(new W(44,.14,.14),t);N.position.set(0,15.1,I),h.ROOF.add(N);for(let k=-21;k<=21;k+=4.2){const Y=new oe(new W(.1,.65,.1),t);Y.position.set(k,14.98,I),h.ROOF.add(Y);const H=new oe(new W(3.85,.05,2.3),t);H.position.set(k,15.42,I),H.rotation.x=.24,H.castShadow=!0,h.ROOF.add(H);const j=new oe(new W(3.75,.02,2.2),c);j.position.set(k,15.445,I),j.rotation.x=.24,h.ROOF.add(j)}}return{group:e,floorGroups:h,stairs:f}}function _s(i,e,t){if(i&&i[e])return i[e];const n=new De(t);return n.userData.prefabKey=e,n.userData.origOpacity=n.opacity,n.userData.origTransparent=n.transparent,n}const lo=new Map;function lg(i,e="#f59e0b",t="#0f172a"){const n=`${i}|${e}|${t}`;if(!lo.has(n)){const s=document.createElement("canvas");s.width=512,s.height=160;const r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,s.width,s.height),r.strokeStyle=e,r.lineWidth=8,r.strokeRect(6,6,s.width-12,s.height-12),r.fillStyle="#f8fafc";const o=i.length>16?34:i.length>10?44:58;r.font=`700 ${o}px Inter, system-ui, -apple-system, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(i,s.width/2,s.height/2);const a=new Rs(s);a.colorSpace=Ot,a.anisotropy=4,lo.set(n,new De({map:a,roughness:.45}))}return lo.get(n)}function bn(i,e,t,n,s,r=0,o=1.15,a=.36,l="#f59e0b"){const c=lg(e,l),u=new oe(new Zt(o,a),c);u.position.set(t,n,s),u.rotation.y=r,i.add(u)}function Vt({fg:i,colliders:e,floor:t,axis:n,fixedCoord:s,minCoord:r,maxCoord:o,yMin:a,yMax:l,thickness:c,wallMat:u,glassMat:h,frameMat:f,openings:m=[]}){const g=[...m].sort((y,M)=>y.min-M.min),_=l-a,p=(y,M,x,L,T,A=!1)=>{const P=M-y,S=L-x;if(P<=.02||S<=.02)return;const v=(y+M)*.5,R=(x+L)*.5,z=n==="z"?new W(P,S,c):new W(c,S,P),B=new oe(z,T);if(n==="z"?B.position.set(v,R,s):B.position.set(s,R,v),B.castShadow=T!==h,B.receiveShadow=!0,i.add(B),A&&e){const I=c*.5;n==="z"?e.push({floor:t,xMin:y,xMax:M,yMin:x,yMax:L,zMin:s-I,zMax:s+I}):e.push({floor:t,xMin:s-I,xMax:s+I,yMin:x,yMax:L,zMin:y,zMax:M})}};let d=r;for(const y of g){const M=Math.max(r,y.min),x=Math.min(o,y.max);if(M>d+.01&&p(d,M,a,l,u,!0),y.type==="window"){if(y.yBottom>a+.02)p(M,x,a,y.yBottom,u,!0);else{const z=c*.5;e.push(n==="z"?{floor:t,xMin:M,xMax:x,yMin:a,yMax:l,zMin:s-z,zMax:s+z}:{floor:t,xMin:s-z,xMax:s+z,yMin:a,yMax:l,zMin:M,zMax:x})}y.yTop<l-.02&&p(M,x,y.yTop,l,u,!1);const L=.04,T=(M+x)*.5,A=(y.yBottom+y.yTop)*.5,P=x-M,S=y.yTop-y.yBottom,v=n==="z"?new W(P-.06,S-.06,L):new W(L,S-.06,P-.06),R=new oe(v,h);if(R.position.set(n==="z"?T:s,A,n==="z"?s:T),i.add(R),f){const z=Math.max(1,Math.floor(P/1.4));for(let B=0;B<=z;B++){const I=M+B/z*P,N=n==="z"?new W(.05,S,c*.7):new W(c*.7,S,.05),k=new oe(N,f);k.position.set(n==="z"?I:s,A,n==="z"?s:I),i.add(k)}}}else if(y.type==="door"){if(y.yTop<l-.02&&p(M,x,y.yTop,l,u,!1),f){const L=Math.min(_,y.yTop-a);for(const P of[M+.03,x-.03]){const S=n==="z"?new W(.06,L,c+.03):new W(c+.03,L,.06),v=new oe(S,f);v.position.set(n==="z"?P:s,a+L*.5,n==="z"?s:P),i.add(v)}const T=n==="z"?new W(x-M,.06,c+.03):new W(c+.03,.06,x-M),A=new oe(T,f);A.position.set(n==="z"?(M+x)*.5:s,y.yTop-.03,n==="z"?s:(M+x)*.5),i.add(A)}}else y.type==="open"&&y.yTop<l-.02&&p(M,x,y.yTop,l,u,!1);d=Math.max(d,x)}d<o-.01&&p(d,o,a,l,u,!0)}function fi(i,e,t,n,s,r,o,a){const l=o-r,c=(r+o)*.5,u=.45;for(let h=e+.25;h<=t-.2;h+=u){const f=new oe(new W(.04,l,.36),a);f.position.set(h,c,n+s*.24),f.rotation.y=s>0?.28:-.28,f.castShadow=!0,i.add(f)}for(const h of[r+.04,o-.04]){const f=new oe(new W(t-e,.05,.38),a);f.position.set((e+t)*.5,h,n+s*.24),i.add(f)}}function cg(i={}){const e=new st;e.name="PrefabEnvelope";const t=_s(i,"sandwichWallExt",{color:15265266,roughness:.55,metalness:.18}),n=_s(i,"sandwichWallInt",{color:16052714,roughness:.7}),s=_s(i,"briseSoleil",{color:14251782,roughness:.35,metalness:.72}),r=_s(i,"glassCurtain",{color:8308963,roughness:.12,metalness:.25,transparent:!0,opacity:.46}),o=_s(i,"steelFrame",{color:2767692,roughness:.42,metalness:.72}),a={REZ:new st,R1:new st,R2:new st,R3:new st,ROOF:new st};for(const[p,d]of Object.entries(a))d.name=`Envelope_${p}`,e.add(d);const l=[],c=cn.extWallThickness,u=cn.wallThickness,h=(p,d,y)=>[{type:"window",min:p+1,max:p+4.4,yBottom:y+1,yTop:y+2.55},{type:"window",min:d-4.4,max:d-1,yBottom:y+1,yTop:y+2.55}];Vt({fg:a.REZ,colliders:l,floor:"REZ",axis:"z",fixedCoord:10,minCoord:-25,maxCoord:-5,yMin:0,yMax:3.6,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"door",min:-16.1,max:-13.9,yBottom:0,yTop:2.5}]}),Vt({fg:a.REZ,colliders:l,floor:"REZ",axis:"z",fixedCoord:10,minCoord:-5,maxCoord:5,yMin:0,yMax:3.6,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"window",min:-4.4,max:-2,yBottom:.3,yTop:2.8},{type:"door",min:-1.8,max:1.8,yBottom:0,yTop:2.85},{type:"window",min:2,max:4.4,yBottom:.3,yTop:2.8}]}),bn(a.REZ,"ENTRÉE PRINCIPALE",0,3.15,10.12,0,3.2,.48,"#f59e0b"),bn(a.REZ,"PARKING COUVERT",15,3.18,10.12,0,3.4,.46,"#38bdf8"),bn(a.REZ,"SALLE DE SPORT",-15,3.15,10.12,0,3.4,.48,"#22c55e"),Vt({fg:a.REZ,colliders:l,floor:"REZ",axis:"z",fixedCoord:10,minCoord:5,maxCoord:25,yMin:0,yMax:3.6,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"open",min:5.2,max:24.8,yBottom:0,yTop:3.15}]}),Vt({fg:a.R1,colliders:l,floor:"R1",axis:"z",fixedCoord:10,minCoord:-25,maxCoord:-5,yMin:3.6,yMax:7.2,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"window",min:-23.5,max:-16.5,yBottom:4.7,yTop:6.5},{type:"window",min:-13.5,max:-6.5,yBottom:4.7,yTop:6.5}]}),fi(a.R1,-23.5,-16.5,10,1,4.7,6.5,s),fi(a.R1,-13.5,-6.5,10,1,4.7,6.5,s);const f=[[-5,5,"S3"],[5,15,"S2"],[15,25,"SALLE 1"]];for(const[p,d,y]of f){const M=h(p,d,3.6);Vt({fg:a.R1,colliders:l,floor:"R1",axis:"z",fixedCoord:10,minCoord:p,maxCoord:d,yMin:3.6,yMax:7.2,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:M});for(const x of M)fi(a.R1,x.min,x.max,10,1,x.yBottom,x.yTop,s);bn(a.R1,y,(p+d)*.5,4.12,10.12,0,1.5,.42)}const m=[["R2",7.2,10.8,["S4","S5","S6","S7","S8"]],["R3",10.8,14.4,["S9","S10","S11","S12","S13"]]];for(const[p,d,y,M]of m){const x=a[p];M.forEach((L,T)=>{const A=-25+T*10,P=A+10,S=h(A,P,d);Vt({fg:x,colliders:l,floor:p,axis:"z",fixedCoord:10,minCoord:A,maxCoord:P,yMin:d,yMax:y,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:S});for(const v of S)fi(x,v.min,v.max,10,1,v.yBottom,v.yTop,s);bn(x,L,(A+P)*.5,d+.52,10.12,0,1.4,.4)})}Vt({fg:a.REZ,colliders:l,floor:"REZ",axis:"z",fixedCoord:-10,minCoord:-25,maxCoord:25,yMin:0,yMax:3.6,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"window",min:-4,max:-.5,yBottom:1,yTop:2.55},{type:"window",min:.5,max:4,yBottom:1,yTop:2.55},{type:"window",min:5.5,max:8,yBottom:.4,yTop:3.1},{type:"window",min:9.5,max:14,yBottom:1.7,yTop:2.6},{type:"door",min:16.95,max:19.55,yBottom:0,yTop:2.6},{type:"window",min:22,max:24.5,yBottom:.4,yTop:3.1}]}),bn(a.REZ,"ACCÈS RUE 2",18.25,3.05,-10.12,Math.PI,2.2,.44),Vt({fg:a.R1,colliders:l,floor:"R1",axis:"z",fixedCoord:-10,minCoord:-25,maxCoord:25,yMin:3.6,yMax:7.2,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"window",min:-23.5,max:-16.5,yBottom:4.7,yTop:6.5},{type:"window",min:-13.5,max:-6.5,yBottom:4.7,yTop:6.5},{type:"window",min:-4.2,max:.8,yBottom:4.6,yTop:6.15},{type:"window",min:2,max:4.5,yBottom:5.3,yTop:6.2},{type:"window",min:5.5,max:8,yBottom:4,yTop:6.8},{type:"window",min:9.3,max:14.2,yBottom:4.6,yTop:6.15},{type:"window",min:15.8,max:20.7,yBottom:4.6,yTop:6.15},{type:"window",min:22,max:24.5,yBottom:4,yTop:6.8}]}),fi(a.R1,9.3,14.2,-10,-1,4.6,6.15,s),fi(a.R1,15.8,20.7,-10,-1,4.6,6.15,s);for(const[p,d,y]of[["R2",7.2,10.8],["R3",10.8,14.4]]){const M=a[p],x=[{type:"window",min:-24.4,max:-22.1,yBottom:d+.8,yTop:d+2.5},{type:"window",min:-20.8,max:-15.8,yBottom:d+1,yTop:d+2.55},{type:"window",min:-14,max:-6,yBottom:d+1,yTop:d+2.55},{type:"window",min:-4.2,max:.8,yBottom:d+1,yTop:d+2.55},{type:"window",min:2,max:4.5,yBottom:d+1.7,yTop:d+2.6},{type:"window",min:5.5,max:8,yBottom:d+.4,yTop:d+3.1},{type:"window",min:9.3,max:14.2,yBottom:d+1,yTop:d+2.55},{type:"window",min:15.8,max:20.7,yBottom:d+1,yTop:d+2.55},{type:"window",min:22,max:24.5,yBottom:d+.4,yTop:d+3.1}];Vt({fg:M,colliders:l,floor:p,axis:"z",fixedCoord:-10,minCoord:-25,maxCoord:25,yMin:d,yMax:y,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:x});for(const L of[[-20.8,-15.8],[-14,-6],[9.3,14.2],[15.8,20.7]])fi(M,L[0],L[1],-10,-1,d+1,d+2.55,s)}for(const p of rs){const d=a[p.id];p.index<=1;const y=[];p.index===1?y.push({type:"window",min:-7,max:7,yBottom:4.7,yTop:6.5}):p.index>=2&&(y.push({type:"door",min:-7,max:-5,yBottom:p.yMin,yTop:p.yMin+2.4}),y.push({type:"window",min:-1.6,max:1.6,yBottom:p.yMin+.5,yTop:p.yMin+2.8})),Vt({fg:d,colliders:l,floor:p.id,axis:"x",fixedCoord:-25,minCoord:-10,maxCoord:10,yMin:p.yMin,yMax:p.yMax,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:y});const M=[{type:"window",min:-1.6,max:1.6,yBottom:p.yMin+.5,yTop:p.yMin+2.8}];p.index===0&&M.push({type:"open",min:2.2,max:9.8,yBottom:0,yTop:3.15}),Vt({fg:d,colliders:l,floor:p.id,axis:"x",fixedCoord:25,minCoord:-10,maxCoord:10,yMin:p.yMin,yMax:p.yMax,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:M})}const g=(p,d)=>{const y=[];for(const M of yr)if(M.floor===p)for(const x of M.doors)x.axis==="z"&&Math.abs(x.coord-d)<.05&&y.push({type:"door",min:x.min,max:x.max,yBottom:M.yMin,yTop:M.yMin+x.height,label:x.label});return y};for(const p of rs){const d=a[p.id],y=p.index<=1?-5:-25,M=g(p.id,2);p.id==="REZ"&&M.push({type:"window",min:2.1,max:4.5,yBottom:1,yTop:2.45}),Vt({fg:d,colliders:l,floor:p.id,axis:"z",fixedCoord:2,minCoord:y,maxCoord:25,yMin:p.yMin,yMax:p.yMax,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:M});for(const L of M)L.type==="door"&&L.label&&bn(d,L.label,(L.min+L.max)*.5,p.yMin+2.68,2-u*.5-.02,Math.PI);const x=g(p.id,-2);Vt({fg:d,colliders:l,floor:p.id,axis:"z",fixedCoord:-2,minCoord:y,maxCoord:25,yMin:p.yMin,yMax:p.yMax,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:x});for(const L of x)L.type==="door"&&L.label&&bn(d,L.label,(L.min+L.max)*.5,p.yMin+2.68,-2+u*.5+.02,0)}Vt({fg:a.REZ,colliders:l,floor:"REZ",axis:"x",fixedCoord:-5,minCoord:-10,maxCoord:10,yMin:0,yMax:3.6,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:[{type:"door",min:-1.5,max:1.5,yBottom:0,yTop:2.8}]}),bn(a.REZ,"SALLE DE SPORT",-5+u*.5+.02,3.05,0,Math.PI/2,1.8,.42,"#22c55e"),Vt({fg:a.R1,colliders:l,floor:"R1",axis:"x",fixedCoord:-5,minCoord:-10,maxCoord:10,yMin:3.6,yMax:7.2,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:[{type:"window",min:-8,max:-2.4,yBottom:4.5,yTop:6.2},{type:"door",min:-1.4,max:1.4,yBottom:3.6,yTop:6.2},{type:"window",min:2.4,max:8,yBottom:4.5,yTop:6.2}]}),bn(a.R1,"BALCON GYMNASE",-5+u*.5+.02,6.48,0,Math.PI/2,1.8,.4,"#22c55e"),l.push({floor:"R1",xMin:-7.08,xMax:-6.92,yMin:3.6,yMax:4.8,zMin:-4,zMax:4},{floor:"R1",xMin:-7,xMax:-5,yMin:3.6,yMax:4.8,zMin:-4.08,zMax:-3.92},{floor:"R1",xMin:-7,xMax:-5,yMin:3.6,yMax:4.8,zMin:3.92,zMax:4.08});const _=(p,d,y,M,x,L,T=[])=>{Vt({fg:a[p],colliders:l,floor:p,axis:"x",fixedCoord:M,minCoord:x,maxCoord:L,yMin:d,yMax:y,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:T})};_("REZ",0,3.6,5,2,10),_("REZ",0,3.6,5,-10,-2),_("REZ",0,3.6,8.5,-10,-2),_("REZ",0,3.6,15,-10,-2),_("REZ",0,3.6,21.5,-10,-2);for(const p of[5,15])_("R1",3.6,7.2,p,2,10);for(const p of[1.5,5,8.5,15,21.5])_("R1",3.6,7.2,p,-10,-2);for(const[p,d,y]of[["R2",7.2,10.8],["R3",10.8,14.4]]){for(const M of[-15,-5,5,15])_(p,d,y,M,2,10);for(const M of[-21.5,-15,-5,1.5,5,8.5,15,21.5])_(p,d,y,M,-10,-2)}return{group:e,floorGroups:a,colliders:l}}function ug(){const i=(a,l)=>(a.userData.prefabKey=l,a.userData.origOpacity=a.opacity,a.userData.origTransparent=a.transparent,a),e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,512,256),t.strokeStyle="#f59e0b",t.lineWidth=6,t.strokeRect(8,8,496,240),t.fillStyle="#f8fafc",t.font="bold 26px sans-serif",t.textAlign="center",t.fillText("ÉCOLE MODULAIRE MALI — GYMNASE",256,48),t.fillStyle="#38bdf8",t.font="bold 22px sans-serif",t.fillText("DOMICILE",130,96),t.fillStyle="#fb7185",t.fillText("VISITEURS",382,96),t.fillStyle="#f59e0b",t.font="bold 74px monospace",t.fillText("64",130,178),t.fillText("58",382,178),t.fillStyle="#34d399",t.font="bold 34px monospace",t.fillText("Q4  02:14",256,224);const n=new Rs(e);n.colorSpace=Ot;const s=document.createElement("canvas");s.width=512,s.height=256;const r=s.getContext("2d");r.fillStyle="#1b4732",r.fillRect(0,0,512,256),r.strokeStyle="rgba(245, 245, 240, 0.72)",r.lineWidth=3,r.beginPath(),r.moveTo(48,190),r.lineTo(190,190),r.lineTo(190,72),r.closePath(),r.stroke(),r.fillStyle="rgba(255, 255, 255, 0.8)",r.font="20px sans-serif",r.fillText("a² + b² = c²",235,105),r.fillText("E = mc²   |   Bamako R+3",235,148),r.strokeStyle="#926239",r.lineWidth=10,r.strokeRect(0,0,512,256);const o=new Rs(s);return o.colorSpace=Ot,{darkSteel:i(new De({color:2503231,metalness:.65,roughness:.4}),"steelFrame"),whitePlastic:i(new De({color:15857145,metalness:.08,roughness:.42}),"sandwichWallInt"),porcelain:i(new De({color:16317180,metalness:.05,roughness:.16}),"sandwichWallInt"),chrome:i(new De({color:13751771,metalness:.88,roughness:.18}),"briseSoleil"),chairFabric:i(new De({color:1985915,metalness:.04,roughness:.78}),"woodDesk"),terracottaPad:i(new De({color:11815722,metalness:.05,roughness:.7}),"sandwichRoof"),navyPad:i(new De({color:1914199,metalness:.05,roughness:.7}),"metalLocker"),rimOrange:i(new De({color:15357964,metalness:.35,roughness:.4}),"briseSoleil"),ledEmissive:i(new De({color:16776171,emissive:16708551,emissiveIntensity:.85,roughness:.2}),"solarPV"),fireRed:i(new De({color:14427686,metalness:.35,roughness:.35}),"metalLocker"),chalkboard:i(new De({map:o,roughness:.75}),"woodDesk"),scoreboard:i(new De({map:n,emissive:1120295,emissiveMap:n,emissiveIntensity:.5,roughness:.3}),"solarPV"),paintWhite:i(new De({color:16317180,roughness:.55}),"parkingConcrete"),paintYellow:i(new De({color:16436245,roughness:.48}),"parkingConcrete"),carSilver:i(new De({color:13358561,metalness:.65,roughness:.24}),"briseSoleil"),carBlue:i(new De({color:1982639,metalness:.62,roughness:.25}),"metalLocker"),busYellow:i(new De({color:15381256,metalness:.25,roughness:.36}),"briseSoleil"),tireRubber:i(new De({color:1579035,roughness:.9}),"asphaltRoad"),monitorScreen:i(new De({color:988970,emissive:1920728,emissiveIntensity:.45,roughness:.2}),"solarPV"),greenPlant:i(new De({color:3111486,roughness:.78}),"foliage"),bookColors:[i(new De({color:12131356,roughness:.7}),"woodDesk"),i(new De({color:1920728,roughness:.7}),"woodDesk"),i(new De({color:14251782,roughness:.7}),"woodDesk"),i(new De({color:292951,roughness:.7}),"woodDesk")]}}class ur{constructor(){this.buckets=new Map}add(e,t,n,s,r=!1,o=!1){const a=`${e}::${n.uuid}`;let l=this.buckets.get(a);l||(l={geometry:t(),material:n,matrices:[],castShadow:r,receiveShadow:o},this.buckets.set(a,l)),l.matrices.push(s)}addBox(e,t,n,s,r,o,a,l,c=0,u=!1,h=!1){const f=new ft,m=new ii().setFromAxisAngle(new D(0,1,0),c);f.compose(new D(o,a,l),m,new D(1,1,1)),this.add(e,()=>new W(t,n,s),r,f,u,h)}flushInto(e){for(const t of this.buckets.values()){const n=t.matrices.length;if(n===0)continue;const s=new s0(t.geometry,t.material,n);s.castShadow=t.castShadow,s.receiveShadow=t.receiveShadow;for(let r=0;r<n;r++)s.setMatrixAt(r,t.matrices[r]);s.instanceMatrix.needsUpdate=!0,e.add(s)}}}function pe(i,e,t,n,s,r,o=0,a=0,l=0,c=!0,u=!0){const h=new oe(e,t);return h.position.set(n,s,r),(o||a||l)&&h.rotation.set(o,a,l),h.castShadow=c,h.receiveShadow=u,i.add(h),h}function hg(i,e,t){const n=new st;n.name="interiors-gym",pe(n,new W(19.6,.02,19.6),e.woodDesk,-15,.012,0,0,0,0,!1,!0);const s=-16,r=.6;pe(n,new W(16.4,.02,13.4),e.hardwoodGym,s,.022,r,0,0,0,!1,!0);function o(l,c,u,h,f){const m=new st;m.position.set(l,0,u),pe(m,new W(.05,1.05,1.8),e.glassCurtain,0,c+.42,0,0,0,0,!0,!1),pe(m,new W(.06,.05,1.82),t.paintWhite,0,c-.1,0),pe(m,new W(.06,.05,1.82),t.paintWhite,0,c+.94,0),pe(m,new W(.06,1.05,.05),t.paintWhite,0,c+.42,-.89),pe(m,new W(.06,1.05,.05),t.paintWhite,0,c+.42,.89),pe(m,new W(.065,.45,.59),t.paintWhite,h*.01,c+.25,0);const g=new oe(new ya(.225,.02,10,24),t.rimOrange);g.rotation.x=Math.PI/2,g.position.set(h*.36,c,0),g.castShadow=!0,m.add(g);const _=new un(.21,.13,.42,12,1,!0),p=new De({color:16317180,wireframe:!0,roughness:.7});if(p.userData.prefabKey="sandwichWallInt",pe(m,_,p,h*.36,c-.22,0,0,0,0,!1,!1),f){const d=6.9-(c+.42);pe(m,new un(.045,.045,d,10),t.darkSteel,-h*.15,c+.42+d/2,-.45),pe(m,new un(.045,.045,d,10),t.darkSteel,-h*.15,c+.42+d/2,.45),pe(m,new W(.25,.08,1.1),t.darkSteel,-h*.15,c+.42,0)}else pe(m,new W(.85,1.6,.65),t.navyPad,-h*.78,.8,0),pe(m,new W(.18,2.2,.18),t.darkSteel,-h*.75,2.5,0),pe(m,new W(.85,.16,.16),t.darkSteel,-h*.36,c+.42,0);n.add(m)}o(-23.4,3.05,r,1,!1),o(-8.6,3.05,r,-1,!0);for(let l=0;l<3;l++){const c=-9.3+l*.72,u=1.28-l*.4;pe(n,new W(15.6,.08,.62),e.woodDesk,-15,u,c),pe(n,new W(15.4,u-.06,.08),t.darkSteel,-15,(u-.06)/2,c+.25)}for(const l of[-22.8,-7.2])pe(n,new W(.06,1,2.2),t.darkSteel,l,1.15,-8.55);pe(n,new W(.16,1.45,2.8),t.darkSteel,-24.78,4.75,0),pe(n,new Zt(2.65,1.32),t.scoreboard,-24.69,4.75,0,0,Math.PI/2,0,!1,!1);for(const l of[-.95,.95])pe(n,new W(.08,1.85,1.75),l<0?t.terracottaPad:t.navyPad,-24.82,.95,l);const a=new Ma(.125,16,12);pe(n,new W(1.1,.85,.42),t.darkSteel,-6.4,.43,-8.5);for(let l=0;l<4;l++)pe(n,a,t.rimOrange,-6.78+l*.26,.95,-8.5);for(const l of[-21,-15,-9])for(const c of[-6,6])pe(n,new W(1.4,.1,.42),t.darkSteel,l,6.95,c),pe(n,new W(1.3,.04,.34),t.ledEmissive,l,6.88,c,0,0,0,!1,!1);i.add(n)}function dg(i,e,t){const n=new st;n.name="interiors-admin-lobby",pe(n,new W(.75,1.05,3.2),e.woodDesk,-2.75,.525,5.8),pe(n,new W(.85,.06,3.3),t.whitePlastic,-2.75,1.08,5.8),pe(n,new W(.04,.75,2.8),e.glassCurtain,-2.42,1.48,5.8,0,0,0,!1,!1),pe(n,new W(.65,.74,1.5),e.woodDesk,-3.75,.37,5.6),pe(n,new W(.05,.36,.58),t.monitorScreen,-3.62,.96,5.6),pe(n,new W(.46,.85,.46),t.chairFabric,-4.35,.43,5.6),pe(n,new W(1.5,.05,.8),e.woodDesk,-3.7,.75,8.2),pe(n,new W(.06,.74,.72),t.darkSteel,-4.4,.37,8.2),pe(n,new W(.06,.74,.72),t.darkSteel,-3,.37,8.2),pe(n,new W(.48,.9,.48),t.chairFabric,-3.7,.45,8.85),pe(n,new W(.55,1.4,.9),e.metalLocker,-4.5,.7,3.6);for(const s of[4.6,7.2])pe(n,new W(.62,.08,1.8),e.woodDesk,3.3,.45,s),pe(n,new W(.08,.45,1.65),t.darkSteel,3.3,.225,s);pe(n,new W(.75,.74,1.6),e.woodDesk,4.3,.37,5.8),pe(n,new W(.05,.36,.56),t.monitorScreen,4.15,.96,5.8),pe(n,new W(.45,.85,.45),t.chairFabric,3.6,.43,5.8);for(const s of[-2.4,2.4])pe(n,new un(.28,.22,.55,12),t.terracottaPad,s,.275,9.1),pe(n,new wr(.42,1),t.greenPlant,s,.92,9.1);for(const s of[4,7.6])pe(n,new W(2.4,.05,.45),t.ledEmissive,0,3.38,s,0,0,0,!1,!1);i.add(n)}function fg(i,e,t){const n=new st;n.name="interiors-library-meeting";function s(r,o,a=0){const l=new st;l.position.set(r,0,o),l.rotation.y=a,pe(l,new W(.38,2.1,2.2),e.woodDesk,0,1.05,0);for(let c=0;c<4;c++){const u=.38+c*.45;for(let h=0;h<6;h++){const f=-.85+h*.34;pe(l,new W(.26,.28,.28),t.bookColors[(c+h)%t.bookColors.length],.04,u,f)}}n.add(l)}s(-4.65,-7.8,0),s(-4.65,-5.2,0),s(-.55,-7.2,Math.PI),pe(n,new W(1.2,.05,2.2),e.woodDesk,-2.55,.75,-6.8),pe(n,new W(.08,.74,1.9),t.darkSteel,-2.55,.37,-6.8);for(const r of[-7.35,-6.25])pe(n,new W(.42,.82,.42),t.chairFabric,-3.35,.41,r),pe(n,new W(.42,.82,.42),t.chairFabric,-1.75,.41,r);pe(n,new W(1.4,.06,4),e.woodDesk,2.5,.76,-6.6),pe(n,new W(.7,.74,.12),t.darkSteel,2.5,.37,-5.2),pe(n,new W(.7,.74,.12),t.darkSteel,2.5,.37,-8);for(const r of[-7.9,-7,-6.1,-5.2])pe(n,new W(.44,.86,.44),t.chairFabric,1.5,.43,r),pe(n,new W(.44,.86,.44),t.chairFabric,3.5,.43,r);pe(n,new W(2.4,1.35,.06),t.darkSteel,2.5,1.75,-9.82),pe(n,new W(2.28,1.22,.02),t.monitorScreen,2.5,1.75,-9.78),i.add(n)}function co(i,e,t,n){const s=new st,r=new un(.34,.34,.24,14),o=new un(.18,.18,.25,10);if(i==="minibus"){pe(s,new W(2.02,1.05,5.3),e,0,.82,0),pe(s,new W(1.94,.92,4.35),e,0,1.78,-.32),pe(s,new W(1.86,.72,.06),n.glassCurtain,0,1.76,1.86),pe(s,new W(1.98,.56,3.55),n.glassCurtain,0,1.8,-.5),pe(s,new W(2.06,.18,5.42),t.darkSteel,0,.36,0),pe(s,new W(2.04,.1,5.32),t.darkSteel,0,1.24,0),pe(s,new W(.32,.18,.06),t.ledEmissive,-.68,.72,2.66),pe(s,new W(.32,.18,.06),t.ledEmissive,.68,.72,2.66);for(const a of[-.94,.94])for(const l of[-1.65,1.65])pe(s,r,t.tireRubber,a,.34,l,0,0,Math.PI/2),pe(s,o,t.chrome,a,.34,l,0,0,Math.PI/2)}else{const a=i==="suv",l=a?.72:.56,c=a?.62:.5,u=a?4.45:4.3;pe(s,new W(1.82,l,u),e,0,.32+l/2,0),pe(s,new W(1.58,c,a?2.55:2.05),e,0,.32+l+c/2-.04,-.2),pe(s,new W(1.62,c*.74,a?2.25:1.78),n.glassCurtain,0,.32+l+c/2-.04,-.2),pe(s,new W(.34,.14,.05),t.ledEmissive,-.62,.62,u/2+.01),pe(s,new W(.34,.14,.05),t.ledEmissive,.62,.62,u/2+.01);for(const h of[-.84,.84])for(const f of[-1.32,1.32])pe(s,r,t.tireRubber,h,.34,f,0,0,Math.PI/2),pe(s,o,t.chrome,h,.34,f,0,0,Math.PI/2)}return s}function pg(i,e,t){const n=new st;n.name="interiors-parking";const s=[6,8.8,11.4,14.2,17,20,23.6];for(const l of s)pe(n,new W(.12,.008,5.2),t.paintWhite,l,.006,6.4,0,0,0,!1,!1);for(const l of[7.4,12.8,15.6,18.5,21.8])pe(n,new W(1.7,.12,.16),t.paintYellow,l,.06,3.6);const r=co("suv",t.carSilver,t,e);r.position.set(7.4,0,6.1),n.add(r);const o=co("sedan",t.carBlue,t,e);o.position.set(12.8,0,6.1),n.add(o);const a=co("minibus",t.busYellow,t,e);a.position.set(21.8,0,6.3),n.add(a),pe(n,new W(.36,1.55,.24),t.darkSteel,16.5,.775,2.45),pe(n,new W(.24,.14,.26),t.greenPlant,16.5,1.32,2.45);for(const l of[9.5,15,20.5])pe(n,new W(2.2,.06,.28),t.ledEmissive,l,3.36,6,0,0,0,!1,!1);i.add(n)}function mg(i,e,t,n,s){const r=i.yMin,o=i.wing==="front",a=i.xMax-i.xMin,l=o?1:-1,c=i.xMax-.12,u=o?6.4:-6.4;pe(e,new W(.05,1.15,2.8),s.chalkboard,c,r+1.55,u,0,0,0,!1,!0),t.addBox("podium",1.4,.14,2.6,n.woodDesk,i.xMax-1.25,r+.07,u,0,!0,!0),t.addBox("tDeskTop",.75,.05,1.45,n.woodDesk,i.xMax-1.3,r+.88,u,0,!0,!0),t.addBox("tDeskBody",.65,.72,1.35,s.darkSteel,i.xMax-1.3,r+.5,u,0,!0,!1),t.addBox("tChair",.44,.85,.44,s.chairFabric,i.xMax-.72,r+.56,u,0,!0,!1);const h=a>=9?[i.xMin+1.45,i.xMin+3.55,i.xMin+5.65]:[i.xMin+1.25,i.xMin+3.15],f=o?[4.35,6.4,8.45]:[-4.35,-6.4,-8.45];for(const _ of h)for(const p of f){t.addBox("sDeskTop",.55,.04,1.24,n.woodDesk,_,r+.73,p,0,!0,!0),t.addBox("sDeskLeg",.48,.71,.05,s.darkSteel,_,r+.355,p-.54,0,!1,!1),t.addBox("sDeskLeg",.48,.71,.05,s.darkSteel,_,r+.355,p+.54,0,!1,!1);for(const d of[-.32,.32])t.addBox("sSeat",.36,.04,.38,n.woodDesk,_-.46,r+.44,p+d,0,!1,!1),t.addBox("sBack",.04,.38,.36,n.woodDesk,_-.63,r+.64,p+d,0,!1,!1),t.addBox("sChairFrame",.34,.42,.34,s.darkSteel,_-.46,r+.21,p+d,0,!1,!1)}const m=(i.xMin+i.xMax)*.5,g=a>=9?[m-2.1,m+1.8]:[m-.8,m+1.4];for(const _ of g){t.addBox("fanRod",.06,.24,.06,s.whitePlastic,_,r+3.3,u,0,!1,!1),t.addBox("fanHub",.24,.08,.24,s.whitePlastic,_,r+3.16,u,0,!1,!1);for(let p=0;p<3;p++){const d=p*Math.PI*2/3;t.addBox("fanBlade",.58,.02,.12,s.whitePlastic,_+Math.cos(d)*.38,r+3.16,u+Math.sin(d)*.38,-d,!1,!1)}}t.addBox("acUnit",1.15,.32,.24,s.whitePlastic,m,r+2.88,l*9.8,0,!1,!1);for(const _ of g)t.addBox("ledBar",1.4,.05,.18,s.ledEmissive,_,r+3.39,o?4.8:-4.8,0,!1,!1)}function gg(i,e,t,n){const s=i.yMin,r=(i.xMin+i.xMax)*.5;e.addBox("staffTable",3.4,.05,1.3,t.woodDesk,r,s+.75,-6.2,0,!0,!0),e.addBox("staffLeg",3,.72,.14,n.darkSteel,r,s+.36,-6.2,0,!1,!1);for(let o=-1;o<=1;o++)e.addBox("stChair",.44,.84,.44,n.chairFabric,r+o*1,s+.42,-5.2,0,!0,!1),e.addBox("stChair",.44,.84,.44,n.chairFabric,r+o*1,s+.42,-7.2,0,!0,!1);if(i.floor==="R2"){e.addBox("compDesk",5.2,.05,.75,t.woodDesk,r,s+.74,-9.4,0,!0,!0);for(let o=-2;o<=2;o++)e.addBox("monitor",.52,.34,.04,n.monitorScreen,r+o*1,s+.98,-9.58,0,!1,!1),e.addBox("stChair",.42,.8,.42,n.chairFabric,r+o*1,s+.4,-8.7,0,!0,!1)}else i.floor==="R3"?(e.addBox("labCounter",5.2,.88,.8,n.whitePlastic,r,s+.44,-9.45,0,!0,!0),e.addBox("labTop",5.25,.05,.85,n.darkSteel,r,s+.9,-9.45,0,!1,!0)):e.addBox("staffCab",2.4,1.9,.45,t.metalLocker,r,s+.95,-9.6,0,!0,!0);e.addBox("acUnit",1.15,.32,.24,n.whitePlastic,r,s+2.88,-9.8,0,!1,!1),e.addBox("ledBar",1.8,.05,.24,n.ledEmissive,r,s+3.39,-6.2,0,!1,!1)}function _g(i,e,t,n){const s=i.yMin,r=i.xMax-i.xMin,o=r>=5?3:2,a=(r-.4)/o;for(let l=0;l<o;l++){const c=i.xMin+.2+a*(l+.5);l>0&&e.addBox("wcPart",.05,2,1.8,n.whitePlastic,i.xMin+.2+a*l,s+1.05,-8.9,0,!0,!0),e.addBox("wcDoor",a-.12,1.95,.05,t.metalLocker,c,s+1.02,-8,0,!0,!0),e.addBox("wcBowl",.38,.42,.52,n.porcelain,c,s+.21,-9.45,0,!0,!1),e.addBox("wcTank",.38,.45,.18,n.porcelain,c,s+.65,-9.75,0,!1,!1)}e.addBox("sinkCounter",.58,.82,2.4,n.whitePlastic,i.xMin+.34,s+.41,-5.4,0,!0,!0),e.addBox("mirror",.03,.95,2.1,t.glassCurtain,i.xMin+.08,s+1.48,-5.4,0,!1,!1);for(const l of[-6,-4.8])e.addBox("sinkBasin",.38,.08,.44,n.porcelain,i.xMin+.36,s+.85,l,0,!1,!1);e.addBox("ledBar",1.2,.05,.2,n.ledEmissive,(i.xMin+i.xMax)*.5,s+3.38,-6,0,!1,!1)}function xg(i,e,t,n,s){const r=i==="REZ"||i==="R1"?-4:-24;for(let o=r+2;o<=22;o+=5)t.addBox("alleyLed",1.8,.04,.26,s.ledEmissive,o,e+3.4,0,0,!1,!1);for(const o of[4.6,21.1])t.addBox("fireBox",.28,.62,.14,s.fireRed,o,e+1.35,-1.88,0,!1,!1);if(i!=="REZ"){const o=i==="R1"?[{x:4.1,z:1.78},{x:14.1,z:1.78}]:[{x:-14.5,z:1.78},{x:-4.5,z:1.78},{x:4.5,z:1.78},{x:14.5,z:1.78}];for(const a of o)t.addBox("lockerBank",1.35,1.8,.34,n.metalLocker,a.x,e+.9,a.z,0,!0,!0)}}function vg(i,e,t){pe(i,new W(2.6,1.2,.9),e.metalLocker,6.8,15.24,-9.2),pe(i,new W(1.4,.24,1.4),t.darkSteel,6.8,14.76,-5)}function Mg(i){const e=new st;e.name="interiors-root";const t={REZ:new st,R1:new st,R2:new st,R3:new st,ROOF:new st};for(const[r,o]of Object.entries(t))o.name=`interiors-${r}`,e.add(o);const n=ug(),s={REZ:new ur,R1:new ur,R2:new ur,R3:new ur};hg(t.REZ,i,n),dg(t.REZ,i,n),fg(t.REZ,i,n),pg(t.REZ,i,n);for(const r of yr){const o=t[r.floor],a=s[r.floor];!o||!a||(r.category==="classroom"?mg(r,o,a,i,n):r.category==="staff"?gg(r,a,i,n):r.category==="restroom"&&_g(r,a,i,n))}for(const r of rs)xg(r.id,r.floorY,s[r.id],i,n),s[r.id].flushInto(t[r.id]);return vg(t.ROOF,i,n),{group:e,floorGroups:t}}const Bc=605,mi=i=>Math.round(i*Bc),Gi=(i,e)=>e.map(t=>({key:t.key,label:t.label,usd:t.usd,xof:mi(t.usd),pct:Number((t.usd/i*100).toFixed(1)),notes:t.notes})),yg={currencyRates:{usdToXof:Bc,rateDateNote:"Taux budgétaire 2025–2026 : 1 USD = 605 XOF (FCFA), basé sur la fourchette marché 570–610 XOF/USD (ancrage EUR fixe : 1 EUR = 655,957 XOF)."},projectMetrics:{plotAreaM2:1500,footprintM2:1e3,grossFloorAreaM2:4e3,structuralSlabAreaM2:3600,gymAreaM2:400,classroomsCount:23,estimatedStudentCapacity:920},scenarios:[{id:"eco",name:"Économique",badge:"Base Import",description:"Structure acier Q355B + treillis 20m + bacs collaborants importés (20×40'HQ), enveloppe mixte avec maçonnerie locale en agglos à Bamako, fenêtres simple vitrage et MEP de base (sans autonomie solaire).",totalUSD:128e4,totalXOF:mi(128e4),costPerM2USD:320,breakdown:Gi(128e4,[{key:"fob_prefab",label:"Kit Acier Q355B + Bac Collaborant (FOB Chine)",usd:38e4,notes:"235 t acier Q355B (ossature R+3 + treillis Warren 20m), 32 t bac acier galvanisé Z275, toiture tôle/PU basique (~95 $/m² GFA)."},{key:"logistics",label:"Fret Maritime + Transport Routier Dakar/Abidjan → Bamako",usd:158e3,notes:"20 conteneurs 40'HQ × 7 900 $ (4 650 $ fret Qingdao/Shanghai + 3 250 $ transit portuaire, corridor TRIE et acheminement Bamako)."},{key:"customs",label:"Douanes Mali, Transit & Dédouanement",usd:86e3,notes:"Hypothèse optimisation HS 7308/9406 + exonération partielle (~16 % effectif sur CIF). Sans agrément Code des Investissements, prévoir jusqu'à ~44 % sur HS 9406."},{key:"civil_works",label:"Génie Civil Bamako, Maçonnerie Locale & Montage Grue",usd:46e4,notes:"Fondations béton armé sur latérite/argile, dalle RDC + 2 600 m² chape béton sur bac acier, murs locaux en agglos + enduit/peinture, grue mobile 45t."},{key:"mep_water",label:"MEP Standard, Sanitaires (4 niveaux) & Forage + Château d'eau",usd:11e4,notes:"Plomberie, assainissement/fosse septique, électricité TGBT + brasseurs d'air, forage 60m + réservoir 10 m³, raccordement EDM."},{key:"soft_contingency",label:"Études Géotechniques, Bureau de Contrôle & Aléas (6 %)",usd:86e3,notes:"Sondages sol, visa bureau de contrôle (Securitas/Veritas), permis de construire et provision pour imprévus."}])},{id:"standard",name:"Standard Recommandé",badge:"Rockwool + Composite Deck",description:"Système complet recommandé pour le climat sahélien : ossature Q355B, dalles mixtes acier-béton acoustiques, panneaux sandwich Laine de Roche A1 (75–100 mm), brise-soleil alu, vitrage Low-E et kit solaire hybride de secours 30 kWp.",totalUSD:16e5,totalXOF:mi(16e5),costPerM2USD:400,breakdown:Gi(16e5,[{key:"fob_prefab",label:"Kit Institutionnel Complet Q355B + Rockwool A1 (FOB Chine)",usd:62e4,notes:"235 t Q355B + 32 t bac Z275 + 4 200 m² panneaux Laine de Roche 75–100 mm incombustibles A1, double vitrage Low-E, brise-soleil aluminium et portes coupe-feu (~155 $/m² GFA)."},{key:"logistics",label:"Fret Maritime + Transport Routier Dakar/Abidjan → Bamako",usd:189600,notes:"24 conteneurs 40'HQ × 7 900 $ (4 650 $ fret maritime + 3 250 $ THC, TRIE, dépotage/convoyage vers Bamako)."},{key:"customs",label:"Douanes Mali & Transit (Sous Agrément Éducatif / Code Inv.)",usd:89400,notes:"Exonération DD (20 %) et TVA (18 %) ciblée via Code des Investissements (Loi 2012-016) / Convention Éducative : ~11 % effectif sur CIF (RS 1 %, PCS/AES, frais transitaire)."},{key:"civil_works",label:"Fondations R+3, Dalles Béton Collaborantes & Montage Grue",usd:395e3,notes:"Radier/semelles BA renforcées sous appuis des treillis 20m, 3 600 m² béton structurel + treillis soudé, voirie parking/boucle bus, levage grue mobile 45–50t."},{key:"mep_solar",label:"MEP Complet, Forage + Solaire Hybride Secours (30 kWp)",usd:196e3,notes:"Électricité, sécurité incendie/RIA, sanitaires 4 niveaux, forage + château d'eau, splits Inverter Admin/Biblio + solaire hybride 30 kWp / 45 kWh LiFePO4 (continuité délestages EDM)."},{key:"soft_contingency",label:"Ingénierie, Supervision Chinoise/Locale & Aléas (7 %)",usd:11e4,notes:"Étude géotechnique, contrôle technique, 2 superviseurs montage usine Chine (6 semaines) et provision de réserve."}])},{id:"premium",name:"Clé-en-Main + Solaire",badge:"Autonome & Équipé",description:"École 100 % opérationnelle dès le premier jour : isolation Rockwool haute densité 100 mm, plafonds acoustiques, climatisation complète, centrale solaire autonome 80 kWp + 160 kWh LiFePO4 et mobilier complet pour 920 élèves.",totalUSD:2e6,totalXOF:mi(2e6),costPerM2USD:500,breakdown:Gi(2e6,[{key:"fob_prefab",label:"Kit Clé-en-Main + Plafonds Acoustiques + Mobilier 920 Élèves",usd:78e4,notes:"Spécification Standard + panneaux 100 mm haute densité, faux-plafonds acoustiques, revêtement sportif salle 400 m², 920 tables-bancs, bureaux admin, tableaux et équipements (~195 $/m²)."},{key:"logistics",label:"Fret Maritime + Transport Routier Dakar/Abidjan → Bamako",usd:205400,notes:"26 conteneurs 40'HQ × 7 900 $ incluant 2 conteneurs dédiés mobilier scolaire, sol sportif et équipements solaires."},{key:"customs",label:"Douanes Mali & Transit (Mix Exonéré + Mobilier/Équipements)",usd:114600,notes:"Exonération structure/solaire via Code des Investissements + droits applicables sur mobilier et finitions non exonérées."},{key:"civil_works",label:"Génie Civil Renforcé, Aménagements Extérieurs & Montage",usd:42e4,notes:"Fondations renforcées, dalles collaborantes + chapes époxy/carrelage, pavage bi-accès RUE 1 / RUE 2, clôtures mitoyennes VOISIN et montage complet."},{key:"solar_autonomous",label:"Centrale Solaire Autonome 80 kWp + 160 kWh LiFePO4 Climatisée",usd:155e3,notes:"Panneaux N-Type en toiture (ombrière thermique passive), onduleurs triphasés 80 kW, armoires batteries LiFePO4 160 kWh en local climatisé (autonomie totale hors EDM)."},{key:"mep_fitout",label:"MEP Avancé, Climatisation Inverter 23 Salles & Sécurité",usd:185e3,notes:"Climatisation splits Inverter haute efficacité + brasseurs, vidéosurveillance, contrôle d'accès, réseau informatique et traitement d'eau potable."},{key:"soft_contingency",label:"Maîtrise d'Œuvre EPC, Contrôle Technique & Aléas (7 %)",usd:14e4,notes:"Pilotage OPC complet, géotechnique, certification incendie/ERP et marge de sécurité budgétaire."}])}],containerLogistics:{containers40HQ:24,estimatedSteelTons:267,estimatedPanelM2:4200,route:"Qingdao / Shanghai → Port de Dakar (ou Abidjan) → Corridor TRIE → Bamako",oceanFreightPerContainerUSD:4650,overlandTruckingPerContainerUSD:3250,totalLogisticsUSD:189600,leadTimeWeeks:10},engineeringAdvisories:[{title:"Treillis de transfert portée 20m sur la Salle de Sport (R2 & R3 au-dessus)",severity:"critical",detail:"La salle de sport de 400 m² (20m × 20m, double hauteur REZ+R1) supporte directement les salles de classe R2 et R3 au-dessus. Spécifier des treillis de transfert Warren en acier Q355B (hauteur d'âme ~1,80–2,20 m intégrée dans la structure R2 ou en retombée haute), avec contre-flèche calculée, boulons précontraints 10.9S et contrôle de flèche L/400 sous charge scolaire (3,5–4,0 kN/m²). Les tronçons >11,8m doivent être éclissés pour tenir en conteneur 40'HQ."},{title:"Confort thermique sahélien : Laine de Roche A1 obligatoire (proscrire l'EPS)",severity:"critical",detail:"À Bamako (>42 °C en saison chaude), interdire les panneaux EPS (polystyrène) : hautement inflammables (non conformes ERP scolaire) et dégradés par la chaleur. Imposer des panneaux sandwich Laine de Roche 75–100 mm (classe feu A1, densité ≥100 kg/m³) couplés aux brise-soleil aluminium extérieurs sur façades RUE, vitrage double Low-E, ventilation traversante vers l'allée centrale et panneaux solaires en sur-toiture créant un ombrage ventilé."},{title:"Isolation acoustique & vibratoire entre classes et Salle de Sport",severity:"high",detail:"Un plancher sec en acier ou tôle seule transmettrait les bruits d'impact et résonnerait comme un tambour au-dessus de la salle de sport. La dalle collaborante (bac acier galvanisé 1,0 mm + goujons connecteurs + 10–12 cm de béton coulé à Bamako avec treillis soudé) est indispensable pour atteindre ΔLw / STC ≥ 52 dB, coupler le diaphragme parasismique/vent et absorber les vibrations des étages R2/R3."},{title:"Protection anticorrosion & étanchéité mousson sahélienne",severity:"high",detail:"Pour l'hivernage (juin–septembre, pluies battantes) et l'harmattan abrasif : exiger galvanisation Z275 g/m² sur bacs collaborants et pannes C/Z, grenaillage Sa 2.5 + primaire époxy riche en zinc + finition polyuréthane sur l'ossature H-beam, toiture à joints debouts/recouvrements munis de joints EPDM + mastic polyuréthane UV, et chéneaux surdimensionnés avec trop-pleins."},{title:"Boucle bi-voirie (RUE 1 / RUE 2) & mitoyenneté VOISIN sur parcelle 1 500 m²",severity:"medium",detail:"Avec 50m × 20m implantés sur 55m × 27m, les marges côté VOISIN (2,5m aux extrémités) imposent des façades coupe-feu REI 120 sans vues directes et des noues/caniveaux empêchant tout ruissellement vers les voisins. Les deux voies longitudinales RUE 1 et RUE 2 permettent une boucle à sens unique vitale : RUE 1 dédiée à l'entrée piétonne/administration et au parking couvert (6–8 véhicules), RUE 2 dédiée à la dépose bus scolaire et à la logistique/secours incendie."}],maliScenarios:[{id:"mali-phase1",name:"Phase 1 Mali (REZ + R1)",badge:"Démarrage Prudent",buildMonths:10,importContainers:"0 × 40'HQ (100 % local)",description:"Construction 100 % locale à Bamako sur les fondations dimensionnées pour R+3 : ouverture immédiate avec ~12 salles de classe (450 élèves), Administration, Bibliothèque et Parking. Les étages R2/R3 et le gymnase sont financés ensuite par les écolages.",totalUSD:75e4,totalXOF:mi(75e4),costPerM2USD:375,highlights:["Déblocage bancaire facile en FCFA par tranches d'avancement","Budget initial réduit : permet d'ouvrir rapidement et d'autofinancer R2/R3 par les scolarités","Zéro risque douanier HS 9406 ni attente portuaire Dakar/Abidjan"],breakdown:Gi(75e4,[{key:"gros_oeuvre",label:"Fondations R+3 + Gros Œuvre Béton Armé (REZ + R1 · 2 000 m²)",usd:345e3,notes:"Semelles/radier dimensionnés pour 4 niveaux dès le départ, poteaux/poutres 350 kg/m³, planchers hourdis 16+4 et murs agglos 20/15 cm (~104 000 FCFA/m²)."},{key:"second_oeuvre",label:"Second Œuvre, Enduits, Carrelage Terrazzo & Menuiseries Alu",usd:205e3,notes:"Enduits double couche, carrelage granito anti-abrasion, menuiseries aluminium locales vitrées, peinture lessivable et étanchéité provisoire dalle R1."},{key:"mep_water",label:"Électricité, Plomberie, Forage + Château d'Eau & Solaire 15 kWp",usd:115e3,notes:"Sanitaires RDC + R1, fosse septique dimensionnée 920 élèves, forage 60 m, brasseurs d'air et kit solaire hybride de continuité."},{key:"vrd_soft",label:"Clôtures VOISIN, Aménagement RUE 1/2, BET & Aléas (11 %)",usd:85e3,notes:"Étude géotechnique Bamako, plans BET R+3, visa bureau de contrôle, murs mitoyens et réserve chantier."}])},{id:"mali-hybrid",name:"Hybride Mali Recommandé (R+3 + Gym Acier)",badge:"Meilleur Rapport Coût / Risque",buildMonths:14,importContainers:"5 × 40'HQ (Treillis gymnase uniquement)",description:"Le meilleur des deux mondes : tout le R+3 (23 classes, admin, parkings, dalles hourdis) est bâti en béton armé local à Bamako, et seuls les 4 treillis acier de 20 m + couverture du gymnase sont importés (~5 conteneurs). Garde exactement le plan 3D.",totalUSD:118e4,totalXOF:mi(118e4),costPerM2USD:295,highlights:["~$420 000 (254 M FCFA) moins cher que le tout-préfabriqué Chine ($1.60M)","Réduit l'importation de 24 à 5 conteneurs (risque douane divisé par 5)","Fraîcheur thermique sahélienne et acoustique supérieures grâce aux murs 20 cm + hourdis"],breakdown:Gi(118e4,[{key:"gros_oeuvre_ba",label:"Fondations & Gros Œuvre Béton Armé Local (3 600 m² dalles)",usd:47e4,notes:"Béton 350 kg/m³ (ciment ~85k FCFA/t, fer HA FeE500 ~500k FCFA/t), planchers hourdis 16+4 sur classes, murs agglos 20/15 cm (~79 000 FCFA/m² sur 3 600 m²)."},{key:"gym_steel_kit",label:"Kit Acier Importé Gymnase 20 m (5 × 40'HQ tout compris)",usd:115e3,notes:"4 treillis Warren Q355B éclissés + bac collaborant gymnase + transport Dakar/Bamako + droits HS 7308 (~10–20 %) + montage grue."},{key:"finitions",label:"Enduits, Carrelage Terrazzo, Menuiserie Alu & Brise-Soleil",usd:265e3,notes:"Finitions complètes des 23 salles, Allée Centrale, Administration, Bibliothèque, parquet/sol sportif gymnase et façades ventilées."},{key:"mep_solar",label:"MEP Complet 4 Niveaux, Forage + Solaire Hybride 30 kWp",usd:175e3,notes:"Plomberie, sanitaires 4 niveaux, sécurité incendie ERP, climatisation Admin/Biblio/Labo, brasseurs et centrale solaire secours 30 kWp / 45 kWh."},{key:"vrd_engineering",label:"VRD Bi-Voirie RUE 1/2, Murs VOISIN, BET & Aléas (13 %)",usd:155e3,notes:"Géotechnique Bamako, ingénierie béton/acier, contrôle technique (Veritas/Securitas), murs mitoyens, pavage accès bus et imprévus."}])},{id:"mali-concrete",name:"100 % Béton Local (Gym en Toiture R2/R3)",badge:"Zéro Importation",buildMonths:16,importContainers:"0 × 40'HQ (Matériaux Bamako)",description:"Variante 100 % locale sans aucun conteneur : classes en bas et sur niveaux intermédiaires, ou gymnase couvert par charpente légère locale en dernier niveau pour supprimer les lourdes poutres de transfert sous classes.",totalUSD:128e4,totalXOF:mi(128e4),costPerM2USD:320,highlights:["100 % finançable en FCFA sans lettre de crédit ni devise étrangère","Entretien et modifications faciles par n'importe quel maçon local pendant 50 ans","Compatible à 100 % avec le financement progressif des banques maliennes"],breakdown:Gi(128e4,[{key:"gros_oeuvre_full",label:"Gros Œuvre Béton Armé Complet R+3 (Poutres Longues Incluses)",usd:615e3,notes:"Structure BA complète incluant ferraillage renforcé / poutres de grande portée et coffrages lourds à Bamako."},{key:"second_oeuvre_full",label:"Second Œuvre Complet, Carrelage, Alu & Étanchéité Toiture",usd:315e3,notes:"Cloisons, enduits, terrazzo, menuiseries vitrées, garde-corps, peintures et étanchéité bicouche toiture terrasse."},{key:"mep_solar_full",label:"MEP 4 Niveaux, Sécurité ERP, Forage & Solaire 30 kWp",usd:19e4,notes:"Réseaux complets eau/élec, forage, splits bureaux, ventilation salles et secours photovoltaïque."},{key:"vrd_soft_full",label:"VRD Parcelle 1 500 m², Contrôle BET & Aléas (12,5 %)",usd:16e4,notes:"Pavage parvis/parking, murs VOISIN, études sols/structures, bureau de contrôle et marge d'aléas matériaux."}])}],bamakoUnitRates:[{item:"Gros œuvre BA R+3 (ciment 350 kg/m³)",rateXOF:"95 000 – 130 000 FCFA / m²",rateUSD:"$157 – $215 / m²"},{item:"Clé-en-main école R+3 standard",rateXOF:"220 000 – 310 000 FCFA / m²",rateUSD:"$364 – $512 / m²"},{item:"Ciment CEM II 42,5 (Bamako)",rateXOF:"75 000 – 95 000 FCFA / tonne",rateUSD:"$124 – $157 / t"},{item:"Acier HA FeE500 (fer à béton)",rateXOF:"450 000 – 550 000 FCFA / tonne",rateUSD:"$744 – $909 / t"}],comparisonMatrix:[{criterion:"Coût total estimé (4 000 m²)",maliHybrid:"$1 180 000 (714 M FCFA)",maliConcrete:"$1 280 000 (774 M FCFA)",chinaPrefab:"$1 600 000 exo* ($1.87M sans exo)"},{criterion:"Délai de chantier",maliHybrid:"13 – 15 mois",maliConcrete:"15 – 18 mois",chinaPrefab:"8 – 10 mois (1 rentrée gagnée)"},{criterion:"Risque douanier & portuaire",maliHybrid:"Très faible (5 conteneurs acier)",maliConcrete:"Zéro (0 conteneur)",chinaPrefab:"Élevé (24 ct · ~44 % si pas d'exo)"},{criterion:"Accord banques maliennes",maliHybrid:"Élevé (déblocages par tranches)",maliConcrete:"Très élevé (standard bancaire)",chinaPrefab:"Difficile (80 % payé avant arrivée)"},{criterion:"Confort 42 °C & acoustique",maliHybrid:"Excellent (inertie murs 20 cm + hourdis)",maliConcrete:"Excellent (masse thermique maximale)",chinaPrefab:"Bon si Rockwool + dalle béton"},{criterion:"Possibilité de phaser",maliHybrid:"Facile (REZ+R1 d'abord possible)",maliConcrete:"Très facile (étage par étage)",chinaPrefab:"Difficile (lot structure commandé d'un bloc)"}],financingPlan:{title:"Guide de Financement Scolaire au Mali (Banques & Garanties)",defaults:{budgetUSD:118e4,downPct:25,annualRatePct:12,termYears:10,tuitionPerStudentUSD:660,netMarginPct:35},presets:[{id:"p-phase1",label:"Phase 1 Mali ($750k)",budgetUSD:75e4},{id:"p-hybrid",label:"Hybride Mali ($1.18M) ⭐",budgetUSD:118e4},{id:"p-concrete",label:"100 % Béton Mali ($1.28M)",budgetUSD:128e4},{id:"p-prefab",label:"Préfab Chine ($1.60M)",budgetUSD:16e5}],requirements:[{label:"Titre Foncier (TF) définitif",detail:"Indispensable pour l'hypothèque bancaire ; les Permis d'Occuper ou Lettres d'Attribution doivent être convertis en TF au préalable."},{label:"Apport personnel (20 % – 30 %)",detail:"Les banques maliennes financent généralement jusqu'à 70 %–80 % du projet sous réserve de garanties immobilières suffisantes."},{label:"Structure OHADA & Bilans SYSCOHADA",detail:"Une séparation SCI foncière / SARL école et 2 à 3 bilans certifiés avec Quitus Fiscal facilitent l'accès aux plafonds élevés."},{label:"Domiciliation & Différé (12–18 mois)",detail:"Domicilier les frais de scolarité à la banque prêteuse et demander un différé d'amortissement couvrant le chantier + la 1re rentrée."}],banks:[{name:"BDM-SA / BMS-SA / BOA-Mali / Ecobank / Coris / BNDA",role:"Crédits d'investissement 7–10 ans (~10 %–13 %/an), hypothèque sur Titre Foncier + domiciliation des flux scolaires."},{name:"FGSP S.A. (Mali) & FAGACE (Régional)",role:"Fonds de garantie couvrant 50 %–70 % du risque de crédit pour compléter les garanties réelles."},{name:"BOAD / Proparco / IFC / EduFinance",role:"Lignes de refinancement éducation via banques partenaires, particulièrement adaptées aux phases d'extension."},{name:"API-Mali (Code des Investissements)",role:"Exonération possible de DD (20 %) et TVA (18 %) sur équipements importés éligibles (crucial en option Préfab Chine)."}],roadmapSteps:[{window:"Phase 1",title:"Sécurisation Foncière (TF) & Structure Juridique OHADA",detail:"Vérifier le Titre Foncier définitif de la parcelle de 1 500 m², immatriculer la société porteuse et ouvrir un compte bancaire dédié au Mali."},{window:"Phase 2",title:"Études Géotechniques, Plans BET & Autorisation Éducation",detail:"Réaliser les sondages de sol, valider les plans structurels R+3 (et treillis 20 m du gymnase) et déposer le dossier d'autorisation scolaire."},{window:"Phase 3",title:"Montage Dossier Bancaire, Garantie FGSP & Exonération",detail:"Présenter le business plan (capacité ~920 élèves), solliciter la garantie FGSP/FAGACE et négocier un différé d'amortissement de 12–18 mois."},{window:"Phase 4",title:"Exécution Chantier & Ouverture Rentrée Scolaire",detail:"Piloter les déblocages par tranches d'avancement (option Mali) ou l'expédition conteneurs (option Préfab) jusqu'à la réception technique."}]}},Yl={type:"change"},Ea={type:"start"},kc={type:"end"},hr=new ha,$l=new Jn,Sg=Math.cos(70*Bn.DEG2RAD),Ct=new D,Yt=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uo=1e-6;class bg extends G0{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new ii,this._lastTargetPosition=new D,this._quat=new ii().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zl,this._sphericalDelta=new zl,this._scale=1,this._panOffset=new D,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new D,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wg.bind(this),this._onPointerDown=Eg.bind(this),this._onPointerUp=Tg.bind(this),this._onContextMenu=Ig.bind(this),this._onMouseWheel=Cg.bind(this),this._onKeyDown=Pg.bind(this),this._onTouchStart=Lg.bind(this),this._onTouchMove=Dg.bind(this),this._onMouseDown=Ag.bind(this),this._onMouseMove=Rg.bind(this),this._interceptControlDown=Ug.bind(this),this._interceptControlUp=Ng.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yl),this.update(),this.state=gt.NONE}update(e=null){const t=this.object.position;Ct.copy(t).sub(this.target),Ct.applyQuaternion(this._quat),this._spherical.setFromVector3(Ct),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yt:n>Math.PI&&(n-=Yt),s<-Math.PI?s+=Yt:s>Math.PI&&(s-=Yt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ct.setFromSpherical(this._spherical),Ct.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ct),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ct.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ct.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(hr.origin.copy(this.object.position),hr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hr.direction))<Sg?this.object.lookAt(this.target):($l.setFromNormalAndCoplanarPoint(this.object.up,this.target),hr.intersectPlane($l,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uo||this._lastTargetPosition.distanceToSquared(this.target)>uo?(this.dispatchEvent(Yl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yt/60*this.autoRotateSpeed*e:Yt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ct.setFromMatrixColumn(t,0),Ct.multiplyScalar(-e),this._panOffset.add(Ct)}_panUp(e,t){this.screenSpacePanning===!0?Ct.setFromMatrixColumn(t,1):(Ct.setFromMatrixColumn(t,0),Ct.crossVectors(this.object.up,Ct)),Ct.multiplyScalar(e),this._panOffset.add(Ct)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ct.copy(s).sub(this.target);let r=Ct.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Yt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Yt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Yt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Yt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Eg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function wg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Tg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kc),this.state=gt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ag(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case $i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case $i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Ea)}function Rg(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Cg(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(Ea),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(kc))}function Pg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Lg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Ea)}function Dg(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function Ig(i){this.enabled!==!1&&i.preventDefault()}function Ug(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ng(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const gn=1.65,Fg=.35,Og=1.75,Bg=4.6,kg=1.85,Zl=.0032,jl=.0022,Kn=Math.PI*.46;function zg(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}class Hg{constructor({camera:e,domElement:t,rooms:n=[],floorLevels:s=[],colliders:r=[],stairs:o=[],initialMode:a="orbit",onModeChange:l=null}){this.camera=e,this.domElement=t,this.rooms=n,this.floorLevels=s,this.colliders=r,this.stairs=o,this.onModeChange=l,this.mode=a,this.yaw=0,this.pitch=0,this.playerPos=new D(0,gn,14.2),this.footY=0,this.floorIndex=0,this.inputPaused=!1,this.keys=new Set,this.virtualMove={forward:0,strafe:0},this.isDragging=!1,this.lastPointer={x:0,y:0},this.transition=null,this.orbitControls=new bg(e,t),this.orbitControls.enableDamping=!0,this.orbitControls.dampingFactor=.08,this.orbitControls.maxPolarAngle=Math.PI*.495,this.orbitControls.minDistance=2,this.orbitControls.maxDistance=120,this.orbitControls.target.set(0,6.8,0),this.orbitControls.enabled=a==="orbit",this._bindEvents()}setColliders(e){this.colliders=Array.isArray(e)?e:[]}setStairs(e){this.stairs=Array.isArray(e)?e:[]}setInputPaused(e){this.inputPaused=!!e,this.inputPaused&&(this.keys.clear(),this.virtualMove.forward=0,this.virtualMove.strafe=0,this.isDragging=!1)}setVirtualMove(e,t){this.virtualMove.forward=Math.max(-1,Math.min(1,e)),this.virtualMove.strafe=Math.max(-1,Math.min(1,t))}requestPointerLock(){if(this.mode!=="walk"&&this.setMode("walk"),this.domElement.requestPointerLock)try{this.domElement.requestPointerLock()}catch{}}exitPointerLock(){document.pointerLockElement===this.domElement&&document.exitPointerLock&&document.exitPointerLock()}setMode(e){if(!(e!=="walk"&&e!=="orbit")&&this.mode!==e){if(this.transition=null,this.mode=e,e==="orbit"){this.exitPointerLock(),this.orbitControls.enabled=!0;const t=new D(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),n=this.camera.position.clone().addScaledVector(t,10);n.y=Math.max(0,n.y),this.orbitControls.target.copy(n),this.orbitControls.update()}else{this.orbitControls.enabled=!1;const t=this.camera.position;if(Math.abs(t.x)>25.4||Math.abs(t.z)>10.4||t.y>15)this.floorIndex=0,this.footY=0,this.playerPos.set(0,gn,14.2),this._setLookAt(this.playerPos,new D(0,gn,0));else{this.playerPos.copy(t);const s=this._nearestFloorIndex(this.playerPos.y-gn);this.floorIndex=s,this.footY=this._getFloorY(s),this.playerPos.y=this.footY+gn,this._syncYawPitchFromCamera()}this._applyWalkCamera()}this.onModeChange&&this.onModeChange(this.mode)}}stepFloor(e){if(!this.floorLevels.length)return;const t=Math.max(0,Math.min(this.floorLevels.length-1,this.floorIndex+e));t!==this.floorIndex&&(this.floorIndex=t,this.footY=this._getFloorY(t),this.playerPos.y=this.footY+gn,t===1&&this.playerPos.x<-5&&Math.abs(this.playerPos.z)<=10&&(this.playerPos.x=-4,this.playerPos.z=Math.max(-1.8,Math.min(1.8,this.playerPos.z))),this.mode==="walk"&&this._applyWalkCamera())}teleportTo(e,t=!1){if(!e||!e.pos)return;const n=e.mode==="walk"?"walk":"orbit",s=new D(e.pos[0],e.pos[1],e.pos[2]),r=e.target?new D(e.target[0],e.target[1],e.target[2]):new D(0,s.y,0),o=typeof e.floorIndex=="number"&&e.floorIndex>=0?e.floorIndex:this._nearestFloorIndex(s.y-gn);if(t){this.transition=null,this.mode=n,this.orbitControls.enabled=n==="orbit",this.camera.position.copy(s),n==="orbit"?(this.orbitControls.target.copy(r),this.orbitControls.update()):(this.playerPos.copy(s),this.floorIndex=o,this.footY=this._getFloorY(o),this.playerPos.y=this.footY+gn,this._setLookAt(s,r),this._applyWalkCamera()),this.onModeChange&&this.onModeChange(this.mode);return}n==="orbit"&&this.exitPointerLock();const a=this.camera.position.clone(),l=this.mode==="orbit"?this.orbitControls.target.clone():this.camera.position.clone().add(new D(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)).multiplyScalar(10));this.orbitControls.enabled=!1,this.transition={elapsed:0,duration:.65,startPos:a,startTarget:l,destPos:s,destTarget:r,destMode:n,destFloorIdx:o}}update(e){const t=Math.min(e,.08);if(this.transition){this.transition.elapsed+=t;const n=Math.min(1,this.transition.elapsed/this.transition.duration),s=zg(n),r=new D().lerpVectors(this.transition.startPos,this.transition.destPos,s),o=new D().lerpVectors(this.transition.startTarget,this.transition.destTarget,s);if(this.camera.position.copy(r),this.camera.lookAt(o),n>=1){const a=this.transition;this.transition=null,this.mode=a.destMode,a.destMode==="orbit"?(this.orbitControls.enabled=!0,this.orbitControls.target.copy(a.destTarget),this.orbitControls.update()):(this.orbitControls.enabled=!1,this.playerPos.copy(a.destPos),this.floorIndex=a.destFloorIdx,this.footY=this._getFloorY(a.destFloorIdx),this.playerPos.y=this.footY+gn,this._setLookAt(a.destPos,a.destTarget),this._applyWalkCamera()),this.onModeChange&&this.onModeChange(this.mode)}return}if(this.mode==="orbit"){this.orbitControls.update();return}this._updateWalkMovement(t),this._applyWalkCamera()}getPlayerState(){const e=this.mode==="walk"?this.playerPos:this.camera.position,t=this.mode==="walk"?this.footY:Math.max(0,e.y-gn),n=this.mode==="walk"?this.floorIndex:this._nearestFloorIndex(t),s=this.floorLevels[n]||{id:"REZ",label:"REZ"},r=this._findRoomAt(e.x,e.z,s.id);let o=this.yaw;if(this.mode==="orbit"){const a=new D;this.camera.getWorldDirection(a),o=Math.atan2(-a.x,-a.z)}return{x:e.x,y:e.y,z:e.z,footY:t,yaw:o,pitch:this.pitch,mode:this.mode,floorId:s.id,floorLabel:s.label,floorIndex:n,currentRoom:r,isPointerLocked:document.pointerLockElement===this.domElement}}dispose(){this._unbindEvents(),this.orbitControls.dispose()}_updateWalkMovement(e){if(this.inputPaused)return;let t=this.virtualMove.forward,n=this.virtualMove.strafe;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),Math.abs(t)<.001&&Math.abs(n)<.001)return;const s=new D(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),r=new D(Math.cos(this.yaw),0,-Math.sin(this.yaw)),o=new D().addScaledVector(s,t).addScaledVector(r,n);o.lengthSq()>1e-6&&o.normalize();const a=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?kg:1,l=Bg*a*e,c=Bn.clamp(this.playerPos.x+o.x*l,-42,42),u=Bn.clamp(this.playerPos.z+o.z*l,-36,36),h=this._getActiveColliders(this.footY);let f=this.playerPos.x;this._collidesAt(c,this.playerPos.z,h)||(f=c);let m=this.playerPos.z;this._collidesAt(f,u,h)||(m=u),this.floorIndex===1&&f<-5&&Math.abs(m)<10&&(Math.abs(m)<=3.65?f=Math.max(f,-6.65):f=Math.max(f,-4.85)),this.playerPos.x=f,this.playerPos.z=m;const g=this._evaluateStairElevation(f,m,this.footY);if(g!==null)this.footY=g,this.floorIndex=this._nearestFloorIndex(this.footY);else{const _=this._nearestFloorIndex(this.footY),p=this._getFloorY(_);Math.abs(this.footY-p)<.75&&(this.footY=p,this.floorIndex=_),(Math.abs(f)>25.4||Math.abs(m)>10.4)&&(this.footY=0,this.floorIndex=0)}this.playerPos.y=this.footY+gn}_getActiveColliders(e){const t=e+.25,n=e+Og-.15,s=[];for(let r=0;r<this.colliders.length;r++){const o=this.colliders[r];o.yMax>t&&o.yMin<n&&s.push(o)}return s}_collidesAt(e,t,n){const s=Fg;for(let r=0;r<n.length;r++){const o=n[r];if(e+s>o.xMin&&e-s<o.xMax&&t+s>o.zMin&&t-s<o.zMax)return!0}return!1}_evaluateStairElevation(e,t,n){let s=null,r=1/0;for(let o=0;o<this.stairs.length;o++){const a=this.stairs[o],l=.15;if(e<a.xMin-l||e>a.xMax+l||t<a.zMin-l||t>a.zMax+l)continue;const c=a.yMin??Math.min(a.yStart??0,a.yEnd??0),u=a.yMax??Math.max(a.yStart??0,a.yEnd??3.6);if(n<c-.9||n>u+.9)continue;let h=null;if(typeof a.evalY=="function")h=a.evalY(e,t);else if(a.dir===0)h=a.yStart??c;else if(a.axis==="x"){const f=Math.max(.01,a.xMax-a.xMin),m=Bn.clamp((e-a.xMin)/f,0,1),g=a.dir===-1?1-m:m,_=a.yStart??c,p=a.yEnd??u;h=_+g*(p-_)}else if(a.axis==="z"){const f=Math.max(.01,a.zMax-a.zMin),m=Bn.clamp((t-a.zMin)/f,0,1),g=a.dir===-1?1-m:m,_=a.yStart??c,p=a.yEnd??u;h=_+g*(p-_)}else h=c;if(h!==null){const f=Math.abs(h-n);f<r&&(r=f,s=h)}}return r<=1.15?s:null}_getFloorY(e){const t=this.floorLevels[e];return t?t.floorY:e*3.6}_nearestFloorIndex(e){if(!this.floorLevels.length)return 0;let t=0,n=1/0;for(let s=0;s<this.floorLevels.length;s++){const r=Math.abs(e-this.floorLevels[s].floorY);r<n&&(n=r,t=s)}return t}_findRoomAt(e,t,n){let s=null;for(let r=0;r<this.rooms.length;r++){const o=this.rooms[r];if(!(o.floor!==n&&!(o.id==="salle-de-sport"&&n==="R1"))&&e>=o.xMin&&e<=o.xMax&&t>=o.zMin&&t<=o.zMax){if(o.category!=="circulation")return o;s=o}}return s||(Math.abs(e)<=27.5&&Math.abs(t)<=14.75?{id:"courtyard",name:"Parvis & Abords Parcelle",label:"Parvis École"}:t>14.75?{id:"rue-1",name:"RUE 1 (Façade Principale)",label:"RUE 1"}:t<-14.75?{id:"rue-2",name:"RUE 2 (Accès Arrière)",label:"RUE 2"}:{id:"site",name:"Site École 1 500 m²",label:"Site 1 500 m²"})}_setLookAt(e,t){const n=t.x-e.x,s=t.y-e.y,r=t.z-e.z;this.yaw=Math.atan2(-n,-r);const o=Math.max(.001,Math.hypot(n,r));this.pitch=Bn.clamp(Math.atan2(s,o),-Kn,Kn)}_syncYawPitchFromCamera(){const e=new D;this.camera.getWorldDirection(e),this.yaw=Math.atan2(-e.x,-e.z);const t=Math.max(.001,Math.hypot(e.x,e.z));this.pitch=Bn.clamp(Math.atan2(e.y,t),-Kn,Kn)}_applyWalkCamera(){this.camera.position.copy(this.playerPos),this.camera.rotation.order="YXZ",this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.camera.rotation.z=0}_bindEvents(){this._onKeyDown=e=>{const t=document.activeElement?.tagName;t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||this.inputPaused||(this.keys.add(e.code),this.mode==="walk"&&(e.code==="KeyE"||e.code==="PageUp"?this.stepFloor(1):e.code==="KeyQ"||e.code==="PageDown"?this.stepFloor(-1):e.code==="KeyL"&&(document.pointerLockElement===this.domElement?this.exitPointerLock():this.requestPointerLock())))},this._onKeyUp=e=>{this.keys.delete(e.code)},this._onBlur=()=>{this.keys.clear(),this.isDragging=!1},this._onPointerDown=e=>{this.mode!=="walk"||this.inputPaused||e.button===0&&(this.isDragging=!0,this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY)},this._onPointerMove=e=>{if(this.mode!=="walk"||this.inputPaused)return;if(document.pointerLockElement===this.domElement){this.yaw-=e.movementX*jl,this.pitch=Bn.clamp(this.pitch-e.movementY*jl,-Kn,Kn);return}if(!this.isDragging)return;const t=e.clientX-this.lastPointer.x,n=e.clientY-this.lastPointer.y;this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY,this.yaw-=t*Zl,this.pitch=Bn.clamp(this.pitch-n*Zl,-Kn,Kn)},this._onPointerUp=()=>{this.isDragging=!1},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",this._onBlur),this.domElement.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp)}_unbindEvents(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("blur",this._onBlur),this.domElement.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp)}}function Xe(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $t(i){return"$"+Math.round(Number(i)||0).toLocaleString("en-US")}function Fn(i){return`${((Number(i)||0)/1e6).toFixed(1)} M FCFA`}const Vg={gym:"rgba(230, 126, 53, 0.34)",circulation:"rgba(148, 163, 184, 0.22)",classroom:"rgba(56, 189, 248, 0.25)",admin:"rgba(245, 158, 11, 0.28)",library:"rgba(168, 85, 247, 0.28)",parking:"rgba(100, 116, 139, 0.34)",stair:"rgba(45, 212, 191, 0.30)",restroom:"rgba(99, 102, 241, 0.25)",staff:"rgba(236, 72, 153, 0.24)",balcony:"rgba(251, 191, 36, 0.28)"};function Gg({controller:i,costData:e,materialSpecs:t,maliMaterialSpecs:n,initialBuildSystem:s="mali",rooms:r=[],teleports:o=[],floorLevels:a=[],onFloorCutaway:l,onBuildSystemChange:c,onXRayToggle:u,onTeleport:h}){const f=document.createElement("div");f.className="hud-root";let m=s==="prefab"?"prefab":"mali",g="ALL",_=!1,p=!1,d=o[0]?.id||null,y=e?.scenarios?.[1]?.id||e?.scenarios?.[0]?.id||"standard",M=e?.maliScenarios?.[1]?.id||e?.maliScenarios?.[0]?.id||"mali-hybrid",x=m==="mali"?"mali":"prefab",L=null,T=null,A="";const S={...e?.financingPlan?.defaults||{budgetUSD:118e4,downPct:25,annualRatePct:12,termYears:10,tuitionPerStudentUSD:660,netMarginPct:35}},v=document.createElement("header");v.className="hud-panel hud-topbar",v.innerHTML=`
    <div class="brand-block">
      <div class="brand-badge"></div>
      <div>
        <div class="brand-title">École R+3 — Bamako, Mali (1 500 m²)</div>
        <div class="brand-subtitle" data-el="brand-subtitle"></div>
      </div>
    </div>
    <div class="topbar-controls">
      <div class="seg-group system-group" data-group="build-system" title="Basculer entre construction locale Mali et Préfabriqué Chine">
        <button class="hud-btn ${m==="mali"?"active":""}" data-system="mali">🇲🇱 Béton Mali</button>
        <button class="hud-btn ${m==="prefab"?"active":""}" data-system="prefab">🇨🇳 Préfab Chine</button>
      </div>
      <div class="seg-group" data-group="mode">
        <button class="hud-btn" data-mode="walk">Walk Inside</button>
        <button class="hud-btn active" data-mode="orbit">Orbit</button>
        <button class="hud-btn" data-mode="cutaway">Cutaway</button>
      </div>
      <div class="seg-group" data-group="floor">
        <button class="hud-btn active" data-floor="ALL">All</button>
        <button class="hud-btn" data-floor="R3">R3</button>
        <button class="hud-btn" data-floor="R2">R2</button>
        <button class="hud-btn" data-floor="R1">R1</button>
        <button class="hud-btn" data-floor="REZ">REZ</button>
      </div>
      <button class="hud-btn pill" data-action="xray">X-Ray</button>
      <button class="hud-btn pill hide-mobile" data-action="lock-mouse" title="Verrouiller la souris en mode Walk (touche L)">Lock Mouse</button>
      <button class="hud-btn cta" data-action="cost-modal">💰 Coûts &amp; Financement</button>
      <button class="hud-btn pill" data-action="guide" title="Guide rapide d'utilisation">?</button>
    </div>
  `,f.appendChild(v);const R=document.createElement("div");R.className="hud-panel guide-popover hidden",R.innerHTML=`
    <div class="guide-header">
      <div class="guide-title">Guide Rapide — Comment explorer votre projet</div>
      <button class="inspector-close" type="button" data-action="close-guide" title="Fermer">&times;</button>
    </div>
    <ol class="guide-steps">
      <li><strong>Comparer en 3D :</strong> Utilisez <em>🇲🇱 Béton Mali</em> vs <em>🇨🇳 Préfab Chine</em> en haut pour voir les deux façades et matériaux, puis cliquez sur n'importe quel mur/poutre pour voir son prix au Mali.</li>
      <li><strong>Visiter l'intérieur :</strong> Touchez un bouton rapide en bas (<em>Allée Centrale</em>, <em>Salle de sport</em>, <em>Classe S3</em>) ou passez en mode <em>Walk Inside</em> (touches/flèches ou pavé directionnel).</li>
      <li><strong>Voir les étages :</strong> Cliquez sur <em>Cutaway</em> ou <em>R3 / R2 / R1 / REZ</em> pour ouvrir le bâtiment étage par étage, et <em>X-Ray</em> pour voir la charpente et les treillis 20 m.</li>
      <li><strong>Simuler un financement :</strong> Ouvrez <em>💰 Coûts &amp; Financement</em> → onglet <em>🏦 Financement au Mali</em> pour simuler un prêt bancaire selon l'apport et comparer les options.</li>
    </ol>
  `,f.appendChild(R);const z=document.createElement("div");z.className="hud-bottom";const B=document.createElement("div");B.className="hud-bottom-left";const I=document.createElement("div");I.className="hud-panel inspector-card hidden",I.innerHTML=`
    <div class="inspector-header">
      <div>
        <div class="inspector-kicker" data-el="insp-kicker">Inspecteur Matériau</div>
        <div class="inspector-title" data-el="insp-name"></div>
      </div>
      <button class="inspector-close" type="button" title="Fermer">&times;</button>
    </div>
    <div class="inspector-row"><strong>Spécification :</strong> <span data-el="insp-spec"></span></div>
    <div class="inspector-row"><strong>Dimensions :</strong> <span data-el="insp-dim"></span></div>
    <div class="inspector-row"><strong>Thermique / Acoustique :</strong> <span data-el="insp-ta"></span></div>
    <div class="inspector-row"><strong>Usage :</strong> <span data-el="insp-usage"></span></div>
    <div class="inspector-cost" data-el="insp-cost"></div>
  `,B.appendChild(I);const N=document.createElement("div");N.className="hud-panel location-card",N.innerHTML=`
    <div class="location-row">
      <span class="floor-tag" data-el="floor-tag">REZ</span>
      <span class="room-name" data-el="room-name">Façade RUE 1</span>
    </div>
    <div class="control-hint" data-el="control-hint">
      Orbit : Glisser pour pivoter · Molette pour zoomer · Clic court sur un mur/poutre pour inspecter
    </div>
  `,B.appendChild(N);const k=document.createElement("div");k.className="hud-panel walkpad-card",k.innerHTML=`
    <div class="walkpad-grid">
      <div></div>
      <button class="pad-btn" data-move="fwd" title="Avancer (W / ↑)">▲</button>
      <div></div>
      <button class="pad-btn" data-move="left" title="Gauche (A / ←)">◀</button>
      <button class="pad-btn" data-move="back" title="Reculer (S / ↓)">▼</button>
      <button class="pad-btn" data-move="right" title="Droite (D / →)">▶</button>
    </div>
    <div class="walkpad-floors">
      <button class="hud-btn" data-step="1" title="Monter d'un étage (E)">Étage + (E)</button>
      <button class="hud-btn" data-step="-1" title="Descendre d'un étage (Q)">Étage − (Q)</button>
    </div>
  `,B.appendChild(k),z.appendChild(B);const Y=document.createElement("nav");Y.className="hud-panel teleport-bar",Y.setAttribute("aria-label","Points de vue rapides"),o.forEach(ge=>{const fe=document.createElement("button");fe.className="teleport-btn"+(ge.id===d?" active":""),fe.dataset.teleportId=ge.id,fe.title=ge.description||ge.label,fe.textContent=ge.label,Y.appendChild(fe)}),z.appendChild(Y);const H=document.createElement("div");H.className="hud-panel minimap-card",H.innerHTML=`
    <div class="minimap-header">
      <span>Plan 2D Temps Réel</span>
      <span class="minimap-floor" data-el="mini-floor">REZ (RDC)</span>
    </div>
    <canvas class="minimap-canvas" width="266" height="126"></canvas>
    <div class="minimap-caption">
      <span>RUE 2 (haut) · RUE 1 (bas)</span>
      <span class="minimap-selected" data-el="mini-selected">Clic pièce pour info</span>
    </div>
  `,z.appendChild(H),f.appendChild(z);const j=document.createElement("div");j.className="modal-backdrop hidden",j.innerHTML=`
    <div class="modal-dialog" role="dialog" aria-modal="true" aria-label="Coûts, Comparatif & Financement Mali">
      <div class="modal-header">
        <div>
          <div class="modal-title">Coûts, Comparatif &amp; Plan de Financement — École R+3 Mali</div>
          <div class="modal-subtitle" data-el="modal-rate-note"></div>
        </div>
        <button class="hud-btn pill" data-action="close-modal">Fermer ✕</button>
      </div>
      <div class="modal-tabs" role="tablist">
        <button type="button" class="modal-tab" data-modal-tab="mali">🇲🇱 Option Mali (Recommandée)</button>
        <button type="button" class="modal-tab" data-modal-tab="prefab">🇨🇳 Préfab Chine</button>
        <button type="button" class="modal-tab" data-modal-tab="compare">⚖️ Comparer Mali vs Chine</button>
        <button type="button" class="modal-tab" data-modal-tab="financing">🏦 Financement au Mali</button>
      </div>
      <div class="modal-body" data-el="modal-body"></div>
    </div>
  `,f.appendChild(j),document.body.appendChild(f);const ae=v.querySelector('[data-el="brand-subtitle"]'),q=v.querySelectorAll("[data-system]"),me=v.querySelectorAll("[data-mode]"),Be=v.querySelectorAll("[data-floor]"),Z=v.querySelector('[data-action="xray"]'),ie=v.querySelector('[data-action="lock-mouse"]'),xe=v.querySelector('[data-action="cost-modal"]'),se=v.querySelector('[data-action="guide"]'),Ce=R.querySelector('[data-action="close-guide"]'),ze=N.querySelector('[data-el="floor-tag"]'),Ie=N.querySelector('[data-el="room-name"]'),je=N.querySelector('[data-el="control-hint"]'),K=I.querySelector('[data-el="insp-kicker"]'),re=I.querySelector('[data-el="insp-name"]'),C=I.querySelector('[data-el="insp-spec"]'),Pe=I.querySelector('[data-el="insp-dim"]'),te=I.querySelector('[data-el="insp-ta"]'),de=I.querySelector('[data-el="insp-usage"]'),he=I.querySelector('[data-el="insp-cost"]'),Ve=I.querySelector(".inspector-close"),we=H.querySelector(".minimap-canvas"),E=we.getContext("2d"),b=H.querySelector('[data-el="mini-floor"]'),V=H.querySelector('[data-el="mini-selected"]'),J=j.querySelectorAll("[data-modal-tab]"),ee=j.querySelector('[data-el="modal-body"]'),Q=j.querySelector('[data-el="modal-rate-note"]'),Le=j.querySelector('[data-action="close-modal"]');function Me(){q.forEach(ge=>{ge.classList.toggle("active",ge.dataset.system===m)}),ae&&(ae.textContent=m==="mali"?"Béton Armé Mali + Gymnase Acier · ~$1.18M (714M FCFA) · 13–15 mois":"Acier Préfabriqué Chine Q355B · ~$1.60M (968M FCFA) · 8–9 mois"),L&&!I.classList.contains("hidden")&&lt(L)}Me();function Se(ge){me.forEach(fe=>{const _e=fe.dataset.mode;_e==="cutaway"?fe.classList.toggle("active",p):_e==="orbit"?fe.classList.toggle("active",ge==="orbit"&&!p):fe.classList.toggle("active",ge===_e)})}function Je(ge){g=ge,p=ge!=="ALL",Be.forEach(fe=>{fe.classList.toggle("active",fe.dataset.floor===ge)}),l&&l(ge),Se(i.mode)}function le(){const ge=e?.currencyRates?.usdToXof||605,fe=Math.max(4e5,Number(S.budgetUSD)||118e4),_e=Math.min(60,Math.max(10,Number(S.downPct)||25)),$e=Math.round(fe*(_e/100)),pt=Math.max(0,fe-$e),Ze=(Number(S.annualRatePct)||12)/100/12,Qe=Math.max(12,(Number(S.termYears)||10)*12),Ut=pt===0?0:Ze===0?pt/Qe:pt*(Ze*Math.pow(1+Ze,Qe))/(Math.pow(1+Ze,Qe)-1),ct=Ut*12,kt=(Number(S.tuitionPerStudentUSD)||660)*((Number(S.netMarginPct)||35)/100),xt=Math.ceil(ct/Math.max(100,kt));return{usdToXof:ge,budget:fe,downPct:_e,cashDown:$e,loanUSD:pt,monthlyPaymentUSD:Ut,monthlyPaymentXOF:Ut*ge,annualDebtServiceUSD:ct,studentsNeeded:xt}}function Re(){if(!ee.querySelector('[data-sim-out="loan"]'))return;const fe=le(),_e=($e,pt)=>{const Ze=ee.querySelector(`[data-sim-out="${$e}"]`);Ze&&(Ze.textContent=pt)};_e("budget-val",`${$t(fe.budget)} (${Fn(fe.budget*fe.usdToXof)})`),_e("down-val",`${fe.downPct} % (${$t(fe.cashDown)})`),_e("rate-val",`${Number(S.annualRatePct).toFixed(1)} % / an`),_e("term-val",`${S.termYears} ans`),_e("down-amount",`${$t(fe.cashDown)} · ${Fn(fe.cashDown*fe.usdToXof)}`),_e("loan",`${$t(fe.loanUSD)} · ${Fn(fe.loanUSD*fe.usdToXof)}`),_e("monthly",`${$t(fe.monthlyPaymentUSD)} / mois · ${Fn(fe.monthlyPaymentXOF)}`),_e("annual",`${$t(fe.annualDebtServiceUSD)} / an · ${Fn(fe.annualDebtServiceUSD*fe.usdToXof)}`),_e("students",`~${fe.studentsNeeded} élèves/an (sur 920 places max)`)}function ke(){if(!e)return;Q.textContent=e.currencyRates?.rateDateNote||"",J.forEach(_e=>{_e.classList.toggle("active",_e.dataset.modalTab===x)});const ge=e.projectMetrics||{},fe=`
      <div class="kpi-strip">
        <div class="kpi-box"><div class="kpi-label">Parcelle Totale</div><div class="kpi-value">${(ge.plotAreaM2||1500).toLocaleString("fr-FR")} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Emprise RDC</div><div class="kpi-value">${(ge.footprintM2||1e3).toLocaleString("fr-FR")} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Bâtiment R+3</div><div class="kpi-value">${(ge.grossFloorAreaM2||4e3).toLocaleString("fr-FR")} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Salles de Classe</div><div class="kpi-value">${ge.classroomsCount||23} (+ Gymnase)</div></div>
        <div class="kpi-box"><div class="kpi-label">Capacité Max</div><div class="kpi-value">${ge.estimatedStudentCapacity||920} élèves</div></div>
      </div>
    `;if(x==="mali"){const _e=e.maliScenarios||[],$e=_e.find(Ze=>Ze.id===M)||_e[1]||_e[0],pt=e.bamakoUnitRates||[];ee.innerHTML=`
        ${fe}
        <div class="callout-banner">
          <div>
            <strong>Option construite au Mali (Recommandée pour le financement bancaire) :</strong>
            Le béton armé local + maçonnerie à Bamako coûte <strong>~$300k–$420k de moins</strong> que le tout-préfabriqué chinois, évite les ~44 % de douanes HS 9406 et se débloque facilement par tranches auprès des banques maliennes.
          </div>
          <button type="button" class="hud-btn cta" data-jump-sim="${Xe($e?.totalUSD)}">Simuler ce prêt →</button>
        </div>

        <div>
          <div class="modal-section-title">1. Choix de la Formule Locale Mali (3 Options Claires)</div>
          <div class="tier-tabs">
            ${_e.map(Ze=>`
              <button type="button" class="tier-card ${Ze.id===$e?.id?"active":""}" data-mali-tier-id="${Xe(Ze.id)}">
                <div class="tier-top">
                  <span class="tier-name">${Xe(Ze.name)}</span>
                  <span class="tier-badge">${Xe(Ze.badge)}</span>
                </div>
                <div class="tier-price">${$t(Ze.totalUSD)} <span style="font-size:12px;font-weight:500;color:#94a3b8;">(${Xe(Ze.costPerM2USD)} $/m²)</span></div>
                <div class="tier-xof">${Fn(Ze.totalXOF)} · ~${Xe(Ze.buildMonths)} mois</div>
                <div class="tier-desc">${Xe(Ze.description)}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">2. Pourquoi choisir « ${Xe($e?.name)} »</div>
            <ul class="info-list">
              <li><strong>Importations requises :</strong> ${Xe($e?.importContainers)}</li>
              <li><strong>Délai estimé :</strong> ~${Xe($e?.buildMonths)} mois</li>
              ${($e?.highlights||[]).map(Ze=>`<li>✔ ${Xe(Ze)}</li>`).join("")}
            </ul>
          </div>
          <div class="info-card">
            <div class="modal-section-title">3. Prix Moyens Constatés à Bamako (2025–2026)</div>
            <table class="compare-table">
              <thead><tr><th>Poste Local</th><th>FCFA</th><th>USD</th></tr></thead>
              <tbody>
                ${pt.map(Ze=>`<tr><td>${Xe(Ze.item)}</td><td><strong>${Xe(Ze.rateXOF)}</strong></td><td>${Xe(Ze.rateUSD)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div class="modal-section-title">4. Détail du Budget — ${Xe($e?.name)}</div>
          <div class="breakdown-list">
            ${($e?.breakdown||[]).map(Ze=>`
              <div class="breakdown-item">
                <div class="breakdown-head">
                  <span>${Xe(Ze.label)} (${Xe(Ze.pct)}%)</span>
                  <span class="breakdown-amounts">${$t(Ze.usd)} · ${Fn(Ze.xof)}</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,Number(Ze.pct)||0)}%"></div></div>
                <div class="breakdown-note">${Xe(Ze.notes)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `,ee.querySelectorAll("[data-mali-tier-id]").forEach(Ze=>{Ze.addEventListener("click",()=>{M=Ze.dataset.maliTierId,ke()})})}else if(x==="prefab"){const _e=e.scenarios||[],$e=_e.find(Qe=>Qe.id===y)||_e[0],pt=e.containerLogistics||{},Ze=e.engineeringAdvisories||[];ee.innerHTML=`
        ${fe}
        <div class="callout-banner">
          <div>
            <strong>Option Préfabriqué Chine :</strong> Livre l'école ~6–8 mois plus vite (une rentrée scolaire d'avance), mais exige d'obtenir l'<strong>exonération douanière API-Mali</strong> sinon les droits HS 9406 (+44 %) font grimper la facture à ~$1,87M.
          </div>
          <button type="button" class="hud-btn cta" data-jump-sim="${Xe($e?.totalUSD)}">Simuler ce prêt →</button>
        </div>

        <div>
          <div class="modal-section-title">1. Choix du Scénario Préfabriqué Chine (3 Niveaux)</div>
          <div class="tier-tabs">
            ${_e.map(Qe=>`
              <button type="button" class="tier-card ${Qe.id===$e?.id?"active":""}" data-tier-id="${Xe(Qe.id)}">
                <div class="tier-top">
                  <span class="tier-name">${Xe(Qe.name)}</span>
                  <span class="tier-badge">${Xe(Qe.badge)}</span>
                </div>
                <div class="tier-price">${$t(Qe.totalUSD)} <span style="font-size:12px;font-weight:500;color:#94a3b8;">(${Xe(Qe.costPerM2USD)} $/m²)</span></div>
                <div class="tier-xof">${Fn(Qe.totalXOF)}</div>
                <div class="tier-desc">${Xe(Qe.description)}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <div>
          <div class="modal-section-title">2. Décomposition des Coûts — ${Xe($e?.name)}</div>
          <div class="breakdown-list">
            ${($e?.breakdown||[]).map(Qe=>`
              <div class="breakdown-item">
                <div class="breakdown-head">
                  <span>${Xe(Qe.label)} (${Xe(Qe.pct)}%)</span>
                  <span class="breakdown-amounts">${$t(Qe.usd)} · ${Fn(Qe.xof)}</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,Number(Qe.pct)||0)}%"></div></div>
                <div class="breakdown-note">${Xe(Qe.notes)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">3. Logistique Conteneurs Chine → Bamako</div>
            <ul class="info-list">
              <li><strong>Volume expédié :</strong> ${Xe(pt.containers40HQ)} × conteneurs 40'HQ (~${Xe(pt.estimatedSteelTons)} t acier/bac, ${Xe(pt.estimatedPanelM2)} m² panneaux)</li>
              <li><strong>Corridor :</strong> ${Xe(pt.route)}</li>
              <li><strong>Fret maritime + Route Bamako :</strong> ${$t(pt.oceanFreightPerContainerUSD)} + ${$t(pt.overlandTruckingPerContainerUSD)} / 40'HQ</li>
              <li><strong>Total Logistique (Standard) :</strong> ${$t(pt.totalLogisticsUSD)} · ~${Xe(pt.leadTimeWeeks)} sem. transit</li>
            </ul>
          </div>

          <div class="info-card">
            <div class="modal-section-title">4. Exigences Techniques Climat Mali</div>
            <div class="advisory-list">
              ${Ze.slice(0,3).map(Qe=>`
                  <div class="advisory-card">
                    <div class="advisory-head">
                      <span class="sev-pill ${Qe.severity==="critical"?"sev-critical":Qe.severity==="high"?"sev-high":"sev-medium"}">${Xe(Qe.severity)}</span>
                      <span class="advisory-title">${Xe(Qe.title)}</span>
                    </div>
                    <div class="advisory-detail">${Xe(Qe.detail)}</div>
                  </div>
                `).join("")}
            </div>
          </div>
        </div>
      `,ee.querySelectorAll("[data-tier-id]").forEach(Qe=>{Qe.addEventListener("click",()=>{y=Qe.dataset.tierId,ke()})})}else if(x==="compare"){const _e=e.comparisonMatrix||[];ee.innerHTML=`
        ${fe}
        <div class="info-card">
          <div class="modal-section-title">Tableau Comparatif Direct — Quel système choisir à Bamako ?</div>
          <table class="compare-table compare-matrix">
            <thead>
              <tr>
                <th>Critère Décisif</th>
                <th>🇲🇱 Hybride Mali ⭐ ($1.18M)</th>
                <th>🇲🇱 100 % Béton Mali ($1.28M)</th>
                <th>🇨🇳 Préfab Chine ($1.60M)</th>
              </tr>
            </thead>
            <tbody>
              ${_e.map($e=>`
                <tr>
                  <td><strong>${Xe($e.criterion)}</strong></td>
                  <td class="col-highlight">${Xe($e.maliHybrid)}</td>
                  <td>${Xe($e.maliConcrete)}</td>
                  <td>${Xe($e.chinaPrefab)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div class="matrix-footnote">* Si l'exonération douanière API-Mali (HS 9406) n'est pas obtenue, le Préfab Chine monte à ~$1,87M (+44,3 % droits & TVA sur CIF).</div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">Choisissez 🇲🇱 Hybride Mali (ou Phase 1) si…</div>
            <ul class="info-list">
              <li>✔ Vous souhaitez un <strong>financement bancaire progressif</strong> adapté aux banques maliennes.</li>
              <li>✔ Vous voulez payer les travaux en <strong>FCFA par tranches vérifiées</strong> au fur et à mesure.</li>
              <li>✔ Vous voulez une école fraîche à 42 °C, silencieuse et réparable localement pendant 50 ans.</li>
            </ul>
          </div>
          <div class="info-card">
            <div class="modal-section-title">Choisissez 🇨🇳 Préfab Chine si…</div>
            <ul class="info-list">
              <li>✔ Vous avez déjà sécurisé un <strong>Arrêté d'exonération douanière API-Mali</strong>.</li>
              <li>✔ Ouvrir <strong>10 mois plus tôt</strong> (1 année de scolarité supplémentaire) compense le surcoût de ~$420k.</li>
              <li>✔ Vous disposez de capitaux ou d'un partenaire pour couvrir le paiement avant expédition (LC).</li>
            </ul>
          </div>
        </div>
      `}else if(x==="financing"){const _e=e.financingPlan||{},$e=_e.requirements||[],pt=_e.presets||[],Ze=_e.banks||[],Qe=_e.roadmapSteps||[],Ut=le();ee.innerHTML=`
        <div class="callout-banner">
          <div>
            <strong>${Xe(_e.title||"Financement Bancaire au Mali")} :</strong>
            Simulez votre plan de financement scolaire selon l'option constructive retenue, votre apport personnel et les conditions usuelles des banques de l'UEMOA / Mali.
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">1. Simulateur de Prêt Bancaire Mali (Indicatif)</div>
            <div class="preset-row">
              ${pt.map(ct=>`
                <button type="button" class="hud-btn pill ${S.budgetUSD===ct.budgetUSD?"active":""}" data-sim-preset="${Xe(ct.id)}">${Xe(ct.label)}</button>
              `).join("")}
            </div>

            <div class="sim-controls">
              <label class="sim-slider">
                <div class="sim-label-row"><span>Coût Total Projet</span><strong data-sim-out="budget-val">${$t(Ut.budget)}</strong></div>
                <input type="range" min="600000" max="2000000" step="25000" value="${Ut.budget}" data-sim-input="budgetUSD" />
              </label>
              <label class="sim-slider">
                <div class="sim-label-row"><span>Apport Personnel (%)</span><strong data-sim-out="down-val">${Ut.downPct} %</strong></div>
                <input type="range" min="15" max="50" step="5" value="${Ut.downPct}" data-sim-input="downPct" />
              </label>
              <div class="sim-two-sliders">
                <label class="sim-slider">
                  <div class="sim-label-row"><span>Taux Banque Mali</span><strong data-sim-out="rate-val">${Number(S.annualRatePct).toFixed(1)} % / an</strong></div>
                  <input type="range" min="8" max="15" step="0.5" value="${S.annualRatePct}" data-sim-input="annualRatePct" />
                </label>
                <label class="sim-slider">
                  <div class="sim-label-row"><span>Durée du Prêt</span><strong data-sim-out="term-val">${S.termYears} ans</strong></div>
                  <input type="range" min="5" max="15" step="1" value="${S.termYears}" data-sim-input="termYears" />
                </label>
              </div>
            </div>

            <div class="sim-results">
              <div class="sim-result-row"><span>Apport personnel requis</span><strong data-sim-out="down-amount"></strong></div>
              <div class="sim-result-row"><span>Montant du prêt bancaire</span><strong data-sim-out="loan"></strong></div>
              <div class="sim-result-row"><span>Mensualité estimée</span><strong data-sim-out="monthly"></strong></div>
              <div class="sim-result-row"><span>Charge annuelle de dette</span><strong data-sim-out="annual"></strong></div>
              <div class="sim-result-row"><span>Point mort scolarités (~400k FCFA/an, marge 35 %)</span><strong data-sim-out="students"></strong></div>
            </div>
          </div>

          <div class="info-card">
            <div class="modal-section-title">2. Exigences Clés des Banques au Mali</div>
            <ul class="info-list">
              ${$e.map(ct=>`
                <li><strong>${Xe(ct.label)} :</strong> ${Xe(ct.detail)}</li>
              `).join("")}
            </ul>
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">3. Feuille de Route de Préparation (4 Étapes)</div>
            <div class="roadmap-list">
              ${Qe.map(ct=>`
                <div class="roadmap-step">
                  <span class="roadmap-window">${Xe(ct.window)}</span>
                  <div>
                    <div class="roadmap-title">${Xe(ct.title)}</div>
                    <div class="roadmap-detail">${Xe(ct.detail)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="info-card">
            <div class="modal-section-title">4. Banques, Fonds de Garantie &amp; Partenaires</div>
            <ul class="info-list">
              ${Ze.map(ct=>`<li><strong>${Xe(ct.name)} :</strong> ${Xe(ct.role)}</li>`).join("")}
            </ul>
          </div>
        </div>
      `,Re(),ee.querySelectorAll("[data-sim-input]").forEach(ct=>{ct.addEventListener("input",()=>{S[ct.dataset.simInput]=Number(ct.value),ee.querySelectorAll("[data-sim-preset]").forEach(kt=>kt.classList.remove("active")),Re()})}),ee.querySelectorAll("[data-sim-preset]").forEach(ct=>{ct.addEventListener("click",()=>{const kt=pt.find(xt=>xt.id===ct.dataset.simPreset);kt&&(S.budgetUSD=kt.budgetUSD,ke())})})}ee.querySelectorAll("[data-jump-sim]").forEach(_e=>{_e.addEventListener("click",()=>{S.budgetUSD=Number(_e.dataset.jumpSim)||118e4,x="financing",ke()})})}function qe(ge){ge?x=ge:x=m==="mali"?"mali":"prefab",ke(),j.classList.remove("hidden"),i.exitPointerLock(),i.setInputPaused(!0)}function Ae(){j.classList.add("hidden"),i.setInputPaused(!1)}q.forEach(ge=>{ge.addEventListener("click",()=>{const fe=ge.dataset.system==="prefab"?"prefab":"mali";fe!==m&&(m=fe,Me(),c&&c(fe))})}),J.forEach(ge=>{ge.addEventListener("click",()=>{x=ge.dataset.modalTab,ke()})}),se.addEventListener("click",()=>{R.classList.toggle("hidden"),se.classList.toggle("active",!R.classList.contains("hidden"))}),Ce.addEventListener("click",()=>{R.classList.add("hidden"),se.classList.remove("active")}),me.forEach(ge=>{ge.addEventListener("click",()=>{const fe=ge.dataset.mode;fe==="walk"?(p=!1,g!=="ALL"&&Je("ALL"),i.setMode("walk"),Se("walk")):fe==="orbit"?(p=!1,g!=="ALL"&&Je("ALL"),i.setMode("orbit"),Se("orbit")):fe==="cutaway"&&(p=!0,i.setMode("orbit"),Je(g==="ALL"?"R1":g),h&&h({id:"cutaway-view",mode:"orbit",pos:[26,26,28],target:[0,3,0]}))})}),Be.forEach(ge=>{ge.addEventListener("click",()=>{Je(ge.dataset.floor)})}),Z.addEventListener("click",()=>{_=!_,Z.classList.toggle("active",_),u&&u(_)}),ie.addEventListener("click",()=>{document.pointerLockElement?i.exitPointerLock():(i.requestPointerLock(),Se("walk"))}),xe.addEventListener("click",()=>qe()),Le.addEventListener("click",Ae),j.addEventListener("click",ge=>{ge.target===j&&Ae()}),window.addEventListener("keydown",ge=>{ge.code==="Escape"&&!j.classList.contains("hidden")&&Ae()}),Ve.addEventListener("click",()=>{I.classList.add("hidden")}),Y.addEventListener("click",ge=>{const fe=ge.target.closest("[data-teleport-id]");if(!fe)return;const _e=o.find($e=>$e.id===fe.dataset.teleportId);_e&&(d=_e.id,Y.querySelectorAll(".teleport-btn").forEach($e=>{$e.classList.toggle("active",$e.dataset.teleportId===d)}),_e.mode==="walk"&&g!=="ALL"&&Je("ALL"),h?h(_e):i.teleportTo(_e))});const rt={fwd:[1,0],back:[-1,0],left:[0,-1],right:[0,1]};k.querySelectorAll("[data-move]").forEach(ge=>{const fe=rt[ge.dataset.move],_e=pt=>{pt.preventDefault(),i.mode!=="walk"&&(i.setMode("walk"),Se("walk")),i.setVirtualMove(fe[0],fe[1])},$e=()=>i.setVirtualMove(0,0);ge.addEventListener("pointerdown",_e),ge.addEventListener("pointerup",$e),ge.addEventListener("pointerleave",$e),ge.addEventListener("pointercancel",$e)}),k.querySelectorAll("[data-step]").forEach(ge=>{ge.addEventListener("click",()=>{i.mode!=="walk"&&(i.setMode("walk"),Se("walk")),i.stepFloor(Number(ge.dataset.step))})});const Ye=we.width,ot=we.height,U=14,ve=14,$=-25,ne=25,be=-10,Ee=10;function He(ge,fe){const _e=(ge-$)/(ne-$),$e=(fe-be)/(Ee-be);return{cx:U+_e*(Ye-U*2),cy:ve+$e*(ot-ve*2)}}function St(ge,fe){const _e=(ge-U)/(Ye-U*2),$e=(fe-ve)/(ot-ve*2);return{x:$+_e*(ne-$),z:be+$e*(Ee-be)}}we.addEventListener("click",ge=>{const fe=we.getBoundingClientRect(),_e=Ye/fe.width,$e=ot/fe.height,pt=(ge.clientX-fe.left)*_e,Ze=(ge.clientY-fe.top)*$e,{x:Qe,z:Ut}=St(pt,Ze),kt=i.getPlayerState().floorId||"REZ",xt=r.find(Nt=>(Nt.floor===kt||Nt.id==="salle-de-sport"&&kt==="R1")&&Qe>=Nt.xMin&&Qe<=Nt.xMax&&Ut>=Nt.zMin&&Ut<=Nt.zMax&&Nt.category!=="circulation");xt?(T=xt,V.textContent=`${xt.floor} · ${xt.name}`):(T=null,V.textContent=`X:${Qe.toFixed(1)}m Z:${Ut.toFixed(1)}m`)});function It(ge){const fe=ge.floorId||"REZ";E.clearRect(0,0,Ye,ot),E.fillStyle="#091018",E.fillRect(0,0,Ye,ot),E.fillStyle="rgba(148, 163, 184, 0.35)",E.font="600 8px Inter, sans-serif",E.textAlign="center",E.fillText("▲ RUE 2 (ARRIÈRE)",Ye*.5,9),E.fillText("▼ RUE 1 (FAÇADE)",Ye*.5,ot-4);const _e=He(-25,-10),$e=He(25,10);E.strokeStyle="rgba(255,255,255,0.22)",E.lineWidth=1,E.strokeRect(_e.cx,_e.cy,$e.cx-_e.cx,$e.cy-_e.cy),r.filter(xt=>xt.floor===fe||xt.id==="salle-de-sport"&&fe==="R1").forEach(xt=>{const Nt=He(xt.xMin,xt.zMin),Ns=He(xt.xMax,xt.zMax),ri=Ns.cx-Nt.cx,w=Ns.cy-Nt.cy,O=ge.currentRoom&&ge.currentRoom.id===xt.id,X=T&&T.id===xt.id;if(E.fillStyle=O?"rgba(245, 158, 11, 0.36)":Vg[xt.category]||"rgba(255,255,255,0.12)",E.fillRect(Nt.cx,Nt.cy,ri,w),E.strokeStyle=X?"#2dd4bf":O?"#fbbf24":"rgba(255,255,255,0.24)",E.lineWidth=X||O?1.4:.7,E.strokeRect(Nt.cx,Nt.cy,ri,w),Array.isArray(xt.doors)&&(E.strokeStyle="#fbbf24",E.lineWidth=1.6,xt.doors.forEach(G=>{if(G.axis==="z"){const F=He(G.min,G.coord),ue=He(G.max,G.coord);E.beginPath(),E.moveTo(F.cx,F.cy),E.lineTo(ue.cx,ue.cy),E.stroke()}else if(G.axis==="x"){const F=He(G.coord,G.min),ue=He(G.coord,G.max);E.beginPath(),E.moveTo(F.cx,F.cy),E.lineTo(ue.cx,ue.cy),E.stroke()}})),ri>18&&w>12&&xt.category!=="circulation"){E.fillStyle="#e2e8f0",E.font="600 8px Inter, sans-serif",E.textAlign="center",E.textBaseline="middle";const G=(xt.label||xt.name||"").replace("Salle de sport (20×20m)","GYM").replace("PARKING (Couvert)","PARKING").replace("Entrée & Admin","ADMIN").replace("Bibliothèque / Réunion","BIBLIO").replace("Escalier ","Esc.");E.fillText(G,Nt.cx+ri*.5,Nt.cy+w*.5,ri-3)}});const Ze=He(ge.x,ge.z),Qe=-Math.sin(ge.yaw),Ut=-Math.cos(ge.yaw),ct=Math.atan2(Ut,Qe);E.save(),E.translate(Ze.cx,Ze.cy),E.beginPath(),E.moveTo(0,0),E.arc(0,0,22,ct-.45,ct+.45),E.closePath();const kt=E.createRadialGradient(0,0,2,0,0,22);kt.addColorStop(0,"rgba(45, 212, 191, 0.55)"),kt.addColorStop(1,"rgba(45, 212, 191, 0.02)"),E.fillStyle=kt,E.fill(),E.beginPath(),E.arc(0,0,4,0,Math.PI*2),E.fillStyle="#2dd4bf",E.fill(),E.lineWidth=1.5,E.strokeStyle="#0b1117",E.stroke(),E.restore()}function lt(ge){const _e=(m==="mali"&&n?n:t)?.[ge]||t?.[ge];_e&&(L=ge,K&&(K.textContent=m==="mali"?"Inspecteur Matériau — Option Mali":"Inspecteur Matériau — Préfab Chine"),re.textContent=_e.name||ge,C.textContent=_e.chineseSpec||"—",Pe.textContent=_e.dimensions||"—",te.textContent=_e.thermalAcoustic||"—",de.textContent=_e.usage||"—",he.textContent=`Coût indicatif : ${_e.unitCostHint||"Sur devis"}`,I.classList.remove("hidden"))}function Kt(){I.classList.add("hidden")}function hn(ge){const fe=ge||i.getPlayerState(),_e=`${fe.floorId}|${fe.currentRoom?.name}|${fe.mode}|${fe.isPointerLocked}|${p}`;_e!==A&&(A=_e,ze.textContent=fe.floorId||"REZ",Ie.textContent=fe.currentRoom?.name||"Site 1 500 m²",b.textContent=fe.floorLabel||fe.floorId||"REZ",ie.classList.toggle("active",!!fe.isPointerLocked),ie.textContent=fe.isPointerLocked?"Mouse Locked (Esc)":"Lock Mouse",fe.mode==="walk"?je.textContent=fe.isPointerLocked?"Souris verrouillée : bouger pour regarder · WASD/Flèches avancer · Shift courir · Q/E étage":"Walk : WASD/Flèches · Glisser souris pour regarder (ou Lock Mouse) · Q/E étage · Clic court = inspecter":je.textContent="Orbit : Glisser pour pivoter · Molette zoom · Clic droit déplacer · Clic court sur surface = inspecter",Se(fe.mode)),It(fe)}return{root:f,update:hn,showMaterialInspector:lt,hideMaterialInspector:Kt,openCostModal:qe,closeCostModal:Ae,setFloorCutawayState:Je}}function Wg(){const i=document.getElementById("app")||document.body,e=new e0({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=ec,e.toneMappingExposure=1.08,e.shadowMap.enabled=!0,e.shadowMap.type=Jl,e.domElement.className="three-canvas",i.appendChild(e.domElement);const t=new t0;t.background=new it(14148847),t.fog=new ma(14148847,115,270);const n=new nn(55,window.innerWidth/window.innerHeight,.1,450),s=new k0(15463679,13076820,.85);s.position.set(0,35,0),t.add(s);const r=new Ol(16774365,2.2);r.position.set(42,58,46),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=10,r.shadow.camera.far=175,r.shadow.camera.left=-45,r.shadow.camera.right=45,r.shadow.camera.top=38,r.shadow.camera.bottom=-38,r.shadow.bias=-5e-4,r.shadow.normalBias=.02,t.add(r);const o=new Ol(13229301,.6);o.position.set(-34,26,-38),t.add(o);const a=new st,l=new Fl(16774628,1.4,34,1.2);l.position.set(-15,6.4,0),a.add(l);for(const v of[-15,0,15])for(const R of[2.9,6.5,10.1,13.7]){const z=new Fl(16775405,.45,22,1.4);z.position.set(v,R,0),a.add(z)}t.add(a);let c="mali";const u=ig();ta(u,c);const h=rg(u)||{},f=ag(u)||{},m=cg(u)||{},g=Mg(u)||{},_=[];[h.group,f.group,m.group,g.group].forEach(v=>{v&&(t.add(v),_.push(v))});const p=new Hg({camera:n,domElement:e.domElement,rooms:yr,floorLevels:rs,colliders:m.colliders||[],stairs:f.stairs||[],initialMode:"orbit"}),d=["REZ","R1","R2","R3","ROOF"];function y(v){const R=v==="ALL"||!v?d.length-1:Math.max(0,d.indexOf(v));[f.floorGroups,m.floorGroups,g.floorGroups].forEach(B=>{B&&d.forEach((I,N)=>{B[I]&&(B[I].visible=N<=R)})})}const M=Gg({controller:p,costData:yg,materialSpecs:_n,maliMaterialSpecs:W0,initialBuildSystem:c,rooms:yr,teleports:oo,floorLevels:rs,onFloorCutaway:y,onBuildSystemChange:v=>{c=v==="prefab"?"prefab":"mali",ta(u,c)},onXRayToggle:v=>{typeof u.setXRayMode=="function"?u.setXRayMode(v):ba(u,v)},onTeleport:v=>{p.teleportTo(v)}});oo.length>0&&p.teleportTo(oo[0],!0);const x=new V0,L=new ce;let T=null,A=0;e.domElement.addEventListener("pointerdown",v=>{v.button===0&&(T={x:v.clientX,y:v.clientY},A=performance.now())}),e.domElement.addEventListener("pointerup",v=>{if(v.button!==0||!T)return;const R=Math.hypot(v.clientX-T.x,v.clientY-T.y),z=performance.now()-A;if(T=null,R>5||z>450||document.pointerLockElement===e.domElement)return;const B=e.domElement.getBoundingClientRect();L.x=(v.clientX-B.left)/B.width*2-1,L.y=-((v.clientY-B.top)/B.height)*2+1,x.setFromCamera(L,n);const I=x.intersectObjects(_,!0);for(let N=0;N<I.length;N++){const k=I[N].object;if(!k.visible)continue;let Y=!1,H=k.parent;for(;H;){if(!H.visible){Y=!0;break}H=H.parent}if(Y)continue;const ae=(Array.isArray(k.material)?k.material:[k.material]).find(q=>q&&q.userData&&q.userData.prefabKey);if(ae){M.showMaterialInspector(ae.userData.prefabKey);return}}}),window.addEventListener("resize",()=>{n.aspect=window.innerWidth/window.innerHeight,n.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)});let P=performance.now();function S(v){requestAnimationFrame(S);const R=(v-P)*.001;P=v,p.update(R),M.update(p.getPlayerState()),e.render(t,n)}requestAnimationFrame(S)}Wg();
