(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ta="170",ji={ROTATE:0,DOLLY:1,PAN:2},$i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hc=0,Ta=1,Vc=2,Kl=1,Jl=2,zn=3,si=0,Jt=1,Mn=2,ni=0,Ki=1,Aa=2,Ra=3,Ca=4,Gc=5,_i=100,Wc=101,Xc=102,qc=103,$c=104,Yc=200,Zc=201,jc=202,Kc=203,uo=204,ho=205,Jc=206,Qc=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,ou=214,fo=0,po=1,mo=2,es=3,go=4,_o=5,xo=6,vo=7,Ql=0,au=1,lu=2,ii=0,cu=1,uu=2,du=3,ec=4,hu=5,fu=6,pu=7,tc=300,ts=301,ns=302,Mo=303,yo=304,yr=306,Ts=1e3,vi=1001,So=1002,on=1003,mu=1004,Ns=1005,Rn=1006,Tr=1007,Mi=1008,Xn=1009,nc=1010,ic=1011,As=1012,na=1013,yi=1014,Cn=1015,Is=1016,ia=1017,sa=1018,is=1020,sc=35902,rc=1021,oc=1022,Sn=1023,ac=1024,lc=1025,Ji=1026,ss=1027,ra=1028,oa=1029,cc=1030,aa=1031,la=1033,fr=33776,pr=33777,mr=33778,gr=33779,bo=35840,Eo=35841,wo=35842,To=35843,Ao=36196,Ro=37492,Co=37496,Po=37808,Lo=37809,Do=37810,Io=37811,Uo=37812,Fo=37813,No=37814,Oo=37815,Bo=37816,ko=37817,zo=37818,Ho=37819,Vo=37820,Go=37821,_r=36492,Wo=36494,Xo=36495,uc=36283,qo=36284,$o=36285,Yo=36286,gu=3200,_u=3201,dc=0,xu=1,Vn="",zt="srgb",as="srgb-linear",Sr="linear",mt="srgb",Ri=7680,Pa=519,vu=512,Mu=513,yu=514,hc=515,Su=516,bu=517,Eu=518,wu=519,La=35044,Da="300 es",Gn=2e3,vr=2001;class Ei{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ia=1234567;const ys=Math.PI/180,Rs=180/Math.PI;function wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function ca(i,e){return(i%e+e)%e}function Tu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Au(i,e,t){return i!==e?(t-i)/(e-i):0}function Ss(i,e,t){return(1-t)*i+t*e}function Ru(i,e,t,n){return Ss(i,e,1-Math.exp(-t*n))}function Cu(i,e=1){return e-Math.abs(ca(i,e*2)-e)}function Pu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Du(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Iu(i,e){return i+Math.random()*(e-i)}function Uu(i){return i*(.5-Math.random())}function Fu(i){i!==void 0&&(Ia=i);let e=Ia+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nu(i){return i*ys}function Ou(i){return i*Rs}function Bu(i){return(i&i-1)===0&&i!==0}function ku(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hu(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Hn={DEG2RAD:ys,RAD2DEG:Rs,generateUUID:wi,clamp:Ut,euclideanModulo:ca,mapLinear:Tu,inverseLerp:Au,lerp:Ss,damp:Ru,pingpong:Cu,smoothstep:Pu,smootherstep:Lu,randInt:Du,randFloat:Iu,randFloatSpread:Uu,seededRandom:Fu,degToRad:Nu,radToDeg:Ou,isPowerOfTwo:Bu,ceilPowerOfTwo:ku,floorPowerOfTwo:zu,setQuaternionFromProperEuler:Hu,normalize:Yt,denormalize:Xi};class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,s,r,o,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],h=s[6],M=s[1],v=s[4],x=s[7],P=s[2],A=s[5],T=s[8];return r[0]=o*_+a*M+l*P,r[3]=o*p+a*v+l*A,r[6]=o*h+a*x+l*T,r[1]=c*_+u*M+d*P,r[4]=c*p+u*v+d*A,r[7]=c*h+u*x+d*T,r[2]=f*_+m*M+g*P,r[5]=f*p+m*v+g*A,r[8]=f*h+m*x+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*r,m=c*r-o*l,g=t*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ar.makeScale(e,t)),this}rotate(e){return this.premultiply(Ar.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ar.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ar=new $e;function fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vu(){const i=Mr("canvas");return i.style.display="block",i}const Ua={};function vs(i){i in Ua||(Ua[i]=!0,console.warn(i))}function Gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Wu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const rt={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vn?Sr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Fa=[.64,.33,.3,.6,.15,.06],Na=[.2126,.7152,.0722],Oa=[.3127,.329],Ba=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ka=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[as]:{primaries:Fa,whitePoint:Oa,transfer:Sr,toXYZ:Ba,fromXYZ:ka,luminanceCoefficients:Na,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:Fa,whitePoint:Oa,transfer:mt,toXYZ:Ba,fromXYZ:ka,luminanceCoefficients:Na,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});let Ci;class qu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ci===void 0&&(Ci=Mr("canvas")),Ci.width=e.width,Ci.height=e.height;const n=Ci.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ci}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $u=0;class pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rr(s[o].image)):r.push(Rr(s[o]))}else r=Rr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Rr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yu=0;class qt extends Ei{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=vi,s=vi,r=Rn,o=Mi,a=Sn,l=Xn,c=qt.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=wi(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=tc;qt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,x=(m+1)/2,P=(h+1)/2,A=(u+f)/4,T=(d+_)/4,R=(g+p)/4;return v>x&&v>P?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=T/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=R/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-_)/M,this.z=(f-u)/M,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zu extends Ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new pc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends Zu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class mc extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ju extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==m||u!==g){let p=1-a;const h=l*f+c*m+u*g+d*_,M=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){const P=Math.sqrt(v),A=Math.atan2(P,h*M);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}const x=a*M;if(l=l*p+f*x,c=c*p+m*x,u=u*p+g*x,d=d*p+_*x,p===1-a){const P=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=P,c*=P,u*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*m-c*f,e[t+1]=l*g+u*f+c*d-a*m,e[t+2]=c*g+u*m+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"YZX":this._x=f*u*d+c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d-f*m*g;break;case"XZY":this._x=f*u*d-c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(za.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(za.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cr.copy(this).projectOnVector(e),this.sub(Cr)}reflect(e){return this.sub(Cr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cr=new L,za=new ri;class Ti{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),Bs.subVectors(this.max,ds),Pi.subVectors(e.a,ds),Li.subVectors(e.b,ds),Di.subVectors(e.c,ds),Yn.subVectors(Li,Pi),Zn.subVectors(Di,Li),ai.subVectors(Pi,Di);let t=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-ai.z,ai.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,ai.z,0,-ai.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-ai.y,ai.x,0];return!Pr(t,Pi,Li,Di,Bs)||(t=[1,0,0,0,1,0,0,0,1],!Pr(t,Pi,Li,Di,Bs))?!1:(ks.crossVectors(Yn,Zn),t=[ks.x,ks.y,ks.z],Pr(t,Pi,Li,Di,Bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const In=[new L,new L,new L,new L,new L,new L,new L,new L],mn=new L,Os=new Ti,Pi=new L,Li=new L,Di=new L,Yn=new L,Zn=new L,ai=new L,ds=new L,Bs=new L,ks=new L,li=new L;function Pr(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){li.fromArray(i,r);const a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=e.dot(li),c=t.dot(li),u=n.dot(li);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Ku=new Ti,hs=new L,Lr=new L;class Us{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ku.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);const t=hs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(Lr)),this.expandByPoint(hs.copy(e.center).sub(Lr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new L,Dr=new L,zs=new L,jn=new L,Ir=new L,Hs=new L,Ur=new L;class ua{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dr.copy(e).add(t).multiplyScalar(.5),zs.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(Dr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(zs),a=jn.dot(this.direction),l=-jn.dot(zs),c=jn.lengthSq(),u=Math.abs(1-o*o);let d,f,m,g;if(u>0)if(d=o*l-a,f=o*a-l,g=r*u,d>=0)if(f>=-g)if(f<=g){const _=1/u;d*=_,f*=_,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dr).addScaledVector(zs,f),m}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){Ir.subVectors(t,e),Hs.subVectors(n,e),Ur.crossVectors(Ir,Hs);let o=this.direction.dot(Ur),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);const l=a*this.direction.dot(Hs.crossVectors(jn,Hs));if(l<0)return null;const c=a*this.direction.dot(Ir.cross(jn));if(c<0||l+c>o)return null;const u=-a*jn.dot(Ur);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,n,s,r,o,a,l,c,u,d,f,m,g,_,p){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,f,m,g,_,p)}set(e,t,n,s,r,o,a,l,c,u,d,f,m,g,_,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ii.setFromMatrixColumn(e,0).length(),r=1/Ii.setFromMatrixColumn(e,1).length(),o=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,m=o*d,g=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,g=c*u,_=c*d;t[0]=f+_*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,g=c*u,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*d,g=a*u,_=a*d;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*d,t[8]=g*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=o*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ju,e,Qu)}lookAt(e,t,n){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Kn.crossVectors(n,tn),Kn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Kn.crossVectors(n,tn)),Kn.normalize(),Vs.crossVectors(tn,Kn),s[0]=Kn.x,s[4]=Vs.x,s[8]=tn.x,s[1]=Kn.y,s[5]=Vs.y,s[9]=tn.y,s[2]=Kn.z,s[6]=Vs.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],h=n[14],M=n[3],v=n[7],x=n[11],P=n[15],A=s[0],T=s[4],R=s[8],S=s[12],y=s[1],C=s[5],D=s[9],z=s[13],N=s[2],k=s[6],H=s[10],$=s[14],I=s[3],q=s[7],ee=s[11],te=s[15];return r[0]=o*A+a*y+l*N+c*I,r[4]=o*T+a*C+l*k+c*q,r[8]=o*R+a*D+l*H+c*ee,r[12]=o*S+a*z+l*$+c*te,r[1]=u*A+d*y+f*N+m*I,r[5]=u*T+d*C+f*k+m*q,r[9]=u*R+d*D+f*H+m*ee,r[13]=u*S+d*z+f*$+m*te,r[2]=g*A+_*y+p*N+h*I,r[6]=g*T+_*C+p*k+h*q,r[10]=g*R+_*D+p*H+h*ee,r[14]=g*S+_*z+p*$+h*te,r[3]=M*A+v*y+x*N+P*I,r[7]=M*T+v*C+x*k+P*q,r[11]=M*R+v*D+x*H+P*ee,r[15]=M*S+v*z+x*$+P*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],h=e[15];return g*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+_*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*u-r*l*u)+p*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*u-n*c*u)+h*(-s*a*u-t*l*d+t*a*f+s*o*d-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],h=e[15],M=d*p*c-_*f*c+_*l*m-a*p*m-d*l*h+a*f*h,v=g*f*c-u*p*c-g*l*m+o*p*m+u*l*h-o*f*h,x=u*_*c-g*d*c+g*a*m-o*_*m-u*a*h+o*d*h,P=g*d*l-u*_*l-g*a*f+o*_*f+u*a*p-o*d*p,A=t*M+n*v+s*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=M*T,e[1]=(_*f*r-d*p*r-_*s*m+n*p*m+d*s*h-n*f*h)*T,e[2]=(a*p*r-_*l*r+_*s*c-n*p*c-a*s*h+n*l*h)*T,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*T,e[4]=v*T,e[5]=(u*p*r-g*f*r+g*s*m-t*p*m-u*s*h+t*f*h)*T,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*h-t*l*h)*T,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*m+t*l*m)*T,e[8]=x*T,e[9]=(g*d*r-u*_*r-g*n*m+t*_*m+u*n*h-t*d*h)*T,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*h+t*a*h)*T,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*m-t*a*m)*T,e[12]=P*T,e[13]=(u*_*s-g*d*s+g*n*f-t*_*f-u*n*p+t*d*p)*T,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*p-t*a*p)*T,e[15]=(o*d*s-u*a*s+u*n*l-t*d*l-o*n*f+t*a*f)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,f=r*c,m=r*u,g=r*d,_=o*u,p=o*d,h=a*d,M=l*c,v=l*u,x=l*d,P=n.x,A=n.y,T=n.z;return s[0]=(1-(_+h))*P,s[1]=(m+x)*P,s[2]=(g-v)*P,s[3]=0,s[4]=(m-x)*A,s[5]=(1-(f+h))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(g+v)*T,s[9]=(p-M)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ii.set(s[0],s[1],s[2]).length();const o=Ii.set(s[4],s[5],s[6]).length(),a=Ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);const c=1/r,u=1/o,d=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Gn){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,g;if(a===Gn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gn){const l=this.elements,c=1/(t-e),u=1/(n-s),d=1/(o-r),f=(t+e)*c,m=(n+s)*u;let g,_;if(a===Gn)g=(o+r)*d,_=-2*d;else if(a===vr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ii=new L,gn=new pt,Ju=new L(0,0,0),Qu=new L(1,1,1),Kn=new L,Vs=new L,tn=new L,Ha=new pt,Va=new ri;class Pn{constructor(e=0,t=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Va.setFromEuler(this),this.setFromQuaternion(Va,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class da{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ed=0;const Ga=new L,Ui=new ri,Fn=new pt,Gs=new L,fs=new L,td=new L,nd=new ri,Wa=new L(1,0,0),Xa=new L(0,1,0),qa=new L(0,0,1),$a={type:"added"},id={type:"removed"},Fi={type:"childadded",child:null},Fr={type:"childremoved",child:null};class Ht extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new L,t=new Pn,n=new ri,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new $e}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(Wa,e)}rotateY(e){return this.rotateOnAxis(Xa,e)}rotateZ(e){return this.rotateOnAxis(qa,e)}translateOnAxis(e,t){return Ga.copy(e).applyQuaternion(this.quaternion),this.position.add(Ga.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wa,e)}translateY(e){return this.translateOnAxis(Xa,e)}translateZ(e){return this.translateOnAxis(qa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(fs,Gs,this.up):Fn.lookAt(Gs,fs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Fn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($a),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(id),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($a),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ht.DEFAULT_UP=new L(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new L,Nn=new L,Nr=new L,On=new L,Ni=new L,Oi=new L,Ya=new L,Or=new L,Br=new L,kr=new L,zr=new _t,Hr=new _t,Vr=new _t;class yn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Nn.subVectors(n,t),Nr.subVectors(e,t);const o=_n.dot(_n),a=_n.dot(Nn),l=_n.dot(Nr),c=Nn.dot(Nn),u=Nn.dot(Nr),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(o,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return zr.setScalar(0),Hr.setScalar(0),Vr.setScalar(0),zr.fromBufferAttribute(e,t),Hr.fromBufferAttribute(e,n),Vr.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zr,r.x),o.addScaledVector(Hr,r.y),o.addScaledVector(Vr,r.z),o}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Nn.subVectors(e,t),_n.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),_n.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ni.subVectors(s,n),Oi.subVectors(r,n),Or.subVectors(e,n);const l=Ni.dot(Or),c=Oi.dot(Or);if(l<=0&&c<=0)return t.copy(n);Br.subVectors(e,s);const u=Ni.dot(Br),d=Oi.dot(Br);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ni,o);kr.subVectors(e,r);const m=Ni.dot(kr),g=Oi.dot(kr);if(g>=0&&m<=g)return t.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Oi,a);const p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return Ya.subVectors(r,s),a=(d-u)/(d-u+(m-g)),t.copy(s).addScaledVector(Ya,a);const h=1/(p+_+f);return o=_*h,a=f*h,t.copy(n).addScaledVector(Ni,o).addScaledVector(Oi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Gr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=ca(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gr(o,r,e+1/3),this.g=Gr(o,r,e),this.b=Gr(o,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return rt.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Ut(Gt.r*255,0,255))*65536+Math.round(Ut(Gt.g*255,0,255))*256+Math.round(Ut(Gt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Gt.copy(this),t);const n=Gt.r,s=Gt.g,r=Gt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=zt){rt.fromWorkingColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,s=Gt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Ws);const n=Ss(Jn.h,Ws.h,t),s=Ss(Jn.s,Ws.s,t),r=Ss(Jn.l,Ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Je;Je.NAMES=gc;let sd=0;class Fs extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=wi(),this.name="",this.blending=Ki,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=ho,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uo&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _c extends Fs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new L,Xs=new fe;class bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=La,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==La&&(e.usage=this.usage),e}}class xc extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vc extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Tt extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let rd=0;const cn=new pt,Wr=new Ht,Bi=new L,nn=new Ti,ps=new Ti,Bt=new L;class hn extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fc(e)?vc:xc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Wr.lookAt(e),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(nn.min,ps.min),nn.expandByPoint(Bt),Bt.addVectors(nn.max,ps.max),nn.expandByPoint(Bt)):(nn.expandByPoint(ps.min),nn.expandByPoint(ps.max))}nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(Bi.fromBufferAttribute(e,c),Bt.add(Bi)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;const c=new L,u=new L,d=new L,f=new fe,m=new fe,g=new fe,_=new L,p=new L;function h(R,S,y){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),u.sub(c),d.sub(c),m.sub(f),g.sub(f);const C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(C),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(_),a[S].add(_),a[y].add(_),l[R].add(p),l[S].add(p),l[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,S=M.length;R<S;++R){const y=M[R],C=y.start,D=y.count;for(let z=C,N=C+D;z<N;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const v=new L,x=new L,P=new L,A=new L;function T(R){P.fromBufferAttribute(s,R),A.copy(P);const S=a[R];v.copy(S),v.sub(P.multiplyScalar(P.dot(S))).normalize(),x.crossVectors(A,S);const C=x.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,S=M.length;R<S;++R){const y=M[R],C=y.start,D=y.count;for(let z=C,N=C+D;z<N;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let h=0;h<u;h++)f[g++]=c[m++]}return new bn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Za=new pt,ci=new ua,qs=new Us,ja=new L,$s=new L,Ys=new L,Zs=new L,Xr=new L,js=new L,Ka=new L,Ks=new L;class ie extends Ht{constructor(e=new hn,t=new _c){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(Xr.fromBufferAttribute(d,e),o?js.addScaledVector(Xr,u):js.addScaledVector(Xr.sub(t),u))}t.add(js)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),ci.copy(e.ray).recast(e.near),!(qs.containsPoint(ci.origin)===!1&&(ci.intersectSphere(qs,ja)===null||ci.origin.distanceToSquared(ja)>(e.far-e.near)**2))&&(Za.copy(r).invert(),ci.copy(e.ray).applyMatrix4(Za),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],h=o[p.materialIndex],M=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,P=v;x<P;x+=3){const A=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);s=Js(this,h,e,n,c,u,d,A,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const M=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);s=Js(this,o,e,n,c,u,d,M,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],h=o[p.materialIndex],M=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,P=v;x<P;x+=3){const A=x,T=x+1,R=x+2;s=Js(this,h,e,n,c,u,d,A,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const M=p,v=p+1,x=p+2;s=Js(this,o,e,n,c,u,d,M,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function od(i,e,t,n,s,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===si,a),l===null)return null;Ks.copy(a),Ks.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ks);return c<t.near||c>t.far?null:{distance:c,point:Ks.clone(),object:i}}function Js(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,$s),i.getVertexPosition(l,Ys),i.getVertexPosition(c,Zs);const u=od(i,e,t,n,$s,Ys,Zs,Ka);if(u){const d=new L;yn.getBarycoord(Ka,$s,Ys,Zs,d),s&&(u.uv=yn.getInterpolatedAttribute(s,a,l,c,d,new fe)),r&&(u.uv1=yn.getInterpolatedAttribute(r,a,l,c,d,new fe)),o&&(u.normal=yn.getInterpolatedAttribute(o,a,l,c,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};yn.getNormal($s,Ys,Zs,f.normal),u.face=f,u.barycoord=d}return u}class G extends hn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(d,2));function g(_,p,h,M,v,x,P,A,T,R,S){const y=x/T,C=P/R,D=x/2,z=P/2,N=A/2,k=T+1,H=R+1;let $=0,I=0;const q=new L;for(let ee=0;ee<H;ee++){const te=ee*C-z;for(let ue=0;ue<k;ue++){const Te=ue*y-D;q[_]=Te*M,q[p]=te*v,q[h]=N,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[h]=A>0?1:-1,u.push(q.x,q.y,q.z),d.push(ue/T),d.push(1-ee/R),$+=1}}for(let ee=0;ee<R;ee++)for(let te=0;te<T;te++){const ue=f+te+k*ee,Te=f+te+k*(ee+1),Y=f+(te+1)+k*(ee+1),ne=f+(te+1)+k*ee;l.push(ue,Te,ne),l.push(Te,Y,ne),I+=6}a.addGroup(m,I,S),m+=I,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new G(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function rs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=rs(i[t]);for(const s in n)e[s]=n[s]}return e}function ad(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const ld={clone:rs,merge:Zt};var cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Fs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yc extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new L,Ja=new fe,Qa=new fe;class rn extends yc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,Ja,Qa),t.subVectors(Qa,Ja)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ys*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ki=-90,zi=1;class dd extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(ki,zi,e,t);s.layers=this.layers,this.add(s);const r=new rn(ki,zi,e,t);r.layers=this.layers,this.add(r);const o=new rn(ki,zi,e,t);o.layers=this.layers,this.add(o);const a=new rn(ki,zi,e,t);a.layers=this.layers,this.add(a);const l=new rn(ki,zi,e,t);l.layers=this.layers,this.add(l);const c=new rn(ki,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sc extends qt{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ts,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hd extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new G(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ni});r.uniforms.tEquirect.value=t;const o=new ie(s,r),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Rn),new dd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const qr=new L,fd=new L,pd=new $e;class ti{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=qr.subVectors(n,t).cross(fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pd.getNormalMatrix(e),s=this.coplanarPoint(qr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new Us,Qs=new L;class ha{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],h=s[12],M=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,p-m,x-h).normalize(),n[1].setComponents(l+r,f+c,p+m,x+h).normalize(),n[2].setComponents(l+o,f+u,p+g,x+M).normalize(),n[3].setComponents(l-o,f-u,p-g,x-M).normalize(),n[4].setComponents(l-a,f-d,p-_,x-v).normalize(),t===Gn)n[5].setComponents(l+a,f+d,p+_,x+v).normalize();else if(t===vr)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Qs.x=s.normal.x>0?e.max.x:e.min.x,Qs.y=s.normal.y>0?e.max.y:e.min.y,Qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function md(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Xt extends hn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,f=t/l,m=[],g=[],_=[],p=[];for(let h=0;h<u;h++){const M=h*f-o;for(let v=0;v<c;v++){const x=v*d-r;g.push(x,-M,0),_.push(0,0,1),p.push(v/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<a;M++){const v=M+c*h,x=M+c*(h+1),P=M+1+c*(h+1),A=M+1+c*h;m.push(v,x,A),m.push(x,P,A)}this.setIndex(m),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.width,e.height,e.widthSegments,e.heightSegments)}}var gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sd=`#ifdef USE_AOMAP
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
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cd=`#ifdef USE_IRIDESCENCE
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
#endif`,Pd=`#ifdef USE_BUMPMAP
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",$d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,th=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ih=`#ifdef USE_GRADIENTMAP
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
}`,sh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ah=`uniform bool receiveShadow;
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
#endif`,lh=`#ifdef USE_ENVMAP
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
#endif`,ch=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fh=`PhysicalMaterial material;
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
#endif`,ph=`struct PhysicalMaterial {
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
}`,mh=`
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
#endif`,gh=`#if defined( RE_IndirectDiffuse )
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
#endif`,_h=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wh=`#if defined( USE_POINTS_UV )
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
#endif`,Th=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ah=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ch=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ph=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lh=`#ifdef USE_MORPHTARGETS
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
#endif`,Dh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ih=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bh=`#ifdef USE_NORMALMAP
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
#endif`,kh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$h=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ef=`float getShadowMask() {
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
}`,tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#ifdef USE_TRANSMISSION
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_f=`uniform sampler2D t2D;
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
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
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
}`,bf=`#if DEPTH_PACKING == 3200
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
}`,Ef=`#define DISTANCE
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
}`,wf=`#define DISTANCE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Df=`#define LAMBERT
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
}`,If=`#define LAMBERT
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
}`,Uf=`#define MATCAP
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
}`,Ff=`#define MATCAP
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
}`,Of=`#define NORMAL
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
}`,Bf=`#define PHONG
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
}`,kf=`#define PHONG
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
}`,zf=`#define STANDARD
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
}`,Hf=`#define STANDARD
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
}`,Vf=`#define TOON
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
}`,Gf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,$f=`uniform vec3 color;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:gd,alphahash_pars_fragment:_d,alphamap_fragment:xd,alphamap_pars_fragment:vd,alphatest_fragment:Md,alphatest_pars_fragment:yd,aomap_fragment:Sd,aomap_pars_fragment:bd,batching_pars_vertex:Ed,batching_vertex:wd,begin_vertex:Td,beginnormal_vertex:Ad,bsdfs:Rd,iridescence_fragment:Cd,bumpmap_pars_fragment:Pd,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Id,clipping_planes_vertex:Ud,color_fragment:Fd,color_pars_fragment:Nd,color_pars_vertex:Od,color_vertex:Bd,common:kd,cube_uv_reflection_fragment:zd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Gd,emissivemap_fragment:Wd,emissivemap_pars_fragment:Xd,colorspace_fragment:qd,colorspace_pars_fragment:$d,envmap_fragment:Yd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:lh,envmap_vertex:Jd,fog_vertex:Qd,fog_pars_vertex:eh,fog_fragment:th,fog_pars_fragment:nh,gradientmap_pars_fragment:ih,lightmap_pars_fragment:sh,lights_lambert_fragment:rh,lights_lambert_pars_fragment:oh,lights_pars_begin:ah,lights_toon_fragment:ch,lights_toon_pars_fragment:uh,lights_phong_fragment:dh,lights_phong_pars_fragment:hh,lights_physical_fragment:fh,lights_physical_pars_fragment:ph,lights_fragment_begin:mh,lights_fragment_maps:gh,lights_fragment_end:_h,logdepthbuf_fragment:xh,logdepthbuf_pars_fragment:vh,logdepthbuf_pars_vertex:Mh,logdepthbuf_vertex:yh,map_fragment:Sh,map_pars_fragment:bh,map_particle_fragment:Eh,map_particle_pars_fragment:wh,metalnessmap_fragment:Th,metalnessmap_pars_fragment:Ah,morphinstance_vertex:Rh,morphcolor_vertex:Ch,morphnormal_vertex:Ph,morphtarget_pars_vertex:Lh,morphtarget_vertex:Dh,normal_fragment_begin:Ih,normal_fragment_maps:Uh,normal_pars_fragment:Fh,normal_pars_vertex:Nh,normal_vertex:Oh,normalmap_pars_fragment:Bh,clearcoat_normal_fragment_begin:kh,clearcoat_normal_fragment_maps:zh,clearcoat_pars_fragment:Hh,iridescence_pars_fragment:Vh,opaque_fragment:Gh,packing:Wh,premultiplied_alpha_fragment:Xh,project_vertex:qh,dithering_fragment:$h,dithering_pars_fragment:Yh,roughnessmap_fragment:Zh,roughnessmap_pars_fragment:jh,shadowmap_pars_fragment:Kh,shadowmap_pars_vertex:Jh,shadowmap_vertex:Qh,shadowmask_pars_fragment:ef,skinbase_vertex:tf,skinning_pars_vertex:nf,skinning_vertex:sf,skinnormal_vertex:rf,specularmap_fragment:of,specularmap_pars_fragment:af,tonemapping_fragment:lf,tonemapping_pars_fragment:cf,transmission_fragment:uf,transmission_pars_fragment:df,uv_pars_fragment:hf,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:gf,background_frag:_f,backgroundCube_vert:xf,backgroundCube_frag:vf,cube_vert:Mf,cube_frag:yf,depth_vert:Sf,depth_frag:bf,distanceRGBA_vert:Ef,distanceRGBA_frag:wf,equirect_vert:Tf,equirect_frag:Af,linedashed_vert:Rf,linedashed_frag:Cf,meshbasic_vert:Pf,meshbasic_frag:Lf,meshlambert_vert:Df,meshlambert_frag:If,meshmatcap_vert:Uf,meshmatcap_frag:Ff,meshnormal_vert:Nf,meshnormal_frag:Of,meshphong_vert:Bf,meshphong_frag:kf,meshphysical_vert:zf,meshphysical_frag:Hf,meshtoon_vert:Vf,meshtoon_frag:Gf,points_vert:Wf,points_frag:Xf,shadow_vert:qf,shadow_frag:$f,sprite_vert:Yf,sprite_frag:Zf},he={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},An={basic:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Je(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Zt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Zt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Je(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Zt([he.points,he.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Zt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Zt([he.common,he.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Zt([he.sprite,he.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Zt([he.common,he.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Zt([he.lights,he.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};An.physical={uniforms:Zt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const er={r:0,b:0,g:0},di=new Pn,jf=new pt;function Kf(i,e,t,n,s,r,o){const a=new Je(0);let l=r===!0?0:1,c,u,d=null,f=0,m=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1;const x=g(M);x===null?h(a,l):x&&x.isColor&&(h(x,1),v=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,v){const x=g(v);x&&(x.isCubeTexture||x.mapping===yr)?(u===void 0&&(u=new ie(new G(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:rs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),di.copy(v.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jf.makeRotationFromEuler(di)),u.material.toneMapped=rt.getTransfer(x.colorSpace)!==mt,(d!==x||f!==x.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,m=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ie(new Xt(2,2),new oi({name:"BackgroundMaterial",uniforms:rs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=rt.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function h(M,v){M.getRGB(er,Mc(i)),n.buffers.color.setClear(er.r,er.g,er.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,h(a,l)},render:_,addToRenderList:p}}function Jf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,C,D,z,N){let k=!1;const H=d(z,D,C);r!==H&&(r=H,c(r.object)),k=m(y,z,D,N),k&&g(y,z,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(y,C,D,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,C,D){const z=D.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let k=N[C.id];k===void 0&&(k={},N[C.id]=k);let H=k[z];return H===void 0&&(H=f(l()),k[z]=H),H}function f(y){const C=[],D=[],z=[];for(let N=0;N<t;N++)C[N]=0,D[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:z,object:y,attributes:{},index:null}}function m(y,C,D,z){const N=r.attributes,k=C.attributes;let H=0;const $=D.getAttributes();for(const I in $)if($[I].location>=0){const ee=N[I];let te=k[I];if(te===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),ee===void 0||ee.attribute!==te||te&&ee.data!==te.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function g(y,C,D,z){const N={},k=C.attributes;let H=0;const $=D.getAttributes();for(const I in $)if($[I].location>=0){let ee=k[I];ee===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor));const te={};te.attribute=ee,ee&&ee.data&&(te.data=ee.data),N[I]=te,H++}r.attributes=N,r.attributesNum=H,r.index=z}function _(){const y=r.newAttributes;for(let C=0,D=y.length;C<D;C++)y[C]=0}function p(y){h(y,0)}function h(y,C){const D=r.newAttributes,z=r.enabledAttributes,N=r.attributeDivisors;D[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),N[y]!==C&&(i.vertexAttribDivisor(y,C),N[y]=C)}function M(){const y=r.newAttributes,C=r.enabledAttributes;for(let D=0,z=C.length;D<z;D++)C[D]!==y[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function v(y,C,D,z,N,k,H){H===!0?i.vertexAttribIPointer(y,C,D,N,k):i.vertexAttribPointer(y,C,D,z,N,k)}function x(y,C,D,z){_();const N=z.attributes,k=D.getAttributes(),H=C.defaultAttributeValues;for(const $ in k){const I=k[$];if(I.location>=0){let q=N[$];if(q===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){const ee=q.normalized,te=q.itemSize,ue=e.get(q);if(ue===void 0)continue;const Te=ue.buffer,Y=ue.type,ne=ue.bytesPerElement,ve=Y===i.INT||Y===i.UNSIGNED_INT||q.gpuType===na;if(q.isInterleavedBufferAttribute){const ae=q.data,be=ae.stride,Ee=q.offset;if(ae.isInstancedInterleavedBuffer){for(let ke=0;ke<I.locationSize;ke++)h(I.location+ke,ae.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ke=0;ke<I.locationSize;ke++)p(I.location+ke);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ke=0;ke<I.locationSize;ke++)v(I.location+ke,te/I.locationSize,Y,ee,be*ne,(Ee+te/I.locationSize*ke)*ne,ve)}else{if(q.isInstancedBufferAttribute){for(let ae=0;ae<I.locationSize;ae++)h(I.location+ae,q.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ae=0;ae<I.locationSize;ae++)p(I.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ae=0;ae<I.locationSize;ae++)v(I.location+ae,te/I.locationSize,Y,ee,te*ne,te/I.locationSize*ae*ne,ve)}}else if(H!==void 0){const ee=H[$];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(I.location,ee);break;case 3:i.vertexAttrib3fv(I.location,ee);break;case 4:i.vertexAttrib4fv(I.location,ee);break;default:i.vertexAttrib1fv(I.location,ee)}}}}M()}function P(){R();for(const y in n){const C=n[y];for(const D in C){const z=C[D];for(const N in z)u(z[N].object),delete z[N];delete C[D]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const D in C){const z=C[D];for(const N in z)u(z[N].object),delete z[N];delete C[D]}delete n[y.id]}function T(y){for(const C in n){const D=n[C];if(D[y.id]===void 0)continue;const z=D[y.id];for(const N in z)u(z[N].object),delete z[N];delete D[y.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Qf(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,n,1)}function l(c,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ep(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Xn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Cn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function tp(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ti,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const M=r?0:n,v=M*4;let x=h.clippingState||null;l.value=x,x=u(g,f,v,m);for(let P=0;P!==v;++P)x[P]=t[P];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const h=m+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<h)&&(p=new Float32Array(h));for(let v=0,x=m;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function np(i){let e=new WeakMap;function t(o,a){return a===Mo?o.mapping=ts:a===yo&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Mo||a===yo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new hd(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Ec extends yc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Yi=4,el=[.125,.215,.35,.446,.526,.582],xi=20,$r=new Ec,tl=new Je;let Yr=null,Zr=0,jr=0,Kr=!1;const mi=(1+Math.sqrt(5))/2,Hi=1/mi,nl=[new L(-mi,Hi,0),new L(mi,Hi,0),new L(-Hi,0,mi),new L(Hi,0,mi),new L(0,mi,-Hi),new L(0,mi,Hi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class il{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Yr=this._renderer.getRenderTarget(),Zr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yr,Zr,jr),this._renderer.xr.enabled=Kr,e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yr=this._renderer.getRenderTarget(),Zr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Is,format:Sn,colorSpace:as,depthBuffer:!1},s=sl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ip(r)),this._blurMaterial=sp(r,e,t)}return s}_compileMaterial(e){const t=new ie(this._lodPlanes[0],e);this._renderer.compile(t,$r)}_sceneToCubeUV(e,t,n,s){const a=new rn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(tl),u.toneMapping=ii,u.autoClear=!1;const m=new _c({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new ie(new G,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(tl),_=!0);for(let h=0;h<6;h++){const M=h%3;M===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):M===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const v=this._cubeSize;tr(s,M*v,h>2?v:0,v,v),u.setRenderTarget(s),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ts||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;tr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,$r)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nl[(s-r-1)%nl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ie(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*xi-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):xi;p>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xi}`);const h=[];let M=0;for(let T=0;T<xi;++T){const R=T/_,S=Math.exp(-R*R/2);h.push(S),T===0?M+=S:T<p&&(M+=2*S)}for(let T=0;T<h.length;T++)h[T]=h[T]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const x=this._sizeLods[s],P=3*x*(s>v-Yi?s-v+Yi:0),A=4*(this._cubeSize-x);tr(t,P,A,3*x,2*x),l.setRenderTarget(t),l.render(d,$r)}}function ip(i){const e=[],t=[],n=[];let s=i;const r=i-Yi+1+el.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Yi?l=el[o-i+Yi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,_=3,p=2,h=1,M=new Float32Array(_*g*m),v=new Float32Array(p*g*m),x=new Float32Array(h*g*m);for(let A=0;A<m;A++){const T=A%3*2/3-1,R=A>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set(S,_*g*A),v.set(f,p*g*A);const y=[A,A,A,A,A,A];x.set(y,h*g*A)}const P=new hn;P.setAttribute("position",new bn(M,_)),P.setAttribute("uv",new bn(v,p)),P.setAttribute("faceIndex",new bn(x,h)),e.push(P),s>Yi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sl(i,e,t){const n=new Si(i,e,t);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function sp(i,e,t){const n=new Float32Array(xi),s=new L(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fa(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function rl(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fa(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function ol(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function fa(){return`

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
	`}function rp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Mo||l===yo,u=l===ts||l===ns;if(c||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new il(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new il(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function op(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ap(i,e,t,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,h=_.length;p<h;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const _=m[g];for(let p=0,h=_.length;p<h;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(d){const f=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let v=0,x=M.length;v<x;v+=3){const P=M[v+0],A=M[v+1],T=M[v+2];f.push(P,A,A,T,T,P)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const P=v+0,A=v+1,T=v+2;f.push(P,A,A,T,T,P)}}else return;const p=new(fc(f)?vc:xc)(f,1);p.version=_;const h=r.get(d);h&&e.remove(h),r.set(d,p)}function u(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function lp(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*o,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,n,1)}function d(f,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/o,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let h=0;for(let M=0;M<g;M++)h+=m[M]*_[M];t.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function cp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function up(i,e,t){const n=new WeakMap,s=new _t;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var m=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let P=a.attributes.position.count*x,A=1;P>e.maxTextureSize&&(A=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const T=new Float32Array(P*A*4*d),R=new mc(T,P,A,d);R.type=Cn,R.needsUpdate=!0;const S=x*4;for(let C=0;C<d;C++){const D=h[C],z=M[C],N=v[C],k=P*A*4*C;for(let H=0;H<D.count;H++){const $=H*S;g===!0&&(s.fromBufferAttribute(D,H),T[k+$+0]=s.x,T[k+$+1]=s.y,T[k+$+2]=s.z,T[k+$+3]=0),_===!0&&(s.fromBufferAttribute(z,H),T[k+$+4]=s.x,T[k+$+5]=s.y,T[k+$+6]=s.z,T[k+$+7]=0),p===!0&&(s.fromBufferAttribute(N,H),T[k+$+8]=s.x,T[k+$+9]=s.y,T[k+$+10]=s.z,T[k+$+11]=N.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new fe(P,A)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dp(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class wc extends qt{constructor(e,t,n,s,r,o,a,l,c,u=Ji){if(u!==Ji&&u!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ji&&(n=yi),n===void 0&&u===ss&&(n=is),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Tc=new qt,al=new wc(1,1),Ac=new mc,Rc=new ju,Cc=new Sc,ll=[],cl=[],ul=new Float32Array(16),dl=new Float32Array(9),hl=new Float32Array(4);function ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ll[s];if(r===void 0&&(r=new Float32Array(s),ll[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function br(i,e){let t=cl[e];t===void 0&&(t=new Int32Array(e),cl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function mp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function gp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;hl.set(n),i.uniformMatrix2fv(this.addr,!1,hl),Nt(t,n)}}function _p(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;dl.set(n),i.uniformMatrix3fv(this.addr,!1,dl),Nt(t,n)}}function xp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;ul.set(n),i.uniformMatrix4fv(this.addr,!1,ul),Nt(t,n)}}function vp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Sp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function bp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function wp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Tp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function Ap(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(al.compareFunction=hc,r=al):r=Tc,t.setTexture2D(e||r,s)}function Rp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rc,s)}function Cp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cc,s)}function Pp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ac,s)}function Lp(i){switch(i){case 5126:return hp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return gp;case 35675:return _p;case 35676:return xp;case 5124:case 35670:return vp;case 35667:case 35671:return Mp;case 35668:case 35672:return yp;case 35669:case 35673:return Sp;case 5125:return bp;case 36294:return Ep;case 36295:return wp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Pp}}function Dp(i,e){i.uniform1fv(this.addr,e)}function Ip(i,e){const t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Up(i,e){const t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function Fp(i,e){const t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function Np(i,e){const t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Op(i,e){const t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bp(i,e){const t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kp(i,e){i.uniform1iv(this.addr,e)}function zp(i,e){i.uniform2iv(this.addr,e)}function Hp(i,e){i.uniform3iv(this.addr,e)}function Vp(i,e){i.uniform4iv(this.addr,e)}function Gp(i,e){i.uniform1uiv(this.addr,e)}function Wp(i,e){i.uniform2uiv(this.addr,e)}function Xp(i,e){i.uniform3uiv(this.addr,e)}function qp(i,e){i.uniform4uiv(this.addr,e)}function $p(i,e,t){const n=this.cache,s=e.length,r=br(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tc,r[o])}function Yp(i,e,t){const n=this.cache,s=e.length,r=br(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rc,r[o])}function Zp(i,e,t){const n=this.cache,s=e.length,r=br(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cc,r[o])}function jp(i,e,t){const n=this.cache,s=e.length,r=br(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ac,r[o])}function Kp(i){switch(i){case 5126:return Dp;case 35664:return Ip;case 35665:return Up;case 35666:return Fp;case 35674:return Np;case 35675:return Op;case 35676:return Bp;case 5124:case 35670:return kp;case 35667:case 35671:return zp;case 35668:case 35672:return Hp;case 35669:case 35673:return Vp;case 5125:return Gp;case 36294:return Wp;case 36295:return Xp;case 36296:return qp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Yp;case 35680:case 36300:case 36308:case 36293:return Zp;case 36289:case 36303:case 36311:case 36292:return jp}}class Jp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lp(t.type)}}class Qp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kp(t.type)}}class em{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Jr=/(\w+)(\])?(\[|\.)?/g;function fl(i,e){i.seq.push(e),i.map[e.id]=e}function tm(i,e,t){const n=i.name,s=n.length;for(Jr.lastIndex=0;;){const r=Jr.exec(n),o=Jr.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fl(t,c===void 0?new Jp(a,i,e):new Qp(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new em(a),fl(t,d)),t=d}}}class xr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);tm(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function pl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const nm=37297;let im=0;function sm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ml=new $e;function rm(i){rt._getMatrix(ml,rt.workingColorSpace,i);const e=`mat3( ${ml.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Sr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+sm(i.getShaderSource(e),o)}else return s}function om(i,e){const t=rm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function am(i,e){let t;switch(e){case cu:t="Linear";break;case uu:t="Reinhard";break;case du:t="Cineon";break;case ec:t="ACESFilmic";break;case fu:t="AgX";break;case pu:t="Neutral";break;case hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nr=new L;function lm(){rt.getLuminanceCoefficients(nr);const i=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function um(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ms(i){return i!==""}function _l(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(i){return i.replace(hm,pm)}const fm=new Map;function pm(i,e){let t=je[e];if(t===void 0){const n=fm.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zo(t)}const mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(i){return i.replace(mm,gm)}function gm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ml(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function _m(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function xm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:e="ENVMAP_MODE_REFRACTION";break}return e}function Mm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case au:e="ENVMAP_BLENDING_MIX";break;case lu:e="ENVMAP_BLENDING_ADD";break}return e}function ym(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sm(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=_m(t),c=xm(t),u=vm(t),d=Mm(t),f=ym(t),m=cm(t),g=um(r),_=s.createProgram();let p,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ms).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ms).join(`
`),h.length>0&&(h+=`
`)):(p=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),h=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?je.tonemapping_pars_fragment:"",t.toneMapping!==ii?am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,om("linearToOutputTexel",t.outputColorSpace),lm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),o=Zo(o),o=_l(o,t),o=xl(o,t),a=Zo(a),a=_l(a,t),a=xl(a,t),o=vl(o),a=vl(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Da?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Da?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=M+p+o,x=M+h+a,P=pl(s,s.VERTEX_SHADER,v),A=pl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,P),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(P).trim(),N=s.getShaderInfoLog(A).trim();let k=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,A);else{const $=gl(s,P,"vertex"),I=gl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+$+`
`+I)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(z===""||N==="")&&(H=!1);H&&(C.diagnostics={runnable:k,programLog:D,vertexShader:{log:z,prefix:p},fragmentShader:{log:N,prefix:h}})}s.deleteShader(P),s.deleteShader(A),R=new xr(s,_),S=dm(s,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,nm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=im++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let bm=0;class Em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new wm(e),t.set(e,n)),n}}class wm{constructor(e){this.id=bm++,this.code=e,this.usedTimes=0}}function Tm(i,e,t,n,s,r,o){const a=new da,l=new Em,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,y,C,D,z){const N=D.fog,k=z.geometry,H=S.isMeshStandardMaterial?D.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),I=$&&$.mapping===yr?$.image.height:null,q=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,te=ee!==void 0?ee.length:0;let ue=0;k.morphAttributes.position!==void 0&&(ue=1),k.morphAttributes.normal!==void 0&&(ue=2),k.morphAttributes.color!==void 0&&(ue=3);let Te,Y,ne,ve;if(q){const ot=An[q];Te=ot.vertexShader,Y=ot.fragmentShader}else Te=S.vertexShader,Y=S.fragmentShader,l.update(S),ne=l.getVertexShaderID(S),ve=l.getFragmentShaderID(S);const ae=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ee=z.isInstancedMesh===!0,ke=z.isBatchedMesh===!0,lt=!!S.map,Xe=!!S.matcap,Ye=!!$,U=!!S.aoMap,Ct=!!S.lightMap,et=!!S.bumpMap,tt=!!S.normalMap,Ne=!!S.displacementMap,xt=!!S.emissiveMap,Ie=!!S.metalnessMap,w=!!S.roughnessMap,b=S.anisotropy>0,W=S.clearcoat>0,J=S.dispersion>0,K=S.iridescence>0,j=S.sheen>0,Ae=S.transmission>0,pe=b&&!!S.anisotropyMap,_e=W&&!!S.clearcoatMap,Ze=W&&!!S.clearcoatNormalMap,re=W&&!!S.clearcoatRoughnessMap,ye=K&&!!S.iridescenceMap,Fe=K&&!!S.iridescenceThicknessMap,ze=j&&!!S.sheenColorMap,Me=j&&!!S.sheenRoughnessMap,nt=!!S.specularMap,He=!!S.specularColorMap,st=!!S.specularIntensityMap,F=Ae&&!!S.transmissionMap,de=Ae&&!!S.thicknessMap,Z=!!S.gradientMap,Q=!!S.alphaMap,me=S.alphaTest>0,ge=!!S.alphaHash,Oe=!!S.extensions;let bt=ii;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(bt=i.toneMapping);const Ot={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:Y,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:ke,batchingColor:ke&&z._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&z.instanceColor!==null,instancingMorph:Ee&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:as,alphaToCoverage:!!S.alphaToCoverage,map:lt,matcap:Xe,envMap:Ye,envMapMode:Ye&&$.mapping,envMapCubeUVHeight:I,aoMap:U,lightMap:Ct,bumpMap:et,normalMap:tt,displacementMap:f&&Ne,emissiveMap:xt,normalMapObjectSpace:tt&&S.normalMapType===xu,normalMapTangentSpace:tt&&S.normalMapType===dc,metalnessMap:Ie,roughnessMap:w,anisotropy:b,anisotropyMap:pe,clearcoat:W,clearcoatMap:_e,clearcoatNormalMap:Ze,clearcoatRoughnessMap:re,dispersion:J,iridescence:K,iridescenceMap:ye,iridescenceThicknessMap:Fe,sheen:j,sheenColorMap:ze,sheenRoughnessMap:Me,specularMap:nt,specularColorMap:He,specularIntensityMap:st,transmission:Ae,transmissionMap:F,thicknessMap:de,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:me,alphaHash:ge,combine:S.combine,mapUv:lt&&_(S.map.channel),aoMapUv:U&&_(S.aoMap.channel),lightMapUv:Ct&&_(S.lightMap.channel),bumpMapUv:et&&_(S.bumpMap.channel),normalMapUv:tt&&_(S.normalMap.channel),displacementMapUv:Ne&&_(S.displacementMap.channel),emissiveMapUv:xt&&_(S.emissiveMap.channel),metalnessMapUv:Ie&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:pe&&_(S.anisotropyMap.channel),clearcoatMapUv:_e&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(S.sheenRoughnessMap.channel),specularMapUv:nt&&_(S.specularMap.channel),specularColorMapUv:He&&_(S.specularColorMap.channel),specularIntensityMapUv:st&&_(S.specularIntensityMap.channel),transmissionMapUv:F&&_(S.transmissionMap.channel),thicknessMapUv:de&&_(S.thicknessMap.channel),alphaMapUv:Q&&_(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(tt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!k.attributes.uv&&(lt||Q),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:be,skinning:z.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ue,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:lt&&S.map.isVideoTexture===!0&&rt.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:xt&&S.emissiveMap.isVideoTexture===!0&&rt.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===Jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function h(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const y=g[S.type];let C;if(y){const D=An[y];C=ld.clone(D.uniforms)}else C=S.uniforms;return C}function P(S,y){let C;for(let D=0,z=u.length;D<z;D++){const N=u[D];if(N.cacheKey===y){C=N,++C.usedTimes;break}}return C===void 0&&(C=new Sm(i,y,S,r),u.push(C)),C}function A(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:R}}function Am(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Rm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,g,_,p){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=p),e++,h}function a(d,f,m,g,_,p){const h=o(d,f,m,g,_,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):t.push(h)}function l(d,f,m,g,_,p){const h=o(d,f,m,g,_,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||Rm),n.length>1&&n.sort(f||yl),s.length>1&&s.sort(f||yl)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Cm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Sl,i.set(n,[o])):s>=r.length?(o=new Sl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Je};break;case"SpotLight":t={position:new L,direction:new L,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Lm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Dm=0;function Im(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Um(i){const e=new Pm,t=Lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new pt,o=new pt;function a(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,M=0,v=0,x=0,P=0,A=0,T=0;c.sort(Im);for(let S=0,y=c.length;S<y;S++){const C=c[S],D=C.color,z=C.intensity,N=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*z,d+=D.g*z,f+=D.b*z;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],z);T++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,I=t.get(C);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,n.directionalShadow[m]=I,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=C.shadow.matrix,M++}n.directional[m]=H,m++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(D).multiplyScalar(z),H.distance=N,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[_]=H;const $=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,$.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=$.matrix,C.castShadow){const I=t.get(C);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=k,x++}_++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(D).multiplyScalar(z),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=H,p++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const $=C.shadow,I=t.get(C);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,I.shadowCameraNear=$.camera.near,I.shadowCameraFar=$.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=H,g++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(z),H.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[h]=H,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==h||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==P||R.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=h,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=P,R.numLightProbes=T,n.version=Dm++)}function l(c,u){let d=0,f=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){const v=c[h];if(v.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(v.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function bl(i){const e=new Um(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fm(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new bl(i),e.set(s,[a])):r>=o.length?(a=new bl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Nm extends Fs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Om extends Fs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,km=`uniform sampler2D shadow_pass;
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
}`;function zm(i,e,t){let n=new ha;const s=new fe,r=new fe,o=new _t,a=new Nm({depthPacking:_u}),l=new Om,c={},u=t.maxTextureSize,d={[si]:Jt,[Jt]:si,[Mn]:Mn},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Bm,fragmentShader:km}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ie(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let h=this.type;this.render=function(A,T,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ni),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=h!==zn&&this.type===zn,N=h===zn&&this.type!==zn;for(let k=0,H=A.length;k<H;k++){const $=A[k],I=$.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const q=I.getFrameExtents();if(s.multiply(q),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,I.mapSize.y=r.y)),I.map===null||z===!0||N===!0){const te=this.type!==zn?{minFilter:on,magFilter:on}:{};I.map!==null&&I.map.dispose(),I.map=new Si(s.x,s.y,te),I.map.texture.name=$.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const ee=I.getViewportCount();for(let te=0;te<ee;te++){const ue=I.getViewport(te);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),D.viewport(o),I.updateMatrices($,te),n=I.getFrustum(),x(T,R,I.camera,$,this.type)}I.isPointLightShadow!==!0&&this.type===zn&&M(I,R),I.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(S,y,C)};function M(A,T){const R=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Si(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,R,m,_,null)}function v(A,T,R,S){let y=null;const C=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=y.uuid,z=T.uuid;let N=c[D];N===void 0&&(N={},c[D]=N);let k=N[z];k===void 0&&(k=y.clone(),N[z]=k,T.addEventListener("dispose",P)),y=k}if(y.visible=T.visible,y.wireframe=T.wireframe,S===zn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=i.properties.get(y);D.light=R}return y}function x(A,T,R,S,y){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const z=e.update(A),N=A.material;if(Array.isArray(N)){const k=z.groups;for(let H=0,$=k.length;H<$;H++){const I=k[H],q=N[I.materialIndex];if(q&&q.visible){const ee=v(A,q,S,y);A.onBeforeShadow(i,A,T,R,z,ee,I),i.renderBufferDirect(R,null,z,ee,A,I),A.onAfterShadow(i,A,T,R,z,ee,I)}}}else if(N.visible){const k=v(A,N,S,y);A.onBeforeShadow(i,A,T,R,z,k,null),i.renderBufferDirect(R,null,z,k,A,null),A.onAfterShadow(i,A,T,R,z,k,null)}}const D=A.children;for(let z=0,N=D.length;z<N;z++)x(D[z],T,R,S,y)}function P(A){A.target.removeEventListener("dispose",P);for(const R in c){const S=c[R],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Hm={[fo]:po,[mo]:xo,[go]:vo,[es]:_o,[po]:fo,[xo]:mo,[vo]:go,[_o]:es};function Vm(i,e){function t(){let F=!1;const de=new _t;let Z=null;const Q=new _t(0,0,0,0);return{setMask:function(me){Z!==me&&!F&&(i.colorMask(me,me,me,me),Z=me)},setLocked:function(me){F=me},setClear:function(me,ge,Oe,bt,Ot){Ot===!0&&(me*=bt,ge*=bt,Oe*=bt),de.set(me,ge,Oe,bt),Q.equals(de)===!1&&(i.clearColor(me,ge,Oe,bt),Q.copy(de))},reset:function(){F=!1,Z=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,de=!1,Z=null,Q=null,me=null;return{setReversed:function(ge){if(de!==ge){const Oe=e.get("EXT_clip_control");de?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const bt=me;me=null,this.setClear(bt)}de=ge},getReversed:function(){return de},setTest:function(ge){ge?ae(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ge){Z!==ge&&!F&&(i.depthMask(ge),Z=ge)},setFunc:function(ge){if(de&&(ge=Hm[ge]),Q!==ge){switch(ge){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ge}},setLocked:function(ge){F=ge},setClear:function(ge){me!==ge&&(de&&(ge=1-ge),i.clearDepth(ge),me=ge)},reset:function(){F=!1,Z=null,Q=null,me=null,de=!1}}}function s(){let F=!1,de=null,Z=null,Q=null,me=null,ge=null,Oe=null,bt=null,Ot=null;return{setTest:function(ot){F||(ot?ae(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ot){de!==ot&&!F&&(i.stencilMask(ot),de=ot)},setFunc:function(ot,Qt,fn){(Z!==ot||Q!==Qt||me!==fn)&&(i.stencilFunc(ot,Qt,fn),Z=ot,Q=Qt,me=fn)},setOp:function(ot,Qt,fn){(ge!==ot||Oe!==Qt||bt!==fn)&&(i.stencilOp(ot,Qt,fn),ge=ot,Oe=Qt,bt=fn)},setLocked:function(ot){F=ot},setClear:function(ot){Ot!==ot&&(i.clearStencil(ot),Ot=ot)},reset:function(){F=!1,de=null,Z=null,Q=null,me=null,ge=null,Oe=null,bt=null,Ot=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],g=null,_=!1,p=null,h=null,M=null,v=null,x=null,P=null,A=null,T=new Je(0,0,0),R=0,S=!1,y=null,C=null,D=null,z=null,N=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(I)[1]),H=$>=1):I.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),H=$>=2);let q=null,ee={};const te=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),Te=new _t().fromArray(te),Y=new _t().fromArray(ue);function ne(F,de,Z,Q){const me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(F,ge),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Z;Oe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(de+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}const ve={};ve[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(es),et(!1),tt(Ta),ae(i.CULL_FACE),U(ni);function ae(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function be(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ee(F,de){return d[F]!==de?(i.bindFramebuffer(F,de),d[F]=de,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=de),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ke(F,de){let Z=m,Q=!1;if(F){Z=f.get(de),Z===void 0&&(Z=[],f.set(de,Z));const me=F.textures;if(Z.length!==me.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Oe=me.length;ge<Oe;ge++)Z[ge]=i.COLOR_ATTACHMENT0+ge;Z.length=me.length,Q=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Z)}function lt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const Xe={[_i]:i.FUNC_ADD,[Wc]:i.FUNC_SUBTRACT,[Xc]:i.FUNC_REVERSE_SUBTRACT};Xe[qc]=i.MIN,Xe[$c]=i.MAX;const Ye={[Yc]:i.ZERO,[Zc]:i.ONE,[jc]:i.SRC_COLOR,[uo]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[Jc]:i.DST_ALPHA,[Kc]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Qc]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[ou]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,de,Z,Q,me,ge,Oe,bt,Ot,ot){if(F===ni){_===!0&&(be(i.BLEND),_=!1);return}if(_===!1&&(ae(i.BLEND),_=!0),F!==Gc){if(F!==p||ot!==S){if((h!==_i||x!==_i)&&(i.blendEquation(i.FUNC_ADD),h=_i,x=_i),ot)switch(F){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.ONE,i.ONE);break;case Ra:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ra:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,v=null,P=null,A=null,T.set(0,0,0),R=0,p=F,S=ot}return}me=me||de,ge=ge||Z,Oe=Oe||Q,(de!==h||me!==x)&&(i.blendEquationSeparate(Xe[de],Xe[me]),h=de,x=me),(Z!==M||Q!==v||ge!==P||Oe!==A)&&(i.blendFuncSeparate(Ye[Z],Ye[Q],Ye[ge],Ye[Oe]),M=Z,v=Q,P=ge,A=Oe),(bt.equals(T)===!1||Ot!==R)&&(i.blendColor(bt.r,bt.g,bt.b,Ot),T.copy(bt),R=Ot),p=F,S=!1}function Ct(F,de){F.side===Mn?be(i.CULL_FACE):ae(i.CULL_FACE);let Z=F.side===Jt;de&&(Z=!Z),et(Z),F.blending===Ki&&F.transparent===!1?U(ni):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function tt(F){F!==Hc?(ae(i.CULL_FACE),F!==C&&(F===Ta?i.cullFace(i.BACK):F===Vc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),C=F}function Ne(F){F!==D&&(H&&i.lineWidth(F),D=F)}function xt(F,de,Z){F?(ae(i.POLYGON_OFFSET_FILL),(z!==de||N!==Z)&&(i.polygonOffset(de,Z),z=de,N=Z)):be(i.POLYGON_OFFSET_FILL)}function Ie(F){F?ae(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function w(F){F===void 0&&(F=i.TEXTURE0+k-1),q!==F&&(i.activeTexture(F),q=F)}function b(F,de,Z){Z===void 0&&(q===null?Z=i.TEXTURE0+k-1:Z=q);let Q=ee[Z];Q===void 0&&(Q={type:void 0,texture:void 0},ee[Z]=Q),(Q.type!==F||Q.texture!==de)&&(q!==Z&&(i.activeTexture(Z),q=Z),i.bindTexture(F,de||ve[F]),Q.type=F,Q.texture=de)}function W(){const F=ee[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(F){Te.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Te.copy(F))}function Me(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function nt(F,de){let Z=c.get(de);Z===void 0&&(Z=new WeakMap,c.set(de,Z));let Q=Z.get(F);Q===void 0&&(Q=i.getUniformBlockIndex(de,F.name),Z.set(F,Q))}function He(F,de){const Q=c.get(de).get(F);l.get(de)!==Q&&(i.uniformBlockBinding(de,Q,F.__bindingPointIndex),l.set(de,Q))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,ee={},d={},f=new WeakMap,m=[],g=null,_=!1,p=null,h=null,M=null,v=null,x=null,P=null,A=null,T=new Je(0,0,0),R=0,S=!1,y=null,C=null,D=null,z=null,N=null,Te.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:be,bindFramebuffer:Ee,drawBuffers:ke,useProgram:lt,setBlending:U,setMaterial:Ct,setFlipSided:et,setCullFace:tt,setLineWidth:Ne,setPolygonOffset:xt,setScissorTest:Ie,activeTexture:w,bindTexture:b,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:K,texImage2D:ye,texImage3D:Fe,updateUBOMapping:nt,uniformBlockBinding:He,texStorage2D:Ze,texStorage3D:re,texSubImage2D:j,texSubImage3D:Ae,compressedTexSubImage2D:pe,compressedTexSubImage3D:_e,scissor:ze,viewport:Me,reset:st}}function El(i,e,t,n){const s=Gm(n);switch(t){case rc:return i*e;case ac:return i*e;case lc:return i*e*2;case ra:return i*e/s.components*s.byteLength;case oa:return i*e/s.components*s.byteLength;case cc:return i*e*2/s.components*s.byteLength;case aa:return i*e*2/s.components*s.byteLength;case oc:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case la:return i*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case To:return Math.max(i,16)*Math.max(e,8)/4;case bo:case wo:return Math.max(i,8)*Math.max(e,8)/2;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _r:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(i){switch(i){case Xn:case nc:return{byteLength:1,components:1};case As:case ic:case Is:return{byteLength:2,components:1};case ia:case sa:return{byteLength:2,components:4};case yi:case na:case Cn:return{byteLength:4,components:1};case sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wm(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return m?new OffscreenCanvas(w,b):Mr("canvas")}function _(w,b,W){let J=1;const K=Ie(w);if((K.width>W||K.height>W)&&(J=W/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const j=Math.floor(J*K.width),Ae=Math.floor(J*K.height);d===void 0&&(d=g(j,Ae));const pe=b?g(j,Ae):d;return pe.width=j,pe.height=Ae,pe.getContext("2d").drawImage(w,0,0,j,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+j+"x"+Ae+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function p(w){return w.generateMipmaps}function h(w){i.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,b,W,J,K=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=b;if(b===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),b===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),b===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),b===i.RGBA){const Ae=K?Sr:rt.getTransfer(J);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Ae===mt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(w,b){let W;return w?b===null||b===yi||b===is?W=i.DEPTH24_STENCIL8:b===Cn?W=i.DEPTH32F_STENCIL8:b===As&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===is?W=i.DEPTH_COMPONENT24:b===Cn?W=i.DEPTH_COMPONENT32F:b===As&&(W=i.DEPTH_COMPONENT16),W}function P(w,b){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==on&&w.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function A(w){const b=w.target;b.removeEventListener("dispose",A),R(b),b.isVideoTexture&&u.delete(b)}function T(w){const b=w.target;b.removeEventListener("dispose",T),y(b)}function R(w){const b=n.get(w);if(b.__webglInit===void 0)return;const W=w.source,J=f.get(W);if(J){const K=J[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(w),Object.keys(J).length===0&&f.delete(W)}n.remove(w)}function S(w){const b=n.get(w);i.deleteTexture(b.__webglTexture);const W=w.source,J=f.get(W);delete J[b.__cacheKey],o.memory.textures--}function y(w){const b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let K=0;K<b.__webglFramebuffer[J].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[J][K]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=w.textures;for(let J=0,K=W.length;J<K;J++){const j=n.get(W[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[J])}n.remove(w)}let C=0;function D(){C=0}function z(){const w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function N(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function k(w,b){const W=n.get(w);if(w.isVideoTexture&&Ne(w),w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,w,b);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function H(w,b){const W=n.get(w);if(w.version>0&&W.__version!==w.version){Y(W,w,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function $(w,b){const W=n.get(w);if(w.version>0&&W.__version!==w.version){Y(W,w,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function I(w,b){const W=n.get(w);if(w.version>0&&W.__version!==w.version){ne(W,w,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const q={[Ts]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},ee={[on]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},te={[vu]:i.NEVER,[wu]:i.ALWAYS,[Mu]:i.LESS,[hc]:i.LEQUAL,[yu]:i.EQUAL,[Eu]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function ue(w,b){if(b.type===Cn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Rn||b.magFilter===Tr||b.magFilter===Ns||b.magFilter===Mi||b.minFilter===Rn||b.minFilter===Tr||b.minFilter===Ns||b.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,q[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,q[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,q[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ee[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ee[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==Ns&&b.minFilter!==Mi||b.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Te(w,b){let W=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",A));const J=b.source;let K=f.get(J);K===void 0&&(K={},f.set(J,K));const j=N(b);if(j!==w.__cacheKey){K[j]===void 0&&(K[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),K[j].usedTimes++;const Ae=K[w.__cacheKey];Ae!==void 0&&(K[w.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(b)),w.__cacheKey=j,w.__webglTexture=K[j].texture}return W}function Y(w,b,W){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const K=Te(w,b),j=b.source;t.bindTexture(J,w.__webglTexture,i.TEXTURE0+W);const Ae=n.get(j);if(j.version!==Ae.__version||K===!0){t.activeTexture(i.TEXTURE0+W);const pe=rt.getPrimaries(rt.workingColorSpace),_e=b.colorSpace===Vn?null:rt.getPrimaries(b.colorSpace),Ze=b.colorSpace===Vn||pe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let re=_(b.image,!1,s.maxTextureSize);re=xt(b,re);const ye=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type);let ze=v(b.internalFormat,ye,Fe,b.colorSpace,b.isVideoTexture);ue(J,b);let Me;const nt=b.mipmaps,He=b.isVideoTexture!==!0,st=Ae.__version===void 0||K===!0,F=j.dataReady,de=P(b,re);if(b.isDepthTexture)ze=x(b.format===ss,b.type),st&&(He?t.texStorage2D(i.TEXTURE_2D,1,ze,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ze,re.width,re.height,0,ye,Fe,null));else if(b.isDataTexture)if(nt.length>0){He&&st&&t.texStorage2D(i.TEXTURE_2D,de,ze,nt[0].width,nt[0].height);for(let Z=0,Q=nt.length;Z<Q;Z++)Me=nt[Z],He?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Me.width,Me.height,ye,Fe,Me.data):t.texImage2D(i.TEXTURE_2D,Z,ze,Me.width,Me.height,0,ye,Fe,Me.data);b.generateMipmaps=!1}else He?(st&&t.texStorage2D(i.TEXTURE_2D,de,ze,re.width,re.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,ye,Fe,re.data)):t.texImage2D(i.TEXTURE_2D,0,ze,re.width,re.height,0,ye,Fe,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){He&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ze,nt[0].width,nt[0].height,re.depth);for(let Z=0,Q=nt.length;Z<Q;Z++)if(Me=nt[Z],b.format!==Sn)if(ye!==null)if(He){if(F)if(b.layerUpdates.size>0){const me=El(Me.width,Me.height,b.format,b.type);for(const ge of b.layerUpdates){const Oe=Me.data.subarray(ge*me/Me.data.BYTES_PER_ELEMENT,(ge+1)*me/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,ge,Me.width,Me.height,1,ye,Oe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Me.width,Me.height,re.depth,ye,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,ze,Me.width,Me.height,re.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Me.width,Me.height,re.depth,ye,Fe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,ze,Me.width,Me.height,re.depth,0,ye,Fe,Me.data)}else{He&&st&&t.texStorage2D(i.TEXTURE_2D,de,ze,nt[0].width,nt[0].height);for(let Z=0,Q=nt.length;Z<Q;Z++)Me=nt[Z],b.format!==Sn?ye!==null?He?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,ze,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Me.width,Me.height,ye,Fe,Me.data):t.texImage2D(i.TEXTURE_2D,Z,ze,Me.width,Me.height,0,ye,Fe,Me.data)}else if(b.isDataArrayTexture)if(He){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ze,re.width,re.height,re.depth),F)if(b.layerUpdates.size>0){const Z=El(re.width,re.height,b.format,b.type);for(const Q of b.layerUpdates){const me=re.data.subarray(Q*Z/re.data.BYTES_PER_ELEMENT,(Q+1)*Z/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,ye,Fe,me)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(b.isData3DTexture)He?(st&&t.texStorage3D(i.TEXTURE_3D,de,ze,re.width,re.height,re.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)):t.texImage3D(i.TEXTURE_3D,0,ze,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(b.isFramebufferTexture){if(st)if(He)t.texStorage2D(i.TEXTURE_2D,de,ze,re.width,re.height);else{let Z=re.width,Q=re.height;for(let me=0;me<de;me++)t.texImage2D(i.TEXTURE_2D,me,ze,Z,Q,0,ye,Fe,null),Z>>=1,Q>>=1}}else if(nt.length>0){if(He&&st){const Z=Ie(nt[0]);t.texStorage2D(i.TEXTURE_2D,de,ze,Z.width,Z.height)}for(let Z=0,Q=nt.length;Z<Q;Z++)Me=nt[Z],He?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ye,Fe,Me):t.texImage2D(i.TEXTURE_2D,Z,ze,ye,Fe,Me);b.generateMipmaps=!1}else if(He){if(st){const Z=Ie(re);t.texStorage2D(i.TEXTURE_2D,de,ze,Z.width,Z.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Fe,re)}else t.texImage2D(i.TEXTURE_2D,0,ze,ye,Fe,re);p(b)&&h(J),Ae.__version=j.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ne(w,b,W){if(b.image.length!==6)return;const J=Te(w,b),K=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+W);const j=n.get(K);if(K.version!==j.__version||J===!0){t.activeTexture(i.TEXTURE0+W);const Ae=rt.getPrimaries(rt.workingColorSpace),pe=b.colorSpace===Vn?null:rt.getPrimaries(b.colorSpace),_e=b.colorSpace===Vn||Ae===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Ze=b.isCompressedTexture||b.image[0].isCompressedTexture,re=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let Q=0;Q<6;Q++)!Ze&&!re?ye[Q]=_(b.image[Q],!0,s.maxCubemapSize):ye[Q]=re?b.image[Q].image:b.image[Q],ye[Q]=xt(b,ye[Q]);const Fe=ye[0],ze=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),nt=v(b.internalFormat,ze,Me,b.colorSpace),He=b.isVideoTexture!==!0,st=j.__version===void 0||J===!0,F=K.dataReady;let de=P(b,Fe);ue(i.TEXTURE_CUBE_MAP,b);let Z;if(Ze){He&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,nt,Fe.width,Fe.height);for(let Q=0;Q<6;Q++){Z=ye[Q].mipmaps;for(let me=0;me<Z.length;me++){const ge=Z[me];b.format!==Sn?ze!==null?He?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,ge.width,ge.height,ze,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,nt,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,ge.width,ge.height,ze,Me,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,nt,ge.width,ge.height,0,ze,Me,ge.data)}}}else{if(Z=b.mipmaps,He&&st){Z.length>0&&de++;const Q=Ie(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,nt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){He?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ye[Q].width,ye[Q].height,ze,Me,ye[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,nt,ye[Q].width,ye[Q].height,0,ze,Me,ye[Q].data);for(let me=0;me<Z.length;me++){const Oe=Z[me].image[Q].image;He?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Oe.width,Oe.height,ze,Me,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,nt,Oe.width,Oe.height,0,ze,Me,Oe.data)}}else{He?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ze,Me,ye[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,nt,ze,Me,ye[Q]);for(let me=0;me<Z.length;me++){const ge=Z[me];He?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,ze,Me,ge.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,nt,ze,Me,ge.image[Q])}}}p(b)&&h(i.TEXTURE_CUBE_MAP),j.__version=K.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ve(w,b,W,J,K,j){const Ae=r.convert(W.format,W.colorSpace),pe=r.convert(W.type),_e=v(W.internalFormat,Ae,pe,W.colorSpace),Ze=n.get(b),re=n.get(W);if(re.__renderTarget=b,!Ze.__hasExternalTextures){const ye=Math.max(1,b.width>>j),Fe=Math.max(1,b.height>>j);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,j,_e,ye,Fe,b.depth,0,Ae,pe,null):t.texImage2D(K,j,_e,ye,Fe,0,Ae,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,re.__webglTexture,0,et(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,re.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(w,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){const J=b.depthTexture,K=J&&J.isDepthTexture?J.type:null,j=x(b.stencilBuffer,K),Ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=et(b);tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,j,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,w)}else{const J=b.textures;for(let K=0;K<J.length;K++){const j=J[K],Ae=r.convert(j.format,j.colorSpace),pe=r.convert(j.type),_e=v(j.internalFormat,Ae,pe,j.colorSpace),Ze=et(b);W&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,_e,b.width,b.height):tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);const K=J.__webglTexture,j=et(b);if(b.depthTexture.format===Ji)tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===ss)tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ee(w){const b=n.get(w),W=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=J}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");be(b.__webglFramebuffer,w)}else if(W){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),ae(b.__webglDepthbuffer[J],w,!1);else{const K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ae(b.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(w,b,W){const J=n.get(w);b!==void 0&&ve(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ee(w)}function lt(w){const b=w.texture,W=n.get(w),J=n.get(b);w.addEventListener("dispose",T);const K=w.textures,j=w.isWebGLCubeRenderTarget===!0,Ae=K.length>1;if(Ae||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[pe]=[];for(let _e=0;_e<b.mipmaps.length;_e++)W.__webglFramebuffer[pe][_e]=i.createFramebuffer()}else W.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)W.__webglFramebuffer[pe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let pe=0,_e=K.length;pe<_e;pe++){const Ze=n.get(K[pe]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&tt(w)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pe=0;pe<K.length;pe++){const _e=K[pe];W.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pe]);const Ze=r.convert(_e.format,_e.colorSpace),re=r.convert(_e.type),ye=v(_e.internalFormat,Ze,re,_e.colorSpace,w.isXRRenderTarget===!0),Fe=et(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ye,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,W.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(W.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ue(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ve(W.__webglFramebuffer[pe][_e],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else ve(W.__webglFramebuffer[pe],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(b)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let pe=0,_e=K.length;pe<_e;pe++){const Ze=K[pe],re=n.get(Ze);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),ue(i.TEXTURE_2D,Ze),ve(W.__webglFramebuffer,w,Ze,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),p(Ze)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,J.__webglTexture),ue(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ve(W.__webglFramebuffer[_e],w,b,i.COLOR_ATTACHMENT0,pe,_e);else ve(W.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,pe,0);p(b)&&h(pe),t.unbindTexture()}w.depthBuffer&&Ee(w)}function Xe(w){const b=w.textures;for(let W=0,J=b.length;W<J;W++){const K=b[W];if(p(K)){const j=M(w),Ae=n.get(K).__webglTexture;t.bindTexture(j,Ae),h(j),t.unbindTexture()}}}const Ye=[],U=[];function Ct(w){if(w.samples>0){if(tt(w)===!1){const b=w.textures,W=w.width,J=w.height;let K=i.COLOR_BUFFER_BIT;const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(w),pe=b.length>1;if(pe)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[_e]);const Ze=n.get(b[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,K,i.NEAREST),l===!0&&(Ye.length=0,U.length=0,Ye.push(i.COLOR_ATTACHMENT0+_e),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ye.push(j),U.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[_e]);const Ze=n.get(b[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function et(w){return Math.min(s.maxSamples,w.samples)}function tt(w){const b=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(w){const b=o.render.frame;u.get(w)!==b&&(u.set(w,b),w.update())}function xt(w,b){const W=w.colorSpace,J=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||W!==as&&W!==Vn&&(rt.getTransfer(W)===mt?(J!==Sn||K!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Ie(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=I,this.rebindTextures=ke,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=tt}function Xm(i,e){function t(n,s=Vn){let r;const o=rt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===na)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Is)return i.HALF_FLOAT;if(n===rc)return i.ALPHA;if(n===oc)return i.RGB;if(n===Sn)return i.RGBA;if(n===ac)return i.LUMINANCE;if(n===lc)return i.LUMINANCE_ALPHA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===oa)return i.RED_INTEGER;if(n===cc)return i.RG;if(n===aa)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===Eo||n===wo||n===To)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===Ro||n===Co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===Ro)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Co)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Lo||n===Do||n===Io||n===Uo||n===Fo||n===No||n===Oo||n===Bo||n===ko||n===zo||n===Ho||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_r||n===Wo||n===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_r)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===qo||n===$o||n===Yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class qm extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Qe extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $m={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),h=this._getHandJoint(c,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($m)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zm=`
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

}`;class jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:Ym,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Km extends Ei{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,g=null;const _=new jm,p=t.getContextAttributes();let h=null,M=null;const v=[],x=[],P=new fe;let A=null;const T=new rn;T.viewport=new _t;const R=new rn;R.viewport=new _t;const S=[T,R],y=new qm;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=v[Y];return ne===void 0&&(ne=new Qr,v[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=v[Y];return ne===void 0&&(ne=new Qr,v[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=v[Y];return ne===void 0&&(ne=new Qr,v[Y]=ne),ne.getHandSpace()};function z(Y){const ne=x.indexOf(Y.inputSource);if(ne===-1)return;const ve=v[ne];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<v.length;Y++){const ne=x[Y];ne!==null&&(x[Y]=null,v[Y].disconnect(ne))}C=null,D=null,_.reset(),e.setRenderTarget(h),m=null,f=null,d=null,s=null,M=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Si(m.framebufferWidth,m.framebufferHeight,{format:Sn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ne=null,ve=null,ae=null;p.depth&&(ae=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?ss:Ji,ve=p.stencil?is:yi);const be={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Si(f.textureWidth,f.textureHeight,{format:Sn,type:Xn,depthTexture:new wc(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(Y){for(let ne=0;ne<Y.removed.length;ne++){const ve=Y.removed[ne],ae=x.indexOf(ve);ae>=0&&(x[ae]=null,v[ae].disconnect(ve))}for(let ne=0;ne<Y.added.length;ne++){const ve=Y.added[ne];let ae=x.indexOf(ve);if(ae===-1){for(let Ee=0;Ee<v.length;Ee++)if(Ee>=x.length){x.push(ve),ae=Ee;break}else if(x[Ee]===null){x[Ee]=ve,ae=Ee;break}if(ae===-1)break}const be=v[ae];be&&be.connect(ve)}}const H=new L,$=new L;function I(Y,ne,ve){H.setFromMatrixPosition(ne.matrixWorld),$.setFromMatrixPosition(ve.matrixWorld);const ae=H.distanceTo($),be=ne.projectionMatrix.elements,Ee=ve.projectionMatrix.elements,ke=be[14]/(be[10]-1),lt=be[14]/(be[10]+1),Xe=(be[9]+1)/be[5],Ye=(be[9]-1)/be[5],U=(be[8]-1)/be[0],Ct=(Ee[8]+1)/Ee[0],et=ke*U,tt=ke*Ct,Ne=ae/(-U+Ct),xt=Ne*-U;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xt),Y.translateZ(Ne),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ie=ke+Ne,w=lt+Ne,b=et-xt,W=tt+(ae-xt),J=Xe*lt/w*Ie,K=Ye*lt/w*Ie;Y.projectionMatrix.makePerspective(b,W,J,K,Ie,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ne=Y.near,ve=Y.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),y.near=R.near=T.near=ne,y.far=R.far=T.far=ve,(C!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,D=y.far),T.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,y.layers.mask=T.layers.mask|R.layers.mask;const ae=Y.parent,be=y.cameras;q(y,ae);for(let Ee=0;Ee<be.length;Ee++)q(be[Ee],ae);be.length===2?I(y,T,R):y.projectionMatrix.copy(T.projectionMatrix),ee(Y,y,ae)};function ee(Y,ne,ve){ve===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let te=null;function ue(Y,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){const ve=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ae=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,ae=!0);for(let Ee=0;Ee<ve.length;Ee++){const ke=ve[Ee];let lt=null;if(m!==null)lt=m.getViewport(ke);else{const Ye=d.getViewSubImage(f,ke);lt=Ye.viewport,Ee===0&&(e.setRenderTargetTextures(M,Ye.colorTexture,f.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(M))}let Xe=S[Ee];Xe===void 0&&(Xe=new rn,Xe.layers.enable(Ee),Xe.viewport=new _t,S[Ee]=Xe),Xe.matrix.fromArray(ke.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(ke.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(lt.x,lt.y,lt.width,lt.height),Ee===0&&(y.matrix.copy(Xe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ae===!0&&y.cameras.push(Xe)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){const Ee=d.getDepthInformation(ve[0]);Ee&&Ee.isValid&&Ee.texture&&_.init(e,Ee,s.renderState)}}for(let ve=0;ve<v.length;ve++){const ae=x[ve],be=v[ve];ae!==null&&be!==void 0&&be.update(ae,ne,c||o)}te&&te(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Te=new bc;Te.setAnimationLoop(ue),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}}const hi=new Pn,Jm=new pt;function Qm(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Mc(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,M,v,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,M,v):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Jt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Jt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const M=e.get(h),v=M.envMap,x=M.envMapRotation;v&&(p.envMap.value=v,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),p.envMapRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(hi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,M,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*M,p.scale.value=v*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,M){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const M=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e0(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",p));const P=v.program;n.updateUBOMapping(M,P);const A=e.render.frame;r[M.id]!==A&&(f(M),r[M.id]=A)}function u(M){const v=d();M.__bindingPointIndex=v;const x=i.createBuffer(),P=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=s[M.id],x=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,T=x.length;A<T;A++){const R=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,y=R.length;S<y;S++){const C=R[S];if(m(C,A,S,P)===!0){const D=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let k=0;k<z.length;k++){const H=z[k],$=_(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+N,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,v,x,P){const A=M.value,T=v+"_"+x;if(P[T]===void 0)return typeof A=="number"||typeof A=="boolean"?P[T]=A:P[T]=A.clone(),!0;{const R=P[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return P[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(M){const v=M.uniforms;let x=0;const P=16;for(let T=0,R=v.length;T<R;T++){const S=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,C=S.length;y<C;y++){const D=S[y],z=Array.isArray(D.value)?D.value:[D.value];for(let N=0,k=z.length;N<k;N++){const H=z[N],$=_(H),I=x%P,q=I%$.boundary,ee=I+q;x+=q,ee!==0&&P-ee<$.storage&&(x+=P-ee),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=$.storage}}}const A=x%P;return A>0&&(x+=P-A),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function h(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class t0{constructor(e={}){const{canvas:t=Vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=ii,this.toneMappingExposure=1;const x=this;let P=!1,A=0,T=0,R=null,S=-1,y=null;const C=new _t,D=new _t;let z=null;const N=new Je(0);let k=0,H=t.width,$=t.height,I=1,q=null,ee=null;const te=new _t(0,0,H,$),ue=new _t(0,0,H,$);let Te=!1;const Y=new ha;let ne=!1,ve=!1;const ae=new pt,be=new pt,Ee=new L,ke=new _t,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Ye(){return R===null?I:1}let U=n;function Ct(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ta}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){const B="webgl2";if(U=Ct(B,E),U===null)throw Ct(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let et,tt,Ne,xt,Ie,w,b,W,J,K,j,Ae,pe,_e,Ze,re,ye,Fe,ze,Me,nt,He,st,F;function de(){et=new op(U),et.init(),He=new Xm(U,et),tt=new ep(U,et,e,He),Ne=new Vm(U,et),tt.reverseDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),xt=new cp(U),Ie=new Am,w=new Wm(U,et,Ne,Ie,tt,He,xt),b=new np(x),W=new rp(x),J=new md(U),st=new Jf(U,J),K=new ap(U,J,xt,st),j=new dp(U,K,J,xt),ze=new up(U,tt,w),re=new tp(Ie),Ae=new Tm(x,b,W,et,tt,st,re),pe=new Qm(x,Ie),_e=new Cm,Ze=new Fm(et),Fe=new Kf(x,b,W,Ne,j,m,l),ye=new zm(x,j,tt),F=new e0(U,xt,tt,Ne),Me=new Qf(U,et,xt),nt=new lp(U,et,xt),xt.programs=Ae.programs,x.capabilities=tt,x.extensions=et,x.properties=Ie,x.renderLists=_e,x.shadowMap=ye,x.state=Ne,x.info=xt}de();const Z=new Km(x,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(E){E!==void 0&&(I=E,this.setSize(H,$,!1))},this.getSize=function(E){return E.set(H,$)},this.setSize=function(E,B,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,$=B,t.width=Math.floor(E*I),t.height=Math.floor(B*I),X===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(H*I,$*I).floor()},this.setDrawingBufferSize=function(E,B,X){H=E,$=B,I=X,t.width=Math.floor(E*X),t.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,B,X,V){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,B,X,V),Ne.viewport(C.copy(te).multiplyScalar(I).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,B,X,V){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,B,X,V),Ne.scissor(D.copy(ue).multiplyScalar(I).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){Ne.setScissorTest(Te=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(E=!0,B=!0,X=!0){let V=0;if(E){let O=!1;if(R!==null){const se=R.texture.format;O=se===la||se===aa||se===oa}if(O){const se=R.texture.type,xe=se===Xn||se===yi||se===As||se===is||se===ia||se===sa,Re=Fe.getClearColor(),Ce=Fe.getClearAlpha(),We=Re.r,qe=Re.g,Pe=Re.b;xe?(g[0]=We,g[1]=qe,g[2]=Pe,g[3]=Ce,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=We,_[1]=qe,_[2]=Pe,_[3]=Ce,U.clearBufferiv(U.COLOR,0,_))}else V|=U.COLOR_BUFFER_BIT}B&&(V|=U.DEPTH_BUFFER_BIT),X&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),_e.dispose(),Ze.dispose(),Ie.dispose(),b.dispose(),W.dispose(),j.dispose(),st.dispose(),F.dispose(),Ae.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ce),Z.removeEventListener("sessionend",oe),Le.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=xt.autoReset,B=ye.enabled,X=ye.autoUpdate,V=ye.needsUpdate,O=ye.type;de(),xt.autoReset=E,ye.enabled=B,ye.autoUpdate=X,ye.needsUpdate=V,ye.type=O}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Oe(E){const B=E.target;B.removeEventListener("dispose",Oe),bt(B)}function bt(E){Ot(E),Ie.remove(E)}function Ot(E){const B=Ie.get(E).programs;B!==void 0&&(B.forEach(function(X){Ae.releaseProgram(X)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,V,O,se){B===null&&(B=lt);const xe=O.isMesh&&O.matrixWorld.determinant()<0,Re=ft(E,B,X,V,O);Ne.setMaterial(V,xe);let Ce=X.index,We=1;if(V.wireframe===!0){if(Ce=K.getWireframeAttribute(X),Ce===void 0)return;We=2}const qe=X.drawRange,Pe=X.attributes.position;let at=qe.start*We,vt=(qe.start+qe.count)*We;se!==null&&(at=Math.max(at,se.start*We),vt=Math.min(vt,(se.start+se.count)*We)),Ce!==null?(at=Math.max(at,0),vt=Math.min(vt,Ce.count)):Pe!=null&&(at=Math.max(at,0),vt=Math.min(vt,Pe.count));const yt=vt-at;if(yt<0||yt===1/0)return;st.setup(O,V,Re,X,Ce);let jt,ut=Me;if(Ce!==null&&(jt=J.get(Ce),ut=nt,ut.setIndex(jt)),O.isMesh)V.wireframe===!0?(Ne.setLineWidth(V.wireframeLinewidth*Ye()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(O.isLine){let Ue=V.linewidth;Ue===void 0&&(Ue=1),Ne.setLineWidth(Ue*Ye()),O.isLineSegments?ut.setMode(U.LINES):O.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else O.isPoints?ut.setMode(U.POINTS):O.isSprite&&ut.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ue=O._multiDrawStarts,Dn=O._multiDrawCounts,dt=O._multiDrawCount,pn=Ce?J.get(Ce).bytesPerElement:1,Ai=Ie.get(V).currentProgram.getUniforms();for(let en=0;en<dt;en++)Ai.setValue(U,"_gl_DrawID",en),ut.render(Ue[en]/pn,Dn[en])}else if(O.isInstancedMesh)ut.renderInstances(at,yt,O.count);else if(X.isInstancedBufferGeometry){const Ue=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Dn=Math.min(X.instanceCount,Ue);ut.renderInstances(at,yt,Dn)}else ut.render(at,yt)};function ot(E,B,X){E.transparent===!0&&E.side===Mn&&E.forceSinglePass===!1?(E.side=Jt,E.needsUpdate=!0,ct(E,B,X),E.side=si,E.needsUpdate=!0,ct(E,B,X),E.side=Mn):ct(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),h=Ze.get(X),h.init(B),v.push(h),X.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),E!==X&&E.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),h.setupLights();const V=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const se=O.material;if(se)if(Array.isArray(se))for(let xe=0;xe<se.length;xe++){const Re=se[xe];ot(Re,X,O),V.add(Re)}else ot(se,X,O),V.add(se)}),v.pop(),h=null,V},this.compileAsync=function(E,B,X=null){const V=this.compile(E,B,X);return new Promise(O=>{function se(){if(V.forEach(function(xe){Ie.get(xe).currentProgram.isReady()&&V.delete(xe)}),V.size===0){O(E);return}setTimeout(se,10)}et.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Qt=null;function fn(E){Qt&&Qt(E)}function ce(){Le.stop()}function oe(){Le.start()}const Le=new bc;Le.setAnimationLoop(fn),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(E){Qt=E,Z.setAnimationLoop(E),E===null?Le.stop():Le.start()},Z.addEventListener("sessionstart",ce),Z.addEventListener("sessionend",oe),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,R),h=Ze.get(E,v.length),h.init(B),v.push(h),be.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(be),ve=this.localClippingEnabled,ne=re.init(this.clippingPlanes,ve),p=_e.get(E,M.length),p.init(),M.push(p),Z.enabled===!0&&Z.isPresenting===!0){const se=x.xr.getDepthSensingMesh();se!==null&&ht(se,B,-1/0,x.sortObjects)}ht(E,B,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(q,ee),Xe=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Xe&&Fe.addToRenderList(p,E),this.info.render.frame++,ne===!0&&re.beginShadows();const X=h.state.shadowsArray;ye.render(X,E,B),ne===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,O=p.transmissive;if(h.setupLights(),B.isArrayCamera){const se=B.cameras;if(O.length>0)for(let xe=0,Re=se.length;xe<Re;xe++){const Ce=se[xe];Lt(V,O,E,Ce)}Xe&&Fe.render(E);for(let xe=0,Re=se.length;xe<Re;xe++){const Ce=se[xe];kt(p,E,Ce,Ce.viewport)}}else O.length>0&&Lt(V,O,E,B),Xe&&Fe.render(E),kt(p,E,B);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,B),st.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(h=v[v.length-1],ne===!0&&re.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function ht(E,B,X,V){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){V&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);const xe=j.update(E),Re=E.material;Re.visible&&p.push(E,xe,Re,X,ke.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const xe=j.update(E),Re=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ke.copy(xe.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(Re)){const Ce=xe.groups;for(let We=0,qe=Ce.length;We<qe;We++){const Pe=Ce[We],at=Re[Pe.materialIndex];at&&at.visible&&p.push(E,xe,at,X,ke.z,Pe)}}else Re.visible&&p.push(E,xe,Re,X,ke.z,null)}}const se=E.children;for(let xe=0,Re=se.length;xe<Re;xe++)ht(se[xe],B,X,V)}function kt(E,B,X,V){const O=E.opaque,se=E.transmissive,xe=E.transparent;h.setupLightsView(X),ne===!0&&re.setGlobalState(x.clippingPlanes,X),V&&Ne.viewport(C.copy(V)),O.length>0&&Ge(O,B,X),se.length>0&&Ge(se,B,X),xe.length>0&&Ge(xe,B,X),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Lt(E,B,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[V.id]===void 0&&(h.state.transmissionRenderTarget[V.id]=new Si(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Is:Xn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const se=h.state.transmissionRenderTarget[V.id],xe=V.viewport||C;se.setSize(xe.z,xe.w);const Re=x.getRenderTarget();x.setRenderTarget(se),x.getClearColor(N),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Fe.render(X);const Ce=x.toneMapping;x.toneMapping=ii;const We=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),h.setupLightsView(V),ne===!0&&re.setGlobalState(x.clippingPlanes,V),Ge(E,X,V),w.updateMultisampleRenderTarget(se),w.updateRenderTargetMipmap(se),et.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Pe=0,at=B.length;Pe<at;Pe++){const vt=B[Pe],yt=vt.object,jt=vt.geometry,ut=vt.material,Ue=vt.group;if(ut.side===Mn&&yt.layers.test(V.layers)){const Dn=ut.side;ut.side=Jt,ut.needsUpdate=!0,Ke(yt,X,V,jt,ut,Ue),ut.side=Dn,ut.needsUpdate=!0,qe=!0}}qe===!0&&(w.updateMultisampleRenderTarget(se),w.updateRenderTargetMipmap(se))}x.setRenderTarget(Re),x.setClearColor(N,k),We!==void 0&&(V.viewport=We),x.toneMapping=Ce}function Ge(E,B,X){const V=B.isScene===!0?B.overrideMaterial:null;for(let O=0,se=E.length;O<se;O++){const xe=E[O],Re=xe.object,Ce=xe.geometry,We=V===null?xe.material:V,qe=xe.group;Re.layers.test(X.layers)&&Ke(Re,B,X,Ce,We,qe)}}function Ke(E,B,X,V,O,se){E.onBeforeRender(x,B,X,V,O,se),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,B,X,V,E,se),O.transparent===!0&&O.side===Mn&&O.forceSinglePass===!1?(O.side=Jt,O.needsUpdate=!0,x.renderBufferDirect(X,B,V,O,E,se),O.side=si,O.needsUpdate=!0,x.renderBufferDirect(X,B,V,O,E,se),O.side=Mn):x.renderBufferDirect(X,B,V,O,E,se),E.onAfterRender(x,B,X,V,O,se)}function ct(E,B,X){B.isScene!==!0&&(B=lt);const V=Ie.get(E),O=h.state.lights,se=h.state.shadowsArray,xe=O.state.version,Re=Ae.getParameters(E,O.state,se,B,X),Ce=Ae.getProgramCacheKey(Re);let We=V.programs;V.environment=E.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(E.isMeshStandardMaterial?W:b).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",Oe),We=new Map,V.programs=We);let qe=We.get(Ce);if(qe!==void 0){if(V.currentProgram===qe&&V.lightsStateVersion===xe)return De(E,Re),qe}else Re.uniforms=Ae.getUniforms(E),E.onBeforeCompile(Re,x),qe=Ae.acquireProgram(Re,Ce),We.set(Ce,qe),V.uniforms=Re.uniforms;const Pe=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=re.uniform),De(E,Re),V.needsLights=an(E),V.lightsStateVersion=xe,V.needsLights&&(Pe.ambientLightColor.value=O.state.ambient,Pe.lightProbe.value=O.state.probe,Pe.directionalLights.value=O.state.directional,Pe.directionalLightShadows.value=O.state.directionalShadow,Pe.spotLights.value=O.state.spot,Pe.spotLightShadows.value=O.state.spotShadow,Pe.rectAreaLights.value=O.state.rectArea,Pe.ltc_1.value=O.state.rectAreaLTC1,Pe.ltc_2.value=O.state.rectAreaLTC2,Pe.pointLights.value=O.state.point,Pe.pointLightShadows.value=O.state.pointShadow,Pe.hemisphereLights.value=O.state.hemi,Pe.directionalShadowMap.value=O.state.directionalShadowMap,Pe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pe.spotShadowMap.value=O.state.spotShadowMap,Pe.spotLightMatrix.value=O.state.spotLightMatrix,Pe.spotLightMap.value=O.state.spotLightMap,Pe.pointShadowMap.value=O.state.pointShadowMap,Pe.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=qe,V.uniformsList=null,qe}function Ve(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=xr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function De(E,B){const X=Ie.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function ft(E,B,X,V,O){B.isScene!==!0&&(B=lt),w.resetTextureUnits();const se=B.fog,xe=V.isMeshStandardMaterial?B.environment:null,Re=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:as,Ce=(V.isMeshStandardMaterial?W:b).get(V.envMap||xe),We=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!X.morphAttributes.position,at=!!X.morphAttributes.normal,vt=!!X.morphAttributes.color;let yt=ii;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=x.toneMapping);const jt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ut=jt!==void 0?jt.length:0,Ue=Ie.get(V),Dn=h.state.lights;if(ne===!0&&(ve===!0||E!==y)){const ln=E===y&&V.id===S;re.setState(V,E,ln)}let dt=!1;V.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Dn.state.version||Ue.outputColorSpace!==Re||O.isBatchedMesh&&Ue.batching===!1||!O.isBatchedMesh&&Ue.batching===!0||O.isBatchedMesh&&Ue.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ue.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ue.instancing===!1||!O.isInstancedMesh&&Ue.instancing===!0||O.isSkinnedMesh&&Ue.skinning===!1||!O.isSkinnedMesh&&Ue.skinning===!0||O.isInstancedMesh&&Ue.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ue.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ue.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ue.instancingMorph===!1&&O.morphTexture!==null||Ue.envMap!==Ce||V.fog===!0&&Ue.fog!==se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==re.numPlanes||Ue.numIntersection!==re.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==qe||Ue.morphTargets!==Pe||Ue.morphNormals!==at||Ue.morphColors!==vt||Ue.toneMapping!==yt||Ue.morphTargetsCount!==ut)&&(dt=!0):(dt=!0,Ue.__version=V.version);let pn=Ue.currentProgram;dt===!0&&(pn=ct(V,B,O));let Ai=!1,en=!1,cs=!1;const St=pn.getUniforms(),En=Ue.uniforms;if(Ne.useProgram(pn.program)&&(Ai=!0,en=!0,cs=!0),V.id!==S&&(S=V.id,en=!0),Ai||y!==E){Ne.buffers.depth.getReversed()?(ae.copy(E.projectionMatrix),Wu(ae),Xu(ae),St.setValue(U,"projectionMatrix",ae)):St.setValue(U,"projectionMatrix",E.projectionMatrix),St.setValue(U,"viewMatrix",E.matrixWorldInverse);const qn=St.map.cameraPosition;qn!==void 0&&qn.setValue(U,Ee.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,en=!0,cs=!0)}if(O.isSkinnedMesh){St.setOptional(U,O,"bindMatrix"),St.setOptional(U,O,"bindMatrixInverse");const ln=O.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),St.setValue(U,"boneTexture",ln.boneTexture,w))}O.isBatchedMesh&&(St.setOptional(U,O,"batchingTexture"),St.setValue(U,"batchingTexture",O._matricesTexture,w),St.setOptional(U,O,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",O._indirectTexture,w),St.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",O._colorsTexture,w));const us=X.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&ze.update(O,X,pn),(en||Ue.receiveShadow!==O.receiveShadow)&&(Ue.receiveShadow=O.receiveShadow,St.setValue(U,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(En.envMap.value=Ce,En.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(En.envMapIntensity.value=B.environmentIntensity),en&&(St.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&Mt(En,cs),se&&V.fog===!0&&pe.refreshFogUniforms(En,se),pe.refreshMaterialUniforms(En,V,I,$,h.state.transmissionRenderTarget[E.id]),xr.upload(U,Ve(Ue),En,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(xr.upload(U,Ve(Ue),En,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(U,"center",O.center),St.setValue(U,"modelViewMatrix",O.modelViewMatrix),St.setValue(U,"normalMatrix",O.normalMatrix),St.setValue(U,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const ln=V.uniformsGroups;for(let qn=0,$n=ln.length;qn<$n;qn++){const wa=ln[qn];F.update(wa,pn),F.bind(wa,pn)}}return pn}function Mt(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function an(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,X){Ie.get(E.texture).__webglTexture=B,Ie.get(E.depthTexture).__webglTexture=X;const V=Ie.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=X===void 0,V.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const X=Ie.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){R=E,A=B,T=X;let V=!0,O=null,se=!1,xe=!1;if(E){const Ce=Ie.get(E);if(Ce.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(U.FRAMEBUFFER,null),V=!1;else if(Ce.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Ce.__hasExternalTextures)w.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pe=E.depthTexture;if(Ce.__boundDepthTexture!==Pe){if(Pe!==null&&Ie.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const We=E.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(xe=!0);const qe=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?O=qe[B][X]:O=qe[B],se=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?O=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?O=qe[X]:O=qe,C.copy(E.viewport),D.copy(E.scissor),z=E.scissorTest}else C.copy(te).multiplyScalar(I).floor(),D.copy(ue).multiplyScalar(I).floor(),z=Te;if(Ne.bindFramebuffer(U.FRAMEBUFFER,O)&&V&&Ne.drawBuffers(E,O),Ne.viewport(C),Ne.scissor(D),Ne.setScissorTest(z),se){const Ce=Ie.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,X)}else if(xe){const Ce=Ie.get(E.texture),We=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.__webglTexture,X||0,We)}S=-1},this.readRenderTargetPixels=function(E,B,X,V,O,se,xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){Ne.bindFramebuffer(U.FRAMEBUFFER,Re);try{const Ce=E.texture,We=Ce.format,qe=Ce.type;if(!tt.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-V&&X>=0&&X<=E.height-O&&U.readPixels(B,X,V,O,He.convert(We),He.convert(qe),se)}finally{const Ce=R!==null?Ie.get(R).__webglFramebuffer:null;Ne.bindFramebuffer(U.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,V,O,se,xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){const Ce=E.texture,We=Ce.format,qe=Ce.type;if(!tt.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-V&&X>=0&&X<=E.height-O){Ne.bindFramebuffer(U.FRAMEBUFFER,Re);const Pe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(B,X,V,O,He.convert(We),He.convert(qe),0);const at=R!==null?Ie.get(R).__webglFramebuffer:null;Ne.bindFramebuffer(U.FRAMEBUFFER,at);const vt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Gu(U,vt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(Pe),U.deleteSync(vt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,X=0){E.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-X),O=Math.floor(E.image.width*V),se=Math.floor(E.image.height*V),xe=B!==null?B.x:0,Re=B!==null?B.y:0;w.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,xe,Re,O,se),Ne.unbindTexture()},this.copyTextureToTexture=function(E,B,X=null,V=null,O=0){E.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],B=arguments[2],O=arguments[3]||0,X=null);let se,xe,Re,Ce,We,qe,Pe,at,vt;const yt=E.isCompressedTexture?E.mipmaps[O]:E.image;X!==null?(se=X.max.x-X.min.x,xe=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,We=X.min.y,qe=X.isBox3?X.min.z:0):(se=yt.width,xe=yt.height,Re=yt.depth||1,Ce=0,We=0,qe=0),V!==null?(Pe=V.x,at=V.y,vt=V.z):(Pe=0,at=0,vt=0);const jt=He.convert(B.format),ut=He.convert(B.type);let Ue;B.isData3DTexture?(w.setTexture3D(B,0),Ue=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(w.setTexture2DArray(B,0),Ue=U.TEXTURE_2D_ARRAY):(w.setTexture2D(B,0),Ue=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const Dn=U.getParameter(U.UNPACK_ROW_LENGTH),dt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),pn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ai=U.getParameter(U.UNPACK_SKIP_ROWS),en=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ce),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);const cs=E.isDataArrayTexture||E.isData3DTexture,St=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const En=Ie.get(E),us=Ie.get(B),ln=Ie.get(En.__renderTarget),qn=Ie.get(us.__renderTarget);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let $n=0;$n<Re;$n++)cs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,O,qe+$n),E.isDepthTexture?(St&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,O,vt+$n),U.blitFramebuffer(Ce,We,se,xe,Pe,at,se,xe,U.DEPTH_BUFFER_BIT,U.NEAREST)):St?U.copyTexSubImage3D(Ue,O,Pe,at,vt+$n,Ce,We,se,xe):U.copyTexSubImage2D(Ue,O,Pe,at,vt+$n,Ce,We,se,xe);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else St?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ue,O,Pe,at,vt,se,xe,Re,jt,ut,yt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,O,Pe,at,vt,se,xe,Re,jt,yt.data):U.texSubImage3D(Ue,O,Pe,at,vt,se,xe,Re,jt,ut,yt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,Pe,at,se,xe,jt,ut,yt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,Pe,at,yt.width,yt.height,jt,yt.data):U.texSubImage2D(U.TEXTURE_2D,O,Pe,at,se,xe,jt,ut,yt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Dn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,pn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ai),U.pixelStorei(U.UNPACK_SKIP_IMAGES,en),O===0&&B.generateMipmaps&&U.generateMipmap(Ue),Ne.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X=null,V=null,O=0){return E.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,V=arguments[1]||null,E=arguments[2],B=arguments[3],O=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,X,V,O)},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Ne.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,Ne.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}class pa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new pa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class n0 extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class i0 extends qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=on,u=on,d,f){super(null,o,a,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wl extends bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vi=new pt,Tl=new pt,ir=[],Al=new Ti,s0=new pt,ms=new ie,gs=new Us;class r0 extends ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Al.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Al)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),gs.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),Tl.multiplyMatrices(n,Vi),ms.matrixWorld=Tl,ms.raycast(e,ir);for(let o=0,a=ir.length;o<a;o++){const l=ir[o];l.instanceId=r,l.object=this,t.push(l)}ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new i0(new Float32Array(s*this.count),s,this.count,ra,Cn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Cs extends qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,m=(o-u)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,s=[],r=[],o=[],a=new L,l=new pt;for(let m=0;m<=e;m++){const g=m/e;s[m]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ut(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ut(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ma extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class o0 extends ma{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ga(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,m*=u,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const sr=new L,eo=new ga,to=new ga,no=new ga;class a0 extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(sr.subVectors(s[0],s[1]).add(s[0]),c=sr);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),eo.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,_,p),to.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,_,p),no.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),to.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),no.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(eo.calc(l),to.calc(l),no.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rl(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function l0(i,e){const t=1-i;return t*t*e}function c0(i,e){return 2*(1-i)*i*e}function u0(i,e){return i*i*e}function bs(i,e,t,n){return l0(i,e)+c0(i,t)+u0(i,n)}function d0(i,e){const t=1-i;return t*t*t*e}function h0(i,e){const t=1-i;return 3*t*t*i*e}function f0(i,e){return 3*(1-i)*i*i*e}function p0(i,e){return i*i*i*e}function Es(i,e,t,n,s){return d0(i,e)+h0(i,t)+f0(i,n)+p0(i,s)}class Pc extends Ln{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(e,s.x,r.x,o.x,a.x),Es(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class m0 extends Ln{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(e,s.x,r.x,o.x,a.x),Es(e,s.y,r.y,o.y,a.y),Es(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lc extends Ln{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class g0 extends Ln{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dc extends Ln{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(e,s.x,r.x,o.x),bs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _0 extends Ln{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(e,s.x,r.x,o.x),bs(e,s.y,r.y,o.y),bs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ic extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Rl(a,l.x,c.x,u.x,d.x),Rl(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new fe().fromArray(s))}return this}}var Cl=Object.freeze({__proto__:null,ArcCurve:o0,CatmullRomCurve3:a0,CubicBezierCurve:Pc,CubicBezierCurve3:m0,EllipseCurve:ma,LineCurve:Lc,LineCurve3:g0,QuadraticBezierCurve:Dc,QuadraticBezierCurve3:_0,SplineCurve:Ic});class x0 extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this}}class Pl extends x0{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Lc(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Dc(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Pc(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ic(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new ma(e,t,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class dn extends hn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],m=[];let g=0;const _=[],p=n/2;let h=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(m,2));function M(){const x=new L,P=new L;let A=0;const T=(t-e)/n;for(let R=0;R<=r;R++){const S=[],y=R/r,C=y*(t-e)+e;for(let D=0;D<=s;D++){const z=D/s,N=z*l+a,k=Math.sin(N),H=Math.cos(N);P.x=C*k,P.y=-y*n+p,P.z=C*H,d.push(P.x,P.y,P.z),x.set(k,T,H).normalize(),f.push(x.x,x.y,x.z),m.push(z,1-y),S.push(g++)}_.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const y=_[S][R],C=_[S+1][R],D=_[S+1][R+1],z=_[S][R+1];(e>0||S!==0)&&(u.push(y,C,z),A+=3),(t>0||S!==r-1)&&(u.push(C,D,z),A+=3)}c.addGroup(h,A,0),h+=A}function v(x){const P=g,A=new fe,T=new L;let R=0;const S=x===!0?e:t,y=x===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*y,0),f.push(0,y,0),m.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const N=D/s*l+a,k=Math.cos(N),H=Math.sin(N);T.x=S*H,T.y=p*y,T.z=S*k,d.push(T.x,T.y,T.z),f.push(0,y,0),A.x=k*.5+.5,A.y=H*.5*y+.5,m.push(A.x,A.y),g++}for(let D=0;D<s;D++){const z=P+D,N=C+D;x===!0?u.push(N,N+1,z):u.push(N+1,N,z),R+=3}c.addGroup(h,R,x===!0?1:2),h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _a extends hn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new L,x=new L,P=new L;for(let A=0;A<t.length;A+=3)m(t[A+0],v),m(t[A+1],x),m(t[A+2],P),l(v,x,P,M)}function l(M,v,x,P){const A=P+1,T=[];for(let R=0;R<=A;R++){T[R]=[];const S=M.clone().lerp(x,R/A),y=v.clone().lerp(x,R/A),C=A-R;for(let D=0;D<=C;D++)D===0&&R===A?T[R][D]=S:T[R][D]=S.clone().lerp(y,D/C)}for(let R=0;R<A;R++)for(let S=0;S<2*(A-R)-1;S++){const y=Math.floor(S/2);S%2===0?(f(T[R][y+1]),f(T[R+1][y]),f(T[R][y])):(f(T[R][y+1]),f(T[R+1][y+1]),f(T[R+1][y]))}}function c(M){const v=new L;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){const M=new L;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=p(M)/2/Math.PI+.5,P=h(M)/Math.PI+.5;o.push(x,1-P)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],P=o[M+4],A=Math.max(v,x,P),T=Math.min(v,x,P);A>.9&&T<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function m(M,v){const x=M*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){const M=new L,v=new L,x=new L,P=new L,A=new fe,T=new fe,R=new fe;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),A.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),P.copy(M).add(v).add(x).divideScalar(3);const C=p(P);_(A,y+0,M,C),_(T,y+2,v,C),_(R,y+4,x,C)}}function _(M,v,x,P){P<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=P/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function h(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.vertices,e.indices,e.radius,e.details)}}class Er extends _a{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Er(e.radius,e.detail)}}class Uc extends Pl{constructor(e){super(e),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Pl().fromJSON(s))}return this}}const v0={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Fc(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,d,f,m;if(n&&(r=E0(i,e,r,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let g=t;g<s;g+=t)d=i[g],f=i[g+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return Ps(r,o,t,a,l,m,0),o}};function Fc(i,e,t,n,s){let r,o;if(s===F0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Ll(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Ll(r,i[r],i[r+1],o);return o&&wr(o,o.next)&&(Ds(o),o=o.next),o}function bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wr(t,t.next)||Et(t.prev,t,t.next)===0)){if(Ds(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ps(i,e,t,n,s,r,o){if(!i)return;!o&&r&&C0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?y0(i,n,s,r):M0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ds(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=S0(bi(i),e,t),Ps(i,e,t,n,s,r,2)):o===2&&b0(i,e,t,n,s,r):Ps(bi(i),e,t,n,s,r,1);break}}}function M0(i){const e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=m&&Zi(s,a,r,l,o,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function y0(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Et(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,g=u<d?u<f?u:f:d<f?d:f,_=a>l?a>c?a:c:l>c?l:c,p=u>d?u>f?u:f:d>f?d:f,h=jo(m,g,e,t,n),M=jo(_,p,e,t,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=h&&x&&x.z<=M;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Zi(a,u,l,d,c,f,v.x,v.y)&&Et(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Zi(a,u,l,d,c,f,x.x,x.y)&&Et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=h;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Zi(a,u,l,d,c,f,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Zi(a,u,l,d,c,f,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function S0(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!wr(s,r)&&Nc(s,n,n.next,r)&&Ls(s,r)&&Ls(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ds(n),Ds(n.next),n=i=r),n=n.next}while(n!==i);return bi(n)}function b0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D0(o,a)){let l=Oc(o,a);o=bi(o,o.next),l=bi(l,l.next),Ps(o,e,t,n,s,r,0),Ps(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function E0(i,e,t,n){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Fc(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(L0(c));for(s.sort(w0),r=0;r<s.length;r++)t=T0(s[r],t);return t}function w0(i,e){return i.x-e.x}function T0(i,e){const t=A0(i,e);if(!t)return e;const n=Oc(t,i);return bi(n,n.next),bi(t,t.next)}function A0(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Zi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Ls(t,i)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&R0(s,t)))&&(s=t,u=d)),t=t.next;while(t!==a);return s}function R0(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function C0(i,e,t,n){let s=i;do s.z===0&&(s.z=jo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,P0(s)}function P0(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function jo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function L0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function D0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!I0(i,e)&&(Ls(i,e)&&Ls(e,i)&&U0(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||wr(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wr(i,e){return i.x===e.x&&i.y===e.y}function Nc(i,e,t,n){const s=or(Et(i,e,t)),r=or(Et(i,e,n)),o=or(Et(t,n,i)),a=or(Et(t,n,e));return!!(s!==r&&o!==a||s===0&&rr(i,t,e)||r===0&&rr(i,n,e)||o===0&&rr(t,i,n)||a===0&&rr(t,e,n))}function rr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function or(i){return i>0?1:i<0?-1:0}function I0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ls(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function U0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Oc(i,e){const t=new Ko(i.i,i.x,i.y),n=new Ko(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ll(i,e,t,n){const s=new Ko(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ko(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function F0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ws{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ws.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Dl(e),Il(n,e);let o=e.length;t.forEach(Dl);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Il(n,t[l]);const a=v0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Dl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Il(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class xa extends hn{constructor(e=new Uc([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(r,3)),this.setAttribute("uv",new Tt(o,2));function c(u){const d=s.length/3,f=u.extractPoints(t);let m=f.shape;const g=f.holes;ws.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,h=g.length;p<h;p++){const M=g[p];ws.isClockWise(M)===!0&&(g[p]=M.reverse())}const _=ws.triangulateShape(m,g);for(let p=0,h=g.length;p<h;p++){const M=g[p];m=m.concat(M)}for(let p=0,h=m.length;p<h;p++){const M=m[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,h=_.length;p<h;p++){const M=_[p],v=M[0]+d,x=M[1]+d,P=M[2]+d;n.push(v,x,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return N0(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new xa(n,e.curveSegments)}}function N0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class va extends hn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new L,f=new L,m=[],g=[],_=[],p=[];for(let h=0;h<=n;h++){const M=[],v=h/n;let x=0;h===0&&o===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){const A=P/t;d.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(A+x,1-v),M.push(c++)}u.push(M)}for(let h=0;h<n;h++)for(let M=0;M<t;M++){const v=u[h][M+1],x=u[h][M],P=u[h+1][M],A=u[h+1][M+1];(h!==0||o>0)&&m.push(v,x,A),(h!==n-1||l<Math.PI)&&m.push(x,P,A)}this.setIndex(m),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ma extends hn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new L,d=new L,f=new L;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,M=(s+1)*m+g;o.push(_,p,M),o.push(p,h,M)}this.setIndex(o),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ma(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Se extends Fs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class O0 extends Se{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ya extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class B0 extends ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const io=new pt,Ul=new L,Fl=new L;class Bc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Fl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fl),t.updateMatrixWorld(),io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nl=new pt,_s=new L,so=new L;class k0 extends Bc{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(e.matrixWorld),n.position.copy(_s),so.copy(n.position),so.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(so),n.updateMatrixWorld(),s.makeTranslation(-_s.x,-_s.y,-_s.z),Nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl)}}class Ol extends ya{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new k0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class z0 extends Bc{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bl extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new z0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const kl=new pt;class H0{constructor(e,t,n=0,s=1/0){this.ray=new ua(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kl),this}intersectObject(e,t=!0,n=[]){return Jo(e,this,n,t),n.sort(zl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jo(e[s],this,n,t);return n.sort(zl),n}}function zl(i,e){return i.distance-e.distance}function Jo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Jo(r[o],e,t,!0)}}class Hl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class V0 extends Ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ta}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ta);const wt={x:.9,z:.95},Bn={columnLinesX:[-25,-15,-5,5,15,25],columnLinesZ:[-10,-2,2,10],truss:{xMin:-25,xMax:-5,yMin:6.2,yMax:7.2,zPositions:[-10,-2,2,10]}},it={lengthX:51,xMin:-25.5,xMax:25.5,widthZ:25,zMinWest:-12.5,zMaxWest:12.5,zMinEast:-12.5,zMaxEast:12.5,partyWallHeight:2.8,rue1:{roadZMin:14.2,roadZMax:22.8,sidewalkOuterZ:24.4}},Qo={floorHeight:3.6,wallThickness:.15,extWallThickness:.12},os=[{index:0,id:"REZ",label:"REZ (RDC)",yMin:0,yMax:3.6,floorY:0},{index:1,id:"R1",label:"R1 (1er Étage)",yMin:3.6,yMax:7.2,floorY:3.6},{index:2,id:"R2",label:"R2 (2e Étage)",yMin:7.2,yMax:10.8,floorY:7.2},{index:3,id:"R3",label:"R3 (3e Étage)",yMin:10.8,yMax:14.4,floorY:10.8}];function Be(i,e,t=2,n=2.4,s=""){return{axis:"z",coord:i,min:e-t*.5,max:e+t*.5,height:n,label:s}}function ar(i,e,t=2,n=2.4,s=""){return{axis:"x",coord:i,min:e-t*.5,max:e+t*.5,height:n,label:s}}const Sa=[{id:"salle-de-sport",name:"Salle de sport",label:"Salle de sport (18×19m)",floor:"REZ",wing:"west-full",xMin:-25,xMax:-5,zMin:-10,zMax:10,yMin:0,yMax:7.2,category:"gym",doors:[ar(-5,0,3,2.8,"Entrée Gymnase"),Be(10,-15,2.2,2.5,"Issue Secours Sud")]},{id:"allee-rez",name:"Allée Centrale REZ",label:"Allée Centrale REZ",floor:"REZ",wing:"alley",xMin:-5,xMax:25,zMin:-2,zMax:2,yMin:0,yMax:3.6,category:"circulation",doors:[]},{id:"entree-admin",name:"Entrée Principale & Administration",label:"Entrée & Admin",floor:"REZ",wing:"front",xMin:-5,xMax:5,zMin:2,zMax:10,yMin:0,yMax:3.6,category:"admin",doors:[Be(10,0,3.6,2.8,"Entrée Principale"),Be(2,0,3.6,2.8,"Vers Allée Centrale")]},{id:"bibliotheque-reunion",name:"Bibliothèque & Salle de Réunion",label:"Bibliothèque / Réunion",floor:"REZ",wing:"rear",xMin:-5,xMax:5,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"library",doors:[Be(-2,-2.5,2,2.4,"Bibliothèque"),Be(-2,2.5,2,2.4,"Salle Polyvalente")]},{id:"parking-rez",name:"Parking Couvert",label:"PARKING (Couvert)",floor:"REZ",wing:"front",xMin:5,xMax:25,zMin:2,zMax:10,yMin:0,yMax:3.6,category:"parking",doors:[Be(2,10,2.2,2.5,"Accès Piéton Parking"),Be(10,10,8.8,3.2,"Baie Parking Ouest"),Be(10,20,8.8,3.2,"Baie Parking Est")]},{id:"stair-a-rez",name:"Escalier A (Principal)",label:"Escalier A",floor:"REZ",wing:"rear",xMin:5,xMax:8.5,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"stair",doors:[Be(-2,6.75,2.4,2.6,"Escalier A")]},{id:"toilettes-rez",name:"Toilettes RDC",label:"Toilettes RDC",floor:"REZ",wing:"rear",xMin:8.5,xMax:15,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"restroom",doors:[Be(-2,11.75,2,2.4,"WC RDC")]},{id:"rear-lobby-rez",name:"Hall Accès Cour Nord",label:"Accès Cour Nord",floor:"REZ",wing:"rear",xMin:15,xMax:21.5,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"circulation",doors:[Be(-2,18.25,2.4,2.6,"Allée REZ"),Be(-10,18.25,2.6,2.6,"Sortie Cour Nord")]},{id:"stair-b-rez",name:"Escalier B (Secondaire)",label:"Escalier B",floor:"REZ",wing:"rear",xMin:21.5,xMax:25,zMin:-10,zMax:-2,yMin:0,yMax:3.6,category:"stair",doors:[Be(-2,23.25,2.4,2.6,"Escalier B")]},{id:"gym-balcony-r1",name:"Mezzanine Gymnase",label:"Galerie Gymnase R1",floor:"R1",wing:"west-balcony",xMin:-7,xMax:-5,zMin:-4,zMax:4,yMin:3.6,yMax:7.2,category:"balcony",doors:[ar(-5,0,2.8,2.6,"Balcon Gymnase")]},{id:"allee-r1",name:"Allée Centrale R1",label:"Allée Centrale R1",floor:"R1",wing:"alley",xMin:-5,xMax:25,zMin:-2,zMax:2,yMin:3.6,yMax:7.2,category:"circulation",doors:[]},{id:"s3",name:"S3",label:"S3",floor:"R1",wing:"front",xMin:-5,xMax:5,zMin:2,zMax:10,yMin:3.6,yMax:7.2,category:"classroom",doors:[Be(2,0,2,2.4,"S3")]},{id:"s2",name:"S2",label:"S2",floor:"R1",wing:"front",xMin:5,xMax:15,zMin:2,zMax:10,yMin:3.6,yMax:7.2,category:"classroom",doors:[Be(2,10,2,2.4,"S2")]},{id:"s1",name:"Salle 1",label:"Salle 1",floor:"R1",wing:"front",xMin:15,xMax:25,zMin:2,zMax:10,yMin:3.6,yMax:7.2,category:"classroom",doors:[Be(2,20,2,2.4,"Salle 1")]},{id:"salle-profs-r1",name:"Salle des Profs R1",label:"Salle des Profs",floor:"R1",wing:"rear",xMin:-5,xMax:1.5,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"staff",doors:[Be(-2,-1.75,2,2.4,"Profs R1")]},{id:"toilettes-r1",name:"Toilettes R1",label:"Toilettes R1",floor:"R1",wing:"rear",xMin:1.5,xMax:5,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"restroom",doors:[Be(-2,3.25,2,2.4,"WC R1")]},{id:"stair-a-r1",name:"Escalier A R1",label:"Escalier A",floor:"R1",wing:"rear",xMin:5,xMax:8.5,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"stair",doors:[Be(-2,6.75,2.4,2.6,"Escalier A")]},{id:"s14",name:"S14",label:"S14",floor:"R1",wing:"rear",xMin:8.5,xMax:15,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"classroom",doors:[Be(-2,11.75,2,2.4,"S14")]},{id:"s15",name:"S15",label:"S15",floor:"R1",wing:"rear",xMin:15,xMax:21.5,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"classroom",doors:[Be(-2,18.25,2,2.4,"S15")]},{id:"stair-b-r1",name:"Escalier B R1",label:"Escalier B",floor:"R1",wing:"rear",xMin:21.5,xMax:25,zMin:-10,zMax:-2,yMin:3.6,yMax:7.2,category:"stair",doors:[Be(-2,23.25,2.4,2.6,"Escalier B")]},{id:"allee-r2",name:"Allée Centrale R2",label:"Allée Centrale R2",floor:"R2",wing:"alley",xMin:-25,xMax:25,zMin:-2,zMax:2,yMin:7.2,yMax:10.8,category:"circulation",doors:[]},{id:"s4",name:"S4",label:"S4",floor:"R2",wing:"front",xMin:-25,xMax:-15,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(2,-20,2,2.4,"S4")]},{id:"s5",name:"S5",label:"S5",floor:"R2",wing:"front",xMin:-15,xMax:-5,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(2,-10,2,2.4,"S5")]},{id:"s6",name:"S6",label:"S6",floor:"R2",wing:"front",xMin:-5,xMax:5,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(2,0,2,2.4,"S6")]},{id:"s7",name:"S7",label:"S7",floor:"R2",wing:"front",xMin:5,xMax:15,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(2,10,2,2.4,"S7")]},{id:"s8",name:"S8",label:"S8",floor:"R2",wing:"front",xMin:15,xMax:25,zMin:2,zMax:10,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(2,20,2,2.4,"S8")]},{id:"west-escape-r2",name:"Escalier Secours Ouest R2",label:"Issue Ouest",floor:"R2",wing:"rear",xMin:-25,xMax:-21.5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"stair",doors:[Be(-2,-23.25,2.2,2.4,"Issue Ouest"),ar(-25,-6,2,2.4,"Sortie Ext.")]},{id:"s16",name:"S16",label:"S16",floor:"R2",wing:"rear",xMin:-21.5,xMax:-15,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(-2,-18.25,2,2.4,"S16")]},{id:"s17",name:"S17",label:"S17",floor:"R2",wing:"rear",xMin:-15,xMax:-5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(-2,-10,2,2.4,"S17")]},{id:"salle-profs-r2",name:"Salle des Profs / Info R2",label:"Profs / Info R2",floor:"R2",wing:"rear",xMin:-5,xMax:1.5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"staff",doors:[Be(-2,-1.75,2,2.4,"Profs / Info")]},{id:"toilettes-r2",name:"Toilettes R2",label:"Toilettes R2",floor:"R2",wing:"rear",xMin:1.5,xMax:5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"restroom",doors:[Be(-2,3.25,2,2.4,"WC R2")]},{id:"stair-a-r2",name:"Escalier A R2",label:"Escalier A",floor:"R2",wing:"rear",xMin:5,xMax:8.5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"stair",doors:[Be(-2,6.75,2.4,2.6,"Escalier A")]},{id:"s18",name:"S18",label:"S18",floor:"R2",wing:"rear",xMin:8.5,xMax:15,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(-2,11.75,2,2.4,"S18")]},{id:"s19",name:"S19",label:"S19",floor:"R2",wing:"rear",xMin:15,xMax:21.5,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"classroom",doors:[Be(-2,18.25,2,2.4,"S19")]},{id:"stair-b-r2",name:"Escalier B R2",label:"Escalier B",floor:"R2",wing:"rear",xMin:21.5,xMax:25,zMin:-10,zMax:-2,yMin:7.2,yMax:10.8,category:"stair",doors:[Be(-2,23.25,2.4,2.6,"Escalier B")]},{id:"allee-r3",name:"Allée Centrale R3",label:"Allée Centrale R3",floor:"R3",wing:"alley",xMin:-25,xMax:25,zMin:-2,zMax:2,yMin:10.8,yMax:14.4,category:"circulation",doors:[]},{id:"s9",name:"S9",label:"S9",floor:"R3",wing:"front",xMin:-25,xMax:-15,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(2,-20,2,2.4,"S9")]},{id:"s10",name:"S10",label:"S10",floor:"R3",wing:"front",xMin:-15,xMax:-5,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(2,-10,2,2.4,"S10")]},{id:"s11",name:"S11",label:"S11",floor:"R3",wing:"front",xMin:-5,xMax:5,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(2,0,2,2.4,"S11")]},{id:"s12",name:"S12",label:"S12",floor:"R3",wing:"front",xMin:5,xMax:15,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(2,10,2,2.4,"S12")]},{id:"s13",name:"S13",label:"S13",floor:"R3",wing:"front",xMin:15,xMax:25,zMin:2,zMax:10,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(2,20,2,2.4,"S13")]},{id:"west-escape-r3",name:"Escalier Secours Ouest R3",label:"Issue Ouest",floor:"R3",wing:"rear",xMin:-25,xMax:-21.5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"stair",doors:[Be(-2,-23.25,2.2,2.4,"Issue Ouest"),ar(-25,-6,2,2.4,"Sortie Ext.")]},{id:"s20",name:"S20",label:"S20",floor:"R3",wing:"rear",xMin:-21.5,xMax:-15,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(-2,-18.25,2,2.4,"S20")]},{id:"s21",name:"S21",label:"S21",floor:"R3",wing:"rear",xMin:-15,xMax:-5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(-2,-10,2,2.4,"S21")]},{id:"salle-profs-r3",name:"Salle des Profs / Labo R3",label:"Profs / Labo R3",floor:"R3",wing:"rear",xMin:-5,xMax:1.5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"staff",doors:[Be(-2,-1.75,2,2.4,"Labo / Profs")]},{id:"toilettes-r3",name:"Toilettes R3",label:"Toilettes R3",floor:"R3",wing:"rear",xMin:1.5,xMax:5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"restroom",doors:[Be(-2,3.25,2,2.4,"WC R3")]},{id:"stair-a-r3",name:"Escalier A R3",label:"Escalier A",floor:"R3",wing:"rear",xMin:5,xMax:8.5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"stair",doors:[Be(-2,6.75,2.4,2.6,"Escalier A")]},{id:"s22",name:"S22",label:"S22",floor:"R3",wing:"rear",xMin:8.5,xMax:15,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(-2,11.75,2,2.4,"S22")]},{id:"s23",name:"S23",label:"S23",floor:"R3",wing:"rear",xMin:15,xMax:21.5,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"classroom",doors:[Be(-2,18.25,2,2.4,"S23")]},{id:"stair-b-r3",name:"Escalier B R3",label:"Escalier B",floor:"R3",wing:"rear",xMin:21.5,xMax:25,zMin:-10,zMax:-2,yMin:10.8,yMax:14.4,category:"stair",doors:[Be(-2,23.25,2.4,2.6,"Escalier B")]}];function G0(i){return i.axis==="z"?{...i,coord:Number((i.coord*wt.z).toFixed(3)),min:Number((i.min*wt.x).toFixed(3)),max:Number((i.max*wt.x).toFixed(3))}:{...i,coord:Number((i.coord*wt.x).toFixed(3)),min:Number((i.min*wt.z).toFixed(3)),max:Number((i.max*wt.z).toFixed(3))}}const Vl=Sa.map(i=>({...i,xMin:Number((i.xMin*wt.x).toFixed(3)),xMax:Number((i.xMax*wt.x).toFixed(3)),zMin:Number((i.zMin*wt.z).toFixed(3)),zMax:Number((i.zMax*wt.z).toFixed(3)),doors:(i.doors||[]).map(G0)})),ro=[{id:"facade",label:"Façade Rue (51 m)",description:"Vue frontale R+3 (45×19 m) depuis la Rue Principale (ONO–ESE)",mode:"orbit",floorIndex:-1,pos:[0,11,40],target:[0,6.6,0]},{id:"site",label:"Site 1 275 m²",description:"Vue aérienne parcelle rectangulaire 51×25 m (ONO–ESE), clôturée 3 côtés VOISIN & Rue Principale",mode:"orbit",floorIndex:-1,pos:[22,48,30],target:[0,3.5,0]},{id:"entrance",label:"Entrée Principale",description:"Parvis extérieur face au portique d’entrée Rue Principale",mode:"walk",floorIndex:0,pos:[0,1.65,13.4],target:[0,1.65,0]},{id:"alley-rez",label:"Allée Centrale",description:"Couloir central REZ desservant Administration, Bibliothèque, Gymnase & Escaliers",mode:"walk",floorIndex:0,pos:[0,1.65,0],target:[10.8,1.65,0]},{id:"classroom-r1",label:"Classe S3 (R1)",description:"Intérieur salle de classe modulaire S3 au 1er étage",mode:"walk",floorIndex:1,pos:[-3.4,5.25,5.7],target:[3.8,5,5.7]},{id:"gym",label:"Salle de sport",description:"Gymnase double hauteur 18×19 m sous poutres treillis Warren",mode:"walk",floorIndex:0,pos:[-7.6,1.65,0],target:[-19,2.8,0]},{id:"gym-balcony",label:"Balcon Gymnase",description:"Mezzanine vitrée R1 surplombant la Salle de sport",mode:"walk",floorIndex:1,pos:[-5.1,5.25,0],target:[-16,2.5,0]},{id:"parking",label:"Parking Couvert",description:"Baies acier ouvertes sous R1 côté Rue Principale (véhicules & bus scolaire)",mode:"walk",floorIndex:0,pos:[13.5,1.65,11.2],target:[13.5,1.5,5.2]}],vn={steelFrame:{name:"Ossature Acier Q355B Boulonnée (Poteaux & Poutres H)",chineseSpec:"Profilés laminés à chaud HN/HW en acier Q355B (GB/T 1591), apprêt époxy riche en zinc + finition polyuréthane gris anthracite, platines boulonnées haute résistance 10.9S.",dimensions:"Poteaux HW 300×300×10×15 mm · Poutres principales HN 450×200×9×14 mm · Entraxes 9,0 m × 7,6 m",thermalAcoustic:"Conductivité λ = 50 W/m·K · Protection feu intumescente R60/R90 · Résistance sismique & vent 140 km/h",usage:"Squelette porteur R+3 principal, portiques transversaux et noyaux d’escaliers A/B",unitCostHint:"~$1,350 – $1,550 / tonne FOB Chine (~840 000 FCFA/t)"},transferTruss:{name:"Poutres-Treillis Warren Grande Portée (18 m)",chineseSpec:"Fermes treillis soudées en atelier acier Q355B, membrures tubulaires/H boulonnées sur chantier par goussets pré-percés.",dimensions:"Portée libre 18,0 m · Hauteur structurale 1,00 m (Y = 6,20 à 7,20 m) · Charge reprise : planchers R2 + R3",thermalAcoustic:"Flèche limitée à L/400 sous charge scolaire · Désolidarisation élastomère anti-vibrations",usage:"Franchissement sans poteau au-dessus de la Salle de sport double hauteur (342 m²) pour porter les classes R2/R3",unitCostHint:"~$1,650 / tonne FOB (+15% usinage treillis)"},corrugatedDeck:{name:"Bac Acier Collaborant Galvanisé (Plancher Mixte)",chineseSpec:"Tôle profilée galvanisée Z275 type YX51-250-750 ou YX75-200-600 en acier S350GD, connecteurs goujons Nelson soudés.",dimensions:"Épaisseur acier 1,00 mm · Ondes H = 51–75 mm · Largeur utile 750 mm · Longueur sur mesure 8–10 m",thermalAcoustic:"Coffrage perdu + armature inférieure · Associé à 100 mm de béton coulé sur place : Rw ≥ 52 dB, REI 60",usage:"Sous-face des planchers R1, R2, R3 et platelage technique de toiture",unitCostHint:"~$18 – $24 / m² FOB (~12 500 FCFA/m²)"},sandwichWallExt:{name:"Panneau Sandwich Façade Isolant Laine de Roche (Extérieur)",chineseSpec:"Parement extérieur tôle PPGI PVDF 0,6 mm nervurée anti-UV Sahel, âme laine de roche haute densité 120 kg/m³, parement intérieur 0,5 mm.",dimensions:"Épaisseur totale 100 mm · Largeur modulaire 1 000 mm · Emboîtement mâle-femelle à rupture de pont thermique",thermalAcoustic:"Incombustible Euroclasse A1 · U = 0,38 W/m²·K (coupe la chaleur 45°C Mali) · Rw = 34 dB",usage:"Enveloppe extérieure Rue Principale, Cour Nord et pignons mitoyens VOISIN",unitCostHint:"~$28 – $35 / m² FOB (~19 500 FCFA/m²)"},sandwichWallInt:{name:"Cloison Modulaire Acoustique Laine de Roche (Intérieur)",chineseSpec:"Panneau sandwich double face tôle prélaquée antibactérienne blanc cassé, âme laine de roche 100 kg/m³ + lisse d’étanchéité sol/plafond.",dimensions:"Épaisseur 75 mm · Hauteur libre 3,45 m · Largeur utile 1 150 mm",thermalAcoustic:"Classe feu A1 · Affaiblissement acoustique Rw = 38 dB entre salles de classe adjacentes",usage:"Cloisonnement Allée Centrale, salles S1–S23, Administration et Salles des Profs",unitCostHint:"~$22 – $27 / m² FOB (~15 000 FCFA/m²)"},sandwichRoof:{name:"Toiture Sandwich Joint Debout Haute Réflectance (Cool-Roof)",chineseSpec:"Système toiture 4 ondes à fixation cachée 360°, tôle Al-Zn AZ150 revêtement PVDF terre cuite claire / blanc solaire, âme PIR/Laine de roche.",dimensions:"Épaisseur 100 mm · Pente 3% vers noues latérales · Porte-à-faux 1,2 m",thermalAcoustic:"SRI > 75 (réduit température sous toiture de 8–10°C) · Étanchéité mousson EPDM intégrée",usage:"Couverture complète 855 m² supportant les châssis photovoltaïques",unitCostHint:"~$32 – $39 / m² FOB (~22 000 FCFA/m²)"},briseSoleil:{name:"Brise-Soleil Aluminium Anodisé Anti-Solaire",chineseSpec:"Lames elliptiques/rectangulaires extrudées alliage 6063-T5, thermolaquage bronze-ocre sablé résistant au vent de sable Harmattan.",dimensions:"Lames 200 × 45 mm · Pas vertical 280 mm · Montants porteurs fixés sur lisses acier",thermalAcoustic:"Réduit les apports solaires directs de 65% tout en conservant la ventilation et la lumière naturelle",usage:"Façades Sud/Nord Rue Principale et Cour Nord devant les baies vitrées des classes",unitCostHint:"~$45 – $60 / m² façade équipée FOB"},glassCurtain:{name:"Menuiserie Aluminium Rupture Pont Thermique + Double Vitrage Low-E",chineseSpec:"Châssis coulissants et oscillo-battants série 70 aluminium laqué gris anthracite, double vitrage trempé 6+12A+6 mm Low-E teinté solaire.",dimensions:"Modules fenêtres 2,40 × 1,50 m · Allège 1,00 m · Portes vitrées hall 2,40 × 2,60 m",thermalAcoustic:"Facteur solaire g = 0,38 · Ug = 1,8 W/m²·K · Sécurité verre trempé scolaire",usage:"Baies de classes, hall d’Entrée Principale, mezzanine Salle de sport et impostes",unitCostHint:"~$95 – $125 / m² FOB (~68 000 FCFA/m²)"},concreteSlab:{name:"Dalle Béton Armé Coulée sur Place (Fondation & Chape Mixte)",chineseSpec:"Béton dosé à 350 kg/m³ CEM II 42,5 (local Mali) sur treillis soudé ST25, coulé sur bac acier collaborant ou radier.",dimensions:"Dallage RDC 150 mm sur hérisson latérite · Table de compression étages 100 mm sur bac acier",thermalAcoustic:"Inertie thermique forte · Rw plancher mixte ≥ 52 dB · Tenue aux chocs et charges d’exploitation 4 kN/m²",usage:"Radier/longrines REZ et dalle collaborante des niveaux R1, R2, R3",unitCostHint:"~$42 – $55 / m² posé Mali (~29 000 FCFA/m²)"},terrazzoAlley:{name:"Carrelage Granito Terrazzo Sahélien (Circulations)",chineseSpec:"Dalles terrazzo pressées haute résistance aux granulats de basalte, quartz et latérite locale, finition antidérapante R10.",dimensions:"Format 600 × 600 × 18 mm · Pose collée sur chape",thermalAcoustic:"Haute résistance à l’abrasion (800+ élèves/jour) et au sable · Entretien facile",usage:"Allée Centrale (3,8 m de large sur 45 m), paliers, Administration et Bibliothèque",unitCostHint:"~$18 – $24 / m² posé Mali (~13 000 FCFA/m²)"},hardwoodGym:{name:"Parquet Sportif Érable sur Lambourdes Élastiques",chineseSpec:"Système sportif certifié EN 14904 : lames érable dur 22 mm verni mat antidérapant sur double lambourdage et plots amortissants.",dimensions:"Surface sportive 18 × 19 m (342 m²) · Traçage basketball réglementaire intégré",thermalAcoustic:"Absorption des chocs > 53% · Réduction bruits d’impact ΔLw = 21 dB",usage:"Sol de la Salle de sport double hauteur (Bays 1–2 REZ)",unitCostHint:"~$55 – $75 / m² fourni-posé (~40 000 FCFA/m²)"},asphaltRoad:{name:"Enrobé / Latérite Améliorée Voirie Urbaine (Rue 51 m)",chineseSpec:"Béton bitumineux ou grave-latérite stabilisée au ciment compactée à 98% OPM avec caniveaux d'hivernage.",dimensions:"Largeur voie ~8,6 m le long des 51 m · Marquage et zone dépose-minute",thermalAcoustic:"Adapté au trafic bus scolaires et véhicules légers · Drainage latéral caniveaux",usage:"Voie d’accès frontale (axe ONO–ESE, façade 51 m)",unitCostHint:"~$30 – $40 / m² voirie complète"},sidewalkTile:{name:"Pavés Autobloquants Latérite-Ciment (Trottoirs & Parvis)",chineseSpec:"Pavés béton vibré teintés ocre-sahel, posés sur lit de sable 40 mm avec bordures T2.",dimensions:"Format 200 × 100 × 60 mm · Résistance compression ≥ 35 MPa",thermalAcoustic:"Perméabilité partielle eaux de pluie · Réduit l’îlot de chaleur devant l’Entrée Principale",usage:"Parvis d’accueil, cour Nord 3 m et reculs périphériques parcelle 51×25 m",unitCostHint:"~$14 – $19 / m² posé Mali (~10 000 FCFA/m²)"},neighborMasonry:{name:"Mur Mitoyen Agglos Ciment Enduit (3 Côtés VOISIN)",chineseSpec:"Maçonnerie de parpaings creux 20×20×40 cm chaînée BA tous les 4 m, enduit ciment taloché teinte sable-latérite.",dimensions:"Hauteur 2,80 m · Semelle filante béton armé · Chaperon de protection pluie",thermalAcoustic:"Barrière pare-feu et acoustique sur les 3 côtés mitoyens (ONO, ESE & Nord) de la parcelle 51×25 m",usage:"Clôtures mitoyennes (X = ±25,5 m et Z = -12,5 m) et volumes contextuels voisins",unitCostHint:"~$38 – $48 / m² mur complet"},parkingConcrete:{name:"Dalle Béton Quartzée Antidérapante (Parking Couvert)",chineseSpec:"Béton armé fibré finition balayée + durcisseur quartz gris industriel, bandes de guidage jaunes et butées.",dimensions:"Zone couverte 18 × 7,6 m (137 m²) sous R1 · Épaisseur 180 mm",thermalAcoustic:"Résistance huiles et poinçonnement · Pente 1,5% vers caniveau extérieur",usage:"Parking couvert Bays 4–5 Façade REZ (véhicules direction & minibus)",unitCostHint:"~$35 – $45 / m² posé Mali"},solarPV:{name:"Centrale Solaire Photovoltaïque Monocristalline Hybride",chineseSpec:"Panneaux N-Type TOPCon 580 Wc bifaciaux + onduleurs hybrides triphasés et parc batteries LiFePO4 en local technique.",dimensions:"Modules 2 278 × 1 134 mm · ~120 panneaux (70 kWc max sur toiture 855 m²)",thermalAcoustic:"Ombrage additionnel de la toiture (-3°C) · Autonomie face aux coupures réseau EDM",usage:"Production électrique diurne (climatisation/ventilation, éclairage LED, salle informatique)",unitCostHint:"~$0,85 – $1,15 / Wc clé-en-main avec stockage partiel"},woodDesk:{name:"Mobilier Scolaire Acier-Bois Tropicalisé",chineseSpec:"Piètement tube acier thermolaqué époxy, plateau contreplaqué marin stratifié hêtre haute densité chants ABS.",dimensions:"Tables-bancs biplaces 120 × 50 × 75 cm · Bibliothèques et bureaux professeurs assortis",thermalAcoustic:"Résistant à l’humidité saisonnière et aux termites · Empilable / modulaire",usage:"Équipement des 23 salles de classe, Bibliothèque, Administration et Salles des Profs",unitCostHint:"~$65 – $90 / ensemble élève importé en conteneur"},metalLocker:{name:"Casiers & Équipements Métalliques Émaillés",chineseSpec:"Tôle acier laminée à froid 0,8 mm pliée, peinture poudre époxy gris bleu/terracotta, ouïes d’aération.",dimensions:"Blocs 180 × 90 × 45 cm · Fixation murale affleurante en couloir",thermalAcoustic:"Incombustible · Hygiénique · Verrouillage par cadenas ou serrure scolaire",usage:"Casiers élèves en Allée Centrale, coffrets sécurité incendie et blocs sanitaires",unitCostHint:"~$180 – $240 / colonne de 6 casiers"},foliage:{name:"Végétation Sahélienne d’Ombrage (Neems & Manguiers)",chineseSpec:"Essences locales résistantes à la sécheresse (Azadirachta indica / Khaya senegalensis) en fosses plantées drainées.",dimensions:"Hauteur plantation 3,5–5,0 m · Houppier ombrageant parvis et trottoirs",thermalAcoustic:"Microclimat rafraîchissant (-2 à -4°C ressentis sur le parvis et la façade 51 m) et brise-poussière",usage:"Alignement paysager sur la rue frontale et parvis d’entrée",unitCostHint:"~$45 – $90 / arbre planté avec protection"}},W0={steelFrame:{name:"Ossature Béton Armé Coulée sur Place (Poteaux & Poutres BA)",chineseSpec:"Béton dosé à 350 kg/m³ (ciment local CEM II 42,5) + acier Haute Adhérence FeE500 façonné sur chantier à Bamako, coffrage bois/métallique.",dimensions:"Poteaux BA 35×35 à 40×40 cm · Poutres principales 25×55 cm · Trame porteuse 4,5 m / 9,0 m",thermalAcoustic:"Forte inertie thermique sahélienne · Coupe-feu intrinsèque REI 120 · Zéro risque douanier",usage:"Structure porteuse R+3 des ailes salles de classe, administration, escaliers et parking",unitCostHint:"~150 000 – 180 000 FCFA / m³ coulé (~$250 – $300 / m³)"},transferTruss:{name:"Treillis Acier 18 m Importés (Seul Lot Préfab sur Gymnase)",chineseSpec:"4 fermes Warren Q355B éclissées (≤11,8 m) importées en ~4 conteneurs 40'HQ pour franchir les 18 m sans poteaux au-dessus du gymnase.",dimensions:"Portée libre 18,0 m · Hauteur 1,00 m (Y = 6,20 à 7,20 m) · Appuis sur poteaux BA renforcés",thermalAcoustic:"Évite les poutres précontraintes complexes à Bamako tout en économisant ~17 conteneurs vs tout-préfab",usage:"Franchissement de la Salle de sport (342 m²) en mode Hybride Mali — porte les étages R2 + R3",unitCostHint:"~$85 000 – $105 000 tout compris (FOB + fret + douane pour 4×40'HQ)"},corrugatedDeck:{name:"Plancher Dalle Hourdis Béton 16+4 cm (Entrevous Locaux)",chineseSpec:"Poutrelles préfabriquées Bamako + entrevous béton (hourdis 16 cm) + table de compression 4–5 cm sur treillis soudé.",dimensions:"Épaisseur totale 20–22 cm · Entraxe poutrelles 60 cm · Chape d’usure lissée",thermalAcoustic:"Très bonne isolation acoustique inter-étages (≥53 dB) · Inertie fraîcheur nocturne · Zéro effet tambour",usage:"Planchers des niveaux R1, R2, R3 au-dessus des classes et de l’Allée Centrale",unitCostHint:"~22 000 – 28 000 FCFA / m² posé (~$36 – $46 / m²)"},sandwichWallExt:{name:"Murs Agglos Creux 20 cm + Enduit Taloché Sahel (Façades)",chineseSpec:"Parpaings vibrés locaux 20×20×40 cm + potelets/chaînages BA + double enduit ciment-chaux et peinture acrylique anti-UV.",dimensions:"Épaisseur finie 24 cm · Résistance thermique massique élevée face aux pics de 42–45 °C",thermalAcoustic:"Déphasage thermique 8–10 h (garde les classes fraîches) · Coupe-feu REI 120 côté VOISIN",usage:"Façades extérieures Rue Principale, Cour Nord et murs coupe-feu mitoyens VOISIN",unitCostHint:"~18 000 – 24 000 FCFA / m² fini (~$30 – $40 / m²)"},sandwichWallInt:{name:"Cloisons Agglos 15 cm + Enduit Lissé & Peinture Lavable",chineseSpec:"Parpaings locaux 15×20×40 cm montés au mortier dosé à 300 kg/m³, enduit lissé et 2 couches peinture satinée lessivable.",dimensions:"Épaisseur finie 18 cm · Hauteur sous plafond 3,40 m · Linteaux BA sur portes",thermalAcoustic:"Affaiblissement acoustique ~44 dB entre classes adjacentes · Résiste aux chocs scolaires pendant 40+ ans",usage:"Cloisonnement Allée Centrale, salles S1–S23, Administration et Sanitaires",unitCostHint:"~13 500 – 17 500 FCFA / m² fini (~$22 – $29 / m²)"},sandwichRoof:{name:"Toiture Terrasse Béton Étanchéité Bicouche + Cool-Roof",chineseSpec:"Dalle BA pentée + forme de pente + étanchéité bitumineuse autoprotégée + peinture élastomère réflective blanche/terre cuite.",dimensions:"Surface 855 m² · Acrotères 60 cm + gargouilles d’évacuation pluies d’hivernage",thermalAcoustic:"Résiste aux vents Harmattan et tornades d’hivernage · Supporte facilement l’ombrage solaire PV",usage:"Couverture durable R+3 et terrasse technique pour centrale solaire PV",unitCostHint:"~28 000 – 36 000 FCFA / m² complet (~$46 – $60 / m²)"},briseSoleil:{name:"Brise-Soleil Maçonnés / Lames Alu Assemblées à Bamako",chineseSpec:"Casquettes béton armé et lames pare-soleil aluminium anodisé fabriquées/posées par les ateliers métalliques de Bamako.",dimensions:"Débord 45–60 cm · Protection directe contre le soleil rasant Est/Ouest et zénithal",thermalAcoustic:"Réduit l’ensoleillement direct des vitrages de ~60 % sans importation lourde",usage:"Façades Rue Principale et Cour Nord devant les fenêtres des salles S1–S23",unitCostHint:"~25 000 – 35 000 FCFA / m² façade (~$41 – $58 / m²)"},glassCurtain:{name:"Menuiserie Aluminium Locale + Vitrage Teinté Solaire",chineseSpec:"Profilés alu posés par menuisiers de Bamako, vitrage sécurit/feuilleté teinté bronze ou vert anti-éblouissement.",dimensions:"Baies coulissantes 2,40 × 1,50 m avec grilles de sécurité ou impostes ventilées",thermalAcoustic:"Remplacement rapide en cas de bris de vitre (pièces disponibles à Bamako)",usage:"Fenêtres de classes, Entrée Principale et galerie vitrée sur Salle de sport",unitCostHint:"~45 000 – 65 000 FCFA / m² posé (~$75 – $108 / m²)"},concreteSlab:{name:"Fondations Semelles / Radier BA & Dallage RDC (Bamako)",chineseSpec:"Béton armé 350 kg/m³ sur hérisson latérite compacté, longrines de redressement et amorces poteaux R+3.",dimensions:"Dallage RDC 150 mm · Semelles dimensionnées selon étude géotechnique Bamako",thermalAcoustic:"Ancrage parasismique/vent et stabilité durable sur sol latéritique ou argileux",usage:"Infrastructure complète, parking couvert et massifs d’appui du gymnase",unitCostHint:"~145 000 – 175 000 FCFA / m³ BA (~$240 – $290 / m³)"},terrazzoAlley:vn.terrazzoAlley,hardwoodGym:vn.hardwoodGym,asphaltRoad:vn.asphaltRoad,sidewalkTile:vn.sidewalkTile,neighborMasonry:vn.neighborMasonry,parkingConcrete:vn.parkingConcrete,solarPV:vn.solarPV,woodDesk:{...vn.woodDesk,chineseSpec:"Fabrication menuiserie métallique & bois locale à Bamako (tube carré peint époxy + bois rouge/contreplaqué verni).",unitCostHint:"~32 000 – 45 000 FCFA / table-banc biplace (~$53 – $75)"},metalLocker:vn.metalLocker,foliage:vn.foliage};function At(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Rt(i,{repeatX:e=1,repeatY:t=1,isColor:n=!0,anisotropy:s=8}={}){const r=new Cs(i);return r.wrapS=Ts,r.wrapT=Ts,r.repeat.set(e,t),r.colorSpace=n?zt:Vn,r.anisotropy=s,r.needsUpdate=!0,r}function oo({baseHex:i="#efe7da",shadowHex:e="#d8ccb9",highlightHex:t="#faf5ec",ribCount:n=16,microNoise:s=8}={}){const a=At(512,512),l=a.getContext("2d"),c=At(512,512),u=c.getContext("2d");l.fillStyle=i,l.fillRect(0,0,512,512),u.fillStyle="#808080",u.fillRect(0,0,512,512);const d=512/n;for(let g=0;g<n;g++){const _=g*d,p=l.createLinearGradient(_,0,_+d,0);p.addColorStop(0,e),p.addColorStop(.18,t),p.addColorStop(.55,i),p.addColorStop(.85,i),p.addColorStop(1,e),l.fillStyle=p,l.fillRect(_,0,d,512);const h=u.createLinearGradient(_,0,_+d,0);h.addColorStop(0,"#444444"),h.addColorStop(.2,"#e2e2e2"),h.addColorStop(.55,"#b8b8b8"),h.addColorStop(.85,"#b8b8b8"),h.addColorStop(1,"#444444"),u.fillStyle=h,u.fillRect(_,0,d,512)}l.strokeStyle="rgba(60, 52, 44, 0.25)",l.lineWidth=2,u.strokeStyle="#222222",u.lineWidth=3;for(const g of[0,512/2])l.beginPath(),l.moveTo(0,g+1),l.lineTo(512,g+1),l.stroke(),u.beginPath(),u.moveTo(0,g+1),u.lineTo(512,g+1),u.stroke();const f=l.getImageData(0,0,512,512),m=f.data;for(let g=0;g<m.length;g+=4){const _=Math.sin(g*12.9898)*43758.5453%1*s-s*.5;m[g]=Math.min(255,Math.max(0,m[g]+_)),m[g+1]=Math.min(255,Math.max(0,m[g+1]+_)),m[g+2]=Math.min(255,Math.max(0,m[g+2]+_))}return l.putImageData(f,0,0),{map:Rt(a,{repeatX:2,repeatY:1,isColor:!0}),bumpMap:Rt(c,{repeatX:2,repeatY:1,isColor:!1})}}function Gl({baseColor:i="#2b394a",accentColor:e="#3c4f66",boltColor:t="#9aa8b8"}={}){const r=At(512,512),o=r.getContext("2d"),a=At(512,512),l=a.getContext("2d");o.fillStyle=i,o.fillRect(0,0,512,512),l.fillStyle="#808080",l.fillRect(0,0,512,512);for(let c=0;c<180;c++){const u=c*29%512;o.fillStyle=c%2===0?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.035)",o.fillRect(0,u,512,2)}o.fillStyle=e,o.fillRect(0,0,18,512),o.fillRect(494,0,18,512);for(const c of[24,240]){o.fillStyle="rgba(20, 28, 38, 0.45)",o.fillRect(10,c,492,64),o.strokeStyle="rgba(180, 200, 220, 0.25)",o.lineWidth=2,o.strokeRect(10,c,492,64),l.fillStyle="#b4b4b4",l.fillRect(10,c,492,64);for(let u=38;u<482;u+=54)for(const d of[c+18,c+46])o.fillStyle="#182028",o.beginPath(),o.arc(u+1,d+1,7,0,Math.PI*2),o.fill(),o.fillStyle=t,o.beginPath(),o.arc(u,d,6,0,Math.PI*2),o.fill(),l.fillStyle="#ffffff",l.beginPath(),l.arc(u,d,6,0,Math.PI*2),l.fill()}return{map:Rt(r,{repeatX:1,repeatY:2,isColor:!0}),bumpMap:Rt(a,{repeatX:1,repeatY:2,isColor:!1})}}function X0(){const t=At(512,512),n=t.getContext("2d"),s=At(512,512),r=s.getContext("2d");n.fillStyle="#b7c0c9",n.fillRect(0,0,512,512);for(let l=0;l<420;l++){const c=l*73%512,u=l*137%512,d=6+l%14;n.fillStyle=l%3===0?"rgba(255,255,255,0.12)":"rgba(110,122,135,0.12)",n.fillRect(c,u,d,d)}const o=12,a=512/o;for(let l=0;l<o;l++){const c=l*a,u=n.createLinearGradient(c,0,c+a,0);u.addColorStop(0,"#78828d"),u.addColorStop(.25,"#dce3ea"),u.addColorStop(.6,"#b8c2cc"),u.addColorStop(.85,"#929da8"),u.addColorStop(1,"#6f7984"),n.fillStyle=u,n.fillRect(c,0,a,512);const d=r.createLinearGradient(c,0,c+a,0);d.addColorStop(0,"#2a2a2a"),d.addColorStop(.25,"#f0f0f0"),d.addColorStop(.65,"#dcdcdc"),d.addColorStop(1,"#2a2a2a"),r.fillStyle=d,r.fillRect(c,0,a,512)}return{map:Rt(t,{repeatX:6,repeatY:6,isColor:!0}),bumpMap:Rt(s,{repeatX:6,repeatY:6,isColor:!1})}}function q0(){const t=At(1024,1024),n=t.getContext("2d"),s=At(1024,1024),r=s.getContext("2d");n.fillStyle="#cfa062",n.fillRect(0,0,1024,1024),r.fillStyle="#999999",r.fillRect(0,0,1024,1024);const o=32,a=1024/o,l=["#d7a96b","#c99654","#dfba7f","#c18b49","#d2a160"];for(let f=0;f<o;f++){const m=f*a,g=f%3*140;for(let _=-g;_<1024;_+=256){const p=Math.abs(f*7+Math.floor(_/256)*3)%l.length;n.fillStyle=l[p],n.fillRect(_,m,256,a),n.strokeStyle="rgba(130, 75, 25, 0.14)",n.lineWidth=1;for(let h=4;h<a;h+=7)n.beginPath(),n.moveTo(_+2,m+h),n.lineTo(_+254,m+h+(f%2?1:-1)),n.stroke();n.strokeStyle="rgba(95, 55, 20, 0.45)",n.lineWidth=1.5,n.strokeRect(_,m,256,a),r.strokeStyle="#505050",r.lineWidth=2,r.strokeRect(_,m,256,a)}}const c=64;n.strokeStyle="#f8f5ef",n.lineWidth=10,n.strokeRect(c,c,1024-c*2,1024-c*2),n.beginPath(),n.moveTo(1024/2,c),n.lineTo(1024/2,1024-c),n.stroke(),n.fillStyle="rgba(217, 95, 34, 0.78)",n.beginPath(),n.arc(1024/2,1024/2,108,0,Math.PI*2),n.fill(),n.strokeStyle="#f8f5ef",n.lineWidth=8,n.stroke();const u=210,d=260;for(const f of[!0,!1]){const m=f?c:1024-c-u,g=1024/2-d/2;n.fillStyle="rgba(28, 78, 128, 0.82)",n.fillRect(m,g,u,d),n.strokeStyle="#f8f5ef",n.lineWidth=8,n.strokeRect(m,g,u,d);const _=f?m+u:m;n.beginPath(),n.arc(_,1024/2,95,0,Math.PI*2),n.stroke();const p=f?c+56:1024-c-56;n.beginPath(),n.arc(p,1024/2,300,f?-Math.PI*.43:Math.PI*.57,f?Math.PI*.43:Math.PI*1.43),n.stroke()}return{map:Rt(t,{repeatX:1,repeatY:1,isColor:!0}),bumpMap:Rt(s,{repeatX:1,repeatY:1,isColor:!1})}}function $0(){const t=At(512,512),n=t.getContext("2d");n.fillStyle="#e7dfd3",n.fillRect(0,0,512,512);const s=["#b85c38","#d4a359","#57534e","#cbbba6","#9a6b4c","#f5f0e6"];for(let r=0;r<1100;r++){const o=(r*197+r%13*31)%512,a=(r*313+r%17*23)%512,l=2+r%6,c=2+r*3%5;n.fillStyle=s[r%s.length],n.beginPath(),n.ellipse(o,a,l,c,r%6*.5,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(120, 108, 96, 0.42)",n.lineWidth=3;for(const r of[0,256])n.beginPath(),n.moveTo(r,0),n.lineTo(r,512),n.stroke(),n.beginPath(),n.moveTo(0,r),n.lineTo(512,r),n.stroke();return Rt(t,{repeatX:12,repeatY:4,isColor:!0})}function Y0(){const t=At(512,512),n=t.getContext("2d"),s=At(512,512),r=s.getContext("2d");n.fillStyle="#2c3036",n.fillRect(0,0,512,512),r.fillStyle="#707070",r.fillRect(0,0,512,512);for(let o=0;o<6500;o++){const a=(o*151+o%29*17)%512,l=(o*263+o%23*19)%512,c=32+o%48;n.fillStyle=`rgb(${c},${c+2},${c+5})`,n.fillRect(a,l,2,2);const u=80+o%110;r.fillStyle=`rgb(${u},${u},${u})`,r.fillRect(a,l,2,2)}return{map:Rt(t,{repeatX:10,repeatY:4,isColor:!0}),bumpMap:Rt(s,{repeatX:10,repeatY:4,isColor:!1})}}function Z0(){const t=At(512,512),n=t.getContext("2d");n.fillStyle="#cbb79f",n.fillRect(0,0,512,512);const s=4,r=8,o=512/s,a=512/r,l=["#d4c1aa","#c6b095","#cfb89e","#bfa78c"];for(let c=0;c<r;c++){const u=c%2*(o*.5);for(let d=-1;d<=s;d++){const f=d*o+u,m=c*a;n.fillStyle=l[(c*3+d+10)%l.length],n.fillRect(f+2,m+2,o-4,a-4)}}return Rt(t,{repeatX:14,repeatY:4,isColor:!0})}function j0(){const t=At(512,512),n=t.getContext("2d");n.fillStyle="#b4bcc4",n.fillRect(0,0,512,512),n.fillStyle="#0d2244",n.fillRect(10,10,492,492);const s=6,r=10,o=484/s,a=484/r;for(let l=0;l<r;l++)for(let c=0;c<s;c++){const u=14+c*o,d=14+l*a,f=n.createLinearGradient(u,d,u+o,d+a);f.addColorStop(0,"#102d5c"),f.addColorStop(.5,"#163f7d"),f.addColorStop(1,"#0c244b"),n.fillStyle=f,n.fillRect(u+2,d+2,o-4,a-4),n.fillStyle="rgba(205, 220, 238, 0.55)",n.fillRect(u+o*.33,d+2,1.5,a-4),n.fillRect(u+o*.66,d+2,1.5,a-4)}return Rt(t,{repeatX:1,repeatY:1,isColor:!0})}function K0(){const t=At(256,256),n=t.getContext("2d");n.fillStyle="#b97b45",n.fillRect(0,0,256,256);const s=8,r=256/s;for(let o=0;o<s;o++){const a=o*r,l=n.createLinearGradient(0,a,0,a+r);l.addColorStop(0,"#7c4d26"),l.addColorStop(.35,"#d6975e"),l.addColorStop(.75,"#b8763e"),l.addColorStop(1,"#5e3819"),n.fillStyle=l,n.fillRect(0,a,256,r)}return Rt(t,{repeatX:2,repeatY:2,isColor:!0})}function lr({baseHex:i="#9b9a95",joints:e=!0}={}){const s=At(512,512),r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,512,512);for(let o=0;o<3200;o++){const a=o*181%512,l=o*271%512;r.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",r.fillRect(a,l,3,3)}return e&&(r.strokeStyle="rgba(50, 50, 48, 0.25)",r.lineWidth=2,r.strokeRect(1,1,510,510)),Rt(s,{repeatX:6,repeatY:4,isColor:!0})}function J0(){const t=At(512,512),n=t.getContext("2d");n.fillStyle="#ccb699",n.fillRect(0,0,512,512);const s=12,r=6,o=512/s,a=512/r;for(let l=0;l<s;l++){const c=l%2*(a*.5);for(let u=-1;u<=r;u++)n.strokeStyle="rgba(130, 108, 86, 0.25)",n.lineWidth=2,n.strokeRect(u*a+c,l*o,a,o)}return Rt(t,{repeatX:5,repeatY:2,isColor:!0})}function Q0(){const t=At(256,256),n=t.getContext("2d");n.fillStyle="#c58f52",n.fillRect(0,0,256,256),n.strokeStyle="rgba(120, 72, 28, 0.25)",n.lineWidth=1.5;for(let s=4;s<256;s+=6)n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(256*.33,s+2,256*.66,s-2,256,s),n.stroke();return Rt(t,{repeatX:1,repeatY:1,isColor:!0})}function Wl({baseHex:i="#ead8bf",jointHex:e="rgba(145, 118, 86, 0.22)"}={}){const s=At(512,512),r=s.getContext("2d"),o=At(512,512),a=o.getContext("2d");r.fillStyle=i,r.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let l=0;l<4200;l++){const c=l*197%512,u=l*313%512,d=l%2===0;r.fillStyle=d?"rgba(255,255,255,0.06)":"rgba(120,90,58,0.05)",r.fillRect(c,u,4,3),a.fillStyle=d?"#8d8d8d":"#737373",a.fillRect(c,u,4,3)}r.strokeStyle=e,r.lineWidth=2,a.strokeStyle="#4e4e4e",a.lineWidth=3;for(const l of[128,256,384])r.beginPath(),r.moveTo(0,l),r.lineTo(512,l),r.stroke(),a.beginPath(),a.moveTo(0,l),a.lineTo(512,l),a.stroke();return{map:Rt(s,{repeatX:4,repeatY:2,isColor:!0}),bumpMap:Rt(o,{repeatX:4,repeatY:2,isColor:!1})}}function eg(){const t=At(512,512),n=t.getContext("2d"),s=At(512,512),r=s.getContext("2d");n.fillStyle="#c4bfb5",n.fillRect(0,0,512,512),r.fillStyle="#808080",r.fillRect(0,0,512,512);const o=8,a=512/o;for(let l=0;l<o;l++){const c=l*a;n.fillStyle="#ada79d",n.fillRect(c,0,a*.16,512),r.fillStyle="#555555",r.fillRect(c,0,a*.16,512)}n.strokeStyle="rgba(70,66,60,0.22)",n.lineWidth=1.5;for(let l=0;l<512;l+=64)n.beginPath(),n.moveTo(0,l),n.lineTo(512,l),n.stroke();return{map:Rt(t,{repeatX:6,repeatY:4,isColor:!0}),bumpMap:Rt(s,{repeatX:6,repeatY:4,isColor:!1})}}function tg(){const t=At(256,256),n=t.getContext("2d");n.fillStyle="#c97a40",n.fillRect(0,0,256,256);const s=10,r=256/s;for(let o=0;o<s;o++){const a=o*r;n.fillStyle=o%2===0?"#d88c52":"#b76a32",n.fillRect(0,a,256,r*.72),n.fillStyle="rgba(40, 22, 10, 0.25)",n.fillRect(0,a+r*.72,256,r*.28)}return Rt(t,{repeatX:2,repeatY:2,isColor:!0})}function Dt(i,e){return i.userData.prefabKey=e,i.userData.origOpacity=i.opacity,i.userData.origTransparent=i.transparent,i.userData.origDepthWrite=i.depthWrite,i.userData.origEmissive=i.emissive?i.emissive.getHex():0,i.userData.origEmissiveIntensity=i.emissiveIntensity??0,i}const ng=new Set(["sandwichWallExt","sandwichWallInt","sandwichRoof","concreteSlab"]),Xl={steelFrame:{color:3718648,intensity:.28},transferTruss:{color:16096779,intensity:.45},corrugatedDeck:{color:9741240,intensity:.16},briseSoleil:{color:14251782,intensity:.18}};function ba(i,e){if(i){i.isXRay=!!e;for(const[t,n]of Object.entries(i))if(!(!n||!n.isMaterial)){if(e){if(ng.has(t))n.transparent=!0,n.opacity=t==="sandwichRoof"?.14:.18,n.depthWrite=!1;else if(t==="glassCurtain")n.transparent=!0,n.opacity=.14,n.depthWrite=!1;else if(Xl[t]){const s=Xl[t];n.transparent=!1,n.opacity=1,n.depthWrite=!0,n.emissive&&(n.emissive.setHex(s.color),n.emissiveIntensity=s.intensity)}}else n.opacity=n.userData.origOpacity??1,n.transparent=n.userData.origTransparent??!1,n.depthWrite=n.userData.origDepthWrite??!0,n.emissive&&(n.emissive.setHex(n.userData.origEmissive??0),n.emissiveIntensity=n.userData.origEmissiveIntensity??0);n.needsUpdate=!0}}}function ea(i,e="mali"){if(!i)return;const t=e==="prefab"?"prefab":"mali";i.currentBuildSystem=t;for(const[,n]of Object.entries(i)){if(!n||!n.isMaterial||!n.userData?.variants)continue;const s=n.userData.variants[t];s&&(n.map=s.map??null,n.bumpMap=s.bumpMap??null,n.bumpScale=s.bumpScale??.02,n.metalness=s.metalness??.1,n.roughness=s.roughness??.6,s.color!==void 0&&n.color&&n.color.setHex(s.color),n.needsUpdate=!0)}i.isXRay&&ba(i,!0)}function ig(){const i=Gl({baseColor:"#2c3b4d",accentColor:"#3f546d",boltColor:"#b7c4d1"}),e=Gl({baseColor:"#1f364d",accentColor:"#d97706",boltColor:"#e2e8f0"}),t=X0(),n=oo({baseHex:"#f1e8da",shadowHex:"#d5c7b2",highlightHex:"#fcf8f2",ribCount:16}),s=oo({baseHex:"#f6f4ef",shadowHex:"#e3dfd6",highlightHex:"#ffffff",ribCount:20,microNoise:4}),r=oo({baseHex:"#c86a3f",shadowHex:"#9d4c27",highlightHex:"#dd8559",ribCount:12}),o=q0(),a=$0(),l=Y0(),c=Z0(),u=j0(),d=K0(),f=lr({baseHex:"#a3a19b",joints:!0}),m=lr({baseHex:"#7d8084",joints:!0}),g=J0(),_=Q0(),p=lr({baseHex:"#928f88",joints:!1}),h=Wl({baseHex:"#ead8be"}),M=Wl({baseHex:"#f6f2ea",jointHex:"rgba(180, 170, 155, 0.12)"}),v=eg(),x=lr({baseHex:"#d5cbbd",joints:!0}),P=tg(),A={steelFrame:Dt(new Se({map:i.map,bumpMap:i.bumpMap,bumpScale:.025,metalness:.72,roughness:.36}),"steelFrame"),transferTruss:Dt(new Se({map:e.map,bumpMap:e.bumpMap,bumpScale:.03,metalness:.78,roughness:.32}),"transferTruss"),corrugatedDeck:Dt(new Se({map:t.map,bumpMap:t.bumpMap,bumpScale:.035,metalness:.84,roughness:.34,side:Mn}),"corrugatedDeck"),sandwichWallExt:Dt(new Se({map:n.map,bumpMap:n.bumpMap,bumpScale:.028,metalness:.18,roughness:.56}),"sandwichWallExt"),sandwichWallInt:Dt(new Se({map:s.map,bumpMap:s.bumpMap,bumpScale:.014,metalness:.08,roughness:.68}),"sandwichWallInt"),sandwichRoof:Dt(new Se({map:r.map,bumpMap:r.bumpMap,bumpScale:.035,metalness:.25,roughness:.48}),"sandwichRoof"),briseSoleil:Dt(new Se({map:d,metalness:.65,roughness:.38}),"briseSoleil"),glassCurtain:Dt(new O0({color:10079208,metalness:.05,roughness:.08,transmission:.48,transparent:!0,opacity:.42,ior:1.5,reflectivity:.85,depthWrite:!1,side:Mn}),"glassCurtain"),concreteSlab:Dt(new Se({map:f,metalness:.04,roughness:.86}),"concreteSlab"),terrazzoAlley:Dt(new Se({map:a,metalness:.06,roughness:.42}),"terrazzoAlley"),hardwoodGym:Dt(new Se({map:o.map,bumpMap:o.bumpMap,bumpScale:.008,metalness:.05,roughness:.32}),"hardwoodGym"),asphaltRoad:Dt(new Se({map:l.map,bumpMap:l.bumpMap,bumpScale:.02,metalness:.02,roughness:.92}),"asphaltRoad"),sidewalkTile:Dt(new Se({map:c,metalness:.03,roughness:.84}),"sidewalkTile"),neighborMasonry:Dt(new Se({map:g,metalness:.02,roughness:.9}),"neighborMasonry"),parkingConcrete:Dt(new Se({map:m,metalness:.05,roughness:.82}),"parkingConcrete"),solarPV:Dt(new Se({map:u,metalness:.55,roughness:.18}),"solarPV"),woodDesk:Dt(new Se({map:_,metalness:.04,roughness:.52}),"woodDesk"),metalLocker:Dt(new Se({color:4941188,metalness:.55,roughness:.42}),"metalLocker"),foliage:Dt(new Se({color:3897917,metalness:.02,roughness:.82}),"foliage")};return A.steelFrame.userData.variants={prefab:{map:i.map,bumpMap:i.bumpMap,bumpScale:.025,metalness:.72,roughness:.36,color:16777215},mali:{map:p,bumpMap:null,bumpScale:.015,metalness:.04,roughness:.85,color:16777215}},A.corrugatedDeck.userData.variants={prefab:{map:t.map,bumpMap:t.bumpMap,bumpScale:.035,metalness:.84,roughness:.34,color:16777215},mali:{map:v.map,bumpMap:v.bumpMap,bumpScale:.022,metalness:.04,roughness:.86,color:16777215}},A.sandwichWallExt.userData.variants={prefab:{map:n.map,bumpMap:n.bumpMap,bumpScale:.028,metalness:.18,roughness:.56,color:16777215},mali:{map:h.map,bumpMap:h.bumpMap,bumpScale:.02,metalness:.02,roughness:.88,color:16777215}},A.sandwichWallInt.userData.variants={prefab:{map:s.map,bumpMap:s.bumpMap,bumpScale:.014,metalness:.08,roughness:.68,color:16777215},mali:{map:M.map,bumpMap:M.bumpMap,bumpScale:.01,metalness:.02,roughness:.86,color:16777215}},A.sandwichRoof.userData.variants={prefab:{map:r.map,bumpMap:r.bumpMap,bumpScale:.035,metalness:.25,roughness:.48,color:16777215},mali:{map:x,bumpMap:null,bumpScale:.015,metalness:.05,roughness:.82,color:16777215}},A.briseSoleil.userData.variants={prefab:{map:d,bumpMap:null,bumpScale:.01,metalness:.65,roughness:.38,color:16777215},mali:{map:P,bumpMap:null,bumpScale:.01,metalness:.12,roughness:.72,color:16777215}},Object.defineProperty(A,"setXRayMode",{value:T=>ba(A,T),enumerable:!1,configurable:!0}),Object.defineProperty(A,"setBuildSystem",{value:T=>ea(A,T),enumerable:!1,configurable:!0}),Object.defineProperty(A,"currentBuildSystem",{value:"prefab",enumerable:!1,writable:!0,configurable:!0}),Object.defineProperty(A,"isXRay",{value:!1,enumerable:!1,writable:!0,configurable:!0}),A}function fi(i,e,t){if(i&&i[e])return i[e];const n=new Se(t);return n.userData.prefabKey=e,n.userData.origOpacity=n.opacity,n.userData.origTransparent=n.transparent,n}function qi(i,e="",{bg:t="#16212e",border:n="#d97706",fg:s="#f8fafc",subFg:r="#fbbf24",width:o=1024,height:a=256,fontSize:l=54}={}){const c=document.createElement("canvas");c.width=o,c.height=a;const u=c.getContext("2d");u.fillStyle=t,u.fillRect(0,0,o,a),u.strokeStyle=n,u.lineWidth=10,u.strokeRect(8,8,o-16,a-16),u.fillStyle=s,u.font=`700 ${l}px Inter, system-ui, -apple-system, sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillText(i,o/2,e?a*.4:a*.5),e&&(u.fillStyle=r,u.font=`600 ${Math.round(l*.56)}px Inter, system-ui, -apple-system, sans-serif`,u.fillText(e,o/2,a*.74));const d=new Cs(c);return d.colorSpace=zt,d.anisotropy=4,d}function ql(i=1,e){const t=new Uc;t.moveTo(-1.3,-.14),t.lineTo(.45,-.14),t.lineTo(.45,-.42),t.lineTo(1.35,0),t.lineTo(.45,.42),t.lineTo(.45,.14),t.lineTo(-1.3,.14),t.closePath();const n=new xa(t);n.rotateX(-Math.PI/2);const s=new ie(n,e);return i<0&&(s.rotation.y=Math.PI),s}function sg(i,e,t=1){const n=new Qe,s=new ie(new dn(.14*t,.24*t,2.5*t,8),i);s.position.y=1.25*t,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const r=[[0,3,0,1.85,.95],[-.95,2.7,.55,1.25,.72],[1,2.75,-.45,1.3,.72],[.1,3.35,.2,1.15,.65]];for(const[o,a,l,c,u]of r){const d=new ie(new Er(c*t,1),e);d.position.set(o*t,a*t,l*t),d.scale.set(1.25,u,1.25),d.castShadow=!0,d.receiveShadow=!0,n.add(d)}return n}function rg(i,e){const t=new Qe,n=new ie(new dn(.06,.09,5.2,8),i);n.position.y=2.6,n.castShadow=!0,t.add(n);const s=new ie(new G(.07,.07,1.15),i);s.position.set(0,5.15,-.5),t.add(s);const r=new ie(new G(.32,.08,.55),i);r.position.set(0,5.12,-1),t.add(r);const o=new ie(new G(.24,.04,.42),e);o.position.set(0,5.07,-1),t.add(o);const a=new ie(new G(.55,.04,.7),new Se({color:1981023,roughness:.25,metalness:.6}));return a.position.set(0,5.38,-.15),a.rotation.x=.28,t.add(a),t}function cr(i,e,t,n,s,r,o,a){const l=new Qe,c=(i+e)*.5,u=(t+n)*.5,d=Math.abs(e-i),f=Math.abs(n-t),m=6.4,g=new ie(new G(d,m,f),s);g.position.set(c,m*.5,u),g.castShadow=!0,g.receiveShadow=!0,l.add(g);const _=new ie(new G(d+.3,.5,f+.3),r);_.position.set(c,m+.25,u),_.castShadow=!0,l.add(_);for(let P=0;P<2;P++){const A=1.7+P*3;for(let T=-1;T<=1;T++){const R=new ie(new G(1.5,1.3,.15),o);R.position.set(c+T*(d*.28),A,n+.02),l.add(R)}}const p=new Se({color:1920728,roughness:.45}),h=new ie(new dn(.75,.75,1.5,14),p);h.position.set(c-d*.2,m+1.25,u),l.add(h);const M=qi(a,"PARCELLE MITOYENNE",{bg:"#27272a",border:"#f59e0b",fg:"#fef3c7",subFg:"#cbd5e1",width:768,height:192,fontSize:52}),v=new Se({map:M,roughness:.6}),x=new ie(new Xt(5.6,1.4),v);return x.position.set(c,m+.55,u),x.rotation.x=-Math.PI/2,l.add(x),l}function og(i={}){const e=new Qe;e.name="SiteEnvironment";const t=fi(i,"asphaltRoad",{color:2830134,roughness:.88}),n=fi(i,"sidewalkTile",{color:13351069,roughness:.82}),s=fi(i,"neighborMasonry",{color:14264190,roughness:.88}),r=fi(i,"foliage",{color:5078072,roughness:.82}),o=fi(i,"steelFrame",{color:3031127,roughness:.42,metalness:.65}),a=fi(i,"concreteSlab",{color:12104358,roughness:.85}),l=fi(i,"glassCurtain",{color:8308963,roughness:.15,metalness:.25,transparent:!0,opacity:.55}),c=new Se({color:12745806,roughness:.95}),u=new Se({color:16317180,roughness:.55}),d=new Se({color:9741240,roughness:.78}),f=new Se({color:7029795,roughness:.92}),m=new Se({color:16707722,emissive:16638023,emissiveIntensity:.6}),g=new Se({color:1976635,roughness:.45,metalness:.7}),_=new ie(new Xt(210,150),c);_.rotation.x=-Math.PI/2,_.position.y=-.14,_.receiveShadow=!0,e.add(_);const p=new ie(new G(it.lengthX,.12,it.widthZ),n);p.position.set(0,-.075,0),p.receiveShadow=!0,e.add(p);const h=it.rue1.roadZMin-it.zMaxWest,M=new ie(new G(it.lengthX,.09,h),n);M.position.set(0,-.07,(it.zMaxWest+it.rue1.roadZMin)*.5),M.receiveShadow=!0,e.add(M);const v=140;((I,q,ee,te)=>{const ue=(I.roadZMin+I.roadZMax)*.5,Te=Math.abs(I.roadZMax-I.roadZMin),Y=new ie(new G(v,.1,Te),t);Y.position.set(0,-.09,ue),Y.receiveShadow=!0,e.add(Y);const ne=I.roadZMin>0?I.roadZMin:I.roadZMax,ve=I.roadZMin>0?I.roadZMax:I.roadZMin,ae=new ie(new G(v,.14,.22),d);ae.position.set(0,-.04,ne),e.add(ae);const be=Math.abs(I.sidewalkOuterZ-ve),Ee=(ve+I.sidewalkOuterZ)*.5,ke=new ie(new G(v,.12,be),n);ke.position.set(0,-.04,Ee),ke.receiveShadow=!0,e.add(ke);for(let Ye=-60;Ye<=60;Ye+=5){const U=new ie(new Xt(2.6,.14),u);U.rotation.x=-Math.PI/2,U.position.set(Ye,-.032,ue),e.add(U)}for(const Ye of[I.roadZMin+.35,I.roadZMax-.35]){const U=new ie(new Xt(v,.12),u);U.rotation.x=-Math.PI/2,U.position.set(0,-.032,Ye),e.add(U)}for(let Ye=-40;Ye<=40;Ye+=16){const U=ql(q,u);U.position.set(Ye,-.03,ue-Te*.24),e.add(U);const Ct=ql(ee,u);Ct.position.set(Ye+6,-.03,ue+Te*.24),e.add(Ct)}const lt=qi(te,"",{bg:"#2b2f36",border:"#2b2f36",fg:"#f8fafc",width:1024,height:160,fontSize:58}),Xe=new Se({map:lt,roughness:.8});for(const Ye of[-20,20]){const U=new ie(new Xt(11.5,1.7),Xe);U.rotation.x=-Math.PI/2,U.position.set(Ye,-.028,ue),e.add(U)}})(it.rue1,1,-1,"RUE PRINCIPALE — 51 m (ONO–ESE)"),((I,q)=>{const ee=(q.roadZMin+q.roadZMax)*.5,te=Math.abs(q.roadZMax-q.roadZMin)-1;for(let ue=-1.8;ue<=1.8;ue+=.72){const Te=new ie(new Xt(.36,te),u);Te.rotation.x=-Math.PI/2,Te.position.set(I+ue,-.031,ee),e.add(Te)}})(0,it.rue1);const A=new ie(new G(16,.04,1.6),new Se({color:4674921,roughness:.8}));A.position.set(-2,-.04,13.35),A.receiveShadow=!0,e.add(A);const T=qi("51 m × 25 m (1 275 m²)","AXE ONO → ESE · BÂTI 45×19 m",{bg:"#1e293b",border:"#38bdf8",fg:"#f8fafc",subFg:"#38bdf8",width:768,height:192,fontSize:52}),R=new ie(new Xt(6.8,1.7),new Se({map:T,roughness:.55}));R.position.set(-13.5,-.008,11.1),R.rotation.x=-Math.PI/2,e.add(R);const S=(I,q,ee,te)=>{const ue=ee-q,Te=(q+ee)*.5,Y=new ie(new G(.32,it.partyWallHeight,ue),s);Y.position.set(I,it.partyWallHeight*.5,Te),Y.castShadow=!0,Y.receiveShadow=!0,e.add(Y);const ne=new ie(new G(.42,.14,ue+.1),a);ne.position.set(I,it.partyWallHeight+.07,Te),e.add(ne);for(let be=q;be<=ee+.01;be+=ue/5){const Ee=new ie(new G(.46,it.partyWallHeight+.15,.42),a);Ee.position.set(I,(it.partyWallHeight+.15)*.5,be),Ee.castShadow=!0,e.add(Ee)}const ve=qi(te,"MUR MITOYEN 2.8m",{bg:"#1e293b",border:"#f59e0b",fg:"#ffffff",width:512,height:160,fontSize:40}),ae=new ie(new Xt(3.4,1.05),new Se({map:ve,roughness:.5}));ae.position.set(I+(I<0?.22:-.22),2.1,Te),ae.rotation.y=I<0?Math.PI/2:-Math.PI/2,e.add(ae)},y=(I,q,ee,te)=>{const ue=ee-q,Te=(q+ee)*.5,Y=new ie(new G(ue,it.partyWallHeight,.32),s);Y.position.set(Te,it.partyWallHeight*.5,I),Y.castShadow=!0,Y.receiveShadow=!0,e.add(Y);const ne=new ie(new G(ue+.1,.14,.42),a);ne.position.set(Te,it.partyWallHeight+.07,I),e.add(ne);for(let be=q;be<=ee+.01;be+=ue/10){const Ee=new ie(new G(.42,it.partyWallHeight+.15,.46),a);Ee.position.set(be,(it.partyWallHeight+.15)*.5,I),Ee.castShadow=!0,e.add(Ee)}const ve=qi(te,"CLÔTURE MITOYENNE 2.8m",{bg:"#1e293b",border:"#f59e0b",fg:"#ffffff",width:640,height:160,fontSize:40}),ae=new ie(new Xt(4.2,1.05),new Se({map:ve,roughness:.5}));ae.position.set(Te,2.1,I+.22),e.add(ae)};S(it.xMin,it.zMinWest,it.zMaxWest,"VOISIN ONO · 25 m"),S(it.xMax,it.zMinEast,it.zMaxEast,"VOISIN ESE · 25 m"),y(it.zMinWest,it.xMin,it.xMax,"VOISIN NORD · 51 m"),e.add(cr(-40,-27.5,-10.5,10.5,s,a,l,"VOISIN ONO")),e.add(cr(27.5,42,-10.5,10.5,s,a,l,"VOISIN ESE")),e.add(cr(-22,-3,-25.5,-14.5,s,a,l,"VOISIN NORD")),e.add(cr(3,22,-25.5,-14.5,s,a,l,"VOISIN NORD"));const C=(I,q,ee,te,ue=1.6)=>{const Te=q-I,Y=te-ee,ne=Math.hypot(Te,Y),ve=Math.atan2(Y,Te),ae=(I+q)*.5,be=(ee+te)*.5,Ee=new Qe;Ee.position.set(ae,0,be),Ee.rotation.y=-ve;const ke=new ie(new G(ne,.75,.22),s);ke.position.y=.375,ke.castShadow=!0,ke.receiveShadow=!0,Ee.add(ke);const lt=new ie(new G(ne,.06,.08),g);lt.position.y=ue,Ee.add(lt);const Xe=Math.max(2,Math.floor(ne/.35));for(let Ye=0;Ye<=Xe;Ye++){const U=-ne*.5+Ye/Xe*ne,Ct=new ie(new G(.03,ue-.75,.03),g);Ct.position.set(U,.75+(ue-.75)*.5,0),Ee.add(Ct)}e.add(Ee)};C(-25.5,-4,it.zMaxWest,it.zMaxWest,1.65),C(22.4,25.5,it.zMaxEast,it.zMaxEast,1.65);const D=it.zMaxWest;for(const I of[-4,4]){const q=new ie(new G(.55,3.8,.55),o);q.position.set(I,1.9,D),q.castShadow=!0,e.add(q)}const z=new ie(new G(8.6,.95,.45),o);z.position.set(0,3.65,D),z.castShadow=!0,e.add(z);const N=qi("ÉCOLE POLYVALENTE R+3 — MALI","PARCELLE 51×25 m (1 275 m²) • ONO–ESE",{bg:"#0f172a",border:"#f59e0b",fg:"#ffffff",subFg:"#fbbf24",width:1280,height:220,fontSize:48}),k=new ie(new Xt(8,.85),new Se({map:N,roughness:.4}));k.position.set(0,3.65,D+.24),e.add(k);const H=k.clone();H.position.set(0,3.65,D-.24),H.rotation.y=Math.PI,e.add(H);for(const I of[-22,-8,6,20]){const q=rg(g,m);q.position.set(I,0,it.rue1.roadZMin-.5),q.rotation.y=Math.PI,e.add(q)}const $=[[-19.5,11.1,.72],[-8,11.1,.72],[-22,23.6,1],[0,23.6,.95],[16,23.6,1],[-29,14.5,1.02],[29,14.5,1.02]];for(const[I,q,ee]of $){const te=sg(f,r,ee);te.position.set(I,0,q),e.add(te)}return{group:e}}function kn(i,e,t){if(i&&i[e])return i[e];const n=new Se(t);return n.userData.prefabKey=e,n.userData.origOpacity=n.opacity,n.userData.origTransparent=n.transparent,n}function ur(i,e,t=.28,n=!1){const s=new Qe,r=.024,o=.018,a=new ie(new G(o,i,t-r*2),e);a.position.y=i*.5,a.castShadow=!0,a.receiveShadow=!0,s.add(a);for(const c of[-1,1]){const u=new ie(new G(t,i,r),e);u.position.set(0,i*.5,c*(t*.5-r*.5)),u.castShadow=!0,u.receiveShadow=!0,s.add(u)}if(n){const c=new ie(new G(t+.18,.04,t+.18),e);c.position.y=.02,c.receiveShadow=!0,s.add(c);for(const u of[-1,1])for(const d of[-1,1]){const f=new ie(new dn(.02,.02,.06,6),e);f.position.set(u*(t*.45+.04),.05,d*(t*.45+.04)),s.add(f)}}const l=new ie(new G(t+.06,.028,t+.06),e);return l.position.y=i-.014,s.add(l),s}function un(i,e,t,n,s,r,o=.22,a=.28){const l=t-i,c=n-e,u=Math.hypot(l,c),d=new ie(new G(u,a,o),r);return d.position.set((i+t)*.5,s,(e+n)*.5),d.rotation.y=-Math.atan2(c,l),d.castShadow=!0,d.receiveShadow=!0,d}function ag(i,e,t,n,s,r){const o=new Qe,a=e-i,l=.18,c=.28,u=(i+e)*.5,d=new ie(new G(a,l,c),r);d.position.set(u,n+l*.5,t),d.castShadow=!0,o.add(d);const f=new ie(new G(a,l,c),r);f.position.set(u,s-l*.5,t),f.castShadow=!0,o.add(f);const m=8,g=a/m,_=n+l*.5,p=s-l*.5,h=p-_;for(let M=0;M<=m;M++){const v=i+M*g;if(M===0||M===m||M===m/2||M%2===0){const P=new ie(new G(.16,h,.2),r);P.position.set(v,(_+p)*.5,t),P.castShadow=!0,o.add(P)}const x=new ie(new G(.32,.24,c+.04),r);if(x.position.set(v,M%2===0?_:p,t),o.add(x),M<m){const P=v,A=v+g,T=M%2===0?_:p,R=M%2===0?p:_,S=Math.hypot(g,R-T),y=new ie(new G(S,.13,.16),r);y.position.set((P+A)*.5,(T+R)*.5,t),y.rotation.z=Math.atan2(R-T,g),y.castShadow=!0,o.add(y)}}return o}function sn(i,e,t,n,s,r,o,a,l=null){const c=t-e,u=s-n,d=(e+t)*.5,f=(n+s)*.5;if(c<=.05||u<=.05)return;const m=new ie(new G(c,.05,u),o);m.position.set(d,r-.135,f),m.receiveShadow=!0,i.add(m);const g=new ie(new G(c,.11,u),a);if(g.position.set(d,r-.055,f),g.receiveShadow=!0,g.castShadow=!0,i.add(g),l){const _=new ie(new G(c,.012,u),l);_.position.set(d,r+.006,f),_.receiveShadow=!0,i.add(_)}}function Gi(i,e,t,n,s,r,o,a,l){const c=[],u=(s+r)*.5,d=(r-s)*.45,f=r-d*.5-.1,m=s+d*.5+.1,g=-3.2,_=-8,p=-9.85,h=o+1.8,M=o+3.6,v=(A,T,R,S,y)=>{const D=(R-T)/11,z=(y-S)/11,N=Math.abs(R-T),k=y-S,H=Math.hypot(N,k),$=Math.atan2(k,N),I=R>T?1:-1;for(const q of[-d*.48,d*.48]){const ee=new ie(new G(.06,.22,H),a);ee.position.set(A+q,(S+y)*.5-.04,(T+R)*.5),ee.rotation.x=I>0?-$:$,ee.castShadow=!0,i.add(ee);const te=new ie(new G(.04,.05,H),a);te.position.set(A+q,(S+y)*.5+.92,(T+R)*.5),te.rotation.x=I>0?-$:$,i.add(te);for(const ue of[.15,.5,.85]){const Te=new ie(new G(.04,.95,.04),a);Te.position.set(A+q,S+k*ue+.47,T+(R-T)*ue),i.add(Te)}}for(let q=0;q<11;q++){const ee=new ie(new G(d-.06,.05,Math.abs(D)*1.02),l);ee.position.set(A,S+(q+.5)*z,T+(q+.5)*D),ee.castShadow=!0,ee.receiveShadow=!0,i.add(ee)}};v(f,g,_,o,h),c.push({id:`${e}-f1`,floorFrom:t,floorTo:n,xMin:u,xMax:r-.05,zMin:_,zMax:g,yStart:o,yEnd:h,axis:"z",dir:-1});const x=new ie(new G(r-s-.1,.14,Math.abs(_-p)),l);x.position.set(u,h-.07,(_+p)*.5),x.receiveShadow=!0,i.add(x),c.push({id:`${e}-mid`,floorFrom:t,floorTo:n,xMin:s+.05,xMax:r-.05,zMin:p,zMax:_,yStart:h,yEnd:h,axis:"z",dir:0}),v(m,_,g,h,M),c.push({id:`${e}-f2`,floorFrom:t,floorTo:n,xMin:s+.05,xMax:u,zMin:_,zMax:g,yStart:h,yEnd:M,axis:"z",dir:1});const P=new ie(new G(.05,.9,1.8),a);return P.position.set(u,h+.45,-8.9),i.add(P),c}function lg(i={}){const e=new Qe;e.name="PrefabStructure";const t=kn(i,"steelFrame",{color:2767692,roughness:.42,metalness:.72}),n=kn(i,"transferTruss",{color:12131356,roughness:.38,metalness:.65}),s=kn(i,"corrugatedDeck",{color:9147813,roughness:.48,metalness:.75}),r=kn(i,"concreteSlab",{color:12367530,roughness:.88}),o=kn(i,"terrazzoAlley",{color:15130579,roughness:.55}),a=kn(i,"parkingConcrete",{color:7567746,roughness:.85}),l=kn(i,"sandwichRoof",{color:14410474,roughness:.52,metalness:.28}),c=kn(i,"solarPV",{color:1516884,roughness:.22,metalness:.75}),u=kn(i,"glassCurtain",{color:8308963,roughness:.15,metalness:.25,transparent:!0,opacity:.5}),d={REZ:new Qe,R1:new Qe,R2:new Qe,R3:new Qe,ROOF:new Qe};for(const[N,k]of Object.entries(d))k.name=`Structure_${N}`,e.add(k);const f=[],m=new ie(new G(20,.24,20),r);m.position.set(-15,-.12,0),m.receiveShadow=!0,d.REZ.add(m);const g=new ie(new G(10,.24,8),r);g.position.set(0,-.12,6),g.receiveShadow=!0,d.REZ.add(g);const _=new ie(new G(10,.012,8),o);_.position.set(0,.006,6),_.receiveShadow=!0,d.REZ.add(_);const p=new ie(new G(20,.24,8),a);p.position.set(15,-.12,6),p.receiveShadow=!0,d.REZ.add(p);const h=new ie(new G(30,.24,4),r);h.position.set(10,-.12,0),h.receiveShadow=!0,d.REZ.add(h);const M=new ie(new G(30,.012,4),o);M.position.set(10,.006,0),M.receiveShadow=!0,d.REZ.add(M);const v=new ie(new G(30,.24,8),r);v.position.set(10,-.12,-6),v.receiveShadow=!0,d.REZ.add(v);const x=new ie(new G(30,.012,8),o);x.position.set(10,.006,-6),x.receiveShadow=!0,d.REZ.add(x);const P=(N,k)=>N===-15&&(k===-2||k===2);for(const N of os){const k=d[N.id],H=Qo.floorHeight,$=N.index===0,I=N.index<=1;for(const te of Bn.columnLinesX)for(const ue of Bn.columnLinesZ){if(I&&P(te,ue))continue;const Te=ur(H,t,.28,$);Te.position.set(te,N.floorY,ue),k.add(Te)}for(const te of[8.5,21.5]){const ue=ur(H,t,.18,$);ue.position.set(te,N.floorY,-2),k.add(ue)}const q=N.yMax-.26;for(const te of Bn.columnLinesZ)I&&(te===-2||te===2)?k.add(un(-5,te,25,te,q,t)):k.add(un(-25,te,25,te,q,t));for(const te of Bn.columnLinesX)I&&te===-15||k.add(un(te,-10,te,10,q,t));const ee=I?-5:-25;for(let te=ee+3.33;te<25;te+=3.33)Math.abs(te%10)<.4||(k.add(un(te,-10,te,-2,q+.04,t,.12,.2)),k.add(un(te,2,te,10,q+.04,t,.12,.2)))}const A=un(-4.2,10,-4.2,12.6,3.42,t,.18,.22),T=un(4.2,10,4.2,12.6,3.42,t,.18,.22),R=un(-4.2,12.6,4.2,12.6,3.42,t,.22,.24),S=new ie(new G(8.6,.08,2.7),l);S.position.set(0,3.55,11.35),S.castShadow=!0,d.REZ.add(A,T,R,S);for(const N of[-4.2,4.2]){const k=ur(3.45,t,.2,!0);k.position.set(N,0,12.4),d.REZ.add(k)}for(const N of Bn.truss.zPositions){const k=ag(Bn.truss.xMin,Bn.truss.xMax,N,Bn.truss.yMin,Bn.truss.yMax,n);d.R1.add(k)}for(const N of[-20,-15,-10])d.R1.add(un(N,-10,N,10,6.75,n,.16,.24));sn(d.R1,-5,25,2,10,3.6,s,r),sn(d.R1,-5,25,-2,2,3.6,s,r,o),sn(d.R1,-5,5,-10,-2,3.6,s,r),sn(d.R1,5,8.5,-3.2,-2,3.6,s,r,o),sn(d.R1,8.5,21.5,-10,-2,3.6,s,r),sn(d.R1,21.5,25,-3.2,-2,3.6,s,r,o),sn(d.R1,-7,-5,-4,4,3.6,s,r,o),d.R1.add(un(-7,-4,-5,-4,3.4,t,.16,.22)),d.R1.add(un(-7,4,-5,4,3.4,t,.16,.22)),d.R1.add(un(-7,-4,-7,4,3.4,t,.18,.26));const y=1.1,C=(N,k,H,$)=>{const I=Math.hypot(H-N,$-k),q=Math.atan2($-k,H-N),ee=new ie(new G(I,y,.04),u);ee.position.set((N+H)*.5,3.6+y*.5,(k+$)*.5),ee.rotation.y=-q,d.R1.add(ee);const te=new ie(new G(I,.05,.07),t);te.position.set((N+H)*.5,3.6+y,(k+$)*.5),te.rotation.y=-q,d.R1.add(te)};C(-7,-4,-7,4),C(-7,-4,-5,-4),C(-7,4,-5,4);for(const[N,k]of[["R2",7.2],["R3",10.8]]){const H=d[N];sn(H,-25,25,2,10,k,s,r),sn(H,-25,25,-2,2,k,s,r,o),sn(H,-25,5,-10,-2,k,s,r),sn(H,5,8.5,-3.2,-2,k,s,r,o),sn(H,8.5,21.5,-10,-2,k,s,r),sn(H,21.5,25,-3.2,-2,k,s,r,o)}f.push(...Gi(d.REZ,"stair-a-rez","REZ","R1",5,8.5,0,t,s)),f.push(...Gi(d.R1,"stair-a-r1","R1","R2",5,8.5,3.6,t,s)),f.push(...Gi(d.R2,"stair-a-r2","R2","R3",5,8.5,7.2,t,s)),f.push(...Gi(d.REZ,"stair-b-rez","REZ","R1",21.5,25,0,t,s)),f.push(...Gi(d.R1,"stair-b-r1","R1","R2",21.5,25,3.6,t,s)),f.push(...Gi(d.R2,"stair-b-r2","R2","R3",21.5,25,7.2,t,s));for(const[N,k]of[["REZ",0],["R1",3.6],["R2",7.2]]){const H=d[N],$=new ie(new G(1.5,.14,5.4),s);$.position.set(-25.9,k+1.8,-6.5),$.rotation.x=Math.atan2(3.6,5),$.castShadow=!0,H.add($);const I=new ie(new G(1.7,.14,1.6),s);I.position.set(-25.9,k+3.6-.07,-3.5),H.add(I);const q=new ie(new G(.05,1,5.4),t);q.position.set(-26.65,k+2.3,-6.5),q.rotation.x=Math.atan2(3.6,5),H.add(q);for(const ee of[-26.65,-25.15])for(const te of[-9.2,-3]){const ue=ur(3.6,t,.15,N==="REZ");ue.position.set(ee,k,te),H.add(ue)}}const D=new ie(new G(50.4,.24,20.4),l);D.position.set(0,14.52,0),D.castShadow=!0,D.receiveShadow=!0,d.ROOF.add(D);for(const N of[-10.05,10.05]){const k=new ie(new G(50.4,.65,.22),l);k.position.set(0,14.92,N),d.ROOF.add(k)}for(const N of[-25.05,25.05]){const k=new ie(new G(.22,.65,20.4),l);k.position.set(N,14.92,0),d.ROOF.add(k)}const z=[-7.2,-2.8,2.4,7];for(const N of z){const k=new ie(new G(44,.14,.14),t);k.position.set(0,15.1,N),d.ROOF.add(k);for(let H=-21;H<=21;H+=4.2){const $=new ie(new G(.1,.65,.1),t);$.position.set(H,14.98,N),d.ROOF.add($);const I=new ie(new G(3.85,.05,2.3),t);I.position.set(H,15.42,N),I.rotation.x=.24,I.castShadow=!0,d.ROOF.add(I);const q=new ie(new G(3.75,.02,2.2),c);q.position.set(H,15.445,N),q.rotation.x=.24,d.ROOF.add(q)}}return{group:e,floorGroups:d,stairs:f}}function xs(i,e,t){if(i&&i[e])return i[e];const n=new Se(t);return n.userData.prefabKey=e,n.userData.origOpacity=n.opacity,n.userData.origTransparent=n.transparent,n}const ao=new Map;function cg(i,e="#f59e0b",t="#0f172a"){const n=`${i}|${e}|${t}`;if(!ao.has(n)){const s=document.createElement("canvas");s.width=512,s.height=160;const r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,s.width,s.height),r.strokeStyle=e,r.lineWidth=8,r.strokeRect(6,6,s.width-12,s.height-12),r.fillStyle="#f8fafc";const o=i.length>16?34:i.length>10?44:58;r.font=`700 ${o}px Inter, system-ui, -apple-system, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(i,s.width/2,s.height/2);const a=new Cs(s);a.colorSpace=zt,a.anisotropy=4,ao.set(n,new Se({map:a,roughness:.45}))}return ao.get(n)}function wn(i,e,t,n,s,r=0,o=1.15,a=.36,l="#f59e0b"){const c=cg(e,l),u=new ie(new Xt(o,a),c);u.position.set(t,n,s),u.rotation.y=r,i.add(u)}function Wt({fg:i,colliders:e,floor:t,axis:n,fixedCoord:s,minCoord:r,maxCoord:o,yMin:a,yMax:l,thickness:c,wallMat:u,glassMat:d,frameMat:f,openings:m=[]}){const g=[...m].sort((M,v)=>M.min-v.min),_=l-a,p=(M,v,x,P,A,T=!1)=>{const R=v-M,S=P-x;if(R<=.02||S<=.02)return;const y=(M+v)*.5,C=(x+P)*.5,D=n==="z"?new G(R,S,c):new G(c,S,R),z=new ie(D,A);if(n==="z"?z.position.set(y,C,s):z.position.set(s,C,y),z.castShadow=A!==d,z.receiveShadow=!0,i.add(z),T&&e){const N=c*.5;n==="z"?e.push({floor:t,xMin:M,xMax:v,yMin:x,yMax:P,zMin:s-N,zMax:s+N}):e.push({floor:t,xMin:s-N,xMax:s+N,yMin:x,yMax:P,zMin:M,zMax:v})}};let h=r;for(const M of g){const v=Math.max(r,M.min),x=Math.min(o,M.max);if(v>h+.01&&p(h,v,a,l,u,!0),M.type==="window"){if(M.yBottom>a+.02)p(v,x,a,M.yBottom,u,!0);else{const D=c*.5;e.push(n==="z"?{floor:t,xMin:v,xMax:x,yMin:a,yMax:l,zMin:s-D,zMax:s+D}:{floor:t,xMin:s-D,xMax:s+D,yMin:a,yMax:l,zMin:v,zMax:x})}M.yTop<l-.02&&p(v,x,M.yTop,l,u,!1);const P=.04,A=(v+x)*.5,T=(M.yBottom+M.yTop)*.5,R=x-v,S=M.yTop-M.yBottom,y=n==="z"?new G(R-.06,S-.06,P):new G(P,S-.06,R-.06),C=new ie(y,d);if(C.position.set(n==="z"?A:s,T,n==="z"?s:A),i.add(C),f){const D=Math.max(1,Math.floor(R/1.4));for(let z=0;z<=D;z++){const N=v+z/D*R,k=n==="z"?new G(.05,S,c*.7):new G(c*.7,S,.05),H=new ie(k,f);H.position.set(n==="z"?N:s,T,n==="z"?s:N),i.add(H)}}}else if(M.type==="door"){if(M.yTop<l-.02&&p(v,x,M.yTop,l,u,!1),f){const P=Math.min(_,M.yTop-a);for(const R of[v+.03,x-.03]){const S=n==="z"?new G(.06,P,c+.03):new G(c+.03,P,.06),y=new ie(S,f);y.position.set(n==="z"?R:s,a+P*.5,n==="z"?s:R),i.add(y)}const A=n==="z"?new G(x-v,.06,c+.03):new G(c+.03,.06,x-v),T=new ie(A,f);T.position.set(n==="z"?(v+x)*.5:s,M.yTop-.03,n==="z"?s:(v+x)*.5),i.add(T)}}else M.type==="open"&&M.yTop<l-.02&&p(v,x,M.yTop,l,u,!1);h=Math.max(h,x)}h<o-.01&&p(h,o,a,l,u,!0)}function pi(i,e,t,n,s,r,o,a){const l=o-r,c=(r+o)*.5,u=.45;for(let d=e+.25;d<=t-.2;d+=u){const f=new ie(new G(.04,l,.36),a);f.position.set(d,c,n+s*.24),f.rotation.y=s>0?.28:-.28,f.castShadow=!0,i.add(f)}for(const d of[r+.04,o-.04]){const f=new ie(new G(t-e,.05,.38),a);f.position.set((e+t)*.5,d,n+s*.24),i.add(f)}}function ug(i={}){const e=new Qe;e.name="PrefabEnvelope";const t=xs(i,"sandwichWallExt",{color:15265266,roughness:.55,metalness:.18}),n=xs(i,"sandwichWallInt",{color:16052714,roughness:.7}),s=xs(i,"briseSoleil",{color:14251782,roughness:.35,metalness:.72}),r=xs(i,"glassCurtain",{color:8308963,roughness:.12,metalness:.25,transparent:!0,opacity:.46}),o=xs(i,"steelFrame",{color:2767692,roughness:.42,metalness:.72}),a={REZ:new Qe,R1:new Qe,R2:new Qe,R3:new Qe,ROOF:new Qe};for(const[p,h]of Object.entries(a))h.name=`Envelope_${p}`,e.add(h);const l=[],c=Qo.extWallThickness,u=Qo.wallThickness,d=(p,h,M)=>[{type:"window",min:p+1,max:p+4.4,yBottom:M+1,yTop:M+2.55},{type:"window",min:h-4.4,max:h-1,yBottom:M+1,yTop:M+2.55}];Wt({fg:a.REZ,colliders:l,floor:"REZ",axis:"z",fixedCoord:10,minCoord:-25,maxCoord:-5,yMin:0,yMax:3.6,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"door",min:-16.1,max:-13.9,yBottom:0,yTop:2.5}]}),Wt({fg:a.REZ,colliders:l,floor:"REZ",axis:"z",fixedCoord:10,minCoord:-5,maxCoord:5,yMin:0,yMax:3.6,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"window",min:-4.4,max:-2,yBottom:.3,yTop:2.8},{type:"door",min:-1.8,max:1.8,yBottom:0,yTop:2.85},{type:"window",min:2,max:4.4,yBottom:.3,yTop:2.8}]}),wn(a.REZ,"ENTRÉE PRINCIPALE",0,3.15,10.12,0,3.2,.48,"#f59e0b"),wn(a.REZ,"PARKING COUVERT",15,3.18,10.12,0,3.4,.46,"#38bdf8"),wn(a.REZ,"SALLE DE SPORT",-15,3.15,10.12,0,3.4,.48,"#22c55e"),Wt({fg:a.REZ,colliders:l,floor:"REZ",axis:"z",fixedCoord:10,minCoord:5,maxCoord:25,yMin:0,yMax:3.6,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"open",min:5.2,max:24.8,yBottom:0,yTop:3.15}]}),Wt({fg:a.R1,colliders:l,floor:"R1",axis:"z",fixedCoord:10,minCoord:-25,maxCoord:-5,yMin:3.6,yMax:7.2,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"window",min:-23.5,max:-16.5,yBottom:4.7,yTop:6.5},{type:"window",min:-13.5,max:-6.5,yBottom:4.7,yTop:6.5}]}),pi(a.R1,-23.5,-16.5,10,1,4.7,6.5,s),pi(a.R1,-13.5,-6.5,10,1,4.7,6.5,s);const f=[[-5,5,"S3"],[5,15,"S2"],[15,25,"SALLE 1"]];for(const[p,h,M]of f){const v=d(p,h,3.6);Wt({fg:a.R1,colliders:l,floor:"R1",axis:"z",fixedCoord:10,minCoord:p,maxCoord:h,yMin:3.6,yMax:7.2,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:v});for(const x of v)pi(a.R1,x.min,x.max,10,1,x.yBottom,x.yTop,s);wn(a.R1,M,(p+h)*.5,4.12,10.12,0,1.5,.42)}const m=[["R2",7.2,10.8,["S4","S5","S6","S7","S8"]],["R3",10.8,14.4,["S9","S10","S11","S12","S13"]]];for(const[p,h,M,v]of m){const x=a[p];v.forEach((P,A)=>{const T=-25+A*10,R=T+10,S=d(T,R,h);Wt({fg:x,colliders:l,floor:p,axis:"z",fixedCoord:10,minCoord:T,maxCoord:R,yMin:h,yMax:M,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:S});for(const y of S)pi(x,y.min,y.max,10,1,y.yBottom,y.yTop,s);wn(x,P,(T+R)*.5,h+.52,10.12,0,1.4,.4)})}Wt({fg:a.REZ,colliders:l,floor:"REZ",axis:"z",fixedCoord:-10,minCoord:-25,maxCoord:25,yMin:0,yMax:3.6,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"window",min:-4,max:-.5,yBottom:1,yTop:2.55},{type:"window",min:.5,max:4,yBottom:1,yTop:2.55},{type:"window",min:5.5,max:8,yBottom:.4,yTop:3.1},{type:"window",min:9.5,max:14,yBottom:1.7,yTop:2.6},{type:"door",min:16.95,max:19.55,yBottom:0,yTop:2.6},{type:"window",min:22,max:24.5,yBottom:.4,yTop:3.1}]}),wn(a.REZ,"COUR NORD / SECOURS",18.25,3.05,-10.12,Math.PI,2.5,.44),Wt({fg:a.R1,colliders:l,floor:"R1",axis:"z",fixedCoord:-10,minCoord:-25,maxCoord:25,yMin:3.6,yMax:7.2,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:[{type:"window",min:-23.5,max:-16.5,yBottom:4.7,yTop:6.5},{type:"window",min:-13.5,max:-6.5,yBottom:4.7,yTop:6.5},{type:"window",min:-4.2,max:.8,yBottom:4.6,yTop:6.15},{type:"window",min:2,max:4.5,yBottom:5.3,yTop:6.2},{type:"window",min:5.5,max:8,yBottom:4,yTop:6.8},{type:"window",min:9.3,max:14.2,yBottom:4.6,yTop:6.15},{type:"window",min:15.8,max:20.7,yBottom:4.6,yTop:6.15},{type:"window",min:22,max:24.5,yBottom:4,yTop:6.8}]}),pi(a.R1,9.3,14.2,-10,-1,4.6,6.15,s),pi(a.R1,15.8,20.7,-10,-1,4.6,6.15,s);for(const[p,h,M]of[["R2",7.2,10.8],["R3",10.8,14.4]]){const v=a[p],x=[{type:"window",min:-24.4,max:-22.1,yBottom:h+.8,yTop:h+2.5},{type:"window",min:-20.8,max:-15.8,yBottom:h+1,yTop:h+2.55},{type:"window",min:-14,max:-6,yBottom:h+1,yTop:h+2.55},{type:"window",min:-4.2,max:.8,yBottom:h+1,yTop:h+2.55},{type:"window",min:2,max:4.5,yBottom:h+1.7,yTop:h+2.6},{type:"window",min:5.5,max:8,yBottom:h+.4,yTop:h+3.1},{type:"window",min:9.3,max:14.2,yBottom:h+1,yTop:h+2.55},{type:"window",min:15.8,max:20.7,yBottom:h+1,yTop:h+2.55},{type:"window",min:22,max:24.5,yBottom:h+.4,yTop:h+3.1}];Wt({fg:v,colliders:l,floor:p,axis:"z",fixedCoord:-10,minCoord:-25,maxCoord:25,yMin:h,yMax:M,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:x});for(const P of[[-20.8,-15.8],[-14,-6],[9.3,14.2],[15.8,20.7]])pi(v,P[0],P[1],-10,-1,h+1,h+2.55,s)}for(const p of os){const h=a[p.id];p.index<=1;const M=[];p.index===1?M.push({type:"window",min:-7,max:7,yBottom:4.7,yTop:6.5}):p.index>=2&&(M.push({type:"door",min:-7,max:-5,yBottom:p.yMin,yTop:p.yMin+2.4}),M.push({type:"window",min:-1.6,max:1.6,yBottom:p.yMin+.5,yTop:p.yMin+2.8})),Wt({fg:h,colliders:l,floor:p.id,axis:"x",fixedCoord:-25,minCoord:-10,maxCoord:10,yMin:p.yMin,yMax:p.yMax,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:M});const v=[{type:"window",min:-1.6,max:1.6,yBottom:p.yMin+.5,yTop:p.yMin+2.8}];p.index===0&&v.push({type:"open",min:2.2,max:9.8,yBottom:0,yTop:3.15}),Wt({fg:h,colliders:l,floor:p.id,axis:"x",fixedCoord:25,minCoord:-10,maxCoord:10,yMin:p.yMin,yMax:p.yMax,thickness:c,wallMat:t,glassMat:r,frameMat:o,openings:v})}const g=(p,h)=>{const M=[];for(const v of Sa)if(v.floor===p)for(const x of v.doors)x.axis==="z"&&Math.abs(x.coord-h)<.05&&M.push({type:"door",min:x.min,max:x.max,yBottom:v.yMin,yTop:v.yMin+x.height,label:x.label});return M};for(const p of os){const h=a[p.id],M=p.index<=1?-5:-25,v=g(p.id,2);p.id==="REZ"&&v.push({type:"window",min:2.1,max:4.5,yBottom:1,yTop:2.45}),Wt({fg:h,colliders:l,floor:p.id,axis:"z",fixedCoord:2,minCoord:M,maxCoord:25,yMin:p.yMin,yMax:p.yMax,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:v});for(const P of v)P.type==="door"&&P.label&&wn(h,P.label,(P.min+P.max)*.5,p.yMin+2.68,2-u*.5-.02,Math.PI);const x=g(p.id,-2);Wt({fg:h,colliders:l,floor:p.id,axis:"z",fixedCoord:-2,minCoord:M,maxCoord:25,yMin:p.yMin,yMax:p.yMax,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:x});for(const P of x)P.type==="door"&&P.label&&wn(h,P.label,(P.min+P.max)*.5,p.yMin+2.68,-2+u*.5+.02,0)}Wt({fg:a.REZ,colliders:l,floor:"REZ",axis:"x",fixedCoord:-5,minCoord:-10,maxCoord:10,yMin:0,yMax:3.6,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:[{type:"door",min:-1.5,max:1.5,yBottom:0,yTop:2.8}]}),wn(a.REZ,"SALLE DE SPORT",-5+u*.5+.02,3.05,0,Math.PI/2,1.8,.42,"#22c55e"),Wt({fg:a.R1,colliders:l,floor:"R1",axis:"x",fixedCoord:-5,minCoord:-10,maxCoord:10,yMin:3.6,yMax:7.2,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:[{type:"window",min:-8,max:-2.4,yBottom:4.5,yTop:6.2},{type:"door",min:-1.4,max:1.4,yBottom:3.6,yTop:6.2},{type:"window",min:2.4,max:8,yBottom:4.5,yTop:6.2}]}),wn(a.R1,"BALCON GYMNASE",-5+u*.5+.02,6.48,0,Math.PI/2,1.8,.4,"#22c55e"),l.push({floor:"R1",xMin:-7.08,xMax:-6.92,yMin:3.6,yMax:4.8,zMin:-4,zMax:4},{floor:"R1",xMin:-7,xMax:-5,yMin:3.6,yMax:4.8,zMin:-4.08,zMax:-3.92},{floor:"R1",xMin:-7,xMax:-5,yMin:3.6,yMax:4.8,zMin:3.92,zMax:4.08});const _=(p,h,M,v,x,P,A=[])=>{Wt({fg:a[p],colliders:l,floor:p,axis:"x",fixedCoord:v,minCoord:x,maxCoord:P,yMin:h,yMax:M,thickness:u,wallMat:n,glassMat:r,frameMat:o,openings:A})};_("REZ",0,3.6,5,2,10),_("REZ",0,3.6,5,-10,-2),_("REZ",0,3.6,8.5,-10,-2),_("REZ",0,3.6,15,-10,-2),_("REZ",0,3.6,21.5,-10,-2);for(const p of[5,15])_("R1",3.6,7.2,p,2,10);for(const p of[1.5,5,8.5,15,21.5])_("R1",3.6,7.2,p,-10,-2);for(const[p,h,M]of[["R2",7.2,10.8],["R3",10.8,14.4]]){for(const v of[-15,-5,5,15])_(p,h,M,v,2,10);for(const v of[-21.5,-15,-5,1.5,5,8.5,15,21.5])_(p,h,M,v,-10,-2)}return{group:e,floorGroups:a,colliders:l}}function dg(){const i=(a,l)=>(a.userData.prefabKey=l,a.userData.origOpacity=a.opacity,a.userData.origTransparent=a.transparent,a),e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,512,256),t.strokeStyle="#f59e0b",t.lineWidth=6,t.strokeRect(8,8,496,240),t.fillStyle="#f8fafc",t.font="bold 26px sans-serif",t.textAlign="center",t.fillText("ÉCOLE MODULAIRE MALI — GYMNASE",256,48),t.fillStyle="#38bdf8",t.font="bold 22px sans-serif",t.fillText("DOMICILE",130,96),t.fillStyle="#fb7185",t.fillText("VISITEURS",382,96),t.fillStyle="#f59e0b",t.font="bold 74px monospace",t.fillText("64",130,178),t.fillText("58",382,178),t.fillStyle="#34d399",t.font="bold 34px monospace",t.fillText("Q4  02:14",256,224);const n=new Cs(e);n.colorSpace=zt;const s=document.createElement("canvas");s.width=512,s.height=256;const r=s.getContext("2d");r.fillStyle="#1b4732",r.fillRect(0,0,512,256),r.strokeStyle="rgba(245, 245, 240, 0.72)",r.lineWidth=3,r.beginPath(),r.moveTo(48,190),r.lineTo(190,190),r.lineTo(190,72),r.closePath(),r.stroke(),r.fillStyle="rgba(255, 255, 255, 0.8)",r.font="20px sans-serif",r.fillText("a² + b² = c²",235,105),r.fillText("E = mc²   |   Bamako R+3",235,148),r.strokeStyle="#926239",r.lineWidth=10,r.strokeRect(0,0,512,256);const o=new Cs(s);return o.colorSpace=zt,{darkSteel:i(new Se({color:2503231,metalness:.65,roughness:.4}),"steelFrame"),whitePlastic:i(new Se({color:15857145,metalness:.08,roughness:.42}),"sandwichWallInt"),porcelain:i(new Se({color:16317180,metalness:.05,roughness:.16}),"sandwichWallInt"),chrome:i(new Se({color:13751771,metalness:.88,roughness:.18}),"briseSoleil"),chairFabric:i(new Se({color:1985915,metalness:.04,roughness:.78}),"woodDesk"),terracottaPad:i(new Se({color:11815722,metalness:.05,roughness:.7}),"sandwichRoof"),navyPad:i(new Se({color:1914199,metalness:.05,roughness:.7}),"metalLocker"),rimOrange:i(new Se({color:15357964,metalness:.35,roughness:.4}),"briseSoleil"),ledEmissive:i(new Se({color:16776171,emissive:16708551,emissiveIntensity:.85,roughness:.2}),"solarPV"),fireRed:i(new Se({color:14427686,metalness:.35,roughness:.35}),"metalLocker"),chalkboard:i(new Se({map:o,roughness:.75}),"woodDesk"),scoreboard:i(new Se({map:n,emissive:1120295,emissiveMap:n,emissiveIntensity:.5,roughness:.3}),"solarPV"),paintWhite:i(new Se({color:16317180,roughness:.55}),"parkingConcrete"),paintYellow:i(new Se({color:16436245,roughness:.48}),"parkingConcrete"),carSilver:i(new Se({color:13358561,metalness:.65,roughness:.24}),"briseSoleil"),carBlue:i(new Se({color:1982639,metalness:.62,roughness:.25}),"metalLocker"),busYellow:i(new Se({color:15381256,metalness:.25,roughness:.36}),"briseSoleil"),tireRubber:i(new Se({color:1579035,roughness:.9}),"asphaltRoad"),monitorScreen:i(new Se({color:988970,emissive:1920728,emissiveIntensity:.45,roughness:.2}),"solarPV"),greenPlant:i(new Se({color:3111486,roughness:.78}),"foliage"),bookColors:[i(new Se({color:12131356,roughness:.7}),"woodDesk"),i(new Se({color:1920728,roughness:.7}),"woodDesk"),i(new Se({color:14251782,roughness:.7}),"woodDesk"),i(new Se({color:292951,roughness:.7}),"woodDesk")]}}class dr{constructor(){this.buckets=new Map}add(e,t,n,s,r=!1,o=!1){const a=`${e}::${n.uuid}`;let l=this.buckets.get(a);l||(l={geometry:t(),material:n,matrices:[],castShadow:r,receiveShadow:o},this.buckets.set(a,l)),l.matrices.push(s)}addBox(e,t,n,s,r,o,a,l,c=0,u=!1,d=!1){const f=new pt,m=new ri().setFromAxisAngle(new L(0,1,0),c);f.compose(new L(o,a,l),m,new L(1,1,1)),this.add(e,()=>new G(t,n,s),r,f,u,d)}flushInto(e){for(const t of this.buckets.values()){const n=t.matrices.length;if(n===0)continue;const s=new r0(t.geometry,t.material,n);s.castShadow=t.castShadow,s.receiveShadow=t.receiveShadow;for(let r=0;r<n;r++)s.setMatrixAt(r,t.matrices[r]);s.instanceMatrix.needsUpdate=!0,e.add(s)}}}function le(i,e,t,n,s,r,o=0,a=0,l=0,c=!0,u=!0){const d=new ie(e,t);return d.position.set(n,s,r),(o||a||l)&&d.rotation.set(o,a,l),d.castShadow=c,d.receiveShadow=u,i.add(d),d}function hg(i,e,t){const n=new Qe;n.name="interiors-gym",le(n,new G(19.6,.02,19.6),e.woodDesk,-15,.012,0,0,0,0,!1,!0);const s=-16,r=.6;le(n,new G(16.4,.02,13.4),e.hardwoodGym,s,.022,r,0,0,0,!1,!0);function o(l,c,u,d,f){const m=new Qe;m.position.set(l,0,u),le(m,new G(.05,1.05,1.8),e.glassCurtain,0,c+.42,0,0,0,0,!0,!1),le(m,new G(.06,.05,1.82),t.paintWhite,0,c-.1,0),le(m,new G(.06,.05,1.82),t.paintWhite,0,c+.94,0),le(m,new G(.06,1.05,.05),t.paintWhite,0,c+.42,-.89),le(m,new G(.06,1.05,.05),t.paintWhite,0,c+.42,.89),le(m,new G(.065,.45,.59),t.paintWhite,d*.01,c+.25,0);const g=new ie(new Ma(.225,.02,10,24),t.rimOrange);g.rotation.x=Math.PI/2,g.position.set(d*.36,c,0),g.castShadow=!0,m.add(g);const _=new dn(.21,.13,.42,12,1,!0),p=new Se({color:16317180,wireframe:!0,roughness:.7});if(p.userData.prefabKey="sandwichWallInt",le(m,_,p,d*.36,c-.22,0,0,0,0,!1,!1),f){const h=6.9-(c+.42);le(m,new dn(.045,.045,h,10),t.darkSteel,-d*.15,c+.42+h/2,-.45),le(m,new dn(.045,.045,h,10),t.darkSteel,-d*.15,c+.42+h/2,.45),le(m,new G(.25,.08,1.1),t.darkSteel,-d*.15,c+.42,0)}else le(m,new G(.85,1.6,.65),t.navyPad,-d*.78,.8,0),le(m,new G(.18,2.2,.18),t.darkSteel,-d*.75,2.5,0),le(m,new G(.85,.16,.16),t.darkSteel,-d*.36,c+.42,0);n.add(m)}o(-23.4,3.05,r,1,!1),o(-8.6,3.05,r,-1,!0);for(let l=0;l<3;l++){const c=-9.3+l*.72,u=1.28-l*.4;le(n,new G(15.6,.08,.62),e.woodDesk,-15,u,c),le(n,new G(15.4,u-.06,.08),t.darkSteel,-15,(u-.06)/2,c+.25)}for(const l of[-22.8,-7.2])le(n,new G(.06,1,2.2),t.darkSteel,l,1.15,-8.55);le(n,new G(.16,1.45,2.8),t.darkSteel,-24.78,4.75,0),le(n,new Xt(2.65,1.32),t.scoreboard,-24.69,4.75,0,0,Math.PI/2,0,!1,!1);for(const l of[-.95,.95])le(n,new G(.08,1.85,1.75),l<0?t.terracottaPad:t.navyPad,-24.82,.95,l);const a=new va(.125,16,12);le(n,new G(1.1,.85,.42),t.darkSteel,-6.4,.43,-8.5);for(let l=0;l<4;l++)le(n,a,t.rimOrange,-6.78+l*.26,.95,-8.5);for(const l of[-21,-15,-9])for(const c of[-6,6])le(n,new G(1.4,.1,.42),t.darkSteel,l,6.95,c),le(n,new G(1.3,.04,.34),t.ledEmissive,l,6.88,c,0,0,0,!1,!1);i.add(n)}function fg(i,e,t){const n=new Qe;n.name="interiors-admin-lobby",le(n,new G(.75,1.05,3.2),e.woodDesk,-2.75,.525,5.8),le(n,new G(.85,.06,3.3),t.whitePlastic,-2.75,1.08,5.8),le(n,new G(.04,.75,2.8),e.glassCurtain,-2.42,1.48,5.8,0,0,0,!1,!1),le(n,new G(.65,.74,1.5),e.woodDesk,-3.75,.37,5.6),le(n,new G(.05,.36,.58),t.monitorScreen,-3.62,.96,5.6),le(n,new G(.46,.85,.46),t.chairFabric,-4.35,.43,5.6),le(n,new G(1.5,.05,.8),e.woodDesk,-3.7,.75,8.2),le(n,new G(.06,.74,.72),t.darkSteel,-4.4,.37,8.2),le(n,new G(.06,.74,.72),t.darkSteel,-3,.37,8.2),le(n,new G(.48,.9,.48),t.chairFabric,-3.7,.45,8.85),le(n,new G(.55,1.4,.9),e.metalLocker,-4.5,.7,3.6);for(const s of[4.6,7.2])le(n,new G(.62,.08,1.8),e.woodDesk,3.3,.45,s),le(n,new G(.08,.45,1.65),t.darkSteel,3.3,.225,s);le(n,new G(.75,.74,1.6),e.woodDesk,4.3,.37,5.8),le(n,new G(.05,.36,.56),t.monitorScreen,4.15,.96,5.8),le(n,new G(.45,.85,.45),t.chairFabric,3.6,.43,5.8);for(const s of[-2.4,2.4])le(n,new dn(.28,.22,.55,12),t.terracottaPad,s,.275,9.1),le(n,new Er(.42,1),t.greenPlant,s,.92,9.1);for(const s of[4,7.6])le(n,new G(2.4,.05,.45),t.ledEmissive,0,3.38,s,0,0,0,!1,!1);i.add(n)}function pg(i,e,t){const n=new Qe;n.name="interiors-library-meeting";function s(r,o,a=0){const l=new Qe;l.position.set(r,0,o),l.rotation.y=a,le(l,new G(.38,2.1,2.2),e.woodDesk,0,1.05,0);for(let c=0;c<4;c++){const u=.38+c*.45;for(let d=0;d<6;d++){const f=-.85+d*.34;le(l,new G(.26,.28,.28),t.bookColors[(c+d)%t.bookColors.length],.04,u,f)}}n.add(l)}s(-4.65,-7.8,0),s(-4.65,-5.2,0),s(-.55,-7.2,Math.PI),le(n,new G(1.2,.05,2.2),e.woodDesk,-2.55,.75,-6.8),le(n,new G(.08,.74,1.9),t.darkSteel,-2.55,.37,-6.8);for(const r of[-7.35,-6.25])le(n,new G(.42,.82,.42),t.chairFabric,-3.35,.41,r),le(n,new G(.42,.82,.42),t.chairFabric,-1.75,.41,r);le(n,new G(1.4,.06,4),e.woodDesk,2.5,.76,-6.6),le(n,new G(.7,.74,.12),t.darkSteel,2.5,.37,-5.2),le(n,new G(.7,.74,.12),t.darkSteel,2.5,.37,-8);for(const r of[-7.9,-7,-6.1,-5.2])le(n,new G(.44,.86,.44),t.chairFabric,1.5,.43,r),le(n,new G(.44,.86,.44),t.chairFabric,3.5,.43,r);le(n,new G(2.4,1.35,.06),t.darkSteel,2.5,1.75,-9.82),le(n,new G(2.28,1.22,.02),t.monitorScreen,2.5,1.75,-9.78),i.add(n)}function lo(i,e,t,n){const s=new Qe,r=new dn(.34,.34,.24,14),o=new dn(.18,.18,.25,10);if(i==="minibus"){le(s,new G(2.02,1.05,5.3),e,0,.82,0),le(s,new G(1.94,.92,4.35),e,0,1.78,-.32),le(s,new G(1.86,.72,.06),n.glassCurtain,0,1.76,1.86),le(s,new G(1.98,.56,3.55),n.glassCurtain,0,1.8,-.5),le(s,new G(2.06,.18,5.42),t.darkSteel,0,.36,0),le(s,new G(2.04,.1,5.32),t.darkSteel,0,1.24,0),le(s,new G(.32,.18,.06),t.ledEmissive,-.68,.72,2.66),le(s,new G(.32,.18,.06),t.ledEmissive,.68,.72,2.66);for(const a of[-.94,.94])for(const l of[-1.65,1.65])le(s,r,t.tireRubber,a,.34,l,0,0,Math.PI/2),le(s,o,t.chrome,a,.34,l,0,0,Math.PI/2)}else{const a=i==="suv",l=a?.72:.56,c=a?.62:.5,u=a?4.45:4.3;le(s,new G(1.82,l,u),e,0,.32+l/2,0),le(s,new G(1.58,c,a?2.55:2.05),e,0,.32+l+c/2-.04,-.2),le(s,new G(1.62,c*.74,a?2.25:1.78),n.glassCurtain,0,.32+l+c/2-.04,-.2),le(s,new G(.34,.14,.05),t.ledEmissive,-.62,.62,u/2+.01),le(s,new G(.34,.14,.05),t.ledEmissive,.62,.62,u/2+.01);for(const d of[-.84,.84])for(const f of[-1.32,1.32])le(s,r,t.tireRubber,d,.34,f,0,0,Math.PI/2),le(s,o,t.chrome,d,.34,f,0,0,Math.PI/2)}return s}function mg(i,e,t){const n=new Qe;n.name="interiors-parking";const s=[6,8.8,11.4,14.2,17,20,23.6];for(const l of s)le(n,new G(.12,.008,5.2),t.paintWhite,l,.006,6.4,0,0,0,!1,!1);for(const l of[7.4,12.8,15.6,18.5,21.8])le(n,new G(1.7,.12,.16),t.paintYellow,l,.06,3.6);const r=lo("suv",t.carSilver,t,e);r.position.set(7.4,0,6.1),n.add(r);const o=lo("sedan",t.carBlue,t,e);o.position.set(12.8,0,6.1),n.add(o);const a=lo("minibus",t.busYellow,t,e);a.position.set(21.8,0,6.3),n.add(a),le(n,new G(.36,1.55,.24),t.darkSteel,16.5,.775,2.45),le(n,new G(.24,.14,.26),t.greenPlant,16.5,1.32,2.45);for(const l of[9.5,15,20.5])le(n,new G(2.2,.06,.28),t.ledEmissive,l,3.36,6,0,0,0,!1,!1);i.add(n)}function gg(i,e,t,n,s){const r=i.yMin,o=i.wing==="front",a=i.xMax-i.xMin,l=o?1:-1,c=i.xMax-.12,u=o?6.4:-6.4;le(e,new G(.05,1.15,2.8),s.chalkboard,c,r+1.55,u,0,0,0,!1,!0),t.addBox("podium",1.4,.14,2.6,n.woodDesk,i.xMax-1.25,r+.07,u,0,!0,!0),t.addBox("tDeskTop",.75,.05,1.45,n.woodDesk,i.xMax-1.3,r+.88,u,0,!0,!0),t.addBox("tDeskBody",.65,.72,1.35,s.darkSteel,i.xMax-1.3,r+.5,u,0,!0,!1),t.addBox("tChair",.44,.85,.44,s.chairFabric,i.xMax-.72,r+.56,u,0,!0,!1);const d=a>=9?[i.xMin+1.45,i.xMin+3.55,i.xMin+5.65]:[i.xMin+1.25,i.xMin+3.15],f=o?[4.35,6.4,8.45]:[-4.35,-6.4,-8.45];for(const _ of d)for(const p of f){t.addBox("sDeskTop",.55,.04,1.24,n.woodDesk,_,r+.73,p,0,!0,!0),t.addBox("sDeskLeg",.48,.71,.05,s.darkSteel,_,r+.355,p-.54,0,!1,!1),t.addBox("sDeskLeg",.48,.71,.05,s.darkSteel,_,r+.355,p+.54,0,!1,!1);for(const h of[-.32,.32])t.addBox("sSeat",.36,.04,.38,n.woodDesk,_-.46,r+.44,p+h,0,!1,!1),t.addBox("sBack",.04,.38,.36,n.woodDesk,_-.63,r+.64,p+h,0,!1,!1),t.addBox("sChairFrame",.34,.42,.34,s.darkSteel,_-.46,r+.21,p+h,0,!1,!1)}const m=(i.xMin+i.xMax)*.5,g=a>=9?[m-2.1,m+1.8]:[m-.8,m+1.4];for(const _ of g){t.addBox("fanRod",.06,.24,.06,s.whitePlastic,_,r+3.3,u,0,!1,!1),t.addBox("fanHub",.24,.08,.24,s.whitePlastic,_,r+3.16,u,0,!1,!1);for(let p=0;p<3;p++){const h=p*Math.PI*2/3;t.addBox("fanBlade",.58,.02,.12,s.whitePlastic,_+Math.cos(h)*.38,r+3.16,u+Math.sin(h)*.38,-h,!1,!1)}}t.addBox("acUnit",1.15,.32,.24,s.whitePlastic,m,r+2.88,l*9.8,0,!1,!1);for(const _ of g)t.addBox("ledBar",1.4,.05,.18,s.ledEmissive,_,r+3.39,o?4.8:-4.8,0,!1,!1)}function _g(i,e,t,n){const s=i.yMin,r=(i.xMin+i.xMax)*.5;e.addBox("staffTable",3.4,.05,1.3,t.woodDesk,r,s+.75,-6.2,0,!0,!0),e.addBox("staffLeg",3,.72,.14,n.darkSteel,r,s+.36,-6.2,0,!1,!1);for(let o=-1;o<=1;o++)e.addBox("stChair",.44,.84,.44,n.chairFabric,r+o*1,s+.42,-5.2,0,!0,!1),e.addBox("stChair",.44,.84,.44,n.chairFabric,r+o*1,s+.42,-7.2,0,!0,!1);if(i.floor==="R2"){e.addBox("compDesk",5.2,.05,.75,t.woodDesk,r,s+.74,-9.4,0,!0,!0);for(let o=-2;o<=2;o++)e.addBox("monitor",.52,.34,.04,n.monitorScreen,r+o*1,s+.98,-9.58,0,!1,!1),e.addBox("stChair",.42,.8,.42,n.chairFabric,r+o*1,s+.4,-8.7,0,!0,!1)}else i.floor==="R3"?(e.addBox("labCounter",5.2,.88,.8,n.whitePlastic,r,s+.44,-9.45,0,!0,!0),e.addBox("labTop",5.25,.05,.85,n.darkSteel,r,s+.9,-9.45,0,!1,!0)):e.addBox("staffCab",2.4,1.9,.45,t.metalLocker,r,s+.95,-9.6,0,!0,!0);e.addBox("acUnit",1.15,.32,.24,n.whitePlastic,r,s+2.88,-9.8,0,!1,!1),e.addBox("ledBar",1.8,.05,.24,n.ledEmissive,r,s+3.39,-6.2,0,!1,!1)}function xg(i,e,t,n){const s=i.yMin,r=i.xMax-i.xMin,o=r>=5?3:2,a=(r-.4)/o;for(let l=0;l<o;l++){const c=i.xMin+.2+a*(l+.5);l>0&&e.addBox("wcPart",.05,2,1.8,n.whitePlastic,i.xMin+.2+a*l,s+1.05,-8.9,0,!0,!0),e.addBox("wcDoor",a-.12,1.95,.05,t.metalLocker,c,s+1.02,-8,0,!0,!0),e.addBox("wcBowl",.38,.42,.52,n.porcelain,c,s+.21,-9.45,0,!0,!1),e.addBox("wcTank",.38,.45,.18,n.porcelain,c,s+.65,-9.75,0,!1,!1)}e.addBox("sinkCounter",.58,.82,2.4,n.whitePlastic,i.xMin+.34,s+.41,-5.4,0,!0,!0),e.addBox("mirror",.03,.95,2.1,t.glassCurtain,i.xMin+.08,s+1.48,-5.4,0,!1,!1);for(const l of[-6,-4.8])e.addBox("sinkBasin",.38,.08,.44,n.porcelain,i.xMin+.36,s+.85,l,0,!1,!1);e.addBox("ledBar",1.2,.05,.2,n.ledEmissive,(i.xMin+i.xMax)*.5,s+3.38,-6,0,!1,!1)}function vg(i,e,t,n,s){const r=i==="REZ"||i==="R1"?-4:-24;for(let o=r+2;o<=22;o+=5)t.addBox("alleyLed",1.8,.04,.26,s.ledEmissive,o,e+3.4,0,0,!1,!1);for(const o of[4.6,21.1])t.addBox("fireBox",.28,.62,.14,s.fireRed,o,e+1.35,-1.88,0,!1,!1);if(i!=="REZ"){const o=i==="R1"?[{x:4.1,z:1.78},{x:14.1,z:1.78}]:[{x:-14.5,z:1.78},{x:-4.5,z:1.78},{x:4.5,z:1.78},{x:14.5,z:1.78}];for(const a of o)t.addBox("lockerBank",1.35,1.8,.34,n.metalLocker,a.x,e+.9,a.z,0,!0,!0)}}function Mg(i,e,t){le(i,new G(2.6,1.2,.9),e.metalLocker,6.8,15.24,-9.2),le(i,new G(1.4,.24,1.4),t.darkSteel,6.8,14.76,-5)}function yg(i){const e=new Qe;e.name="interiors-root";const t={REZ:new Qe,R1:new Qe,R2:new Qe,R3:new Qe,ROOF:new Qe};for(const[r,o]of Object.entries(t))o.name=`interiors-${r}`,e.add(o);const n=dg(),s={REZ:new dr,R1:new dr,R2:new dr,R3:new dr};hg(t.REZ,i,n),fg(t.REZ,i,n),pg(t.REZ,i,n),mg(t.REZ,i,n);for(const r of Sa){const o=t[r.floor],a=s[r.floor];!o||!a||(r.category==="classroom"?gg(r,o,a,i,n):r.category==="staff"?_g(r,a,i,n):r.category==="restroom"&&xg(r,a,i,n))}for(const r of os)vg(r.id,r.floorY,s[r.id],i,n),s[r.id].flushInto(t[r.id]);return Mg(t.ROOF,i,n),{group:e,floorGroups:t}}const kc=605,gi=i=>Math.round(i*kc),Wi=(i,e)=>e.map(t=>({key:t.key,label:t.label,usd:t.usd,xof:gi(t.usd),pct:Number((t.usd/i*100).toFixed(1)),notes:t.notes})),Sg={currencyRates:{usdToXof:kc,rateDateNote:"Taux budgétaire 2025–2026 : 1 USD = 605 XOF (FCFA), basé sur la fourchette marché 570–610 XOF/USD (ancrage EUR fixe : 1 EUR = 655,957 XOF)."},projectMetrics:{plotAreaM2:1275,plotDimensions:"51 m × 25 m (ONO–ESE)",footprintM2:855,grossFloorAreaM2:3420,structuralSlabAreaM2:3078,gymAreaM2:342,classroomsCount:23,estimatedStudentCapacity:800},scenarios:[{id:"eco",name:"Économique",badge:"Base Import",description:"Structure acier Q355B + treillis 18m + bacs collaborants importés (17×40'HQ), enveloppe mixte avec maçonnerie locale en agglos à Bamako, fenêtres simple vitrage et MEP de base (sans autonomie solaire).",totalUSD:11e5,totalXOF:gi(11e5),costPerM2USD:322,includesFurniture:!1,breakdown:Wi(11e5,[{key:"fob_prefab",label:"Kit Acier Q355B + Bac Collaborant (FOB Chine)",usd:325e3,notes:"202 t acier Q355B (ossature R+3 + treillis Warren 18m), 28 t bac acier galvanisé Z275, toiture tôle/PU basique (~95 $/m² GFA)."},{key:"logistics",label:"Fret Maritime + Transport Routier Dakar/Abidjan → Bamako",usd:134300,notes:"17 conteneurs 40'HQ × 7 900 $ (4 650 $ fret Qingdao/Shanghai + 3 250 $ transit portuaire, corridor TRIE et acheminement Bamako)."},{key:"customs",label:"Douanes Mali, Transit & Dédouanement",usd:73700,notes:"Hypothèse optimisation HS 7308/9406 + exonération partielle (~16 % effectif sur CIF). Sans agrément Code des Investissements, prévoir jusqu'à ~44 % sur HS 9406."},{key:"civil_works",label:"Génie Civil Bamako, Maçonnerie Locale & Montage Grue",usd:395e3,notes:"Fondations béton armé adaptées (étude sol + drainage hivernage), dalle RDC + 2 223 m² chape béton sur bac acier, murs agglos + enduit/peinture, grue mobile 45t."},{key:"mep_water",label:"MEP Standard, Sanitaires (4 niveaux) & Forage + Château d'eau",usd:98e3,notes:"Plomberie, assainissement/fosse septique, électricité TGBT + brasseurs d'air, forage 60m + réservoir 10 m³, raccordement EDM."},{key:"soft_contingency",label:"Études Géotechniques, Bureau de Contrôle & Aléas (6,7 %)",usd:74e3,notes:"Sondages sol, visa bureau de contrôle (Securitas/Veritas), permis de construire et provision pour imprévus."}])},{id:"standard",name:"Standard Recommandé",badge:"Rockwool + Composite Deck",description:"Système complet recommandé pour le climat sahélien : ossature Q355B, dalles mixtes acier-béton acoustiques, panneaux sandwich Laine de Roche A1 (75–100 mm), brise-soleil alu, vitrage Low-E et kit solaire hybride de secours 25 kWp.",totalUSD:138e4,totalXOF:gi(138e4),costPerM2USD:404,includesFurniture:!1,breakdown:Wi(138e4,[{key:"fob_prefab",label:"Kit Institutionnel Complet Q355B + Rockwool A1 (FOB Chine)",usd:535e3,notes:"202 t Q355B + 28 t bac Z275 + 3 650 m² panneaux Laine de Roche 75–100 mm incombustibles A1, double vitrage Low-E, brise-soleil aluminium et portes coupe-feu (~156 $/m² GFA)."},{key:"logistics",label:"Fret Maritime + Transport Routier Dakar/Abidjan → Bamako",usd:165900,notes:"21 conteneurs 40'HQ × 7 900 $ (4 650 $ fret maritime + 3 250 $ THC, TRIE, dépotage/convoyage vers Bamako)."},{key:"customs",label:"Douanes Mali & Transit (Sous Agrément Éducatif / Code Inv.)",usd:77100,notes:"Exonération DD (20 %) et TVA (18 %) ciblée via Code des Investissements (Loi 2012-016) / Convention Éducative : ~11 % effectif sur CIF (RS 1 %, PCS/AES, frais transitaire)."},{key:"civil_works",label:"Fondations R+3, Dalles Béton Collaborantes & Montage Grue",usd:34e4,notes:"Radier/semelles BA renforcées sous appuis des treillis 18m (soubassement surélevé + drainage), 3 078 m² béton structurel + treillis soudé, voirie parvis/cour 1 275 m², levage grue 45t."},{key:"mep_solar",label:"MEP Complet, Forage + Solaire Hybride Secours (25 kWp)",usd:168e3,notes:"Électricité, sécurité incendie/RIA, sanitaires 4 niveaux, forage + château d'eau, splits Inverter Admin/Biblio + solaire hybride 25 kWp / 40 kWh LiFePO4 (continuité délestages EDM)."},{key:"soft_contingency",label:"Ingénierie, Supervision Chinoise/Locale & Aléas (6,8 %)",usd:94e3,notes:"Étude géotechnique, contrôle technique, 2 superviseurs montage usine Chine (6 semaines) et provision de réserve."}])},{id:"premium",name:"Clé-en-Main + Solaire",badge:"Autonome & Équipé",description:"École 100 % opérationnelle dès le premier jour : isolation Rockwool haute densité 100 mm, plafonds acoustiques, climatisation complète, centrale solaire autonome 70 kWp + 140 kWh LiFePO4 et mobilier complet pour 800 élèves.",totalUSD:172e4,totalXOF:gi(172e4),costPerM2USD:503,includesFurniture:!0,breakdown:Wi(172e4,[{key:"fob_prefab",label:"Kit Clé-en-Main + Plafonds Acoustiques + Mobilier 800 Élèves",usd:67e4,notes:"Spécification Standard + panneaux 100 mm haute densité, faux-plafonds acoustiques, revêtement sportif salle 342 m², 800 tables-bancs, bureaux admin, tableaux et équipements (~196 $/m²)."},{key:"logistics",label:"Fret Maritime + Transport Routier Dakar/Abidjan → Bamako",usd:181700,notes:"23 conteneurs 40'HQ × 7 900 $ incluant 2 conteneurs dédiés mobilier scolaire, sol sportif et équipements solaires."},{key:"customs",label:"Douanes Mali & Transit (Mix Exonéré + Mobilier/Équipements)",usd:98300,notes:"Exonération structure/solaire via Code des Investissements + droits applicables sur mobilier et finitions non exonérées."},{key:"civil_works",label:"Génie Civil Renforcé, Aménagements Extérieurs & Montage",usd:36e4,notes:"Fondations renforcées (soubassement drainé), dalles collaborantes + chapes époxy/carrelage, pavage façade 51 m, clôtures mitoyennes 3 côtés VOISIN et montage complet."},{key:"solar_autonomous",label:"Centrale Solaire Autonome 70 kWp + 140 kWh LiFePO4 Climatisée",usd:14e4,notes:"Panneaux N-Type en toiture (ombrière thermique passive), onduleurs triphasés 70 kW, armoires batteries LiFePO4 140 kWh en local climatisé (autonomie totale hors EDM)."},{key:"mep_fitout",label:"MEP Avancé, Climatisation Inverter 23 Salles & Sécurité",usd:155e3,notes:"Climatisation splits Inverter haute efficacité + brasseurs, vidéosurveillance, contrôle d'accès, réseau informatique et traitement d'eau potable."},{key:"soft_contingency",label:"Maîtrise d'Œuvre EPC, Contrôle Technique & Aléas (6,7 %)",usd:115e3,notes:"Pilotage OPC complet, géotechnique, certification incendie/ERP et marge de sécurité budgétaire."}])}],containerLogistics:{containers40HQ:21,estimatedSteelTons:230,estimatedPanelM2:3650,route:"Qingdao / Shanghai → Port de Dakar (ou Abidjan) → Corridor TRIE → Bamako",oceanFreightPerContainerUSD:4650,overlandTruckingPerContainerUSD:3250,totalLogisticsUSD:165900,leadTimeWeeks:10},engineeringAdvisories:[{title:"Treillis de transfert portée 18m sur la Salle de Sport (R2 & R3 au-dessus)",severity:"critical",detail:"La salle de sport de 342 m² (18m × 19m, double hauteur REZ+R1) supporte directement les salles de classe R2 et R3 au-dessus. Spécifier des treillis de transfert Warren en acier Q355B (hauteur d'âme ~1,70–2,00 m intégrée dans la structure R2 ou en retombée haute), avec contre-flèche calculée, boulons précontraints 10.9S et contrôle de flèche L/400 sous charge scolaire (3,5–4,0 kN/m²). Les tronçons >11,8m doivent être éclissés pour tenir en conteneur 40'HQ."},{title:"Confort thermique sahélien : Laine de Roche A1 obligatoire (proscrire l'EPS)",severity:"critical",detail:"À Bamako (>42 °C en saison chaude), interdire les panneaux EPS (polystyrène) : hautement inflammables (non conformes ERP scolaire) et dégradés par la chaleur. Imposer des panneaux sandwich Laine de Roche 75–100 mm (classe feu A1, densité ≥100 kg/m³) couplés aux brise-soleil aluminium extérieurs sur façades, vitrage double Low-E, ventilation traversante vers l'allée centrale et panneaux solaires en sur-toiture créant un ombrage ventilé."},{title:"Isolation acoustique & vibratoire entre classes et Salle de Sport",severity:"high",detail:"Un plancher sec en acier ou tôle seule transmettrait les bruits d'impact et résonnerait comme un tambour au-dessus de la salle de sport. La dalle collaborante (bac acier galvanisé 1,0 mm + goujons connecteurs + 10–12 cm de béton coulé à Bamako avec treillis soudé) est indispensable pour atteindre ΔLw / STC ≥ 52 dB, coupler le diaphragme parasismique/vent et absorber les vibrations des étages R2/R3."},{title:"Étude de sol, soubassement surélevé & drainage hivernage (parcelle 51×25 m)",severity:"high",detail:"Avant de couler les fondations R+3, exiger une étude géotechnique complète (vérification nappe phréatique et portance) et prévoir un soubassement surélevé (+40 à +60 cm) avec caniveaux périphériques pour évacuer les pluies d'hivernage vers la rue frontale sans ruisseler chez les voisins mitoyens."},{title:"Façade unique 51 m (ONO–ESE) & reculs 3 m sur 3 côtés VOISIN",severity:"medium",detail:"Implanté à 45m × 19m sur une parcelle close de 51m × 25m (marge uniforme de 3,0 m autour du bâtiment), le projet concentre l'entrée piétonne et le parking couvert sur la rue frontale (51 m, axe ONO–ESE). Prévoir des murs mitoyens coupe-feu REI 120 et une bande de dégagement libre côté Nord (3 m) pour l'évacuation et la sécurité incendie."}],maliScenarios:[{id:"mali-phase1",name:"Phase 1 Mali (REZ + R1)",badge:"Démarrage Prudent",buildMonths:9,importContainers:"0 × 40'HQ (100 % local)",description:"Construction 100 % locale à Bamako sur les fondations dimensionnées pour R+3 : ouverture immédiate avec ~12 salles de classe (400 élèves), Administration, Bibliothèque et Parking. Les étages R2/R3 et le gymnase sont financés ensuite par les écolages.",totalUSD:66e4,totalXOF:gi(66e4),costPerM2USD:386,includesFurniture:!1,isPhase1:!0,highlights:["Déblocage bancaire facile en FCFA par tranches d'avancement","Budget initial réduit : permet d'ouvrir rapidement et d'autofinancer R2/R3 par les scolarités","Zéro risque douanier HS 9406 ni attente portuaire Dakar/Abidjan"],breakdown:Wi(66e4,[{key:"gros_oeuvre",label:"Fondations R+3 + Gros Œuvre Béton Armé (REZ + R1 · 1 710 m²)",usd:305e3,notes:"Semelles/radier dimensionnés pour 4 niveaux dès le départ, poteaux/poutres 350 kg/m³, planchers hourdis 16+4 et murs agglos 20/15 cm (~108 000 FCFA/m²)."},{key:"second_oeuvre",label:"Second Œuvre, Enduits, Carrelage Terrazzo & Menuiseries Alu",usd:175e3,notes:"Enduits double couche, carrelage granito anti-abrasion, menuiseries aluminium locales vitrées, peinture lessivable et étanchéité provisoire dalle R1."},{key:"mep_water",label:"Électricité, Plomberie, Forage + Château d'Eau & Solaire 15 kWp",usd:1e5,notes:"Sanitaires RDC + R1, fosse septique dimensionnée 800 élèves, forage 60 m, brasseurs d'air et kit solaire hybride de continuité."},{key:"vrd_soft",label:"Clôtures VOISIN (3 côtés), Drainage Rue 51 m, BET & Aléas (12 %)",usd:8e4,notes:"Étude géotechnique Bamako, plans BET R+3, drainage hivernage, visa bureau de contrôle, murs mitoyens et réserve chantier."}])},{id:"mali-hybrid",name:"Hybride Mali Recommandé (R+3 + Gym Acier)",badge:"Meilleur Rapport Coût / Risque",buildMonths:13,importContainers:"4 × 40'HQ (Treillis gymnase uniquement)",description:"Le meilleur des deux mondes : tout le R+3 (23 classes, admin, parkings, dalles hourdis sur 3 420 m²) est bâti en béton armé local à Bamako, et seuls les 4 treillis acier de 18 m + couverture du gymnase sont importés (~4 conteneurs). Garde exactement le plan 3D.",totalUSD:102e4,totalXOF:gi(102e4),costPerM2USD:298,includesFurniture:!1,highlights:["~$360 000 (218 M FCFA) moins cher que le tout-préfabriqué Chine ($1.38M)","Réduit l'importation de 21 à 4 conteneurs (risque douane divisé par 5)","Fraîcheur thermique sahélienne et acoustique supérieures grâce aux murs 20 cm + hourdis"],breakdown:Wi(102e4,[{key:"gros_oeuvre_ba",label:"Fondations & Gros Œuvre Béton Armé Local (3 078 m² dalles)",usd:41e4,notes:"Béton 350 kg/m³ (ciment ~85k FCFA/t, fer HA FeE500 ~500k FCFA/t), planchers hourdis 16+4 sur classes, murs agglos 20/15 cm (~80 500 FCFA/m² sur 3 078 m²)."},{key:"gym_steel_kit",label:"Kit Acier Importé Gymnase 18 m (4 × 40'HQ tout compris)",usd:95e3,notes:"4 treillis Warren Q355B éclissés + bac collaborant gymnase + transport Dakar/Bamako + droits HS 7308 (~10–20 %) + montage grue."},{key:"finitions",label:"Enduits, Carrelage Terrazzo, Menuiserie Alu & Brise-Soleil",usd:23e4,notes:"Finitions complètes des 23 salles, Allée Centrale, Administration, Bibliothèque, parquet/sol sportif gymnase et façades ventilées."},{key:"mep_solar",label:"MEP Complet 4 Niveaux, Forage + Solaire Hybride 25 kWp",usd:155e3,notes:"Plomberie, sanitaires 4 niveaux, sécurité incendie ERP, climatisation Admin/Biblio/Labo, brasseurs et centrale solaire secours 25 kWp / 40 kWh."},{key:"vrd_engineering",label:"VRD Façade 51 m, Murs VOISIN (3 côtés), Drainage, BET & Aléas (12,7 %)",usd:13e4,notes:"Géotechnique Bamako, drainage hivernage, ingénierie béton/acier, contrôle technique (Veritas/Securitas), murs mitoyens et imprévus."}])},{id:"mali-concrete",name:"100 % Béton Local (Gym en Toiture R2/R3)",badge:"Zéro Importation",buildMonths:15,importContainers:"0 × 40'HQ (Matériaux Bamako)",description:"Variante 100 % locale sans aucun conteneur : classes en bas et sur niveaux intermédiaires, ou gymnase couvert par charpente légère locale en dernier niveau pour supprimer les lourdes poutres de transfert sous classes.",totalUSD:111e4,totalXOF:gi(111e4),costPerM2USD:325,includesFurniture:!1,highlights:["100 % finançable en FCFA sans lettre de crédit ni devise étrangère","Entretien et modifications faciles par n'importe quel maçon local pendant 50 ans","Compatible à 100 % avec le financement progressif des banques maliennes"],breakdown:Wi(111e4,[{key:"gros_oeuvre_full",label:"Gros Œuvre Béton Armé Complet R+3 (Poutres Longues Incluses)",usd:535e3,notes:"Structure BA complète incluant ferraillage renforcé / poutres de grande portée et coffrages lourds à Bamako."},{key:"second_oeuvre_full",label:"Second Œuvre Complet, Carrelage, Alu & Étanchéité Toiture",usd:27e4,notes:"Cloisons, enduits, terrazzo, menuiseries vitrées, garde-corps, peintures et étanchéité bicouche toiture terrasse."},{key:"mep_solar_full",label:"MEP 4 Niveaux, Sécurité ERP, Forage & Solaire 25 kWp",usd:165e3,notes:"Réseaux complets eau/élec, forage, splits bureaux, ventilation salles et secours photovoltaïque."},{key:"vrd_soft_full",label:"VRD Parcelle 1 275 m² (51×25 m), Drainage, BET & Aléas (12,6 %)",usd:14e4,notes:"Pavage parvis/parking façade 51 m, murs VOISIN 3 côtés, études sols/structures, bureau de contrôle et marge d'aléas matériaux."}])}],bamakoUnitRates:[{item:"Gros œuvre BA R+3 (ciment 350 kg/m³)",rateXOF:"95 000 – 130 000 FCFA / m²",rateUSD:"$157 – $215 / m²"},{item:"Clé-en-main école R+3 standard",rateXOF:"220 000 – 310 000 FCFA / m²",rateUSD:"$364 – $512 / m²"},{item:"Ciment CEM II 42,5 (Bamako)",rateXOF:"75 000 – 95 000 FCFA / tonne",rateUSD:"$124 – $157 / t"},{item:"Acier HA FeE500 (fer à béton)",rateXOF:"450 000 – 550 000 FCFA / tonne",rateUSD:"$744 – $909 / t"}],furnitureEstimate:{note:"Les budgets bâtiment ci-dessus couvrent la construction, les réseaux (eau/élec/solaire) et les aménagements extérieurs, HORS mobilier scolaire (tables-bancs, tableaux, bureaux) — sauf le scénario Préfab Chine « Clé-en-Main + Solaire » ($1,72M).",phase1:{label:"Phase 1 (~12 classes · 400 élèves · Local Bamako)",recommendedUSD:3e4,rangeUSD:"$23 000 – $36 000",rangeXOF:"14 M – 22 M FCFA"},fullLocal:{label:"R+3 Complet (23 classes · 800 élèves · Standard Local Bamako)",recommendedUSD:5e4,rangeUSD:"$40 000 – $61 000",rangeXOF:"24 M – 37 M FCFA"},fullModern:{label:"Option Mobilier Moderne Importé + Labo Info / Sciences",recommendedUSD:105e3,rangeUSD:"$80 000 – $135 000",rangeXOF:"48 M – 82 M FCFA"},items:[{label:"400 tables-bancs doubles (800 élèves · métal + bois Bamako)",rangeXOF:"10 M – 14 M FCFA",rangeUSD:"$16.5k – $23k",note:"Ou sets individuels importés (table + chaise) : 28 M – 44 M FCFA ($46k – $73k)."},{label:"23 tableaux blancs/verts + 23 bureaux profs, chaises & armoires",rangeXOF:"4,5 M – 7 M FCFA",rangeUSD:"$7.5k – $11.5k",note:"Équipement complet pour les 23 salles de classe."},{label:"Administration, Salle des profs & Bibliothèque (bureaux, rayons, IT)",rangeXOF:"6 M – 10 M FCFA",rangeUSD:"$10k – $16.5k",note:"Accueil, direction, rayonnages bibliothèque et postes informatiques administratifs."},{label:"Équipements Salle de Sport (paniers, filets, tapis, bancs)",rangeXOF:"3 M – 6 M FCFA",rangeUSD:"$5k – $10k",note:"Le revêtement de sol sportif est déjà inclus dans Hybride Mali ; ici : agrès et matériel."},{label:"Option : Labo Informatique / Sciences (20–30 postes)",rangeXOF:"+6 M – 15 M FCFA",rangeUSD:"+$10k – $25k",note:"Poste facultatif selon le programme pédagogique visé."}]},comparisonMatrix:[{criterion:"Coût total estimé (3 420 m²)",maliHybrid:"$1 020 000 (617 M FCFA)",maliConcrete:"$1 110 000 (672 M FCFA)",chinaPrefab:"$1 380 000 exo* ($1.62M sans exo)"},{criterion:"Délai de chantier",maliHybrid:"12 – 14 mois",maliConcrete:"14 – 16 mois",chinaPrefab:"8 – 9 mois (1 rentrée gagnée)"},{criterion:"Risque douanier & portuaire",maliHybrid:"Très faible (4 conteneurs acier)",maliConcrete:"Zéro (0 conteneur)",chinaPrefab:"Élevé (21 ct · ~44 % si pas d'exo)"},{criterion:"Accord banques maliennes",maliHybrid:"Élevé (déblocages par tranches)",maliConcrete:"Très élevé (standard bancaire)",chinaPrefab:"Difficile (80 % payé avant arrivée)"},{criterion:"Confort 42 °C & acoustique",maliHybrid:"Excellent (inertie murs 20 cm + hourdis)",maliConcrete:"Excellent (masse thermique maximale)",chinaPrefab:"Bon si Rockwool + dalle béton"},{criterion:"Possibilité de phaser",maliHybrid:"Facile (REZ+R1 d'abord possible)",maliConcrete:"Très facile (étage par étage)",chinaPrefab:"Difficile (lot structure commandé d'un bloc)"},{criterion:"Mobilier (tables, tableaux, admin)",maliHybrid:"Hors budget (+$40k–$61k local)",maliConcrete:"Hors budget (+$40k–$61k local)",chinaPrefab:"Hors Standard · Inclus en Clé-en-Main ($1.72M)"}],financingPlan:{title:"Guide de Financement Scolaire au Mali (Banques & Garanties)",defaults:{budgetUSD:102e4,downPct:25,annualRatePct:12,termYears:10,tuitionPerStudentUSD:660,netMarginPct:35},presets:[{id:"p-phase1",label:"Phase 1 Mali ($660k)",budgetUSD:66e4},{id:"p-hybrid",label:"Hybride Mali ($1.02M) ⭐",budgetUSD:102e4},{id:"p-concrete",label:"100 % Béton Mali ($1.11M)",budgetUSD:111e4},{id:"p-prefab",label:"Préfab Chine ($1.38M)",budgetUSD:138e4}],requirements:[{label:"Titre Foncier (TF) définitif",detail:"Indispensable pour l'hypothèque bancaire ; les Permis d'Occuper ou Lettres d'Attribution doivent être convertis en TF au préalable."},{label:"Apport personnel (20 % – 30 %)",detail:"Les banques maliennes financent généralement jusqu'à 70 %–80 % du projet sous réserve de garanties immobilières suffisantes."},{label:"Structure OHADA & Bilans SYSCOHADA",detail:"Une séparation SCI foncière / SARL école et 2 à 3 bilans certifiés avec Quitus Fiscal facilitent l'accès aux plafonds élevés."},{label:"Domiciliation & Différé (12–18 mois)",detail:"Domicilier les frais de scolarité à la banque prêteuse et demander un différé d'amortissement couvrant le chantier + la 1re rentrée."}],banks:[{name:"BDM-SA / BMS-SA / BOA-Mali / Ecobank / Coris / BNDA",role:"Crédits d'investissement 7–10 ans (~10 %–13 %/an), hypothèque sur Titre Foncier + domiciliation des flux scolaires."},{name:"FGSP S.A. (Mali) & FAGACE (Régional)",role:"Fonds de garantie couvrant 50 %–70 % du risque de crédit pour compléter les garanties réelles."},{name:"BOAD / Proparco / IFC / EduFinance",role:"Lignes de refinancement éducation via banques partenaires, particulièrement adaptées aux phases d'extension."},{name:"API-Mali (Code des Investissements)",role:"Exonération possible de DD (20 %) et TVA (18 %) sur équipements importés éligibles (crucial en option Préfab Chine)."}],roadmapSteps:[{window:"Phase 1",title:"Sécurisation Foncière (TF) & Structure Juridique OHADA",detail:"Vérifier le Titre Foncier définitif de la parcelle 51×25 m (1 275 m²), immatriculer la société porteuse et ouvrir un compte bancaire dédié au Mali."},{window:"Phase 2",title:"Études Géotechniques, Plans BET & Autorisation Éducation",detail:"Réaliser les sondages de sol (portance + nappe), valider les plans structurels R+3 (45×19 m et treillis 18 m du gymnase) et déposer le dossier d'autorisation scolaire."},{window:"Phase 3",title:"Montage Dossier Bancaire, Garantie FGSP & Exonération",detail:"Présenter le business plan (capacité ~800 élèves), solliciter la garantie FGSP/FAGACE et négocier un différé d'amortissement de 12–18 mois."},{window:"Phase 4",title:"Exécution Chantier & Ouverture Rentrée Scolaire",detail:"Piloter les déblocages par tranches d'avancement (option Mali) ou l'expédition conteneurs (option Préfab) jusqu'à la réception technique."}]}},$l={type:"change"},Ea={type:"start"},zc={type:"end"},hr=new ua,Yl=new ti,bg=Math.cos(70*Hn.DEG2RAD),It=new L,Kt=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},co=1e-6;class Eg extends V0{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ji.ROTATE,MIDDLE:ji.DOLLY,RIGHT:ji.PAN},this.touches={ONE:$i.ROTATE,TWO:$i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ri,this._lastTargetPosition=new L,this._quat=new ri().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hl,this._sphericalDelta=new Hl,this._scale=1,this._panOffset=new L,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new L,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tg.bind(this),this._onPointerDown=wg.bind(this),this._onPointerUp=Ag.bind(this),this._onContextMenu=Ug.bind(this),this._onMouseWheel=Pg.bind(this),this._onKeyDown=Lg.bind(this),this._onTouchStart=Dg.bind(this),this._onTouchMove=Ig.bind(this),this._onMouseDown=Rg.bind(this),this._onMouseMove=Cg.bind(this),this._interceptControlDown=Fg.bind(this),this._interceptControlUp=Ng.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($l),this.update(),this.state=gt.NONE}update(e=null){const t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Kt:n>Math.PI&&(n-=Kt),s<-Math.PI?s+=Kt:s>Math.PI&&(s-=Kt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=It.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(hr.origin.copy(this.object.position),hr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hr.direction))<bg?this.object.lookAt(this.target):(Yl.setFromNormalAndCoplanarPoint(this.object.up,this.target),hr.intersectPlane(Yl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>co||8*(1-this._lastQuaternion.dot(this.object.quaternion))>co||this._lastTargetPosition.distanceToSquared(this.target)>co?(this.dispatchEvent($l),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kt/60*this.autoRotateSpeed*e:Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;It.copy(s).sub(this.target);let r=It.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function wg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Tg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ag(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zc),this.state=gt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Rg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case ji.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case ji.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Ea)}function Cg(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Pg(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(Ea),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(zc))}function Lg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Dg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $i.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case $i.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case $i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case $i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Ea)}function Ig(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function Ug(i){this.enabled!==!1&&i.preventDefault()}function Fg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ng(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const xn=1.65,Og=.35,Bg=1.75,kg=4.6,zg=1.85,Zl=.0032,jl=.0022,ei=Math.PI*.46;function Hg(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}class Vg{constructor({camera:e,domElement:t,rooms:n=[],floorLevels:s=[],colliders:r=[],stairs:o=[],initialMode:a="orbit",onModeChange:l=null}){this.camera=e,this.domElement=t,this.rooms=n,this.floorLevels=s,this.colliders=r,this.stairs=o,this.onModeChange=l,this.mode=a,this.yaw=0,this.pitch=0,this.playerPos=new L(0,xn,13.4),this.footY=0,this.floorIndex=0,this.inputPaused=!1,this.keys=new Set,this.virtualMove={forward:0,strafe:0},this.isDragging=!1,this.lastPointer={x:0,y:0},this.transition=null,this.orbitControls=new Eg(e,t),this.orbitControls.enableDamping=!0,this.orbitControls.dampingFactor=.08,this.orbitControls.maxPolarAngle=Math.PI*.495,this.orbitControls.minDistance=2,this.orbitControls.maxDistance=120,this.orbitControls.target.set(0,6.8,0),this.orbitControls.enabled=a==="orbit",this._bindEvents()}setColliders(e){this.colliders=Array.isArray(e)?e:[]}setStairs(e){this.stairs=Array.isArray(e)?e:[]}setInputPaused(e){this.inputPaused=!!e,this.inputPaused&&(this.keys.clear(),this.virtualMove.forward=0,this.virtualMove.strafe=0,this.isDragging=!1)}setVirtualMove(e,t){this.virtualMove.forward=Math.max(-1,Math.min(1,e)),this.virtualMove.strafe=Math.max(-1,Math.min(1,t))}requestPointerLock(){if(this.mode!=="walk"&&this.setMode("walk"),this.domElement.requestPointerLock)try{this.domElement.requestPointerLock()}catch{}}exitPointerLock(){document.pointerLockElement===this.domElement&&document.exitPointerLock&&document.exitPointerLock()}setMode(e){if(!(e!=="walk"&&e!=="orbit")&&this.mode!==e){if(this.transition=null,this.mode=e,e==="orbit"){this.exitPointerLock(),this.orbitControls.enabled=!0;const t=new L(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),n=this.camera.position.clone().addScaledVector(t,10);n.y=Math.max(0,n.y),this.orbitControls.target.copy(n),this.orbitControls.update()}else{this.orbitControls.enabled=!1;const t=this.camera.position;if(Math.abs(t.x)>22.9||Math.abs(t.z)>9.9||t.y>15)this.floorIndex=0,this.footY=0,this.playerPos.set(0,xn,13.4),this._setLookAt(this.playerPos,new L(0,xn,0));else{this.playerPos.copy(t);const s=this._nearestFloorIndex(this.playerPos.y-xn);this.floorIndex=s,this.footY=this._getFloorY(s),this.playerPos.y=this.footY+xn,this._syncYawPitchFromCamera()}this._applyWalkCamera()}this.onModeChange&&this.onModeChange(this.mode)}}stepFloor(e){if(!this.floorLevels.length)return;const t=Math.max(0,Math.min(this.floorLevels.length-1,this.floorIndex+e));t!==this.floorIndex&&(this.floorIndex=t,this.footY=this._getFloorY(t),this.playerPos.y=this.footY+xn,t===1&&this.playerPos.x<-4.5&&Math.abs(this.playerPos.z)<=9.5&&(this.playerPos.x=-3.6,this.playerPos.z=Math.max(-1.65,Math.min(1.65,this.playerPos.z))),this.mode==="walk"&&this._applyWalkCamera())}teleportTo(e,t=!1){if(!e||!e.pos)return;const n=e.mode==="walk"?"walk":"orbit",s=new L(e.pos[0],e.pos[1],e.pos[2]),r=e.target?new L(e.target[0],e.target[1],e.target[2]):new L(0,s.y,0),o=typeof e.floorIndex=="number"&&e.floorIndex>=0?e.floorIndex:this._nearestFloorIndex(s.y-xn);if(t){this.transition=null,this.mode=n,this.orbitControls.enabled=n==="orbit",this.camera.position.copy(s),n==="orbit"?(this.orbitControls.target.copy(r),this.orbitControls.update()):(this.playerPos.copy(s),this.floorIndex=o,this.footY=this._getFloorY(o),this.playerPos.y=this.footY+xn,this._setLookAt(s,r),this._applyWalkCamera()),this.onModeChange&&this.onModeChange(this.mode);return}n==="orbit"&&this.exitPointerLock();const a=this.camera.position.clone(),l=this.mode==="orbit"?this.orbitControls.target.clone():this.camera.position.clone().add(new L(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)).multiplyScalar(10));this.orbitControls.enabled=!1,this.transition={elapsed:0,duration:.65,startPos:a,startTarget:l,destPos:s,destTarget:r,destMode:n,destFloorIdx:o}}update(e){const t=Math.min(e,.08);if(this.transition){this.transition.elapsed+=t;const n=Math.min(1,this.transition.elapsed/this.transition.duration),s=Hg(n),r=new L().lerpVectors(this.transition.startPos,this.transition.destPos,s),o=new L().lerpVectors(this.transition.startTarget,this.transition.destTarget,s);if(this.camera.position.copy(r),this.camera.lookAt(o),n>=1){const a=this.transition;this.transition=null,this.mode=a.destMode,a.destMode==="orbit"?(this.orbitControls.enabled=!0,this.orbitControls.target.copy(a.destTarget),this.orbitControls.update()):(this.orbitControls.enabled=!1,this.playerPos.copy(a.destPos),this.floorIndex=a.destFloorIdx,this.footY=this._getFloorY(a.destFloorIdx),this.playerPos.y=this.footY+xn,this._setLookAt(a.destPos,a.destTarget),this._applyWalkCamera()),this.onModeChange&&this.onModeChange(this.mode)}return}if(this.mode==="orbit"){this.orbitControls.update();return}this._updateWalkMovement(t),this._applyWalkCamera()}getPlayerState(){const e=this.mode==="walk"?this.playerPos:this.camera.position,t=this.mode==="walk"?this.footY:Math.max(0,e.y-xn),n=this.mode==="walk"?this.floorIndex:this._nearestFloorIndex(t),s=this.floorLevels[n]||{id:"REZ",label:"REZ"},r=this._findRoomAt(e.x,e.z,s.id);let o=this.yaw;if(this.mode==="orbit"){const a=new L;this.camera.getWorldDirection(a),o=Math.atan2(-a.x,-a.z)}return{x:e.x,y:e.y,z:e.z,footY:t,yaw:o,pitch:this.pitch,mode:this.mode,floorId:s.id,floorLabel:s.label,floorIndex:n,currentRoom:r,isPointerLocked:document.pointerLockElement===this.domElement}}dispose(){this._unbindEvents(),this.orbitControls.dispose()}_updateWalkMovement(e){if(this.inputPaused)return;let t=this.virtualMove.forward,n=this.virtualMove.strafe;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),Math.abs(t)<.001&&Math.abs(n)<.001)return;const s=new L(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),r=new L(Math.cos(this.yaw),0,-Math.sin(this.yaw)),o=new L().addScaledVector(s,t).addScaledVector(r,n);o.lengthSq()>1e-6&&o.normalize();const a=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?zg:1,l=kg*a*e,c=Hn.clamp(this.playerPos.x+o.x*l,-42,42),u=Hn.clamp(this.playerPos.z+o.z*l,-36,36),d=this._getActiveColliders(this.footY);let f=this.playerPos.x;this._collidesAt(c,this.playerPos.z,d)||(f=c);let m=this.playerPos.z;this._collidesAt(f,u,d)||(m=u),this.floorIndex===1&&f<-4.5&&Math.abs(m)<9.5&&(Math.abs(m)<=3.45?f=Math.max(f,-6):f=Math.max(f,-4.35)),this.playerPos.x=f,this.playerPos.z=m;const g=this._evaluateStairElevation(f,m,this.footY);if(g!==null)this.footY=g,this.floorIndex=this._nearestFloorIndex(this.footY);else{const _=this._nearestFloorIndex(this.footY),p=this._getFloorY(_);Math.abs(this.footY-p)<.75&&(this.footY=p,this.floorIndex=_),(Math.abs(f)>22.9||Math.abs(m)>9.9)&&(this.footY=0,this.floorIndex=0)}this.playerPos.y=this.footY+xn}_getActiveColliders(e){const t=e+.25,n=e+Bg-.15,s=[];for(let r=0;r<this.colliders.length;r++){const o=this.colliders[r];o.yMax>t&&o.yMin<n&&s.push(o)}return s}_collidesAt(e,t,n){const s=Og;for(let r=0;r<n.length;r++){const o=n[r];if(e+s>o.xMin&&e-s<o.xMax&&t+s>o.zMin&&t-s<o.zMax)return!0}return!1}_evaluateStairElevation(e,t,n){let s=null,r=1/0;for(let o=0;o<this.stairs.length;o++){const a=this.stairs[o],l=.15;if(e<a.xMin-l||e>a.xMax+l||t<a.zMin-l||t>a.zMax+l)continue;const c=a.yMin??Math.min(a.yStart??0,a.yEnd??0),u=a.yMax??Math.max(a.yStart??0,a.yEnd??3.6);if(n<c-.9||n>u+.9)continue;let d=null;if(typeof a.evalY=="function")d=a.evalY(e,t);else if(a.dir===0)d=a.yStart??c;else if(a.axis==="x"){const f=Math.max(.01,a.xMax-a.xMin),m=Hn.clamp((e-a.xMin)/f,0,1),g=a.dir===-1?1-m:m,_=a.yStart??c,p=a.yEnd??u;d=_+g*(p-_)}else if(a.axis==="z"){const f=Math.max(.01,a.zMax-a.zMin),m=Hn.clamp((t-a.zMin)/f,0,1),g=a.dir===-1?1-m:m,_=a.yStart??c,p=a.yEnd??u;d=_+g*(p-_)}else d=c;if(d!==null){const f=Math.abs(d-n);f<r&&(r=f,s=d)}}return r<=1.15?s:null}_getFloorY(e){const t=this.floorLevels[e];return t?t.floorY:e*3.6}_nearestFloorIndex(e){if(!this.floorLevels.length)return 0;let t=0,n=1/0;for(let s=0;s<this.floorLevels.length;s++){const r=Math.abs(e-this.floorLevels[s].floorY);r<n&&(n=r,t=s)}return t}_findRoomAt(e,t,n){let s=null;for(let r=0;r<this.rooms.length;r++){const o=this.rooms[r];if(!(o.floor!==n&&!(o.id==="salle-de-sport"&&n==="R1"))&&e>=o.xMin&&e<=o.xMax&&t>=o.zMin&&t<=o.zMax){if(o.category!=="circulation")return o;s=o}}return s||(Math.abs(e)<=25.5&&Math.abs(t)<=12.5?{id:"courtyard",name:"Parvis & Cour (51×25 m)",label:"Parvis École"}:t>12.5?{id:"rue-1",name:"RUE PRINCIPALE (51 m · ONO–ESE)",label:"RUE PRINCIPALE"}:t<-12.5?{id:"voisin-nord",name:"VOISIN NORD (Limite Mitoyenne)",label:"VOISIN NORD"}:{id:"site",name:"Site École 1 275 m² (51×25 m)",label:"Site 1 275 m²"})}_setLookAt(e,t){const n=t.x-e.x,s=t.y-e.y,r=t.z-e.z;this.yaw=Math.atan2(-n,-r);const o=Math.max(.001,Math.hypot(n,r));this.pitch=Hn.clamp(Math.atan2(s,o),-ei,ei)}_syncYawPitchFromCamera(){const e=new L;this.camera.getWorldDirection(e),this.yaw=Math.atan2(-e.x,-e.z);const t=Math.max(.001,Math.hypot(e.x,e.z));this.pitch=Hn.clamp(Math.atan2(e.y,t),-ei,ei)}_applyWalkCamera(){this.camera.position.copy(this.playerPos),this.camera.rotation.order="YXZ",this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.camera.rotation.z=0}_bindEvents(){this._onKeyDown=e=>{const t=document.activeElement?.tagName;t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||this.inputPaused||(this.keys.add(e.code),this.mode==="walk"&&(e.code==="KeyE"||e.code==="PageUp"?this.stepFloor(1):e.code==="KeyQ"||e.code==="PageDown"?this.stepFloor(-1):e.code==="KeyL"&&(document.pointerLockElement===this.domElement?this.exitPointerLock():this.requestPointerLock())))},this._onKeyUp=e=>{this.keys.delete(e.code)},this._onBlur=()=>{this.keys.clear(),this.isDragging=!1},this._onPointerDown=e=>{this.mode!=="walk"||this.inputPaused||e.button===0&&(this.isDragging=!0,this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY)},this._onPointerMove=e=>{if(this.mode!=="walk"||this.inputPaused)return;if(document.pointerLockElement===this.domElement){this.yaw-=e.movementX*jl,this.pitch=Hn.clamp(this.pitch-e.movementY*jl,-ei,ei);return}if(!this.isDragging)return;const t=e.clientX-this.lastPointer.x,n=e.clientY-this.lastPointer.y;this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY,this.yaw-=t*Zl,this.pitch=Hn.clamp(this.pitch-n*Zl,-ei,ei)},this._onPointerUp=()=>{this.isDragging=!1},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",this._onBlur),this.domElement.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp)}_unbindEvents(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("blur",this._onBlur),this.domElement.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp)}}function we(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $t(i){return"$"+Math.round(Number(i)||0).toLocaleString("en-US")}function Tn(i){return`${((Number(i)||0)/1e6).toFixed(1)} M FCFA`}const Gg={gym:"rgba(230, 126, 53, 0.34)",circulation:"rgba(148, 163, 184, 0.22)",classroom:"rgba(56, 189, 248, 0.25)",admin:"rgba(245, 158, 11, 0.28)",library:"rgba(168, 85, 247, 0.28)",parking:"rgba(100, 116, 139, 0.34)",stair:"rgba(45, 212, 191, 0.30)",restroom:"rgba(99, 102, 241, 0.25)",staff:"rgba(236, 72, 153, 0.24)",balcony:"rgba(251, 191, 36, 0.28)"};function Wg({controller:i,costData:e,materialSpecs:t,maliMaterialSpecs:n,initialBuildSystem:s="mali",rooms:r=[],teleports:o=[],floorLevels:a=[],onFloorCutaway:l,onBuildSystemChange:c,onXRayToggle:u,onTeleport:d}){const f=document.createElement("div");f.className="hud-root";let m=s==="prefab"?"prefab":"mali",g="ALL",_=!1,p=!1,h=o[0]?.id||null,M=e?.scenarios?.[1]?.id||e?.scenarios?.[0]?.id||"standard",v=e?.maliScenarios?.[1]?.id||e?.maliScenarios?.[0]?.id||"mali-hybrid",x=m==="mali"?"mali":"prefab",P=null,A=null,T="";const S={...e?.financingPlan?.defaults||{budgetUSD:102e4,downPct:25,annualRatePct:12,termYears:10,tuitionPerStudentUSD:660,netMarginPct:35}},y=document.createElement("header");y.className="hud-panel hud-topbar",y.innerHTML=`
    <div class="brand-block">
      <div class="brand-badge"></div>
      <div>
        <div class="brand-title">École R+3 — Mali (51×25 m · 1 275 m²)</div>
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
  `,f.appendChild(y);const C=document.createElement("div");C.className="hud-panel guide-popover hidden",C.innerHTML=`
    <div class="guide-header">
      <div class="guide-title">Guide Rapide — Comment explorer votre projet</div>
      <button class="inspector-close" type="button" data-action="close-guide" title="Fermer">&times;</button>
    </div>
    <ol class="guide-steps">
      <li><strong>Comparer en 3D :</strong> Utilisez <em>🇲🇱 Béton Mali</em> vs <em>🇨🇳 Préfab Chine</em> en haut pour voir les deux façades et matériaux, puis cliquez sur n'importe quel mur/poutre pour voir son prix au Mali.</li>
      <li><strong>Visiter l'intérieur :</strong> Touchez un bouton rapide en bas (<em>Allée Centrale</em>, <em>Salle de sport</em>, <em>Classe S3</em>) ou passez en mode <em>Walk Inside</em> (touches/flèches ou pavé directionnel).</li>
      <li><strong>Voir les étages :</strong> Cliquez sur <em>Cutaway</em> ou <em>R3 / R2 / R1 / REZ</em> pour ouvrir le bâtiment étage par étage, et <em>X-Ray</em> pour voir la charpente et les treillis 18 m.</li>
      <li><strong>Simuler un financement :</strong> Ouvrez <em>💰 Coûts &amp; Financement</em> → onglet <em>🏦 Financement au Mali</em> pour simuler un prêt bancaire selon l'apport et comparer les options.</li>
    </ol>
  `,f.appendChild(C);const D=document.createElement("div");D.className="hud-bottom";const z=document.createElement("div");z.className="hud-bottom-left";const N=document.createElement("div");N.className="hud-panel inspector-card hidden",N.innerHTML=`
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
  `,z.appendChild(N);const k=document.createElement("div");k.className="hud-panel location-card",k.innerHTML=`
    <div class="location-row">
      <span class="floor-tag" data-el="floor-tag">REZ</span>
      <span class="room-name" data-el="room-name">Façade Rue (51 m)</span>
    </div>
    <div class="control-hint" data-el="control-hint">
      Orbit : Glisser pour pivoter · Molette pour zoomer · Clic court sur un mur/poutre pour inspecter
    </div>
  `,z.appendChild(k);const H=document.createElement("div");H.className="hud-panel walkpad-card",H.innerHTML=`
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
  `,z.appendChild(H),D.appendChild(z);const $=document.createElement("nav");$.className="hud-panel teleport-bar",$.setAttribute("aria-label","Points de vue rapides"),o.forEach(ce=>{const oe=document.createElement("button");oe.className="teleport-btn"+(ce.id===h?" active":""),oe.dataset.teleportId=ce.id,oe.title=ce.description||ce.label,oe.textContent=ce.label,$.appendChild(oe)}),D.appendChild($);const I=document.createElement("div");I.className="hud-panel minimap-card",I.innerHTML=`
    <div class="minimap-header">
      <span>Plan 2D Temps Réel</span>
      <span class="minimap-floor" data-el="mini-floor">REZ (RDC)</span>
    </div>
    <canvas class="minimap-canvas" width="266" height="126"></canvas>
    <div class="minimap-caption">
      <span>VOISIN NORD (haut) · RUE 51 m ONO–ESE (bas)</span>
      <span class="minimap-selected" data-el="mini-selected">Clic pièce pour info</span>
    </div>
  `,D.appendChild(I),f.appendChild(D);const q=document.createElement("div");q.className="modal-backdrop hidden",q.innerHTML=`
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
  `,f.appendChild(q),document.body.appendChild(f);const ee=y.querySelector('[data-el="brand-subtitle"]'),te=y.querySelectorAll("[data-system]"),ue=y.querySelectorAll("[data-mode]"),Te=y.querySelectorAll("[data-floor]"),Y=y.querySelector('[data-action="xray"]'),ne=y.querySelector('[data-action="lock-mouse"]'),ve=y.querySelector('[data-action="cost-modal"]'),ae=y.querySelector('[data-action="guide"]'),be=C.querySelector('[data-action="close-guide"]'),Ee=k.querySelector('[data-el="floor-tag"]'),ke=k.querySelector('[data-el="room-name"]'),lt=k.querySelector('[data-el="control-hint"]'),Xe=N.querySelector('[data-el="insp-kicker"]'),Ye=N.querySelector('[data-el="insp-name"]'),U=N.querySelector('[data-el="insp-spec"]'),Ct=N.querySelector('[data-el="insp-dim"]'),et=N.querySelector('[data-el="insp-ta"]'),tt=N.querySelector('[data-el="insp-usage"]'),Ne=N.querySelector('[data-el="insp-cost"]'),xt=N.querySelector(".inspector-close"),Ie=I.querySelector(".minimap-canvas"),w=Ie.getContext("2d"),b=I.querySelector('[data-el="mini-floor"]'),W=I.querySelector('[data-el="mini-selected"]'),J=q.querySelectorAll("[data-modal-tab]"),K=q.querySelector('[data-el="modal-body"]'),j=q.querySelector('[data-el="modal-rate-note"]'),Ae=q.querySelector('[data-action="close-modal"]');function pe(){te.forEach(ce=>{ce.classList.toggle("active",ce.dataset.system===m)}),ee&&(ee.textContent=m==="mali"?"Béton Armé Mali + Gymnase Acier 18 m · ~$1.02M (617M FCFA) · 12–14 mois":"Acier Préfabriqué Chine Q355B · ~$1.38M (835M FCFA) · 8–9 mois"),P&&!N.classList.contains("hidden")&&ot(P)}pe();function _e(ce){ue.forEach(oe=>{const Le=oe.dataset.mode;Le==="cutaway"?oe.classList.toggle("active",p):Le==="orbit"?oe.classList.toggle("active",ce==="orbit"&&!p):oe.classList.toggle("active",ce===Le)})}function Ze(ce){g=ce,p=ce!=="ALL",Te.forEach(oe=>{oe.classList.toggle("active",oe.dataset.floor===ce)}),l&&l(ce),_e(i.mode)}function re(){const ce=e?.currencyRates?.usdToXof||605,oe=Math.max(4e5,Number(S.budgetUSD)||102e4),Le=Math.min(60,Math.max(10,Number(S.downPct)||25)),ht=Math.round(oe*(Le/100)),kt=Math.max(0,oe-ht),Lt=(Number(S.annualRatePct)||12)/100/12,Ge=Math.max(12,(Number(S.termYears)||10)*12),Ke=kt===0?0:Lt===0?kt/Ge:kt*(Lt*Math.pow(1+Lt,Ge))/(Math.pow(1+Lt,Ge)-1),ct=Ke*12,Ve=(Number(S.tuitionPerStudentUSD)||660)*((Number(S.netMarginPct)||35)/100),De=Math.ceil(ct/Math.max(100,Ve));return{usdToXof:ce,budget:oe,downPct:Le,cashDown:ht,loanUSD:kt,monthlyPaymentUSD:Ke,monthlyPaymentXOF:Ke*ce,annualDebtServiceUSD:ct,studentsNeeded:De}}function ye(){if(!K.querySelector('[data-sim-out="loan"]'))return;const oe=re(),Le=(ht,kt)=>{const Lt=K.querySelector(`[data-sim-out="${ht}"]`);Lt&&(Lt.textContent=kt)};Le("budget-val",`${$t(oe.budget)} (${Tn(oe.budget*oe.usdToXof)})`),Le("down-val",`${oe.downPct} % (${$t(oe.cashDown)})`),Le("rate-val",`${Number(S.annualRatePct).toFixed(1)} % / an`),Le("term-val",`${S.termYears} ans`),Le("down-amount",`${$t(oe.cashDown)} · ${Tn(oe.cashDown*oe.usdToXof)}`),Le("loan",`${$t(oe.loanUSD)} · ${Tn(oe.loanUSD*oe.usdToXof)}`),Le("monthly",`${$t(oe.monthlyPaymentUSD)} / mois · ${Tn(oe.monthlyPaymentXOF)}`),Le("annual",`${$t(oe.annualDebtServiceUSD)} / an · ${Tn(oe.annualDebtServiceUSD*oe.usdToXof)}`),Le("students",`~${oe.studentsNeeded} élèves/an (sur 800 places max)`)}function Fe(){if(!e)return;j.textContent=e.currencyRates?.rateDateNote||"",J.forEach(Ge=>{Ge.classList.toggle("active",Ge.dataset.modalTab===x)});const ce=e.projectMetrics||{},oe=e.furnitureEstimate||null,Le=e.currencyRates?.usdToXof||605,ht=Ge=>Ge?.includesFurniture?'<span class="ffe-pill included">✔ Mobilier scolaire inclus</span>':'<span class="ffe-pill excluded">Hors mobilier scolaire</span>',kt=(Ge,Ke)=>{if(!oe||!Ge)return"";if(Ge.includesFurniture)return`
          <div class="info-card ffe-card ffe-included-card">
            <div class="modal-section-title">${Ke}. Mobilier Scolaire &amp; Équipements (FF&amp;E) — Inclus ✔</div>
            <div class="ffe-note">
              Ce scénario <strong>Clé-en-Main ($1,72M)</strong> inclut déjà <strong>800 tables-bancs</strong>, tableaux blancs/verts, bureaux d'administration, équipements sportifs et 2 conteneurs dédiés. Aucun budget mobilier séparé n'est à ajouter hors labo informatique spécifique.
            </div>
          </div>
        `;const ct=Ge.isPhase1?oe.phase1:oe.fullLocal,Ve=(Number(Ge.totalUSD)||0)+(Number(ct?.recommendedUSD)||5e4),De=Ve*Le;return`
        <div class="info-card ffe-card">
          <div class="ffe-header-row">
            <div class="modal-section-title" style="margin-bottom:0;">${Ke}. Mobilier Scolaire &amp; Équipements (FF&amp;E) — En Sus (Hors Bâtiment)</div>
            <button type="button" class="hud-btn pill" data-jump-sim="${we(Ve)}">Simuler bâtiment + mobilier →</button>
          </div>
          <div class="ffe-note">${we(oe.note)}</div>
          <div class="ffe-summary-bar">
            <div>
              <div class="ffe-sum-label">${we(ct?.label)}</div>
              <div class="ffe-sum-val">+${we(ct?.rangeUSD)} <span class="tiny-note">(${we(ct?.rangeXOF)})</span></div>
            </div>
            <div>
              <div class="ffe-sum-label">Total indicatif Bâtiment + Mobilier local</div>
              <div class="ffe-sum-val highlight">~${$t(Ve)} <span class="tiny-note">(${Tn(De)})</span></div>
            </div>
          </div>
          <table class="compare-table">
            <thead><tr><th>Poste Mobilier &amp; Équipements (R+3 · 23 classes)</th><th>FCFA</th><th>USD</th></tr></thead>
            <tbody>
              ${(oe.items||[]).map(ft=>`
                <tr>
                  <td><strong>${we(ft.label)}</strong><div class="tiny-note">${we(ft.note)}</div></td>
                  <td style="white-space:nowrap;"><strong>${we(ft.rangeXOF)}</strong></td>
                  <td style="white-space:nowrap;">${we(ft.rangeUSD)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div class="matrix-footnote">
            ${Ge.isPhase1?"Pour Phase 1 (~12 classes / 400 élèves), comptez environ 55–60 % de ces postes (14 M – 22 M FCFA · $23k – $36k).":`Variante mobilier moderne importé + labo info/sciences : ${we(oe.fullModern?.rangeUSD)} (${we(oe.fullModern?.rangeXOF)}).`}
          </div>
        </div>
      `},Lt=`
      <div class="kpi-strip">
        <div class="kpi-box"><div class="kpi-label">Parcelle 51×25 m</div><div class="kpi-value">${(ce.plotAreaM2||1275).toLocaleString("fr-FR")} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Emprise 45×19 m</div><div class="kpi-value">${(ce.footprintM2||855).toLocaleString("fr-FR")} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Bâtiment R+3</div><div class="kpi-value">${(ce.grossFloorAreaM2||3420).toLocaleString("fr-FR")} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Salles de Classe</div><div class="kpi-value">${ce.classroomsCount||23} (+ Gymnase)</div></div>
        <div class="kpi-box"><div class="kpi-label">Capacité Max</div><div class="kpi-value">${ce.estimatedStudentCapacity||800} élèves</div></div>
      </div>
    `;if(x==="mali"){const Ge=e.maliScenarios||[],Ke=Ge.find(Ve=>Ve.id===v)||Ge[1]||Ge[0],ct=e.bamakoUnitRates||[];K.innerHTML=`
        ${Lt}
        <div class="callout-banner">
          <div>
            <strong>Option construite au Mali (Recommandée pour le financement bancaire) :</strong>
            Le béton armé local + maçonnerie à Bamako coûte <strong>~$270k–$360k de moins</strong> que le tout-préfabriqué chinois, évite les ~44 % de douanes HS 9406 et se débloque facilement par tranches auprès des banques maliennes.
          </div>
          <button type="button" class="hud-btn cta" data-jump-sim="${we(Ke?.totalUSD)}">Simuler ce prêt →</button>
        </div>

        <div>
          <div class="modal-section-title">1. Choix de la Formule Locale Mali (3 Options Claires)</div>
          <div class="tier-tabs">
            ${Ge.map(Ve=>`
              <button type="button" class="tier-card ${Ve.id===Ke?.id?"active":""}" data-mali-tier-id="${we(Ve.id)}">
                <div class="tier-top">
                  <span class="tier-name">${we(Ve.name)}</span>
                  <span class="tier-badge">${we(Ve.badge)}</span>
                </div>
                <div class="tier-price">${$t(Ve.totalUSD)} <span style="font-size:12px;font-weight:500;color:#94a3b8;">(${we(Ve.costPerM2USD)} $/m²)</span></div>
                <div class="tier-xof">${Tn(Ve.totalXOF)} · ~${we(Ve.buildMonths)} mois</div>
                <div class="tier-ffe-row">${ht(Ve)}</div>
                <div class="tier-desc">${we(Ve.description)}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">2. Pourquoi choisir « ${we(Ke?.name)} »</div>
            <ul class="info-list">
              <li><strong>Importations requises :</strong> ${we(Ke?.importContainers)}</li>
              <li><strong>Délai estimé :</strong> ~${we(Ke?.buildMonths)} mois</li>
              ${(Ke?.highlights||[]).map(Ve=>`<li>✔ ${we(Ve)}</li>`).join("")}
            </ul>
          </div>
          <div class="info-card">
            <div class="modal-section-title">3. Prix Moyens Constatés à Bamako (2025–2026)</div>
            <table class="compare-table">
              <thead><tr><th>Poste Local</th><th>FCFA</th><th>USD</th></tr></thead>
              <tbody>
                ${ct.map(Ve=>`<tr><td>${we(Ve.item)}</td><td><strong>${we(Ve.rateXOF)}</strong></td><td>${we(Ve.rateUSD)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div class="modal-section-title">4. Détail du Budget — ${we(Ke?.name)}</div>
          <div class="breakdown-list">
            ${(Ke?.breakdown||[]).map(Ve=>`
              <div class="breakdown-item">
                <div class="breakdown-head">
                  <span>${we(Ve.label)} (${we(Ve.pct)}%)</span>
                  <span class="breakdown-amounts">${$t(Ve.usd)} · ${Tn(Ve.xof)}</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,Number(Ve.pct)||0)}%"></div></div>
                <div class="breakdown-note">${we(Ve.notes)}</div>
              </div>
            `).join("")}
          </div>
        </div>
        ${kt(Ke,5)}
      `,K.querySelectorAll("[data-mali-tier-id]").forEach(Ve=>{Ve.addEventListener("click",()=>{v=Ve.dataset.maliTierId,Fe()})})}else if(x==="prefab"){const Ge=e.scenarios||[],Ke=Ge.find(De=>De.id===M)||Ge[0],ct=e.containerLogistics||{},Ve=e.engineeringAdvisories||[];K.innerHTML=`
        ${Lt}
        <div class="callout-banner">
          <div>
            <strong>Option Préfabriqué Chine :</strong> Livre l'école ~5–7 mois plus vite (une rentrée scolaire d'avance), mais exige d'obtenir l'<strong>exonération douanière API-Mali</strong> sinon les droits HS 9406 (+44 %) font grimper la facture à ~$1,62M.
          </div>
          <button type="button" class="hud-btn cta" data-jump-sim="${we(Ke?.totalUSD)}">Simuler ce prêt →</button>
        </div>

        <div>
          <div class="modal-section-title">1. Choix du Scénario Préfabriqué Chine (3 Niveaux)</div>
          <div class="tier-tabs">
            ${Ge.map(De=>`
              <button type="button" class="tier-card ${De.id===Ke?.id?"active":""}" data-tier-id="${we(De.id)}">
                <div class="tier-top">
                  <span class="tier-name">${we(De.name)}</span>
                  <span class="tier-badge">${we(De.badge)}</span>
                </div>
                <div class="tier-price">${$t(De.totalUSD)} <span style="font-size:12px;font-weight:500;color:#94a3b8;">(${we(De.costPerM2USD)} $/m²)</span></div>
                <div class="tier-xof">${Tn(De.totalXOF)}</div>
                <div class="tier-ffe-row">${ht(De)}</div>
                <div class="tier-desc">${we(De.description)}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <div>
          <div class="modal-section-title">2. Décomposition des Coûts — ${we(Ke?.name)}</div>
          <div class="breakdown-list">
            ${(Ke?.breakdown||[]).map(De=>`
              <div class="breakdown-item">
                <div class="breakdown-head">
                  <span>${we(De.label)} (${we(De.pct)}%)</span>
                  <span class="breakdown-amounts">${$t(De.usd)} · ${Tn(De.xof)}</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,Number(De.pct)||0)}%"></div></div>
                <div class="breakdown-note">${we(De.notes)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">3. Logistique Conteneurs Chine → Bamako</div>
            <ul class="info-list">
              <li><strong>Volume expédié :</strong> ${we(ct.containers40HQ)} × conteneurs 40'HQ (~${we(ct.estimatedSteelTons)} t acier/bac, ${we(ct.estimatedPanelM2)} m² panneaux)</li>
              <li><strong>Corridor :</strong> ${we(ct.route)}</li>
              <li><strong>Fret maritime + Route Bamako :</strong> ${$t(ct.oceanFreightPerContainerUSD)} + ${$t(ct.overlandTruckingPerContainerUSD)} / 40'HQ</li>
              <li><strong>Total Logistique (Standard) :</strong> ${$t(ct.totalLogisticsUSD)} · ~${we(ct.leadTimeWeeks)} sem. transit</li>
            </ul>
          </div>

          <div class="info-card">
            <div class="modal-section-title">4. Exigences Techniques Climat Mali</div>
            <div class="advisory-list">
              ${Ve.slice(0,3).map(De=>`
                  <div class="advisory-card">
                    <div class="advisory-head">
                      <span class="sev-pill ${De.severity==="critical"?"sev-critical":De.severity==="high"?"sev-high":"sev-medium"}">${we(De.severity)}</span>
                      <span class="advisory-title">${we(De.title)}</span>
                    </div>
                    <div class="advisory-detail">${we(De.detail)}</div>
                  </div>
                `).join("")}
            </div>
          </div>
        </div>
        ${kt(Ke,5)}
      `,K.querySelectorAll("[data-tier-id]").forEach(De=>{De.addEventListener("click",()=>{M=De.dataset.tierId,Fe()})})}else if(x==="compare"){const Ge=e.comparisonMatrix||[];K.innerHTML=`
        ${Lt}
        <div class="info-card">
          <div class="modal-section-title">Tableau Comparatif Direct — Quel système choisir à Bamako ?</div>
          <table class="compare-table compare-matrix">
            <thead>
              <tr>
                <th>Critère Décisif</th>
                <th>🇲🇱 Hybride Mali ⭐ ($1.02M)</th>
                <th>🇲🇱 100 % Béton Mali ($1.11M)</th>
                <th>🇨🇳 Préfab Chine ($1.38M)</th>
              </tr>
            </thead>
            <tbody>
              ${Ge.map(Ke=>`
                <tr>
                  <td><strong>${we(Ke.criterion)}</strong></td>
                  <td class="col-highlight">${we(Ke.maliHybrid)}</td>
                  <td>${we(Ke.maliConcrete)}</td>
                  <td>${we(Ke.chinaPrefab)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div class="matrix-footnote">* Si l'exonération douanière API-Mali (HS 9406) n'est pas obtenue, le Préfab Chine monte à ~$1,62M (+44,3 % droits & TVA sur CIF).</div>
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
              <li>✔ Ouvrir <strong>8–10 mois plus tôt</strong> (1 année de scolarité supplémentaire) compense le surcoût de ~$360k.</li>
              <li>✔ Vous disposez de capitaux ou d'un partenaire pour couvrir le paiement avant expédition (LC).</li>
            </ul>
          </div>
        </div>
      `}else if(x==="financing"){const Ge=e.financingPlan||{},Ke=Ge.requirements||[],ct=Ge.presets||[],Ve=Ge.banks||[],De=Ge.roadmapSteps||[],ft=re();K.innerHTML=`
        <div class="callout-banner">
          <div>
            <strong>${we(Ge.title||"Financement Bancaire au Mali")} :</strong>
            Simulez votre plan de financement scolaire selon l'option constructive retenue, votre apport personnel et les conditions usuelles des banques de l'UEMOA / Mali.
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">1. Simulateur de Prêt Bancaire Mali (Indicatif)</div>
            <div class="preset-row">
              ${ct.map(Mt=>`
                <button type="button" class="hud-btn pill ${S.budgetUSD===Mt.budgetUSD?"active":""}" data-sim-preset="${we(Mt.id)}">${we(Mt.label)}</button>
              `).join("")}
            </div>

            <div class="sim-controls">
              <label class="sim-slider">
                <div class="sim-label-row"><span>Coût Total Projet</span><strong data-sim-out="budget-val">${$t(ft.budget)}</strong></div>
                <input type="range" min="500000" max="1800000" step="10000" value="${ft.budget}" data-sim-input="budgetUSD" />
              </label>
              <label class="sim-slider">
                <div class="sim-label-row"><span>Apport Personnel (%)</span><strong data-sim-out="down-val">${ft.downPct} %</strong></div>
                <input type="range" min="15" max="50" step="5" value="${ft.downPct}" data-sim-input="downPct" />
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
            <div class="matrix-footnote">Note : les préréglages couvrent le bâtiment hors mobilier scolaire (ajoutez +$30k Phase 1 ou +$50k R+3 local via le curseur ou le bouton « Simuler bâtiment + mobilier »).</div>
          </div>

          <div class="info-card">
            <div class="modal-section-title">2. Exigences Clés des Banques au Mali</div>
            <ul class="info-list">
              ${Ke.map(Mt=>`
                <li><strong>${we(Mt.label)} :</strong> ${we(Mt.detail)}</li>
              `).join("")}
            </ul>
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">3. Feuille de Route de Préparation (4 Étapes)</div>
            <div class="roadmap-list">
              ${De.map(Mt=>`
                <div class="roadmap-step">
                  <span class="roadmap-window">${we(Mt.window)}</span>
                  <div>
                    <div class="roadmap-title">${we(Mt.title)}</div>
                    <div class="roadmap-detail">${we(Mt.detail)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="info-card">
            <div class="modal-section-title">4. Banques, Fonds de Garantie &amp; Partenaires</div>
            <ul class="info-list">
              ${Ve.map(Mt=>`<li><strong>${we(Mt.name)} :</strong> ${we(Mt.role)}</li>`).join("")}
            </ul>
          </div>
        </div>
      `,ye(),K.querySelectorAll("[data-sim-input]").forEach(Mt=>{Mt.addEventListener("input",()=>{S[Mt.dataset.simInput]=Number(Mt.value),K.querySelectorAll("[data-sim-preset]").forEach(an=>an.classList.remove("active")),ye()})}),K.querySelectorAll("[data-sim-preset]").forEach(Mt=>{Mt.addEventListener("click",()=>{const an=ct.find(E=>E.id===Mt.dataset.simPreset);an&&(S.budgetUSD=an.budgetUSD,Fe())})})}K.querySelectorAll("[data-jump-sim]").forEach(Ge=>{Ge.addEventListener("click",()=>{S.budgetUSD=Number(Ge.dataset.jumpSim)||102e4,x="financing",Fe()})})}function ze(ce){ce?x=ce:x=m==="mali"?"mali":"prefab",Fe(),q.classList.remove("hidden"),i.exitPointerLock(),i.setInputPaused(!0)}function Me(){q.classList.add("hidden"),i.setInputPaused(!1)}te.forEach(ce=>{ce.addEventListener("click",()=>{const oe=ce.dataset.system==="prefab"?"prefab":"mali";oe!==m&&(m=oe,pe(),c&&c(oe))})}),J.forEach(ce=>{ce.addEventListener("click",()=>{x=ce.dataset.modalTab,Fe()})}),ae.addEventListener("click",()=>{C.classList.toggle("hidden"),ae.classList.toggle("active",!C.classList.contains("hidden"))}),be.addEventListener("click",()=>{C.classList.add("hidden"),ae.classList.remove("active")}),ue.forEach(ce=>{ce.addEventListener("click",()=>{const oe=ce.dataset.mode;oe==="walk"?(p=!1,g!=="ALL"&&Ze("ALL"),i.setMode("walk"),_e("walk")):oe==="orbit"?(p=!1,g!=="ALL"&&Ze("ALL"),i.setMode("orbit"),_e("orbit")):oe==="cutaway"&&(p=!0,i.setMode("orbit"),Ze(g==="ALL"?"R1":g),d&&d({id:"cutaway-view",mode:"orbit",pos:[26,26,28],target:[0,3,0]}))})}),Te.forEach(ce=>{ce.addEventListener("click",()=>{Ze(ce.dataset.floor)})}),Y.addEventListener("click",()=>{_=!_,Y.classList.toggle("active",_),u&&u(_)}),ne.addEventListener("click",()=>{document.pointerLockElement?i.exitPointerLock():(i.requestPointerLock(),_e("walk"))}),ve.addEventListener("click",()=>ze()),Ae.addEventListener("click",Me),q.addEventListener("click",ce=>{ce.target===q&&Me()}),window.addEventListener("keydown",ce=>{ce.code==="Escape"&&!q.classList.contains("hidden")&&Me()}),xt.addEventListener("click",()=>{N.classList.add("hidden")}),$.addEventListener("click",ce=>{const oe=ce.target.closest("[data-teleport-id]");if(!oe)return;const Le=o.find(ht=>ht.id===oe.dataset.teleportId);Le&&(h=Le.id,$.querySelectorAll(".teleport-btn").forEach(ht=>{ht.classList.toggle("active",ht.dataset.teleportId===h)}),Le.mode==="walk"&&g!=="ALL"&&Ze("ALL"),d?d(Le):i.teleportTo(Le))});const nt={fwd:[1,0],back:[-1,0],left:[0,-1],right:[0,1]};H.querySelectorAll("[data-move]").forEach(ce=>{const oe=nt[ce.dataset.move],Le=kt=>{kt.preventDefault(),i.mode!=="walk"&&(i.setMode("walk"),_e("walk")),i.setVirtualMove(oe[0],oe[1])},ht=()=>i.setVirtualMove(0,0);ce.addEventListener("pointerdown",Le),ce.addEventListener("pointerup",ht),ce.addEventListener("pointerleave",ht),ce.addEventListener("pointercancel",ht)}),H.querySelectorAll("[data-step]").forEach(ce=>{ce.addEventListener("click",()=>{i.mode!=="walk"&&(i.setMode("walk"),_e("walk")),i.stepFloor(Number(ce.dataset.step))})});const He=Ie.width,st=Ie.height,F=14,de=14,Z=-22.5,Q=22.5,me=-9.5,ge=9.5;function Oe(ce,oe){const Le=(ce-Z)/(Q-Z),ht=(oe-me)/(ge-me);return{cx:F+Le*(He-F*2),cy:de+ht*(st-de*2)}}function bt(ce,oe){const Le=(ce-F)/(He-F*2),ht=(oe-de)/(st-de*2);return{x:Z+Le*(Q-Z),z:me+ht*(ge-me)}}Ie.addEventListener("click",ce=>{const oe=Ie.getBoundingClientRect(),Le=He/oe.width,ht=st/oe.height,kt=(ce.clientX-oe.left)*Le,Lt=(ce.clientY-oe.top)*ht,{x:Ge,z:Ke}=bt(kt,Lt),Ve=i.getPlayerState().floorId||"REZ",De=r.find(ft=>(ft.floor===Ve||ft.id==="salle-de-sport"&&Ve==="R1")&&Ge>=ft.xMin&&Ge<=ft.xMax&&Ke>=ft.zMin&&Ke<=ft.zMax&&ft.category!=="circulation");De?(A=De,W.textContent=`${De.floor} · ${De.name}`):(A=null,W.textContent=`X:${Ge.toFixed(1)}m Z:${Ke.toFixed(1)}m`)});function Ot(ce){const oe=ce.floorId||"REZ";w.clearRect(0,0,He,st),w.fillStyle="#091018",w.fillRect(0,0,He,st),w.fillStyle="rgba(148, 163, 184, 0.35)",w.font="600 8px Inter, sans-serif",w.textAlign="center",w.fillText("▲ VOISIN NORD (COUR 3 m)",He*.5,9),w.fillText("▼ RUE PRINCIPALE (51 m)",He*.5,st-4);const Le=Oe(-22.5,-9.5),ht=Oe(22.5,9.5);w.strokeStyle="rgba(255,255,255,0.22)",w.lineWidth=1,w.strokeRect(Le.cx,Le.cy,ht.cx-Le.cx,ht.cy-Le.cy),r.filter(De=>De.floor===oe||De.id==="salle-de-sport"&&oe==="R1").forEach(De=>{const ft=Oe(De.xMin,De.zMin),Mt=Oe(De.xMax,De.zMax),an=Mt.cx-ft.cx,E=Mt.cy-ft.cy,B=ce.currentRoom&&ce.currentRoom.id===De.id,X=A&&A.id===De.id;if(w.fillStyle=B?"rgba(245, 158, 11, 0.36)":Gg[De.category]||"rgba(255,255,255,0.12)",w.fillRect(ft.cx,ft.cy,an,E),w.strokeStyle=X?"#2dd4bf":B?"#fbbf24":"rgba(255,255,255,0.24)",w.lineWidth=X||B?1.4:.7,w.strokeRect(ft.cx,ft.cy,an,E),Array.isArray(De.doors)&&(w.strokeStyle="#fbbf24",w.lineWidth=1.6,De.doors.forEach(V=>{if(V.axis==="z"){const O=Oe(V.min,V.coord),se=Oe(V.max,V.coord);w.beginPath(),w.moveTo(O.cx,O.cy),w.lineTo(se.cx,se.cy),w.stroke()}else if(V.axis==="x"){const O=Oe(V.coord,V.min),se=Oe(V.coord,V.max);w.beginPath(),w.moveTo(O.cx,O.cy),w.lineTo(se.cx,se.cy),w.stroke()}})),an>18&&E>12&&De.category!=="circulation"){w.fillStyle="#e2e8f0",w.font="600 8px Inter, sans-serif",w.textAlign="center",w.textBaseline="middle";const V=(De.label||De.name||"").replace("Salle de sport (18×19m)","GYM").replace("PARKING (Couvert)","PARKING").replace("Entrée & Admin","ADMIN").replace("Bibliothèque / Réunion","BIBLIO").replace("Escalier ","Esc.");w.fillText(V,ft.cx+an*.5,ft.cy+E*.5,an-3)}});const Lt=Oe(ce.x,ce.z),Ge=-Math.sin(ce.yaw),Ke=-Math.cos(ce.yaw),ct=Math.atan2(Ke,Ge);w.save(),w.translate(Lt.cx,Lt.cy),w.beginPath(),w.moveTo(0,0),w.arc(0,0,22,ct-.45,ct+.45),w.closePath();const Ve=w.createRadialGradient(0,0,2,0,0,22);Ve.addColorStop(0,"rgba(45, 212, 191, 0.55)"),Ve.addColorStop(1,"rgba(45, 212, 191, 0.02)"),w.fillStyle=Ve,w.fill(),w.beginPath(),w.arc(0,0,4,0,Math.PI*2),w.fillStyle="#2dd4bf",w.fill(),w.lineWidth=1.5,w.strokeStyle="#0b1117",w.stroke(),w.restore()}function ot(ce){const Le=(m==="mali"&&n?n:t)?.[ce]||t?.[ce];Le&&(P=ce,Xe&&(Xe.textContent=m==="mali"?"Inspecteur Matériau — Option Mali":"Inspecteur Matériau — Préfab Chine"),Ye.textContent=Le.name||ce,U.textContent=Le.chineseSpec||"—",Ct.textContent=Le.dimensions||"—",et.textContent=Le.thermalAcoustic||"—",tt.textContent=Le.usage||"—",Ne.textContent=`Coût indicatif : ${Le.unitCostHint||"Sur devis"}`,N.classList.remove("hidden"))}function Qt(){N.classList.add("hidden")}function fn(ce){const oe=ce||i.getPlayerState(),Le=`${oe.floorId}|${oe.currentRoom?.name}|${oe.mode}|${oe.isPointerLocked}|${p}`;Le!==T&&(T=Le,Ee.textContent=oe.floorId||"REZ",ke.textContent=oe.currentRoom?.name||"Site 1 275 m²",b.textContent=oe.floorLabel||oe.floorId||"REZ",ne.classList.toggle("active",!!oe.isPointerLocked),ne.textContent=oe.isPointerLocked?"Mouse Locked (Esc)":"Lock Mouse",oe.mode==="walk"?lt.textContent=oe.isPointerLocked?"Souris verrouillée : bouger pour regarder · WASD/Flèches avancer · Shift courir · Q/E étage":"Walk : WASD/Flèches · Glisser souris pour regarder (ou Lock Mouse) · Q/E étage · Clic court = inspecter":lt.textContent="Orbit : Glisser pour pivoter · Molette zoom · Clic droit déplacer · Clic court sur surface = inspecter",_e(oe.mode)),Ot(oe)}return{root:f,update:fn,showMaterialInspector:ot,hideMaterialInspector:Qt,openCostModal:ze,closeCostModal:Me,setFloorCutawayState:Ze}}function Xg(){const i=document.getElementById("app")||document.body,e=new t0({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=ec,e.toneMappingExposure=1.08,e.shadowMap.enabled=!0,e.shadowMap.type=Jl,e.domElement.className="three-canvas",i.appendChild(e.domElement);const t=new n0;t.background=new Je(14148847),t.fog=new pa(14148847,115,270);const n=new rn(55,window.innerWidth/window.innerHeight,.1,450),s=new B0(15463679,13076820,.85);s.position.set(0,35,0),t.add(s);const r=new Bl(16774365,2.2);r.position.set(42,58,46),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=10,r.shadow.camera.far=175,r.shadow.camera.left=-45,r.shadow.camera.right=45,r.shadow.camera.top=38,r.shadow.camera.bottom=-38,r.shadow.bias=-5e-4,r.shadow.normalBias=.02,t.add(r);const o=new Bl(13229301,.6);o.position.set(-34,26,-38),t.add(o);const a=new Qe,l=new Ol(16774628,1.4,34,1.2);l.position.set(-15*wt.x,6.4,0),a.add(l);for(const D of[-15,0,15])for(const z of[2.9,6.5,10.1,13.7]){const N=new Ol(16775405,.45,22,1.4);N.position.set(D*wt.x,z,0),a.add(N)}t.add(a);let c="mali";const u=ig();ea(u,c);const d=og(u)||{},f=lg(u)||{},m=ug(u)||{},g=yg(u)||{};[f.group,m.group,g.group].forEach(D=>{D&&D.scale.set(wt.x,1,wt.z)});const _=(m.colliders||[]).map(D=>({...D,xMin:D.xMin*wt.x,xMax:D.xMax*wt.x,zMin:D.zMin*wt.z,zMax:D.zMax*wt.z})),p=(f.stairs||[]).map(D=>({...D,xMin:D.xMin*wt.x,xMax:D.xMax*wt.x,zMin:D.zMin*wt.z,zMax:D.zMax*wt.z})),h=[];[d.group,f.group,m.group,g.group].forEach(D=>{D&&(t.add(D),h.push(D))});const M=new Vg({camera:n,domElement:e.domElement,rooms:Vl,floorLevels:os,colliders:_,stairs:p,initialMode:"orbit"}),v=["REZ","R1","R2","R3","ROOF"];function x(D){const z=D==="ALL"||!D?v.length-1:Math.max(0,v.indexOf(D));[f.floorGroups,m.floorGroups,g.floorGroups].forEach(k=>{k&&v.forEach((H,$)=>{k[H]&&(k[H].visible=$<=z)})})}const P=Wg({controller:M,costData:Sg,materialSpecs:vn,maliMaterialSpecs:W0,initialBuildSystem:c,rooms:Vl,teleports:ro,floorLevels:os,onFloorCutaway:x,onBuildSystemChange:D=>{c=D==="prefab"?"prefab":"mali",ea(u,c)},onXRayToggle:D=>{typeof u.setXRayMode=="function"?u.setXRayMode(D):ba(u,D)},onTeleport:D=>{M.teleportTo(D)}});ro.length>0&&M.teleportTo(ro[0],!0);const A=new H0,T=new fe;let R=null,S=0;e.domElement.addEventListener("pointerdown",D=>{D.button===0&&(R={x:D.clientX,y:D.clientY},S=performance.now())}),e.domElement.addEventListener("pointerup",D=>{if(D.button!==0||!R)return;const z=Math.hypot(D.clientX-R.x,D.clientY-R.y),N=performance.now()-S;if(R=null,z>5||N>450||document.pointerLockElement===e.domElement)return;const k=e.domElement.getBoundingClientRect();T.x=(D.clientX-k.left)/k.width*2-1,T.y=-((D.clientY-k.top)/k.height)*2+1,A.setFromCamera(T,n);const H=A.intersectObjects(h,!0);for(let $=0;$<H.length;$++){const I=H[$].object;if(!I.visible)continue;let q=!1,ee=I.parent;for(;ee;){if(!ee.visible){q=!0;break}ee=ee.parent}if(q)continue;const ue=(Array.isArray(I.material)?I.material:[I.material]).find(Te=>Te&&Te.userData&&Te.userData.prefabKey);if(ue){P.showMaterialInspector(ue.userData.prefabKey);return}}}),window.addEventListener("resize",()=>{n.aspect=window.innerWidth/window.innerHeight,n.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)});let y=performance.now();function C(D){requestAnimationFrame(C);const z=(D-y)*.001;y=D,M.update(z),P.update(M.getPlayerState()),e.render(t,n)}requestAnimationFrame(C)}Xg();
