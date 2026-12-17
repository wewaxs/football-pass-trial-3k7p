(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var rh="170";var wp=0,lu=1,Ap=2;var yd=1,oh=2,Kn=3,Si=0,Ye=1,Ce=2,Mi=0,Ls=1,wr=2,cu=3,hu=4,Rp=5,Wi=100,Cp=101,Ip=102,Pp=103,Lp=104,Dp=200,Up=201,Np=202,Fp=203,Nl=204,Fl=205,Op=206,kp=207,Bp=208,zp=209,Hp=210,Vp=211,Gp=212,Wp=213,Xp=214,Ol=0,kl=1,Bl=2,Fs=3,zl=4,Hl=5,Vl=6,Gl=7,ah=0,Yp=1,qp=2,bi=0,$p=1,Zp=2,Jp=3,Kp=4,Qp=5,jp=6,tm=7;var Md=300,Os=301,ks=302,Wl=303,Xl=304,ba=306,$i=1e3,Yi=1001,Yl=1002,nn=1003,em=1004;var ho=1005;var Ln=1006,el=1007;var qi=1008;var ei=1009,bd=1010,Sd=1011,Ar=1012,lh=1013,Zi=1014,Dn=1015,Nr=1016,ch=1017,hh=1018,Bs=1020,Ed=35902,Td=1021,wd=1022,bn=1023,Ad=1024,Rd=1025,Ds=1026,zs=1027,uh=1028,dh=1029,Cd=1030,fh=1031;var ph=1033,zo=33776,Ho=33777,Vo=33778,Go=33779,ql=35840,$l=35841,Zl=35842,Jl=35843,Kl=36196,Ql=37492,jl=37496,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,dc=37820,fc=37821,Wo=36492,pc=36494,mc=36495,Id=36283,gc=36284,xc=36285,_c=36286;var Xo=2300,vc=2301,nl=2302,uu=2400,du=2401,fu=2402;var nm=3200,im=3201;var mh=0,sm=1,vi="",de="srgb",Xs="srgb-linear",Sa="linear",le="srgb";var ds=7680;var pu=519,rm=512,om=513,am=514,Pd=515,lm=516,cm=517,hm=518,um=519,yc=35044,Ld=35048;var mu="300 es",Qn=2e3,Yo=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=1234567,Mr=Math.PI/180,Rr=180/Math.PI;function jn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function gh(n,t){return(n%t+t)%t}function dm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function fm(n,t,e){return n!==t?(e-n)/(t-n):0}function br(n,t,e){return(1-e)*n+e*t}function pm(n,t,e,i){return br(n,t,1-Math.exp(-e*i))}function mm(n,t=1){return t-Math.abs(gh(n,t*2)-t)}function gm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function xm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _m(n,t){return n+Math.floor(Math.random()*(t-n+1))}function vm(n,t){return n+Math.random()*(t-n)}function ym(n){return n*(.5-Math.random())}function Mm(n){n!==void 0&&(gu=n);let t=gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bm(n){return n*Mr}function Sm(n){return n*Rr}function Em(n){return(n&n-1)===0&&n!==0}function Tm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function wm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Am(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var De={DEG2RAD:Mr,RAD2DEG:Rr,generateUUID:jn,clamp:Ne,euclideanModulo:gh,mapLinear:dm,inverseLerp:fm,lerp:br,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:_m,randFloat:vm,randFloatSpread:ym,seededRandom:Mm,degToRad:bm,radToDeg:Sm,isPowerOfTwo:Em,ceilPowerOfTwo:Tm,floorPowerOfTwo:wm,setQuaternionFromProperEuler:Am,normalize:oe,denormalize:Mn},ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],x=s[3],m=s[6],b=s[1],w=s[4],v=s[7],L=s[2],R=s[5],C=s[8];return r[0]=o*_+a*b+l*L,r[3]=o*x+a*w+l*R,r[6]=o*m+a*v+l*C,r[1]=c*_+h*b+u*L,r[4]=c*x+h*w+u*R,r[7]=c*m+h*v+u*C,r[2]=d*_+f*b+g*L,r[5]=d*x+f*w+g*R,r[8]=d*m+f*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(il.makeScale(t,e)),this}rotate(t){return this.premultiply(il.makeRotation(-t)),this}translate(t,e){return this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},il=new kt;function Dd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rm(){let n=qo("canvas");return n.style.display="block",n}var xu={};function vr(n){n in xu||(xu[n]=!0,console.warn(n))}function Cm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Im(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(n.r=ti(n.r),n.g=ti(n.g),n.b=ti(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(n.r=Us(n.r),n.g=Us(n.g),n.b=Us(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vi?Sa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _u=[.64,.33,.3,.6,.15,.06],vu=[.2126,.7152,.0722],yu=[.3127,.329],Mu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Xs]:{primaries:_u,whitePoint:yu,transfer:Sa,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:vu,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:_u,whitePoint:yu,transfer:le,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:vu,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var fs,Mc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=qo("canvas")),fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ti(e[i]/255)*255):e[i]=ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lm=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sl(s[o].image)):r.push(sl(s[o]))}else r=sl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dm=0,$e=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yi,s=Yi,r=Ln,o=qi,a=bn,l=ei,c=n.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=jn(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Md;$e.DEFAULT_ANISOTROPY=1;var be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+x)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(f+1)/2,L=(m+1)/2,R=(h+d)/4,C=(u+_)/4,E=(g+x)/4;return w>v&&w>L?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=R/i,r=C/i):v>L?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=R/s,r=E/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=E/r),this.set(i,s,r,e),this}let b=Math.sqrt((x-g)*(x-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(x-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bc=class extends Ei{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new $e(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends bc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zo=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let x=1-a,m=l*d+c*f+h*g+u*_,b=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let L=Math.sqrt(w),R=Math.atan2(L,m*b);x=Math.sin(x*R)/L,a=Math.sin(a*R)/L}let v=a*b;if(l=l*x+d*v,c=c*x+f*v,h=h*x+g*v,u=u*x+_*v,x===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new P,Su=new Ti,ii=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),fo.subVectors(this.max,cr),ps.subVectors(t.a,cr),ms.subVectors(t.b,cr),gs.subVectors(t.c,cr),fi.subVectors(ms,ps),pi.subVectors(gs,ms),Oi.subVectors(ps,gs);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Oi.z,Oi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Oi.z,0,-Oi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Oi.y,Oi.x,0];return!ol(e,ps,ms,gs,fo)||(e=[1,0,0,0,1,0,0,0,1],!ol(e,ps,ms,gs,fo))?!1:(po.crossVectors(fi,pi),e=[po.x,po.y,po.z],ol(e,ps,ms,gs,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yn=[new P,new P,new P,new P,new P,new P,new P,new P],xn=new P,uo=new ii,ps=new P,ms=new P,gs=new P,fi=new P,pi=new P,Oi=new P,cr=new P,fo=new P,po=new P,ki=new P;function ol(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ki.fromArray(n,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=i.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Um=new ii,hr=new P,al=new P,wi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Um.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(hr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(al)),this.expandByPoint(hr.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new P,ll=new P,mo=new P,mi=new P,cl=new P,go=new P,hl=new P,Cr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ll.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(ll);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=mi.dot(this.direction),l=-mi.dot(mo),c=mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ll).addScaledVector(mo,d),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){cl.subVectors(e,t),go.subVectors(i,t),hl.crossVectors(cl,go);let o=this.direction.dot(hl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);let l=a*this.direction.dot(go.crossVectors(mi,go));if(l<0)return null;let c=a*this.direction.dot(cl.cross(mi));if(c<0||l+c>o)return null;let h=-a*mi.dot(hl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,x)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nm,t,Fm)}lookAt(t,e,i){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),gi.crossVectors(i,je),gi.lengthSq()===0&&(Math.abs(i.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),gi.crossVectors(i,je)),gi.normalize(),xo.crossVectors(je,gi),s[0]=gi.x,s[4]=xo.x,s[8]=je.x,s[1]=gi.y,s[5]=xo.y,s[9]=je.y,s[2]=gi.z,s[6]=xo.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],x=i[10],m=i[14],b=i[3],w=i[7],v=i[11],L=i[15],R=s[0],C=s[4],E=s[8],M=s[12],y=s[1],I=s[5],k=s[9],O=s[13],G=s[2],Z=s[6],W=s[10],j=s[14],z=s[3],tt=s[7],at=s[11],xt=s[15];return r[0]=o*R+a*y+l*G+c*z,r[4]=o*C+a*I+l*Z+c*tt,r[8]=o*E+a*k+l*W+c*at,r[12]=o*M+a*O+l*j+c*xt,r[1]=h*R+u*y+d*G+f*z,r[5]=h*C+u*I+d*Z+f*tt,r[9]=h*E+u*k+d*W+f*at,r[13]=h*M+u*O+d*j+f*xt,r[2]=g*R+_*y+x*G+m*z,r[6]=g*C+_*I+x*Z+m*tt,r[10]=g*E+_*k+x*W+m*at,r[14]=g*M+_*O+x*j+m*xt,r[3]=b*R+w*y+v*G+L*z,r[7]=b*C+w*I+v*Z+L*tt,r[11]=b*E+w*k+v*W+L*at,r[15]=b*M+w*O+v*j+L*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],x=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+x*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],x=t[14],m=t[15],b=u*x*c-_*d*c+_*l*f-a*x*f-u*l*m+a*d*m,w=g*d*c-h*x*c-g*l*f+o*x*f+h*l*m-o*d*m,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*m+o*u*m,L=g*u*l-h*_*l-g*a*d+o*_*d+h*a*x-o*u*x,R=e*b+i*w+s*v+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=b*C,t[1]=(_*d*r-u*x*r-_*s*f+i*x*f+u*s*m-i*d*m)*C,t[2]=(a*x*r-_*l*r+_*s*c-i*x*c-a*s*m+i*l*m)*C,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*C,t[4]=w*C,t[5]=(h*x*r-g*d*r+g*s*f-e*x*f-h*s*m+e*d*m)*C,t[6]=(g*l*r-o*x*r-g*s*c+e*x*c+o*s*m-e*l*m)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*m-e*u*m)*C,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*C,t[12]=L*C,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*x+e*u*x)*C,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*x-e*a*x)*C,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,x=o*u,m=a*u,b=l*c,w=l*h,v=l*u,L=i.x,R=i.y,C=i.z;return s[0]=(1-(_+m))*L,s[1]=(f+v)*L,s[2]=(g-w)*L,s[3]=0,s[4]=(f-v)*R,s[5]=(1-(d+m))*R,s[6]=(x+b)*R,s[7]=0,s[8]=(g+w)*C,s[9]=(x-b)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let c=1/r,h=1/o,u=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Qn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===Qn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Qn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,_;if(a===Qn)g=(o+r)*u,_=-2*u;else if(a===Yo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xs=new P,_n=new ce,Nm=new P(0,0,0),Fm=new P(1,1,1),gi=new P,xo=new P,je=new P,Eu=new ce,Tu=new Ti,Sn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Om=0,wu=new P,_s=new Ti,$n=new ce,_o=new P,ur=new P,km=new P,Bm=new Ti,Au=new P(1,0,0),Ru=new P(0,1,0),Cu=new P(0,0,1),Iu={type:"added"},zm={type:"removed"},vs={type:"childadded",child:null},ul={type:"childremoved",child:null},Ie=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Sn,i=new Ti,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new kt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_o.copy(t):_o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(ur,_o,this.up):$n.lookAt(_o,ur,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),_s.setFromRotationMatrix($n),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zm),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ie.DEFAULT_UP=new P(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new P,Zn=new P,dl=new P,Jn=new P,ys=new P,Ms=new P,Pu=new P,fl=new P,pl=new P,ml=new P,gl=new be,xl=new be,_l=new be,yi=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vn.subVectors(t,e),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vn.subVectors(s,e),Zn.subVectors(i,e),dl.subVectors(t,e);let o=vn.dot(vn),a=vn.dot(Zn),l=vn.dot(dl),c=Zn.dot(Zn),h=Zn.dot(dl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,i),_l.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gl,r.x),o.addScaledVector(xl,r.y),o.addScaledVector(_l,r.z),o}static isFrontFacing(t,e,i,s){return vn.subVectors(i,e),Zn.subVectors(t,e),vn.cross(Zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),vn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ys.subVectors(s,i),Ms.subVectors(r,i),fl.subVectors(t,i);let l=ys.dot(fl),c=Ms.dot(fl);if(l<=0&&c<=0)return e.copy(i);pl.subVectors(t,s);let h=ys.dot(pl),u=Ms.dot(pl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ys,o);ml.subVectors(t,r);let f=ys.dot(ml),g=Ms.dot(ml);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ms,a);let x=h*g-f*u;if(x<=0&&u-h>=0&&f-g>=0)return Pu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Pu,a);let m=1/(x+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(ys,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},vo={h:0,s:0,l:0};function vl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=gh(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vl(o,r,t+1/3),this.g=vl(o,r,t),this.b=vl(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let i=Ud[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return Kt.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ne(ze.r*255,0,255))*65536+Math.round(Ne(ze.g*255,0,255))*256+Math.round(Ne(ze.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=de){Kt.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==de?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(vo);let i=br(xi.h,vo.h,e),s=br(xi.s,vo.s,e),r=br(xi.l,vo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Bt;Bt.NAMES=Ud;var Hm=0,Un=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=jn(),this.name="",this.blending=Ls,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nl&&(i.blendSrc=this.blendSrc),this.blendDst!==Fl&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fe=class extends Un{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new P,yo=new ct,qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Mn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}};var Jo=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ko=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vm=0,cn=new ce,yl=new Ie,bs=new P,tn=new ii,dr=new ii,Ue=new P,te=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dd(t)?Ko:Jo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(tn.min,dr.min),tn.expandByPoint(Ue),Ue.addVectors(tn.max,dr.max),tn.expandByPoint(Ue)):(tn.expandByPoint(dr.min),tn.expandByPoint(dr.max))}tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ue.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),Ue.add(bs)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new P,l[E]=new P;let c=new P,h=new P,u=new P,d=new ct,f=new ct,g=new ct,_=new P,x=new P;function m(E,M,y){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[E].add(_),a[M].add(_),a[y].add(_),l[E].add(x),l[M].add(x),l[y].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,M=b.length;E<M;++E){let y=b[E],I=y.start,k=y.count;for(let O=I,G=I+k;O<G;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new P,v=new P,L=new P,R=new P;function C(E){L.fromBufferAttribute(s,E),R.copy(L);let M=a[E];w.copy(M),w.sub(L.multiplyScalar(L.dot(M))).normalize(),v.crossVectors(R,M);let I=v.dot(l[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,I)}for(let E=0,M=b.length;E<M;++E){let y=b[E],I=y.start,k=y.count;for(let O=I,G=I+k;O<G;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new ce,Bi=new Cr,Mo=new wi,Du=new P,bo=new P,So=new P,Eo=new P,Ml=new P,To=new P,Uu=new P,wo=new P,It=class extends Ie{constructor(t=new te,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ml.fromBufferAttribute(u,t),o?To.addScaledVector(Ml,h):To.addScaledVector(Ml.sub(e),h))}e.add(To)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(Mo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Mo,Du)===null||Bi.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Lu.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Lu),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let x=d[g],m=o[x.materialIndex],b=Math.max(x.start,f.start),w=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let v=b,L=w;v<L;v+=3){let R=a.getX(v),C=a.getX(v+1),E=a.getX(v+2);s=Ao(this,m,t,i,c,h,u,R,C,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let x=g,m=_;x<m;x+=3){let b=a.getX(x),w=a.getX(x+1),v=a.getX(x+2);s=Ao(this,o,t,i,c,h,u,b,w,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let x=d[g],m=o[x.materialIndex],b=Math.max(x.start,f.start),w=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let v=b,L=w;v<L;v+=3){let R=v,C=v+1,E=v+2;s=Ao(this,m,t,i,c,h,u,R,C,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let x=g,m=_;x<m;x+=3){let b=x,w=x+1,v=x+2;s=Ao(this,o,t,i,c,h,u,b,w,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Gm(n,t,e,i,s,r,o,a){let l;if(t.side===Ye?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;wo.copy(a),wo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:n}}function Ao(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,bo),n.getVertexPosition(l,So),n.getVertexPosition(c,Eo);let h=Gm(n,t,e,i,bo,So,Eo,Uu);if(h){let u=new P;yi.getBarycoord(Uu,bo,So,Eo,u),s&&(h.uv=yi.getInterpolatedAttribute(s,a,l,c,u,new ct)),r&&(h.uv1=yi.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};yi.getNormal(bo,So,Eo,d.normal),h.face=d,h.barycoord=u}return h}var Ji=class n extends te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(_,x,m,b,w,v,L,R,C,E,M){let y=v/C,I=L/E,k=v/2,O=L/2,G=R/2,Z=C+1,W=E+1,j=0,z=0,tt=new P;for(let at=0;at<W;at++){let xt=at*I-O;for(let Nt=0;Nt<Z;Nt++){let Xt=Nt*y-k;tt[_]=Xt*b,tt[x]=xt*w,tt[m]=G,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[x]=0,tt[m]=R>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Nt/C),u.push(1-at/E),j+=1}}for(let at=0;at<E;at++)for(let xt=0;xt<C;xt++){let Nt=d+xt+Z*at,Xt=d+xt+Z*(at+1),q=d+(xt+1)+Z*(at+1),et=d+(xt+1)+Z*at;l.push(Nt,Xt,et),l.push(Xt,q,et),z+=6}a.addGroup(f,z,M),f+=z,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ge(n){let t={};for(let e=0;e<n.length;e++){let i=Hs(n[e]);for(let s in i)t[s]=i[s]}return t}function Wm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Xm={clone:Hs,merge:Ge},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Un{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Qo=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new P,Nu=new ct,Fu=new ct,en=class extends Qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Fu),e.subVectors(Fu,Nu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,Es=1,Ec=class extends Ie{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ss,Es,t,e);s.layers=this.layers,this.add(s);let r=new en(Ss,Es,t,e);r.layers=this.layers,this.add(r);let o=new en(Ss,Es,t,e);o.layers=this.layers,this.add(o);let a=new en(Ss,Es,t,e);a.layers=this.layers,this.add(a);let l=new en(Ss,Es,t,e);l.layers=this.layers,this.add(l);let c=new en(Ss,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},jo=class extends $e{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Os,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tc=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new jo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:Mi});r.uniforms.tEquirect.value=e;let o=new It(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Ln),new Ec(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},bl=new P,$m=new P,Zm=new kt,yn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=bl.subVectors(i,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zm.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new wi,Ro=new P,Pr=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],x=s[11],m=s[12],b=s[13],w=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,x-f,v-m).normalize(),i[1].setComponents(l+r,d+c,x+f,v+m).normalize(),i[2].setComponents(l+o,d+h,x+g,v+b).normalize(),i[3].setComponents(l-o,d-h,x-g,v-b).normalize(),i[4].setComponents(l-a,d-u,x-_,v-w).normalize(),e===Qn)i[5].setComponents(l+a,d+u,x+_,v+w).normalize();else if(e===Yo)i[5].setComponents(a,u,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ro.x=s.normal.x>0?t.max.x:t.min.x,Ro.y=s.normal.y>0?t.max.y:t.min.y,Ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Jm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var we=class n extends te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],x=[];for(let m=0;m<h;m++){let b=m*d-o;for(let w=0;w<c;w++){let v=w*u-r;g.push(v,-b,0),_.push(0,0,1),x.push(w/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let w=b+c*m,v=b+c*(m+1),L=b+1+c*(m+1),R=b+1+c*m;f.push(w,v,R),f.push(v,L,R)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,Z0=`struct PhysicalMaterial {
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
}`,J0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,vx=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,bx=`#define TOON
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
}`,Sx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Km,alphahash_pars_fragment:Qm,alphamap_fragment:jm,alphamap_pars_fragment:t0,alphatest_fragment:e0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:x0,color_pars_vertex:_0,color_vertex:v0,common:y0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:b0,displacementmap_pars_vertex:S0,displacementmap_vertex:E0,emissivemap_fragment:T0,emissivemap_pars_fragment:w0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:I0,envmap_pars_fragment:P0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:G0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:B0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:H0,lights_pars_begin:V0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:Y0,lights_phong_pars_fragment:q0,lights_physical_fragment:$0,lights_physical_pars_fragment:Z0,lights_fragment_begin:J0,lights_fragment_maps:K0,lights_fragment_end:Q0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:og,metalnessmap_fragment:ag,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:dg,morphtarget_vertex:fg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:xg,normal_vertex:_g,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:Sg,opaque_fragment:Eg,packing:Tg,premultiplied_alpha_fragment:wg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Ng,skinbase_vertex:Fg,skinning_pars_vertex:Og,skinning_vertex:kg,skinnormal_vertex:Bg,specularmap_fragment:zg,specularmap_pars_fragment:Hg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Gg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:Yg,uv_pars_vertex:qg,uv_vertex:$g,worldpos_vertex:Zg,background_vert:Jg,background_frag:Kg,backgroundCube_vert:Qg,backgroundCube_frag:jg,cube_vert:tx,cube_frag:ex,depth_vert:nx,depth_frag:ix,distanceRGBA_vert:sx,distanceRGBA_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:dx,meshlambert_frag:fx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:xx,meshphong_vert:_x,meshphong_frag:vx,meshphysical_vert:yx,meshphysical_frag:Mx,meshtoon_vert:bx,meshtoon_frag:Sx,points_vert:Ex,points_frag:Tx,shadow_vert:wx,shadow_frag:Ax,sprite_vert:Rx,sprite_frag:Cx},rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Pn={basic:{uniforms:Ge([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ge([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ge([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ge([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ge([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ge([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ge([rt.points,rt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ge([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ge([rt.common,rt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ge([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ge([rt.sprite,rt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ge([rt.common,rt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ge([rt.lights,rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Pn.physical={uniforms:Ge([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Co={r:0,b:0,g:0},Hi=new Sn,Ix=new ce;function Px(n,t,e,i,s,r,o){let a=new Bt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?e:t).get(w)),w}function _(b){let w=!1,v=g(b);v===null?m(a,l):v&&v.isColor&&(m(v,1),w=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,w){let v=g(w);v&&(v.isCubeTexture||v.mapping===ba)?(h===void 0&&(h=new It(new Ji(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Hs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hi.copy(w.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(Hi)),h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==le,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new It(new we(2,2),new Nn({name:"BackgroundMaterial",uniforms:Hs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,w){b.getRGB(Co,Nd(n)),i.buffers.color.setClear(Co.r,Co.g,Co.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),l=w,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:_,addToRenderList:x}}function Lx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,I,k,O,G){let Z=!1,W=u(O,k,I);r!==W&&(r=W,c(r.object)),Z=f(y,O,k,G),Z&&g(y,O,k,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(y,I,k,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,I,k){let O=k.wireframe===!0,G=i[y.id];G===void 0&&(G={},i[y.id]=G);let Z=G[I.id];Z===void 0&&(Z={},G[I.id]=Z);let W=Z[O];return W===void 0&&(W=d(l()),Z[O]=W),W}function d(y){let I=[],k=[],O=[];for(let G=0;G<e;G++)I[G]=0,k[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,I,k,O){let G=r.attributes,Z=I.attributes,W=0,j=k.getAttributes();for(let z in j)if(j[z].location>=0){let at=G[z],xt=Z[z];if(xt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),at===void 0||at.attribute!==xt||xt&&at.data!==xt.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(y,I,k,O){let G={},Z=I.attributes,W=0,j=k.getAttributes();for(let z in j)if(j[z].location>=0){let at=Z[z];at===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(at=y.instanceColor));let xt={};xt.attribute=at,at&&at.data&&(xt.data=at.data),G[z]=xt,W++}r.attributes=G,r.attributesNum=W,r.index=O}function _(){let y=r.newAttributes;for(let I=0,k=y.length;I<k;I++)y[I]=0}function x(y){m(y,0)}function m(y,I){let k=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;k[y]=1,O[y]===0&&(n.enableVertexAttribArray(y),O[y]=1),G[y]!==I&&(n.vertexAttribDivisor(y,I),G[y]=I)}function b(){let y=r.newAttributes,I=r.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==y[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function w(y,I,k,O,G,Z,W){W===!0?n.vertexAttribIPointer(y,I,k,G,Z):n.vertexAttribPointer(y,I,k,O,G,Z)}function v(y,I,k,O){_();let G=O.attributes,Z=k.getAttributes(),W=I.defaultAttributeValues;for(let j in Z){let z=Z[j];if(z.location>=0){let tt=G[j];if(tt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){let at=tt.normalized,xt=tt.itemSize,Nt=t.get(tt);if(Nt===void 0)continue;let Xt=Nt.buffer,q=Nt.type,et=Nt.bytesPerElement,_t=q===n.INT||q===n.UNSIGNED_INT||tt.gpuType===lh;if(tt.isInterleavedBufferAttribute){let st=tt.data,Tt=st.stride,Ut=tt.offset;if(st.isInstancedInterleavedBuffer){for(let Gt=0;Gt<z.locationSize;Gt++)m(z.location+Gt,st.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Gt=0;Gt<z.locationSize;Gt++)x(z.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Gt=0;Gt<z.locationSize;Gt++)w(z.location+Gt,xt/z.locationSize,q,at,Tt*et,(Ut+xt/z.locationSize*Gt)*et,_t)}else{if(tt.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)m(z.location+st,tt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let st=0;st<z.locationSize;st++)x(z.location+st);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let st=0;st<z.locationSize;st++)w(z.location+st,xt/z.locationSize,q,at,xt*et,xt/z.locationSize*st*et,_t)}}else if(W!==void 0){let at=W[j];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(z.location,at);break;case 3:n.vertexAttrib3fv(z.location,at);break;case 4:n.vertexAttrib4fv(z.location,at);break;default:n.vertexAttrib1fv(z.location,at)}}}}b()}function L(){E();for(let y in i){let I=i[y];for(let k in I){let O=I[k];for(let G in O)h(O[G].object),delete O[G];delete I[k]}delete i[y]}}function R(y){if(i[y.id]===void 0)return;let I=i[y.id];for(let k in I){let O=I[k];for(let G in O)h(O[G].object),delete O[G];delete I[k]}delete i[y.id]}function C(y){for(let I in i){let k=i[I];if(k[y.id]===void 0)continue;let O=k[y.id];for(let G in O)h(O[G].object),delete O[G];delete k[y.id]}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:x,disableUnusedAttributes:b}}function Dx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ux(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==bn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let E=C===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ei&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Dn&&!E)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:L,maxSamples:R}}function Nx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new yn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let b=r?0:i,w=b*4,v=m.clippingState||null;l.value=v,v=h(g,d,w,f);for(let L=0;L!==w;++L)v[L]=e[L];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let m=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,v=f;w!==_;++w,v+=4)o.copy(u[w]).applyMatrix4(b,a),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Fx(n){let t=new WeakMap;function e(o,a){return a===Wl?o.mapping=Os:a===Xl&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wl||a===Xl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Tc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Vs=class extends Qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ps=4,Ou=[.125,.215,.35,.446,.526,.582],Xi=20,Sl=new Vs,ku=new Bt,El=null,Tl=0,wl=0,Al=!1,Gi=(1+Math.sqrt(5))/2,Ts=1/Gi,Bu=[new P(-Gi,Ts,0),new P(Gi,Ts,0),new P(-Ts,0,Gi),new P(Ts,0,Gi),new P(0,Gi,-Ts),new P(0,Gi,Ts),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(El,Tl,wl),this._renderer.xr.enabled=Al,t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Nr,format:bn,colorSpace:Xs,depthBuffer:!1},s=zu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=kx(r,t,e)}return s}_compileMaterial(t){let e=new It(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,i,s){let a=new en(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ku),h.toneMapping=bi,h.autoClear=!1;let f=new fe({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new It(new Ji,f),_=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,_=!0):(f.color.copy(ku),_=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let w=this._cubeSize;Io(s,b*w,m>2?w:0,w,w),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Os||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Io(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Sl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bu[(s-r-1)%Bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new It(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),_=r/g,x=isFinite(r)?1+Math.floor(h*_):Xi;x>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Xi}`);let m=[],b=0;for(let C=0;C<Xi;++C){let E=C/_,M=Math.exp(-E*E/2);m.push(M),C===0?b+=M:C<x&&(b+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/b;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-i;let v=this._sizeLods[s],L=3*v*(s>w-Ps?s-w+Ps:0),R=4*(this._cubeSize-v);Io(e,L,R,3*v,2*v),l.setRenderTarget(e),l.render(u,Sl)}};function Ox(n){let t=[],e=[],i=[],s=n,r=n-Ps+1+Ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ps?l=Ou[o-n+Ps-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,x=2,m=1,b=new Float32Array(_*g*f),w=new Float32Array(x*g*f),v=new Float32Array(m*g*f);for(let R=0;R<f;R++){let C=R%3*2/3-1,E=R>2?0:-1,M=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];b.set(M,_*g*R),w.set(d,x*g*R);let y=[R,R,R,R,R,R];v.set(y,m*g*R)}let L=new te;L.setAttribute("position",new qe(b,_)),L.setAttribute("uv",new qe(w,x)),L.setAttribute("faceIndex",new qe(v,m)),t.push(L),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zu(n,t,e){let i=new ni(n,t,e);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Io(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function kx(n,t,e){let i=new Float32Array(Xi),s=new P(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Hu(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Vu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function Bx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wl||l===Xl,h=l===Os||l===ks;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ta(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ta(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function zx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&vr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hx(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let x=0,m=_.length;x<m;x++)t.remove(_[x])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let x=0,m=_.length;x<m;x++)t.update(_[x],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let w=0,v=b.length;w<v;w+=3){let L=b[w+0],R=b[w+1],C=b[w+2];d.push(L,R,R,C,C,L)}}else if(g!==void 0){let b=g.array;_=g.version;for(let w=0,v=b.length/3-1;w<v;w+=3){let L=w+0,R=w+1,C=w+2;d.push(L,R,R,C,C,L)}}else return;let x=new(Dd(d)?Ko:Jo)(d,1);x.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Vx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let x=0;for(let m=0;m<g;m++)x+=f[m];e.update(x,i,1)}function u(d,f,g,_){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{x.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let b=0;b<g;b++)m+=f[b]*_[b];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Wx(n,t,e){let i=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let v=a.attributes.position.count*w,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*L*4*u),C=new Zo(R,v,L,u);C.type=Dn,C.needsUpdate=!0;let E=w*4;for(let y=0;y<u;y++){let I=x[y],k=m[y],O=b[y],G=v*L*4*y;for(let Z=0;Z<I.count;Z++){let W=Z*E;f===!0&&(s.fromBufferAttribute(I,Z),R[G+W+0]=s.x,R[G+W+1]=s.y,R[G+W+2]=s.z,R[G+W+3]=0),g===!0&&(s.fromBufferAttribute(k,Z),R[G+W+4]=s.x,R[G+W+5]=s.y,R[G+W+6]=s.z,R[G+W+7]=0),_===!0&&(s.fromBufferAttribute(O,Z),R[G+W+8]=s.x,R[G+W+9]=s.y,R[G+W+10]=s.z,R[G+W+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new ct(v,L)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Xx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ea=class extends $e{constructor(t,e,i,s,r,o,a,l,c,h=Ds){if(h!==Ds&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ds&&(i=Zi),i===void 0&&h===zs&&(i=Bs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Od=new $e,Gu=new ea(1,1),kd=new Zo,Bd=new Sc,zd=new jo,Wu=[],Xu=[],Yu=new Float32Array(16),qu=new Float32Array(9),$u=new Float32Array(4);function Ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ea(n,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function Jx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;$u.set(i),n.uniformMatrix2fv(this.addr,!1,$u),Le(e,i)}}function Kx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;qu.set(i),n.uniformMatrix3fv(this.addr,!1,qu),Le(e,i)}}function Qx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Yu.set(i),n.uniformMatrix4fv(this.addr,!1,Yu),Le(e,i)}}function jx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function i_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function a_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Gu.compareFunction=Pd,r=Gu):r=Od,e.setTexture2D(t||r,s)}function l_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Bd,s)}function c_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||zd,s)}function h_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kd,s)}function u_(n){switch(n){case 5126:return Yx;case 35664:return qx;case 35665:return $x;case 35666:return Zx;case 35674:return Jx;case 35675:return Kx;case 35676:return Qx;case 5124:case 35670:return jx;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function d_(n,t){n.uniform1fv(this.addr,t)}function f_(n,t){let e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function p_(n,t){let e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function m_(n,t){let e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function g_(n,t){let e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function x_(n,t){let e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function __(n,t){let e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function v_(n,t){n.uniform1iv(this.addr,t)}function y_(n,t){n.uniform2iv(this.addr,t)}function M_(n,t){n.uniform3iv(this.addr,t)}function b_(n,t){n.uniform4iv(this.addr,t)}function S_(n,t){n.uniform1uiv(this.addr,t)}function E_(n,t){n.uniform2uiv(this.addr,t)}function T_(n,t){n.uniform3uiv(this.addr,t)}function w_(n,t){n.uniform4uiv(this.addr,t)}function A_(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Od,r[o])}function R_(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bd,r[o])}function C_(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zd,r[o])}function I_(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kd,r[o])}function P_(n){switch(n){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return E_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return I_}}var wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=u_(e.type)}},Ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P_(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Zu(n,t){n.seq.push(t),n.map[t.id]=t}function L_(n,t,e){let i=n.name,s=i.length;for(Rl.lastIndex=0;;){let r=Rl.exec(i),o=Rl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zu(e,c===void 0?new wc(a,n,t):new Ac(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Rc(a),Zu(e,u)),e=u}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);L_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var D_=37297,U_=0;function N_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ku=new kt;function F_(n){Kt._getMatrix(Ku,Kt.workingColorSpace,n);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case Sa:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+N_(n.getShaderSource(t),o)}else return s}function O_(n,t){let e=F_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k_(n,t){let e;switch(t){case $p:e="Linear";break;case Zp:e="Reinhard";break;case Jp:e="Cineon";break;case Kp:e="ACESFilmic";break;case jp:e="AgX";break;case tm:e="Neutral";break;case Qp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new P;function B_(){Kt.getLuminanceCoefficients(Po);let n=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function H_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function yr(n){return n!==""}function ju(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function td(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(n){return n.replace(G_,X_)}var W_=new Map;function X_(n,t){let e=Ht[t];if(e===void 0){let i=W_.get(t);if(i!==void 0)e=Ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Cc(e)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(n){return n.replace(Y_,q_)}function q_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Z_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case ks:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function K_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ah:t="ENVMAP_BLENDING_MULTIPLY";break;case Yp:t="ENVMAP_BLENDING_MIX";break;case qp:t="ENVMAP_BLENDING_ADD";break}return t}function Q_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function j_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$_(e),c=Z_(e),h=J_(e),u=K_(e),d=Q_(e),f=z_(e),g=H_(r),_=s.createProgram(),x,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`)):(x=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),m=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==bi?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,O_("linearToOutputTexel",e.outputColorSpace),B_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=Cc(o),o=ju(o,e),o=td(o,e),a=Cc(a),a=ju(a,e),a=td(a,e),o=ed(o),a=ed(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=b+x+o,v=b+m+a,L=Ju(s,s.VERTEX_SHADER,w),R=Ju(s,s.FRAGMENT_SHADER,v);s.attachShader(_,L),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(L).trim(),G=s.getShaderInfoLog(R).trim(),Z=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,L,R);else{let j=Qu(s,L,"vertex"),z=Qu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+j+`
`+z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||G==="")&&(W=!1);W&&(I.diagnostics={runnable:Z,programLog:k,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:m}})}s.deleteShader(L),s.deleteShader(R),E=new Ns(s,_),M=V_(s,_)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,D_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=R,this}var tv=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pc(t),e.set(t,i)),i}},Pc=class{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}};function ev(n,t,e,i,s,r,o){let a=new Ir,l=new Ic,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,y,I,k,O){let G=k.fog,Z=O.geometry,W=M.isMeshStandardMaterial?k.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),z=j&&j.mapping===ba?j.image.height:null,tt=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let at=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=at!==void 0?at.length:0,Nt=0;Z.morphAttributes.position!==void 0&&(Nt=1),Z.morphAttributes.normal!==void 0&&(Nt=2),Z.morphAttributes.color!==void 0&&(Nt=3);let Xt,q,et,_t;if(tt){let re=Pn[tt];Xt=re.vertexShader,q=re.fragmentShader}else Xt=M.vertexShader,q=M.fragmentShader,l.update(M),et=l.getVertexShaderID(M),_t=l.getFragmentShaderID(M);let st=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Gt=O.isBatchedMesh===!0,ye=!!M.map,Zt=!!M.matcap,Ee=!!j,F=!!M.aoMap,an=!!M.lightMap,Yt=!!M.bumpMap,qt=!!M.normalMap,At=!!M.displacementMap,me=!!M.emissiveMap,wt=!!M.metalnessMap,A=!!M.roughnessMap,S=M.anisotropy>0,B=M.clearcoat>0,J=M.dispersion>0,Q=M.iridescence>0,$=M.sheen>0,bt=M.transmission>0,ht=S&&!!M.anisotropyMap,pt=B&&!!M.clearcoatMap,Jt=B&&!!M.clearcoatNormalMap,nt=B&&!!M.clearcoatRoughnessMap,mt=Q&&!!M.iridescenceMap,Rt=Q&&!!M.iridescenceThicknessMap,Ct=$&&!!M.sheenColorMap,gt=$&&!!M.sheenRoughnessMap,$t=!!M.specularMap,zt=!!M.specularColorMap,he=!!M.specularIntensityMap,D=bt&&!!M.transmissionMap,lt=bt&&!!M.thicknessMap,X=!!M.gradientMap,K=!!M.alphaMap,ft=M.alphaTest>0,ut=!!M.alphaHash,Ft=!!M.extensions,Me=bi;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Me=n.toneMapping);let ke={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:Xt,fragmentShader:q,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:_t,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Xs,alphaToCoverage:!!M.alphaToCoverage,map:ye,matcap:Zt,envMap:Ee,envMapMode:Ee&&j.mapping,envMapCubeUVHeight:z,aoMap:F,lightMap:an,bumpMap:Yt,normalMap:qt,displacementMap:d&&At,emissiveMap:me,normalMapObjectSpace:qt&&M.normalMapType===sm,normalMapTangentSpace:qt&&M.normalMapType===mh,metalnessMap:wt,roughnessMap:A,anisotropy:S,anisotropyMap:ht,clearcoat:B,clearcoatMap:pt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:Q,iridescenceMap:mt,iridescenceThicknessMap:Rt,sheen:$,sheenColorMap:Ct,sheenRoughnessMap:gt,specularMap:$t,specularColorMap:zt,specularIntensityMap:he,transmission:bt,transmissionMap:D,thicknessMap:lt,gradientMap:X,opaque:M.transparent===!1&&M.blending===Ls&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:ft,alphaHash:ut,combine:M.combine,mapUv:ye&&_(M.map.channel),aoMapUv:F&&_(M.aoMap.channel),lightMapUv:an&&_(M.lightMap.channel),bumpMapUv:Yt&&_(M.bumpMap.channel),normalMapUv:qt&&_(M.normalMap.channel),displacementMapUv:At&&_(M.displacementMap.channel),emissiveMapUv:me&&_(M.emissiveMap.channel),metalnessMapUv:wt&&_(M.metalnessMap.channel),roughnessMapUv:A&&_(M.roughnessMap.channel),anisotropyMapUv:ht&&_(M.anisotropyMap.channel),clearcoatMapUv:pt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(M.sheenRoughnessMap.channel),specularMapUv:$t&&_(M.specularMap.channel),specularColorMapUv:zt&&_(M.specularColorMap.channel),specularIntensityMapUv:he&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:lt&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(qt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(ye||K),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Nt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:ye&&M.map.isVideoTexture===!0&&Kt.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:me&&M.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ce,flipSided:M.side===Ye,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ft&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&M.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function m(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(b(y,M),w(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function w(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let y=g[M.type],I;if(y){let k=Pn[y];I=Xm.clone(k.uniforms)}else I=M.uniforms;return I}function L(M,y){let I;for(let k=0,O=h.length;k<O;k++){let G=h[k];if(G.cacheKey===y){I=G,++I.usedTimes;break}}return I===void 0&&(I=new j_(n,y,M,r),h.push(I)),I}function R(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function E(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:L,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:E}}function nv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function iv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function id(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,x){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:x},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=x),t++,m}function a(u,d,f,g,_,x){let m=o(u,d,f,g,_,x);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,g,_,x){let m=o(u,d,f,g,_,x);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||iv),i.length>1&&i.sort(d||id),s.length>1&&s.sort(d||id)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function sv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new sd,n.set(i,[o])):s>=r.length?(o=new sd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function rv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Bt};break;case"SpotLight":e={position:new P,direction:new P,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function ov(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var av=0;function lv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cv(n){let t=new rv,e=ov(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new ce,o=new ce;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,_=0,x=0,m=0,b=0,w=0,v=0,L=0,R=0,C=0;c.sort(lv);for(let M=0,y=c.length;M<y;M++){let I=c[M],k=I.color,O=I.intensity,G=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*O,u+=k.g*O,d+=k.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],O);C++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=I.shadow.matrix,b++}i.directional[f]=W,f++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(k).multiplyScalar(O),W.distance=G,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[_]=W;let j=I.shadow;if(I.map&&(i.spotLightMap[L]=I.map,L++,j.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[_]=j.matrix,I.castShadow){let z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=Z,v++}_++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(k).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=W,x++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[m]=W,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==x||E.hemiLength!==m||E.numDirectionalShadows!==b||E.numPointShadows!==w||E.numSpotShadows!==v||E.numSpotMaps!==L||E.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=x,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=v+L-R,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,E.directionalLength=f,E.pointLength=g,E.spotLength=_,E.rectAreaLength=x,E.hemiLength=m,E.numDirectionalShadows=b,E.numPointShadows=w,E.numSpotShadows=v,E.numSpotMaps=L,E.numLightProbes=C,i.version=av++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,x=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let w=c[m];if(w.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(w.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),f++}else if(w.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(x),d++}else if(w.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(x),_++}}}return{setup:a,setupView:l,state:i}}function rd(n){let t=new cv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rd(n),t.set(s,[a])):r>=o.length?(a=new rd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lc=class extends Un{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dc=class extends Un{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function fv(n,t,e){let i=new Pr,s=new ct,r=new ct,o=new be,a=new Lc({depthPacking:im}),l=new Dc,c={},h=e.maxTextureSize,u={[Si]:Ye,[Ye]:Si,[Ce]:Ce},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new te;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yd;let m=this.type;this.render=function(R,C,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;let M=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Mi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=m!==Kn&&this.type===Kn,G=m===Kn&&this.type!==Kn;for(let Z=0,W=R.length;Z<W;Z++){let j=R[Z],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let tt=z.getFrameExtents();if(s.multiply(tt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y)),z.map===null||O===!0||G===!0){let xt=this.type!==Kn?{minFilter:nn,magFilter:nn}:{};z.map!==null&&z.map.dispose(),z.map=new ni(s.x,s.y,xt),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let at=z.getViewportCount();for(let xt=0;xt<at;xt++){let Nt=z.getViewport(xt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),k.viewport(o),z.updateMatrices(j,xt),i=z.getFrustum(),v(C,E,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===Kn&&b(z,E),z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(M,y,I)};function b(R,C){let E=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ni(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,E,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,E,f,_,null)}function w(R,C,E,M){let y=null,I=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)y=I;else if(y=E.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let k=y.uuid,O=C.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let Z=G[O];Z===void 0&&(Z=y.clone(),G[O]=Z,C.addEventListener("dispose",L)),y=Z}if(y.visible=C.visible,y.wireframe=C.wireframe,M===Kn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=n.properties.get(y);k.light=E}return y}function v(R,C,E,M,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Kn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);let O=t.update(R),G=R.material;if(Array.isArray(G)){let Z=O.groups;for(let W=0,j=Z.length;W<j;W++){let z=Z[W],tt=G[z.materialIndex];if(tt&&tt.visible){let at=w(R,tt,M,y);R.onBeforeShadow(n,R,C,E,O,at,z),n.renderBufferDirect(E,null,O,at,R,z),R.onAfterShadow(n,R,C,E,O,at,z)}}}else if(G.visible){let Z=w(R,G,M,y);R.onBeforeShadow(n,R,C,E,O,Z,null),n.renderBufferDirect(E,null,O,Z,R,null),R.onAfterShadow(n,R,C,E,O,Z,null)}}let k=R.children;for(let O=0,G=k.length;O<G;O++)v(k[O],C,E,M,y)}function L(R){R.target.removeEventListener("dispose",L);for(let E in c){let M=c[E],y=R.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var pv={[Ol]:kl,[Bl]:Vl,[zl]:Gl,[Fs]:Hl,[kl]:Ol,[Vl]:Bl,[Gl]:zl,[Hl]:Fs};function mv(n,t){function e(){let D=!1,lt=new be,X=null,K=new be(0,0,0,0);return{setMask:function(ft){X!==ft&&!D&&(n.colorMask(ft,ft,ft,ft),X=ft)},setLocked:function(ft){D=ft},setClear:function(ft,ut,Ft,Me,ke){ke===!0&&(ft*=Me,ut*=Me,Ft*=Me),lt.set(ft,ut,Ft,Me),K.equals(lt)===!1&&(n.clearColor(ft,ut,Ft,Me),K.copy(lt))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function i(){let D=!1,lt=!1,X=null,K=null,ft=null;return{setReversed:function(ut){if(lt!==ut){let Ft=t.get("EXT_clip_control");lt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let Me=ft;ft=null,this.setClear(Me)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?st(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(ut){X!==ut&&!D&&(n.depthMask(ut),X=ut)},setFunc:function(ut){if(lt&&(ut=pv[ut]),K!==ut){switch(ut){case Ol:n.depthFunc(n.NEVER);break;case kl:n.depthFunc(n.ALWAYS);break;case Bl:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case zl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case Vl:n.depthFunc(n.GREATER);break;case Gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ut}},setLocked:function(ut){D=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),n.clearDepth(ut),ft=ut)},reset:function(){D=!1,X=null,K=null,ft=null,lt=!1}}}function s(){let D=!1,lt=null,X=null,K=null,ft=null,ut=null,Ft=null,Me=null,ke=null;return{setTest:function(re){D||(re?st(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(re){lt!==re&&!D&&(n.stencilMask(re),lt=re)},setFunc:function(re,mn,Wn){(X!==re||K!==mn||ft!==Wn)&&(n.stencilFunc(re,mn,Wn),X=re,K=mn,ft=Wn)},setOp:function(re,mn,Wn){(ut!==re||Ft!==mn||Me!==Wn)&&(n.stencilOp(re,mn,Wn),ut=re,Ft=mn,Me=Wn)},setLocked:function(re){D=re},setClear:function(re){ke!==re&&(n.clearStencil(re),ke=re)},reset:function(){D=!1,lt=null,X=null,K=null,ft=null,ut=null,Ft=null,Me=null,ke=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,x=null,m=null,b=null,w=null,v=null,L=null,R=null,C=new Bt(0,0,0),E=0,M=!1,y=null,I=null,k=null,O=null,G=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=j>=2);let tt=null,at={},xt=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),Xt=new be().fromArray(xt),q=new be().fromArray(Nt);function et(D,lt,X,K){let ft=new Uint8Array(4),ut=n.createTexture();n.bindTexture(D,ut),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<X;Ft++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(lt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ut}let _t={};_t[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),_t[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_t[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(Fs),Yt(!1),qt(lu),st(n.CULL_FACE),F(Mi);function st(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Tt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ut(D,lt){return u[D]!==lt?(n.bindFramebuffer(D,lt),u[D]=lt,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Gt(D,lt){let X=f,K=!1;if(D){X=d.get(lt),X===void 0&&(X=[],d.set(lt,X));let ft=D.textures;if(X.length!==ft.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Ft=ft.length;ut<Ft;ut++)X[ut]=n.COLOR_ATTACHMENT0+ut;X.length=ft.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function ye(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Zt={[Wi]:n.FUNC_ADD,[Cp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};Zt[Pp]=n.MIN,Zt[Lp]=n.MAX;let Ee={[Dp]:n.ZERO,[Up]:n.ONE,[Np]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[Hp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[Op]:n.DST_ALPHA,[Fp]:n.ONE_MINUS_SRC_COLOR,[Fl]:n.ONE_MINUS_SRC_ALPHA,[zp]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[Vp]:n.CONSTANT_COLOR,[Gp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[Xp]:n.ONE_MINUS_CONSTANT_ALPHA};function F(D,lt,X,K,ft,ut,Ft,Me,ke,re){if(D===Mi){_===!0&&(Tt(n.BLEND),_=!1);return}if(_===!1&&(st(n.BLEND),_=!0),D!==Rp){if(D!==x||re!==M){if((m!==Wi||v!==Wi)&&(n.blendEquation(n.FUNC_ADD),m=Wi,v=Wi),re)switch(D){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wr:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,w=null,L=null,R=null,C.set(0,0,0),E=0,x=D,M=re}return}ft=ft||lt,ut=ut||X,Ft=Ft||K,(lt!==m||ft!==v)&&(n.blendEquationSeparate(Zt[lt],Zt[ft]),m=lt,v=ft),(X!==b||K!==w||ut!==L||Ft!==R)&&(n.blendFuncSeparate(Ee[X],Ee[K],Ee[ut],Ee[Ft]),b=X,w=K,L=ut,R=Ft),(Me.equals(C)===!1||ke!==E)&&(n.blendColor(Me.r,Me.g,Me.b,ke),C.copy(Me),E=ke),x=D,M=!1}function an(D,lt){D.side===Ce?Tt(n.CULL_FACE):st(n.CULL_FACE);let X=D.side===Ye;lt&&(X=!X),Yt(X),D.blending===Ls&&D.transparent===!1?F(Mi):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),me(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function qt(D){D!==wp?(st(n.CULL_FACE),D!==I&&(D===lu?n.cullFace(n.BACK):D===Ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),I=D}function At(D){D!==k&&(W&&n.lineWidth(D),k=D)}function me(D,lt,X){D?(st(n.POLYGON_OFFSET_FILL),(O!==lt||G!==X)&&(n.polygonOffset(lt,X),O=lt,G=X)):Tt(n.POLYGON_OFFSET_FILL)}function wt(D){D?st(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function A(D){D===void 0&&(D=n.TEXTURE0+Z-1),tt!==D&&(n.activeTexture(D),tt=D)}function S(D,lt,X){X===void 0&&(tt===null?X=n.TEXTURE0+Z-1:X=tt);let K=at[X];K===void 0&&(K={type:void 0,texture:void 0},at[X]=K),(K.type!==D||K.texture!==lt)&&(tt!==X&&(n.activeTexture(X),tt=X),n.bindTexture(D,lt||_t[D]),K.type=D,K.texture=lt)}function B(){let D=at[tt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Jt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(D){Xt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Xt.copy(D))}function gt(D){q.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function $t(D,lt){let X=c.get(lt);X===void 0&&(X=new WeakMap,c.set(lt,X));let K=X.get(D);K===void 0&&(K=n.getUniformBlockIndex(lt,D.name),X.set(D,K))}function zt(D,lt){let K=c.get(lt).get(D);l.get(lt)!==K&&(n.uniformBlockBinding(lt,K,D.__bindingPointIndex),l.set(lt,K))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,at={},u={},d=new WeakMap,f=[],g=null,_=!1,x=null,m=null,b=null,w=null,v=null,L=null,R=null,C=new Bt(0,0,0),E=0,M=!1,y=null,I=null,k=null,O=null,G=null,Xt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Tt,bindFramebuffer:Ut,drawBuffers:Gt,useProgram:ye,setBlending:F,setMaterial:an,setFlipSided:Yt,setCullFace:qt,setLineWidth:At,setPolygonOffset:me,setScissorTest:wt,activeTexture:A,bindTexture:S,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:mt,texImage3D:Rt,updateUBOMapping:$t,uniformBlockBinding:zt,texStorage2D:Jt,texStorage3D:nt,texSubImage2D:$,texSubImage3D:bt,compressedTexSubImage2D:ht,compressedTexSubImage3D:pt,scissor:Ct,viewport:gt,reset:he}}function od(n,t,e,i){let s=gv(i);switch(e){case Td:return n*t;case Ad:return n*t;case Rd:return n*t*2;case uh:return n*t/s.components*s.byteLength;case dh:return n*t/s.components*s.byteLength;case Cd:return n*t*2/s.components*s.byteLength;case fh:return n*t*2/s.components*s.byteLength;case wd:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case ph:return n*t*4/s.components*s.byteLength;case zo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case Jl:return Math.max(n,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(n,8)*Math.max(t,8)/2;case Kl:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wo:case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Id:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gv(n){switch(n){case ei:case bd:return{byteLength:1,components:1};case Ar:case Sd:case Nr:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case Zi:case lh:case Dn:return{byteLength:4,components:1};case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function xv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):qo("canvas")}function _(A,S,B){let J=1,Q=wt(A);if((Q.width>B||Q.height>B)&&(J=B/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let $=Math.floor(J*Q.width),bt=Math.floor(J*Q.height);u===void 0&&(u=g($,bt));let ht=S?g($,bt):u;return ht.width=$,ht.height=bt,ht.getContext("2d").drawImage(A,0,0,$,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+bt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function x(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,S,B,J,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=S;if(S===n.RED&&(B===n.FLOAT&&($=n.R32F),B===n.HALF_FLOAT&&($=n.R16F),B===n.UNSIGNED_BYTE&&($=n.R8)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.R8UI),B===n.UNSIGNED_SHORT&&($=n.R16UI),B===n.UNSIGNED_INT&&($=n.R32UI),B===n.BYTE&&($=n.R8I),B===n.SHORT&&($=n.R16I),B===n.INT&&($=n.R32I)),S===n.RG&&(B===n.FLOAT&&($=n.RG32F),B===n.HALF_FLOAT&&($=n.RG16F),B===n.UNSIGNED_BYTE&&($=n.RG8)),S===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RG8UI),B===n.UNSIGNED_SHORT&&($=n.RG16UI),B===n.UNSIGNED_INT&&($=n.RG32UI),B===n.BYTE&&($=n.RG8I),B===n.SHORT&&($=n.RG16I),B===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGB8UI),B===n.UNSIGNED_SHORT&&($=n.RGB16UI),B===n.UNSIGNED_INT&&($=n.RGB32UI),B===n.BYTE&&($=n.RGB8I),B===n.SHORT&&($=n.RGB16I),B===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGBA8UI),B===n.UNSIGNED_SHORT&&($=n.RGBA16UI),B===n.UNSIGNED_INT&&($=n.RGBA32UI),B===n.BYTE&&($=n.RGBA8I),B===n.SHORT&&($=n.RGBA16I),B===n.INT&&($=n.RGBA32I)),S===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),S===n.RGBA){let bt=Q?Sa:Kt.getTransfer(J);B===n.FLOAT&&($=n.RGBA32F),B===n.HALF_FLOAT&&($=n.RGBA16F),B===n.UNSIGNED_BYTE&&($=bt===le?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(A,S){let B;return A?S===null||S===Zi||S===Bs?B=n.DEPTH24_STENCIL8:S===Dn?B=n.DEPTH32F_STENCIL8:S===Ar&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zi||S===Bs?B=n.DEPTH_COMPONENT24:S===Dn?B=n.DEPTH_COMPONENT32F:S===Ar&&(B=n.DEPTH_COMPONENT16),B}function L(A,S){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==nn&&A.minFilter!==Ln?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){let S=A.target;S.removeEventListener("dispose",R),E(S),S.isVideoTexture&&h.delete(S)}function C(A){let S=A.target;S.removeEventListener("dispose",C),y(S)}function E(A){let S=i.get(A);if(S.__webglInit===void 0)return;let B=A.source,J=d.get(B);if(J){let Q=J[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(A),Object.keys(J).length===0&&d.delete(B)}i.remove(A)}function M(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let B=A.source,J=d.get(B);delete J[S.__cacheKey],o.memory.textures--}function y(A){let S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let Q=0;Q<S.__webglFramebuffer[J].length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[J][Q]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=A.textures;for(let J=0,Q=B.length;J<Q;J++){let $=i.get(B[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(B[J])}i.remove(A)}let I=0;function k(){I=0}function O(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function G(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Z(A,S){let B=i.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,A,S);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}function W(A,S){let B=i.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)}function j(A,S){let B=i.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,S);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)}function z(A,S){let B=i.get(A);if(A.version>0&&B.__version!==A.version){et(B,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)}let tt={[$i]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},at={[nn]:n.NEAREST,[em]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[el]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},xt={[rm]:n.NEVER,[um]:n.ALWAYS,[om]:n.LESS,[Pd]:n.LEQUAL,[am]:n.EQUAL,[hm]:n.GEQUAL,[lm]:n.GREATER,[cm]:n.NOTEQUAL};function Nt(A,S){if(S.type===Dn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ln||S.magFilter===el||S.magFilter===ho||S.magFilter===qi||S.minFilter===Ln||S.minFilter===el||S.minFilter===ho||S.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,tt[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,tt[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,tt[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,at[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==ho&&S.minFilter!==qi||S.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));let J=S.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let $=G(S);if($!==A.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[$].usedTimes++;let bt=Q[A.__cacheKey];bt!==void 0&&(Q[A.__cacheKey].usedTimes--,bt.usedTimes===0&&M(S)),A.__cacheKey=$,A.__webglTexture=Q[$].texture}return B}function q(A,S,B){let J=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=n.TEXTURE_3D);let Q=Xt(A,S),$=S.source;e.bindTexture(J,A.__webglTexture,n.TEXTURE0+B);let bt=i.get($);if($.version!==bt.__version||Q===!0){e.activeTexture(n.TEXTURE0+B);let ht=Kt.getPrimaries(Kt.workingColorSpace),pt=S.colorSpace===vi?null:Kt.getPrimaries(S.colorSpace),Jt=S.colorSpace===vi||ht===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let nt=_(S.image,!1,s.maxTextureSize);nt=me(S,nt);let mt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),Ct=w(S.internalFormat,mt,Rt,S.colorSpace,S.isVideoTexture);Nt(J,S);let gt,$t=S.mipmaps,zt=S.isVideoTexture!==!0,he=bt.__version===void 0||Q===!0,D=$.dataReady,lt=L(S,nt);if(S.isDepthTexture)Ct=v(S.format===zs,S.type),he&&(zt?e.texStorage2D(n.TEXTURE_2D,1,Ct,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Ct,nt.width,nt.height,0,mt,Rt,null));else if(S.isDataTexture)if($t.length>0){zt&&he&&e.texStorage2D(n.TEXTURE_2D,lt,Ct,$t[0].width,$t[0].height);for(let X=0,K=$t.length;X<K;X++)gt=$t[X],zt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Rt,gt.data):e.texImage2D(n.TEXTURE_2D,X,Ct,gt.width,gt.height,0,mt,Rt,gt.data);S.generateMipmaps=!1}else zt?(he&&e.texStorage2D(n.TEXTURE_2D,lt,Ct,nt.width,nt.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,mt,Rt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Ct,nt.width,nt.height,0,mt,Rt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){zt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ct,$t[0].width,$t[0].height,nt.depth);for(let X=0,K=$t.length;X<K;X++)if(gt=$t[X],S.format!==bn)if(mt!==null)if(zt){if(D)if(S.layerUpdates.size>0){let ft=od(gt.width,gt.height,S.format,S.type);for(let ut of S.layerUpdates){let Ft=gt.data.subarray(ut*ft/gt.data.BYTES_PER_ELEMENT,(ut+1)*ft/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ut,gt.width,gt.height,1,mt,Ft)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,nt.depth,mt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ct,gt.width,gt.height,nt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,nt.depth,mt,Rt,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Ct,gt.width,gt.height,nt.depth,0,mt,Rt,gt.data)}else{zt&&he&&e.texStorage2D(n.TEXTURE_2D,lt,Ct,$t[0].width,$t[0].height);for(let X=0,K=$t.length;X<K;X++)gt=$t[X],S.format!==bn?mt!==null?zt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Rt,gt.data):e.texImage2D(n.TEXTURE_2D,X,Ct,gt.width,gt.height,0,mt,Rt,gt.data)}else if(S.isDataArrayTexture)if(zt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ct,nt.width,nt.height,nt.depth),D)if(S.layerUpdates.size>0){let X=od(nt.width,nt.height,S.format,S.type);for(let K of S.layerUpdates){let ft=nt.data.subarray(K*X/nt.data.BYTES_PER_ELEMENT,(K+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,mt,Rt,ft)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Rt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,nt.width,nt.height,nt.depth,0,mt,Rt,nt.data);else if(S.isData3DTexture)zt?(he&&e.texStorage3D(n.TEXTURE_3D,lt,Ct,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Rt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,nt.width,nt.height,nt.depth,0,mt,Rt,nt.data);else if(S.isFramebufferTexture){if(he)if(zt)e.texStorage2D(n.TEXTURE_2D,lt,Ct,nt.width,nt.height);else{let X=nt.width,K=nt.height;for(let ft=0;ft<lt;ft++)e.texImage2D(n.TEXTURE_2D,ft,Ct,X,K,0,mt,Rt,null),X>>=1,K>>=1}}else if($t.length>0){if(zt&&he){let X=wt($t[0]);e.texStorage2D(n.TEXTURE_2D,lt,Ct,X.width,X.height)}for(let X=0,K=$t.length;X<K;X++)gt=$t[X],zt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,mt,Rt,gt):e.texImage2D(n.TEXTURE_2D,X,Ct,mt,Rt,gt);S.generateMipmaps=!1}else if(zt){if(he){let X=wt(nt);e.texStorage2D(n.TEXTURE_2D,lt,Ct,X.width,X.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Rt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Ct,mt,Rt,nt);x(S)&&m(J),bt.__version=$.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function et(A,S,B){if(S.image.length!==6)return;let J=Xt(A,S),Q=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let $=i.get(Q);if(Q.version!==$.__version||J===!0){e.activeTexture(n.TEXTURE0+B);let bt=Kt.getPrimaries(Kt.workingColorSpace),ht=S.colorSpace===vi?null:Kt.getPrimaries(S.colorSpace),pt=S.colorSpace===vi||bt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Jt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let K=0;K<6;K++)!Jt&&!nt?mt[K]=_(S.image[K],!0,s.maxCubemapSize):mt[K]=nt?S.image[K].image:S.image[K],mt[K]=me(S,mt[K]);let Rt=mt[0],Ct=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),$t=w(S.internalFormat,Ct,gt,S.colorSpace),zt=S.isVideoTexture!==!0,he=$.__version===void 0||J===!0,D=Q.dataReady,lt=L(S,Rt);Nt(n.TEXTURE_CUBE_MAP,S);let X;if(Jt){zt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,$t,Rt.width,Rt.height);for(let K=0;K<6;K++){X=mt[K].mipmaps;for(let ft=0;ft<X.length;ft++){let ut=X[ft];S.format!==bn?Ct!==null?zt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ut.width,ut.height,Ct,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,$t,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ut.width,ut.height,Ct,gt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,$t,ut.width,ut.height,0,Ct,gt,ut.data)}}}else{if(X=S.mipmaps,zt&&he){X.length>0&&lt++;let K=wt(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,$t,K.width,K.height)}for(let K=0;K<6;K++)if(nt){zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,mt[K].width,mt[K].height,Ct,gt,mt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,mt[K].width,mt[K].height,0,Ct,gt,mt[K].data);for(let ft=0;ft<X.length;ft++){let Ft=X[ft].image[K].image;zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Ft.width,Ft.height,Ct,gt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,$t,Ft.width,Ft.height,0,Ct,gt,Ft.data)}}else{zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,gt,mt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,Ct,gt,mt[K]);for(let ft=0;ft<X.length;ft++){let ut=X[ft];zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Ct,gt,ut.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,$t,Ct,gt,ut.image[K])}}}x(S)&&m(n.TEXTURE_CUBE_MAP),$.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function _t(A,S,B,J,Q,$){let bt=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),pt=w(B.internalFormat,bt,ht,B.colorSpace),Jt=i.get(S),nt=i.get(B);if(nt.__renderTarget=S,!Jt.__hasExternalTextures){let mt=Math.max(1,S.width>>$),Rt=Math.max(1,S.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,pt,mt,Rt,S.depth,0,bt,ht,null):e.texImage2D(Q,$,pt,mt,Rt,0,bt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),qt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Q,nt.__webglTexture,0,Yt(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,Q,nt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(A,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){let J=S.depthTexture,Q=J&&J.isDepthTexture?J.type:null,$=v(S.stencilBuffer,Q),bt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Yt(S);qt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,$,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,A)}else{let J=S.textures;for(let Q=0;Q<J.length;Q++){let $=J[Q],bt=r.convert($.format,$.colorSpace),ht=r.convert($.type),pt=w($.internalFormat,bt,ht,$.colorSpace),Jt=Yt(S);B&&qt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,pt,S.width,S.height):qt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let Q=J.__webglTexture,$=Yt(S);if(S.depthTexture.format===Ds)qt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(S.depthTexture.format===zs)qt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ut(A){let S=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=J}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Tt(S.__webglFramebuffer,A)}else if(B){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=n.createRenderbuffer(),st(S.__webglDepthbuffer[J],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),st(S.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(A,S,B){let J=i.get(A);S!==void 0&&_t(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ut(A)}function ye(A){let S=A.texture,B=i.get(A),J=i.get(S);A.addEventListener("dispose",C);let Q=A.textures,$=A.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=S.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let pt=0;pt<S.mipmaps.length;pt++)B.__webglFramebuffer[ht][pt]=n.createFramebuffer()}else B.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)B.__webglFramebuffer[ht]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(bt)for(let ht=0,pt=Q.length;ht<pt;ht++){let Jt=i.get(Q[ht]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&qt(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let pt=Q[ht];B.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);let Jt=r.convert(pt.format,pt.colorSpace),nt=r.convert(pt.type),mt=w(pt.internalFormat,Jt,nt,pt.colorSpace,A.isXRRenderTarget===!0),Rt=Yt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),st(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)_t(B.__webglFramebuffer[ht][pt],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,pt);else _t(B.__webglFramebuffer[ht],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);x(S)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ht=0,pt=Q.length;ht<pt;ht++){let Jt=Q[ht],nt=i.get(Jt);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),Nt(n.TEXTURE_2D,Jt),_t(B.__webglFramebuffer,A,Jt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),x(Jt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Nt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)_t(B.__webglFramebuffer[pt],A,S,n.COLOR_ATTACHMENT0,ht,pt);else _t(B.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,ht,0);x(S)&&m(ht),e.unbindTexture()}A.depthBuffer&&Ut(A)}function Zt(A){let S=A.textures;for(let B=0,J=S.length;B<J;B++){let Q=S[B];if(x(Q)){let $=b(A),bt=i.get(Q).__webglTexture;e.bindTexture($,bt),m($),e.unbindTexture()}}}let Ee=[],F=[];function an(A){if(A.samples>0){if(qt(A)===!1){let S=A.textures,B=A.width,J=A.height,Q=n.COLOR_BUFFER_BIT,$=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(A),ht=S.length>1;if(ht)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);let Jt=i.get(S[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,B,J,0,0,B,J,Q,n.NEAREST),l===!0&&(Ee.length=0,F.length=0,Ee.push(n.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ee.push($),F.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);let Jt=i.get(S[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Yt(A){return Math.min(s.maxSamples,A.samples)}function qt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function me(A,S){let B=A.colorSpace,J=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Xs&&B!==vi&&(Kt.getTransfer(B)===le?(J!==bn||Q!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=Gt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=qt}function _v(n,t){function e(i,s=vi){let r,o=Kt.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bd)return n.BYTE;if(i===Sd)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===lh)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===Nr)return n.HALF_FLOAT;if(i===Td)return n.ALPHA;if(i===wd)return n.RGB;if(i===bn)return n.RGBA;if(i===Ad)return n.LUMINANCE;if(i===Rd)return n.LUMINANCE_ALPHA;if(i===Ds)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===dh)return n.RED_INTEGER;if(i===Cd)return n.RG;if(i===fh)return n.RG_INTEGER;if(i===ph)return n.RGBA_INTEGER;if(i===zo||i===Ho||i===Vo||i===Go)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ql||i===$l||i===Zl||i===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Ql||i===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===Ql)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===pc||i===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wo)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Id||i===gc||i===xc||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Uc=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ve=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},vv={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,i),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Nn({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new we(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends Ei{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Nc,x=e.getContextAttributes(),m=null,b=null,w=[],v=[],L=new ct,R=null,C=new en;C.viewport=new be;let E=new en;E.viewport=new be;let M=[C,E],y=new Uc,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=w[q];return et===void 0&&(et=new Sr,w[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=w[q];return et===void 0&&(et=new Sr,w[q]=et),et.getGripSpace()},this.getHand=function(q){let et=w[q];return et===void 0&&(et=new Sr,w[q]=et),et.getHandSpace()};function O(q){let et=v.indexOf(q.inputSource);if(et===-1)return;let _t=w[et];_t!==void 0&&(_t.update(q.inputSource,q.frame,c||o),_t.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<w.length;q++){let et=v[q];et!==null&&(v[q]=null,w[q].disconnect(et))}I=null,k=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,b=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ni(f.framebufferWidth,f.framebufferHeight,{format:bn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let et=null,_t=null,st=null;x.depth&&(st=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=x.stencil?zs:Ds,_t=x.stencil?Bs:Zi);let Tt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new ni(d.textureWidth,d.textureHeight,{format:bn,type:ei,depthTexture:new ea(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(q){for(let et=0;et<q.removed.length;et++){let _t=q.removed[et],st=v.indexOf(_t);st>=0&&(v[st]=null,w[st].disconnect(_t))}for(let et=0;et<q.added.length;et++){let _t=q.added[et],st=v.indexOf(_t);if(st===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=v.length){v.push(_t),st=Ut;break}else if(v[Ut]===null){v[Ut]=_t,st=Ut;break}if(st===-1)break}let Tt=w[st];Tt&&Tt.connect(_t)}}let W=new P,j=new P;function z(q,et,_t){W.setFromMatrixPosition(et.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);let st=W.distanceTo(j),Tt=et.projectionMatrix.elements,Ut=_t.projectionMatrix.elements,Gt=Tt[14]/(Tt[10]-1),ye=Tt[14]/(Tt[10]+1),Zt=(Tt[9]+1)/Tt[5],Ee=(Tt[9]-1)/Tt[5],F=(Tt[8]-1)/Tt[0],an=(Ut[8]+1)/Ut[0],Yt=Gt*F,qt=Gt*an,At=st/(-F+an),me=At*-F;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(me),q.translateZ(At),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Tt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let wt=Gt+At,A=ye+At,S=Yt-me,B=qt+(st-me),J=Zt*ye/A*wt,Q=Ee*ye/A*wt;q.projectionMatrix.makePerspective(S,B,J,Q,wt,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let et=q.near,_t=q.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),y.near=E.near=C.near=et,y.far=E.far=C.far=_t,(I!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,k=y.far),C.layers.mask=q.layers.mask|2,E.layers.mask=q.layers.mask|4,y.layers.mask=C.layers.mask|E.layers.mask;let st=q.parent,Tt=y.cameras;tt(y,st);for(let Ut=0;Ut<Tt.length;Ut++)tt(Tt[Ut],st);Tt.length===2?z(y,C,E):y.projectionMatrix.copy(C.projectionMatrix),at(q,y,st)};function at(q,et,_t){_t===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(_t.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Rr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let xt=null;function Nt(q,et){if(h=et.getViewerPose(c||o),g=et,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let st=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Ut=0;Ut<_t.length;Ut++){let Gt=_t[Ut],ye=null;if(f!==null)ye=f.getViewport(Gt);else{let Ee=u.getViewSubImage(d,Gt);ye=Ee.viewport,Ut===0&&(t.setRenderTargetTextures(b,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(b))}let Zt=M[Ut];Zt===void 0&&(Zt=new en,Zt.layers.enable(Ut),Zt.viewport=new be,M[Ut]=Zt),Zt.matrix.fromArray(Gt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Gt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ye.x,ye.y,ye.width,ye.height),Ut===0&&(y.matrix.copy(Zt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Zt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Ut=u.getDepthInformation(_t[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let _t=0;_t<w.length;_t++){let st=v[_t],Tt=w[_t];st!==null&&Tt!==void 0&&Tt.update(st,et,c||o)}xt&&xt(q,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let Xt=new Fd;Xt.setAnimationLoop(Nt),this.setAnimationLoop=function(q){xt=q},this.dispose=function(){}}},Vi=new Sn,bv=new ce;function Sv(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Nd(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,w,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&f(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,b,w):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Ye&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Ye&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=t.get(m),w=b.envMap,v=b.envMapRotation;w&&(x.envMap.value=w,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),x.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Vi)),x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,b,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=w*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,b){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let b=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ev(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let v=w.program;i.uniformBlockBinding(b,v)}function c(b,w){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",x));let L=w.program;i.updateUBOMapping(b,L);let R=t.render.frame;r[b.id]!==R&&(d(b),r[b.id]=R)}function h(b){let w=u();b.__bindingPointIndex=w;let v=n.createBuffer(),L=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=s[b.id],v=b.uniforms,L=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,C=v.length;R<C;R++){let E=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,y=E.length;M<y;M++){let I=E[M];if(f(I,R,M,L)===!0){let k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],G=0;for(let Z=0;Z<O.length;Z++){let W=O[Z],j=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,k+G,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,w,v,L){let R=b.value,C=w+"_"+v;if(L[C]===void 0)return typeof R=="number"||typeof R=="boolean"?L[C]=R:L[C]=R.clone(),!0;{let E=L[C];if(typeof R=="number"||typeof R=="boolean"){if(E!==R)return L[C]=R,!0}else if(E.equals(R)===!1)return E.copy(R),!0}return!1}function g(b){let w=b.uniforms,v=0,L=16;for(let C=0,E=w.length;C<E;C++){let M=Array.isArray(w[C])?w[C]:[w[C]];for(let y=0,I=M.length;y<I;y++){let k=M[y],O=Array.isArray(k.value)?k.value:[k.value];for(let G=0,Z=O.length;G<Z;G++){let W=O[G],j=_(W),z=v%L,tt=z%j.boundary,at=z+tt;v+=tt,at!==0&&L-at<j.storage&&(v+=L-at),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=j.storage}}}let R=v%L;return R>0&&(v+=L-R),b.__size=v,b.__cache={},this}function _(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function x(b){let w=b.target;w.removeEventListener("dispose",x);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var na=class{constructor(t={}){let{canvas:e=Rm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),x=null,m=null,b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=bi,this.toneMappingExposure=1;let v=this,L=!1,R=0,C=0,E=null,M=-1,y=null,I=new be,k=new be,O=null,G=new Bt(0),Z=0,W=e.width,j=e.height,z=1,tt=null,at=null,xt=new be(0,0,W,j),Nt=new be(0,0,W,j),Xt=!1,q=new Pr,et=!1,_t=!1,st=new ce,Tt=new ce,Ut=new P,Gt=new be,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Ee(){return E===null?z:1}let F=i;function an(T,U){return e.getContext(T,U)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rh}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){let U="webgl2";if(F=an(U,T),F===null)throw an(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Yt,qt,At,me,wt,A,S,B,J,Q,$,bt,ht,pt,Jt,nt,mt,Rt,Ct,gt,$t,zt,he,D;function lt(){Yt=new zx(F),Yt.init(),zt=new _v(F,Yt),qt=new Ux(F,Yt,t,zt),At=new mv(F,Yt),qt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),me=new Gx(F),wt=new nv,A=new xv(F,Yt,At,wt,qt,zt,me),S=new Fx(v),B=new Bx(v),J=new Jm(F),he=new Lx(F,J),Q=new Hx(F,J,me,he),$=new Xx(F,Q,J,me),Ct=new Wx(F,qt,A),nt=new Nx(wt),bt=new ev(v,S,B,Yt,qt,he,nt),ht=new Sv(v,wt),pt=new sv,Jt=new hv(Yt),Rt=new Px(v,S,B,At,$,f,l),mt=new fv(v,$,qt),D=new Ev(F,me,qt,At),gt=new Dx(F,Yt,me),$t=new Vx(F,Yt,me),me.programs=bt.programs,v.capabilities=qt,v.extensions=Yt,v.properties=wt,v.renderLists=pt,v.shadowMap=mt,v.state=At,v.info=me}lt();let X=new Fc(v,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(W,j,!1))},this.getSize=function(T){return T.set(W,j)},this.setSize=function(T,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,j=U,e.width=Math.floor(T*z),e.height=Math.floor(U*z),H===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(W*z,j*z).floor()},this.setDrawingBufferSize=function(T,U,H){W=T,j=U,z=H,e.width=Math.floor(T*H),e.height=Math.floor(U*H),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(xt)},this.setViewport=function(T,U,H,V){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,U,H,V),At.viewport(I.copy(xt).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(Nt)},this.setScissor=function(T,U,H,V){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,U,H,V),At.scissor(k.copy(Nt).multiplyScalar(z).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){At.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(T=!0,U=!0,H=!0){let V=0;if(T){let N=!1;if(E!==null){let it=E.texture.format;N=it===ph||it===fh||it===dh}if(N){let it=E.texture.type,dt=it===ei||it===Zi||it===Ar||it===Bs||it===ch||it===hh,vt=Rt.getClearColor(),yt=Rt.getClearAlpha(),Lt=vt.r,Ot=vt.g,Mt=vt.b;dt?(g[0]=Lt,g[1]=Ot,g[2]=Mt,g[3]=yt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Lt,_[1]=Ot,_[2]=Mt,_[3]=yt,F.clearBufferiv(F.COLOR,0,_))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT),H&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),pt.dispose(),Jt.dispose(),wt.dispose(),S.dispose(),B.dispose(),$.dispose(),he.dispose(),D.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",tu),X.removeEventListener("sessionend",eu),Fi.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=me.autoReset,U=mt.enabled,H=mt.autoUpdate,V=mt.needsUpdate,N=mt.type;lt(),me.autoReset=T,mt.enabled=U,mt.autoUpdate=H,mt.needsUpdate=V,mt.type=N}function ut(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){let U=T.target;U.removeEventListener("dispose",Ft),Me(U)}function Me(T){ke(T),wt.remove(T)}function ke(T){let U=wt.get(T).programs;U!==void 0&&(U.forEach(function(H){bt.releaseProgram(H)}),T.isShaderMaterial&&bt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,H,V,N,it){U===null&&(U=ye);let dt=N.isMesh&&N.matrixWorld.determinant()<0,vt=Sp(T,U,H,V,N);At.setMaterial(V,dt);let yt=H.index,Lt=1;if(V.wireframe===!0){if(yt=Q.getWireframeAttribute(H),yt===void 0)return;Lt=2}let Ot=H.drawRange,Mt=H.attributes.position,jt=Ot.start*Lt,ue=(Ot.start+Ot.count)*Lt;it!==null&&(jt=Math.max(jt,it.start*Lt),ue=Math.min(ue,(it.start+it.count)*Lt)),yt!==null?(jt=Math.max(jt,0),ue=Math.min(ue,yt.count)):Mt!=null&&(jt=Math.max(jt,0),ue=Math.min(ue,Mt.count));let ge=ue-jt;if(ge<0||ge===1/0)return;he.setup(N,V,vt,H,yt);let Xe,ee=gt;if(yt!==null&&(Xe=J.get(yt),ee=$t,ee.setIndex(Xe)),N.isMesh)V.wireframe===!0?(At.setLineWidth(V.wireframeLinewidth*Ee()),ee.setMode(F.LINES)):ee.setMode(F.TRIANGLES);else if(N.isLine){let St=V.linewidth;St===void 0&&(St=1),At.setLineWidth(St*Ee()),N.isLineSegments?ee.setMode(F.LINES):N.isLineLoop?ee.setMode(F.LINE_LOOP):ee.setMode(F.LINE_STRIP)}else N.isPoints?ee.setMode(F.POINTS):N.isSprite&&ee.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ee.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ee.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let St=N._multiDrawStarts,Xn=N._multiDrawCounts,ne=N._multiDrawCount,gn=yt?J.get(yt).bytesPerElement:1,us=wt.get(V).currentProgram.getUniforms();for(let Qe=0;Qe<ne;Qe++)us.setValue(F,"_gl_DrawID",Qe),ee.render(St[Qe]/gn,Xn[Qe])}else if(N.isInstancedMesh)ee.renderInstances(jt,ge,N.count);else if(H.isInstancedBufferGeometry){let St=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xn=Math.min(H.instanceCount,St);ee.renderInstances(jt,ge,Xn)}else ee.render(jt,ge)};function re(T,U,H){T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=Ye,T.needsUpdate=!0,co(T,U,H),T.side=Si,T.needsUpdate=!0,co(T,U,H),T.side=Ce):co(T,U,H)}this.compile=function(T,U,H=null){H===null&&(H=T),m=Jt.get(H),m.init(U),w.push(m),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),T!==H&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let V=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let it=N.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let vt=it[dt];re(vt,H,N),V.add(vt)}else re(it,H,N),V.add(it)}),w.pop(),m=null,V},this.compileAsync=function(T,U,H=null){let V=this.compile(T,U,H);return new Promise(N=>{function it(){if(V.forEach(function(dt){wt.get(dt).currentProgram.isReady()&&V.delete(dt)}),V.size===0){N(T);return}setTimeout(it,10)}Yt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let mn=null;function Wn(T){mn&&mn(T)}function tu(){Fi.stop()}function eu(){Fi.start()}let Fi=new Fd;Fi.setAnimationLoop(Wn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(T){mn=T,X.setAnimationLoop(T),T===null?Fi.stop():Fi.start()},X.addEventListener("sessionstart",tu),X.addEventListener("sessionend",eu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,U,E),m=Jt.get(T,w.length),m.init(U),w.push(m),Tt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Tt),_t=this.localClippingEnabled,et=nt.init(this.clippingPlanes,_t),x=pt.get(T,b.length),x.init(),b.push(x),X.enabled===!0&&X.isPresenting===!0){let it=v.xr.getDepthSensingMesh();it!==null&&tl(it,U,-1/0,v.sortObjects)}tl(T,U,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(tt,at),Zt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Zt&&Rt.addToRenderList(x,T),this.info.render.frame++,et===!0&&nt.beginShadows();let H=m.state.shadowsArray;mt.render(H,T,U),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=x.opaque,N=x.transmissive;if(m.setupLights(),U.isArrayCamera){let it=U.cameras;if(N.length>0)for(let dt=0,vt=it.length;dt<vt;dt++){let yt=it[dt];iu(V,N,T,yt)}Zt&&Rt.render(T);for(let dt=0,vt=it.length;dt<vt;dt++){let yt=it[dt];nu(x,T,yt,yt.viewport)}}else N.length>0&&iu(V,N,T,U),Zt&&Rt.render(T),nu(x,T,U);E!==null&&(A.updateMultisampleRenderTarget(E),A.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(v,T,U),he.resetDefaultState(),M=-1,y=null,w.pop(),w.length>0?(m=w[w.length-1],et===!0&&nt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function tl(T,U,H,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){V&&Gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);let dt=$.update(T),vt=T.material;vt.visible&&x.push(T,dt,vt,H,Gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let dt=$.update(T),vt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Gt.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Gt.copy(dt.boundingSphere.center)),Gt.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(vt)){let yt=dt.groups;for(let Lt=0,Ot=yt.length;Lt<Ot;Lt++){let Mt=yt[Lt],jt=vt[Mt.materialIndex];jt&&jt.visible&&x.push(T,dt,jt,H,Gt.z,Mt)}}else vt.visible&&x.push(T,dt,vt,H,Gt.z,null)}}let it=T.children;for(let dt=0,vt=it.length;dt<vt;dt++)tl(it[dt],U,H,V)}function nu(T,U,H,V){let N=T.opaque,it=T.transmissive,dt=T.transparent;m.setupLightsView(H),et===!0&&nt.setGlobalState(v.clippingPlanes,H),V&&At.viewport(I.copy(V)),N.length>0&&lo(N,U,H),it.length>0&&lo(it,U,H),dt.length>0&&lo(dt,U,H),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function iu(T,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new ni(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Nr:ei,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let it=m.state.transmissionRenderTarget[V.id],dt=V.viewport||I;it.setSize(dt.z,dt.w);let vt=v.getRenderTarget();v.setRenderTarget(it),v.getClearColor(G),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Zt&&Rt.render(H);let yt=v.toneMapping;v.toneMapping=bi;let Lt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),et===!0&&nt.setGlobalState(v.clippingPlanes,V),lo(T,H,V),A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Mt=0,jt=U.length;Mt<jt;Mt++){let ue=U[Mt],ge=ue.object,Xe=ue.geometry,ee=ue.material,St=ue.group;if(ee.side===Ce&&ge.layers.test(V.layers)){let Xn=ee.side;ee.side=Ye,ee.needsUpdate=!0,su(ge,H,V,Xe,ee,St),ee.side=Xn,ee.needsUpdate=!0,Ot=!0}}Ot===!0&&(A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it))}v.setRenderTarget(vt),v.setClearColor(G,Z),Lt!==void 0&&(V.viewport=Lt),v.toneMapping=yt}function lo(T,U,H){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,it=T.length;N<it;N++){let dt=T[N],vt=dt.object,yt=dt.geometry,Lt=V===null?dt.material:V,Ot=dt.group;vt.layers.test(H.layers)&&su(vt,U,H,yt,Lt,Ot)}}function su(T,U,H,V,N,it){T.onBeforeRender(v,U,H,V,N,it),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(v,U,H,V,T,it),N.transparent===!0&&N.side===Ce&&N.forceSinglePass===!1?(N.side=Ye,N.needsUpdate=!0,v.renderBufferDirect(H,U,V,N,T,it),N.side=Si,N.needsUpdate=!0,v.renderBufferDirect(H,U,V,N,T,it),N.side=Ce):v.renderBufferDirect(H,U,V,N,T,it),T.onAfterRender(v,U,H,V,N,it)}function co(T,U,H){U.isScene!==!0&&(U=ye);let V=wt.get(T),N=m.state.lights,it=m.state.shadowsArray,dt=N.state.version,vt=bt.getParameters(T,N.state,it,U,H),yt=bt.getProgramCacheKey(vt),Lt=V.programs;V.environment=T.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(T.isMeshStandardMaterial?B:S).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",Ft),Lt=new Map,V.programs=Lt);let Ot=Lt.get(yt);if(Ot!==void 0){if(V.currentProgram===Ot&&V.lightsStateVersion===dt)return ou(T,vt),Ot}else vt.uniforms=bt.getUniforms(T),T.onBeforeCompile(vt,v),Ot=bt.acquireProgram(vt,yt),Lt.set(yt,Ot),V.uniforms=vt.uniforms;let Mt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),ou(T,vt),V.needsLights=Tp(T),V.lightsStateVersion=dt,V.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ot,V.uniformsList=null,Ot}function ru(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Ns.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function ou(T,U){let H=wt.get(T);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Sp(T,U,H,V,N){U.isScene!==!0&&(U=ye),A.resetTextureUnits();let it=U.fog,dt=V.isMeshStandardMaterial?U.environment:null,vt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Xs,yt=(V.isMeshStandardMaterial?B:S).get(V.envMap||dt),Lt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ot=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!H.morphAttributes.position,jt=!!H.morphAttributes.normal,ue=!!H.morphAttributes.color,ge=bi;V.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ge=v.toneMapping);let Xe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=Xe!==void 0?Xe.length:0,St=wt.get(V),Xn=m.state.lights;if(et===!0&&(_t===!0||T!==y)){let ln=T===y&&V.id===M;nt.setState(V,T,ln)}let ne=!1;V.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Xn.state.version||St.outputColorSpace!==vt||N.isBatchedMesh&&St.batching===!1||!N.isBatchedMesh&&St.batching===!0||N.isBatchedMesh&&St.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&St.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&St.instancing===!1||!N.isInstancedMesh&&St.instancing===!0||N.isSkinnedMesh&&St.skinning===!1||!N.isSkinnedMesh&&St.skinning===!0||N.isInstancedMesh&&St.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&St.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&St.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&St.instancingMorph===!1&&N.morphTexture!==null||St.envMap!==yt||V.fog===!0&&St.fog!==it||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==nt.numPlanes||St.numIntersection!==nt.numIntersection)||St.vertexAlphas!==Lt||St.vertexTangents!==Ot||St.morphTargets!==Mt||St.morphNormals!==jt||St.morphColors!==ue||St.toneMapping!==ge||St.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,St.__version=V.version);let gn=St.currentProgram;ne===!0&&(gn=co(V,U,N));let us=!1,Qe=!1,ar=!1,xe=gn.getUniforms(),In=St.uniforms;if(At.useProgram(gn.program)&&(us=!0,Qe=!0,ar=!0),V.id!==M&&(M=V.id,Qe=!0),us||y!==T){At.buffers.depth.getReversed()?(st.copy(T.projectionMatrix),Im(st),Pm(st),xe.setValue(F,"projectionMatrix",st)):xe.setValue(F,"projectionMatrix",T.projectionMatrix),xe.setValue(F,"viewMatrix",T.matrixWorldInverse);let ui=xe.map.cameraPosition;ui!==void 0&&ui.setValue(F,Ut.setFromMatrixPosition(T.matrixWorld)),qt.logarithmicDepthBuffer&&xe.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Qe=!0,ar=!0)}if(N.isSkinnedMesh){xe.setOptional(F,N,"bindMatrix"),xe.setOptional(F,N,"bindMatrixInverse");let ln=N.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),xe.setValue(F,"boneTexture",ln.boneTexture,A))}N.isBatchedMesh&&(xe.setOptional(F,N,"batchingTexture"),xe.setValue(F,"batchingTexture",N._matricesTexture,A),xe.setOptional(F,N,"batchingIdTexture"),xe.setValue(F,"batchingIdTexture",N._indirectTexture,A),xe.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&xe.setValue(F,"batchingColorTexture",N._colorsTexture,A));let lr=H.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&Ct.update(N,H,gn),(Qe||St.receiveShadow!==N.receiveShadow)&&(St.receiveShadow=N.receiveShadow,xe.setValue(F,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(In.envMap.value=yt,In.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(In.envMapIntensity.value=U.environmentIntensity),Qe&&(xe.setValue(F,"toneMappingExposure",v.toneMappingExposure),St.needsLights&&Ep(In,ar),it&&V.fog===!0&&ht.refreshFogUniforms(In,it),ht.refreshMaterialUniforms(In,V,z,j,m.state.transmissionRenderTarget[T.id]),Ns.upload(F,ru(St),In,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ns.upload(F,ru(St),In,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(F,"center",N.center),xe.setValue(F,"modelViewMatrix",N.modelViewMatrix),xe.setValue(F,"normalMatrix",N.normalMatrix),xe.setValue(F,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let ln=V.uniformsGroups;for(let ui=0,di=ln.length;ui<di;ui++){let au=ln[ui];D.update(au,gn),D.bind(au,gn)}}return gn}function Ep(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Tp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,U,H){wt.get(T.texture).__webglTexture=U,wt.get(T.depthTexture).__webglTexture=H;let V=wt.get(T);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let H=wt.get(T);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,H=0){E=T,R=U,C=H;let V=!0,N=null,it=!1,dt=!1;if(T){let yt=wt.get(T);if(yt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(yt.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(yt.__hasExternalTextures)A.rebindTextures(T,wt.get(T.texture).__webglTexture,wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Mt=T.depthTexture;if(yt.__boundDepthTexture!==Mt){if(Mt!==null&&wt.has(Mt)&&(T.width!==Mt.image.width||T.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(dt=!0);let Ot=wt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?N=Ot[U][H]:N=Ot[U],it=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?N=wt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[H]:N=Ot,I.copy(T.viewport),k.copy(T.scissor),O=T.scissorTest}else I.copy(xt).multiplyScalar(z).floor(),k.copy(Nt).multiplyScalar(z).floor(),O=Xt;if(At.bindFramebuffer(F.FRAMEBUFFER,N)&&V&&At.drawBuffers(T,N),At.viewport(I),At.scissor(k),At.setScissorTest(O),it){let yt=wt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,H)}else if(dt){let yt=wt.get(T.texture),Lt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,H||0,Lt)}M=-1},this.readRenderTargetPixels=function(T,U,H,V,N,it,dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){At.bindFramebuffer(F.FRAMEBUFFER,vt);try{let yt=T.texture,Lt=yt.format,Ot=yt.type;if(!qt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&H>=0&&H<=T.height-N&&F.readPixels(U,H,V,N,zt.convert(Lt),zt.convert(Ot),it)}finally{let yt=E!==null?wt.get(E).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(T,U,H,V,N,it,dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){let yt=T.texture,Lt=yt.format,Ot=yt.type;if(!qt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-V&&H>=0&&H<=T.height-N){At.bindFramebuffer(F.FRAMEBUFFER,vt);let Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,it.byteLength,F.STREAM_READ),F.readPixels(U,H,V,N,zt.convert(Lt),zt.convert(Ot),0);let jt=E!==null?wt.get(E).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,jt);let ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cm(F,ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,it),F.deleteBuffer(Mt),F.deleteSync(ue),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,H=0){T.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let V=Math.pow(2,-H),N=Math.floor(T.image.width*V),it=Math.floor(T.image.height*V),dt=U!==null?U.x:0,vt=U!==null?U.y:0;A.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,dt,vt,N,it),At.unbindTexture()},this.copyTextureToTexture=function(T,U,H=null,V=null,N=0){T.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let it,dt,vt,yt,Lt,Ot,Mt,jt,ue,ge=T.isCompressedTexture?T.mipmaps[N]:T.image;H!==null?(it=H.max.x-H.min.x,dt=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,yt=H.min.x,Lt=H.min.y,Ot=H.isBox3?H.min.z:0):(it=ge.width,dt=ge.height,vt=ge.depth||1,yt=0,Lt=0,Ot=0),V!==null?(Mt=V.x,jt=V.y,ue=V.z):(Mt=0,jt=0,ue=0);let Xe=zt.convert(U.format),ee=zt.convert(U.type),St;U.isData3DTexture?(A.setTexture3D(U,0),St=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),St=F.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),St=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Xn=F.getParameter(F.UNPACK_ROW_LENGTH),ne=F.getParameter(F.UNPACK_IMAGE_HEIGHT),gn=F.getParameter(F.UNPACK_SKIP_PIXELS),us=F.getParameter(F.UNPACK_SKIP_ROWS),Qe=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ge.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Lt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ot);let ar=T.isDataArrayTexture||T.isData3DTexture,xe=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let In=wt.get(T),lr=wt.get(U),ln=wt.get(In.__renderTarget),ui=wt.get(lr.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,ln.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let di=0;di<vt;di++)ar&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.get(T).__webglTexture,N,Ot+di),T.isDepthTexture?(xe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.get(U).__webglTexture,N,ue+di),F.blitFramebuffer(yt,Lt,it,dt,Mt,jt,it,dt,F.DEPTH_BUFFER_BIT,F.NEAREST)):xe?F.copyTexSubImage3D(St,N,Mt,jt,ue+di,yt,Lt,it,dt):F.copyTexSubImage2D(St,N,Mt,jt,ue+di,yt,Lt,it,dt);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xe?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(St,N,Mt,jt,ue,it,dt,vt,Xe,ee,ge.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(St,N,Mt,jt,ue,it,dt,vt,Xe,ge.data):F.texSubImage3D(St,N,Mt,jt,ue,it,dt,vt,Xe,ee,ge):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Mt,jt,it,dt,Xe,ee,ge.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Mt,jt,ge.width,ge.height,Xe,ge.data):F.texSubImage2D(F.TEXTURE_2D,N,Mt,jt,it,dt,Xe,ee,ge);F.pixelStorei(F.UNPACK_ROW_LENGTH,Xn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),F.pixelStorei(F.UNPACK_SKIP_PIXELS,gn),F.pixelStorei(F.UNPACK_SKIP_ROWS,us),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe),N===0&&U.generateMipmaps&&F.generateMipmap(St),At.unbindTexture()},this.copyTextureToTexture3D=function(T,U,H=null,V=null,N=0){return T.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,H,V,N)},this.initRenderTarget=function(T){wt.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){R=0,C=0,E=null,At.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var ia=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ve=new P,sa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Mn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=oe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hn=class extends Un{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ws,fr=new P,As=new P,Rs=new P,Cs=new ct,pr=new ct,Hd=new ce,Lo=new P,mr=new P,Do=new P,ad=new ct,Cl=new ct,ld=new ct,En=class extends Ie{constructor(t=new hn){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Oc(e,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new sa(i,3,0,!1)),ws.setAttribute("uv",new sa(i,2,3,!1))}this.geometry=ws,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Uo(Lo.set(-.5,-.5,0),Rs,o,As,s,r),Uo(mr.set(.5,-.5,0),Rs,o,As,s,r),Uo(Do.set(.5,.5,0),Rs,o,As,s,r),ad.set(0,0),Cl.set(1,0),ld.set(1,1);let a=t.ray.intersectTriangle(Lo,mr,Do,!1,fr);if(a===null&&(Uo(mr.set(-.5,.5,0),Rs,o,As,s,r),Cl.set(0,1),a=t.ray.intersectTriangle(Lo,Do,mr,!1,fr),a===null))return;let l=t.ray.origin.distanceTo(fr);l<t.near||l>t.far||e.push({distance:l,point:fr.clone(),uv:yi.getInterpolation(fr,Lo,mr,Do,ad,Cl,ld,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Uo(n,t,e,i,s,r){Cs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(pr.x=r*Cs.x-s*Cs.y,pr.y=s*Cs.x+r*Cs.y):pr.copy(Cs),n.copy(t),n.x+=pr.x,n.y+=pr.y,n.applyMatrix4(Hd)}var kc=class extends $e{constructor(t=null,e=1,i=1,s,r,o,a,l,c=nn,h=nn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new ce,cd=new ce,No=[],hd=new ii,Tv=new ce,gr=new It,xr=new wi,oa=class extends It{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),hd.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),xr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),cd.multiplyMatrices(i,Is),gr.matrixWorld=cd,gr.raycast(t,No);for(let o=0,a=No.length;o<a;o++){let l=No[o];l.instanceId=r,l.object=this,e.push(l)}No.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kc(new Float32Array(s*this.count),s,this.count,uh,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Fn=class extends Un{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},aa=new P,la=new P,ud=new ce,_r=new Cr,Fo=new wi,Il=new P,dd=new P,sn=class extends Ie{constructor(t=new te,e=new Fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),la.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=aa.distanceTo(la);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;ud.copy(s).invert(),_r.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,x=g-1;_<x;_+=c){let m=h.getX(_),b=h.getX(_+1),w=Oo(this,t,_r,l,m,b);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(g-1),x=h.getX(f),m=Oo(this,t,_r,l,_,x);m&&e.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,x=g-1;_<x;_+=c){let m=Oo(this,t,_r,l,_,_+1);m&&e.push(m)}if(this.isLineLoop){let _=Oo(this,t,_r,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),la.fromBufferAttribute(o,r),e.distanceSqToSegment(aa,la,Il,dd)>i)return;Il.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Il);if(!(l<t.near||l>t.far))return{distance:l,point:dd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ca=class extends sn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}};var Oe=class extends $e{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],o=[],a=new P,l=new ce;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends un{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bc=class extends Lr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ko=new P,Pl=new _h,Ll=new _h,Dl=new _h,zc=class extends un{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),c=ko);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),Pl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,x),Ll.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,x),Dl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,x)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ll.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Dl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Pl.calc(l),Ll.calc(l),Dl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function wv(n,t){let e=1-n;return e*e*t}function Av(n,t){return 2*(1-n)*n*t}function Rv(n,t){return n*n*t}function Er(n,t,e,i){return wv(n,t)+Av(n,e)+Rv(n,i)}function Cv(n,t){let e=1-n;return e*e*e*t}function Iv(n,t){let e=1-n;return 3*e*e*n*t}function Pv(n,t){return 3*(1-n)*n*n*t}function Lv(n,t){return n*n*n*t}function Tr(n,t,e,i,s){return Cv(n,t)+Iv(n,e)+Pv(n,i)+Lv(n,s)}var ha=class extends un{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hc=class extends un{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y),Tr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends un{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends un{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends un{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends un{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y),Er(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(fd(a,l.x,c.x,h.x,u.x),fd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},pd=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:zc,CubicBezierCurve:ha,CubicBezierCurve3:Hc,EllipseCurve:Lr,LineCurve:ua,LineCurve3:Vc,QuadraticBezierCurve:da,QuadraticBezierCurve3:Gc,SplineCurve:fa}),Wc=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new pd[s.type]().fromJSON(s))}return this}},Xc=class extends Wc{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ua(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new da(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ha(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new fa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Lr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Dr=class n extends te{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,d=new ct,f=new P,g=new P,_=new P,x=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:x=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-x,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:x=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-x,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let b=0;b<=e;b++){let w=i+b*h*s,v=Math.sin(w),L=Math.cos(w);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*v,u.y=t[R].y,u.z=t[R].x*L,o.push(u.x,u.y,u.z),d.x=b/e,d.y=R/(t.length-1),a.push(d.x,d.y);let C=l[3*R+0]*v,E=l[3*R+1],M=l[3*R+0]*L;c.push(C,E,M)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){let v=w+b*t.length,L=v,R=v+t.length,C=v+t.length+1,E=v+1;r.push(L,R,E),r.push(C,E,R)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ur=class n extends Dr{constructor(t=1,e=1,i=4,s=8){let r=new Xc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},pa=class n extends te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class n extends te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],x=i/2,m=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function b(){let v=new P,L=new P,R=0,C=(e-t)/i;for(let E=0;E<=r;E++){let M=[],y=E/r,I=y*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,G=O*l+a,Z=Math.sin(G),W=Math.cos(G);L.x=I*Z,L.y=-y*i+x,L.z=I*W,u.push(L.x,L.y,L.z),v.set(Z,C,W).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-y),M.push(g++)}_.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let y=_[M][E],I=_[M+1][E],k=_[M+1][E+1],O=_[M][E+1];(t>0||M!==0)&&(h.push(y,I,O),R+=3),(e>0||M!==r-1)&&(h.push(I,k,O),R+=3)}c.addGroup(m,R,0),m+=R}function w(v){let L=g,R=new ct,C=new P,E=0,M=v===!0?t:e,y=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,x*y,0),d.push(0,y,0),f.push(.5,.5),g++;let I=g;for(let k=0;k<=s;k++){let G=k/s*l+a,Z=Math.cos(G),W=Math.sin(G);C.x=M*W,C.y=x*y,C.z=M*Z,u.push(C.x,C.y,C.z),d.push(0,y,0),R.x=Z*.5+.5,R.y=W*.5*y+.5,f.push(R.x,R.y),g++}for(let k=0;k<s;k++){let O=L+k,G=I+k;v===!0?h.push(G,G+1,O):h.push(G+1,G,O),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ai=class n extends te{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new P,g=new ct;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){let m=r+x/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let x=_*(i+1);for(let m=0;m<i;m++){let b=m+x,w=b,v=b+i+1,L=b+i+2,R=b+1;a.push(w,v,R),a.push(v,L,R)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var On=class n extends te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],_=[],x=[];for(let m=0;m<=i;m++){let b=[],w=m/i,v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let R=L/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),x.push(R+v,1-w),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let w=h[m][b+1],v=h[m][b],L=h[m+1][b],R=h[m+1][b+1];(m!==0||o>0)&&f.push(w,v,R),(m!==i-1||l<Math.PI)&&f.push(v,L,R)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ma=class n extends te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,x=f/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(_),u.y=(t+e*Math.cos(x))*Math.sin(_),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,x=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(_,x,b),o.push(x,m,b)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kn=class extends Un{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gs=class extends Un{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ri=class extends Fn{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Bo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=t,a=2*e-i;break;case fu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case du:o=t,l=2*i-e;break;case fu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,x=_*g,m=-d*x+2*d*_-d*g,b=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*x+(1.5+f)*_+.5*g,v=f*x-f*_;for(let L=0;L!==a;++L)r[L]=m*o[h+L]+b*o[c+L]+w*o[l+L]+v*o[u+L];return r}},qc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},$c=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bo(e,this.TimeBufferType),this.values=Bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bo(t.times,Array),values:Bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case vc:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return vc;case this.InterpolantFactoryMethodSmooth:return nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=vc;var Ki=class extends wn{constructor(t,e,i){super(t,e,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Xo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends wn{};Zc.prototype.ValueTypeName="color";var Jc=class extends wn{};Jc.prototype.ValueTypeName="number";var Kc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends wn{InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends wn{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Xo;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends wn{};Qc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Uv=new jc,th=class{constructor(t){this.manager=t!==void 0?t:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};th.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_a=class extends xa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ul=new ce,md=new P,gd=new P,eh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nh=class extends eh{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ya=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=xd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function xd(){return performance.now()}var vh="\\[\\]\\.:\\/",Nv=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",Fv="[^"+vh.replace("\\.","")+"]",Ov=/((?:WC+[\/:])*)/.source.replace("WC",yh),kv=/(WCOD+)?/.source.replace("WCOD",Fv),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),Hv=new RegExp("^"+Ov+kv+Bv+zv+"$"),Vv=["material","materials","bones","map"],ih=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nv,"")}static parseTrackName(t){let e=Hv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=ih;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);var _d=new ce,Ma=class{constructor(t,e,i=0,s=1/0){this.ray=new Cr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _d.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(t,e=!0,i=[]){return sh(t,this,i,e),i.sort(vd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)sh(t[s],this,i,e);return i.sort(vd),i}};function vd(n,t){return n.distance-t.distance}function sh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)sh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh);var Vd=n=>n.right[0]?6:5;function Ta(n,t,e){let i=t[0]-n[0],s=t[1]-n[1],{right:r,fwd:o,tilt:a}=e,l=Vd(e);return[(i*r[0]+s*r[1])*l,-(i*o[0]+s*o[1])*Math.sin(a)*l]}function Gd(n,t,e){let[i,s]=t;if(Math.hypot(i,s)<=12)return null;let{right:r,fwd:o,tilt:a}=e,l=Vd(e),c=i/l,h=-s/(l*Math.sin(a));return[n[0]+c*r[0]+h*o[0],n[1]+c*r[1]+h*o[1]]}function Wd(n,t,e,i,s,r){if(!t)return null;let[o,a]=Ta(n,t,s),l=Math.hypot(o,a),c=h=>{if(!r)return Math.hypot(t[0]-h[0],t[1]-h[1])<=3;let[u,d]=Ta(n,h,s),f=Math.hypot(u,d);return l<Math.max(20,f*.42)?!1:o*u+a*d>=l*f*Math.cos(21*Math.PI/180)};return c(e)||c(i)?e:t}var Vt=(n,t,e,i,s)=>({id:n,name:t,num:e,role:i,track:s}),Xd={att:{name:"\u8D64\u7130\u950B\u7EBF",shirt:"#d92638",shorts:"#1e2430",num:"#ffffff"},def:{name:"\u7687\u5BB6\u84DD\u76FE",shirt:"#244b94",shorts:"#ffffff",num:"#ffffff"},gk:{name:"\u95E8\u5C06",shirt:"#f59e0b",shorts:"#1f2937",num:"#111827"}},Yd={att:{name:"\u7425\u73C0\u6218\u672F\u56E2",shirt:"#eab308",shorts:"#172554",num:"#172554"},def:{name:"\u6DF1\u6D77\u94C1\u536B",shirt:"#1e3a5f",shorts:"#0f172a",num:"#e2e8f0"},gk:{name:"\u95E8\u5C06",shirt:"#10b981",shorts:"#064e3b",num:"#ffffff"}},qd={att:{name:"\u5929\u9645\u98DE\u7FFC",shirt:"#38bdf8",shorts:"#0f172a",num:"#0f172a"},def:{name:"\u66DC\u77F3\u9632\u7EBF",shirt:"#27272a",shorts:"#18181b",num:"#fbbf24"},gk:{name:"\u95E8\u5C06",shirt:"#f97316",shorts:"#1c1917",num:"#ffffff"}};var $d={id:"ch1_01_lead",chapter:1,title:"\u624B\u672F\u5200\u63D0\u524D\u91CF",match:"\u7B2C\u4E00\u7AE0 \xB7 \u7834\u7EBF\u5165\u95E8",minute:"2 \u62CD \xB7 \u5730\u9762\u76F4\u585E",story:"\u524D\u8170\u5728\u4E2D\u573A\u6301\u7403\u9762\u5BF9 4-1-4-1 \u9632\u7EBF\uFF1A\u4E2D\u950B\u7275\u5236\u4F4F\u53F3\u4E2D\u536B\uFF0C\u8EAB\u540E\u5BF9\u65B9\u540E\u8170\u6B63\u5FEB\u901F\u56DE\u8FFD\u903C\u62A2\uFF0C\u800C\u53F3\u7FFC\u5FEB\u9A6C\u5DF2\u4ECE\u5BF9\u65B9\u5DE6\u540E\u536B\u8EAB\u4FA7\u9AD8\u901F\u659C\u63D2\u808B\u90E8\u8EAB\u540E\uFF01",teach:"\u89C2\u5BDF\u53F3\u8DEF\u9EC4\u8272\u51B2\u523A\u7BAD\u5934\uFF1A\u4E0D\u8981\u4F20\u5411\u961F\u53CB\u811A\u4E0B\uFF0C\u628A\u5730\u9762\u7403\u62D6\u5411\u4ED6\u524D\u65B9\u5373\u5C06\u8DD1\u5230\u7684\u7981\u533A\u53F3\u808B\u7A7A\u5F53\uFF0C\u63A5\u7403\u63A8\u5C04\u8FDC\u89D2\u7834\u95E8\u3002",teams:Xd,start:0,beats:[{holder:"am",close:1.5,real:{t:.65,kind:"ground",aim:[41.5,8.2]},tip:"\u76F4\u585E\u53F3\u808B\u7A7A\u5F53\uFF0C\u7ED9\u53F3\u7FFC\u7559\u51FA\u51B2\u523A\u63D0\u524D\u91CF"},{holder:"rw",close:3.2,real:{t:2.35,kind:"shot",corner:"far"},tip:"\u95E8\u5C06\u5C01\u4F4F\u8FD1\u89D2\uFF0C\u8FCE\u7403\u4E00\u811A\u63A8\u5C04\u8FDC\u89D2"}],players:[Vt("am","\u524D\u8170",10,"att",[[0,26,-2],[2.5,28,-1.5],[6,30,-1]]),Vt("rw","\u53F3\u7FFC",7,"att",[[0,31.5,14.8],[1.2,37,11.2],[2.4,42.6,7.5],[3.6,46.8,5],[6,48.2,4.5]]),Vt("st","\u4E2D\u950B",9,"att",[[0,37.2,-6.8],[2.5,39.2,-8.2],[6,40.5,-8.8]]),Vt("lw","\u5DE6\u7FFC",11,"att",[[0,27.5,-15.5],[2.5,31.5,-14.8],[6,34.5,-14]]),Vt("gk","\u95E8\u5C06",1,"gk",[[0,51,.2],[2.5,50.8,1.4],[6,50.6,2]]),Vt("dm1","\u540E\u8170",6,"def",[[0,21.8,-2.2],[1.8,27.2,-1.7],[6,30,-1.2]]),Vt("cb1","\u53F3\u4E2D\u536B",4,"def",[[0,38.2,-6.5],[2.5,39.6,-7.8],[6,40.8,-8.2]]),Vt("cb2","\u5DE6\u4E2D\u536B",5,"def",[[0,37.8,-1.4],[2.5,38.5,.2],[6,39.2,1]]),Vt("lb","\u5DE6\u540E\u536B",3,"def",[[0,30.2,19.2],[2.5,38.2,13.4],[6,43.8,8.8]]),Vt("rb","\u53F3\u540E\u536B",2,"def",[[0,36.8,-14.8],[2.5,38.2,-14.2],[6,39.5,-13.6]])]};var Zd={id:"ch2_06_wall",chapter:2,title:"\u6559\u79D1\u4E66\u649E\u5899",match:"\u7B2C\u4E8C\u7AE0 \xB7 \u4F20\u5207\u914D\u5408",minute:"3 \u62CD \xB7 \u4E8C\u8FC7\u4E00\u505A\u5899",story:"\u524D\u8170\u5E26\u7403\u63A8\u8FDB\u906D\u9047\u5BF9\u65B9\u540E\u8170\u6B63\u9762\u5C01\u5835\u4E0E\u8EAB\u540E\u8FFD\u62A2\uFF1B\u4E2D\u950B\u4E3B\u52A8\u4ECE\u9632\u7EBF\u56DE\u64A4\u63A5\u5E94\uFF0C\u53F3\u4E2D\u536B\u7D27\u8DDF\u5176\u80CC\u8EAB\u9876\u9632\uFF0C\u53F3\u808B\u9632\u7EBF\u8EAB\u540E\u77AC\u95F4\u62C9\u5F00\u7A7A\u5F53\uFF01",teach:"\u652F\u70B9\u4E2D\u950B\u80CC\u8EAB\u88AB\u4E2D\u536B\u9876\u4F4F\u65E0\u6CD5\u8F6C\u8EAB\u5F3A\u5C04\u2014\u2014\u63A5\u7403\u987A\u52BF\u4E00\u811A\u659C\u6572\u53F3\u808B\u7A7A\u5F53\uFF0C\u8BA9\u4E0D\u505C\u7403\u524D\u63D2\u7684\u524D\u8170\u5B8C\u6210\u7ECF\u5178\u300CA \u2192 B \u2192 A\u300D\u649E\u5899\u7834\u95E8\uFF01",teams:Yd,start:0,beats:[{holder:"am",close:.95,real:{t:.45,kind:"ground",aim:[27.3,-3.4]},tip:"\u5148\u659C\u4F20\u4EA4\u7ED9\u56DE\u64A4\u63A5\u5E94\u7684\u652F\u70B9\u4E2D\u950B"},{holder:"piv",close:1.95,real:{t:1.4,kind:"ground",aim:[42,2.8]},tip:"\u4E2D\u536B\u5DF2\u8D34\u80CC\u9876\u9632\uFF0C\u80CC\u8EAB\u4E00\u811A\u659C\u6572\u53F3\u808B\u7A7A\u5F53\u8FCE\u4E0A\u524D\u8170"},{holder:"am",close:3.95,real:{t:3,kind:"shot",corner:"far"},tip:"\u63A5\u649E\u5899\u56DE\u505A\u5355\u5200\u63A8\u5C04\u8FDC\u89D2\u7834\u95E8"}],players:[Vt("am","\u524D\u8170",10,"att",[[0,24.2,6.2],[.6,26.5,5.8],[1.85,35,4.2],[3.05,42.6,2.8],[4.6,47,2.2]]),Vt("piv","\u652F\u70B9\u4E2D\u950B",9,"att",[[0,27.6,-3.4],[1.2,27.2,-3.4],[3,28,-3.2],[5,28.8,-3]]),Vt("lw","\u5DE6\u8FB9\u950B",11,"att",[[0,35.8,-15.2],[2.5,37.8,-14.5],[5,39.2,-13.8]]),Vt("rw","\u53F3\u8FB9\u950B",7,"att",[[0,37.8,13.2],[2.5,40.4,13.8],[5,41.8,14.4]]),Vt("cm_safe","\u63A5\u5E94\u4E2D\u573A",18,"att",[[0,20.6,-5.8],[2.5,22.8,-5],[5,25,-4.2]]),Vt("gk","\u95E8\u5C06",1,"gk",[[0,51,0],[3,50.8,1],[5,50.6,1.5]]),Vt("pr","\u8FFD\u62A2\u4E2D\u573A",14,"def",[[0,20.2,6.5],[1.1,25.8,6],[4,31.5,5]]),Vt("dm_w1","\u5DE6\u540E\u8170",8,"def",[[0,32.8,10.6],[2,33.6,10.2],[5,34.5,9.8]]),Vt("dm_w2","\u53F3\u540E\u8170",6,"def",[[0,33.2,3.2],[2,34,2.8],[5,34.8,2.5]]),Vt("cb_press","\u9876\u9632\u4E2D\u536B",4,"def",[[0,36.4,-4],[.35,36.2,-4],[1.5,29,-3.6],[3,30.8,-3.2],[5,32.5,-2.8]]),Vt("cb_cone","\u62D6\u540E\u4E2D\u536B",5,"def",[[0,38.6,-8.8],[2.5,39.6,-9.2],[5,40.5,-9.6]]),Vt("rb_guard","\u53F3\u540E\u536B",2,"def",[[0,38.4,-14.8],[2.5,39.8,-14],[5,41,-13.4]]),Vt("lb_guard","\u5DE6\u540E\u536B",3,"def",[[0,38.6,11.8],[2.5,40,12.6],[5,41.2,13.2]])]};var Jd={id:"ch3_11_chip",chapter:3,title:"\u521D\u8BC6\u6311\u4F20\u8D8A\u9876",match:"\u7B2C\u4E09\u7AE0 \xB7 \u7ACB\u4F53\u653B\u52BF",minute:"2 \u62CD \xB7 \u5F3A\u5236\u9AD8\u7403\u8D8A\u9876",story:"\u5BF9\u624B\u5355\u540E\u8170\u4E0E\u53CC\u4E2D\u524D\u536B\u5728\u5F27\u9876\u524D\u6CBF\u7B51\u8D77\u4E25\u5BC6\u5730\u9762\u62E6\u622A\u5C4F\uFF0C\u53CC\u4E2D\u536B\u5219\u88AB\u6211\u65B9\u5185\u950B\u62C9\u5411\u4E24\u4FA7\u808B\u90E8\u2014\u2014\u4E2D\u8DEF\u9632\u7EBF\u8EAB\u540E\u9732\u51FA\u5F00\u9614\u7EB5\u6DF1\uFF01",teach:"\u6309\u4E0B Q \u952E\uFF08\u6216\u70B9\u51FB\u5E95\u90E8\u300C\u2934 \u9AD8\u7403\u300D\u6309\u94AE\uFF09\u5207\u6362\u84DD\u8272\u629B\u7269\u7EBF\uFF1A\u4E00\u8BB0 19 \u7C73\u8FC7\u9876\u6311\u4F20\u8D8A\u8FC7\u6B63\u9762\u5355\u540E\u8170\uFF0C\u52A9\u653B\u4E2D\u950B\u53CD\u8D8A\u4F4D\u5355\u5200\u7834\u95E8\uFF01",teams:qd,start:0,beats:[{holder:"am",close:1.25,real:{t:.55,kind:"loft",aim:[42,-.5]},tip:"\u5F00\u542F \u2934 \u9AD8\u7403\uFF08Q\uFF09\uFF0C\u6311\u4F20\u8D8A\u8FC7\u6B63\u9762\u5355\u540E\u8170\u6253\u8FDB\u53CC\u4E2D\u536B\u4E4B\u95F4\u7684\u8EAB\u540E\u7A7A\u5F53"},{holder:"cf",close:3.15,real:{t:2.3,kind:"shot",corner:"far"},tip:"\u5378\u7403\u987A\u52BF\u63A8\u5C04\u53F3\u4FA7\u8FDC\u89D2"}],players:[Vt("am","\u524D\u8170",10,"att",[[0,23.5,0],[2,24.8,0],[6,26,0]]),Vt("cf","\u950B\u9738",9,"att",[[0,34.5,-.5],[1.3,39.2,-.5],[2.3,42.4,-.5],[4,46.8,-.4]]),Vt("lf_pin","\u5DE6\u5185\u950B",11,"att",[[0,36.2,-9.2],[2.5,38.2,-9.8],[5,39.8,-10.2]]),Vt("rf_pin","\u53F3\u5185\u950B",7,"att",[[0,36.2,9.2],[2.5,38.2,9.8],[5,39.8,10.2]]),Vt("lw_out","\u5DE6\u524D\u536B",8,"att",[[0,22.8,-15.6],[2.5,25.8,-14.8],[5,28.5,-14]]),Vt("gk","\u95E8\u5C06",1,"gk",[[0,51.2,-.2],[2.6,50.9,-.6],[6,50.6,-.8]]),Vt("pr","\u56DE\u8FFD\u524D\u950B",14,"def",[[0,19.4,-.4],[1.3,24.2,-.1],[5,27,0]]),Vt("cdm","\u5355\u540E\u8170",6,"def",[[0,29.8,0],[2.5,31.4,0],[5,32.8,0]]),Vt("rcm","\u53F3\u4E2D\u573A",18,"def",[[0,32.6,-4.6],[2.5,33.8,-4],[5,35,-3.5]]),Vt("lcm","\u5DE6\u4E2D\u573A",16,"def",[[0,32.8,9.4],[2.5,33.8,8.6],[5,35,8]]),Vt("rb","\u53F3\u540E\u536B",2,"def",[[0,36.8,-15.8],[2.5,38,-15],[5,39.2,-14.2]]),Vt("rcb","\u53F3\u4E2D\u536B",4,"def",[[0,36.8,-8.4],[2.5,38.2,-8.8],[5,39.4,-9.2]]),Vt("lcb","\u5DE6\u4E2D\u536B",5,"def",[[0,36.8,8.4],[2.5,38.2,8.8],[5,39.4,9.2]]),Vt("lb","\u5DE6\u540E\u536B",3,"def",[[0,36.8,15.8],[2.5,38,15],[5,39.2,14.2]])]};var Kd=[{...$d,title:"\u76F4\u585E\u7834\u95E8",cues:["\u6ED1\u52A8\u4F20\u7ED97\u53F7","\u70B9\u8FDC\u89D2\u5C04\u95E8"]},{...Zd,title:"\u4E8C\u8FC7\u4E00",cues:["\u6ED1\u52A8\u4F20\u7ED99\u53F7","\u56DE\u4F20\u7ED910\u53F7","\u9009\u4E2A\u89D2\u5EA6\u5C04\u95E8"]},{...Jd,title:"\u6311\u4F20\u7834\u95E8",cues:["\u6ED1\u52A8\u6311\u4F20\u7ED99\u53F7","\u9009\u4E2A\u89D2\u5EA6\u5C04\u95E8"]}];var Qd={bendRatio:.12,maxBend:6,minDistance:8,arriveSpeed:14,maxSpeed:26,decel:3.5},Fr=[{key:"bendRatio",label:"\u5F2F\u66F2\u6BD4\u4F8B\uFF08\u6700\u5927\u504F\u79FB / \u76F4\u7EBF\u8DDD\u79BB\uFF09",min:0,max:.5,step:.01},{key:"maxBend",label:"\u6700\u5927\u4FA7\u5411\u504F\u79FB\uFF08\u7C73\uFF09",min:0,max:12,step:.1},{key:"minDistance",label:"\u5F27\u7EBF\u8D77\u4F20\u6700\u77ED\u8DDD\u79BB\uFF08\u7C73\uFF0C\u4EE5\u5185\u6309\u666E\u901A\u5730\u9762\u7403\uFF09",min:0,max:30,step:.5},{key:"arriveSpeed",label:"\u5230\u70B9\u76EE\u6807\u901F\u5EA6\uFF08\u7C73 / \u79D2\uFF09",min:1,max:25,step:.1},{key:"maxSpeed",label:"\u51FA\u7403\u6700\u9AD8\u901F\u5EA6\uFF08\u7C73 / \u79D2\uFF09",min:5,max:35,step:.1},{key:"decel",label:"\u6EDA\u52A8\u51CF\u901F\u5EA6\uFF08\u7C73 / \u79D2\xB2\uFF09",min:.1,max:10,step:.1}];function Mh(n={}){let t={...Qd};for(let e of Fr){let i=n[e.key];typeof i=="number"&&Number.isFinite(i)&&(t[e.key]=Math.max(e.min,Math.min(e.max,i)))}return t}function bh(n){let t=Mh(n.curveParams),e=[n.aim[0]-n.from[0],n.aim[1]-n.from[1]],i=Math.max(.01,Math.hypot(e[0],e[1])),s=Number.isFinite(n.curve)?Math.max(-1,Math.min(1,n.curve)):1,r=i<t.minDistance?0:Math.min(i*t.bendRatio,t.maxBend)*s,o=Math.abs(r)>1e-4,a=o?(i*i/4+r*r)/(2*Math.abs(r)):1/0,l=o?Math.asin(i/2/a):0;return{settings:t,chord:e,chordLength:i,normal:[-e[1]/i,e[0]/i],radius:a,halfAngle:l,bend:r,length:o?a*l*2:i}}function jd(n,t){let e=bh(n);if(!e.halfAngle){let[a,l]=[e.chord[0]/e.chordLength,e.chord[1]/e.chordLength];return{point:[n.from[0]+a*t,n.from[1]+l*t],tangent:[a,l]}}let i=Math.sign(e.bend),s=[(n.from[0]+n.aim[0])/2,(n.from[1]+n.aim[1])/2],r=[s[0]+e.normal[0]*i*(Math.abs(e.bend)-e.radius),s[1]+e.normal[1]*i*(Math.abs(e.bend)-e.radius)],o=Math.atan2(n.from[1]-r[1],n.from[0]-r[0])-i*t/e.radius;return{point:[r[0]+e.radius*Math.cos(o),r[1]+e.radius*Math.sin(o)],tangent:[i*Math.sin(o),-i*Math.cos(o)]}}function wa(n,t=0){return jd(n,bh(n).length*t).tangent}function tf(n,t){let e=bh(n),{decel:i}=e.settings,s=Math.min(e.settings.maxSpeed*(n.power??1),Math.sqrt(e.settings.arriveSpeed**2+2*i*e.length)),r=s**2-2*i*e.length;n.dir=wa(n),n.targetT=r>=0?(s-Math.sqrt(r))/i:null;let o=[];for(let a=t;a<=Math.min(s/i,6.5);a+=t){let{point:l,tangent:c}=jd(n,s*a-.5*i*a*a);o.push([a,l[0],.11,l[1],Math.max(0,s-i*a),c[0],c[1]])}return o}var An=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Or=n=>typeof n=="number"&&Number.isFinite(n);function Sh(n){if(Array.isArray(n))return n.map(Sh);if(An(n)){let t={};for(let[e,i]of Object.entries(n))e.startsWith("_")||["__proto__","constructor","prototype"].includes(e)||i!==void 0&&typeof i!="function"&&(t[e]=Sh(i));return t}return n}function ji(n){if(!An(n))throw new TypeError("\u5173\u5361\u5FC5\u987B\u662F\u5BF9\u8C61");let t=Sh(n);for(let e of["title","match","minute","story","teach"])t[e]??="";t.start??=0,t.teams??={};for(let[e,i]of[["att","#c8102e"],["def","#2b4a90"],["gk","#ff9a3c"]])t.teams[e]={name:e==="att"?"\u8FDB\u653B\u961F":e==="def"?"\u9632\u5B88\u961F":"\u95E8\u5C06",shirt:i,shorts:i,num:"#ffffff",...t.teams[e]};if(Array.isArray(t.players))for(let e of t.players)An(e)&&Array.isArray(e.track)&&e.track.sort((i,s)=>i[0]-s[0]);return t}function ef(n){let t=[];if(!An(n))return["\u5173\u5361\u5FC5\u987B\u662F\u5BF9\u8C61"];let e=(r,o)=>{(!Or(r)||r<0||r>120)&&t.push(`${o}\u5FC5\u987B\u662F 0\u2013120 \u79D2\u7684\u6709\u9650\u6570\u5B57`)},i=(r,o)=>{(!Array.isArray(r)||r.length!==2||!r.every(Or)||Math.abs(r[0])>52.5||Math.abs(r[1])>34)&&t.push(`${o}\u5FC5\u987B\u4E3A\u7403\u573A\u5185\u7684 [x,z] \u5750\u6807\uFF08\xB152.5 / \xB134 \u7C73\uFF09`)};(typeof n.id!="string"||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/.test(n.id))&&t.push("\u5173\u5361 ID \u987B\u4E3A 1\u201380 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u77ED\u6A2A\u7EBF");for(let r of["title","match","minute","story","teach"])n[r]!==void 0&&typeof n[r]!="string"&&t.push(`${r}\u5FC5\u987B\u662F\u6587\u5B57`);if((typeof n.title!="string"||!n.title.trim())&&t.push("\u5173\u5361\u6807\u9898\u4E0D\u80FD\u4E3A\u7A7A"),e(n.start??0,"\u5F00\u59CB\u65F6\u95F4"),n.curveParams!==void 0)if(!An(n.curveParams))t.push("curveParams \u5FC5\u987B\u662F\u5BF9\u8C61");else{for(let r of Object.keys(n.curveParams))Fr.some(o=>o.key===r)||t.push(`\u672A\u77E5\u5F27\u7EBF\u7403\u53C2\u6570 ${r}`);for(let r of Fr){let o=n.curveParams[r.key];o!==void 0&&(!Or(o)||o<r.min||o>r.max)&&t.push(`${r.label}\u987B\u4E3A ${r.min}\u2013${r.max} \u7684\u6709\u9650\u6570\u5B57`)}}let s=new Map;if(!Array.isArray(n.players)||n.players.length<2||n.players.length>22)t.push("\u9700\u8981 2\u201322 \u540D\u7403\u5458\uFF08\u7B26\u5408 11 \u4EBA\u5236\u8DB3\u7403\u6BD4\u8D5B\u4E0A\u9650\uFF09");else{n.players.forEach((l,c)=>{let h=`\u7403\u5458 ${c+1}`;if(!An(l)){t.push(`${h}\u5FC5\u987B\u662F\u5BF9\u8C61`);return}if((typeof l.id!="string"||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/.test(l.id)||s.has(l.id))&&t.push(`${h} ID \u65E0\u6548\u6216\u91CD\u590D`),s.set(l.id,l),(typeof l.name!="string"||!l.name.trim())&&t.push(`${h}\u59D3\u540D\u4E0D\u80FD\u4E3A\u7A7A`),(!Number.isInteger(l.num)||l.num<0||l.num>99)&&t.push(`${h}\u53F7\u7801\u987B\u4E3A 0\u201399 \u7684\u6574\u6570`),["att","def","gk"].includes(l.role)||t.push(`${h}\u89D2\u8272\u987B\u4E3A att / def / gk`),!Array.isArray(l.track)||!l.track.length||l.track.length>500)t.push(`${h}\u9700\u8981 1\u2013500 \u4E2A\u5173\u952E\u5E27`);else{let u=new Set;l.track.forEach((d,f)=>{if(!Array.isArray(d)||d.length!==3){t.push(`${h}\u5173\u952E\u5E27 ${f+1}\u5FC5\u987B\u4E3A [t,x,z]`);return}e(d[0],`${h}\u5173\u952E\u5E27 ${f+1}\u65F6\u95F4`),i(d.slice(1),`${h}\u5173\u952E\u5E27 ${f+1}`),u.has(d[0])&&t.push(`${h}\u5173\u952E\u5E27\u65F6\u95F4\u91CD\u590D`),u.add(d[0])})}});let r=n.players.filter(l=>l?.role==="att").length,o=n.players.filter(l=>l?.role==="def").length,a=n.players.filter(l=>l?.role==="gk").length;(r<1||r>11)&&t.push("\u8FDB\u653B\u7403\u5458\u987B\u4E3A 1\u201311 \u4EBA"),(o<1||o>10)&&t.push("\u9632\u5B88\u5916\u573A\u7403\u5458\u987B\u4E3A 1\u201310 \u4EBA\uFF08\u542B\u95E8\u5C06\u5355\u65B9\u4E0D\u8D85\u8FC7 11 \u4EBA\uFF09"),a!==1&&t.push("\u9700\u8981\u4E14\u53EA\u80FD\u6709\u4E00\u540D\u95E8\u5C06")}if(!Array.isArray(n.beats)||!n.beats.length||n.beats.length>50)t.push("\u9700\u8981 1\u201350 \u4E2A\u8282\u62CD");else{let r=-1;n.beats.forEach((o,a)=>{let l=`\u8282\u62CD ${a+1}`;if(!An(o)||!An(o.real)){t.push(`${l}\u7F3A\u5C11 real \u51B3\u7B56`);return}if(s.get(o.holder)?.role!=="att"&&t.push(`${l}\u6301\u7403\u4EBA\u5FC5\u987B\u5F15\u7528\u8FDB\u653B\u7403\u5458 ID`),e(o.close,`${l}\u622A\u6B62\u65F6\u95F4`),e(o.real.t,`${l}\u51FA\u7403\u65F6\u95F4`),(o.real.t<(n.start??0)||o.real.t<=r||o.close<o.real.t)&&t.push(`${l}\u65F6\u95F4\u987B\u9012\u589E\u3001\u4E0D\u5F97\u65E9\u4E8E\u5F00\u59CB\u65F6\u95F4\uFF0C\u4E14 close \u2265 real.t`),r=o.real.t,["ground","loft","curve","shot"].includes(o.real.kind)||t.push(`${l}\u7C7B\u578B\u987B\u4E3A ground / loft / curve / shot`),o.real.curve!==void 0&&(o.real.kind!=="curve"||!Or(o.real.curve)||Math.abs(o.real.curve)>1)&&t.push(`${l}\u5F2F\u66F2\u91CF\u53EA\u7528\u4E8E curve\uFF0C\u987B\u4E3A -1\u20131 \u7684\u6709\u9650\u6570\u5B57`),o.real.kind==="shot"?(o.real.goalZ!==void 0?!Or(o.real.goalZ)||Math.abs(o.real.goalZ)>34:!["near","far"].includes(o.real.corner))&&t.push(`${l}\u5C04\u95E8\u9700\u8981 near / far \u89D2\u6216\u6709\u9650 goalZ`):i(o.real.aim,`${l}\u843D\u70B9`),o.tip!==void 0&&typeof o.tip!="string"&&t.push(`${l}\u63D0\u793A\u5FC5\u987B\u662F\u6587\u5B57`),o.lockKind!==void 0&&typeof o.lockKind!="boolean"&&t.push(`${l}\u7403\u79CD\u9501\u5FC5\u987B\u662F\u5E03\u5C14\u503C`),o.unaware!==void 0){let c=o.unaware;An(c)?(e(c.delay,`${l}\u80CC\u8EAB\u5EF6\u8FDF`),c.ids!=="all"&&(!Array.isArray(c.ids)||c.ids.some(h=>!s.has(h)||s.get(h).role==="att"))&&t.push(`${l}\u80CC\u8EAB\u540D\u5355\u987B\u4E3A all \u6216\u9632\u5B88\u65B9 ID \u6570\u7EC4`)):t.push(`${l}\u80CC\u8EAB\u8BBE\u7F6E\u5FC5\u987B\u662F\u5BF9\u8C61`)}})}if(n.teams!==void 0&&!An(n.teams))t.push("teams \u5FC5\u987B\u662F\u5BF9\u8C61");else for(let r of["att","def","gk"]){let o=n.teams?.[r];if(o!==void 0){if(!An(o)){t.push(`${r}\u961F\u670D\u5FC5\u987B\u662F\u5BF9\u8C61`);continue}o.name!==void 0&&typeof o.name!="string"&&t.push(`${r}\u961F\u540D\u5FC5\u987B\u662F\u6587\u5B57`);for(let a of["shirt","shorts","num"])o[a]!==void 0&&!/^#[0-9a-f]{6}$/i.test(o[a])&&t.push(`${r}.${a}\u987B\u4E3A\u516D\u4F4D HEX \u989C\u8272`)}}return t}var dn=n=>document.getElementById(n);function Eh(n){return[1,2,3].map(t=>t<=n?'<span class="on">\u2605</span>':'<span class="off">\u2605</span>').join("")}function nf(n,t,e,i,{replaySummary:s,onReplay:r,onClose:o}){let a=n.findIndex(c=>!t[c.id]),l=dn("levelList");l.replaceChildren(),n.forEach((c,h)=>{let u=a!==-1&&h>a,d=document.createElement("div");d.className="level-row";let f=document.createElement("button");f.className="level-play",f.disabled=u,e===h&&f.setAttribute("aria-current","true");let g=document.createElement("b");g.textContent=String(h+1).padStart(2,"0");let _=document.createElement("span");if(t[c.id]?_.innerHTML=Eh(t[c.id]):_.textContent=u?"\u672A\u89E3\u9501":"\u5F00\u8E22 \u203A",f.append(g,c.title,_),f.onclick=()=>i(h),d.append(f),!u&&s(c.id)){let x=document.createElement("button");x.className="level-replay",x.textContent="\u25B6 \u56DE\u653E",x.setAttribute("aria-label","\u56DE\u653E"+c.title),x.onclick=()=>r(h),d.append(x)}l.append(d)}),dn("closeMenu").onclick=o,a<0&&Th(l),dn("menu").querySelector(".menu-panel").scrollTop=0}function Th(n){let t=dn("gift");n.after(t),t.classList.remove("hidden"),dn("copyGift").textContent="\u590D\u5236",dn("copyNotice").textContent="\u8BD5\u73A9\u7801\u6682\u4E0D\u53EF\u5151\u6362"}dn("copyGift").onclick=async()=>{let n=dn("giftCode");dn("copyGift").textContent="\u590D\u5236";try{await navigator.clipboard.writeText(n.value)}catch{n.focus(),n.select(),n.setSelectionRange(0,n.value.length);try{if(!document.execCommand("copy"))throw new Error}catch{dn("copyNotice").textContent="\u8BF7\u957F\u6309\u4E0A\u65B9\u793C\u5305\u7801\uFF0C\u9009\u62E9\u300C\u590D\u5236\u300D";return}}dn("copyGift").textContent="\u5DF2\u590D\u5236",dn("copyNotice").textContent="\u8BD5\u73A9\u7801\u6682\u4E0D\u53EF\u5151\u6362"};var ot={HL:52.5,HW:34,GOAL_HW:3.66,GOAL_H:2.44,BOX_X:36,BOX_HW:20.16},rn={g:9.81,decel:3.25,arriveSpeed:7.35,maxPass:23.5,loftAngle:.56,shotSpeed:27,dt:1/60},Ae=rn.dt,Fe={att:{react:.12,speed:7,acc:10.5,reach:1.02,bonus:0},def:{react:.22,speed:6.35,acc:9.6,reach:1.15,bonus:.25},gk:{react:.17,speed:7,acc:24,reach:1.32,bonus:.35}},pe={receivePress:1.25,shotPress:1.7,tackle:1.12,tackleGrace:.28,markGap:2.15,containGap:2.25,holdWalk:1.65,maxCtrl:19.5,aerial:.32,tolT:.65,tolD:5.2,goalZTol:2.5,offsetDecay:1,endExtra:16,deadWait:3,meetSpeed:2.5,meetLead:.28},Et=Math.hypot;function wh(n){return n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Qt(n,t,e=[1,0]){let i=Et(n,t);return i>1e-6?[n/i,t/i]:[e[0],e[1]]}function of(n,t){return n>ot.BOX_X&&Math.abs(t)<ot.BOX_HW}function Br(n,t,e,i,s,r){let o=s-e,a=r-i,l=o*o+a*a;if(l<1e-6)return{u:0,d:Et(n-e,t-i),cx:e,cz:i};let c=ae(((n-e)*o+(t-i)*a)/l,0,1),h=e+o*c,u=i+a*c;return{u:c,d:Et(n-h,t-u),cx:h,cz:u}}function Wv(n){if(n.role!=="def")return n.role;if(["stealer","blocker","stopper","screener"].includes(n.trait))return n.trait;let t=`${n.id} ${n.name}`.toLowerCase(),e=n.track?.[0]?.[1]??35;return/press|pr|fw|抢|逼|追|锋/.test(t)?"stealer":/stop|pin|盯/.test(t)?"stopper":/cb|wb|rb|lb|中卫|后卫|翼卫|卫/.test(t)||e>=35.5?"blocker":"screener"}function Ah(n,t){let e=n.length;if(t<=n[0][0])return[n[0][1],n[0][2]];if(t>=n[e-1][0])return[n[e-1][1],n[e-1][2]];let i=0;for(;i<e-2&&t>n[i+1][0];)i++;let s=n[Math.max(0,i-1)],r=n[i],o=n[i+1],a=n[Math.min(e-1,i+2)],l=(t-r[0])/(o[0]-r[0]),c=l*l,h=c*l,u=(d,f,g,_)=>.5*(2*f+(-d+g)*l+(2*d-5*f+4*g-_)*c+(-d+3*f-3*g+_)*h);return[u(s[1],r[1],o[1],a[1]),u(s[2],r[2],o[2],a[2])]}var kr=60,Rh=16,Aa=new WeakMap;function qs(n,t){let e=Aa.get(n.track);if(!e){let o=kr*Rh+1;e=new Float32Array(o*2);for(let a=0;a<o;a++){let l=Ah(n.track,a/kr);e[2*a]=l[0],e[2*a+1]=l[1]}Aa.set(n.track,e)}if(t<=0)return[e[0],e[1]];let i=t*kr,s=Math.floor(i);if(s>=kr*Rh)return Ah(n.track,t);let r=i-s;return[e[2*s]+(e[2*s+2]-e[2*s])*r,e[2*s+1]+(e[2*s+3]-e[2*s+1])*r]}function Pa(n){if(n.kind==="curve")return tf(n,Ae);let{g:t,decel:e}=rn,[i,s]=n.from,r=n.aim[0]-i,o=n.aim[1]-s,a=Math.max(.01,Et(r,o));r/=a,o/=a;let l=n.power??1,c=[];if(n.kind==="ground"){let h=rn.maxPass*l,u=Math.min(h,Math.sqrt(rn.arriveSpeed**2+2*e*a)),d=u/e;for(let f=Ae;f<=Math.min(d,6.5);f+=Ae){let g=u*f-.5*e*f*f;c.push([f,i+r*g,.11,s+o*g,Math.max(0,u-e*f)])}}else if(n.kind==="loft"){let h=rn.loftAngle,u=l<.85?14.2:24,d=Math.min(u,Math.sqrt(a*t/Math.sin(2*h))*Math.min(1,l+.08)),f=d*Math.cos(h),g=d*Math.sin(h),_=2*g/t,x=f*_,m=f*.4,b=m/e;for(let w=Ae;w<=6.5;w+=Ae)if(w<=_){let v=f*w;c.push([w,i+r*v,Math.max(.11,g*w-.5*t*w*w),s+o*v,f])}else{let v=w-_;if(v>b)break;let L=x+m*v-.5*e*v*v;c.push([w,i+r*L,.11,s+o*L,Math.max(0,m-e*v)])}n.landT=_}else{let h=rn.shotSpeed*l;for(let u=Ae;u<=2.8;u+=Ae){let d=h*u-.85*u*u;c.push([u,i+r*d,.35,s+o*d,Math.max(4,h-1.7*u)])}}return n.dir=[r,o],c}function af(n,t,e,i=null,s){if(!e&&i!==null)return lf(n,{kind:"curve",aim:t,curve:i},s);if(t[0]>ot.HL-3&&Math.abs(t[1])<10&&!e){let o=t[0]-n[0],a=t[1]-n[1];return{kind:"shot",from:n,aim:[n[0]+o*3,n[1]+a*3],goalZ:o>0?n[1]+a*(ot.HL-n[0])/o:99}}return{kind:e?"loft":"ground",from:n,aim:t}}function Xv(n,t){let e=ot.HL-n[0],i=t-n[1];return{kind:"shot",from:n,aim:[n[0]+e*3,n[1]+i*3],goalZ:t}}function Yv(n,t){let e=n>=0?1:-1;return(t==="near"?e:-e)*3.15}function lf(n,t,e){return t.kind==="shot"?Xv(n,t.goalZ!==void 0?t.goalZ:Yv(n[1],t.corner)):t.kind==="curve"?Math.hypot(t.aim[0]-n[0],t.aim[1]-n[1])<Mh(e).minDistance?{kind:"ground",from:n,aim:t.aim}:{kind:"curve",from:n,aim:t.aim,curve:t.curve??1,curveParams:e}:{kind:t.kind==="loft"?"loft":"ground",from:n,aim:t.aim}}function La(n){return n.kind==="shot"?{kind:"shot",goalZ:n.goalZ}:n.kind==="curve"?{kind:"curve",aim:n.aim,curve:n.curve??1}:{kind:n.kind,aim:n.aim}}function qv(n){let t=n[0]-ot.HL,e=n[1],i=Math.max(.01,Et(t,e)),s=Math.min(2.2,.12*i);return[ot.HL+t/i*s,ae(e/i*s+e*.04,-2.25,2.25)]}function ie(n,t){return n.pl[n.idx[t]]}function cf(n,t){if(t.role==="att")return!1;if(n.holder&&n.beat>=0){let e=n.level.beats[n.beat];if(e?.unaware&&e.holder===n.holder)return e.unaware.ids==="all"||e.unaware.ids.includes(t.id)}return n.flight?.unaware&&n.t<n.flight.unaware.until?n.flight.unaware.ids==="all"||n.flight.unaware.ids.includes(t.id):!1}function zr(n,t,e=2.45){let i=ot.HL-t.pos[0],s=-t.pos[1]*.5,[r,o]=Qt(i,s),a=null,l=e;for(let c of n.pl){if(c.role!=="def")continue;let h=c.pos[0]-t.pos[0],u=c.pos[1]-t.pos[1],d=Et(h,u);if(d>=l||d<1e-5)continue;(h*r+u*o)/d>.42&&(l=d,a=c)}return a?{s:a,d:l}:null}function $v(n){let t=ie(n,n.holder),e=t?t.pos:[30,0];for(let i of n.pl){let s=qs(i.p,Math.min(n.t+.15,i.p.track.at(-1)[0])),r=(s[0]-i.pos[0])/.15,o=(s[1]-i.pos[1])/.15,a=Et(r,o);if(cf(n,i)){i.head=[1,0],i.stance="normal";continue}if(i.role==="att")if(a>1.2)i.head=[r/a,o/a],i.stance=a>4.2?"sprint":"normal";else if(i===t){let l=r<=.5?zr(n,i,2.45):null;l?(i.head=Qt(i.pos[0]-l.s.pos[0],i.pos[1]-l.s.pos[1],[-1,0]),i.stance="shield"):(i.head=Qt(ot.HL-i.pos[0],-i.pos[1]*.25),i.stance="normal")}else zr(n,i,2.3)?(i.head=Qt(e[0]-i.pos[0],e[1]-i.pos[1],[-1,0]),i.stance="shield"):(i.head=Qt((e[0]-i.pos[0])*.55+7,(e[1]-i.pos[1])*.55),i.stance="normal");else if(i.role==="gk")i.head=Qt(e[0]-i.pos[0],e[1]-i.pos[1],[-1,0]),i.stance="jockey";else if(a>=4)i.head=[r/a,o/a],i.stance="sprint";else if(i.pos[0]>=36&&r>=-1){let l=Qt(e[0]-i.pos[0],e[1]-i.pos[1],[-1,0]),c=i.pos[1]>=e[1]?-.75:.75;i.head=Qt(l[0]*.78+.12*.22,l[1]*.78+c*.22,l),i.stance="jockey"}else i.head=Qt(e[0]-i.pos[0],e[1]-i.pos[1],[-1,0]),i.stance="jockey"}}function Zv(n,t){let e=Et(t.vel[0],t.vel[1]),i=n.holder?ie(n,n.holder).pos:n.ball,s=t.head;if(cf(n,t))s=[1,0],t.stance="normal";else if(t.role==="gk")t.stance=e>4.5?"sprint":"jockey",s=Qt(n.ball[0]-t.pos[0],n.ball[1]-t.pos[1],[-1,0]);else if(t.role==="def"){let h=null;if(t.mode==="ai"&&n.t>=t.react&&(t.beh?.type==="go"&&t.beh.pt&&Et(t.beh.pt[0]-t.pos[0],t.beh.pt[1]-t.pos[1])>1||t.beh?.type==="press"&&!n.holder&&t.home[0]>=35&&t.beh.pt&&t.beh.pt[0]>=41.5&&Math.abs(t.beh.pt[1])<=15.5&&t.beh.pt[0]>t.pos[0]+2.2)&&(h=t.beh.pt),h)t.stance="sprint",s=Qt(h[0]-t.pos[0],h[1]-t.pos[1],t.head);else if(e>=4.2)t.stance="sprint",s=[t.vel[0]/e,t.vel[1]/e];else if(t.beh?.type==="mark"){let u=ie(n,t.beh.id);t.stance="jockey";let d=Qt(i[0]-t.pos[0],i[1]-t.pos[1],[-1,0]),f=u?Qt(u.pos[0]-t.pos[0],u.pos[1]-t.pos[1],d):d;s=Qt(d[0]*.65+f[0]*.35,d[1]*.65+f[1]*.35,d)}else t.stance="jockey",s=Qt(i[0]-t.pos[0],i[1]-t.pos[1],[-1,0])}else{let h=t.mode==="ai"&&(t.beh?.type==="go"||t.beh?.type==="pass_move")&&n.t>=t.react?t.beh.pt:null;if(t.id===n.holder){let u=zr(n,t,2.45);u&&t.head[0]<.35?(t.stance="shield",s=Qt(t.pos[0]-u.s.pos[0],t.pos[1]-u.s.pos[1],t.head)):(t.stance=e>3.8?"sprint":"normal",s=e>1?[t.vel[0]/e,t.vel[1]/e]:Qt(ot.HL-t.pos[0],-t.pos[1]*.3,[1,0]))}else h&&Et(h[0]-t.pos[0],h[1]-t.pos[1])>.8?(t.stance=e>4?"sprint":"normal",s=Qt(h[0]-t.pos[0],h[1]-t.pos[1],t.head)):e>1.25?(t.stance=e>4.2?"sprint":"normal",s=[t.vel[0]/e,t.vel[1]/e]):(t.stance="normal",s=Qt((i[0]-t.pos[0])*.6+6.5,(i[1]-t.pos[1])*.6,[1,0]))}let r=Math.atan2(t.head[1],t.head[0]),o=Math.atan2(s[1],s[0]),a=o-r;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;let l=(e>4.8?4.4:e>2.2?5.2:5.8)*Ae,c=Math.abs(a)<=l?o:r+Math.sign(a)*l;t.head=[Math.cos(c),Math.sin(c)]}function Zs(n,t={}){let e=n.start||0,i={},s=n.players.map((o,a)=>{i[o.id]=a;let l=Ah(o.track,e);return{id:o.id,role:o.role,trait:Wv(o),home:[l[0],l[1]],p:o,mode:"script",off:null,pos:[l[0],l[1]],vel:[0,0],head:[o.role==="att"?1:-1,0],stance:o.role==="att"?"normal":"jockey",beh:null,react:0}}),r={level:n,t:e,pl:s,idx:i,onScript:!0,force:!!t.force,beat:0,holder:n.beats[0].holder,tRecv:e,ball:[0,0],ballY:.11,flight:null,result:null,kicks:[],offAt:null,limit:Math.max(22,n.beats[n.beats.length-1].close+pe.endExtra)};for(let o of s)hf(o,e);return $v(r),Ph(r),r}function Ci(n){let t=structuredClone(n),e=n.level&&n.level.players,i=t.level&&t.level.players;if(e&&i)for(let s=0;s<e.length&&s<i.length;s++){let r=e[s]&&e[s].track,o=i[s]&&i[s].track;if(!r||!o)continue;let a=Aa.get(r);a&&a.length===(kr*Rh+1)*2&&Aa.set(o,a)}return n.level&&t.level&&n.level.beats&&n.level.beats.length&&Ch.set(t.level,gf(n.level)),t}function Ra(n,t){if(n.ramp){let i=wh((t-n.t0)/n.dur);return[n.sx+(n.dx-n.sx)*i,n.sz+(n.dz-n.sz)*i]}let e=wh(1-(t-n.t0)/pe.offsetDecay);return[n.dx*e,n.dz*e]}function hf(n,t){let e=qs(n.p,t),i=qs(n.p,t-Ae),s=[0,0],r=[0,0];n.off&&(s=Ra(n.off,t),r=Ra(n.off,t-Ae),!n.off.ramp&&t-n.off.t0>pe.offsetDecay+Ae&&(n.off=null)),n.pos=[e[0]+s[0],e[1]+s[1]],n.vel=[(e[0]+s[0]-i[0]-r[0])/Ae,(e[1]+s[1]-i[1]-r[1])/Ae]}function si(n,t,e,i){let s=t.mode==="ai";t.mode="ai",t.off=null,t.beh=e,s||(t.react=n.t+i)}function sf(n,t){if(t.role!=="att")return;let e=qs(t.p,n.t);t.off={dx:t.pos[0]-e[0],dz:t.pos[1]-e[1],t0:n.t},t.mode="script",t.beh=null}function $s(n,t,e){let i=null,s=1/0;for(let r of n.pl){if(r.role!=="def"||r===e)continue;let o=Et(r.pos[0]-t[0],r.pos[1]-t[1]);o<s&&(s=o,i=r)}return{s:i,d:s}}function Hr(n){let t=-1/0,e=-1/0;for(let i of n.pl){if(i.role==="att")continue;let s=i.pos[0];s>=t?(e=t,t=s):s>e&&(e=s)}return e>-1/0?e:0}function Jv(n,t){let e=n.holder?ie(n,n.holder).pos:n.flight?.focus||n.ball,i=Hr(n);if(t.pos[0]>Math.max(e[0],i)+.15)return{tgt:[Math.max(e[0]-1,i-1.3),ae(t.home[1]*.7+t.pos[1]*.3,-29,29)],spd:Fe.att.speed*.78};let s=t.home[0]>=31.5||t.pos[0]>=e[0]+3.5;if(s&&n.holder&&Et(t.pos[0]-e[0],t.pos[1]-e[1])<28){let a=Math.min(ot.HL-5.5,Math.max(t.pos[0]+5.5,i+1.5)),l=ae(t.pos[1]*.8+(e[1]>0?-2:2),-24,24),c=$s(n,[a,l]),h=zr(n,ie(n,n.holder),2.1);if(c.d>4.8&&!h&&t.pos[0]<=i-.1)return{tgt:[Math.min(46.5,i+4.2),l],spd:Fe.att.speed*.96}}let r=s?ae(Math.min(i-.9,Math.max(e[0]+5.5,t.home[0])),18,45.5):ae(e[0]+ae(t.home[0]-28,-6.5,5.5),14,41.5),o=ae(t.home[1]*.72+e[1]*.22,-29,29);Et(r-e[0],o-e[1])<7.5&&(o=ae(o+(o>=e[1]?4.5:-4.5),-29,29));for(let a of n.pl){if(a.role!=="def")continue;let l=Br(a.pos[0],a.pos[1],e[0],e[1],r,o);if(l.u>.12&&l.u<.88&&l.d<2.2){let c=o-a.pos[1]>=0?1:-1;o=ae(o+c*3.4,-29,29);break}}return{tgt:[r,o],spd:Fe.att.speed*.68}}function uf(n,t){let e=Fe[t.role],i=t.beh||{type:"stop"},s=t.pos,r=0,o=!1;switch(i.type){case"go":s=i.pt,r=e.speed;break;case"press":{let a=n.holder?ie(n,n.holder):null;if(a){let l=ot.HL-a.pos[0],c=ae(a.pos[1]*.15,-2.5,2.5)-a.pos[1],h=Et(l,c)||1,u=Math.max(0,n.t-n.tRecv),d=t.trait==="stealer"?.38:.62,f=t.trait==="stealer"?.75:1.05,g=wh((u-d)/f),x=(t.trait==="stealer"?pe.containGap-.2:pe.containGap)*(1-g)+.5*g;s=[a.pos[0]+l/h*x,a.pos[1]+c/h*x],o=Et(s[0]-t.pos[0],s[1]-t.pos[1])<3.4&&g<.7,r=e.speed}else{s=i.pt||t.pos;let l=t.home[0]>=35&&s[0]>=41.5&&Math.abs(s[1])<=15.5&&s[0]>t.pos[0]+2.2;o=!l&&Et(s[0]-t.pos[0],s[1]-t.pos[1])<4.5,r=l?e.speed*.96:e.speed*.85}break}case"block":{let a=n.holder?ie(n,n.holder).pos:n.ball,l=ot.HL-a[0],c=-a[1],h=Et(l,c)||1,u=ae(h*.28,2.5,5.2);s=[a[0]+l/h*u,a[1]+c/h*u],r=e.speed*.88,o=Et(s[0]-t.pos[0],s[1]-t.pos[1])<4.5;break}case"mark":{let a=ie(n,i.id);if(a){let l=n.holder?ie(n,n.holder).pos:n.flight?.focus||n.ball,c=Hr(n),h=a.pos[0]+a.vel[0]*.28,u=a.pos[1]+a.vel[1]*.28,d=ot.HL-h,f=-u,g=Et(d,f)||1,_=l[0]-h,x=l[1]-u,m=Et(_,x)||1,b=Qt(d/g*.82+_/m*.18,f/g*.82+x/m*.18,[1,0]),w=t.trait==="stopper"||h>39?1.75:pe.markGap,v=h+b[0]*w,L=u+b[1]*w;a.pos[0]>Math.max(l[0],c)+.35&&(v=Math.min(v,Math.max(t.pos[0],c))),s=[v,L],o=Et(v-t.pos[0],L-t.pos[1])<3.4&&Et(a.vel[0],a.vel[1])<4.2}r=e.speed;break}case"screen":{let a=n.holder?ie(n,n.holder).pos:n.flight?.focus||n.ball,l=i.id?ie(n,i.id):null;if(l){let c=ae((i.home[0]-a[0])/Math.max(4,l.pos[0]-a[0]),.32,.68),h=a[0]+(l.pos[0]-a[0])*c,u=a[1]+(l.pos[1]-a[1])*c;s=[ae(h,a[0]+2.8,ot.HL-5),ae(u*.75+i.home[1]*.25,-28,28)]}else s=[ae(Math.max(a[0]+4.5,i.home[0]),16,ot.HL-5),i.home[1]*.7+a[1]*.3];r=e.speed*.82,o=!0;break}case"cover":{let a=n.holder?ie(n,n.holder).pos:n.flight?.focus||n.ball,l=ae((a[1]-i.home[1])*.22,-5.5,5.5);s=[i.home[0]>=35?ae(Math.max(i.home[0],a[0]+4.5),34,ot.HL-3.2):ae(Math.max(i.home[0]-1.5,a[0]+3.2),16,ot.HL-5.5),ae(i.home[1]+l,-29,29)],r=e.speed*.76,o=Et(s[0]-t.pos[0],s[1]-t.pos[1])<4;break}case"gk":s=qv(n.ball),r=5.6,o=!0;break;case"hold":{let a=$s(n,t.pos),l=ot.HL-6-t.pos[0],c=-t.pos[1]*.35;a.s&&a.d<3.6&&(l+=(t.pos[0]-a.s.pos[0])*1.8,c+=(t.pos[1]-a.s.pos[1])*2.2);let[h,u]=Qt(l,c,[1,0]);s=[ae(t.pos[0]+h*5,-48,49.5),ae(t.pos[1]+u*5,-30,30)],r=pe.holdWalk;break}case"pass_move":{if(n.t>=i.until)return t.beh={type:"att_auto"},uf(n,t);s=i.pt,r=e.speed*.84;break}case"att_auto":{let a=Jv(n,t);s=a.tgt,r=a.spd;break}default:s=t.pos,r=0}if(n.t>=t.react){let a=s[0]-t.pos[0],l=s[1]-t.pos[1],c=Et(a,l),h=c<.05?0:Math.min(r,c*3.1),u=e.acc*Ae;if(c>.05&&t.role!=="gk"){let _=a/c,x=l/c,m=t.head[0]*_+t.head[1]*x,b=t.vel[0]*_+t.vel[1]*x,w;o?w=m>=.45?.95:m>=-.3?.76:.52:w=m>=.5?1:m>=-.2?.75:.38,h*=w,b<-.6?u=e.acc*.92*Ae:u=e.acc*(.52+.48*ae((m+.4)/1.4,0,1))*Ae}let d=(c>.05?a/c*h:0)-t.vel[0],f=(c>.05?l/c*h:0)-t.vel[1],g=Et(d,f);g>u&&(d*=u/g,f*=u/g),t.vel=[t.vel[0]+d,t.vel[1]+f]}t.pos=[t.pos[0]+t.vel[0]*Ae,t.pos[1]+t.vel[1]*Ae]}function Ca(n,t=!0){let e=n.pl.filter(h=>h.role==="def"&&h.mode==="ai"&&h.beh?.type==="go"&&h.beh.flightT===n.flight?.t0),i=n.pl.filter(h=>h.role==="def"&&(t||h.mode==="ai")&&!e.includes(h)),s=n.holder?ie(n,n.holder).pos:n.flight&&n.flight.focus||null,r=n.holder||n.flight&&n.flight.recvId,o=s?ae(s[1]*.3,-9.5,9.5):0,a=new Map;if(s){let h=null,u=1/0;for(let d of i){let f=Et(d.pos[0]-s[0],d.pos[1]-s[1]);if(f>=23)continue;let g=d.trait==="stealer"?-1.4:d.trait==="blocker"&&Math.abs(d.home[1])<8&&s[0]<33?1.8:0;f+g<u&&(u=f+g,h=d)}if(h&&(n.holder||!e.length))if(n.holder)a.set(h,{type:"press"});else{let d=ot.HL-s[0],f=ae(s[1]*.15,-2.5,2.5)-s[1],g=Et(d,f)||1;a.set(h,{type:"press",pt:[s[0]+d/g*(pe.containGap+.35),s[1]+f/g*(pe.containGap+.35)]})}}let l=n.pl.filter(h=>h.role==="att"&&h.id!==r&&(!s||h.pos[0]>=s[0]-3.5)).sort((h,u)=>Et(ot.HL-h.pos[0],h.pos[1])-Et(ot.HL-u.pos[0],u.pos[1]));for(let h of l){let u=null,d=11.2;for(let f of i){if(a.has(f))continue;let g=f.home[1]*.8+o*.5;if(Math.abs(g-h.pos[1])>16.5)continue;let _=Et(f.pos[0]-h.pos[0],f.pos[1]-h.pos[1]);_<d&&(d=_,u=f)}u&&a.set(u,{type:"mark",id:h.id})}if(s&&n.holder&&s[0]>=31&&Math.abs(s[1])<=17&&![...a.entries()].some(([u])=>{let d=Br(u.pos[0],u.pos[1],s[0],s[1],ot.HL,0);return d.u>.08&&d.u<.85&&d.d<2.6})){let u=null,d=7.5;for(let f of i){if(a.has(f)||f.home[0]<s[0]-1)continue;let g=Br(f.pos[0],f.pos[1],s[0],s[1],ot.HL,0);g.u>.1&&g.u<.85&&g.d<d&&(d=g.d,u=f)}u&&a.set(u,{type:"block"})}for(let h of i){if(a.has(h))continue;let u=h.home||h.pos.slice();if(s&&(h.trait==="screener"||h.trait==="stealer")&&u[0]<35.5){let d=null,f=10.5;for(let g of n.pl){if(g.role!=="att"||g.id===r||g.pos[0]<=s[0]+3)continue;let _=Br(u[0],u[1]+o*.5,s[0],s[1],g.pos[0],g.pos[1]);_.u>.18&&_.u<.82&&_.d<f&&(f=_.d,d=g)}if(d){a.set(h,{type:"screen",id:d.id,home:u.slice()});continue}}a.set(h,{type:"cover",home:u.slice()})}for(let[h,u]of a){let d=h.mode==="ai"?h.beh:null;d&&d.type===u.type&&d.id===u.id&&u.type!=="go"||si(n,h,u,Fe.def.react*.85)}let c=n.pl.find(h=>h.role==="gk");c&&(t||c.mode==="ai")&&!(c.mode==="ai"&&c.beh?.type==="go"&&c.beh.flightT===n.flight?.t0)&&si(n,c,{type:"gk"},Fe.gk.react)}function Ih(n){if(n.onScript&&(n.onScript=!1,n.beat=-1,n.offAt=n.t,n.holder)){let t=ie(n,n.holder);si(n,t,{type:"hold"},0)}}function Ph(n){let t=ie(n,n.holder);n.ball=[t.pos[0]+t.head[0]*.65,t.pos[1]+t.head[1]*.65],n.ballY=.11}function Ze(n,t){t.t=n.t,n.result=t,n.holder=null}function ts(n,t,e,i,s){return{at:n.pos.slice(),to:t.slice(),dist:e,reach:i,kind:s}}function We(n){if(n.t+=Ae,!n.result&&n.holder&&n.onScript){let t=n.level.beats[n.beat];(!t||n.t>t.close)&&(Ih(n),Ca(n))}if(!n.onScript&&n.offAt!==null&&!n.result){let t=Hr(n);for(let e of n.pl)if(!(e.role!=="att"||e.id===n.holder||e.id===n.flight?.recvId)&&e.mode==="script"){let i=e.p.track.at(-1)[0];(n.t>=i-.15||n.holder&&e.pos[0]>t+.5&&n.t>n.offAt+.6)&&si(n,e,{type:"att_auto"},.1)}}if(n.flight&&!n.result){let t=Ia(n.flight,n.t-n.flight.t0),e=!1;for(let i of n.pl)i.role==="def"&&i.mode==="ai"&&i.beh?.type==="go"&&i.beh.flightT===n.flight.t0&&i.beh.pt&&(n.ball[0]-i.beh.pt[0])*t[0]+(n.ball[1]-i.beh.pt[1])*t[1]>1.4&&(i.beh={type:"cover",home:i.home.slice()},e=!0);e&&Ca(n,!1)}for(let t of n.pl)t.mode==="script"?hf(t,n.t):uf(n,t),Zv(n,t);n.result||(n.holder?Kv(n):n.flight&&Qv(n))}function Kv(n){let t=ie(n,n.holder);if(Ph(n),n.t-n.tRecv>pe.tackleGrace){let e=$s(n,t.pos);if(e.s){let[i,s]=Qt(t.pos[0]-e.s.pos[0],t.pos[1]-e.s.pos[1]),r=e.s.head[0]*i+e.s.head[1]*s,o=t.head[0]*i+t.head[1]*s>.35,a=pe.tackle;if(e.s.trait==="stealer"&&r>.5&&!o&&(a+=.14),r<-.2&&(a*=.72),e.d<a)return Ze(n,{type:"late",by:e.s.p,point:t.pos.slice(),gap:ts(e.s,t.pos,e.d,a,"press")})}}if(n.t>n.limit){let e=$s(n,t.pos);return Ze(n,{type:"late",timeout:!0,by:e.s?.p||null,point:t.pos.slice()})}}function df(n,t){if(!n.length)return null;let e=n[n.length-1];if(t>=e[0])return[e[1],e[2],e[3],t>e[0]+1e-6?0:e[4],...e.slice(5)];let i=Math.min(n.length-1,Math.max(0,Math.round(t/Ae)-1)),s=n[i];return[s[1],s[2],s[3],s[4],...s.slice(5)]}function Ia(n,t){let e=df(n.path,t);return e?.length>4?e.slice(4,6):n.kick.dir||[1,0]}function Da(n,t,e,i=0){let s=Fe[n.role],r=t-n.pos[0],o=e-n.pos[1],a=Et(r,o);if(a<1e-4)return .08+i;let l=r/a,c=o/a,h=n.head[0]*l+n.head[1]*c,u=n.vel[0]*l+n.vel[1]*c,d;return n.role==="gk"?d=s.react:h>=.45?d=n.trait==="screener"||n.trait==="blocker"?.16:.18:h>=-.25?d=.24:d=.39,u<-1.1&&(d+=Math.min(.24,(-u-1.1)*.055)),d+i}function ff(n,t,e,i,s,r){if(n.role!=="def"||s<.025)return 0;let o=t-n.pos[0],a=i-n.pos[1],l=Et(o,a),c=n.trait==="blocker"?r.kind==="shot"?.78:.58:r.kind==="shot"?.7:.54;if(l<=c&&e<=1.65)return c;let h=r.kind==="shot"?.065:.17;if(s<h||e>1.35)return 0;let u=l>1e-4?o/l:1,d=l>1e-4?a/l:0,f=n.head[0]*u+n.head[1]*d,g=n.vel[0]*u+n.vel[1]*d;if(f<-.2||g<-2)return c*.85;let _=n.trait==="blocker"?r.kind==="shot"?1.48:1.26:n.trait==="screener"?1.22:r.kind==="shot"?1.28:1.14,x=r.kind==="shot"?ae((s-.06)/.12,0,1):ae((s-.16)/.14,0,1);return c+(_-c)*x*(f>=.35?1:.82)}function Qv(n){let t=n.flight,e=n.t-t.t0,i=df(t.path,e);if(!i)return Ze(n,{type:"dead",point:n.ball.slice()});let[s,r,o,a]=i,l=t.prev;if(s>=ot.HL&&l[0]<ot.HL){let g=(ot.HL-l[0])/(s-l[0]||1e-6),_=l[1]+(o-l[1])*g;return Math.abs(_)<ot.GOAL_HW-.12&&r<ot.GOAL_H?Ze(n,{type:"goal",point:[ot.HL,_],goalZ:_}):Ze(n,{type:t.kick.kind==="shot"||Math.abs(_)<12?"wide":"out",point:[ot.HL,_]})}if(Math.abs(o)>ot.HW||s<-ot.HL||s>ot.HL+.5)return Ze(n,{type:"out",point:[s,o]});t.prev=[s,o],n.ball=[s,o],n.ballY=r;let c=Ia(t,e),h=null,u=1/0,d=0,f=0;for(let g of n.pl){if(g.id===t.kicker&&e<1||t.unaware&&n.t<t.unaware.until&&g.role!=="att"&&(t.unaware.ids==="all"||t.unaware.ids.includes(g.id)))continue;let x=Fe[g.role],m=g.role==="gk"&&of(s,o)?2.6:2;if(r>m)continue;let b=s-g.pos[0],w=o-g.pos[1],v=Et(b,w),L=v>1e-4?b/v:1,R=v>1e-4?w/v:0,C=g.head[0]*L+g.head[1]*R,E=0;if(g.role==="att"){if(e<x.react||Et(c[0]*a-g.vel[0],c[1]*a-g.vel[1])>pe.maxCtrl)continue;E=C>=-.25?x.reach:x.reach*.72}else if(g.role==="gk"){let y=x.react+(g.vel[1]*w<-.35&&Math.abs(g.vel[1])>1.2?.09:0);if(e<y&&!(v<=.65&&r<=1.85))continue;E=x.reach}else{let y=ff(g,s,r,o,e,t.kick),I=Da(g,s,o,0),k=e>=I?C>=.35?x.reach+(g.trait==="stealer"?.1:.04):C>=-.25?x.reach*.92:.58:0;E=Math.max(y,k)}if(v>E||E<=0)continue;let M=v-E-x.bonus;g.role!=="att"&&t.kick.kind==="loft"&&e<(t.kick.landT||0)+.25&&(M-=pe.aerial),M<u&&(u=M,h=g,d=v,f=E)}if(h)return ty(n,h,[s,o],d,f);e>t.endS+pe.deadWait&&Ze(n,{type:"dead",point:[s,o]})}function jv(n,t){let e=n.flight.snap;if(e.corner)return!1;let i=e.x[t.id];return i>0&&i>e.fromX+.3&&i>e.second+.3}function ty(n,t,e,i,s){let r=n.flight;if(t.role==="gk")return Ze(n,{type:r.kick.kind==="shot"?"save":"claim",by:t.p,point:e,gap:ts(t,e,i,s,"ball")});if(t.role==="def")return Ze(n,{type:r.kick.kind==="shot"?"block":"intercept",by:t.p,point:e,gap:ts(t,e,i,s,"ball")});if(jv(n,t))return Ze(n,{type:"offside",by:t.p,point:e});let o=$s(n,t.pos);if(o.s){let h=r.kick.kind==="curve"?Ia(r,n.t-r.t0).map(g=>-g):Qt(r.kick.from[0]-t.pos[0],r.kick.from[1]-t.pos[1],[-1,0]),u=Qt(o.s.pos[0]-t.pos[0],o.s.pos[1]-t.pos[1],[1,0]),d=u[0]*h[0]+u[1]*h[1];if(r.kick.kind==="loft"&&o.d<1.8)return Ze(n,{type:"intercept",by:o.s.p,point:e,gap:ts(o.s,t.pos,o.d,1.8,"aerial")});let f=d>.25?o.s.trait==="stealer"?1.5:1.35:1.12;if(o.d<f)return Ze(n,{type:"tackled",by:o.s.p,receiver:t.p,point:e,gap:ts(o.s,t.pos,o.d,f,"press")})}let a=r.kick.kind==="curve"?Ia(r,n.t-r.t0).map(h=>-h):Qt(r.kick.from[0]-t.pos[0],r.kick.from[1]-t.pos[1],[-1,0]),l=zr(n,t,r.kick.kind==="loft"?2.65:2.4);if(r.kick.kind==="loft"&&l)t.vel=[t.vel[0]*.25,t.vel[1]*.25],t.head=a,t.stance="shield";else{let h=Et(t.vel[0],t.vel[1]);if(h>=2.2)t.head=[t.vel[0]/h,t.vel[1]/h],t.stance=h>4?"sprint":"normal";else if(l&&l.d<1.85)t.head=a,t.stance="shield";else if(l){let u=Qt(ot.HL-t.pos[0],-t.pos[1]*.25,[1,0]);t.head=Qt(u[0]*.45+a[0]*.55,u[1]*.45+a[1]*.55,a),t.stance="normal"}else{let u=Qt(ot.HL-t.pos[0],-t.pos[1]*.25,[1,0]);t.head=Qt(u[0]*.72+a[0]*.28,u[1]*.72+a[1]*.28,u),t.stance="normal"}}n.flight=null,n.holder=t.id,n.tRecv=n.t;let c=n.level.beats[n.beat+1];if(n.onScript&&r.onScript&&c&&c.holder===t.id){n.beat+=1;for(let h of n.pl)h.role==="att"&&(h.mode==="ai"||h.off&&h.off.ramp)&&sf(n,h)}else{n.onScript&&Ih(n);for(let h of n.pl)h.role!=="att"||h===t||(h.off?.ramp?sf(n,h):h.mode==="ai"&&h.beh?.type==="go"&&si(n,h,{type:"att_auto"},.12));si(n,t,{type:"hold"},0)}Ca(n),Ph(n)}function pf(n,t){let e=qs(n.p,t);if(!n.off)return e;let i=Ra(n.off,t);return[e[0]+i[0],e[1]+i[1]]}function mf(n,t,e,i,s,r,o,a){let l=Fe[t.role];if(t.role==="def"&&o===0){let E=ff(t,i,s,r,e,a);if(E>0&&Et(t.pos[0]-i,t.pos[1]-r)<=E)return 1}if(t.role==="att"){let E=l.react+(o||0);if(e<=E)return 0;let M=l.speed*.92;if(t.mode==="script"){let W=pf(t,n.t+e),j=Et(W[0]-i,W[1]-r);if(j<=l.reach*.92)return 2;if(j-l.reach<=(e-E)*M*.52)return 1}let y=i-t.pos[0],I=r-t.pos[1],k=Et(y,I),O=k>.1?(t.head[0]*y+t.head[1]*I)/k:1,G=O<-.25?.22:O<.3?.07:0,Z=M*(O<-.25?.82:1);return E+G+Math.max(0,k-l.reach)/Z<=e?1:0}let c=t.role==="gk"?l.react+(o||0)+(t.vel[1]*(r-t.pos[1])<-.35&&Math.abs(t.vel[1])>1.2?.09:0):Da(t,i,r,o||0);if(e<c)return 0;let h=e-c,u=Math.min(c,e),d=t.pos[0]+t.vel[0]*u,f=t.pos[1]+t.vel[1]*u,g=i-d,_=r-f,x=Et(g,_);if(t.role==="def"&&a&&a.kind!=="shot"&&x>.8)for(let E of n.pl){if(E.role!=="att"||Et(E.pos[0]-i,E.pos[1]-r)>3.2)continue;let M=Br(E.pos[0],E.pos[1],d,f,i,r);if(M.u>.08&&M.u<.94&&M.d<1.05){x+=(1.12-M.d)*1.35;break}}let m=x>.05?(t.head[0]*g+t.head[1]*_)/Et(g,_):1,b=l.speed*(t.role==="gk"?.94:m<-.25?.84:.93),w=x>.05?(t.vel[0]*g+t.vel[1]*_)/x:0,v=l.acc*.9,L=Math.min(h,Math.max(0,(b-w)/v)),R=w*L+.5*v*L*L+b*(h-L),C=t.role==="gk"?l.reach:l.reach+(t.trait==="stealer"?.08:0);return x-C<=R?1:0}function ey(n,t,e,i,s){let r=Fe[t.role];for(let o of e){let[a,l,c,h,u]=o,d=o.length>5?o.slice(5,7):i.dir||[1,0];if(l>ot.HL||Math.abs(h)>ot.HW)break;if(t.role==="att"&&Et(d[0]*u-t.vel[0],d[1]*u-t.vel[1])>pe.maxCtrl)continue;let f=t.role==="gk"&&of(l,h)?2.6:2;if(c>f)continue;let g=t.role==="def"&&i.kind==="loft"&&c>1.35&&a<(i.landT||0)*.55?.09:0,_=mf(n,t,a,l,c,h,(s||0)+g,i);if(_)return{s:a,pt:[l,h],script:_===2}}if(i.kind!=="shot"&&e.length){let o=e[e.length-1];if(o[1]<=ot.HL&&Math.abs(o[3])<=ot.HW){let l=(t.role==="att"?r.react:Da(t,o[1],o[3],s||0))+Math.max(0,Et(t.pos[0]-o[1],t.pos[1]-o[3])-r.reach)/(r.speed*.9);if(l<=o[0]+(t.role==="att"?2.1:.85))return{s:Math.max(l,o[0]),pt:[o[1],o[3]]}}}return null}function rf(n,t,e,i,s=1/0){if(i.kind==="shot")return null;let r=null,o=1/0;for(let a of e){let[l,c,h,u,d]=a;if(l>s)break;let f=a.length>5?a.slice(5,7):i.dir||[1,0];if(c>ot.HL||Math.abs(u)>ot.HW)break;if(Et(f[0]*d-t.vel[0],f[1]*d-t.vel[1])>pe.maxCtrl||h>2)continue;let _=mf(n,t,l,c,h,u,0,i);if(!_)continue;let x=Et(c-i.aim[0],u-i.aim[1]);x<o-1e-6&&(o=x,r={s:l,pt:[c,u],script:_===2})}return r}function ny(n,t){for(let i of t)if(i[1]>=n.pos[0]-.2)return[Math.min(i[1],ot.HL-.3),i[3]];let e=t[t.length-1];return[e[1],e[3]]}function Vr(n,t){let e=ie(n,n.holder),i=n.ball.slice(),s=lf(i,t,n.level.curveParams),[r,o]=s.kind==="curve"?wa(s):Qt(s.aim[0]-i[0],s.aim[1]-i[1],[1,0]),a=e.head[0]*r+e.head[1]*o;return s.kind==="shot"?s.power=a>=.25?1:a>=-.2?.87:.74:s.kind==="loft"?s.power=a>=-.15&&!(e.stance==="shield"&&a<.25)?1:.68:s.power=a>=-.2?1:.82,s}function ri(n,t){if(!n.holder||n.result)return null;let e=ie(n,n.holder),i=Vr(n,t),s=i.from,[r,o]=i.kind==="curve"?wa(i):Qt(i.aim[0]-s[0],i.aim[1]-s[1],[1,0]),a=e.head[0]*r+e.head[1]*o,l={t:n.t,holder:e.id,kind:i.kind,aim:i.aim,goalZ:i.goalZ,beat:n.beat,onScript:!1};if(i.kind==="curve"&&(l.curve=i.curve),i.kind==="shot"){let E=$s(n,e.pos);if(E.s&&E.d<pe.shotPress){let[M,y]=Qt(E.s.pos[0]-e.pos[0],E.s.pos[1]-e.pos[1]);if(E.d<1.25||M*r+y*o>-.15)return n.kicks.push(l),Ze(n,{type:"block",instant:!0,by:E.s.p,point:s,gap:ts(E.s,e.pos,E.d,pe.shotPress,"shooter")}),l}if(e.stance==="shield"||a<-.15)for(let M of n.pl){if(M.role!=="def")continue;let y=Et(M.pos[0]-e.pos[0],M.pos[1]-e.pos[1]);if(y>=2.6)continue;let[I,k]=Qt(M.pos[0]-e.pos[0],M.pos[1]-e.pos[1]);if(I*r+k*o>.36)return n.kicks.push(l),Ze(n,{type:"block",instant:!0,turnBlocked:!0,by:M.p,point:s,gap:ts(M,e.pos,y,2.6,"turn")}),l}}let c=Pa(i),h=n.beat>=0?n.level.beats[n.beat]:null,u=h&&h.unaware&&h.holder===e.id&&i.kind!=="shot"?h.unaware:null,d=E=>u&&E.role!=="att"&&(u.ids==="all"||u.ids.includes(E.id))?u.delay:0,f=[];for(let E of n.pl){if(E===e)continue;let M=ey(n,E,c,i,d(E));M&&f.push({s:E,r:M,extra:d(E)})}let g=null,_=1/0;for(let E of f){if(E.s.role!=="att")continue;let M;if(i.kind==="shot")M=E.r.s;else{let y=E.s.mode==="script"?pf(E.s,n.t+E.r.s):E.s.pos;M=Math.min(Et(E.s.pos[0]-i.aim[0],E.s.pos[1]-i.aim[1]),Et(y[0]-i.aim[0],y[1]-i.aim[1])+.5)/Fe.att.speed}M<_&&(_=M,g=E)}if(g&&i.kind!=="shot"){let E=rf(n,g.s,c,i);if(E&&(g={...g,r:E}),i.kind==="ground"&&Et(g.s.vel[0],g.s.vel[1])<pe.meetSpeed){let M=1/0;for(let y of f)y.s.role==="def"&&y.r.s<g.r.s-.25&&(M=Math.min(M,y.r.s));if(M<1/0){let y=rf(n,g.s,c,i,M-pe.meetLead);y&&y.s<g.r.s&&(g={...g,r:y})}}}let x=g?g.r.s:1/0,m=f.filter(E=>{if(E.s.role==="att")return!1;if(E.s.role==="gk"){if(i.kind==="shot")return!1;let M=Math.min(Et(ot.HL-E.r.pt[0],E.r.pt[1]),Et(ot.HL-i.aim[0],i.aim[1]),g?Et(ot.HL-g.r.pt[0],g.r.pt[1]):1/0);return i.kind==="loft"?M<9.5&&E.r.s<=x+.14:M<7.8&&E.r.s<x-.34}return E.r.s<x+.16}),b=!1;if(n.force)b=!0;else if(n.onScript&&n.beat>=0){let E=n.level.beats[n.beat],M=E.real,y=gf(n.level).beats[n.beat];E.holder===e.id&&y&&(i.kind==="shot"?n.t<=M.t+pe.tolT:Math.abs(n.t-M.t)<=pe.tolT)&&(i.kind==="shot"?b=M.kind==="shot"&&Math.abs(i.goalZ-y.goalZ)<pe.goalZTol:b=M.kind!=="shot"&&!!g&&g.s.id===y.recv&&Et(g.r.pt[0]-y.pt[0],g.r.pt[1]-y.pt[1])<=pe.tolD)}l.onScript=b,n.kicks.push(l);let w=n.pl.filter(E=>E.role!=="att").map(E=>E.pos[0]).sort((E,M)=>M-E),v={x:{},second:w.length>1?w[1]:0,fromX:s[0],corner:s[0]>ot.HL-1.5&&Math.abs(s[1])>ot.HW-2};for(let E of n.pl)v.x[E.id]=E.pos[0];if(n.holder=null,!b&&n.onScript&&Ih(n),e.mode==="ai"){let E=e.pos[1]>10?-3:e.pos[1]<-10?3:o>=0?-2.5:2.5,M=ae(e.pos[0]+(r>-.2?4.2:-2.5),14,45),y=ae(e.pos[1]+E,-29,29);e.beh={type:"pass_move",pt:[M,y],until:n.t+1.25}}let L=c.length?[c[c.length-1][1],c[c.length-1][3]]:i.aim;if(n.flight={path:c,t0:n.t,kick:i,kicker:e.id,onScript:b,prev:s.slice(),endS:c.length?c[c.length-1][0]:0,focus:g?g.r.pt:i.kind!=="shot"?L:null,recvId:g?g.s.id:null,snap:v},g&&!g.r.script){let E=g.s;if(E.mode==="script"&&Et(E.vel[0],E.vel[1])>2.5){let M=qs(E.p,n.t+g.r.s),y=E.off?Ra(E.off,n.t):[0,0];E.off={sx:y[0],sz:y[1],dx:g.r.pt[0]-M[0],dz:g.r.pt[1]-M[1],t0:n.t+Fe.att.react,dur:Math.max(.2,g.r.s-Fe.att.react),ramp:!0}}else si(n,E,{type:"go",pt:g.r.pt},Fe.att.react)}let R=m.filter(E=>E.s.role==="def").sort((E,M)=>E.r.s-M.r.s)[0];for(let E of m)if(E.s.role==="gk"||E===R){let M=E.s.role==="gk"?Fe.gk.react+E.extra:Da(E.s,E.r.pt[0],E.r.pt[1],E.extra);si(n,E.s,{type:"go",pt:E.r.pt,flightT:n.flight.t0},M),E.s.react=Math.max(E.s.react,n.t+Math.min(M,.28+E.extra))}if(i.kind==="shot"||c.some((E,M)=>M>0&&E[1]>=ot.HL&&c[M-1][1]<ot.HL&&Math.abs(E[3])<ot.GOAL_HW+.5&&E[2]<ot.GOAL_H+.2)){let E=n.pl.find(M=>M.role==="gk");if(E&&(i.kind==="shot"||!(E.mode==="ai"&&E.beh?.type==="go"&&E.beh.flightT===n.flight.t0))){let M=ny(E,c),y=(M[1]-E.pos[1])*E.vel[1]<-.35&&Math.abs(E.vel[1])>1.2?.09:0;si(n,E,{type:"go",pt:M,flightT:n.flight.t0},Fe.gk.react+y),E.react=Math.max(E.react,n.t+Fe.gk.react+y)}}if(Ca(n,!0),u)for(let E of n.pl)d(E)&&(E.react=Math.max(E.react,n.t+Fe[E.role].react+d(E)));return n.flight.unaware=u?{until:n.t+u.delay,ids:u.ids}:null,l}var Ch=new WeakMap;function gf(n){let t=Ch.get(n);if(t)return t;let e=Zs(n,{force:!0}),i=n.beats.map(()=>({}));for(let r=0;r<n.beats.length;r++){let o=n.beats[r].real;for(;!e.result&&!(e.holder&&e.t>=o.t-1e-9);)We(e);if(e.result||(ri(e,o),!e.flight))break;if(o.kind==="shot"){i[r].goalZ=e.flight.kick.goalZ;break}for(i[r].recv=e.flight.recvId,i[r].pt=e.flight.focus;!e.result&&!e.holder;)We(e)}let s={beats:i};return Ch.set(n,s),s}function Gr(n){let t=n.beats[n.beats.length-1],e=n.beats.some(i=>i.real.kind==="loft");return{kicks:n.beats.length,time:+(n.parTime??t.close+.85).toFixed(2),loftRequired:e}}function Ii(n,t={}){if(!n.result||n.result.type!=="goal")return 0;if(t.demoSeen)return 1;let e=Gr(n.level),i=n.kicks.length,s=n.kicks.some(a=>a.kind==="loft"),r=n.result.t??n.t,o=1;return i<=e.kicks&&r<=e.time&&(!e.loftRequired||s)?o=3:i<=e.kicks+2&&(o=2),t.hintUsed&&(o=Math.min(o,2)),o}function xf(n,t){let e=Zs(n);for(let i of t){for(;!e.result&&!(e.holder&&e.t>=i.t-1e-9);)We(e);if(e.result)break;ri(e,i)}for(;!e.result&&!e.holder;)We(e);return{result:e.result?e.result.type:"holding",W:e,stars:Ii(e)}}function _f(n){let t=Ci(n),e=n.t+12;for(;!t.result&&t.t<e;)We(t);return t.result?t.result.t:t.t}var Wr=n=>Math.max(0,Math.min(1,n)),Dh=n=>(n=Wr(n),n*n*(3-2*n)),vf=n=>1-Math.pow(1-Wr(n),3),Uh=n=>Math.sin(Wr(n)*Math.PI);function yf(n,t){let{now:e,fx:i}=t,s=t.sp||0,r=n.role==="gk",o=i.dive;if(r&&o&&o.id===n.id){let h=e-o.t0;if(h>=0){let u=Dh(h/400);return o.full?{w:1,roll:o.side*1.45*u,lean:-.06*u,bodyY:Uh(h/400)*.22+.17*u,side:o.side*(o.shift||0)*u,fwd:(o.fwd||0)*u,armLz:.3+2.75*u,armRz:.3+2.75*u,armLx:.5*(1-u)+o.side*.1*u,armRx:-.5*(1-u)+o.side*.1*u,foreL:.9*(1-u)+.12,foreR:.9*(1-u)+.12,legL:.1*u,legR:-.08*u,legLx:.1,legRx:-.1,shinL:-.3*u,shinR:-.18*u}:{w:1,roll:o.side*.22*u,lean:-.42*u,bodyY:-.2*u,side:o.side*(o.shift||0)*u,fwd:(o.fwd||0)*u,armLz:.85*u+.3,armRz:.85*u+.3,armLx:.25,armRx:-.25,foreL:1.25,foreR:1.25,legL:.62*u,legR:.62*u,legLx:.28,legRx:-.28,shinL:-1.05*u,shinR:-1.05*u}}}let a=i.result;if(a&&a.type!=="goal"){let h=e-a.t0;if(a.byId===n.id&&h>=0){let u=vf(h/230);if(r)return{w:1,lean:-.3*u,bodyY:-.14*u,armLz:1.05*u+.2,armRz:1.05*u+.2,armLx:.2,armRx:-.2,foreL:1.3,foreR:1.3,legL:.45*u,legR:.45*u,legLx:.22,legRx:-.22,shinL:-.8*u,shinR:-.8*u};if(a.aerial){let d=Uh(Math.min(1,h/520));return{w:1,bodyY:.34*d,lean:-.2*u,armLz:-.5*u,armRz:-.5*u,armLx:.75*u,armRx:-.75*u,foreL:.7,foreR:.7,legL:-.25*d,legR:.3*d,shinL:-.9*d,shinR:-.5*d}}return a.type==="intercept"?{w:1,lean:.14*u,bodyY:-.13*u,fwd:.2*u,legR:1.02*u,shinR:-.06*u,legL:-.42*u,shinL:-.55*u,armLz:.5*u,armRz:-.4*u,armLx:.8*u,armRx:-.8*u,foreL:.5,foreR:.5}:{w:1,lean:.98*u,bodyY:-.5*u,fwd:.78*u,roll:.2*u,legR:.62*u,shinR:0,legL:.95*u,shinL:-1.55*u,legLx:.25*u,armLz:-.75*u,armRz:-.35*u,armLx:.95*u,armRx:-.75*u,foreL:.35,foreR:.35}}if(a.loserId===n.id&&h>=0){let u=vf(h/320);return{w:1,lean:-.42*u,bodyY:-.06*u,roll:-.12*u,legL:.55*u,shinL:-.75*u,legR:-.5*u,shinR:-.3*u,armLz:.9*u,armRz:-.7*u,armLx:.7*u,armRx:-.7*u,foreL:.4,foreR:.4}}}if(i.goalT>0){let h=i.goalT;if(n.role==="att"){let u=t.isScorer?0:180,d=Dh((h-u)/300);if(d<=0)return null;let f=Math.abs(Math.sin(h/(t.isScorer?170:210))),g=Math.sin(h/120),_=t.isScorer?2.95:2.6;return{w:d,lean:.12,bodyY:f*(t.isScorer?.2:.12),armLz:_+g*.12,armRz:_-g*.12,armLx:-.32,armRx:.32,foreL:.2,foreR:.2,legL:.25*f,legR:.25*f,shinL:-.6*f,shinR:-.6*f}}if(!r){let u=Dh((h-350)/600);return u<=0?null:{w:u*(1-Wr((s-1)/3)),lean:-.26,bodyY:-.03,armLz:-.25,armRz:-.25,armLx:.62,armRx:-.62,foreL:1.5,foreR:1.5,legLx:.12,legRx:-.12}}}let l=i.kick;if(l&&l.id===n.id){let h=e-l.t0,u=l.kind==="shot"?520:420;if(h>=0&&h<u){let d=l.kind==="shot"?1:l.kind==="loft"?.92:.72,f=Uh(Math.pow(h/u,.55));return{w:h>u-130?(u-h)/130:1,lean:(l.kind==="loft"?.2:-.06)*f,bodyY:l.kind==="shot"?.06*f:0,legR:1.55*d*f,shinR:-.1-.35*(1-f),legL:-.3*f,shinL:-.2,armLz:.95*d*f,armRz:-.75*d*f,armLx:.45,armRx:-.55,foreL:.5,foreR:.4}}}let c=1-Wr((s-.8)/2.8);if(c<=0)return null;if(r){let h=Math.sin(e/380)*.02;return{w:c,bodyY:-.07+h,lean:-.14,armLz:.45,armRz:.45,armLx:.55,armRx:-.55,foreL:.85,foreR:.85,legL:.36,legR:.36,legLx:.26,legRx:-.26,shinL:-.62,shinR:-.62}}return n.stance==="shield"?{w:c,bodyY:-.11,lean:-.2,armLz:-.15,armRz:-.15,armLx:.8,armRx:-.8,foreL:.55,foreR:.55,legL:.5,legR:.3,legLx:.24,legRx:-.24,shinL:-.85,shinR:-.55}:n.role==="def"&&n.stance==="jockey"?{w:c,bodyY:-.06,lean:-.15,armLz:.15,armRz:.15,armLx:.48,armRx:-.48,foreL:.55,foreR:.55,legL:.32,legR:.32,legLx:.2,legRx:-.2,shinL:-.55,shinR:-.55}:null}var Js=.14,Ua=(n,t,e)=>n+(t-n)*e;function Mf(n,t,e=1){if(!t||!(t.w>0))return n.tilt.rotation.x=0,n.tilt.rotation.z=0,n.armL.rotation.x=Js,n.armR.rotation.x=-Js,n.legL.rotation.x=0,n.legR.rotation.x=0,null;let i=Math.min(1,t.w),s=o=>o||0;n.tilt.rotation.x=s(t.roll)*i,n.tilt.rotation.z=s(t.lean)*i,t.bodyY!=null&&(n.body.position.y=Ua(n.body.position.y,t.bodyY*e,i));let r=(o,a,l)=>{l!=null&&(o.rotation[a]=Ua(o.rotation[a],l,i))};return r(n.legL,"z",t.legL),r(n.legR,"z",t.legR),r(n.shinL,"z",t.shinL),r(n.shinR,"z",t.shinR),r(n.armL,"z",t.armLz),r(n.armR,"z",t.armRz),r(n.foreL,"z",t.foreL),r(n.foreR,"z",t.foreR),n.armL.rotation.x=Ua(Js,t.armLx!=null?t.armLx:Js,i),n.armR.rotation.x=Ua(-Js,t.armRx!=null?t.armRx:-Js,i),n.legL.rotation.x=s(t.legLx)*i,n.legR.rotation.x=s(t.legRx)*i,n.body.rotation.z*=1-i,[s(t.fwd)*i*e,s(t.side)*i*e]}function Nh(n){return{recording:n,world:Zs(n.level),kickIndex:0}}function Fh(n){let{world:t,recording:e}=n,i=e.decisions[n.kickIndex];if(t.result||!i||t.t<i.t-1e-9)return null;if(t.holder!==i.holder||t.t>i.t+rn.dt/2)throw new Error("\u56DE\u653E\u51FA\u7403\u65F6\u523B\u6216\u6301\u7403\u4EBA\u4E0E\u8BB0\u5F55\u4E0D\u4E00\u81F4");let s=ri(t,i);return s&&n.kickIndex++,s}function Na(n,t={}){if(n.result?.type!=="goal"||!n.kicks.length)return null;let e={level:ji(n.level),decisions:n.kicks.map(c=>({holder:c.holder,t:c.t,kind:c.kind,...c.kind==="shot"?{goalZ:c.goalZ}:{aim:c.aim.slice()},...c.kind==="curve"?{curve:c.curve}:{}})),players:n.pl.map(c=>({id:c.id,role:c.role,points:[]})),passes:[],goal:{t:n.result.t,goalZ:n.result.goalZ,stars:Ii(n,t)}},i=Nh(e),s=i.world,r=()=>{s.pl.forEach((c,h)=>{let u=e.players[h].points;u.at(-1)?.[0]!==s.t&&u.push([s.t,...c.pos])})};r();let o=null,a=0,l=Math.ceil((n.result.t-s.t)/rn.dt)+2;for(;!s.result&&a<l;){let c=Fh(i);if(c&&(o={kind:c.kind,holder:c.holder,t:c.t,points:[[s.t,s.ball[0],s.ballY,s.ball[1]]]},e.passes.push(o)),s.result)break;We(s),a++,o&&(o.points.push([s.t,s.ball[0],s.ballY,s.ball[1]]),(!s.flight||s.result)&&(o=null)),a%6===0&&r()}if(r(),s.result?.type!=="goal"||i.kickIndex!==e.decisions.length||Math.abs(s.result.t-n.result.t)>1e-8||Math.abs(s.result.goalZ-n.result.goalZ)>1e-8)throw new Error("\u65E0\u6CD5\u6309\u5B9E\u9645\u51FA\u7403\u8BB0\u5F55\u8FD8\u539F\u672C\u6B21\u8FDB\u7403");return e}function bf(n,t){if(t<=n[0][0])return n[0].slice(1);if(t>=n.at(-1)[0])return n.at(-1).slice(1);let e=0,i=n.length-1;for(;i-e>1;){let a=Math.floor((e+i)/2);n[a][0]<=t?e=a:i=a}let s=n[e],r=n[i],o=(t-s[0])/(r[0]-s[0]);return s.slice(1).map((a,l)=>a+(r[l+1]-a)*o)}var Sf="tacticalgoal.replay.v1.",Xr=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),iy=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Ef(n,t){if(!Xr(n)||n.format!=="tacticalgoal.goal-replay"||n.version!==1||!Xr(n.level)||n.level.id!==t||ef(n.level).length)return null;let e=ji(n.level),i=Math.max(22,e.beats.at(-1).close+pe.endExtra)+7;if(!Xr(n.flags)||typeof n.flags.hintUsed!="boolean"||typeof n.flags.demoSeen!="boolean"||!Xr(n.goal)||!Number.isFinite(n.goal.t)||n.goal.t<e.start||n.goal.t>i||!Number.isFinite(n.goal.goalZ)||Math.abs(n.goal.goalZ)>ot.GOAL_HW||!Number.isInteger(n.goal.stars)||n.goal.stars<1||n.goal.stars>3||!Number.isFinite(n.savedAt)||n.savedAt<0||!Array.isArray(n.decisions)||!n.decisions.length||n.decisions.length>Math.ceil((i-e.start)/rn.dt)+1)return null;let s=new Set(e.players.filter(l=>l.role==="att").map(l=>l.id)),r=-1;for(let l of n.decisions){if(!Xr(l)||!s.has(l.holder)||!Number.isFinite(l.t)||l.t<e.start||l.t<=r||l.t>n.goal.t||!["ground","loft","curve","shot"].includes(l.kind))return null;if(l.kind==="shot"){if(!Number.isFinite(l.goalZ)||Math.abs(l.goalZ)>34)return null}else if(!iy(l.aim))return null;if(l.kind==="curve"&&(!Number.isFinite(l.curve)||Math.abs(l.curve)>1))return null;r=l.t}let o={hintUsed:n.flags.hintUsed,demoSeen:n.flags.demoSeen},a={level:e,kicks:n.decisions,result:{type:"goal",t:n.goal.t}};return Ii(a,o)!==n.goal.stars?null:{...n,level:e,flags:o}}function Tf(n,t){try{let e=(t??globalThis.localStorage).getItem(Sf+n);return e?Ef(JSON.parse(e),n):null}catch{return null}}function wf(n,t={},e){try{let i={format:"tacticalgoal.goal-replay",version:1,savedAt:Date.now(),level:ji(n.level),decisions:n.decisions,goal:n.goal,flags:{hintUsed:!!t.hintUsed,demoSeen:!!t.demoSeen}};return Ef(i,i.level.id)?((e??globalThis.localStorage).setItem(Sf+i.level.id,JSON.stringify(i)),!0):!1}catch{return!1}}function Oh(n,t){let e=Tf(n,t);return e?{stars:e.goal.stars,kicks:e.decisions.length,seconds:e.goal.t-e.level.start,savedAt:e.savedAt}:null}function Af(n,t){let e=Tf(n,t);if(!e)return null;try{let{W:i}=xf(e.level,e.decisions);return i.result?.type!=="goal"||i.kicks.length!==e.decisions.length||Math.abs(i.result.t-e.goal.t)>1e-8||Math.abs(i.result.goalZ-e.goal.goalZ)>1e-8||Ii(i,e.flags)!==e.goal.stars||i.kicks.some((s,r)=>{let o=e.decisions[r];return s.holder!==o.holder||Math.abs(s.t-o.t)>1e-8||s.kind!==o.kind||s.kind==="curve"&&s.curve!==o.curve||(s.kind==="shot"?s.goalZ!==o.goalZ:s.aim.some((a,l)=>a!==o.aim[l]))})?null:{recording:Na(i,e.flags),world:i,flags:e.flags,savedAt:e.savedAt,persisted:!0}}catch{return null}}var Y=n=>document.getElementById(n),Pt=!1;document.body.classList.toggle("training",!Pt);var pn=Kd.map(ji),oy=Y("app"),Ke=new na({antialias:!0});Ke.setPixelRatio(Math.min(window.devicePixelRatio,Pt?2:1.6));Ke.setSize(window.innerWidth,window.innerHeight);Ke.shadowMap.enabled=!0;Ke.shadowMap.type=oh;Ke.outputColorSpace=de;oy.appendChild(Ke.domElement);var se=new ia;se.background=new Bt("#07140d");var fn=new Vs(-50,50,30,-30,1,800);se.add(new _a(13624063,1454108,.8));var Fa=[22,0];for(let[n,t]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let e=new va(t<0?15988735:16774886,.68);e.position.set(Fa[0]+n*40,78,Fa[1]+t*38),e.target.position.set(Fa[0],0,Fa[1]),e.castShadow=Pt||n===t;let i=Pt?1536:1024;e.shadow.mapSize.set(i,i),e.shadow.intensity=.6,e.shadow.radius=5,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-58,right:58,top:58,bottom:-58,near:20,far:170}),se.add(e,e.target)}function ay(){let i=document.createElement("canvas");i.width=2100,i.height=1360;let s=i.getContext("2d");for(let h=0;h<14;h++)s.fillStyle=h%2?"#307938":"#347f3b",s.fillRect(h*2100/14,0,2100/14+1,1360);for(let h=0;h<9;h++)s.fillStyle=h%2?"rgba(255,255,255,0.009)":"rgba(0,0,0,0.012)",s.fillRect(0,h*1360/9,2100,1360/9+1);for(let h=0;h<14e3;h++)s.fillStyle=Math.random()<.5?`rgba(0,0,0,${Math.random()*.06})`:`rgba(255,255,220,${Math.random()*.035})`,s.fillRect(Math.random()*2100,Math.random()*1360,3,3);for(let h=0;h<26e3;h++){let u=Math.random()*2100,d=Math.random()*1360,f=Math.floor(u/(2100/14))%2?1:-1;s.strokeStyle=Math.random()<.5?`rgba(10,40,12,${.05+Math.random()*.07})`:`rgba(190,235,150,${.03+Math.random()*.05})`,s.lineWidth=1,s.beginPath(),s.moveTo(u,d),s.lineTo(u+(Math.random()-.5)*2,d+f*(4+Math.random()*6)),s.stroke()}let r=(h,u,d,f,g)=>{s.save(),s.translate(h,u),s.scale(d,f);let _=s.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,`rgba(120,108,58,${g})`),_.addColorStop(.6,`rgba(96,104,54,${g*.45})`),_.addColorStop(1,"rgba(96,104,54,0)"),s.fillStyle=_,s.fillRect(-1,-1,2,2),s.restore()};for(let h of[-1,1])r((52.5+h*49)*20,34*20,5.5*20,7.5*20,.26),r((52.5+h*41.5)*20,34*20,2.4*20,2.4*20,.16);r(52.5*20,34*20,6*20,6*20,.13);let o=s.createRadialGradient(2100/2,1360/2,1360*.15,2100/2,1360/2,2100*.62);o.addColorStop(0,"rgba(255,255,210,0.10)"),o.addColorStop(.55,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,20,0,0.34)"),s.fillStyle=o,s.fillRect(0,0,2100,1360),s.strokeStyle="rgba(255,255,255,0.95)",s.lineWidth=.14*20,s.shadowColor="rgba(255,255,255,0.55)",s.shadowBlur=6;let a=h=>(h+52.5)*20,l=h=>(h+34)*20;s.strokeRect(a(-52.5),l(-34),105*20,68*20),s.beginPath(),s.moveTo(a(0),l(-34)),s.lineTo(a(0),l(34)),s.stroke(),s.beginPath(),s.arc(a(0),l(0),9.15*20,0,Math.PI*2),s.stroke();for(let h of[-1,1]){let u=52.5*h;s.strokeRect(Math.min(a(u),a(u-16.5*h)),l(-20.16),16.5*20,40.32*20),s.strokeRect(Math.min(a(u),a(u-5.5*h)),l(-9.16),5.5*20,18.32*20),s.beginPath(),s.arc(a(u-11*h),l(0),.13*20,0,Math.PI*2),s.fillStyle="#fff",s.fill(),s.beginPath();let d=Math.acos(5.5/9.15);h>0?s.arc(a(u-11),l(0),9.15*20,Math.PI-d,Math.PI+d):s.arc(a(u+11),l(0),9.15*20,-d,d),s.stroke()}s.beginPath(),s.arc(a(0),l(0),.15*20,0,Math.PI*2),s.fill();let c=new Oe(i);return c.colorSpace=de,c.anisotropy=8,c}var Xh=new It(new we(105,68),new Gs({map:ay()}));Xh.rotation.x=-Math.PI/2;Xh.receiveShadow=!0;se.add(Xh);var Za=new It(new we(150,112),new Gs({color:"#1f5226"}));Za.rotation.x=-Math.PI/2;Za.position.y=-.02;Za.receiveShadow=!0;se.add(Za);function ly(){let n=document.createElement("canvas");n.width=1024,n.height=64;let t=n.getContext("2d"),e=[["#0b3d91","#ffffff","\u7834\u9635\u7EDD\u6740"],["#e8b400","#1a1300","TACTICAL GOAL"],["#b3261e","#ffffff","\u770B\u7A7F\u9632\u7EBF"],["#0f7a43","#eafff0","PASS \xB7 MOVE \xB7 SCORE"]],i=n.width/e.length;t.textAlign="center",t.textBaseline="middle",t.font='italic 900 34px "Microsoft YaHei","PingFang SC",Arial,sans-serif',e.forEach(([r,o,a],l)=>{t.fillStyle=r,t.fillRect(l*i,0,i,64),t.fillStyle="rgba(255,255,255,0.14)",t.fillRect(l*i,0,i,20),t.fillStyle=o,t.fillText(a,l*i+i/2,35)});let s=new Oe(n);return s.colorSpace=de,s.wrapS=$i,s.anisotropy=8,s}function cy(){let n=document.createElement("canvas");n.width=256,n.height=128;let t=n.getContext("2d");t.fillStyle="#0f1b2b",t.fillRect(0,0,256,128);let e=["#9aa6b8","#7f8da3","#a8483f","#3f6fa8","#b39a3e","#6f5a50","#b8bec8","#454f8a","#a8603f","#3f8a80"];for(let r=0;r<8;r++){t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(0,r*16,256,2);for(let o=r%2*4;o<256;o+=8)Math.random()<.1||(t.globalAlpha=.5+Math.random()*.35,t.fillStyle=e[Math.random()*e.length|0],t.fillRect(o+1,r*16+7,6,8),t.fillStyle="#b08a6c",t.fillRect(o+2,r*16+3,4,4))}t.globalAlpha=1;let i=t.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(0,0,0,0.6)"),i.addColorStop(1,"rgba(0,0,0,0.1)"),t.fillStyle=i,t.fillRect(0,0,256,128);let s=new Oe(n);return s.colorSpace=de,s.wrapS=$i,s.anisotropy=4,s}{let n=ly(),t=cy(),e=(i,s,r,o)=>{let a=n.clone();a.needsUpdate=!0,a.repeat.set(i/20,1);let l=new It(new Ji(i,1.1,.3),new fe({map:a}));l.position.set(s,.55,r),l.rotation.y=o,se.add(l);let c=t.clone();c.needsUpdate=!0,c.repeat.set((i+14)/40,1);let h=new ve;h.position.set(s,0,r),h.rotation.y=o,se.add(h);let u=new It(new we(i+14,20),new fe({map:c,color:"#5d6878"}));u.rotation.x=-Math.PI/3,u.position.set(0,6.2,-11.4);let d=new It(new we(i+14,1.4),new fe({color:"#101a2a"}));d.position.set(0,.7,-2.7),h.add(u,d)};e(115,0,-39,0),e(115,0,39,Math.PI),e(80,58,0,-Math.PI/2),e(80,-58,0,Math.PI/2)}function hy(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");t.strokeStyle="rgba(255,255,255,1)",t.lineWidth=9,t.strokeRect(0,0,64,64);let e=new Oe(n);return e.colorSpace=de,e.wrapS=e.wrapT=$i,e.anisotropy=8,e}var uy=hy();function Hf(n){let t=new ve,e=new kn({color:"#fffdf5",roughness:.45,metalness:.05,emissive:"#e1e9e4",emissiveIntensity:.48}),i=.14,s=ot.GOAL_HW,r=ot.GOAL_H,o=2,a=new Tn(i,i,r,14);for(let _ of[-s,s]){let x=new It(a,e);x.position.set(0,r/2,_),x.castShadow=!0,t.add(x)}let l=new It(new Tn(i,i,s*2+i*2,14),e);l.rotation.x=Math.PI/2,l.position.set(0,r,0),l.castShadow=!0,t.add(l);let c=Math.hypot(o,r),h=new Tn(.035,.035,c,8);for(let _ of[-s,s]){let x=new It(h,e);x.position.set(o/2,r/2,_),x.rotation.z=Math.atan2(o,r),t.add(x)}let u=(_,x)=>{let m=uy.clone();return m.needsUpdate=!0,m.repeat.set(_/.34,x/.34),new fe({map:m,transparent:!0,opacity:.55,side:Ce,depthWrite:!1})},d=new It(new we(s*2,r),u(s*2,r));d.rotation.y=Math.PI/2,d.position.set(o,r/2,0),t.add(d);let f=new It(new we(o,s*2),u(o,s*2));f.rotation.x=Math.PI/2,f.position.set(o/2,r,0),t.add(f);for(let _ of[-s,s]){let x=new It(new we(o,r),u(o,r));x.position.set(o/2,r/2,_),t.add(x)}let g=new It(new we(o,s*2),new fe({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.set(o/2,.015,0),t.add(g),t.position.x=n*52.5,n<0&&(t.rotation.y=Math.PI),se.add(t),t.userData.back=d,t}var dy=Hf(1);Hf(-1);function fy(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=64;let s=i.getContext("2d");s.font='bold 30px "Microsoft YaHei", sans-serif';let r=`${t} ${n}`,o=Math.min(250,s.measureText(r).width+22);s.fillStyle="rgba(0,0,0,0.55)",Yh(s,(256-o)/2,10,o,44,22),s.fill(),s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.fillText(r,128,33);let a=new Oe(i);return a.colorSpace=de,a}function Yh(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}function py(n,t){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d");i.fillStyle=t,i.font="bold 92px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText(String(n),64,70);let s=new Oe(e);return s.colorSpace=de,s}var qh=1.9,Oa=(n,t)=>new Ur(n,Math.max(.01,t-2*n),4,12).translate(0,-t/2,0),Se={thigh:Oa(.088,.46),shortLeg:new Tn(.108,.118,.25,14).translate(0,-.12,0),shin:Oa(.068,.44),sock:new Tn(.079,.064,.3,14).translate(0,-.25,0),sockTop:new Tn(.083,.083,.04,14).translate(0,-.1,0),boot:new Ur(.06,.15,4,10).rotateZ(Math.PI/2).scale(1,.8,1).translate(.065,-.45,0),hips:new On(.2,18,12).scale(.8,.72,1.14),torso:new Dr([[.166,.9],[.172,1],[.188,1.14],[.222,1.3],[.236,1.42],[.216,1.5],[.135,1.555],[.07,1.585]].map(([n,t])=>new ct(n,t)),22).scale(.72,1,1.12),collar:new ma(.07,.017,6,18).rotateX(Math.PI/2),neck:new Tn(.056,.064,.1,12),head:new On(.122,18,14).scale(1,1.13,.94),hair:new On(.131,18,10,0,Math.PI*2,0,Math.PI*.52).scale(1.02,1.12,.97).rotateZ(.5),shoulder:new On(.082,12,10),upperArm:Oa(.054,.3),sleeve:new Tn(.074,.069,.19,12).translate(0,-.1,0),forearm:Oa(.046,.28),hand:new On(.05,10,8),glove:new On(.068,10,8).scale(1,1.15,.85),ring:new Ai(.83,.95,40),facingTip:new te().setFromPoints([new P(1.32,0,0),new P(.92,0,-.28),new P(.92,0,.28)]),shadow:new we(1.5,1.5),numPlane:new we(.25,.25)},my=n=>new kn({color:n,roughness:.78,metalness:0,emissive:n,emissiveIntensity:.16}),kh=new Map,Bh=n=>(kh.has(n)||kh.set(n,my(n)),kh.get(n)),Cf=["#f2cba6","#e6b991","#d6a47a","#b98560","#8a5a3c","#e9c09a"].map(n=>new kn({color:n,roughness:.62,metalness:0,emissive:n,emissiveIntensity:.1})),If=["#f4f6f8","#ffd54a","#ff5a3c","#35e0c2","#16181d","#ff4fa3"].map(n=>new kn({color:n,roughness:.32,metalness:.15,emissive:n,emissiveIntensity:.12})),gy=new kn({color:"#f4f6f8",roughness:.7,metalness:0}),Pf=["#1b1512","#2c1d14","#4a2f1b","#101010","#6b4a2a","#b08a52"].map(n=>new kn({color:n,roughness:.9,metalness:0}));function xy(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(0,0,0,0.62)"),e.addColorStop(.55,"rgba(0,0,0,0.3)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Oe(n)}var Vf=new fe({map:xy(),transparent:!0,depthWrite:!1});function _y(n,t){let e=new ve,i=Bh(t.shirt),s=Bh(t.shorts),r=Bh(t.num),o=(Number(n.num)||0)*7+String(n.name||"").length*3,a=Cf[o%Cf.length],l=Pf[(o*5+1)%Pf.length],c=If[((Number(n.num)||0)*5+String(n.id||"").length)%If.length],h=n.role==="gk",u=new ve;u.scale.setScalar(qh),e.add(u);let d=new ve;u.add(d);let f=(j,z,tt,at=0,xt=0,Nt=0)=>{let Xt=new It(j,z);return Xt.position.set(at,xt,Nt),Xt.castShadow=!0,tt.add(Xt),Xt},g=j=>{let z=new ve;z.position.set(0,.92,j),d.add(z),f(Se.thigh,a,z),f(Se.shortLeg,s,z);let tt=new ve;return tt.position.y=-.44,z.add(tt),f(Se.shin,a,tt),f(Se.sock,i,tt),f(Se.sockTop,r,tt),f(Se.boot,c,tt),[z,tt]},_=j=>{let z=new ve;z.position.set(0,1.49,j),z.rotation.x=j<0?.14:-.14,d.add(z),f(Se.shoulder,i,z),f(Se.upperArm,h?i:a,z),f(Se.sleeve,i,z);let tt=new ve;return tt.position.y=-.29,z.add(tt),f(Se.forearm,h?i:a,tt),f(h?Se.glove:Se.hand,h?gy:a,tt,0,-.29,0),[z,tt]},[x,m]=g(-.105),[b,w]=g(.105),[v,L]=_(-.272),[R,C]=_(.272);f(Se.hips,s,d,0,.93,0),f(Se.torso,i,d),f(Se.collar,r,d,0,1.575,0),f(Se.neck,a,d,0,1.61,0),f(Se.head,a,d,.012,1.745,0),f(Se.hair,l,d,.004,1.757,0);let E=new It(Se.numPlane,new Gs({map:py(n.num,t.num),transparent:!0,alphaTest:.35}));E.rotation.y=-Math.PI/2,E.position.set(-.166,1.3,0),d.add(E);let M=new It(Se.shadow,Vf);M.rotation.x=-Math.PI/2,M.position.y=.02,e.add(M);let y=n.role==="att"?"#ffffff":n.role==="gk"?"#fbbf24":"#ff7b72",I=new fe({color:y,transparent:!0,opacity:n.role==="att"?.4:.34,depthWrite:!1,side:Ce}),k=new ve;k.position.y=.032,e.add(k);let O=new It(Se.ring,I);O.rotation.x=-Math.PI/2,k.add(O);let G=new fe({color:y,transparent:!0,opacity:n.role==="att"?.88:.8,depthWrite:!1,side:Ce}),Z=new It(Se.facingTip,G);Z.position.y=.004,k.add(Z);let W=new En(new hn({map:fy(n.name,n.num,n.role==="att"?"#ffffff":"#ffe9a8"),depthTest:!1,transparent:!0}));return W.scale.set(5.2,1.3,1),W.position.y=3.6,W.renderOrder=10,e.add(W),se.add(e),{p:n,g:e,body:u,tilt:d,legL:x,legR:b,armL:v,armR:R,shinL:m,shinR:w,foreL:L,foreR:C,ring:O,ringPivot:k,ringMat:I,tipMat:G,baseRingColor:y,label:W,kitColor:t.shirt,phase:Math.random()*6,last:null,heading:0,fade:1}}function vy(){let n=document.createElement("canvas");n.width=128,n.height=64;let t=n.getContext("2d");t.fillStyle="rgba(40,40,48,0.85)",Yh(t,8,6,112,44,20),t.fill(),t.beginPath(),t.moveTo(52,48),t.lineTo(64,62),t.lineTo(76,48),t.fill(),t.fillStyle="#cfd3dc",t.font='bold 26px "Microsoft YaHei", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("\u80CC\u8EAB?",64,29);let e=new Oe(n);return e.colorSpace=de,e}var yy=new hn({map:vy(),depthTest:!1,transparent:!0});function My(){let n=document.createElement("canvas");n.width=256,n.height=128;let t=n.getContext("2d");t.fillStyle="#fbfbf7",t.fillRect(0,0,256,128);let e=(s,r,o,a)=>{t.beginPath();for(let l=0;l<5;l++){let c=-Math.PI/2+l*Math.PI*2/5;t[l?"lineTo":"moveTo"](s+Math.cos(c)*o*a,r+Math.sin(c)*o)}t.closePath(),t.fill()};t.fillStyle="#16181d";for(let s=0;s<5;s++)e(26+s*51.2,42,13,1.25),e(51.6+s*51.2,86,13,1.25);e(128,4,10,6),e(128,124,10,6),t.strokeStyle="rgba(22,24,29,0.35)",t.lineWidth=2;for(let s=0;s<5;s++)t.beginPath(),t.moveTo(26+s*51.2,55),t.lineTo(51.6+s*51.2,73),t.lineTo(77.2+s*51.2,55),t.stroke();let i=new Oe(n);return i.colorSpace=de,i.anisotropy=4,i}var ka=.34,Qs=new It(new On(ka,24,16),new kn({map:My(),roughness:.38,metalness:0,emissive:"#3a3a36",emissiveIntensity:.5}));Qs.castShadow=!0;se.add(Qs);var Qr=new It(new we(1.05,1.05),Vf);Qr.rotation.x=-Math.PI/2;Qr.position.y=.025;se.add(Qr);var Ba=14;function by(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Oe(n)}var Sy=by(),$h=Array.from({length:Ba},()=>{let n=new En(new hn({map:Sy,transparent:!0,depthWrite:!1,blending:wr}));return n.visible=!1,n.renderOrder=3,se.add(n),n}),es=[];function Ey(n,t,e,i,s,r){n?(es.unshift([t,e,i]),es.length>Ba&&es.pop()):es.length&&es.pop();for(let o=0;o<Ba;o++){let a=$h[o],l=es[o];if(a.visible=!!l&&o>0,!a.visible)continue;let c=1-o/Ba;a.position.set(l[0],l[1],l[2]),a.scale.setScalar(s*(.9+c*1.5)),a.material.opacity=c*c*.55,a.material.color.set(r?"#ffb347":"#eaffd8")}}var ss=new It(new Ai(1.2,1.42,48),new fe({color:"#ffd54a",transparent:!0,opacity:.9,depthWrite:!1}));ss.rotation.x=-Math.PI/2;ss.position.y=.04;se.add(ss);function Ty(){let n=document.createElement("canvas");n.width=92,n.height=80;let t=n.getContext("2d");t.beginPath(),t.moveTo(10,10),t.lineTo(82,10),t.lineTo(46,70),t.closePath(),t.lineJoin="round",t.lineWidth=12,t.strokeStyle="#1a1300",t.stroke();let e=t.createLinearGradient(0,10,0,70);e.addColorStop(0,"#fff3a6"),e.addColorStop(1,"#ffb300"),t.fillStyle=e,t.fill();let i=new Oe(n);return i.colorSpace=de,i}var rs=new En(new hn({map:Ty(),depthTest:!1,transparent:!0}));rs.renderOrder=11;rs.visible=!1;se.add(rs);var Cn=new ve;se.add(Cn);var Gf=new Fn({color:"#ffffff",transparent:!0,opacity:.95}),Wf=new Fn({color:"#ffffff",transparent:!0,opacity:.3}),Xf=new sn(new te,Gf),Yf=new sn(new te,Wf),Yr=new It(new te,new fe({color:"#ffffff",transparent:!0,opacity:.35,depthWrite:!1,side:Ce})),qf=12,oi=new It(new Ai(.8,1,48),new fe({color:"#ffffff",transparent:!0,depthWrite:!1}));oi.rotation.x=-Math.PI/2;var ai=new It(new Ai(.28,.45,24),new fe({color:"#ff9f1a",side:Ce,depthTest:!1,transparent:!0}));ai.rotation.y=Math.PI/2;ai.renderOrder=11;var hi=new It(new we(3,20),new fe({color:"#ff9f1a",transparent:!0,opacity:.12,depthWrite:!1}));hi.rotation.x=-Math.PI/2;hi.position.set(52.5-1.5+1.5,.03,0);var za=new sn(new te,new Fn({color:"#ff2d20",transparent:!0,opacity:.95}));Cn.add(Xf,Yf,Yr,oi,ai,za);se.add(hi);hi.visible=!1;Cn.visible=!1;var to="#ff2d20",Ni=new ve;Ni.visible=!1;Ni.renderOrder=9;se.add(Ni);var wy=Array.from({length:96},(n,t)=>{let e=t*Math.PI*2/96;return new P(Math.cos(e),0,Math.sin(e))}),os=new ca(new te().setFromPoints(wy),new Fn({color:"#ff7367",transparent:!0,opacity:.95,depthWrite:!1}));function Ay(){let n=document.createElement("canvas");n.width=n.height=80;let t=n.getContext("2d");t.lineCap="round",t.beginPath(),t.moveTo(8,72),t.lineTo(52,28),t.strokeStyle="#482425",t.lineWidth=4,t.stroke(),t.strokeStyle="#ff9a89",t.lineWidth=2,t.stroke(),t.beginPath(),t.arc(8,72,4,0,Math.PI*2),t.fillStyle="#fff0df",t.fill(),t.strokeStyle="#7e322d",t.stroke(),t.beginPath(),t.arc(59,21,11,0,Math.PI*2),t.fillStyle="#452321",t.fill(),t.beginPath(),t.moveTo(54,16),t.lineTo(64,26),t.moveTo(64,16),t.lineTo(54,26),t.lineWidth=3,t.strokeStyle="#ff9a89",t.stroke();let e=new Oe(n);e.colorSpace=de;let i=new En(new hn({map:e,depthTest:!1,depthWrite:!1}));return i.center.set(.1,.1),i.renderOrder=12,i}var is=Ay(),Ha=new sn(new te,new Ri({color:to,dashSize:.3,gapSize:.2,transparent:!0,opacity:.9}));Ni.add(os,is,Ha);var $f="#3dff7a",eo="#5dff9a",Zf="#ffc94a";function Ry(){let n=document.createElement("canvas");n.width=640,n.height=300;let t=n.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=r=>`italic 900 ${r}px "Microsoft YaHei","PingFang SC","Heiti SC",sans-serif`;t.font=e(170);let i=t.createLinearGradient(0,40,0,210);i.addColorStop(0,"#fffbd0"),i.addColorStop(.45,"#ffe14a"),i.addColorStop(.55,"#7dff6a"),i.addColorStop(1,"#16c25a"),t.shadowColor="rgba(61,255,122,0.95)",t.shadowBlur=38,t.lineJoin="round",t.lineWidth=26,t.strokeStyle="#0b3d1f",t.strokeText("\u5FC5\u8FDB\uFF01",320,125),t.shadowBlur=0,t.lineWidth=8,t.strokeStyle="#ffffff",t.strokeText("\u5FC5\u8FDB\uFF01",320,125),t.fillStyle=i,t.fillText("\u5FC5\u8FDB\uFF01",320,125),t.fillStyle="rgba(11,61,31,0.88)",Yh(t,170,228,300,56,28),t.fill(),t.font=e(38),t.fillStyle="#eafff0",t.fillText("\u677E\u624B \xB7 \u7834\u95E8",320,257);let s=new Oe(n);return s.colorSpace=de,s}var er=new En(new hn({map:Ry(),depthTest:!1,transparent:!0}));er.renderOrder=14;er.visible=!1;se.add(er);var ls=new It(new we(ot.GOAL_HW*2,ot.GOAL_H),new fe({color:$f,transparent:!0,opacity:.3,side:Ce,depthWrite:!1}));ls.rotation.y=Math.PI/2;ls.position.set(52.48,ot.GOAL_H/2,0);ls.renderOrder=8;ls.visible=!1;se.add(ls);function Cy(n,t){n&&!p.goalOk&&(p.goalOkT=performance.now(),Bn.lock()),p.goalOk=n,n&&(p.goalOkZ=De.clamp(t,-ot.GOAL_HW,ot.GOAL_HW))}function Iy(){let n=p.goalOk&&p.aiming&&p.mode==="play";if(er.visible=ls.visible=!!n,!n)return;let t=performance.now(),e=Math.min(1,(t-p.goalOkT)/180),i=1+Math.sin(t/110)*.05,s=e<1?.4+.6*(1-Math.pow(1-e,3))*1.12:1,r=96*p.k*s*i;er.scale.set(r*640/300,r,1),er.position.set(51.5,ot.GOAL_H+1.2+r*.5,p.goalOkZ),ls.material.opacity=.22+.16*(.5+.5*Math.sin(t/110)),Yr.material.opacity=.5+.2*(.5+.5*Math.sin(t/110))}function Jf(n,t){Ni.visible=!0,is.visible=!!t,t&&is.position.set(t[0],.07,t[1]),os.visible=Ha.visible=!!n,n&&(os.position.set(n.at[0],.05,n.at[1]),os.scale.setScalar(n.reach),Ha.geometry.setFromPoints([new P(n.at[0],.09,n.at[1]),new P(n.to[0],.09,n.to[1])]),Ha.computeLineDistances())}function Py(){if(!Ni.visible||!is.visible)return;is.scale.setScalar(40*p.k);let n=Ui()?"z":"x",t=is.position[n],e=Ui()?p.cam.z:p.cam.x,i=window.innerWidth*p.k/2,r=Math.abs(t-e)>i-40*p.k||!os.visible?t>e:t<os.position[n];is.material.rotation=r?Math.PI/2:0}function Hn(){Ni.visible=!1,p.dangerId=null}function Ly(n){let t=p.W,e=`${t.t}|${n.kind}|${n.curve??""}|${n.kind==="shot"?n.goalZ.toFixed(2):n.aim[0].toFixed(2)+","+n.aim[1].toFixed(2)}`;if(e===p.outKey)return p.out;let i=Ci(t);for(ri(i,n);!i.result&&!i.holder&&i.t<t.t+8;)We(i);let s={result:i.result,holder:i.holder?ie(i,i.holder).p:null,recvPt:null,pressT:null,pressBy:null};if(s.ghost=i.pl.map(r=>r.pos.slice()),!i.result&&i.holder){s.recvPt=ie(i,i.holder).pos.slice();let r=i.t,o=!Pt&&i.onScript;for(;!o&&!i.result&&i.holder&&i.t<r+Dy;)We(i);i.result&&i.result.type==="late"&&!i.result.timeout&&(s.pressT=i.result.t-r,s.pressBy=i.result.by)}return p.outKey=e,p.out=s,p.out}var Dy=.7;function Uy(n){let t=n.result;if(!Pt)return t?t.type==="goal"?"\u5FC5\u8FDB\uFF01":Kh(t):n.holder?n.pressT!==null?"\u80FD\u63A5\uFF0C\u5FEB\u51FA\u7403":"\u677E\u624B\u4F20\u7403":"";if(t&&t.type==="goal")return"\u5FC5\u8FDB\uFF01\u677E\u624B\u7834\u95E8";if(t){let e=t.by?t.by.name:"",i=e.includes("\u95E8\u5C06")?e:`\u95E8\u5C06 ${e}`;return{save:`\u4F1A\u88AB ${i} \u6251\u51FA`,claim:`\u4F1A\u88AB ${i} \u6CA1\u6536`,block:`\u4F1A\u88AB ${e} \u5C01\u5835`,intercept:`\u4F1A\u88AB ${e} \u65AD\u4E0B`,tackled:`${t.receiver?t.receiver.name+" ":""}\u505C\u7403\u4F1A\u88AB ${e} \u62A2\u8D70`,offside:`${e} \u8D8A\u4F4D`,out:"\u4F1A\u51FA\u754C",wide:"\u4F1A\u5C04\u504F",dead:"\u6CA1\u4EBA\u63A5\u5F97\u5230",late:"\u4F1A\u88AB\u62A2\u65AD"}[t.type]||"\u8FD9\u811A\u4F1A\u5931\u8D25"}return n.holder?n.pressT!==null?`${n.holder.name}\u53EF\u63A5 \xB7 ${n.pressT.toFixed(1)} \u79D2\u540E${n.pressBy?.name||"\u5BF9\u624B"}\u4F1A\u62A2\u65AD`:`\u80FD\u4F20\u5230 ${n.holder.name}`:""}function Ny(n,t,e){let i=n.result,s=i&&i.type!=="goal",r=!s&&n.pressT!==null;if(p.verdict={text:Uy(n),bad:!!s,warn:r},za.visible=!1,Cy(!!i&&i.type==="goal",i&&i.goalZ),p.recvId=!s&&n.holder?n.holder.id:null,p.recvId&&n.recvPt&&Zr(n.recvPt)?Xy(n.recvPt,r?Zf:eo):ci(),!s)return Hn(),r&&n.pressBy&&(p.dangerId=n.pressBy.id),[t,e];p.dangerId=i.by&&i.type!=="offside"?i.by.id:null,Jf(i.gap&&Zr(i.gap.at,i.gap.reach)?i.gap:null,i.point&&Zr(i.point)?i.point:null);let o=t.concat(e.slice(1)),a=i.point;if(!a)return[t,e];let l=-1,c=3;for(let h=0;h<o.length;h++){let u=Math.hypot(o[h][0]-a[0],o[h][2]-a[1]);u<c&&(c=u,l=h)}return l<0||l>=o.length-1?[t,e]:(Ga(za,o.slice(l).map(h=>[h[0],h[1]+.02,h[2]])),za.visible=!0,l<t.length?[l===0?[o[0],o[0]]:o.slice(0,l+1),[]]:[t,o.slice(t.length-1,l+1)])}var Va=1.6,qr=12,cs=new ve;se.add(cs);var on=new ve;se.add(on);function zh(n,t){return{body:new Ri({color:n,dashSize:6,gapSize:4,transparent:!0,opacity:t,depthWrite:!1}),head:new fe({color:n,transparent:!0,opacity:t,depthWrite:!1,side:Ce})}}var $r={att:zh("#f2f4e9",.74),key:zh("#ffe16b",1),def:zh("#ffa190",.62)};function Fy(){let n=new te;n.setAttribute("position",new Wt(new Float32Array(qr*3),3)),n.setAttribute("lineDistance",new Wt(new Float32Array(qr),1));let t=new sn(n,$r.att.body),e=new It(new te,$r.att.head);return e.geometry.setAttribute("position",new Wt(new Float32Array(9),3)),t.renderOrder=e.renderOrder=3,t.frustumCulled=e.frustumCulled=!1,cs.add(t,e),{body:t,head:e}}function Oy(n,t,e){n.body.material=e.body,n.head.material=e.head,e.body.scale=1/p.k;let{position:i,lineDistance:s}=n.body.geometry.attributes,r=0,o=0,a=0;for(let _=0;_<t.length;_++){let[x,m]=t[_];if(_>0){let b=x-t[_-1][0],w=m-t[_-1][1],v=Math.hypot(b,w);r+=v,v>.001&&(o=b/v,a=w/v)}i.setXYZ(_,x,.07,m),s.setX(_,r)}i.needsUpdate=s.needsUpdate=!0;let[l,c]=t[t.length-1],h=Math.min(9*p.k,r*.4),u=h*.47,d=l-o*h,f=c-a*h,g=n.head.geometry.attributes.position;g.setXYZ(0,l,.07,c),g.setXYZ(1,d-a*u,.07,f+o*u),g.setXYZ(2,d+a*u,.07,f-o*u),g.needsUpdate=!0,n.body.visible=n.head.visible=!0}function Hh(n){n.body.visible=n.head.visible=!1}function ky(n,t,e){let i=Ci(n),s=i.pl.map(a=>[a.pos.slice()]),r=Math.round(t/as),o=1;for(let a=1;a<=r;a++)We(i),a>=Math.round(o*r/(e-1))&&(i.pl.forEach((l,c)=>s[c].push(l.pos.slice())),o++);return s}var Zh=()=>p.aiming&&p.dragged&&p.mode==="play";function By(){let n=p.W,t=p.mode==="play"&&n&&!n.result&&(p.replay?p.replay.lines:n.holder);if(cs.visible=!!t,!t)return;if(p.predT!==n.t&&(p.pred=p.replay?p.replay.playback.recording.players.map(i=>Array.from({length:qr},(s,r)=>bf(i.points,n.t+r*Va/(qr-1)))):ky(n,Va,qr),p.predT=n.t),Zh()){cs.visible=!1;return}let e=n.ball;p.actors.forEach((i,s)=>{i.arrow||(i.arrow=Fy());let r=n.pl[s];if(r.id===n.holder||!Pt&&!p.replay&&n.onScript&&r.id!==p.level.beats[n.beat+1]?.holder){Hh(i.arrow);return}let o=p.pred[s].map(d=>d.slice()),a=o[o.length-1],l=Math.hypot(a[0]-o[0][0],a[1]-o[0][1]);if(l<1.2){Hh(i.arrow);return}if(!p.replay&&r.role!=="att"){let d=Math.hypot(o[0][0]-e[0],o[0][1]-e[1])-Math.hypot(a[0]-e[0],a[1]-e[1]);if(!(Math.hypot(a[0]-e[0],a[1]-e[1])<7&&d>1.5)){Hh(i.arrow);return}}let c=Math.hypot(o[1][0]-o[0][0],o[1][1]-o[0][1])||1;o[0]=[o[0][0]+(o[1][0]-o[0][0])/c*Math.min(.9,c),o[0][1]+(o[1][1]-o[0][1])/c*Math.min(.9,c)];let h=l/Va>4.5,u=r.role==="att"?h?$r.key:$r.att:$r.def;Oy(i.arrow,o,u)})}var Kf=new pa(1,4);function Zr(n,t=0){let[e,i]=Li(n[0],n[1]),[s,r]=Li(p.aim[0],p.aim[1]);return Math.hypot(e-s,i-r)>qf+7+t/p.k}function zy(n){if(!n.ghost){let t=n.p.role==="att"?"#f4f7ea":"#ff9582",e=new It(Kf,new fe({color:t,depthWrite:!1}));e.rotation.x=-Math.PI/2;let i=new te;i.setAttribute("position",new Wt(new Float32Array(6),3)),i.setAttribute("lineDistance",new Wt(new Float32Array(2),1));let s=new sn(i,new Ri({color:t,dashSize:5,gapSize:4,transparent:!0,opacity:.75,depthWrite:!1}));s.frustumCulled=!1,on.add(e,s),n.ghost={g:e,link:s}}return n.ghost}function Hy(n,t){let e=p.W;on.visible=n.kind!=="shot",on.visible&&p.actors.forEach((i,s)=>{let r=e.pl[s],o=t.ghost[s],a=i.g.position,l=Math.hypot(o[0]-a.x,o[1]-a.z),c=(r.id===p.recvId||r.id===p.dangerId)&&l>.6;if(!i.ghost&&!c)return;let{g:h,link:u}=zy(i);if(u.visible=c,h.visible=c&&r.id!==p.recvId&&Zr(o),!c)return;h.position.set(o[0],.08,o[1]),h.scale.setScalar(4*p.k);let{position:d,lineDistance:f}=u.geometry.attributes;d.setXYZ(0,a.x,.08,a.z),d.setXYZ(1,o[0],.08,o[1]),f.setX(1,l),d.needsUpdate=f.needsUpdate=!0,u.material.scale=1/p.k})}var Di=new ve;se.add(Di);var Qf=new Ri({color:"#ffd54a",dashSize:.8,gapSize:.5,transparent:!0,opacity:.9}),jf=new sn(new te,Qf),js=new It(new Ai(.6,.9,28),new fe({color:"#ffd54a",transparent:!0,opacity:.8,depthWrite:!1}));js.rotation.x=-Math.PI/2;Di.add(jf,js);Di.visible=!1;var zn=new ve;zn.name="goalReplayLines";zn.visible=!1;se.add(zn);function tp(){for(let n of[...zn.children])n.geometry.dispose(),n.material.dispose(),zn.remove(n);zn.visible=!1}function Vy(n){tp();for(let e of n.players){let i=new Ri({color:e.role==="att"?"#ffffff":"#ff6b6b",dashSize:.55,gapSize:.35,transparent:!0,opacity:e.role==="att"?.5:.2,depthWrite:!1}),s=new sn(new te().setFromPoints(e.points.map(r=>new P(r[1],.08,r[2]))),i);s.computeLineDistances(),s.renderOrder=2,s.userData.player=e,zn.add(s)}let t={ground:"#5dff9a",loft:"#6fc3ff",curve:"#c89bff",shot:"#ffd54a"};for(let e of n.passes){let i=e.points.map(o=>[o[1],Math.max(.14,o[2])+.04,o[3]]),s=new sn(new te().setFromPoints(i.map(o=>new P(...o))),new Fn({color:t[e.kind],transparent:!0,opacity:.9,depthWrite:!1})),r=new It(new te,new fe({color:t[e.kind],side:Ce,transparent:!0,opacity:.65,depthWrite:!1}));ep(r,i,.07),r.renderOrder=3,s.renderOrder=4,s.userData.pass=e,s.userData.ribbon=r,zn.add(r,s)}}function Ga(n,t){n.geometry.dispose(),n.geometry=new te().setFromPoints(t.map(e=>new P(e[0],e[1],e[2]))),n.material.isLineDashedMaterial&&n.computeLineDistances()}function ep(n,t,e){let i=[];for(let r=0;r<t.length-1;r++){let o=t[r],a=t[r+1],l=a[0]-o[0],c=a[2]-o[2],h=Math.hypot(l,c)||1;l/=h,c/=h;let u=-c*e,d=l*e;i.push(o[0]+u,o[1]+.05,o[2]+d,o[0]-u,o[1]+.05,o[2]-d,a[0]+u,a[1]+.05,a[2]+d),i.push(o[0]-u,o[1]+.05,o[2]-d,a[0]-u,a[1]+.05,a[2]-d,a[0]+u,a[1]+.05,a[2]+d)}n.geometry.dispose();let s=new te;s.setAttribute("position",new Wt(i,3)),n.geometry=s}var Vh=null;function rr(){if(!Vh)try{Vh=new(window.AudioContext||window.webkitAudioContext)}catch{}return Vh}function Rn(n,t,e="sine",i=.2,s=0){let r=rr();if(!r)return;let o=r.createOscillator(),a=r.createGain();o.type=e,o.frequency.value=n,s&&o.frequency.exponentialRampToValueAtTime(Math.max(30,n+s),r.currentTime+t),a.gain.setValueAtTime(i,r.currentTime),a.gain.exponentialRampToValueAtTime(.001,r.currentTime+t),o.connect(a).connect(r.destination),o.start(),o.stop(r.currentTime+t)}function Ks(n,t=.25,e=900){let i=rr();if(!i)return;let s=Math.floor(i.sampleRate*n),r=i.createBuffer(1,s,i.sampleRate),o=r.getChannelData(0);for(let h=0;h<s;h++)o[h]=(Math.random()*2-1)*Math.pow(1-h/s,.6)*Math.min(1,h/(i.sampleRate*.25));let a=i.createBufferSource();a.buffer=r;let l=i.createBiquadFilter();l.type="bandpass",l.frequency.value=e,l.Q.value=.6;let c=i.createGain();c.gain.value=t,a.connect(l).connect(c).connect(i.destination),a.start()}var Lf=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},Bn={kick:()=>{Rn(140,.12,"sine",.5,-80),Ks(.06,.2,2e3)},receive:()=>Rn(420,.07,"triangle",.15),whistle:()=>{Rn(2300,.35,"square",.06)},goal:()=>{Ks(2.4,.35,700),Rn(523,.2,"triangle",.15),setTimeout(()=>Rn(659,.2,"triangle",.15),120),setTimeout(()=>Rn(784,.35,"triangle",.15),240)},slow:()=>Rn(220,.25,"sine",.12,200),lock:()=>{Rn(880,.08,"triangle",.12),setTimeout(()=>Rn(1320,.12,"triangle",.12),70)},save:()=>{Ks(.16,.3,480),Rn(180,.16,"sine",.35,-90)},thud:()=>{Ks(.1,.26,320),Rn(120,.12,"sine",.3,-60)},net:()=>{Ks(.32,.22,1500)},crowd:(n=1)=>{Ks(.9,.16*n,520)}};function np(n,t=128,e=128){let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new Oe(i);return s.colorSpace=de,s}var Ja=(()=>{let t=new we(.46,.26),e=new oa(t,new fe({side:Ce,transparent:!0,opacity:.95,depthWrite:!1}),150);e.instanceMatrix.setUsage(Ld),e.frustumCulled=!1,e.visible=!1,e.renderOrder=6;let i=["#ffd54a","#ff6b5e","#3dff7a","#6fc3ff","#ffffff","#ff9f1a"],s=Array.from({length:150},()=>({p:new P,v:new P,r:[0,0,0],spin:[0,0,0],on:!1}));for(let c=0;c<150;c++)e.setColorAt(c,new Bt(i[c%i.length]));let r=new Ie,o=0;function a(c,h,u){o=0,e.visible=!0;for(let d of s){d.p.set(c+(Math.random()-.5)*1.6,h+Math.random()*.8,u+(Math.random()-.5)*1.6);let f=Math.random()*Math.PI*2,g=5+Math.random()*10;d.v.set(Math.cos(f)*g*.5+2.5,7+Math.random()*9,Math.sin(f)*g),d.r=[Math.random()*6,Math.random()*6,Math.random()*6],d.spin=[(Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14],d.on=!0}}function l(c){if(!e.visible)return;o+=c;let h=Math.max(1,p.k/.05);s.forEach((u,d)=>{u.on&&(u.v.y-=16*c,u.v.multiplyScalar(1-.7*c),u.p.addScaledVector(u.v,c),u.p.y<.08&&(u.p.y=.08,u.v.set(0,0,0),u.on=!1),u.r[0]+=u.spin[0]*c,u.r[1]+=u.spin[1]*c,u.r[2]+=u.spin[2]*c),r.position.copy(u.p),r.rotation.set(u.r[0],u.r[1],u.r[2]),r.scale.setScalar(h),r.updateMatrix(),e.setMatrixAt(d,r.matrix)}),e.instanceMatrix.needsUpdate=!0,e.material.opacity=.95*Math.min(1,Math.max(0,(9-o)/1.5)),o>9&&(e.visible=!1)}return{mesh:e,burst:a,update:l}})();se.add(Ja.mesh);var ip=6,Gy=np((n,t,e)=>{n.strokeStyle="#fff",n.lineWidth=9,n.beginPath(),n.arc(t/2,e/2,t*.36,0,Math.PI*2),n.stroke(),n.lineWidth=3,n.globalAlpha=.5,n.beginPath(),n.arc(t/2,e/2,t*.24,0,Math.PI*2),n.stroke()}),Ka=Array.from({length:ip},()=>{let n=new En(new hn({map:Gy,transparent:!0,depthWrite:!1,blending:wr}));return n.visible=!1,n.renderOrder=7,se.add(n),{mesh:n,t:0,on:!1,x:0,z:0,size:1}}),Wy=0;function Wa(n,t,e="#ffffff",i=4,s=.2){let r=Ka[Wy++%ip];r.on=!0,r.t=0,r.x=n,r.z=t,r.size=i,r.y=s,r.mesh.visible=!0,r.mesh.material.color.set(e)}var Pi=new It(Kf,new fe({color:eo,depthWrite:!1}));Pi.rotation.x=-Math.PI/2;Pi.visible=!1;se.add(Pi);function Xy(n,t){Pi.visible=!0,Pi.material.color.set(t),Pi.scale.setScalar(5*p.k),Pi.position.set(n[0],.09,n[1])}var ci=()=>{Pi.visible=!1},hs=new ve;hs.visible=!1;se.add(hs);var Jr=new It(new we(.2,68),new fe({color:"#38bdf8",transparent:!0,opacity:.55,depthWrite:!1}));Jr.rotation.x=-Math.PI/2;hs.add(Jr);var Yy=np((n,t,e)=>{n.font='bold 26px "Microsoft YaHei", sans-serif',n.textAlign="center",n.textBaseline="middle",n.beginPath(),n.moveTo(8,34),n.lineTo(t-8,34),n.lineTo(t-8,78),n.lineTo(t/2,100),n.lineTo(8,78),n.closePath(),n.fillStyle="rgba(5,42,60,0.9)",n.fill(),n.strokeStyle="#7dd3fc",n.lineWidth=4,n.stroke(),n.fillStyle="#bae6fd",n.fillText("\u8D8A\u4F4D",t/2,56)},120,108),Kr=Array.from({length:4},()=>{let n=new En(new hn({map:Yy,depthTest:!1,transparent:!0}));return n.visible=!1,n.renderOrder=12,se.add(n),n});function qy(){Ja.mesh.visible=!1;for(let n of Ka)n.on=!1,n.mesh.visible=!1;ci(),hs.visible=!1;for(let n of Kr)n.visible=!1}function $y(n){Ja.update(n);for(let t of Ka){if(!t.on)continue;t.t+=n;let e=t.t/.55;if(e>=1){t.on=!1,t.mesh.visible=!1;continue}t.mesh.position.set(t.x,t.y,t.z),t.mesh.scale.setScalar(t.size*(.35+e*1.2)*Math.max(1,p.k/.05)),t.mesh.material.opacity=(1-e)*(1-e)}}var as=rn.dt,sp="tacticalgoal.v1",Re={stars:{}};try{Re=JSON.parse(localStorage.getItem(sp))||Re}catch{}(!Re||typeof Re!="object"||Array.isArray(Re))&&(Re={stars:{}});(!Re.stars||typeof Re.stars!="object"||Array.isArray(Re.stars))&&(Re.stars={});for(let n of Object.keys(Re.stars))Re.stars[n]=Math.max(0,Math.min(3,Math.floor(Number(Re.stars[n])||0)));var Zy=()=>{try{localStorage.setItem(sp,JSON.stringify(Re))}catch{}},p={mode:"menu",level:null,levelIdx:0,W:null,actors:[],prev:[],prevBall:[0,0],prevBallY:.11,acc:0,rate:0,auto:!1,demoSeen:!1,fails:{},hintOn:!1,hintUsed:!1,loft:!1,aiming:!1,aim:null,timeScale:.2,holdStart:0,holdEnd:1,lastHolder:null,wasOn:!0,endTimer:0,flightEnd:null,k:.05,cam:{x:35,z:0,k:.05},pred:null,predT:-1,goalAnim:0,outKey:"",out:null,verdict:null,dangerId:null,goalOk:!1,goalOkT:0,goalOkZ:0,dragged:!1,downXY:[0,0],fx:{kick:null,dive:null,result:null,goalT:0},shake:0,endAnim:0,recvId:null,recvPt:null,offside:null,curve:!1,curveSign:1,curveStrength:1,lastGoal:null,replay:null};function rp(n){return!Pt&&!p.replay?n==="shot"?.85:1.45:n==="shot"?.5:p.auto?.8:1}function Jy(n){return Pt?n?p.auto?1.8:2.3:2.5:n?.75:.42}var Ky=6;function Qy(){for(let n of p.actors)se.remove(n.g),n.arrow&&(cs.remove(n.arrow.body,n.arrow.head),n.arrow.body.geometry.dispose(),n.arrow.head.geometry.dispose()),n.ghost&&(on.remove(n.ghost.g,n.ghost.link),n.ghost.g.material.dispose(),n.ghost.link.material.dispose(),n.ghost.link.geometry.dispose());p.actors=[]}function Qa(n,t={}){let e=t.level||pn[n],i=t.reuseActors&&p.level===e;pp(),p.levelIdx=n,p.level=e;let s=p.level;if(!i){Qy();for(let r of s.players)p.actors.push(_y(r,r.role==="gk"?s.teams.gk:s.teams[r.role==="att"?"att":"def"]))}cs.visible=on.visible=!1,p.W=Zs(s),p.prev=p.W.pl.map(r=>r.pos.slice()),p.prevBall=p.W.ball.slice(),p.prevBallY=p.W.ballY,p.acc=0,p.auto=!!t.auto,p.hintOn=!1,p.hintUsed=!1,io(!1),ja(!1),p.lastHolder=null,p.wasOn=!0,p.endTimer=0,p.pred=null,p.predT=-1,p.aiming=!1,p.flightEnd=null,p.outKey="",p.out=null,p.verdict=null,Hn(),p.fx={kick:null,dive:null,result:null,goalT:0},p.shake=0,p.endAnim=0,p.recvId=null,p.recvPt=null,p.offside=null,qy(),es.length=0;for(let r of $h)r.visible=!1;Y("btnHint").classList.remove("on"),Y("hudTitle").textContent=`\u7B2C${n+1}\u5173 \xB7 ${Pt?s.title:pn[n].title}`,p.hudKey="",Y("sbAtt").textContent=s.teams.att.name||"\u8FDB\u653B\u65B9",Y("sbDef").textContent=s.teams.def.name||"\u9632\u5B88\u65B9",Y("sbAttChip").style.background=s.teams.att.shirt,Y("sbDefChip").style.background=s.teams.def.shirt,Y("sbScore").textContent="0 - 0",Y("sbScore").classList.remove("pop"),Y("scorebug").classList.remove("show"),op();for(let r of p.actors)r.heading=r.p.role==="att"?0:Math.PI,r.phase=0,r.ringPivot.visible=!0,r.fade=1;vp(0),ao(0,!0)}function op(){let n=p.W,t=p.level;if(!n||!t)return;if(!Pt){if(p.hudKey==="training")return;p.hudKey="training";let f=Y("hudMatch");f.setAttribute("aria-label",`\u7B2C${p.levelIdx+1}\u5173\uFF0C\u5171${pn.length}\u5173`),f.innerHTML=pn.map((g,_)=>`<i class="${_<=p.levelIdx?"lit":""}"></i>`).join("");return}if(p.replay){let{recording:f}=p.replay.playback;Y("hudMatch").textContent=`\u6211\u7684\u8FDB\u7403\u56DE\u653E \xB7 ${f.decisions.length} \u811A\u914D\u5408 \xB7 ${"\u2605".repeat(f.goal.stars)}`,Y("hudMatch").style.color="",Y("hudMatch").classList.remove("lost"),Y("hudMatch").title="\u672C\u6B21\u901A\u5173\u914D\u5408\u56DE\u653E";return}let e=n.result?n.result.t:n.t,i=Gr(t),s=n.kicks.length,r=(p.mode==="play"||p.mode==="end")&&!p.auto,o=Math.max(0,i.time-(r?e:0)).toFixed(1),a=n.kicks.some(f=>f.kind==="loft"),l=`${r}|${s}|${o}|${a}`;if(l===p.hudKey)return;p.hudKey=l;let c=r&&(s>i.kicks||e>i.time),h=r?s:0,u="";for(let f=0;f<Math.max(i.kicks,h);f++)u+=`<i class="${f>=i.kicks?"over":f<h?"used":""}"></i>`;let d=Y("hudMatch");d.classList.toggle("lost",c),d.title=`\u4E09\u661F\u6761\u4EF6\uFF1A${i.kicks} \u811A\u5185\u3001\u6BD4\u8D5B\u65F6\u95F4 ${i.time.toFixed(1)} \u79D2\u5185\u8FDB\u7403${i.loftRequired?"\uFF0C\u5E76\u7528\u5230\u9AD8\u7403":""}\uFF0C\u5168\u7A0B\u4E0D\u5F00\u63D0\u793A`,d.innerHTML=`<span class="par-star">\u2605\u2605\u2605</span><span class="par-pips">${u}</span><span class="par-time">${o}s</span>${i.loftRequired?`<span class="par-loft${a?" done":""}">\u2934${a?" \u2713":""}</span>`:""}`}function He(n){n||(p.lastGoal=null),n&&(p.demoSeen=!0),no(),Dt("intro"),Dt("result"),Dt("menu"),Dt("gift"),Qa(p.levelIdx,{auto:n,reuseActors:!0}),p.mode="play",Je("topbar"),Je("controls"),Y("btnHint").classList.toggle("hidden",n),Y("btnLoft").classList.toggle("hidden",n||!Pt),Y("btnCurve").classList.toggle("hidden",n||!Pt),ap(),n&&Pt&&ns("\u25B6 \u6807\u51C6\u89E3\u6CD5\u6F14\u793A\u4E2D\u2026")}function ap(){let n=p.W;p.lastHolder=n.holder,p.holdStart=n.t;let t=Vn();if(!Pt&&t&&!p.auto){for(;n.holder&&!n.result&&n.t<t.real.t-1e-9;)We(n);if(_p(),n.result){Jh();return}p.timeScale=0,io(t.real.kind==="loft"),Dt("decision")}else{p.holdEnd=_f(n);let e=Math.max(as,p.holdEnd-n.t-as),i=t?Math.max(as,t.real.t-n.t):e;p.timeScale=p.auto?Pt?.5:1:Math.min(.2,Math.min(e,i)/Ky),Y("decision").classList.toggle("hidden",!Pt&&p.auto)}if(p.pred=null,p.predT=-1,p.auto||Je("controls"),lp(),n.kicks.length){Bn.receive(),p.auto||Bn.slow();let e=ie(n,n.holder);Wa(e.pos[0],e.pos[1],eo,5)}(n.onScript||p.auto)&&or()}function lp(){let n=!p.auto&&p.W.ball[0]>25&&(Pt||!p.W.onScript||Vn()?.real.kind==="shot");Y("btnNear").classList.toggle("hidden",!n),Y("btnFar").classList.toggle("hidden",!n),Y("controls").classList.toggle("shooting",n)}function Xa(n){let t=p.W;Bn.kick(),p.lastHolder=null,p.aiming=!1,Cn.visible=!1,hi.visible=!1,on.visible=!1,Di.visible=!1,Hn(),p.verdict=null,p.loft&&io(!1),p.curve&&ja(!1),Dt("decision"),Y("btnNear").classList.add("hidden"),Y("btnFar").classList.add("hidden"),p.auto||Dt("banner"),Pt||Dt("controls");let e=Ci(t);for(;!e.result&&!e.holder&&e.t<t.t+8;)We(e);p.flightEnd=e.result?e.result.point||e.ball:e.ball.slice(),p.flightK=p.cam.k;let i=performance.now();p.fx.kick={id:n.holder,t0:i,kind:n.kind},p.fx.dive=null,ci(),p.recvId=null;let s=ie(t,n.holder).pos;Wa(s[0],s[1],n.kind==="shot"?"#ffb347":"#ffffff",n.kind==="shot"?5:3.5),n.kind==="shot"&&(p.shake=Math.max(p.shake,.32)),jy(t,e,i),t.result&&Jh()}function jy(n,t,e){let i=t.result;if(n.result||!n.flight||!i||!["goal","save","wide"].includes(i.type))return;let s=n.pl.findIndex(x=>x.role==="gk");if(s<0)return;let r=i.type==="goal"?i.goalZ:i.point[1],o=i.type==="save"?i.point[0]:ot.HL;if(i.type==="wide"&&Math.abs(r)>ot.GOAL_HW+2.4)return;let a=rp(n.flight.kick.kind),l=(i.t-n.t)/a*1e3,c=Ci(n),h=i.t-400/1e3*a;for(;!c.result&&c.t<h-1e-9;)We(c);let u=c.pl[s].pos.slice(),d=Math.atan2(-(n.ball[1]-u[1])*.3,Math.min(-1,n.ball[0]-u[0])),f=o-u[0],g=r-u[1],_=f*Math.sin(d)+g*Math.cos(d);p.fx.dive={id:n.pl[s].id,t0:e+Math.max(0,l-400),heading:d,anchor:u,side:_>=0?1:-1,lat:Math.abs(_),fwdW:f*Math.cos(d)-g*Math.sin(d),saved:i.type==="save",full:!1,shift:0,fwd:0}}function tM(){p.wasOn=!1,p.hintOn&&!p.auto&&or()}function Jh(){let n=p.W.result;if(n.type==="goal"&&!p.auto){let r={hintUsed:p.hintUsed,demoSeen:p.demoSeen};p.lastGoal={recording:Na(p.W,r),world:Ci(p.W),flags:r,levelIdx:p.levelIdx,dbg:p.dbg},p.dbg||(p.lastGoal.persisted=wf(p.lastGoal.recording,r))}p.mode="end",p.endTimer=0,Dt("banner"),p.replay&&(p.acc=0),Dt("decision"),Dt("controls"),Y("btnNear").classList.add("hidden"),Y("btnFar").classList.add("hidden"),p.aiming=!1,Cn.visible=!1,hi.visible=!1,p.verdict=null;let t=Y("fx");t.className="",t.offsetWidth,t.className=n.type==="goal"?"goal":"bad",ci(),p.recvId=null,p.endAnim=0;let e=p.W,i=e.kicks[e.kicks.length-1],s=n.type==="tackled"?n.receiver?n.receiver.id:null:n.type==="late"?p.lastHolder:n.type==="block"&&n.instant&&i?i.holder:null;if(p.fx.result={type:n.type,byId:n.by?n.by.id:null,loserId:s,aerial:!!(n.gap&&n.gap.kind==="aerial"),t0:performance.now()},p.fx.deflect=eM(e,n),n.type==="goal"){Hn(),Bn.goal(),Bn.net(),nr(Pt?"GOAL!":"\u597D\u7403\uFF01"),p.goalAnim=0,Lf([30,50,120]);let r=Y("sbScore");r.textContent="1 - 0",r.classList.add("pop"),Y("scorebug").classList.add("show"),p.shake=.7,Ja.burst(ot.HL-2.5,2.2,n.goalZ),Wa(ot.HL,n.goalZ,"#ffe14a",9,1.2)}else nr(Kh(n),!0),Lf(45),n.type==="save"?(Bn.save(),Bn.crowd(.8),p.shake=.5):["block","intercept","tackled","late","claim"].includes(n.type)&&(Bn.thud(),p.shake=Math.max(p.shake,.28)),setTimeout(()=>{p.mode==="end"&&Bn.whistle()},260),n.point&&Wa(n.point[0],n.point[1],to,5),p.dangerId=n.by&&n.type!=="offside"?n.by.id:null,n.gap||n.point?Jf(n.gap||null,n.point):Hn()}function eM(n,t){let e=n.flight&&n.flight.kick.dir?n.flight.kick.dir:[1,0];if(t.type==="save"){let i=p.fx.dive,s=t.by?ie(n,t.by.id):null,r=s&&Math.sign(t.point[1]-s.pos[1])||1,o=i&&i.full?.95:.25,a=Math.hypot(-.55,r*o);return[-.55/a,r*o/a]}if(t.type==="block"&&t.instant&&t.by&&t.point){let i=ie(n,t.by.id).pos,s=t.point[0]-i[0],r=t.point[1]-i[1],o=Math.hypot(s,r)||1;return[s/o,r/o]}if(t.type==="block"){let i=t.point&&t.point[1]>=0?1:-1,s=2.35*i;return[e[0]*Math.cos(s)-e[1]*Math.sin(s),e[0]*Math.sin(s)+e[1]*Math.cos(s)]}return e.slice()}function Je(n){Y(n).classList.remove("hidden")}function Dt(n){Y(n).classList.add("hidden")}var jr=0;function ns(n,t=0){let e=Y("banner");e.textContent=n,Je("banner"),clearTimeout(jr),t&&(jr=setTimeout(()=>Dt("banner"),t))}function Vn(){let n=p.W;if(!n||!n.onScript||n.beat<0)return null;let t=p.level.beats[n.beat];return t&&t.holder===n.holder?t:null}function or(){let n=Vn();if(!Pt){p.auto?ns("\u6F14\u793A\u4E2D"):p.hintOn&&!n&&p.W?.holder?ns("\u91CD\u6765\u53EF\u770B\u63D0\u793A"):Dt("banner");return}p.hintOn&&n?ns("\u{1F4A1} "+n.tip):p.hintOn&&p.W&&!p.W.onScript?ns("\u9632\u7EBF\u5DF2\u8FDB\u5165\u52A8\u6001\u76EF\u9632\uFF0C\u70B9\u53F3\u4E0A\u89D2\u300C\u21BB\u300D\u91CD\u6765\u53EF\u67E5\u770B\u6807\u51C6\u8DEF\u7EBF"):p.level?.id==="ch3_11_chip"&&p.W&&p.W.kicks.length===0&&!p.auto&&!p.loft?ns("\u70B9\u5E95\u90E8\u300C\u9AD8\u7403\u300D\uFF0C\u6311\u4F20\u8D8A\u8FC7\u9632\u7EBF"):Dt("banner")}var Ya=navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches;function nM(n,t){let e=Y("thumbPad"),i=Ya&&Gn()&&(Pt||!n?.shot||p.aiming);if(e.classList.toggle("hidden",!i),Y("banner").classList.toggle("aiming",!!(i&&p.aiming&&p.touch)),!i)return;let s=p.aiming&&p.touch,r=Ui(),o=s?p.downXY:r?[innerWidth/2,t.top-72]:[Math.min(104,innerWidth*.14),Math.min(innerHeight*.61,t.top-70)],a=!s&&n,[l,c]=s?p.touch.move:a?Ta(p.W.ball,n.to,sr()):[0,0];e.style.left=o[0]+"px",e.style.top=o[1]+"px",e.style.setProperty("--dx",l+"px"),e.style.setProperty("--dy",c+"px"),e.style.setProperty("--length",Math.hypot(l,c)+"px"),e.style.setProperty("--angle",Math.atan2(c,l)+"rad"),e.classList.toggle("demo",!!a),e.classList.toggle("active",!!s),e.classList.toggle("cancel",!!s&&p.dragged&&!p.aim);let h="\u77ED\u6ED1\u7784\u51C6 \xB7 \u677E\u624B\u51FA\u7403";n&&(h=Vn().real.kind==="shot"?"\u6ED1\u5411\u7403\u95E8\u6216\u70B9\u6253\u8FDC\u89D2":"\u4ECE\u5706\u73AF\u6ED1\u52A8\uFF0C\u677E\u624B\u4F20\u7403"),Pt||(h=n?.text||"\u6ED1\u52A8\u4F20\u7403"),s&&(h=""),Y("thumbTip").textContent!==h&&(Y("thumbTip").textContent=h)}function Li(n,t,e=0){let i=new P(n,e,t).project(fn);return[(i.x+1)/2*window.innerWidth,(1-i.y)/2*window.innerHeight]}function iM(){let n=p.W;if(!Gn()||Pt&&(p.levelIdx!==0||Re.stars[p.level.id]))return null;let t=Vn();if(!t)return null;let e=Vr(n,t.real);if(!Pt){let r=e.kind==="shot";return{shot:r,to:r?[52.5,e.goalZ]:e.aim,text:p.level.cues[n.beat]}}if(e.kind==="shot")return{to:[52.5,e.goalZ],text:'<b>\u5C04\u95E8</b>\uFF1A\u6309\u4F4F\u7403\u573A\uFF0C\u628A\u7EBF<b>\u62D6\u8FDB\u7403\u95E8</b>\uFF0C\u51FA\u73B0<b style="color:#5dff9a">\u300C\u5FC5\u8FDB\u300D</b>\u518D\u677E\u624B'};let i=p.level.beats[n.beat+1],s=i?p.level.players.find(r=>r.id===i.holder):null;return{to:e.aim,text:`<b>\u4F20\u7403</b>\uFF1A\u6309\u4F4F\u7403\u573A\uFF0C\u62D6\u5230${s?` <b>${s.name}</b> `:"\u961F\u53CB"}<b>\u8DD1\u52A8\u65B9\u5411\u7684\u524D\u65B9</b>\uFF0C<b style="color:#5dff9a">\u7EBF\u53D8\u7EFF</b> = \u4F20\u5F97\u5230\uFF0C\u677E\u624B`}}var Df="";function sM(){let n=iM(),t=Ya&&!n?.shot?null:n,e=p.aiming&&p.dragged,i=p.mode==="end"&&!Y("result").classList.contains("hidden"),s=Y("coach");if(s.classList.toggle("hidden",!t||!Pt&&p.aiming),t&&(Pt||!p.aiming)){let b=e?p.verdict:null,w=e?b&&b.bad?'<b style="color:#ff8a80">\u7EBF\u662F\u7EA2\u7684</b>\uFF1A\u8FD9\u811A\u4F1A\u5931\u8D25\uFF0C\u6362\u4E2A\u843D\u70B9\u518D\u677E\u624B':b&&b.warn&&p.recvId?'<b style="color:#ffc94a">\u63A5\u7403\u540E\u6709\u903C\u62A2</b>\uFF0C\u53EF\u4EE5\u6362\u4E2A\u843D\u70B9\uFF0C\u6216\u63A5\u7403\u540E\u9A6C\u4E0A\u51FA\u7403':b&&!b.warn?'<b style="color:#5dff9a">\u7EBF\u662F\u7EFF\u7684</b>\uFF1A<b>\u677E\u624B</b>\u51FA\u7403\uFF01':"<b>\u677E\u624B</b>\u51FA\u7403 \xB7 \u62D6\u56DE\u7403\u65C1\u518D\u677E\u624B = \u53D6\u6D88":t.text;w!==Df&&(Y("coachText").innerHTML=w,Df=w)}let r=Y(p.replay?"replayControls":"controls").getBoundingClientRect();nM(n,r),t&&s.style.setProperty("--controls-height",r.height+"px");let o=i?Y("result").querySelector(".result-panel").getBoundingClientRect():null,a=o&&yp.matches;li.top=Math.max(Y("topbar").getBoundingClientRect().bottom,Y("decision").getBoundingClientRect().bottom)+10;let l=Ya&&p.mode==="play"&&!p.auto&&(Pt||!n?.shot);li.left=a?o.right+18:l&&!Ui()?Math.min(226,innerWidth*.34):li.side;let c=Math.min(window.innerHeight,r.height?r.top:1/0,t&&!s.classList.contains("hidden")?s.getBoundingClientRect().top:1/0,o&&!a?o.top:1/0);li.bottom=window.innerHeight-c+12,l&&Ui()&&(li.bottom+=174);let h=t&&!p.aiming&&!t.shot;if(Y("coachHand").classList.toggle("hidden",!h),!h)return;let u=Li(p.W.ball[0],p.W.ball[1]),d=Li(t.to[0],t.to[1]),f=performance.now()%1350/1350,g=De.smoothstep(f,.18,.72),_=u[0]+(d[0]-u[0])*g,x=u[1]+(d[1]-u[1])*g,m=Y("coachHand");m.style.transform=`translate(${_-20}px, ${x-20}px) scale(${f<.18?1.35-f*1.95:1})`,m.style.opacity=f<.08?f/.08:f>.86?(1-f)/.14:1}function nr(n,t){let e=Y("toast");e.textContent=n,e.className=t?"bad":"",e.offsetWidth,Je("toast"),clearTimeout(nr._t),nr._t=setTimeout(()=>Dt("toast"),Pt?1400:t?420:750)}function no(){pp(),p.aiming=!1,Cn.visible=!1,hi.visible=!1,on.visible=!1,Di.visible=!1,Hn(),ci(),p.recvId=null,p.verdict=null,clearTimeout(jr),Dt("banner"),Dt("toast"),Dt("aimChip"),Y("fx").className=""}function tr(n){if(Pt){location.replace("./index.html");return}let t=Gn();no(),p.mode="menu",Dt("intro"),Dt("result"),Dt("topbar"),Dt("decision"),Dt("controls"),Dt("banner"),Je("menu"),nf(pn,Re.stars,Number.isInteger(n)?n:p.levelIdx,ir,{replaySummary:Oh,onReplay:e=>mp(e,"menu"),onClose:()=>{if(!t)return ir(p.levelIdx);Dt("menu"),p.mode="play",Je("topbar"),Je("controls"),p.W.onScript||Je("decision"),or(),Wh=null}})}function ir(n){if(!Pt){p.levelIdx=n,p.demoSeen=!1,He(!1);return}rr(),no(),Dt("menu"),Dt("result"),p.demoSeen=!1,p.mode="intro",Qa(n);let t=p.level;Y("introMatch").textContent=t.match;let e=Gr(t);Y("introMinute").textContent=`${t.minute} \xB7 \u2605\u2605\u2605 ${e.kicks} \u811A\u5185\u3001\u6BD4\u8D5B\u65F6\u95F4 ${e.time.toFixed(1)} \u79D2\u5185\u8FDB\u7403${e.loftRequired?"\uFF0C\u5E76\u7528\u5230\u9AD8\u7403":""}`,Y("introTitle").textContent=t.title,Y("introStory").textContent=t.story,Y("introTeach").textContent=t.teach;let i=Oh(t.id);Y("btnIntroReplay").classList.toggle("hidden",!i),Y("introReplaySummary").textContent=i?uM(i):"",Je("intro"),Je("topbar"),Dt("decision"),Dt("controls")}Y("btnStart").onclick=()=>{rr(),He(!1)};Y("btnWatchFirst").onclick=()=>{rr(),He(!0)};Y("btnMenu").onclick=()=>tr();Y("btnRestart").onclick=()=>{p.replay?oo():p.level&&He(!1)};Y("btnLoft").onclick=()=>{io(!p.loft),or()};Y("btnCurve").onclick=()=>ja(!p.curve);Y("btnCurveSide").onclick=()=>{p.curveSign*=-1,so()};Y("curveStrength").oninput=n=>{p.curveStrength=Number(n.target.value),so()};Y("btnNear").onclick=()=>$a("near");Y("btnFar").onclick=()=>$a("far");Y("btnHint").onclick=()=>qa();function io(n){p.loft=n,n&&(p.curve=!1),Y("btnLoft").classList.toggle("on",n),so()}function ja(n){p.curve=n,n&&(p.loft=!1,Y("btnLoft").classList.remove("on")),so()}function so(){Y("btnCurve").classList.toggle("on",p.curve),Y("curveControls").classList.toggle("hidden",!p.curve||p.auto),Y("btnCurveSide").textContent=`${p.curveSign>0?"\u21B6":"\u21B7"} \u6362\u5F2F\u5411`,Y("curveStrengthValue").textContent=`${Math.round(p.curveStrength*100)}%`,p.aiming&&dp()}function cp(n,t){return af(n,t,p.loft,p.curve?p.curveSign*p.curveStrength:null,p.level.curveParams)}function hp(n,t=2400){ns(n),clearTimeout(jr),jr=setTimeout(()=>{p.mode==="play"?or():Dt("banner")},t)}function qa(){if(!Gn())return;let n=!p.hintUsed;p.hintOn=!p.hintOn,p.hintOn&&(p.hintUsed=!0),Y("btnHint").classList.toggle("on",p.hintOn),or(),p.hintOn&&n&&hp(Pt?"\u6CBF\u91D1\u8272\u865A\u7EBF\u7784\u51C6\uFF0C\u865A\u7EBF\u53D8\u7EFF\u65F6\u677E\u624B \xB7 \u6700\u9AD8 \u2605\u2605":"\u6CBF\u865A\u7EBF\u51FA\u7403 \xB7 \u6700\u591A\u4E24\u661F",Pt?2400:1500)}window.addEventListener("keydown",n=>{if(!(n.target.closest?.('input, textarea, select, [contenteditable="true"]')||n.repeat)){if(p.replay){n.key==="Escape"?Qh():n.code==="Space"&&!n.target.closest?.("button, a")?(n.preventDefault(),gp()):n.key.toLowerCase()==="r"&&oo();return}p.mode==="play"&&(Pt&&(n.key==="q"||n.key==="Q")?io(!p.loft):Pt&&(n.key==="c"||n.key==="C")?ja(!p.curve):(n.key==="x"||n.key==="X")&&p.curve?(p.curveSign*=-1,so()):n.key==="1"?$a("near"):n.key==="2"?$a("far"):n.key==="r"||n.key==="R"?p.level&&p.mode!=="menu"&&He(!1):n.key==="h"||n.key==="H"?qa():n.key==="Escape"&&ro())}});var Uf=new Ma,rM=new yn(new P(0,1,0),0);function oM(n){let t=Ke.domElement.getBoundingClientRect(),e=new ct((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1);Uf.setFromCamera(e,fn);let i=new P;return Uf.ray.intersectPlane(rM,i)?[i.x,i.z]:null}var Gn=()=>p.mode==="play"&&!p.auto&&p.W&&p.W.holder&&!p.W.result;function ro(){p.aiming=!1,p.dragged=!1,p.touch=null,p.aim=null,p.goalOk=!1,Cn.visible=!1,hi.visible=!1,on.visible=!1,Hn(),ci(),p.recvId=null,p.verdict=null,Dt("aimChip")}Ke.domElement.addEventListener("pointerdown",n=>{rr(),!(!Gn()||!n.isPrimary||p.aiming)&&(Ke.domElement.setPointerCapture(n.pointerId),p.pointerId=n.pointerId,p.touch=n.pointerType==="touch"?{from:p.W.ball.slice(),move:[0,0]}:null,p.aiming=!0,p.dragged=!1,p.aim=null,p.downXY=[n.clientX,n.clientY])});Ke.domElement.addEventListener("pointermove",n=>{if(!p.aiming||n.pointerId!==p.pointerId)return;let t=[n.clientX-p.downXY[0],n.clientY-p.downXY[1]];if(p.touch&&(p.touch.move=t),!p.dragged&&Math.hypot(...t)<=12)return;p.dragged=!0;let e=p.touch?Gd(p.touch.from,t,sr()):oM(n),i=!Pt&&Vn()?.real,s=i&&p.level.beats[p.W.beat+1];p.aim=s&&i.kind!=="shot"?Wd(p.W.ball,e,i.aim,ie(p.W,s.holder).pos,sr(),!!p.touch):e});Ke.domElement.addEventListener("pointerup",n=>{if(!p.aiming||n.pointerId!==p.pointerId)return;let{dragged:t,aim:e,touch:i}=p;if(ro(),!Gn())return;if(!t){hp("\u6ED1\u52A8\u7784\u51C6\uFF0C\u677E\u624B\u51FA\u7403",1100);return}if(!e)return;let s=p.W.ball;Math.hypot(e[0]-s[0],e[1]-s[1])<2.2||up(La(cp(s,e)))});for(let n of["pointercancel","lostpointercapture"])Ke.domElement.addEventListener(n,t=>{p.aiming&&t.pointerId===p.pointerId&&ro()});window.addEventListener("blur",()=>{p.aiming&&ro()});function up(n){if(!Gn())return;let t=ri(p.W,n);t&&Xa(t)}function $a(n){Gn()&&(p.W.ball[0]<25||!Pt&&Y("btnFar").classList.contains("hidden")||up({kind:"shot",corner:n}))}function dp(){if(!p.aiming||!p.aim||!Gn()){Cn.visible=!1,on.visible=!1,Hn(),ci(),p.recvId=null,p.verdict=null,p.goalOk=!1;return}let n=p.W.ball,t=Math.hypot(p.aim[0]-n[0],p.aim[1]-n[1]);if(hi.visible=p.aim[0]>ot.HL-11&&Math.abs(p.aim[1])<15,t<2.2){Cn.visible=!1,on.visible=!1,Hn(),ci(),p.recvId=null,p.verdict={text:"\u677E\u624B = \u53D6\u6D88",bad:!1,warn:!0},p.goalOk=!1;return}Cn.visible=!0;let e=Vr(p.W,La(cp(n,p.aim))),i=Pa(e);ai.visible=!1;let s=[[n[0],.12,n[1]]],r=[],o="#ffffff";if(e.kind==="shot"){o="#ff9f1a";for(let h of i)if(s.push([h[1],h[2],h[3]]),h[1]>=52.5)break;ai.visible=!0,ai.position.set(52.45,.5,De.clamp(e.goalZ,-8,8)),oi.visible=!1}else if(e.kind==="loft"){o="#6fc3ff";let h=!1;for(let u of i)(h?r:s).push([u[1],u[2],u[3]]),!h&&u[0]>=e.landT&&(h=!0,r.push([u[1],u[2],u[3]]));oi.visible=!0,oi.position.set(p.aim[0],.05,p.aim[1])}else{e.kind==="curve"&&(o="#c89bff");let h=!1;for(let u of i){let d=Math.hypot(u[1]-n[0],u[3]-n[1]);(h?r:s).push([u[1],.12,u[3]]),!h&&(e.kind==="curve"?e.targetT!==null&&u[0]>=e.targetT:d>=t)&&(h=!0,r.push([u[1],.12,u[3]]))}oi.visible=!0,oi.position.set(p.aim[0],.05,p.aim[1])}oi.scale.setScalar(qf*p.k);let a=La(e),l=Ly(a);[s,r]=Ny(l,s,r),p.goalOk?(o=$f,ai.scale.setScalar(1.8)):ai.scale.setScalar(1),!p.goalOk&&p.verdict&&!p.verdict.bad&&e.kind!=="shot"&&(o=p.verdict.warn?Zf:eo);let c=p.verdict.bad?to:o;ai.material.color.set(c),oi.material.color.set(c),Gf.color.set(o),Wf.color.set(o),Yr.material.color.set(o),p.goalOk||(Yr.material.opacity=.82),Ga(Xf,s),Ga(Yf,r.length>1?r:[s[s.length-1],s[s.length-1]]),ep(Yr,s,(p.goalOk?3:1.8)*p.k),Hy(a,l)}function Kh(n){return{intercept:"\u88AB\u65AD\uFF01",tackled:"\u505C\u7403\u88AB\u62A2\uFF01",block:"\u88AB\u5C01\u5835\uFF01",save:"\u6251\u51FA\uFF01",claim:"\u95E8\u5C06\u6CA1\u6536\uFF01",offside:"\u8D8A\u4F4D\uFF01",out:"\u51FA\u754C\uFF01",wide:"\u5C04\u504F\uFF01",dead:"\u65E0\u4EBA\u63A5\u5E94",late:n.timeout?"\u673A\u4F1A\u6CA1\u4E86":"\u88AB\u62A2\u65AD\uFF01"}[n.type]||"\u5931\u8D25"}function aM(n){let t=n.gap;if(!t||!n.by)return"";let e=`<b>${n.by.name}</b>`,i=t.dist.toFixed(2),s=t.reach.toFixed(2),r=Math.max(0,t.reach-t.dist).toFixed(2),o={ball:`\u7403\u7ECF\u8FC7\u65F6\u79BB ${e} \u53EA\u6709 <b>${i}m</b>\uFF0C\u4ED6\u80FD\u78B0\u5230\u7403\u7684\u8303\u56F4\u662F <b>${s}m</b>`,press:`${e} \u8D34\u5230\u63A5\u7403\u4EBA <b>${i}m</b> \u5185\uFF0C\u8FD1\u4E8E <b>${s}m</b> \u62A2\u65AD\u8DDD\u79BB`,aerial:`\u9AD8\u7403\u843D\u70B9 <b>${i}m</b> \u5185\u6709 ${e} \u5361\u4F4D\uFF0C\u8FD1\u4E8E <b>${s}m</b> \u4E89\u9876\u8DDD\u79BB`,shooter:`\u8D77\u811A\u65F6 ${e} \u79BB\u5C04\u95E8\u4EBA <b>${i}m</b>\uFF0C\u8FD1\u4E8E <b>${s}m</b> \u5C01\u5835\u8DDD\u79BB\uFF0C\u7403\u6CA1\u98DE\u51FA\u53BB`,turn:`${e} \u5728\u8EAB\u540E <b>${i}m</b>\uFF0C\u6321\u5728\u8F6C\u8EAB\u5C04\u95E8\u65B9\u5411\uFF08<b>${s}m</b> \u5185\u5373\u88AB\u5361\u6B7B\uFF09`}[t.kind];return o?`<div class="gap-line" style="margin-top:8px;padding:6px 10px;border-left:3px solid ${to};background:rgba(255,45,32,.12)">\u{1F4CF} ${o}${t.kind==="turn"?"":`\uFF0C\u5DEE <b>${r}m</b> \u5C31\u80FD\u8EB2\u5F00`}\u3002\u753B\u9762\u7EA2\u5708\u5C31\u662F\u4ED6\u7684\u8303\u56F4\u3002</div>`:""}function lM(n){return cM(n)+aM(n)}function cM(n){let t=n.by?n.by.name:"";switch(n.type){case"intercept":return n.gap&&n.gap.kind==="aerial"?`\u9AD8\u7403\u843D\u70B9\u88AB <b>${t}</b> \u5361\u4F4D\u9876\u8D70\u3002\u6311\u4F20\u8981\u540A\u5230\u961F\u53CB\u8EAB\u524D\u7684\u7A7A\u5F53\uFF0C\u843D\u70B9\u522B\u8D34\u7740\u9632\u5B88\u4EBA\u3002`:`\u4F20\u7403\u7EBF\u8DEF\u88AB <b>${t}</b> \u62E6\u622A\u3002\u7784\u51C6\u65F6<b style="color:#ff8a80">\u7EBF\u53D8\u7EA2</b>\u5C31\u662F\u4F1A\u88AB\u65AD\uFF1A\u6362\u4E2A\u89D2\u5EA6\u6216\u7B49\u4E00\u62CD\uFF0C\u62D6\u5230<b style="color:#5dff9a">\u7EBF\u53D8\u7EFF</b>\u518D\u677E\u624B\u3002`;case"block":return n.turnBlocked?`<b>${t}</b> \u6B63\u8D34\u5728\u8EAB\u540E\u5361\u6B7B\u8F6C\u8EAB\u8DEF\u7EBF\uFF01\u80CC\u8EAB\u63A5\u7403\u65F6\u8BF7\u987A\u7740\u8EAB\u4F53\u671D\u5411\u4E00\u811A\u56DE\u6572/\u5206\u8FB9\u505A\u5899\uFF0C\u4E0D\u8981\u5F3A\u884C\u5F80\u540E\u536B\u6000\u91CC\u8F6C\u8EAB\u6253\u95E8\u3002`:n.instant?`<b>${t}</b> \u5DF2\u7ECF\u5C01\u4F4F\u8FD1\u8EAB\u8D77\u811A\u89D2\u5EA6\uFF0C\u5F3A\u884C\u6253\u95E8\u76F4\u63A5\u649E\u5728\u5C01\u5835\u817F\u4E0A\u3002\u5148\u6A2A\u4F20\u8C03\u52A8\u6216\u505A\u5899\u62C9\u5F00\u5C04\u95E8\u7A97\uFF01`:`\u5C04\u95E8\u8DEF\u7EBF\u88AB <b>${t}</b> \u4FA7\u8EAB\u6ED1\u94F2\u5C01\u5835\u3002\u5BFB\u627E\u9632\u5B88\u4EBA\u591F\u4E0D\u7740\u7684\u7F1D\u9699\u6216\u5148\u6A2A\u6572\u53D8\u5411\u3002`;case"save":return`<b>${t}</b> \u6251\u51FA\u4E86\u8FD9\u811A\u5C04\u95E8\u3002\u786E\u4FDD\u5C04\u624B\u987A\u7740\u671D\u5411\u8FCE\u7403\u53D1\u529B\uFF0C\u5E76\u6293\u95E8\u5C06\u6A2A\u79FB\u77AC\u95F4\u6253\u8FDC\u89D2\u6216\u53CD\u811A\uFF01`;case"claim":return`\u7403\u88AB\u95E8\u5C06 <b>${t}</b> \u51FA\u51FB\u6CA1\u6536\u3002\u4F20\u5F97\u592A\u6DF1\uFF0C\u6216\u6162\u901F\u9AD8\u7403\u7ED9\u4E86\u95E8\u5C06\u51FA\u51FB\u65F6\u95F4\u3002`;case"offside":return`<b>${t}</b> \u8D8A\u4F4D\u4E86\uFF01\u51FA\u7403\u77AC\u95F4\u4ED6\u7AD9\u5728<b style="color:#7dd3fc">\u84DD\u8272\u8D8A\u4F4D\u7EBF</b>\u540E\u9762\u3002\u7B49\u4ED6\u5934\u9876\u7684\u300C\u8D8A\u4F4D\u300D\u724C\u6D88\u5931\uFF08\u56DE\u64A4\u5230\u7EBF\u5185\uFF09\u518D\u4F20\uFF0C\u6216\u5148\u56DE\u6572\u8FC7\u6E21\u4E70\u65F6\u95F4\u3002`;case"out":return"\u7403\u51FA\u754C\u4E86\uFF0C\u529B\u5EA6\u6216\u65B9\u5411\u504F\u5F97\u592A\u591A\u3002";case"wide":return"\u5C04\u95E8\u504F\u51FA\u4E86\u95E8\u6846\u3002";case"dead":return"\u7403\u505C\u4E0B\u6765\u4E5F\u6CA1\u4EBA\u63A5\u5F97\u5230\u3002\u770B\u961F\u53CB\u811A\u4E0B\u7684\u9EC4\u8272\u51B2\u523A\u7BAD\u5934\uFF0C\u628A\u843D\u70B9\u62D6\u5230\u7BAD\u5934\u524D\u65B9\uFF0C\u7EBF\u53D8\u7EFF\u5C31\u8BF4\u660E\u4ED6\u8FFD\u5F97\u4E0A\u3002";case"late":return n.timeout?"\u63A7\u7403\u56DE\u5408\u8017\u65F6\u8FC7\u4E45\uFF0C\u8FDB\u653B\u673A\u4F1A\u5DF2\u6D88\u6563\u3002":`<b>${t||"\u5BF9\u624B"}</b> \u4E0A\u62A2\u5B8C\u6210\u4E86\u65AD\u7403\uFF01\u88AB\u903C\u62A2\u65F6\u679C\u65AD\u628A\u7403\u4F20\u5BFC\u7ED9\u7A7A\u4F4D\u63A5\u5E94\u961F\u53CB\u3002`;case"tackled":return`<b>${n.receiver?n.receiver.name:"\u961F\u53CB"}</b> \u505C\u7403\u77AC\u95F4\u88AB <b>${t}</b> \u8D34\u8EAB\u6345\u8D70\u3002\u628A\u843D\u70B9\u62D6\u5230\u8FDC\u79BB\u9632\u5B88\u4EBA\u7684\u4E00\u4FA7\uFF0C\u6216\u6362\u4E00\u4E2A\u6CA1\u88AB\u8D34\u4F4F\u7684\u63A5\u5E94\u70B9\u3002`}return""}function hM(n,t){let e=n.kicks.length,i=n.kicks.some(a=>a.kind==="loft"),s=n.result.t,r=(a,l)=>`<div style="color:${a?"#8dffb0":"#ffb4a8"}">${a?"\u2713":"\u2717"} ${l}</div>`,o='<div style="margin-top:10px;padding:8px 12px;border-radius:10px;background:#ffffff10;text-align:left;font-size:13px;line-height:1.8"><b>\u4E09\u661F\u6761\u4EF6</b>';return o+=r(e<=t.kicks,`\u811A\u6570 \u2264 ${t.kicks}\uFF08\u4F60\u7528\u4E86 ${e} \u811A\uFF09`),o+=r(s<=t.time,`\u6BD4\u8D5B\u65F6\u95F4 \u2264 ${t.time.toFixed(1)}s\uFF08\u4F60\u7528\u4E86 ${s.toFixed(1)}s${s>t.time?"\uFF0C\u51FA\u7403\u518D\u679C\u65AD\u4E9B":""}\uFF09`),t.loftRequired&&(o+=r(i,"\u7528\u5230\u9AD8\u7403")),o+=r(!p.hintUsed,"\u5168\u7A0B\u4E0D\u5F00\u63D0\u793A"),o+=r(!p.demoSeen,"\u672C\u5C40\u6CA1\u5148\u770B\u6F14\u793A"),o+"</div>"}function fp({replayReturn:n=!1}={}){let t=p.W,e=t.result,i=p.level,s=e.type==="goal";Dt("toast");let r=Y("resTitle"),o=Y("resBtns");Y("btnGoalReplay").classList.add("hidden"),Y("replaySaveNotice").textContent="",o.innerHTML="";let a=(l,c,h)=>{let u=document.createElement("button");u.className="btn"+(h?" primary":""),u.textContent=l,u.onclick=c,o.appendChild(u)};if(p.auto)r.className="res-title win",r.textContent=Pt?"\u6807\u51C6\u89E3\u6CD5\u6F14\u793A":"\u8F6E\u5230\u4F60\u4E86\uFF01",Y("resStars").innerHTML="",Y("resText").innerHTML=Pt?i.beats.map((l,c)=>`${c+1}. ${l.tip}`).join("<br/>"):"",a("\u6211\u6765\u8E22",()=>He(!1),!0),a("\u518D\u770B\u4E00\u904D",()=>He(!0)),Pt&&a("\u5173\u5361\u5217\u8868",tr);else if(s){let l=Ii(t,{demoSeen:p.demoSeen,hintUsed:p.hintUsed});if(!p.dbg&&!n&&(Re.stars[i.id]=Math.max(Re.stars[i.id]||0,l),Zy()),r.className="res-title win",Y("resStars").innerHTML=Eh(l),Y("btnGoalReplay").classList.toggle("hidden",!p.lastGoal?.recording||p.lastGoal.recording.level.id!==i.id),p.lastGoal?.persisted===!1&&(Y("replaySaveNotice").textContent=Pt?"\u6D4F\u89C8\u5668\u672A\u80FD\u4FDD\u5B58\u56DE\u653E\uFF0C\u672C\u6B21\u4ECD\u53EF\u89C2\u770B\uFF1B\u5237\u65B0\u540E\u4E0D\u4F1A\u4FDD\u7559\u3002":"\u56DE\u653E\u4EC5\u672C\u6B21\u6709\u6548"),Pt){let c=Gr(i),h=t.kicks.length;r.textContent=i.id==="ch5_24_finale"?l===3?"\u7EC8\u7AE0\u8FBE\u6210\uFF01\u5B8C\u7F8E\u6536\u5B98\uFF01":"\u7EC8\u7AE0\u5B8C\u6210\uFF01":l===3?"\u5B8C\u7F8E\u7834\u9635\uFF01":"\u7834\u95E8\u901A\u5173\uFF01",l===3?Y("resText").innerHTML=`\u4EC5\u7528 <b>${h} \u811A</b>\uFF08${e.t.toFixed(1)}s\uFF09\u4E00\u5251\u5C01\u5589\uFF01\u7CBE\u51C6\u6293\u4F4F\u4E86\u5BF9\u624B\u7684\u671D\u5411\u6B7B\u89D2\uFF0C\u6253\u51FA\u6700\u4F73\u4F20\u7403\u4E0E\u6253\u95E8\uFF01`:p.demoSeen?Y("resText").innerHTML=`\u5DF2\u6F14\u7EC3\u638C\u63E1\u914D\u5408\u8282\u594F\uFF01\u70B9\u51FB\u300C\u6311\u6218 3 \u661F\u300D\u4E0D\u770B\u6F14\u793A\u72EC\u7ACB\u5728 <b>\u2264${c.kicks} \u811A</b>\u5185\u7834\u95E8\u5427\u3002`:p.hintUsed?Y("resText").innerHTML=`\u501F\u52A9\u6218\u672F\u63D0\u793A\u6495\u5F00\u4E86\u9632\u7EBF\uFF08${h} \u811A\uFF09\u3002\u4E0D\u5F00\u542F\u63D0\u793A\u5728 <b>\u2264${c.kicks} \u811A</b>\u5185\u7834\u95E8\u53EF\u62FF\u6EE1 3 \u661F\uFF01`:l===2?Y("resText").innerHTML=`\u597D\u7403\uFF01\u4F60\u7528 <b>${h} \u811A</b>\u914D\u5408\uFF08${e.t.toFixed(1)}s\uFF09\u6495\u5F00\u4E86\u9632\u7EBF\u3002\u672C\u5173\u6700\u4F18\u89E3\u4EC5\u9700 <b>\u2264${c.kicks} \u811A${c.loftRequired?"\uFF08\u542B\u9AD8\u7403\u8F6C\u79FB\uFF09":""}</b>\uFF0C\u8BD5\u8BD5\u62FF\u4E0B 3 \u661F\uFF01`:Y("resText").innerHTML=`\u7CBE\u5F69\u7684\u8010\u5FC3\u63A7\u7403\uFF01\u4F60\u901A\u8FC7 <b>${h} \u811A\u8FDE\u7EED\u4F20\u5BFC</b>\u62C9\u626F\u9632\u7EBF\u6210\u529F\u7834\u95E8\u8FC7\u5173\uFF01\u60F3\u6311\u6218 <b>\u2264${c.kicks} \u811A</b>\u4E00\u51FB\u5FC5\u6740\u7684 3 \u661F\u6700\u4F18\u89E3\u5417\uFF1F`,l<3&&(Y("resText").innerHTML+=hM(t,c)),p.levelIdx<pn.length-1&&a("\u4E0B\u4E00\u5173 \u25B6",()=>ir(p.levelIdx+1),!0),l<3?a("\u6311\u6218 3 \u661F \u21BB",()=>{p.demoSeen=!1,He(!1)},p.levelIdx>=pn.length-1):a("\u518D\u6765\u4E00\u6B21",()=>{p.demoSeen=!1,He(!1)},p.levelIdx>=pn.length-1),a("\u6807\u51C6\u89E3\u6CD5",()=>He(!0)),a("\u5173\u5361\u5217\u8868",tr)}else{let c=p.levelIdx===pn.length-1;r.textContent=c?"\u5168\u90E8\u901A\u5173\uFF01":l===3?"\u6F02\u4EAE\uFF01":"\u8FDB\u7403\u5566\uFF01",Y("resText").textContent="",c&&pn.every(h=>Re.stars[h.id])&&Th(Y("resStars")),a(c?"\u518D\u8E22\u4E00\u8F6E":"\u4E0B\u4E00\u5173",()=>ir(c?0:p.levelIdx+1),!0),a("\u9009\u5173",tr)}}else{p.fails[i.id]=(p.fails[i.id]||0)+1;let l=p.fails[i.id];if(r.className="res-title lose",r.textContent=Kh(e),Y("resStars").innerHTML="",!Pt)Y("resText").textContent="",a("\u518D\u6765\u4E00\u6B21",()=>He(!1),!0),l>=2?a("\u770B\u6F14\u793A",()=>He(!0)):a("\u770B\u63D0\u793A",()=>{He(!1),qa()});else{let c=lM(e);l>=2&&(c+='<br/><span style="color:#ffd54a">\u5361\u4F4F\u4E86\uFF1F\u70B9\u300C\u91CD\u6765+\u63D0\u793A\u300D\uFF1A\u91D1\u8272\u865A\u7EBF\u4F1A\u753B\u51FA\u6807\u51C6\u8DEF\u7EBF\uFF0C\u865A\u7EBF\u53D8\u7EFF\u5C31\u662F\u51FA\u7403\u65F6\u673A\uFF08\u901A\u5173\u6700\u9AD8 2 \u661F\uFF09\u3002</span>'),Y("resText").innerHTML=c,a("\u91CD\u6765 \u21BB",()=>He(!1),!0),a("\u91CD\u6765+\u63D0\u793A",()=>{He(!1),qa()}),l>=3&&a("\u770B\u6807\u51C6\u89E3\u6CD5",()=>He(!0)),a("\u5173\u5361\u5217\u8868",tr)}}Y("result").classList.toggle("peek",!0),Y("result").classList.toggle("win",s&&!p.auto),Je("result")}function pp(){p.replay=null,Dt("replayControls"),tp()}function uM(n){return`\u4E0A\u6B21\u901A\u5173 \xB7 ${"\u2605".repeat(n.stars)} \xB7 ${n.kicks} \u811A \xB7 ${n.seconds.toFixed(1)}s`}function mp(n,t){let e=Af(pn[n].id);if(!e){nr("\u8FD9\u4EFD\u56DE\u653E\u6682\u65F6\u65E0\u6CD5\u8FD8\u539F\uFF0C\u518D\u6B21\u901A\u5173\u53EF\u66F4\u65B0\u8BB0\u5F55",!0);return}p.lastGoal={...e,levelIdx:n,dbg:p.dbg,returnTo:t},oo()}function oo(){let n=p.lastGoal;if(!n?.recording)return;let t=p.replay?.lines??!0;Dt("result"),Dt("menu"),Dt("intro"),no(),Qa(n.levelIdx,{auto:!0,level:n.recording.level,reuseActors:!0});let e=Nh(n.recording);p.W=e.world,p.replay={playback:e,lines:t,paused:!1},Y("hudMatch").removeAttribute("title"),p.mode="play",p.dbgFreeze=!1,p.prev=p.W.pl.map(i=>i.pos.slice()),p.prevBall=p.W.ball.slice(),p.prevBallY=p.W.ballY,Vy(n.recording),Je("topbar"),Dt("controls"),Dt("decision"),Je("replayControls"),jh(),ao(0,!0)}function Qh(){if(!p.replay||!p.lastGoal)return;let n=p.lastGoal;if(n.returnTo==="menu"){p.levelIdx=n.levelIdx,tr(n.levelIdx);return}if(n.returnTo==="intro"){ir(n.levelIdx);return}no(),Qa(n.levelIdx,{level:n.recording.level,reuseActors:!0}),p.W=Ci(n.world),p.prev=p.W.pl.map(t=>t.pos.slice()),p.prevBall=p.W.ball.slice(),p.prevBallY=p.W.ballY,p.hintUsed=n.flags.hintUsed,p.demoSeen=n.flags.demoSeen,p.dbg=n.dbg,p.dbgFreeze=!1,p.mode="end",p.endTimer=3,p.goalAnim=2,p.hudKey="",p.fx.result={type:"goal",byId:null,loserId:null,aerial:!1,t0:performance.now()},Y("sbScore").textContent="1 - 0",Y("scorebug").classList.add("show"),Dt("controls"),Dt("decision"),Dt("banner"),fp({replayReturn:!0}),ao(0,!0)}function gp(){if(!(!p.replay||p.W.result)){if(p.replay.paused){let n=performance.now()-p.replay.pausedAt;for(let t of[p.fx.kick,p.fx.dive,p.fx.result])t&&(t.t0+=n);p.replay.paused=!1}else p.replay.paused=!0,p.replay.pausedAt=performance.now();jh()}}function jh(){if(!p.replay)return;let{recording:n}=p.replay.playback,t=Math.min(p.W.t,n.goal.t)-n.level.start,e=n.goal.t-n.level.start,i=p.W.result?"\u56DE\u653E\u7ED3\u675F":p.replay.paused?"\u5DF2\u6682\u505C":"\u6B63\u5728\u56DE\u653E",s=`${i}|${t.toFixed(1)}|${p.replay.lines}`;p.replay.uiKey!==s&&(p.replay.uiKey=s,Y("replayStatus").textContent=`${i} \xB7 ${n.decisions.length} \u811A \xB7 ${t.toFixed(1)} / ${e.toFixed(1)}s`,Y("btnReplayPause").textContent=p.replay.paused?"\u7EE7\u7EED":"\u6682\u505C",Y("btnReplayPause").disabled=!!p.W.result,Y("btnReplayPause").setAttribute("aria-pressed",String(p.replay.paused)),Y("btnReplayLines").textContent=p.replay.lines?"\u9690\u85CF\u6240\u6709\u7EBF\u6761":"\u663E\u793A\u8DD1\u4F4D\u4E0E\u7403\u8DEF",Y("btnReplayLines").setAttribute("aria-pressed",String(p.replay.lines)),Y("replayLegend").classList.toggle("hidden",!p.replay.lines),Y("btnReplayExit").textContent=p.lastGoal.returnTo==="menu"?"\u8FD4\u56DE\u9009\u5173":p.lastGoal.returnTo==="intro"?"\u8FD4\u56DE\u5173\u5361":"\u8FD4\u56DE\u901A\u5173")}function xp(){if(!p.replay)return;let{lines:n}=p.replay;zn.visible=n;for(let t of zn.children){let{player:e,pass:i}=t.userData;if(e){let s=e.points.findIndex(r=>r[0]>p.W.t+Va);t.geometry.setDrawRange(0,s<0?e.points.length:s)}else i&&(t.visible=p.W.t>=i.t-1e-9,t.material.opacity=p.W.t<=i.points.at(-1)[0]?.95:.4,t.userData.ribbon.visible=t.visible,t.userData.ribbon.material.opacity=t.material.opacity*.7)}Di.visible=Cn.visible=on.visible=hs.visible=!1;for(let t of Kr)t.visible=!1;if(ci(),Hn(),Dt("decision"),Dt("banner"),!n){cs.visible=ss.visible=rs.visible=!1;for(let t of $h)t.visible=!1;for(let t of Ka)t.mesh.visible=!1}for(let t of p.actors)t.ringPivot.visible=n;jh()}function Nf(){try{let n=Fh(p.replay.playback);n&&Xa(n)}catch{Qh(),nr("\u56DE\u653E\u5DF2\u505C\u6B62\uFF0C\u8BF7\u91CD\u65B0\u89C2\u770B",!0)}}Y("btnGoalReplay").onclick=oo;Y("btnIntroReplay").onclick=()=>mp(p.levelIdx,"intro");Y("btnReplayAgain").onclick=oo;Y("btnReplayExit").onclick=Qh;Y("btnReplayPause").onclick=gp;Y("btnReplayLines").onclick=()=>{p.replay&&(p.replay.lines=!p.replay.lines,xp())};function dM(){let n=p.W;if(!n||n.result)return null;let t=null;if(n.holder){let e=Vn();e&&e.unaware&&(t=e.unaware.ids)}else n.flight&&n.flight.unaware&&n.t<n.flight.unaware.until&&(t=n.flight.unaware.ids);return t}function _p(){let n=p.W;for(let t=0;t<n.pl.length;t++)p.prev[t]=n.pl[t].pos.slice();p.prevBall=n.ball.slice(),p.prevBallY=n.ballY}var Ff=new P;function vp(n){let t=p.W;if(!t)return;let e=De.clamp(p.acc/as,0,1),i=qh*De.clamp(p.k/.05,1,1.45),s=dM(),r=0,o=p.replay?.paused?p.replay.pausedAt:performance.now(),a=t.result,l=p.fx.result,c=p.fx.dive;p.fx.goalT=a&&a.type==="goal"?Math.max(1,p.goalAnim*1e3):0;let h=p.fx.goalT&&t.kicks.length?t.kicks[t.kicks.length-1].holder:null,u=Zh()&&!!p.verdict&&(!!p.recvId||!!p.dangerId);t.pl.forEach((b,w)=>{let v=p.actors[w],L=p.prev[w]||b.pos,R=L[0]+(b.pos[0]-L[0])*e,C=L[1]+(b.pos[1]-L[1])*e;v.g.position.set(R,0,C);let E=Math.hypot(b.vel[0],b.vel[1]),M=!!s&&b.role!=="att"&&(s==="all"||s.includes(b.id)),y=M?0:Math.atan2(-b.head[1],b.head[0]);if(a&&l&&l.byId===b.id&&b.role!=="gk"&&a.point&&Math.hypot(a.point[0]-b.pos[0],a.point[1]-b.pos[1])>.25&&(y=Math.atan2(-(a.point[1]-b.pos[1]),a.point[0]-b.pos[0])),c&&c.id===b.id&&o>=c.t0&&(y=c.heading,v.g.position.set(c.anchor[0],0,c.anchor[1])),M&&!v.unMark&&(v.unMark=new En(yy),v.unMark.renderOrder=11,v.g.add(v.unMark)),v.unMark){v.unMark.visible=M;let st=22*p.k;v.unMark.scale.set(st*2,st,1),v.unMark.position.y=2.2*i+30*p.k*1.2+st*.5}let k=y-v.heading;for(;k>Math.PI;)k-=Math.PI*2;for(;k<-Math.PI;)k+=Math.PI*2;v.heading+=k*Math.min(1,n*10+(n===0?1:0)),v.phase+=n*p.rate*Math.min(E,9)*1.6;let O=Math.min(1,E/6)*.75,G=Math.sin(v.phase),Z=Math.cos(v.phase);if(v.legL.rotation.z=G*O,v.legR.rotation.z=-G*O,v.shinL.rotation.z=-(.06+Math.max(0,Z)*O*1.7),v.shinR.rotation.z=-(.06+Math.max(0,-Z)*O*1.7),v.armL.rotation.z=-G*O*.9,v.armR.rotation.z=G*O*.9,v.foreL.rotation.z=v.foreR.rotation.z=.3+O*1.2,v.body.position.y=Math.abs(G)*.08*O,v.body.rotation.y=v.heading,v.body.rotation.z=-O*.2,v.body.scale.setScalar(i),c&&c.id===b.id){let st=(c.saved?c.lat:Math.max(.5*i,c.lat-.5*i))/i;c.full=st>.75,c.shift=c.full?De.clamp(st-2,-1.3,.9):st,c.fwd=De.clamp(c.fwdW/i,-.6,.6)}let W=Mf(v,yf(b,{now:o,sp:E,fx:p.fx,isScorer:b.id===h}),i);if(W){let st=Math.cos(v.heading),Tt=Math.sin(v.heading);v.body.position.x=W[0]*st+W[1]*Tt,v.body.position.z=-W[0]*Tt+W[1]*st}else v.body.position.x=0,v.body.position.z=0;v.chest=[v.g.position.x+v.body.position.x+Math.cos(v.heading)*.34*i,v.body.position.y+.84*i,v.g.position.z+v.body.position.z-Math.sin(v.heading)*.34*i],v.ringPivot.rotation.y=v.heading,v.ringPivot.scale.setScalar(Math.max(1,p.k/.05));let j=b.id===p.dangerId||b.id===p.recvId||p.offside&&p.offside.has(b.id)||b.role==="att"&&b.stance==="shield",z=b.id===p.dangerId?to:b.id===p.recvId?eo:p.offside&&p.offside.has(b.id)?"#7dd3fc":b.role==="att"&&b.stance==="shield"?"#f59e0b":v.baseRingColor;v.ringMat.color.set(z),v.tipMat.color.set(z);let tt=b.id===p.dangerId&&Ni.visible&&os.visible;v.ring.visible=j&&!tt;let at=b.id===t.holder,xt=b.role==="att",Nt=u&&!at&&!j;v.fade+=((Nt?.22:1)-v.fade)*Math.min(1,n*12+(n===0?1:0)),v.tipMat.opacity=(xt?.88:.8)*v.fade;let Xt=t.onScript&&p.level.beats[t.beat+1]?.holder,q=at||b.id===p.dangerId||p.mode==="intro"||xt&&(Pt||p.replay||!t.result&&(!t.onScript||b.id===Xt||b.id===p.recvId));v.label.visible=q;let et=(at?30:xt?21:24)*p.k;v.label.scale.set(et*4,et,1),v.label.position.y=2.2*i+et*.4,Ff.set(v.g.position.x,v.label.position.y,v.g.position.z).project(fn);let _t=(1-Ff.y)/2*window.innerHeight;v.label.material.opacity=(at||b.id===p.dangerId?1:.82)*v.fade*De.smoothstep(_t,58,84),at&&(r=2.2*i+et*.95)});let d,f,g,_=t.result;if(_)if(_.type==="goal"){p.goalAnim+=n;let b=Math.min(1,p.goalAnim/.35);d=52.5+1.6*b,g=Math.max(.11,.5-b*.3),f=_.goalZ,dy.userData.back.position.x=2+Math.sin(p.goalAnim*30)*.25*Math.max(0,1-p.goalAnim*2)}else if((_.type==="save"||_.type==="claim")&&_.by&&_.point){p.endAnim+=n;let b=p.fx.deflect||[-1,0],w=p.fx.dive;if(_.type==="save"&&w&&w.full){let v=Math.min(p.endAnim,1.1),L=11*v-5*v*v;d=_.point[0]+b[0]*L,f=_.point[1]+b[1]*L,g=Math.max(.11,t.ballY+3.4*v-7.5*v*v)}else{let v=p.actors[t.idx[_.by.id]].chest||[_.point[0],1,_.point[1]],L=Math.min(1,p.endAnim/.16);d=_.point[0]+(v[0]-_.point[0])*L,f=_.point[1]+(v[2]-_.point[1])*L,g=t.ballY+(v[1]-t.ballY)*L}}else if(_.type==="block"&&_.point){p.endAnim+=n;let b=p.fx.deflect||[-1,0],w=Math.min(p.endAnim,.9),v=7*w-3.6*w*w;d=_.point[0]+b[0]*v,f=_.point[1]+b[1]*v,g=Math.max(.11,.3+2.6*w-7*w*w)}else if(_.type==="wide"&&_.point){p.endAnim+=n;let b=p.fx.deflect||[1,0],w=Math.min(p.endAnim,.7),v=13*w-6*w*w;d=_.point[0]+b[0]*v,f=_.point[1]+b[1]*v,g=Math.max(.11,t.ballY)}else if(_.gap&&_.point)d=_.point[0],f=_.point[1],g=.11;else if(_.by){let b=ie(t,_.by.id),w=p.actors[t.idx[_.by.id]];d=w.g.position.x+b.head[0]*.6,f=w.g.position.z+b.head[1]*.6,g=.11}else d=t.ball[0],f=t.ball[1],g=.11;else d=p.prevBall[0]+(t.ball[0]-p.prevBall[0])*e,f=p.prevBall[1]+(t.ball[1]-p.prevBall[1])*e,g=p.prevBallY+(t.ballY-p.prevBallY)*e;p.ballNow=[d,f];let x=ka*Math.max(1,p.k/.05);Qs.scale.setScalar(x/ka),Qs.position.set(d,g+x-.11,f),Qs.rotation.z-=n*6,Qs.rotation.x+=n*3,Qr.position.set(d+g*.3,.025,f-g*.15),Qr.scale.setScalar(Math.max(.4,1-g*.06)*x/ka),p.replay?.paused||Ey(!_&&!t.holder&&!!t.flight&&p.rate>0,d,g+x-.11,f,x*2,t.flight?.kick.kind==="shot");let m=t.holder&&p.actors[t.idx[t.holder]];if(ss.visible=!!m&&!_,rs.visible=!!m&&!_,m){ss.position.set(m.g.position.x,.04,m.g.position.z),ss.scale.setScalar((1+Math.sin(o/150)*.08)*Math.max(1,p.k/.05));let b=20*p.k;rs.scale.set(b*1.15,b,1),rs.position.set(m.g.position.x,r+b*(.6+Math.sin(o/260)*.12),m.g.position.z)}}function fM(){let n=p.W,t=0;if(p.offside=null,p.mode==="play"&&n&&n.holder&&!n.result&&!(n.ball[0]>ot.HL-1.5&&Math.abs(n.ball[1])>ot.HW-2)){let i=Math.max(Hr(n),n.ball[0]);Jr.position.set(i,.035,0),Jr.scale.x=Math.max(1,p.k/.05),Jr.material.opacity=.42+.14*Math.sin(performance.now()/320);let s=qh*De.clamp(p.k/.05,1,1.45);for(let r of n.pl){if(r.role!=="att"||r.id===n.holder||!(r.pos[0]>i+.3)||r.pos[0]<=0)continue;(p.offside||=new Set).add(r.id);let o=Kr[t++];if(!o)break;let a=p.actors[n.idx[r.id]],l=40*p.k;o.visible=!0,o.scale.set(l*120/108,l,1),o.position.set(a.g.position.x,2.2*s+21*p.k*1.1+l*.5,a.g.position.z)}hs.visible=!!p.offside&&i<ot.HL-.5&&i>0}else hs.visible=!1;for(let i=t;i<Kr.length;i++)Kr[i].visible=!1}function pM(){let n=Y("aimChip"),t=p.aiming&&p.dragged&&p.mode==="play"&&p.aim&&!p.goalOk?p.verdict:null;if(!t||!t.text){n.classList.contains("hidden")||n.classList.add("hidden");return}n.textContent!==t.text&&(n.textContent=t.text),n.className=t.bad?"bad":t.warn?"warn":"ok";let[e,i]=Li(p.aim[0],p.aim[1]),[s,r]=Li(p.W.ball[0],p.W.ball[1]),o=n.offsetWidth||160,a=n.offsetHeight||34,l=Y("coach").getBoundingClientRect(),c=Y("controls").getBoundingClientRect(),h=Y("topbar").getBoundingClientRect().bottom+6,u=Math.min(l.height?l.top:innerHeight,c.height?c.top:innerHeight)-a-6,d=p.W.pl.filter(E=>E.id===p.W.holder||E.id===p.recvId||E.id===p.dangerId).map(E=>{let[M,y]=Li(...E.pos);return[M,y-15]});if(p.touch){let E=p.downXY[0]+p.touch.move[0],M=p.downXY[1]+p.touch.move[1];for(let y of[-24,0,24])d.push([E+y,M],[E+y,M+32])}for(let E of[-ot.GOAL_HW,0,ot.GOAL_HW])d.push(Li(ot.HL,E,ot.GOAL_H/2));for(let E of[0,.25,.5,.75,1])d.push([s+(e-s)*E,r+(i-r)*E]);let f=28,g=e-o/2,_=e-o-f,x=e+f,m=i-a-f,b=i+f,w=i-a/2,v=[[g,m],[g,b],[_,m],[x,m],[_,b],[x,b],[_,w],[x,w],[_-o/2,w],[x+o/2,w],[8,w],[innerWidth-o-8,w]],L=1/0,R=0,C=0;for(let[E,M]of v){let y=De.clamp(E,8,innerWidth-o-8),I=De.clamp(M,h,Math.max(h,u)),O=d.filter(([G,Z])=>G>y-14&&G<y+o+14&&Z>I-16&&Z<I+a+16).length*1e4+Math.hypot(y+o/2-e,I+a/2-i);O<L&&(L=O,R=y,C=I)}n.style.transform=`translate(${Math.round(R)}px, ${Math.round(C)}px)`}function mM(){let n=p.W,t=Vn();if(p.replay||!(p.hintOn||p.auto)||p.mode!=="play"||!n||!n.holder||!t){Di.visible=!1;return}let e=n.ball,i=Vr(n,t.real),s=Pa(i),r=[[e[0],.15,e[1]]];for(let l of s)if(r.push([l[1],Math.max(.15,l[2]),l[3]]),i.kind==="shot"&&l[1]>=52.5||(i.kind==="curve"?i.targetT!==null&&l[0]>=i.targetT:i.kind!=="shot"&&Math.hypot(l[1]-e[0],l[3]-e[1])>=Math.hypot(i.aim[0]-e[0],i.aim[1]-e[1])))break;Ga(jf,r);let o=i.kind==="shot"?[52.5,i.goalZ]:i.aim;js.position.set(o[0],.06,o[1]),js.visible=!Zh()||!p.aim||Zr(o),js.scale.setScalar(Math.max(1,p.k/.05)),Di.visible=!0;let a=Math.abs(t.real.t-n.t)<.18;Qf.color.set(a?"#44ff88":"#ffd54a"),js.material.color.set(a?"#44ff88":"#ffd54a")}var Gh=220,li={top:80,bottom:82,left:26,side:26},Ui=()=>window.innerWidth/window.innerHeight<.95,yp=window.matchMedia("(orientation: landscape) and (max-height: 500px)"),gM={right:[0,1],fwd:[1,0],tilt:De.degToRad(58)},Mp={right:[1,0],fwd:[0,-1],tilt:De.degToRad(43)},xM={...Mp,tilt:De.degToRad(33)};function sr(){return Ui()?gM:yp.matches?xM:Mp}function _M(){let n=p.W;if(!n||p.mode==="menu")return[[22,-22],[52.5,22]];if(p.replay){let s=sr();if(p.replay.cameraBounds?.basis!==s){let r=p.replay.playback.recording,o=52.5,a=54.5,l=-4.5,c=4.5,h=(d,f)=>{o=Math.min(o,d),a=Math.max(a,d),l=Math.min(l,f),c=Math.max(c,f)};for(let d of r.players)for(let[,f,g]of d.points)h(f,g);let u=1/Math.tan(s.tilt);for(let d of r.passes)for(let[,f,g,_]of d.points)h(f+s.fwd[0]*g*u,_+s.fwd[1]*g*u);p.replay.cameraBounds={basis:s,points:[[o,l],[a,c]]}}return p.replay.cameraBounds.points}let t=[[54.5,-4.5],[54.5,4.5],n.ball],e=n.result;if(e){if(e.type!=="goal"&&e.point&&!p.auto){let s=[e.point,p.ballNow||e.point];e.by&&s.push(ie(n,e.by.id).pos),e.gap&&s.push(e.gap.at,e.gap.to);let r=n.kicks[n.kicks.length-1];return r&&s.push(ie(n,r.holder).pos),(e.point[0]>40||r?.kind==="shot")&&s.push([52.5,-4.5],[54.5,4.5]),s}return e.point&&t.push(e.point),e.by&&t.push(ie(n,e.by.id).pos),t}if(n.flight)return p.flightEnd&&t.push(p.flightEnd),t;let i=n.ball;return n.pl.forEach((s,r)=>{if(s.role==="gk"){t.push(s.pos);return}s.role==="att"&&(Math.hypot(s.pos[0]-i[0],s.pos[1]-i[1])<24||s.pos[0]>i[0]-8)&&(t.push(s.pos),p.pred&&t.push(p.pred[r][p.pred[r].length-1]))}),t}var Of=59.2,kf=40.3;function Bf(n,t,e,i=0){let s=Math.max(0,e-t);return De.clamp(n,-s,s+i)}function vM(n,t=0){let{right:e,fwd:i,tilt:s}=sr(),r=window.innerWidth,o=window.innerHeight,a=Math.sin(s),l=1/0,c=-1/0,h=1/0,u=-1/0;for(let k of n){let O=k[0]*e[0]+k[1]*e[1],G=(k[0]*i[0]+k[1]*i[1])*a;l=Math.min(l,O),c=Math.max(c,O),h=Math.min(h,G-1),u=Math.max(u,G+4.5)}let d=e[0]&&p.W?.holder?28:0,f=Math.min(li.top+d,o*.28),g=Math.min(li.bottom,o*(Ya&&Ui()&&p.mode==="play"?.48:.42)),_=Math.min(li.left,r*.48),x=li.side,m=r-_-x,b=o-f-g,w=Ui()?24:32,v=Math.max((c-l)/m,(u-h)/b,w/m,t),[L,R]=e[0]?[Of,kf*a]:[kf,Of*a],C=(l+c)/2-(_-x)/2*v,E=Bf(C,r/2*v,L,e[0]?Math.min(4,r*v*.04):0),M=Bf((h+u)/2+(f-g)/2*v,o/2*v,R,e[0]?0:56*v),y=De.clamp(E,c-(r/2-x)*v,l+(r/2-_)*v),I=De.clamp(M,u-(o/2-f)*v,h+(o/2-g)*v);return{x:e[0]*y+i[0]*I/a,z:e[1]*y+i[1]*I/a,k:v}}function zf(){let{fwd:n,tilt:t}=sr(),e=p.cam,i=0,s=0;if(p.shake>.004){let a=performance.now(),l=p.shake*18*e.k;i=Math.sin(a/19)*l,s=Math.cos(a/14)*l}fn.position.set(e.x+i-n[0]*Math.cos(t)*Gh,Math.sin(t)*Gh,e.z+s-n[1]*Math.cos(t)*Gh),fn.up.set(0,1,0),fn.lookAt(e.x+i,0,e.z+s);let r=window.innerWidth,o=window.innerHeight;fn.left=-r/2*e.k,fn.right=r/2*e.k,fn.top=o/2*e.k,fn.bottom=-o/2*e.k,fn.updateProjectionMatrix(),p.k=e.k}var Wh=null;function ao(n,t){if(!t&&p.mode==="play"&&Wh!==p.W&&(Wh=p.W,t=!0),p.aiming&&!t)return zf();let e=p.W&&p.W.result&&p.W.result.type!=="goal"&&!p.auto,i=vM(_M(),e?0:p.W&&(p.W.flight||p.W.result)&&p.flightK?p.flightK*.85:0),s=t?1:1-Math.exp(-n*(p.W&&p.W.flight?3:2));p.cam.x+=(i.x-p.cam.x)*s,p.cam.z+=(i.z-p.cam.z)*s,p.cam.k+=(i.k-p.cam.k)*s,zf()}var yM=new ya;function bp(){let n=Math.min(Pt||p.replay?.05:.1,yM.getDelta()),t=p.W;if(t&&(p.mode==="play"||p.mode==="end")){let i;p.replay?i=p.replay.paused||t.result?0:t.flight?.kick.kind==="shot"?.5:.8:p.mode==="end"?i=t.result.type!=="goal"?0:.35:t.holder?i=p.dbgFreeze?0:p.timeScale:i=rp(t.flight?.kick.kind),p.rate=i,p.acc+=n*i;let s=0;for(;p.acc>=as&&s++<30;){if(p.acc-=as,p.mode==="play"&&p.replay){if(Nf(),!p.replay||p.mode!=="play")break}else if(p.mode==="play"&&p.auto&&t.holder){let r=Vn();if(r&&t.t>=r.real.t-1e-9){let o=ri(t,r.real);if(o&&Xa(o),p.mode!=="play")break}}if(_p(),We(t),p.mode==="play"){if(p.wasOn&&!t.onScript&&tM(),t.result){Jh();break}if(t.holder&&t.holder!==p.lastHolder){if(ap(),p.acc=0,p.replay)Nf();else if(p.auto){let r=Vn();if(r&&t.t>=r.real.t-1e-9){let o=ri(t,r.real);o&&Xa(o)}}break}}}if(p.mode==="play"&&t.holder&&!Y("decision").classList.contains("hidden")){let r=(p.holdEnd-t.t)/Math.max(.01,p.holdEnd-p.holdStart);Y("decisionFill").style.transform=`scaleX(${De.clamp(r,0,1)})`,Y("decision").classList.toggle("low",!p.auto&&r<.25),Y("decision").classList.toggle("mid",!p.auto&&r>=.25&&r<.55),Y("decisionLabel").textContent=p.auto?"\u25B6 \u6807\u51C6\u89E3\u6CD5\u6F14\u793A":p.curve?"\u5F27\u7EBF\u4F20\u7403 \xB7 \u62D6\u52A8\u6ED1\u6761\u8C03\u5F3A\u5EA6":p.loft?"\u2934 \u9AD8\u7403\u6A21\u5F0F":t.onScript?"":"\u9632\u7EBF\u5DF2\u53D8\u9635 \xB7 \u81EA\u7531\u53D1\u6325",p.aiming&&p.touch&&(Y("decisionLabel").textContent=p.dragged&&!p.aim?"\u677E\u624B\u53D6\u6D88":"\u677E\u624B\u51FA\u7403 \xB7 \u6ED1\u56DE\u5706\u5FC3\u53D6\u6D88"),lp()}p.aiming&&Gn()&&dp(),p.mode==="end"&&t.result&&(p.endTimer+=n,!p.replay&&!p.dbgHold&&p.endTimer>=Jy(t.result.type==="goal")&&Y("result").classList.contains("hidden")&&fp())}else p.rate=0;p.shake*=Math.exp(-n*6.5),fM();let e=p.replay?.paused?0:n;vp(e),$y(e),mM(),By(),p.aiming||(p.goalOk=!1),Iy(),pM(),sM(),op(),(!p.aiming||p.mode!=="play")&&(on.visible=!1),xp(),ao(e),Py(),Ke.render(se,fn),requestAnimationFrame(bp)}window.addEventListener("resize",()=>{p.aiming&&ro(),Ke.setSize(window.innerWidth,window.innerHeight),ao(0,!0)});{let n=pn.findIndex(t=>!Re.stars[t.id]);ir(Math.max(0,n))}requestAnimationFrame(bp);})();
