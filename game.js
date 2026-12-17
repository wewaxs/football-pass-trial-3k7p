(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Qc="170";var Mp=0,iu=1,bp=2;var md=1,jc=2,qn=3,yi=0,We=1,Re=2,xi=0,Rs=1,yr=2,su=3,ru=4,Sp=5,zi=100,Ep=101,wp=102,Tp=103,Ap=104,Rp=200,Cp=201,Ip=202,Pp=203,Rl=204,Cl=205,Lp=206,Dp=207,Up=208,Np=209,Fp=210,Op=211,kp=212,Bp=213,zp=214,Il=0,Pl=1,Ll=2,Ls=3,Dl=4,Ul=5,Nl=6,Fl=7,th=0,Hp=1,Vp=2,_i=0,Gp=1,Wp=2,Xp=3,Yp=4,qp=5,$p=6,Zp=7;var gd=300,Ds=301,Us=302,Ol=303,kl=304,pa=306,Wi=1e3,Vi=1001,Bl=1002,tn=1003,Jp=1004;var no=1005;var In=1006,$a=1007;var Gi=1008;var Kn=1009,xd=1010,_d=1011,vr=1012,eh=1013,Xi=1014,Pn=1015,Rr=1016,nh=1017,ih=1018,Ns=1020,yd=35902,vd=1021,Md=1022,yn=1023,bd=1024,Sd=1025,Cs=1026,Fs=1027,sh=1028,rh=1029,Ed=1030,oh=1031;var ah=1033,Lo=33776,Do=33777,Uo=33778,No=33779,zl=35840,Hl=35841,Vl=35842,Gl=35843,Wl=36196,Xl=37492,Yl=37496,ql=37808,$l=37809,Zl=37810,Jl=37811,Kl=37812,Ql=37813,jl=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,Fo=36492,ac=36494,lc=36495,wd=36283,cc=36284,hc=36285,uc=36286;var Oo=2300,dc=2301,Za=2302,ou=2400,au=2401,lu=2402;var Kp=3200,Qp=3201;var lh=0,jp=1,mi="",de="srgb",Hs="srgb-linear",ma="linear",le="srgb";var ls=7680;var cu=519,tm=512,em=513,nm=514,Td=515,im=516,sm=517,rm=518,om=519,fc=35044,Ad=35048;var hu="300 es",$n=2e3,ko=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,pr=Math.PI/180,Mr=180/Math.PI;function Zn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function ch(n,t){return(n%t+t)%t}function am(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function lm(n,t,e){return n!==t?(e-n)/(t-n):0}function mr(n,t,e){return(1-e)*n+e*t}function cm(n,t,e,i){return mr(n,t,1-Math.exp(-e*i))}function hm(n,t=1){return t-Math.abs(ch(n,t*2)-t)}function um(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function dm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function pm(n,t){return n+Math.random()*(t-n)}function mm(n){return n*(.5-Math.random())}function gm(n){n!==void 0&&(uu=n);let t=uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xm(n){return n*pr}function _m(n){return n*Mr}function ym(n){return(n&n-1)===0&&n!==0}function vm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),c=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*u,l*d,a*h);break;case"YZY":n.set(l*d,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*d,a*c,a*h);break;case"XZX":n.set(a*c,l*g,l*f,a*h);break;case"YXY":n.set(l*f,a*c,l*g,a*h);break;case"ZYZ":n.set(l*g,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Le={DEG2RAD:pr,RAD2DEG:Mr,generateUUID:Zn,clamp:Ne,euclideanModulo:ch,mapLinear:am,inverseLerp:lm,lerp:mr,damp:cm,pingpong:hm,smoothstep:um,smootherstep:dm,randInt:fm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:xm,radToDeg:_m,isPowerOfTwo:ym,ceilPowerOfTwo:vm,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:bm,normalize:re,denormalize:_n},ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],x=s[3],m=s[6],S=s[1],T=s[4],y=s[7],L=s[2],R=s[5],C=s[8];return r[0]=o*_+a*S+l*L,r[3]=o*x+a*T+l*R,r[6]=o*m+a*y+l*C,r[1]=h*_+c*S+u*L,r[4]=h*x+c*T+u*R,r[7]=h*m+c*y+u*C,r[2]=d*_+f*S+g*L,r[5]=d*x+f*T+g*R,r[8]=d*m+f*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*h-c*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-h*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ja.makeScale(t,e)),this}rotate(t){return this.premultiply(Ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new Ft;function Rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sm(){let n=Bo("canvas");return n.style.display="block",n}var du={};function dr(n){n in du||(du[n]=!0,console.warn(n))}function Em(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function wm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(n.r=Jn(n.r),n.g=Jn(n.g),n.b=Jn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(n.r=Is(n.r),n.g=Is(n.g),n.b=Is(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mi?ma:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fu=[.64,.33,.3,.6,.15,.06],pu=[.2126,.7152,.0722],mu=[.3127,.329],gu=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Hs]:{primaries:fu,whitePoint:mu,transfer:ma,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:pu,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:fu,whitePoint:mu,transfer:le,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:pu,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var cs,pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=Bo("canvas")),cs.width=t.width,cs.height=t.height;let i=cs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Jn(e[i]/255)*255):e[i]=Jn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rm=0,Ye=class n extends vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=In,o=Gi,a=yn,l=Kn,h=n.DEFAULT_ANISOTROPY,c=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Zn(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=gd;Ye.DEFAULT_ANISOTROPY=1;var be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+x)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(h+1)/2,y=(f+1)/2,L=(m+1)/2,R=(c+d)/4,C=(u+_)/4,E=(g+x)/4;return T>y&&T>L?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=R/i,r=C/i):y>L?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=E/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=E/r),this.set(i,s,r,e),this}let S=Math.sqrt((x-g)*(x-g)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(u-_)/S,this.z=(d-c)/S,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends vi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ye(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends mc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ho=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||h!==f||c!==g){let x=1-a,m=l*d+h*f+c*g+u*_,S=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let L=Math.sqrt(T),R=Math.atan2(L,m*S);x=Math.sin(x*R)/L,a=Math.sin(a*R)/L}let y=a*S;if(l=l*x+d*y,h=h*x+f*y,c=c*x+g*y,u=u*x+_*y,x===1-a){let L=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=L,h*=L,c*=L,u*=L}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-a*f,t[e+2]=h*g+c*f+a*d-l*u,t[e+3]=c*g-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new P,_u=new Mi,jn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),so.subVectors(this.max,nr),hs.subVectors(t.a,nr),us.subVectors(t.b,nr),ds.subVectors(t.c,nr),ci.subVectors(us,hs),hi.subVectors(ds,us),Di.subVectors(hs,ds);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Di.z,Di.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Di.z,0,-Di.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Di.y,Di.x,0];return!ja(e,hs,us,ds,so)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,hs,us,ds,so))?!1:(ro.crossVectors(ci,hi),e=[ro.x,ro.y,ro.z],ja(e,hs,us,ds,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,io=new jn,hs=new P,us=new P,ds=new P,ci=new P,hi=new P,Di=new P,nr=new P,so=new P,ro=new P,Ui=new P;function ja(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ui.fromArray(n,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),h=e.dot(Ui),c=i.dot(Ui);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Cm=new jn,ir=new P,tl=new P,bi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Cm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(tl)),this.expandByPoint(ir.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new P,el=new P,oo=new P,ui=new P,nl=new P,ao=new P,il=new P,br=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){el.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(el);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=ui.dot(this.direction),l=-ui.dot(oo),h=ui.lengthSq(),c=Math.abs(1-o*o),u,d,f,g;if(c>0)if(u=o*l-a,d=o*a-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let _=1/c;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(el).addScaledVector(oo,d),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,i,s,r){nl.subVectors(e,t),ao.subVectors(i,t),il.crossVectors(nl,ao);let o=this.direction.dot(il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);let l=a*this.direction.dot(ao.crossVectors(ui,ao));if(l<0)return null;let h=a*this.direction.dot(nl.cross(ui));if(h<0||l+h>o)return null;let c=-a*ui.dot(il);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class n{constructor(t,e,i,s,r,o,a,l,h,c,u,d,f,g,_,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,u,d,f,g,_,x)}set(t,e,i,s,r,o,a,l,h,c,u,d,f,g,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,g=a*c,_=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-_*h,e[9]=-a*l,e[2]=_-d*h,e[6]=g+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,g=h*c,_=h*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,g=h*c,_=h*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*c,e[9]=_-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,g=a*c,_=a*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+_,e[1]=l*u,e[5]=_*h+d,e[9]=f*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,g=a*l,_=a*h;e[0]=l*c,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*h,g=a*l,_=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+_,e[5]=o*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Im,t,Pm)}lookAt(t,e,i){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),di.crossVectors(i,Ke),di.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),di.crossVectors(i,Ke)),di.normalize(),lo.crossVectors(Ke,di),s[0]=di.x,s[4]=lo.x,s[8]=Ke.x,s[1]=di.y,s[5]=lo.y,s[9]=Ke.y,s[2]=di.z,s[6]=lo.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],x=i[10],m=i[14],S=i[3],T=i[7],y=i[11],L=i[15],R=s[0],C=s[4],E=s[8],M=s[12],v=s[1],I=s[5],k=s[9],O=s[13],G=s[2],$=s[6],W=s[10],j=s[14],z=s[3],tt=s[7],at=s[11],_t=s[15];return r[0]=o*R+a*v+l*G+h*z,r[4]=o*C+a*I+l*$+h*tt,r[8]=o*E+a*k+l*W+h*at,r[12]=o*M+a*O+l*j+h*_t,r[1]=c*R+u*v+d*G+f*z,r[5]=c*C+u*I+d*$+f*tt,r[9]=c*E+u*k+d*W+f*at,r[13]=c*M+u*O+d*j+f*_t,r[2]=g*R+_*v+x*G+m*z,r[6]=g*C+_*I+x*$+m*tt,r[10]=g*E+_*k+x*W+m*at,r[14]=g*M+_*O+x*j+m*_t,r[3]=S*R+T*v+y*G+L*z,r[7]=S*C+T*I+y*$+L*tt,r[11]=S*E+T*k+y*W+L*at,r[15]=S*M+T*O+y*j+L*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],x=t[11],m=t[15];return g*(+r*l*u-s*h*u-r*a*d+i*h*d+s*a*f-i*l*f)+_*(+e*l*f-e*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+x*(+e*h*u-e*a*f-r*o*u+i*o*f+r*a*c-i*h*c)+m*(-s*a*c-e*l*u+e*a*d+s*o*u-i*o*d+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],x=t[14],m=t[15],S=u*x*h-_*d*h+_*l*f-a*x*f-u*l*m+a*d*m,T=g*d*h-c*x*h-g*l*f+o*x*f+c*l*m-o*d*m,y=c*_*h-g*u*h+g*a*f-o*_*f-c*a*m+o*u*m,L=g*u*l-c*_*l-g*a*d+o*_*d+c*a*x-o*u*x,R=e*S+i*T+s*y+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=S*C,t[1]=(_*d*r-u*x*r-_*s*f+i*x*f+u*s*m-i*d*m)*C,t[2]=(a*x*r-_*l*r+_*s*h-i*x*h-a*s*m+i*l*m)*C,t[3]=(u*l*r-a*d*r-u*s*h+i*d*h+a*s*f-i*l*f)*C,t[4]=T*C,t[5]=(c*x*r-g*d*r+g*s*f-e*x*f-c*s*m+e*d*m)*C,t[6]=(g*l*r-o*x*r-g*s*h+e*x*h+o*s*m-e*l*m)*C,t[7]=(o*d*r-c*l*r+c*s*h-e*d*h-o*s*f+e*l*f)*C,t[8]=y*C,t[9]=(g*u*r-c*_*r-g*i*f+e*_*f+c*i*m-e*u*m)*C,t[10]=(o*_*r-g*a*r+g*i*h-e*_*h-o*i*m+e*a*m)*C,t[11]=(c*a*r-o*u*r-c*i*h+e*u*h+o*i*f-e*a*f)*C,t[12]=L*C,t[13]=(c*_*s-g*u*s+g*i*d-e*_*d-c*i*x+e*u*x)*C,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*x-e*a*x)*C,t[15]=(o*u*s-c*a*s+c*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,g=r*u,_=o*c,x=o*u,m=a*u,S=l*h,T=l*c,y=l*u,L=i.x,R=i.y,C=i.z;return s[0]=(1-(_+m))*L,s[1]=(f+y)*L,s[2]=(g-T)*L,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+m))*R,s[6]=(x+S)*R,s[7]=0,s[8]=(g+T)*C,s[9]=(x-S)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);let h=1/r,c=1/o,u=1/a;return mn.elements[0]*=h,mn.elements[1]*=h,mn.elements[2]*=h,mn.elements[4]*=c,mn.elements[5]*=c,mn.elements[6]*=c,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=$n){let l=this.elements,h=2*r/(e-t),c=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===$n)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ko)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=$n){let l=this.elements,h=1/(e-t),c=1/(i-s),u=1/(o-r),d=(e+t)*h,f=(i+s)*c,g,_;if(a===$n)g=(o+r)*u,_=-2*u;else if(a===ko)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fs=new P,mn=new ce,Im=new P(0,0,0),Pm=new P(1,1,1),di=new P,lo=new P,Ke=new P,yu=new ce,vu=new Mi,vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lm=0,Mu=new P,ps=new Mi,Wn=new ce,co=new P,sr=new P,Dm=new P,Um=new Mi,bu=new P(1,0,0),Su=new P(0,1,0),Eu=new P(0,0,1),wu={type:"added"},Nm={type:"removed"},ms={type:"childadded",child:null},sl={type:"childremoved",child:null},Ce=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new vn,i=new Mi,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ft}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(sr,co,this.up):Wn.lookAt(co,sr,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(Wn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wu),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nm),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wu),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new P(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new P,Xn=new P,rl=new P,Yn=new P,gs=new P,xs=new P,Tu=new P,ol=new P,al=new P,ll=new P,cl=new be,hl=new be,ul=new be,gi=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gn.subVectors(s,e),Xn.subVectors(i,e),rl.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(Xn),l=gn.dot(rl),h=Xn.dot(Xn),c=Xn.dot(rl),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,g=(o*c-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,i),ul.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cl,r.x),o.addScaledVector(hl,r.y),o.addScaledVector(ul,r.z),o}static isFrontFacing(t,e,i,s){return gn.subVectors(i,e),Xn.subVectors(t,e),gn.cross(Xn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),gn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;gs.subVectors(s,i),xs.subVectors(r,i),ol.subVectors(t,i);let l=gs.dot(ol),h=xs.dot(ol);if(l<=0&&h<=0)return e.copy(i);al.subVectors(t,s);let c=gs.dot(al),u=xs.dot(al);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(gs,o);ll.subVectors(t,r);let f=gs.dot(ll),g=xs.dot(ll);if(g>=0&&f<=g)return e.copy(r);let _=f*h-l*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(i).addScaledVector(xs,a);let x=c*g-f*u;if(x<=0&&u-c>=0&&f-g>=0)return Tu.subVectors(r,s),a=(u-c)/(u-c+(f-g)),e.copy(s).addScaledVector(Tu,a);let m=1/(x+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(gs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function dl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Jt.workingColorSpace){if(t=ch(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=dl(o,r,t+1/3),this.g=dl(o,r,t),this.b=dl(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return Jt.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ne(ze.r*255,0,255))*65536+Math.round(Ne(ze.g*255,0,255))*256+Math.round(Ne(ze.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=de){Jt.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==de?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(ho);let i=mr(fi.h,ho.h,e),s=mr(fi.s,ho.s,e),r=mr(fi.l,ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Ot;Ot.NAMES=Cd;var Fm=0,Ln=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Zn(),this.name="",this.blending=Rs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Cl,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rl&&(i.blendSrc=this.blendSrc),this.blendDst!==Cl&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fe=class extends Ln{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new P,uo=new ct,Xe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}};var Vo=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Go=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Om=0,an=new ce,fl=new Ce,_s=new P,Qe=new jn,rr=new jn,Ue=new P,jt=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?Go:Vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,i){return an.makeTranslation(t,e,i),this.applyMatrix4(an),this}scale(t,e,i){return an.makeScale(t,e,i),this.applyMatrix4(an),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(Qe.min,rr.min),Qe.expandByPoint(Ue),Ue.addVectors(Qe.max,rr.max),Qe.expandByPoint(Ue)):(Qe.expandByPoint(rr.min),Qe.expandByPoint(rr.max))}Qe.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Ue.fromBufferAttribute(a,h),l&&(_s.fromBufferAttribute(t,h),Ue.add(_s)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new P,l[E]=new P;let h=new P,c=new P,u=new P,d=new ct,f=new ct,g=new ct,_=new P,x=new P;function m(E,M,v){h.fromBufferAttribute(i,E),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),x.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(I),a[E].add(_),a[M].add(_),a[v].add(_),l[E].add(x),l[M].add(x),l[v].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,M=S.length;E<M;++E){let v=S[E],I=v.start,k=v.count;for(let O=I,G=I+k;O<G;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let T=new P,y=new P,L=new P,R=new P;function C(E){L.fromBufferAttribute(s,E),R.copy(L);let M=a[E];T.copy(M),T.sub(L.multiplyScalar(L.dot(M))).normalize(),y.crossVectors(R,M);let I=y.dot(l[E])<0?-1:1;o.setXYZW(E,T.x,T.y,T.z,I)}for(let E=0,M=S.length;E<M;++E){let v=S[E],I=v.start,k=v.count;for(let O=I,G=I+k;O<G;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,h=new P,c=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,x),a.add(c),l.add(c),h.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let m=0;m<c;m++)d[g++]=h[f++]}return new Xe(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new ce,Ni=new br,fo=new bi,Ru=new P,po=new P,mo=new P,go=new P,pl=new P,xo=new P,Cu=new P,_o=new P,It=class extends Ce{constructor(t=new jt,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(pl.fromBufferAttribute(u,t),o?xo.addScaledVector(pl,c):xo.addScaledVector(pl.sub(e),c))}e.add(xo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(fo.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(fo,Ru)===null||Ni.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Au.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(Au),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let x=d[g],m=o[x.materialIndex],S=Math.max(x.start,f.start),T=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,L=T;y<L;y+=3){let R=a.getX(y),C=a.getX(y+1),E=a.getX(y+2);s=yo(this,m,t,i,h,c,u,R,C,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let x=g,m=_;x<m;x+=3){let S=a.getX(x),T=a.getX(x+1),y=a.getX(x+2);s=yo(this,o,t,i,h,c,u,S,T,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let x=d[g],m=o[x.materialIndex],S=Math.max(x.start,f.start),T=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,L=T;y<L;y+=3){let R=y,C=y+1,E=y+2;s=yo(this,m,t,i,h,c,u,R,C,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let x=g,m=_;x<m;x+=3){let S=x,T=x+1,y=x+2;s=yo(this,o,t,i,h,c,u,S,T,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function km(n,t,e,i,s,r,o,a){let l;if(t.side===We?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===yi,a),l===null)return null;_o.copy(a),_o.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(_o);return h<e.near||h>e.far?null:{distance:h,point:_o.clone(),object:n}}function yo(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,po),n.getVertexPosition(l,mo),n.getVertexPosition(h,go);let c=km(n,t,e,i,po,mo,go,Cu);if(c){let u=new P;gi.getBarycoord(Cu,po,mo,go,u),s&&(c.uv=gi.getInterpolatedAttribute(s,a,l,h,u,new ct)),r&&(c.uv1=gi.getInterpolatedAttribute(r,a,l,h,u,new ct)),o&&(c.normal=gi.getInterpolatedAttribute(o,a,l,h,u,new P),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new P,materialIndex:0};gi.getNormal(po,mo,go,d.normal),c.face=d,c.barycoord=u}return c}var Yi=class n extends jt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(u,2));function g(_,x,m,S,T,y,L,R,C,E,M){let v=y/C,I=L/E,k=y/2,O=L/2,G=R/2,$=C+1,W=E+1,j=0,z=0,tt=new P;for(let at=0;at<W;at++){let _t=at*I-O;for(let Dt=0;Dt<$;Dt++){let Gt=Dt*v-k;tt[_]=Gt*S,tt[x]=_t*T,tt[m]=G,h.push(tt.x,tt.y,tt.z),tt[_]=0,tt[x]=0,tt[m]=R>0?1:-1,c.push(tt.x,tt.y,tt.z),u.push(Dt/C),u.push(1-at/E),j+=1}}for(let at=0;at<E;at++)for(let _t=0;_t<C;_t++){let Dt=d+_t+$*at,Gt=d+_t+$*(at+1),Y=d+(_t+1)+$*(at+1),nt=d+(_t+1)+$*at;l.push(Dt,Gt,nt),l.push(Gt,Y,nt),z+=6}a.addGroup(f,z,M),f+=z,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ve(n){let t={};for(let e=0;e<n.length;e++){let i=Os(n[e]);for(let s in i)t[s]=i[s]}return t}function Bm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Id(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var zm={clone:Os,merge:Ve},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ln{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Wo=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new P,Iu=new ct,Pu=new ct,je=class extends Wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ys=-90,vs=1,xc=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(ys,vs,t,e);s.layers=this.layers,this.add(s);let r=new je(ys,vs,t,e);r.layers=this.layers,this.add(r);let o=new je(ys,vs,t,e);o.layers=this.layers,this.add(o);let a=new je(ys,vs,t,e);a.layers=this.layers,this.add(a);let l=new je(ys,vs,t,e);l.layers=this.layers,this.add(l);let h=new je(ys,vs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Xo=class extends Ye{constructor(t,e,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_c=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:xi});r.uniforms.tEquirect.value=e;let o=new It(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=In),new xc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ml=new P,Gm=new P,Wm=new Ft,xn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ml.subVectors(i,e).cross(Gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ml),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wm.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new bi,vo=new P,Er=class{constructor(t=new xn,e=new xn,i=new xn,s=new xn,r=new xn,o=new xn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],x=s[11],m=s[12],S=s[13],T=s[14],y=s[15];if(i[0].setComponents(l-r,d-h,x-f,y-m).normalize(),i[1].setComponents(l+r,d+h,x+f,y+m).normalize(),i[2].setComponents(l+o,d+c,x+g,y+S).normalize(),i[3].setComponents(l-o,d-c,x-g,y-S).normalize(),i[4].setComponents(l-a,d-u,x-_,y-T).normalize(),e===$n)i[5].setComponents(l+a,d+u,x+_,y+T).normalize();else if(e===ko)i[5].setComponents(a,u,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Xm(n){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){let c=l.array,u=l.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Te=class n extends jt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,f=[],g=[],_=[],x=[];for(let m=0;m<c;m++){let S=m*d-o;for(let T=0;T<h;T++){let y=T*u-r;g.push(y,-S,0),_.push(0,0,1),x.push(T/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let T=S+h*m,y=S+h*(m+1),L=S+1+h*(m+1),R=S+1+h*m;f.push(T,y,R),f.push(y,L,R)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,W0=`struct PhysicalMaterial {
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
}`,X0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,_x=`#define TOON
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
}`,yx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Ym,alphahash_pars_fragment:qm,alphamap_fragment:$m,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:Km,aomap_fragment:Qm,aomap_pars_fragment:jm,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:o0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:f0,color_vertex:p0,common:m0,cube_uv_reflection_fragment:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:v0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:E0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:k0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:I0,fog_fragment:P0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:U0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:F0,lights_pars_begin:O0,lights_toon_fragment:B0,lights_toon_pars_fragment:z0,lights_phong_fragment:H0,lights_phong_pars_fragment:V0,lights_physical_fragment:G0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:Y0,lights_fragment_end:q0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:K0,map_fragment:Q0,map_pars_fragment:j0,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:dg,normal_vertex:fg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:_g,opaque_fragment:yg,packing:vg,premultiplied_alpha_fragment:Mg,project_vertex:bg,dithering_fragment:Sg,dithering_pars_fragment:Eg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Lg,skinning_vertex:Dg,skinnormal_vertex:Ug,specularmap_fragment:Ng,specularmap_pars_fragment:Fg,tonemapping_fragment:Og,tonemapping_pars_fragment:kg,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:Hg,uv_pars_vertex:Vg,uv_vertex:Gg,worldpos_vertex:Wg,background_vert:Xg,background_frag:Yg,backgroundCube_vert:qg,backgroundCube_frag:$g,cube_vert:Zg,cube_frag:Jg,depth_vert:Kg,depth_frag:Qg,distanceRGBA_vert:jg,distanceRGBA_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:_x,points_vert:yx,points_frag:vx,shadow_vert:Mx,shadow_frag:bx,sprite_vert:Sx,sprite_frag:Ex},st={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Cn={basic:{uniforms:Ve([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ve([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ve([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ve([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ve([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ve([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ve([st.points,st.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ve([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ve([st.common,st.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ve([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ve([st.sprite,st.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Ve([st.common,st.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Ve([st.lights,st.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Cn.physical={uniforms:Ve([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Mo={r:0,b:0,g:0},Oi=new vn,wx=new ce;function Tx(n,t,e,i,s,r,o){let a=new Ot(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function g(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?e:t).get(T)),T}function _(S){let T=!1,y=g(S);y===null?m(a,l):y&&y.isColor&&(m(y,1),T=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,T){let y=g(T);y&&(y.isCubeTexture||y.mapping===pa)?(c===void 0&&(c=new It(new Yi(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Os(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Oi.copy(T.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(Oi)),c.material.toneMapped=Jt.getTransfer(y.colorSpace)!==le,(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new It(new Te(2,2),new Dn({name:"BackgroundMaterial",uniforms:Os(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=Jt.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,T){S.getRGB(Mo,Id(n)),i.buffers.color.setClear(Mo.r,Mo.g,Mo.b,T,o)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),l=T,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:_,addToRenderList:x}}function Ax(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,I,k,O,G){let $=!1,W=u(O,k,I);r!==W&&(r=W,h(r.object)),$=f(v,O,k,G),$&&g(v,O,k,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(v,I,k,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function h(v){return n.bindVertexArray(v)}function c(v){return n.deleteVertexArray(v)}function u(v,I,k){let O=k.wireframe===!0,G=i[v.id];G===void 0&&(G={},i[v.id]=G);let $=G[I.id];$===void 0&&($={},G[I.id]=$);let W=$[O];return W===void 0&&(W=d(l()),$[O]=W),W}function d(v){let I=[],k=[],O=[];for(let G=0;G<e;G++)I[G]=0,k[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,I,k,O){let G=r.attributes,$=I.attributes,W=0,j=k.getAttributes();for(let z in j)if(j[z].location>=0){let at=G[z],_t=$[z];if(_t===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(_t=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(_t=v.instanceColor)),at===void 0||at.attribute!==_t||_t&&at.data!==_t.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(v,I,k,O){let G={},$=I.attributes,W=0,j=k.getAttributes();for(let z in j)if(j[z].location>=0){let at=$[z];at===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(at=v.instanceColor));let _t={};_t.attribute=at,at&&at.data&&(_t.data=at.data),G[z]=_t,W++}r.attributes=G,r.attributesNum=W,r.index=O}function _(){let v=r.newAttributes;for(let I=0,k=v.length;I<k;I++)v[I]=0}function x(v){m(v,0)}function m(v,I){let k=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;k[v]=1,O[v]===0&&(n.enableVertexAttribArray(v),O[v]=1),G[v]!==I&&(n.vertexAttribDivisor(v,I),G[v]=I)}function S(){let v=r.newAttributes,I=r.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==v[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function T(v,I,k,O,G,$,W){W===!0?n.vertexAttribIPointer(v,I,k,G,$):n.vertexAttribPointer(v,I,k,O,G,$)}function y(v,I,k,O){_();let G=O.attributes,$=k.getAttributes(),W=I.defaultAttributeValues;for(let j in $){let z=$[j];if(z.location>=0){let tt=G[j];if(tt===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor)),tt!==void 0){let at=tt.normalized,_t=tt.itemSize,Dt=t.get(tt);if(Dt===void 0)continue;let Gt=Dt.buffer,Y=Dt.type,nt=Dt.bytesPerElement,pt=Y===n.INT||Y===n.UNSIGNED_INT||tt.gpuType===eh;if(tt.isInterleavedBufferAttribute){let ot=tt.data,Rt=ot.stride,Lt=tt.offset;if(ot.isInstancedInterleavedBuffer){for(let Ht=0;Ht<z.locationSize;Ht++)m(z.location+Ht,ot.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ht=0;Ht<z.locationSize;Ht++)x(z.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Gt);for(let Ht=0;Ht<z.locationSize;Ht++)T(z.location+Ht,_t/z.locationSize,Y,at,Rt*nt,(Lt+_t/z.locationSize*Ht)*nt,pt)}else{if(tt.isInstancedBufferAttribute){for(let ot=0;ot<z.locationSize;ot++)m(z.location+ot,tt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ot=0;ot<z.locationSize;ot++)x(z.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Gt);for(let ot=0;ot<z.locationSize;ot++)T(z.location+ot,_t/z.locationSize,Y,at,_t*nt,_t/z.locationSize*ot*nt,pt)}}else if(W!==void 0){let at=W[j];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(z.location,at);break;case 3:n.vertexAttrib3fv(z.location,at);break;case 4:n.vertexAttrib4fv(z.location,at);break;default:n.vertexAttrib1fv(z.location,at)}}}}S()}function L(){E();for(let v in i){let I=i[v];for(let k in I){let O=I[k];for(let G in O)c(O[G].object),delete O[G];delete I[k]}delete i[v]}}function R(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let k in I){let O=I[k];for(let G in O)c(O[G].object),delete O[G];delete I[k]}delete i[v.id]}function C(v){for(let I in i){let k=i[I];if(k[v.id]===void 0)continue;let O=k[v.id];for(let G in O)c(O[G].object),delete O[G];delete k[v.id]}}function E(){M(),o=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:x,disableUnusedAttributes:S}}function Rx(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,u){u!==0&&(n.drawArraysInstanced(i,h,c,u),e.update(c,i,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,i,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)o(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==yn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let E=C===Rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pn&&!E)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function Ix(n){let t=this,e=null,i=0,s=!1,r=!1,o=new xn,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!x)r?c(null):h();else{let S=r?0:i,T=S*4,y=m.clippingState||null;l.value=y,y=c(g,d,T,f);for(let L=0;L!==T;++L)y[L]=e[L];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let m=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let T=0,y=f;T!==_;++T,y+=4)o.copy(u[T]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Px(n){let t=new WeakMap;function e(o,a){return a===Ol?o.mapping=Ds:a===kl&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===kl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new _c(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ks=class extends Wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},As=4,Lu=[.125,.215,.35,.446,.526,.582],Hi=20,gl=new ks,Du=new Ot,xl=null,_l=0,yl=0,vl=!1,Bi=(1+Math.sqrt(5))/2,Ms=1/Bi,Uu=[new P(-Bi,Ms,0),new P(Bi,Ms,0),new P(-Ms,0,Bi),new P(Ms,0,Bi),new P(0,Bi,-Ms),new P(0,Bi,Ms),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){xl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xl,_l,yl),this._renderer.xr.enabled=vl,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:Rr,format:yn,colorSpace:Hs,depthBuffer:!1},s=Nu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lx(r)),this._blurMaterial=Dx(r,t,e)}return s}_compileMaterial(t){let e=new It(this._lodPlanes[0],t);this._renderer.compile(e,gl)}_sceneToCubeUV(t,e,i,s){let a=new je(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Du),c.toneMapping=_i,c.autoClear=!1;let f=new fe({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new It(new Yi,f),_=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,_=!0):(f.color.copy(Du),_=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let T=this._cubeSize;bo(s,S*T,m>2?T:0,T,T),c.setRenderTarget(s),_&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,gl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uu[(s-r-1)%Uu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new It(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),_=r/g,x=isFinite(r)?1+Math.floor(c*_):Hi;x>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Hi}`);let m=[],S=0;for(let C=0;C<Hi;++C){let E=C/_,M=Math.exp(-E*E/2);m.push(M),C===0?S+=M:C<x&&(S+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/S;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;let y=this._sizeLods[s],L=3*y*(s>T-As?s-T+As:0),R=4*(this._cubeSize-y);bo(e,L,R,3*y,2*y),l.setRenderTarget(e),l.render(u,gl)}};function Lx(n){let t=[],e=[],i=[],s=n,r=n-As+1+Lu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-As?l=Lu[o-n+As-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,_=3,x=2,m=1,S=new Float32Array(_*g*f),T=new Float32Array(x*g*f),y=new Float32Array(m*g*f);for(let R=0;R<f;R++){let C=R%3*2/3-1,E=R>2?0:-1,M=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];S.set(M,_*g*R),T.set(d,x*g*R);let v=[R,R,R,R,R,R];y.set(v,m*g*R)}let L=new jt;L.setAttribute("position",new Xe(S,_)),L.setAttribute("uv",new Xe(T,x)),L.setAttribute("faceIndex",new Xe(y,m)),t.push(L),s>As&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nu(n,t,e){let i=new Qn(n,t,e);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dx(n,t,e){let i=new Float32Array(Hi),s=new P(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hh(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Fu(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ou(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function Ux(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Ol||l===kl,c=l===Ds||l===Us;if(h||c){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Yo(n)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new Yo(n)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Nx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fx(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let x=0,m=_.length;x<m;x++)t.remove(_[x])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let x=0,m=_.length;x<m;x++)t.update(_[x],n.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let T=0,y=S.length;T<y;T+=3){let L=S[T+0],R=S[T+1],C=S[T+2];d.push(L,R,R,C,C,L)}}else if(g!==void 0){let S=g.array;_=g.version;for(let T=0,y=S.length/3-1;T<y;T+=3){let L=T+0,R=T+1,C=T+2;d.push(L,R,R,C,C,L)}}else return;let x=new(Rd(d)?Go:Vo)(d,1);x.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Ox(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function h(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let x=0;for(let m=0;m<g;m++)x+=f[m];e.update(x,i,1)}function u(d,f,g,_){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)h(d[m]/o,f[m],_[m]);else{x.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*_[S];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function kx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bx(n,t,e){let i=new WeakMap,s=new be;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let y=a.attributes.position.count*T,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*L*4*u),C=new Ho(R,y,L,u);C.type=Pn,C.needsUpdate=!0;let E=T*4;for(let v=0;v<u;v++){let I=x[v],k=m[v],O=S[v],G=y*L*4*v;for(let $=0;$<I.count;$++){let W=$*E;f===!0&&(s.fromBufferAttribute(I,$),R[G+W+0]=s.x,R[G+W+1]=s.y,R[G+W+2]=s.z,R[G+W+3]=0),g===!0&&(s.fromBufferAttribute(k,$),R[G+W+4]=s.x,R[G+W+5]=s.y,R[G+W+6]=s.z,R[G+W+7]=0),_===!0&&(s.fromBufferAttribute(O,$),R[G+W+8]=s.x,R[G+W+9]=s.y,R[G+W+10]=s.z,R[G+W+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new ct(y,L)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function zx(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var qo=class extends Ye{constructor(t,e,i,s,r,o,a,l,h,c=Cs){if(c!==Cs&&c!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Cs&&(i=Xi),i===void 0&&c===Fs&&(i=Ns),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ld=new Ye,ku=new qo(1,1),Dd=new Ho,Ud=new gc,Nd=new Xo,Bu=[],zu=[],Hu=new Float32Array(16),Vu=new Float32Array(9),Gu=new Float32Array(4);function Vs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ga(n,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Hx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function Xx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;Gu.set(i),n.uniformMatrix2fv(this.addr,!1,Gu),Pe(e,i)}}function Yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;Vu.set(i),n.uniformMatrix3fv(this.addr,!1,Vu),Pe(e,i)}}function qx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;Hu.set(i),n.uniformMatrix4fv(this.addr,!1,Hu),Pe(e,i)}}function $x(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function Qx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function n_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ku.compareFunction=Td,r=ku):r=Ld,e.setTexture2D(t||r,s)}function i_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ud,s)}function s_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Nd,s)}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dd,s)}function o_(n){switch(n){case 5126:return Hx;case 35664:return Vx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return Yx;case 35676:return qx;case 5124:case 35670:return $x;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return Qx;case 36294:return jx;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(n,t){n.uniform1fv(this.addr,t)}function l_(n,t){let e=Vs(t,this.size,2);n.uniform2fv(this.addr,e)}function c_(n,t){let e=Vs(t,this.size,3);n.uniform3fv(this.addr,e)}function h_(n,t){let e=Vs(t,this.size,4);n.uniform4fv(this.addr,e)}function u_(n,t){let e=Vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function d_(n,t){let e=Vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f_(n,t){let e=Vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function p_(n,t){n.uniform1iv(this.addr,t)}function m_(n,t){n.uniform2iv(this.addr,t)}function g_(n,t){n.uniform3iv(this.addr,t)}function x_(n,t){n.uniform4iv(this.addr,t)}function __(n,t){n.uniform1uiv(this.addr,t)}function y_(n,t){n.uniform2uiv(this.addr,t)}function v_(n,t){n.uniform3uiv(this.addr,t)}function M_(n,t){n.uniform4uiv(this.addr,t)}function b_(n,t,e){let i=this.cache,s=t.length,r=ga(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ld,r[o])}function S_(n,t,e){let i=this.cache,s=t.length,r=ga(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ud,r[o])}function E_(n,t,e){let i=this.cache,s=t.length,r=ga(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nd,r[o])}function w_(n,t,e){let i=this.cache,s=t.length,r=ga(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dd,r[o])}function T_(n){switch(n){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return y_;case 36295:return v_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return w_}}var yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}},vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T_(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Wu(n,t){n.seq.push(t),n.map[t.id]=t}function A_(n,t,e){let i=n.name,s=i.length;for(Ml.lastIndex=0;;){let r=Ml.exec(i),o=Ml.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Wu(e,h===void 0?new yc(a,n,t):new vc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Mc(a),Wu(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);A_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Xu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var R_=37297,C_=0;function I_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Yu=new Ft;function P_(n){Jt._getMatrix(Yu,Jt.workingColorSpace,n);let t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case ma:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+I_(n.getShaderSource(t),o)}else return s}function L_(n,t){let e=P_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D_(n,t){let e;switch(t){case Gp:e="Linear";break;case Wp:e="Reinhard";break;case Xp:e="Cineon";break;case Yp:e="ACESFilmic";break;case $p:e="AgX";break;case Zp:e="Neutral";break;case qp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new P;function U_(){Jt.getLuminanceCoefficients(So);let n=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function F_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function O_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fr(n){return n!==""}function $u(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(n){return n.replace(k_,z_)}var B_=new Map;function z_(n,t){let e=Bt[t];if(e===void 0){let i=B_.get(t);if(i!==void 0)e=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return bc(e)}var H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(n){return n.replace(H_,V_)}function V_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ku(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function G_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===md?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function W_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function Y_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case Hp:t="ENVMAP_BLENDING_MIX";break;case Vp:t="ENVMAP_BLENDING_ADD";break}return t}function q_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function $_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=G_(e),h=W_(e),c=X_(e),u=Y_(e),d=q_(e),f=N_(e),g=F_(r),_=s.createProgram(),x,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`)):(x=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),m=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Bt.tonemapping_pars_fragment:"",e.toneMapping!==_i?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=bc(o),o=$u(o,e),o=Zu(o,e),a=bc(a),a=$u(a,e),a=Zu(a,e),o=Ju(o),a=Ju(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=S+x+o,y=S+m+a,L=Xu(s,s.VERTEX_SHADER,T),R=Xu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(L).trim(),G=s.getShaderInfoLog(R).trim(),$=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,L,R);else{let j=qu(s,L,"vertex"),z=qu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+j+`
`+z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||G==="")&&(W=!1);W&&(I.diagnostics={runnable:$,programLog:k,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:m}})}s.deleteShader(L),s.deleteShader(R),E=new Ps(s,_),M=O_(s,_)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,R_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=R,this}var Z_=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ec(t),e.set(t,i)),i}},Ec=class{constructor(t){this.id=Z_++,this.code=t,this.usedTimes=0}};function J_(n,t,e,i,s,r,o){let a=new Sr,l=new Sc,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return h.add(M),M===0?"uv":`uv${M}`}function x(M,v,I,k,O){let G=k.fog,$=O.geometry,W=M.isMeshStandardMaterial?k.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),z=j&&j.mapping===pa?j.image.height:null,tt=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let at=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_t=at!==void 0?at.length:0,Dt=0;$.morphAttributes.position!==void 0&&(Dt=1),$.morphAttributes.normal!==void 0&&(Dt=2),$.morphAttributes.color!==void 0&&(Dt=3);let Gt,Y,nt,pt;if(tt){let se=Cn[tt];Gt=se.vertexShader,Y=se.fragmentShader}else Gt=M.vertexShader,Y=M.fragmentShader,l.update(M),nt=l.getVertexShaderID(M),pt=l.getFragmentShaderID(M);let ot=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,Ht=O.isBatchedMesh===!0,ve=!!M.map,$t=!!M.matcap,Ee=!!j,F=!!M.aoMap,rn=!!M.lightMap,Wt=!!M.bumpMap,Xt=!!M.normalMap,Tt=!!M.displacementMap,me=!!M.emissiveMap,wt=!!M.metalnessMap,A=!!M.roughnessMap,b=M.anisotropy>0,B=M.clearcoat>0,J=M.dispersion>0,Q=M.iridescence>0,q=M.sheen>0,bt=M.transmission>0,ht=b&&!!M.anisotropyMap,mt=B&&!!M.clearcoatMap,Zt=B&&!!M.clearcoatNormalMap,et=B&&!!M.clearcoatRoughnessMap,gt=Q&&!!M.iridescenceMap,At=Q&&!!M.iridescenceThicknessMap,Ct=q&&!!M.sheenColorMap,xt=q&&!!M.sheenRoughnessMap,Yt=!!M.specularMap,kt=!!M.specularColorMap,he=!!M.specularIntensityMap,D=bt&&!!M.transmissionMap,lt=bt&&!!M.thicknessMap,X=!!M.gradientMap,K=!!M.alphaMap,ft=M.alphaTest>0,ut=!!M.alphaHash,Ut=!!M.extensions,Me=_i;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Me=n.toneMapping);let ke={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:Gt,fragmentShader:Y,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Hs,alphaToCoverage:!!M.alphaToCoverage,map:ve,matcap:$t,envMap:Ee,envMapMode:Ee&&j.mapping,envMapCubeUVHeight:z,aoMap:F,lightMap:rn,bumpMap:Wt,normalMap:Xt,displacementMap:d&&Tt,emissiveMap:me,normalMapObjectSpace:Xt&&M.normalMapType===jp,normalMapTangentSpace:Xt&&M.normalMapType===lh,metalnessMap:wt,roughnessMap:A,anisotropy:b,anisotropyMap:ht,clearcoat:B,clearcoatMap:mt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:et,dispersion:J,iridescence:Q,iridescenceMap:gt,iridescenceThicknessMap:At,sheen:q,sheenColorMap:Ct,sheenRoughnessMap:xt,specularMap:Yt,specularColorMap:kt,specularIntensityMap:he,transmission:bt,transmissionMap:D,thicknessMap:lt,gradientMap:X,opaque:M.transparent===!1&&M.blending===Rs&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:ft,alphaHash:ut,combine:M.combine,mapUv:ve&&_(M.map.channel),aoMapUv:F&&_(M.aoMap.channel),lightMapUv:rn&&_(M.lightMap.channel),bumpMapUv:Wt&&_(M.bumpMap.channel),normalMapUv:Xt&&_(M.normalMap.channel),displacementMapUv:Tt&&_(M.displacementMap.channel),emissiveMapUv:me&&_(M.emissiveMap.channel),metalnessMapUv:wt&&_(M.metalnessMap.channel),roughnessMapUv:A&&_(M.roughnessMap.channel),anisotropyMapUv:ht&&_(M.anisotropyMap.channel),clearcoatMapUv:mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:At&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(M.sheenRoughnessMap.channel),specularMapUv:Yt&&_(M.specularMap.channel),specularColorMapUv:kt&&_(M.specularColorMap.channel),specularIntensityMapUv:he&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:lt&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Xt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(ve||K),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Dt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:ve&&M.map.isVideoTexture===!0&&Jt.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:me&&M.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Re,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ke.vertexUv1s=h.has(1),ke.vertexUv2s=h.has(2),ke.vertexUv3s=h.has(3),h.clear(),ke}function m(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)v.push(I),v.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(v,M),T(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function T(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let v=g[M.type],I;if(v){let k=Cn[v];I=zm.clone(k.uniforms)}else I=M.uniforms;return I}function L(M,v){let I;for(let k=0,O=c.length;k<O;k++){let G=c[k];if(G.cacheKey===v){I=G,++I.usedTimes;break}}return I===void 0&&(I=new $_(n,v,M,r),c.push(I)),I}function R(M){if(--M.usedTimes===0){let v=c.indexOf(M);c[v]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function E(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:E}}function K_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Q_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Qu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ju(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,x){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:x},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=x),t++,m}function a(u,d,f,g,_,x){let m=o(u,d,f,g,_,x);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,g,_,x){let m=o(u,d,f,g,_,x);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,d){e.length>1&&e.sort(u||Q_),i.length>1&&i.sort(d||Qu),s.length>1&&s.sort(d||Qu)}function c(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function j_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ju,n.set(i,[o])):s>=r.length?(o=new ju,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ty(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ot};break;case"SpotLight":e={position:new P,direction:new P,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ny=0;function iy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function sy(n){let t=new ty,e=ey(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new P);let s=new P,r=new ce,o=new ce;function a(h){let c=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,_=0,x=0,m=0,S=0,T=0,y=0,L=0,R=0,C=0;h.sort(iy);for(let M=0,v=h.length;M<v;M++){let I=h[M],k=I.color,O=I.intensity,G=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=k.r*O,u+=k.g*O,d+=k.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],O);C++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=I.shadow.matrix,S++}i.directional[f]=W,f++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(k).multiplyScalar(O),W.distance=G,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[_]=W;let j=I.shadow;if(I.map&&(i.spotLightMap[L]=I.map,L++,j.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[_]=j.matrix,I.castShadow){let z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=$,y++}_++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(k).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=W,x++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=I.shadow.matrix,T++}i.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[m]=W,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==x||E.hemiLength!==m||E.numDirectionalShadows!==S||E.numPointShadows!==T||E.numSpotShadows!==y||E.numSpotMaps!==L||E.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=x,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=y+L-R,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,E.directionalLength=f,E.pointLength=g,E.spotLength=_,E.rectAreaLength=x,E.hemiLength=m,E.numDirectionalShadows=S,E.numPointShadows=T,E.numSpotShadows=y,E.numSpotMaps=L,E.numLightProbes=C,i.version=ny++)}function l(h,c){let u=0,d=0,f=0,g=0,_=0,x=c.matrixWorldInverse;for(let m=0,S=h.length;m<S;m++){let T=h[m];if(T.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(T.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(T.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(T.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),d++}else if(T.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(x),_++}}}return{setup:a,setupView:l,state:i}}function td(n){let t=new sy(n),e=[],i=[];function s(c){h.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ry(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new td(n),t.set(s,[a])):r>=o.length?(a=new td(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wc=class extends Ln{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tc=class extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`;function ly(n,t,e){let i=new Er,s=new ct,r=new ct,o=new be,a=new wc({depthPacking:Qp}),l=new Tc,h={},c=e.maxTextureSize,u={[yi]:We,[We]:yi,[Re]:Re},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:oy,fragmentShader:ay}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let m=this.type;this.render=function(R,C,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(xi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=m!==qn&&this.type===qn,G=m===qn&&this.type!==qn;for(let $=0,W=R.length;$<W;$++){let j=R[$],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let tt=z.getFrameExtents();if(s.multiply(tt),r.copy(z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y)),z.map===null||O===!0||G===!0){let _t=this.type!==qn?{minFilter:tn,magFilter:tn}:{};z.map!==null&&z.map.dispose(),z.map=new Qn(s.x,s.y,_t),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let at=z.getViewportCount();for(let _t=0;_t<at;_t++){let Dt=z.getViewport(_t);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),k.viewport(o),z.updateMatrices(j,_t),i=z.getFrustum(),y(C,E,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===qn&&S(z,E),z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(M,v,I)};function S(R,C){let E=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Qn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,E,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,E,f,_,null)}function T(R,C,E,M){let v=null,I=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)v=I;else if(v=E.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let k=v.uuid,O=C.uuid,G=h[k];G===void 0&&(G={},h[k]=G);let $=G[O];$===void 0&&($=v.clone(),G[O]=$,C.addEventListener("dispose",L)),v=$}if(v.visible=C.visible,v.wireframe=C.wireframe,M===qn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=n.properties.get(v);k.light=E}return v}function y(R,C,E,M,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===qn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);let O=t.update(R),G=R.material;if(Array.isArray(G)){let $=O.groups;for(let W=0,j=$.length;W<j;W++){let z=$[W],tt=G[z.materialIndex];if(tt&&tt.visible){let at=T(R,tt,M,v);R.onBeforeShadow(n,R,C,E,O,at,z),n.renderBufferDirect(E,null,O,at,R,z),R.onAfterShadow(n,R,C,E,O,at,z)}}}else if(G.visible){let $=T(R,G,M,v);R.onBeforeShadow(n,R,C,E,O,$,null),n.renderBufferDirect(E,null,O,$,R,null),R.onAfterShadow(n,R,C,E,O,$,null)}}let k=R.children;for(let O=0,G=k.length;O<G;O++)y(k[O],C,E,M,v)}function L(R){R.target.removeEventListener("dispose",L);for(let E in h){let M=h[E],v=R.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var cy={[Il]:Pl,[Ll]:Nl,[Dl]:Fl,[Ls]:Ul,[Pl]:Il,[Nl]:Ll,[Fl]:Dl,[Ul]:Ls};function hy(n,t){function e(){let D=!1,lt=new be,X=null,K=new be(0,0,0,0);return{setMask:function(ft){X!==ft&&!D&&(n.colorMask(ft,ft,ft,ft),X=ft)},setLocked:function(ft){D=ft},setClear:function(ft,ut,Ut,Me,ke){ke===!0&&(ft*=Me,ut*=Me,Ut*=Me),lt.set(ft,ut,Ut,Me),K.equals(lt)===!1&&(n.clearColor(ft,ut,Ut,Me),K.copy(lt))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function i(){let D=!1,lt=!1,X=null,K=null,ft=null;return{setReversed:function(ut){if(lt!==ut){let Ut=t.get("EXT_clip_control");lt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let Me=ft;ft=null,this.setClear(Me)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?ot(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(ut){X!==ut&&!D&&(n.depthMask(ut),X=ut)},setFunc:function(ut){if(lt&&(ut=cy[ut]),K!==ut){switch(ut){case Il:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case Ls:n.depthFunc(n.LEQUAL);break;case Dl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case Fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ut}},setLocked:function(ut){D=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),n.clearDepth(ut),ft=ut)},reset:function(){D=!1,X=null,K=null,ft=null,lt=!1}}}function s(){let D=!1,lt=null,X=null,K=null,ft=null,ut=null,Ut=null,Me=null,ke=null;return{setTest:function(se){D||(se?ot(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(se){lt!==se&&!D&&(n.stencilMask(se),lt=se)},setFunc:function(se,dn,zn){(X!==se||K!==dn||ft!==zn)&&(n.stencilFunc(se,dn,zn),X=se,K=dn,ft=zn)},setOp:function(se,dn,zn){(ut!==se||Ut!==dn||Me!==zn)&&(n.stencilOp(se,dn,zn),ut=se,Ut=dn,Me=zn)},setLocked:function(se){D=se},setClear:function(se){ke!==se&&(n.clearStencil(se),ke=se)},reset:function(){D=!1,lt=null,X=null,K=null,ft=null,ut=null,Ut=null,Me=null,ke=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,_=!1,x=null,m=null,S=null,T=null,y=null,L=null,R=null,C=new Ot(0,0,0),E=0,M=!1,v=null,I=null,k=null,O=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=j>=2);let tt=null,at={},_t=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),Gt=new be().fromArray(_t),Y=new be().fromArray(Dt);function nt(D,lt,X,K){let ft=new Uint8Array(4),ut=n.createTexture();n.bindTexture(D,ut),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<X;Ut++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(lt+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ut}let pt={};pt[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),pt[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pt[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Ls),Wt(!1),Xt(iu),ot(n.CULL_FACE),F(xi);function ot(D){c[D]!==!0&&(n.enable(D),c[D]=!0)}function Rt(D){c[D]!==!1&&(n.disable(D),c[D]=!1)}function Lt(D,lt){return u[D]!==lt?(n.bindFramebuffer(D,lt),u[D]=lt,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ht(D,lt){let X=f,K=!1;if(D){X=d.get(lt),X===void 0&&(X=[],d.set(lt,X));let ft=D.textures;if(X.length!==ft.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Ut=ft.length;ut<Ut;ut++)X[ut]=n.COLOR_ATTACHMENT0+ut;X.length=ft.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function ve(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let $t={[zi]:n.FUNC_ADD,[Ep]:n.FUNC_SUBTRACT,[wp]:n.FUNC_REVERSE_SUBTRACT};$t[Tp]=n.MIN,$t[Ap]=n.MAX;let Ee={[Rp]:n.ZERO,[Cp]:n.ONE,[Ip]:n.SRC_COLOR,[Rl]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Lp]:n.DST_ALPHA,[Pp]:n.ONE_MINUS_SRC_COLOR,[Cl]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[Dp]:n.ONE_MINUS_DST_ALPHA,[Op]:n.CONSTANT_COLOR,[kp]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function F(D,lt,X,K,ft,ut,Ut,Me,ke,se){if(D===xi){_===!0&&(Rt(n.BLEND),_=!1);return}if(_===!1&&(ot(n.BLEND),_=!0),D!==Sp){if(D!==x||se!==M){if((m!==zi||y!==zi)&&(n.blendEquation(n.FUNC_ADD),m=zi,y=zi),se)switch(D){case Rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yr:n.blendFunc(n.ONE,n.ONE);break;case su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ru:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,T=null,L=null,R=null,C.set(0,0,0),E=0,x=D,M=se}return}ft=ft||lt,ut=ut||X,Ut=Ut||K,(lt!==m||ft!==y)&&(n.blendEquationSeparate($t[lt],$t[ft]),m=lt,y=ft),(X!==S||K!==T||ut!==L||Ut!==R)&&(n.blendFuncSeparate(Ee[X],Ee[K],Ee[ut],Ee[Ut]),S=X,T=K,L=ut,R=Ut),(Me.equals(C)===!1||ke!==E)&&(n.blendColor(Me.r,Me.g,Me.b,ke),C.copy(Me),E=ke),x=D,M=!1}function rn(D,lt){D.side===Re?Rt(n.CULL_FACE):ot(n.CULL_FACE);let X=D.side===We;lt&&(X=!X),Wt(X),D.blending===Rs&&D.transparent===!1?F(xi):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),me(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function Xt(D){D!==Mp?(ot(n.CULL_FACE),D!==I&&(D===iu?n.cullFace(n.BACK):D===bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),I=D}function Tt(D){D!==k&&(W&&n.lineWidth(D),k=D)}function me(D,lt,X){D?(ot(n.POLYGON_OFFSET_FILL),(O!==lt||G!==X)&&(n.polygonOffset(lt,X),O=lt,G=X)):Rt(n.POLYGON_OFFSET_FILL)}function wt(D){D?ot(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function A(D){D===void 0&&(D=n.TEXTURE0+$-1),tt!==D&&(n.activeTexture(D),tt=D)}function b(D,lt,X){X===void 0&&(tt===null?X=n.TEXTURE0+$-1:X=tt);let K=at[X];K===void 0&&(K={type:void 0,texture:void 0},at[X]=K),(K.type!==D||K.texture!==lt)&&(tt!==X&&(n.activeTexture(X),tt=X),n.bindTexture(D,lt||pt[D]),K.type=D,K.texture=lt)}function B(){let D=at[tt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(D){Gt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Gt.copy(D))}function xt(D){Y.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Yt(D,lt){let X=h.get(lt);X===void 0&&(X=new WeakMap,h.set(lt,X));let K=X.get(D);K===void 0&&(K=n.getUniformBlockIndex(lt,D.name),X.set(D,K))}function kt(D,lt){let K=h.get(lt).get(D);l.get(lt)!==K&&(n.uniformBlockBinding(lt,K,D.__bindingPointIndex),l.set(lt,K))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},tt=null,at={},u={},d=new WeakMap,f=[],g=null,_=!1,x=null,m=null,S=null,T=null,y=null,L=null,R=null,C=new Ot(0,0,0),E=0,M=!1,v=null,I=null,k=null,O=null,G=null,Gt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Rt,bindFramebuffer:Lt,drawBuffers:Ht,useProgram:ve,setBlending:F,setMaterial:rn,setFlipSided:Wt,setCullFace:Xt,setLineWidth:Tt,setPolygonOffset:me,setScissorTest:wt,activeTexture:A,bindTexture:b,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:gt,texImage3D:At,updateUBOMapping:Yt,uniformBlockBinding:kt,texStorage2D:Zt,texStorage3D:et,texSubImage2D:q,texSubImage3D:bt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Ct,viewport:xt,reset:he}}function ed(n,t,e,i){let s=uy(i);switch(e){case vd:return n*t;case bd:return n*t;case Sd:return n*t*2;case sh:return n*t/s.components*s.byteLength;case rh:return n*t/s.components*s.byteLength;case Ed:return n*t*2/s.components*s.byteLength;case oh:return n*t*2/s.components*s.byteLength;case Md:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case ah:return n*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uo:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Gl:return Math.max(n,16)*Math.max(t,8)/4;case zl:case Vl:return Math.max(n,8)*Math.max(t,8)/2;case Wl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fo:case ac:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wd:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uy(n){switch(n){case Kn:case xd:return{byteLength:1,components:1};case vr:case _d:case Rr:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Xi:case eh:case Pn:return{byteLength:4,components:1};case yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function dy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ct,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):Bo("canvas")}function _(A,b,B){let J=1,Q=wt(A);if((Q.width>B||Q.height>B)&&(J=B/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(J*Q.width),bt=Math.floor(J*Q.height);u===void 0&&(u=g(q,bt));let ht=b?g(q,bt):u;return ht.width=q,ht.height=bt,ht.getContext("2d").drawImage(A,0,0,q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+bt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function x(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,b,B,J,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=b;if(b===n.RED&&(B===n.FLOAT&&(q=n.R32F),B===n.HALF_FLOAT&&(q=n.R16F),B===n.UNSIGNED_BYTE&&(q=n.R8)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.R8UI),B===n.UNSIGNED_SHORT&&(q=n.R16UI),B===n.UNSIGNED_INT&&(q=n.R32UI),B===n.BYTE&&(q=n.R8I),B===n.SHORT&&(q=n.R16I),B===n.INT&&(q=n.R32I)),b===n.RG&&(B===n.FLOAT&&(q=n.RG32F),B===n.HALF_FLOAT&&(q=n.RG16F),B===n.UNSIGNED_BYTE&&(q=n.RG8)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RG8UI),B===n.UNSIGNED_SHORT&&(q=n.RG16UI),B===n.UNSIGNED_INT&&(q=n.RG32UI),B===n.BYTE&&(q=n.RG8I),B===n.SHORT&&(q=n.RG16I),B===n.INT&&(q=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RGB8UI),B===n.UNSIGNED_SHORT&&(q=n.RGB16UI),B===n.UNSIGNED_INT&&(q=n.RGB32UI),B===n.BYTE&&(q=n.RGB8I),B===n.SHORT&&(q=n.RGB16I),B===n.INT&&(q=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),B===n.UNSIGNED_INT&&(q=n.RGBA32UI),B===n.BYTE&&(q=n.RGBA8I),B===n.SHORT&&(q=n.RGBA16I),B===n.INT&&(q=n.RGBA32I)),b===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),b===n.RGBA){let bt=Q?ma:Jt.getTransfer(J);B===n.FLOAT&&(q=n.RGBA32F),B===n.HALF_FLOAT&&(q=n.RGBA16F),B===n.UNSIGNED_BYTE&&(q=bt===le?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(A,b){let B;return A?b===null||b===Xi||b===Ns?B=n.DEPTH24_STENCIL8:b===Pn?B=n.DEPTH32F_STENCIL8:b===vr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xi||b===Ns?B=n.DEPTH_COMPONENT24:b===Pn?B=n.DEPTH_COMPONENT32F:b===vr&&(B=n.DEPTH_COMPONENT16),B}function L(A,b){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==tn&&A.minFilter!==In?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function R(A){let b=A.target;b.removeEventListener("dispose",R),E(b),b.isVideoTexture&&c.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),v(b)}function E(A){let b=i.get(A);if(b.__webglInit===void 0)return;let B=A.source,J=d.get(B);if(J){let Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(A),Object.keys(J).length===0&&d.delete(B)}i.remove(A)}function M(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let B=A.source,J=d.get(B);delete J[b.__cacheKey],o.memory.textures--}function v(A){let b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=A.textures;for(let J=0,Q=B.length;J<Q;J++){let q=i.get(B[J]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(B[J])}i.remove(A)}let I=0;function k(){I=0}function O(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function $(A,b){let B=i.get(A);if(A.isVideoTexture&&Tt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,A,b);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function W(A,b){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function j(A,b){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,b);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function z(A,b){let B=i.get(A);if(A.version>0&&B.__version!==A.version){nt(B,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let tt={[Wi]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},at={[tn]:n.NEAREST,[Jp]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[$a]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},_t={[tm]:n.NEVER,[om]:n.ALWAYS,[em]:n.LESS,[Td]:n.LEQUAL,[nm]:n.EQUAL,[rm]:n.GEQUAL,[im]:n.GREATER,[sm]:n.NOTEQUAL};function Dt(A,b){if(b.type===Pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===In||b.magFilter===$a||b.magFilter===no||b.magFilter===Gi||b.minFilter===In||b.minFilter===$a||b.minFilter===no||b.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,tt[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,tt[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,tt[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,at[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==no&&b.minFilter!==Gi||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Gt(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",R));let J=b.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let q=G(b);if(q!==A.__cacheKey){Q[q]===void 0&&(Q[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[q].usedTimes++;let bt=Q[A.__cacheKey];bt!==void 0&&(Q[A.__cacheKey].usedTimes--,bt.usedTimes===0&&M(b)),A.__cacheKey=q,A.__webglTexture=Q[q].texture}return B}function Y(A,b,B){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);let Q=Gt(A,b),q=b.source;e.bindTexture(J,A.__webglTexture,n.TEXTURE0+B);let bt=i.get(q);if(q.version!==bt.__version||Q===!0){e.activeTexture(n.TEXTURE0+B);let ht=Jt.getPrimaries(Jt.workingColorSpace),mt=b.colorSpace===mi?null:Jt.getPrimaries(b.colorSpace),Zt=b.colorSpace===mi||ht===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let et=_(b.image,!1,s.maxTextureSize);et=me(b,et);let gt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),Ct=T(b.internalFormat,gt,At,b.colorSpace,b.isVideoTexture);Dt(J,b);let xt,Yt=b.mipmaps,kt=b.isVideoTexture!==!0,he=bt.__version===void 0||Q===!0,D=q.dataReady,lt=L(b,et);if(b.isDepthTexture)Ct=y(b.format===Fs,b.type),he&&(kt?e.texStorage2D(n.TEXTURE_2D,1,Ct,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,Ct,et.width,et.height,0,gt,At,null));else if(b.isDataTexture)if(Yt.length>0){kt&&he&&e.texStorage2D(n.TEXTURE_2D,lt,Ct,Yt[0].width,Yt[0].height);for(let X=0,K=Yt.length;X<K;X++)xt=Yt[X],kt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,At,xt.data):e.texImage2D(n.TEXTURE_2D,X,Ct,xt.width,xt.height,0,gt,At,xt.data);b.generateMipmaps=!1}else kt?(he&&e.texStorage2D(n.TEXTURE_2D,lt,Ct,et.width,et.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et.width,et.height,gt,At,et.data)):e.texImage2D(n.TEXTURE_2D,0,Ct,et.width,et.height,0,gt,At,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ct,Yt[0].width,Yt[0].height,et.depth);for(let X=0,K=Yt.length;X<K;X++)if(xt=Yt[X],b.format!==yn)if(gt!==null)if(kt){if(D)if(b.layerUpdates.size>0){let ft=ed(xt.width,xt.height,b.format,b.type);for(let ut of b.layerUpdates){let Ut=xt.data.subarray(ut*ft/xt.data.BYTES_PER_ELEMENT,(ut+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ut,xt.width,xt.height,1,gt,Ut)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,et.depth,gt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ct,xt.width,xt.height,et.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,et.depth,gt,At,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Ct,xt.width,xt.height,et.depth,0,gt,At,xt.data)}else{kt&&he&&e.texStorage2D(n.TEXTURE_2D,lt,Ct,Yt[0].width,Yt[0].height);for(let X=0,K=Yt.length;X<K;X++)xt=Yt[X],b.format!==yn?gt!==null?kt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Ct,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,At,xt.data):e.texImage2D(n.TEXTURE_2D,X,Ct,xt.width,xt.height,0,gt,At,xt.data)}else if(b.isDataArrayTexture)if(kt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ct,et.width,et.height,et.depth),D)if(b.layerUpdates.size>0){let X=ed(et.width,et.height,b.format,b.type);for(let K of b.layerUpdates){let ft=et.data.subarray(K*X/et.data.BYTES_PER_ELEMENT,(K+1)*X/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,gt,At,ft)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,At,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,et.width,et.height,et.depth,0,gt,At,et.data);else if(b.isData3DTexture)kt?(he&&e.texStorage3D(n.TEXTURE_3D,lt,Ct,et.width,et.height,et.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,At,et.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,et.width,et.height,et.depth,0,gt,At,et.data);else if(b.isFramebufferTexture){if(he)if(kt)e.texStorage2D(n.TEXTURE_2D,lt,Ct,et.width,et.height);else{let X=et.width,K=et.height;for(let ft=0;ft<lt;ft++)e.texImage2D(n.TEXTURE_2D,ft,Ct,X,K,0,gt,At,null),X>>=1,K>>=1}}else if(Yt.length>0){if(kt&&he){let X=wt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,lt,Ct,X.width,X.height)}for(let X=0,K=Yt.length;X<K;X++)xt=Yt[X],kt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,gt,At,xt):e.texImage2D(n.TEXTURE_2D,X,Ct,gt,At,xt);b.generateMipmaps=!1}else if(kt){if(he){let X=wt(et);e.texStorage2D(n.TEXTURE_2D,lt,Ct,X.width,X.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,At,et)}else e.texImage2D(n.TEXTURE_2D,0,Ct,gt,At,et);x(b)&&m(J),bt.__version=q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function nt(A,b,B){if(b.image.length!==6)return;let J=Gt(A,b),Q=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let q=i.get(Q);if(Q.version!==q.__version||J===!0){e.activeTexture(n.TEXTURE0+B);let bt=Jt.getPrimaries(Jt.workingColorSpace),ht=b.colorSpace===mi?null:Jt.getPrimaries(b.colorSpace),mt=b.colorSpace===mi||bt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Zt=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Zt&&!et?gt[K]=_(b.image[K],!0,s.maxCubemapSize):gt[K]=et?b.image[K].image:b.image[K],gt[K]=me(b,gt[K]);let At=gt[0],Ct=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Yt=T(b.internalFormat,Ct,xt,b.colorSpace),kt=b.isVideoTexture!==!0,he=q.__version===void 0||J===!0,D=Q.dataReady,lt=L(b,At);Dt(n.TEXTURE_CUBE_MAP,b);let X;if(Zt){kt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Yt,At.width,At.height);for(let K=0;K<6;K++){X=gt[K].mipmaps;for(let ft=0;ft<X.length;ft++){let ut=X[ft];b.format!==yn?Ct!==null?kt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ut.width,ut.height,Ct,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,Yt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ut.width,ut.height,Ct,xt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,Yt,ut.width,ut.height,0,Ct,xt,ut.data)}}}else{if(X=b.mipmaps,kt&&he){X.length>0&&lt++;let K=wt(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Yt,K.width,K.height)}for(let K=0;K<6;K++)if(et){kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Ct,xt,gt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,gt[K].width,gt[K].height,0,Ct,xt,gt[K].data);for(let ft=0;ft<X.length;ft++){let Ut=X[ft].image[K].image;kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Ut.width,Ut.height,Ct,xt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,Yt,Ut.width,Ut.height,0,Ct,xt,Ut.data)}}else{kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,xt,gt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,Ct,xt,gt[K]);for(let ft=0;ft<X.length;ft++){let ut=X[ft];kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Ct,xt,ut.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,Yt,Ct,xt,ut.image[K])}}}x(b)&&m(n.TEXTURE_CUBE_MAP),q.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function pt(A,b,B,J,Q,q){let bt=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),mt=T(B.internalFormat,bt,ht,B.colorSpace),Zt=i.get(b),et=i.get(B);if(et.__renderTarget=b,!Zt.__hasExternalTextures){let gt=Math.max(1,b.width>>q),At=Math.max(1,b.height>>q);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,mt,gt,At,b.depth,0,bt,ht,null):e.texImage2D(Q,q,mt,gt,At,0,bt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Q,et.__webglTexture,0,Wt(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,Q,et.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(A,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,q=y(b.stencilBuffer,Q),bt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Wt(b);Xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,q,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,A)}else{let J=b.textures;for(let Q=0;Q<J.length;Q++){let q=J[Q],bt=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),mt=T(q.internalFormat,bt,ht,q.colorSpace),Zt=Wt(b);B&&Xt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,mt,b.width,b.height):Xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,mt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,mt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let Q=J.__webglTexture,q=Wt(b);if(b.depthTexture.format===Cs)Xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Fs)Xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Lt(A){let b=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Rt(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),ot(b.__webglDepthbuffer[J],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ot(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(A,b,B){let J=i.get(A);b!==void 0&&pt(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Lt(A)}function ve(A){let b=A.texture,B=i.get(A),J=i.get(b);A.addEventListener("dispose",C);let Q=A.textures,q=A.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let mt=0;mt<b.mipmaps.length;mt++)B.__webglFramebuffer[ht][mt]=n.createFramebuffer()}else B.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)B.__webglFramebuffer[ht]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(bt)for(let ht=0,mt=Q.length;ht<mt;ht++){let Zt=i.get(Q[ht]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Xt(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let mt=Q[ht];B.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);let Zt=r.convert(mt.format,mt.colorSpace),et=r.convert(mt.type),gt=T(mt.internalFormat,Zt,et,mt.colorSpace,A.isXRRenderTarget===!0),At=Wt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,gt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)pt(B.__webglFramebuffer[ht][mt],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else pt(B.__webglFramebuffer[ht],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);x(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ht=0,mt=Q.length;ht<mt;ht++){let Zt=Q[ht],et=i.get(Zt);e.bindTexture(n.TEXTURE_2D,et.__webglTexture),Dt(n.TEXTURE_2D,Zt),pt(B.__webglFramebuffer,A,Zt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),x(Zt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Dt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)pt(B.__webglFramebuffer[mt],A,b,n.COLOR_ATTACHMENT0,ht,mt);else pt(B.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ht,0);x(b)&&m(ht),e.unbindTexture()}A.depthBuffer&&Lt(A)}function $t(A){let b=A.textures;for(let B=0,J=b.length;B<J;B++){let Q=b[B];if(x(Q)){let q=S(A),bt=i.get(Q).__webglTexture;e.bindTexture(q,bt),m(q),e.unbindTexture()}}}let Ee=[],F=[];function rn(A){if(A.samples>0){if(Xt(A)===!1){let b=A.textures,B=A.width,J=A.height,Q=n.COLOR_BUFFER_BIT,q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(A),ht=b.length>1;if(ht)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);let Zt=i.get(b[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,B,J,0,0,B,J,Q,n.NEAREST),l===!0&&(Ee.length=0,F.length=0,Ee.push(n.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ee.push(q),F.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);let Zt=i.get(b[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Wt(A){return Math.min(s.maxSamples,A.samples)}function Xt(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Tt(A){let b=o.render.frame;c.get(A)!==b&&(c.set(A,b),A.update())}function me(A,b){let B=A.colorSpace,J=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Hs&&B!==mi&&(Jt.getTransfer(B)===le?(J!==yn||Q!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=Ht,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Xt}function fy(n,t){function e(i,s=mi){let r,o=Jt.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return n.BYTE;if(i===_d)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Rr)return n.HALF_FLOAT;if(i===vd)return n.ALPHA;if(i===Md)return n.RGB;if(i===yn)return n.RGBA;if(i===bd)return n.LUMINANCE;if(i===Sd)return n.LUMINANCE_ALPHA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===sh)return n.RED;if(i===rh)return n.RED_INTEGER;if(i===Ed)return n.RG;if(i===oh)return n.RG_INTEGER;if(i===ah)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===Uo||i===No)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Hl||i===Vl||i===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wl||i===Xl||i===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wl||i===Xl)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ql||i===$l||i===Zl||i===Jl||i===Kl||i===Ql||i===jl||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===ac||i===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fo)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wd||i===cc||i===hc||i===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ac=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ye=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},py={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,i),m=this._getHandJoint(h,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(py)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new Te(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends vi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,_=new Rc,x=e.getContextAttributes(),m=null,S=null,T=[],y=[],L=new ct,R=null,C=new je;C.viewport=new be;let E=new je;E.viewport=new be;let M=[C,E],v=new Ac,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=T[Y];return nt===void 0&&(nt=new gr,T[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=T[Y];return nt===void 0&&(nt=new gr,T[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=T[Y];return nt===void 0&&(nt=new gr,T[Y]=nt),nt.getHandSpace()};function O(Y){let nt=y.indexOf(Y.inputSource);if(nt===-1)return;let pt=T[nt];pt!==void 0&&(pt.update(Y.inputSource,Y.frame,h||o),pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<T.length;Y++){let nt=y[Y];nt!==null&&(y[Y]=null,T[Y].disconnect(nt))}I=null,k=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,S=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let nt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Qn(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let nt=null,pt=null,ot=null;x.depth&&(ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=x.stencil?Fs:Cs,pt=x.stencil?Ns:Xi);let Rt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Qn(d.textureWidth,d.textureHeight,{format:yn,type:Kn,depthTexture:new qo(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Y){for(let nt=0;nt<Y.removed.length;nt++){let pt=Y.removed[nt],ot=y.indexOf(pt);ot>=0&&(y[ot]=null,T[ot].disconnect(pt))}for(let nt=0;nt<Y.added.length;nt++){let pt=Y.added[nt],ot=y.indexOf(pt);if(ot===-1){for(let Lt=0;Lt<T.length;Lt++)if(Lt>=y.length){y.push(pt),ot=Lt;break}else if(y[Lt]===null){y[Lt]=pt,ot=Lt;break}if(ot===-1)break}let Rt=T[ot];Rt&&Rt.connect(pt)}}let W=new P,j=new P;function z(Y,nt,pt){W.setFromMatrixPosition(nt.matrixWorld),j.setFromMatrixPosition(pt.matrixWorld);let ot=W.distanceTo(j),Rt=nt.projectionMatrix.elements,Lt=pt.projectionMatrix.elements,Ht=Rt[14]/(Rt[10]-1),ve=Rt[14]/(Rt[10]+1),$t=(Rt[9]+1)/Rt[5],Ee=(Rt[9]-1)/Rt[5],F=(Rt[8]-1)/Rt[0],rn=(Lt[8]+1)/Lt[0],Wt=Ht*F,Xt=Ht*rn,Tt=ot/(-F+rn),me=Tt*-F;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(Tt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let wt=Ht+Tt,A=ve+Tt,b=Wt-me,B=Xt+(ot-me),J=$t*ve/A*wt,Q=Ee*ve/A*wt;Y.projectionMatrix.makePerspective(b,B,J,Q,wt,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function tt(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,pt=Y.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),v.near=E.near=C.near=nt,v.far=E.far=C.far=pt,(I!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,k=v.far),C.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,v.layers.mask=C.layers.mask|E.layers.mask;let ot=Y.parent,Rt=v.cameras;tt(v,ot);for(let Lt=0;Lt<Rt.length;Lt++)tt(Rt[Lt],ot);Rt.length===2?z(v,C,E):v.projectionMatrix.copy(C.projectionMatrix),at(Y,v,ot)};function at(Y,nt,pt){pt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Mr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let _t=null;function Dt(Y,nt){if(c=nt.getViewerPose(h||o),g=nt,c!==null){let pt=c.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ot=!1;pt.length!==v.cameras.length&&(v.cameras.length=0,ot=!0);for(let Lt=0;Lt<pt.length;Lt++){let Ht=pt[Lt],ve=null;if(f!==null)ve=f.getViewport(Ht);else{let Ee=u.getViewSubImage(d,Ht);ve=Ee.viewport,Lt===0&&(t.setRenderTargetTextures(S,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(S))}let $t=M[Lt];$t===void 0&&($t=new je,$t.layers.enable(Lt),$t.viewport=new be,M[Lt]=$t),$t.matrix.fromArray(Ht.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Ht.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ve.x,ve.y,ve.width,ve.height),Lt===0&&(v.matrix.copy($t.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ot===!0&&v.cameras.push($t)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Lt=u.getDepthInformation(pt[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,s.renderState)}}for(let pt=0;pt<T.length;pt++){let ot=y[pt],Rt=T[pt];ot!==null&&Rt!==void 0&&Rt.update(ot,nt,h||o)}_t&&_t(Y,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Gt=new Pd;Gt.setAnimationLoop(Dt),this.setAnimationLoop=function(Y){_t=Y},this.dispose=function(){}}},ki=new vn,xy=new ce;function _y(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Id(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,T,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),c(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&f(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,S,T):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===We&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===We&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let S=t.get(m),T=S.envMap,y=S.envMapRotation;T&&(x.envMap.value=T,ki.copy(y),ki.x*=-1,ki.y*=-1,ki.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),x.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(ki)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,S,T){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=T*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let S=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let y=T.program;i.uniformBlockBinding(S,y)}function h(S,T){let y=s[S.id];y===void 0&&(g(S),y=c(S),s[S.id]=y,S.addEventListener("dispose",x));let L=T.program;i.updateUBOMapping(S,L);let R=t.render.frame;r[S.id]!==R&&(d(S),r[S.id]=R)}function c(S){let T=u();S.__bindingPointIndex=T;let y=n.createBuffer(),L=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let T=s[S.id],y=S.uniforms,L=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let R=0,C=y.length;R<C;R++){let E=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,v=E.length;M<v;M++){let I=E[M];if(f(I,R,M,L)===!0){let k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],G=0;for(let $=0;$<O.length;$++){let W=O[$],j=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,k+G,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,T,y,L){let R=S.value,C=T+"_"+y;if(L[C]===void 0)return typeof R=="number"||typeof R=="boolean"?L[C]=R:L[C]=R.clone(),!0;{let E=L[C];if(typeof R=="number"||typeof R=="boolean"){if(E!==R)return L[C]=R,!0}else if(E.equals(R)===!1)return E.copy(R),!0}return!1}function g(S){let T=S.uniforms,y=0,L=16;for(let C=0,E=T.length;C<E;C++){let M=Array.isArray(T[C])?T[C]:[T[C]];for(let v=0,I=M.length;v<I;v++){let k=M[v],O=Array.isArray(k.value)?k.value:[k.value];for(let G=0,$=O.length;G<$;G++){let W=O[G],j=_(W),z=y%L,tt=z%j.boundary,at=z+tt;y+=tt,at!==0&&L-at<j.storage&&(y+=L-at),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=j.storage}}}let R=y%L;return R>0&&(y+=L-R),S.__size=y,S.__cache={},this}function _(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function x(S){let T=S.target;T.removeEventListener("dispose",x);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var $o=class{constructor(t={}){let{canvas:e=Sm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),x=null,m=null,S=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=_i,this.toneMappingExposure=1;let y=this,L=!1,R=0,C=0,E=null,M=-1,v=null,I=new be,k=new be,O=null,G=new Ot(0),$=0,W=e.width,j=e.height,z=1,tt=null,at=null,_t=new be(0,0,W,j),Dt=new be(0,0,W,j),Gt=!1,Y=new Er,nt=!1,pt=!1,ot=new ce,Rt=new ce,Lt=new P,Ht=new be,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Ee(){return E===null?z:1}let F=i;function rn(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){let U="webgl2";if(F=rn(U,w),F===null)throw rn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Wt,Xt,Tt,me,wt,A,b,B,J,Q,q,bt,ht,mt,Zt,et,gt,At,Ct,xt,Yt,kt,he,D;function lt(){Wt=new Nx(F),Wt.init(),kt=new fy(F,Wt),Xt=new Cx(F,Wt,t,kt),Tt=new hy(F,Wt),Xt.reverseDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),me=new kx(F),wt=new K_,A=new dy(F,Wt,Tt,wt,Xt,kt,me),b=new Px(y),B=new Ux(y),J=new Xm(F),he=new Ax(F,J),Q=new Fx(F,J,me,he),q=new zx(F,Q,J,me),Ct=new Bx(F,Xt,A),et=new Ix(wt),bt=new J_(y,b,B,Wt,Xt,he,et),ht=new _y(y,wt),mt=new j_,Zt=new ry(Wt),At=new Tx(y,b,B,Tt,q,f,l),gt=new ly(y,q,Xt),D=new yy(F,me,Xt,Tt),xt=new Rx(F,Wt,me),Yt=new Ox(F,Wt,me),me.programs=bt.programs,y.capabilities=Xt,y.extensions=Wt,y.properties=wt,y.renderLists=mt,y.shadowMap=gt,y.state=Tt,y.info=me}lt();let X=new Cc(y,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Wt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Wt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(W,j,!1))},this.getSize=function(w){return w.set(W,j)},this.setSize=function(w,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,j=U,e.width=Math.floor(w*z),e.height=Math.floor(U*z),H===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(W*z,j*z).floor()},this.setDrawingBufferSize=function(w,U,H){W=w,j=U,z=H,e.width=Math.floor(w*H),e.height=Math.floor(U*H),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,U,H,V){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,U,H,V),Tt.viewport(I.copy(_t).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,U,H,V){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,U,H,V),Tt.scissor(k.copy(Dt).multiplyScalar(z).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){Tt.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){tt=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(w=!0,U=!0,H=!0){let V=0;if(w){let N=!1;if(E!==null){let it=E.texture.format;N=it===ah||it===oh||it===rh}if(N){let it=E.texture.type,dt=it===Kn||it===Xi||it===vr||it===Ns||it===nh||it===ih,yt=At.getClearColor(),vt=At.getClearAlpha(),Pt=yt.r,Nt=yt.g,Mt=yt.b;dt?(g[0]=Pt,g[1]=Nt,g[2]=Mt,g[3]=vt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Pt,_[1]=Nt,_[2]=Mt,_[3]=vt,F.clearBufferiv(F.COLOR,0,_))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT),H&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),Zt.dispose(),wt.dispose(),b.dispose(),B.dispose(),q.dispose(),he.dispose(),D.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Zh),X.removeEventListener("sessionend",Jh),Li.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let w=me.autoReset,U=gt.enabled,H=gt.autoUpdate,V=gt.needsUpdate,N=gt.type;lt(),me.autoReset=w,gt.enabled=U,gt.autoUpdate=H,gt.needsUpdate=V,gt.type=N}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ut(w){let U=w.target;U.removeEventListener("dispose",Ut),Me(U)}function Me(w){ke(w),wt.remove(w)}function ke(w){let U=wt.get(w).programs;U!==void 0&&(U.forEach(function(H){bt.releaseProgram(H)}),w.isShaderMaterial&&bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,H,V,N,it){U===null&&(U=ve);let dt=N.isMesh&&N.matrixWorld.determinant()<0,yt=_p(w,U,H,V,N);Tt.setMaterial(V,dt);let vt=H.index,Pt=1;if(V.wireframe===!0){if(vt=Q.getWireframeAttribute(H),vt===void 0)return;Pt=2}let Nt=H.drawRange,Mt=H.attributes.position,Qt=Nt.start*Pt,ue=(Nt.start+Nt.count)*Pt;it!==null&&(Qt=Math.max(Qt,it.start*Pt),ue=Math.min(ue,(it.start+it.count)*Pt)),vt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,vt.count)):Mt!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Mt.count));let ge=ue-Qt;if(ge<0||ge===1/0)return;he.setup(N,V,yt,H,vt);let Ge,ee=xt;if(vt!==null&&(Ge=J.get(vt),ee=Yt,ee.setIndex(Ge)),N.isMesh)V.wireframe===!0?(Tt.setLineWidth(V.wireframeLinewidth*Ee()),ee.setMode(F.LINES)):ee.setMode(F.TRIANGLES);else if(N.isLine){let St=V.linewidth;St===void 0&&(St=1),Tt.setLineWidth(St*Ee()),N.isLineSegments?ee.setMode(F.LINES):N.isLineLoop?ee.setMode(F.LINE_LOOP):ee.setMode(F.LINE_STRIP)}else N.isPoints?ee.setMode(F.POINTS):N.isSprite&&ee.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ee.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))ee.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let St=N._multiDrawStarts,Hn=N._multiDrawCounts,ne=N._multiDrawCount,fn=vt?J.get(vt).bytesPerElement:1,as=wt.get(V).currentProgram.getUniforms();for(let Je=0;Je<ne;Je++)as.setValue(F,"_gl_DrawID",Je),ee.render(St[Je]/fn,Hn[Je])}else if(N.isInstancedMesh)ee.renderInstances(Qt,ge,N.count);else if(H.isInstancedBufferGeometry){let St=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Hn=Math.min(H.instanceCount,St);ee.renderInstances(Qt,ge,Hn)}else ee.render(Qt,ge)};function se(w,U,H){w.transparent===!0&&w.side===Re&&w.forceSinglePass===!1?(w.side=We,w.needsUpdate=!0,eo(w,U,H),w.side=yi,w.needsUpdate=!0,eo(w,U,H),w.side=Re):eo(w,U,H)}this.compile=function(w,U,H=null){H===null&&(H=w),m=Zt.get(H),m.init(U),T.push(m),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),w!==H&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let V=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let it=N.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let yt=it[dt];se(yt,H,N),V.add(yt)}else se(it,H,N),V.add(it)}),T.pop(),m=null,V},this.compileAsync=function(w,U,H=null){let V=this.compile(w,U,H);return new Promise(N=>{function it(){if(V.forEach(function(dt){wt.get(dt).currentProgram.isReady()&&V.delete(dt)}),V.size===0){N(w);return}setTimeout(it,10)}Wt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let dn=null;function zn(w){dn&&dn(w)}function Zh(){Li.stop()}function Jh(){Li.start()}let Li=new Pd;Li.setAnimationLoop(zn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(w){dn=w,X.setAnimationLoop(w),w===null?Li.stop():Li.start()},X.addEventListener("sessionstart",Zh),X.addEventListener("sessionend",Jh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,E),m=Zt.get(w,T.length),m.init(U),T.push(m),Rt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),pt=this.localClippingEnabled,nt=et.init(this.clippingPlanes,pt),x=mt.get(w,S.length),x.init(),S.push(x),X.enabled===!0&&X.isPresenting===!0){let it=y.xr.getDepthSensingMesh();it!==null&&qa(it,U,-1/0,y.sortObjects)}qa(w,U,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(tt,at),$t=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,$t&&At.addToRenderList(x,w),this.info.render.frame++,nt===!0&&et.beginShadows();let H=m.state.shadowsArray;gt.render(H,w,U),nt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=x.opaque,N=x.transmissive;if(m.setupLights(),U.isArrayCamera){let it=U.cameras;if(N.length>0)for(let dt=0,yt=it.length;dt<yt;dt++){let vt=it[dt];Qh(V,N,w,vt)}$t&&At.render(w);for(let dt=0,yt=it.length;dt<yt;dt++){let vt=it[dt];Kh(x,w,vt,vt.viewport)}}else N.length>0&&Qh(V,N,w,U),$t&&At.render(w),Kh(x,w,U);E!==null&&(A.updateMultisampleRenderTarget(E),A.updateRenderTargetMipmap(E)),w.isScene===!0&&w.onAfterRender(y,w,U),he.resetDefaultState(),M=-1,v=null,T.pop(),T.length>0?(m=T[T.length-1],nt===!0&&et.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function qa(w,U,H,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){V&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);let dt=q.update(w),yt=w.material;yt.visible&&x.push(w,dt,yt,H,Ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let dt=q.update(w),yt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ht.copy(dt.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(yt)){let vt=dt.groups;for(let Pt=0,Nt=vt.length;Pt<Nt;Pt++){let Mt=vt[Pt],Qt=yt[Mt.materialIndex];Qt&&Qt.visible&&x.push(w,dt,Qt,H,Ht.z,Mt)}}else yt.visible&&x.push(w,dt,yt,H,Ht.z,null)}}let it=w.children;for(let dt=0,yt=it.length;dt<yt;dt++)qa(it[dt],U,H,V)}function Kh(w,U,H,V){let N=w.opaque,it=w.transmissive,dt=w.transparent;m.setupLightsView(H),nt===!0&&et.setGlobalState(y.clippingPlanes,H),V&&Tt.viewport(I.copy(V)),N.length>0&&to(N,U,H),it.length>0&&to(it,U,H),dt.length>0&&to(dt,U,H),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Qh(w,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Qn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Rr:Kn,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let it=m.state.transmissionRenderTarget[V.id],dt=V.viewport||I;it.setSize(dt.z,dt.w);let yt=y.getRenderTarget();y.setRenderTarget(it),y.getClearColor(G),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),$t&&At.render(H);let vt=y.toneMapping;y.toneMapping=_i;let Pt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),nt===!0&&et.setGlobalState(y.clippingPlanes,V),to(w,H,V),A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Mt=0,Qt=U.length;Mt<Qt;Mt++){let ue=U[Mt],ge=ue.object,Ge=ue.geometry,ee=ue.material,St=ue.group;if(ee.side===Re&&ge.layers.test(V.layers)){let Hn=ee.side;ee.side=We,ee.needsUpdate=!0,jh(ge,H,V,Ge,ee,St),ee.side=Hn,ee.needsUpdate=!0,Nt=!0}}Nt===!0&&(A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it))}y.setRenderTarget(yt),y.setClearColor(G,$),Pt!==void 0&&(V.viewport=Pt),y.toneMapping=vt}function to(w,U,H){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,it=w.length;N<it;N++){let dt=w[N],yt=dt.object,vt=dt.geometry,Pt=V===null?dt.material:V,Nt=dt.group;yt.layers.test(H.layers)&&jh(yt,U,H,vt,Pt,Nt)}}function jh(w,U,H,V,N,it){w.onBeforeRender(y,U,H,V,N,it),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(y,U,H,V,w,it),N.transparent===!0&&N.side===Re&&N.forceSinglePass===!1?(N.side=We,N.needsUpdate=!0,y.renderBufferDirect(H,U,V,N,w,it),N.side=yi,N.needsUpdate=!0,y.renderBufferDirect(H,U,V,N,w,it),N.side=Re):y.renderBufferDirect(H,U,V,N,w,it),w.onAfterRender(y,U,H,V,N,it)}function eo(w,U,H){U.isScene!==!0&&(U=ve);let V=wt.get(w),N=m.state.lights,it=m.state.shadowsArray,dt=N.state.version,yt=bt.getParameters(w,N.state,it,U,H),vt=bt.getProgramCacheKey(yt),Pt=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?B:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",Ut),Pt=new Map,V.programs=Pt);let Nt=Pt.get(vt);if(Nt!==void 0){if(V.currentProgram===Nt&&V.lightsStateVersion===dt)return eu(w,yt),Nt}else yt.uniforms=bt.getUniforms(w),w.onBeforeCompile(yt,y),Nt=bt.acquireProgram(yt,vt),Pt.set(vt,Nt),V.uniforms=yt.uniforms;let Mt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=et.uniform),eu(w,yt),V.needsLights=vp(w),V.lightsStateVersion=dt,V.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Nt,V.uniformsList=null,Nt}function tu(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Ps.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function eu(w,U){let H=wt.get(w);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function _p(w,U,H,V,N){U.isScene!==!0&&(U=ve),A.resetTextureUnits();let it=U.fog,dt=V.isMeshStandardMaterial?U.environment:null,yt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Hs,vt=(V.isMeshStandardMaterial?B:b).get(V.envMap||dt),Pt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!H.morphAttributes.position,Qt=!!H.morphAttributes.normal,ue=!!H.morphAttributes.color,ge=_i;V.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ge=y.toneMapping);let Ge=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=Ge!==void 0?Ge.length:0,St=wt.get(V),Hn=m.state.lights;if(nt===!0&&(pt===!0||w!==v)){let on=w===v&&V.id===M;et.setState(V,w,on)}let ne=!1;V.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Hn.state.version||St.outputColorSpace!==yt||N.isBatchedMesh&&St.batching===!1||!N.isBatchedMesh&&St.batching===!0||N.isBatchedMesh&&St.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&St.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&St.instancing===!1||!N.isInstancedMesh&&St.instancing===!0||N.isSkinnedMesh&&St.skinning===!1||!N.isSkinnedMesh&&St.skinning===!0||N.isInstancedMesh&&St.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&St.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&St.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&St.instancingMorph===!1&&N.morphTexture!==null||St.envMap!==vt||V.fog===!0&&St.fog!==it||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==et.numPlanes||St.numIntersection!==et.numIntersection)||St.vertexAlphas!==Pt||St.vertexTangents!==Nt||St.morphTargets!==Mt||St.morphNormals!==Qt||St.morphColors!==ue||St.toneMapping!==ge||St.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,St.__version=V.version);let fn=St.currentProgram;ne===!0&&(fn=eo(V,U,N));let as=!1,Je=!1,tr=!1,xe=fn.getUniforms(),Rn=St.uniforms;if(Tt.useProgram(fn.program)&&(as=!0,Je=!0,tr=!0),V.id!==M&&(M=V.id,Je=!0),as||v!==w){Tt.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),wm(ot),Tm(ot),xe.setValue(F,"projectionMatrix",ot)):xe.setValue(F,"projectionMatrix",w.projectionMatrix),xe.setValue(F,"viewMatrix",w.matrixWorldInverse);let ai=xe.map.cameraPosition;ai!==void 0&&ai.setValue(F,Lt.setFromMatrixPosition(w.matrixWorld)),Xt.logarithmicDepthBuffer&&xe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Je=!0,tr=!0)}if(N.isSkinnedMesh){xe.setOptional(F,N,"bindMatrix"),xe.setOptional(F,N,"bindMatrixInverse");let on=N.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),xe.setValue(F,"boneTexture",on.boneTexture,A))}N.isBatchedMesh&&(xe.setOptional(F,N,"batchingTexture"),xe.setValue(F,"batchingTexture",N._matricesTexture,A),xe.setOptional(F,N,"batchingIdTexture"),xe.setValue(F,"batchingIdTexture",N._indirectTexture,A),xe.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&xe.setValue(F,"batchingColorTexture",N._colorsTexture,A));let er=H.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&Ct.update(N,H,fn),(Je||St.receiveShadow!==N.receiveShadow)&&(St.receiveShadow=N.receiveShadow,xe.setValue(F,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Rn.envMap.value=vt,Rn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(Rn.envMapIntensity.value=U.environmentIntensity),Je&&(xe.setValue(F,"toneMappingExposure",y.toneMappingExposure),St.needsLights&&yp(Rn,tr),it&&V.fog===!0&&ht.refreshFogUniforms(Rn,it),ht.refreshMaterialUniforms(Rn,V,z,j,m.state.transmissionRenderTarget[w.id]),Ps.upload(F,tu(St),Rn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ps.upload(F,tu(St),Rn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(F,"center",N.center),xe.setValue(F,"modelViewMatrix",N.modelViewMatrix),xe.setValue(F,"normalMatrix",N.normalMatrix),xe.setValue(F,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let on=V.uniformsGroups;for(let ai=0,li=on.length;ai<li;ai++){let nu=on[ai];D.update(nu,fn),D.bind(nu,fn)}}return fn}function yp(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function vp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(w,U,H){wt.get(w.texture).__webglTexture=U,wt.get(w.depthTexture).__webglTexture=H;let V=wt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let H=wt.get(w);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,H=0){E=w,R=U,C=H;let V=!0,N=null,it=!1,dt=!1;if(w){let vt=wt.get(w);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(vt.__hasExternalTextures)A.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(vt.__boundDepthTexture!==Mt){if(Mt!==null&&wt.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(dt=!0);let Nt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?N=Nt[U][H]:N=Nt[U],it=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?N=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?N=Nt[H]:N=Nt,I.copy(w.viewport),k.copy(w.scissor),O=w.scissorTest}else I.copy(_t).multiplyScalar(z).floor(),k.copy(Dt).multiplyScalar(z).floor(),O=Gt;if(Tt.bindFramebuffer(F.FRAMEBUFFER,N)&&V&&Tt.drawBuffers(w,N),Tt.viewport(I),Tt.scissor(k),Tt.setScissorTest(O),it){let vt=wt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,H)}else if(dt){let vt=wt.get(w.texture),Pt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,H||0,Pt)}M=-1},this.readRenderTargetPixels=function(w,U,H,V,N,it,dt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(yt=yt[dt]),yt){Tt.bindFramebuffer(F.FRAMEBUFFER,yt);try{let vt=w.texture,Pt=vt.format,Nt=vt.type;if(!Xt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&H>=0&&H<=w.height-N&&F.readPixels(U,H,V,N,kt.convert(Pt),kt.convert(Nt),it)}finally{let vt=E!==null?wt.get(E).__webglFramebuffer:null;Tt.bindFramebuffer(F.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,U,H,V,N,it,dt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(yt=yt[dt]),yt){let vt=w.texture,Pt=vt.format,Nt=vt.type;if(!Xt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-V&&H>=0&&H<=w.height-N){Tt.bindFramebuffer(F.FRAMEBUFFER,yt);let Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,it.byteLength,F.STREAM_READ),F.readPixels(U,H,V,N,kt.convert(Pt),kt.convert(Nt),0);let Qt=E!==null?wt.get(E).__webglFramebuffer:null;Tt.bindFramebuffer(F.FRAMEBUFFER,Qt);let ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Em(F,ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,it),F.deleteBuffer(Mt),F.deleteSync(ue),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,H=0){w.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),N=Math.floor(w.image.width*V),it=Math.floor(w.image.height*V),dt=U!==null?U.x:0,yt=U!==null?U.y:0;A.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,dt,yt,N,it),Tt.unbindTexture()},this.copyTextureToTexture=function(w,U,H=null,V=null,N=0){w.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let it,dt,yt,vt,Pt,Nt,Mt,Qt,ue,ge=w.isCompressedTexture?w.mipmaps[N]:w.image;H!==null?(it=H.max.x-H.min.x,dt=H.max.y-H.min.y,yt=H.isBox3?H.max.z-H.min.z:1,vt=H.min.x,Pt=H.min.y,Nt=H.isBox3?H.min.z:0):(it=ge.width,dt=ge.height,yt=ge.depth||1,vt=0,Pt=0,Nt=0),V!==null?(Mt=V.x,Qt=V.y,ue=V.z):(Mt=0,Qt=0,ue=0);let Ge=kt.convert(U.format),ee=kt.convert(U.type),St;U.isData3DTexture?(A.setTexture3D(U,0),St=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),St=F.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),St=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Hn=F.getParameter(F.UNPACK_ROW_LENGTH),ne=F.getParameter(F.UNPACK_IMAGE_HEIGHT),fn=F.getParameter(F.UNPACK_SKIP_PIXELS),as=F.getParameter(F.UNPACK_SKIP_ROWS),Je=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ge.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Nt);let tr=w.isDataArrayTexture||w.isData3DTexture,xe=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Rn=wt.get(w),er=wt.get(U),on=wt.get(Rn.__renderTarget),ai=wt.get(er.__renderTarget);Tt.bindFramebuffer(F.READ_FRAMEBUFFER,on.__webglFramebuffer),Tt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let li=0;li<yt;li++)tr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,N,Nt+li),w.isDepthTexture?(xe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.get(U).__webglTexture,N,ue+li),F.blitFramebuffer(vt,Pt,it,dt,Mt,Qt,it,dt,F.DEPTH_BUFFER_BIT,F.NEAREST)):xe?F.copyTexSubImage3D(St,N,Mt,Qt,ue+li,vt,Pt,it,dt):F.copyTexSubImage2D(St,N,Mt,Qt,ue+li,vt,Pt,it,dt);Tt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xe?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(St,N,Mt,Qt,ue,it,dt,yt,Ge,ee,ge.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(St,N,Mt,Qt,ue,it,dt,yt,Ge,ge.data):F.texSubImage3D(St,N,Mt,Qt,ue,it,dt,yt,Ge,ee,ge):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Mt,Qt,it,dt,Ge,ee,ge.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Mt,Qt,ge.width,ge.height,Ge,ge.data):F.texSubImage2D(F.TEXTURE_2D,N,Mt,Qt,it,dt,Ge,ee,ge);F.pixelStorei(F.UNPACK_ROW_LENGTH,Hn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),F.pixelStorei(F.UNPACK_SKIP_PIXELS,fn),F.pixelStorei(F.UNPACK_SKIP_ROWS,as),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Je),N===0&&U.generateMipmaps&&F.generateMipmap(St),Tt.unbindTexture()},this.copyTextureToTexture3D=function(w,U,H=null,V=null,N=0){return w.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,H,V,N)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){R=0,C=0,E=null,Tt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Zo=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ic=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},He=new P,Jo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=_n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=re(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ln=class extends Ln{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bs,or=new P,Ss=new P,Es=new P,ws=new ct,ar=new ct,Fd=new ce,Eo=new P,lr=new P,wo=new P,nd=new ct,bl=new ct,id=new ct,Mn=class extends Ce{constructor(t=new ln){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new jt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ic(e,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new Jo(i,3,0,!1)),bs.setAttribute("uv",new Jo(i,2,3,!1))}this.geometry=bs,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-Es.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;To(Eo.set(-.5,-.5,0),Es,o,Ss,s,r),To(lr.set(.5,-.5,0),Es,o,Ss,s,r),To(wo.set(.5,.5,0),Es,o,Ss,s,r),nd.set(0,0),bl.set(1,0),id.set(1,1);let a=t.ray.intersectTriangle(Eo,lr,wo,!1,or);if(a===null&&(To(lr.set(-.5,.5,0),Es,o,Ss,s,r),bl.set(0,1),a=t.ray.intersectTriangle(Eo,wo,lr,!1,or),a===null))return;let l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:gi.getInterpolation(or,Eo,lr,wo,nd,bl,id,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function To(n,t,e,i,s,r){ws.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ar.x=r*ws.x-s*ws.y,ar.y=s*ws.x+r*ws.y):ar.copy(ws),n.copy(t),n.x+=ar.x,n.y+=ar.y,n.applyMatrix4(Fd)}var Pc=class extends Ye{constructor(t=null,e=1,i=1,s,r,o,a,l,h=tn,c=tn,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new ce,sd=new ce,Ao=[],rd=new jn,vy=new ce,cr=new It,hr=new bi,Qo=class extends It{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ko(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),rd.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),hr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),sd.multiplyMatrices(i,Ts),cr.matrixWorld=sd,cr.raycast(t,Ao);for(let o=0,a=Ao.length;o<a;o++){let l=Ao[o];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pc(new Float32Array(s*this.count),s,this.count,sh,Pn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Un=class extends Ln{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jo=new P,ta=new P,od=new ce,ur=new br,Ro=new bi,Sl=new P,ad=new P,en=class extends Ce{constructor(t=new jt,e=new Un){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)jo.fromBufferAttribute(e,s-1),ta.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=jo.distanceTo(ta);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;od.copy(s).invert(),ur.copy(t.ray).applyMatrix4(od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let _=f,x=g-1;_<x;_+=h){let m=c.getX(_),S=c.getX(_+1),T=Co(this,t,ur,l,m,S);T&&e.push(T)}if(this.isLineLoop){let _=c.getX(g-1),x=c.getX(f),m=Co(this,t,ur,l,_,x);m&&e.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,x=g-1;_<x;_+=h){let m=Co(this,t,ur,l,_,_+1);m&&e.push(m)}if(this.isLineLoop){let _=Co(this,t,ur,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Co(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(jo.fromBufferAttribute(o,s),ta.fromBufferAttribute(o,r),e.distanceSqToSegment(jo,ta,Sl,ad)>i)return;Sl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Sl);if(!(l<t.near||l>t.far))return{distance:l,point:ad.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ea=class extends en{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}};var Oe=class extends Ye{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],d=i[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],o=[],a=new P,l=new ce;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends cn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lc=class extends wr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Io=new P,El=new uh,wl=new uh,Tl=new uh,Dc=class extends cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Io.subVectors(s[0],s[1]).add(s[0]),h=Io);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Io.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Io),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),El.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,_,x),wl.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,_,x),Tl.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,_,x)}else this.curveType==="catmullrom"&&(El.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),wl.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Tl.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(El.calc(l),wl.calc(l),Tl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function My(n,t){let e=1-n;return e*e*t}function by(n,t){return 2*(1-n)*n*t}function Sy(n,t){return n*n*t}function xr(n,t,e,i){return My(n,t)+by(n,e)+Sy(n,i)}function Ey(n,t){let e=1-n;return e*e*e*t}function wy(n,t){let e=1-n;return 3*e*e*n*t}function Ty(n,t){return 3*(1-n)*n*n*t}function Ay(n,t){return n*n*n*t}function _r(n,t,e,i,s){return Ey(n,t)+wy(n,e)+Ty(n,i)+Ay(n,s)}var na=class extends cn{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uc=class extends cn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y),_r(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends cn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends cn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends cn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends cn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(ld(a,l.x,h.x,c.x,u.x),ld(a,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},cd=Object.freeze({__proto__:null,ArcCurve:Lc,CatmullRomCurve3:Dc,CubicBezierCurve:na,CubicBezierCurve3:Uc,EllipseCurve:wr,LineCurve:ia,LineCurve3:Nc,QuadraticBezierCurve:sa,QuadraticBezierCurve3:Fc,SplineCurve:ra}),Oc=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new cd[s.type]().fromJSON(s))}return this}},kc=class extends Oc{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ia(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new sa(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new na(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ra(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let h=new wr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tr=class n extends jt{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,u=new P,d=new ct,f=new P,g=new P,_=new P,x=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-x,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:x=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-x,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let S=0;S<=e;S++){let T=i+S*c*s,y=Math.sin(T),L=Math.cos(T);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*y,u.y=t[R].y,u.z=t[R].x*L,o.push(u.x,u.y,u.z),d.x=S/e,d.y=R/(t.length-1),a.push(d.x,d.y);let C=l[3*R+0]*y,E=l[3*R+1],M=l[3*R+0]*L;h.push(C,E,M)}}for(let S=0;S<e;S++)for(let T=0;T<t.length-1;T++){let y=T+S*t.length,L=y,R=y+t.length,C=y+t.length+1,E=y+1;r.push(L,R,E),r.push(C,E,R)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ar=class n extends Tr{constructor(t=1,e=1,i=4,s=8){let r=new kc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},oa=class n extends jt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new P,c=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class n extends jt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],g=0,_=[],x=i/2,m=0;S(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(c),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function S(){let y=new P,L=new P,R=0,C=(e-t)/i;for(let E=0;E<=r;E++){let M=[],v=E/r,I=v*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,G=O*l+a,$=Math.sin(G),W=Math.cos(G);L.x=I*$,L.y=-v*i+x,L.z=I*W,u.push(L.x,L.y,L.z),y.set($,C,W).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-v),M.push(g++)}_.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let v=_[M][E],I=_[M+1][E],k=_[M+1][E+1],O=_[M][E+1];(t>0||M!==0)&&(c.push(v,I,O),R+=3),(e>0||M!==r-1)&&(c.push(I,k,O),R+=3)}h.addGroup(m,R,0),m+=R}function T(y){let L=g,R=new ct,C=new P,E=0,M=y===!0?t:e,v=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,x*v,0),d.push(0,v,0),f.push(.5,.5),g++;let I=g;for(let k=0;k<=s;k++){let G=k/s*l+a,$=Math.cos(G),W=Math.sin(G);C.x=M*W,C.y=x*v,C.z=M*$,u.push(C.x,C.y,C.z),d.push(0,v,0),R.x=$*.5+.5,R.y=W*.5*v+.5,f.push(R.x,R.y),g++}for(let k=0;k<s;k++){let O=L+k,G=I+k;y===!0?c.push(G,G+1,O):c.push(G+1,G,O),E+=3}h.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Si=class n extends jt{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/s,f=new P,g=new ct;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){let m=r+x/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let x=_*(i+1);for(let m=0;m<i;m++){let S=m+x,T=S,y=S+i+1,L=S+i+2,R=S+1;a.push(T,y,R),a.push(y,L,R)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Nn=class n extends jt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new P,d=new P,f=[],g=[],_=[],x=[];for(let m=0;m<=i;m++){let S=[],T=m/i,y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let R=L/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),x.push(R+y,1-T),S.push(h++)}c.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let T=c[m][S+1],y=c[m][S],L=c[m+1][S],R=c[m+1][S+1];(m!==0||o>0)&&f.push(T,y,R),(m!==i-1||l<Math.PI)&&f.push(y,L,R)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var aa=class n extends jt{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,x=f/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(_),u.y=(t+e*Math.cos(x))*Math.sin(_),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,x=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(_,x,S),o.push(x,m,S)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fn=class extends Ln{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bs=class extends Ln{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ei=class extends Un{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Po(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ry(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case au:r=t,a=2*e-i;break;case lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case au:o=t,l=2*i-e;break;case lu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,x=_*g,m=-d*x+2*d*_-d*g,S=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*g+1,T=(-1-f)*x+(1.5+f)*_+.5*g,y=f*x-f*_;for(let L=0;L!==a;++L)r[L]=m*o[c+L]+S*o[h+L]+T*o[l+L]+y*o[u+L];return r}},zc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(s-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},Hc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case dc:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ry(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=dc;var qi=class extends Sn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Oo;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Sn{};Vc.prototype.ValueTypeName="color";var Gc=class extends Sn{};Gc.prototype.ValueTypeName="number";var Wc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Mi.slerpFlat(r,0,o,h-a,o,h,l);return r}},la=class extends Sn{InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Sn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Oo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Sn{};Xc.prototype.ValueTypeName="vector";var Yc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},Cy=new Yc,qc=class{constructor(t){this.manager=t!==void 0?t:Cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ha=class extends ca{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Al=new ce,hd=new P,ud=new P,$c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(hd),ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ud),e.updateMatrixWorld(),Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zc=class extends $c{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var da=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=dd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function dd(){return performance.now()}var dh="\\[\\]\\.:\\/",Iy=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",Py="[^"+dh.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",fh),Dy=/(WCOD+)?/.source.replace("WCOD",Py),Uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),Ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),Fy=new RegExp("^"+Ly+Dy+Uy+Ny+"$"),Oy=["material","materials","bones","map"],Jc=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(t){let e=Fy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Oy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Jc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gM=new Float32Array(1);var fd=new ce,fa=class{constructor(t,e,i=0,s=1/0){this.ray=new br(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(t,e=!0,i=[]){return Kc(t,this,i,e),i.sort(pd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,i,e);return i.sort(pd),i}};function pd(n,t){return n.distance-t.distance}function Kc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Kc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);var zt=(n,t,e,i,s)=>({id:n,name:t,num:e,role:i,track:s}),Od={att:{name:"\u8D64\u7130\u950B\u7EBF",shirt:"#d92638",shorts:"#1e2430",num:"#ffffff"},def:{name:"\u7687\u5BB6\u84DD\u76FE",shirt:"#244b94",shorts:"#ffffff",num:"#ffffff"},gk:{name:"\u95E8\u5C06",shirt:"#f59e0b",shorts:"#1f2937",num:"#111827"}},kd={att:{name:"\u7425\u73C0\u6218\u672F\u56E2",shirt:"#eab308",shorts:"#172554",num:"#172554"},def:{name:"\u6DF1\u6D77\u94C1\u536B",shirt:"#1e3a5f",shorts:"#0f172a",num:"#e2e8f0"},gk:{name:"\u95E8\u5C06",shirt:"#10b981",shorts:"#064e3b",num:"#ffffff"}},Bd={att:{name:"\u5929\u9645\u98DE\u7FFC",shirt:"#38bdf8",shorts:"#0f172a",num:"#0f172a"},def:{name:"\u66DC\u77F3\u9632\u7EBF",shirt:"#27272a",shorts:"#18181b",num:"#fbbf24"},gk:{name:"\u95E8\u5C06",shirt:"#f97316",shorts:"#1c1917",num:"#ffffff"}};var zd={id:"ch1_01_lead",chapter:1,title:"\u624B\u672F\u5200\u63D0\u524D\u91CF",match:"\u7B2C\u4E00\u7AE0 \xB7 \u7834\u7EBF\u5165\u95E8",minute:"2 \u62CD \xB7 \u5730\u9762\u76F4\u585E",story:"\u524D\u8170\u5728\u4E2D\u573A\u6301\u7403\u9762\u5BF9 4-1-4-1 \u9632\u7EBF\uFF1A\u4E2D\u950B\u7275\u5236\u4F4F\u53F3\u4E2D\u536B\uFF0C\u8EAB\u540E\u5BF9\u65B9\u540E\u8170\u6B63\u5FEB\u901F\u56DE\u8FFD\u903C\u62A2\uFF0C\u800C\u53F3\u7FFC\u5FEB\u9A6C\u5DF2\u4ECE\u5BF9\u65B9\u5DE6\u540E\u536B\u8EAB\u4FA7\u9AD8\u901F\u659C\u63D2\u808B\u90E8\u8EAB\u540E\uFF01",teach:"\u89C2\u5BDF\u53F3\u8DEF\u9EC4\u8272\u51B2\u523A\u7BAD\u5934\uFF1A\u4E0D\u8981\u4F20\u5411\u961F\u53CB\u811A\u4E0B\uFF0C\u628A\u5730\u9762\u7403\u62D6\u5411\u4ED6\u524D\u65B9\u5373\u5C06\u8DD1\u5230\u7684\u7981\u533A\u53F3\u808B\u7A7A\u5F53\uFF0C\u63A5\u7403\u63A8\u5C04\u8FDC\u89D2\u7834\u95E8\u3002",teams:Od,start:0,beats:[{holder:"am",close:1.5,real:{t:.65,kind:"ground",aim:[41.5,8.2]},tip:"\u76F4\u585E\u53F3\u808B\u7A7A\u5F53\uFF0C\u7ED9\u53F3\u7FFC\u7559\u51FA\u51B2\u523A\u63D0\u524D\u91CF"},{holder:"rw",close:3.2,real:{t:2.35,kind:"shot",corner:"far"},tip:"\u95E8\u5C06\u5C01\u4F4F\u8FD1\u89D2\uFF0C\u8FCE\u7403\u4E00\u811A\u63A8\u5C04\u8FDC\u89D2"}],players:[zt("am","\u524D\u8170",10,"att",[[0,26,-2],[2.5,28,-1.5],[6,30,-1]]),zt("rw","\u53F3\u7FFC",7,"att",[[0,31.5,14.8],[1.2,37,11.2],[2.4,42.6,7.5],[3.6,46.8,5],[6,48.2,4.5]]),zt("st","\u4E2D\u950B",9,"att",[[0,37.2,-6.8],[2.5,39.2,-8.2],[6,40.5,-8.8]]),zt("lw","\u5DE6\u7FFC",11,"att",[[0,27.5,-15.5],[2.5,31.5,-14.8],[6,34.5,-14]]),zt("gk","\u95E8\u5C06",1,"gk",[[0,51,.2],[2.5,50.8,1.4],[6,50.6,2]]),zt("dm1","\u540E\u8170",6,"def",[[0,21.8,-2.2],[1.8,27.2,-1.7],[6,30,-1.2]]),zt("cb1","\u53F3\u4E2D\u536B",4,"def",[[0,38.2,-6.5],[2.5,39.6,-7.8],[6,40.8,-8.2]]),zt("cb2","\u5DE6\u4E2D\u536B",5,"def",[[0,37.8,-1.4],[2.5,38.5,.2],[6,39.2,1]]),zt("lb","\u5DE6\u540E\u536B",3,"def",[[0,30.2,19.2],[2.5,38.2,13.4],[6,43.8,8.8]]),zt("rb","\u53F3\u540E\u536B",2,"def",[[0,36.8,-14.8],[2.5,38.2,-14.2],[6,39.5,-13.6]])]};var Hd={id:"ch2_06_wall",chapter:2,title:"\u6559\u79D1\u4E66\u649E\u5899",match:"\u7B2C\u4E8C\u7AE0 \xB7 \u4F20\u5207\u914D\u5408",minute:"3 \u62CD \xB7 \u4E8C\u8FC7\u4E00\u505A\u5899",story:"\u524D\u8170\u5E26\u7403\u63A8\u8FDB\u906D\u9047\u5BF9\u65B9\u540E\u8170\u6B63\u9762\u5C01\u5835\u4E0E\u8EAB\u540E\u8FFD\u62A2\uFF1B\u4E2D\u950B\u4E3B\u52A8\u4ECE\u9632\u7EBF\u56DE\u64A4\u63A5\u5E94\uFF0C\u53F3\u4E2D\u536B\u7D27\u8DDF\u5176\u80CC\u8EAB\u9876\u9632\uFF0C\u53F3\u808B\u9632\u7EBF\u8EAB\u540E\u77AC\u95F4\u62C9\u5F00\u7A7A\u5F53\uFF01",teach:"\u652F\u70B9\u4E2D\u950B\u80CC\u8EAB\u88AB\u4E2D\u536B\u9876\u4F4F\u65E0\u6CD5\u8F6C\u8EAB\u5F3A\u5C04\u2014\u2014\u63A5\u7403\u987A\u52BF\u4E00\u811A\u659C\u6572\u53F3\u808B\u7A7A\u5F53\uFF0C\u8BA9\u4E0D\u505C\u7403\u524D\u63D2\u7684\u524D\u8170\u5B8C\u6210\u7ECF\u5178\u300CA \u2192 B \u2192 A\u300D\u649E\u5899\u7834\u95E8\uFF01",teams:kd,start:0,beats:[{holder:"am",close:.95,real:{t:.45,kind:"ground",aim:[27.3,-3.4]},tip:"\u5148\u659C\u4F20\u4EA4\u7ED9\u56DE\u64A4\u63A5\u5E94\u7684\u652F\u70B9\u4E2D\u950B"},{holder:"piv",close:1.95,real:{t:1.4,kind:"ground",aim:[42,2.8]},tip:"\u4E2D\u536B\u5DF2\u8D34\u80CC\u9876\u9632\uFF0C\u80CC\u8EAB\u4E00\u811A\u659C\u6572\u53F3\u808B\u7A7A\u5F53\u8FCE\u4E0A\u524D\u8170"},{holder:"am",close:3.95,real:{t:3,kind:"shot",corner:"far"},tip:"\u63A5\u649E\u5899\u56DE\u505A\u5355\u5200\u63A8\u5C04\u8FDC\u89D2\u7834\u95E8"}],players:[zt("am","\u524D\u8170",10,"att",[[0,24.2,6.2],[.6,26.5,5.8],[1.85,35,4.2],[3.05,42.6,2.8],[4.6,47,2.2]]),zt("piv","\u652F\u70B9\u4E2D\u950B",9,"att",[[0,27.6,-3.4],[1.2,27.2,-3.4],[3,28,-3.2],[5,28.8,-3]]),zt("lw","\u5DE6\u8FB9\u950B",11,"att",[[0,35.8,-15.2],[2.5,37.8,-14.5],[5,39.2,-13.8]]),zt("rw","\u53F3\u8FB9\u950B",7,"att",[[0,37.8,13.2],[2.5,40.4,13.8],[5,41.8,14.4]]),zt("cm_safe","\u63A5\u5E94\u4E2D\u573A",18,"att",[[0,20.6,-5.8],[2.5,22.8,-5],[5,25,-4.2]]),zt("gk","\u95E8\u5C06",1,"gk",[[0,51,0],[3,50.8,1],[5,50.6,1.5]]),zt("pr","\u8FFD\u62A2\u4E2D\u573A",14,"def",[[0,20.2,6.5],[1.1,25.8,6],[4,31.5,5]]),zt("dm_w1","\u5DE6\u540E\u8170",8,"def",[[0,32.8,10.6],[2,33.6,10.2],[5,34.5,9.8]]),zt("dm_w2","\u53F3\u540E\u8170",6,"def",[[0,33.2,3.2],[2,34,2.8],[5,34.8,2.5]]),zt("cb_press","\u9876\u9632\u4E2D\u536B",4,"def",[[0,36.4,-4],[.35,36.2,-4],[1.5,29,-3.6],[3,30.8,-3.2],[5,32.5,-2.8]]),zt("cb_cone","\u62D6\u540E\u4E2D\u536B",5,"def",[[0,38.6,-8.8],[2.5,39.6,-9.2],[5,40.5,-9.6]]),zt("rb_guard","\u53F3\u540E\u536B",2,"def",[[0,38.4,-14.8],[2.5,39.8,-14],[5,41,-13.4]]),zt("lb_guard","\u5DE6\u540E\u536B",3,"def",[[0,38.6,11.8],[2.5,40,12.6],[5,41.2,13.2]])]};var ph={id:"ch3_11_chip",chapter:3,title:"\u521D\u8BC6\u6311\u4F20\u8D8A\u9876",match:"\u7B2C\u4E09\u7AE0 \xB7 \u7ACB\u4F53\u653B\u52BF",minute:"2 \u62CD \xB7 \u5F3A\u5236\u9AD8\u7403\u8D8A\u9876",story:"\u5BF9\u624B\u5355\u540E\u8170\u4E0E\u53CC\u4E2D\u524D\u536B\u5728\u5F27\u9876\u524D\u6CBF\u7B51\u8D77\u4E25\u5BC6\u5730\u9762\u62E6\u622A\u5C4F\uFF0C\u53CC\u4E2D\u536B\u5219\u88AB\u6211\u65B9\u5185\u950B\u62C9\u5411\u4E24\u4FA7\u808B\u90E8\u2014\u2014\u4E2D\u8DEF\u9632\u7EBF\u8EAB\u540E\u9732\u51FA\u5F00\u9614\u7EB5\u6DF1\uFF01",teach:"\u6309\u4E0B Q \u952E\uFF08\u6216\u70B9\u51FB\u5E95\u90E8\u300C\u2934 \u9AD8\u7403\u300D\u6309\u94AE\uFF09\u5207\u6362\u84DD\u8272\u629B\u7269\u7EBF\uFF1A\u4E00\u8BB0 19 \u7C73\u8FC7\u9876\u6311\u4F20\u8D8A\u8FC7\u6B63\u9762\u5355\u540E\u8170\uFF0C\u52A9\u653B\u4E2D\u950B\u53CD\u8D8A\u4F4D\u5355\u5200\u7834\u95E8\uFF01",teams:Bd,start:0,beats:[{holder:"am",close:1.25,real:{t:.55,kind:"loft",aim:[42,-.5]},tip:"\u5F00\u542F \u2934 \u9AD8\u7403\uFF08Q\uFF09\uFF0C\u6311\u4F20\u8D8A\u8FC7\u6B63\u9762\u5355\u540E\u8170\u6253\u8FDB\u53CC\u4E2D\u536B\u4E4B\u95F4\u7684\u8EAB\u540E\u7A7A\u5F53"},{holder:"cf",close:3.15,real:{t:2.3,kind:"shot",corner:"far"},tip:"\u5378\u7403\u987A\u52BF\u63A8\u5C04\u53F3\u4FA7\u8FDC\u89D2"}],players:[zt("am","\u524D\u8170",10,"att",[[0,23.5,0],[2,24.8,0],[6,26,0]]),zt("cf","\u950B\u9738",9,"att",[[0,34.5,-.5],[1.3,39.2,-.5],[2.3,42.4,-.5],[4,46.8,-.4]]),zt("lf_pin","\u5DE6\u5185\u950B",11,"att",[[0,36.2,-9.2],[2.5,38.2,-9.8],[5,39.8,-10.2]]),zt("rf_pin","\u53F3\u5185\u950B",7,"att",[[0,36.2,9.2],[2.5,38.2,9.8],[5,39.8,10.2]]),zt("lw_out","\u5DE6\u524D\u536B",8,"att",[[0,22.8,-15.6],[2.5,25.8,-14.8],[5,28.5,-14]]),zt("gk","\u95E8\u5C06",1,"gk",[[0,51.2,-.2],[2.6,50.9,-.6],[6,50.6,-.8]]),zt("pr","\u56DE\u8FFD\u524D\u950B",14,"def",[[0,19.4,-.4],[1.3,24.2,-.1],[5,27,0]]),zt("cdm","\u5355\u540E\u8170",6,"def",[[0,29.8,0],[2.5,31.4,0],[5,32.8,0]]),zt("rcm","\u53F3\u4E2D\u573A",18,"def",[[0,32.6,-4.6],[2.5,33.8,-4],[5,35,-3.5]]),zt("lcm","\u5DE6\u4E2D\u573A",16,"def",[[0,32.8,9.4],[2.5,33.8,8.6],[5,35,8]]),zt("rb","\u53F3\u540E\u536B",2,"def",[[0,36.8,-15.8],[2.5,38,-15],[5,39.2,-14.2]]),zt("rcb","\u53F3\u4E2D\u536B",4,"def",[[0,36.8,-8.4],[2.5,38.2,-8.8],[5,39.4,-9.2]]),zt("lcb","\u5DE6\u4E2D\u536B",5,"def",[[0,36.8,8.4],[2.5,38.2,8.8],[5,39.4,9.2]]),zt("lb","\u5DE6\u540E\u536B",3,"def",[[0,36.8,15.8],[2.5,38,15],[5,39.2,14.2]])]};var Vd=[{id:1,title:"\u7B2C\u4E00\u7AE0 \xB7 \u7834\u7EBF\u5165\u95E8",sub:"\u5730\u9762\u76F4\u585E\u3001\u53CD\u8D8A\u4F4D\u4E0E\u6A2A\u4F20\u89D2\u5EA6"},{id:2,title:"\u7B2C\u4E8C\u7AE0 \xB7 \u4F20\u5207\u914D\u5408",sub:"\u649E\u5899\u4E8C\u8FC7\u4E00\u3001\u8C03\u864E\u79BB\u5C71\u4E0E\u540E\u6392\u76F2\u533A"},{id:3,title:"\u7B2C\u4E09\u7AE0 \xB7 \u7ACB\u4F53\u653B\u52BF",sub:"\u9AD8\u7403\u8D8A\u9876\u3001\u5F31\u4FA7\u8F6C\u79FB\u4E0E\u5FEB\u6162\u53D8\u594F"}],Gd=[{...zd,story:"\u524D\u8170\u6301\u7403\uFF0C\u8EAB\u540E\u7684\u9632\u5B88\u7403\u5458\u6B63\u5728\u8FFD\u8D76\u3002\u53F3\u8FB9\u950B\u5DF2\u7ECF\u8D77\u8DD1\uFF0C\u600E\u6837\u628A\u7403\u9001\u5230\u4ED6\u524D\u9762\uFF0C\u8BA9\u4ED6\u76F4\u63A5\u9762\u5BF9\u95E8\u5C06\uFF1F",teach:"\u6309\u4F4F\u7403\u573A\uFF0C\u62D6\u5411\u53F3\u8FB9\u950B\u524D\u65B9\u7684\u7A7A\u5F53\u3002\u7784\u51C6\u7EBF\u53D8\u7EFF\u540E\u677E\u624B\u4F20\u7403\uFF0C\u63A5\u7403\u540E\u70B9\u300C\u6253\u8FDC\u89D2\u300D\u5C04\u95E8\u3002"},{...Hd,story:"\u524D\u8170\u88AB\u4E24\u4EBA\u5939\u51FB\uFF0C\u4E2D\u950B\u6B63\u56DE\u64A4\u63A5\u5E94\u3002\u8D81\u4E2D\u536B\u8DDF\u51FA\u6765\uFF0C\u548C\u4E2D\u950B\u6253\u4E00\u6B21\u4E8C\u8FC7\u4E00\uFF0C\u51B2\u8FDB\u4ED6\u8EAB\u540E\u7684\u7A7A\u5F53\u3002",teach:"\u5148\u628A\u7403\u4F20\u7ED9\u56DE\u64A4\u7684\u4E2D\u950B\uFF0C\u518D\u628A\u7403\u4F20\u5230\u524D\u8170\u524D\u65B9\u7684\u7A7A\u5F53\u3002\u524D\u8170\u63A5\u7403\u540E\uFF0C\u70B9\u300C\u6253\u8FDC\u89D2\u300D\u5C04\u95E8\u3002"},{...ph,minute:"2 \u62CD \xB7 \u9AD8\u7403\u8D8A\u9876",story:"\u4E2D\u573A\u7403\u5458\u5C01\u4F4F\u4E86\u5730\u9762\u4F20\u7403\u8DEF\u7EBF\uFF0C\u4E24\u540D\u4E2D\u536B\u5374\u88AB\u62C9\u5411\u4E24\u8FB9\u3002\u8BD5\u8BD5\u4ECE\u9632\u5B88\u7403\u5458\u5934\u9876\u628A\u7403\u9001\u5230\u4E2D\u950B\u524D\u65B9\u3002",teach:"\u70B9\u5E95\u90E8\u300C\u9AD8\u7403\u300D\uFF0C\u62D6\u5411\u4E24\u540D\u4E2D\u536B\u8EAB\u540E\u7684\u7A7A\u5F53\uFF0C\u677E\u624B\u6311\u4F20\u3002\u4E2D\u950B\u63A5\u7403\u540E\uFF0C\u70B9\u300C\u6253\u8FDC\u89D2\u300D\u5C04\u95E8\u3002",beats:ph.beats.map((n,t)=>t===0?{...n,tip:"\u70B9\u300C\u9AD8\u7403\u300D\uFF0C\u6311\u4F20\u5230\u4E24\u540D\u4E2D\u536B\u8EAB\u540E\u7684\u7A7A\u5F53"}:n)}];var Wd={bendRatio:.12,maxBend:6,minDistance:8,arriveSpeed:14,maxSpeed:26,decel:3.5},Cr=[{key:"bendRatio",label:"\u5F2F\u66F2\u6BD4\u4F8B\uFF08\u6700\u5927\u504F\u79FB / \u76F4\u7EBF\u8DDD\u79BB\uFF09",min:0,max:.5,step:.01},{key:"maxBend",label:"\u6700\u5927\u4FA7\u5411\u504F\u79FB\uFF08\u7C73\uFF09",min:0,max:12,step:.1},{key:"minDistance",label:"\u5F27\u7EBF\u8D77\u4F20\u6700\u77ED\u8DDD\u79BB\uFF08\u7C73\uFF0C\u4EE5\u5185\u6309\u666E\u901A\u5730\u9762\u7403\uFF09",min:0,max:30,step:.5},{key:"arriveSpeed",label:"\u5230\u70B9\u76EE\u6807\u901F\u5EA6\uFF08\u7C73 / \u79D2\uFF09",min:1,max:25,step:.1},{key:"maxSpeed",label:"\u51FA\u7403\u6700\u9AD8\u901F\u5EA6\uFF08\u7C73 / \u79D2\uFF09",min:5,max:35,step:.1},{key:"decel",label:"\u6EDA\u52A8\u51CF\u901F\u5EA6\uFF08\u7C73 / \u79D2\xB2\uFF09",min:.1,max:10,step:.1}];function mh(n={}){let t={...Wd};for(let e of Cr){let i=n[e.key];typeof i=="number"&&Number.isFinite(i)&&(t[e.key]=Math.max(e.min,Math.min(e.max,i)))}return t}function gh(n){let t=mh(n.curveParams),e=[n.aim[0]-n.from[0],n.aim[1]-n.from[1]],i=Math.max(.01,Math.hypot(e[0],e[1])),s=Number.isFinite(n.curve)?Math.max(-1,Math.min(1,n.curve)):1,r=i<t.minDistance?0:Math.min(i*t.bendRatio,t.maxBend)*s,o=Math.abs(r)>1e-4,a=o?(i*i/4+r*r)/(2*Math.abs(r)):1/0,l=o?Math.asin(i/2/a):0;return{settings:t,chord:e,chordLength:i,normal:[-e[1]/i,e[0]/i],radius:a,halfAngle:l,bend:r,length:o?a*l*2:i}}function Xd(n,t){let e=gh(n);if(!e.halfAngle){let[a,l]=[e.chord[0]/e.chordLength,e.chord[1]/e.chordLength];return{point:[n.from[0]+a*t,n.from[1]+l*t],tangent:[a,l]}}let i=Math.sign(e.bend),s=[(n.from[0]+n.aim[0])/2,(n.from[1]+n.aim[1])/2],r=[s[0]+e.normal[0]*i*(Math.abs(e.bend)-e.radius),s[1]+e.normal[1]*i*(Math.abs(e.bend)-e.radius)],o=Math.atan2(n.from[1]-r[1],n.from[0]-r[0])-i*t/e.radius;return{point:[r[0]+e.radius*Math.cos(o),r[1]+e.radius*Math.sin(o)],tangent:[i*Math.sin(o),-i*Math.cos(o)]}}function xa(n,t=0){return Xd(n,gh(n).length*t).tangent}function Yd(n,t){let e=gh(n),{decel:i}=e.settings,s=Math.min(e.settings.maxSpeed*(n.power??1),Math.sqrt(e.settings.arriveSpeed**2+2*i*e.length)),r=s**2-2*i*e.length;n.dir=xa(n),n.targetT=r>=0?(s-Math.sqrt(r))/i:null;let o=[];for(let a=t;a<=Math.min(s/i,6.5);a+=t){let{point:l,tangent:h}=Xd(n,s*a-.5*i*a*a);o.push([a,l[0],.11,l[1],Math.max(0,s-i*a),h[0],h[1]])}return o}var En=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Ir=n=>typeof n=="number"&&Number.isFinite(n);function xh(n){if(Array.isArray(n))return n.map(xh);if(En(n)){let t={};for(let[e,i]of Object.entries(n))e.startsWith("_")||["__proto__","constructor","prototype"].includes(e)||i!==void 0&&typeof i!="function"&&(t[e]=xh(i));return t}return n}function Zi(n){if(!En(n))throw new TypeError("\u5173\u5361\u5FC5\u987B\u662F\u5BF9\u8C61");let t=xh(n);for(let e of["title","match","minute","story","teach"])t[e]??="";t.start??=0,t.teams??={};for(let[e,i]of[["att","#c8102e"],["def","#2b4a90"],["gk","#ff9a3c"]])t.teams[e]={name:e==="att"?"\u8FDB\u653B\u961F":e==="def"?"\u9632\u5B88\u961F":"\u95E8\u5C06",shirt:i,shorts:i,num:"#ffffff",...t.teams[e]};if(Array.isArray(t.players))for(let e of t.players)En(e)&&Array.isArray(e.track)&&e.track.sort((i,s)=>i[0]-s[0]);return t}function qd(n){let t=[];if(!En(n))return["\u5173\u5361\u5FC5\u987B\u662F\u5BF9\u8C61"];let e=(r,o)=>{(!Ir(r)||r<0||r>120)&&t.push(`${o}\u5FC5\u987B\u662F 0\u2013120 \u79D2\u7684\u6709\u9650\u6570\u5B57`)},i=(r,o)=>{(!Array.isArray(r)||r.length!==2||!r.every(Ir)||Math.abs(r[0])>52.5||Math.abs(r[1])>34)&&t.push(`${o}\u5FC5\u987B\u4E3A\u7403\u573A\u5185\u7684 [x,z] \u5750\u6807\uFF08\xB152.5 / \xB134 \u7C73\uFF09`)};(typeof n.id!="string"||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/.test(n.id))&&t.push("\u5173\u5361 ID \u987B\u4E3A 1\u201380 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u77ED\u6A2A\u7EBF");for(let r of["title","match","minute","story","teach"])n[r]!==void 0&&typeof n[r]!="string"&&t.push(`${r}\u5FC5\u987B\u662F\u6587\u5B57`);if((typeof n.title!="string"||!n.title.trim())&&t.push("\u5173\u5361\u6807\u9898\u4E0D\u80FD\u4E3A\u7A7A"),e(n.start??0,"\u5F00\u59CB\u65F6\u95F4"),n.curveParams!==void 0)if(!En(n.curveParams))t.push("curveParams \u5FC5\u987B\u662F\u5BF9\u8C61");else{for(let r of Object.keys(n.curveParams))Cr.some(o=>o.key===r)||t.push(`\u672A\u77E5\u5F27\u7EBF\u7403\u53C2\u6570 ${r}`);for(let r of Cr){let o=n.curveParams[r.key];o!==void 0&&(!Ir(o)||o<r.min||o>r.max)&&t.push(`${r.label}\u987B\u4E3A ${r.min}\u2013${r.max} \u7684\u6709\u9650\u6570\u5B57`)}}let s=new Map;if(!Array.isArray(n.players)||n.players.length<2||n.players.length>22)t.push("\u9700\u8981 2\u201322 \u540D\u7403\u5458\uFF08\u7B26\u5408 11 \u4EBA\u5236\u8DB3\u7403\u6BD4\u8D5B\u4E0A\u9650\uFF09");else{n.players.forEach((l,h)=>{let c=`\u7403\u5458 ${h+1}`;if(!En(l)){t.push(`${c}\u5FC5\u987B\u662F\u5BF9\u8C61`);return}if((typeof l.id!="string"||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/.test(l.id)||s.has(l.id))&&t.push(`${c} ID \u65E0\u6548\u6216\u91CD\u590D`),s.set(l.id,l),(typeof l.name!="string"||!l.name.trim())&&t.push(`${c}\u59D3\u540D\u4E0D\u80FD\u4E3A\u7A7A`),(!Number.isInteger(l.num)||l.num<0||l.num>99)&&t.push(`${c}\u53F7\u7801\u987B\u4E3A 0\u201399 \u7684\u6574\u6570`),["att","def","gk"].includes(l.role)||t.push(`${c}\u89D2\u8272\u987B\u4E3A att / def / gk`),!Array.isArray(l.track)||!l.track.length||l.track.length>500)t.push(`${c}\u9700\u8981 1\u2013500 \u4E2A\u5173\u952E\u5E27`);else{let u=new Set;l.track.forEach((d,f)=>{if(!Array.isArray(d)||d.length!==3){t.push(`${c}\u5173\u952E\u5E27 ${f+1}\u5FC5\u987B\u4E3A [t,x,z]`);return}e(d[0],`${c}\u5173\u952E\u5E27 ${f+1}\u65F6\u95F4`),i(d.slice(1),`${c}\u5173\u952E\u5E27 ${f+1}`),u.has(d[0])&&t.push(`${c}\u5173\u952E\u5E27\u65F6\u95F4\u91CD\u590D`),u.add(d[0])})}});let r=n.players.filter(l=>l?.role==="att").length,o=n.players.filter(l=>l?.role==="def").length,a=n.players.filter(l=>l?.role==="gk").length;(r<1||r>11)&&t.push("\u8FDB\u653B\u7403\u5458\u987B\u4E3A 1\u201311 \u4EBA"),(o<1||o>10)&&t.push("\u9632\u5B88\u5916\u573A\u7403\u5458\u987B\u4E3A 1\u201310 \u4EBA\uFF08\u542B\u95E8\u5C06\u5355\u65B9\u4E0D\u8D85\u8FC7 11 \u4EBA\uFF09"),a!==1&&t.push("\u9700\u8981\u4E14\u53EA\u80FD\u6709\u4E00\u540D\u95E8\u5C06")}if(!Array.isArray(n.beats)||!n.beats.length||n.beats.length>50)t.push("\u9700\u8981 1\u201350 \u4E2A\u8282\u62CD");else{let r=-1;n.beats.forEach((o,a)=>{let l=`\u8282\u62CD ${a+1}`;if(!En(o)||!En(o.real)){t.push(`${l}\u7F3A\u5C11 real \u51B3\u7B56`);return}if(s.get(o.holder)?.role!=="att"&&t.push(`${l}\u6301\u7403\u4EBA\u5FC5\u987B\u5F15\u7528\u8FDB\u653B\u7403\u5458 ID`),e(o.close,`${l}\u622A\u6B62\u65F6\u95F4`),e(o.real.t,`${l}\u51FA\u7403\u65F6\u95F4`),(o.real.t<(n.start??0)||o.real.t<=r||o.close<o.real.t)&&t.push(`${l}\u65F6\u95F4\u987B\u9012\u589E\u3001\u4E0D\u5F97\u65E9\u4E8E\u5F00\u59CB\u65F6\u95F4\uFF0C\u4E14 close \u2265 real.t`),r=o.real.t,["ground","loft","curve","shot"].includes(o.real.kind)||t.push(`${l}\u7C7B\u578B\u987B\u4E3A ground / loft / curve / shot`),o.real.curve!==void 0&&(o.real.kind!=="curve"||!Ir(o.real.curve)||Math.abs(o.real.curve)>1)&&t.push(`${l}\u5F2F\u66F2\u91CF\u53EA\u7528\u4E8E curve\uFF0C\u987B\u4E3A -1\u20131 \u7684\u6709\u9650\u6570\u5B57`),o.real.kind==="shot"?(o.real.goalZ!==void 0?!Ir(o.real.goalZ)||Math.abs(o.real.goalZ)>34:!["near","far"].includes(o.real.corner))&&t.push(`${l}\u5C04\u95E8\u9700\u8981 near / far \u89D2\u6216\u6709\u9650 goalZ`):i(o.real.aim,`${l}\u843D\u70B9`),o.tip!==void 0&&typeof o.tip!="string"&&t.push(`${l}\u63D0\u793A\u5FC5\u987B\u662F\u6587\u5B57`),o.lockKind!==void 0&&typeof o.lockKind!="boolean"&&t.push(`${l}\u7403\u79CD\u9501\u5FC5\u987B\u662F\u5E03\u5C14\u503C`),o.unaware!==void 0){let h=o.unaware;En(h)?(e(h.delay,`${l}\u80CC\u8EAB\u5EF6\u8FDF`),h.ids!=="all"&&(!Array.isArray(h.ids)||h.ids.some(c=>!s.has(c)||s.get(c).role==="att"))&&t.push(`${l}\u80CC\u8EAB\u540D\u5355\u987B\u4E3A all \u6216\u9632\u5B88\u65B9 ID \u6570\u7EC4`)):t.push(`${l}\u80CC\u8EAB\u8BBE\u7F6E\u5FC5\u987B\u662F\u5BF9\u8C61`)}})}if(n.teams!==void 0&&!En(n.teams))t.push("teams \u5FC5\u987B\u662F\u5BF9\u8C61");else for(let r of["att","def","gk"]){let o=n.teams?.[r];if(o!==void 0){if(!En(o)){t.push(`${r}\u961F\u670D\u5FC5\u987B\u662F\u5BF9\u8C61`);continue}o.name!==void 0&&typeof o.name!="string"&&t.push(`${r}\u961F\u540D\u5FC5\u987B\u662F\u6587\u5B57`);for(let a of["shirt","shorts","num"])o[a]!==void 0&&!/^#[0-9a-f]{6}$/i.test(o[a])&&t.push(`${r}.${a}\u987B\u4E3A\u516D\u4F4D HEX \u989C\u8272`)}}return t}var te=n=>document.getElementById(n),$d=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Zd(n){return[1,2,3].map(t=>t<=n?'<span class="on">\u2605</span>':'<span class="off">\u2605</span>').join("")}function Jd(n,t,e,i,s={}){let r=n.filter(u=>t[u.id]).length,o=n.findIndex(u=>!t[u.id]),a=u=>o!==-1&&u>o,l=o===-1?e:o;Number.isInteger(s.selectedIndex)&&n[s.selectedIndex]&&(l=s.selectedIndex),te("careerCount").textContent=`${r} / ${n.length}`,te("careerFill").style.width=`${r/n.length*100}%`,te("careerStars").textContent=`\u2605 ${n.reduce((u,d)=>u+(t[d.id]||0),0)} / ${n.length*3} \u661F`,te("btnGift").classList.toggle("hidden",r!==n.length);let h=te("chapterTabs");h.replaceChildren(),n.forEach((u,d)=>{let f=document.createElement("button");f.type="button",f.className="chapter-tab",f.textContent=Vd.find(g=>g.id===u.chapter).title.split(" \xB7 ").pop(),f.onclick=()=>{l=d,c()},h.appendChild(f)});function c(){Array.from(h.children).forEach((v,I)=>{v.classList.toggle("active",I===l),v.setAttribute("aria-pressed",String(I===l))});let u=n[l],d=a(l),f=t[u.id]||0;te("selectedNumber").textContent=`MISSION ${String(l+1).padStart(2,"0")}`,te("selectedState").textContent=d?"\u5C1A\u672A\u89E3\u9501":f?"\u5DF2\u901A\u5173 \xB7 \u53EF\u91CD\u73A9":"\u51C6\u5907\u6311\u6218",te("selectedState").classList.toggle("is-locked",d),te("selectedMeta").textContent=`${u.minute||""} / ${u.match}`,te("selectedTitle").textContent=u.title,te("selectedStory").textContent=u.story,te("selectedHint").textContent=d?`\u5148\u901A\u5173\u7B2C ${o+1} \u5173\u300C${n[o].title}\u300D`:f?"\u91CD\u73A9\u4E0D\u4F1A\u8986\u76D6\u4F60\u7684\u6700\u9AD8\u661F\u7EA7":"\u5148\u9605\u8BFB\u6218\u672F\uFF0C\u518D\u4E0A\u573A\u7834\u89E3\u9632\u7EBF",te("btnChallenge").disabled=d,te("btnChallenge").textContent=d?"\u6309\u987A\u5E8F\u901A\u5173\u540E\u89E3\u9501":f?"\u518D\u6B21\u6311\u6218  \u2192":"\u5F00\u59CB\u6311\u6218  \u2192",te("btnChallenge").onclick=()=>{a(l)||i(l)};let g=s.replaySummary?.(u.id);te("btnSavedReplay").classList.toggle("hidden",!g),te("savedReplaySummary").textContent=g?`\u4E0A\u6B21\u901A\u5173 \xB7 ${"\u2605".repeat(g.stars)} \xB7 ${g.kicks} \u811A \xB7 ${g.seconds.toFixed(1)}s`:"",te("btnSavedReplay").onclick=()=>s.onReplay?.(l);let _=u.players.map(v=>({...v,pos:v.track?.[0]?.slice(1,3)})).filter(v=>Array.isArray(v.pos)),x=_.map(v=>v.pos),m=x.map(v=>v[0]),S=x.map(v=>v[1]),T=Math.min(22,...m)-4,y=Math.max(53,...m)+3,L=Math.min(-16,...S)-4,R=Math.max(16,...S)+4,C=v=>24+(v-T)/(y-T)*312,E=v=>18+(v-L)/(R-L)*164,M=_.map(v=>`<g><circle cx="${C(v.pos[0])}" cy="${E(v.pos[1])}" r="${v.role==="att"?9:7}" fill="${v.role==="att"?"#eee3a7":v.role==="gk"?"#e4a26c":"#64867d"}" stroke="#0f2524" stroke-width="2"/><text x="${C(v.pos[0])}" y="${E(v.pos[1])+3}" text-anchor="middle" font-size="8" font-weight="700" fill="#0f2524">${$d(v.num||"")}</text></g>`).join("");te("tacticPreview").innerHTML=`<svg viewBox="0 0 360 200" role="img" aria-label="${$d(u.title)}\u521D\u59CB\u7AD9\u4F4D"><defs><pattern id="pitchStripe" width="52" height="200" patternUnits="userSpaceOnUse"><rect width="26" height="200" fill="#ffffff" opacity=".025"/></pattern></defs><rect x="12" y="10" width="336" height="180" rx="5" fill="#173c34"/><rect x="12" y="10" width="336" height="180" fill="url(#pitchStripe)"/><g fill="none" stroke="#a6c1ad" stroke-opacity=".3"><rect x="24" y="18" width="312" height="164"/><path d="M270 48H336M270 48V152H336M310 76H336M310 76V124H336"/><path d="M270 76 Q246 100 270 124"/><path d="M24 70 Q56 100 24 130"/></g>${M}</svg><div class="pitch-caption"><span><i></i>\u8FDB\u653B <i class="defender"></i>\u9632\u5B88</span><span>\u521D\u59CB\u7AD9\u4F4D \xB7 \u975E\u89E3\u6CD5</span></div>`}c(),te("menu").querySelector(".menu-panel").scrollTop=0}var Kd=te("graduation");function _h(){te("copyNotice").textContent="\u9886\u53D6\u4E13\u5C5E\u793C\u5305\u7801\uFF0C\u62DB\u52DF\u8DB3\u575B\u4F20\u5947",te("copyGift").textContent="\u590D\u5236",Kd.showModal()}te("btnGift").onclick=_h;te("closeGift").onclick=()=>Kd.close();te("copyGift").onclick=async()=>{let n=te("giftCode");te("copyGift").textContent="\u590D\u5236";try{await navigator.clipboard.writeText(n.value)}catch{n.focus(),n.select(),n.setSelectionRange(0,n.value.length);try{if(!document.execCommand("copy"))throw new Error}catch{te("copyNotice").textContent="\u8BF7\u957F\u6309\u4E0A\u65B9\u793C\u5305\u7801\uFF0C\u9009\u62E9\u300C\u590D\u5236\u300D";return}}te("copyGift").textContent="\u5DF2\u590D\u5236",te("copyNotice").textContent="\u793C\u5305\u7801\u5DF2\u590D\u5236\uFF0C\u5FEB\u53BB\u62DB\u52DF\u8DB3\u575B\u4F20\u5947"};var rt={HL:52.5,HW:34,GOAL_HW:3.66,GOAL_H:2.44,BOX_X:36,BOX_HW:20.16},nn={g:9.81,decel:3.25,arriveSpeed:7.35,maxPass:23.5,loftAngle:.56,shotSpeed:27,dt:1/60},Ae=nn.dt,Fe={att:{react:.12,speed:7,acc:10.5,reach:1.02,bonus:0},def:{react:.22,speed:6.35,acc:9.6,reach:1.15,bonus:.25},gk:{react:.17,speed:7,acc:24,reach:1.32,bonus:.35}},pe={receivePress:1.25,shotPress:1.7,tackle:1.12,tackleGrace:.28,markGap:2.15,containGap:2.25,holdWalk:1.65,maxCtrl:19.5,aerial:.32,tolT:.65,tolD:5.2,goalZTol:2.5,offsetDecay:1,endExtra:16,deadWait:3,meetSpeed:2.5,meetLead:.28},Et=Math.hypot;function yh(n){return n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function Kt(n,t,e=[1,0]){let i=Et(n,t);return i>1e-6?[n/i,t/i]:[e[0],e[1]]}function tf(n,t){return n>rt.BOX_X&&Math.abs(t)<rt.BOX_HW}function Lr(n,t,e,i,s,r){let o=s-e,a=r-i,l=o*o+a*a;if(l<1e-6)return{u:0,d:Et(n-e,t-i),cx:e,cz:i};let h=oe(((n-e)*o+(t-i)*a)/l,0,1),c=e+o*h,u=i+a*h;return{u:h,d:Et(n-c,t-u),cx:c,cz:u}}function By(n){if(n.role!=="def")return n.role;if(["stealer","blocker","stopper","screener"].includes(n.trait))return n.trait;let t=`${n.id} ${n.name}`.toLowerCase(),e=n.track?.[0]?.[1]??35;return/press|pr|fw|抢|逼|追|锋/.test(t)?"stealer":/stop|pin|盯/.test(t)?"stopper":/cb|wb|rb|lb|中卫|后卫|翼卫|卫/.test(t)||e>=35.5?"blocker":"screener"}function vh(n,t){let e=n.length;if(t<=n[0][0])return[n[0][1],n[0][2]];if(t>=n[e-1][0])return[n[e-1][1],n[e-1][2]];let i=0;for(;i<e-2&&t>n[i+1][0];)i++;let s=n[Math.max(0,i-1)],r=n[i],o=n[i+1],a=n[Math.min(e-1,i+2)],l=(t-r[0])/(o[0]-r[0]),h=l*l,c=h*l,u=(d,f,g,_)=>.5*(2*f+(-d+g)*l+(2*d-5*f+4*g-_)*h+(-d+3*f-3*g+_)*c);return[u(s[1],r[1],o[1],a[1]),u(s[2],r[2],o[2],a[2])]}var Pr=60,Mh=16,_a=new WeakMap;function Gs(n,t){let e=_a.get(n.track);if(!e){let o=Pr*Mh+1;e=new Float32Array(o*2);for(let a=0;a<o;a++){let l=vh(n.track,a/Pr);e[2*a]=l[0],e[2*a+1]=l[1]}_a.set(n.track,e)}if(t<=0)return[e[0],e[1]];let i=t*Pr,s=Math.floor(i);if(s>=Pr*Mh)return vh(n.track,t);let r=i-s;return[e[2*s]+(e[2*s+2]-e[2*s])*r,e[2*s+1]+(e[2*s+3]-e[2*s+1])*r]}function ba(n){if(n.kind==="curve")return Yd(n,Ae);let{g:t,decel:e}=nn,[i,s]=n.from,r=n.aim[0]-i,o=n.aim[1]-s,a=Math.max(.01,Et(r,o));r/=a,o/=a;let l=n.power??1,h=[];if(n.kind==="ground"){let c=nn.maxPass*l,u=Math.min(c,Math.sqrt(nn.arriveSpeed**2+2*e*a)),d=u/e;for(let f=Ae;f<=Math.min(d,6.5);f+=Ae){let g=u*f-.5*e*f*f;h.push([f,i+r*g,.11,s+o*g,Math.max(0,u-e*f)])}}else if(n.kind==="loft"){let c=nn.loftAngle,u=l<.85?14.2:24,d=Math.min(u,Math.sqrt(a*t/Math.sin(2*c))*Math.min(1,l+.08)),f=d*Math.cos(c),g=d*Math.sin(c),_=2*g/t,x=f*_,m=f*.4,S=m/e;for(let T=Ae;T<=6.5;T+=Ae)if(T<=_){let y=f*T;h.push([T,i+r*y,Math.max(.11,g*T-.5*t*T*T),s+o*y,f])}else{let y=T-_;if(y>S)break;let L=x+m*y-.5*e*y*y;h.push([T,i+r*L,.11,s+o*L,Math.max(0,m-e*y)])}n.landT=_}else{let c=nn.shotSpeed*l;for(let u=Ae;u<=2.8;u+=Ae){let d=c*u-.85*u*u;h.push([u,i+r*d,.35,s+o*d,Math.max(4,c-1.7*u)])}}return n.dir=[r,o],h}function ef(n,t,e,i=null,s){if(!e&&i!==null)return nf(n,{kind:"curve",aim:t,curve:i},s);if(t[0]>rt.HL-3&&Math.abs(t[1])<10&&!e){let o=t[0]-n[0],a=t[1]-n[1];return{kind:"shot",from:n,aim:[n[0]+o*3,n[1]+a*3],goalZ:o>0?n[1]+a*(rt.HL-n[0])/o:99}}return{kind:e?"loft":"ground",from:n,aim:t}}function zy(n,t){let e=rt.HL-n[0],i=t-n[1];return{kind:"shot",from:n,aim:[n[0]+e*3,n[1]+i*3],goalZ:t}}function Hy(n,t){let e=n>=0?1:-1;return(t==="near"?e:-e)*3.15}function nf(n,t,e){return t.kind==="shot"?zy(n,t.goalZ!==void 0?t.goalZ:Hy(n[1],t.corner)):t.kind==="curve"?Math.hypot(t.aim[0]-n[0],t.aim[1]-n[1])<mh(e).minDistance?{kind:"ground",from:n,aim:t.aim}:{kind:"curve",from:n,aim:t.aim,curve:t.curve??1,curveParams:e}:{kind:t.kind==="loft"?"loft":"ground",from:n,aim:t.aim}}function Sa(n){return n.kind==="shot"?{kind:"shot",goalZ:n.goalZ}:n.kind==="curve"?{kind:"curve",aim:n.aim,curve:n.curve??1}:{kind:n.kind,aim:n.aim}}function Vy(n){let t=n[0]-rt.HL,e=n[1],i=Math.max(.01,Et(t,e)),s=Math.min(2.2,.12*i);return[rt.HL+t/i*s,oe(e/i*s+e*.04,-2.25,2.25)]}function ae(n,t){return n.pl[n.idx[t]]}function sf(n,t){if(t.role==="att")return!1;if(n.holder&&n.beat>=0){let e=n.level.beats[n.beat];if(e?.unaware&&e.holder===n.holder)return e.unaware.ids==="all"||e.unaware.ids.includes(t.id)}return n.flight?.unaware&&n.t<n.flight.unaware.until?n.flight.unaware.ids==="all"||n.flight.unaware.ids.includes(t.id):!1}function Dr(n,t,e=2.45){let i=rt.HL-t.pos[0],s=-t.pos[1]*.5,[r,o]=Kt(i,s),a=null,l=e;for(let h of n.pl){if(h.role!=="def")continue;let c=h.pos[0]-t.pos[0],u=h.pos[1]-t.pos[1],d=Et(c,u);if(d>=l||d<1e-5)continue;(c*r+u*o)/d>.42&&(l=d,a=h)}return a?{s:a,d:l}:null}function Gy(n){let t=ae(n,n.holder),e=t?t.pos:[30,0];for(let i of n.pl){let s=Gs(i.p,Math.min(n.t+.15,i.p.track.at(-1)[0])),r=(s[0]-i.pos[0])/.15,o=(s[1]-i.pos[1])/.15,a=Et(r,o);if(sf(n,i)){i.head=[1,0],i.stance="normal";continue}if(i.role==="att")if(a>1.2)i.head=[r/a,o/a],i.stance=a>4.2?"sprint":"normal";else if(i===t){let l=r<=.5?Dr(n,i,2.45):null;l?(i.head=Kt(i.pos[0]-l.s.pos[0],i.pos[1]-l.s.pos[1],[-1,0]),i.stance="shield"):(i.head=Kt(rt.HL-i.pos[0],-i.pos[1]*.25),i.stance="normal")}else Dr(n,i,2.3)?(i.head=Kt(e[0]-i.pos[0],e[1]-i.pos[1],[-1,0]),i.stance="shield"):(i.head=Kt((e[0]-i.pos[0])*.55+7,(e[1]-i.pos[1])*.55),i.stance="normal");else if(i.role==="gk")i.head=Kt(e[0]-i.pos[0],e[1]-i.pos[1],[-1,0]),i.stance="jockey";else if(a>=4)i.head=[r/a,o/a],i.stance="sprint";else if(i.pos[0]>=36&&r>=-1){let l=Kt(e[0]-i.pos[0],e[1]-i.pos[1],[-1,0]),h=i.pos[1]>=e[1]?-.75:.75;i.head=Kt(l[0]*.78+.12*.22,l[1]*.78+h*.22,l),i.stance="jockey"}else i.head=Kt(e[0]-i.pos[0],e[1]-i.pos[1],[-1,0]),i.stance="jockey"}}function Wy(n,t){let e=Et(t.vel[0],t.vel[1]),i=n.holder?ae(n,n.holder).pos:n.ball,s=t.head;if(sf(n,t))s=[1,0],t.stance="normal";else if(t.role==="gk")t.stance=e>4.5?"sprint":"jockey",s=Kt(n.ball[0]-t.pos[0],n.ball[1]-t.pos[1],[-1,0]);else if(t.role==="def"){let c=null;if(t.mode==="ai"&&n.t>=t.react&&(t.beh?.type==="go"&&t.beh.pt&&Et(t.beh.pt[0]-t.pos[0],t.beh.pt[1]-t.pos[1])>1||t.beh?.type==="press"&&!n.holder&&t.home[0]>=35&&t.beh.pt&&t.beh.pt[0]>=41.5&&Math.abs(t.beh.pt[1])<=15.5&&t.beh.pt[0]>t.pos[0]+2.2)&&(c=t.beh.pt),c)t.stance="sprint",s=Kt(c[0]-t.pos[0],c[1]-t.pos[1],t.head);else if(e>=4.2)t.stance="sprint",s=[t.vel[0]/e,t.vel[1]/e];else if(t.beh?.type==="mark"){let u=ae(n,t.beh.id);t.stance="jockey";let d=Kt(i[0]-t.pos[0],i[1]-t.pos[1],[-1,0]),f=u?Kt(u.pos[0]-t.pos[0],u.pos[1]-t.pos[1],d):d;s=Kt(d[0]*.65+f[0]*.35,d[1]*.65+f[1]*.35,d)}else t.stance="jockey",s=Kt(i[0]-t.pos[0],i[1]-t.pos[1],[-1,0])}else{let c=t.mode==="ai"&&(t.beh?.type==="go"||t.beh?.type==="pass_move")&&n.t>=t.react?t.beh.pt:null;if(t.id===n.holder){let u=Dr(n,t,2.45);u&&t.head[0]<.35?(t.stance="shield",s=Kt(t.pos[0]-u.s.pos[0],t.pos[1]-u.s.pos[1],t.head)):(t.stance=e>3.8?"sprint":"normal",s=e>1?[t.vel[0]/e,t.vel[1]/e]:Kt(rt.HL-t.pos[0],-t.pos[1]*.3,[1,0]))}else c&&Et(c[0]-t.pos[0],c[1]-t.pos[1])>.8?(t.stance=e>4?"sprint":"normal",s=Kt(c[0]-t.pos[0],c[1]-t.pos[1],t.head)):e>1.25?(t.stance=e>4.2?"sprint":"normal",s=[t.vel[0]/e,t.vel[1]/e]):(t.stance="normal",s=Kt((i[0]-t.pos[0])*.6+6.5,(i[1]-t.pos[1])*.6,[1,0]))}let r=Math.atan2(t.head[1],t.head[0]),o=Math.atan2(s[1],s[0]),a=o-r;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;let l=(e>4.8?4.4:e>2.2?5.2:5.8)*Ae,h=Math.abs(a)<=l?o:r+Math.sign(a)*l;t.head=[Math.cos(h),Math.sin(h)]}function Xs(n,t={}){let e=n.start||0,i={},s=n.players.map((o,a)=>{i[o.id]=a;let l=vh(o.track,e);return{id:o.id,role:o.role,trait:By(o),home:[l[0],l[1]],p:o,mode:"script",off:null,pos:[l[0],l[1]],vel:[0,0],head:[o.role==="att"?1:-1,0],stance:o.role==="att"?"normal":"jockey",beh:null,react:0}}),r={level:n,t:e,pl:s,idx:i,onScript:!0,force:!!t.force,beat:0,holder:n.beats[0].holder,tRecv:e,ball:[0,0],ballY:.11,flight:null,result:null,kicks:[],offAt:null,limit:Math.max(22,n.beats[n.beats.length-1].close+pe.endExtra)};for(let o of s)rf(o,e);return Gy(r),Eh(r),r}function wi(n){let t=structuredClone(n),e=n.level&&n.level.players,i=t.level&&t.level.players;if(e&&i)for(let s=0;s<e.length&&s<i.length;s++){let r=e[s]&&e[s].track,o=i[s]&&i[s].track;if(!r||!o)continue;let a=_a.get(r);a&&a.length===(Pr*Mh+1)*2&&_a.set(o,a)}return n.level&&t.level&&n.level.beats&&n.level.beats.length&&bh.set(t.level,uf(n.level)),t}function ya(n,t){if(n.ramp){let i=yh((t-n.t0)/n.dur);return[n.sx+(n.dx-n.sx)*i,n.sz+(n.dz-n.sz)*i]}let e=yh(1-(t-n.t0)/pe.offsetDecay);return[n.dx*e,n.dz*e]}function rf(n,t){let e=Gs(n.p,t),i=Gs(n.p,t-Ae),s=[0,0],r=[0,0];n.off&&(s=ya(n.off,t),r=ya(n.off,t-Ae),!n.off.ramp&&t-n.off.t0>pe.offsetDecay+Ae&&(n.off=null)),n.pos=[e[0]+s[0],e[1]+s[1]],n.vel=[(e[0]+s[0]-i[0]-r[0])/Ae,(e[1]+s[1]-i[1]-r[1])/Ae]}function ti(n,t,e,i){let s=t.mode==="ai";t.mode="ai",t.off=null,t.beh=e,s||(t.react=n.t+i)}function Qd(n,t){if(t.role!=="att")return;let e=Gs(t.p,n.t);t.off={dx:t.pos[0]-e[0],dz:t.pos[1]-e[1],t0:n.t},t.mode="script",t.beh=null}function Ws(n,t,e){let i=null,s=1/0;for(let r of n.pl){if(r.role!=="def"||r===e)continue;let o=Et(r.pos[0]-t[0],r.pos[1]-t[1]);o<s&&(s=o,i=r)}return{s:i,d:s}}function Ur(n){let t=-1/0,e=-1/0;for(let i of n.pl){if(i.role==="att")continue;let s=i.pos[0];s>=t?(e=t,t=s):s>e&&(e=s)}return e>-1/0?e:0}function Xy(n,t){let e=n.holder?ae(n,n.holder).pos:n.flight?.focus||n.ball,i=Ur(n);if(t.pos[0]>Math.max(e[0],i)+.15)return{tgt:[Math.max(e[0]-1,i-1.3),oe(t.home[1]*.7+t.pos[1]*.3,-29,29)],spd:Fe.att.speed*.78};let s=t.home[0]>=31.5||t.pos[0]>=e[0]+3.5;if(s&&n.holder&&Et(t.pos[0]-e[0],t.pos[1]-e[1])<28){let a=Math.min(rt.HL-5.5,Math.max(t.pos[0]+5.5,i+1.5)),l=oe(t.pos[1]*.8+(e[1]>0?-2:2),-24,24),h=Ws(n,[a,l]),c=Dr(n,ae(n,n.holder),2.1);if(h.d>4.8&&!c&&t.pos[0]<=i-.1)return{tgt:[Math.min(46.5,i+4.2),l],spd:Fe.att.speed*.96}}let r=s?oe(Math.min(i-.9,Math.max(e[0]+5.5,t.home[0])),18,45.5):oe(e[0]+oe(t.home[0]-28,-6.5,5.5),14,41.5),o=oe(t.home[1]*.72+e[1]*.22,-29,29);Et(r-e[0],o-e[1])<7.5&&(o=oe(o+(o>=e[1]?4.5:-4.5),-29,29));for(let a of n.pl){if(a.role!=="def")continue;let l=Lr(a.pos[0],a.pos[1],e[0],e[1],r,o);if(l.u>.12&&l.u<.88&&l.d<2.2){let h=o-a.pos[1]>=0?1:-1;o=oe(o+h*3.4,-29,29);break}}return{tgt:[r,o],spd:Fe.att.speed*.68}}function of(n,t){let e=Fe[t.role],i=t.beh||{type:"stop"},s=t.pos,r=0,o=!1;switch(i.type){case"go":s=i.pt,r=e.speed;break;case"press":{let a=n.holder?ae(n,n.holder):null;if(a){let l=rt.HL-a.pos[0],h=oe(a.pos[1]*.15,-2.5,2.5)-a.pos[1],c=Et(l,h)||1,u=Math.max(0,n.t-n.tRecv),d=t.trait==="stealer"?.38:.62,f=t.trait==="stealer"?.75:1.05,g=yh((u-d)/f),x=(t.trait==="stealer"?pe.containGap-.2:pe.containGap)*(1-g)+.5*g;s=[a.pos[0]+l/c*x,a.pos[1]+h/c*x],o=Et(s[0]-t.pos[0],s[1]-t.pos[1])<3.4&&g<.7,r=e.speed}else{s=i.pt||t.pos;let l=t.home[0]>=35&&s[0]>=41.5&&Math.abs(s[1])<=15.5&&s[0]>t.pos[0]+2.2;o=!l&&Et(s[0]-t.pos[0],s[1]-t.pos[1])<4.5,r=l?e.speed*.96:e.speed*.85}break}case"block":{let a=n.holder?ae(n,n.holder).pos:n.ball,l=rt.HL-a[0],h=-a[1],c=Et(l,h)||1,u=oe(c*.28,2.5,5.2);s=[a[0]+l/c*u,a[1]+h/c*u],r=e.speed*.88,o=Et(s[0]-t.pos[0],s[1]-t.pos[1])<4.5;break}case"mark":{let a=ae(n,i.id);if(a){let l=n.holder?ae(n,n.holder).pos:n.flight?.focus||n.ball,h=Ur(n),c=a.pos[0]+a.vel[0]*.28,u=a.pos[1]+a.vel[1]*.28,d=rt.HL-c,f=-u,g=Et(d,f)||1,_=l[0]-c,x=l[1]-u,m=Et(_,x)||1,S=Kt(d/g*.82+_/m*.18,f/g*.82+x/m*.18,[1,0]),T=t.trait==="stopper"||c>39?1.75:pe.markGap,y=c+S[0]*T,L=u+S[1]*T;a.pos[0]>Math.max(l[0],h)+.35&&(y=Math.min(y,Math.max(t.pos[0],h))),s=[y,L],o=Et(y-t.pos[0],L-t.pos[1])<3.4&&Et(a.vel[0],a.vel[1])<4.2}r=e.speed;break}case"screen":{let a=n.holder?ae(n,n.holder).pos:n.flight?.focus||n.ball,l=i.id?ae(n,i.id):null;if(l){let h=oe((i.home[0]-a[0])/Math.max(4,l.pos[0]-a[0]),.32,.68),c=a[0]+(l.pos[0]-a[0])*h,u=a[1]+(l.pos[1]-a[1])*h;s=[oe(c,a[0]+2.8,rt.HL-5),oe(u*.75+i.home[1]*.25,-28,28)]}else s=[oe(Math.max(a[0]+4.5,i.home[0]),16,rt.HL-5),i.home[1]*.7+a[1]*.3];r=e.speed*.82,o=!0;break}case"cover":{let a=n.holder?ae(n,n.holder).pos:n.flight?.focus||n.ball,l=oe((a[1]-i.home[1])*.22,-5.5,5.5);s=[i.home[0]>=35?oe(Math.max(i.home[0],a[0]+4.5),34,rt.HL-3.2):oe(Math.max(i.home[0]-1.5,a[0]+3.2),16,rt.HL-5.5),oe(i.home[1]+l,-29,29)],r=e.speed*.76,o=Et(s[0]-t.pos[0],s[1]-t.pos[1])<4;break}case"gk":s=Vy(n.ball),r=5.6,o=!0;break;case"hold":{let a=Ws(n,t.pos),l=rt.HL-6-t.pos[0],h=-t.pos[1]*.35;a.s&&a.d<3.6&&(l+=(t.pos[0]-a.s.pos[0])*1.8,h+=(t.pos[1]-a.s.pos[1])*2.2);let[c,u]=Kt(l,h,[1,0]);s=[oe(t.pos[0]+c*5,-48,49.5),oe(t.pos[1]+u*5,-30,30)],r=pe.holdWalk;break}case"pass_move":{if(n.t>=i.until)return t.beh={type:"att_auto"},of(n,t);s=i.pt,r=e.speed*.84;break}case"att_auto":{let a=Xy(n,t);s=a.tgt,r=a.spd;break}default:s=t.pos,r=0}if(n.t>=t.react){let a=s[0]-t.pos[0],l=s[1]-t.pos[1],h=Et(a,l),c=h<.05?0:Math.min(r,h*3.1),u=e.acc*Ae;if(h>.05&&t.role!=="gk"){let _=a/h,x=l/h,m=t.head[0]*_+t.head[1]*x,S=t.vel[0]*_+t.vel[1]*x,T;o?T=m>=.45?.95:m>=-.3?.76:.52:T=m>=.5?1:m>=-.2?.75:.38,c*=T,S<-.6?u=e.acc*.92*Ae:u=e.acc*(.52+.48*oe((m+.4)/1.4,0,1))*Ae}let d=(h>.05?a/h*c:0)-t.vel[0],f=(h>.05?l/h*c:0)-t.vel[1],g=Et(d,f);g>u&&(d*=u/g,f*=u/g),t.vel=[t.vel[0]+d,t.vel[1]+f]}t.pos=[t.pos[0]+t.vel[0]*Ae,t.pos[1]+t.vel[1]*Ae]}function va(n,t=!0){let e=n.pl.filter(c=>c.role==="def"&&c.mode==="ai"&&c.beh?.type==="go"&&c.beh.flightT===n.flight?.t0),i=n.pl.filter(c=>c.role==="def"&&(t||c.mode==="ai")&&!e.includes(c)),s=n.holder?ae(n,n.holder).pos:n.flight&&n.flight.focus||null,r=n.holder||n.flight&&n.flight.recvId,o=s?oe(s[1]*.3,-9.5,9.5):0,a=new Map;if(s){let c=null,u=1/0;for(let d of i){let f=Et(d.pos[0]-s[0],d.pos[1]-s[1]);if(f>=23)continue;let g=d.trait==="stealer"?-1.4:d.trait==="blocker"&&Math.abs(d.home[1])<8&&s[0]<33?1.8:0;f+g<u&&(u=f+g,c=d)}if(c&&(n.holder||!e.length))if(n.holder)a.set(c,{type:"press"});else{let d=rt.HL-s[0],f=oe(s[1]*.15,-2.5,2.5)-s[1],g=Et(d,f)||1;a.set(c,{type:"press",pt:[s[0]+d/g*(pe.containGap+.35),s[1]+f/g*(pe.containGap+.35)]})}}let l=n.pl.filter(c=>c.role==="att"&&c.id!==r&&(!s||c.pos[0]>=s[0]-3.5)).sort((c,u)=>Et(rt.HL-c.pos[0],c.pos[1])-Et(rt.HL-u.pos[0],u.pos[1]));for(let c of l){let u=null,d=11.2;for(let f of i){if(a.has(f))continue;let g=f.home[1]*.8+o*.5;if(Math.abs(g-c.pos[1])>16.5)continue;let _=Et(f.pos[0]-c.pos[0],f.pos[1]-c.pos[1]);_<d&&(d=_,u=f)}u&&a.set(u,{type:"mark",id:c.id})}if(s&&n.holder&&s[0]>=31&&Math.abs(s[1])<=17&&![...a.entries()].some(([u])=>{let d=Lr(u.pos[0],u.pos[1],s[0],s[1],rt.HL,0);return d.u>.08&&d.u<.85&&d.d<2.6})){let u=null,d=7.5;for(let f of i){if(a.has(f)||f.home[0]<s[0]-1)continue;let g=Lr(f.pos[0],f.pos[1],s[0],s[1],rt.HL,0);g.u>.1&&g.u<.85&&g.d<d&&(d=g.d,u=f)}u&&a.set(u,{type:"block"})}for(let c of i){if(a.has(c))continue;let u=c.home||c.pos.slice();if(s&&(c.trait==="screener"||c.trait==="stealer")&&u[0]<35.5){let d=null,f=10.5;for(let g of n.pl){if(g.role!=="att"||g.id===r||g.pos[0]<=s[0]+3)continue;let _=Lr(u[0],u[1]+o*.5,s[0],s[1],g.pos[0],g.pos[1]);_.u>.18&&_.u<.82&&_.d<f&&(f=_.d,d=g)}if(d){a.set(c,{type:"screen",id:d.id,home:u.slice()});continue}}a.set(c,{type:"cover",home:u.slice()})}for(let[c,u]of a){let d=c.mode==="ai"?c.beh:null;d&&d.type===u.type&&d.id===u.id&&u.type!=="go"||ti(n,c,u,Fe.def.react*.85)}let h=n.pl.find(c=>c.role==="gk");h&&(t||h.mode==="ai")&&!(h.mode==="ai"&&h.beh?.type==="go"&&h.beh.flightT===n.flight?.t0)&&ti(n,h,{type:"gk"},Fe.gk.react)}function Sh(n){if(n.onScript&&(n.onScript=!1,n.beat=-1,n.offAt=n.t,n.holder)){let t=ae(n,n.holder);ti(n,t,{type:"hold"},0)}}function Eh(n){let t=ae(n,n.holder);n.ball=[t.pos[0]+t.head[0]*.65,t.pos[1]+t.head[1]*.65],n.ballY=.11}function qe(n,t){t.t=n.t,n.result=t,n.holder=null}function Ji(n,t,e,i,s){return{at:n.pos.slice(),to:t.slice(),dist:e,reach:i,kind:s}}function $e(n){if(n.t+=Ae,!n.result&&n.holder&&n.onScript){let t=n.level.beats[n.beat];(!t||n.t>t.close)&&(Sh(n),va(n))}if(!n.onScript&&n.offAt!==null&&!n.result){let t=Ur(n);for(let e of n.pl)if(!(e.role!=="att"||e.id===n.holder||e.id===n.flight?.recvId)&&e.mode==="script"){let i=e.p.track.at(-1)[0];(n.t>=i-.15||n.holder&&e.pos[0]>t+.5&&n.t>n.offAt+.6)&&ti(n,e,{type:"att_auto"},.1)}}if(n.flight&&!n.result){let t=Ma(n.flight,n.t-n.flight.t0),e=!1;for(let i of n.pl)i.role==="def"&&i.mode==="ai"&&i.beh?.type==="go"&&i.beh.flightT===n.flight.t0&&i.beh.pt&&(n.ball[0]-i.beh.pt[0])*t[0]+(n.ball[1]-i.beh.pt[1])*t[1]>1.4&&(i.beh={type:"cover",home:i.home.slice()},e=!0);e&&va(n,!1)}for(let t of n.pl)t.mode==="script"?rf(t,n.t):of(n,t),Wy(n,t);n.result||(n.holder?Yy(n):n.flight&&qy(n))}function Yy(n){let t=ae(n,n.holder);if(Eh(n),n.t-n.tRecv>pe.tackleGrace){let e=Ws(n,t.pos);if(e.s){let[i,s]=Kt(t.pos[0]-e.s.pos[0],t.pos[1]-e.s.pos[1]),r=e.s.head[0]*i+e.s.head[1]*s,o=t.head[0]*i+t.head[1]*s>.35,a=pe.tackle;if(e.s.trait==="stealer"&&r>.5&&!o&&(a+=.14),r<-.2&&(a*=.72),e.d<a)return qe(n,{type:"late",by:e.s.p,point:t.pos.slice(),gap:Ji(e.s,t.pos,e.d,a,"press")})}}if(n.t>n.limit){let e=Ws(n,t.pos);return qe(n,{type:"late",timeout:!0,by:e.s?.p||null,point:t.pos.slice()})}}function af(n,t){if(!n.length)return null;let e=n[n.length-1];if(t>=e[0])return[e[1],e[2],e[3],t>e[0]+1e-6?0:e[4],...e.slice(5)];let i=Math.min(n.length-1,Math.max(0,Math.round(t/Ae)-1)),s=n[i];return[s[1],s[2],s[3],s[4],...s.slice(5)]}function Ma(n,t){let e=af(n.path,t);return e?.length>4?e.slice(4,6):n.kick.dir||[1,0]}function Ea(n,t,e,i=0){let s=Fe[n.role],r=t-n.pos[0],o=e-n.pos[1],a=Et(r,o);if(a<1e-4)return .08+i;let l=r/a,h=o/a,c=n.head[0]*l+n.head[1]*h,u=n.vel[0]*l+n.vel[1]*h,d;return n.role==="gk"?d=s.react:c>=.45?d=n.trait==="screener"||n.trait==="blocker"?.16:.18:c>=-.25?d=.24:d=.39,u<-1.1&&(d+=Math.min(.24,(-u-1.1)*.055)),d+i}function lf(n,t,e,i,s,r){if(n.role!=="def"||s<.025)return 0;let o=t-n.pos[0],a=i-n.pos[1],l=Et(o,a),h=n.trait==="blocker"?r.kind==="shot"?.78:.58:r.kind==="shot"?.7:.54;if(l<=h&&e<=1.65)return h;let c=r.kind==="shot"?.065:.17;if(s<c||e>1.35)return 0;let u=l>1e-4?o/l:1,d=l>1e-4?a/l:0,f=n.head[0]*u+n.head[1]*d,g=n.vel[0]*u+n.vel[1]*d;if(f<-.2||g<-2)return h*.85;let _=n.trait==="blocker"?r.kind==="shot"?1.48:1.26:n.trait==="screener"?1.22:r.kind==="shot"?1.28:1.14,x=r.kind==="shot"?oe((s-.06)/.12,0,1):oe((s-.16)/.14,0,1);return h+(_-h)*x*(f>=.35?1:.82)}function qy(n){let t=n.flight,e=n.t-t.t0,i=af(t.path,e);if(!i)return qe(n,{type:"dead",point:n.ball.slice()});let[s,r,o,a]=i,l=t.prev;if(s>=rt.HL&&l[0]<rt.HL){let g=(rt.HL-l[0])/(s-l[0]||1e-6),_=l[1]+(o-l[1])*g;return Math.abs(_)<rt.GOAL_HW-.12&&r<rt.GOAL_H?qe(n,{type:"goal",point:[rt.HL,_],goalZ:_}):qe(n,{type:t.kick.kind==="shot"||Math.abs(_)<12?"wide":"out",point:[rt.HL,_]})}if(Math.abs(o)>rt.HW||s<-rt.HL||s>rt.HL+.5)return qe(n,{type:"out",point:[s,o]});t.prev=[s,o],n.ball=[s,o],n.ballY=r;let h=Ma(t,e),c=null,u=1/0,d=0,f=0;for(let g of n.pl){if(g.id===t.kicker&&e<1||t.unaware&&n.t<t.unaware.until&&g.role!=="att"&&(t.unaware.ids==="all"||t.unaware.ids.includes(g.id)))continue;let x=Fe[g.role],m=g.role==="gk"&&tf(s,o)?2.6:2;if(r>m)continue;let S=s-g.pos[0],T=o-g.pos[1],y=Et(S,T),L=y>1e-4?S/y:1,R=y>1e-4?T/y:0,C=g.head[0]*L+g.head[1]*R,E=0;if(g.role==="att"){if(e<x.react||Et(h[0]*a-g.vel[0],h[1]*a-g.vel[1])>pe.maxCtrl)continue;E=C>=-.25?x.reach:x.reach*.72}else if(g.role==="gk"){let v=x.react+(g.vel[1]*T<-.35&&Math.abs(g.vel[1])>1.2?.09:0);if(e<v&&!(y<=.65&&r<=1.85))continue;E=x.reach}else{let v=lf(g,s,r,o,e,t.kick),I=Ea(g,s,o,0),k=e>=I?C>=.35?x.reach+(g.trait==="stealer"?.1:.04):C>=-.25?x.reach*.92:.58:0;E=Math.max(v,k)}if(y>E||E<=0)continue;let M=y-E-x.bonus;g.role!=="att"&&t.kick.kind==="loft"&&e<(t.kick.landT||0)+.25&&(M-=pe.aerial),M<u&&(u=M,c=g,d=y,f=E)}if(c)return Zy(n,c,[s,o],d,f);e>t.endS+pe.deadWait&&qe(n,{type:"dead",point:[s,o]})}function $y(n,t){let e=n.flight.snap;if(e.corner)return!1;let i=e.x[t.id];return i>0&&i>e.fromX+.3&&i>e.second+.3}function Zy(n,t,e,i,s){let r=n.flight;if(t.role==="gk")return qe(n,{type:r.kick.kind==="shot"?"save":"claim",by:t.p,point:e,gap:Ji(t,e,i,s,"ball")});if(t.role==="def")return qe(n,{type:r.kick.kind==="shot"?"block":"intercept",by:t.p,point:e,gap:Ji(t,e,i,s,"ball")});if($y(n,t))return qe(n,{type:"offside",by:t.p,point:e});let o=Ws(n,t.pos);if(o.s){let c=r.kick.kind==="curve"?Ma(r,n.t-r.t0).map(g=>-g):Kt(r.kick.from[0]-t.pos[0],r.kick.from[1]-t.pos[1],[-1,0]),u=Kt(o.s.pos[0]-t.pos[0],o.s.pos[1]-t.pos[1],[1,0]),d=u[0]*c[0]+u[1]*c[1];if(r.kick.kind==="loft"&&o.d<1.8)return qe(n,{type:"intercept",by:o.s.p,point:e,gap:Ji(o.s,t.pos,o.d,1.8,"aerial")});let f=d>.25?o.s.trait==="stealer"?1.5:1.35:1.12;if(o.d<f)return qe(n,{type:"tackled",by:o.s.p,receiver:t.p,point:e,gap:Ji(o.s,t.pos,o.d,f,"press")})}let a=r.kick.kind==="curve"?Ma(r,n.t-r.t0).map(c=>-c):Kt(r.kick.from[0]-t.pos[0],r.kick.from[1]-t.pos[1],[-1,0]),l=Dr(n,t,r.kick.kind==="loft"?2.65:2.4);if(r.kick.kind==="loft"&&l)t.vel=[t.vel[0]*.25,t.vel[1]*.25],t.head=a,t.stance="shield";else{let c=Et(t.vel[0],t.vel[1]);if(c>=2.2)t.head=[t.vel[0]/c,t.vel[1]/c],t.stance=c>4?"sprint":"normal";else if(l&&l.d<1.85)t.head=a,t.stance="shield";else if(l){let u=Kt(rt.HL-t.pos[0],-t.pos[1]*.25,[1,0]);t.head=Kt(u[0]*.45+a[0]*.55,u[1]*.45+a[1]*.55,a),t.stance="normal"}else{let u=Kt(rt.HL-t.pos[0],-t.pos[1]*.25,[1,0]);t.head=Kt(u[0]*.72+a[0]*.28,u[1]*.72+a[1]*.28,u),t.stance="normal"}}n.flight=null,n.holder=t.id,n.tRecv=n.t;let h=n.level.beats[n.beat+1];if(n.onScript&&r.onScript&&h&&h.holder===t.id){n.beat+=1;for(let c of n.pl)c.role==="att"&&(c.mode==="ai"||c.off&&c.off.ramp)&&Qd(n,c)}else{n.onScript&&Sh(n);for(let c of n.pl)c.role!=="att"||c===t||(c.off?.ramp?Qd(n,c):c.mode==="ai"&&c.beh?.type==="go"&&ti(n,c,{type:"att_auto"},.12));ti(n,t,{type:"hold"},0)}va(n),Eh(n)}function cf(n,t){let e=Gs(n.p,t);if(!n.off)return e;let i=ya(n.off,t);return[e[0]+i[0],e[1]+i[1]]}function hf(n,t,e,i,s,r,o,a){let l=Fe[t.role];if(t.role==="def"&&o===0){let E=lf(t,i,s,r,e,a);if(E>0&&Et(t.pos[0]-i,t.pos[1]-r)<=E)return 1}if(t.role==="att"){let E=l.react+(o||0);if(e<=E)return 0;let M=l.speed*.92;if(t.mode==="script"){let W=cf(t,n.t+e),j=Et(W[0]-i,W[1]-r);if(j<=l.reach*.92)return 2;if(j-l.reach<=(e-E)*M*.52)return 1}let v=i-t.pos[0],I=r-t.pos[1],k=Et(v,I),O=k>.1?(t.head[0]*v+t.head[1]*I)/k:1,G=O<-.25?.22:O<.3?.07:0,$=M*(O<-.25?.82:1);return E+G+Math.max(0,k-l.reach)/$<=e?1:0}let h=t.role==="gk"?l.react+(o||0)+(t.vel[1]*(r-t.pos[1])<-.35&&Math.abs(t.vel[1])>1.2?.09:0):Ea(t,i,r,o||0);if(e<h)return 0;let c=e-h,u=Math.min(h,e),d=t.pos[0]+t.vel[0]*u,f=t.pos[1]+t.vel[1]*u,g=i-d,_=r-f,x=Et(g,_);if(t.role==="def"&&a&&a.kind!=="shot"&&x>.8)for(let E of n.pl){if(E.role!=="att"||Et(E.pos[0]-i,E.pos[1]-r)>3.2)continue;let M=Lr(E.pos[0],E.pos[1],d,f,i,r);if(M.u>.08&&M.u<.94&&M.d<1.05){x+=(1.12-M.d)*1.35;break}}let m=x>.05?(t.head[0]*g+t.head[1]*_)/Et(g,_):1,S=l.speed*(t.role==="gk"?.94:m<-.25?.84:.93),T=x>.05?(t.vel[0]*g+t.vel[1]*_)/x:0,y=l.acc*.9,L=Math.min(c,Math.max(0,(S-T)/y)),R=T*L+.5*y*L*L+S*(c-L),C=t.role==="gk"?l.reach:l.reach+(t.trait==="stealer"?.08:0);return x-C<=R?1:0}function Jy(n,t,e,i,s){let r=Fe[t.role];for(let o of e){let[a,l,h,c,u]=o,d=o.length>5?o.slice(5,7):i.dir||[1,0];if(l>rt.HL||Math.abs(c)>rt.HW)break;if(t.role==="att"&&Et(d[0]*u-t.vel[0],d[1]*u-t.vel[1])>pe.maxCtrl)continue;let f=t.role==="gk"&&tf(l,c)?2.6:2;if(h>f)continue;let g=t.role==="def"&&i.kind==="loft"&&h>1.35&&a<(i.landT||0)*.55?.09:0,_=hf(n,t,a,l,h,c,(s||0)+g,i);if(_)return{s:a,pt:[l,c],script:_===2}}if(i.kind!=="shot"&&e.length){let o=e[e.length-1];if(o[1]<=rt.HL&&Math.abs(o[3])<=rt.HW){let l=(t.role==="att"?r.react:Ea(t,o[1],o[3],s||0))+Math.max(0,Et(t.pos[0]-o[1],t.pos[1]-o[3])-r.reach)/(r.speed*.9);if(l<=o[0]+(t.role==="att"?2.1:.85))return{s:Math.max(l,o[0]),pt:[o[1],o[3]]}}}return null}function jd(n,t,e,i,s=1/0){if(i.kind==="shot")return null;let r=null,o=1/0;for(let a of e){let[l,h,c,u,d]=a;if(l>s)break;let f=a.length>5?a.slice(5,7):i.dir||[1,0];if(h>rt.HL||Math.abs(u)>rt.HW)break;if(Et(f[0]*d-t.vel[0],f[1]*d-t.vel[1])>pe.maxCtrl||c>2)continue;let _=hf(n,t,l,h,c,u,0,i);if(!_)continue;let x=Et(h-i.aim[0],u-i.aim[1]);x<o-1e-6&&(o=x,r={s:l,pt:[h,u],script:_===2})}return r}function Ky(n,t){for(let i of t)if(i[1]>=n.pos[0]-.2)return[Math.min(i[1],rt.HL-.3),i[3]];let e=t[t.length-1];return[e[1],e[3]]}function Nr(n,t){let e=ae(n,n.holder),i=n.ball.slice(),s=nf(i,t,n.level.curveParams),[r,o]=s.kind==="curve"?xa(s):Kt(s.aim[0]-i[0],s.aim[1]-i[1],[1,0]),a=e.head[0]*r+e.head[1]*o;return s.kind==="shot"?s.power=a>=.25?1:a>=-.2?.87:.74:s.kind==="loft"?s.power=a>=-.15&&!(e.stance==="shield"&&a<.25)?1:.68:s.power=a>=-.2?1:.82,s}function ei(n,t){if(!n.holder||n.result)return null;let e=ae(n,n.holder),i=Nr(n,t),s=i.from,[r,o]=i.kind==="curve"?xa(i):Kt(i.aim[0]-s[0],i.aim[1]-s[1],[1,0]),a=e.head[0]*r+e.head[1]*o,l={t:n.t,holder:e.id,kind:i.kind,aim:i.aim,goalZ:i.goalZ,beat:n.beat,onScript:!1};if(i.kind==="curve"&&(l.curve=i.curve),i.kind==="shot"){let E=Ws(n,e.pos);if(E.s&&E.d<pe.shotPress){let[M,v]=Kt(E.s.pos[0]-e.pos[0],E.s.pos[1]-e.pos[1]);if(E.d<1.25||M*r+v*o>-.15)return n.kicks.push(l),qe(n,{type:"block",instant:!0,by:E.s.p,point:s,gap:Ji(E.s,e.pos,E.d,pe.shotPress,"shooter")}),l}if(e.stance==="shield"||a<-.15)for(let M of n.pl){if(M.role!=="def")continue;let v=Et(M.pos[0]-e.pos[0],M.pos[1]-e.pos[1]);if(v>=2.6)continue;let[I,k]=Kt(M.pos[0]-e.pos[0],M.pos[1]-e.pos[1]);if(I*r+k*o>.36)return n.kicks.push(l),qe(n,{type:"block",instant:!0,turnBlocked:!0,by:M.p,point:s,gap:Ji(M,e.pos,v,2.6,"turn")}),l}}let h=ba(i),c=n.beat>=0?n.level.beats[n.beat]:null,u=c&&c.unaware&&c.holder===e.id&&i.kind!=="shot"?c.unaware:null,d=E=>u&&E.role!=="att"&&(u.ids==="all"||u.ids.includes(E.id))?u.delay:0,f=[];for(let E of n.pl){if(E===e)continue;let M=Jy(n,E,h,i,d(E));M&&f.push({s:E,r:M,extra:d(E)})}let g=null,_=1/0;for(let E of f){if(E.s.role!=="att")continue;let M;if(i.kind==="shot")M=E.r.s;else{let v=E.s.mode==="script"?cf(E.s,n.t+E.r.s):E.s.pos;M=Math.min(Et(E.s.pos[0]-i.aim[0],E.s.pos[1]-i.aim[1]),Et(v[0]-i.aim[0],v[1]-i.aim[1])+.5)/Fe.att.speed}M<_&&(_=M,g=E)}if(g&&i.kind!=="shot"){let E=jd(n,g.s,h,i);if(E&&(g={...g,r:E}),i.kind==="ground"&&Et(g.s.vel[0],g.s.vel[1])<pe.meetSpeed){let M=1/0;for(let v of f)v.s.role==="def"&&v.r.s<g.r.s-.25&&(M=Math.min(M,v.r.s));if(M<1/0){let v=jd(n,g.s,h,i,M-pe.meetLead);v&&v.s<g.r.s&&(g={...g,r:v})}}}let x=g?g.r.s:1/0,m=f.filter(E=>{if(E.s.role==="att")return!1;if(E.s.role==="gk"){if(i.kind==="shot")return!1;let M=Math.min(Et(rt.HL-E.r.pt[0],E.r.pt[1]),Et(rt.HL-i.aim[0],i.aim[1]),g?Et(rt.HL-g.r.pt[0],g.r.pt[1]):1/0);return i.kind==="loft"?M<9.5&&E.r.s<=x+.14:M<7.8&&E.r.s<x-.34}return E.r.s<x+.16}),S=!1;if(n.force)S=!0;else if(n.onScript&&n.beat>=0){let E=n.level.beats[n.beat],M=E.real,v=uf(n.level).beats[n.beat];E.holder===e.id&&v&&(i.kind==="shot"?n.t<=M.t+pe.tolT:Math.abs(n.t-M.t)<=pe.tolT)&&(i.kind==="shot"?S=M.kind==="shot"&&Math.abs(i.goalZ-v.goalZ)<pe.goalZTol:S=M.kind!=="shot"&&!!g&&g.s.id===v.recv&&Et(g.r.pt[0]-v.pt[0],g.r.pt[1]-v.pt[1])<=pe.tolD)}l.onScript=S,n.kicks.push(l);let T=n.pl.filter(E=>E.role!=="att").map(E=>E.pos[0]).sort((E,M)=>M-E),y={x:{},second:T.length>1?T[1]:0,fromX:s[0],corner:s[0]>rt.HL-1.5&&Math.abs(s[1])>rt.HW-2};for(let E of n.pl)y.x[E.id]=E.pos[0];if(n.holder=null,!S&&n.onScript&&Sh(n),e.mode==="ai"){let E=e.pos[1]>10?-3:e.pos[1]<-10?3:o>=0?-2.5:2.5,M=oe(e.pos[0]+(r>-.2?4.2:-2.5),14,45),v=oe(e.pos[1]+E,-29,29);e.beh={type:"pass_move",pt:[M,v],until:n.t+1.25}}let L=h.length?[h[h.length-1][1],h[h.length-1][3]]:i.aim;if(n.flight={path:h,t0:n.t,kick:i,kicker:e.id,onScript:S,prev:s.slice(),endS:h.length?h[h.length-1][0]:0,focus:g?g.r.pt:i.kind!=="shot"?L:null,recvId:g?g.s.id:null,snap:y},g&&!g.r.script){let E=g.s;if(E.mode==="script"&&Et(E.vel[0],E.vel[1])>2.5){let M=Gs(E.p,n.t+g.r.s),v=E.off?ya(E.off,n.t):[0,0];E.off={sx:v[0],sz:v[1],dx:g.r.pt[0]-M[0],dz:g.r.pt[1]-M[1],t0:n.t+Fe.att.react,dur:Math.max(.2,g.r.s-Fe.att.react),ramp:!0}}else ti(n,E,{type:"go",pt:g.r.pt},Fe.att.react)}let R=m.filter(E=>E.s.role==="def").sort((E,M)=>E.r.s-M.r.s)[0];for(let E of m)if(E.s.role==="gk"||E===R){let M=E.s.role==="gk"?Fe.gk.react+E.extra:Ea(E.s,E.r.pt[0],E.r.pt[1],E.extra);ti(n,E.s,{type:"go",pt:E.r.pt,flightT:n.flight.t0},M),E.s.react=Math.max(E.s.react,n.t+Math.min(M,.28+E.extra))}if(i.kind==="shot"||h.some((E,M)=>M>0&&E[1]>=rt.HL&&h[M-1][1]<rt.HL&&Math.abs(E[3])<rt.GOAL_HW+.5&&E[2]<rt.GOAL_H+.2)){let E=n.pl.find(M=>M.role==="gk");if(E&&(i.kind==="shot"||!(E.mode==="ai"&&E.beh?.type==="go"&&E.beh.flightT===n.flight.t0))){let M=Ky(E,h),v=(M[1]-E.pos[1])*E.vel[1]<-.35&&Math.abs(E.vel[1])>1.2?.09:0;ti(n,E,{type:"go",pt:M,flightT:n.flight.t0},Fe.gk.react+v),E.react=Math.max(E.react,n.t+Fe.gk.react+v)}}if(va(n,!0),u)for(let E of n.pl)d(E)&&(E.react=Math.max(E.react,n.t+Fe[E.role].react+d(E)));return n.flight.unaware=u?{until:n.t+u.delay,ids:u.ids}:null,l}var bh=new WeakMap;function uf(n){let t=bh.get(n);if(t)return t;let e=Xs(n,{force:!0}),i=n.beats.map(()=>({}));for(let r=0;r<n.beats.length;r++){let o=n.beats[r].real;for(;!e.result&&!(e.holder&&e.t>=o.t-1e-9);)$e(e);if(e.result||(ei(e,o),!e.flight))break;if(o.kind==="shot"){i[r].goalZ=e.flight.kick.goalZ;break}for(i[r].recv=e.flight.recvId,i[r].pt=e.flight.focus;!e.result&&!e.holder;)$e(e)}let s={beats:i};return bh.set(n,s),s}function Fr(n){let t=n.beats[n.beats.length-1],e=n.beats.some(i=>i.real.kind==="loft");return{kicks:n.beats.length,time:+(n.parTime??t.close+.85).toFixed(2),loftRequired:e}}function Ti(n,t={}){if(!n.result||n.result.type!=="goal")return 0;if(t.demoSeen)return 1;let e=Fr(n.level),i=n.kicks.length,s=n.kicks.some(a=>a.kind==="loft"),r=n.result.t??n.t,o=1;return i<=e.kicks&&r<=e.time&&(!e.loftRequired||s)?o=3:i<=e.kicks+2&&(o=2),t.hintUsed&&(o=Math.min(o,2)),o}function df(n,t){let e=Xs(n);for(let i of t){for(;!e.result&&!(e.holder&&e.t>=i.t-1e-9);)$e(e);if(e.result)break;ei(e,i)}for(;!e.result&&!e.holder;)$e(e);return{result:e.result?e.result.type:"holding",W:e,stars:Ti(e)}}function ff(n){let t=wi(n),e=n.t+12;for(;!t.result&&t.t<e;)$e(t);return t.result?t.result.t:t.t}var Or=n=>Math.max(0,Math.min(1,n)),Th=n=>(n=Or(n),n*n*(3-2*n)),pf=n=>1-Math.pow(1-Or(n),3),Ah=n=>Math.sin(Or(n)*Math.PI);function mf(n,t){let{now:e,fx:i}=t,s=t.sp||0,r=n.role==="gk",o=i.dive;if(r&&o&&o.id===n.id){let c=e-o.t0;if(c>=0){let u=Th(c/400);return o.full?{w:1,roll:o.side*1.45*u,lean:-.06*u,bodyY:Ah(c/400)*.22+.17*u,side:o.side*(o.shift||0)*u,fwd:(o.fwd||0)*u,armLz:.3+2.75*u,armRz:.3+2.75*u,armLx:.5*(1-u)+o.side*.1*u,armRx:-.5*(1-u)+o.side*.1*u,foreL:.9*(1-u)+.12,foreR:.9*(1-u)+.12,legL:.1*u,legR:-.08*u,legLx:.1,legRx:-.1,shinL:-.3*u,shinR:-.18*u}:{w:1,roll:o.side*.22*u,lean:-.42*u,bodyY:-.2*u,side:o.side*(o.shift||0)*u,fwd:(o.fwd||0)*u,armLz:.85*u+.3,armRz:.85*u+.3,armLx:.25,armRx:-.25,foreL:1.25,foreR:1.25,legL:.62*u,legR:.62*u,legLx:.28,legRx:-.28,shinL:-1.05*u,shinR:-1.05*u}}}let a=i.result;if(a&&a.type!=="goal"){let c=e-a.t0;if(a.byId===n.id&&c>=0){let u=pf(c/230);if(r)return{w:1,lean:-.3*u,bodyY:-.14*u,armLz:1.05*u+.2,armRz:1.05*u+.2,armLx:.2,armRx:-.2,foreL:1.3,foreR:1.3,legL:.45*u,legR:.45*u,legLx:.22,legRx:-.22,shinL:-.8*u,shinR:-.8*u};if(a.aerial){let d=Ah(Math.min(1,c/520));return{w:1,bodyY:.34*d,lean:-.2*u,armLz:-.5*u,armRz:-.5*u,armLx:.75*u,armRx:-.75*u,foreL:.7,foreR:.7,legL:-.25*d,legR:.3*d,shinL:-.9*d,shinR:-.5*d}}return a.type==="intercept"?{w:1,lean:.14*u,bodyY:-.13*u,fwd:.2*u,legR:1.02*u,shinR:-.06*u,legL:-.42*u,shinL:-.55*u,armLz:.5*u,armRz:-.4*u,armLx:.8*u,armRx:-.8*u,foreL:.5,foreR:.5}:{w:1,lean:.98*u,bodyY:-.5*u,fwd:.78*u,roll:.2*u,legR:.62*u,shinR:0,legL:.95*u,shinL:-1.55*u,legLx:.25*u,armLz:-.75*u,armRz:-.35*u,armLx:.95*u,armRx:-.75*u,foreL:.35,foreR:.35}}if(a.loserId===n.id&&c>=0){let u=pf(c/320);return{w:1,lean:-.42*u,bodyY:-.06*u,roll:-.12*u,legL:.55*u,shinL:-.75*u,legR:-.5*u,shinR:-.3*u,armLz:.9*u,armRz:-.7*u,armLx:.7*u,armRx:-.7*u,foreL:.4,foreR:.4}}}if(i.goalT>0){let c=i.goalT;if(n.role==="att"){let u=t.isScorer?0:180,d=Th((c-u)/300);if(d<=0)return null;let f=Math.abs(Math.sin(c/(t.isScorer?170:210))),g=Math.sin(c/120),_=t.isScorer?2.95:2.6;return{w:d,lean:.12,bodyY:f*(t.isScorer?.2:.12),armLz:_+g*.12,armRz:_-g*.12,armLx:-.32,armRx:.32,foreL:.2,foreR:.2,legL:.25*f,legR:.25*f,shinL:-.6*f,shinR:-.6*f}}if(!r){let u=Th((c-350)/600);return u<=0?null:{w:u*(1-Or((s-1)/3)),lean:-.26,bodyY:-.03,armLz:-.25,armRz:-.25,armLx:.62,armRx:-.62,foreL:1.5,foreR:1.5,legLx:.12,legRx:-.12}}}let l=i.kick;if(l&&l.id===n.id){let c=e-l.t0,u=l.kind==="shot"?520:420;if(c>=0&&c<u){let d=l.kind==="shot"?1:l.kind==="loft"?.92:.72,f=Ah(Math.pow(c/u,.55));return{w:c>u-130?(u-c)/130:1,lean:(l.kind==="loft"?.2:-.06)*f,bodyY:l.kind==="shot"?.06*f:0,legR:1.55*d*f,shinR:-.1-.35*(1-f),legL:-.3*f,shinL:-.2,armLz:.95*d*f,armRz:-.75*d*f,armLx:.45,armRx:-.55,foreL:.5,foreR:.4}}}let h=1-Or((s-.8)/2.8);if(h<=0)return null;if(r){let c=Math.sin(e/380)*.02;return{w:h,bodyY:-.07+c,lean:-.14,armLz:.45,armRz:.45,armLx:.55,armRx:-.55,foreL:.85,foreR:.85,legL:.36,legR:.36,legLx:.26,legRx:-.26,shinL:-.62,shinR:-.62}}return n.stance==="shield"?{w:h,bodyY:-.11,lean:-.2,armLz:-.15,armRz:-.15,armLx:.8,armRx:-.8,foreL:.55,foreR:.55,legL:.5,legR:.3,legLx:.24,legRx:-.24,shinL:-.85,shinR:-.55}:n.role==="def"&&n.stance==="jockey"?{w:h,bodyY:-.06,lean:-.15,armLz:.15,armRz:.15,armLx:.48,armRx:-.48,foreL:.55,foreR:.55,legL:.32,legR:.32,legLx:.2,legRx:-.2,shinL:-.55,shinR:-.55}:null}var Ys=.14,wa=(n,t,e)=>n+(t-n)*e;function gf(n,t,e=1){if(!t||!(t.w>0))return n.tilt.rotation.x=0,n.tilt.rotation.z=0,n.armL.rotation.x=Ys,n.armR.rotation.x=-Ys,n.legL.rotation.x=0,n.legR.rotation.x=0,null;let i=Math.min(1,t.w),s=o=>o||0;n.tilt.rotation.x=s(t.roll)*i,n.tilt.rotation.z=s(t.lean)*i,t.bodyY!=null&&(n.body.position.y=wa(n.body.position.y,t.bodyY*e,i));let r=(o,a,l)=>{l!=null&&(o.rotation[a]=wa(o.rotation[a],l,i))};return r(n.legL,"z",t.legL),r(n.legR,"z",t.legR),r(n.shinL,"z",t.shinL),r(n.shinR,"z",t.shinR),r(n.armL,"z",t.armLz),r(n.armR,"z",t.armRz),r(n.foreL,"z",t.foreL),r(n.foreR,"z",t.foreR),n.armL.rotation.x=wa(Ys,t.armLx!=null?t.armLx:Ys,i),n.armR.rotation.x=wa(-Ys,t.armRx!=null?t.armRx:-Ys,i),n.legL.rotation.x=s(t.legLx)*i,n.legR.rotation.x=s(t.legRx)*i,n.body.rotation.z*=1-i,[s(t.fwd)*i*e,s(t.side)*i*e]}function Rh(n){return{recording:n,world:Xs(n.level),kickIndex:0}}function Ch(n){let{world:t,recording:e}=n,i=e.decisions[n.kickIndex];if(t.result||!i||t.t<i.t-1e-9)return null;if(t.holder!==i.holder||t.t>i.t+nn.dt/2)throw new Error("\u56DE\u653E\u51FA\u7403\u65F6\u523B\u6216\u6301\u7403\u4EBA\u4E0E\u8BB0\u5F55\u4E0D\u4E00\u81F4");let s=ei(t,i);return s&&n.kickIndex++,s}function Ta(n,t={}){if(n.result?.type!=="goal"||!n.kicks.length)return null;let e={level:Zi(n.level),decisions:n.kicks.map(h=>({holder:h.holder,t:h.t,kind:h.kind,...h.kind==="shot"?{goalZ:h.goalZ}:{aim:h.aim.slice()},...h.kind==="curve"?{curve:h.curve}:{}})),players:n.pl.map(h=>({id:h.id,role:h.role,points:[]})),passes:[],goal:{t:n.result.t,goalZ:n.result.goalZ,stars:Ti(n,t)}},i=Rh(e),s=i.world,r=()=>{s.pl.forEach((h,c)=>{let u=e.players[c].points;u.at(-1)?.[0]!==s.t&&u.push([s.t,...h.pos])})};r();let o=null,a=0,l=Math.ceil((n.result.t-s.t)/nn.dt)+2;for(;!s.result&&a<l;){let h=Ch(i);if(h&&(o={kind:h.kind,holder:h.holder,t:h.t,points:[[s.t,s.ball[0],s.ballY,s.ball[1]]]},e.passes.push(o)),s.result)break;$e(s),a++,o&&(o.points.push([s.t,s.ball[0],s.ballY,s.ball[1]]),(!s.flight||s.result)&&(o=null)),a%6===0&&r()}if(r(),s.result?.type!=="goal"||i.kickIndex!==e.decisions.length||Math.abs(s.result.t-n.result.t)>1e-8||Math.abs(s.result.goalZ-n.result.goalZ)>1e-8)throw new Error("\u65E0\u6CD5\u6309\u5B9E\u9645\u51FA\u7403\u8BB0\u5F55\u8FD8\u539F\u672C\u6B21\u8FDB\u7403");return e}function xf(n,t){if(t<=n[0][0])return n[0].slice(1);if(t>=n.at(-1)[0])return n.at(-1).slice(1);let e=0,i=n.length-1;for(;i-e>1;){let a=Math.floor((e+i)/2);n[a][0]<=t?e=a:i=a}let s=n[e],r=n[i],o=(t-s[0])/(r[0]-s[0]);return s.slice(1).map((a,l)=>a+(r[l+1]-a)*o)}var _f="tacticalgoal.replay.v1.",kr=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Qy=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function yf(n,t){if(!kr(n)||n.format!=="tacticalgoal.goal-replay"||n.version!==1||!kr(n.level)||n.level.id!==t||qd(n.level).length)return null;let e=Zi(n.level),i=Math.max(22,e.beats.at(-1).close+pe.endExtra)+7;if(!kr(n.flags)||typeof n.flags.hintUsed!="boolean"||typeof n.flags.demoSeen!="boolean"||!kr(n.goal)||!Number.isFinite(n.goal.t)||n.goal.t<e.start||n.goal.t>i||!Number.isFinite(n.goal.goalZ)||Math.abs(n.goal.goalZ)>rt.GOAL_HW||!Number.isInteger(n.goal.stars)||n.goal.stars<1||n.goal.stars>3||!Number.isFinite(n.savedAt)||n.savedAt<0||!Array.isArray(n.decisions)||!n.decisions.length||n.decisions.length>Math.ceil((i-e.start)/nn.dt)+1)return null;let s=new Set(e.players.filter(l=>l.role==="att").map(l=>l.id)),r=-1;for(let l of n.decisions){if(!kr(l)||!s.has(l.holder)||!Number.isFinite(l.t)||l.t<e.start||l.t<=r||l.t>n.goal.t||!["ground","loft","curve","shot"].includes(l.kind))return null;if(l.kind==="shot"){if(!Number.isFinite(l.goalZ)||Math.abs(l.goalZ)>34)return null}else if(!Qy(l.aim))return null;if(l.kind==="curve"&&(!Number.isFinite(l.curve)||Math.abs(l.curve)>1))return null;r=l.t}let o={hintUsed:n.flags.hintUsed,demoSeen:n.flags.demoSeen},a={level:e,kicks:n.decisions,result:{type:"goal",t:n.goal.t}};return Ti(a,o)!==n.goal.stars?null:{...n,level:e,flags:o}}function vf(n,t){try{let e=(t??globalThis.localStorage).getItem(_f+n);return e?yf(JSON.parse(e),n):null}catch{return null}}function Mf(n,t={},e){try{let i={format:"tacticalgoal.goal-replay",version:1,savedAt:Date.now(),level:Zi(n.level),decisions:n.decisions,goal:n.goal,flags:{hintUsed:!!t.hintUsed,demoSeen:!!t.demoSeen}};return yf(i,i.level.id)?((e??globalThis.localStorage).setItem(_f+i.level.id,JSON.stringify(i)),!0):!1}catch{return!1}}function Ih(n,t){let e=vf(n,t);return e?{stars:e.goal.stars,kicks:e.decisions.length,seconds:e.goal.t-e.level.start,savedAt:e.savedAt}:null}function bf(n,t){let e=vf(n,t);if(!e)return null;try{let{W:i}=df(e.level,e.decisions);return i.result?.type!=="goal"||i.kicks.length!==e.decisions.length||Math.abs(i.result.t-e.goal.t)>1e-8||Math.abs(i.result.goalZ-e.goal.goalZ)>1e-8||Ti(i,e.flags)!==e.goal.stars||i.kicks.some((s,r)=>{let o=e.decisions[r];return s.holder!==o.holder||Math.abs(s.t-o.t)>1e-8||s.kind!==o.kind||s.kind==="curve"&&s.curve!==o.curve||(s.kind==="shot"?s.goalZ!==o.goalZ:s.aim.some((a,l)=>a!==o.aim[l]))})?null:{recording:Ta(i,e.flags),world:i,flags:e.flags,savedAt:e.savedAt,persisted:!0}}catch{return null}}var Z=n=>document.getElementById(n),tv=Z("app"),Ze=new $o({antialias:!0});Ze.setPixelRatio(Math.min(window.devicePixelRatio,2));Ze.setSize(window.innerWidth,window.innerHeight);Ze.shadowMap.enabled=!0;Ze.shadowMap.type=jc;Ze.outputColorSpace=de;tv.appendChild(Ze.domElement);var ie=new Zo;ie.background=new Ot("#07140d");var hn=new ks(-50,50,30,-30,1,800);ie.add(new ha(13624063,1454108,.8));var Aa=[22,0];for(let[n,t]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let e=new ua(t<0?15988735:16774886,.68);e.position.set(Aa[0]+n*40,78,Aa[1]+t*38),e.target.position.set(Aa[0],0,Aa[1]),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.intensity=.6,e.shadow.radius=5,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-58,right:58,top:58,bottom:-58,near:20,far:170}),ie.add(e,e.target)}function ev(){let i=document.createElement("canvas");i.width=2100,i.height=1360;let s=i.getContext("2d");for(let c=0;c<14;c++)s.fillStyle=c%2?"#307938":"#347f3b",s.fillRect(c*2100/14,0,2100/14+1,1360);for(let c=0;c<9;c++)s.fillStyle=c%2?"rgba(255,255,255,0.009)":"rgba(0,0,0,0.012)",s.fillRect(0,c*1360/9,2100,1360/9+1);for(let c=0;c<14e3;c++)s.fillStyle=Math.random()<.5?`rgba(0,0,0,${Math.random()*.06})`:`rgba(255,255,220,${Math.random()*.035})`,s.fillRect(Math.random()*2100,Math.random()*1360,3,3);for(let c=0;c<26e3;c++){let u=Math.random()*2100,d=Math.random()*1360,f=Math.floor(u/(2100/14))%2?1:-1;s.strokeStyle=Math.random()<.5?`rgba(10,40,12,${.05+Math.random()*.07})`:`rgba(190,235,150,${.03+Math.random()*.05})`,s.lineWidth=1,s.beginPath(),s.moveTo(u,d),s.lineTo(u+(Math.random()-.5)*2,d+f*(4+Math.random()*6)),s.stroke()}let r=(c,u,d,f,g)=>{s.save(),s.translate(c,u),s.scale(d,f);let _=s.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,`rgba(120,108,58,${g})`),_.addColorStop(.6,`rgba(96,104,54,${g*.45})`),_.addColorStop(1,"rgba(96,104,54,0)"),s.fillStyle=_,s.fillRect(-1,-1,2,2),s.restore()};for(let c of[-1,1])r((52.5+c*49)*20,34*20,5.5*20,7.5*20,.26),r((52.5+c*41.5)*20,34*20,2.4*20,2.4*20,.16);r(52.5*20,34*20,6*20,6*20,.13);let o=s.createRadialGradient(2100/2,1360/2,1360*.15,2100/2,1360/2,2100*.62);o.addColorStop(0,"rgba(255,255,210,0.10)"),o.addColorStop(.55,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,20,0,0.34)"),s.fillStyle=o,s.fillRect(0,0,2100,1360),s.strokeStyle="rgba(255,255,255,0.95)",s.lineWidth=.14*20,s.shadowColor="rgba(255,255,255,0.55)",s.shadowBlur=6;let a=c=>(c+52.5)*20,l=c=>(c+34)*20;s.strokeRect(a(-52.5),l(-34),105*20,68*20),s.beginPath(),s.moveTo(a(0),l(-34)),s.lineTo(a(0),l(34)),s.stroke(),s.beginPath(),s.arc(a(0),l(0),9.15*20,0,Math.PI*2),s.stroke();for(let c of[-1,1]){let u=52.5*c;s.strokeRect(Math.min(a(u),a(u-16.5*c)),l(-20.16),16.5*20,40.32*20),s.strokeRect(Math.min(a(u),a(u-5.5*c)),l(-9.16),5.5*20,18.32*20),s.beginPath(),s.arc(a(u-11*c),l(0),.13*20,0,Math.PI*2),s.fillStyle="#fff",s.fill(),s.beginPath();let d=Math.acos(5.5/9.15);c>0?s.arc(a(u-11),l(0),9.15*20,Math.PI-d,Math.PI+d):s.arc(a(u+11),l(0),9.15*20,-d,d),s.stroke()}s.beginPath(),s.arc(a(0),l(0),.15*20,0,Math.PI*2),s.fill();let h=new Oe(i);return h.colorSpace=de,h.anisotropy=8,h}var kh=new It(new Te(105,68),new Bs({map:ev()}));kh.rotation.x=-Math.PI/2;kh.receiveShadow=!0;ie.add(kh);var za=new It(new Te(150,112),new Bs({color:"#1f5226"}));za.rotation.x=-Math.PI/2;za.position.y=-.02;za.receiveShadow=!0;ie.add(za);function nv(){let n=document.createElement("canvas");n.width=1024,n.height=64;let t=n.getContext("2d"),e=[["#0b3d91","#ffffff","\u7834\u9635\u7EDD\u6740"],["#e8b400","#1a1300","TACTICAL GOAL"],["#b3261e","#ffffff","\u770B\u7A7F\u9632\u7EBF"],["#0f7a43","#eafff0","PASS \xB7 MOVE \xB7 SCORE"]],i=n.width/e.length;t.textAlign="center",t.textBaseline="middle",t.font='italic 900 34px "Microsoft YaHei","PingFang SC",Arial,sans-serif',e.forEach(([r,o,a],l)=>{t.fillStyle=r,t.fillRect(l*i,0,i,64),t.fillStyle="rgba(255,255,255,0.14)",t.fillRect(l*i,0,i,20),t.fillStyle=o,t.fillText(a,l*i+i/2,35)});let s=new Oe(n);return s.colorSpace=de,s.wrapS=Wi,s.anisotropy=8,s}function iv(){let n=document.createElement("canvas");n.width=256,n.height=128;let t=n.getContext("2d");t.fillStyle="#0f1b2b",t.fillRect(0,0,256,128);let e=["#9aa6b8","#7f8da3","#a8483f","#3f6fa8","#b39a3e","#6f5a50","#b8bec8","#454f8a","#a8603f","#3f8a80"];for(let r=0;r<8;r++){t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(0,r*16,256,2);for(let o=r%2*4;o<256;o+=8)Math.random()<.1||(t.globalAlpha=.5+Math.random()*.35,t.fillStyle=e[Math.random()*e.length|0],t.fillRect(o+1,r*16+7,6,8),t.fillStyle="#b08a6c",t.fillRect(o+2,r*16+3,4,4))}t.globalAlpha=1;let i=t.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(0,0,0,0.6)"),i.addColorStop(1,"rgba(0,0,0,0.1)"),t.fillStyle=i,t.fillRect(0,0,256,128);let s=new Oe(n);return s.colorSpace=de,s.wrapS=Wi,s.anisotropy=4,s}{let n=nv(),t=iv(),e=(i,s,r,o)=>{let a=n.clone();a.needsUpdate=!0,a.repeat.set(i/20,1);let l=new It(new Yi(i,1.1,.3),new fe({map:a}));l.position.set(s,.55,r),l.rotation.y=o,ie.add(l);let h=t.clone();h.needsUpdate=!0,h.repeat.set((i+14)/40,1);let c=new ye;c.position.set(s,0,r),c.rotation.y=o,ie.add(c);let u=new It(new Te(i+14,20),new fe({map:h,color:"#5d6878"}));u.rotation.x=-Math.PI/3,u.position.set(0,6.2,-11.4);let d=new It(new Te(i+14,1.4),new fe({color:"#101a2a"}));d.position.set(0,.7,-2.7),c.add(u,d)};e(115,0,-39,0),e(115,0,39,Math.PI),e(80,58,0,-Math.PI/2),e(80,-58,0,Math.PI/2)}function sv(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");t.strokeStyle="rgba(255,255,255,1)",t.lineWidth=9,t.strokeRect(0,0,64,64);let e=new Oe(n);return e.colorSpace=de,e.wrapS=e.wrapT=Wi,e.anisotropy=8,e}var rv=sv();function Of(n){let t=new ye,e=new Fn({color:"#fffdf5",roughness:.45,metalness:.05,emissive:"#e1e9e4",emissiveIntensity:.48}),i=.14,s=rt.GOAL_HW,r=rt.GOAL_H,o=2,a=new bn(i,i,r,14);for(let _ of[-s,s]){let x=new It(a,e);x.position.set(0,r/2,_),x.castShadow=!0,t.add(x)}let l=new It(new bn(i,i,s*2+i*2,14),e);l.rotation.x=Math.PI/2,l.position.set(0,r,0),l.castShadow=!0,t.add(l);let h=Math.hypot(o,r),c=new bn(.035,.035,h,8);for(let _ of[-s,s]){let x=new It(c,e);x.position.set(o/2,r/2,_),x.rotation.z=Math.atan2(o,r),t.add(x)}let u=(_,x)=>{let m=rv.clone();return m.needsUpdate=!0,m.repeat.set(_/.34,x/.34),new fe({map:m,transparent:!0,opacity:.55,side:Re,depthWrite:!1})},d=new It(new Te(s*2,r),u(s*2,r));d.rotation.y=Math.PI/2,d.position.set(o,r/2,0),t.add(d);let f=new It(new Te(o,s*2),u(o,s*2));f.rotation.x=Math.PI/2,f.position.set(o/2,r,0),t.add(f);for(let _ of[-s,s]){let x=new It(new Te(o,r),u(o,r));x.position.set(o/2,r/2,_),t.add(x)}let g=new It(new Te(o,s*2),new fe({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.set(o/2,.015,0),t.add(g),t.position.x=n*52.5,n<0&&(t.rotation.y=Math.PI),ie.add(t),t.userData.back=d,t}var ov=Of(1);Of(-1);function av(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=64;let s=i.getContext("2d");s.font='bold 30px "Microsoft YaHei", sans-serif';let r=`${t} ${n}`,o=Math.min(250,s.measureText(r).width+22);s.fillStyle="rgba(0,0,0,0.55)",Bh(s,(256-o)/2,10,o,44,22),s.fill(),s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.fillText(r,128,33);let a=new Oe(i);return a.colorSpace=de,a}function Bh(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}function lv(n,t){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d");i.fillStyle=t,i.font="bold 92px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText(String(n),64,70);let s=new Oe(e);return s.colorSpace=de,s}var zh=1.9,Ra=(n,t)=>new Ar(n,Math.max(.01,t-2*n),4,12).translate(0,-t/2,0),Se={thigh:Ra(.088,.46),shortLeg:new bn(.108,.118,.25,14).translate(0,-.12,0),shin:Ra(.068,.44),sock:new bn(.079,.064,.3,14).translate(0,-.25,0),sockTop:new bn(.083,.083,.04,14).translate(0,-.1,0),boot:new Ar(.06,.15,4,10).rotateZ(Math.PI/2).scale(1,.8,1).translate(.065,-.45,0),hips:new Nn(.2,18,12).scale(.8,.72,1.14),torso:new Tr([[.166,.9],[.172,1],[.188,1.14],[.222,1.3],[.236,1.42],[.216,1.5],[.135,1.555],[.07,1.585]].map(([n,t])=>new ct(n,t)),22).scale(.72,1,1.12),collar:new aa(.07,.017,6,18).rotateX(Math.PI/2),neck:new bn(.056,.064,.1,12),head:new Nn(.122,18,14).scale(1,1.13,.94),hair:new Nn(.131,18,10,0,Math.PI*2,0,Math.PI*.52).scale(1.02,1.12,.97).rotateZ(.5),shoulder:new Nn(.082,12,10),upperArm:Ra(.054,.3),sleeve:new bn(.074,.069,.19,12).translate(0,-.1,0),forearm:Ra(.046,.28),hand:new Nn(.05,10,8),glove:new Nn(.068,10,8).scale(1,1.15,.85),ring:new Si(.83,.95,40),facingTip:new jt().setFromPoints([new P(1.32,0,0),new P(.92,0,-.28),new P(.92,0,.28)]),shadow:new Te(1.5,1.5),numPlane:new Te(.25,.25)},cv=n=>new Fn({color:n,roughness:.78,metalness:0,emissive:n,emissiveIntensity:.16}),Ph=new Map,Lh=n=>(Ph.has(n)||Ph.set(n,cv(n)),Ph.get(n)),Ef=["#f2cba6","#e6b991","#d6a47a","#b98560","#8a5a3c","#e9c09a"].map(n=>new Fn({color:n,roughness:.62,metalness:0,emissive:n,emissiveIntensity:.1})),wf=["#f4f6f8","#ffd54a","#ff5a3c","#35e0c2","#16181d","#ff4fa3"].map(n=>new Fn({color:n,roughness:.32,metalness:.15,emissive:n,emissiveIntensity:.12})),hv=new Fn({color:"#f4f6f8",roughness:.7,metalness:0}),Tf=["#1b1512","#2c1d14","#4a2f1b","#101010","#6b4a2a","#b08a52"].map(n=>new Fn({color:n,roughness:.9,metalness:0}));function uv(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(0,0,0,0.62)"),e.addColorStop(.55,"rgba(0,0,0,0.3)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Oe(n)}var kf=new fe({map:uv(),transparent:!0,depthWrite:!1});function dv(n,t){let e=new ye,i=Lh(t.shirt),s=Lh(t.shorts),r=Lh(t.num),o=(Number(n.num)||0)*7+String(n.name||"").length*3,a=Ef[o%Ef.length],l=Tf[(o*5+1)%Tf.length],h=wf[((Number(n.num)||0)*5+String(n.id||"").length)%wf.length],c=n.role==="gk",u=new ye;u.scale.setScalar(zh),e.add(u);let d=new ye;u.add(d);let f=(j,z,tt,at=0,_t=0,Dt=0)=>{let Gt=new It(j,z);return Gt.position.set(at,_t,Dt),Gt.castShadow=!0,tt.add(Gt),Gt},g=j=>{let z=new ye;z.position.set(0,.92,j),d.add(z),f(Se.thigh,a,z),f(Se.shortLeg,s,z);let tt=new ye;return tt.position.y=-.44,z.add(tt),f(Se.shin,a,tt),f(Se.sock,i,tt),f(Se.sockTop,r,tt),f(Se.boot,h,tt),[z,tt]},_=j=>{let z=new ye;z.position.set(0,1.49,j),z.rotation.x=j<0?.14:-.14,d.add(z),f(Se.shoulder,i,z),f(Se.upperArm,c?i:a,z),f(Se.sleeve,i,z);let tt=new ye;return tt.position.y=-.29,z.add(tt),f(Se.forearm,c?i:a,tt),f(c?Se.glove:Se.hand,c?hv:a,tt,0,-.29,0),[z,tt]},[x,m]=g(-.105),[S,T]=g(.105),[y,L]=_(-.272),[R,C]=_(.272);f(Se.hips,s,d,0,.93,0),f(Se.torso,i,d),f(Se.collar,r,d,0,1.575,0),f(Se.neck,a,d,0,1.61,0),f(Se.head,a,d,.012,1.745,0),f(Se.hair,l,d,.004,1.757,0);let E=new It(Se.numPlane,new Bs({map:lv(n.num,t.num),transparent:!0,alphaTest:.35}));E.rotation.y=-Math.PI/2,E.position.set(-.166,1.3,0),d.add(E);let M=new It(Se.shadow,kf);M.rotation.x=-Math.PI/2,M.position.y=.02,e.add(M);let v=n.role==="att"?"#ffffff":n.role==="gk"?"#fbbf24":"#ff7b72",I=new fe({color:v,transparent:!0,opacity:n.role==="att"?.4:.34,depthWrite:!1,side:Re}),k=new ye;k.position.y=.032,e.add(k);let O=new It(Se.ring,I);O.rotation.x=-Math.PI/2,k.add(O);let G=new fe({color:v,transparent:!0,opacity:n.role==="att"?.88:.8,depthWrite:!1,side:Re}),$=new It(Se.facingTip,G);$.position.y=.004,k.add($);let W=new Mn(new ln({map:av(n.name,n.num,n.role==="att"?"#ffffff":"#ffe9a8"),depthTest:!1,transparent:!0}));return W.scale.set(5.2,1.3,1),W.position.y=3.6,W.renderOrder=10,e.add(W),ie.add(e),{p:n,g:e,body:u,tilt:d,legL:x,legR:S,armL:y,armR:R,shinL:m,shinR:T,foreL:L,foreR:C,ring:O,ringPivot:k,ringMat:I,tipMat:G,baseRingColor:v,label:W,kitColor:t.shirt,phase:Math.random()*6,last:null,heading:0,fade:1}}function fv(){let n=document.createElement("canvas");n.width=128,n.height=64;let t=n.getContext("2d");t.fillStyle="rgba(40,40,48,0.85)",Bh(t,8,6,112,44,20),t.fill(),t.beginPath(),t.moveTo(52,48),t.lineTo(64,62),t.lineTo(76,48),t.fill(),t.fillStyle="#cfd3dc",t.font='bold 26px "Microsoft YaHei", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("\u80CC\u8EAB?",64,29);let e=new Oe(n);return e.colorSpace=de,e}var pv=new ln({map:fv(),depthTest:!1,transparent:!0});function mv(){let n=document.createElement("canvas");n.width=256,n.height=128;let t=n.getContext("2d");t.fillStyle="#fbfbf7",t.fillRect(0,0,256,128);let e=(s,r,o,a)=>{t.beginPath();for(let l=0;l<5;l++){let h=-Math.PI/2+l*Math.PI*2/5;t[l?"lineTo":"moveTo"](s+Math.cos(h)*o*a,r+Math.sin(h)*o)}t.closePath(),t.fill()};t.fillStyle="#16181d";for(let s=0;s<5;s++)e(26+s*51.2,42,13,1.25),e(51.6+s*51.2,86,13,1.25);e(128,4,10,6),e(128,124,10,6),t.strokeStyle="rgba(22,24,29,0.35)",t.lineWidth=2;for(let s=0;s<5;s++)t.beginPath(),t.moveTo(26+s*51.2,55),t.lineTo(51.6+s*51.2,73),t.lineTo(77.2+s*51.2,55),t.stroke();let i=new Oe(n);return i.colorSpace=de,i.anisotropy=4,i}var Ca=.34,$s=new It(new Nn(Ca,24,16),new Fn({map:mv(),roughness:.38,metalness:0,emissive:"#3a3a36",emissiveIntensity:.5}));$s.castShadow=!0;ie.add($s);var Yr=new It(new Te(1.05,1.05),kf);Yr.rotation.x=-Math.PI/2;Yr.position.y=.025;ie.add(Yr);var Ia=14;function gv(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Oe(n)}var xv=gv(),Hh=Array.from({length:Ia},()=>{let n=new Mn(new ln({map:xv,transparent:!0,depthWrite:!1,blending:yr}));return n.visible=!1,n.renderOrder=3,ie.add(n),n}),Ki=[];function _v(n,t,e,i,s,r){n?(Ki.unshift([t,e,i]),Ki.length>Ia&&Ki.pop()):Ki.length&&Ki.pop();for(let o=0;o<Ia;o++){let a=Hh[o],l=Ki[o];if(a.visible=!!l&&o>0,!a.visible)continue;let h=1-o/Ia;a.position.set(l[0],l[1],l[2]),a.scale.setScalar(s*(.9+h*1.5)),a.material.opacity=h*h*.55,a.material.color.set(r?"#ffb347":"#eaffd8")}}var ji=new It(new Si(1.2,1.42,48),new fe({color:"#ffd54a",transparent:!0,opacity:.9,depthWrite:!1}));ji.rotation.x=-Math.PI/2;ji.position.y=.04;ie.add(ji);function yv(){let n=document.createElement("canvas");n.width=92,n.height=80;let t=n.getContext("2d");t.beginPath(),t.moveTo(10,10),t.lineTo(82,10),t.lineTo(46,70),t.closePath(),t.lineJoin="round",t.lineWidth=12,t.strokeStyle="#1a1300",t.stroke();let e=t.createLinearGradient(0,10,0,70);e.addColorStop(0,"#fff3a6"),e.addColorStop(1,"#ffb300"),t.fillStyle=e,t.fill();let i=new Oe(n);return i.colorSpace=de,i}var ts=new Mn(new ln({map:yv(),depthTest:!1,transparent:!0}));ts.renderOrder=11;ts.visible=!1;ie.add(ts);var Tn=new ye;ie.add(Tn);var Bf=new Un({color:"#ffffff",transparent:!0,opacity:.95}),zf=new Un({color:"#ffffff",transparent:!0,opacity:.3}),Hf=new en(new jt,Bf),Vf=new en(new jt,zf),Br=new It(new jt,new fe({color:"#ffffff",transparent:!0,opacity:.35,depthWrite:!1,side:Re})),Gf=12,ni=new It(new Si(.8,1,48),new fe({color:"#ffffff",transparent:!0,depthWrite:!1}));ni.rotation.x=-Math.PI/2;var ii=new It(new Si(.28,.45,24),new fe({color:"#ff9f1a",side:Re,depthTest:!1,transparent:!0}));ii.rotation.y=Math.PI/2;ii.renderOrder=11;var oi=new It(new Te(3,20),new fe({color:"#ff9f1a",transparent:!0,opacity:.12,depthWrite:!1}));oi.rotation.x=-Math.PI/2;oi.position.set(52.5-1.5+1.5,.03,0);var Pa=new en(new jt,new Un({color:"#ff2d20",transparent:!0,opacity:.95}));Tn.add(Hf,Vf,Br,ni,ii,Pa);ie.add(oi);oi.visible=!1;Tn.visible=!1;var qr="#ff2d20",Pi=new ye;Pi.visible=!1;Pi.renderOrder=9;ie.add(Pi);var vv=Array.from({length:96},(n,t)=>{let e=t*Math.PI*2/96;return new P(Math.cos(e),0,Math.sin(e))}),es=new ea(new jt().setFromPoints(vv),new Un({color:"#ff7367",transparent:!0,opacity:.95,depthWrite:!1}));function Mv(){let n=document.createElement("canvas");n.width=n.height=80;let t=n.getContext("2d");t.lineCap="round",t.beginPath(),t.moveTo(8,72),t.lineTo(52,28),t.strokeStyle="#482425",t.lineWidth=4,t.stroke(),t.strokeStyle="#ff9a89",t.lineWidth=2,t.stroke(),t.beginPath(),t.arc(8,72,4,0,Math.PI*2),t.fillStyle="#fff0df",t.fill(),t.strokeStyle="#7e322d",t.stroke(),t.beginPath(),t.arc(59,21,11,0,Math.PI*2),t.fillStyle="#452321",t.fill(),t.beginPath(),t.moveTo(54,16),t.lineTo(64,26),t.moveTo(64,16),t.lineTo(54,26),t.lineWidth=3,t.strokeStyle="#ff9a89",t.stroke();let e=new Oe(n);e.colorSpace=de;let i=new Mn(new ln({map:e,depthTest:!1,depthWrite:!1}));return i.center.set(.1,.1),i.renderOrder=12,i}var Qi=Mv(),La=new en(new jt,new Ei({color:qr,dashSize:.3,gapSize:.2,transparent:!0,opacity:.9}));Pi.add(es,Qi,La);var Wf="#3dff7a",$r="#5dff9a",Xf="#ffc94a";function bv(){let n=document.createElement("canvas");n.width=640,n.height=300;let t=n.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=r=>`italic 900 ${r}px "Microsoft YaHei","PingFang SC","Heiti SC",sans-serif`;t.font=e(170);let i=t.createLinearGradient(0,40,0,210);i.addColorStop(0,"#fffbd0"),i.addColorStop(.45,"#ffe14a"),i.addColorStop(.55,"#7dff6a"),i.addColorStop(1,"#16c25a"),t.shadowColor="rgba(61,255,122,0.95)",t.shadowBlur=38,t.lineJoin="round",t.lineWidth=26,t.strokeStyle="#0b3d1f",t.strokeText("\u5FC5\u8FDB\uFF01",320,125),t.shadowBlur=0,t.lineWidth=8,t.strokeStyle="#ffffff",t.strokeText("\u5FC5\u8FDB\uFF01",320,125),t.fillStyle=i,t.fillText("\u5FC5\u8FDB\uFF01",320,125),t.fillStyle="rgba(11,61,31,0.88)",Bh(t,170,228,300,56,28),t.fill(),t.font=e(38),t.fillStyle="#eafff0",t.fillText("\u677E\u624B \xB7 \u7834\u95E8",320,257);let s=new Oe(n);return s.colorSpace=de,s}var Js=new Mn(new ln({map:bv(),depthTest:!1,transparent:!0}));Js.renderOrder=14;Js.visible=!1;ie.add(Js);var is=new It(new Te(rt.GOAL_HW*2,rt.GOAL_H),new fe({color:Wf,transparent:!0,opacity:.3,side:Re,depthWrite:!1}));is.rotation.y=Math.PI/2;is.position.set(52.48,rt.GOAL_H/2,0);is.renderOrder=8;is.visible=!1;ie.add(is);function Sv(n,t){n&&!p.goalOk&&(p.goalOkT=performance.now(),On.lock()),p.goalOk=n,n&&(p.goalOkZ=Le.clamp(t,-rt.GOAL_HW,rt.GOAL_HW))}function Ev(){let n=p.goalOk&&p.aiming&&p.mode==="play";if(Js.visible=is.visible=!!n,!n)return;let t=performance.now(),e=Math.min(1,(t-p.goalOkT)/180),i=1+Math.sin(t/110)*.05,s=e<1?.4+.6*(1-Math.pow(1-e,3))*1.12:1,r=96*p.k*s*i;Js.scale.set(r*640/300,r,1),Js.position.set(51.5,rt.GOAL_H+1.2+r*.5,p.goalOkZ),is.material.opacity=.22+.16*(.5+.5*Math.sin(t/110)),Br.material.opacity=.5+.2*(.5+.5*Math.sin(t/110))}function Yf(n,t){Pi.visible=!0,Qi.visible=!!t,t&&Qi.position.set(t[0],.07,t[1]),es.visible=La.visible=!!n,n&&(es.position.set(n.at[0],.05,n.at[1]),es.scale.setScalar(n.reach),La.geometry.setFromPoints([new P(n.at[0],.09,n.at[1]),new P(n.to[0],.09,n.to[1])]),La.computeLineDistances())}function wv(){if(!Pi.visible||!Qi.visible)return;Qi.scale.setScalar(40*p.k);let n=Ba()?"z":"x",t=Qi.position[n],e=Ba()?p.cam.z:p.cam.x,i=window.innerWidth*p.k/2,r=Math.abs(t-e)>i-40*p.k||!es.visible?t>e:t<es.position[n];Qi.material.rotation=r?Math.PI/2:0}function Bn(){Pi.visible=!1,p.dangerId=null}function Tv(n){let t=p.W,e=`${t.t}|${n.kind}|${n.curve??""}|${n.kind==="shot"?n.goalZ.toFixed(2):n.aim[0].toFixed(2)+","+n.aim[1].toFixed(2)}`;if(e===p.outKey)return p.out;let i=wi(t);for(ei(i,n);!i.result&&!i.holder&&i.t<t.t+8;)$e(i);let s={result:i.result,holder:i.holder?ae(i,i.holder).p:null,recvPt:null,pressT:null,pressBy:null};if(s.ghost=i.pl.map(r=>r.pos.slice()),!i.result&&i.holder){s.recvPt=ae(i,i.holder).pos.slice();let r=i.t;for(;!i.result&&i.holder&&i.t<r+Av;)$e(i);i.result&&i.result.type==="late"&&!i.result.timeout&&(s.pressT=i.result.t-r,s.pressBy=i.result.by)}return p.outKey=e,p.out=s,p.out}var Av=.7;function Rv(n){let t=n.result;if(t&&t.type==="goal")return"\u5FC5\u8FDB\uFF01\u677E\u624B\u7834\u95E8";if(t){let e=t.by?t.by.name:"",i=e.includes("\u95E8\u5C06")?e:`\u95E8\u5C06 ${e}`;return{save:`\u4F1A\u88AB ${i} \u6251\u51FA`,claim:`\u4F1A\u88AB ${i} \u6CA1\u6536`,block:`\u4F1A\u88AB ${e} \u5C01\u5835`,intercept:`\u4F1A\u88AB ${e} \u65AD\u4E0B`,tackled:`${t.receiver?t.receiver.name+" ":""}\u505C\u7403\u4F1A\u88AB ${e} \u62A2\u8D70`,offside:`${e} \u8D8A\u4F4D`,out:"\u4F1A\u51FA\u754C",wide:"\u4F1A\u5C04\u504F",dead:"\u6CA1\u4EBA\u63A5\u5F97\u5230",late:"\u4F1A\u88AB\u62A2\u65AD"}[t.type]||"\u8FD9\u811A\u4F1A\u5931\u8D25"}return n.holder?n.pressT!==null?`${n.holder.name}\u53EF\u63A5 \xB7 ${n.pressT.toFixed(1)} \u79D2\u540E${n.pressBy?.name||"\u5BF9\u624B"}\u4F1A\u62A2\u65AD`:`\u80FD\u4F20\u5230 ${n.holder.name}`:""}function Cv(n,t,e){let i=n.result,s=i&&i.type!=="goal",r=!s&&n.pressT!==null;if(p.verdict={text:Rv(n),bad:!!s,warn:r},Pa.visible=!1,Sv(!!i&&i.type==="goal",i&&i.goalZ),p.recvId=!s&&n.holder?n.holder.id:null,p.recvId&&n.recvPt&&Vr(n.recvPt)?Bv(n.recvPt,r?Xf:$r):ri(),!s)return Bn(),r&&n.pressBy&&(p.dangerId=n.pressBy.id),[t,e];p.dangerId=i.by&&i.type!=="offside"?i.by.id:null,Yf(i.gap&&Vr(i.gap.at,i.gap.reach)?i.gap:null,i.point&&Vr(i.point)?i.point:null);let o=t.concat(e.slice(1)),a=i.point;if(!a)return[t,e];let l=-1,h=3;for(let c=0;c<o.length;c++){let u=Math.hypot(o[c][0]-a[0],o[c][2]-a[1]);u<h&&(h=u,l=c)}return l<0||l>=o.length-1?[t,e]:(Ua(Pa,o.slice(l).map(c=>[c[0],c[1]+.02,c[2]])),Pa.visible=!0,l<t.length?[l===0?[o[0],o[0]]:o.slice(0,l+1),[]]:[t,o.slice(t.length-1,l+1)])}var Da=1.6,zr=12,ss=new ye;ie.add(ss);var sn=new ye;ie.add(sn);function Dh(n,t){return{body:new Ei({color:n,dashSize:6,gapSize:4,transparent:!0,opacity:t,depthWrite:!1}),head:new fe({color:n,transparent:!0,opacity:t,depthWrite:!1,side:Re})}}var Hr={att:Dh("#f2f4e9",.74),key:Dh("#ffe16b",1),def:Dh("#ffa190",.62)};function Iv(){let n=new jt;n.setAttribute("position",new Vt(new Float32Array(zr*3),3)),n.setAttribute("lineDistance",new Vt(new Float32Array(zr),1));let t=new en(n,Hr.att.body),e=new It(new jt,Hr.att.head);return e.geometry.setAttribute("position",new Vt(new Float32Array(9),3)),t.renderOrder=e.renderOrder=3,t.frustumCulled=e.frustumCulled=!1,ss.add(t,e),{body:t,head:e}}function Pv(n,t,e){n.body.material=e.body,n.head.material=e.head,e.body.scale=1/p.k;let{position:i,lineDistance:s}=n.body.geometry.attributes,r=0,o=0,a=0;for(let _=0;_<t.length;_++){let[x,m]=t[_];if(_>0){let S=x-t[_-1][0],T=m-t[_-1][1],y=Math.hypot(S,T);r+=y,y>.001&&(o=S/y,a=T/y)}i.setXYZ(_,x,.07,m),s.setX(_,r)}i.needsUpdate=s.needsUpdate=!0;let[l,h]=t[t.length-1],c=Math.min(9*p.k,r*.4),u=c*.47,d=l-o*c,f=h-a*c,g=n.head.geometry.attributes.position;g.setXYZ(0,l,.07,h),g.setXYZ(1,d-a*u,.07,f+o*u),g.setXYZ(2,d+a*u,.07,f-o*u),g.needsUpdate=!0,n.body.visible=n.head.visible=!0}function Uh(n){n.body.visible=n.head.visible=!1}function Lv(n,t,e){let i=wi(n),s=i.pl.map(a=>[a.pos.slice()]),r=Math.round(t/ns),o=1;for(let a=1;a<=r;a++)$e(i),a>=Math.round(o*r/(e-1))&&(i.pl.forEach((l,h)=>s[h].push(l.pos.slice())),o++);return s}var Vh=()=>p.aiming&&p.dragged&&p.mode==="play";function Dv(){let n=p.W,t=p.mode==="play"&&n&&!n.result&&(p.replay?p.replay.lines:n.holder);if(ss.visible=!!t,!t)return;if(p.predT!==n.t&&(p.pred=p.replay?p.replay.playback.recording.players.map(i=>Array.from({length:zr},(s,r)=>xf(i.points,n.t+r*Da/(zr-1)))):Lv(n,Da,zr),p.predT=n.t),Vh()){ss.visible=!1;return}let e=n.ball;p.actors.forEach((i,s)=>{i.arrow||(i.arrow=Iv());let r=n.pl[s];if(r.id===n.holder){Uh(i.arrow);return}let o=p.pred[s].map(d=>d.slice()),a=o[o.length-1],l=Math.hypot(a[0]-o[0][0],a[1]-o[0][1]);if(l<1.2){Uh(i.arrow);return}if(!p.replay&&r.role!=="att"){let d=Math.hypot(o[0][0]-e[0],o[0][1]-e[1])-Math.hypot(a[0]-e[0],a[1]-e[1]);if(!(Math.hypot(a[0]-e[0],a[1]-e[1])<7&&d>1.5)){Uh(i.arrow);return}}let h=Math.hypot(o[1][0]-o[0][0],o[1][1]-o[0][1])||1;o[0]=[o[0][0]+(o[1][0]-o[0][0])/h*Math.min(.9,h),o[0][1]+(o[1][1]-o[0][1])/h*Math.min(.9,h)];let c=l/Da>4.5,u=r.role==="att"?c?Hr.key:Hr.att:Hr.def;Pv(i.arrow,o,u)})}var qf=new oa(1,4);function Vr(n,t=0){let[e,i]=Ri(n[0],n[1]),[s,r]=Ri(p.aim[0],p.aim[1]);return Math.hypot(e-s,i-r)>Gf+7+t/p.k}function Uv(n){if(!n.ghost){let t=n.p.role==="att"?"#f4f7ea":"#ff9582",e=new It(qf,new fe({color:t,depthWrite:!1}));e.rotation.x=-Math.PI/2;let i=new jt;i.setAttribute("position",new Vt(new Float32Array(6),3)),i.setAttribute("lineDistance",new Vt(new Float32Array(2),1));let s=new en(i,new Ei({color:t,dashSize:5,gapSize:4,transparent:!0,opacity:.75,depthWrite:!1}));s.frustumCulled=!1,sn.add(e,s),n.ghost={g:e,link:s}}return n.ghost}function Nv(n,t){let e=p.W;sn.visible=n.kind!=="shot",sn.visible&&p.actors.forEach((i,s)=>{let r=e.pl[s],o=t.ghost[s],a=i.g.position,l=Math.hypot(o[0]-a.x,o[1]-a.z),h=(r.id===p.recvId||r.id===p.dangerId)&&l>.6;if(!i.ghost&&!h)return;let{g:c,link:u}=Uv(i);if(u.visible=h,c.visible=h&&r.id!==p.recvId&&Vr(o),!h)return;c.position.set(o[0],.08,o[1]),c.scale.setScalar(4*p.k);let{position:d,lineDistance:f}=u.geometry.attributes;d.setXYZ(0,a.x,.08,a.z),d.setXYZ(1,o[0],.08,o[1]),f.setX(1,l),d.needsUpdate=f.needsUpdate=!0,u.material.scale=1/p.k})}var Ii=new ye;ie.add(Ii);var $f=new Ei({color:"#ffd54a",dashSize:.8,gapSize:.5,transparent:!0,opacity:.9}),Zf=new en(new jt,$f),Zs=new It(new Si(.6,.9,28),new fe({color:"#ffd54a",transparent:!0,opacity:.8,depthWrite:!1}));Zs.rotation.x=-Math.PI/2;Ii.add(Zf,Zs);Ii.visible=!1;var kn=new ye;kn.name="goalReplayLines";kn.visible=!1;ie.add(kn);function Jf(){for(let n of[...kn.children])n.geometry.dispose(),n.material.dispose(),kn.remove(n);kn.visible=!1}function Fv(n){Jf();for(let e of n.players){let i=new Ei({color:e.role==="att"?"#ffffff":"#ff6b6b",dashSize:.55,gapSize:.35,transparent:!0,opacity:e.role==="att"?.5:.2,depthWrite:!1}),s=new en(new jt().setFromPoints(e.points.map(r=>new P(r[1],.08,r[2]))),i);s.computeLineDistances(),s.renderOrder=2,s.userData.player=e,kn.add(s)}let t={ground:"#5dff9a",loft:"#6fc3ff",curve:"#c89bff",shot:"#ffd54a"};for(let e of n.passes){let i=e.points.map(o=>[o[1],Math.max(.14,o[2])+.04,o[3]]),s=new en(new jt().setFromPoints(i.map(o=>new P(...o))),new Un({color:t[e.kind],transparent:!0,opacity:.9,depthWrite:!1})),r=new It(new jt,new fe({color:t[e.kind],side:Re,transparent:!0,opacity:.65,depthWrite:!1}));Kf(r,i,.07),r.renderOrder=3,s.renderOrder=4,s.userData.pass=e,s.userData.ribbon=r,kn.add(r,s)}}function Ua(n,t){n.geometry.dispose(),n.geometry=new jt().setFromPoints(t.map(e=>new P(e[0],e[1],e[2]))),n.material.isLineDashedMaterial&&n.computeLineDistances()}function Kf(n,t,e){let i=[];for(let r=0;r<t.length-1;r++){let o=t[r],a=t[r+1],l=a[0]-o[0],h=a[2]-o[2],c=Math.hypot(l,h)||1;l/=c,h/=c;let u=-h*e,d=l*e;i.push(o[0]+u,o[1]+.05,o[2]+d,o[0]-u,o[1]+.05,o[2]-d,a[0]+u,a[1]+.05,a[2]+d),i.push(o[0]-u,o[1]+.05,o[2]-d,a[0]-u,a[1]+.05,a[2]-d,a[0]+u,a[1]+.05,a[2]+d)}n.geometry.dispose();let s=new jt;s.setAttribute("position",new Vt(i,3)),n.geometry=s}var Nh=null;function js(){if(!Nh)try{Nh=new(window.AudioContext||window.webkitAudioContext)}catch{}return Nh}function wn(n,t,e="sine",i=.2,s=0){let r=js();if(!r)return;let o=r.createOscillator(),a=r.createGain();o.type=e,o.frequency.value=n,s&&o.frequency.exponentialRampToValueAtTime(Math.max(30,n+s),r.currentTime+t),a.gain.setValueAtTime(i,r.currentTime),a.gain.exponentialRampToValueAtTime(.001,r.currentTime+t),o.connect(a).connect(r.destination),o.start(),o.stop(r.currentTime+t)}function qs(n,t=.25,e=900){let i=js();if(!i)return;let s=Math.floor(i.sampleRate*n),r=i.createBuffer(1,s,i.sampleRate),o=r.getChannelData(0);for(let c=0;c<s;c++)o[c]=(Math.random()*2-1)*Math.pow(1-c/s,.6)*Math.min(1,c/(i.sampleRate*.25));let a=i.createBufferSource();a.buffer=r;let l=i.createBiquadFilter();l.type="bandpass",l.frequency.value=e,l.Q.value=.6;let h=i.createGain();h.gain.value=t,a.connect(l).connect(h).connect(i.destination),a.start()}var Af=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},On={kick:()=>{wn(140,.12,"sine",.5,-80),qs(.06,.2,2e3)},receive:()=>wn(420,.07,"triangle",.15),whistle:()=>{wn(2300,.35,"square",.06)},goal:()=>{qs(2.4,.35,700),wn(523,.2,"triangle",.15),setTimeout(()=>wn(659,.2,"triangle",.15),120),setTimeout(()=>wn(784,.35,"triangle",.15),240)},slow:()=>wn(220,.25,"sine",.12,200),lock:()=>{wn(880,.08,"triangle",.12),setTimeout(()=>wn(1320,.12,"triangle",.12),70)},save:()=>{qs(.16,.3,480),wn(180,.16,"sine",.35,-90)},thud:()=>{qs(.1,.26,320),wn(120,.12,"sine",.3,-60)},net:()=>{qs(.32,.22,1500)},crowd:(n=1)=>{qs(.9,.16*n,520)}};function Qf(n,t=128,e=128){let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new Oe(i);return s.colorSpace=de,s}var Ha=(()=>{let t=new Te(.46,.26),e=new Qo(t,new fe({side:Re,transparent:!0,opacity:.95,depthWrite:!1}),150);e.instanceMatrix.setUsage(Ad),e.frustumCulled=!1,e.visible=!1,e.renderOrder=6;let i=["#ffd54a","#ff6b5e","#3dff7a","#6fc3ff","#ffffff","#ff9f1a"],s=Array.from({length:150},()=>({p:new P,v:new P,r:[0,0,0],spin:[0,0,0],on:!1}));for(let h=0;h<150;h++)e.setColorAt(h,new Ot(i[h%i.length]));let r=new Ce,o=0;function a(h,c,u){o=0,e.visible=!0;for(let d of s){d.p.set(h+(Math.random()-.5)*1.6,c+Math.random()*.8,u+(Math.random()-.5)*1.6);let f=Math.random()*Math.PI*2,g=5+Math.random()*10;d.v.set(Math.cos(f)*g*.5+2.5,7+Math.random()*9,Math.sin(f)*g),d.r=[Math.random()*6,Math.random()*6,Math.random()*6],d.spin=[(Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14],d.on=!0}}function l(h){if(!e.visible)return;o+=h;let c=Math.max(1,p.k/.05);s.forEach((u,d)=>{u.on&&(u.v.y-=16*h,u.v.multiplyScalar(1-.7*h),u.p.addScaledVector(u.v,h),u.p.y<.08&&(u.p.y=.08,u.v.set(0,0,0),u.on=!1),u.r[0]+=u.spin[0]*h,u.r[1]+=u.spin[1]*h,u.r[2]+=u.spin[2]*h),r.position.copy(u.p),r.rotation.set(u.r[0],u.r[1],u.r[2]),r.scale.setScalar(c),r.updateMatrix(),e.setMatrixAt(d,r.matrix)}),e.instanceMatrix.needsUpdate=!0,e.material.opacity=.95*Math.min(1,Math.max(0,(9-o)/1.5)),o>9&&(e.visible=!1)}return{mesh:e,burst:a,update:l}})();ie.add(Ha.mesh);var jf=6,Ov=Qf((n,t,e)=>{n.strokeStyle="#fff",n.lineWidth=9,n.beginPath(),n.arc(t/2,e/2,t*.36,0,Math.PI*2),n.stroke(),n.lineWidth=3,n.globalAlpha=.5,n.beginPath(),n.arc(t/2,e/2,t*.24,0,Math.PI*2),n.stroke()}),Va=Array.from({length:jf},()=>{let n=new Mn(new ln({map:Ov,transparent:!0,depthWrite:!1,blending:yr}));return n.visible=!1,n.renderOrder=7,ie.add(n),{mesh:n,t:0,on:!1,x:0,z:0,size:1}}),kv=0;function Na(n,t,e="#ffffff",i=4,s=.2){let r=Va[kv++%jf];r.on=!0,r.t=0,r.x=n,r.z=t,r.size=i,r.y=s,r.mesh.visible=!0,r.mesh.material.color.set(e)}var Ai=new It(qf,new fe({color:$r,depthWrite:!1}));Ai.rotation.x=-Math.PI/2;Ai.visible=!1;ie.add(Ai);function Bv(n,t){Ai.visible=!0,Ai.material.color.set(t),Ai.scale.setScalar(5*p.k),Ai.position.set(n[0],.09,n[1])}var ri=()=>{Ai.visible=!1},rs=new ye;rs.visible=!1;ie.add(rs);var Gr=new It(new Te(.2,68),new fe({color:"#38bdf8",transparent:!0,opacity:.55,depthWrite:!1}));Gr.rotation.x=-Math.PI/2;rs.add(Gr);var zv=Qf((n,t,e)=>{n.font='bold 26px "Microsoft YaHei", sans-serif',n.textAlign="center",n.textBaseline="middle",n.beginPath(),n.moveTo(8,34),n.lineTo(t-8,34),n.lineTo(t-8,78),n.lineTo(t/2,100),n.lineTo(8,78),n.closePath(),n.fillStyle="rgba(5,42,60,0.9)",n.fill(),n.strokeStyle="#7dd3fc",n.lineWidth=4,n.stroke(),n.fillStyle="#bae6fd",n.fillText("\u8D8A\u4F4D",t/2,56)},120,108),Wr=Array.from({length:4},()=>{let n=new Mn(new ln({map:zv,depthTest:!1,transparent:!0}));return n.visible=!1,n.renderOrder=12,ie.add(n),n});function Hv(){Ha.mesh.visible=!1;for(let n of Va)n.on=!1,n.mesh.visible=!1;ri(),rs.visible=!1;for(let n of Wr)n.visible=!1}function Vv(n){Ha.update(n);for(let t of Va){if(!t.on)continue;t.t+=n;let e=t.t/.55;if(e>=1){t.on=!1,t.mesh.visible=!1;continue}t.mesh.position.set(t.x,t.y,t.z),t.mesh.scale.setScalar(t.size*(.35+e*1.2)*Math.max(1,p.k/.05)),t.mesh.material.opacity=(1-e)*(1-e)}}var Oh=!1,si=Gd.map(Zi),ns=nn.dt,tp="tacticalgoal.v1",De={stars:{}};try{De=JSON.parse(localStorage.getItem(tp))||De}catch{}(!De||typeof De!="object"||Array.isArray(De))&&(De={stars:{}});(!De.stars||typeof De.stars!="object"||Array.isArray(De.stars))&&(De.stars={});for(let n of Object.keys(De.stars))De.stars[n]=Math.max(0,Math.min(3,Math.floor(Number(De.stars[n])||0)));var Gv=()=>{try{localStorage.setItem(tp,JSON.stringify(De))}catch{}},p={mode:"menu",level:null,levelIdx:0,W:null,actors:[],prev:[],prevBall:[0,0],prevBallY:.11,acc:0,rate:0,auto:!1,demoSeen:!1,fails:{},hintOn:!1,hintUsed:!1,loft:!1,aiming:!1,aim:null,timeScale:.2,holdStart:0,holdEnd:1,lastHolder:null,wasOn:!0,endTimer:0,flightEnd:null,k:.05,cam:{x:35,z:0,k:.05},pred:null,predT:-1,goalAnim:0,outKey:"",out:null,verdict:null,dangerId:null,goalOk:!1,goalOkT:0,goalOkZ:0,dragged:!1,downXY:[0,0],fx:{kick:null,dive:null,result:null,goalT:0},shake:0,endAnim:0,recvId:null,recvPt:null,offside:null,curve:!1,curveSign:1,curveStrength:1,lastGoal:null,replay:null},Wv=.9,Xv=6;function Yv(){for(let n of p.actors)ie.remove(n.g),n.arrow&&(ss.remove(n.arrow.body,n.arrow.head),n.arrow.body.geometry.dispose(),n.arrow.head.geometry.dispose()),n.ghost&&(sn.remove(n.ghost.g,n.ghost.link),n.ghost.g.material.dispose(),n.ghost.link.material.dispose(),n.ghost.link.geometry.dispose());p.actors=[]}function Zr(n,t={}){let e=t.level||si[n],i=t.reuseActors&&p.level===e;hp(),p.levelIdx=n,p.level=e;let s=p.level;if(!i){Yv();for(let r of s.players)p.actors.push(dv(r,r.role==="gk"?s.teams.gk:s.teams[r.role==="att"?"att":"def"]))}ss.visible=sn.visible=!1,p.W=Xs(s),p.prev=p.W.pl.map(r=>r.pos.slice()),p.prevBall=p.W.ball.slice(),p.prevBallY=p.W.ballY,p.acc=0,p.auto=!!t.auto,p.hintOn=!1,p.hintUsed=!1,Xa(!1),Ya(!1),p.lastHolder=null,p.wasOn=!0,p.endTimer=0,p.pred=null,p.predT=-1,p.aiming=!1,p.flightEnd=null,p.outKey="",p.out=null,p.verdict=null,Bn(),p.fx={kick:null,dive:null,result:null,goalT:0},p.shake=0,p.endAnim=0,p.recvId=null,p.recvPt=null,p.offside=null,Hv(),Ki.length=0;for(let r of Hh)r.visible=!1;Z("btnHint").classList.remove("on"),Z("hudTitle").textContent=`\u7B2C${n+1}\u5173 \xB7 ${s.title}`,p.hudKey="",Z("sbAtt").textContent=s.teams.att.name||"\u8FDB\u653B\u65B9",Z("sbDef").textContent=s.teams.def.name||"\u9632\u5B88\u65B9",Z("sbAttChip").style.background=s.teams.att.shirt,Z("sbDefChip").style.background=s.teams.def.shirt,Z("sbScore").textContent="0 - 0",Z("sbScore").classList.remove("pop"),Z("scorebug").classList.remove("show"),ep();for(let r of p.actors)r.heading=r.p.role==="att"?0:Math.PI,r.phase=0,r.ringPivot.visible=!0,r.fade=1;pp(0),jr(0,!0)}function ep(){let n=p.W,t=p.level;if(!n||!t)return;if(p.replay){let{recording:f}=p.replay.playback;Z("hudMatch").textContent=`\u6211\u7684\u8FDB\u7403\u56DE\u653E \xB7 ${f.decisions.length} \u811A\u914D\u5408 \xB7 ${"\u2605".repeat(f.goal.stars)}`,Z("hudMatch").style.color="",Z("hudMatch").classList.remove("lost"),Z("hudMatch").title="\u672C\u6B21\u901A\u5173\u914D\u5408\u56DE\u653E";return}let e=n.result?n.result.t:n.t,i=Fr(t),s=n.kicks.length,r=(p.mode==="play"||p.mode==="end")&&!p.auto,o=Math.max(0,i.time-(r?e:0)).toFixed(1),a=n.kicks.some(f=>f.kind==="loft"),l=`${r}|${s}|${o}|${a}`;if(l===p.hudKey)return;p.hudKey=l;let h=r&&(s>i.kicks||e>i.time),c=r?s:0,u="";for(let f=0;f<Math.max(i.kicks,c);f++)u+=`<i class="${f>=i.kicks?"over":f<c?"used":""}"></i>`;let d=Z("hudMatch");d.classList.toggle("lost",h),d.title=`\u4E09\u661F\u6761\u4EF6\uFF1A${i.kicks} \u811A\u5185\u3001\u6BD4\u8D5B\u65F6\u95F4 ${i.time.toFixed(1)} \u79D2\u5185\u8FDB\u7403${i.loftRequired?"\uFF0C\u5E76\u7528\u5230\u9AD8\u7403":""}\uFF0C\u5168\u7A0B\u4E0D\u5F00\u63D0\u793A`,d.innerHTML=`<span class="par-star">\u2605\u2605\u2605</span><span class="par-pips">${u}</span><span class="par-time">${o}s</span>${i.loftRequired?`<span class="par-loft${a?" done":""}">\u2934${a?" \u2713":""}</span>`:""}`}function un(n){n||(p.lastGoal=null),n&&(p.demoSeen=!0),qt("intro"),qt("result"),qt("menu"),Zr(p.levelIdx,{auto:n}),p.mode="play",An("topbar"),An("controls"),Z("btnHint").classList.toggle("hidden",n),Z("btnLoft").classList.toggle("hidden",n),Z("btnCurve").classList.toggle("hidden",n),np(),n&&Xr("\u25B6 \u6807\u51C6\u89E3\u6CD5\u6F14\u793A\u4E2D\u2026")}function np(){let n=p.W;p.lastHolder=n.holder,p.holdStart=n.t,p.holdEnd=ff(n);let t=os(),e=Math.max(ns,p.holdEnd-n.t-ns),i=t?Math.max(ns,t.real.t-n.t):e,s=Math.min(e,i);if(p.timeScale=p.auto?.5:Math.min(.2,s/Xv),p.pred=null,p.predT=-1,An("decision"),n.kicks.length){On.receive(),p.auto||On.slow();let r=ae(n,n.holder);Na(r.pos[0],r.pos[1],$r,5)}(n.onScript||p.auto)&&Ga()}function Fa(n){let t=p.W;On.kick(),p.lastHolder=null,p.aiming=!1,Tn.visible=!1,oi.visible=!1,sn.visible=!1,Ii.visible=!1,Bn(),p.verdict=null,p.loft&&Xa(!1),p.curve&&Ya(!1),qt("decision"),Z("btnNear").classList.add("hidden"),Z("btnFar").classList.add("hidden"),!p.hintOn&&p.W.onScript&&qt("banner");let e=wi(t);for(;!e.result&&!e.holder&&e.t<t.t+8;)$e(e);p.flightEnd=e.result?e.result.point||e.ball:e.ball.slice(),p.flightK=p.cam.k;let i=performance.now();p.fx.kick={id:n.holder,t0:i,kind:n.kind},p.fx.dive=null,ri(),p.recvId=null;let s=ae(t,n.holder).pos;Na(s[0],s[1],n.kind==="shot"?"#ffb347":"#ffffff",n.kind==="shot"?5:3.5),n.kind==="shot"&&(p.shake=Math.max(p.shake,.32)),qv(t,e,i),t.result&&ip()}function qv(n,t,e){let i=t.result;if(n.result||!n.flight||!i||!["goal","save","wide"].includes(i.type))return;let s=n.pl.findIndex(x=>x.role==="gk");if(s<0)return;let r=i.type==="goal"?i.goalZ:i.point[1],o=i.type==="save"?i.point[0]:rt.HL;if(i.type==="wide"&&Math.abs(r)>rt.GOAL_HW+2.4)return;let a=n.flight.kick.kind==="shot"?.5:p.auto?.8:1,l=(i.t-n.t)/a*1e3,h=wi(n),c=i.t-400/1e3*a;for(;!h.result&&h.t<c-1e-9;)$e(h);let u=h.pl[s].pos.slice(),d=Math.atan2(-(n.ball[1]-u[1])*.3,Math.min(-1,n.ball[0]-u[0])),f=o-u[0],g=r-u[1],_=f*Math.sin(d)+g*Math.cos(d);p.fx.dive={id:n.pl[s].id,t0:e+Math.max(0,l-400),heading:d,anchor:u,side:_>=0?1:-1,lat:Math.abs(_),fwdW:f*Math.cos(d)-g*Math.sin(d),saved:i.type==="save",full:!1,shift:0,fwd:0}}function $v(){p.wasOn=!1,p.hintOn&&!p.auto&&Ga()}function ip(){let n=p.W.result;if(n.type==="goal"&&!p.auto){let r={hintUsed:p.hintUsed,demoSeen:p.demoSeen};p.lastGoal={recording:Ta(p.W,r),world:wi(p.W),flags:r,levelIdx:p.levelIdx,dbg:p.dbg},p.dbg||(p.lastGoal.persisted=Mf(p.lastGoal.recording,r))}p.mode="end",p.endTimer=0,p.replay&&(p.acc=0),qt("decision"),qt("controls"),Z("btnNear").classList.add("hidden"),Z("btnFar").classList.add("hidden"),p.aiming=!1,Tn.visible=!1,oi.visible=!1,p.verdict=null;let t=Z("fx");t.className="",t.offsetWidth,t.className=n.type==="goal"?"goal":"bad",ri(),p.recvId=null,p.endAnim=0;let e=p.W,i=e.kicks[e.kicks.length-1],s=n.type==="tackled"?n.receiver?n.receiver.id:null:n.type==="late"?p.lastHolder:n.type==="block"&&n.instant&&i?i.holder:null;if(p.fx.result={type:n.type,byId:n.by?n.by.id:null,loserId:s,aerial:!!(n.gap&&n.gap.kind==="aerial"),t0:performance.now()},p.fx.deflect=Zv(e,n),n.type==="goal"){Bn(),On.goal(),On.net(),Qs("GOAL!"),p.goalAnim=0,Af([30,50,120]);let r=Z("sbScore");r.textContent="1 - 0",r.classList.add("pop"),Z("scorebug").classList.add("show"),p.shake=.7,Ha.burst(rt.HL-2.5,2.2,n.goalZ),Na(rt.HL,n.goalZ,"#ffe14a",9,1.2)}else Qs(lp(n),!0),Af(45),n.type==="save"?(On.save(),On.crowd(.8),p.shake=.5):["block","intercept","tackled","late","claim"].includes(n.type)&&(On.thud(),p.shake=Math.max(p.shake,.28)),setTimeout(()=>{p.mode==="end"&&On.whistle()},260),n.point&&Na(n.point[0],n.point[1],qr,5),p.dangerId=n.by&&n.type!=="offside"?n.by.id:null,n.gap||n.point?Yf(n.gap||null,n.point):Bn()}function Zv(n,t){let e=n.flight&&n.flight.kick.dir?n.flight.kick.dir:[1,0];if(t.type==="save"){let i=p.fx.dive,s=t.by?ae(n,t.by.id):null,r=s&&Math.sign(t.point[1]-s.pos[1])||1,o=i&&i.full?.95:.25,a=Math.hypot(-.55,r*o);return[-.55/a,r*o/a]}if(t.type==="block"&&t.instant&&t.by&&t.point){let i=ae(n,t.by.id).pos,s=t.point[0]-i[0],r=t.point[1]-i[1],o=Math.hypot(s,r)||1;return[s/o,r/o]}if(t.type==="block"){let i=t.point&&t.point[1]>=0?1:-1,s=2.35*i;return[e[0]*Math.cos(s)-e[1]*Math.sin(s),e[0]*Math.sin(s)+e[1]*Math.cos(s)]}return e.slice()}function An(n){Z(n).classList.remove("hidden")}function qt(n){Z(n).classList.add("hidden")}var Oa=0;function Xr(n,t=0){let e=Z("banner");e.textContent=n,An("banner"),clearTimeout(Oa),t&&(Oa=setTimeout(()=>qt("banner"),t))}function os(){let n=p.W;if(!n||!n.onScript||n.beat<0)return null;let t=p.level.beats[n.beat];return t&&t.holder===n.holder?t:null}function Ga(){let n=os();p.hintOn&&n?Xr("\u{1F4A1} "+n.tip):p.hintOn&&p.W&&!p.W.onScript?Xr("\u9632\u7EBF\u5DF2\u8FDB\u5165\u52A8\u6001\u76EF\u9632\uFF0C\u70B9\u53F3\u4E0A\u89D2\u300C\u21BB\u300D\u91CD\u6765\u53EF\u67E5\u770B\u6807\u51C6\u8DEF\u7EBF"):p.level?.id==="ch3_11_chip"&&p.W&&p.W.kicks.length===0&&!p.auto?Xr("\u70B9\u5E95\u90E8\u300C\u9AD8\u7403\u300D\uFF0C\u6311\u4F20\u8D8A\u8FC7\u9632\u7EBF"):qt("banner")}function Ri(n,t,e=0){let i=new P(n,e,t).project(hn);return[(i.x+1)/2*window.innerWidth,(1-i.y)/2*window.innerHeight]}function Jv(){let n=p.W;if(p.mode!=="play"||p.auto||p.levelIdx!==0||!n||!n.holder||n.result||De.stars[p.level.id])return null;let t=os();if(!t)return null;let e=Nr(n,t.real);if(e.kind==="shot")return{to:[52.5,e.goalZ],text:'<b>\u5C04\u95E8</b>\uFF1A\u6309\u4F4F\u7403\u573A\uFF0C\u628A\u7EBF<b>\u62D6\u8FDB\u7403\u95E8</b>\uFF0C\u51FA\u73B0<b style="color:#5dff9a">\u300C\u5FC5\u8FDB\u300D</b>\u518D\u677E\u624B'};let i=p.level.beats[n.beat+1],s=i?p.level.players.find(r=>r.id===i.holder):null;return{to:e.aim,text:`<b>\u4F20\u7403</b>\uFF1A\u6309\u4F4F\u7403\u573A\uFF0C\u62D6\u5230${s?` <b>${s.name}</b> `:"\u961F\u53CB"}<b>\u8DD1\u52A8\u65B9\u5411\u7684\u524D\u65B9</b>\uFF0C<b style="color:#5dff9a">\u7EBF\u53D8\u7EFF</b> = \u4F20\u5F97\u5230\uFF0C\u677E\u624B`}}var Rf="";function Kv(){let n=Jv(),t=p.aiming&&p.dragged,e=p.mode==="end"&&!Z("result").classList.contains("hidden"),i=Z("coach");if(i.classList.toggle("hidden",!n),n){let _=t?p.verdict:null,x=t?_&&_.bad?'<b style="color:#ff8a80">\u7EBF\u662F\u7EA2\u7684</b>\uFF1A\u8FD9\u811A\u4F1A\u5931\u8D25\uFF0C\u6362\u4E2A\u843D\u70B9\u518D\u677E\u624B':_&&_.warn&&p.recvId?'<b style="color:#ffc94a">\u63A5\u7403\u540E\u6709\u903C\u62A2</b>\uFF0C\u53EF\u4EE5\u6362\u4E2A\u843D\u70B9\uFF0C\u6216\u63A5\u7403\u540E\u9A6C\u4E0A\u51FA\u7403':_&&!_.warn?'<b style="color:#5dff9a">\u7EBF\u662F\u7EFF\u7684</b>\uFF1A<b>\u677E\u624B</b>\u51FA\u7403\uFF01':"<b>\u677E\u624B</b>\u51FA\u7403 \xB7 \u62D6\u56DE\u7403\u65C1\u518D\u677E\u624B = \u53D6\u6D88":n.text;x!==Rf&&(Z("coachText").innerHTML=x,Rf=x)}let s=Z(p.replay?"replayControls":"controls").getBoundingClientRect();n&&i.style.setProperty("--controls-height",s.height+"px");let r=e?Z("result").querySelector(".result-panel").getBoundingClientRect():null,o=r&&mp.matches;Ci.top=Math.max(Z("topbar").getBoundingClientRect().bottom,Z("decision").getBoundingClientRect().bottom)+10,Ci.left=o?r.right+18:Ci.side;let a=Math.min(window.innerHeight,s.height?s.top:1/0,n?i.getBoundingClientRect().top:1/0,r&&!o?r.top:1/0);if(Ci.bottom=window.innerHeight-a+12,Z("coachHand").classList.toggle("hidden",!n||p.aiming),!n||p.aiming)return;let l=Ri(p.W.ball[0],p.W.ball[1]),h=Ri(n.to[0],n.to[1]),c=performance.now()%2e3/2e3,u=Le.smoothstep(c,.18,.72),d=l[0]+(h[0]-l[0])*u,f=l[1]+(h[1]-l[1])*u,g=Z("coachHand");g.style.transform=`translate(${d-20}px, ${f-20}px) scale(${c<.18?1.35-c*1.95:1})`,g.style.opacity=c<.08?c/.08:c>.86?(1-c)/.14:1}function Qs(n,t){let e=Z("toast");e.textContent=n,e.className=t?"bad":"",e.offsetWidth,An("toast"),clearTimeout(Qs._t),Qs._t=setTimeout(()=>qt("toast"),1400)}function Wa(){hp(),p.aiming=!1,Tn.visible=!1,oi.visible=!1,sn.visible=!1,Ii.visible=!1,Bn(),ri(),p.recvId=null,p.verdict=null,qt("banner"),qt("toast")}function Ks(n){if(Oh){location.replace("./index.html");return}Wa(),p.mode="menu",qt("intro"),qt("result"),qt("topbar"),qt("decision"),qt("controls"),qt("banner"),An("menu"),Jd(si,De.stars,p.levelIdx,Gh,{replaySummary:Ih,onReplay:t=>up(t,"menu"),selectedIndex:Number.isInteger(n)?n:void 0})}function Gh(n){js(),Wa(),qt("menu"),qt("result"),p.demoSeen=!1,p.mode="intro",Zr(n);let t=p.level;Z("introMatch").textContent=t.match;let e=Fr(t);Z("introMinute").textContent=`${t.minute} \xB7 \u2605\u2605\u2605 ${e.kicks} \u811A\u5185\u3001\u6BD4\u8D5B\u65F6\u95F4 ${e.time.toFixed(1)} \u79D2\u5185\u8FDB\u7403${e.loftRequired?"\uFF0C\u5E76\u7528\u5230\u9AD8\u7403":""}`,Z("introTitle").textContent=t.title,Z("introStory").textContent=t.story,Z("introTeach").textContent=t.teach;let i=Ih(t.id);Z("btnIntroReplay").classList.toggle("hidden",!i),Z("introReplaySummary").textContent=i?rM(i):"",An("intro"),An("topbar"),qt("decision"),qt("controls")}Z("btnStart").onclick=()=>{js(),un(!1)};Z("btnWatchFirst").onclick=()=>{js(),un(!0)};Z("btnMenu").onclick=()=>Ks();Z("btnRestart").onclick=()=>{p.replay?Qr():p.level&&un(!1)};Z("btnLoft").onclick=()=>Xa(!p.loft);Z("btnCurve").onclick=()=>Ya(!p.curve);Z("btnCurveSide").onclick=()=>{p.curveSign*=-1,Jr()};Z("curveStrength").oninput=n=>{p.curveStrength=Number(n.target.value),Jr()};Z("btnNear").onclick=()=>ka("near");Z("btnFar").onclick=()=>ka("far");Z("btnHint").onclick=()=>Wh();function Xa(n){p.loft=n,n&&(p.curve=!1),Z("btnLoft").classList.toggle("on",n),Jr()}function Ya(n){p.curve=n,n&&(p.loft=!1,Z("btnLoft").classList.remove("on")),Jr()}function Jr(){Z("btnCurve").classList.toggle("on",p.curve),Z("curveControls").classList.toggle("hidden",!p.curve||p.auto),Z("btnCurveSide").textContent=`${p.curveSign>0?"\u21B6":"\u21B7"} \u6362\u5F2F\u5411`,Z("curveStrengthValue").textContent=`${Math.round(p.curveStrength*100)}%`,p.aiming&&ap()}function sp(n,t){return ef(n,t,p.loft,p.curve?p.curveSign*p.curveStrength:null,p.level.curveParams)}function rp(n,t=2400){Xr(n),clearTimeout(Oa),Oa=setTimeout(()=>{p.mode==="play"?Ga():qt("banner")},t)}function Wh(){if(p.mode!=="play"||p.auto||!p.level)return;let n=!p.hintUsed;p.hintOn=!p.hintOn,p.hintOn&&(p.hintUsed=!0),Z("btnHint").classList.toggle("on",p.hintOn),Ga(),p.hintOn&&n&&rp("\u{1F4A1} \u63D0\u793A\u5DF2\u5F00\uFF1A\u91D1\u8272\u865A\u7EBF\u662F\u6807\u51C6\u8DEF\u7EBF\uFF0C\u865A\u7EBF\u53D8\u7EFF = \u73B0\u5728\u5C31\u662F\u51FA\u7403\u65F6\u673A \xB7 \u672C\u5C40\u6700\u9AD8 \u2605\u2605")}window.addEventListener("keydown",n=>{if(!(n.target.closest?.('input, textarea, select, [contenteditable="true"]')||n.repeat)){if(p.replay){n.key==="Escape"?Yh():n.code==="Space"&&!n.target.closest?.("button, a")?(n.preventDefault(),dp()):n.key.toLowerCase()==="r"&&Qr();return}p.mode==="play"&&(n.key==="q"||n.key==="Q"?Xa(!p.loft):n.key==="c"||n.key==="C"?Ya(!p.curve):(n.key==="x"||n.key==="X")&&p.curve?(p.curveSign*=-1,Jr()):n.key==="1"?ka("near"):n.key==="2"?ka("far"):n.key==="r"||n.key==="R"?p.level&&p.mode!=="menu"&&un(!1):n.key==="h"||n.key==="H"?Wh():n.key==="Escape"&&Xh())}});var Cf=new fa,Qv=new xn(new P(0,1,0),0);function jv(n){let t=Ze.domElement.getBoundingClientRect(),e=new ct((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1);Cf.setFromCamera(e,hn);let i=new P;return Cf.ray.intersectPlane(Qv,i)?[i.x,i.z]:null}var Kr=()=>p.mode==="play"&&!p.auto&&p.W&&p.W.holder&&!p.W.result,tM=12,Xh=()=>{p.aiming=!1,p.dragged=!1,Tn.visible=!1,oi.visible=!1,sn.visible=!1,Bn(),ri(),p.recvId=null,p.verdict=null};Ze.domElement.addEventListener("pointerdown",n=>{js(),!(!Kr()||!n.isPrimary)&&(Ze.domElement.setPointerCapture(n.pointerId),p.aiming=!0,p.dragged=!1,p.aim=null,p.downXY=[n.clientX,n.clientY])});Ze.domElement.addEventListener("pointermove",n=>{if(!n.isPrimary||!p.aiming||!p.dragged&&Math.hypot(n.clientX-p.downXY[0],n.clientY-p.downXY[1])<tM)return;p.dragged=!0;let t=jv(n);t&&(p.aim=t)});Ze.domElement.addEventListener("pointerup",n=>{if(!n.isPrimary||!p.aiming)return;let t=p.dragged,e=p.aim;if(Xh(),!Kr())return;if(!t||!e){rp("\u6309\u4F4F\u5E76\u62D6\u52A8\u6765\u7784\u51C6\uFF0C\u677E\u624B\u624D\u51FA\u7403",1800);return}let i=p.W.ball;Math.hypot(e[0]-i[0],e[1]-i[1])<2.2||op(Sa(sp(i,e)))});Ze.domElement.addEventListener("pointercancel",n=>{n.isPrimary&&Xh()});function op(n){if(!Kr())return;let t=ei(p.W,n);t&&Fa(t)}function ka(n){Kr()&&(p.W.ball[0]<25||op({kind:"shot",corner:n}))}function ap(){if(!p.aiming||!p.aim||!Kr()){Tn.visible=!1,sn.visible=!1,Bn(),ri(),p.recvId=null,p.verdict=null,p.goalOk=!1;return}let n=p.W.ball,t=Math.hypot(p.aim[0]-n[0],p.aim[1]-n[1]);if(oi.visible=p.aim[0]>rt.HL-11&&Math.abs(p.aim[1])<15,t<2.2){Tn.visible=!1,sn.visible=!1,Bn(),ri(),p.recvId=null,p.verdict={text:"\u677E\u624B = \u53D6\u6D88",bad:!1,warn:!0},p.goalOk=!1;return}Tn.visible=!0;let e=Nr(p.W,Sa(sp(n,p.aim))),i=ba(e);ii.visible=!1;let s=[[n[0],.12,n[1]]],r=[],o="#ffffff";if(e.kind==="shot"){o="#ff9f1a";for(let c of i)if(s.push([c[1],c[2],c[3]]),c[1]>=52.5)break;ii.visible=!0,ii.position.set(52.45,.5,Le.clamp(e.goalZ,-8,8)),ni.visible=!1}else if(e.kind==="loft"){o="#6fc3ff";let c=!1;for(let u of i)(c?r:s).push([u[1],u[2],u[3]]),!c&&u[0]>=e.landT&&(c=!0,r.push([u[1],u[2],u[3]]));ni.visible=!0,ni.position.set(p.aim[0],.05,p.aim[1])}else{e.kind==="curve"&&(o="#c89bff");let c=!1;for(let u of i){let d=Math.hypot(u[1]-n[0],u[3]-n[1]);(c?r:s).push([u[1],.12,u[3]]),!c&&(e.kind==="curve"?e.targetT!==null&&u[0]>=e.targetT:d>=t)&&(c=!0,r.push([u[1],.12,u[3]]))}ni.visible=!0,ni.position.set(p.aim[0],.05,p.aim[1])}ni.scale.setScalar(Gf*p.k);let a=Sa(e),l=Tv(a);[s,r]=Cv(l,s,r),p.goalOk?(o=Wf,ii.scale.setScalar(1.8)):ii.scale.setScalar(1),!p.goalOk&&p.verdict&&!p.verdict.bad&&e.kind!=="shot"&&(o=p.verdict.warn?Xf:$r);let h=p.verdict.bad?qr:o;ii.material.color.set(h),ni.material.color.set(h),Bf.color.set(o),zf.color.set(o),Br.material.color.set(o),p.goalOk||(Br.material.opacity=.82),Ua(Hf,s),Ua(Vf,r.length>1?r:[s[s.length-1],s[s.length-1]]),Kf(Br,s,(p.goalOk?3:1.8)*p.k),Nv(a,l)}function lp(n){return{intercept:"\u88AB\u65AD\uFF01",tackled:"\u505C\u7403\u88AB\u62A2\uFF01",block:"\u88AB\u5C01\u5835\uFF01",save:"\u6251\u51FA\uFF01",claim:"\u95E8\u5C06\u6CA1\u6536\uFF01",offside:"\u8D8A\u4F4D\uFF01",out:"\u51FA\u754C\uFF01",wide:"\u5C04\u504F\uFF01",dead:"\u65E0\u4EBA\u63A5\u5E94",late:n.timeout?"\u673A\u4F1A\u6CA1\u4E86":"\u88AB\u62A2\u65AD\uFF01"}[n.type]||"\u5931\u8D25"}function eM(n){let t=n.gap;if(!t||!n.by)return"";let e=`<b>${n.by.name}</b>`,i=t.dist.toFixed(2),s=t.reach.toFixed(2),r=Math.max(0,t.reach-t.dist).toFixed(2),o={ball:`\u7403\u7ECF\u8FC7\u65F6\u79BB ${e} \u53EA\u6709 <b>${i}m</b>\uFF0C\u4ED6\u80FD\u78B0\u5230\u7403\u7684\u8303\u56F4\u662F <b>${s}m</b>`,press:`${e} \u8D34\u5230\u63A5\u7403\u4EBA <b>${i}m</b> \u5185\uFF0C\u8FD1\u4E8E <b>${s}m</b> \u62A2\u65AD\u8DDD\u79BB`,aerial:`\u9AD8\u7403\u843D\u70B9 <b>${i}m</b> \u5185\u6709 ${e} \u5361\u4F4D\uFF0C\u8FD1\u4E8E <b>${s}m</b> \u4E89\u9876\u8DDD\u79BB`,shooter:`\u8D77\u811A\u65F6 ${e} \u79BB\u5C04\u95E8\u4EBA <b>${i}m</b>\uFF0C\u8FD1\u4E8E <b>${s}m</b> \u5C01\u5835\u8DDD\u79BB\uFF0C\u7403\u6CA1\u98DE\u51FA\u53BB`,turn:`${e} \u5728\u8EAB\u540E <b>${i}m</b>\uFF0C\u6321\u5728\u8F6C\u8EAB\u5C04\u95E8\u65B9\u5411\uFF08<b>${s}m</b> \u5185\u5373\u88AB\u5361\u6B7B\uFF09`}[t.kind];return o?`<div class="gap-line" style="margin-top:8px;padding:6px 10px;border-left:3px solid ${qr};background:rgba(255,45,32,.12)">\u{1F4CF} ${o}${t.kind==="turn"?"":`\uFF0C\u5DEE <b>${r}m</b> \u5C31\u80FD\u8EB2\u5F00`}\u3002\u753B\u9762\u7EA2\u5708\u5C31\u662F\u4ED6\u7684\u8303\u56F4\u3002</div>`:""}function nM(n){return iM(n)+eM(n)}function iM(n){let t=n.by?n.by.name:"";switch(n.type){case"intercept":return n.gap&&n.gap.kind==="aerial"?`\u9AD8\u7403\u843D\u70B9\u88AB <b>${t}</b> \u5361\u4F4D\u9876\u8D70\u3002\u6311\u4F20\u8981\u540A\u5230\u961F\u53CB\u8EAB\u524D\u7684\u7A7A\u5F53\uFF0C\u843D\u70B9\u522B\u8D34\u7740\u9632\u5B88\u4EBA\u3002`:`\u4F20\u7403\u7EBF\u8DEF\u88AB <b>${t}</b> \u62E6\u622A\u3002\u7784\u51C6\u65F6<b style="color:#ff8a80">\u7EBF\u53D8\u7EA2</b>\u5C31\u662F\u4F1A\u88AB\u65AD\uFF1A\u6362\u4E2A\u89D2\u5EA6\u6216\u7B49\u4E00\u62CD\uFF0C\u62D6\u5230<b style="color:#5dff9a">\u7EBF\u53D8\u7EFF</b>\u518D\u677E\u624B\u3002`;case"block":return n.turnBlocked?`<b>${t}</b> \u6B63\u8D34\u5728\u8EAB\u540E\u5361\u6B7B\u8F6C\u8EAB\u8DEF\u7EBF\uFF01\u80CC\u8EAB\u63A5\u7403\u65F6\u8BF7\u987A\u7740\u8EAB\u4F53\u671D\u5411\u4E00\u811A\u56DE\u6572/\u5206\u8FB9\u505A\u5899\uFF0C\u4E0D\u8981\u5F3A\u884C\u5F80\u540E\u536B\u6000\u91CC\u8F6C\u8EAB\u6253\u95E8\u3002`:n.instant?`<b>${t}</b> \u5DF2\u7ECF\u5C01\u4F4F\u8FD1\u8EAB\u8D77\u811A\u89D2\u5EA6\uFF0C\u5F3A\u884C\u6253\u95E8\u76F4\u63A5\u649E\u5728\u5C01\u5835\u817F\u4E0A\u3002\u5148\u6A2A\u4F20\u8C03\u52A8\u6216\u505A\u5899\u62C9\u5F00\u5C04\u95E8\u7A97\uFF01`:`\u5C04\u95E8\u8DEF\u7EBF\u88AB <b>${t}</b> \u4FA7\u8EAB\u6ED1\u94F2\u5C01\u5835\u3002\u5BFB\u627E\u9632\u5B88\u4EBA\u591F\u4E0D\u7740\u7684\u7F1D\u9699\u6216\u5148\u6A2A\u6572\u53D8\u5411\u3002`;case"save":return`<b>${t}</b> \u6251\u51FA\u4E86\u8FD9\u811A\u5C04\u95E8\u3002\u786E\u4FDD\u5C04\u624B\u987A\u7740\u671D\u5411\u8FCE\u7403\u53D1\u529B\uFF0C\u5E76\u6293\u95E8\u5C06\u6A2A\u79FB\u77AC\u95F4\u6253\u8FDC\u89D2\u6216\u53CD\u811A\uFF01`;case"claim":return`\u7403\u88AB\u95E8\u5C06 <b>${t}</b> \u51FA\u51FB\u6CA1\u6536\u3002\u4F20\u5F97\u592A\u6DF1\uFF0C\u6216\u6162\u901F\u9AD8\u7403\u7ED9\u4E86\u95E8\u5C06\u51FA\u51FB\u65F6\u95F4\u3002`;case"offside":return`<b>${t}</b> \u8D8A\u4F4D\u4E86\uFF01\u51FA\u7403\u77AC\u95F4\u4ED6\u7AD9\u5728<b style="color:#7dd3fc">\u84DD\u8272\u8D8A\u4F4D\u7EBF</b>\u540E\u9762\u3002\u7B49\u4ED6\u5934\u9876\u7684\u300C\u8D8A\u4F4D\u300D\u724C\u6D88\u5931\uFF08\u56DE\u64A4\u5230\u7EBF\u5185\uFF09\u518D\u4F20\uFF0C\u6216\u5148\u56DE\u6572\u8FC7\u6E21\u4E70\u65F6\u95F4\u3002`;case"out":return"\u7403\u51FA\u754C\u4E86\uFF0C\u529B\u5EA6\u6216\u65B9\u5411\u504F\u5F97\u592A\u591A\u3002";case"wide":return"\u5C04\u95E8\u504F\u51FA\u4E86\u95E8\u6846\u3002";case"dead":return"\u7403\u505C\u4E0B\u6765\u4E5F\u6CA1\u4EBA\u63A5\u5F97\u5230\u3002\u770B\u961F\u53CB\u811A\u4E0B\u7684\u9EC4\u8272\u51B2\u523A\u7BAD\u5934\uFF0C\u628A\u843D\u70B9\u62D6\u5230\u7BAD\u5934\u524D\u65B9\uFF0C\u7EBF\u53D8\u7EFF\u5C31\u8BF4\u660E\u4ED6\u8FFD\u5F97\u4E0A\u3002";case"late":return n.timeout?"\u63A7\u7403\u56DE\u5408\u8017\u65F6\u8FC7\u4E45\uFF0C\u8FDB\u653B\u673A\u4F1A\u5DF2\u6D88\u6563\u3002":`<b>${t||"\u5BF9\u624B"}</b> \u4E0A\u62A2\u5B8C\u6210\u4E86\u65AD\u7403\uFF01\u88AB\u903C\u62A2\u65F6\u679C\u65AD\u628A\u7403\u4F20\u5BFC\u7ED9\u7A7A\u4F4D\u63A5\u5E94\u961F\u53CB\u3002`;case"tackled":return`<b>${n.receiver?n.receiver.name:"\u961F\u53CB"}</b> \u505C\u7403\u77AC\u95F4\u88AB <b>${t}</b> \u8D34\u8EAB\u6345\u8D70\u3002\u628A\u843D\u70B9\u62D6\u5230\u8FDC\u79BB\u9632\u5B88\u4EBA\u7684\u4E00\u4FA7\uFF0C\u6216\u6362\u4E00\u4E2A\u6CA1\u88AB\u8D34\u4F4F\u7684\u63A5\u5E94\u70B9\u3002`}return""}function sM(n,t){let e=n.kicks.length,i=n.kicks.some(a=>a.kind==="loft"),s=n.result.t,r=(a,l)=>`<div style="color:${a?"#8dffb0":"#ffb4a8"}">${a?"\u2713":"\u2717"} ${l}</div>`,o='<div style="margin-top:10px;padding:8px 12px;border-radius:10px;background:#ffffff10;text-align:left;font-size:13px;line-height:1.8"><b>\u4E09\u661F\u6761\u4EF6</b>';return o+=r(e<=t.kicks,`\u811A\u6570 \u2264 ${t.kicks}\uFF08\u4F60\u7528\u4E86 ${e} \u811A\uFF09`),o+=r(s<=t.time,`\u6BD4\u8D5B\u65F6\u95F4 \u2264 ${t.time.toFixed(1)}s\uFF08\u4F60\u7528\u4E86 ${s.toFixed(1)}s${s>t.time?"\uFF0C\u51FA\u7403\u518D\u679C\u65AD\u4E9B":""}\uFF09`),t.loftRequired&&(o+=r(i,"\u7528\u5230\u9AD8\u7403")),o+=r(!p.hintUsed,"\u5168\u7A0B\u4E0D\u5F00\u63D0\u793A"),o+=r(!p.demoSeen,"\u672C\u5C40\u6CA1\u5148\u770B\u6F14\u793A"),o+"</div>"}function cp({replayReturn:n=!1}={}){let t=p.W,e=t.result,i=p.level,s=e.type==="goal",r=!1,o=Z("resTitle"),a=Z("resBtns");Z("btnGoalReplay").classList.add("hidden"),Z("replaySaveNotice").textContent="",a.innerHTML="";let l=(h,c,u)=>{let d=document.createElement("button");d.className="btn"+(u?" primary":""),d.textContent=h,d.onclick=c,a.appendChild(d)};if(p.auto)o.className="res-title win",o.textContent="\u6807\u51C6\u89E3\u6CD5\u6F14\u793A",Z("resStars").innerHTML="",Z("resText").innerHTML=i.beats.map((h,c)=>`${c+1}. ${h.tip}`).join("<br/>"),l("\u6211\u6765\u7834\u9635",()=>un(!1),!0),l("\u518D\u770B\u4E00\u904D",()=>un(!0)),l("\u5173\u5361\u5217\u8868",Ks);else if(s){let h=Fr(i),c=Ti(t,{demoSeen:p.demoSeen,hintUsed:p.hintUsed}),u=t.kicks.length;!p.dbg&&!n&&(De.stars[i.id]=Math.max(De.stars[i.id]||0,c),Gv(),r=!Oh&&p.levelIdx===si.length-1&&si.every(f=>De.stars[f.id]));let d=Oh?i.id==="ch5_24_finale":p.levelIdx===si.length-1;o.className="res-title win",o.textContent=d?c===3?"\u7EC8\u7AE0\u8FBE\u6210\uFF01\u5B8C\u7F8E\u6536\u5B98\uFF01":"\u7EC8\u7AE0\u5B8C\u6210\uFF01":c===3?"\u5B8C\u7F8E\u7834\u9635\uFF01":"\u7834\u95E8\u901A\u5173\uFF01",Z("resStars").innerHTML=Zd(c),Z("btnGoalReplay").classList.toggle("hidden",!p.lastGoal?.recording||p.lastGoal.recording.level.id!==i.id),p.lastGoal?.persisted===!1&&(Z("replaySaveNotice").textContent="\u6D4F\u89C8\u5668\u672A\u80FD\u4FDD\u5B58\u56DE\u653E\uFF0C\u672C\u6B21\u4ECD\u53EF\u89C2\u770B\uFF1B\u5237\u65B0\u540E\u4E0D\u4F1A\u4FDD\u7559\u3002"),c===3?Z("resText").innerHTML=`\u4EC5\u7528 <b>${u} \u811A</b>\uFF08${e.t.toFixed(1)}s\uFF09\u4E00\u5251\u5C01\u5589\uFF01\u7CBE\u51C6\u6293\u4F4F\u4E86\u5BF9\u624B\u7684\u671D\u5411\u6B7B\u89D2\uFF0C\u6253\u51FA\u6700\u4F73\u4F20\u7403\u4E0E\u6253\u95E8\uFF01`:p.demoSeen?Z("resText").innerHTML=`\u5DF2\u6F14\u7EC3\u638C\u63E1\u914D\u5408\u8282\u594F\uFF01\u70B9\u51FB\u300C\u6311\u6218 3 \u661F\u300D\u4E0D\u770B\u6F14\u793A\u72EC\u7ACB\u5728 <b>\u2264${h.kicks} \u811A</b>\u5185\u7834\u95E8\u5427\u3002`:p.hintUsed?Z("resText").innerHTML=`\u501F\u52A9\u6218\u672F\u63D0\u793A\u6495\u5F00\u4E86\u9632\u7EBF\uFF08${u} \u811A\uFF09\u3002\u4E0D\u5F00\u542F\u63D0\u793A\u5728 <b>\u2264${h.kicks} \u811A</b>\u5185\u7834\u95E8\u53EF\u62FF\u6EE1 3 \u661F\uFF01`:c===2?Z("resText").innerHTML=`\u597D\u7403\uFF01\u4F60\u7528 <b>${u} \u811A</b>\u914D\u5408\uFF08${e.t.toFixed(1)}s\uFF09\u6495\u5F00\u4E86\u9632\u7EBF\u3002\u672C\u5173\u6700\u4F18\u89E3\u4EC5\u9700 <b>\u2264${h.kicks} \u811A${h.loftRequired?"\uFF08\u542B\u9AD8\u7403\u8F6C\u79FB\uFF09":""}</b>\uFF0C\u8BD5\u8BD5\u62FF\u4E0B 3 \u661F\uFF01`:Z("resText").innerHTML=`\u7CBE\u5F69\u7684\u8010\u5FC3\u63A7\u7403\uFF01\u4F60\u901A\u8FC7 <b>${u} \u811A\u8FDE\u7EED\u4F20\u5BFC</b>\u62C9\u626F\u9632\u7EBF\u6210\u529F\u7834\u95E8\u8FC7\u5173\uFF01\u60F3\u6311\u6218 <b>\u2264${h.kicks} \u811A</b>\u4E00\u51FB\u5FC5\u6740\u7684 3 \u661F\u6700\u4F18\u89E3\u5417\uFF1F`,c<3&&(Z("resText").innerHTML+=sM(t,h)),p.levelIdx<si.length-1&&l("\u4E0B\u4E00\u5173 \u25B6",()=>Gh(p.levelIdx+1),!0),c<3?l("\u6311\u6218 3 \u661F \u21BB",()=>{p.demoSeen=!1,un(!1)},p.levelIdx>=si.length-1):l("\u518D\u6765\u4E00\u6B21",()=>{p.demoSeen=!1,un(!1)},p.levelIdx>=si.length-1),l("\u6807\u51C6\u89E3\u6CD5",()=>un(!0)),l("\u5173\u5361\u5217\u8868",Ks)}else{p.fails[i.id]=(p.fails[i.id]||0)+1;let h=p.fails[i.id];o.className="res-title lose",o.textContent=lp(e),Z("resStars").innerHTML="";let c=nM(e);h>=2&&(c+='<br/><span style="color:#ffd54a">\u5361\u4F4F\u4E86\uFF1F\u70B9\u300C\u91CD\u6765+\u63D0\u793A\u300D\uFF1A\u91D1\u8272\u865A\u7EBF\u4F1A\u753B\u51FA\u6807\u51C6\u8DEF\u7EBF\uFF0C\u865A\u7EBF\u53D8\u7EFF\u5C31\u662F\u51FA\u7403\u65F6\u673A\uFF08\u901A\u5173\u6700\u9AD8 2 \u661F\uFF09\u3002</span>'),Z("resText").innerHTML=c,l("\u91CD\u6765 \u21BB",()=>un(!1),!0),l("\u91CD\u6765+\u63D0\u793A",()=>{un(!1),Wh()}),h>=3&&l("\u770B\u6807\u51C6\u89E3\u6CD5",()=>un(!0)),l("\u5173\u5361\u5217\u8868",Ks)}Z("result").classList.toggle("peek",!0),Z("result").classList.toggle("win",s&&!p.auto),An("result"),r&&_h()}function hp(){p.replay=null,qt("replayControls"),Jf()}function rM(n){return`\u4E0A\u6B21\u901A\u5173 \xB7 ${"\u2605".repeat(n.stars)} \xB7 ${n.kicks} \u811A \xB7 ${n.seconds.toFixed(1)}s`}function up(n,t){let e=bf(si[n].id);if(!e){Qs("\u8FD9\u4EFD\u56DE\u653E\u6682\u65F6\u65E0\u6CD5\u8FD8\u539F\uFF0C\u518D\u6B21\u901A\u5173\u53EF\u66F4\u65B0\u8BB0\u5F55",!0);return}p.lastGoal={...e,levelIdx:n,dbg:p.dbg,returnTo:t},Qr()}function Qr(){let n=p.lastGoal;if(!n?.recording)return;let t=p.replay?.lines??!0;qt("result"),qt("menu"),qt("intro"),Wa(),Zr(n.levelIdx,{auto:!0,level:n.recording.level,reuseActors:!0});let e=Rh(n.recording);p.W=e.world,p.replay={playback:e,lines:t,paused:!1},Z("hudMatch").removeAttribute("title"),p.mode="play",p.dbgFreeze=!1,p.prev=p.W.pl.map(i=>i.pos.slice()),p.prevBall=p.W.ball.slice(),p.prevBallY=p.W.ballY,Fv(n.recording),An("topbar"),qt("controls"),qt("decision"),An("replayControls"),qh(),jr(0,!0)}function Yh(){if(!p.replay||!p.lastGoal)return;let n=p.lastGoal;if(n.returnTo==="menu"){p.levelIdx=n.levelIdx,Ks(n.levelIdx);return}if(n.returnTo==="intro"){Gh(n.levelIdx);return}Wa(),Zr(n.levelIdx,{level:n.recording.level,reuseActors:!0}),p.W=wi(n.world),p.prev=p.W.pl.map(t=>t.pos.slice()),p.prevBall=p.W.ball.slice(),p.prevBallY=p.W.ballY,p.hintUsed=n.flags.hintUsed,p.demoSeen=n.flags.demoSeen,p.dbg=n.dbg,p.dbgFreeze=!1,p.mode="end",p.endTimer=3,p.goalAnim=2,p.hudKey="",p.fx.result={type:"goal",byId:null,loserId:null,aerial:!1,t0:performance.now()},Z("sbScore").textContent="1 - 0",Z("scorebug").classList.add("show"),qt("controls"),qt("decision"),qt("banner"),cp({replayReturn:!0}),jr(0,!0)}function dp(){if(!(!p.replay||p.W.result)){if(p.replay.paused){let n=performance.now()-p.replay.pausedAt;for(let t of[p.fx.kick,p.fx.dive,p.fx.result])t&&(t.t0+=n);p.replay.paused=!1}else p.replay.paused=!0,p.replay.pausedAt=performance.now();qh()}}function qh(){if(!p.replay)return;let{recording:n}=p.replay.playback,t=Math.min(p.W.t,n.goal.t)-n.level.start,e=n.goal.t-n.level.start,i=p.W.result?"\u56DE\u653E\u7ED3\u675F":p.replay.paused?"\u5DF2\u6682\u505C":"\u6B63\u5728\u56DE\u653E",s=`${i}|${t.toFixed(1)}|${p.replay.lines}`;p.replay.uiKey!==s&&(p.replay.uiKey=s,Z("replayStatus").textContent=`${i} \xB7 ${n.decisions.length} \u811A \xB7 ${t.toFixed(1)} / ${e.toFixed(1)}s`,Z("btnReplayPause").textContent=p.replay.paused?"\u7EE7\u7EED":"\u6682\u505C",Z("btnReplayPause").disabled=!!p.W.result,Z("btnReplayPause").setAttribute("aria-pressed",String(p.replay.paused)),Z("btnReplayLines").textContent=p.replay.lines?"\u9690\u85CF\u6240\u6709\u7EBF\u6761":"\u663E\u793A\u8DD1\u4F4D\u4E0E\u7403\u8DEF",Z("btnReplayLines").setAttribute("aria-pressed",String(p.replay.lines)),Z("replayLegend").classList.toggle("hidden",!p.replay.lines),Z("btnReplayExit").textContent=p.lastGoal.returnTo==="menu"?"\u8FD4\u56DE\u9009\u5173":p.lastGoal.returnTo==="intro"?"\u8FD4\u56DE\u5173\u5361":"\u8FD4\u56DE\u901A\u5173")}function fp(){if(!p.replay)return;let{lines:n}=p.replay;kn.visible=n;for(let t of kn.children){let{player:e,pass:i}=t.userData;if(e){let s=e.points.findIndex(r=>r[0]>p.W.t+Da);t.geometry.setDrawRange(0,s<0?e.points.length:s)}else i&&(t.visible=p.W.t>=i.t-1e-9,t.material.opacity=p.W.t<=i.points.at(-1)[0]?.95:.4,t.userData.ribbon.visible=t.visible,t.userData.ribbon.material.opacity=t.material.opacity*.7)}Ii.visible=Tn.visible=sn.visible=rs.visible=!1;for(let t of Wr)t.visible=!1;if(ri(),Bn(),qt("decision"),qt("banner"),!n){ss.visible=ji.visible=ts.visible=!1;for(let t of Hh)t.visible=!1;for(let t of Va)t.mesh.visible=!1}for(let t of p.actors)t.ringPivot.visible=n;qh()}function If(){try{let n=Ch(p.replay.playback);n&&Fa(n)}catch{Yh(),Qs("\u56DE\u653E\u5DF2\u505C\u6B62\uFF0C\u8BF7\u91CD\u65B0\u89C2\u770B",!0)}}Z("btnGoalReplay").onclick=Qr;Z("btnIntroReplay").onclick=()=>up(p.levelIdx,"intro");Z("btnReplayAgain").onclick=Qr;Z("btnReplayExit").onclick=Yh;Z("btnReplayPause").onclick=dp;Z("btnReplayLines").onclick=()=>{p.replay&&(p.replay.lines=!p.replay.lines,fp())};function oM(){let n=p.W;if(!n||n.result)return null;let t=null;if(n.holder){let e=os();e&&e.unaware&&(t=e.unaware.ids)}else n.flight&&n.flight.unaware&&n.t<n.flight.unaware.until&&(t=n.flight.unaware.ids);return t}function aM(){let n=p.W;for(let t=0;t<n.pl.length;t++)p.prev[t]=n.pl[t].pos.slice();p.prevBall=n.ball.slice(),p.prevBallY=n.ballY}var Pf=new P;function pp(n){let t=p.W;if(!t)return;let e=Le.clamp(p.acc/ns,0,1),i=zh*Le.clamp(p.k/.05,1,1.45),s=oM(),r=0,o=p.replay?.paused?p.replay.pausedAt:performance.now(),a=t.result,l=p.fx.result,h=p.fx.dive;p.fx.goalT=a&&a.type==="goal"?Math.max(1,p.goalAnim*1e3):0;let c=p.fx.goalT&&t.kicks.length?t.kicks[t.kicks.length-1].holder:null,u=Vh()&&!!p.verdict&&(!!p.recvId||!!p.dangerId);t.pl.forEach((S,T)=>{let y=p.actors[T],L=p.prev[T]||S.pos,R=L[0]+(S.pos[0]-L[0])*e,C=L[1]+(S.pos[1]-L[1])*e;y.g.position.set(R,0,C);let E=Math.hypot(S.vel[0],S.vel[1]),M=!!s&&S.role!=="att"&&(s==="all"||s.includes(S.id)),v=M?0:Math.atan2(-S.head[1],S.head[0]);if(a&&l&&l.byId===S.id&&S.role!=="gk"&&a.point&&Math.hypot(a.point[0]-S.pos[0],a.point[1]-S.pos[1])>.25&&(v=Math.atan2(-(a.point[1]-S.pos[1]),a.point[0]-S.pos[0])),h&&h.id===S.id&&o>=h.t0&&(v=h.heading,y.g.position.set(h.anchor[0],0,h.anchor[1])),M&&!y.unMark&&(y.unMark=new Mn(pv),y.unMark.renderOrder=11,y.g.add(y.unMark)),y.unMark){y.unMark.visible=M;let pt=22*p.k;y.unMark.scale.set(pt*2,pt,1),y.unMark.position.y=2.2*i+30*p.k*1.2+pt*.5}let k=v-y.heading;for(;k>Math.PI;)k-=Math.PI*2;for(;k<-Math.PI;)k+=Math.PI*2;y.heading+=k*Math.min(1,n*10+(n===0?1:0)),y.phase+=n*p.rate*Math.min(E,9)*1.6;let O=Math.min(1,E/6)*.75,G=Math.sin(y.phase),$=Math.cos(y.phase);if(y.legL.rotation.z=G*O,y.legR.rotation.z=-G*O,y.shinL.rotation.z=-(.06+Math.max(0,$)*O*1.7),y.shinR.rotation.z=-(.06+Math.max(0,-$)*O*1.7),y.armL.rotation.z=-G*O*.9,y.armR.rotation.z=G*O*.9,y.foreL.rotation.z=y.foreR.rotation.z=.3+O*1.2,y.body.position.y=Math.abs(G)*.08*O,y.body.rotation.y=y.heading,y.body.rotation.z=-O*.2,y.body.scale.setScalar(i),h&&h.id===S.id){let pt=(h.saved?h.lat:Math.max(.5*i,h.lat-.5*i))/i;h.full=pt>.75,h.shift=h.full?Le.clamp(pt-2,-1.3,.9):pt,h.fwd=Le.clamp(h.fwdW/i,-.6,.6)}let W=gf(y,mf(S,{now:o,sp:E,fx:p.fx,isScorer:S.id===c}),i);if(W){let pt=Math.cos(y.heading),ot=Math.sin(y.heading);y.body.position.x=W[0]*pt+W[1]*ot,y.body.position.z=-W[0]*ot+W[1]*pt}else y.body.position.x=0,y.body.position.z=0;y.chest=[y.g.position.x+y.body.position.x+Math.cos(y.heading)*.34*i,y.body.position.y+.84*i,y.g.position.z+y.body.position.z-Math.sin(y.heading)*.34*i],y.ringPivot.rotation.y=y.heading,y.ringPivot.scale.setScalar(Math.max(1,p.k/.05));let j=S.id===p.dangerId||S.id===p.recvId||p.offside&&p.offside.has(S.id)||S.role==="att"&&S.stance==="shield",z=S.id===p.dangerId?qr:S.id===p.recvId?$r:p.offside&&p.offside.has(S.id)?"#7dd3fc":S.role==="att"&&S.stance==="shield"?"#f59e0b":y.baseRingColor;y.ringMat.color.set(z),y.tipMat.color.set(z);let tt=S.id===p.dangerId&&Pi.visible&&es.visible;y.ring.visible=j&&!tt;let at=S.id===t.holder,_t=S.role==="att",Dt=u&&!at&&!j;y.fade+=((Dt?.22:1)-y.fade)*Math.min(1,n*12+(n===0?1:0)),y.tipMat.opacity=(_t?.88:.8)*y.fade;let Gt=at||_t||S.id===p.dangerId||p.mode==="intro";y.label.visible=Gt;let Y=(at?30:_t?21:24)*p.k;y.label.scale.set(Y*4,Y,1),y.label.position.y=2.2*i+Y*.4,Pf.set(y.g.position.x,y.label.position.y,y.g.position.z).project(hn);let nt=(1-Pf.y)/2*window.innerHeight;y.label.material.opacity=(at||S.id===p.dangerId?1:.82)*y.fade*Le.smoothstep(nt,58,84),at&&(r=2.2*i+Y*.95)});let d,f,g,_=t.result;if(_)if(_.type==="goal"){p.goalAnim+=n;let S=Math.min(1,p.goalAnim/.35);d=52.5+1.6*S,g=Math.max(.11,.5-S*.3),f=_.goalZ,ov.userData.back.position.x=2+Math.sin(p.goalAnim*30)*.25*Math.max(0,1-p.goalAnim*2)}else if((_.type==="save"||_.type==="claim")&&_.by&&_.point){p.endAnim+=n;let S=p.fx.deflect||[-1,0],T=p.fx.dive;if(_.type==="save"&&T&&T.full){let y=Math.min(p.endAnim,1.1),L=11*y-5*y*y;d=_.point[0]+S[0]*L,f=_.point[1]+S[1]*L,g=Math.max(.11,t.ballY+3.4*y-7.5*y*y)}else{let y=p.actors[t.idx[_.by.id]].chest||[_.point[0],1,_.point[1]],L=Math.min(1,p.endAnim/.16);d=_.point[0]+(y[0]-_.point[0])*L,f=_.point[1]+(y[2]-_.point[1])*L,g=t.ballY+(y[1]-t.ballY)*L}}else if(_.type==="block"&&_.point){p.endAnim+=n;let S=p.fx.deflect||[-1,0],T=Math.min(p.endAnim,.9),y=7*T-3.6*T*T;d=_.point[0]+S[0]*y,f=_.point[1]+S[1]*y,g=Math.max(.11,.3+2.6*T-7*T*T)}else if(_.type==="wide"&&_.point){p.endAnim+=n;let S=p.fx.deflect||[1,0],T=Math.min(p.endAnim,.7),y=13*T-6*T*T;d=_.point[0]+S[0]*y,f=_.point[1]+S[1]*y,g=Math.max(.11,t.ballY)}else if(_.gap&&_.point)d=_.point[0],f=_.point[1],g=.11;else if(_.by){let S=ae(t,_.by.id),T=p.actors[t.idx[_.by.id]];d=T.g.position.x+S.head[0]*.6,f=T.g.position.z+S.head[1]*.6,g=.11}else d=t.ball[0],f=t.ball[1],g=.11;else d=p.prevBall[0]+(t.ball[0]-p.prevBall[0])*e,f=p.prevBall[1]+(t.ball[1]-p.prevBall[1])*e,g=p.prevBallY+(t.ballY-p.prevBallY)*e;p.ballNow=[d,f];let x=Ca*Math.max(1,p.k/.05);$s.scale.setScalar(x/Ca),$s.position.set(d,g+x-.11,f),$s.rotation.z-=n*6,$s.rotation.x+=n*3,Yr.position.set(d+g*.3,.025,f-g*.15),Yr.scale.setScalar(Math.max(.4,1-g*.06)*x/Ca),p.replay?.paused||_v(!_&&!t.holder&&!!t.flight&&p.rate>0,d,g+x-.11,f,x*2,t.flight?.kick.kind==="shot");let m=t.holder&&p.actors[t.idx[t.holder]];if(ji.visible=!!m&&!_,ts.visible=!!m&&!_,m){ji.position.set(m.g.position.x,.04,m.g.position.z),ji.scale.setScalar((1+Math.sin(o/150)*.08)*Math.max(1,p.k/.05));let S=20*p.k;ts.scale.set(S*1.15,S,1),ts.position.set(m.g.position.x,r+S*(.6+Math.sin(o/260)*.12),m.g.position.z)}}function lM(){let n=p.W,t=0;if(p.offside=null,p.mode==="play"&&n&&n.holder&&!n.result&&!(n.ball[0]>rt.HL-1.5&&Math.abs(n.ball[1])>rt.HW-2)){let i=Math.max(Ur(n),n.ball[0]);Gr.position.set(i,.035,0),Gr.scale.x=Math.max(1,p.k/.05),Gr.material.opacity=.42+.14*Math.sin(performance.now()/320);let s=zh*Le.clamp(p.k/.05,1,1.45);for(let r of n.pl){if(r.role!=="att"||r.id===n.holder||!(r.pos[0]>i+.3)||r.pos[0]<=0)continue;(p.offside||=new Set).add(r.id);let o=Wr[t++];if(!o)break;let a=p.actors[n.idx[r.id]],l=40*p.k;o.visible=!0,o.scale.set(l*120/108,l,1),o.position.set(a.g.position.x,2.2*s+21*p.k*1.1+l*.5,a.g.position.z)}rs.visible=!!p.offside&&i<rt.HL-.5&&i>0}else rs.visible=!1;for(let i=t;i<Wr.length;i++)Wr[i].visible=!1}function cM(){let n=Z("aimChip"),t=p.aiming&&p.dragged&&p.mode==="play"&&p.aim&&!p.goalOk?p.verdict:null;if(!t||!t.text){n.classList.contains("hidden")||n.classList.add("hidden");return}n.textContent!==t.text&&(n.textContent=t.text),n.className=t.bad?"bad":t.warn?"warn":"ok";let[e,i]=Ri(p.aim[0],p.aim[1]),[s,r]=Ri(p.W.ball[0],p.W.ball[1]),o=n.offsetWidth||160,a=n.offsetHeight||34,l=Z("coach").getBoundingClientRect(),h=Z("controls").getBoundingClientRect(),c=Z("topbar").getBoundingClientRect().bottom+6,u=Math.min(l.height?l.top:innerHeight,h.height?h.top:innerHeight)-a-6,d=p.W.pl.filter(E=>E.id===p.W.holder||E.id===p.recvId||E.id===p.dangerId).map(E=>{let[M,v]=Ri(...E.pos);return[M,v-15]});for(let E of[-rt.GOAL_HW,0,rt.GOAL_HW])d.push(Ri(rt.HL,E,rt.GOAL_H/2));for(let E of[0,.25,.5,.75,1])d.push([s+(e-s)*E,r+(i-r)*E]);let f=28,g=e-o/2,_=e-o-f,x=e+f,m=i-a-f,S=i+f,T=i-a/2,y=[[g,m],[g,S],[_,m],[x,m],[_,S],[x,S],[_,T],[x,T],[_-o/2,T],[x+o/2,T],[8,T],[innerWidth-o-8,T]],L=1/0,R=0,C=0;for(let[E,M]of y){let v=Le.clamp(E,8,innerWidth-o-8),I=Le.clamp(M,c,Math.max(c,u)),O=d.filter(([G,$])=>G>v-14&&G<v+o+14&&$>I-16&&$<I+a+16).length*1e4+Math.hypot(v+o/2-e,I+a/2-i);O<L&&(L=O,R=v,C=I)}n.style.transform=`translate(${Math.round(R)}px, ${Math.round(C)}px)`}function hM(){let n=p.W,t=os();if(p.replay||!(p.hintOn||p.auto)||p.mode!=="play"||!n||!n.holder||!t){Ii.visible=!1;return}let e=n.ball,i=Nr(n,t.real),s=ba(i),r=[[e[0],.15,e[1]]];for(let l of s)if(r.push([l[1],Math.max(.15,l[2]),l[3]]),i.kind==="shot"&&l[1]>=52.5||(i.kind==="curve"?i.targetT!==null&&l[0]>=i.targetT:i.kind!=="shot"&&Math.hypot(l[1]-e[0],l[3]-e[1])>=Math.hypot(i.aim[0]-e[0],i.aim[1]-e[1])))break;Ua(Zf,r);let o=i.kind==="shot"?[52.5,i.goalZ]:i.aim;Zs.position.set(o[0],.06,o[1]),Zs.visible=!Vh()||!p.aim||Vr(o),Zs.scale.setScalar(Math.max(1,p.k/.05)),Ii.visible=!0;let a=Math.abs(t.real.t-n.t)<.18;$f.color.set(a?"#44ff88":"#ffd54a"),Zs.material.color.set(a?"#44ff88":"#ffd54a")}var Fh=220,Ci={top:80,bottom:82,left:26,side:26},Ba=()=>window.innerWidth/window.innerHeight<.95,mp=window.matchMedia("(orientation: landscape) and (max-height: 500px)"),uM={right:[0,1],fwd:[1,0],tilt:Le.degToRad(58)},gp={right:[1,0],fwd:[0,-1],tilt:Le.degToRad(43)},dM={...gp,tilt:Le.degToRad(33)};function $h(){return Ba()?uM:mp.matches?dM:gp}function fM(){let n=p.W;if(!n||p.mode==="menu")return[[22,-22],[52.5,22]];if(p.replay){let s=$h();if(p.replay.cameraBounds?.basis!==s){let r=p.replay.playback.recording,o=52.5,a=54.5,l=-4.5,h=4.5,c=(d,f)=>{o=Math.min(o,d),a=Math.max(a,d),l=Math.min(l,f),h=Math.max(h,f)};for(let d of r.players)for(let[,f,g]of d.points)c(f,g);let u=1/Math.tan(s.tilt);for(let d of r.passes)for(let[,f,g,_]of d.points)c(f+s.fwd[0]*g*u,_+s.fwd[1]*g*u);p.replay.cameraBounds={basis:s,points:[[o,l],[a,h]]}}return p.replay.cameraBounds.points}let t=[[54.5,-4.5],[54.5,4.5],n.ball],e=n.result;if(e){if(e.type!=="goal"&&e.point&&!p.auto){let s=[e.point,p.ballNow||e.point];e.by&&s.push(ae(n,e.by.id).pos),e.gap&&s.push(e.gap.at,e.gap.to);let r=n.kicks[n.kicks.length-1];return r&&s.push(ae(n,r.holder).pos),(e.point[0]>40||r?.kind==="shot")&&s.push([52.5,-4.5],[54.5,4.5]),s}return e.point&&t.push(e.point),e.by&&t.push(ae(n,e.by.id).pos),t}if(n.flight)return p.flightEnd&&t.push(p.flightEnd),t;let i=n.ball;return n.pl.forEach((s,r)=>{if(s.role==="gk"){t.push(s.pos);return}s.role==="att"&&(Math.hypot(s.pos[0]-i[0],s.pos[1]-i[1])<24||s.pos[0]>i[0]-8)&&(t.push(s.pos),p.pred&&t.push(p.pred[r][p.pred[r].length-1]))}),t}var Lf=59.2,Df=40.3;function Uf(n,t,e,i=0){let s=Math.max(0,e-t);return Le.clamp(n,-s,s+i)}function pM(n,t=0){let{right:e,fwd:i,tilt:s}=$h(),r=window.innerWidth,o=window.innerHeight,a=Math.sin(s),l=1/0,h=-1/0,c=1/0,u=-1/0;for(let k of n){let O=k[0]*e[0]+k[1]*e[1],G=(k[0]*i[0]+k[1]*i[1])*a;l=Math.min(l,O),h=Math.max(h,O),c=Math.min(c,G-1),u=Math.max(u,G+4.5)}let d=e[0]&&p.W?.holder?28:0,f=Math.min(Ci.top+d,o*.28),g=Math.min(Ci.bottom,o*.42),_=Math.min(Ci.left,r*.48),x=Ci.side,m=r-_-x,S=o-f-g,T=Ba()?24:32,y=Math.max((h-l)/m,(u-c)/S,T/m,t),[L,R]=e[0]?[Lf,Df*a]:[Df,Lf*a],C=(l+h)/2-(_-x)/2*y,E=Uf(C,r/2*y,L,e[0]?Math.min(4,r*y*.04):0),M=Uf((c+u)/2+(f-g)/2*y,o/2*y,R,e[0]?0:56*y),v=Le.clamp(E,h-(r/2-x)*y,l+(r/2-_)*y),I=Le.clamp(M,u-(o/2-f)*y,c+(o/2-g)*y);return{x:e[0]*v+i[0]*I/a,z:e[1]*v+i[1]*I/a,k:y}}function Nf(){let{fwd:n,tilt:t}=$h(),e=p.cam,i=0,s=0;if(p.shake>.004){let a=performance.now(),l=p.shake*18*e.k;i=Math.sin(a/19)*l,s=Math.cos(a/14)*l}hn.position.set(e.x+i-n[0]*Math.cos(t)*Fh,Math.sin(t)*Fh,e.z+s-n[1]*Math.cos(t)*Fh),hn.up.set(0,1,0),hn.lookAt(e.x+i,0,e.z+s);let r=window.innerWidth,o=window.innerHeight;hn.left=-r/2*e.k,hn.right=r/2*e.k,hn.top=o/2*e.k,hn.bottom=-o/2*e.k,hn.updateProjectionMatrix(),p.k=e.k}var Ff=null;function jr(n,t){if(!t&&p.mode==="play"&&Ff!==p.W&&(Ff=p.W,t=!0),p.aiming&&!t)return Nf();let e=p.W&&p.W.result&&p.W.result.type!=="goal"&&!p.auto,i=pM(fM(),e?0:p.W&&(p.W.flight||p.W.result)&&p.flightK?p.flightK*.85:0),s=t?1:1-Math.exp(-n*(p.W&&p.W.flight?3:2));p.cam.x+=(i.x-p.cam.x)*s,p.cam.z+=(i.z-p.cam.z)*s,p.cam.k+=(i.k-p.cam.k)*s,Nf()}var mM=new da;function xp(){let n=Math.min(.05,mM.getDelta()),t=p.W;if(t&&(p.mode==="play"||p.mode==="end")){let i;p.replay?i=p.replay.paused||t.result?0:t.flight?.kick.kind==="shot"?.5:.8:p.mode==="end"?i=t.result.type!=="goal"?0:.35:t.holder?i=p.dbgFreeze?0:p.timeScale:t.flight&&t.flight.kick.kind==="shot"?i=.5:i=p.auto?.8:1,p.rate=i,p.acc+=n*i;let s=0;for(;p.acc>=ns&&s++<30;){if(p.acc-=ns,p.mode==="play"&&p.replay){if(If(),!p.replay||p.mode!=="play")break}else if(p.mode==="play"&&p.auto&&t.holder){let r=os();if(r&&t.t>=r.real.t-1e-9){let o=ei(t,r.real);if(o&&Fa(o),p.mode!=="play")break}}if(aM(),$e(t),p.mode==="play"){if(p.wasOn&&!t.onScript&&$v(),t.result){ip();break}if(t.holder&&t.holder!==p.lastHolder){if(np(),p.acc=0,p.replay)If();else if(p.auto){let r=os();if(r&&t.t>=r.real.t-1e-9){let o=ei(t,r.real);o&&Fa(o)}}break}}}if(p.mode==="play"&&t.holder){let r=(p.holdEnd-t.t)/Math.max(.01,p.holdEnd-p.holdStart);Z("decisionFill").style.transform=`scaleX(${Le.clamp(r,0,1)})`,Z("decision").classList.toggle("low",!p.auto&&r<.25),Z("decision").classList.toggle("mid",!p.auto&&r>=.25&&r<.55),Z("decisionLabel").textContent=p.auto?"\u25B6 \u6807\u51C6\u89E3\u6CD5\u6F14\u793A":p.curve?"\u5F27\u7EBF\u4F20\u7403 \xB7 \u62D6\u52A8\u6ED1\u6761\u8C03\u5F3A\u5EA6":p.loft?"\u2934 \u9AD8\u7403\u6A21\u5F0F":t.onScript?"":"\u9632\u7EBF\u5DF2\u53D8\u9635 \xB7 \u81EA\u7531\u53D1\u6325";let o=!p.auto&&t.ball[0]>25;Z("btnNear").classList.toggle("hidden",!o),Z("btnFar").classList.toggle("hidden",!o),p.aiming&&ap()}p.mode==="end"&&t.result&&(p.endTimer+=n,!p.replay&&!p.dbgHold&&p.endTimer>(t.result.type!=="goal"?1.6+Wv:p.auto?1.8:2.3)&&Z("result").classList.contains("hidden")&&cp())}else p.rate=0;p.shake*=Math.exp(-n*6.5),lM();let e=p.replay?.paused?0:n;pp(e),Vv(e),hM(),Dv(),p.aiming||(p.goalOk=!1),Ev(),cM(),Kv(),ep(),(!p.aiming||p.mode!=="play")&&(sn.visible=!1),fp(),jr(e),wv(),Ze.render(ie,hn),requestAnimationFrame(xp)}window.addEventListener("resize",()=>{Ze.setSize(window.innerWidth,window.innerHeight),jr(0,!0)});Zr(0);Ks();requestAnimationFrame(xp);})();
